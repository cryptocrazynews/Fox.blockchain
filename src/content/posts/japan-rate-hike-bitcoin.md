---
title: "日本升息對比特幣有什麼影響？日圓套利交易是什麼、3 個指標自己看"
category: "市場分析"
excerpt: "日銀 12 月 18 日升息到 1.5%，31 年來最高，比特幣一度跌破 4.4 萬美元又站回 4.5 萬。日本升息為什麼會影響比特幣？日圓套利交易怎麼運作？小狐狸用 2024 年以來歷次升息的真實反應，教你用 TradingView 與 CoinGlass 自己看 3 個指標。"
answer: "日本升息會提高借日圓去買高報酬資產的成本，如果日圓同時急升，套利交易被迫平倉，比特幣這類流動性好的資產常最先被賣。但 2026 年 6 月、9 月、12 月三次升息都已被市場預期，比特幣當下沒有崩跌；真正要盯的是美元兌日圓的下跌速度、合約資金費率與 Coinbase 溢價。"
platform: "max"
author: "小狐狸"
pubDate: 2026-12-20
glyph: "¥"
faqs:
  - q: "日本升息對比特幣有什麼影響？"
    a: "影響主要透過「日圓套利交易」傳過來。很多機構借低利日圓換成美元，買美股、美債和比特幣；日本升息讓借款變貴，如果日圓又同時急升，這些部位會虧匯差，只好賣資產還日圓。2024 年 8 月 5 日就是這樣，東證指數單日跌 12%，比特幣兌日圓跌約 15%。但升息如果早被預期、日圓沒有急升，比特幣通常不會因為升息本身大跌，2026 年 12 月 18 日比特幣大致在 4.4 萬到 4.5 萬多美元之間震盪。"
  - q: "日本 2026 年 12 月升息到多少？什麼時候生效？"
    a: "日本銀行 2026 年 12 月 18 日決議把政策利率（無擔保隔夜拆款利率）從約 1.25% 調升到約 1.5%，7 票贊成、2 票反對，12 月 21 日生效。這是 1995 年以來最高，也是日銀 1989 年以來第一次一年內升息三次（6 月、9 月、12 月）。網路上很多文章寫「升到 0.75%」，那是 2025 年 12 月的舊消息。"
  - q: "日圓套利交易是什麼？"
    a: "就是借利率低的日圓，換成利率高的貨幣去投資，賺中間的利差。例如用 1.5% 借日圓，換成美元買年息約 4% 的美元資產，匯率不動時一年賺約 2.5%。風險在匯率：只要日圓升值超過利差，就開始虧；如果有開槓桿，虧損會被放大好幾倍，這時就會出現集體平倉。"
  - q: "日本升息後比特幣一定會跌嗎？"
    a: "不一定。2026 年 6 月升到 1% 時比特幣很快回到約 6.6 萬美元，9 月升到 1.25% 時比特幣反而站上 7.7 萬美元，12 月升到 1.5% 時比特幣短暫跌破 4.4 萬後又回到 4.5 萬以上。有分析統計 2024 年以來每次升息後幾週內比特幣都有 18% 到 33% 的回檔，但同期還有聯準會、ETF 資金流出等因素，不能全部算在日本頭上。"
  - q: "要怎麼判斷日圓套利交易是不是在平倉？"
    a: "小狐狸會看三個指標：第一，TradingView 上美元兌日圓（FX:USDJPY）是不是幾天內急跌，2024 年 8 月是從約 162 跌到約 145；第二，CoinGlass 的比特幣資金費率、未平倉量與爆倉是不是同時暴增；第三，Coinbase 溢價指數是不是更深的負值，代表美國買盤在撤。三個一起亮，才比較像真正的平倉潮。"
  - q: "日本升息時，台灣投資人該怎麼做？"
    a: "最實際的是不要開槓桿，用台灣合規交易所分批買。MAX 有 DCA 機器人、幣託有定期定額，可以把進場交給紀律。註冊 MAX 填推薦碼 35d1aa4c，依官方規則註冊後 6 個月內交易手續費 8 折，可再疊 MAX Token 7 折。本文不是投資建議，價格可能繼續下跌。"
  - q: "日本下一次升息是什麼時候？"
    a: "日銀總裁植田和男說沒有預設升息步調，會每次會議看數據，包括 2027 年 1 月的下一次會議。路透 12 月 1 日到 9 日的調查中，65 位經濟學家有 47 位預期 2027 年 3 月底前升到 1.75%，2027 年底的中位數預估是 2%。實際時間以日銀公告為準。"
---

日本升息會讓「借日圓去買高報酬資產」變貴，如果日圓同時急升，槓桿部位被迫平倉，比特幣常常是最先被賣的資產。**2026 年 12 月 18 日，日本銀行把政策利率升到 1.5%，是 1995 年以來最高；比特幣當天一度跌破 4.4 萬美元，稍晚又站回 4.5 萬。**

<img src="/japan-rate-hike-bitcoin/00-cover.png" alt="日本升息對比特幣的影響封面：日銀 2026 年 12 月升息到 1.5%，日圓套利交易是什麼，3 個指標自己看" loading="lazy" />

先講結論：**日本升息本身不是比特幣的末日按鈕，真正危險的是「日圓在幾天內急升」。** 2026 年三次升息都被市場提前猜到，比特幣當下沒有崩；但 2024 年 8 月那一次，日圓兩週內大漲，比特幣兌日圓一天跌 15%。所以與其猜日銀下一步，不如學會自己看三個指標：美元兌日圓的速度、合約市場的槓桿、美國買盤的溫度。

這篇我會講清楚：日銀這次到底升了多少、日圓套利交易是什麼（附試算）、過去 6 次升息比特幣怎麼反應，以及用 TradingView、CoinGlass 免費看 3 個指標的方法。最後也會說，台灣人在這種環境下比較穩的買法。

> 事件發生日期：2026 年 12 月 18 日（日本銀行貨幣政策會議）。查核日期：2026 年 12 月 20 日（台北時間）。網路上很多「日本升息到 0.75%」的文章是 2025 年 12 月的舊聞，看到請先看日期。

## 日本這次升息升了多少？日銀 12 月 18 日決議重點

依日本銀行 [12 月 18 日官方聲明](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf)，重點有四個：

| 項目 | 內容 |
|------|------|
| 政策利率 | 無擔保隔夜拆款利率從約 1.25% 升到約 1.5% |
| 投票 | 7 比 2，Asada Toichiro、Sato Ayano 兩位審議委員主張維持不變 |
| 生效日 | 2026 年 12 月 21 日 |
| 後續方向 | 聲明寫「將繼續調升政策利率」，時機與步調看經濟、物價與匯率等風險 |

這是日銀 2026 年第三次升息（6 月 1%、9 月 1.25%、12 月 1.5%），依 [UPI 引述日經](https://www.upi.com/Top_News/World-News/2026/12/18/japan-Bank-of-Japan-interest-rates/1411797623571/)，也是 1989 年泡沫經濟以來第一次一年升息三次。這次升息完全在預期內：[路透 12 月 1 日到 9 日的調查](https://investinglive.com/central-banks/all-70-economists-expect-a-boj-hike-this-month-but-dovish-board-picks-could-slow-2027)，70 位經濟學家全部預期會升到 1.5%，65 位中有 47 位預期 2027 年 3 月底前再升到 1.75%。

日銀總裁植田和男在記者會上說，沒有預設升息步調，會每次會議看數據，「包括 1 月的下一次會議」（[MLQ 整理](https://mlq.ai/news/bank-of-japan-raises-rates-to-15-in-7-2-vote-and-signals-more-hikes/)）。

### 不是只有日本在升息

2026 年底的背景很特別：**全球主要央行一起在收水。** 美國聯準會 12 月 9 日升息 1 碼到 4.00% 到 4.25%，點陣圖預估 2027 年底升到 4.6%（[Stock Analysis 整理 Fed 數據](https://stockanalysis.com/news/fed-raises-rates-december-2026/)）；歐洲央行 12 月 17 日把存款利率升到 2.75%（[TMGM 早報](https://www.tmgm.com/eng/analysis/market-insight/morning-brief-2026-12-17)）。[CoinDesk](https://www.coindesk.com/markets/2026/12/18/bank-of-japan-lift-rates-to-31-year-high-as-global-tightening-continues-bitcoin-barely-budges) 統計，20 家主要央行今年有 14 家升息。

這點很重要：美日利差目前大約 2.5 到 2.75 個百分點，比 2024 年夏天（美國 5.25% 到 5.5%、日本 0.25%）的 5 個百分點小了一半。套利交易的「甜頭」變少了，但並沒有消失。

## 日圓套利交易是什麼？用一個例子看懂

日圓套利交易（Yen Carry Trade）白話說就是：**借便宜的日圓，去買會生利息或會漲的東西，賺中間的差價。**

<img src="/japan-rate-hike-bitcoin/01-carry-trade.png" alt="日圓套利交易流程圖：用 1.5% 借日圓、換成美元、買美債美股與比特幣，日圓急升時被迫賣出資產還日圓，附匯率試算" loading="lazy" />

假設一家避險基金在美元兌日圓 161 的時候，借 1,610 萬日圓，換成 10 萬美元，拿去買年息約 4% 的美元資產。一年後：

| 一年後美元兌日圓 | 日圓變化 | 要還的日圓（本金＋1.5% 利息） | 換算要多少美元 | 手上有（10 萬＋4% 收益） | 損益 |
|---|---|---|---|---|---|
| 161（不變） | 0% | 1,634.15 萬日圓 | 101,500 美元 | 104,000 美元 | 賺 2,500 美元（2.5%） |
| 156 | 升值約 3.2% | 1,634.15 萬日圓 | 104,753 美元 | 104,000 美元 | 虧 753 美元 |
| 153 | 升值約 5.2% | 1,634.15 萬日圓 | 106,807 美元 | 104,000 美元 | 虧 2,807 美元 |
| 145 | 升值約 11% | 1,634.15 萬日圓 | 112,700 美元 | 104,000 美元 | 虧 8,700 美元 |

（試算為小狐狸自行計算，忽略手續費與稅，只為說明原理。）

看出來了嗎？**利差一年才 2.5%，日圓只要升值 3% 就把一年的利潤吃光。** 如果這筆交易開了 5 倍槓桿，日圓升到 145 時，本金會虧掉約 43%。這時候基金經理不會等，會直接賣掉手上流動性最好的資產換回日圓，比特幣 24 小時都能賣、深度又夠，常常第一個被丟出來。

這個市場有多大？國際清算銀行（BIS）的 [研究報告](https://www.bis.org/publ/bisbull90.pdf) 估計，2024 年 8 月事件前，日圓相關套利部位的中間值約 40 兆日圓（約 2,500 億美元），而且作者說這個數字可能還低估。

所以真正讓比特幣跌的，通常不是「日本升息 0.25%」這個新聞，而是**升息加上日圓急升，逼得槓桿部位一起平倉**。

## 2024 年以來日本升息，比特幣怎麼反應？

我把 2024 年以來日銀幾次重要升息，和比特幣當下的反應整理成一張表（2025 年 1 月升到 0.5% 那次省略）：

| 日期 | 日銀政策利率 | 日圓與比特幣當下反應 | 來源 |
|------|------------|------------------|------|
| 2024 年 3 月 19 日 | 結束負利率，約 0% 到 0.1% | 17 年來首次升息，市場預期內 | [crypto.news](https://crypto.news/what-is-carry-trade-explained/) |
| 2024 年 7 月 31 日 | 0.25% | 美元兌日圓從約 162 一路跌到約 145；8 月 5 日東證指數單日跌 12%，比特幣兌日圓跌約 15% | [INSIDE](https://www.inside.com.tw/article/35855-how-japan-interest-rate-might-have-affected-crypto)、[BIS](https://www.bis.org/publ/bisbull90.pdf)、[CoinDesk](https://coindesk.com/markets/2024/08/05/bitcoin-drops-15-against-japanese-yen-outpacing-declines-versus-usd-as-yen-carry-trades-unwind) |
| 2025 年 12 月 19 日 | 0.75% | 日圓反而走貶到 157 附近，比特幣當下平穩 | [自由時報](https://ec.ltn.com.tw/article/breakingnews/5295997)、[Yahoo Finance](https://finance.yahoo.com/news/boj-raises-interest-rates-0-063628270.html) |
| 2026 年 6 月 16 日 | 1.0% | 比特幣亞洲盤短暫下跌後回到約 6.6 萬美元 | [CryptoSlate](https://cryptoslate.com/bitcoin-shrugged-off-japans-rate-hike-the-bigger-liquidity-test-came-from-washington/) |
| 2026 年 9 月 18 日 | 1.25% | 日圓走貶，比特幣反漲到約 7.7 萬美元 | [crypto.news](https://crypto.news/bitcoin-price-tops-77k-after-boj-lifts-rates/) |
| 2026 年 12 月 18 日 | 1.5% | 美元兌日圓從 161 跌到 160.78 後回升，比特幣一度跌破 4.4 萬美元後站回 4.5 萬 | [CoinDesk](https://www.coindesk.com/markets/2026/12/18/bank-of-japan-lift-rates-to-31-year-high-as-global-tightening-continues-bitcoin-barely-budges)、[Cointelegraph](https://cointelegraph.com/markets/bitcoin-reclaims-45k-japan-raises-interest-rates-31-year-high) |

<img src="/japan-rate-hike-bitcoin/02-hike-timeline.png" alt="日本升息時間軸：2024 年 3 月到 2026 年 12 月日銀政策利率從 0% 升到 1.5%，對照 2024 年 8 月日圓急升與比特幣下跌，以及 2026 年三次升息比特幣當下反應" loading="lazy" />

這張表我讀出兩件事：

**第一，「升息」和「日圓急升」是兩回事。** 2024 年 7 月那次只升到 0.25%，但同時碰上美國就業數據轉弱、日圓從 38 年低點反彈，幾週內大漲超過 10%，才引爆 8 月 5 日的大平倉。2025 年 12 月、2026 年 9 月兩次升息，日圓反而走貶，比特幣當下就沒事。

**第二，升息當天沒事，不代表之後沒事。** [CryptoSlate](https://cryptoslate.com/bitcoin-shrugged-off-japans-rate-hike-the-bigger-liquidity-test-came-from-washington/) 統計（到 2026 年 6 月為止），植田任內 2024 年 3 月以來每次升息後，比特幣都出現 18% 到 33% 的回檔。比特幣從 9 月升息時的約 7.7 萬美元，跌到 12 月的 4.5 萬左右，11 月收在 59,539 美元，到 12 月中又跌約 21%（[Bitcoin Magazine](https://bitcoinmagazine.com/markets/bitcoin-price-falls-back-below-47000)）。但這段期間還有聯準會升息、ETF 資金大量流出、量子電腦恐慌，**不能全部怪到日本頭上。** 我會把日本升息當成「讓環境變差的其中一個因素」，而不是「一升息就要跑」的訊號。

想看更完整的利率與幣價歷史，我之前寫過 [升息對加密貨幣的影響](/posts/interest-rate-crypto/)，從 2020 年降息到 2022 年升息都有數據。

## 3 個指標自己看：日圓套利是不是在平倉？

下面三個工具都有免費版，我每次日銀開會前後都會打開。

<img src="/japan-rate-hike-bitcoin/03-three-indicators.png" alt="判斷日圓套利平倉的 3 個指標：TradingView 美元兌日圓 FX:USDJPY 下跌速度、CoinGlass 比特幣資金費率與未平倉量、Coinbase 溢價指數，附 2026 年 12 月讀數" loading="lazy" />

### 指標 1：TradingView 看美元兌日圓（USDJPY）的「速度」

1. 打開 [TradingView](https://www.tradingview.com/)，搜尋 **FX:USDJPY**（美元兌日圓）。數字越低代表日圓越強。
2. 切到日線，看最近 5 到 10 根 K 棒的跌幅。**我在意的是速度，不是位置**：從 161 慢慢走到 155 可能沒事，3 天從 161 掉到 152 就要小心。
3. 加開一個 **BITSTAMP:BTCUSD** 或 **BINANCE:BTCUSDT**，用「比較」功能疊在同一張圖，看兩條線是不是一起往下。
4. 想看日本債市，可以搜尋 **TVC:JP10Y**（日本 10 年期公債殖利率），殖利率急升也常伴隨日圓波動。

目前的位置：12 月 18 日美元兌日圓約 161（[CoinDesk](https://www.coindesk.com/markets/2026/12/18/bank-of-japan-lift-rates-to-31-year-high-as-global-tightening-continues-bitcoin-barely-budges)），接近今年 7 月日圓最弱時的 163.99（[investingLive](https://investinglive.com/central-banks/preview-boj-set-to-raise-rates-to-1-5-on-friday-but-can-it-stop-the-yen-s-slide/)）。要注意的是**日本政府干預匯市**：今年 7 月 31 日日本與美國聯手買進日圓（[聯合新聞網](https://udn.com/news/story/6811/9764025)），干預會讓日圓在幾小時內大漲，這正是套利交易最怕的情境。

TradingView 免費版的限制：依 [官方方案頁](https://www.tradingview.com/pricing/)，Basic 方案每個分頁 1 張圖、只能存 1 個版面、每張圖 30 個繪圖，看 USDJPY 和比特幣對照夠用。覺得免費版不好用，可以看我實測的 [TradingView 替代軟體](/posts/tradingview-alternatives/)。

### 指標 2：CoinGlass 看資金費率、未平倉量與爆倉

日圓套利平倉通常會連帶引爆合約市場，所以第二個要看的是槓桿。

1. 打開 [CoinGlass 比特幣合約頁](https://www.coinglass.com/currencies/BTC/futures)，看 **OI 加權資金費率** 和 **未平倉量（Open Interest）**。
2. 資金費率是正的而且越來越高，代表做多的人越來越擠；這時候日圓一急升，多單爆倉會連環發生。
3. 同時看 **爆倉** 頁面，如果 1 小時內多單爆倉暴增，而 USDJPY 也在急跌，就很像套利平倉。

目前的讀數：依 [crypto.news 引述 CryptoQuant](https://crypto.news/bitcoin-open-interest-deleveraging-liquidation-risks/)，12 月 13 日比特幣資金費率約 0.0026%，接近中性；以比特幣計的未平倉量從 11 月 14 日的約 33.5 萬顆到 12 月 13 日的約 33.7 萬顆，不但沒降還小增 0.6%。**也就是說，12 月初的大跌並沒有把槓桿清乾淨。** 這是目前環境裡我比較擔心的地方。

資金費率怎麼算、爆倉地圖怎麼看，我在 [CoinGlass 教學](/posts/coinglass-guide/) 一步步寫過，包括 CoinGlass 官方自己承認的資料限制。

### 指標 3：Coinbase 溢價指數看美國買盤

第三個指標回答一個問題：**有人在接嗎？**

1. 打開 CoinGlass 的 [Coinbase Bitcoin Premium Index](https://www.coinglass.com/pro/i/coinbase-bitcoin-premium-index)。
2. 它比較的是 Coinbase 的 BTC 美元價格和幣安的 BTC/USDT 價格。正值代表美國人願意用比較高的價格買，負值代表美國端賣壓比較重或買盤冷。
3. 頁面上會顯示目前溢價、30 天平均和連續正負天數。

目前的讀數：依 [TechFlow 引述 CoinGlass](https://techflowpost.com/en-US/newsletter/150151/coinbase-bitcoin-premium-index-85-days-negative)，截至 12 月 17 日 Coinbase 溢價已經連續 85 天是負值，最新 -0.13%，30 天平均 -0.12%。同時美國現貨比特幣 ETF 連續 6 個交易日淨流出 11.5 億美元（[Cointelegraph](https://cointelegraph.com/markets/bitcoin-reclaims-45k-japan-raises-interest-rates-31-year-high)）。美國買盤目前是冷的。

### 三個指標怎麼一起用？

以下是我自己的判斷習慣，不是官方標準，也不是買賣訊號：

| 狀態 | USDJPY | CoinGlass 槓桿 | Coinbase 溢價 | 我的解讀 |
|------|--------|---------------|--------------|---------|
| 平靜 | 慢慢波動 | 資金費率接近 0 | 接近 0 或轉正 | 日本升息影響有限 |
| 要留意 | 一週跌 2% 到 3% | 資金費率升高、未平倉量創新高 | 負值擴大 | 槓桿擁擠，別追高、別開槓桿 |
| 可能在平倉 | 幾天內跌超過 5%，或傳出干預 | 多單爆倉暴增 | 明顯負值 | 套利平倉可能在發生，波動會很大 |

以 12 月 20 日來看：USDJPY 在 161 附近沒有急跌，資金費率中性，但 Coinbase 溢價長期負值。我的讀法是：**日本升息這一刀暫時沒引爆平倉，但美國買盤疲弱，市場本身就脆弱。** 這不是預測價格，只是描述目前的狀態。

情緒面也可以一起看，[恐懼貪婪指數](/posts/fear-greed-index/) 12 月多數時間在個位數，極度恐懼已經持續一個多月。

## 日本升息時，台灣人比較穩的做法

講完怎麼看，最後是怎麼做。我的建議很簡單：**看懂總經是為了不被嚇跑，不是為了去賭方向。**

### 1. 不要在升息週期開槓桿

日圓套利平倉最傷的就是槓桿多單。2026 年 12 月初的大跌，CoinGlass 統計被清算的部位八成以上是多單。你如果看了指標覺得「要跌了」去開空單，也一樣可能被日本政府突然干預或空頭回補洗掉。沒有把握，就不要碰合約。

### 2. 用合規交易所分批買，把進場交給紀律

如果你本來就打算長期存一點比特幣，升息造成的波動反而是分批買的環境。台灣合規交易所有兩種現成工具：

- **MAX 的 DCA 機器人**：依 MAX 幫助中心 [DCA 常見問題](https://support.maicoin.com/zh-TW/support/solutions/articles/32000034566)，可以設定單次金額、跌幾 % 加碼、每輪最多加碼幾次、漲幾 % 停利，費率和手動下單一樣，每人最多 8 個機器人、只能在 App 建立。
- **幣託定期定額**：單次 100 元到 30 萬元，可選每日、每週、雙週、每月。

兩家的定期定額功能比較，可以看 [比特幣定期定額怎麼做](/posts/bitcoin-dca-taiwan/)。

### MAX 推薦碼 35d1aa4c：分批買的手續費更省

**MAX 推薦碼 35d1aa4c**，用 [MAX 註冊連結](https://max.maicoin.com/?r=35d1aa4c) 註冊會自動帶入。我把 MAX 放在這裡，是因為它是金管會洗錢防制登記名單內的台灣交易所，台幣直接進出，DCA 機器人又內建「跌多少加碼」，很適合在升息造成的波動裡分批買。依 [MAX 推薦計劃細則](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000027781-max-%E8%B6%85%E7%B4%9A%E6%8E%A8%E8%96%A6%E8%A8%88%E5%8A%83%E7%B4%B0%E5%89%87)，被推薦人註冊後 6 個月內交易手續費 8 折，可以和 [MAX Token 折抵](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000024832) 的 7 折疊加。

用 VIP 0 吃單 0.16% 試算（[MAX 交易手續費說明](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000026028-what-are-the-trading-fees-on-max-)），每月定投一次：

| 每月投入 | 原價手續費 | 推薦碼 8 折＋MAX Token 7 折（前 6 個月） | 只開 MAX Token 7 折（第 7 個月起） | 一年合計 | 一年比原價省 |
|---------|-----------|----------------------------------|------------------------------|---------|------------|
| 1 萬元 | 16 元 | 8.96 元 | 11.2 元 | 120.96 元 | 71.04 元 |
| 3 萬元 | 48 元 | 26.88 元 | 33.6 元 | 362.88 元 | 213.12 元 |

金額不大，但定投是好幾年的事，能省就省。忘了填推薦碼可以補，補填步驟與折扣期限寫在 [MAX 推薦碼](/posts/max-referral-code/)；完整費率表看 [MAX 手續費全攻略](/posts/max-fees/)。

### 3. 如果你已經在用境外交易所

想直接在交易所看資金費率或做合約的人，通常會用 OKX 或幣安。**OKX 推薦碼 5758217**，[OKX 註冊連結](https://okx.com/join/5758217) 自動帶入；依 [OKX 推薦計畫 FAQ](https://www.okx.com/en-gb/help/what-is-okx-referral-program)，推薦碼必須在建立帳號前填，建立後不能新增或更改，新戶獎勵以推薦頁與帳號內顯示為準。細節在 [OKX 推薦碼](/posts/okx-referral-code/)。

要誠實提醒：OKX、幣安都不在證期局 [虛擬資產服務提供者洗錢防制登記名單](https://www.sfb.gov.tw/ch/home.jsp?id=1053&parentpath=0,8) 內，名單在 2026 年 12 月 28 日更新後是 10 家。《虛擬資產服務法》預計 2027 年第 1 季施行（[經濟日報](https://money.udn.com/money/story/5613/9871143)），之後未取得許可的業者不得在台招攬，境外平台的服務可能調整。新法重點看 [虛擬資產服務法懶人包](/posts/2026-07-06-虛擬資產服務法完全指南/)。看資金費率其實不用開戶，CoinGlass 就看得到。

## 小狐狸的建議

1. 分清楚「升息」和「日圓急升」：日本升息 0.25% 早被預期，真正要怕的是 USDJPY 幾天內大跌，或日本政府突然干預。
2. 日銀開會前後，打開三個指標：TradingView 的 FX:USDJPY、CoinGlass 的資金費率與未平倉量、Coinbase 溢價指數。三個一起變差才比較像平倉潮。
3. 下一個要注意的時間點是 2027 年 1 月的日銀會議，以及 3 月底前可能升到 1.75% 的預期。
4. 不要開槓桿。想長期存比特幣，用合規交易所分批買。MAX 填推薦碼 **35d1aa4c**（[註冊連結](https://max.maicoin.com/?r=35d1aa4c)），用 DCA 機器人把進場交給紀律；其他交易所的推薦碼都在 [交易所推薦碼總整理](/posts/exchange-referral-codes/)。
5. 想學更多抄底與情緒指標，看 [比特幣抄底指標](/posts/bitcoin-buy-the-dip/)，但記得指標只能幫你冷靜，沒辦法保證買在最低點。

最後提醒，本文的利率、匯率、指標讀數都是 2026 年 12 月 20 日以前查到的資料，**之後請以日本銀行官方公告、CoinGlass 與各交易所頁面的即時數據為準**。比特幣在升息與收水的環境裡可能繼續下跌，本文不是投資建議，只放你輸得起的錢。

## 利益揭露

本文含小狐狸的推薦連結與推薦碼，你透過連結註冊，小狐狸可能獲得返佣，你的費率不會因此變高。小狐狸與 TradingView、CoinGlass、Coinbase、日本銀行沒有任何合作關係，文中提到它們只是說明。
