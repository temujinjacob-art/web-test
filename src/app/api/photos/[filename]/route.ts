import { NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";

export async function GET(_request: Request, ctx: RouteContext<"/api/photos/[filename]">) {
  const { filename } = await ctx.params;
  const store = getStore("photos");

  const result = await store.getWithMetadata(filename, { type: "arrayBuffer" });
  if (!result) {
    return new NextResponse("Not found", { status: 404 });
  }

  const contentType = (result.metadata?.contentType as string | undefined) ?? "application/octet-stream";

  return new NextResponse(result.data, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
