import crypto from "crypto";

export const hashString = (str) =>
  crypto.createHash("sha256").update(str).digest("hex");