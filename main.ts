import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Robot Vacuum Dating Bio — the bio a robot vacuum would post
// about itself: it cleans your floors, eats one sock, dies under your
// couch mid-date, and is looking for someone who charges it — emotionally
// and literally.
const bio =
  "Will clean your floors, eat one sock, and die under your couch mid-date. Looking for someone who charges me — emotionally and literally.";

// The gate requires 1–160 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (bio.length < 1 || bio.length > 160 || bio.trim().length === 0) {
  throw new Error(`bio must be 1-160 chars, got ${bio.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
