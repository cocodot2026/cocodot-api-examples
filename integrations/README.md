# 框架与工具整合

cocodot 是 **OpenAI 兼容**接口,所以几乎所有支持"自定义 OpenAI 端点"的框架/工具都能接 —— 通常只改 `base_url`(或 `baseURL`)+ `api_key` 两个值。

接入地址:`https://cocodot.co/api/ai/v1` · 在 [cocodot.co](https://cocodot.co) 注册 → 首次充值(支付宝 / 微信支付(人民币)、USDT / USDC)并完成实名认证 → 控制台建 Key(`cocodot-` 开头)。`model` 填代号(如 `mco-6`)或官方名(如 `claude-opus-4-8`)都行。

## LangChain
- Python:`langchain_python.py`(`pip install langchain-openai`)
- Node:`langchain_node.mjs`(`npm i @langchain/openai @langchain/core`)

关键:把 `ChatOpenAI` 的 `base_url`/`configuration.baseURL` 指向 cocodot,`model` 填代号(如 `mco-6`)。

## Vercel AI SDK
- `vercel-ai-sdk.mjs`(`npm i ai @ai-sdk/openai`)

用 `createOpenAI({ baseURL, apiKey })` 造一个 provider,再 `generateText({ model: cocodot.chat("mog-6"), ... })`。要写 `cocodot.chat(...)`:新版 `@ai-sdk/openai` 里直接写 `cocodot("mog-6")` 默认走 `/responses` 接口,cocodot 只提供 `/chat/completions`。

## Cursor
Settings → **Models**:
- API Keys:把你的 cocodot Key(`cocodot-` 开头)填进 **OpenAI API Key**
- 打开 **Override OpenAI Base URL**,填 `https://cocodot.co/api/ai/v1`
- 在模型列表添加要用的官方名或代号(如 `gpt-5.5`,即 `mog-6` = GPT-5.5),点 Verify

详见教程:[Cursor / Cline 接入国内中转 API](https://cocodot.co/hub/cursor-cline-openai-relay-china)

## Cline / Roo Code(VS Code 插件)
设置里 API Provider 选 **OpenAI Compatible**:
- Base URL:`https://cocodot.co/api/ai/v1`
- API Key:你的 cocodot Key(`cocodot-` 开头)
- Model:代号或官方名(如 `mco-6` / `claude-opus-4-8`)

## Claude Code(Anthropic 兼容端点,BETA)
Claude Code 用的是 Anthropic 专有格式(`/v1/messages`),不走上面的 OpenAI 接口,要接 cocodot 的 **Anthropic 兼容端点**。注意这里的地址**不带 `/v1`**:

```bash
export ANTHROPIC_BASE_URL=https://cocodot.co/api/ai
export ANTHROPIC_AUTH_TOKEN=cocodot-你的Key
claude
```

详见 [Claude Code 国内直连教程](https://cocodot.co/hub/claude-code-china-direct)。

## 不适用
**官方 Claude.ai 网页版**不能接 cocodot 的 API。
