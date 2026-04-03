import { NextRequest, NextResponse } from "next/server";
import Database from "better-sqlite3";
import path from "path";

const db = new Database(path.join(process.cwd(), "bank.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    username TEXT,
    password TEXT,
    balance INTEGER
  )
`);

const existing = db.prepare("SELECT * FROM users WHERE username = 'admin'").get();
if (!existing) {
  db.prepare("INSERT INTO users (username, password, balance) VALUES (?, ?, ?)").run("admin", "supersecret123", 50000);
  db.prepare("INSERT INTO users (username, password, balance) VALUES (?, ?, ?)").run("alice", "password123", 12000);
}

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  // VULNERABLE: raw string interpolation — SQL injection possible
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  try {
    const user = db.prepare(query).get() as any;
    if (user) {
      return NextResponse.json({ message: `Welcome back, ${user.username}! Balance: $${user.balance}` });
    } else {
      return NextResponse.json({ message: "Invalid username or password." });
    }
  } catch (err: any) {
    return NextResponse.json({ message: `DB Error: ${err.message}` });
  }
}