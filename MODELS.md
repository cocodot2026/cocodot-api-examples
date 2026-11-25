# 模型代号对照

调用时把 `model` 填成下面的**代号**,也可以直接填官方名(如 `claude-opus-4-8`、`gpt-5.5`)—— 路由与计费完全一致,大小写不敏感。一个 Key 切换 `model` 即可调不同模型。

> 下表是 2026-11-25 核对过的**常用型号,不是完整清单**,代号会随上架 / 停服变化。当前在售的完整列表以这两处为准:
> - [模型与实时价格](https://cocodot.co/pricing?utm_source=github&utm_medium=readme&utm_campaign=cocodot-api-examples#models)(含逐型号单价)
> - 机读:`GET https://cocodot.co/api/ai/v1/models`(公开,无需鉴权)

## 海外模型

| 模型 | 代号 | 官方名(也可直接填) | 备注 |
|---|---|---|---|
| Claude Opus 5.5 | `mco-8` | `claude-opus-5-5` | 推理模型 |
| Claude Sonnet 5.5 | `mcs-7` | `claude-sonnet-5-5` | |
| Claude Opus 4.8 | `mco-6` | `claude-opus-4-8` | 本仓库示例里的「难任务」型号 |
| Claude Sonnet 4.6 | `mcs-5` | `claude-sonnet-4-6` | |
| Claude Haiku 4.5 | `mch-1` | `claude-haiku-4-5` | 默认型号(OpenAI 兼容端点不填 `model` 时用它);非推理 |
| GPT-5.6 Sol / Terra / Luna | `mog-8-s` / `mog-8-t` / `mog-8-l` | `gpt-5.6-sol` / `gpt-5.6-terra` / `gpt-5.6-luna` | |
| GPT-5.5 | `mog-6` | `gpt-5.5` | |
| Gemini 3.1 Pro | `mgg-8` | `gemini-3.1-pro` | |
| Gemini 3 Flash | `mgg-7` | `gemini-3-flash` | |

## 国产模型

| 模型 | 代号 | 备注 |
|---|---|---|
| Qwen3.5 397B-A17B | `qwen3.5-397b-a17b` | 非推理,直接回答;本仓库示例里的「批量 / 简单任务」型号 |
| Qwen 3.6 Flash / Qwen3.6 Plus | `qwen3.6-flash` / `qwen3.6-plus` | 推理模型 |
| DeepSeek V4.1 Flash | `deepseek-v4.1-flash` | 推理模型;官方名 `deepseek-chat` 也会落到它 |
| GLM-5.3 | `glm-5.3` | 推理模型 |
| Kimi K2.7 Code | `kimi-k2.7-code` | |

## 推理模型要注意

标「推理模型」的型号回答前会先消耗思考 token,这部分计入输出:`max_tokens` 给太小可能拿到空回复,也可能产出超过 `max_tokens` 的 token(按实际用量计费)。用它们时把 `max_tokens` 给足;**高频 / 批量的便宜任务别用推理模型**,用 `qwen3.5-397b-a17b` 或 `mch-1`。

> 省钱思路:**高频 / 简单 / 批量任务**用非推理、单价低的型号(如 `qwen3.5-397b-a17b`),**难 / 关键任务**用更强的型号(如 `mco-6`)。示例见 `python/multi_model.py` 与 `node/multi-model.mjs`。

## 旧代号已停服 / 不在售

已停服或不在售的型号调用返回 400,不会被换成别的型号;返回 400 的请求不扣费。

| 旧代号 | 现状 | 改用 |
|---|---|---|
| `deepseek-v3.2`(本仓库早期示例用过) | 不在售 | 批量 / 简单任务:`qwen3.5-397b-a17b` 或 `mch-1`;要 DeepSeek:`deepseek-v4.1-flash`(推理模型) |
| `qwen-flash`、`qwen3.5-flash`、`qwen3.5-35b-a3b` | 2026-11-04 起停服 | `qwen3.5-397b-a17b` |
| 不带版本的 Qwen 名(如 `qwen`、`qwen-turbo`) | 返回 400 | 填带版本的 Qwen 型号,如 `qwen3.5-397b-a17b` |
