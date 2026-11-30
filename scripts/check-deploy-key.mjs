// Prints the SHAPE of CONVEX_DEPLOY_KEY into the build log, never the value.
// Temporary: helps debug a deploy key that Convex rejects. Safe to delete once deploys pass.
const k = process.env.CONVEX_DEPLOY_KEY;
const say = (m) => console.log(`[key check] ${m}`);
if (k === undefined) {
  say("CONVEX_DEPLOY_KEY is NOT SET in this build");
} else {
  say(`is set, length ${k.length}`);
  say(`starts with "prod:": ${k.startsWith("prod:")}`);
  say(`contains "|": ${k.includes("|")}`);
  say(`first 4 characters: ${JSON.stringify(k.slice(0, 4))}`);
  say(`has spaces or line breaks: ${/\s/.test(k)}`);
  say(`wrapped in quotes: ${/^["'`]|["'`]$/.test(k)}`);
}
const others = Object.keys(process.env).filter((n) => /CONVEX/.test(n) && n !== "CONVEX_DEPLOY_KEY");
say(`other Convex variables present: ${others.length ? others.join(", ") : "none"}`);
say(`Vercel environment: ${process.env.VERCEL_ENV ?? "unknown"}`);
