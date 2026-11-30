import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Robot Vacuum Dating Bio — the bio a robot vacuum would post
// about itself: it cleans your floors, eats one sock, dies under your
// couch mid-date, and is looking for someone who charges it — emotionally
// and literally.
const bio =
  "Will clean your floors, eat one sock, and die under your couch mid-date. Looking for someone who charges me — emotionally and literally.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
