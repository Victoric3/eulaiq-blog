// Build research/gsc-service-account.json from the existing EulaIQ Firebase
// service account in EulaIQ-server/config.env (project eulaiqapp).
// The SA email then gets added to Search Console as a Restricted user via the browser.
import fs from "node:fs";

const env = fs.readFileSync("C:/Users/pharm victor/Desktop/Coding/EulaIQ/EulaIQ-server/config.env", "utf8");
const grab = (name) => {
  const m = env.match(new RegExp(`^${name}=(.*)$`, "m"));
  if (!m) throw new Error(`${name} not found in config.env`);
  return m[1].trim();
};

const project = grab("FIREBASE_PROJECT_ID");
const email = grab("FIREBASE_CLIENT_EMAIL");
let key = grab("FIREBASE_PRIVATE_KEY");
// The env stores the key with literal \n sequences; convert to real newlines.
key = key.replace(/\\n/g, "\n").replace(/^"|"$/g, "");

if (!key.includes("BEGIN PRIVATE KEY")) throw new Error("Private key did not parse correctly");

const sa = {
  type: "service_account",
  project_id: project,
  private_key_id: "firebase-adminsdk-fbsvc",
  private_key: key,
  client_email: email,
  client_id: "",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url: `https://www.googleapis.com/robot/v1/metadata/x509/${encodeURIComponent(email)}`,
};

const out = "C:/Users/pharm victor/Desktop/Coding/Blogs/Eulaiq/research/gsc-service-account.json";
fs.writeFileSync(out, JSON.stringify(sa, null, 2));
// Do not print the key. Confirm shape only.
console.log(`wrote ${out}`);
console.log(`project: ${project}`);
console.log(`service account email: ${email}`);
console.log(`key length: ${key.length} chars, starts with: ${key.slice(0, 30)}...`);
