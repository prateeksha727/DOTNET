import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const users = []; // replace with PostgreSQL table in production

export async function register(req, res) {
  const { email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const user = { id: randomUUID(), email, passwordHash: hash, role: "user" };
  users.push(user);
  res.json({ id: user.id, email: user.email });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign({ sub: user.id, email: user.email, role: user.role }, env.jwtSecret, { expiresIn: "7d" });
  res.json({ token });
}

export async function oauthCallback(req, res) {
  // In real deployment, exchange provider code for profile and issue JWT.
  res.json({ message: "OAuth callback stub", provider: req.params.provider });
}
