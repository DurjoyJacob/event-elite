import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);
// /admin and /api stay outside locale routing.
export const config = { matcher: ["/((?!api|admin|_next|_vercel|.*\\..*).*)"] };
