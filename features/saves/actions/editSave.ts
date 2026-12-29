"use server";

import { db } from "@/lib/db";
import { cookies } from "next/headers";
import { validateSession } from "@/shared/model/validateSession";
import { isUnauthError } from "@/shared/errors/UnauthError";
import { revalidatePath } from "next/cache";
import { saveInfoSchema, SaveInfoValues } from "../model/saveInfoSchema";

export const editSave = async (body: SaveInfoValues, saveId: number) => {
  const parsed = saveInfoSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: "invalid" };

  try {
    const sessionId = (await cookies()).get("sessionId")?.value;
    await validateSession(sessionId);

    await db.gamesaves.update({
      where: { id: saveId },
      data: {
        name: parsed.data.name,
        year: parsed.data.year,
        version: parsed.data.version,
        size: parsed.data.size,
        download: parsed.data.download,
      },
    });
  } catch (error) {
    if (isUnauthError(error)) return { ok: false, error: "unauthorized" };
    throw error;
  }

  revalidatePath("/saves");

  return { ok: true };
};
