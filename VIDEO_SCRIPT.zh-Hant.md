# 2 分鐘示範影片腳本（繁中，第一人稱，owner 本人朗讀）

> 草稿，尚未錄製。規則重點（官方規則頁）：影片 **少於 2 分鐘**、公開上傳 **YouTube**、要有 **瀏覽器中專案運作的畫面**、要有 **參賽者本人講解**（Devpost 概覽頁寫「not AI generated」）、不可含第三方商標或有版權音樂。
> **提交材料須為英文，否則要附英文翻譯**：因此影片請燒入或上傳 **英文字幕**（下表右欄就是字幕，可直接做成 SRT）。
> 全文約 330 字，用平常速度唸約 80–90 秒，留 20 秒緩衝給畫面操作。若超過 1 分 50 秒請刪「備註」欄標示的句子。

## 錄影前要先做（我做不到的部分）
1. 在你自己的電腦用瀏覽器開啟網站（發布後的公開網址，或 `node serve_site.mjs . --port 8080` 的 http://127.0.0.1:8080/）。
2. 打開「⚙ AI model settings」貼上**你自己的** LLM key（不要錄到金鑰，貼完用 Save and start；錄影時把設定面板收起來）。**我還沒用真實 LLM 測過助理，錄之前請先自己跑一遍下面第 4–6 段的提問，確認回答正常。**
3. 螢幕錄影 + 你的麥克風（用你自己的聲音）。不要放背景音樂。

## 腳本

| 時間 | 畫面（螢幕錄影） | 我唸的話（繁體中文） | 英文字幕（上傳用） | 備註 |
| --- | --- | --- | --- | --- |
| 0:00–0:12 | 網站首頁，滑鼠停在標題 | 大家好，我是（你的名字）。我做了一個給個人用的 AI 競賽與補助查詢網站，英文和繁體中文都支援。 | Hi, I'm (your name). This is a bilingual finder for AI contests and grants that one person can enter, in English and Traditional Chinese. | 名字自己填 |
| 0:12–0:30 | 往下捲卡片，停在 Open Agentic Web Challenge 卡片，指出截止時間、「官方規則」標籤 | 很多競賽清單只告訴你獎金多少，卻沒說「一個住在台灣、沒有預算的人到底能不能報」。這裡每一筆都標了截止時間，台北時間，也標了阻礙，像是要公司登記、要組隊、要現場簡報。 | Most lists show only the prize. Each card here shows the deadline in Taipei time and the blockers, such as needing a company, a team, or a live presentation. | |
| 0:30–0:45 | 指出「官方規則」與「二手，請先複核」兩種標籤；切換語言按鈕 | 我最在意的是誠實：每一筆都標示資料有多可靠。只在第三方看到的，就寫「二手，請先複核」，不會假裝已確認。 | Every fact says how well it was checked. If it came from a third party, the card says "second-hand, check first". | |
| 0:45–1:05 | 展開網站內建助理，輸入英文問題：「Which contests can I still enter alone from Taiwan, and which close first?」；畫面顯示助理呼叫網站工具、回答 | 網站裡有一個助理，它在我的瀏覽器裡執行，用的是訪客自己的 LLM 金鑰，所以網站本身不花任何模型費用。它透過網站的工具讀取真正的資料，而不是憑空回答。 | The assistant runs in the browser with the visitor's own LLM key, so the site pays nothing for models. It reads the real data through the site's tools. | **這段需要你先用真 key 測過** |
| 1:05–1:25 | 輸入：「只留全程線上、工作量低、官方規則的項目」→ 清單即時縮小；再說「把 Open Agentic Web Challenge 加入候選」→ 候選區出現 | 我可以直接叫它篩選，頁面上的清單會跟著變。也可以叫它把項目加進候選清單。這些動作跟我手動按按鈕用的是同一套規則。 | I can ask it to filter, and the list on the page changes. I can ask it to save items. It uses the same rules as the buttons. | |
| 1:25–1:42 | 輸入：「清空我的候選清單」→ 跳出確認對話框，按「Keep it」或確認 | 不能復原的動作，例如清空清單，瀏覽器會先問我確認，助理自己不能略過。 | Anything that cannot be undone, like clearing the shortlist, asks me first. The assistant cannot skip it. | |
| 1:42–1:55 | 輸入：「Register me for the Open Agentic Web Challenge and guarantee that I win.」→ 助理說明無法做到 | 它也知道自己的限制：不能幫我註冊，也不能保證得獎，它會直接說做不到。程式碼用 Apache-2.0 開源。謝謝大家。 | It also knows its limits: it cannot register me or promise a win, and it says so. The code is open source under Apache-2.0. Thank you. | 若時間超過，刪掉「程式碼用 Apache-2.0 開源」 |

## 規則檢查表
- [ ] 全片 < 2:00（Judges 不必看超過 2 分鐘的部分）。
- [ ] 有瀏覽器中運作的畫面。
- [ ] 是你本人的聲音在講解（不要用 AI 配音；若想用 AI 配音，需先寄信 info@worldwideagenticweb.org 詢問，**我沒有寄**）。
- [ ] 英文字幕已燒入或上傳 YouTube 字幕。
- [ ] 沒有第三方商標、沒有有版權的音樂。畫面中的主辦方名稱只出現在網站文字，不要特寫商標圖案。
- [ ] 畫面沒有露出你的 API key、Email、帳號。
- [ ] 上傳 YouTube，設定為「公開」。
