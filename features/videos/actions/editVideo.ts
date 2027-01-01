"use server";

import { db } from "@/lib/db";
import { cookies } from "next/headers";
import { validateSession } from "@/shared/model/validateSession";
import { isUnauthError } from "@/shared/errors/UnauthError";
import { revalidatePath } from "next/cache";
import { manageVideoSchema, ManageVideoValues } from "../model/videoValues";
import { fetchVideo } from "../lib/fetchVideo";
import { parseVideoUrl } from "../lib/parseVideoUrl";

export const editVideo = async (body: ManageVideoValues, videoId: number) => {
  const parsed = manageVideoSchema.safeParse(body);
  if (!parsed.success) return { ok: false, error: "invalid" };

  try {
    const sessionId = (await cookies()).get("sessionId")?.value;
    await validateSession(sessionId);

    const ref = parseVideoUrl(parsed.data.videoUrl);
    if (!ref) return { ok: false, error: "invalid" };

    const video = await fetchVideo(ref);
    if (!video) return { ok: false, error: "not found" };

    await db.videos.update({
      where: { id: videoId },
      data: {
        created_by: Number(parsed.data.userId),
        youtube_id: video.youtubeId,
        title: video.title,
      },
    });
  } catch (error) {
    if (isUnauthError(error)) return { ok: false, error: "unauthorized" };
    throw error;
  }

  revalidatePath("/videos");

  return { ok: true };
};
