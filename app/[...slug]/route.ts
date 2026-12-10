import { readFile } from "node:fs/promises";
import path from "node:path";
import routes from "@/content/page-routes.json";

const available = new Set<string>(routes);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;
  const route = slug.join("/");
  if (!available.has(route)) return new Response("Not found", { status: 404 });

  const file = path.join(process.cwd(), "content", "pages", route, "index.html");
  const html = await readFile(file, "utf8");
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
