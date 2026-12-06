import {
  SaveStatisticsFile,
  saveStatisticsFileSchema,
} from "../model/saveStatisticsFileSchema";
import { z } from "zod";

export type ParseStatisticResult =
  { ok: true; data: SaveStatisticsFile } | { ok: false; error: string };

export const parseStatisticsFile = (text: string): ParseStatisticResult => {
  let json: unknown;

  try {
    json = JSON.parse(text);
  } catch {
    return { ok: false, error: "Некорректный JSON-файл" };
  }

  const res = saveStatisticsFileSchema.safeParse(json);

  if (!res.success) {
    return { ok: false, error: formatIssues(res.error) };
  }

  return { ok: true, data: res.data };
};

const formatIssues = (error: z.ZodError): string => {
  const first = error.issues[0];
  const path = first.path.join(".") || "корень файла";
  const more =
    error.issues.length > 1 ? `и еще ${error.issues.length - 1} ошибок` : "";

  return `Неверная структура: ${path} - ${first.message}${more}`;
};
