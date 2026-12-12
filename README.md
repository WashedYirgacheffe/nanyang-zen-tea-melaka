# 南洋禅茶文化传承中心 · 独立站工程

纯公益佛教禅修与南洋传统文化传承独立站（马六甲鸡场街世遗核心区）。
采用 **Vercel 部署前端 (`web/`) + Cloudflare 全家桶支撑其余能力 (`cf-worker/` + DNS + R2 + Turnstile + D1)**。

## 目录结构

- `web/`：Next.js 15 App Router 中英双语独立站（主页 `/zh`、`/en` 与香茶结缘页 `/zh/affinity`、`/en/affinity`），部署至 **Vercel**。
- `cf-worker/`：Cloudflare Worker 公益预约与香茶结缘登记接口（`/api/visit`、`/api/affinity`），绑定 **Cloudflare D1** 与 **Turnstile**。

## 1. 部署后端至 Cloudflare (`cf-worker/`)

```bash
cd cf-worker
npm install
npx wrangler login
npx wrangler d1 create nanyang_zen_db
# 将生成的 database_id 填入 wrangler.jsonc
npm run db:init:remote
npx wrangler secret put TURNSTILE_SECRET_KEY
npm run deploy
```

## 2. 托管高清媒资至 Cloudflare R2（可选）

将 `web/public/images/` 下的图片上传至 Cloudflare R2 存储桶并绑定自定义域名（例如 `https://media.yourdomain.org`），在 Vercel 环境变量中配置 `NEXT_PUBLIC_R2_MEDIA_BASE=https://media.yourdomain.org` 即可自动切换至 CF R2 加速。

## 3. 部署前端至 Vercel (`web/`)

在 Vercel 导入本仓库，设置 Root Directory 为 `web`，配置以下环境变量后一键部署：

- `NEXT_PUBLIC_CF_API_BASE`：步骤 1 部署后的 Cloudflare Worker URL
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`：Cloudflare Turnstile Site Key
- `NEXT_PUBLIC_R2_MEDIA_BASE`：（可选）Cloudflare R2 媒资域名
- `NEXT_PUBLIC_WHATSAPP_NUMBER`：马六甲接待义工 WhatsApp 号码（纯数字）

最后在 Cloudflare DNS 中将主域名 CNAME 指向 Vercel 即可完成全链路上线。
