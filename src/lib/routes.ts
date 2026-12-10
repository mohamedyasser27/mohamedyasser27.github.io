/** Every internal URL. Pages and components build links from here, never by hand. */
export const routes = {
  home: "/",
  /** The "Selected work" list on the home page. */
  workIndex: "/#work",
  work: (id: string) => `/work/${id}/`,
} as const;
