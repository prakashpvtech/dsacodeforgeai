import fs from "fs";
import path from "path";

// In a real application, this would be a Postgres or MongoDB adapter.
// For this Beta / Netlify export, we use a local JSON file to simulate DB persistence.

const DATA_DIR = path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

export interface UserRecord {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  forcePasswordChange: boolean;
}

// Initialize default admin if file doesn't exist
function initDb() {
  if (!fs.existsSync(DATA_DIR)) {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    } catch (e) {
      console.warn("Could not create .data directory. Running in ephemeral/serverless mode.");
    }
  }

  if (!fs.existsSync(USERS_FILE)) {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@yourplatform.com";
    const adminHash = process.env.ADMIN_PASSWORD_HASH || "$2b$10$hFrUJowgSzitj/EXtqwmSO4a6q3yZhei7GUEWRoZm2tUgpFoh8e9G"; // TempAdmin@123

    const defaultUsers: Record<string, UserRecord> = {
      [adminEmail]: {
        id: "admin-1",
        email: adminEmail,
        name: "Platform Admin",
        passwordHash: adminHash,
        forcePasswordChange: true,
      }
    };
    
    try {
      fs.writeFileSync(USERS_FILE, JSON.stringify(defaultUsers, null, 2));
    } catch (e) {
      console.warn("Could not write users.json. Database will be ephemeral memory only.");
      return defaultUsers;
    }
  }
  
  try {
    const data = fs.readFileSync(USERS_FILE, "utf-8");
    return JSON.parse(data) as Record<string, UserRecord>;
  } catch (e) {
    return {};
  }
}

// In-memory fallback if file system is read-only (like Netlify serverless)
let memoryDb: Record<string, UserRecord> | null = null;

function getDb(): Record<string, UserRecord> {
  if (!memoryDb) {
    memoryDb = initDb();
  }
  return memoryDb;
}

function saveDb(db: Record<string, UserRecord>) {
  memoryDb = db;
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(db, null, 2));
  } catch (e) {
    console.warn("Serverless environment detected. User change saved to memory but won't persist across lambda cold starts.");
  }
}

export function getUserByEmail(email: string): UserRecord | null {
  const db = getDb();
  return db[email] || null;
}

export function updateUser(email: string, updates: Partial<UserRecord>) {
  const db = getDb();
  if (db[email]) {
    db[email] = { ...db[email], ...updates };
    saveDb(db);
  }
}
