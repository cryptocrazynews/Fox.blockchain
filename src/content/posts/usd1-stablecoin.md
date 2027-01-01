---
title: "USD1 是什麼？穩定幣安全嗎？5 項自查與 USDT、USDC 比較"
category: "新手教學"
excerpt: "孫宇晨 12 月 18 日喊 USD1 持有人快換幣，USD1 兩個月流通量少一半。小狐狸查證他的說法，拆解 USDT、USDC、USD1 合約裡的凍結按鈕，整理凍結權、儲備、發行商、鏈、流動性 5 項穩定幣安全自查，以及在台灣買穩定幣的成本。"
answer: "USD1 是川普家族相關的 World Liberty Financial 推出、由 BitGo 信託銀行發行的美元穩定幣。截至 2026 年 12 月 23 日價格約 0.999 美元，美國貨幣監理署局長稱儲備足以 1 比 1 兌付，但合約確實有凍結、沒收與搬移餘額的功能，流通量兩個月少約一半。台灣交易所沒有上架 USD1，一般人用 USDT 或 USDC 即可。"
platform: "max"
author: "小狐狸"
pubDate: 2026-12-23
glyph: "$"
faqs:
  - q: "USD1 是什麼？跟川普有什麼關係？"
    a: "USD1 是 World Liberty Financial（WLFI）2025 年 3 月推出的美元穩定幣，WLFI 是川普家族相關的加密貨幣專案。法律上的發行人是受美國貨幣監理署（OCC）監管的 BitGo Bank & Trust，儲備以現金與美國政府貨幣市場基金為主，每月由會計師事務所出具鑑證報告。截至 2026 年 12 月 22 日，USD1 流通量約 19.7 億美元，主要在 BNB Chain、以太坊與 Solana 上。"
  - q: "孫宇晨為什麼說 USD1 不安全？他說的對嗎？"
    a: "孫宇晨 12 月 18 日在 X 說 USD1 開發者能凍結或沒收持有人資產，而且做過。合約確實有 freeze、drain、reallocate 等管理功能，12 月 1 日也真的把幣安駭客錢包裡被凍結的 2,782 萬顆 USD1 搬回幣安，這部分屬實。但目前沒有一般 USD1 持有人被凍結的公開案例，而 USDT、USDC 的合約也有同樣性質的凍結功能。孫宇晨本人正與 WLFI 打官司，讀他的說法時要把這層利害關係算進去。"
  - q: "穩定幣會被凍結嗎？我的 USDT 會不會被凍？"
    a: "會，USDT、USDC、USD1 的發行商都能凍結特定地址。Tether 說 2026 年凍結超過 3,800 個錢包、累計凍結超過 72 億美元 USDT，對象主要是詐騙、駭客與制裁名單地址。正常交易不會碰到，風險在於收到詐騙或駭客轉手的幣。想確認自己的地址，可以到 Etherscan 用合約的 Read Contract 功能，輸入地址查 isBlackListed 或 isBlacklisted。"
  - q: "USDT 和 USDC 差在哪？台灣人該選哪個？"
    a: "兩者都是 1 比 1 掛鉤美元的穩定幣。USDT 由 Tether 發行，2026 年 12 月 22 日流通量約 1,699 億美元，交易所支援最多，儲備裡有黃金與比特幣，每季由 BDO 出具鑑證；USDC 由美國上市公司 Circle 發行，約 690 億美元，儲備以 BlackRock 管理的貨幣市場基金為主，每週揭露、每月由 Deloitte 鑑證。在台灣交易買賣用 USDT 最方便，重視儲備透明度可以分一部分放 USDC，MAX 兩種都有新台幣交易對。"
  - q: "台灣可以買 USD1 嗎？手上有 USD1 怎麼換掉？"
    a: "截至 2026 年 12 月 22 日，MAX 官方 API 沒有 USD1 幣別，也沒有 USD1 交易對，台灣登記業者目前買不到。若你在境外交易所持有 USD1，可以在該交易所用 USD1/USDT 交易對換成 USDT，注意價差與手續費，再用自己熟悉的鏈轉回台灣交易所。不要相信私訊說可以幫你「代換」或「搬到安全地址」的人。"
  - q: "在 MAX 買 1,000 USDT 手續費多少？"
    a: "以 2026 年 12 月 21 日 MAX 的 USDT/TWD 約 33.06 元、一般用戶吃單 0.16% 計算，1,000 USDT 約 33,058 元，手續費約 52.9 元；開啟 MAX Token 折抵 7 折約 37 元；註冊時填推薦碼 35d1aa4c 再享 8 折，合計約 29.6 元。要提到其他錢包時，USDT 走 BSC 或 Polygon 提領費 0.02 USDT、最低提領 6 USDT，實際費率以 MAX 官方頁面為準。"
  - q: "新台幣穩定幣出來以後，USDT、USDC 還能用嗎？"
    a: "還沒有定論。《虛擬資產服務法》2026 年 6 月 30 日三讀，台灣業者提供的境外穩定幣未來要經主管機關核准，子法預計 2027 年第一季施行，USDT、USDC 能不能在台灣交易所繼續交易，要看之後的公告。2026 年 12 月 28 日更新的洗錢防制登記名單共 10 家，除了 ZONE Wallet 已暫停營業，MAX 與幣託都還在名單內。"
---

USD1 現在還是 1 美元左右，發行商也還在正常兌付。**但孫宇晨這次點出的問題是真的：穩定幣發行商手上都有一顆凍結按鈕，USD1、USDT、USDC 都有。** 與其猜誰說的對，不如花 10 分鐘學會自己檢查一顆穩定幣。

<img src="/usd1-stablecoin/00-cover.png" alt="USD1 穩定幣安全嗎封面：孫宇晨喊快換，凍結權、儲備、發行商、鏈、流動性 5 項穩定幣安全自查" loading="lazy" />

12 月 18 日，波場創辦人孫宇晨在 X 上叫 USD1 持有人「盡快換成其他穩定幣」，理由是開發者可以凍結甚至沒收你的資產。同一時間，USD1 的流通量從 10 月中的約 40.5 億美元掉到約 20 億美元，兩個月少了一半。「穩定幣」在台灣每月有約 7,000 次搜尋，這幾天很多人在問：穩定幣到底安不安全？我手上的 USDT 會不會也被凍？

先講結論：**台灣一般使用者不需要持有 USD1，台灣交易所也沒有上架它。** 真正值得學的是這次事件暴露出來的 5 個檢查點，這套方法可以用在任何一顆穩定幣上。這篇先把 USD1 一年來的事件和孫宇晨的說法逐條查證，再拆開三大美元穩定幣合約裡的管理功能，最後教你在台灣怎麼買、怎麼轉最省。

> 事件發生日期：2026 年 2 月到 12 月 18 日。查核日期：2026 年 12 月 23 日（台北時間）。穩定幣流通量每天在變，訴訟與監理審查也還在進行，請以發行商官方揭露與主管機關公告為準。

## 12 月發生什麼事？USD1 一年大事記

USD1 不是突然出事，是一整年的爭議累積到 12 月一起爆開。依各家報導整理：

| 日期 | 事件 | 來源 |
|------|------|------|
| 2025 年 3 月 | World Liberty Financial（WLFI）推出 USD1 | [CoinEx 學院](https://www.coinex.com/zh-hant/academy/detail/3221-what-is-usd1-usd1-everything-you-need-to-know) |
| 2026 年 2 月 11 日 | 流通量來到高峰約 53.9 億美元，當時幣安的 USD1 理財活動最高給到年化 20% | [Altcoin Buzz 引 DefiLlama](https://www.altcoinbuzz.io/usd1-supply-falls-63-from-peak-as-sun-and-witkoff-clash) |
| 2 月 23 日 | WLFI 共同創辦人社群帳號遭入侵，USD1 一度跌到 0.994 美元後回穩 | [聯合新聞網](https://udn.com/news/story/6811/9340728) |
| 4 月 | 孫宇晨在加州聯邦法院控告 WLFI 凍結他的 WLFI 治理代幣，WLFI 5 月在佛州反告誹謗 | [crypto.news](https://crypto.news/justin-sun-warns-against-holding-usd1-as-stablecoin-supply-falls-51/) |
| 6 月 5 日到 7 日 | WLFI 以英國制裁 Huobi Global 為由凍結 HTX 相關地址，HTX 下架 USD1，用戶餘額 1 比 1 換成 USDT | [The Block](https://www.theblock.co/post/403885/htx-to-delist-trump-linked-usd1-after-saying-world-liberty-financial-froze-exchange-linked-addresses) |
| 10 月 29 日 | 幣安熱錢包被盜約 63 億美元，駭客錢包裡的 USD1 被凍結 | [Cointelegraph](https://cointelegraph.com/news/frozen-usd1-binance-hack-returned-exchange) |
| 11 月 28 日 | WLFI 代幣單日重挫逾五成，USD1 在幣安最低跌到 0.94 美元、Gate 最低 0.8406 美元 | [動區](https://www.blocktempo.com/?p=565987) |
| 12 月 1 日 | 合約管理功能把駭客錢包裡被凍結的約 2,782 萬顆 USD1 轉到幣安地址，駭客沒有簽名 | [Cointelegraph](https://cointelegraph.com/news/frozen-usd1-binance-hack-returned-exchange) |
| 12 月 15 日 | 美國貨幣監理署（OCC）局長 Jonathan Gould 在參議院表示 USD1 儲備足以 1 比 1 兌付，發行人是 BitGo | [Altcoin Buzz](https://www.altcoinbuzz.io/usd1-supply-falls-63-from-peak-as-sun-and-witkoff-clash) |
| 12 月中旬 | 孫宇晨的聯邦訴訟撤回，改向加州州法院提告 | 同上 |
| 12 月 18 日 | 孫宇晨在 X 說持有 USD1「不安全」，叫大家換幣；WLFI 執行長 Zach Witkoff 回擊，稱 USD1 仍由美債與現金 1 比 1 支撐 | [TokenPost](https://www.tokenpost.com/news/investing/78397) |

<img src="/usd1-stablecoin/01-timeline.png" alt="USD1 穩定幣 2026 大事記時間軸：2 月流通量高峰 53.9 億美元、6 月 HTX 下架、10 月幣安被盜凍結、11 月 28 日脫鉤到 0.94 美元、12 月 1 日搬回被凍結資金、12 月 18 日孫宇晨喊換幣" loading="lazy" />

流通量的變化最能說明市場的態度。依 DefiLlama 數據，USD1 從 2 月高峰的約 53.9 億美元，掉到 12 月 22 日的約 19.7 億美元，跌幅超過六成；光是最近一個月就少了約 31%，同期 USDC 幾乎沒變。穩定幣的流通量下降，代表有人把它兌回美元，**不等於持有人賠錢**，但代表願意拿著它的人變少了。

## USD1 是什麼？發行商、儲備、在哪些鏈

很多人以為 USD1 是 WLFI 自己發的，其實法律上的發行人是 BitGo。整理如下：

| 項目 | USD1 的情況 |
|------|-------------|
| 品牌方 | World Liberty Financial（川普家族相關） |
| 發行人 | BitGo Bank & Trust, N.A.，受美國貨幣監理署監管的全國性信託銀行 |
| 儲備 | 10 月 31 日兌付資產約 38.75 億美元，其中約 27.9 億美元（約 72%）放在單一政府貨幣市場基金，約 10.8 億美元是活期存款現金 |
| 揭露頻率 | 每月鑑證報告，10 月份由 KPMG 檢查；另有 Chainlink 鏈上儲備證明 |
| 合約 | 可升級代理合約，具凍結、解凍、暫停、清空凍結帳戶、搬移凍結資金等功能 |
| 流通量（2026/12/22） | 約 19.7 億美元：BNB Chain 約 8.9 億、以太坊約 5.5 億、Solana 約 4.8 億、波場約 0.1 億 |
| 台灣交易所 | MAX 官方 API 查無 USD1 |

儲備數字取自 [BitGo 10 月儲備報告的報導](https://thecryptobasic.com/2026/12/05/trump-linked-usd1-held-72-of-its-reserves-in-a-single-money-market-fund-ahead-of-genius-act-implementation/)，各月報告可在 [BitGo 鑑證頁](https://www.bitgo.com/usd2-attestations) 下載；鏈別分布取自 [DefiLlama 穩定幣頁](https://defillama.com/stablecoins)。

USD1 這一年成長得快，靠的是幣安的高利率活動與阿布達比 MGX 用 20 億美元 USD1 投資幣安這筆交易。依彭博報導（[RootData 轉述](https://www.rootdata.com/news/871518)），幣安的 USD1 理財年化收益到 12 月中旬只剩 0.46%，11 月幣安貢獻了約 80% 的 USD1 現貨交易量。**當誘因消失、交易又集中在一家交易所，流通量就很容易快速縮水。**

## 孫宇晨說的對嗎？逐條查證

孫宇晨的貼文有三個說法。小狐狸一條一條對照公開資料：

| 孫宇晨的說法 | 查證結果 | 說明 |
|--------------|----------|------|
| 開發者可以凍結或沒收持有人資產 | 屬實 | USD1 合約有 freeze、drain、reallocate 等管理功能，BitGo 的條款也允許授權管理員凍結餘額與升級合約 |
| 而且已經做過 | 部分屬實 | 有凍結過幣安駭客錢包與 HTX 相關地址，並在 12 月 1 日把駭客錢包裡的幣搬回幣安；孫宇晨自己被凍結的是 WLFI 治理代幣，不是 USD1；截至查核日沒有一般持有人被凍結的公開案例 |
| 持有 USD1 不安全 | 看你說的是哪種風險 | 兌付面：OCC 局長 12 月 15 日稱儲備足額，BitGo 說脫鉤期間贖回沒有延遲；但流通量快速縮水、交易集中幣安、品牌方與政治高度相關，這些都是真實風險 |

兩個背景要一起看。第一，**孫宇晨不是中立第三方**，他和 WLFI 正在打官司，自己旗下有波場鏈與 HTX，而波場是 USDT 流通量最大的鏈之一。第二，WLFI 執行長的反擊也點到一個事實：**USDT 在波場上被凍結的案例比其他鏈都多**。換句話說，凍結權不是 USD1 獨有的問題，是中心化穩定幣的共同設計。

## 凍結按鈕：USDT、USDC、USD1 都有

美國的穩定幣專法《GENIUS Act》甚至要求發行商具備依法律命令凍結代幣的能力，這部法律和貨幣監理署的施行細則都在 [2027 年 1 月 18 日生效](https://www.theblock.co/news/regulation/2026-10-21-occ-final-rule-implementing-trump-signed-genius-act-421470)。所以問題從來不是「有沒有按鈕」，而是「誰按、按的標準是什麼、按過幾次」。

| 比較 | USDT（Tether） | USDC（Circle） | USD1（BitGo） |
|------|----------------|----------------|---------------|
| 以太坊合約的凍結功能 | addBlackList、destroyBlackFunds | blacklist | freeze、drain、reallocate |
| 查詢地址用的函式 | isBlackListed | isBlacklisted | frozen |
| 可否暫停整個合約 | 可以（pause） | 可以（pause） | 可以（pause） |
| 合約能否升級 | 可指向新版合約（deprecate） | 可升級代理合約 | 可升級代理合約，2025 年 1 月與 2026 年 4 月升級過 |
| 公開的凍結政策 | 主動配合全球執法，2026 年凍結超過 3,800 個錢包 | 原則上依美國法律或法院命令，5 月新增緊急執法請求的例外 | 公開資料未見完整政策文件 |
| 2026 年代表案例 | 幣安駭案相關約 17 億美元、伊朗相關約 5.5 億美元 | 幣安駭案相關超過 11 億美元 | 幣安駭案 2,782 萬美元、HTX 相關地址 |

資料來源：USDT 凍結統計來自 [The Block 12 月 14 日報導](https://theblock.co/news/regulation/2026-12-14-tether-froze-3800-wallets-2026-7-2-billion-usdt-455309)，Tether 累計凍結超過 72 億美元、約 12 億美元已重新發還給受害者與執法單位；Circle 政策見 [Circle 存取限制政策](https://www.circle.com/hubfs/Blog%20Posts/Circle%20Stablecoin%20Access%20Denial%20Policy_pdf.pdf) 與 [American Banker 報導](https://www.americanbanker.com/news/6b-binance-heist-provokes-stablecoin-freeze-dilemma)；USD1 合約功能來自 [Etherscan 上已驗證的合約](https://etherscan.io/token/0x8d0D000Ee44948FC98c9B98A4FA4921476f08B0d)。

這張表的重點是：**凍結權本身是雙面刃。** 幣安被盜時，正是因為 USDT、USDC、USD1 都能凍結，數十億美元贓款才沒被洗掉；但同一顆按鈕也可能因為誤判、民事案件或政治因素按到無辜的人身上。3 月時 Circle 就曾依一件密封的民事案件一次凍結 16 個業者熱錢包，之後才陸續解凍。

## 穩定幣 5 項安全自查

不管是 USD1、USDT、USDC 還是之後的新台幣穩定幣，小狐狸都用這 5 項來看：

<img src="/usd1-stablecoin/02-five-checks.png" alt="穩定幣 5 項安全自查：凍結權與升級權、儲備報告、發行商與監管、發行在哪條鏈、流動性與換回台幣的管道" loading="lazy" />

### 1. 凍結權與升級權：誰能動你的幣

用 Etherscan 就能自己看，不用懂程式：

1. 到 [Etherscan](https://etherscan.io) 搜尋穩定幣名稱，進入代幣頁，確認合約地址和發行商官網公布的一致（USDT 是 0xdAC17F958D2ee523a2206206994597C13D831ec7，USDC 是 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48）。
2. 點「Contract」分頁。如果出現「Read as Proxy」，代表是可升級合約，發行商可以換掉合約邏輯。
3. 點「Read Contract」或「Read as Proxy」，找 isBlackListed、isBlacklisted 或 frozen 這類函式，貼上你的地址按「Query」。回傳 false 代表沒被凍結。

這一步不是要你避開所有可凍結的穩定幣（主流的都可以凍），而是**知道規則、確認自己的地址乾淨**。收到來路不明的大額穩定幣時，先查一次再決定要不要用。

### 2. 儲備：報告多久出一次、誰簽的、裝了什麼

看儲備報告不能只看總額，要看三件事：

- **頻率與日期**：USDC 每週揭露、每月由 Deloitte 鑑證；USD1 每月出報告；USDT 每季由 BDO 出具鑑證。
- **資產組成**：Tether 9 月 30 日總資產約 1,914.5 億美元、負債約 1,835 億美元，超額儲備約 79.5 億美元，但資產裡有約 191 億美元貴金屬與 84 億美元比特幣（[Bitcoin.com 引 BDO 報告](https://news.bitcoin.com/finance/tether-reports-1-5b-q3-profit-total-reserves-reach-191-5b/)）；Circle 的儲備大部分放在 BlackRock 管理的 Circle Reserve Fund，9 月底約 625 億美元（[Crypto Briefing](https://cryptobriefing.com/circle-usdc-bank-cash-falls-q3/)）；USD1 約七成集中在單一貨幣市場基金。
- **鑑證不是審計**：鑑證報告只證明某個時間點的數字，不保證之後每一天都一樣。

### 3. 發行商與監管：出事時找誰

| 穩定幣 | 發行主體 | 主要監理 |
|--------|----------|----------|
| USDT | Tether，主體在薩爾瓦多 | 境外，另推出美國合規版 USAT |
| USDC | Circle，美國紐約證交所上市公司 | 美國州與聯邦監理 |
| USD1 | BitGo Bank & Trust | 美國貨幣監理署 |

發行商受誰監管，決定了出事時你的請求權有多強。USD1 的發行人其實有聯邦銀行監理，這是它被低估的優點；但品牌方 WLFI 和川普家族的政治關係，也讓它比其他穩定幣更容易捲入政治與訴訟。12 月 3 日美國眾議院民主黨議員就要求 OCC 暫停或否決 WLFI 的銀行執照申請。

### 4. 鏈：同一顆幣，在不同鏈上是不同的合約

USD1 有超過 45% 在 BNB Chain，USDT 最大宗在波場與以太坊。同一顆穩定幣在每條鏈上都是獨立合約，凍結名單也是分開的。轉帳時兩端一定要選同一條鏈，選錯鏈通常要找交易所人工處理，而且不保證找得回來。MAX 轉幣安怎麼選鏈最省，看 [USDT 從 MAX 轉到幣安](/posts/max-to-binance-usdt/)。

### 5. 流動性：要換回台幣時，有沒有路

這一項最實際。穩定幣再安全，換不回新台幣就只是帳面數字：

- **流通量趨勢**：持續大幅縮水要提高警覺，USD1 一個月少三成就是例子。
- **交易集中度**：大部分成交都在同一家交易所，那家交易所一調整活動，價格就容易晃。
- **台灣出入金**：截至 12 月 22 日，MAX 有 USDT/TWD、USDC/TWD 與 USDC/USDT 交易對（[MAX 官方 API](https://max-api.maicoin.com/api/v3/currencies)），沒有 USD1。11 月 28 日 USD1 在 Gate 一度只剩 0.84 美元，就是流動性不夠時會發生的事。

## USDT、USDC、USD1 一張表比較

<img src="/usd1-stablecoin/03-compare.png" alt="USDT、USDC、USD1 穩定幣比較表：發行商、2026 年 12 月流通量、儲備揭露頻率、凍結紀錄與 MAX 新台幣交易對" loading="lazy" />

| 比較 | USDT | USDC | USD1 |
|------|------|------|------|
| 流通量（2026/12/22，DefiLlama） | 約 1,699 億美元 | 約 690 億美元 | 約 19.7 億美元 |
| 近一個月變化 | 約減 2.7% | 約增 0.4% | 約減 31% |
| 價格（DefiLlama） | 約 0.9989 美元 | 約 0.9998 美元 | 約 0.9991 美元 |
| 儲備揭露 | 每季鑑證（BDO） | 每週揭露、每月鑑證（Deloitte） | 每月鑑證 |
| 2026 年脫鉤紀錄 | 無重大脫鉤 | 無重大脫鉤 | 2 月 0.994、11 月 0.94 |
| MAX 新台幣交易對 | 有 | 有 | 沒有 |
| 適合 | 交易、在交易所之間轉帳 | 重視透明度、DeFi、跨境支付 | 一般台灣使用者沒有必要持有 |

USDT 和 USDC 的基本差異、歷史上的三次脫鉤，[穩定幣是什麼](/posts/what-is-stablecoin/) 有完整整理；USDT 的鏈別與凍結規則看 [USDT 是什麼](/posts/what-is-usdt/)。

## 手上有 USD1 怎麼辦？

如果你在境外交易所參加過 USD1 理財活動，小狐狸的做法是：

1. **先看你拿著它的理由還在不在。** 當初是為了 20% 年化收益，現在只剩 0.46%，持有的誘因已經消失。
2. **在原交易所用 USD1/USDT 換掉。** 換之前看一下買賣價差，掛單比市價單更不容易吃到差價。
3. **要回台灣再轉 USDT。** 台灣交易所沒有 USD1，直接把 USD1 轉到 MAX 地址等於轉一顆不支援的幣，可能要人工處理甚至拿不回來。
4. **小心「代換」詐騙。** 這種新聞一出來，一定會有人私訊說可以幫你搬到「安全穩定幣」或「官方遷移地址」，那都是詐騙。發行商不會私訊你，也不需要你的助記詞。

境外交易所資產被凍結或遇到制裁時會怎樣，可以參考 [KuCoin 被歐盟制裁](/posts/kucoin-eu-sanctions/) 那篇的整理；想查一筆可疑的穩定幣從哪來，可以用 [Arkham 教學](/posts/arkham-guide/) 裡的方法追地址。

## 在台灣買穩定幣：去哪裡買、怎麼轉最省

台灣人取得穩定幣，最直接的方式是在完成洗錢防制登記的本土交易所用新台幣買。小狐狸自己用 MAX，原因很單純：**USDT、USDC 都有新台幣交易對，USDT 有 7 條鏈可以提領，其中 BSC、Polygon 提領費只要 0.02 USDT。**

**MAX 推薦碼：35d1aa4c**（[MAX 註冊連結](https://max.maicoin.com/?r=35d1aa4c)），註冊時填入，註冊後六個月內交易手續費享 8 折，可以和 MAX Token 折抵 7 折疊加。推薦碼怎麼填、忘了填能不能補，看 [MAX 推薦碼](/posts/max-referral-code/)。

以 2026 年 12 月 21 日 MAX 的 USDT/TWD 約 33.06 元、一般用戶吃單 0.16% 試算：

| 買 1,000 USDT（約 33,058 元） | 手續費率 | 手續費 |
|------------------------------|----------|--------|
| 一般用戶 | 0.16% | 約 52.9 元 |
| 開啟 MAX Token 折抵 | 0.112% | 約 37.0 元 |
| 推薦碼 8 折加 MAX Token 7 折 | 0.0896% | 約 29.6 元 |

要把穩定幣轉到其他錢包或交易所，MAX 官方 API 12 月 22 日的提領費：

| 幣別 | 鏈 | 提領手續費 | 最低提領 |
|------|------|------------|----------|
| USDT | Avalanche C-Chain | 0 | 6 USDT |
| USDT | BSC、Polygon | 0.02 USDT | 6 USDT |
| USDT | 以太坊 ERC20 | 0.4 USDT | 6 USDT |
| USDT | 波場 TRC20 | 3 USDT | 6 USDT |
| USDC | Polygon | 0.02 USDC | 1 USDC |
| USDC | Arbitrum | 0.11 USDC | 1 USDC |
| USDC | Solana | 0.32 USDC | 1 USDC |
| USDC | 以太坊 ERC20 | 0.5 USDC | 1 USDC |

費率會調整，提領前以 MAX App 顯示為準；完整的掛單、吃單與 VIP 費率看 [MAX 手續費全攻略](/posts/max-fees/)。

另一個選擇是幣託，同樣是完成洗錢防制登記的本土交易所，有 USDT 與 USDC 交易，也可以用全家點數換幣。**幣託推薦碼：9066419187**（[幣託註冊連結](https://www.bitopro.com/users/sign_up?referrer=9066419187)），被推薦人通過 Level 2 驗證後 180 天內享交易手續費 20% 獎勵，每日結算、以 USDT 計、滿 10 USDT 可領，以官方活動頁為準。兩家怎麼選看 [MAX 和幣託比較](/posts/max-vs-bitopro/)。

## 台灣法規：新法上路後穩定幣怎麼管

台灣目前還沒有自己的穩定幣，相關規則跟著《虛擬資產服務法》走：

- **專法**：2026 年 6 月 30 日三讀，子法預計 2027 年第一季施行。
- **境外穩定幣**：未來台灣業者能提供哪些境外穩定幣，要經公會審查、報金管會核准，USDT、USDC 會不會通過還沒有定論。
- **新台幣穩定幣**：發行人以銀行為主，不能付利息，最快 2027 年年中後才可能出現，進度看 [新台幣穩定幣最新進度](/posts/taiwan-stablecoin/)。
- **業者名單**：金管會完成洗錢防制登記的業者在 2026 年 12 月 28 日更新後共 10 家（[中央社](https://www.cna.com.tw/news/afe/202612280262.aspx)），MAX（現代財富科技）與幣託（幣託科技）都在名單內；幣安、OKX、Gate 等境外交易所不在名單內，不受台灣金融監理，發生糾紛時較難求償。

交易所本身倒閉或被盜時，客戶的穩定幣拿不拿得回來，是另一層風險，可以看 [交易所倒閉我的幣拿得回來嗎](/posts/2026-07-21-交易所倒閉我的幣拿得回來嗎/)。

## 小狐狸的建議

1. **不用跟著恐慌，也不用持有 USD1。** USD1 目前仍可 1 比 1 兌付，但台灣買不到、誘因消失、流通量快速縮水，一般人沒有理由拿它。
2. **接受「穩定幣可以被凍結」這件事。** USDT、USDC、USD1 都有凍結按鈕，正常使用不會碰到，重點是不要收來路不明的幣。
3. **每換一顆新穩定幣，跑一次 5 項自查**：凍結權與升級權、儲備、發行商、鏈、流動性。
4. **分散放。** 交易用的放 USDT，想多一層透明度的放一部分 USDC，長期不用的錢換回新台幣放銀行。
5. **在台灣買穩定幣**：MAX 推薦碼 **35d1aa4c**（[註冊連結](https://max.maicoin.com/?r=35d1aa4c)），轉出優先選 BSC 或 Polygon，第一次轉帳先小額測試。

各交易所推薦碼一次比較，看 [交易所推薦碼總整理](/posts/exchange-referral-codes/)。

**利益揭露：** 本文含小狐狸的推薦連結，你透過連結註冊，小狐狸可能獲得返佣，你的費率不會因此變高。本文只整理公開資訊與小狐狸的個人做法，不構成投資建議；穩定幣也有脫鉤、凍結與發行商風險，轉帳前請確認地址與鏈別，並先小額測試。
