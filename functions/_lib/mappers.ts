export type EventRow = {
  slug: string;
  name: string;
  date: string;
  iso_date: string | null;
  image: string;
  poster: number;
  about: string;
  link: string | null;
  instagram_post: string | null;
  season: string;
  type: string;
  accent_color: string;
  details_json: string | null;
  sort_order: number;
};

export type TeamRow = {
  id: string;
  category: "leads" | "members" | "design";
  name: string;
  subtitle: string;
  initials: string;
  accent_color: string;
  linkedin_href: string;
  image: string | null;
  sort_order: number;
};

export type MediaRow = {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  media_type?: "image" | "video" | null;
  sort_order: number;
};

export type PastTeamRow = {
  id: string;
  cohort: string;
  name: string;
  role: string;
  branch: string;
  image: string;
  linkedin_href: string;
  slide: number | null;
  announcement_url: string | null;
  accent_color: string;
  sort_order: number;
};

export function mapEventRow(row: EventRow) {
  let details: Record<string, unknown> | undefined;
  if (row.details_json) {
    try {
      details = JSON.parse(row.details_json) as Record<string, unknown>;
    } catch {
      details = undefined;
    }
  }
  return {
    slug: row.slug,
    name: row.name,
    date: row.date,
    ...(row.iso_date ? { isoDate: row.iso_date } : {}),
    image: row.image,
    ...(row.poster ? { poster: true } : {}),
    about: row.about,
    ...(row.link ? { link: row.link } : {}),
    ...(row.instagram_post ? { instagramPost: row.instagram_post } : {}),
    season: row.season,
    type: row.type,
    accentColor: row.accent_color,
    ...(details ? { details } : {}),
    sortOrder: row.sort_order,
  };
}

export function mapTeamRow(row: TeamRow) {
  return {
    id: row.id,
    category: row.category,
    name: row.name,
    subtitle: row.subtitle,
    initials: row.initials,
    accentColor: row.accent_color,
    linkedinHref: row.linkedin_href,
    ...(row.image ? { image: row.image } : {}),
    sortOrder: row.sort_order,
  };
}

export function mapMediaRow(row: MediaRow) {
  return {
    id: row.id,
    src: row.src,
    alt: row.alt,
    title: row.title,
    subtitle: row.subtitle,
    mediaType: (row.media_type === "video" ? "video" : "image") as
      | "image"
      | "video",
    sortOrder: row.sort_order,
  };
}

export function mapPastTeamRow(row: PastTeamRow) {
  return {
    id: row.id,
    cohort: row.cohort,
    name: row.name,
    role: row.role,
    branch: row.branch,
    image: row.image,
    linkedinHref: row.linkedin_href,
    ...(row.slide !== null ? { slide: row.slide } : {}),
    ...(row.announcement_url ? { announcementUrl: row.announcement_url } : {}),
    accentColor: row.accent_color,
    sortOrder: row.sort_order,
  };
}

export const CATEGORY_META = [
  { id: "leads", href: "/team", label: "Leads" },
  { id: "members", href: "/team/members", label: "Team Members" },
  { id: "design", href: "/team/design", label: "Design Team" },
] as const;
