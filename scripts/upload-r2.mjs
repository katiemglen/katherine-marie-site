import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { readFileSync, readdirSync, statSync, existsSync } from "fs";
import { join, relative, extname } from "path";

// Credentials come from environment variables only (never hardcode them).
// If they are not already set, optionally load the private env file on this machine.
const ENV_FILE = "/home/box/.config/katherine-marie-r2.env";
const REQUIRED = ["R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_ENDPOINT", "R2_BUCKET"];

if (REQUIRED.some((name) => !process.env[name]) && existsSync(ENV_FILE)) {
  for (const line of readFileSync(ENV_FILE, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim().replace(/^export\s+/, "");
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

const missing = REQUIRED.filter((name) => !process.env[name]);
if (missing.length) {
  console.error(`Missing R2 environment variables: ${missing.join(", ")}`);
  process.exit(1);
}

const client = new S3Client({
  region: "auto",
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

const BUCKET = process.env.R2_BUCKET;
const CONCURRENCY = 15;
const BASE = join(process.cwd(), "public/images");

const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".gif": "image/gif", ".webp": "image/webp" };

function walk(dir) {
  let files = [];
  for (const f of readdirSync(dir)) {
    const full = join(dir, f);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

const files = walk(BASE);
console.log(`Found ${files.length} files to upload`);

let uploaded = 0, errors = 0;

async function upload(filePath) {
  const key = "images/" + relative(BASE, filePath);
  const ext = extname(filePath).toLowerCase();
  const contentType = MIME[ext] || "application/octet-stream";
  try {
    await client.send(new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: readFileSync(filePath),
      ContentType: contentType,
    }));
    uploaded++;
    if (uploaded % 100 === 0) console.log(`Uploaded ${uploaded}/${files.length}`);
  } catch (e) {
    errors++;
    console.error(`ERROR ${key}: ${e.message}`);
  }
}

// Process with concurrency limit
const queue = [...files];
async function worker() {
  while (queue.length) {
    const f = queue.shift();
    if (f) await upload(f);
  }
}

const workers = Array.from({ length: CONCURRENCY }, () => worker());
await Promise.all(workers);

console.log(`\nDone! Uploaded: ${uploaded}, Errors: ${errors}, Total: ${files.length}`);
