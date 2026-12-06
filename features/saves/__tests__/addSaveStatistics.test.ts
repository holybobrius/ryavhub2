import { describe, it, expect, beforeEach, mock } from "bun:test";
import { UnauthError } from "@/shared/errors/UnauthError";
import type { SaveStatisticsFile } from "../model/saveStatisticsFileSchema";

// Каждый вызов модели возвращает метку операции, а $transaction запоминает их
// порядок. Так видно, что именно ушло в БД, без настоящей базы.
const op = (name: string) => (args: unknown) => ({ op: name, args });

const mockDb = {
  users: {
    findMany: mock(() =>
      Promise.resolve([
        { id: 1n, mc_name: "Hammerixx" },
        { id: 2n, mc_name: "Remaron" },
      ]),
    ),
  },
  gamesave_awards: {
    deleteMany: mock(op("awards.deleteMany")),
    createMany: mock(op("awards.createMany")),
  },
  gamesave_playtime: {
    deleteMany: mock(op("playtime.deleteMany")),
    createMany: mock(op("playtime.createMany")),
  },
  gamesave_common_stats: {
    deleteMany: mock(op("common.deleteMany")),
    createMany: mock(op("common.createMany")),
  },
  $transaction: mock((ops: unknown[]) => Promise.resolve(ops)),
};

const revalidatePath = mock(() => undefined);

let resolveSession: () => Promise<{ id: bigint }> = () =>
  Promise.resolve({ id: 7n });

mock.module("@/lib/db", () => ({ db: mockDb }));
mock.module("next/cache", () => ({ revalidatePath }));
mock.module("next/headers", () => ({
  cookies: () => Promise.resolve({ get: () => ({ value: "session-id" }) }),
}));
mock.module("@/shared/model/validateSession", () => ({
  validateSession: () => resolveSession(),
}));

// Импорт после mock.module, чтобы экшен получил подменённые модули.
const { addSaveStatistics } = await import("../actions/addSaveStatistics");

const body: SaveStatisticsFile = {
  general: [{ key: "common_blocks_mined", value: 500 }],
  awards: [
    { key: "miner", leader: { nick: "Hammerixx", value: 300 } },
    { key: "fisher", leader: null },
    // Ника нет в users: строка должна пропасть, а не упасть на FK.
    { key: "unlucky", leader: { nick: "Stranger", value: 9 } },
  ],
  time: {
    players: [
      { nick: "Remaron", minutes: 120 },
      { nick: "Stranger", minutes: 5 },
    ],
  },
};

describe("addSaveStatistics", () => {
  beforeEach(() => {
    for (const fn of [
      mockDb.users.findMany,
      mockDb.$transaction,
      mockDb.gamesave_awards.createMany,
      mockDb.gamesave_playtime.createMany,
      mockDb.gamesave_common_stats.createMany,
      revalidatePath,
    ])
      fn.mockClear();
    resolveSession = () => Promise.resolve({ id: 7n });
  });

  it("replaces all stats of the save in one transaction, mapping nicks via the DB", async () => {
    const result = await addSaveStatistics({ body, saveId: 42 });

    expect(result).toEqual({ ok: true });

    // Ники сопоставляются с юзерами из БД на сервере, а не из данных клиента.
    expect(mockDb.users.findMany).toHaveBeenCalledTimes(1);
    expect(mockDb.gamesave_awards.createMany).toHaveBeenCalledWith({
      data: [{ gamesave_id: 42, award_key: "miner", value: 300, user_id: 1n }],
    });
    expect(mockDb.gamesave_playtime.createMany).toHaveBeenCalledWith({
      data: [{ gamesave_id: 42, user_id: 2n, minutes: 120 }],
    });
    expect(mockDb.gamesave_common_stats.createMany).toHaveBeenCalledWith({
      data: [{ gamesave_id: 42, stat_key: "common_blocks_mined", value: 500 }],
    });

    // Повторный импорт заменяет данные: каждая вставка идёт после удаления,
    // и всё внутри одной транзакции.
    const ops = (mockDb.$transaction.mock.calls[0][0] as { op: string }[]).map(
      (o) => o.op,
    );
    expect(ops).toEqual([
      "awards.deleteMany",
      "awards.createMany",
      "playtime.deleteMany",
      "playtime.createMany",
      "common.deleteMany",
      "common.createMany",
    ]);
    expect(revalidatePath).toHaveBeenCalledWith("/saves/42");
  });

  it("rejects a body the schema does not accept", async () => {
    // Экшен — публичный POST: тело может прийти в обход валидации модалки.
    const bad = { ...body, awards: [{ key: "cheater", leader: null }] };

    const result = await addSaveStatistics({
      body: bad as unknown as SaveStatisticsFile,
      saveId: 42,
    });

    expect(result).toEqual({ ok: false, error: "invalid" });
    expect(mockDb.$transaction).not.toHaveBeenCalled();
  });

  it("refuses to write without a valid session", async () => {
    resolveSession = () => Promise.reject(new UnauthError());

    const result = await addSaveStatistics({ body, saveId: 42 });

    expect(result).toEqual({ ok: false, error: "unauthorized" });
    expect(mockDb.$transaction).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });
});
