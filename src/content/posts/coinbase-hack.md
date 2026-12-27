---
title: "Coinbase 被駭事件整理：34 分鐘流出約 8,600 萬美元，用戶該怎麼辦"
category: "市場分析"
excerpt: "Coinbase 被駭了嗎？2026 年聖誕節，有人利用存款處理漏洞拿走公司資金，鏈上追蹤約 8,600 萬美元在 34 分鐘內流出。這篇用台灣時間整理經過、手法、為什麼追不回來，以及 Coinbase 用戶現在該做的 5 件事。"
answer: "Coinbase 在 2026 年 12 月 25 日證實，有人利用存款處理漏洞拿走公司自有資金，官方說客戶資金與帳號沒有受影響，漏洞已修補。Coinbase 只說損失是「少量」，鏈上分析估計約 8,000 萬到 8,750 萬美元。用戶不必恐慌提領，但要檢查交易紀錄、防範假客服，長期不動的幣移到自己的錢包。"
platform: "max"
author: "小狐狸"
pubDate: 2026-12-27
cover: "/coinbase-hack/00-cover.png"
glyph: "₿"
faqs:
  - q: "Coinbase 被駭，我的幣還在嗎？"
    a: "依 Coinbase 官方說法，被拿走的是公司自有資金，沒有人進入 Coinbase 系統或用戶帳號，客戶資金不受影響。到 2026 年 12 月 27 日為止，小狐狸沒有查到用戶餘額因為這次事件短少的可靠報導。你可以登入官方 App 看交易紀錄，若有不是自己做的轉帳，要當成個人帳號被盜處理，立刻鎖定帳號。"
  - q: "Coinbase 這次被偷了多少錢？"
    a: "Coinbase 沒有公布金額，只說是少量公司現金。鏈上分析的估計是：MLM 約 8,000 萬美元、Lookonchain 約 8,560 萬、The Block 約 8,640 萬、Bitquery 約 8,750 萬。差別在於算了幾個錢包、包不包含小額提領，算的大致是同一筆錢，不能相加。"
  - q: "駭客是怎麼偷走的？"
    a: "官方只說是存款處理的漏洞，沒有公布技術細節。鏈上看得到的是：一批錢包反覆從 Coinbase 提走約 38 萬到 40 萬美元，每次像是提走餘額的 99%，再提剩下的 99%。至於系統是重複入帳、提早入帳還是金額算錯，外部無法判斷，網路上講得很肯定的說法都還是推測。"
  - q: "是北韓駭客做的嗎？"
    a: "目前沒有證據。沒有任何機構公開指認這次的攻擊者。鏈上調查員 ZachXBT 說資金移動方式很像 11 月法國 Crédit Mutuel Arkéa 銀行竊案，但 Cointegrity 比對後表示沒有找到共用地址，兩案的關聯仍未證實。"
  - q: "Coinbase 會賠嗎？我會收到補償嗎？"
    a: "這次官方說損失的是公司自己的錢，沒有客戶受損，所以沒有客戶補償計畫。如果你收到「Coinbase 被駭補償」「資產遷移」「安全錢包」的簡訊、Email 或電話，一律當詐騙處理。"
  - q: "需要把幣從 Coinbase 提走嗎？"
    a: "不需要因為恐慌馬上提走。依財報，估計損失約占 Coinbase 9 月底現金的 1%，看不出會影響提領。但如果是長期不動的部位，本來就建議放在自己的錢包，跟這次事件無關。要提領時先轉一筆小額測試，並確認對方支援同一條網路。"
---

Coinbase 被駭了嗎？**精確地說，是有人利用平台的存款漏洞拿走 Coinbase 公司自己的錢，官方表示客戶資金和帳號都沒有受影響。** 鏈上追蹤顯示，約 8,600 萬美元在 34 分鐘內流出，換成台幣大約 28 億元。

<img src="/coinbase-hack/00-cover.png" alt="Coinbase 被駭事件整理封面：2026 年聖誕節流出約 8,600 萬美元，客戶資金有沒有事" loading="lazy" />

如果你有 Coinbase 帳號，先記三件事：

1. **不用急著提領**，但要登入官方 App 檢查交易紀錄。
2. **任何主動聯絡你的「Coinbase 客服」都是詐騙**，尤其是叫你把幣轉到「安全錢包」的。
3. **Coinbase 沒有公布損失金額**，你看到的 8,000 萬、8,600 萬都是外部估計。

下面把已經證實的、鏈上看得到的、還在猜的分開寫。這件事才過兩天，很多文章把推測寫成事實。

> 查核日期：2026 年 12 月 27 日。文中時間都換算成台灣時間。事件仍在調查，金額與手法可能更新。

## 哪些已證實，哪些還不知道？

| 問題 | 目前答案 | 狀態 |
|------|----------|------|
| 有沒有被偷？ | 有，存款處理漏洞被利用 | Coinbase 已證實 |
| 被偷的是誰的錢？ | 公司自有資金 | Coinbase 的說法 |
| 客戶資金有沒有事？ | 不受影響，帳號與系統沒有被入侵 | Coinbase 的說法 |
| 漏洞修好了嗎？ | 已修補 | Coinbase 的說法 |
| 損失多少？ | 官方只說「少量」，外部估 8,000 萬到 8,750 萬美元 | 未證實 |
| 漏洞怎麼運作？ | 官方沒有公布細節 | 不明 |
| 誰做的？ | 沒有任何機構公開指認 | 不明 |
| 錢追回來了嗎？ | 官方說正在追，尚未公布追回金額 | 進行中 |

官方說法來自 Coinbase 客服帳號與首席安全官 Jeff Lunglhofer 12 月 25 日的貼文（[The Hacker News](https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html)、[BleepingComputer](https://www.bleepingcomputer.com/news/security/coinbase-confirms-christmas-day-exploit-after-80-million-in-crypto-withdrawals/)）。

## 聖誕節那天發生什麼事？

| 台灣時間 12 月 25 日 | 經過 |
|------|------|
| 15:45 | Coinbase 的錢包開始送出異常大額的提領 |
| 15:47 | 82 秒內，44 個錢包中已有 41 個收到第一筆大額，共約 1,590 萬美元 |
| 約 16:20 | 34 分鐘內流出約 8,560 萬美元，平均每 11 秒一筆 |
| 18:24 | Lookonchain 公開發文，說 40 個錢包提走超過 8,600 萬美元，「有點可疑」 |
| 19:07 到 20:39 | 44 個錢包把資金一對一搬到全新的錢包 |
| 20:10 | Coinbase 客服帳號首次證實，稱漏洞已修補 |
| 21:06 | 首席安全官說明是存款處理漏洞，正在追查並設法追回 |

時間依據 [Gridinsoft 整理的 Anceta 分析](https://blog.gridinsoft.com/coinbase-christmas-deposit-bug/)、[Bitquery 調查](https://bitquery.io/investigations/coinbase-hack)、[Cointegrity](https://cointegrity.substack.com/p/the-coinbase-christmas-hack-what) 與 [鉅亨網轉載的 GCSA 報告](https://news.cnyes.com/news/id/6705400)。

<img src="/coinbase-hack/01-timeline.png" alt="Coinbase 被駭時間軸，台灣時間 12 月 25 日 15:45 開始異常提領，16:20 流出約 8,560 萬美元，20:10 官方證實" loading="lazy" />

從第一筆大額提領到官方首次說明，隔了大約 4 小時 25 分鐘。最早公開注意到的是外部的鏈上分析師，當時還有人以為是巨鯨在買以太幣。Coinbase 沒有說明自己的監控是幾點發現的。

## 駭客怎麼把錢拿走？鏈上看得到的 3 個特徵

### 1. 每次都提走 99%

[The Block](https://www.theblock.co/news/business/2026-12-26-coinbase-loses-86-million-more-than-last-quarters-operating-income-to-christmas-day-hack-onchain-data-457852) 引述鏈上調查員 r00k 的分析：帳戶裡每出現約 38 萬到 40 萬美元的餘額，就提走 99%，接著再提走剩下的 99%，直到清空，很像自動程式在跑。The Block 自己核對，43 個錢包裡只有 1 個不完全符合。

舉例來說，12 月 23 日有一個錢包先收到 396,005.71 USDC，5 分鐘後再收到 3,959.96 USDC，剛好就是約 40 萬的 99%，和剩下約 4,000 的 99%。

<img src="/coinbase-hack/02-pattern.png" alt="Coinbase 被駭的 99% 提領模式：約 40 萬美元餘額先提走 396,005.71 USDC，再提走 3,959.96 USDC" loading="lazy" />

### 2. 可能準備了好幾個月

這批錢包從 8 月初開始就陸續收到 Coinbase 的小額提領，從 1 美元左右慢慢放大到 100、1,000 美元。12 月 20 日與 23 日，又有錢包分別提走約 15 萬與 40 萬美元，模式和聖誕節一樣。

這看起來像預演，但分析師自己也說不能確定，Coinbase 也沒有回答這些提領是不是用同一個漏洞。

### 3. 立刻換成凍結不了的幣

被提走的主要是 USDC，加上一部分 cbBTC。USDC 的發行商 Circle 可以凍結任何地址裡的 USDC，所以攻擊者很快透過 CoW Swap 換成 ETH 和 DAI。[Bitquery](https://bitquery.io/investigations/coinbase-hack) 指出，以太坊上最後一筆 USDC，在 Coinbase 出面證實之前就已經賣掉。

穩定幣誰能凍結、怎麼查，小狐狸在 [USD1 與穩定幣 5 項自查](/posts/usd1-stablecoin/) 有完整整理。

## 「存款處理漏洞」到底是什麼？

用白話講，交易所收到你的轉帳後，內部帳本會幫你加上餘額，這一步就叫存款處理。如果這一步算錯，帳本上就會出現實際不存在的錢，而系統會以為你真的有，讓你提走。

這和銀行 ATM 多吐鈔票的概念接近：**不是金庫被撬開，是記帳出錯。** 所以 Coinbase 說「沒有人進入系統」和「錢被拿走」可以同時成立。

不過，錯在哪裡外人看不到。可能是同一筆存款算了兩次、還沒到帳就先給餘額，或是金額算錯。Cointegrity 列了四種可能，並說從外部分不出是哪一種。公司之後如果公布事故報告，才會有答案。

## 為什麼有 8,000 萬、8,560 萬、8,750 萬好幾個數字？

| 來源 | 估計金額 | 算法 |
|------|----------|------|
| MLM | 約 8,000 萬美元 | 最早的統計，追到的錢包較少 |
| Lookonchain | 約 8,560 萬美元 | 40 個錢包，以換到的 ETH 與 DAI 計價 |
| The Block | 約 8,640 萬美元 | 43 個錢包，8,140 萬 USDC 加約 500 萬 cbBTC |
| Bitquery、Anceta | 約 8,750 萬美元 | 44 個錢包，包含當天的小額提領 |

這些數字講的大致是同一批錢，**不能加起來**。而且 Coinbase 沒有證實這些提領就是被偷的錢，Bitquery 也只說「很可能」。

<img src="/coinbase-hack/03-estimates.png" alt="Coinbase 被駭損失金額四種估計比較：MLM 8,000 萬、Lookonchain 8,560 萬、The Block 8,640 萬、Bitquery 8,750 萬美元" loading="lazy" />

對 Coinbase 來說，這算大還是小？兩種看法都對：

- **比現金小**：第三季季報顯示，9 月底現金與約當現金約 86 億美元，估計損失約占 1%。
- **比獲利大**：第三季營業利益只有 6,170 萬美元，估計損失比一整季本業賺的還多。

聖誕節美股休市，COIN 要到 12 月 28 日星期一才開盤。休市期間，Hyperliquid 上追蹤 COIN 的永續合約在消息證實後跌了約 5%。

## 錢追得回來嗎？

目前不樂觀，但也不是沒機會。

- **已知的凍結**：資安公司 Salus 說，它和 Bybit 合作凍結了約 60.4 萬 USDC，不過 Bybit 沒有公開證實。依 Bitquery，這些是 12 月 22 到 24 日的存款，不屬於聖誕節當天那一批。
- **沒動的贓款**：到台灣時間 12 月 26 日 20:04，44 個新錢包裡約有 43,435 顆 ETH 和 1,870 萬 DAI，沒有轉出。
- **困難點**：在以太坊上，ETH 和 DAI 不像 USDC 有發行商可以直接凍結。要等攻擊者把錢送進交易所或跨到其他服務，才有機會攔下。

想自己盯，可以用兩個免費工具：

1. **Etherscan**：The Block 提到，相關錢包已被標成「Coinbase Exploiter」加編號。在 Etherscan 點進標籤，就能看餘額和轉出紀錄。
2. **Arkham**：可以把地址畫成資金流向圖，也能設轉帳通知，步驟看 [Arkham 教學](/posts/arkham-guide/)。

注意，自己看就好，不要對這些地址轉帳或互動，也不要點留言裡的「追蹤工具」連結。

## 有 Coinbase 帳號的人，現在做這 5 件事

1. **檢查交易紀錄。** 自己打開官方 App，看有沒有不認得的轉帳或登入。
2. **發現異常就鎖定帳號。** 到帳號設定的 Security，選 Lock Account，會暫停交易和轉幣。步驟看 [Coinbase 官方說明](https://help.coinbase.com/en/coinbase/privacy-and-security/account-compromised/my-account-was-compromised)。
3. **換掉簡訊驗證。** 改用驗證器 App、實體安全金鑰或通行密鑰，也可以開啟提領地址白名單。
4. **拒接「客服」電話。** Coinbase 說客戶資金沒事，也沒有叫任何人搬幣。
5. **長期不動的幣移到自己的錢包。** 這是平常就該做的事，不是因為這次才做。

<img src="/coinbase-hack/04-checklist.png" alt="Coinbase 用戶 5 件事檢查清單：查交易紀錄、異常就鎖帳號、換掉簡訊驗證、拒接假客服、長期資產放自己的錢包" loading="lazy" />

### 為什麼這次特別要防假客服？

因為 Coinbase 剛好在一週前承認，另一家廠商外洩了客戶資料。身分驗證供應商 AU10TIX 在 11 月 25 日發現遭入侵，外洩內容包括姓名、證件號碼、出生日期與證件照片連結。Coinbase 沒有公布總人數，但向德州申報的就有 17,382 人（[SecurityOnline](https://securityonline.info/coinbase-au10tix-breach/)）。

**這是兩件獨立的事，目前沒有證據顯示有關聯。** 但對騙子來說，一邊有真實個資，一邊有「Coinbase 被駭」的新聞，正好湊成劇本。2025 年外包客服被收買那次，69,461 名用戶資料外洩（[The Block](https://www.theblock.co/post/383790/coinbase-ceo-announces-first-arrest-in-india-over-insider-data-breach-more-still-to-come)），之後就有人假冒客服騙走用戶的幣。常見話術和被騙後的處理，看 [虛擬貨幣詐騙 2026 總整理](/posts/crypto-scam-taiwan/)。

## 台灣用戶：想把幣搬回來，注意網路別選錯

台灣人可以註冊 Coinbase，但官方的 [亞太付款說明](https://help.coinbase.com/en/coinbase/getting-started/add-a-payment-method/add-and-verify-pm-apac) 顯示，台灣只支援美元 SWIFT 電匯，處理費 25 美元，沒有台幣出入金，也不能用簽帳卡買賣。所以要換回台幣，常見做法是把 USDC 轉到台灣交易所再賣掉。

這裡有一個容易出錯的地方：**Coinbase 轉 USDC 常會預選自家的 Base 網路（[Spark 教學](https://www.spark.money/guides/send-usdc-from-coinbase-to-metamask)），但 MAX 的 USDC 目前不支援 Base。** 依 [MAX 官方 API](https://max-api.maicoin.com/api/v3/currencies)，MAX 收 USDC 的網路是以太坊、Polygon、Solana、Arbitrum 四種。

1. 在 MAX 選 USDC 存入，網路選 Polygon 或 Solana，複製地址。
2. 在 Coinbase 選 Send，貼上地址，**確認網路和 MAX 那邊完全一樣**。
3. 先轉 5 USDC 測試，MAX 入帳後再轉其餘的。
4. 在 MAX 把 USDC 賣成台幣，再提領到銀行，每筆 30 元。

還沒有 MAX 帳號的話，註冊時填推薦碼 **35d1aa4c**（[MAX 註冊連結](https://max.maicoin.com/?r=35d1aa4c)），註冊後六個月內交易手續費 8 折。費率細節看 [MAX 交易所手續費全攻略](/posts/max-fees/)。

要說清楚的是，**換到台灣交易所不等於不會被駭。** MAX 有完成金管會洗錢防制登記，台幣放在銀行信託，但信託保護的是台幣，不是你買的幣。Coinbase 則不在金管會登記名單內，出了糾紛，在台灣較難求償。

## 跟幣安、Bybit 被駭比，差在哪？

| 事件 | 金額 | 問題出在哪 | 誰承擔 |
|------|------|------------|--------|
| Bybit，2025 年 2 月 | 約 15 億美元 | 轉帳審批流程被動手腳 | Bybit |
| 幣安，2026 年 10 月 | 約 63.4 億美元 | 熱錢包簽名權限被拿走 | 幣安 |
| Coinbase，2026 年 12 月 | 外部估約 8,600 萬美元 | 存款處理漏洞，記帳出錯 | Coinbase，公司自有資金 |

前兩件的資料來自 [CoinPerps 的歷年統計](https://www.coinperps.com/learn/biggest-crypto-hacks)。Coinbase 這次金額小很多，性質也不同：目前沒有跡象顯示私鑰或簽名權限外洩。

但三件事有同一個教訓：**交易所賠得起，你才沒事。** 賠不起會怎樣，看 [交易所倒閉，我的幣拿得回來嗎](/posts/2026-07-21-交易所倒閉我的幣拿得回來嗎/) 裡的 FTX、Mt.Gox 和幣寶案例。

## 小狐狸的看法

Coinbase 當天就承認並修補，損失也由公司吸收，這點處理得不差。但有兩件事我覺得要追：

- **「少量」不是數字。** 上市公司拿 8,600 萬美元的外部估計來對照，只回「少量」，說服力不夠。接下來看它會不會在公告或第四季財報揭露。
- **小額測試了幾個月沒被攔下。** 如果 8 月起的提領真的是預演，代表監控有漏洞，這比金額更值得擔心。

對一般人來說，結論很簡單：

1. 交易所只放近期要交易的錢，不要全部放同一家。
2. 長期持有的幣放自己的錢包，差別看 [冷錢包、熱錢包是什麼](/posts/2026-07-18-冷錢包熱錢包是什麼/)，挑選看 [冷錢包推薦](/posts/cold-wallet-recommendation/)。
3. 需要台幣進出，選有完成登記的台灣交易所。小狐狸用 MAX，推薦碼 **35d1aa4c**（[註冊連結](https://max.maicoin.com/?r=35d1aa4c)），其他家看 [交易所推薦碼總整理](/posts/exchange-referral-codes/)。

Coinbase 公布損失金額或事故報告後，這篇會更新。

**利益揭露：** 本文含小狐狸的 MAX 推薦連結，你透過連結註冊，小狐狸可能獲得返佣，你的費率不會因此變高。MAX 和 Coinbase 是同業，請把這點納入判斷。小狐狸和 Coinbase 沒有合作。本文整理公開資訊，不構成投資建議。
