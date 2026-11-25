// 一个 Key,按任务切不同模型 —— 简单 / 批量任务给单价低的非推理型号,难任务给更强的型号,省成本。
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://cocodot.co/api/ai/v1",
  apiKey: process.env.COCODOT_API_KEY,
});

async function ask(model, prompt) {
  const r = await client.chat.completions.create({
    model,
    messages: [{ role: "user", content: prompt }],
  });
  return r.choices[0].message.content;
}

// 简单 / 批量任务 → 单价低、不先思考的非推理型号
console.log("[Qwen3.5 397B]  ", await ask("qwen3.5-397b-a17b", "把这句话翻译成英文:今天天气不错"));

// 难 / 关键任务 → 更强的型号
console.log("[Claude Opus 4.8]", await ask("mco-6", "用三步证明根号 2 是无理数"));
