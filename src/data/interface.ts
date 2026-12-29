export type Destination = {
  label: string;
  href: string;
  current?: boolean;
  accessibleLabel?: string;
};
export interface Shell {
  brand: Destination;
  links: Destination[];
}
export const labels = {
  skip: "Skip to content",
  navigation: "Main",
  menu: "Menu",
  theme: "Theme",
  themes: { system: "System", light: "Light", dark: "Dark" },
  top: "Back to top",
};
