/**
 * How many people have raised their hand for GoodToLoad's next step.
 *
 *   npm run interest                   everything so far
 *   npm run interest -- 2026-12-10     since a date
 *
 * Counts, from the live database (MONGODB_URI in .env.local):
 *   - signups to each "tell me when it is ready" list;
 *   - data health check enquiries, split by whether they arrived through a
 *     GoodToLoad link (source "goodtoload") or from this site.
 *
 * Read only, and prints numbers only: no address, name or message, so the
 * output is safe to paste into a chat.
 *
 * A health check enquiry is one whose message names the service, which is
 * how the quote links pre-fill the form ("I would like a quote for: Data
 * health check."). Someone who deletes that line and writes their own is not
 * counted here, so treat the number as a floor.
 */

const fs = require("node:fs");
const path = require("node:path");
const dns = require("node:dns");
const { MongoClient } = require("mongodb");

function loadEnvLocal() {
  const file = path.join(__dirname, "..", ".env.local");
  if (!fs.existsSync(file)) return;
  for (const raw of fs.readFileSync(file, "utf8").split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

/** Connects, falling back to public DNS where the local resolver fails SRV lookups (see check-db.js). */
async function connect(uri) {
  const options = { serverSelectionTimeoutMS: 8000, connectTimeoutMS: 8000 };
  let client = new MongoClient(uri, options);
  try {
    await client.connect();
  } catch {
    // On this machine the local resolver sometimes refuses the SRV lookup and
    // sometimes just hangs until the timeout, so any first failure gets one
    // more try through public resolvers.
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
    await client.close().catch(() => {});
    client = new MongoClient(uri, options);
    await client.connect();
  }
  return client;
}

async function main() {
  loadEnvLocal();
  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB || "good_looking_digital";
  if (!uri) {
    console.error("MONGODB_URI is not set. Add it to .env.local.");
    process.exit(1);
  }

  const arg = process.argv[2];
  const since = arg ? new Date(`${arg}T00:00:00`) : null;
  if (arg && Number.isNaN(since.getTime())) {
    console.error(`"${arg}" is not a date. Use YYYY-MM-DD.`);
    process.exit(1);
  }

  const client = await connect(uri);
  try {
    const db = client.db(dbName);

    const signupFilter = since ? { signedUpAt: { $gte: since } } : {};
    const lists = await db
      .collection("signups")
      .aggregate([
        { $match: signupFilter },
        { $group: { _id: "$list", n: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ])
      .toArray();

    const healthCheck = {
      message: { $regex: "data health check", $options: "i" },
      ...(since ? { receivedAt: { $gte: since } } : {}),
    };
    const leads = db.collection("leads");
    const viaTool = await leads.countDocuments({
      ...healthCheck,
      source: "goodtoload",
    });
    const total = await leads.countDocuments(healthCheck);

    console.log(since ? `Since ${arg}:` : "So far:");
    if (!lists.length) console.log("  signups: none yet");
    for (const list of lists)
      console.log(`  signups to ${list._id}: ${list.n}`);
    console.log(
      `  data health check enquiries: ${total} (${viaTool} via GoodToLoad, ${total - viaTool} from the GLD site)`,
    );
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error("FAILED:", error.message);
  process.exit(1);
});
