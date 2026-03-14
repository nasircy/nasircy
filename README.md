# WebDVR-CCTVMonitor（iCatch DVR VPN+內網穿透外網）

GitHub 專案連結：
https://github.com/nasircy/WebDVR-CCTVMonitor

先講最重要的定位：
這個專案本質上就是一個 Web 網頁的DVR監控瀏覽用，專門把 DVR 的影像穩定顯示在瀏覽器上。
用瀏覽器看監視器的概念 ～ 

這個專案在做的事很簡單：

- Docker容器先連上家裡 VPN
- 再透過 Nginx 轉發 DVR 影像
- 最後用網頁一次看 8 路監控

---

## 1. 專案開發動機

哈囉～ 我是 Nasir，這次開發的專案比較跟日常有關，是一個 CCTV監控系統用的工具，相信認識我的人可能都知道，我是一位非常極簡主義的人，我不喜歡安裝很多APP 或是電腦軟體在個人裝置上，我蠻喜歡雲端化 + 瀏覽器化，利用瀏覽器跟雲端解決一切辦公流程問題等 ～

那會做這個專案一方面是覺得，I watch Dvr 原先 IE 的 ActiceX 需要安裝套件，但是那個套件由於現在IE瀏覽器已經沒了，在 Edge安裝上比較麻煩，加上僅限於Windows，讓我覺得很麻煩，而且同時我要解決另一個問題，就是內網跟外網，很多人會說為什麼不要直接用固定IP 或是 PPPOE 等 ，要不然就是用 DDNS ，這樣子就解決很多問題了啊，但是現在就是出現了一個問題，資安漏洞！

我這台 DVR 已經很老了，硬體韌體也不能更新，但他存在一個漏洞，就是他系統在開發的時候，有寫死一組預設密碼，所以只要知道我的DVR IP的人，駭客都可以入侵甚至串改裡面的資訊，我在 2025 3 ～ 4 月的時候經常被入侵竄改SMTP ，我真的快瘋掉 ！

後來我的資安做法就是： 把它 停用 PPPOE 固定IP連線

走 內網  192.168.50.XX （這邊用 14 來代替好了） 192.168.50.14

直接用內網，在 Asus 路由器建立一個 DDNS 域名，（華碩路由器是免費的，所以一定要用） 然後開啟 VPN ！ 如果在外網要連監控 ，就用 VPN 連線回家，即可連結到 192.168.50.14 看到 DVR ！

但但但 But But But .. 這有點麻煩啊 ～

那有沒有更簡單，可以直接用瀏覽器 開啟 然後 使用 ？ 網路上找了很多工具找不到 ！

而且DVR 大廠 都是封閉式 的，很少開源軟體甚至代碼沒開源

後來我就發現 ，這款DVR 可以用瀏覽器看 JPEG 的畫面流

雖然他真的有點延遲，但是是可以瀏覽的 ！

我有一個 Linux伺服器，我就想到我可以建立一個 CCTV 的網頁 ～

但是網頁對外一定會有風險，大家都看得到，我就想到我是用 Cloudfalre 買的網域

我就可以用 Cloudflare 的 Zero Trust ！

他可以直接在網域端阻擋掉沒有經過 驗證的人 ，確保我的網頁在瀏覽都是認證過的人 ！

這樣子在資安層面就 算 達到蠻不錯的 境界了 ～ ～

所以這個專案呢 ，就是

當要從外網連回家中的DVR，中繼的網頁和運作的Worker ~ !

---

如果有興趣或是 跟我一樣的DVR 也可以跟我說 ！

---

## 2. 專案思考原理

這個專案設計時有幾個核心原理：

1. 資安優先
把 DVR 放在內網，外部只透過 VPN + 代理存取，不讓 DVR 直接裸露在公網。

2. 穩定優先
用 Docker 固定環境，減少「昨天可以今天不行」的情況，重啟後也容易恢復。

3. 維護簡單
設定檔分開放（VPN、Nginx、前端），改哪裡就改哪一個檔案。

4. 使用門檻低
使用者只要打開瀏覽器看 `http://localhost`，不用再裝舊版外掛。

5. 架構可擴充
內網顯示、外網存取、Zero Trust 驗證可以分層部署，未來要加權限控管也比較容易。

---

## 3. 運作架構圖

```mermaid
flowchart LR
	U[外網使用者] --> CF[Cloudflare Zero Trust 驗證]
	CF --> W[WebDVR-CCTVMonitor 顯示頁]
	W --> C[Docker 容器 Nginx + OpenVPN]
	C --> V[VPN Tunnel 回家]
	V --> D[DVR 192.168.50.14:7650]
	D --> J[JPEG 串流 net_jpeg.cgi]
	J --> W

	A[家中 Asus Router DDNS] --> V
```


- 外網的人先經過 Cloudflare Zero Trust 驗證
- 驗證過才進到 Web 顯示頁
- 顯示頁背後的容器先走 VPN 回家
- 回家後才去抓內網 DVR 的 JPEG 串流
- 所以公開面只看到網頁入口，不直接讓大家知道 DVR 的位置

---

## 4. 檔案用途

- `docker-compose.yml`：整個服務怎麼啟動、掛哪些檔案
- `Dockerfile`：建立映像，裡面會安裝 OpenVPN + Nginx
- `client.ovpn`：VPN 連線設定
- `vpn-auth.txt`：VPN 帳密（第一行帳號，第二行密碼）
- `nginx.conf`：把 `/dvr-proxy/` 轉到 DVR 的 CGI
- `index.html`：8 格監控畫面 UI

---

## 5. 開始前先準備

你本機要先有：

- Docker
- Docker Compose（現在通常是 `docker compose`）

這個專案會用到外部 network：`nasir_public_net`。
這個 `nasir_public_net` 是我自己的命名，各位朋朋在自己的環境請改成你自己的 Docker network 名稱。
如果還沒建立，先跑一次：

```bash
docker network create nasir_public_net
```

---

## 6. 啟動

在專案資料夾執行：

```bash
docker compose up -d --build
```

看容器狀態：

```bash
docker compose ps
```

看即時 log：

```bash
docker compose logs -f nasircctv
```

瀏覽器打開：

```text
http://localhost
```

---

## 7. 內部流程

容器啟動後會跑 `/start.sh`，流程如下：

1. OpenVPN 先連線
2. 把 `192.168.50.0/24` 這段流量導向 VPN
3. Nginx 啟動
4. 前端持續向 `/dvr-proxy/net_jpeg.cgi` 抓即時影像

所以你看到的 8 格畫面，本質上就是前端持續刷新 JPEG 串流。

---

## 8. Cloudflare Tunnel 要怎麼設

如果你要把這個專案加到 Cloudflare Tunnel，重點是「Public Hostname」跟「Service」要填對。

- Type: `HTTP`
- URL（同機部署）: `http://localhost:80`
- URL（跨容器部署）: `http://NasirCCTV:80`

說明：

- 如果 `cloudflared` 跟這個專案在同一台主機，通常用 `http://localhost:80`
- 如果 `cloudflared` 也是 Docker，且在同一個 Docker network，建議用 `http://NasirCCTV:80`

Public Hostname 建議：

- Subdomain: 例如 `cctv`
- Domain: 你的網域（例如 `example.com`）
- 最後會得到網址：`https://cctv.example.com`

Zero Trust 建議：

- Policy: `Allow` 指定信箱或指定群組
- 建議最少開一層：Email OTP 或 IdP 登入
- 不建議設成公開 Everyone

---

Copyright 2026 Nasir