import dotenv from "dotenv";
dotenv.config();

export const config = {
  HF_URL: process.env.HF_URL,
  HF_TOKEN: process.env.HF_TOKEN
};
