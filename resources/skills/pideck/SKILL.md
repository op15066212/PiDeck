---
name: pideck
description: "PiDeck 桌面端内置能力总入口：生成图片（画图/海报/头像/logo）、排查或扩展供应商用量/余额/额度、诊断 PiDeck 故障（会话起不来、pi 连不上、报错、卡顿）、用 PiDeck 本机 HTTP API 查会话状态、给别的窗口发消息、重启会话。用户提到生图、用量查询、PiDeck 出问题、多窗口/跨会话协作、用脚本或别的 agent 控制 PiDeck 时先读本技能，再按路由表只读对应的那一份参考。Use for PiDeck image generation, usage probe, diagnostics, web API."
---

# PiDeck 内置能力（路由）

本技能是入口，不是手册。正文按任务拆在 `references/` 下，**一次只读匹配的那一份**；读完再动手，不要把所有参考都读一遍。

## 路由表

| 任务 / 用户说法 | 读这一份 | 里面有什么 |
|---|---|---|
| 生成图片：画一张、海报、头像、logo、参考图、改图 | `references/image-gen.md` | 读 PiDeck 生图配置，调 OpenAI 兼容图片 API，把图存到项目目录 |
| 供应商用量、余额、额度、点数；用量不显示；给某个供应商加用量查询 | `references/usage-probe.md` | 先判内置模板，再用四种弹窗模板，最后才写 usage-probes.json 探针 |
| PiDeck 出问题：会话起不来、pi 连不上、应用报错、卡顿、闪退、模型列表空 | `references/pideck-doctor.md` | 让用户导出「问题反馈 → 环境诊断」报告，按故障模式定位 |
| 查 PiDeck 会话状态、时间线、todo、子 agent；给别的窗口发消息、等它干完；重启或停启会话；改运行时与记录 | `references/web-api/connect.md` 起 | 先读连接与身份（§0–§2），再按其中索引读 read / message / collaboration / restart / actions / boundaries；项目、智能体、模型、用量、DSH 面板与插件、检索见 `references/web-api/endpoints.md` |

路径都相对本 `SKILL.md` 所在目录；web-api 的节号索引写在每份文件开头。

## 规则

每条规则按依赖类型理论的四件写：形成（命题）· 引入（命令 + 期望）· 消去（第二入口）· 反例（具体输入）。

| 件 | 内容 |
| --- | --- |
| 形成 | 一份任务对应路由表里唯一一行；只读那一行的文件 |
| 引入 | `ls references/` → 0，输出里出现该行的文件名 |
| 消去 | 从 `references/web-api/connect.md` 顶部索引进入同一份文件 |
| 反例 | 用户说「画一张图」，却打开 `usage-probe.md` |

| 件 | 内容 |
| --- | --- |
| 形成 | 读不到文件时按「未验证」报告，不凭记忆补内容 |
| 引入 | `test -f references/image-gen.md; echo $?` → 0 |
| 消去 | 回答里指名缺哪一份文件、请用户确认是否删了 |
| 反例 | 文件不在，却写出接口的返回字段 |

| 件 | 内容 |
| --- | --- |
| 形成 | 用户说停用某能力时，技能里有也不执行 |
| 引入 | 用户原话里出现「不要用」「停用」+ 能力名 → 记下并跳过 |
| 消去 | 在回答里复述「按你说的不用 X」 |
| 反例 | 用户说不要生图，仍然调图片接口 |

## 不适用

- 改 PiDeck 源码、修 pi 本体：读项目自己的 `AGENTS.md` 与 `docs/`，不要用本技能。
- 终端里直接跑的 pi（TUI）没有 PiDeck 的窗口与 HTTP 服务，web-api 那套不适用。
