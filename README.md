# 俊清｜生活、感想與作品

這是俊清的個人網站。第一版是靜態網站，放在 `docs/`，適合用 GitHub Pages 發布。

## 檔案結構

```text
.
├── docs
│   ├── content.json
│   ├── index.html
│   ├── script.js
│   └── styles.css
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
