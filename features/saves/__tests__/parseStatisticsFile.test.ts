import { describe, it, expect } from "bun:test";
import { parseStatisticsFile } from "../lib/parseStatisticsFile";
import type { SaveStatisticsFile } from "../model/saveStatisticsFileSchema";

const validFile: SaveStatisticsFile = {
  general: [{ key: "common_blocks_mined", value: 100 }],
  awards: [
    { key: "miner", leader: { nick: "Hammerixx", value: 100 } },
    // Никто не рыбачил: награда есть, лидера нет. UI рисует пустую карточку.
    { key: "fisher", leader: null },
  ],
  time: { players: [{ nick: "Hammerixx", minutes: 60 }] },
};

describe("parseStatisticsFile", () => {
  it("accepts a valid file, including an award without a leader", () => {
    const result = parseStatisticsFile(JSON.stringify(validFile));

    expect(result).toEqual({ ok: true, data: validFile });
  });

  it("reports a file that is not JSON", () => {
    expect(parseStatisticsFile("{ not json")).toEqual({
      ok: false,
      error: "Некорректный JSON-файл",
    });
  });

  it("rejects an unknown award key and names the field", () => {
    const file = {
      ...validFile,
      awards: [{ key: "cheater", leader: { nick: "x", value: 1 } }],
    };

    const result = parseStatisticsFile(JSON.stringify(file));

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain("awards.0.key");
  });
});
