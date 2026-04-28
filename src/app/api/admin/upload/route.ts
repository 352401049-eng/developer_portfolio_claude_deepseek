import { NextResponse } from "next/server";
import { auth } from "@/features/auth/config";
import { validateUpload, generateSafeFilename } from "@/lib/upload";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

/**
 * POST /api/admin/upload
 * Handles file uploads. In development, saves to public/uploads/.
 * In production, you'd use Vercel Blob or similar.
 */
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "未授权", code: 401 }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "未提供文件", code: 400 },
        { status: 400 }
      );
    }

    // Validate file type and size
    const validation = validateUpload(file.type, file.size);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error, code: 400 },
        { status: 400 }
      );
    }

    // Generate safe filename
    const safeFilename = generateSafeFilename(file.name);
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    // Ensure uploads directory exists
    await mkdir(uploadDir, { recursive: true });

    // Write file
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(uploadDir, safeFilename), buffer);

    const url = `/uploads/${safeFilename}`;

    return NextResponse.json({ url }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "文件上传失败", code: 500 },
      { status: 500 }
    );
  }
}
