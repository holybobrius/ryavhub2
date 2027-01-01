"use server";

import { db } from "@/lib/db";
import { cookies } from "next/headers";
import { validateSession } from "@/shared/model/validateSession";
import { isUnauthError } from "@/shared/errors/UnauthError";
import { revalidatePath } from "next/cache";
import { addChannelSchema, AddChannelValues } from "../model/channelValues";
import { fetchChannel } from "../lib/fetchChannel";
import { parseChannelUrl } from "../lib/parseChannelUrl";

export const addChannel = async (body: AddChannelValues) => {
  const parsed = addChannelSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: "invalid" };

  try {
    const sessionId = (await cookies()).get("sessionId")?.value;
    await validateSession(sessionId);

    const ref = parseChannelUrl(parsed.data.channelUrl);
    if (!ref) return { ok: false, error: "invalid" };

    const channel = await fetchChannel(ref);
    if (!channel) return { ok: false, error: "not found" };

    await db.channels.create({
      data: {
        user_id: Number(parsed.data.userId),
        youtube_id: channel.youtubeId,
      },
    });
  } catch (error) {
    if (isUnauthError(error)) return { ok: false, error: "unauthorized" };
    throw error;
  }

  revalidatePath("/videos");

  return { ok: true };
};
