// Reads the playlist's public embed page and saves its track IDs to tracks.json,
// so the page's shuffle button knows which songs it can pick from.
// Run with: node scripts/update-tracks.mjs
import { writeFileSync } from "node:fs";

const PLAYLIST_ID = "3KqU9vnh5cu8c9P3kmoG31";
const res = await fetch(`https://open.spotify.com/embed/playlist/${PLAYLIST_ID}`, {
  headers: { "user-agent": "Mozilla/5.0" },
});
if (!res.ok) throw new Error(`Spotify returned ${res.status}`);
const html = await res.text();

const ids = [...new Set([...html.matchAll(/spotify:track:([A-Za-z0-9]{22})/g)].map((m) => m[1]))];
if (ids.length === 0) throw new Error("No tracks found on the embed page; leaving tracks.json alone");

writeFileSync("tracks.json", JSON.stringify(ids, null, 2) + "\n");
console.log(`Saved ${ids.length} tracks`);
