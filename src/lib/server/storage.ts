import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { checkUploadMeta } from "@/lib/forms/schemas";

/**
 * Private file storage for pitch decks.
 * - "local": ./storage/uploads (outside /public — never directly downloadable)
 * - "s3":    any S3-compatible bucket (AWS S3, Cloudflare R2, …); keep the bucket private.
 */

const LOCAL_ROOT = path.join(process.cwd(), "storage", "uploads");

const MIME: Record<string, string> = {
  ".pdf": "application/pdf",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

export type StoredFile = { key: string; originalName: string; size: number; contentType: string };

/** Verify the file really is a PDF / PPT / PPTX by its leading bytes, not just its name. */
function sniff(buf: Buffer, ext: string) {
  if (ext === ".pdf") return buf.subarray(0, 5).toString("latin1") === "%PDF-";
  if (ext === ".pptx") return buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04; // ZIP
  if (ext === ".ppt") return buf.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])); // OLE2
  return false;
}

export class UploadError extends Error {}

export async function storeUpload(file: File, folder: string): Promise<StoredFile> {
  const metaError = checkUploadMeta(file);
  if (metaError) throw new UploadError(metaError);

  const ext = path.extname(file.name).toLowerCase();
  const buf = Buffer.from(await file.arrayBuffer());
  if (!sniff(buf, ext)) throw new UploadError("The file does not appear to be a valid PDF, PPT or PPTX document");

  const now = new Date();
  const key = `${folder}/${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${randomUUID()}${ext}`;
  const contentType = MIME[ext];
  const originalName = file.name.replace(/[^\w.\- ()]/g, "_").slice(0, 150);

  if (process.env.STORAGE_DRIVER === "s3") {
    const { S3Client, PutObjectCommand } = await import("@aws-sdk/client-s3");
    const client = s3Client(S3Client);
    await client.send(
      new PutObjectCommand({
        Bucket: requiredEnv("S3_BUCKET"),
        Key: key,
        Body: buf,
        ContentType: contentType,
        ContentDisposition: `attachment; filename="${originalName}"`,
      }),
    );
  } else {
    const target = path.join(LOCAL_ROOT, key);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, buf, { flag: "wx" });
  }

  return { key, originalName, size: file.size, contentType };
}

/** Read a stored file back (used by the authenticated admin download route). */
export async function readUpload(key: string): Promise<{ body: Uint8Array; contentType: string }> {
  if (!/^[\w-]+\/\d{4}\/\d{2}\/[\w-]+\.(pdf|pptx?)$/.test(key)) throw new UploadError("Invalid file key");
  const contentType = MIME[path.extname(key)];
  if (process.env.STORAGE_DRIVER === "s3") {
    const { S3Client, GetObjectCommand } = await import("@aws-sdk/client-s3");
    const res = await s3Client(S3Client).send(new GetObjectCommand({ Bucket: requiredEnv("S3_BUCKET"), Key: key }));
    return { body: await res.Body!.transformToByteArray(), contentType };
  }
  return { body: await readFile(path.join(LOCAL_ROOT, key)), contentType };
}

function s3Client(S3Client: typeof import("@aws-sdk/client-s3").S3Client) {
  return new S3Client({
    region: process.env.S3_REGION || "auto",
    endpoint: process.env.S3_ENDPOINT || undefined,
    credentials: {
      accessKeyId: requiredEnv("S3_ACCESS_KEY_ID"),
      secretAccessKey: requiredEnv("S3_SECRET_ACCESS_KEY"),
    },
  });
}

function requiredEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing environment variable ${name}`);
  return v;
}
