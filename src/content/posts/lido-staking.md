---
title: "Lido 是什麼？以太坊質押 stETH 教學 2027"
category: "新手教學"
excerpt: "Lido 是什麼？2027 以太坊質押 stETH 教學：從 MAX 買 ETH、轉到 MetaMask、在 Arbitrum 一鍵換 wstETH，解除質押要排多久。12 月 Launchnodes 退出、2,048 ETH 白帽攔截、MetaMask 1 月 31 日停止質押，持有人該不該動作一次說清楚。"
answer: "Lido 是以太坊最大的流動性質押協議：存入 ETH 會拿到 1 比 1 的 stETH，每天自動加上質押收益，Lido 抽收益的 10%。2026 年 12 月底 7 日平均年化約 2.28%。解除質押平常 1 到 5 天，但 12 月以太坊退出隊列一度要等約 26 天。Launchnodes 事件與 MetaMask 停止質押，stETH 持有人都不用動作。"
platform: "etherfi"
author: "小狐狸"
pubDate: 2026-12-31
cover: "/lido-staking/00-cover.png"
glyph: "Ξ"
faqs:
  - q: "Lido 是什麼？安全嗎？"
    a: "Lido 是以太坊上的流動性質押協議，你存入任意數量的 ETH，它把 ETH 分配給多家節點營運商跑驗證者，並發給你 1 比 1 的 stETH 當憑證。它不是交易所，沒有 KYC，資產由智能合約管理。主要風險有三個：智能合約漏洞、節點營運商被罰（slashing）、以及市場上 stETH 價格暫時低於 ETH。它也不在金管會洗錢防制登記名單內，出事沒有台灣的消費者保護可以申訴。"
  - q: "stETH 和 wstETH 差在哪？"
    a: "兩個代表的是同一份質押部位。stETH 的數量每天會自己變多（rebase），1 顆 stETH 約等於 1 顆 ETH；wstETH 是包裝版，數量不變，但每顆能換回的 ETH 會越來越多，所以 1 顆 wstETH 大於 1 顆 ETH。很多 DeFi 協議和 Layer 2 只收 wstETH。兩者可以在 Lido 官網隨時互換，收益相同。"
  - q: "Lido 質押一年能拿多少？"
    a: "收益會變動，不是固定利率。Lido 官方 API 在 2026 年 12 月 29 日的 7 日平均年化是 2.28%，Lido 文件寫明，使用者拿到的年化是協議收益扣掉 10% 協議費之後的數字。以 1 顆 ETH 算，一年約多 0.0228 顆，以 MAX 12 月 31 日 ETH/TWD 52,769.7 元換算約 1,200 元。ETH 價格只要跌 3%，這一年的收益就沒了，所以質押不能抵銷幣價風險。"
  - q: "Lido 解除質押要多久？"
    a: "Lido 官方說明中心寫一般是 1 到 5 天，每筆申請最多 1,000 stETH，不收提領手續費，只付網路費。但 2026 年 12 月以太坊驗證者退出隊列暴增，12 月 23 日約 140 萬 ETH、預估要等 25 天 12 小時，之後還有約 5.7 天的提款處理。Lido 會先用池子裡的緩衝 ETH 處理申請，實際等待以 stake.lido.fi 送出前顯示的預估為準。急用錢可以在市場上直接把 stETH 換成 ETH，但價格可能略低。"
  - q: "Launchnodes 被駭，我的 stETH 要做什麼嗎？"
    a: "不用。Lido 在 12 月 25 日公告，沒有跡象顯示驗證者金鑰被取得，slashing 風險沒有增加，stETH 持有人不需要任何動作。Launchnodes 正在退出 1,144 個驗證者、約 259,596 ETH，預計約 17 天內移轉給其他營運商。Lido 估計最多損失約 421 ETH 的獎勵與罰款，stETH 年化約少 0.09 個百分點，之後會要求 Launchnodes 賠償。"
  - q: "MetaMask 1 月 31 日停止質押，我在 MetaMask 裡質押的 Lido 怎麼辦？"
    a: "要先分清楚你用的是哪一種。MetaMask 自家的 Validator Staking 與 Pooled Staking 會在 2027 年 1 月 31 日停止，要解除並領回。透過 MetaMask 介面質押到 Lido 拿到的 stETH 不受影響，幣還在你的錢包裡，只是之後要到 stake.lido.fi 管理，例如申請解除質押或包裝成 wstETH。"
  - q: "台灣交易所可以直接買 stETH 嗎？"
    a: "以 MAX 官方 API 在 2026 年 12 月 31 日的資料，MAX 沒有 LDO、stETH、wstETH，但有 ETH/TWD 與 ETHFI。做法是在台灣合規交易所用台幣買 ETH，提領到自己的錢包，再到 Lido 官網質押。境外交易所雖然有 stETH 交易對或自家質押產品，但幣安、OKX 都不在金管會洗錢防制登記名單內。"
---

Lido 是什麼？**一句話：你把 ETH 存進 Lido，它幫你拿去以太坊質押，同時給你一顆 1 比 1 的 stETH，stETH 每天自己長利息，想用錢時還能拿去賣或抵押。** 這就是「流動性質押」，Lido 是這個領域最大的一家。

<img src="/lido-staking/00-cover.png" alt="Lido 是什麼封面：以太坊質押 stETH 教學 2027，MetaMask 1 月 31 日停止質押與 Launchnodes 退出事件" loading="lazy" />

這篇在 12 月 31 日寫，是因為 12 月 Lido 和以太坊質押接連出事：MetaMask 宣布 1 月 31 日停止自家質押、一個驗證者的提款錢包被駭導致 2,048 ETH 被白帽搶救、Lido 的節點營運商 Launchnodes 被入侵後退出 1,144 個驗證者，加上以太坊退出隊列一度要排 26 天。很多人第一次聽到 Lido，就是在這些新聞裡。

先講四個結論：

1. **Lido 的收益不高。** 12 月底 7 日平均年化約 2.28%，1 顆 ETH 一年約多 0.0228 顆，ETH 跌 3% 就吃光。
2. **12 月的事件，stETH 持有人都不用動作。** 但它們說明了 Lido 的真實風險在哪裡。
3. **台灣人最省的路線**：MAX 用台幣買 ETH，走 Arbitrum 提領到 MetaMask，在 Lido 官網一鍵換成 wstETH。
4. **解除質押不是隨時拿得回來。** 平常 1 到 5 天，市場恐慌時可能要等好幾週。

> 查核日期：2026 年 12 月 31 日（台北時間）。Lido 規則依 Lido 官方說明中心與官網，年化收益依 Lido 官方 API（12 月 29 日 20:21 資料），ETH 價格依 MAX 官方 API 12 月 31 日 08:02 的 ETH/TWD 52,769.7 元。事件時間都換算成台灣時間。本文不是投資建議。

## 2026 年 12 月，Lido 和以太坊質押發生了什麼？

<img src="/lido-staking/01-timeline.png" alt="2026 年 12 月 Lido 與以太坊質押事件時間軸：MetaMask 宣布停止質押、Layer 2 質押暫停、2,048 ETH 白帽攔截、Launchnodes 退出驗證者、Glamsterdam 升級與 1 月 31 日期限" loading="lazy" />

| 台灣時間 | 發生什麼事 | 對 stETH 持有人的影響 |
|----------|------------|------------------------|
| 12 月 11 日 | MetaMask 宣布自家 Validator Staking 與 Pooled Staking 將在 2027 年 1 月 31 日停止（[官方說明](https://support.metamask.com/trade/earn/stake/exit-staking/)） | 透過 MetaMask 質押到 Lido 的部位不受影響，之後改到 Lido 官網管理 |
| 12 月 11 日到 17 日 | 一筆從 Base 過來的轉帳少了約 8.84 WETH，觸發安全檢查，Lido 暫停 Arbitrum、Optimism、Base、Linea 的直接質押，17 日恢復（[KuCoin 整理](https://www.kucoin.com/blog/ae-lido-restores-direct-staking-on-four-layer-2-networks)） | 主網質押沒有中斷，既有部位不受影響 |
| 12 月 18 日 | 一位獨立驗證者的提款地址被駭，2,048.15 ETH 一入帳就被駭客與白帽搶著轉走，白帽出價 100% 給區塊建構者勝出（[cryptonews](https://cryptonews.net/news/ethereum/33922335/)） | 因為出塊的是 Lido 驗證者，約 2,038 ETH 進了 Lido 的獎勵金庫，分給 stETH 持有人 |
| 12 月 23 日 09:14 起 | Launchnodes 的基礎設施被入侵，旗下 Lido 驗證者陸續離線，25 日 Lido 公告（[Cointelegraph](https://cointelegraph.com/news/lido-operator-launchnodes-exit-ethereum-validators-security-breach)） | 不用動作，年化約少 0.09 個百分點 |
| 12 月中下旬 | 以太坊驗證者退出隊列在 12 月 17 日到 151.6 萬 ETH 的年內高點，預估等待約 26 天（[cryptonews](https://cryptonews.net/news/ethereum/33937699/)） | 想從 Lido 解除質押的人，等待時間可能拉長 |
| 2027 年 1 月 26 日（目標） | Glamsterdam 主網升級，其中一項提案可把退出等待從約 26 天縮到約一週（[Crypto Briefing](https://cryptobriefing.com/ethereum-staking-exit-queue-glamsterdam/)） | 尚未上線，時程可能變動 |
| 2027 年 1 月 31 日 | MetaMask 自家質押停止 | 只影響 MetaMask 自家質押用戶 |

### 2,048 ETH 白帽攔截：不是 Lido 被駭

這件事常被誤傳成「Lido 錢包被駭」，其實受害的是一位自己跑驗證者的用戶 AnthonyAlpami。他的提款地址在退出前就被駭客控制，2,048.15 ETH 在區塊 26654357 入帳後，駭客的機器人準備出價 99.5% 給區塊建構者搶先轉走，SEAL 911 與 Flashbots 合作的白帽團隊出價 100% 搶贏（[TechFlow](https://techflowpost.com/en-US/newsletter/150556/lido-validator-withdrawal-wallet-hacked-whitehat-bid-funds-intercepted-dao-compensation)）。駭客一顆都沒拿到，但這筆「出價」照規則付給了下一個區塊的提議者，而那個提議者剛好是 Lido 的驗證者，所以約 2,038.29 ETH 進了 Lido 的執行層獎勵金庫，變成所有 stETH 持有人的收益。

受害者在 12 月 18 日向 Lido DAO 提案請求從金庫補償，截至 12 月 20 日還在論壇討論，沒有進入投票（[RootData](https://www.rootdata.com/news/873993)）。這件事對一般人的教訓是：**提款地址就是你的保險箱鑰匙**，自己跑驗證者的人，提款地址一定要放在冷錢包。

### Launchnodes 退出：Lido 怎麼處理營運商出事

Launchnodes 是 Lido 精選模組裡的節點營運商。依 Lido 治理論壇 12 月 27 日更新，Launchnodes 正在退出 1,144 個驗證者、約 259,596 ETH，其中 182,897 ETH 的驗證者處於離線狀態，大部分會在約 17 天內透過合併（consolidation）移轉給其他營運商（[TechFlow](https://www.techflowpost.com/en-US/newsletter/151328/launchnodes-exits-lido-validators)）。早期鏈上分析的數字是 1,164 個驗證者、約 185,305 ETH，兩組數字口徑不同，以 Lido 的更新為準。

Lido 估計，如果這些驗證者一直離線到移轉完成，罰款加上少領的獎勵約 421 ETH，stETH 年化從約 2.30% 少約 0.09 個百分點，並會要求 Launchnodes 賠償（[Crypto Briefing](https://cryptobriefing.com/lido-moves-400m-ether-contractor-breach/)）。Launchnodes 在 2026 年 2 月的機房斷線事件中曾賠過 3.836 ETH。

為什麼持有人不用動作？因為驗證者的提款憑證綁在 Lido 的智能合約上，營運商就算被入侵，也不能把質押的 ETH 轉走。最壞情況是被罰，罰款由所有 stETH 持有人一起分攤。這就是 Lido 的設計：**單一營運商出事，損失被稀釋到整個池子**。順帶一提，2026 年 9 月 30 日 MetaMask 質押團隊（以前叫 Consensys Staking）也以 Lido 營運商身分處理過一次資安事件（[Decrypt](https://decrypt.co/379800/metamask-exits-lido-validators-amid-infrastructure-security-incident)），處理方式類似。

## Lido 是什麼？流動性質押一分鐘看懂

以太坊是權益證明（PoS）網路，要當驗證者必須押 32 ETH、自己架機器 24 小時在線，做錯事還會被罰。Lido 把這件事拆成三方：

- **你（質押者）**：存任意數量的 ETH，拿到 stETH。
- **節點營運商**：Lido DAO 篩選的專業團隊，負責跑驗證者。
- **Lido DAO**：維護合約、預言機與金庫，用 LDO 代幣治理。

收益來自以太坊的共識層獎勵與執行層獎勵（交易小費與 MEV）。Lido 收**質押獎勵的 10%** 當協議費，由營運商與 DAO 金庫分，本金不收費；淨獎勵是負的時候不收（[Lido 協議費說明](https://lido.fi/how-lido-works/protocol-fee)）。Lido 文件寫，使用者年化＝協議年化乘（1 減協議費），也就是你看到的 2.28% 已經扣過 10%（[Lido 文件](https://docs.lido.fi/)）。獎勵每天透過預言機回報，以 rebase 方式加到你的 stETH 餘額裡。

規模上，Milk Road 在 12 月 28 日的統計是 Lido 約 146.1 億美元，占以太坊流動性質押市場 56.8%，第二名是幣安的 WBETH（21.7%），EtherFi 第三（11.6%）（[CoinStats 轉載](https://coinstats.app/news/40a1ddca6cdb23d3fe30a58f4a6310c7e7d95b9f9daab351717f0400ada30b86_Lido-ETH-Liquid-Staking-Leads-Market-With-568-Share/)）。但如果算全部質押的 ETH，Lido 的占比在 2026 年上半年從 23.93% 降到 21.18%（[Lido H1 報告](https://lido.fi/ldo-hub/reports/h1-2026)），交易所與機構質押正在搶市占。

### stETH、wstETH 怎麼選

| 比較 | stETH | wstETH |
|------|-------|--------|
| 數量會不會變 | 每天變多（rebase） | 不變 |
| 收益怎麼反映 | 餘額增加 | 每顆換回的 ETH 變多 |
| 1 顆約等於 | 1 ETH | 大於 1 ETH |
| 在哪條鏈 | 以太坊主網 | 主網與 Arbitrum、Base、Optimism 等 Layer 2 |
| 適合 | 放著領息 | 要用 DeFi、Layer 2、怕 rebase 算錯帳的人 |

兩者可在 [stake.lido.fi](https://stake.lido.fi/) 的 Wrap 頁隨時互換。走 Layer 2 質押，拿到的就是 wstETH。

## 教學：台灣人怎麼用 Lido 質押 ETH（4 步驟）

<img src="/lido-staking/02-flow.png" alt="Lido 質押教學流程 4 步驟：MAX 用台幣買 ETH、走 Arbitrum 提領到 MetaMask、在 stake.lido.fi 質押拿 wstETH、解除質押排隊或市場換回 ETH" loading="lazy" />

### 步驟一：在台灣合規交易所買 ETH

Lido 不收台幣，要先有 ETH。MAX 有 ETH/TWD 交易對，12 月 31 日 08:02 成交價 52,769.7 元。

在 MAX 註冊時填推薦碼 **35d1aa4c**（[MAX 註冊連結](https://max.maicoin.com/?r=35d1aa4c)），註冊後六個月內交易手續費 8 折。為什麼用它：台幣直接買 ETH，不用先換 USDT；而且 MAX 營運公司現代財富科技在金管會 12 月 28 日更新的洗錢防制登記名單內，名單共 10 家，其中 1 家已暫停營業（[中央社](https://www.cna.com.tw/news/afe/202612280262.aspx)）。推薦碼細節看 [MAX 推薦碼](/posts/max-referral-code/)，費率看 [MAX 手續費全攻略](/posts/max-fees/)。

買 1 顆 ETH，吃單 0.16% 推薦碼 8 折後手續費約 67.5 元，再開 MAX Token 折抵約 47.3 元。

### 步驟二：提領到自己的 MetaMask，選 Arbitrum

依 MAX 官方 API（12 月 31 日），ETH 提領有三條網路：以太坊主網 0.00007 ETH、Arbitrum 0.000021 ETH、BSC 0.000004 ETH，最低提領都是 0.00014 ETH。**BSC 上的 ETH 是 BEP-20 包裝幣，不能拿去 Lido 質押**，不要選。

- **想在 Layer 2 質押、金額不大**：選 Arbitrum，提領費約 1.1 元，之後在 Arbitrum 上的網路費也便宜。
- **想要主網 stETH、金額大**：選以太坊主網，之後申請解除質押也在主網。

錢包還沒裝的話，先看 [MetaMask 教學](/posts/metamask-intro/)。MetaMask 的推薦碼是 **R2Z63B**（[MetaMask 推薦連結](https://link.metamask.io/rewards?referral=R2Z63B)），依官方說明，新用戶或過去 90 天沒在 MetaMask 交易的人接受邀請後，前 30 天合格的換幣與合約交易返還 50% MetaMask 手續費；如果你之後要在錢包裡把 stETH 換回 ETH，這段時間剛好用得到。錢包要放多少、什麼時候該上冷錢包，可以參考 [冷錢包熱錢包是什麼](/posts/2026-07-18-冷錢包熱錢包是什麼/)。

### 步驟三：到 stake.lido.fi 質押

1. 用瀏覽器**手動輸入** stake.lido.fi，或從 lido.fi 官網點進去，不要點廣告與私訊連結。
2. 右上角連接 MetaMask，確認網路（主網或 Arbitrum）。
3. 輸入要質押的 ETH 數量，記得留一點 ETH 付網路費。
4. 看確認畫面：會顯示你會拿到多少 stETH 或 wstETH、預估網路費。Arbitrum 的直接質押由 Chainlink CCIP 在背後把 ETH 送回主網質押，再把 wstETH 送回 Layer 2（[Lido 官方部落格](https://blog.lido.fi/lido-staking-goes-cross-chain-via-chainlink-ccip/)）。
5. 在 MetaMask 確認交易。主網拿到 stETH，Arbitrum 拿到 wstETH。

Lido 官網寫，存入後 24 小時內就會開始反映獎勵（[Lido 官網](https://lido.fi/ethereum)）。

### 步驟四：想拿回 ETH，兩條路

<img src="/lido-staking/03-compare.png" alt="以太坊質押方式比較表：Lido stETH、EtherFi weETH、交易所質押的保管方、費用、解除方式、台灣監理與 12 月狀態" loading="lazy" />

**路線 A：Lido 官方提領（1 比 1，要排隊）。** 到 stake.lido.fi 的 Withdrawals，Request 分頁送出申請，會拿到一張代表申請的 NFT；狀態變成可領時，到 Claim 分頁領回 ETH，NFT 會被銷毀（[Lido 說明中心](https://help.lido.fi/en/articles/7858323-how-do-i-unstake-my-steth)）。重點：

- 平常 1 到 5 天，不收提領費，只付網路費（[官方 FAQ](https://help.lido.fi/en/articles/7858292-faq-ethereum-withdrawals)）。
- 每筆最多 1,000 stETH，超過會自動拆成多筆，網路費只付一次。
- 遇到大規模罰款等狀況，會進入 Bunker mode 放慢處理，而且領回的數量可能少於申請數量。
- 那張 NFT 可以轉讓，轉給別人等於把領錢的權利給別人，不要賣、不要亂轉。
- 在 Arbitrum 拿到的 wstETH，要先橋回主網才能走官方提領。

**路線 B：市場直接換（馬上拿到，價格可能略低）。** Lido 官網內建 Instant Swap（由 CoW Swap 提供），也可以用 DEX 把 stETH 或 wstETH 換回 ETH。Lido 官方特別說明 stETH「刻意不與 ETH 掛鉤」，市場價格會隨供需變動（[Lido 提領說明](https://lido.fi/how-lido-works/withdrawals)）。2026 年 4 月 KelpDAO 事件時，stETH 一度跌到 0.993 到 0.994 ETH（[Crypto Briefing](https://cryptobriefing.com/lido-steth-700-million-traded-volatility/)）。金額小、急用錢就走 B；不急、金額大就走 A。

## Lido、EtherFi、交易所質押，哪個適合你？

| 比較 | Lido（stETH） | EtherFi（weETH） | 交易所質押（例：幣安 WBETH） |
|------|---------------|------------------|------------------------------|
| 誰保管 | 你自己的錢包 | 你自己的錢包 | 交易所 |
| 門檻 | 任意數量 | 任意數量 | 依交易所，幣安最低 0.0001 ETH |
| 費用 | 收益的 10% | 確認畫面顯示 | 從獎勵收佣，比例看產品頁 |
| 解除 | 官方排隊或市場換 | 官方贖回或市場換 | 交易所贖回，有每日額度 |
| 台灣監理 | 不適用（DeFi 協議） | 不適用（DeFi 協議） | 幣安不在金管會登記名單 |
| 12 月狀態 | Launchnodes 退出中，不用動作 | weETH 已在 8 月拿掉再質押 | 依交易所公告 |

幾點補充：

- **EtherFi 在 2026 年 8 月把再質押（restaking）從 weETH 拆出去**，改放在另一個代幣 weETHs，weETH 現在是單純的流動性質押代幣（[ForkLog](https://forklog.com/en/ether-fi-moves-restaking-from-weeth-to-separate-token/)），風險結構比以前接近 stETH。
- **交易所質押最方便，但等於把幣交給交易所**。幣安官方頁寫獎勵會收佣金、每日有贖回額度（[幣安 ETH Staking](https://www.binance.com/en/eth2)），交易所被駭或凍結時你也會受影響，比較看 [OKX 和幣安哪個好](/posts/okx-vs-binance/)。
- **Rocket Pool（rETH）** 是另一個去中心化選擇，市占約 2.8%，比較小。

### 想分散到 EtherFi：推薦碼怎麼用

如果你不想把全部 ETH 都放在 Lido，可以把一部分放到 EtherFi。從小狐狸的 EtherFi 連結進入，推薦碼 **e21a85d4**（[EtherFi 推薦連結](https://www.ether.fi/@e21a85d4)）。依 EtherFi 官方文件，透過推薦連結在主網或 Layer 2 質押 ETH，每 0.1 ETH 質押者與推薦人各得 10,000 忠誠點數，點數最多 2 小時後顯示（[EtherFi 推薦規則](https://etherfi.gitbook.io/etherfi/getting-started/loyalty-points/referrals)）。點數未來能換什麼以官方公告為準，不要當成保證收益。EtherFi 的 Cash 卡與其他功能，整理在 [EtherFi 介紹](/posts/etherfi-intro/)。

## 試算：1 顆 ETH 放 Lido 一年

| 項目 | 數字 |
|------|------|
| 在 MAX 買 1 ETH | 52,769.7 元 |
| 交易手續費（推薦碼 8 折／加 MAX Token） | 約 67.5 元／約 47.3 元 |
| 走 Arbitrum 提領 | 0.000021 ETH，約 1.1 元 |
| 年化 2.28%，一年多出 | 約 0.0228 ETH，約 1,203 元 |
| 若 Launchnodes 讓年化少 0.09 個百分點 | 約 0.0219 ETH |
| ETH 價格跌 10% | 帳面少約 5,277 元 |

假設 ETH 價格不變、收益率整年不變，實際每天都會變動。這張表要說的是：**質押收益只是零頭，決定賺賠的還是 ETH 價格**。網路費另計，Arbitrum 上通常很低，主網要看當下 gas。

## 用 Lido 前一定要知道的 6 個風險

- **智能合約風險。** Lido 有多次審計與漏洞賞金，但合約只要有一個漏洞就可能影響整個池子。
- **營運商與罰款風險。** Launchnodes 這次就是例子，損失由所有持有人分攤，金額小但不是零。
- **退出排隊風險。** 12 月退出隊列一度要等約 26 天，市場越恐慌，排越久。
- **價格脫鉤風險。** 急著賣 stETH 時，可能拿到不到 1 比 1 的 ETH。
- **釣魚網站風險。** 搜尋「Lido」常出現假網站與假空投，要你簽名或輸入助記詞的都是詐騙，常見手法整理在 [加密貨幣詐騙總整理](/posts/crypto-scam-taiwan/)。
- **監理風險。** Lido 是 DeFi 協議，不是台灣的虛擬資產服務商，沒有 KYC，也沒有台灣的消費者保護。《虛擬資產服務法》已在 2026 年 6 月 30 日三讀，金管會預期 2027 年第一季與子法一起施行，規範的是業者，自己用錢包操作 DeFi 的風險要自己承擔。

## 小狐狸的建議

Lido 是理解以太坊質押最好的入口：你會知道收益從哪裡來、為什麼解除要排隊、為什麼營運商出事不會讓你的幣被轉走。但 2.28% 的年化收益，本來就不是用來賺大錢的。

如果你手上已經有 ETH、打算放一年以上不動，我會這樣做：

1. **先決定能不能接受排隊。** 如果三週拿不到錢會讓你睡不著，就不要質押，或只質押一部分。
2. **用台幣在合規交易所買 ETH。** 小狐狸用 MAX，推薦碼 **35d1aa4c**（[註冊連結](https://max.maicoin.com/?r=35d1aa4c)）；各家推薦碼整理在 [交易所推薦碼總整理](/posts/exchange-referral-codes/)。
3. **小額走 Arbitrum 拿 wstETH，大額走主網拿 stETH。** 大額的錢包請接硬體錢包。
4. **想分散就分一部分到 EtherFi。** 推薦碼 **e21a85d4**（[EtherFi 推薦連結](https://www.ether.fi/@e21a85d4)），不要把全部雞蛋放在同一個協議。
5. **有用 MetaMask 自家質押的人，1 月 31 日前處理完。** 透過 MetaMask 質押到 Lido 的 stETH 不用處理，記得改到 stake.lido.fi 管理。

**利益揭露：** 本文含小狐狸的 MAX、MetaMask、EtherFi 推薦連結，你透過連結註冊，小狐狸可能獲得返佣，你的費率不會因此變高。小狐狸和 Lido、Launchnodes、幣安都沒有合作。本文整理公開資訊與自行試算，不構成投資建議。
