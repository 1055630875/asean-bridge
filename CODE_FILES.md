# 源码清单

## 顶层

```text
.
├─ web/                       Next.js 15 前端（静态导出 → web/out）
│  ├─ lib/ask-core.ts         浏览器内检索 + 引用校验
│  ├─ lib/ask-seed.json       问答内容快照（300 条）
│  ├─ lib/entities.ts         40 条实体库（菜 / 地标 / 节庆 / 城市）
│  ├─ app/[lang]/entities/    实体索引与详情页
│  └─ public/index.html       根路径跳转到 ./zh/
├─ docs/                      已构建的静态站（Pages 发布目录）
├─ server/                    FastAPI + SQLite 本地内容服务（可选）
├─ scripts/start-all.ps1      Windows 本地启动器
├─ tools/                     海报与分享页生成脚本
├─ screenshots/               最终界面截图
├─ README.md                  项目说明
├─ SPEC.md                    最初的产品规格（历史）
└─ GITHUB_DEPLOY.md           上传 GitHub / 部署到 GitHub Pages
```

## 前端关键文件

| 文件 | 作用 |
|---|---|
| `web/app/[lang]/page.tsx` | 首页：Banner、四主题索引、十国索引、影像带、方法论、CTA |
| `web/app/[lang]/countries/page.tsx` | 十国列表 |
| `web/app/[lang]/countries/[code]/page.tsx` | 国家档案：海报、统计、菜单式风味速查、编号来源 |
| `web/app/[lang]/compare/page.tsx` | 双国对开对比 |
| `web/app/[lang]/ask/page.tsx` | 问答页 |
| `web/app/[lang]/sources/page.tsx` | 参考书目 |
| `web/app/globals.css` | 颜色 token、字体、噪点、编辑类（`ed-*`） |
| `web/components/Header.tsx` | 报头与导航 |
| `web/components/CountryIndex.tsx` | 2 特写 + 8 索引 |
| `web/components/CountryGallery.tsx` | 影像带数据（服务端） |
| `web/components/GalleryStrip.tsx` | 拖拽 / 箭头 / snap（客户端） |
| `web/components/FlavorExplorer.tsx` | 风味速查菜单与档案纸弹窗 |
| `web/components/AskClient.tsx` | 问答、逐句引用、来源栏 |
| `web/components/CompareForm.tsx` | 对比表单 |
| `web/lib/data.ts` | 300 条事实、10 国、11 个来源 |
| `web/lib/entities.ts` | 40 条实体：菜 / 地标 / 节庆 / 城市 |
| `web/lib/flavor-detail.ts` | 风味速查行级细节文案（三语） |
| `web/app/[lang]/entities/page.tsx` | 实体索引 |
| `web/app/[lang]/entities/[id]/page.tsx` | 实体详情 |
| `web/lib/i18n.ts` | 中 / 英 / 印尼三语字典 |
| `web/lib/ask-core.ts` | 浏览器内检索 + 引用校验函数 |
| `web/lib/ask-seed.json` | 问答内容快照 |
| `docs/` | 构建产物，GitHub Pages 直接发布这个目录 |

## 本地运行

```bash
# 前端
cd web
npm install
npm run dev        # http://127.0.0.1:3100/zh

# 可选：本地 FastAPI
cd server
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn app:app --host 127.0.0.1 --port 8100
```

## 内容更新流程

1. 改 `web/lib/data.ts` 或 `web/lib/i18n.ts`
2. `cd web && npm run export:seed`
3. 把 `server/seed.json` 复制到 `web/lib/ask-seed.json`
4. `NEXT_PUBLIC_BASE_PATH=/asean-bridge npm run build`，输出 `web/out`
5. 用 `web/out` 替换根目录 `docs/`
6. commit + push，GitHub Pages 自动发布 `docs/`

## 约束

- 无 `node_modules`、`.next`、`.venv`、SQLite、存档快照、API Key。
- 线上问答在浏览器内完成，不要放模型 Key。
