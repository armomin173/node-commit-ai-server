// import axios from "axios";
// import { buildPrompt } from "./prompt.service.js";
// import { safeParseJSON } from "../utils/json.utils.js";
// import { cleanDiff } from "../utils/diff.utils.js";

// const HF_URL = process.env.HF_URL;
// const HF_TOKEN = process.env.HF_TOKEN;

// export const generateCommitFromDiff = async (rawDiff) => {
//   const diff = cleanDiff(rawDiff);

//   const prompt = buildPrompt(diff);

//   const response = await axios.post(
//     HF_URL,
//     {
//       inputs: prompt,
//       parameters: {
//         temperature: 0.2,
//         max_new_tokens: 300
//       }
//     },
//     {
//       headers: {
//         Authorization: `Bearer ${HF_TOKEN}`
//       },
//       timeout: 15000
//     }
//   );

//   const text = response.data[0]?.generated_text || "";

//   const parsed = safeParseJSON(text);

//   return {
//     ...parsed,
//     full: `${parsed.type}${parsed.scope ? `(${parsed.scope})` : ""}: ${parsed.title}\n\n${parsed.description}`
//   };
// };


import { InferenceClient } from "@huggingface/inference";
import { buildPrompt } from "./prompt.service.js";
import { safeParseJSON } from "../utils/json.utils.js";
import { cleanDiff } from "../utils/diff.utils.js";
import "dotenv/config";

const client = new InferenceClient(process.env.HF_TOKEN);
console.log("HF_TOKEN exists:", !!process.env.HF_TOKEN);
console.log("HF_MODEL:", process.env.HF_MODEL);

export const generateCommitFromDiff = async (rawDiff) => {
  const diff = cleanDiff(rawDiff);
  const prompt = buildPrompt(diff);

  const response = await client.chatCompletion({
  model: process.env.HF_MODEL,
  messages: [
    {
      role: "system",
      content: "You are a senior software engineer.",
    },
    {
      role: "user",
      content: buildPrompt(diff),
    },
  ],
  temperature: 0.2,
  max_tokens: 300,
});

  const text = response.choices?.[0]?.message?.content ?? "";

  const parsed = safeParseJSON(text);

  return {
    ...parsed,
    full: `${parsed.type}${parsed.scope ? `(${parsed.scope})` : ""}: ${parsed.title}\n\n${parsed.description}`,
  };
};
