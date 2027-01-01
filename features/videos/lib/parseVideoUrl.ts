const VIDEO_ID = /^[\w-]{11}$/;

export const parseVideoUrl = (input: string) => {
  try {
    const url = new URL(input.trim());
    const host = url.hostname.replace(/^(www\.|m\.)/, "");
    const [first = "", second = ""] = url.pathname.split("/").filter(Boolean);

    let id: string | null = null;
    if (host === "youtu.be") id = first;
    else if (host === "youtube.com") {
      if (first === "watch") id = url.searchParams.get("v");
      else if (["shorts", "embed", "live"].includes(first)) id = second;
    }

    return id && VIDEO_ID.test(id) ? { id } : null;
  } catch {
    return null;
  }
};
