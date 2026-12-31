import type { APIRoute } from "astro";
import { GET as handle } from "@/app/api/note-feed/route";

export const prerender = false;
export const GET: APIRoute = ({ request }) => handle(request);
