import { NextResponse } from "next/server";
import { savePhoto, validatePhoto } from "@/lib/photo-storage";

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  const validationError = validatePhoto(file);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const { filename, url } = await savePhoto(file);
  return NextResponse.json({ filename, url });
}
