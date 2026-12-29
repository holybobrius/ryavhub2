"use server";

import { db } from "@/lib/db";
import { cookies } from "next/headers";
import { validateSession } from "@/shared/model/validateSession";
import { isUnauthError } from "@/shared/errors/UnauthError";
import { revalidatePath } from "next/cache";
import { saveInfoSchema, SaveInfoValues } from "../model/saveInfoSchema";

export const addSave = async (body: SaveInfoValues) => {
  const parsed = saveInfoSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: "invalid" };

  try {
    const sessionId = (await cookies()).get("sessionId")?.value;
    const { id: createdById } = await validateSession(sessionId);

    await db.gamesaves.create({
      data: {
        name: parsed.data.name,
        year: Number(parsed.data.year),
        version: parsed.data.version,
        size: parsed.data.size,
        download: parsed.data.download,
        created_by: createdById,
      },
    });
  } catch (error) {
    if (isUnauthError(error)) return { ok: false, error: "unauthorized" };
    throw error;
  }

  revalidatePath("/saves");

  return { ok: true };
};
