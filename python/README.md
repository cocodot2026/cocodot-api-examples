# Python 示例

```bash
pip install -r requirements.txt
export COCODOT_API_KEY=cocodot-你的Key      # Windows: set COCODOT_API_KEY=...
python chat.py
```

| 文件 | 作用 |
|---|---|
| `chat.py` | 一次对话 |
| `stream.py` | 流式输出 |
| `multi_model.py` | 一个 Key 切多模型(省成本) |
| `chatbot.py` | 命令行多轮聊天机器人 |
| `batch_async.py` | 并发批量调用 |

`base_url` 固定为 `https://cocodot.co/api/ai/v1`。在 [cocodot.co](https://cocodot.co) 注册 → 首次充值(支付宝 / 微信支付(人民币)、USDT / USDC)并完成实名认证 → 控制台建 Key(`cocodot-` 开头)。模型代号见 [仓库主页](../README.md#模型调用代号)。
