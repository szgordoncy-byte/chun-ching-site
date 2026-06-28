# 俊清｜生活、感想與作品

這是俊清的個人網站。第一版是靜態網站，放在 `docs/`，適合用 GitHub Pages 發布。

公開網址：

```text
https://szgordoncy-byte.github.io/chun-ching-site/
```

## 檔案結構

```text
.
├── README.md
├── docs
│   ├── content.json
│   ├── admin.html
│   ├── admin.js
│   ├── index.html
│   ├── note.html
│   ├── note.js
│   ├── script.js
│   └── styles.css
├── .gitignore
└── huangchunching-unknown-design-20260628-144058.md
```

## 如何更新內容

主要內容在 `docs/content.json`。因為 GitHub Pages 會從 `docs/` 發布，內容檔也必須放在 `docs/` 裡，網站上線後才讀得到。

- `site`：網站標題與描述
- `intro`：首頁開場文字
- `now`：最近正在做的事
- `projects`：個人作品
- `notes`：想法與筆記
- `timeline`：近期更新
- `links`：聯絡方式文字

修改 `docs/content.json` 後，提交並推送到 GitHub，GitHub Pages 會更新網站。

也可以用簡易內容管理頁產生新的 `content.json`：

```text
https://szgordoncy-byte.github.io/chun-ching-site/admin.html
```

這個管理頁是靜態工具，不會直接寫入 GitHub。使用流程是：

1. 在管理頁編輯內容。
2. 按「下載 content.json」或「複製 JSON」。
3. 到 GitHub 更新 `docs/content.json`。
4. Commit changes 後等待 GitHub Pages 部署。

Notes 目前支援獨立頁面。新增一篇筆記時，在 `notes` 陣列加入：

```json
{
  "slug": "my-note-slug",
  "title": "筆記標題",
  "date": "2026-06-28",
  "description": "一句話摘要",
  "body": [
    "第一段內容。",
    "第二段內容。"
  ]
}
```

筆記網址會是：

```text
https://szgordoncy-byte.github.io/chun-ching-site/note.html?note=my-note-slug
```

建議更新流程：

```bash
git status
git add docs/content.json
git commit -m "content: update site content"
git push
```

推送後通常等待一小段時間，再重新整理公開網址即可看到更新。

## 如何本機預覽

因為瀏覽器直接打開 HTML 時可能不允許讀取 `content.json`，建議用本機伺服器預覽：

```bash
python3 -m http.server 8000
```

然後打開：

```text
http://localhost:8000/docs/
```

## GitHub Pages 設定

發布來源使用：

```text
Branch: main
Folder: /docs
```

第一階段目標是拿到可分享網址。自訂網域、留言、流量分析、完整登入後台會放在後續階段。

## 留言功能

Notes 單篇頁面已接上 Giscus。留言會對應到 GitHub Discussions 的 `General` 分類。

Giscus 設定：

```text
repo: szgordoncy-byte/chun-ching-site
repo-id: R_kgDOTHhIkQ
category: General
category-id: DIC_kwDOTHhIkc4DAEyY
mapping: specific
term: note:<note-slug>
```

如果留言區沒有正常顯示，請確認：

1. Repo 是公開的。
2. GitHub Discussions 已啟用。
3. Giscus App 已安裝到這個 repo：`https://github.com/apps/giscus`
