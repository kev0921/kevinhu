export type Company = {
  title: string;
  alt: string;
  url: string;
  role: string;
  skills: string[];
  period: string;
  logo: string;
  /** Fill the tile. Use for logos with a lot of empty space around them. */
  logoFill?: boolean;
}