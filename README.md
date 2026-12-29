# Breakout Radar — Free Google Trends Breakout API, Remote MCP Server & AI Research Hub

[![Live Radar](https://img.shields.io/badge/Live%20Radar-www.qyqr.site-0f62fe?style=flat-square)](https://www.qyqr.site/en)
[![Remote MCP](https://img.shields.io/badge/Remote%20MCP-No%20API%20Key-0ea5e9?style=flat-square)](https://www.qyqr.site/en/developers)
[![Free JSON API](https://img.shields.io/badge/Free%20JSON%20API-OpenAPI%203.1-14b8a6?style=flat-square)](https://www.qyqr.site/openapi.json)
[![Free Tools](https://img.shields.io/badge/Free%20Tools-70%2B%20Live%20Apps-10b981?style=flat-square)](https://www.qyqr.site/tools)
[![SEO & GEO Hub](https://img.shields.io/badge/Research%20Hub-seo.qyqr.site-6366f1?style=flat-square)](https://seo.qyqr.site/en/)

**Breakout Radar** is a free, zero-API-key **Google Trends Breakout tracker, public JSON API, and Remote MCP server** monitoring 7-day search surges (+500% / +1,000%) across 16 global markets (`US, GB, CA, AU, DE, FR, IT, JP, KR, IN, ID, BR, MX, PK, BD, NG`), paired with 70+ live browser micro-tools and a 24h bilingual AI SEO & GEO research hub.

> **Live Links & Machine-Readable Endpoints (CC BY 4.0 · $0 · No Key)**
> - **Free API & Remote MCP Docs**: https://www.qyqr.site/en/developers ([中文文档](https://www.qyqr.site/developers))
> - **Remote MCP Endpoint**: `https://www.qyqr.site/mcp` ([Discovery Manifest](https://www.qyqr.site/.well-known/mcp.json))
> - **Live JSON Feed & OpenAPI**: https://www.qyqr.site/api/geo/feed.json · [OpenAPI 3.1](https://www.qyqr.site/openapi.json) · [llms.txt](https://www.qyqr.site/llms.txt)
> - **Global Breakout Radar**: https://www.qyqr.site ([English](https://www.qyqr.site/en)) · **Free Tools**: https://www.qyqr.site/tools
> - **Bilingual Trend & GEO Research Hub**: https://seo.qyqr.site/en/ ([中文版](https://seo.qyqr.site/)) · **YouTube**: https://www.youtube.com/@eezzp

---

## Quick Start: Connect Remote MCP Server (Zero Key)

Add Breakout to **Claude Desktop, Cursor, Windsurf, or any MCP-compatible AI agent**:

```json
{
  "mcpServers": {
    "breakout": {
      "url": "https://www.qyqr.site/mcp",
      "transport": "streamable-http"
    }
  }
}
```

**Public Read-Only MCP Tools (`$0`, no auth):**
- `get_breakout_trends` — Filter latest +500% / +1,000% rising Google Trends by `region` (16 markets), `growth`, `hideNews`, and `limit`.
- `get_trend_detail` — Get regional surge breakdown, volume floor, related rising queries, and bilingual summary for any archived term.
- `list_free_tools` — Search 70+ published zero-login interactive calculators, checklists, and guides.
- `breakout_sync_status` — Inspect snapshot date, collection timestamp, and 16-market coverage count.

### Quick Start: Free Public JSON API (`curl`)

```bash
# 1) Fetch structured 16-market breakout trends + live tools JSON feed
curl -s "https://www.qyqr.site/api/geo/feed.json" | jq '.topTrends[:5]'

# 2) Query +1,000% non-news rising terms directly via REST
curl -s "https://www.qyqr.site/api/board?hideNews=1&growth=1000&sort=volume&dir=desc"

# 3) Call Remote MCP over plain HTTP JSON-RPC 2.0
curl -s -X POST "https://www.qyqr.site/mcp" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_breakout_trends","arguments":{"region":"US","growth":1000,"limit":5}}}'
```

---

## What It Does

### 1. 16-Market 7-Day Breakout Radar (`www.qyqr.site`)
- Tracks surging search terms reaching **500%+** and **1000%+** growth bands across 16 markets (`US, GB, CA, AU, DE, FR, IT, JP, KR, IN, ID, BR, MX, PK, BD, NG`).
- Identifies cross-market resonance terms spiking simultaneously in multiple countries.
- Pairs trend discovery with live **11-TLD RDAP domain availability checks** and structured demand evaluation.

### 2. Free Zero-Login Interactive Tools (`www.qyqr.site/tools`)
Built directly from emerging search demand—no account required, runs directly in the browser:
- [AI API Token Cost Calculator](https://www.qyqr.site/tools/ai-api-token-cost-calculator) — Estimate and compare LLM API token costs across models and workloads ([EN](https://www.qyqr.site/en/tools/ai-api-token-cost-calculator)).
- [SEO Domain Opportunity Scorer](https://www.qyqr.site/tools/seo-domain-opportunity-scorer) — Score domain candidates across commercial intent, length, and extension fit ([EN](https://www.qyqr.site/en/tools/seo-domain-opportunity-scorer)).
- [SaaS MRR Breakeven Planner](https://www.qyqr.site/tools/saas-mrr-breakeven-planner) — Model monthly recurring revenue, churn, and breakeven timelines ([EN](https://www.qyqr.site/en/tools/saas-mrr-breakeven-planner)).
- [Technical SEO Launch Checker](https://www.qyqr.site/tools/technical-seo-launch-checker) — Interactive pre-launch technical SEO & GEO readiness checklist ([EN](https://www.qyqr.site/en/tools/technical-seo-launch-checker)).
- [AI Encryption Guide](https://www.qyqr.site/tools/ai-encryption) — Interactive reference on AI data privacy and encryption workflows ([EN](https://www.qyqr.site/en/tools/ai-encryption)).

### 3. Automated Bilingual SEO & GEO Research Hub (`seo.qyqr.site`)
- Continuously screens newly surging search terms for supply gaps, filters noise, and publishes structured bilingual research guides and daily search digests.
- Implements clean Schema.org structured data (`Dataset`, `Article`, `FAQPage`, `BreadcrumbList`) and IndexNow notifications.
- **Featured Pillar Guides**:
  - [Google Trends Breakout Keywords Guide](https://seo.qyqr.site/en/guides/google-trends-breakout-keywords-guide) ([中文版](https://seo.qyqr.site/guides/google-trends-breakout-keywords-guide))
  - [Trending Keyword RDAP Domain Research Playbook](https://seo.qyqr.site/en/guides/trending-keyword-domain-sniping-playbook) ([中文版](https://seo.qyqr.site/guides/trending-keyword-domain-sniping-playbook))
  - [GEO & AI Search Optimization Guide](https://seo.qyqr.site/en/guides/geo-seo-optimization-for-ai-search) ([中文版](https://seo.qyqr.site/guides/geo-seo-optimization-for-ai-search))
  - [16-Region Search Trends Arbitrage](https://seo.qyqr.site/en/guides/global-16-regions-search-trends-arbitrage) ([中文版](https://seo.qyqr.site/guides/global-16-regions-search-trends-arbitrage))

---

<!-- DAILY_SNAPSHOT_START -->

## Daily Snapshot — 2026-12-29

### Global Breakout Trends

| Search term | Markets | Growth band |
| --- | --- | --- |
| [harry potter tv series](https://www.qyqr.site/trend/harry%20potter%20tv%20series) | 4 | 1000%+ |
| [noël](https://www.qyqr.site/trend/no%C3%ABl) | 2 | 1000%+ |
| [clint eastwood movies](https://www.qyqr.site/trend/clint%20eastwood%20movies) | 1 | 1000%+ |
| [king movie collection](https://www.qyqr.site/trend/king%20movie%20collection) | 1 | 1000%+ |
| [clint eastwood](https://www.qyqr.site/trend/clint%20eastwood) | 10 | 1000%+ |
| [jarman impey](https://www.qyqr.site/trend/jarman%20impey) | 1 | 1000%+ |
| [is today a bank holiday](https://www.qyqr.site/trend/is%20today%20a%20bank%20holiday) | 1 | 1000%+ |
| [irandu vaanam](https://www.qyqr.site/trend/irandu%20vaanam) | 1 | 1000%+ |
| [judith lefeber](https://www.qyqr.site/trend/judith%20lefeber) | 1 | 1000%+ |
| [harry potter serie](https://www.qyqr.site/trend/harry%20potter%20serie) | 2 | 1000%+ |

### Free Interactive Tools

| Tool |
| --- |
| [AI 버블：风险情景对照与韩国市场影响](https://www.qyqr.site/tools/ai-f3cc754d) · [AI Bubble: Risk Scenario Comparison and Impact on the Korean Market](https://www.qyqr.site/en/tools/ai-f3cc754d) |
| [《Reality》影评口碑对比（2026 泰卢固语电影）](https://www.qyqr.site/tools/reality-movie-review) · [Reality Movie Review Roundup (2026 Telugu Film)](https://www.qyqr.site/en/tools/reality-movie-review) |
| [2027年RBA降息预测：四大行观点对比与月供情景](https://www.qyqr.site/tools/2027-rba-rate-cut-forecasts) · [2027 RBA Rate Cut Forecasts: Big Four Bank Views Compared with Monthly Repayment Scenarios](https://www.qyqr.site/en/tools/2027-rba-rate-cut-forecasts) |
| [Neel Nanda 离开 Google DeepMind：人物、AI 安全观点与争议](https://www.qyqr.site/tools/neel-nanda-ai) · [Neel Nanda Leaves Google DeepMind: Profile, AI Safety Views, and Controversy](https://www.qyqr.site/en/tools/neel-nanda-ai) |
| [2026 澳大利亚房价下跌影响测算](https://www.qyqr.site/tools/2026-house-price-drop) · [2026 Australian House Price Drop Impact Calculator](https://www.qyqr.site/en/tools/2026-house-price-drop) |
| [오픈AI 近期动向与争议速览](https://www.qyqr.site/tools/ai-13ec27cb) · [OpenAI Recent Developments and Controversies at a Glance](https://www.qyqr.site/en/tools/ai-13ec27cb) |
| [大模型 Token 计数器与上下文窗口测算器](https://www.qyqr.site/tools/llm-token-counter) · [LLM Token Counter &amp; Context Window Estimator](https://www.qyqr.site/en/tools/llm-token-counter) |
| [Cron 定时任务表达式生成器与执行时间预览](https://www.qyqr.site/tools/cron-expression-builder) · [Cron Expression Generator &amp; Next 5 Runs Preview](https://www.qyqr.site/en/tools/cron-expression-builder) |
| [JSON 在线格式化、压缩、校验与路径查询台](https://www.qyqr.site/tools/json-formatter-validator) · [JSON Formatter, Validator, Minifier &amp; Key Path Inspector](https://www.qyqr.site/en/tools/json-formatter-validator) |
| [正则表达式在线测试器、捕获组解析与模板库](https://www.qyqr.site/tools/regex-tester-playground) · [Regex Tester, Capture Group Inspector &amp; Cheat Sheet](https://www.qyqr.site/en/tools/regex-tester-playground) |
| [复利投资与定投收益计算器（含通胀购买力折算）](https://www.qyqr.site/tools/compound-interest-calculator) · [Compound Interest &amp; DCA Investment Calculator (Inflation-Adjusted)](https://www.qyqr.site/en/tools/compound-interest-calculator) |
| [JWT 令牌本地解码、声明解析与过期状态检查器](https://www.qyqr.site/tools/jwt-decoder-inspector) · [JWT Decoder, Claims Inspector &amp; Security Audit Tool](https://www.qyqr.site/en/tools/jwt-decoder-inspector) |

[Browse all 93 live tools (EN)](https://www.qyqr.site/en/tools) · [中文全部工具](https://www.qyqr.site/tools)

### Latest Bilingual Research Guides

| English guide | 中文标题 |
| --- | --- |
| [Computer Searches Surge 1000% in Germany: What's Behind It](https://seo.qyqr.site/en/guides/computer-search-surge-germany-b12f8d7f8291) | computer搜索量暴涨1000%：德国人为何突然狂搜电脑 |
| [Regex Tester Playground: 3 Steps, 10 Minutes, Zero Guesswork](https://seo.qyqr.site/en/guides/regex-tester-playground-guide-e6b64faadd6e) | 正则测试器3大场景：零基础10分钟上手在线工具 |
| [JWT Decoder Inspector: 3 Steps to Decode Locally](https://seo.qyqr.site/en/guides/jwt-decoder-inspector-guide-fc7602af5875) | JWT 解码器检查器：3步本地解码并查过期 |
| [JSON Formatter Validator: 3 Pain Points Solved](https://seo.qyqr.site/en/guides/json-formatter-validator-local-3b0e401af563) | JSON 格式化校验工具：3大痛点一键解决 |
| [LLM Token Counter: Size GPT-4o, Claude &amp; DeepSeek Prompts in 3 Seconds](https://seo.qyqr.site/en/guides/llm-token-counter-guide-0e795af932e6) | LLM Token 计数器：3 秒算清 GPT-4o、Claude 与 DeepSeek 的上下文占用 |

### Rising Search Opportunities & Multi-Surface Matrix

| Target query | Resources |
| --- | --- |
| santa tracker | [Live Tool / Radar](https://www.qyqr.site/tools/santa-tracker) · [Deep Dive](https://seo.qyqr.site/en/guides/santa-tracker-live-christmas-eve-a544ded7aeab) · [YouTube](https://youtu.be/CWFTVZMYZyA) |
| claude opus 5.6 | [Live Tool / Radar](https://www.qyqr.site/tools/claude-opus-5-6-e5f0cea1) · [Deep Dive](https://seo.qyqr.site/en/guides/claude-opus-5-6-guide-9cd31747f5ce) · [YouTube](https://youtu.be/-TK0_xJ5jXw) |
| us housing market mortgage rates | [Live Tool / Radar](https://www.qyqr.site/tools/us-housing-market-mortgage-rates) · [Deep Dive](https://seo.qyqr.site/en/guides/us-housing-mortgage-rate-scenarios-84ca64009c76) · [YouTube](https://youtu.be/5-vlF33g6Ac) |

Explore: [Daily Digest (2026-12-29)](https://seo.qyqr.site/en/digest/2026-12-29) · [中文日报](https://seo.qyqr.site/digest/2026-12-29) · [Free API & MCP](https://www.qyqr.site/en/developers) · [All Tools (EN)](https://www.qyqr.site/en/tools) · [Trend Studio](https://www.qyqr.site/en/studio)

<!-- DAILY_SNAPSHOT_END -->

---

## System Architecture

```mermaid
flowchart LR
  GT["Google Trends<br/>16 Global Markets (7d)"] --> RADAR["Breakout Radar<br/>www.qyqr.site"]
  RADAR --> TOOLS["Interactive Micro-Tools<br/>www.qyqr.site/tools"]
  RADAR --> SEO["24h Bilingual SEO & GEO Hub<br/>seo.qyqr.site"]
  RADAR --> VIDEO["Daily 1080p Video Briefings<br/>ZH / EN Automated Pipeline"]
  SEO --> INDEX["Search Engines & AI Search<br/>Sitemap + Schema.org + IndexNow"]
```

---

## 中文简介

**Breakout 全球热词雷达** 是一套面向独立开发者与增长研究者的全自动搜索趋势发现系统，覆盖以下三层闭环：

1. **全球 16 国 7 天热词飙升榜（[www.qyqr.site](https://www.qyqr.site)）**：自动归档全球 16 个核心市场达到 500%+ / 1000%+ 增长档位的新兴搜索词，支持跨国共振追踪、实时 11 种后缀 RDAP 域名查询与免费交互工具站（[www.qyqr.site/tools](https://www.qyqr.site/tools)）。
2. **24 小时双语 AI SEO & GEO 趋势研究站（[seo.qyqr.site](https://seo.qyqr.site)）**：基于供给空白评估自动筛选高价值长尾趋势，生成结构化中英双语研报与每日搜索日报，完整支持 Schema.org（`Dataset` / `Article` / `FAQPage`）与 IndexNow 主动推送。
3. **每日双语 1080p 趋势简报视频**：自动聚合每日科技飙升榜、跨国共振热词与工具/域名观察，生成中英双语高清日报视频。

> 注：本仓库为公开项目文档与产品入口展示页，线上服务源码保留在私有仓库中维护。
