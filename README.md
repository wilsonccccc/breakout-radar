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

## Daily Snapshot — 2026-12-27

### Global Breakout Trends

| Search term | Markets | Growth band |
| --- | --- | --- |
| [stores open near me](https://www.qyqr.site/trend/stores%20open%20near%20me) | 1 | 1000%+ |
| [clint eastwood](https://www.qyqr.site/trend/clint%20eastwood) | 11 | 1000%+ |
| [harry potter tv series](https://www.qyqr.site/trend/harry%20potter%20tv%20series) | 4 | 1000%+ |
| [weihnachten](https://www.qyqr.site/trend/weihnachten) | 1 | 1000%+ |
| [natal](https://www.qyqr.site/trend/natal) | 1 | 1000%+ |
| [タモリ](https://www.qyqr.site/trend/%E3%82%BF%E3%83%A2%E3%83%AA) | 1 | 1000%+ |
| [king movie collection](https://www.qyqr.site/trend/king%20movie%20collection) | 1 | 1000%+ |
| [크리스마스](https://www.qyqr.site/trend/%ED%81%AC%EB%A6%AC%EC%8A%A4%EB%A7%88%EC%8A%A4) | 1 | 1000%+ |
| [dann sind wir helden](https://www.qyqr.site/trend/dann%20sind%20wir%20helden) | 1 | 1000%+ |
| [clint eastwood scott eastwood](https://www.qyqr.site/trend/clint%20eastwood%20scott%20eastwood) | 1 | 1000%+ |

### Free Interactive Tools

| Tool |
| --- |
| [加拿大银行中断与网络威胁应急指南](https://www.qyqr.site/tools/canadian-banking-outages-cybersecurity-threats) |
| [巴基斯坦证券交易所（PSX）近况与 KSE-100 点位梳理](https://www.qyqr.site/tools/pakistan-stock-exchange) |
| [Rogers 数据泄露自查指南](https://www.qyqr.site/tools/rogers-security-breach) |
| [PlayStation 安全警告自查：PS5 账号保护与通行密钥](https://www.qyqr.site/tools/playstation-security-warning-ps5) |
| [Claude Code 上手指南：用法、代码自测与订阅档位对照](https://www.qyqr.site/tools/claude-code) |
| [Galaxy S27 Pro 参数爆料对比](https://www.qyqr.site/tools/galaxy-s27-pro-specs-leak) |
| [苹果紧急安全更新：iPhone、iPad 与 Mac 自查与修复清单](https://www.qyqr.site/tools/apple-emergency-iphone-security-update) |
| [Tesla Model 3 法国选购对照板](https://www.qyqr.site/tools/tesla-model-3) |
| [Nothing Phone (4c) 价格与发布速览](https://www.qyqr.site/tools/nothing-phone-4c-price) |
| [WhatsApp 抗量子加密：要不要开启、支持哪些平台](https://www.qyqr.site/tools/whatsapp-post-quantum-encryption) |
| [巴基斯坦 2026年12月24日黄金价格换算](https://www.qyqr.site/tools/24-december-2026-gold-rate) |
| [Universal Credit 2027年4月标准额涨额速查](https://www.qyqr.site/tools/universal-credit-2027-payment-increases) |

[Browse all 75 live tools →](https://www.qyqr.site/tools)

### Latest Bilingual Research Guides

| English guide | 中文标题 |
| --- | --- |
| [Canadian banking outages: 3-step cyber threat playbook](https://seo.qyqr.site/en/guides/canadian-banking-outages-cyber-threats-d0a29a6066be) | 加拿大银行中断+网络威胁：3步应急指南 |
| [PS5 Security Warning: 3 Checks to Protect Your Account](https://seo.qyqr.site/en/guides/ps5-security-warning-checklist-e3cc2cb58577) | PS5 安全警告：3 步自查邮件与账号，守住你的 PlayStation 钱包 |
| [Tesla Model 3 France: 3-Step Range and Charging Guide](https://seo.qyqr.site/en/guides/tesla-model-3-france-guide-2c25dead1838) | Tesla Model 3法国选购：3步对照续航与充电 |
| [Dec 24, 2026 Gold Rate: Pakistan Converter Tool](https://seo.qyqr.site/en/guides/dec-24-2026-gold-rate-pakistan-93c5ef24f1cd) | 2026年12月24日金价查询：巴基斯坦换算工具 |
| [Universal Credit 2027 Payment Increase: What to Expect](https://seo.qyqr.site/en/guides/universal-credit-2027-payment-increase-3c64d52ac65c) | 2027 Universal Credit涨多少？英国4月标准额速查 |

### Rising Search Opportunities & Multi-Surface Matrix

| Target query | Resources |
| --- | --- |
| santa tracker | [Live Tool / Radar](https://www.qyqr.site/tools/santa-tracker) · [Deep Dive](https://seo.qyqr.site/en/guides/santa-tracker-live-christmas-eve-a544ded7aeab) · [YouTube](https://youtu.be/CWFTVZMYZyA) |
| claude opus 5.6 | [Live Tool / Radar](https://www.qyqr.site/tools/claude-opus-5-6-e5f0cea1) · [Deep Dive](https://seo.qyqr.site/en/guides/claude-opus-5-6-guide-9cd31747f5ce) |
| us housing market mortgage rates | [Live Tool / Radar](https://www.qyqr.site/tools/us-housing-market-mortgage-rates) · [Deep Dive](https://seo.qyqr.site/en/guides/us-housing-mortgage-rate-scenarios-84ca64009c76) |

Explore: [Daily Digest (2026-12-27)](https://seo.qyqr.site/en/digest/2026-12-27) · [中文日报](https://seo.qyqr.site/digest/2026-12-27) · [All Tools](https://www.qyqr.site/tools) · [Trend Studio](https://www.qyqr.site/studio)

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
