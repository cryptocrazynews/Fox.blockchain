---
title: "MAX 轉幣安教學 2026：USDT 選哪條鏈最省、多久到、轉錯怎麼辦"
category: "出入金"
excerpt: "MAX 轉幣安別再無腦選 TRC20！2026 年 12 月 MAX 提領 USDT，TRC20 要 3 USDT，BEP20 與 Polygon 只要 0.02 USDT，差了 150 倍。7 條鏈費用對照、完整步驟、到帳時間、Travel Rule 要填什麼、轉錯鏈怎麼救，一篇看懂。"
answer: "USDT 從 MAX 轉到幣安，優先選 BSC（BEP20）或 Polygon，MAX 各收 0.02 USDT；TRC20 要收 3 USDT，是 7 條鏈裡最貴的。做法是先在幣安複製同一條鏈的 USDT 充值地址，貼到 MAX 新增發送地址，先轉 10 USDT 測試再轉大額。MAX 官方寫處理 1 到 2 小時都屬正常，鏈選錯可能拿不回來。"
platform: "binance"
author: "小狐狸"
pubDate: 2026-12-08
glyph: "₮"
faqs:
  - q: "MAX 轉幣安 USDT 選哪條鏈最便宜？"
    a: "依 MAX 官方 API 在 2026 年 12 月 8 日的資料，USDT 提領費是 Avalanche C-Chain 0、BSC（BEP20）0.02、Polygon 0.02、Arbitrum 0.11、Aptos 0.11、以太坊 ERC20 0.4、TRC20 3 USDT。新手選 BEP20 或 Polygon 就好，一次不到 1 元台幣。TRC20 反而最貴，一次約 99 元台幣。"
  - q: "MAX 轉幣安要多久？"
    a: "MAX 幫助中心寫明，發送處理時間 1 到 2 小時都屬正常；如果被風控判定為高風險，人工審核可能要數個工作天。送上鏈之後，等區塊確認完成，幣安就會入帳，通常比前面的審核快很多。如果你開了 MAX 的「新地址提幣防護」，新地址還要再等 24 小時才能用。"
  - q: "MAX 轉幣安最低要轉多少 USDT？"
    a: "依 MAX 官方 API，USDT 各條鏈的最低提領量都是 6 USDT。幣安端的最低入金非常低，不會是問題。第一次測試建議轉 10 USDT，選 BEP20 或 Polygon 只花 0.02 USDT。"
  - q: "MAX 轉幣安需要填 Travel Rule 資料嗎？"
    a: "MAX 從 2026 年 10 月 1 日起，新增提領地址時要先選接收方類型，接收方是交易所就要填交易所名稱，所以轉幣安要選境外並選擇幣安。至於填收款人姓名、生日、地址，目前只適用台灣合規交易所之間的轉帳，轉到境外交易所照一般流程。金管會規劃第二階段在 2027 年底擴及境外業者。"
  - q: "USDT 轉錯鏈還救得回來嗎？"
    a: "看情況。先到幣安充值紀錄查，超過 1 小時沒入帳，就用鏈上的 TxID 到幣安自助找回申請。幣安官方費用表寫，已上鏈但沒入帳的免費、約 5 個工作天；轉到幣安不支援的 EVM 鏈收 20 USDT、約 30 個工作天，而且官方不保證成功，找回成功才收費。轉到別人的地址基本上救不回來。"
  - q: "MAX 的 Polygon-ERC20 跟 ERC20 是同一條鏈嗎？"
    a: "不是。MAX 的 Polygon-ERC20 是 Polygon 鏈，要對應幣安的 Polygon POS；單純的 Ethereum-ERC20 才是以太坊主網，對應幣安的 Ethereum（ERC20）。看名字前半段的鏈名，不要看到 ERC20 三個字就選，這是最容易選錯的地方。"
  - q: "轉 USDT 到幣安之前，推薦碼還來得及填嗎？"
    a: "要在轉帳之前處理。幣安推薦碼補填的條件之一是帳戶沒有任何入金或交易紀錄，也就是說 USDT 一轉進去，補填資格就沒了。還沒註冊的人，註冊時直接填 38825428；已註冊 30 天內、還沒入金的人，先去官方補綁頁填好再轉。"
---

先講結論：**MAX 轉幣安，USDT 選 BEP20 或 Polygon，一次只要 0.02 USDT**。TRC20 要 3 USDT，是最貴的一條。還沒開幣安的，註冊時記得填**推薦碼 38825428**，因為 USDT 一轉進去就不能補填了。

這篇是小狐狸的 MAX 轉幣安完整教學。選哪條鏈、每一步按哪裡、多久會到、Travel Rule 要填什麼、轉錯鏈怎麼救，我都對照 MAX 官方 API、MAX 幫助中心與幣安官方說明查過，查核日期是 2026 年 12 月 8 日。

<img src="/max-to-binance-usdt/00-cover.png" alt="MAX 轉幣安教學 2026 封面：USDT 提領選 BEP20 或 Polygon 只要 0.02 USDT，TRC20 要 3 USDT，幣安推薦碼 38825428" loading="lazy" />

> **2026 年 12 月 8 日即時提醒：今天先不要用 BEP20。** BSC 鏈在台灣時間 10:30 進行 Jenner 硬分叉，[MAX 公告](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000037155) 從 09:30 起暫停 BSC 的接收與發送，恢復時間視網路狀況而定，其他鏈不受影響。急著轉的話先改用 Polygon（它在 11 月 20 日也曾因硬分叉暫停，12 月 8 日查 MAX API 顯示可以提領）。之後才看到這篇的人，送出前看一眼發送頁有沒有顯示維護就好。

為什麼要寫這篇？因為網路上不少 MAX 轉幣安教學的費率已經過期。我讀到的文章還有在寫「ERC20 要 7 USDT、TRC20 只要 1.5 USDT、最低提領 14 USDT」的，有的還直接推薦 TRC20。**照著做，你每轉一次就多付將近 100 元台幣。**

## MAX 轉幣安選哪條鏈？7 條鏈費用一次看

下面的數字取自 [MAX 官方 API](https://max-api.maicoin.com/api/v3/currencies)，台幣用 1 USDT 約 33 元估算（12 月 7 日 MAX 成交價約 33.16 元）。

<img src="/max-to-binance-usdt/01-chain-fee.png" alt="MAX 提領 USDT 手續費比較圖：Avalanche 0、BEP20 0.02、Polygon 0.02、Arbitrum 0.11、Aptos 0.11、ERC20 0.4、TRC20 3 USDT，最低提領 6 USDT" loading="lazy" />

| MAX 的鏈 | 提領費（USDT） | 約台幣 | 最低提領 | 小狐狸建議 |
|---|---|---|---|---|
| BSC-BEP20 | 0.02 | 0.7 元 | 6 USDT | 首選，平常就用這條 |
| Polygon-ERC20 | 0.02 | 0.7 元 | 6 USDT | 首選備案，BSC 維護時用 |
| Avalanche C-Chain | 0 | 0 元 | 6 USDT | 免費，但新手不熟，要核對清楚 |
| Arbitrum-ERC20 | 0.11 | 3.6 元 | 6 USDT | 可以，沒必要 |
| Aptos | 0.11 | 3.6 元 | 6 USDT | 可以，沒必要 |
| Ethereum-ERC20 | 0.4 | 13 元 | 6 USDT | 不必，除非對方只收這條 |
| TRON-TRC20 | 3 | 99 元 | 6 USDT | 最貴，避開 |

三個重點：

1. **TRC20 便宜是老觀念。** 在 MAX 現在收 3 USDT，是 BEP20 的 150 倍。
2. **不用為了 0 元硬選 Avalanche。** 跟 BEP20 差 0.02 USDT，不到 1 元台幣，選你看得懂的鏈比較重要。
3. **費用會變。** [MAX 幫助中心](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000021123) 寫明發送手續費依市場狀況動態調整，以發送畫面為準。MAX 網站上另有一頁英文費率文件，數字是舊的，不要看那一頁。

這 7 條鏈轉 USDT 都不需要填 Memo。另外要知道，這筆提領費是 **MAX 收的**，幣安收 USDT 入金不收費，細節可以看 [幣安手續費全拆解](/posts/binance-fees/)。

### 為什麼轉 USDT，不直接轉比特幣或以太幣？

因為轉帳要等。MAX 處理 1 到 2 小時都屬正常，這段時間你的幣不能賣。轉 USDT，價格跟著美元，等兩小時幾乎沒差；轉比特幣，這兩小時漲跌 2%，就遠遠超過你省下的任何手續費。

另外幾個常被拿來轉帳的幣，也不一定比較好：XRP 在 MAX 需要填 Memo，忘了填就要走人工找回；USDC 在 MAX 走 Polygon 一樣是 0.02，但幣安上最常見的報價幣還是 USDT。對大部分人來說，**USDT 走 BEP20 或 Polygon 就是標準答案**。

### 鏈名對照：最容易選錯的地方

選鏈只有一個原則：**MAX 發送的鏈，要跟幣安充值頁選的鏈一模一樣。** 麻煩的是，兩家的寫法不一樣，而且 MAX 有好幾條鏈的名字裡都有「ERC20」。

<img src="/max-to-binance-usdt/02-network-map.png" alt="MAX 與幣安 USDT 鏈名對照圖：BSC-BEP20 對應 BNB Smart Chain BEP20，Polygon-ERC20 對應 Polygon POS，Ethereum-ERC20 對應 Ethereum ERC20，TRON-TRC20 對應 Tron TRC20" loading="lazy" />

| MAX 的寫法 | 幣安充值頁要選 | 地址長相 |
|---|---|---|
| BSC-BEP20 | BNB Smart Chain（BEP20） | 0x 開頭 |
| Polygon-ERC20 | Polygon POS | 0x 開頭 |
| Arbitrum-ERC20 | Arbitrum One | 0x 開頭 |
| Avalanche C-Chain | AVAX C-Chain | 0x 開頭 |
| Ethereum-ERC20 | Ethereum（ERC20） | 0x 開頭 |
| TRON-TRC20 | Tron（TRC20） | T 開頭 |

幣安的網路清單是動態載入，我讀不到官方靜態頁，右欄參考 [幣礦誌 12 月 5 日整理的幣安 USDT 網路清單](https://miner.tw/binance-withdraw-network-fee/)，以你幣安 App 當下顯示為準。

看出問題了嗎？**有五條鏈的地址都是 0x 開頭**，地址看起來一樣，不代表鏈選對了。看到「Polygon-ERC20」請讀成「Polygon」，後面的 ERC20 只是代幣格式。

## MAX 轉幣安 5 步驟

<img src="/max-to-binance-usdt/03-steps.png" alt="MAX 轉幣安 USDT 五步驟流程圖：確認推薦碼、在 MAX 買 USDT、到幣安複製充值地址、在 MAX 新增發送地址、先測試 10 USDT 再轉大額" loading="lazy" />

### 步驟 1：先確認推薦碼填好了

這一步要排在最前面。依 [幣安 Referral Pro FAQ](https://www.binance.com/en/support/faq/6233094e540b4ea4ac50387d1518911b)，推薦碼補填的條件之一是**帳戶沒有任何入金或交易**。USDT 一轉進去，資格就沒了。

- **還沒註冊幣安**：用 [小狐狸的幣安註冊連結](https://account.binance.com/register?registerChannel=user_center&ref=38825428)，確認推薦人欄位是 **38825428**。
- **註冊 30 天內、還沒入金**：先到 [官方補綁頁](https://www.binance.com/en/activity/referral/bind-ref) 填好再轉，完整條件看 [推薦碼補填規則總整理](/posts/referral-code-backfill/)。
- **還沒開 MAX**：推薦碼 **35d1aa4c**，6 個月交易手續費 8 折，[MAX 推薦碼說明在這](/posts/max-referral-code/)。

### 步驟 2：在 MAX 用台幣買 USDT

台幣入金到 MAX 之後，到 USDT/TWD 交易對買進。依 [MAX 交易手續費說明](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000026028)，一般用戶掛單 0.08%、吃單 0.16%。不趕時間就掛限價單，手續費少一半。

第一次用 MAX 的人，入金額度可能比較低：[Grenade 整理](https://grenade.tw/blog/what-is-max-exchange/) 寫個人新戶單筆與單日上限 10 萬元，實際以 App 顯示為準。完全沒買過幣的，先看 [第一次買加密貨幣完整流程](/posts/2026-07-11-第一次買加密貨幣完整流程/)。

延伸閱讀：[USDT 怎麼買？2027 台灣買泰達幣 4 種方式與成本比較](/posts/buy-usdt-taiwan/)

### 步驟 3：到幣安複製充值地址

依 [幣安充值說明](https://www.binance.com/en/support/faq/how-to-deposit-crypto-to-binance-115003764971)：

1. 打開幣安 App，點「充值」（Deposit），選加密貨幣充值。
2. 幣種選 **USDT**。
3. 網路選 **BNB Smart Chain（BEP20）** 或 **Polygon POS**。
4. 按複製，不要手打。

### 步驟 4：在 MAX 新增發送地址

MAX 現在把提領叫做「發送」。依 [MAX 發送教學](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000021123)（2026 年 11 月 20 日修改）：

1. MAX App 點「錢包」，選 USDT，點「發送」，再點「選擇發送地址」。
2. 點「新增發送地址」，貼上幣安地址，選同一條鏈。
3. 接收方類型選「**境外**」，交易所選**幣安**。這是 [10 月 1 日起的新規定](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000036989)，接收方是交易所就要填交易所名稱，畫面可以參考 [MaiCoin 官方圖解](https://blog.maicoin.com/2026/10/29/max-exchange-deposit-withdrawal-travel-rule-guide/)。
4. 輸入信箱驗證碼，加上簡訊或驗證器的六位數碼，地址就加好了。

### 步驟 5：先轉 10 USDT 測試，再轉大額

1. 點剛加好的地址，輸入 10 USDT，確認下方的「實收數量」，送出。
2. 到幣安現貨錢包看有沒有入帳。
3. 收到之後，用**同一個地址、同一條鏈**轉剩下的。

很多人省略測試是因為嫌手續費貴。用 TRC20 測試一次確實要 99 元，但用 BEP20 測試**只要不到 1 元**，沒有理由不做。

## MAX 轉幣安要多久？

時間幾乎都花在 MAX 的內部處理，不是在區塊鏈上。

| 階段 | 大概多久 | 說明 |
|---|---|---|
| MAX 處理發送 | 1 到 2 小時都屬正常 | [MAX 幫助中心](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000021026) 的說法 |
| 被風控抓去人工審核 | 可能數個工作天 | 同上，高風險交易才會 |
| 開了「新地址提幣防護」 | 新地址先等 24 小時 | [自選功能](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000036202)，關閉也要等 24 小時 |
| 鏈上確認與幣安入帳 | 通常幾分鐘 | 看鏈的壅塞程度 |

所以**不要算準時間才轉**。想趕行情的人，資金最好提前一天就放在幣安。我的建議是把新地址提幣防護打開，它能在帳號被盜時多給你 24 小時反應，然後提早把幣安地址加進地址簿。

### 發送卡住了？先檢查這 4 件事

1. **狀態是不是「審核中」**。MAX 寫明的三個延遲原因是：高風險交易人工審核、區塊鏈壅塞、熱錢包餘額不足需要人工補幣。前兩個等就好，拖超過一個工作天再找客服。
2. **鏈是不是在維護**。像 12 月 8 日的 BSC，或 [11 月 20 日的 Polygon](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000037127)，遇到硬分叉 MAX 會整條暫停。換一條鏈重發就好，但要回幣安重新複製**那條鏈**的地址。
3. **地址是不是還在 24 小時鎖定期**。有開新地址提幣防護才會遇到。
4. **客服有沒有寄信問你資金用途**。有的話照實回答、附上證明。轉給自己的幣安帳戶是正常用途，不用緊張；但如果是網友叫你轉的，請立刻停下來，這是詐騙最典型的手法。

## 總成本試算：3 萬台幣轉到幣安要花多少

<img src="/max-to-binance-usdt/04-cost.png" alt="MAX 轉幣安 3 萬元台幣成本試算：市價買加 TRC20 共 147 元，市價買加 BEP20 共 48.7 元，推薦碼與 MAX Token 折抵加 BEP20 共 27.6 元" loading="lazy" />

假設你用 3 萬元台幣在 MAX 市價買 USDT，再轉到幣安（1 USDT 約 33 元，不計買賣價差）：

| 做法 | 買 USDT 手續費 | 提領費 | 合計 | 占比 |
|---|---|---|---|---|
| 沒推薦碼，走 TRC20 | 48 元 | 99 元 | 147 元 | 0.49% |
| 沒推薦碼，走 BEP20 | 48 元 | 0.7 元 | 48.7 元 | 0.16% |
| 推薦碼 8 折疊 MAX Token 7 折，走 BEP20 | 26.9 元 | 0.7 元 | 27.6 元 | 0.09% |

每個月轉一次，第一種跟第三種一年差約 **1,430 元**。而且金額越小差越多：只轉 1 萬元的話，走 TRC20 光提領費就吃掉將近 1%。

順序很清楚：**選對鏈省最多，其次才是推薦碼與平台幣折抵。** MAX 的 8 折只有註冊後 6 個月，MAX Token 折抵則沒有這個期限。

## Travel Rule：轉幣安要填生日地址嗎？

目前不用。這題很多人搞混，把規則分成兩段看就懂：

- **台灣合規交易所互轉**（例如 MAX 轉幣託）：[2026 年 10 月 20 日起](https://www.ctee.com.tw/news/20261020701695-430301) 要附收款人資料，超過新臺幣 3 萬元還要附出生日期與住址。
- **轉到境外交易所或個人錢包**（例如 MAX 轉幣安）：依 [MAX Travel Rule 常見問答](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000036642)，照一般流程處理，但仍要遵守 MAX 既有的發送規定與風控。

金管會規劃第二階段擴及境內與境外業者之間，預計 2027 年底施行。到時候 MAX 轉幣安的流程很可能再變。

## 轉錯鏈、沒入帳怎麼辦？

先別慌，照這個順序做：

1. **到 MAX 發送紀錄看狀態。** 還在處理中，代表幣還沒離開 MAX，等或問 MAX 客服。
2. **複製 TxID 到區塊鏈瀏覽器查。** 還沒確認成功的，幣安也沒辦法處理，只能等。
3. **確認成功、超過 1 小時沒入帳**，到 [幣安自助找回](https://www.binance.com/en/my/wallet/uncredited_deposit/form) 貼上 TxID 申請。

幣安 [自助找回說明](https://www.binance.com/en/support/faq/how-to-retrieve-the-deposit-that-hasn-t-arrived-with-self-service-recovery-4d1347b4d6d44564ba44ea785703a4fd)（2026 年 5 月 29 日更新）的費用表，跟 USDT 比較有關的是這幾列：

| 狀況 | 費用 | 約需時間 |
|---|---|---|
| 已上鏈但沒入帳 | 免費 | 5 個工作天 |
| 轉到幣安不支援的 EVM 鏈 | 20 USDT | 30 個工作天 |
| 在支援的鏈上轉了幣安沒上架的代幣 | 20 USDT | 30 個工作天 |
| 轉到別人的地址 | 不受理 | 無 |

官方寫明**不保證成功，找回成功才收費**。所以一筆小額測試，真的比事後申請划算太多。

也提醒一句：任何在社群私訊你、說可以幫忙找回 USDT 的「客服」，都是詐騙。只走官網的申請頁面，不要給任何人驗證碼。

## 反過來：幣安轉回 MAX

原則完全一樣，只是換成 **幣安收提領費**。[幣礦誌 12 月 5 日的查詢](https://miner.tw/binance-withdraw-network-fee/) 是 BEP20 0.01、Polygon 0.03、TRC20 2 USDT，以幣安提幣頁為準。一樣是先到 MAX 點「接收」選鏈、複製地址，再回幣安提幣。

這個方向更不能選錯：依 [MAX 說明](https://maicoin2.freshdesk.com/zh-TW/support/solutions/articles/32000022554)，發送到 MAX 卻填錯地址，人工處理費是**新臺幣 5,000 元加礦工費**，而且不保證找得回來。USDT 換回台幣、匯回銀行的步驟，看 [出金到台灣銀行要多久](/posts/chu-jin-taiwan-yinhang/)。

## 轉之前要知道的風險

- **幣安不在台灣的登記名單內。** 證期局的 [洗錢防制登記名單](https://www.sfb.gov.tw/ch/home.jsp?id=1053&parentpath=0,8)（2026 年 11 月 30 日更新）共 11 家，有 MAX 的現代財富科技，沒有幣安。資產轉到幣安後，出事不受台灣監管保護。
- **法規會變。** 《虛擬資產服務法》預計 [2027 年第 1 季施行](https://money.udn.com/money/story/5613/9871143)，未取得許可的境外業者在台招攬會受限，重點整理在 [虛擬資產服務法懶人包](/posts/2026-07-06-虛擬資產服務法完全指南/)。
- **交易所會出事。** 幣安 2026 年 10 月底熱錢包被盜，[11 月 26 日才宣布提領全面恢復](https://www.binance.com/en-UZ/square/post/11-26-2026-binance-completes-withdrawal-recovery-and-lifts-suspension-392505996696603)。只轉你要交易的金額就好，長期不動的放自己的錢包。

其實如果你只是想買比特幣、以太幣長期放著，**留在 MAX 買就夠了，不一定要轉到幣安**。要買台灣沒上架的幣、或需要更多交易功能，再轉過去。兩家的差別可以看 [MAX 評價](/posts/max-intro/) 與 [幣安介紹](/posts/binance-intro/)。

## 小狐狸的總結

- **選鏈**：BEP20 或 Polygon，0.02 USDT。TRC20 最貴，避開。
- **核對**：MAX 的鏈名跟幣安的鏈名要是同一條，0x 開頭不代表選對。
- **測試**：先轉 10 USDT，到帳再轉大額。
- **時間**：抓 2 小時，不要趕行情才轉。
- **推薦碼**：轉帳前先填好。幣安 **38825428**、MAX **35d1aa4c**，其他家看 [交易所推薦碼總整理](/posts/exchange-referral-codes/)。

延伸閱讀：想把 USDT 轉到自己保管的錢包而不是幣安，看 [MetaMask 小狐狸錢包教學 2027](/posts/metamask-intro/)。

## 利益揭露

本文含小狐狸的推薦連結與推薦碼，你透過連結註冊，小狐狸可能獲得返佣，你的費率不會因此變高。費率與規則為 2026 年 12 月 8 日查核的版本，實際以 MAX 與幣安 App 內顯示為準。
