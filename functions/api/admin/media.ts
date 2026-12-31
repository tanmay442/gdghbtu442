import { requireAdmin } from "../../_lib/auth";
import { json, type PagesContext } from "../../_lib/env";
import { mapMediaRow, type MediaRow } from "../../_lib/mappers";

type MediaPayload = {
  id?: string;
  src?: string;
  alt?: string;
  title?: string;
  subtitle?: string;
  mediaType?: "image" | "video";
  sortOrder?: number;
};

const DRIVE_ID_PATTERNS = [
  /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/i,
  /drive\.google\.com\/(?:open|uc|thumbnail)\?(?:[^#]*&)?id=([a-zA-Z0-9_-]{10,})/i,
  /lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]{10,})/i,
] as const;

const RAW_DRIVE_ID = /^[a-zA-Z0-9_-]{10,128}$/;

function extractDriveFileId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  for (const pattern of DRIVE_ID_PATTERNS) {
    const match = pattern.exec(trimmed);
    if (match?.[1]) return match[1];
  }
  return RAW_DRIVE_ID.test(trimmed) ? trimmed : null;
}

export async function onRequestPost({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  let body: MediaPayload;
  try {
    body = (await request.json()) as MediaPayload;
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const rawSrc = String(body.src ?? "").trim();
  const title = String(body.title ?? "").trim();
  const subtitle = String(body.subtitle ?? "GDG HBTU").trim();
  const alt = String(body.alt ?? title).trim();
  const mediaType: "image" | "video" =
    body.mediaType === "video" ? "video" : "image";

  if (!rawSrc || !title) {
    return json({ error: "src and title are required" }, 400);
  }

  let src = rawSrc;
  if (mediaType === "video") {
    const driveId = extractDriveFileId(rawSrc);
    if (!driveId) {
      return json(
        { error: "Please provide a valid Google Drive video link or file ID" },
        400
      );
    }
    src = `https://drive.google.com/file/d/${encodeURIComponent(driveId)}/view`;
  }

  const id =
    body.id?.trim() ||
    `${mediaType === "video" ? "video" : "media"}-${crypto.randomUUID().slice(0, 8)}`;

  let sortOrder =
    typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder)
      ? body.sortOrder
      : null;

  if (sortOrder === null) {
    const existing = await env.DB.prepare(
      "SELECT sort_order FROM media_items WHERE id = ?"
    )
      .bind(id)
      .first<{ sort_order: number }>();

    if (existing) {
      sortOrder = existing.sort_order;
    } else {
      const minRow = await env.DB.prepare(
        "SELECT MIN(sort_order) AS min_order FROM media_items"
      ).first<{ min_order: number | null }>();
      sortOrder = (minRow?.min_order ?? 0) - 1;
    }
  }

  await env.DB.prepare(
    `INSERT INTO media_items (id, src, alt, title, subtitle, media_type, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       src = excluded.src,
       alt = excluded.alt,
       title = excluded.title,
       subtitle = excluded.subtitle,
       media_type = excluded.media_type,
       sort_order = excluded.sort_order`
  )
    .bind(id, src, alt, title, subtitle, mediaType, sortOrder)
    .run();

  const saved = await env.DB.prepare("SELECT * FROM media_items WHERE id = ?")
    .bind(id)
    .first<MediaRow>();

  return json({ item: saved ? mapMediaRow(saved) : null });
}

export async function onRequestDelete({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  const id = new URL(request.url).searchParams.get("id")?.trim();
  if (!id) {
    return json({ error: "Missing id" }, 400);
  }

  const existing = await env.DB.prepare(
    "SELECT src FROM media_items WHERE id = ?"
  )
    .bind(id)
    .first<{ src: string }>();

  await env.DB.prepare("DELETE FROM media_items WHERE id = ?").bind(id).run();

  if (existing?.src?.startsWith("/api/assets/")) {
    const key = existing.src.slice("/api/assets/".length);
    await env.MEDIA_BUCKET.delete(key);
  }

  return json({ deleted: id });
}
