export const parseChannelUrl = (input: string) => {
  try {
    const url = new URL(input.trim());
    if (!/^(www\.|m\.)?youtube\.com$/.test(url.hostname)) return null;

    const [first = "", second = ""] = decodeURIComponent(url.pathname)
      .split("/")
      .filter(Boolean);
    if (first.startsWith("@")) return { forHandle: first };
    if (first === "channel" && /^UC[\w-]{22}$/.test(second))
      return { id: second };
    return null;
  } catch {
    return null;
  }
};
