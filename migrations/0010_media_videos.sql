ALTER TABLE media_items ADD COLUMN media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video'));

INSERT OR REPLACE INTO media_items (id, src, alt, title, subtitle, media_type, sort_order) VALUES
  (
    'video-gdg-highlight-1',
    'https://drive.google.com/file/d/1T1ysnMtgJKDVEhlYbOsI5FeknYkARpqq/view',
    'GDG HBTU campus highlight video',
    'GDG HBTU Highlight Reel',
    'GDG On Campus · HBTU',
    'video',
    -100
  );
