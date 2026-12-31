import type { CSSProperties } from "react";

export type MasonryItem = {
  readonly id: string | number;
  readonly img: string;
  readonly title?: string;
  readonly description?: string;
  readonly alt?: string;
  readonly url?: string;
  readonly videoEmbedUrl?: string;
  readonly width?: number;
  readonly height?: number;
  readonly span?: number;
};

export type MasonryProps = {
  readonly items?: readonly MasonryItem[];
  readonly columns?: number | "auto";
  readonly columnWidth?: number;
  readonly gap?: number;
  readonly radius?: number;
  readonly animateFrom?:
    | "bottom"
    | "top"
    | "left"
    | "right"
    | "center"
    | "random"
    | "none";
  readonly stagger?: number;
  readonly duration?: number;
  readonly bounce?: number;
  readonly blurToFocus?: boolean;
  readonly revealOnScroll?: boolean;
  readonly hoverEffect?: "zoom" | "lift" | "tilt" | "none";
  readonly focusOnHover?: boolean;
  readonly captions?: "hover" | "always" | "none";
  readonly parallax?: number;
  readonly lightbox?: boolean;
  readonly draggable?: boolean;
  readonly onItemClick?: (item: MasonryItem) => void;
  readonly onReorder?: (items: MasonryItem[]) => void;
  readonly className?: string;
  readonly style?: CSSProperties;
};

declare function Masonry(props: MasonryProps): React.JSX.Element;

export default Masonry;
