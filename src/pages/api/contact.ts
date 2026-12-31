import type { APIRoute } from "astro";
import { POST as handle } from "@/app/api/contact/route";

export const prerender = false;
export const POST: APIRoute = ({ request }) => handle(request);
