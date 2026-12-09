import { homePage } from "@/content/home";
import type { PageData } from "@/types/sections";

/**
 * The only place the site reads pages from. Today it returns mock data; the .NET step replaces the body
 * with an Axios GET (server-side, cached and revalidated) and nothing else in the site changes.
 */
export async function getPage(slug: string): Promise<PageData | null> {
  return slug === "home" ? homePage : null;
}
