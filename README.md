# cocodot AI API 示例 · 用 OpenAI SDK 在国内调 Claude / GPT / Gemini

> 在中国大陆,用你熟悉的 **OpenAI SDK**、改两个参数,就能调用 **Claude、GPT、Gemini** 以及 **Qwen、GLM、Kimi、DeepSeek** 等国产模型 —— 支付宝 / 微信支付(人民币)、USDT / USDC 充值,不用海外信用卡。
>
> 本仓库是 [cocodot](https://cocodot.co?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples) AI API 中转的**极简示例**(Python + Node.js),复制即可跑。

[English below ↓](#english)

---

## 为什么需要它

国内直接用 Claude、OpenAI 官方 API 有三道坎:

1. **支付** —— 官方只收海外信用卡,支付宝 / 微信付不进;
2. **网络** —— 官方端点在海外,国内直连高延迟、易超时;
3. **风控** —— 非常规手段调用容易触发封号。

cocodot 提供一个 **OpenAI 兼容**的接入:支付宝 / 微信支付(人民币)、USDT / USDC 充值,一个 Key 调多家模型,把 `base_url` 一换就能用,现有 OpenAI 代码几乎不动。

## 几分钟上手

1. 注册 [cocodot.co](https://cocodot.co?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)。验证邮箱领 $0.5 体验额度,首次充值后即可使用。
2. **完成首次充值**(支付宝 / 微信支付(人民币)、USDT / USDC,按 token 计费),并在控制台「实名认证」页填真实姓名(约 1 分钟、免费)—— 这两步做完才能调用 API
3. 在控制台 → AI 页创建一个 **API Key**(以 `cocodot-` 开头;OpenAI 官方 `sk-` 开头的 Key 在这里会返回 401)
4. 把这两个参数填进任意 OpenAI SDK 代码:
   - `base_url` = `https://cocodot.co/api/ai/v1`
   - `api_key` = 你的 `cocodot-` Key
5. `model` 填**调用代号**或官方名(见下表),其余按 OpenAI SDK 的标准写法;支持的参数见 [API 文档](https://cocodot.co/docs?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)

### Python
```bash
pip install openai
export COCODOT_API_KEY=cocodot-你的Key      # Windows: set COCODOT_API_KEY=...
python python/chat.py
```

### Node.js
```bash
cd node && npm install
export COCODOT_API_KEY=cocodot-你的Key
node chat.mjs
```

## 模型调用代号

| 模型 | `model` 代号 | 也可直接填官方名 |
|---|---|---|
| Claude Opus 4.8 | `mco-6` | `claude-opus-4-8` |
| Claude Sonnet 4.6 | `mcs-5` | `claude-sonnet-4-6` |
| Claude Haiku 4.5 | `mch-1` | `claude-haiku-4-5` |
| GPT-5.5 | `mog-6` | `gpt-5.5` |
| Gemini 3.1 Pro | `mgg-8` | `gemini-3.1-pro` |
| Qwen3.5 397B-A17B | `qwen3.5-397b-a17b` | (同代号) |

> - 不填 `model` 时,OpenAI 兼容端点用默认型号,当前为 Claude Haiku 4.5(`mch-1`),以 `GET https://cocodot.co/api/ai/models` 返回的 `defaultModel` 为准;默认型号可能调整,建议始终显式填写 `model`。
> - 更多型号(Claude Opus 5.5 / Sonnet 5.5、GPT-5.6、GLM、Kimi、DeepSeek 等)和推理模型的注意事项见 [MODELS.md](./MODELS.md);当前在售的完整列表与逐型号单价以 [模型与实时价格](https://cocodot.co/pricing?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples#models) 为准。
> - **一个 Key 切换 `model` 即可调不同模型**,方便做对比和容灾。已停服 / 已下架的型号返回 400,不会被换成别的型号。

## 示例

| 文件 | 作用 |
|---|---|
| `python/chat.py` · `node/chat.mjs` | 最简单的一次对话 |
| `python/stream.py` · `node/stream.mjs` | 流式输出 |
| `python/multi_model.py` · `node/multi-model.mjs` | 一个 Key,按任务切 Qwen / Claude(省成本) |
| `python/chatbot.py` · `node/chatbot.mjs` | 命令行多轮聊天机器人 |
| `python/batch_async.py` | 并发批量调用（适合批处理 / Agent） |

常用型号代号见 [MODELS.md](./MODELS.md)。

## 整合 LangChain / Vercel AI SDK / Cursor / Cline

因为是 OpenAI 兼容,主流框架和工具都能接,通常只改 `base_url` + `api_key`(详见 [`integrations/`](./integrations/)):

| 框架 / 工具 | 示例 |
|---|---|
| LangChain · Python | [`integrations/langchain_python.py`](./integrations/langchain_python.py) |
| LangChain · Node | [`integrations/langchain_node.mjs`](./integrations/langchain_node.mjs) |
| Vercel AI SDK | [`integrations/vercel-ai-sdk.mjs`](./integrations/vercel-ai-sdk.mjs) |
| Cursor / Cline / Roo Code / Claude Code | [配置说明](./integrations/README.md) |

## 说明

- 接口是 **OpenAI 格式**(`/chat/completions`),适配 OpenAI SDK,以及 **Cursor / Cline** 等支持自定义 OpenAI 端点的工具。
- **Claude Code** 走 Anthropic 专有格式,不吃本 OpenAI 接口 —— 但 cocodot 另有 **Anthropic 兼容端点**(BETA),设 `ANTHROPIC_BASE_URL=https://cocodot.co/api/ai` 即可让 Claude Code 直连,见 [Claude Code 国内直连教程](https://cocodot.co/hub/claude-code-china-direct?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)。官方 Claude.ai 网页版不适用。
- 验证邮箱领 $0.5 体验额度,首次充值后即可使用。调用 API 前需完成首次充值和实名认证;每次调用前会按输入和 `max_tokens` 估算最多可能花的钱,余额不够会返回 402。
- 流式响应会附带 usage:最后一个 chunk 可能只有 usage、`choices` 为空,遍历时先判断 `chunk.choices`(本仓库示例已处理)。
- 部分型号是推理模型(如 `deepseek-v4.1-flash`、`qwen3.6-flash`),回答前先消耗思考 token、计入输出;高频 / 批量任务建议用 `qwen3.5-397b-a17b` 或 `mch-1`,详见 [MODELS.md](./MODELS.md)。

## 常见问题

**用什么付费?** 支付宝 / 微信支付(人民币)、USDT / USDC 充值,不用海外信用卡;按 token 计费,无订阅。验证邮箱领 $0.5 体验额度,首次充值后即可使用。

**和官方 OpenAI / Claude 用法一样吗?** 基本一样 —— OpenAI 兼容,改 `base_url` + `api_key` 即可,现有代码几乎不动;支持哪些参数见 [API 文档](https://cocodot.co/docs?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)。

**能用 Claude Code 吗?** 能(BETA)。Claude Code 走 Anthropic 专有格式(`/v1/messages`),本仓库的 OpenAI 接口不适用,但 cocodot 提供了 Anthropic 兼容端点:`export ANTHROPIC_BASE_URL=https://cocodot.co/api/ai` + `export ANTHROPIC_AUTH_TOKEN=你的Key` 即可直连,详见 [教程](https://cocodot.co/hub/claude-code-china-direct?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)。Cursor / Cline 这类 OpenAI 兼容工具走本仓库的方式。

**支持哪些模型?** Claude、GPT、Gemini,以及 Qwen、GLM、Kimi、DeepSeek 等国产模型,常用代号见 [MODELS.md](./MODELS.md),一个 Key 切换 `model` 调用;当前在售的完整列表以 [模型与实时价格](https://cocodot.co/pricing?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples#models) 为准。

**照旧代码调 `deepseek-v3.2` 报 400?** 这个型号已不在售(本仓库早期示例用过它)。高频 / 批量任务改用 `qwen3.5-397b-a17b` 或 `mch-1`;要用 DeepSeek 填 `deepseek-v4.1-flash`(推理模型)。返回 400 的请求不扣费。

## 延伸阅读

- [cocodot API 文档](https://cocodot.co/docs?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)
- [2026 国内接入 Claude / ChatGPT API 完全指南](https://cocodot.co/hub/claude-gpt-api-china-guide?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)
- [Claude / OpenAI API 人民币充值:支付宝直充,不用海外卡](https://cocodot.co/hub/ai-api-alipay-cny-recharge?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)
- [Cursor / Cline 接入国内中转 API](https://cocodot.co/hub/cursor-cline-openai-relay-china?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)

---

## English

Minimal examples for calling **Claude / GPT / Gemini, plus Chinese models such as Qwen / GLM / Kimi / DeepSeek, via the OpenAI SDK from mainland China**, using [cocodot](https://cocodot.co?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples)'s OpenAI-compatible API — top up with Alipay / WeChat Pay (RMB) or USDT / USDC, no overseas credit card needed.

Set `base_url` to `https://cocodot.co/api/ai/v1`, use your cocodot API key (it starts with `cocodot-`; `sk-` keys get 401), and pick a model code (`mco-6` = Claude Opus 4.8, `mch-1` = Claude Haiku 4.5, `mog-6` = GPT-5.5, `mgg-8` = Gemini 3.1 Pro, `qwen3.5-397b-a17b` = Qwen3.5 397B-A17B) or the official model name (e.g. `claude-opus-4-8`, `gpt-5.5`). Everything else is standard OpenAI SDK — supported parameters are listed in the [API docs](https://cocodot.co/docs?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples). Current models and per-model prices: [pricing page](https://cocodot.co/pricing?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples#models).

```python
from openai import OpenAI

client = OpenAI(base_url="https://cocodot.co/api/ai/v1", api_key="cocodot-YOUR_KEY")
r = client.chat.completions.create(
    model="mco-6",  # Claude Opus 4.8
    messages=[{"role": "user", "content": "Hello"}],
)
print(r.choices[0].message.content)
```

**Notes:** OpenAI-compatible (works with OpenAI SDK, Cursor, Cline). **Claude Code** is also supported via cocodot's Anthropic-compatible endpoint (beta): set `ANTHROPIC_BASE_URL=https://cocodot.co/api/ai` — see the [guide](https://cocodot.co/claude-code?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples). Verify your email for $0.5 bonus credit — usable after your first top-up. Calling the API requires that first top-up plus identity verification (your real name) in the console. Some models are reasoning models (e.g. `deepseek-v4.1-flash`, `qwen3.6-flash`); for cheap batch work use `qwen3.5-397b-a17b` or `mch-1` — see [MODELS.md](./MODELS.md). `deepseek-v3.2`, used in earlier versions of these examples, is no longer available and returns 400.

## License

[MIT](./LICENSE)
