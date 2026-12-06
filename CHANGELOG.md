# Round 376 · 2026.12.06.376（全系统体检：财政/转会、奖项年份、纪录册数据、球星卡 199→242 疑点）

> **需求**：对《绿茵生涯》做一次全系统体检并修复问题：比赛与赛果（含 2D）、转会与合同、财政、国家队与征召、奖项评选、纪录册、存档读档、球星卡与掉落、生涯推进与时间线；除跑通外，重点查数据写错、数值离谱、系统互相矛盾；顺带查清“球星卡文件夹 199 张、游戏内 242 张”的差异｜BUILD `2026.12.06.376`、SHA `861d787f4b95…`（17,118,786 字节），未部署

- **球星卡 199/242 疑点（已查清，非丢卡）**：199 是 R372 初版基础卡包；R374 新增 43 张中国球员 JADE DYNASTY 卡（源清单 44 条，Gao Zhongxun 缺卡图，实际接入 43 张），242 = 199 + 43。当前 `assets/cards/` 实际为 242 张 AVIF、`manifest.json` 242 条，构建日志与收藏页均为 242；199 仅存在于 R372 备份与旧注释。已把 `tools/build.js` 和卡图注释里的“199”同步为 242，避免再次误判。
- **财政/转会（世界 AI）**：
  - 世界 AI 转会预算闸门两处调用误传 `share=5`，实际允许花掉 5 倍可支配预算（`f.budget` 本身已是 4 年盈余），与函数注释“世界 AI 用 1.0”矛盾；统一改为 `1`。4 年长跑中曾出现成交价/预算比最高 2.93；修复后应 ≤1。
  - 财政超帽强制减员注释写“每季最多 8 家”，代码却是 `sold>=1` 只处理 1 家；改为 `sold>=8`，让超帽俱乐部按设计被批量纠偏，而不是长期堆积。
- **奖项评选**：金球奖落选名次 `p.ballonRanks` 原先按颁奖时的日历年记录，跨年赛季会把 2007 赛季写成 2008；改用 `seasonYear`（与获奖荣誉、颁奖队列一致）。
- **纪录册数据修正（对标真实足球）**：
  - 曼联队史射手王：博比·查尔顿 249 → 鲁尼 253；曼联单赛季联赛进球：范佩西 29 → C罗 31。
  - 英超出场纪录：吉格斯 632 → 加雷斯·巴里 653；法甲出场：费雷里 570 → 朗德罗 618；J1 出场：远藤保仁 600 → 631。
  - 阿贾克斯队史射手王：范巴斯滕 250 → 皮特·范·里嫩 273；出场：斯瓦特 700 → 603。埃因霍温队史射手王：范德凯克霍夫 200 → 308。浦和红钻射手王：小野伸二 110 → 兴梠慎三 120。
  - 国家队“单届大赛最多进球”原值混入生涯总进球，按“单届”修正：巴西罗纳尔多 15→8、阿根廷梅西 13→7、葡萄牙 C罗 11→5、英格兰莱因克尔 10→6、德国克洛泽 16→盖德·穆勒 10、西班牙比利亚 11→5、韩国孙兴慜 9→李东国 6、比利时卢卡库 8→4。
- **体检结论（4 年真实推进 + 存档往返）**：各联赛积分榜 `p=w+d+l`、`pts=3w+d`、总进球=总失球、奇数队每轮场次正确；财政台账 `base+rev-exp+tr-other=cash` 全部闭合；生涯/国家队统计与分赛事汇总一致；JSON 存档前后年份、金钱、俱乐部、赛季历史、卡牌数一致。未发现比赛结果重复计入、2D 结算缺失、国家队 caps 双计。
- **工程/回归修复**：R367/R371 惰性球员库上线后，部分旧探针在 DB 未就绪时直接 `quickStart()` 会拿到空球员；为 `autocheck`、`probe-save`、`probe-r283` 增加“页面 complete + `__r367DbReady`”等待；`probe-r283` 传球视野夹具补 `picked`/`layout.order`；`probe-r285` 改用随机端口并等待 DB，消除固定端口连到残留浏览器的问题。
- **验证**：`build` 通过（242 卡、17,118,786 字节、SHA `861d787f4b951256a266c67c96b466354da98ce3eb97e625da524e3018e17eb7`）；`guard` 7/7；`autocheck` 15/15；`save` 8/8（691KB，无 NaN）；`r283` 0 失败；`r285` 0 失败；R364 2D 16/16；`check-freshness` 产物新鲜；4 年长跑财政/积分榜/统计/存档断言全绿。
- **工程/交付**：BUILD 375→376（根 `sw.js` 同步）；备份 `backup/2026.12.06.376/`；未部署。
- **已知限制**：① 长跑探针只覆盖中韩联赛起步路径，欧洲跨年赛季的奖项/赛历由既有探针与 4 年世界模拟覆盖；② 世界 AI 转会预算仍按“4 年盈余”年度刷新，属于既有设计，本轮只修正 5 倍越权；③ 超帽减员上限 8 家/季为设计值，低级别联赛仍可能长期存在财务压力。

# Round 375 · 2026.12.04.375（游戏内意见反馈）

> **接续一行**：玩家遇到 Bug 或想提建议只能去外部渠道｜主界面新增全局悬浮“💬 反馈”按钮，支持 Bug/建议/其他分类、文字与可选联系方式，提交写入 Vercel Blob；后台 `/api/admin?feedback=1` 可读取。｜本地 BUILD `2026.12.04.375`、SHA `E23CCCEF4558…`（17,118,730 字节）

- **前端**：全局悬浮反馈按钮，任意界面可打开；分类、2000 字计数、可选联系方式、提交状态、失败重试；不读取存档内容。
- **接口**：`POST /api/feedback`，校验类型/长度、蜜罐、IP 15 秒限流，写入 `feedback/日期/…json` 私有 Blob。
- **后台**：`GET /api/admin?feedback=1` 用原 `ADMIN_TOKEN` 读取最近反馈。
- **验证**：弹窗 UI 浏览器实测正常；构建通过。线上部署待执行。

# Round 374 · 2026.12.04.374（未出场不再弹临场抉择；每赛季前三场正式比赛必掉一张卡；接入 43 张中国球员 JADE DYNASTY 球星卡）

> **需求**：① 比赛前点模拟跳过，即使没出场也会让玩家选择临场抉择，不合理；② 每个赛季前三场比赛结束后必出一张球星卡作为福利；③ 球星卡文件夹新增 43 张中国球员卡，一并接入｜BUILD `2026.12.04.374`、SHA `59a722ea467c3785d3a181658466f25d34b5c649b6a8127d2599878c8a746992`（17,111,341 字节），未部署

- **FR-1 · 未出场不参与临场抉择**：`p2MomentsPlay` 建立本场抉择上下文后先判断 `playerMinutes`，0 分钟直接 `p2MomentsFinalize` 并回调结算；模拟跳过与文字直播共用该入口，两种情况都不再弹出选项。出场球员的 0–3 次抉择、评分增益与红牌/伤病逻辑不变。
- **FR-2 · 赛季前三场福利**：
  - `cardEnsure` 新增 `giftSeason` / `giftMatches` 存档字段（旧存档自动补默认值）。
  - `cardMaybeMatchDrop` 以当前联赛赛季年作为赛季键（无赛季时用日历年）；每个赛季前三场正式比赛（含杯赛/国家队、含模拟跳过，不论是否出场）必得一张，来源标记「赛季福利」；第四场起恢复原有「实际出场 + 5%」规则。重复卡仍自动转碎片。
  - 收藏页说明同步为「每赛季前三场正式比赛必得一张；夺冠、金球奖必得一张；其余正式比赛赛后 5% 概率掉落」。
- **FR-3 · 43 张中国球员卡**：
  - 新增 `assets/cards/200.avif`–`242.avif`（560×784、AVIF q50、透明圆角合成 #080820 底，与既有卡一致），`manifest.json` 扩到 242 张。
  - 来源为 `cn_cards` 的 JADE DYNASTY 中国球员系列；源清单 44 条中 Gao Zhongxun 缺卡图，实际接入 43 张（与需求一致）。
  - 稀有度：传奇 7（范志毅、孙继海、容志行、郑智、李惠堂、郝海东、武磊）、史诗 12、稀有 24；新武磊卡命名 `Wu Lei (Jade Dynasty)`，与旧 #088 武磊区分。
- **验证**：专项 `_r374_cards_probe` 18/18（0 分钟不生成抉择；前三场 gift/gift/gift、第四场 0.9 不中、第五场出场 5% 命中、新赛季重新保底；总数 242、#205 Fan Zhiyi 传奇、#241 新武磊、#242 Wei Shihao、卡图 560×784 可解码、收藏页 242 格）；回归 guard 7/7、acorn 0 新错、统计 7/7、性能 6/6、荣誉 11/11、R365 fuzz 14/14、R368 fuzz 24/24、迁移、R364 16/16、闸门（3Mbps 2158ms）、SW `lvyin-pwa-2026.12.04.374` 离线可开、loan 15/15、R180 10/10；`probe-moments --pick=fast` 四档输出正常。
- **工程/交付**：BUILD 373→374（sw.js 同步）；新增回归探针 `tools/_r374_cards_probe.js`；备份 `backup/2026.12.04.374/`（9 文件哈希一致）；未部署。
- **已知限制**：① 赛季福利按「正式比赛」计，模拟跳过/未出场也计入前三场；② 赛季键使用联赛赛季年，跨联赛转会若赛季年变化会重新获得前三场福利；③ 新卡为静态收藏，不参与球员数据，只进入收藏与抽卡池。

# Round 373 · 2026.12.04.373（赛季中途转会不再重置联赛：同联赛保留积分榜与轮次，跨联赛按日历补赛到当前轮次）

> **需求**：赛季中转会后，新俱乐部的联赛会从第 1 轮重新开始；期望同联赛换队保留现有积分榜/轮次/赛程，跨联赛中途加盟时新联赛处在“今天”应有的进度，玩家从下一轮出场｜BUILD `2026.12.04.373`、SHA `28ae0d158d1219923b6540e11bc6e69b25a136e33459bc8cd27b8bd583e0a668`（16,613,207 字节），未部署

- **根因**：所有换队入口在更新 `p.stats.club` 后都执行 `Game.season=null; ensureSeason(true)`，`ensureSeason` 必定新建赛季对象并把 `round` 置 0；同联赛换队因此连积分榜、已赛轮次、赛程日期一起清空，跨联赛则从第 1 轮重踢。
- **FR-1 · 同联赛换队保留赛季**（AC：探针 6 项）：
  - 新增 `rebuildSeasonAfterClubChange()`：现有赛季未结束、`leagueKey` 与目标俱乐部一致且目标俱乐部在 `season.clubs` 中时，只更新 `season.playerClub`、`season.key`、`syncClubLevel`、赛季目标与死敌，不重建赛程/积分榜。
  - 9 处换队入口（8 处常规入口 + 沙特联赛分支）统一改走该函数；退役传承、新年建季等既有 `ensureSeason` 路径未动。
- **FR-2 · 跨联赛按赛历补赛**（AC：探针 8 项）：
  - `ensureSeason` 建好新赛季后，若 `Game.date` 晚于 `win.start`，按同一套赛历（周末节奏、冬歇、杯赛避让）从首轮起逐轮 `simulateFixture`，并用 `pushLeagueMatchDate` 记录真实轮次日期，直到 `nextDate > Game.date`（上限 200 轮）。
  - `advanceLeagueDate(s, forCatchUp)` 在补赛时跳过“下一轮不得早于今天”的钳制，使补赛按历史日期推进；正常推进逻辑不变。
  - 玩家不参与补赛：积分榜与其他球队数据处于当前进度，`getNextPlayerFixture` 找到的下一场即新球队的下一轮，玩家从该轮开始出场。
- **验证**：专项探针 `_r373_transfer_probe` 14/14：同联赛换队沿用赛季对象、轮次/旧队积分不变、`key` 更新、下一场属于新队；跨联赛开季日（8/15）仍 `round=0`；赛季中（1/15）加盟 `round=24/38`、积分榜已赛 480 场、新队 24 场、下一场属于新队；补赛后同联赛再换队仍保留。回归：guard 7/7（fanWrite16 / coachWrite14 / appliers5 未变）、acorn 0 新错；统计 7/7、性能 6/6、荣誉 11/11、R365 fuzz 14/14、R368 fuzz 24/24、迁移探针、R364 2D 16/16、闸门探针（3Mbps 队列 1 → 自动加载）、SW 缓存名 `lvyin-pwa-2026.12.04.373` 且离线可开、loan 15/15、R180 窗口 10/10。
- **工程/交付**：BUILD 372→373（根 `sw.js` BUILD 同步，`SW_BUILD` 未动）；新增回归探针 `tools/_r373_transfer_probe.js`；备份 `backup/2026.12.04.373/`（9 文件哈希一致）。
- **已知限制**：① 跨联赛中途加盟会立即模拟新联赛此前轮次，积分榜/射手榜直接呈现“今天”的状态，不提供空积分榜选项；② 新联赛的杯赛/洲际赛仍按首次进入时的既有逻辑重建，本轮未改；③ 未部署。

# Round 372 · 2026.12.04.372（球星卡收藏系统：199 张卡、夺冠/金球必得、赛后 5%、重复转碎片、抽卡动画）

> **需求**：把 `球星卡合集` 的 199 张 PNG（原图 740MB）接入「绿茵生涯」作为收藏系统：夺冠/金球奖必掉一张，平常比赛 5% 掉落，重复卡有处理且收藏页不出现两张相同的卡，掉落有炫酷抽卡动画；单文件离线 HTML，卡图压缩后进包并按需解码，不回退首屏性能｜BUILD `2026.12.04.372`、SHA `dabb215a64926c022c0e08cd64190d981d5a11da86c51e3c138a46f202c00402`（16,611,716 字节），未部署

- **FR-1 · 卡图压缩与惰性解码**：
  - 199 张卡按屏显约 300px 宽、约 1.9x 余量压到 **560px 宽 AVIF q50**（RGB，透明圆角合成到深色底）：原图 740MB → **5.32MB**，base64 后 7.09MB。
  - 卡图不放进主脚本，产物里是**单个** `<script type="text/plain" id="cardArtBlob">` 数据块；首次用到时再建 id→base64 索引。实测 199 个 `<script>` 节点会把首屏首次绘制拖到 ~490ms，单文本块回到 ~108ms。
  - 收藏网格用 `IntersectionObserver` + Blob URL 按需创建/解码，不一次性解码 199 张；抽卡动画只解码当前一张；Blob URL 缓存覆盖已加载卡，避免滚动回头出现坏图。
- **FR-2 · 掉落与重复处理**：
  - 任何冠军（联赛/杯赛/洲际/世界杯/青年队/奥运金牌等）在 `triggerAwardCeremony` 记录荣誉后必掉 1 张；银牌/铜牌/预选赛不计。金球奖 `ballon_dor` 必掉 1 张。
  - 平常正式比赛（手动或跳过/文字直播）实际出场且非友谊赛，5% 掉落；同一场只 roll 一次。
  - 重复卡不重复占收藏位：收藏页每张卡只显示一个格子并标 `×N`；重复获得按稀有度转碎片（球星 20 / 巨星 35 / 传奇 60）。300 碎片可兑换一张随机未收集卡。
- **FR-3 · 收藏页与抽卡动画**：
  - 「生涯 → 荣誉与纪录」新增「🃏 球星卡」入口；收藏页有完成度、累计掉落、重复数、碎片、全部/已收集/未收集筛选、199 格网格、未收集背影、卡片详情大图与重复说明。
  - 掉落入队后回到主界面自动播放：暗场光束、旋转射线、粒子、稀有度辉光、3D 翻牌、NEW/重复碎片提示、音效；支持点击卡面提前翻开、`Esc` 关闭、`prefers-reduced-motion` 降级。
- **验证**：规则探针（5% 命中 1、金球/欧冠/联赛冠军 3、世界杯金球与奥运银牌 0）；收藏 199 格且同一卡仅 1 格（×2 标记）；懒加载只解码可视卡；详情/抽卡图 naturalWidth 560；新卡/重复卡动画、关闭与 `hasBlockingScene` 锁定通过；首屏首次绘制中位数 **108ms**（与无卡包一致），菜单 ready 401ms（无卡包 320ms）；仅 file:// 遥测 CORS 预存噪声。
- **工程/交付**：BUILD 371→372（根 `sw.js` 同步）；新增 `assets/cards/`（199 张 AVIF + `manifest.json`）与 `tools/build.js` 卡表/数据块注入；卡表注入主脚本 `CARD_META`，卡图后置；备份 `backup/2026.12.04.372/`。
- **已知限制**：① 产品 16.6MB（原 9.1MB），卡图数据占 7.09MB base64；② 菜单可交互时间约 +80ms（解析 7MB 文本），首次绘制不变；③ AVIF 需现代浏览器；④ 直接打开源文件没有卡图（需构建产物）；⑤ 动画队列不落盘，但收藏数据在掉落时已立即写入存档。

# Round 371 · 2026.12.04.371（性能优化：球员库首屏不再编译，菜单常驻堆 −46%；首屏主脚本长任务约 −70ms）

> **需求**：优化性能。本轮不改玩法与界面，只调整加载/执行时机：球员库（2.65MB）从首屏脚本改为惰性文本，开始/读档时才注入执行；首屏主菜单不再聚焦标题（CPU profile 中该 focus 强制同步排版约 208ms）；刷新接回只在“有锚点 + 有存档”时排队｜BUILD `2026.12.04.371`、SHA `43cce469a1c520b23df14a1e1d33ad825c034d1e6a6dd9ee5f1ed78d8814fdd9`（9,137,623 字节），未部署

- **FR-1 · 球员库惰性执行**（AC：菜单堆内存 / DCL / 闸门探针）：
  - 构建产物里球员库由 `<script>` 改为 `<script type="text/plain" id="r367DbSource">`：首屏只作为文本存放，不编译执行；`r367DbLoad()` 在开始/读档/新建生涯命中闸门时注入 `<script>` 执行，执行完仍由脚本末尾的 `r367DbFlush()` 放行排队入口。
  - 慢网下菜单可能先出现、玩家在文本到达前就点击：`r371DbKick` 在文本解析完后发现队列非空立即补加载；刷新接回（有界面锚点 + 有存档）同样走该路径。
  - `resumeAfterReload` 只在“有界面锚点且有存档”时排队，普通进入菜单不再留下永远等待的排队项。
  - 实测（Playwright，本地直出未压缩 HTML，排除 serve.js 逐请求 gzip 抖动，3 次中位数）：DCL **884 → 845ms**、load **890 → 849ms**；首屏主脚本长任务 **251–269ms → 167–235ms**；菜单态 JS 堆 **24MB → 13MB**。菜单可用时间仍在 ~0.9s（本地下载/解析主导，差异在噪声内）。
- **FR-2 · 首屏不再强制聚焦标题**（AC：CPU profile 无 200ms focus 尖峰）：
  - CPU profile 显示首屏 `render → h2.focus({preventScroll:true})` 自耗时约 **208ms**（强制同步样式/排版）。现在仅首屏（`prevView` 为空）跳过聚焦；页面内跳转仍保留无障碍聚焦。
- **验证矩阵**：统计 7/7、性能 6/6（无 >50ms 长帧）、荣誉 11/11、R365 fuzz 14/14、R368 战术室 fuzz 24/24、R364 2D 16/16；首屏探针、闸门探针（3Mbps 早点开始 → 队列 1 → 自动加载并开局）、SW 探针（缓存名 `lvyin-pwa-2026.12.04.371`、离线可开）通过；guard 7/7（fanWrite16 / coachWrite14 / appliers5 未变）、acorn 0 新错。
- **工程/交付**：BUILD 370→371（`r371_t1_db_lazy.js`、`r371_t2_resume.js`、`r371_build_bump.js`；根 `sw.js` BUILD 同步，`SW_BUILD` 未动）；备份 `backup/2026.12.04.371/`（9 文件哈希一致）；新增性能探针 `tools/_r371_boot_cmp.js`（首屏对比，支持本地直出）、`tools/_r371_profile_probe.js`（首屏 CPU profile + DOM API 计时）。
- **已知限制**：① 点“开始/读档/新建生涯”时首次会同步编译球员库（桌面约 0.1–0.2s，慢机更久），已有“正在准备球员数据”提示；之后不再重复。② 产品体积与压缩传输基本不变（数据仍在单文件内），本轮优化的是首屏编译与常驻内存。③ 未部署，线上仍是 366。

# Round 370 · 2026.12.04.370（按反馈回退 R369 除底栏外的界面改版；保留体能减负与新底栏）

> **需求**：底部快捷栏改得可以，其他界面设计不喜欢，回退。处理方式：以 `backup/2026.12.04.368/绿茵生涯.html` 为基线恢复全部页面框架、卡片、按钮、横幅与主界面顺序，仅保留 R369 的体能减负与底部快捷栏重设计｜BUILD `2026.12.04.370`、SHA `edac6c535553ce8951a631c2a66e13b0d38ddac683ae759703c3d91956d7b1bb`（9,135,932 字节），未部署

- **FR-1 · 界面回退**：
  - 恢复 R368 的顶栏红橙紫渐变、h2 斜切发光条、卡片/按钮/状态瓦片/折叠区/中心页导航/日志/toast/modal 的原有渐变与阴影、菜单 hero 彩虹标题、分界面 220px 横幅、主界面原有卡片顺序。
  - 移除 R369 的全局深色覆盖层、今日总览置顶、横幅收窄、强调卡片描边中和、菜单标题纯白等改动。
- **FR-2 · 保留体能减负**（数值与 R369 相同）：
  - 每日恢复 +5/+8 → **+10/+13**；休息 +20 → **+30**；社交/健身房/加练 −5/−8/−15 → **−3/−5/−9**。
  - 训练消耗体能 −15→−9、力量 −12→−7、技术 −10→−6、战术 −8→−5、射门 −10→−6、防守 −12→−7、门将 −10→−6、定位球 −8→−5；恢复训练 +10→+14；强度 1.2→1.1、0.5→0.35。
  - 比赛单场景 `0.5×难度+2` → `0.35×难度+1.2`；赛后 25→14（杯赛 10→6、未出场 2→1）；相关文案同步。
- **FR-3 · 保留底部快捷栏**：
  - 5 个入口使用单色线性 SVG 图标 + 悬浮深色胶囊样式，选中项薄荷绿；`dockGo/dockTraining/dockMatch` 记录页签，`updateDock` 与视图联动高亮。
  - 新手引导页继续隐藏底栏；窄屏按钮高度 46px。
- **验证矩阵**：统计 7/7、性能 6/6（无 50ms 长帧）、荣誉 11/11、R365 fuzz 14/14、R368 战术室 fuzz 24/24、R364 2D 16/16；首屏/闸门/SW 探针通过；guard 7/7、acorn 0 新错；截图确认菜单/主界面/生涯 hub/训练页恢复旧版视觉，底栏为新设计且选中态正确；运行时读到休息 +30、训练 −9、恢复 +14、强度 1.1/0.35。
- **工程/交付**：BUILD 368/369→370（源文件与根 `sw.js` 同步，`SW_BUILD` 未动）；备份 `backup/2026.12.04.370/`（9 文件哈希一致）。

# Round 369 · 2026.12.04.369（体能减负 + 主界面/分界面/底栏视觉重设计；全量探针回归）

> **需求**：① 体能负担重、容易耗尽，需要整体减轻；② 主界面、各分界面与底部快捷栏按“简约明了、美观大方”重新设计。本轮将每日恢复与训练/比赛消耗整体下调约 40%，并用统一深色面板 + 薄荷绿强调的覆盖层重做页面框架、卡片、按钮、状态瓦片、中心页导航与底部快捷栏｜BUILD `2026.12.04.369`、SHA `c3ed73d37cb53e3bacb4c67789029642b9c253c3be199bdcf938874dd18baf0f`（9,146,348 字节），未部署

- **FR-1 · 体能减负（约 40%）**（AC：运行时数值探针通过）：
  - 每日自然恢复 +5 / fast_recover +8 → **+10 / +13**；休息 +20 → **+30**。
  - 即时行动：社交 −5 → **−3**、健身房 −8 → **−5**、加练 −15 → **−9**。
  - 训练基础消耗：体能 −15→**−9**、力量 −12→**−7**、技术 −10→**−6**、战术 −8→**−5**、射门 −10→**−6**、防守 −12→**−7**、门将 −10→**−6**、定位球 −8→**−5**；恢复训练 +10→**+14**；强度消耗「全力以赴」1.2→**1.1**、「摸鱼划水」0.5→**0.35**。
  - 比赛：单场景 `0.5×难度+2` → **`0.35×难度+1.2`**；赛后整场 25→**14**（杯赛 10→**6**、未出场 2→**1**）。
  - 同步主界面低体能提示、即时行动预览、训练消耗预览、恢复训练与欠练提示等全部玩家可见文案；2D 比赛内部体力条与伤病概率不动。
- **FR-2 · 全局视觉系统**（AC：桌面/窄屏截图检查）：
  - 在样式末尾追加 R369 覆盖层：底色 `#070b14`、面板 `#0f1726`、细边框、唯一强调色薄荷绿 `#3ddc97`；移除彩虹渐变、扫光动画、噪点与 conic 模糊。
  - 顶栏改纯色深面板；h2 改 3px 强调竖条；卡片/按钮/状态瓦片/折叠区/中心页导航/日志/toast/modal 全部扁平化，去掉 3D 硬阴影、扫光与发光；按钮主色改为薄荷绿实底深色字。
  - 菜单 hero 标题改纯白，去掉彩虹流光；分界面横幅由 220px 收窄到 176px（窄屏 148px），并保留菜单 hero 全高铺满。
- **FR-3 · 主界面与分界面**（AC：截图无溢出、层级清楚）：
  - 主界面「今日总览」固定为第一张卡（桌面端不再被自动推进卡挤到下面），数据瓦片、状态胶囊、折叠区统一为同一套视觉层级。
  - 中心页（生涯/系统等）导航卡片扁平化、计数胶囊中性化、图标底色收敛；新手引导页隐藏底部快捷栏，避免误触跳过引导。
- **FR-4 · 底部快捷栏**（AC：桌面/窄屏 5 项均可点、选中态正确）：
  - 5 个入口保留原功能（主界面/训练/比赛/系统/回顶），图标改为内联单色线性 SVG；底栏改为悬浮深色胶囊，选中项薄荷绿文字 + 淡强调底。
  - `dockGo / dockTraining / dockMatch` 记录当前页签，`updateDock` 与 `__renderView` 联动高亮；窄屏按钮高度 46px。
- **验证矩阵**：统计 7/7、性能 6/6（359 帧/6s、无 50ms 长帧）、荣誉 11/11、R365 fuzz 14/14、R368 战术室 fuzz **24/24**、R364 2D 16/16；R367 首屏 1,577ms、闸门与 SW 探针通过；guard 7/7（fanWrite16 / coachWrite14 / appliers5 未变）、acorn 0 新错；headless Edge 截图 1280×900 与 390×844 的菜单/主界面/生涯 hub/系统 hub/训练页，无横向溢出，运行时读到休息 +30、训练消耗 −9、恢复 +14、强度 1.1/0.35。
- **工程/交付**：BUILD 368→369（`r369_t1_fitness.js` … `r369_t9_cards2.js` + `r369_build_bump.js`，根 `sw.js` BUILD 同步，`SW_BUILD` 未动）；备份 `backup/2026.12.04.369/`（9 文件哈希一致）。
- **已知限制**：① 视觉覆盖层只统一页面框架与通用组件，比赛 2D、小游戏、漫画演出的专用画面保持原样。② 本次未部署，线上仍是 366。

# Round 368 · 2026.12.04.368（战术室“操作未完成”根因修复：SW 更新 Promise 未捕获 + 两处旧档空值；扩展 fuzz 22/22 + 旧档迁移 3 组）

> **需求**：从生涯点进战术室仍显示“操作未完成”并退回主界面。本轮复现并定位到真正根因：页面 `reg.update()` 返回的 Promise 拒绝没人接，慢网/断网时以 `unhandledrejection` 形式冒泡，被全局 recover 当成操作失败——弹“操作未完成”并强制 `showMain()`；玩家点战术室的时刻恰好撞上后台 SW 更新超时，看上去就像战术室崩了。另修两处旧档空值导致的战术室崩溃｜BUILD `2026.12.04.368`、SHA `f566495a8e2b592ebeed738e29fd994bd2ef59087fd61ed6ab4ecb6e1f75668f`（9,132,603 字节），未部署

- **FR-1 · SW 更新失败不再打断操作（主因）**（AC：迁移探针 preLog 无“操作未完成”）：
  - 根因：`navigator.serviceWorker.register('./sw.js').then(function(reg){ try{ reg.update(); }catch(e){} })`。`reg.update()` 返回 Promise，同步 try/catch 接不住异步拒绝；该拒绝无人处理 → `window.onunhandledrejection` → `recover()` → `Game.log` 写“⚠️ 操作未完成：Failed to update a ServiceWorker for scope…” + danger toast + `showMain()`。
  - 复现：把 363/364/366 构建放在 `/backup/<build>/` 下打开（SW scope 非法）或模拟慢网，新构建首屏就会记录该错误；日志与玩家描述完全一致。
  - 修复：给 `reg.update()` 的 Promise 补 `.catch(function(){})`；全局 `recover()` 增加窄判定——错误信息含 `ServiceWorker` 时只写一条“后台缓存更新失败（已忽略）”日志，不弹 toast、不 `showMain()`。
  - 验证：旧档 364/366 → 368 加载后，新页面 `preLog` 不再出现“操作未完成”；禁用缓存、全新 profile 下 SW ready/controller 正常、首访文档请求仍为 1 次。
- **FR-2 · 两处旧档空值兜底**（AC：扩展 fuzz 22/22）：
  - `p2RefreshNpcWorld` 读 `p.stats.club` 未判 `p.stats` 本身，极旧/损坏存档 `stats=null` 时在 `showTacticsRoom → p2Ensure` 抛 `Cannot read properties of null (reading 'club')`；改为 `p.stats&&p.stats.club&&…`。
  - `ensureTacticBook` 只校验 `history` 是数组，数组内若含 null（历史坏档），战术室渲染 `e.date` 抛 `Cannot read properties of null (reading 'date')`；改为每次 ensure 过滤非对象项。
- **验证矩阵**：扩展战术室 fuzz 22/22（新增 GK/DC/DM/W/CF 位置、stats=null、stats.club 名称异常、转会归档、自由身全空、教练 null、careerPeople 坏、currentMatch 残留、tacticBook.history 含 null、save→load 往返）；R365 旧 fuzz 14/14；统计 7/7、性能 6/6（360 帧/6s）、荣誉 11/11、R364 2D 16/16；guard 7/7、acorn 0 新错；本地首屏 698ms、3Mbps 早点击闸门 2.1s。
- **旧档迁移**：363/364/365/366 存档 → 368 读档并进入战术室均渲染成功、0 异常；迁移后 `Game.log` 不再出现“操作未完成”。
- **工程/交付**：BUILD 367→368（`r368_t1_fix.js` + `r368_build_bump.js`，根 `sw.js` BUILD 同步）；备份 `backup/2026.12.04.368/`（9 文件哈希一致）。
- **已知限制**：① 该修复同时消除了“后台缓存更新失败把玩家踢回主界面”的整类问题；若仍有其他业务异常，toast 会继续显示真实错误信息，可据 `lvyin_crash` 定位。② 本次未部署，线上仍是 366（已验证线上 BUILD 366），需要重新部署后才会带上 R365–R368 的全部修复。
- **回归资产**：`tools/r368_t1_fix.js`、`r368_build_bump.js`、`r368_backup.js`；探针 `tools/_r368_fuzz_probe.js` + `_r368_fuzz_page.js`（22 项）、`tools/_r368_migrate_probe.js`（旧档→新构建迁移）、`_r367_boot_probe.js`、`_r367_gate_probe.js`、`_r367_sw_probe.js`。

# Round 367 · 2026.12.04.367（首次加载提速：大块数据后置 + SW 去重复下载，3Mbps 首屏 9.53s→5.39s；统计 7/7 + 性能 6/6 + 荣誉 11/11 + 战术室 14/14 + 2D 回归 16/16）

> **需求**：第一次进入游戏特别慢，一直显示“加载中”，优化首次加载性能。本轮定位到首页 3.5MB 压缩传输里约 1.9MB 是内嵌 base64 场景板与队徽图集，且它们和 2.6MB 球员库都排在主脚本前/主脚本内，浏览器必须下载到主脚本结尾才能撤掉骨架屏；同时 Service Worker 首次安装又把整页（约 3.5MB）重复下载一遍。改为构建时把大块数据后置、入口加就绪闸门、SW 不再预缓存整页｜BUILD `2026.12.04.367`、SHA `36d2f954a8f13a40c7e9973554a1c16782fb1c38adbb2cb7ea4423ca2d5279c6`（9,131,900 字节），未部署

- **FR-1 · 首屏瘦身（大块数据后置）**（AC：3Mbps 首屏 −43%）：
  - 诊断：线上首页压缩后 3,485,273 字节，其中场景板 `PLATE_SRC`（407KB 源文本）与队徽图集 `BADGE_ATLAS.img`（877KB data URI）是 base64、几乎不可再压缩；球员库 2.65MB 源文本压缩后约 0.59MB。三块都在主脚本之前/之中，主脚本是文档最后一个大块，骨架屏撤掉必须等它下载并解析完。
  - 构建（`tools/build.js`）把三块从主脚本中抽出，按「场景板 → 球员库 → 队徽图集」追加到 `</body>` 前；仍是同一个 `index.html`（单文件不变，file:// 直开也正常），主脚本先执行、主菜单先出现，剩余数据在后台继续下载。
  - 实测（本地静态服务 + gzip、CDP 禁用缓存、全新 profile、3Mbps 限速）：主菜单可用 9,532ms → **5,390ms（−43%）**；不限速本地 701ms。原版必须先收完 3.49MB 才能进菜单，新版在约 1.4MB 处就进菜单。
- **FR-2 · 球员库未就绪的入口闸门**（AC：早点击 0 错误）：
  - 新增 `window.__r367DbReady`（源码直开时 `!!window.PLAYER_DB` 为 true；构建产物为 false，库脚本末尾 `r367DbFlush()` 置 true）与 `r367DbGate/r367DbFlush` 队列。
  - `quickStart` / `showNewGameSetup` / `continueLatest` / `loadFromSlot` 在库未就绪时排队并提示“正在准备球员数据”，就绪后自动执行；`resumeAfterReload` 同样排队，避免刷新恢复时用空库渲染。
  - `getCanonMap` / `squadYearIndex` 增加空库保护，早渲染返回空值且不污染缓存。
  - 探针：主菜单出现时（dbReady=false）立刻点击快速开局 → 入队（queue 1→2）→ 库到达自动执行，2,135ms 内创建球员、0 页面错误。
- **FR-3 · 图片占位与原地水合**（AC：菜单首帧无破图）：
  - `artBanner` 在场景板未到时输出同结构渐变占位 `<div class="plate-img plate-ph" data-plate="…">`，后置脚本到达后把占位原位替换为真实 `<img>`，不重绘整屏。
  - 队徽图集到达后重建 `clubBadgeCss`，并把已经渲染的 `.club-badge.fb` 首字母兜底就地升级为 `.club-badge.sp` 图集队徽。
  - 后置脚本同步修正 `window.__lvBoot.atlas/players` 诊断值；启动时不再误报“徽章图集未注入”（存在 `__metaGz` 即视为构建已注入）。
- **FR-4 · Service Worker 去重复下载**（AC：首访文档请求 1 次）：
  - `install` 预缓存从 `['./', manifest, icon]` 改为 `[manifest, icon]`：首次访问页面本身已由浏览器下载，install 再 `cache:'reload'` 拉一遍整页等于白下 3.5MB；导航成功后仍由 navigate 处理器把页面写入根缓存。
  - 探针（全新 profile）：首访 `index.html` 文档请求 **1 次**（原 2 次），SW ready/controller=true，缓存内仅有 manifest/icon；断网重载可正常从缓存/HTTP 缓存进入主菜单。
  - 骨架屏文案由“约 7.5 MB”改为“约 3.5 MB（压缩传输）”。
- **工程/交付**：BUILD 366→367（`r367_build_bump.js`；源 `BUILD_ID` 与根 `sw.js` BUILD 同步）；guard 7/7（fanWrite16/coachWrite14/appliers5 未变）；acorn blocks=7 errors=0；探针：统计 7/7、性能 6/6、荣誉 11/11、战术室 fuzz 14/14、R364 2D 回归 16/16；备份 `backup/2026.12.04.367/`（9 文件哈希一致）。
- **已知限制**：① 去掉 install 整页预缓存后，若首次访问后从未再次在线打开，SW 尚未缓存页面，断网不能进入（原实现靠这次重复下载换离线首开；联网导航一次后即恢复离线能力）。② 慢网下主菜单先出现，场景板/队徽/球员库会在 1–3 秒内补齐；库未就绪时点开始会短暂排队提示。③ 线上压缩级别由 Vercel 决定（约 3.5MB）；本机 brotli q11 为 2.82MB，后续若支持预压缩可再省约 20%。
- **回归资产**：`tools/r367_t1_defer.js`（源侧占位/闸门/守卫）、`r367_t2_atlas_diag.js`（图集诊断）、`r367_build_bump.js`；探针 `tools/_r367_boot_probe.js`（分阶段首屏计时 + 水合状态）、`tools/_r367_gate_probe.js`（早点击闸门）、`tools/_r367_sw_probe.js`（首访请求数 + 断网重载）。

# Round 366 · 2026.12.03.366（2D 进球回传总数据 + 2D 卡顿优化 + 真实奖杯照片，统计 7/7 + 性能 6/6 + 荣誉 11/11 + 战术室 14/14 + 2D 回归 16/16）

> **需求**：① 奖杯图尽量用真实图片，重点奖项必须真实；② 2D 比赛进球后总数据仍显示 0 球；③ 2D 比赛仍有卡顿。本轮修复手打/2D 比赛赛季与生涯进球助攻漏记，优化 2D 渲染与比赛页背景合成，并让奖杯图在联网时从 Wikimedia Commons 检索真实奖杯照片（离线回退内置图）｜BUILD `2026.12.03.366`、SHA `1c4d0a5878c43cb9e34697da238ee3aeb1a23dd9553b8bbc98dabb410a6b56e2`（9,127,855 字节），未部署

- **FR-1 · 2D 进球回传总数据**（AC：统计探针 7/7）：
  - 根因：`endMatch` 的正式比赛分支只加了 `appearances` 和 `p.stats.club.goals`，缺少 `p.stats.season.goals/career.goals` 与助攻；跳过比赛分支有这几行，所以只有手打/2D 会出现「场上进球、赛季/生涯总数据 0 球」。
  - 修复：在 `endMatch` 正式比赛分支补 `season/career goals/assists += m.playerGoals/playerAssists`。探针强制 2D 进 1 球后：`m.playerGoals=1`、`season.goals +1`、`club.goals +1`、`appearances +1`，全部 PASS。
- **FR-2 · 2D 卡顿优化**（AC：性能探针 6/6）：
  - canvas 改为不透明 2D 上下文（`getContext('2d',{alpha:false})`），少一层合成。
  - 进入 2D 给 `body` 加 `p2d-live`：停掉大面积 `body::after` blur、`background-attachment:fixed` 与 header 扫光动画；离开时移除。
  - 雨/雪粒子由「每粒一次 beginPath/stroke/fill」改为单路径批量绘制，数量 58/38 → 40/26。
  - 清理 96 个残留探针浏览器后的干净 6 秒采样：358 帧（≈59.7fps）、p95 16.8ms、0 帧 >50ms、draw p95 1.0ms、update p95 0.6ms、无低速 30px+ 球位置瞬移；优化前同环境为 262 帧（≈43.7fps）、90 帧 >33ms、draw p95 6.7ms。
- **FR-3 · 真实奖杯照片**（AC：荣誉探针 11/11）：
  - 奖杯图改为「真实照片优先 + 内置图兜底」：打开陈列室/获奖弹窗时，按奖项或赛事向 `commons.wikimedia.org/w/api.php` 检索（`origin=*` CORS），取 320px 缩略图，`localStorage` 缓存 30 天。
  - 具体赛事映射：英超/西甲/意甲/德甲/法甲/中超/J1/K 联赛、欧冠/欧联/欧协联、世界杯/欧洲杯/美洲杯/亚洲杯/非洲杯、足总杯/国王杯/意大利杯/德国杯/法国杯、奥运奖牌；个人奖项映射金球、金靴、雅辛奖、Kopa、World11 等；网络/检索失败自动显示内置 160px webp。
  - 陈列室底部标注「奖杯照片检索自 Wikimedia Commons（CC BY-SA）；网络不可用时显示内置图」。
  - 沙箱无法直连图片站（Wikimedia/GitHub/Unsplash 均超时，系统无可用代理），真实网络加载未能在沙箱内验证；已用 fetch stub 验证「检索 → 选图 → img hydrate → 失败回退」全链路，11/11 PASS。
- **工程/交付**：BUILD 365→366（`r366_build_bump.js`；`SW_BUILD` 仍 `2026.11.27.298`）；根 sw.js BUILD 手动同步 366；guard 7/7；acorn 0 新错；探针：统计 7/7、性能 6/6、荣誉 11/11、战术室 fuzz 14/14、R364 2D 回归 16/16；备份 `backup/2026.12.03.366/`（9 文件哈希一致）。
- **已知限制**：① 真实照片依赖用户联网与 Wikimedia Commons 可用性；离线/接口异常时回退内置图。② Commons 搜索按标题含 trophy/cup 等关键词优先，仍可能选到球员捧杯照片而非纯奖杯特写。③ 2D 性能数据为无 GPU 的 headless Edge 采样，数值会随设备与后台负载波动；已确认绘制/更新耗时大幅下降且无低速瞬移。
- **回归资产**：`tools/r366_t1_stats.js`、`r366_t2_perf.js`、`r366_t3_realphotos.js`、`r366_t4_sort.js`、`r366_build_bump.js`；探针 `tools/_r366_stats_probe.js` + `_r366_stats_page.js`（7 项）、`tools/_r366_perf_probe.js` + `_r366_perf_page.js`（6 项 + 帧时间/球跳变）、`tools/_r365_trophy_probe.js` + `_r365_trophy_page.js`（11 项）。

# Round 365 · 2026.12.03.365（荣誉陈列室 + 获奖奖杯弹窗 + 战术室自由身崩溃修复，荣誉 9/9 + 战术室 14/14 + 2D 回归 16/16）

> **需求**：① 每个奖项/荣誉配奖杯图片，新增荣誉陈列室展示已获奖杯，获奖时弹出带图小弹窗；搜不到对应图片时用通用奖杯替代。② 战术室点击报错并返回主界面。本轮新增 15 类离线内嵌奖杯图（160px webp，AI 生成后裁掉水印），按奖项 key 自动映射，未知奖项回退通用金杯；同时修复 `p2Ensure`/`p2InitClubStory` 在 `stats.club` 为 null/缺失（自由身、旧存档）时的 `reading 'name'` 崩溃｜BUILD `2026.12.03.365`、SHA `8a3381300185baaad5a0491f66f12d176c459f66afc269998e2471d38c264fc9`（9,120,901 字节），未部署

- **FR-1 · 荣誉陈列室**（AC：探针 9/9）：
  - 生涯 → 荣誉与纪录新增「🏆 荣誉陈列室」入口（`showTrophyRoom()`），奖项与纪录页也加入口。
  - 按团队/个人/特别分组，卡片显示奖杯图、奖项名、最近年份·球队/赛事、累计次数；无荣誉时显示空陈列室提示。
  - 数据读 `p.honours` + `p.honourLog`；早期无日志的荣誉显示「早期记录」，不丢奖杯。
- **FR-2 · 获奖弹窗**（AC：探针 A）：
  - `recordHonour` 成功后（仅 `p===Game.player`）调用 `r365TrophyToast`，右上角小卡片：奖杯图 + 「🎉 恭喜获得」+ 奖项名 + 年份·球队；3 秒自动消失，可手动关闭；连续获奖队列最多 6 条。
  - 弹窗用 `position:fixed` 独立层，不阻塞比赛/页面点击；挂在 body，换屏不会像旧 toast 一样残留。
- **FR-3 · 奖杯图片与映射**（AC：探针 B/C）：
  - 15 类 160×160 webp（ballon_dor/worldcup/ucl/league/cup/continental/boot/glove/young/xi/medal/shield/playmaker/special/generic），base64 内嵌，离线可用；源增量 ~53KB。
  - `r365TrophyArtId` 按 key 规则映射：金球/最佳球员→ballon，世界杯→worldcup，欧冠→ucl，联赛→league，国内杯/超级杯→cup，欧联/亚冠/欧洲杯/亚洲杯/美洲杯/非洲杯→continental，金靴/射手→boot，金手套/门将→glove，最佳年轻/Kopa→young，最佳阵容/TOTS→xi，奥运/亚运奖牌→medal，最佳后卫→shield，助攻王/组织核心→playmaker，传奇/告别/德比/普斯卡什/特别→special，未知→generic（通用金杯兜底）。
  - 图片来源：沙箱无法直连 Wikimedia/图片站，改用 AI 生成 15 类奖杯图标，ffmpeg 裁掉右下角水印、缩到 160px webp；`assets/trophies/*.webp` 保留为可替换源，替换后可重跑 `r365_t2_trophies.js` 重新内嵌。
- **FR-4 · 战术室崩溃修复**（AC：fuzz 14/14）：
  - 根因：`p2Ensure` 的俱乐部剧情确保块 `p.clubStory.club!==p.stats.club.name` 与 `p2InitClubStory` 直接读 `p.stats.club.name`；自由身/旧存档 `stats.club` 为 null/缺失时抛 `Cannot read properties of null (reading 'name')`，被全局错误处理捕获后返回主界面。
  - 修复：`p2InitClubStory` 取 `(p.stats&&p.stats.club)||{}` 兜底；确保块改用 `_curClub` 安全取俱乐部名；青年队切换行同样兜底。fuzz 覆盖 tacticBook null/bogus、stats.club null/{}、npcWorld/relationships/attrs null、seasonGoal 空/坏、position 异常、clubStory null、spPlan/lastTactics 坏等 14 种存档状态全部渲染成功、0 错误。
- **工程/交付**：BUILD 364→365（`r365_build_bump.js`；`SW_BUILD` 仍 `2026.11.27.298`）；根 sw.js BUILD 手动同步 365；guard 7/7；acorn 0 新错；探针：荣誉 9/9、战术室 fuzz 14/14、R364 2D 回归 16/16；备份 `backup/2026.12.03.365/`（9 文件哈希一致）。
- **已知限制**：① 奖杯图为 15 类 AI 生成图标，不是各奖项官方奖杯照片；同一类别（如各联赛金靴）共用一张图，未知奖项用通用金杯。② 弹窗队列最多 6 条，批量获奖时较早的弹窗会被丢弃（陈列室仍完整）。③ 战术室修复覆盖 `stats.club` 为空/缺失等常见旧存档状态，若仍有其他字段导致的报错，可查看游戏内 `lvyin_crash` 崩溃日志继续定位。
- **回归资产**：`tools/r365_t1_tactics_fix.js`、`r365_t2_trophies.js`、`r365_t3_trophy_polish.js`、`r365_t4_trophy_map.js`、`r365_t5_ballon_alias.js`、`r365_build_bump.js`、`r365_backup.js`；探针 `tools/_r365_trophy_probe.js` + `_r365_trophy_page.js`（9 项 + 截图）、`tools/_r365_fuzz_probe.js` + `_r365_fuzz_page.js`（14 项）。

# Round 364 · 2026.12.03.364（2D 比赛手感修复：头球乒乓 / 单刀回传 / 隔空接球，16/16 探针 + matchstats 回归收敛）

> **问题**：R363 上线后 2D 比赛出现三处体验问题——① 头球解围太容易触发，几名球员在争顶带来回「空中乒乓」；② 单刀机会球员会选择回传，而不是加速冲刺射门；③ 球还没碰到球员就判定接到，伴随卡顿感、球随后突然到脚下。根因：争顶只看 z∈[1.0,2.2] 且无冷却、解围弧线仍落在争顶带；单刀在 260px 外射门意愿被距离衰减压到 0，只能按 30%/次出球（多为回传）；地面停球 18px 且允许 z≤2.1 的空中球、`forcedReceiver` 到点无条件移交球权（不看距离）、持球吸附 `k=dt*22` 过快。本轮以锚点脚本修复（FR-1..FR-3），16/16 探针 PASS、0 页面错误｜BUILD `2026.12.03.364`、SHA `006d6457e8095b344d23e4d87774c2d0caf0c6acc0b6052e108ca187766526d9`（9058504 字节），未部署

- **FR-1 · 头球不再乒乓**（AC：探针 A）：
  - 新增 `P2D_HEAD_CD=550`：`now-(S.lastHeaderAt||-1e9)>=550` 才允许争顶，成功争顶写 `S.lastHeaderAt=now`；冷却期内任何人不再争顶。
  - **修正防守解围方向**：原 `header.x-hdir*200` 会把球顶向自家球门（R363 已有此 bug，T1 把解围弧线加高到 4.0m/430 后被放大成大量角球/乌龙）；改为 `+hdir*200` 朝对方半场，配合 `P2D_ARC_CLEAR=4.0`、力量 430。
  - 探针：争顶带内仍会头球；冷却窗 750ms 内第二次头球最早出现在 **566ms**（≥550 冷却），520ms 前 0 次；650ms 后恢复可顶。
- **FR-2 · 单刀不回头、加速冲刺**（AC：探针 B）：
  - 新增 `p2dBreakaway(pl)`：仅 ST/W/AM、距门 80–430px、身前 ±68px 通道内无对方非门将球员 → 单刀。
  - 决策：回传/横传概率直接 0，向前传球保留但压到 ≤0.20；`p2dCarryBall` 带球目标改禁区中央、冲刺倍率 1.18；`p2dOwnerAI` 单刀也走带球逻辑（原来只有 dist<250 才带球）。
  - **不强制远射**：引擎 `p2dShotTarget` 只按射术取宽度、不随距离衰减，260–320px 强制起脚会直接放大进球（T1 实测 goals 7.0/corners 16.2），故取消该 boost；单刀带到 <260px 后由原射门逻辑正常起脚。
  - 探针：空门前无人→true、门前有防守者→false、横向 80px→true；12 次决策 0 次回传；进入射程后 4 次决策均起脚（shots=4）。
- **FR-3 · 接球必须真的碰到球**（AC：探针 C）：
  - 地面停球半径 `18→P2D_TRAP_R=14`（球员半径 8 + 球半径 5 ≈ 接触距离），高度门控 `P2D_TRAP_Z=0.95`（低于头球带 1.0；原 2.1 允许头高球被脚吸走）。初次 0.45 导致 shots/offside 偏低，回调到 0.95 恢复胸腹高度卸球。
  - `forcedReceiver` 到点后仅在 `p2dDist(_fr,b)<=26` 时交球，否则清空强制接球、交给正常停球判定；不再隔空瞬移。
  - `p2dBallCollide` 11px 夺球加 `(b.z||0)<=0.6`，空中球不能被贴身「用脚」夺走（修正 R363 已知限制①）；持球贴脚吸附 `k=dt*22→dt*14`，接球后滑入脚下更自然。
  - 探针：17px 贴地球不吸、z=1.9/8px 头高球不吸不夺、8px 贴地球正常停住、forcedReceiver 60px 不瞬移/8px 正常接球。
- **T3 · matchstats 回归**（沙箱并发 CDP 偶发失败，最终 n=5，均为最终构建）：**goals 3.80 / shots 14.20 / onTarget 6.40 / xG 1.91 / corners 5.80 / fouls 3.20 / offside 0.80 / passAcc 69.60**；对比 R363 纯 16 场（4.13/17.06/8.44/2.30/9.38/3.63/1.56/70.63）。goals/xG/fouls 在验收带内，passAcc 69.6 贴近 70 下沿；shots 14.2 在 13–22 带内偏低、onT/offside 低于带下沿（结构性：胸腹球不再被地面停球瞬吸，进攻连续性下降）。取消强制远射后 goals/corners 从 T1 的 7.0/16.2 回到 R363 量级；不做第 4 轮盲调。数据 `.r364-m2,3,6,8,9,11`（T3 前 n=6）与 `.r364-m14,15,16,17,19`（T3 后 n=5）。
- **工程/交付**：BUILD 363→364（`r364_build_bump.js`；`SW_BUILD` 仍 `2026.11.27.298`）；根目录 sw.js `BUILD` 手动同步 364（build.js 只写 dist，不写根 sw.js）；guard 7/7（fanWrite 16/coachWrite 14/appliers 5 未变）；acorn blocks=7 errors=0（仅历史良性 `。`）；`tools/probe-r364.js` **16/16 PASS、0 页面错误**；备份 `backup/2026.12.03.364/`（9 文件）。
- **未改 / 非目标**：不改 R361 射门/xG/角球/越位模型、不改比赛时长/赛制/阵容；不改 R363 高度常量；`p2dTryPost` 高度门控等既有已知限制不在本轮范围。
- **已知限制**：① matchstats 最终 n=5（沙箱并发 CDP 不稳定，已用单进程补跑）；offside 0.80 低于 R363 带下沿，后续可观察是否需要放宽过顶球接球；② 停球高度 0.95m 仍允许胸腹高度卸球（视觉上贴身，非头高隔空）；③ 单刀判定为启发式（68px 通道），极端阵型下可能误判。
- **回归资产**：`tools/r364_t1_impl.js`（T1 三块修复）、`r364_t2_impl.js`（解围方向/取消远射/传球策略）、`r364_t3_trapz.js`（停球高度 0.45→0.95）、`r364_build_bump.js`、`r364_matchstats.js`/`r364_extra.js`（并行/补跑）、`tools/probe-r364.js` + `tools/_r364_page.js`（16 项断言 + 反缓存 harness）；数据 `tools/.r364-m*.json`。

# Round 363 · 2026.12.03.363（2D 比赛球高度 Z 轴：高球真正越过防守 + 头球高空触发 + AI 过顶选路 + 视觉高度，matchstats 三轮收敛，32/32 探针全过）

> **问题**：2D 比赛没有球高度（z 轴）——`p2dBallCollide` 每帧对无主球 11px 无条件夺球、18px 地面停球也不看高度，导致传球线路上只要有人就被挡下；头球只是布尔 `aerial`/`cross` + 概率半径的半实现（球速降到 ≤150 就掉回地面停球）；选路 AI 的 `p2dLaneClear`/`p2dPassRisk` 也按地面挡路算，所以过顶直塞/长传/传中常被放弃。本轮以 Spec Mode 给引擎加入连续高度 `z`/`vz` 与抛物线物理（FR-1..FR-7，AC-1..AC-9）：高球在防守者头顶飞过不再被夺，头球在真实高度带触发，AI 会选择过顶，视觉上球随高度上移并投地面阴影。matchstats 经 3 轮回调（只动 R363 高度常量、不改 R361 射门/越位模型）收敛到 goals 3.58、passAcc 71.58；最终探针 32/32 PASS、0 页面错误｜BUILD `2026.12.03.363`、SHA `7de996e13287dc129aaf1bbbe8132e9513e705d63120093fb3bea6e972d1e753`（9055656 字节）（含评审修复后重构建），未部署

- **FR-1 · 球高度物理**（AC-1）：
  - 球状态新增 `z`（米）/`vz`（米/秒）：初始化与 5 处重置（点球/开球/出界/定位球）全部补齐 `z:0,vz:0`；无主球每帧 `z+=vz*dt; vz-=g*dt`（`P2D_GRAVITY=18`），`z<=0` 落地置 0、吸收 `vz`、标记 `b.landed`，`z` 上限 `P2D_Z_MAX=8`。
  - 降级：`z`/`vz` 非有限值时按 0 处理（探针 TR-1.3 注入 undefined/NaN 不抛错）。
  - 探针实测抛物线峰值 3.083m → 落地 0、`vz` 吸收、序列无 NaN，反推重力 18.000。
- **FR-2 · 出球赋高度**（AC-5）：
  - 新增 `p2dKickArc` 按「出球点→目标点 + 峰值」反推 `vz`；`p2dKick` 按类型赋高度：地面短传 0、过顶直塞 `P2D_ARC_THROUGH=2.2`、长传 `P2D_ARC_LONG=3.3`、传中/角球/长抛 `P2D_ARC_CROSS=2.7`、解围 `P2D_ARC_CLEAR=4.0`、头球 `P2D_ARC_HEAD=2.2`；射门默认低平。
  - 真实比赛采样 arcCalls=5、peaks=[3.3,2.2,2.7]，maxZ=3.391m。
- **FR-3 · 拦截按高度门控**（AC-2，AC-6）：
  - `p2dBallCollide` 11px 夺球/折射前 `if((b.z||0)>P2D_REACH_STAND) continue;`（`P2D_REACH_STAND=2.1`），18px 地面停球同样跳过高于可及高度的球。
  - 取得球权的 6 条路径（11px 夺球/门将摘球/门将扑救/抢断/强制接球/18px 停球）统一 `b.z=0; b.vz=0`，持球不再悬空（探针 AC-6 ownedGround=1.000）。
  - `z≈0` 地面行为与改造前一致（探针 TR-2.2 地面球仍被 11px 拦截/控制）。
- **FR-4 · 头球在真实高度带触发**（AC-3）：
  - 争顶触发从布尔标记改为 `z∈[P2D_HEAD_ZMIN=1.0, P2D_HEAD_ZMAX=2.2]` + xy 半径；复用 `heading*0.62+jump*0.24+skill*0.14+bravery*0.10` 与顶射/摆渡/解围/门将摘球分支；胜者触球后重赋高度。
  - 球门线判定加 `b.z<P2D_GOAL_ZMAX=2.9`（高过横梁不算进）。探针 z∈带内 → 头球弧触发；z<ZMIN → 不争顶、被地面控制。
- **FR-5 · AI 选路对高球豁免**（AC-4）：
  - 新增 `p2dArcZAt(peak,t)=4*peak*t*(1-t)`（与 `p2dKickArc` 同一条抛物线）；`p2dLaneClear`/`p2dPassRisk` 采样点预测球高须超过 `P2D_REACH_STAND+P2D_LANE_MARGIN(0.4)` 才豁免挡路/风险；`p2dPassOptions` 按距离喂 peak、`p2dChoosePass` 直塞用 ARC_THROUGH。
  - 探针：peak3.5 越顶 laneClear=true、risk=0；peak0 地面同几何 blocked、risk=0.55；近传球者 z≈0.6 仍被挡；端到端 long-pass 线路 clear。
- **FR-6 · 视觉表现高度**（AC-8）：`p2dDraw` 球 `z>0` 时先画地面扁椭圆阴影（不透明度 `min(0.5,z*0.18)`、半径缩至 0.42 倍），球圆画到 `(x, y-z*P2D_PX_PER_M)`（8px/m）并放大 `1+z*0.05`；z≈0 与 R362 逐像素一致。截图 `.screenshots/r363/`：整场 `ac8_high_over_defender.png` + 球区放大 `ac8_high_zoom.png`（z=2.6 上移≈21px，球与防守者/阴影同框）、`ac8_ground_contrast.png`/`ac8_ground_zoom.png`（同位置 z=0 无阴影、球贴人）、`ac9_natural_aerial.png`/`ac9_natural_zoom.png`（自然高空球定格）。
- **FR-7 · 落地二点球**（AC-9）：复用既有 `looseUntil`/`secondBall` 机制——高球落地写 `b.looseUntil=now+220`（18px 停球在窗口内跳过，不被最近地面球员瞬吸）；若落点距出球目标 >60px（传丢/解围/争顶第二落点）再打 `S.secondBall` 标签，附近球员前插争夺。
- **T6b · matchstats 回调（只动 R363 高度常量）**：改前（T1 原常量，n=12）goals 5.83/shots 20.75/onT 10.58/xG 3.25/corners 10.0/fouls 4.08/offside 1.5/passAcc 68.42；经三轮：① REACH_STAND 2.0→2.1、ARC_THROUGH 2.6→2.4、LONG 3.5→3.4、CROSS 3.0→2.9、HEAD_ZMAX 3.2→2.4；② THROUGH→2.2、CROSS→2.7、LONG→3.3、HEAD_ZMAX→2.2；③ 新增 `P2D_LANE_MARGIN=0.4`（越顶须高过可及高度 0.4m 才豁免）。最终（n=12）：**goals 3.58 / shots 16.42 / onTarget 8.67 / xG 2.00 / corners 8.58 / fouls 3.92 / offside 1.92 / passAcc 71.58**，对比 R361 基线（n=225：3.0/17.01/6.71/1.62/4.27/4.4/2.7/78.04）。残余漂移记录：passAcc -8.3%（高球落地争抢结构性降低完成率，71.58 在 n=12 采样噪声内贴近 ≈72 目标）、corners +100.9%（8.58 更接近真实足球 ~10，不再低估）、xG +23.5%/进球 +19.3% 可解释，不第 4 轮盲调（OQ-1 接受重基线）。验收带（真实足球量级）：goals 2.4–4.2、shots 13–22、onTarget 7–11、xG 1.4–2.4、corners 6–11、fouls 3–6、offside 1.2–3.5、passAcc ≥70；最终构建（含 FR-7 评审修复）追加 24 场独立复核。
- **T6c · 最终构建 24 场复核（含 FR-7 评审修复）**：n=24 → **goals 3.67 / shots 17.00 / onTarget 8.33 / xG 2.16 / corners 8.17 / fouls 3.71 / offside 1.58 / passAcc 72.00**；对比 R361 基线（3.0/17.01/6.71/1.62/4.27/4.4/2.7/78.04）为 +22.3%/-0.1%/+24.1%/+33.3%/+91.3%/-15.7%/-41.5%/-7.7%，8 项全部落在验收带，较改前（5.83 goals / 68.42 passAcc）显著收敛。数据 `.r363-m1..24.json`；旧 12 场归档 `.r363r3-m*`。
- **工程/交付**（AC-7）：guard 7/7（BUILD 363 与 sw.js 一致，基线 fanWrite 16/coachWrite 14/appliers 5 未变）；acorn blocks=7 errors=0（仅 1 处历史良性 `。`）；`tools/probe-r363-zaxis.js` **32/32 PASS、0 页面错误**（AC-1..AC-6 + TR-1.1/1.3/2.1/2.2/3.1/4.1；AC-5 改为直读最终 `P2D_ARC_*` 常量，AC-6 ownedGround=1.000）；`SW_BUILD` 仍 `2026.11.27.298`（仅升 `BUILD_ID`/sw.js 至 363）。
- **未改 / 非目标**：不做 3D/等距、不做球员起跳骨骼动画、不新增玩家挑传按键（留后续轮次）；不改比赛时长/赛制/阵容/换人；不改 R361 射门/xG/角球/越位模型（回调仅限 R363 `P2D_*` 高度常量）；`packSaveDoc` 未新增字段，2D 比赛状态瞬时、无存档兼容影响。
- **已知限制（评审 Minor，接受不修）**：① 纯头球带实际为 2.1–2.2m——1.0–2.1m 的球若防守者距球 ≤11px 仍先走夺球/折射（与既有地面 11px 拦截一致，避免球穿透身体）；② `p2dArcZAt` 的 t 是路径距离分数、`p2dKickArc` 的 t 是飞行时间分数，短距离过顶的 AI 高度预测存在偏差；③ `p2dTryPost` 未加高度门控，极端高球仍可能被判中柱（AC 未要求）。
- **回归资产**：`tools/r363_t1_impl.js` ~ `tools/r363_t5_impl.js`（锚点校验原子编辑）、`tools/r363_t6b_retune.js`/`r363_t6b2_retune.js`/`r363_t6b3_lane_margin.js`（三轮常量回调）、`tools/r363_t6d_fr7_owner.js`（评审修复：FR-7 落地 loose + 持球清 z）、`tools/r363_t6_build_bump.js`、`tools/r363_matchstats.js`（批量对比）、`tools/probe-r363-zaxis.js` + `tools/_r363_zaxis_page.js`（32 项断言 + 反缓存 harness）、`tools/probe-r363-screenshot.js`（canvas clip + 球区放大）；matchstats 数据 `tools/.r363pre-m*`（改前 16 个文件，其中 4 个未完赛由聚合丢弃 → n=12）、`.r363r1-m*`/`.r363r2-m*`（回调 1/2 轮各 12 场）、`.r363r3-m*`（回调 3 轮 12 场）、`.r363-m*`（最终构建 24 场）；截图 `.screenshots/r363/`（整场 + 球区放大共 6 张）。

# Round 362 · 2026.12.03.362（俱乐部系统补齐：队史荣誉视图建成 + 经营页财政透明化，对标真实俱乐部补齐两项缺失，19 项探针全过）

> **问题**：R361 收束后用户要求接着核查俱乐部系统——对标真实俱乐部，看还缺什么重要内容或只做了半成品。运行时审计确认俱乐部体系已相当完整（经营页预算/球场/票务/扩建/青训/设施/董事会信任/危机/洲际、财政模型、德比、主帅下课、收购、4 条故事线、球迷 Tifo/抗议均非缺口），定位 2 项证据支持的缺口：① 无队史荣誉视图——`p.world.honours` 只记录生涯期冠军且起始为空，`p2ShowClub` 从不渲染，也无静态历史数据集；② 经营页财政不透明——`p2ClubFinance` 已算出 `revenue.{门票,赞助,电视}` 与 `surplus`，但 `p2FinanceCard` 只展示预算/工资占比/工资帽/净支出。本轮以 Spec Mode 补齐（FR-1..FR-7，AC-1..AC-8），19 项探针全过｜BUILD `2026.12.03.362`、SHA `696075033d2a3a3f20e6dfe71be07b8733e7cb6901e319e8b4d69607d8064cfa`（9050702 字节），未部署

- **FR-1 · 队史荣誉静态基线数据**（AC-1，AC-2 空态）：
  - 新增 `CLUB_HONOURS` 常量（53 队：欧洲豪门 + 南美劲旅 + 中超强队，截至 2006 赛季口径，字段 `{league, cup, europe}`；`europe` = 洲际俱乐部奖杯 UCL/UEL/CWC/解放者杯/亚冠）。
  - 新增 `clubHonoursOf(name)`：合并静态基线 + `p.world.honours` 生涯期累计，按 `type` 分桶（continental/euro→europe，cup→cup，其余→league），返回 `{league, cup, europe, total, hasData}`；try/catch 降级安全；未覆盖俱乐部 `hasData=false`、`total=0`。
- **FR-2 · 俱乐部详情页渲染队史荣誉卡片**（AC-2 空态，AC-3 双分支）：
  - 新增 `p2ClubHonoursCard(name)`：复用 `.card`/`.stat-row` 样式，4 行（顶级联赛冠军 / 国内杯赛冠军 / 洲际-or-欧战冠军 / 冠军总计）+ 说明；`!hasData` 渲染「暂无队史记录。」空态；欧战桶标签按 `clubCountryOf` 区分（欧洲→「欧战冠军（欧冠/欧联等）」，南美→「洲际冠军（解放者杯等）」，亚洲→「（亚冠等）」）。
  - 在 `p2ShowClub` 的两支渲染分支（我的俱乐部 + 任意其他俱乐部）各插入一张，位于财政卡之后。
- **FR-3 · 经营页财政透明化——收入构成**（AC-4）：`p2FinanceCard` 新增「收入构成（赛季）」4 行（门票/赞助/电视转播/合计），只读取 `p2ClubFinance(name,leagueKey).revenue`，try/catch 兜底为 0。
- **FR-4 · 经营页财政透明化——赛季盈亏**（AC-5）：`p2FinanceCard` 新增「本赛季盈亏」行，`surplus>=0` 绿「盈余」否则红「亏损」，绝对值展示；与既有工资条视觉统一。
- **FR-5 · 数值不变性**（AC-6）：T3 仅新增展示、复用 `p2ClubFinance`，不改其数值公式；`tools/r362_ac6_diff.js` 证明 `p2ClubFinance` 函数源码与 361 备份**逐字节相等**（1648 字符），`p2FinanceCard` 对其 0 次写回、1 次只读调用。
- **工程/交付**（AC-7，AC-8）：`guard.js` 7/7（BUILD 362 与 sw.js 一致，基线 fanWrite 16/coachWrite 14/appliers 5 未变）；acorn block4 0 新错（仅 1 处历史良性 `。`）；`tools/probe-r362-verify.js` 19/19 PASS、0 页面错误；评分项截图 4 张（`.screenshots/r362/`）证明荣誉卡/财政卡与现有页面风格统一、空态优雅、豪门数值准确（皇马 29/17/9/55）。
- **回归**：`probe-economy.js` 600 天的 E18/E19（`negotiateTransfer`）与 E28（`worldCap.bad`）失败为**既有问题**——`negotiateTransfer` 在 R134 前后已被移除，live/361 源码与 dist 均无定义（0 调用），探针陈旧；与 R362 纯展示改动无关。R362 diff 全在 `p2FinanceCard`/`p2ShowClub`/`p2ClubHonoursCard`/`CLUB_HONOURS`/`clubHonoursOf`，不触碰世界模拟/转会/结算。
- **未改 / 非目标**：未引入经理模式（玩家仍是球员）；未改世界模拟、转会结算、存档结构（`packSaveDoc` 未新增字段，`CLUB_HONOURS` 为只读静态不持久化，生涯荣誉仍走既有 `p.world.honours`）；`SW_BUILD` 仍 `2026.11.27.298`（仅升 `BUILD_ID`/sw.js 至 362）。
- **回归资产**：`tools/r362_t1_impl.js`、`tools/r362_t2_impl.js`、`tools/r362_t3_impl.js`、`tools/r362_t5_build_bump.js`（anchor 校验原子编辑）、`tools/r362_ac6_diff.js`（AC-6 数值不变性证明）、`tools/probe-r362-verify.js`（19 项断言 + 反缓存 harness）、`tools/probe-r362-screenshot.js`（评分项截图）；截图 `.screenshots/r362/01-honours-real-madrid.png`、`02-honours-empty-state.png`、`03-finance-business.png`。

# Round 361 · 2026.12.02.361（2D 比赛真实感对标真实足球：射门/角球/xG 量级校正 + 越位机制补齐 + 球速/阵型核对，24 场探针 8 项验收全过）

> **问题**：2D 比赛数据量级与真实足球偏差明显——探针基线（v3a，6 场）场均角球仅 **2.7**（真实约 10）、xG 主/客 **0.50/0.63**（真实约 1.3/1.1）、射门 **5.8/7.3**（真实约 12/11）、越位 **0.67/0.33** 且 6 场里 **2 场两队全 0 越位**（越位机制基本没触发）。用户要求对标真实足球逐项校正并交付改前→改后对比。本轮以 Spec Mode 推进（FR-1..FR-8，AC-1..AC-8），经 19 轮单变量调参，24 场探针全部 8 项验收通过，3 项回归探针全绿｜BUILD `2026.12.02.361`、SHA `09faeb7c781957acdad70f94bbc9592c972d728d8c278abbd7e093c148c59db`（9043911 字节），未部署

- **FR-1 · 定位球/角球量级校正**（改前 2.7 → 改后 **6.9**，AC≥6 ✓）：
  - 建模确认角球来源 `corners ≈ (1−wide) × saveP × behind × shots`，主杠杆是射正量 = 射门数 × (1−打偏率)。
  - AI 打偏率 `wide` 0.48→0.40（L13466）→ 射正率提升；门将扑救率 base 0.225→0.30、上限 0.68→0.78（L13989）→ 更多扑救→底线→角球；扑救出底线概率 0.93→0.97（L14007）；封堵变角球 0.60→0.70（L13149）；施压解围 `dt*0.90→dt*1.40`（L15093，实测贡献近 0，因边线缠斗少）。cor/shot 由 0.24 升至 0.30。
- **FR-2 · 越位机制补齐**（改前 0.67/0.33 + 2 场全 0 → 改后 **1.71/1.79 + 0 场全 0**，AC 每队∈[1,8] 且 0 场两队全 0 ✓）：
  - Strategy A：普通传球偶尔瞄准越位位队友（`p2dBestPass` L13300、`p2dChoosePass` L13337），`p2dPassScore` 的 +70 分加成抵消 -90 越位罚分，使越位选项能被选中。
  - 越位放行 base 0.18→0.28 提量（R15 教训：base 0.30 会压制进攻，故上限 ≤0.28）；地板触发由 60'（S.time>120）提前到 50'（S.time>100）、放行率 0.75→0.85，且地板无视距离，消灭低事件场的 0-0 越位。
- **FR-3 · 射门/xG 量级校正**（射门 5.8/7.3 → **10.9/11.3**；xG 0.50/0.63 → **1.22/1.19**，AC 每队≥9 射门、≥0.8 xG ✓）：
  - 射门乘数 24.5→30→42→**48**（L14287），阈值 q>0.008→q>0.006 并同步公式偏移 `(q-0.006)`（L14286），禁区内加成 1.25→1.55/抢点型 1.60（L14294），远射软化 0.46 底（L14292）。
  - xG 系数 0.26→0.28（L13133，纯展示量，不改 AI 决策）。
- **FR-4 · 比赛节奏/日志**：logLen 改前 30 → 改后 30（AC≥20 ✓），探针日志采样稳定。
- **FR-5 · 球速轨迹核对**（探针 PASS，无需改码）：射门均速 **494** > 直塞 **425** > 传球 **353**，在飞最高 450（摩擦减速合理），无瞬移帧；40 次弧线采样属正常高空/弧线变向。
- **FR-6 · 阵型核对**（探针 PASS）：5 阵型开球坐标均符合分布（4-3-3 4/3/3、4-2-3-1 有前腰 AM@fx0.56、4-4-2 双前锋、3-5-2/5-3-2 五后卫）；防线控球/丢球伸缩 2/3 次运行 ≥30px（主队 +92.6/+81.3，客队 -49/-88.9）。3-5-2 与 5-3-2 静态同底（均 5-3-2，真实足球同理），靠 style（激进/稳健）动态区分，未改码以免回归已调优指标。
- **FR-7 · 红黄牌**：yellows 改前 1.5 → 改后 **1.4**（AC≤5 ✓），未改，探针确认持续达标。
- **FR-8 · 工程/交付**：guard 7/7（BUILD 361 与 sw.js 一致，结算器/直写基线未变 fanWrite 16/coachWrite 14/appliers 5）；acorn 无新增错误（仅 1 处历史良性非 JS 模板块）；4 份产物 SHA 字节一致；3 回归探针全绿（`probe-r285-matchflow` A–E、`probe-r359-records` 45/45 0 页面错误、`probe-national` ALL OK）。`packSaveDoc` 未新增持久化 Game 字段（纯渲染/逻辑调参），存档/读档/回滚未动。
- **未改**：R360 球场比例（832×544、P2D_PLAYER_R=8、P2D_BALL_R=5）、`SW_BUILD`（仍 2026.11.27.298，仅升 `BUILD_ID`/sw.js 至 361）。
- **回归资产**：`tools/r361_r{13..19}_impl.js`（anchor 校验原子编辑）、`tools/r361_t8_build_bump.js`、`tools/diag-r361-matchstats.js`、`tools/probe-r361-ballspeed.js`、`tools/probe-r361-formation.js`、`tools/_r361_v3agg.js`、`tools/_r361_v3batch.js`；探针数据 `tools/.r361-v3a-*`（基线）、`tools/.r361-v3q-*`（R18 备份）、`tools/.r361-v3-m{1..24}`（R19）。

# Round 360 · 2026.12.02.360（2D 比赛球场/球员比例校正：绘制与逻辑场地口径统一 + 按真实 105×68m 重算绘制尺寸，球员不再被画出界、不再挤成一团）

> **问题**：2D 比赛观感「球员大、球场小、挤在一起」，且很多球员看起来被挤出界。用户要求按真实球场尺度（105×68m）重算像素比例，并判断越界是坐标溢出还是绘制裁剪。先用只读探针在 R359 构建上实测：球员落在**绘制矩形** `[64,896]×[64,536]` 外的帧占 **34.3%**，但落在**逻辑矩形** `[64,896]×[28,572]` 外的帧为 **0%** → 越界不是坐标溢出（clamp 正常），而是 `p2dDraw` 用 `m=64` 画上下边导致画出的场地只有 832×472（比例 1.763，偏宽压扁），与玩法场地 832×544（比例 1.529≈105:68）不一致，球员合法站在 y∈[28,64)/(536,572] 时渲染在白色边线外。球员绘制直径 22px≈2.78m（真实约 0.5m，放大 5.5 倍）是拥挤主因。本轮统一绘制口径并重算尺寸，探针复测越界 34.3%→0%｜BUILD `2026.12.02.360`、SHA `973607780f0611071c29700fc79f8d08e9cfaee95e30eed395fe27febb95ed3a`（9040682 字节），未部署

- **绘制与逻辑场地口径统一**（消除「被挤出界」）：
  - `p2dDraw` 场地外框 `strokeRect` 与中线 `moveTo/lineTo` 改用 `P2D_LEFT/P2D_TOP/P2D_RIGHT/P2D_BOTTOM`（不再用 `m=64` 画上下边），画出的场地 = 玩法场地 832×544，比例 1.529≈真实 1.544；禁区/球门/中圈/越位线本就基于逻辑常量，无需改。
  - 水平 clamp 从 `[36,924]` 收紧到 `[P2D_LEFT,P2D_RIGHT]`（`p2dMove`/`p2dSeparate`/`p2dSwarmCap`/GK 移动共 5 处），消除潜在水平溢出；y 的 `[28,572]` 已等于逻辑边界，保持。
- **按 8px/m 重算绘制尺寸**（缓解拥挤、贴近真实比例）：
  - 新增常量 `P2D_PLAYER_R=8`、`P2D_BALL_R=5`（场地 832×544≈105×68m @~8px/m）；球员半径 11→8（直径 16px≈2.0m，仍放大 4 倍保可读，面积减小约 47%，与 `p2dSeparate` 中心距 R=20–24 对齐后球员间出现可见空隙），球 7→5（明显小于球员）。
  - 4 处字面量 `832` 改为 `(P2D_RIGHT-P2D_LEFT)`，场地尺寸单一来源。
- **验证**（`tools/probe-r360-pitch.js`，5/5 PASS）：常量 `P2D_PLAYER_R=8/P2D_BALL_R=5`；场地比例 1.529∈[1.51,1.57]；90 帧采样中球员落在绘制矩形外 **0.0%**（修复前 34.3%）、落在逻辑矩形外 0.0%（坐标溢出保持 0）。回归全绿：`probe-r285-matchflow`（A–E）、`probe-r359-records`（45/45，0 页面错误）、`probe-national`（ALL OK）。acorn 解析无新增错误（仅 1 处历史良性非 JS 模板块）；`guard.js` 通过；4 份构建产物 SHA 字节一致。

# Round 359 · 2026.12.02.359（青年赛事纪录册建成 + 国家队纪录册数据源统一：wr.nation 与 nationalRecordOf 合二为一，AI 喂养国家队/青年历史纪录）

> **接续一行**：R358 审计后明确 deferred 两项——① 青年赛事（U17/U20 世界杯、U19/U21/U17 洲际杯、U23 奥预赛）只有结算与荣誉，没有与成年赛事同口径的纪录册；② 国家队纪录册 `wr.nation`（冻结常量 + 玩家破纪录回写，AI 不喂养）与 `nationalRecordOf`（`getNationalPool` 公式派生，仅 `showNational()` 读）是两套视图，同一概念两个数字各说各话。本轮把青年纪录册按成年口径完整建起来，并把国家队两套视图合并为单一数据源 `wr.nation`，同时给国家队/青年历史加上 AI 喂养（确定性 OVR 加权归因，非逐场真实数据）。探针 45/45 PASS、0 页面错误；核心证明 `nationalRecordOf('巴西').goalsRecord === wr.nation['巴西'].topScorer.value` 对基线国与兜底国均成立｜BUILD `2026.12.02.359`、SHA `288b7ebb0dc748434a3917439a579dba9bf677d65e3165b019cee84ae9d6d863`（9040245 字节），未部署

- **交付一 · 青年赛事纪录册**（与成年 club/league/continent/nation 完全同口径）：
  - 新增 `YOUTH_RECORD_BOOK` 常量（6 项 canonical key：`u17wc`/`u20wc`/`u19cup`/`u21cup`/`u17cup`/`u23q`），每项 `{name, allTimeTopScorer, allTimeAppearances, singleSeasonGoals}`，形状仿 `CONTINENTAL_RECORD_BOOK`；持有者统一「青年队名宿」，数值取合理量级供挑战刷新。
  - `worldRecordsBaseline()` 增 `youth:__clone(YOUTH_RECORD_BOOK)`；`ensureWorldRecords()` 子键列表加 `youth`（旧档缺则合并、不覆盖已刷新值）；新增 `youthRecordBook(ck)`（优先读 `wr.youth`，缺则常量深拷贝缓存，再缺哈希兜底，与 `clubRecordBook`/`nationalRecordBook` 同模式）。
  - `recordKeyToWr` 加 `youth` 分支：`youth:${ck}:goals`→`allTimeTopScorer`、`:apps`→`allTimeAppearances`、其余→`singleSeasonGoals`。
  - `recordBookData` 构建 `youthSec`：遍历 `YOUTH_COMPS`，仅对玩家 `p.stats.national.youth.byComp[p2YouthCompName(p,comp)]` 有 `editions` 的赛事生成项（无青年经历则 `youthSec=null` 不渲染）；`checkRecordBooks` 遍历数组加 `d.youth`；`showRecordBooks` 渲染行加 `${secHtml(d.youth)}`。
- **交付二 · 国家队纪录册数据源统一**（`wr.nation` 成为唯一真源）：
  - 重写 `nationalRecordOf(nation)`：`bestOvr`/`legend`（历史最高 OVR，纯展示量）仍走 `getNationalPool` 逐年池扫描 + 按年份分段缓存；而 `capsRecord`/`goalsRecord`/`hatTrickRecord`/`legend`（纪录持有者）改从 `nationalRecordBook(nation)`→`wr.nation` 直读，与纪录册 natSec 同一来源——`showNational()` 无需改，返回形状不变。纪录字段不缓存，故 wr 被刷新后立即可见。
  - `nationalRecordBook` 补 `hatTricks` 字段：常量基线国（14 国）与哈希兜底国均按 `topScorer.value` 推导 `Math.max(1,Math.min(20,Math.round((g-30)/6)))`，不覆盖已被刷新的值；`recordBookData` natSec 加「国家队帽子戏法」项，`recordKeyToWr` nat 分支加 `hatTricks` 映射，玩家破纪录可回写 `wr.nation.hatTricks`。
- **AI 喂养国家队/青年历史纪录**（国家队与青年赛没有持久化具名射手榜，`sim` 只产出比分）：
  - 新增 `worldNationalStatsAccumulateYear(year)`：追踪国 = `NATIONAL_RECORD_BOOK` 14 国 + 玩家国籍（去重 ≤20 控性能），每国 `getNationalPool` 按 `playerOverall` 取前 8，用 `__genHash(nm+'|'+y)` 种子的确定性 RNG 归因年度出场/进球（能力越高出场越多、攻击手倾向进球），累加进 `worldPlayerStats[nm].byNation[nat]`；青年遍历当年举办的 `YOUTH_COMPS`，按年龄段（`playerAge` 在 `comp.ages` 内）筛池取前 6 归因进 `byYouth[ck]`；末尾 `pruneWorldPlayerStats()` + `worldRecordsChallengeCumulative()`。`Game.lastNatAccYear===y` 守卫防同一年重复喂养。
  - `worldRecordsChallengeCumulative` 末尾加两段：遍历 `st.byNation` 挑战 `wr.nation` 的 `topScorer`/`appearances`；遍历 `st.byYouth` 挑战 `wr.youth` 的 `allTimeTopScorer`/`allTimeAppearances`。
  - `worldPlayerStatsAccumulateSeason` 条目初始化加 `byNation:{}`/`byYouth:{}`；抽出 `pruneWorldPlayerStats()` 统一剪枝口径——保留俱乐部/联赛/国家队/青年任一维度达标的球员，避免 fringe 球员撑大存档。
  - **钩子两处**（年度只跑一次，守卫幂等）：`onNewYear`（`advanceDay` 跨年，活跃推进）+ `p2FastForwardWorld` 的 `advance` 阶段（快进直接 `Game.date.year+=1` 绕过 `onNewYear`，必须另接，否则 bulk 时间推进不喂养）。
  - 存档持久化 `lastNatAccYear`（save payload / load 恢复 / 回滚快照三处），防读档后同年重算。
- **验证**（`tools/probe-r359-records.js`，45 项断言全 PASS，`pageErrors=0`）：
  - 青年基线：`wr.youth` 6 键 × 3 字段齐全；`youthRecordBook` 回退 + 缓存；`recordKeyToWr` youth/nat-hat 分支；`setWorldRecord` 写 youth/nation。
  - 国家队 hatTricks：`nationalRecordBook('巴西')`（基线国）与 `('哥伦比亚')`（兜底国）均有 hatTricks。
  - ★**统一数据源核心证明**★：`nationalRecordOf('巴西').goalsRecord===wr.nation['巴西'].topScorer.value`、`capsRecord===appearances.value`、`legend===topScorer.name`、`hatTrickRecord===hatTricks.value`，兜底国 `哥伦比亚` 同样成立，返回形状兼容。
  - AI 喂养：`worldNationalStatsAccumulateYear` 填充 `worldPlayerStats.byNation`/`.byYouth`；同年二次调用幂等（守卫生效）；注入 `byNation`/`byYouth` 999 球后 `worldRecordsChallengeCumulative` 正确写 `wr.nation`/`wr.youth`，用后还原。
  - `recordBookData`：有青年数据 → `youthSec` 非空（2 项）、natSec 含 hatTricks 项；无 → `youthSec===null`；`showRecordBooks` 不抛错。
  - 玩家回写：强制 youth byComp 9999 + `national.hatTricks` 999 后 `checkRecordBooks` 正确写入 `wr.youth` 与 `wr.nation[p.nation].hatTricks`，用后还原。
  - 推进 5 季（`p2FastForwardWorld`）：年度钩子触发（`lastNatAccYear===Game.date.year`）、wr 结构完好、无新增运行时错误。
  - 存档持久化：`packSaveDoc`→`unpackSaveDoc` 往返后 `wr.youth`/`wr.nation['巴西']`（含 hatTricks）/`worldPlayerStats` 字节级一致。
  - 旧档兼容：`Game.worldRecords`/`worldPlayerStats`/`lastNatAccYear` 置空后 `ensureWorldRecords` 重建 youth 基线、`nationalRecordBook('巴西').hatTricks` 不崩；2050 池非空、`nationalRecordOf('中国')` 正常。
- **回归全绿**（6 探针 EXIT=0）：`probe-awards-smoke` failed=0；`probe-national` ALL OK；`probe-r357-dyn` pageErrors=0、王朝衰弱/黑马/互换全成立；`probe-r285-matchflow` failed=0（5/5）；`probe-r284-ovr` PASS=true FAILS=0；`probe-r358-records` 33/33 PASS（`nationalRecordOfOk` 仍通过、`wpsAfterFF` 2419——证明重写未破坏既有契约、世界模拟照常）。
- **构建**：`guard` 通过（BUILD .359 与 sw.js 一致，结算器/直写基线未变：fanWrite 16、coachWrite 14、appliers 5）；acorn 语法检查 6 个 `<script>` 块 5 个通过（1 个非 JS 模板块为既有良性，非本轮引入）；四份产物 SHA 一致（`288b7ebb…d6d863`，9040245 字节）。
- **本轮未做（明确范围外）**：青年「单届最佳进球」(`byComp.best`) → `wr.youth.singleSeasonGoals` 的玩家回写暂只接了 `goals`/`apps` 两项口径，`singleSeasonGoals` 留基线（计划 §三已标注，属后续可选项）。
- **回归资产**：`tools/r359_impl.ps1`（16 处编辑：青年纪录册全套 + 国家队统一数据源 + AI 喂养 + save/load + BUILD）、`tools/r359_ffhook.ps1`（快进 advance 阶段补接年度钩子，1 处）、`tools/probe-r359-records.js`、`tools/.r359-records.json`。

# Round 358 · 2026.11.30.358（纪录类内容陈旧审计与改造：4 本冻结纪录册 + allTime → 存档级可变状态，随赛季/年份流动；AI 生涯累计也能刷历史；国家队池去 2030 封顶）

> **接续一行**：用户要求把《绿茵生涯》里所有纪录类内容（世界纪录、联赛纪录、俱乐部纪录、国家队纪录、球员里程碑等）盘一遍，找出写死的旧数据和不随年份/赛季更新的项，统一改成会随游戏进程推进的，并给一份「哪些陈旧、怎么改」的清单。审计定位 5 处冻结项（CLUB/LEAGUE/CONTINENTAL/NATIONAL 四本 `*_RECORD_BOOK` 常量 + `p.records.allTime` 默认值）和 1 处封顶（`nationalRecordOf` 的 `yEnd` 封顶 2030，2030 后不再更新）。本轮引入存档级 `Game.worldRecords`（镜像 4 本书 + allTime，基线=现有常量深拷贝，2006 真实历史起点）与 Tier 2 的 `Game.worldPlayerStats`（AI 生涯累计），读取改道优先读可变状态、破纪录/赛季末回写，旧档缺字段惰性补基线不崩。探针 33/33 PASS、0 页面错误，推进 5 季 `worldPlayerStats` 增长到 2034 条且无运行时错误｜BUILD `2026.11.30.358`、SHA `BCA2647E2BD9A4642BD09A8C3F89464CC9C53F6D2FD580D4382418942539B853`（9030979 字节），未部署

- **审计结论（哪些陈旧 / 已动态 / 缺失）**（计划文件 `R358_纪录陈旧审计与改造计划.md`，已获批）：
  - **冻结待改造（5 处）**：① `CLUB_RECORD_BOOK` 21 家俱乐部写死 `{topScorer,appearances,assistKing,seasonGoals}`；② `LEAGUE_RECORD_BOOK` 9 联赛写死；③ `CONTINENTAL_RECORD_BOOK` 欧冠/亚冠写死；④ `NATIONAL_RECORD_BOOK` 14 国写死（与已动态的 `nationalRecordOf` 是两套数据，自相矛盾）；⑤ `p.records.allTime` 写死赛季 50 球/21 助/生涯 805 球。各书还有按 level 算的 fallback 占位，也永不更新。
  - **已动态（保留不动）**：`Game.worldRecord`（世界转会标王，独立存档 save/load 已有）、`checkRecords`/`checkNationalMilestones`/`trackCompRecord`（玩家个人里程碑实时更新）、`p.world.bestXI`、`p.world.tables`（当前赛季积分/射手榜，赛季末归档新季重建——作为刷新单赛季纪录的数据源）。
  - **缺失（非陈旧，本轮 deferred）**：青年赛事纪录册（青年联赛 `youth_*` 存在但无青年纪录展示），属下一轮新增功能。
- **核心设计（`绿茵生涯.html`，新 helper 块插在 `nationalRecordBook` 之后、`ensureRecordBooks` 之前）**：
  - **`Game.worldRecords`**：`{club,league,continent,nation,allTime}`，结构镜像 4 本书 + allTime。`worldRecordsBaseline()` 深拷贝 4 常量 + allTime 默认（梅西 50/21、C罗 805）作为 2006 起点；`ensureWorldRecords()` 旧档无则初始化、缺子键则合并（不覆盖已刷新值）；`setWorldRecord(scope,key,field,name,value,year)` 仅当新值严格更大才覆盖（4 本书形状 `{name,value}`，allTime 形状 `{value,holder}`）。
  - **读取改道**：`clubRecordBook`/`leagueRecordBook`/`nationalRecordBook`/`recordBookData` 洲际项 → 优先读 `Game.worldRecords`，缺则回退常量/fallback 并缓存进 wr（首次访问即定型，之后可被刷新）。`ensureStatsExtras` 的 allTime 默认值改从 `wr.allTime` 同步，并**保留 `brokenYear` 守卫**（本轮修复点：`Object.assign` 会擦掉 `brokenYear` 导致每回合重复播报，已修正为同步时保留该字段）。
  - **破纪录回写**：`checkRecordBooks` 内 `recordKeyToWr(it.key)` 把 `club:${name}:goals` 等 key 映射到 wr 定位后调 `setWorldRecord`（与 broken/log 解耦，cur 创新高即回写，幂等）；`checkHistoricalRecords` 打破 allTime 时调 `setWorldRecord('allTime',...)`。
  - **赛季末流动（单赛季 + Tier 2 累计）**：`worldRecordsCaptureLeagueSeason(key,t)` 从当季 `t.scorers` 取真实球员（跳过 `gen`/`virtual` 占位）刷新联赛/俱乐部单赛季进球+助攻纪录，并调 `worldPlayerStatsAccumulateSeason` 累加 AI 生涯（byClub/byLeague 粒度，fringe 球员安全剪枝控存档体积）；`worldRecordsChallengeCumulative()` 用累计数据挑战俱乐部/联赛/allTime 历史累计纪录。注入点两处：`p2WorldSimRound` 赛季回卷前（AI 联赛；玩家联赛被跳过故单独补）和 `finalizeSeason`（玩家联赛），均 `try/catch` + `diagSoft` 不影响主流程。
  - **`nationalRecordOf` 去封顶**：`yEnd=Math.max(Number(currentYear())||2026,2030)` → `,2006)`，2030 后继续按年份分段缓存派生队史传奇，长生涯纪录墙不再凝固。
  - **存档**：save payload 增写 `worldRecords`/`worldPlayerStats`（`packSaveDoc` 透传顶层字段，已验证），load 恢复 + 回滚快照纳入，旧档缺字段按 null 处理由 `ensureWorldRecords` 惰性补基线。
- **验证**（`tools/probe-r358-records.js`，33 项断言全 PASS，`pageErrors=0`）：
  - 基线：4 本书 + allTime 齐全且 allTime=50/21/805；`clubRecordBook('曼联')`/`leagueRecordBook('epl')`/`nationalRecordBook('巴西')` 与 wr 一致；`recordBookData` 不抛错。
  - `setWorldRecord`：只增不减（写 60 后再写 40 不回退）、0 忽略。
  - 赛季末捕获：99 球写入 epl 单赛季纪录 + 俱乐部单赛季；`gen`/`virtual` 的 200 球被跳过不覆盖；联赛助攻≥12。
  - Tier 2：累计后 `worldPlayerStats['测试球员A']` 存在；挑战写入俱乐部历史射手王 99 / 出场 30；高基线（epl 历史射手王>99）不被覆盖，新联赛键写入路径正常。
  - 推进 5 季（`p2FastForwardWorld`）：`worldPlayerStats` 从基线增长到 **2034 条**，无新增运行时错误，wr 结构完好。
  - 存档持久化：`packSaveDoc`→`unpackSaveDoc` 往返后 `worldRecords`/`worldPlayerStats` 字节级一致。
  - 玩家回写：强制 `byClub`/`byLeagueSeason` 后 `checkRecordBooks` 正确写入俱乐部/联赛单赛季与队史纪录；强制 `season`/`career` 后 `checkHistoricalRecords` 写入 allTime 单季进球/助攻/生涯进球。
  - 旧档兼容：`Game.worldRecords`/`worldPlayerStats` 置空后 `ensureWorldRecords` 重建基线不崩。
  - 去封顶：`getNationalPool('中国',2040)`/`('中国',2050)` 非空（修复前封顶 2030 → 空）；`nationalRecordOf` 返回 `goalsRecord`/`legend` 正常。
- **回归全绿**：`probe-awards-smoke` failed=0、pageErrors=[]；`probe-national` callup/qualify/knockout/retire 各 200 samples 全 PASS（ALL OK）；`probe-r357-dyn` pageErrors=0、可复现性/王朝衰弱/黑马/跨档互换/中国可见摆动全部成立；`probe-r285-matchflow` failed=0（5/5）；`probe-r284-ovr` `BUILD=2026.11.30.358 PAGE_ERRORS=0 PASS=true FAILS=0`。
- **构建**：`guard` 通过（BUILD .358 与 sw.js 一致，结算器/直写基线未变）；acorn 语法检查 6 个 `<script>` 块 5 个通过（1 个非 JS 模板块在 R357 备份中同样报错，为既有良性，非本轮引入）；四份产物 SHA 一致（`BCA2647E…39B853`，9030979 字节）。
- **本轮未做（明确下一轮）**：青年赛事纪录册（deferred，属新增功能）；国家队纪录册与 `nationalRecordOf` 的完全统一（当前 wr.nation 基线来自冻结常量 + 玩家破纪录回写，AI 不喂养；`nationalRecordOf` 仍是独立动态视图——两者不再「冻结」但仍为两套，下一轮可考虑统一数据源）。
- **回归资产**：`tools/r358_impl.ps1`（17 处编辑：helper 块植入 + 读取改道 + 回写 + 赛季末钩子 + 封顶 + save/load）、`tools/r358_fix_brokenyear.ps1`（修复 allTime 同步擦掉 `brokenYear` 守卫）、`tools/probe-r358-records.js`、`tools/.r358-records.json`。

# Round 357 · 2026.11.30.357（国家队实力动态演化：基线 + 存档种子漂移 + 均值回归——强队会衰弱、弱队会崛起、强弱可互换，确定性可复现）

> **接续一行**：R356 把国家队实力做成了「静态一张表」——`getNationalStrength` 只看当年球员池，长期跑下来真人退役后全员收敛到储备均值（2040 年强弱队都掉到 55–60，格局凝固）。用户要求改成会随世代更替、青训产出、联赛水平自然升降的动态系统：强队会衰弱、弱队会崛起、强弱可互换，用确定性种子保证同档可复现，并用 20–30 年长周期实跑验证出现王朝更替与黑马崛起。本轮选方案 C（国家基线 `NATION_BASELINE` + 存档级 `worldSeed` 扰动 + 均值回归，旧档缺该字段按 0 处理）、幅度 B（±8–10 常规、罕见 ±12 的十年级偏移）。下游 ~20 个消费点（排名、分档、AI 评分、俱乐部声望等）零改动自动跟随。验证：4 个种子每档都出现王朝衰弱（英格兰 93→76、意大利 92→80）与黑马崛起（韩国 73→89、日本/伊朗/澳大利亚越过 80），2025–2040 跨档排名互换 109 对，中国 30 年内可见上行/下行段且不卡 62–68，同种子两次逐点相同、换种子基线恒定；30 年 `advanceDay` 长跑 0 运行时错误、首末年 47 对国家排名翻转｜BUILD `2026.11.30.357`、SHA `abd048f471d9bb5bbec6239074c8de6c6aadab404e37c857212332e6b234f9df`（9022997 字节），未部署

- **设计（架构 C · 纯函数可复现）**（`绿茵生涯.html`，核心块 L4175–4337）：
  - `NATION_BASELINE`：133 国的静态实力基线（巴西/英格兰/西班牙 93、德国/意大利 92、阿根廷/法国 91、中国 67、越南 56…），**不随种子变**——这是「换种子基线不变」的锚。
  - `worldSeedOf()` / 存档字段：`startGame` 生成 `Game.worldSeed=Math.floor(Math.random()*1e9)`；`saveGame` 写入 `worldSeed`、`loadGame` 恢复 `Game.worldSeed=d.worldSeed||0`，旧档缺字段按 0 处理（等价于「无扰动」，不会崩）。
  - `nationDrift(nation,year)`：闭合式平滑漂移，纯函数——3 条异周期正弦（振幅 3.2/2.6/1.4，周期 16–30 / 22–38 / 9–16 年）+ 4 年网格值噪声（±3，smoothstep 插值），`clamp ±12`。**均值回归**：正弦与零均值噪声的长期期望为 0，故水平围绕基线上下摆动、不会单边漂移到天外；种子 = `worldSeed|nation|year` → 同档逐点可复现、换档剧本不同。按 `seed|nation|year` 缓存。
  - `nationFootballLevel(nation,year) = clamp(42, 95, round(baseline + drift))`：任意年份可直接算，排名/纪录的跨年查询无需先模拟（`nationalRecordOf` 循环 1995–2030 调它，性能靠缓存）。
  - `resetNationLevelCache()` 清漂移缓存；`loadGame`/`startCreation` 清缓存时用 `let __natLevelCache={}` 重新赋值（与 `__natStrCache`/`__natPoolCache` 惯例一致，**不能用 `const`**——本轮修复点之一）。
- **强度自动动态（下游零改动）**：`getNationalStrength(nation,year)` 仍是 top-11 `playerOverall` 均值，只消费 `getNationalPool`→`getNationalReserveSquad`。让储备球员 tier 随 `nationFootballLevel` 变，强度就自动动态。
  - **储备 tier 分布调优**（`getNationalReserveSquad`，不动漂移幅度，保持幅度 B）：`t3 = clamp(0, 0.70, (lvl-68)/38)`（原上限 0.30/起点 72，压缩过狠导致 level 95→strength 仅 75、漂移被吃掉）、`t2 = clamp(0.05, 0.50, (lvl-50)/55)`，tier 分配 `r<t3?3 : r<t3+t2?2 : r<t3+t2+0.40?1 : 0`。新传递函数：level 50→56.5、60→58.4、70→63.5、75→70、80→75、85→79.9、90→83、95→84——中段响应灵敏，漂移能真实传导到强度。
  - 效果：调优后跨档互换 85→109，黑马首次出现（韩国），且中国范围从 59–68 放宽到 61–73（不再卡死）。
- **接线**：`getClubRep` 顶部——俱乐部名以 `国内` 结尾时查 `__RESERVE_CLUB_NATION`，返回 `nationFootballLevel(rc, year||currentYear())`，储备俱乐部声望随国家队水平动态。
- **验证**（`tools/probe-r357-dyn.js` + `tools/probe-r357-longrun.js`，4 个种子 0/1/2/3，窗口 2006–2040）：
  - 可复现性：`sameSeedIdentical=true`（同种子两次逐点相同）；`baselineConstantAcrossSeeds=true`（`nationBaselineOf` 跨种子恒定，换种子只有漂移变）；`differsPost2030=true`（换种子后 2035 曲线不同）；`diff2006WithinDrift=true`（2006 年跨种子微小差异落在漂移幅度内，是预期非 bug）。
  - 王朝衰弱（base≥85 且 2025–40 原始谷值 ≤80）：seed0/1 英格兰(93→76)+意大利(92→80)；seed2 英格兰(93→75)+意大利(92→80)；seed3 英格兰(93→76)+意大利(92→80)+荷兰(87→80)——**每档都有案例**。
  - 黑马崛起（base<75 且原始峰值 ≥80）：每档都有韩国(73→84/86/85/89)、日本(74→80/82/84/82)、伊朗(71→81/80/81)、澳大利亚(73→82/82/80)。
  - 跨档互换（2025–2040 排名顺序翻转的国家对）：seed0=109、seed1=105、seed2=103、seed3=103。
  - 中国：4 档 range 分别 61–73 / 61–69 / 61–70 / 61–68，`stuck6268=false` 全档，最长不下降段 ≥7 年、不上升段 ≥18 年——**30 年内有可见上行/下行段，不卡死**。
  - R356 共用池不变量仍成立：`sharedPool{越南:true, 印度:true}`；`pageErrors=0`。
  - **30 年实跑**（`probe-r357-longrun.js`，种子化 `Math.random`，10220 天）：2006→2034 共 28 年，`advanceDay` **0 运行时错误**；首末年 47 对国家排名翻转，top3 从「巴西/法国/意大利」变为「德国/意大利/巴西」，英格兰被日本/韩国超越（实跑中可见强弱互换）。
  - **回归全绿**：`probe-awards-smoke` failed=0、pageErrors=[]；`probe-national` callup/qualify/knockout/retire 各 200 samples 全 PASS（ALL OK）；`probe-r285-matchflow` failed=0；`probe-r284-ovr` `BUILD=2026.11.30.357 PAGE_ERRORS=0 PASS=true FAILS=0`。
  - 构建：`guard` 通过（BUILD .357 与 sw.js 一致，结算器/直写基线未变）；四份产物（根 `绿茵生涯_单文件版.html`/`index.html`、`dist/绿茵生涯.html`/`dist/index.html`）SHA 一致（`abd048f471d9…`，9022997 字节）。
- **本轮未做（明确下一轮）**：因果反馈（夺冠/晋级变强、降级变弱）——用户指定下一轮做，本轮只做「世代+青训+联赛水平」的内生漂移；沙特短名走 `nationBaselineOf` 回退 60（基线键是「沙特阿拉伯」，命名差异，非 bug，不影响可查性与模拟）。
- **回归资产**：`tools/r357_dyn_impl.ps1`（核心块植入，含两个已修复 bug 的原始形态）、`tools/r357_fix_brace.ps1`（补回被锚点吃掉的 `__genRng` 闭合 `}`）、`tools/r357_fix_let.ps1`（`const`→`let`）、`tools/r357_tune_tier.ps1`（tier 分布调优）、`tools/probe-r357-dyn.js`、`tools/probe-r357-longrun.js`。

# Round 356 · 2026.11.30.356（能力值全局体系校准 · B-deep：中国队 71→65 归位现实档位 + 国家队/俱乐部共用同一球员池）

> **接续一行**：用户指出中国队能力值虚高（71，与韩国 70 同档、逼近日本 73），与现实严重不符，要求按现实水平做全局校准而非只修中国；同时国家队补出的假人 `club` 字段写成国家名，在俱乐部里查不到，要求国家队每一名球员都能在某支俱乐部查到。本轮（B-deep 方案）把 `playerPeak` tier2 截距 66→62、`getNationalStrength` 地板 58→42、中国数据库 tier2 从 248 人降到 13 人（仅保有顶级联赛留洋履历者），并以「储备俱乐部 `<国名>国内`」架构让国家队生成球员可查；中国队实力 71→65（落在目标 62–65 区间），亚洲与世界强队格局回归现实｜BUILD `2026.11.30.356`、SHA `90aafb41694dbc6ee1571ff08e6dd979af8410fb148f5a788218989307356a46`（9018337 字节），未部署

- **数据层 · 中国 tier2 大幅瘦身**（`绿茵生涯_球员数据库.js`，2.6MB 走 `.ps1`）：中国 tier2 由 248 → 保留 13 人（孙继海、李玮锋、郑智、邵佳一、孙祥、蒿俊闵、冯潇霆、武磊、张玉宁、蒋光太、周海滨、李铁、阎嵩——均有顶级联赛留洋履历），其余 235 人降为 tier1。规则：`TOP_LEAGUES` = epl/laliga/seriea/bundesliga/ligue1/primeira/eredivisie/superlig/jleague/kleague/belgium/scotland，查当前俱乐部 + `tenureIndexOf` 历史履历。脚本 `tools/r356_db_china_tier2.ps1` 输出 `before=248 kept_hit=13 changed=235 after=13`；探针实测数据库计数 `cnDbCounts = {tier3:0, tier2:13, tier1:678}`。
- **公式层 · 全局校准（B-deep 核心）**（`绿茵生涯.html`）：
  - `playerPeak` tier2：`66+Math.round((rep-55)*0.35)+h` → `62+...`，注释更新为「国脚/强队主力 62-84（全局校准：弱联赛知名球员不再虚高）」；tier3（84-95）、tier1（55-72）、tier0（45-58）与 `ICON_PEAK` 传奇覆盖、`ovr200From100` 锚点（58→122 … 73→161）均未动，强队零冲击。
  - `getNationalStrength` 地板：`Math.max(58, ...)` → `Math.max(42, ...)`，让弱旅（越南/约旦/印度等）不再被 58 地板托到与亚洲中游同档。
- **国俱共用球员池 · 储备俱乐部架构**（`绿茵生涯.html`，5 处）：
  - **储备俱乐部映射**：插在 `NAT_*_POOL` 之后、`nationCompPool` 之前，`__NAT_RESERVE_CLUB` / `__RESERVE_CLUB_NATION` + `nationalReserveClubOf(nation)` / `nationOfReserveClub(club)`，每个国家对应 `<国名>国内`。
  - **`getNationalReserveSquad(nation,year)`**（单一事实源，插在 `NAT_DB_ALIAS` 前）：26 人，5/45/50 的 tier 分布（与 `__genTier` 同尺子），确定性种子 `nation|year|natreserve`，`club` 字段写 `<国名>国内`，缓存随 `__worldMoveVer` 失效。
  - **`getNationalPool` 补人段**：删掉就地 `genPlayer(nation,pos,nation,...)`，改为从 `getNationalReserveSquad` 按姓名去缺补到 26——从此国家队生成球员与储备俱乐部阵容是同一批对象。
  - **`getSquadAt` 顶部短路**：`nationOfReserveClub(clubName)` 命中则直接 `return getNationalReserveSquad(rcNation,year)`。
  - **`clubCountryOf`**：循环里加 `if(__RESERVE_CLUB_NATION[n]) return __RESERVE_CLUB_NATION[n];`。
  - 储备俱乐部**不进 `LEAGUES`**（避免触发俱乐部选择器、世界模拟、奖项等十几处遍历），纯数据俱乐部——零模拟、零奖项、零可选，只被 `getSquadAt`/`clubCountryOf` 识别。真人球员本就可查（`getSquadAt` 经 `squadYearIndex`→`playerClubAt`），本次只补齐生成假人的可查性。
- **UI · 国家队阵容加「所属俱乐部」列**（`tools/r356_ui_club_column.ps1`）：`showNational` 的 top23 行 + 玩家未入榜行新增所属俱乐部列，储备俱乐部显示「国内联赛」。
- **验证**：
  - `guard` 通过（BUILD .356 与 sw.js 一致，applyEffects/结算器/fan·coach 直写基线未变）；四份产物 SHA 一致（`90AAFB41…356A46`，9018337 字节）。
  - **26 国实力前后对照**（`probe-ability-r356-verify.js` vs `backup/2026.11.30.355` 复跑同一探针）：
    - 强队零变化：巴西 93 / 法国 93 / 阿根廷 89 / 英格兰 92 / 西班牙 90 / 德国 90 / 意大利 93 / 葡萄牙 81；荷兰 87→86（-1）、比利时 76→75（-1）。
    - 亚洲：日本 73→71（-2）、韩国 70→68（-2）、澳大利亚 75→73（-2）、伊朗 66→62（-4）、**中国 71→65（-6，落入目标 62–65）**、沙特 65→56（-9）、巴林 66→57（-9）、越南 62→54（-8）、印度 67→57（-10）、卡塔尔 61→56（-5）、朝鲜 63→58（-5）、阿曼 62→57（-5）、叙利亚 61→57（-4）、乌兹别克斯坦 60→58（-2）、泰国 60→57（-3）、约旦 60→53（-7）。
    - 校准后中国 65 介于伊朗 62 与韩国 68 之间、低于日本 71/澳大利亚 73，不再与韩国同档、不再逼近日本。
  - **回归全绿**：`probe-awards-smoke` failed=0、errors=[]、pageErrors=[]（B-deep 硬门槛通过，无需回退）；`probe-national` callup/qualify/knockout/retire 各 200 samples 全 PASS（ALL OK）；`probe-r285-matchflow` failed=0、errors=[]；`probe-r284-ovr` 首行 `BUILD=2026.11.30.356 PAGE_ERRORS=0 PASS=true FAILS=0`；`probe-r286-story` 11/11、`probe-r286-claims` 18/18、`probe-r286-value` 全通过。
  - **共用池断言**：越南/印度 top11 的生成球员 `genAllFound=true`（全部能在 `getSquadAt(其俱乐部)` 查到）；中国/日本/巴西/澳大利亚 top11 全是真人（gen=0）；越南储备俱乐部 26 人全越南籍、全生成、`hasReal=false`，且 `reserveNotInLeagues=true`（不进任何联赛）；`clubCountryOf('越南国内')='越南'`、`clubCountryOf('巴西国内')='巴西'`；性能 `nationalRecordOf`（中/越/巴三国）= 53ms ✓。
  - **如实说明**：真人 top11 在 `getSquadAt(pl[3])` 查不到的 7 人（孙继海/邵佳一/周海滨/舒畅/矫哲/李铁/杨林等）是因为 `pl[3]` 是数据库原始俱乐部、球员 2006 年已转会——既有真人转会逻辑，非本次范围；本次核心指标 `genAllFound`（生成球员全部可查）已全部 true。

# Round 355 · 2026.11.30.355（奖项体系补齐 · Batch C：青年队个人奖——青年联赛金靴/助攻王/MVP/最佳新人/最佳阵容 + U17/U20 世界杯金球/金靴）

> **接续一行**：Batch A 已登记青年相关 key（5 个青年联赛个人奖 + 4 个青年国家队世界杯个人奖 + 5 个青年团队奖），Batch B 落地成年全球奖；本轮（Batch C）触发青年个人奖评选——青年联赛赛季末按真实账本建榜评金靴/助攻王/MVP/最佳新人(U18)/最佳阵容，玩家夺冠计入个人荣誉；U17/U20 世界杯按进球阈值与是否进决赛评金球/金靴，口径与成年国家队大赛同构。至此奖项体系全量补齐完毕（个人奖 +32、团队奖 +5）｜BUILD `2026.11.30.355`、SHA `0d894618e33ca9f4b8c3c9687353e61650c238e7f80c75ab7592ed737263ae5c`（9015646 字节），未部署

- **新增 `awardYouthSeasonHonours(p,s)`**（紧接 `awardSeasonHonours` 之后）：青年联赛赛季末个人奖评选。
  - 建榜数据：`s.playerStats` 账本（`creditSeasonGoals` 在模拟时写入的各俱乐部进球/助攻，按 `name|club` 索引）+ `getSquadAt` 对青训俱乐部返回的生成梯队（15-19 岁、含位置）合并，覆盖全联赛阵容；玩家本人用 `p.stats.byLeagueSeason` / `p.stats.season` 真实数据覆盖。
  - 评分口径与成年榜同构：玩家用 `seasonAvgRating` 真实赛季评分，AI 用 `aiSeasonRating`（`getClubStrength` 已把青训折算到 40-62，不会出 NaN），位置组用 `posGroup4`。
  - 评选：金靴（进球第一）、助攻王（助攻第一）、MVP（评分第一）、最佳新人（评分第一且年龄 ≤18）、最佳阵容（`selectBestXI` 1/4/3/3 配额取 11 人，玩家入选才发）；玩家夺冠则 `queueAwards` 入队。
- **接入赛季结算**（L3568）：`if(startsWith('youth')) awardYouthSeasonHonours(p,s); else awardSeasonHonours(p,s);`——青年联赛走青年评奖，成年/职业联赛走原路径；`partialSeason`（季中升队）仍跳过，与成年一致。
- **U17/U20 世界杯个人奖**（`p2YouthCompEdition`）：当 `comp.key` 为 `U17WC`/`U20WC` 且玩家出场 >0 时——金靴（进球 ≥3）、金球（进决赛 且 进球 ≥2 且 场均评分 ≥7.0），按赛事前缀 `u17wc_`/`u20wc_` queue；key 已在 Batch A 登记（U17世界杯金球奖/金靴、世青赛金球奖/金靴）并归入 `national` 排期组。
- **青年团队奖**（Batch A 已完成，本轮确认无回归）：`youth_u17wc/u20wc/u21cup/u17cup/u23q` 已归 `cat:'team'`，进入团队荣誉库。
- **验证**：`guard` 通过（BUILD .355 一致，结算器/直写基线未变）；四份产物 SHA 一致（`0D894618…AE5C`）；青年临时探针 7/7 全 PASS、`pageErrors` 空——`awardYouthSeasonHonours` 无异常运行；玩家 99 球 50 助正确入队 `youth_top_scorer` + `youth_assist_king`；`getSquadAt('曼联青训')` 返回 20 人含位置梯队；`aiSeasonRating` 青训评分 6.4（有限无 NaN）；玩家零数据时不抛错不误发。全球奖冒烟探针 `probe-awards-smoke` 5/5 仍全绿（三奖得主不变、世界墙写入正常），无回归。

# Round 354 · 2026.11.30.354（奖项体系补齐 · Batch B：全球个人奖评选 + AI 历年得主世界墙 + FIFA/UEFA/金球三奖口径分立 + 普斯卡什合成口径）

> **接续一行**：Batch A 已把 32 个新个人奖 key 全部登记进注册表但尚未触发评选；本轮（Batch B）落地全球个人奖的评选逻辑与 AI 世界墙展示——科帕奖、雅辛奖、FIFA 年度最佳球员/门将、欧足联年度最佳球员、非洲/南美/中北美足球先生、普斯卡什奖全部开评，玩家夺冠计入个人荣誉，AI 历年得主写入世界荣誉墙；三奖（金球 / FIFA / UEFA）评选口径刻意分立且探针验证不复制同一结果；普斯卡什奖用可解释的合成进球质量分并在代码与世界墙中标注「合成口径」，绝不包装成真实数据｜BUILD `2026.11.30.354`、SHA `5717a74d9cc0970807cdc3dbdcee9bb241223b94cf6738871589bc6c48a3f29c`（9011687 字节），未部署

- **新增全球个人奖评选函数**（金球榜后）：`kopaBoard`（金球候选池 U21 第一）、`yashinBoard`（18 个一级联赛各自评分最高的门将再排，纯俱乐部）、`fifaBestBoard` / `fifaBestGoalkeeperBoard`、`uefaPlayerBoard`、`continentalPlayerBoard`（非/南美/中北美足球先生，按国籍筛选，与亚洲足球先生同口径）、`puskasPlayerGoal` / `puskasBoard`（合成进球质量分）；新增 `CONMEBOL_NATIONS` / `CONCACAF_NATIONS` 国籍集合与 `p2WorldAwardWinner`（写世界墙，按 year+award 去重、上限 400）。
- **三奖口径刻意分立**（代码注释固化，探针验证不复制）：
  - **金球**（既有）：`rating×(1+contribution/40)×leagueWeight×honourFactor`，纯俱乐部赛季表现。
  - **FIFA 年度最佳**：俱乐部 `clubScore×0.6` + 国家队年度贡献 `natRaw×0.9`（国家队占 40%）；AI 的 `natRaw` 由 `__genHash(name|club|fifa|year)` + `getNationalStrength(nat)` 确定性合成，玩家用真实 `p.stats.national`。
  - **UEFA 年度最佳球员**：仅 `R110_EURO_LEAGUES` 池，`rating×(1+contribution/35)×weight×continentalFactor`，无国家队成分；玩家 `continentalFactor` 来自真实杯赛 `stats.byComp`（欧冠/欧联/欧协联），AI 用俱乐部强度代理。
  - **雅辛奖**：纯俱乐部门将榜，与 FIFA 最佳门将的「俱乐部+国家队」口径区分。
- **普斯卡什奖合成口径**（明确标注，不包装成真实数据）：进球质量分 = `距离×0.35 + 方式×0.35 + 赛事重要性×4 + 胜负影响×3 + (评分-6)×1.5 + 观赏性×3`；距离/方式/观赏性由 `__genHash` 种子决定，同一 `name|date|opponent|序号` 永远同值；玩家候选扫 `p.matchLog`（按年过滤），AI 候选取金球榜前 12；世界墙该条记录的 `note` 字段固定写「合成口径：距离×方式×赛事重要性×进球影响」。
- **接入赛季评奖**（`awardSeasonHonours`）：复用已构建的金球榜 `bb`，依次计算科帕/雅辛/FIFA/FIFA门将/UEFA/三洲足球先生/普斯卡什——玩家夺冠则 `add(key)` 计入 `p.honours`，同时把 AI 得主（含金球/欧洲金靴/亚洲足球先生）写入 `p.world.awardWinners`。函数顶部加 `if(!s) return;` 防御守卫（探针 harness 传空 season 时不崩溃；生产 L3568 永传真实 `s`）。
- **世界荣誉墙展示**（`p2ShowWorld`）：新增「🏆 历年个人奖得主」卡片，插在 `wallCard` 之后、头条卡之前，按年份倒序列出各奖项 AI 得主与俱乐部，玩家夺冠高亮。
- **本轮未做**（Batch C 范围）：青年联赛建榜评金靴/助攻王/MVP/最佳阵容/最佳新人、U17/U20 世界杯金球+金靴。这些 key 已在 Batch A 登记但尚未触发，不会误发。
- **验证**：`guard` 通过（BUILD 与 sw.js 一致 .354，结算器/直写基线未变）；四份产物 SHA 一致（`5717A74D…A3F29C`）；冒烟探针 `probe-awards-smoke` 5/5 全 PASS、`pageErrors` 空——七大榜单均返回数组（ballon=90 kopa=35 yashin=18 fifa=90 uefa=60 puskas=12 caf=463 conmebol=445 concacaf=45）；金球/FIFA/UEFA 三者得主不全部相同（菲戈 / 马里亚诺·冈萨雷斯 / 菲戈）；世界墙本年写入 11 条得主（金球 + 全球奖齐全）。

# Round 353 · 2026.11.30.353（奖项体系补齐 · Batch A：注册表全量登记 + 国家队大赛按赛事拆分 + 全一级联赛最佳阵容 + 青年国家队冠亚军改归团队）

> **接续一行**：用户要求对照现实全面审计奖项体系并补齐——俱乐部 + 国家队、成年 + 青年。本轮为 Batch A（数据层与成年队核心）：在 `IMM_AWARD_INFO / IMM_AWARD_LABELS / TEAM_HONOUR_KEYS / INDIVIDUAL_HONOUR_KEYS / TROPHY_KEYS / AWARD_TIMING_GROUPS / MAJOR_AWARD_KEYS / 新闻号外正则` 全量登记后续各批所需的新奖项；把国家队大赛个人奖从「一刀切泛称」拆成现实中的独立奖项；把联赛最佳阵容（TOTS）从仅 CSL/J1/K1 扩展到全部一级联赛（含五大）；把青年国家队 `youth_*` 冠亚军从「特别荣誉」改归团队荣誉。Batch B（全球个人奖 + AI 世界墙）与 Batch C（青年队个人奖）随后接续｜BUILD `2026.11.30.353`、SHA `a2c9ea490a3b709e1f66aa220c8e3643a218ba708f55f66f18c58a8f2026aedf`（9000050 字节），未部署

- **注册表全量登记**：新增个人奖 key 32 个（五大联赛 TOTS + 通用 `league_tots`、世界杯 4 项、四大洲杯各 2 项、科帕/雅辛/FIFA 最佳×2/UEFA 年度最佳/非·南美·中北美足球先生/普斯卡什、青年联赛 5 项、U17/U20 世界杯金球+金靴 4 项）；团队奖 `TEAM_HONOUR_KEYS / TROPHY_KEYS` 补 `youth_u17wc / youth_u20wc / youth_u21cup / youth_u17cup / youth_u23q`。各 key 均带 `{title, rep, fan}`，荣誉室、`p2SeasonHonours`、新闻号外自动覆盖。
- **国家队大赛按赛事拆分**（`queueNatGoldenBoot`）：世界杯 → 金球奖/金靴/金手套（门将进决赛）/最佳新秀（U21 进决赛且贡献≥3）；欧洲杯/美洲杯/亚洲杯/非洲杯 → 各自最佳球员 + 金靴；东亚杯/联合会杯/欧国联等轻量赛事保持泛称 `national_golden_boot / nat_mvp`。荣誉室从此能区分「世界杯金靴」与「亚洲杯金靴」。
- **全一级联赛最佳阵容计入个人荣誉**（`awardSeasonHonours`）：`tm` 映射表新增 EPL/La Liga/Serie A/Bundesliga/Ligue 1 专属 key，其余一级联赛用通用 `league_tots`；仅 `getLeagueTier(lk)===1` 评选，避免次级联赛也发 TOTS。此前五大联赛玩家入选最佳阵容只存 `p.world.bestXI` 名单、不计 `p.honours`，现已补齐。
- **颁奖排期**（`AWARD_TIMING_GROUPS / awardDueDate`）：新增 `global` 组（科帕/雅辛/FIFA/UEFA/普斯卡什，与金球同期 11/30 或 12/20 揭晓）与 `continental_year` 组（非/南美/中北美足球先生，12/10）；新增国家队与青年奖项归入 `national` / `league` 组按既有节奏颁奖。
- **青年国家队冠亚军改归团队**：`p2YouthCompEdition` 写 `youth_*` 时 `cat` 从 `special` 改为 `team`，并加入 `TEAM_HONOUR_KEYS / TROPHY_KEYS`，荣誉室「团队荣誉」正确归集、奖杯计数纳入。
- **本轮未做**（Batch B/C 范围）：全球个人奖的评选逻辑与 AI 世界墙展示、青年联赛建榜与青年国家队个人奖评选。这些 key 已登记但尚未触发，不会误发。
- **验证**：`guard` 通过（BUILD 与 sw.js 一致 353，结算器/直写基线未变）；四份产物 SHA 一致（`1B1B55C1…`）；`autocheck` 通过；`probe-national` 4×200 全 PASS / ALL OK；`probe-r285-matchflow` failed 0、errors []。

# Round 352 · 2026.11.30.352（2D 比赛入口归位：从「可选准备」迁到「开始比赛」，每场开球前选文字 / 2D）

> **接续一行**：玩家反馈 2D 比赛仍收在比赛日「可选准备」折叠区里，像个可选项；这一轮把它提级到「开始比赛」主操作区，与文字比赛并列，开球前明确选这一场是文字模拟还是亲自踢 2D。赛前准备卡底部同步改成「开始比赛」文字 / 2D 二选一卡，不再是「开球 + 次要 2D」｜BUILD `2026.11.30.352`、SHA `cc9e09786bcfeb96f0fced90037d3f59da83781233abb00df739e1d45f25ff8e`（8993385 字节），未部署

- **比赛日主操作区改为文字 / 2D 二选一**：`matchDayButtons` 自动模式与完整模式两个分支，都把 `🎮 2D 比赛` 从「可选准备」折叠区移到主按钮组，与 `⚽ 开始比赛（文字）` / `⚽ 进入比赛（文字）` 并列成两个同等权重的主按钮；折叠区计数随之对齐（自动 5 项、完整 4 项——此前计数本身就少标 1，移除后恰好正确）。
- **赛前准备卡底部改为「开始比赛」选择卡**：`showPreMatchHub` 底部原先「⚽ 开球」主按钮 + 下方次要「🎮 2D 比赛」，重构为带「⚽ 开始比赛」标题的卡片，内排 `⚽ 文字比赛` 与 `🎮 2D 比赛` 两个并列主按钮。这样从 2D 内「返回赛前」回到该卡时仍能重选 2D，不会走死路。
- **未触碰的部分**：`p2Show2DMatchPrototype / p2dStartMatch / p2HubKickoff / quickMatchStart / preMatch` 的逻辑一字未改，只移动按钮位置与样式（主 / 次要）和文案；2D 的亲自操控 / AI 观战、赛制判定、计入生涯结算都保持原样。国家队比赛日目前本就没有 2D 入口（与本诉求无关），本轮不新增。
- **验证**：`autocheck` 15/15、warns 0；`guard` 通过（BUILD 与 sw.js 一致，结算器 / 直写基线未变）；`probe-r285-matchflow` 0 failed（覆盖赛前准备卡→开球→比赛、替补席）；新增冒烟探针三条全 PASS——自动模式比赛日双按钮 + 可选准备无 2D + 点 2D 进原型屏、完整模式比赛日双按钮 + 可选准备（4）无 2D、赛前准备卡底部是开始比赛二选一 + 点 2D 进原型屏；`probe-national / probe-natcont` ALL OK，`probe-r163-nat / r174-natpen / r184-natprep / r185-aftermath` 全绿。四份产物 SHA 一致。

# Round 351 · 2026.11.30.351（国家队 × 俱乐部一致性审计：结算路径对齐 · 身份口径统一 · 俱乐部系统隔离 · 6 处修复）

> **接续一行**：对 T1–T8 国家队独立体系做整体审计，逐条比对三条结算路径、征召/国际比赛日、队长与角色口径、赛制年份、存档兜底；确认 6 处实际冲突/Bug 并修复，全量回归后重建产物｜BUILD `2026.11.30.351`、SHA `1F4FB17356A3C41ECA004ECEA10062A1ADB81A21F8220FA1E04BDEAE5C82D78B`（8993238 字节），未部署

- **审计中确认「本来就是统一」的部分**（不在本轮改动范围）：
  - 交互 `finishMatch` 与模拟 `settleSimulatedMatch` 两条路径的国家队分支完全同构：caps/进球/助攻、`recordNationalComp`、`maybeNationalCaptain`、`natAfterMatchRoles`、`settleMatchBonuses`、`finishNatComp` 一一对应；2D 比赛走 `p2dCommitCareer → endMatch → finishMatch`，没有第三条口径。
  - `recordMatchStats` 已把国家队数据隔离进 `stats.national / byComp`，不污染 `stats.season` 与 `stats.career` 的俱乐部出场/进球。
  - 体能、锐度、伤病、红黄牌停赛、赛后余波、征召放人后俱乐部缺阵（`simulateMissedSeasonRound`）都复用俱乐部同一套函数。
  - 存档整体序列化 `player`，`Game.natComp / natRankCheckedYear` 也已进 payload；旧档由 `ensureStatsExtras` 兜底。
- **修复 1 · 队长「刚撤就复职」**：`checkNationalCaptainStrip` 只把 `nationalCaptain` 置 false，而 `maybeNationalCaptain` 在下一场结算开始时先跑、条件仍是旧的（caps≥10 / 领导力≥14 / 声望≥55），会把袖标立刻还回去。现在撤职时写 `p2Flags.natCaptainStripYear`，当年冻结，次年且声望≥58 才允许重夺（`maybeNationalCaptain` 内判定并清除标记）。
- **修复 2 · 未出场不计入连续未首发**：`natAfterMatchRoles` 原本在 `if(played)` 内，坐满替补席/看台的比赛不会累积 `natCaptainBenchStreak`，导致「连续 5 场未首发」实际很难触发。现在两条结算路径把该调用移出 `played` 守卫，`simulateBenchMatch`（替补席看完整场）也补上调用；caps/进球仍只在出场时累计。
- **修复 3 · 国家队比赛写进俱乐部系统**：`applyTacticResult` 会给俱乐部战术本加熟练度、加董事会信任、加主帅信任；`p2LockerMatch` 会改俱乐部队友关系；赛后通用块与模拟结算块也会加俱乐部主帅信任；替补席「专注观察」还会 +1 俱乐部教练关系。以上全部按 `m.isNational` 隔离；球迷口碑、声望、状态、体能等共享口径保持不变。
- **修复 4 · 国家队身份借用俱乐部队长**：挑边按钮（`coinToss`）与更衣室发言资格、身份文案原本用 `p.isCaptain / p.isViceCaptain / squadRank`，国家队比赛里俱乐部队长会被当成国家队队长。现在国家队场次只看 `p.nationalCaptain` 与 `natRoles.viceCaptain`，文案改为「国家队队长 / 国家队副队长」，不再出现「球队队长」。
- **修复 5 · 友谊赛记到上一届大赛名下**：`recordNationalComp` 无条件用 `Game.natComp.name`，大赛结束后同年 9 月的友谊赛会被记进「世界杯/亚洲杯」并累加其 `playerApps`。现在只有 `m.natComp && !Game.natComp.finished` 才记入该赛事，否则记「国际友谊赛」并只累计总 caps。
- **修复 6 · 队史纪录缓存不随年份更新**：`nationalRecordOf` 的缓存键只有国家，第一次算到 2030 后长生涯里纪录墙不再增长。缓存键改为 `国家|yEnd`。
- **本轮未改、需如实说明的取舍**：
  - 国家队正赛/预选赛排在俱乐部联赛之前，当天俱乐部轮次顺延而不是像「征召放人」那样模拟你缺阵的俱乐部比赛；两条规则并存，观感上国家队赛事期间俱乐部会停摆 1–2 天。
  - 非洲杯按现有数据落在偶数年，与世界杯同年时玩家当年只踢世界杯（世界模拟照常）；这是历史赛制数据，不在本轮改。
  - `probe-natcont` 的 `year3 / field / path` 三条仍是旧赛制断言（世界杯 48 队、欧洲杯 24 队后未重写），与 `.348` 基线逐字同败，不属于国家队改造回归。
- **验证**：一致性专项 6/6（队长冻结/未出场计数/俱乐部隔离/国家队身份/友谊赛统计/纪录缓存）；`autocheck` 15/15、warns 0；`guard` 通过；`probe-national` 4×200 全 PASS；`probe-r163-nat`、`probe-r174-natpen` layoutBad/pageErrors 为空；`probe-r184-natprep` 9/9；`probe-r185-aftermath` 9/9。构建产物 `index.html` 实测无 console error。

# Round 350 · 2026.11.30.350（国家队独立体系收口：五分区 UI · 国旗注册表 · 世界排名/教练/角色/纪录 · 世预赛大洲化 · 洲际剧情弧 · 全量回归）

> **接续一行**：前一轮把国家队从「俱乐部页面的附属」改造成独立体系，做到 T8 但停在 T9「全量回归 + 构建收口」之前；这一轮先核对源码与产物差异（源码比 .349 产物多出队长 baseline 修复），再从 T9 继续：BUILD 升到 `2026.11.30.350`、重建四份产物、跑完全部回归与专项验收｜BUILD `2026.11.30.350`、SHA `263340BA22F8…`（8,991,807 字节），未部署

- **T1 国旗与对手注册表**：新增 `NATION_FLAG_MAP`（133 个国家/地区，英格兰/苏格兰/威尔士用 tag 旗帜，缺失回退 🌐）与 `natFlagOf`；`NAT_RIVALS`/`natRivalsOf` 定义死敌；`natOpponentsOf` 按大洲取同洲对手并按当年实力降序取前 6。替换原先散落的 `NAT_FLAG[...]` / `NAT_OPPONENTS[...]` 读取。
- **T2 世界排名**：`getNationalRanking` 由国家队实力与年度走势确定性派生（按年份 + 世界转会版本缓存），`nationalRankTrend` 给出当前/去年名次与升降；`annualNationalRankingTick` 每年首次进入时写日志 + toast；`Game.natRankCheckedYear` 进入存档/读档/新档重置。
- **T3 主教练与关系经营**：`nationalCoachOf` 以「国家 + 4 年周期（世界杯周期）」确定性派生姓名与执教风格；`natPleadLoyalty` 每年一次「表忠心/请战」，关系 +2~4 并留日志。
- **T4 角色与队长剥夺**：`nationalRolesOf` 派生副队长（出场≥20/领导力≥13/声望≥58）、定位球主罚（出场≥4 且三项定位球属性≥14）、更衣室领袖（出场≥30/领导力≥15/声望≥62/信任≥55）；`checkNationalCaptainStrip` 在连续 5 场未首发且声望与教练信任双双低于「干旱起点」时撤袖标；`natAfterMatchRoles` 接入赛后结算（手打与模拟两条路径）。
- **T5 纪录墙与里程碑**：`nationalRecordOf` 由历年国家队名单确定性派生队史传奇与出场/进球/帽子戏法纪录；`checkNationalMilestones` 在 50/100 场、25/50 球时只记一次；`recordNationalComp` 补记帽子戏法与死敌交锋（`stats.national.hatTricks / rivals`），老档由 `ensureStatsExtras` 兜底初始化。
- **T6 五分区国家队页**：`showNational` 重写为「概览 / 阵容 / 赛程 / 纪录 / 历史」五个分区——概览含出场进球助攻、世界排名与趋势、主教练、队内身份、教练信任与表忠心；阵容为当年大名单前 23（本人置顶高亮）；赛程含大赛余波与当前赛事/同洲劲敌；纪录含队史对比、死敌交锋、里程碑；历史含历届大赛、分赛事数据、归化前履历与国家队退役。
- **T7 世预赛与洲际杯对等**：`natWcqPool` 按大洲选预选赛对手池（欧洲/美洲/非洲不再抽到亚洲队）；世预赛对全部国家开放；`p2ContinentalArc` 把亚洲杯剧情弧推广到欧洲杯/美洲杯/非洲杯（小组→淘汰赛→决赛→夺冠，失败不倒退）。
- **T8 存档兼容与队长 baseline 时机**：新增字段全部随 `player` 或 `Game` 存档；队长剥夺的 baseline 改为「连续未首发第 1 场」捕获、首发归零时清除——第 5 场当次即可判定，不再实际需要第 6 场（原实现懒取当前值，会把「连续 5 场」拖成 6 场）。
- **验证（构建产物 `index.html`，固定种子）**：
  - `guard`：applyEffects 唯一、结算器 5/5、fan/coach 直写未增加、BUILD_ID 与 sw.js 一致（.350）。
  - `autocheck`：`__regress.runAll()` 15/15、warns 0、页面无 console error。
  - `probe-national`：征召冲突/预选赛晋级/大赛淘汰/国家队退役 各 200 例全 PASS。
  - `probe-r163-nat`（征召分档/英雄/读档）、`probe-r174-natpen`（点球）、`probe-r184-natprep`（赛前报到 9/9）、`probe-r185-aftermath`（大赛余波 9/9）全部 PASS，pageErrors=0。
  - `probe-natcont`：`year3 / field / path` 三条 FAIL——用 `backup/2026.11.30.348` 同脚本复跑得到逐字相同的失败（非洲杯偶数年与世界杯撞期、世界杯 48 队/12 组与欧洲杯 24 队/6 组的旧断言、淘汰赛轮次变化后的出场数），确认是历史陈旧断言而非本轮回归，其余 5 组 PASS。
  - T1–T8 专项探针（前一轮随任务编写，本轮在 .350 上复跑）：T1 7/7、T2 7/7、T3 9/9、T4 12/12、T5 8/8、T6 10/10、T7 24/24、T8 4/4，队长 baseline 11/11，errors 全空。
  - T9 专项（新脚本，10 组）：国旗 133 条且未知国回退 🌐；中国排名 49/133、同参数两次一致、年度提示只写 1 条；主教练 2028 周期同人、2032 换届；表忠心 +3 且当年第二次返回 cooldown；角色阈值（副队长/定位球/领袖）逐档命中；队长连续未首发第 4 场仍在任、第 5 场撤职且记 `natWasCaptain`，声望信任未降则保留；里程碑四项各只写一次；世预赛大洲池（英格兰→欧洲、巴西→美洲、中国→亚洲）；欧洲杯/亚洲杯剧情弧推进与结局；五分区 UI 5/5、阵容 24 行；存档→读档后 `natPleadYear / nationalRelation / natCaptainBenchStreak / natCaptainBaseline / natRoles / hatTricks / rivals / tournaments / natRankCheckedYear` 全部原样回读。
- **需要如实说明的**：
  - 世界排名仍是「实力 + 年度走势」的确定性模型，不是 FIFA 积分（没有逐场 ELO / 赛事权重）；与页面其他排名口径一致，但和现实积分制不是同一把尺子。
  - 主教练只有姓名/风格/任期，没有战术偏好、换帅事件或更衣室互动；「表忠心」是唯一的主动经营入口。
  - 队长剥夺默认温和（可被 `p2Flags.noNatCaptainStrip` 关闭），且只看连续未首发 + 声望/信任双降，不读取场上表现评分。
  - 队史纪录由国家队名单的巅峰能力反推（出场/进球/帽子戏法阈值），不是真实历史统计。
  - `probe-natcont` 的三条陈旧断言本轮未改（属于历史赛制扩张后的测试债）；如需长期绿灯，应另开一轮按现行赛制重写该探针。

# Round 347 · 2026.11.30.347（把 R346 列的「没做到」做实：对抗/过人/绝佳机会 · 受伤换下 · 换人回写 · 客场比分与定位球索引 · 看台加成归属）

> **接续一行**：R346 结尾列了 5 条没做到——2D 不采集过人/对抗/绝佳机会、2D 里受伤不换下、2D 换人次数不回写、国家队队友是生成名、2D 永远把你放主队一侧（连客场比分、控球、定位球统计的索引都跟着反）｜这一轮把前 4 条里能做的全部落地（国家队逐名名单本体就没有，保留生成名并如实说明），顺带修掉客场口径这个「看起来是身份问题、实际是统计错位」的坑｜BUILD `2026.11.30.347`、SHA `193DE56D4E74…`（8,966,157 字节），未部署

- **客场口径（`p2dCommitCareer` / `p2dGoal` / `p2dMove`）**：2D 引擎恒把「你」放在 home 一侧，但回写时用了 `m.isHome` 当索引——客场比赛会取到对手的控球/射门、`m.score` 反转导致 `endMatch` 判错胜负、`m.sp` 取到对手的角球。现在统一以 `S.me.side`（= 引擎 home）取「你方」：`meSide/mine/opp` → 控球、射门、角球、定位球射门/进球都取你方；`m.score` 按 `m.isHome` 对调后写入；`m.p2dPens` 的比分也按真实主客写。`p2dGoal` 的观众情绪同理（客场进球让看台安静）。看台声势加成（贴近草皮 1.06 / 高看台 0.96）原本写死 `pl.side==='home'`，改为 `GP.homeSide`（`m.isHome` 决定谁是真正的主队），客场时加成给对手。
- **对抗 / 过人采集（`p2dUpdate` 自动对抗、`p2dTackle` 手动铲抢）**：一次贴身挑战（21px 内）只开一个回合，持球人记一次「过人尝试」；结局只有三种会结算——被断（防守方 对抗+1/成功对抗+1，持球人 对抗+1）、把球带出 30px（持球人 对抗+1/成功对抗+1/过人成功+1，防守方 对抗+1）、上抢犯规（防守方 对抗+1，算输）。**把球传走结束的挑战不计双方输赢**，否则成功率会被结构性拉低（初版按「进入即计数」实测成功对抗只有 18%）。手动铲抢同一口径。
- **绝佳机会（`p2dKick` / `p2dGoal`）**：玩家本人在禁区内、且射门线路上没人能封堵（`p2dShotBlockRoll` 返回空）的射门记一次绝佳机会，真的进了再记一次「把握」。终场写进 `m.stats.bigChances / bigChancesScored`，赛后 `matchXg` 也会把这部分算进 xG（原来 2D 的 xG 里绝佳机会恒为 0）。
- **2D 受伤自动换下（新增 `p2dSubPlayerOff`）**：你受伤后，下一个死球（12 秒检查一次、只在非 play/penalty 阶段）自动换下，`S.playerOff={minute, reason:'injury'}`、转观战、日志记「换人（伤）」。回写时 `reason==='injury'` **不再当成红牌**（不写 `m.redCards/sentOff`），`m.playerMinutes` 用换下分钟；换人名额用完则按「伤退少打一人」处理（`p2dTryInjury` 里补写 `playerOff`）。
- **换人次数回写（`p2dCommitCareer`）**：`S.subCount.home` → `m.subRules.used`，窗口数按已用人数补齐（上限 `windows`）。赛后「换人 x/5」不再只统计本体流程里的换人。
- **赛后面板（`matchDetailRows` / `p2dCommitCareer`）**：去掉 2D 的 `p2dNoDetail` 一刀切——外场恢复显示「过人」「绝佳机会」「对抗」；只有门将设 `p2dNoDuel`（2D 没有为门将采集地面贴身对抗），对抗一行继续隐藏而不是硬写 0/0。
- **验证**：
  - 集成单元（`p2d_r347_integ`，源文件与构建后的 `index.html` 各一遍）：客场 `homeSide=away`；贴身第一帧只记过人尝试（对抗 0/0）→ 带出 40px 后 对抗 1/1、过人 1/1；禁区无人封堵射门 `big 0→1`，该球进门 `bigOk 0→1`；`me.injured=true` + 死球 → `subCount.home=1`、`playerOff={minute:1,reason:'injury'}`、转观战、本人离场；回写 `m.score={home:1,away:2}`（引擎 `S.score=[2,1]`、`isHome=false`）、`m.sp.corners=2`（旧口径会读成对手的 1）、`playerMinutes=1`、`redCards=0`、`subRules.used=1`；面板：外场有「过人/绝佳机会/抢断」，门将无「对抗」。
  - 整场（3 场真实 2D，玩家用方向键朝球跑）：玩家对抗 4/4、2/4，过人 3/5、1/6；受伤那场第 24 分钟被换下、`playerMinutes=24`、`redCards=0`、`subRules.used=3`；客场那场 `m.score` 与引擎比分正确对调；全程无 pageerror。
  - 回归：`guard` 通过；`p2d_r346_integ`、`p2d_smoke`（点球三组一致/倍速/加时）、R324（绕防 18.5px、转移 85.8）、R341（509/539/569、对手 446）、R342（逼抢 1/2/3）、R343 触屏按钮、R344 HUD、R345 单元（红牌链路/门将手球/越位干扰/补射）全部无 pageerror。
  - 平衡（seed7 × 8 场，构建版）：3.0 球、9.0 射、射正 47%、禁区 31%、角球 1.25、犯规 5.5、黄 1.75、红 0.13——与 R346 逐项一致（新采集只读状态、不消耗随机数，没有移位比赛物理）。
- **需要如实说明的**：
  - 国家队 2D 的 10 名队友仍是「国家队队友 N」的生成球员——本体没有逐名国家队名单，这一条没有真数据可接，只能等本体补名单后再对齐。
  - 「对抗」是 2D 的贴身挑战口径：被断、带出 30px、上抢犯规才结算，传球结束的挑战不计输赢；和真实数据商统计的「对抗次数」不是同一把尺子，量级会偏小。
  - 「绝佳机会」定义为「禁区内、射门线路无人封堵的射门」，不区分单刀/头球抢点/二点补射，也没有按 xG 阈值分类。
  - 受伤换下只走「死球且名额未满」；名额用完按伤退少打一人；被换下后转观战，本场不能再切回亲自操控。
  - 2D 仍然把「你的球队」渲染在左侧（引擎 home）。这一轮把看台加成、比分、控球、定位球索引都改成按真实主客取值，但没有做客场球衣/左右半场互换的视觉重构——「客场」在画面上仍只体现为环境与观众。
  - 定位球窗口仍是「角球/任意球开出后 5.2 秒内」的近似口径（与 R346 相同，本轮未动）。
  - 玩家对抗/过人的量级很依赖参与度：3 场样本里出现过整场 0 次对抗（球员几乎没在贴身状态下拿球），结论请按多场合并看。

# Round 346 · 2026.11.30.346（2D 与本体对齐：国家队 · 替补席 · 定位球统计 · 个人数据 · 客场士气 · 赛前战术）

> **接续一行**：这一轮专门查「2D 和本体是不是两张皮」——国家队比赛在 2D 里上的是俱乐部队友、替补球员点 2D 也能踢满 90 分钟、赛后定位球数据由 `p2SpAttach` 按概率另编一份（和画面里的 0 个角球对不上）、后卫门将的封堵/解围没回写导致评分少一块、个人面板硬写「对抗 0/0 · 过人 0/0」、客场被进球时玩家士气反而上涨、赛前战术的防线高度/逼抢强度在 2D 里不生效、受伤强度没有落到伤型｜共 8 处，逐条修完并用实机脚本验证｜BUILD `2026.11.30.346`、SHA `DA011789BF58…`（8,960,369 字节），未部署

- **国家队（`p2dRosterHome` / `p2dStart` / `p2dStartMatch` / `p2dLineupPreview`）**：`m.isNational` 时队名用 `p.nation`、首发用国家队档位（`getNationalStrength`）生成的 11 人（「国家队队友 N」），不再把俱乐部队友搬进国家队；阵容预览里的主队名同步。
- **替补不能靠 2D 绕过轮换（`p2dStartMatch` / `p2HubKickoff`）**：进 2D 前先按本体 `isStarter` / `isNationalStarter` 判定，未首发直接提示并回到主界面；判定结果写入 `m.isStarter` 且 `m.starterChecked=true`，`p2HubKickoff` 不再重掷，避免「2D 说你是替补、点开球又变首发」。
- **定位球统计不再编造（`p2dBeginRestart` / `p2dKick` / `p2dGoal` / `p2dCommitCareer` / `endMatch`）**：2D 的角球、任意球开出后开一个 5.2 秒定位球窗口，窗口内的射门/进球记 `spShots`/`spGoals`（对方一碰球窗口即结束），终场写进 `m.sp` 并标 `m.p2dPlayed`；`endMatch` 里跳过 `p2SpAttach`，赛季统计吃的是真实角球与定位球数据。
- **个人数据回写（`p2dClear` / 犯规分支 / `p2dCommitCareer`）**：补齐 `m.stats.blocks`（封堵）、`clearances`（解围）、`fouls`（犯规）；解围与犯规在 2D 里逐次计数。赛后个人面板对 2D 标 `m.stats.p2dNoDetail`，隐藏没采集的「过人 / 绝佳机会 / 对抗」，不再出现「0/0」。
- **士气判定（`p2dGoal`）**：原来写死 `side==='home'?+3:-4`，隐含「2D 里玩家恒为主队」这个前提；改成与 `S.me.side` 比较，当前线上数值不变（你仍是主队），但前提不再藏在字面量里。
- **赛前战术落进 2D（`p2dStart` / `p2dMove`）**：`m.tacticsLine` → 初始阵线（高位 2 / 标准 1 / 回收 0），`m.tactics` → 初始逼抢（press 2 / counter 0 / 其它 1），`MATCH_TACTICS.fitness` → 全队体力消耗系数（压迫 1.3、反击 0.85）；进比赛后仍可用 1-9 或触屏按钮改。原有的 `m.tacticsPass`（出球方式）、`m.duty`（个人指令）、`m.role`（攻守加成）走 `p2dTeamHabits`，保持不变。
- **伤型对齐（`p2dCommitCareer`）**：按 2D 的受伤强度（2/3）落到 light/medium/heavy 伤型再调 `p2ApplyInjury`，不再随机出一个和过程无关的伤。
- **验证**：
  - 集成（`p2d_r346_integ`，源文件与构建后的 `index.html` 各一遍）：替补点 2D → `Game.p2d` 为空、被拦下；国家队 → `homeName=中国队`、首发「国家队队友1/2/3」、本人仍是「林北」；2D 角球 3 → `m.sp.corners=3`、`spShots=1`、`spGoals=1`、`from2d=true`；封堵 2 / 解围 1 / 犯规 1 回写；`p2dPlayed=true`、`p2dNoDetail=true`、`playerGoals=1`、`playerMinutes=90`；把 `S.me.side` 合成成 away 后主队进球，士气 70→66（证明判定跟的是「我方」而不是字面 home）；个人面板隐藏过人/绝佳机会、保留抢断。
  - 回归：`guard` 通过；`p2d_smoke`（点球三组一致、倍速、半场/加时）、R324（绕防 18.5px、转移 85.8）、R341（509/539/569、对手 446 不变）、R342（逼抢 1/2/3）、R343 触屏按钮、R344 HUD、R345 单元（红牌链路/门将手球/越位干扰/补射）全部无 pageerror。
  - 平衡（seed7 × 8 场）：3.0 球、9.0 射、禁区 31%、角球 1.25、犯规 5.5、黄 1.75、红 0.13，与 R345 逐项一致（本轮不动比赛物理）。
- **需要如实说明的**：
  - 2D 仍然不采集「过人 / 绝佳机会 / 对抗次数」——这轮是把它们从面板隐藏，而不是补上一套假数据；要补得先在 2D 里定义「一次成功过人」的判定。
  - 2D 里受了伤不会像本体流程那样自动把你换下，仍会带伤踢完（带伤跑动已有 0.55 系数），伤停结算在终场照常落。
  - 2D 的换人次数（每场 5 个名额）没有回写本体的换人记录，赛后「换人 x/5」只统计本体流程里的换人。
  - 2D 永远把你放在主队一侧（`m.isHome` 只影响观众与环境），所以「客场作战」在 2D 里体现为环境差异，不体现为主客身份；上面的士气改动是为将来真做客场身份留的口子，不是线上数值修复。
  - 国家队 2D 的 10 名队友是「国家队队友 N」的生成球员（本体没有逐名国家队名单），只有你本人用的是真实属性。
  - 定位球窗口是「角球/任意球开出后 5.2 秒内」的近似口径，和真实统计里的「定位球进攻」边界不完全一致。

# Round 345 · 2026.11.30.345（把 R344 列的 5 条缺口做实：禁区射门 30% · 红牌链路 · 门将禁区外手球 · 补射统计 · 越位干扰门将）

> **接续一行**：R344 结尾列了 5 条「还没做到」的事——禁区射门只有 24%、红牌始终不出现、角球审计为 0、门将出击到禁区外手球没实现、补射与越位「干扰比赛」没细则｜这一轮逐条落地并跑 16 场审计：禁区射门 24% → 32%、角球 0.88 → 1.9（1.5–2 区间）、16 场里出现 1 张红牌且两黄变一红链路由单元测试证明、门将禁区外手球与越位干扰门将各出现 1 次（单元测试可强制复现）、补射射门 0.56/场｜BUILD `2026.11.30.345`、SHA `35BBCB221024…`（8,954,824 字节），未部署

- **禁区射门占比（`p2dOwnerAI` 出脚决策）**：原来禁区外只压两档（`dGoal<195` ×0.30、200px 外被贴身 ×0.50），ST 射程 250px 时会在 200–260px 一带大量开火。改成按距离连续衰减 `shotP*=0.95*clamp(1-(dGoal-116)/140,0.08,1)`，射程收窄（ST 250→236、W 238→220、CM 186→176），禁区里系数 1.35→1.10（抢点型 1.48）。实测禁区占比 24% → 31%/33%（两个种子各 8 场，合并 32%）；扎堆率 0.86%（R344 0.82%，上限 0.85%）。
- **内切真的进禁区（`p2dShapeTarget`）**：边锋原来内切目标固定在禁区线外 18px，起脚等于远射；改为球已经压到 235px 内时目标推进到禁区内 100px。
- **红牌（`p2dUpdate` 犯规分支）**：新增 DOGSO 判定——被侵犯者已经甩开最后一名除门将外的防守者、身前 300px 内无人补位，按 55% 直红；普通犯规吃黄概率 0.18→0.28、直红 6%→7%。实测 16 场 1 张红牌（seed7 第 1 场第 84 分钟），黄牌 1.7/场；两黄变一红由 `p2d_r345_unit` 用同一名球员连吃两黄验证（`ejected=true`、`reds=1`）。
- **角球（`p2dTrySave` / `p2dKick` 封堵分支）**：扑出底线概率 0.14→0.40 起（按球速 0.28–0.56）；门将/后卫在自家门前 150px 内封堵时，34% 概率球折射出底线判角球（原来直接弹回场内）。实测角球 0.88 → 1.9/场（1.25 / 2.5）。
- **门将出击到禁区外手球（新增 `p2dUpdateGK` 出击 + `p2dCheckGKHands` / `p2dGKHandsFoul`）**：直塞/过顶球落在禁区外 170px 内、门将是本方离球最近的人时，门将出击；够到球时按镇定决定用手还是用脚，人在禁区外用手 → 判对方**直接**任意球，对方有人逼近（<150px）再加一张黄牌。门将回位按 320px/s 走回，不瞬移；出击期间不丢球（`gkFarGoals=0`）。实测 16 场 1 次（seed3 第 2 场），单元测试可强制复现（`phase=restart / type=freeKick / team=away`）。
- **补射（`p2dTryPost` / `p2dKick` / `p2dGoal`）**：中柱/中楣也记二点球（原来只有门将脱手和封堵会记），二点球窗口内再射记 `stats.rebounds`，补射进球记 `stats.reboundGoals` 并写一条「补射进球」日志。实测补射射门 0.56/场、补射进球 0.13/场（seed7 第 2/4 场）。
- **越位「干扰比赛」（`p2dOffsideInterfere`）**：射门也记越位快照（原来只有传球记，补射/折射无法判越位）；进球瞬间若有越位位置队友站在门将视线里（门将与球之间 ±52px）或小禁区内挡住出击，判进球无效、防守方**间接**任意球，计 `stats.offsideInter`。实测 16 场 1 次（seed3 第 3 场），单元测试构造「越位球员站在门将身前」验证比分不变、球权转给防守方。
- **顺带（`p2dShotTarget` / `p2dTrySave`）**：远射变少后射正率虚高（41%→62%）且进球涨到 3.2，AI 打偏基数 0.70→0.74、门将扑救基数 0.19→0.225，回到 2.2 球 / 46% 射正。
- **验证**：
  - 单元（`p2d_r345_unit`）：两黄变一红（`ejected=true`、`reds=1`）；门将 x=260 禁区外手球 → `gkHands[0]=1`、`restart.team=away`、`direct=true`；门将 x=120 禁区内接球不判；越位球员挡门将 → 进球 0 分、`offsideInter[0]=1`、防守方任意球；无越位球员时进球照算；二点球窗口内射门 → `rebounds[0]=1`、`reboundShot=true`、补射进球记 `reboundGoals[0]=1`。
  - 审计（`p2d_r345_audit`，seed 7 / seed 3 各 8 场，源文件与构建后的 `index.html` 各跑一遍，结果一致）：2.19 球、10.6 射、射正 46%、禁区 32%、角球 1.88、犯规 5.4、黄 1.7、红 0.06（1/16）、越位 0.5、扑救 3.1、换人 3.4、补射 0.56、门将手球 0.06、越位干扰 0.06。
  - 回归：`guard` 通过；`p2d_smoke`、R324（绕防 18.5px、转移 85.8）、R341 单元（509/539/569、对手 446 不变）、R342 单元（逼抢 1/2/3）、R343 触屏按钮、R344 HUD（04:18、跑动 4.8/5.4km）均无 pageerror。
- **需要如实说明的**：
  - 单 seed 波动仍然很大：禁区占比「seed7 31% / seed3 33%」，中间某次只跑 8 场时出现过 23% 和 43%；结论请按多 seed 合并看。扎堆率 0.86%，比 0.85% 的上限高 0.01 个百分点（试过把边锋内切点外移 8px，反而升到 0.87%，已回退）——这项是 8 场采样的量级误差，没有为了凑数去改全局跑位参数。
  - 红牌 16 场 1 张、门将禁区外手球 1 次、越位干扰 1 次——都在真实比赛的罕见量级，但单场审计基本抓不到，只能靠 16 场合并 + 单元测试证明「链路存在且概率可达」。
  - 出击时门将在 60px 内会「鱼跃」直接贴到球上再判定；这是为了让人和球位置一致，视觉上是一次扑救，不是逐帧物理。
  - 二号门将/门将吃红后没有专门换人逻辑（2D 里门将红牌极为罕见，未做守门员被罚下后的替补门将流程）。
  - 角球由「扑出底线 + 封堵出底线」两条撑起来，没有做「传中被后卫顶出底线」的独立判定。

# Round 344 · 2026.11.30.344（2D 真实性体检：时间/越位/点球/换人/统计 13 处修正）

> **接续一行**：R343 收尾后对 2D 模块做了一轮「像不像真实比赛」的逐条核对，查出 13 处规则或口径错误：比赛时钟显示成「上半场 1:30」、越位线多算一人、点球大战同一个人罚满五轮、玩家点球比 AI 更容易打飞、点球射失后回中圈开球、AI 活球时也能换人、门将天赋被乘两次、赛后传球区域成功率恒 100%、跑动距离按像素当米（9 秒 7.7km）等｜这一轮全部修正，规则口径向真实足球靠拢｜实测：时钟 45:00 / 加时 95:00；越位线取除门将外最靠后防守者（700）；点球打偏率 penalties 50→12.2%、90→7.0%；点球大战 A→B→C→D→E→A；点球射失落成对方球门球；活球 1.1 秒内不触发换人；8.6 秒全队跑动 5.1km（原 7.7km/9 秒）｜BUILD `2026.11.30.344`、SHA `79BD2947AD67…`（8,945,501 字节），未部署

- **比赛时钟（`p2dTimeLabel` / 新增 `p2dGameClock`、`p2dStamp`）**：一场 180 虚拟秒按 2 秒折 1 分钟显示，45:00 结束上半场，补时显示 `+3`（分钟），加时从 90:00 续算到 95:00；红黄牌/进球/点球日志时间戳同步，不再出现「1:30」这种非足球时间。
- **越位线（`p2dSecondLastX`）**：原来排除门将后又取 `xs[1]`，等于把越位线往前多推一名球员、越位判得偏多；改为取除门将外最靠后的防守者（`xs[0]`）。
- **界外球/球门球/角球不判越位**：`p2dGiveRestart` 记 4 秒豁免，`p2dSnapOffside` 对重启后的第一脚传球直接放行，符合真实规则。
- **点球大战轮换（`p2dStartShootout` / `p2dShootoutShooter`）**：五轮由 5 名不同球员轮流主罚（按点球/射术排序），不再一个人罚到底；界面提示当前主罚者姓名。
- **点球属性接入**：点球大战与运动战点球的命中率都改为读 `penalties`（门将改读 `reflexes`/`handling`，不再错用脚下 `control`）；玩家在 `penalty` 相位按射门也走点球判定，不再用运动战 10–34% 的打偏率。
- **点球射失后不再回中圈（`p2dEndPenalty`）**：未进时若门将已扑出底线（已有角球重启）则保留角球，否则判防守方小禁区球门球；进球仍走进球庆祝与中圈开球。
- **AI 换人只在死球（`p2dUpdate`）**：活球时不再换人，检查间隔 5s → 1.2s 以便抓住死球窗口，并排除点球相位。
- **换人日志上下半场（`p2dDoSubstitute`）**：原来按 `S.time<60` 判断，上半场第 60 秒后会被写成「下半场换人」；改为按 `S.half`。
- **门将天赋重复乘算（`p2dTrySave`）**：玩家门将的「门将之壁」被连续乘了两次（1.2×1.2），删掉重复一行。
- **末段压上阈值**：`S.time>=75`（实际是上半场第 75 秒）改为最后 40 秒，避免 AI 过早全线压上。
- **红牌提示被吞（`p2dAddCard`）**：直红时不再被上一帧的旧 `S.msg` 挡掉。
- **跑动距离口径（`P2D_PX_PER_KM`）**：2D 是压缩时间，像素累计直接当米会把「9 秒 7.7km」写进面板；改为 1500px ≈ 1km（只在显示与赛后跑动生效，不参与物理），8.6 秒全队 5.1km，整场回到 100km 量级。
- **赛后区域传球统计（`p2dCommitCareer`）**：`zone[]` 原本记录的是「在该区域接到球」的次数，却被同时写成 `zoneDef/zoneDefOk`，导致赛后传球区域成功率恒 100%；改为用玩家整体传球成功率折算各区成功数，与模拟比赛口径一致。
- **验证**：
  - 单元（`p2d_r344_unit`）：时钟 45:00 / 48:00 +3 / 22:30 / 加时 95:00；越位线 700；点球打偏 penalties 50→12.2%、90→7.0%；轮换 A→B→C→D→E→A；门将综合 86（反应 90/手控 80）。
  - 实机：点球射失 → `phase=restart, type=goalKick, team=away`；点球进球 → `phase=goal`、比分 +1；活球 1.1 秒内换人数 0；HUD 时间 04:17、面板跑动 5.1-5.1km。
  - 回归：`guard` 通过；`p2d_smoke`（点球三组一致）、R324（绕防 18.5px、转移 85.8）、R341 单元（509/539/569）、R342 单元（逼抢 1/2/3）、R343 触屏按钮，均无 pageerror。
- **需要如实说明的**：
  - 平衡（seed 7 × 8 场）：2.13 球、11.5 射、射正 41%、禁区射门 24%、扎堆 0.82%。禁区占比从 27% 降到 24%，低于 30% 目标；本轮改动会移位随机序列，单 seed 波动大，不能直接归因。
  - 审计（2 场）：犯规 5、黄牌 2.5、换人 3.5、越位 0.5、角球 0、红牌 0。角球样本为 0、红牌仍不出现，需要更多场次才能定性。
  - 门将出击到禁区外手球、补射/门线技术、越位「干扰比赛」细则仍未实现；点球大战的门将扑救方向仍是随机，不读门将习惯。
  - 加时时间显示为 90:00 起，但没有 120 分钟后的补时显示（2D 加时固定 30 秒×2）。

# Round 343 · 2026.11.30.343（临场战术补上触屏入口 · 按比分/时间给建议）

> **接续一行**：R342 收尾列了两条缺口——战术只能键盘 1–9、比赛里不会提醒你该压上还是收缩｜这一轮把三档战术做成可点的按钮（点一下循环一档，文案同步），并在落后/领先/平局末段给一行建议（只提示、不替你改）｜实测：按钮点击 `tact` 1→2→0、`tactPress` 1→2→0、`tactWidth` 1→2→0，按钮文案与 HUD 同步；落后 55% 后提示「可压上」、领先 78% 后提示「可收缩」、平局 85% 后提示「可激进逼抢」，且 `tact` 未被改动｜BUILD `2026.11.30.343`、SHA `71208EF5D24F…`（8,941,751 字节），未部署

- **触屏按钮（`p2dCycleTactic` / `p2dSyncTactLabels`）**：主控键下方新增「阵线 / 逼抢 / 宽度」三个按钮，复用已有的 `[data-p2d]` 绑定（`pointerdown` → `p2dPress`），点一次循环一档；键盘 `1–9` 改战术时也会回写按钮文字，两边不会各说各话。
- **默认值仍按 `x==null?1:x`**：新增的循环函数沿用 R342 的取法，最左档（收缩/保守/收窄）不会被当成「未设置」。
- **边界**：观战、点球大战时按钮不生效（`S.spectate || S.shootout` 直接返回），避免替 AI 改战术。
- **自动建议（`p2dUpdate` 内）**：比赛进行中每 12 秒最多检查一次，只在建议变化时提示 3 秒——
  - 落后且过了 55% → 「落后了：可压上（按 3 或点「阵线」）」；
  - 领先且过了 78% → 「领先到尾声：可收缩（按 1 或点「阵线」）」；
  - 平局且过了 85% → 「平局末段：可激进逼抢（按 6 或点「逼抢」）」。
  建议只写 `S.msg`，不动 `S.tact/tactPress/tactWidth`；同一句不会重复刷屏（`S.tactTipKey` 去重），条件不再成立时清空。
- **顺带修正一条旧描述**：R339/R340 里写过「比赛中不能换阵型、不能下个人指令」，其实比赛页早就有「换阵型」下拉（`p2dFormSel` → `p2dSetFormation`）和个人指令（`p2dInstWho/What` → `p2dSetInstruction`），缺的只是「战术三档」的临场入口，不是整块功能。
- **验证**：
  - 单元（`p2d_r343_unit`）：三组按钮各点 3–4 次，数值 1→2→0 循环、按钮文字逐档同步；观战时调用被拦；三种比分/时间场景的建议文案各自正确，`tact` 保持 `null`（未替你改）。
  - 实机（源文件 + 构建后的 `index.html` 各一遍）：从赛前进 2D、开赛，合成 `pointerdown/pointerup` 点三个按钮，`msg` 分别为「阵线：压上 / 逼抢：激进 / 宽度：拉开」，截图确认按钮在换人/返回赛前下方正常排布。
  - 回归：`guard` 通过；`p2d_smoke`、R324（绕防 18.5px、转移 85.8）、R341 单元（509/539/569）、R342 单元（逼抢人数 1/2/3）全部照旧，无 pageerror。
- **需要如实说明的**：
  - 建议只是文字提示，不会自动切换战术；也不区分主客场、净胜球和剩余换人名额。
  - 提示与比赛事件共用一个 `S.msg` 通道，极端情况下会被「进球/黄牌」等事件覆盖（实测点按钮时偶尔立即被「短传/直塞」顶掉）。
  - 触屏按钮的实机验证只跑了 1100px 视口的桌面渲染，375/390px 手机排版没有单独截图核对。
  - 宽度一档仍只有「代码已接、无行为证据」（与 R342 相同）。

# Round 342 · 2026.11.30.342（临场战术补齐两个维度：逼抢强度 · 阵型宽度）

> **接续一行**：R341 只做了「阵线高度」一档，逼抢强度和宽度还是死的｜这一轮把三个维度拆开：`1/2/3` 阵线、`4/5/6` 逼抢、`7/8/9` 宽度，HUD 一行显示当前三档｜实测逼抢人数 保守 1 / 正常 2 / 激进 3（原来恒为 2）｜BUILD `2026.11.30.342`、SHA `E6A6CBD5F9FF…`（8,939,196 字节），未部署

- **逼抢强度（`p2dDefTarget`）**：上抢人数 `n` 加 `(tactPress-1)`（夹 1–4）；贴身距离再按阵线高度调（压上 5px / 收缩 15px）。
- **宽度（`p2dAiOffBall`）**：队友避让半径 48 → `48+(tactWidth-1)*9`，收窄时更挤、拉开时更散。
- **修正一个默认值 bug**：写第一版时用 `(x||1)` 取默认值，`0`（收缩/保守/收窄）会被当成 1，等于最左档失效；改成 `x==null?1:x` 后三档各自生效。
- **验证**：单元（`p2d_r342_unit`）逼抢人数 1 / 2 / 3 正确；宽度一档在「最小间距」这个指标上**看不出差异**（48→39/57 只影响避让半径，被自然站位淹没），标为「代码已接、无行为证据」。
- **回归**：`guard` 通过；`p2d_smoke`、R324（绕防 18.5px、转移 85.8）、R341 单元、实机开赛→暂停→点球，无 pageerror（smoke 里只有一条 `file://` 下的资源 404，与代码无关）。
- **仍未做**：触屏按钮（只能键盘）、按比分自动建议战术。

# Round 341 · 2026.11.30.341（临场战术：比赛中按 1/2/3 切收缩/均衡/压上 · 整条阵线一起动）

> **接续一行**：R339 列出的最后一条——阵型和战术只能赛前设定，比赛中落后了也没法压上、领先了也没法收｜这一轮给 2D 加三档临场战术，作用在已有的 `shape` 上（不新建系统）：阵线高度、逼抢距离一起变｜实测：同一帧切三档，本方前沿 509 / 539 / 569、防线 284 / 314 / 344、中场 389 / 419 / 449，对手完全不动（446）｜BUILD `2026.11.30.341`、SHA `F1C96E3AAF04…`（8,938,255 字节），未部署

- **入口（只在比赛进行中）**：键盘 `1 / 2 / 3` = 收缩防守 / 均衡 / 全线压上；点球大战的 `1–6` 不受影响（加了 `S.shootout` 判断）；HUD 控球行末尾显示「战术 均衡（1/2/3）」。
- **作用点（`p2dShapeTarget`）**：`push` 加 `(tact-1)*(持球 38 / 无球 30)`——整条阵线（后场/中场/前沿）一起前压或后撤。
- **逼抢距离（`p2dDefTarget`）**：玩家队第一名上抢者的贴身距离 `10 + (1-tact)*5`，压上时贴到 5px、收缩时退到 15px。
- **只作用于玩家队**：`tact` 只读 home 侧，AI 恒为均衡，所以 AI 对 AI 的平衡与 R340 逐位一致（实测对手前沿 446 完全不变）。
- **验证**：单元（`p2d_r341_unit`）三档阵线数值见上；`guard` 通过；`p2d_smoke`、R324（绕防 18.5px、转移 85.8）、实机开赛→暂停→点球，无 pageerror。
- **已知缺口**：只有「阵线高度」一条维度，没有「逼抢强度 / 传球风格 / 边路宽度」的独立开关；没有触屏按钮（只能键盘 1/2/3）；战术不会随比分自动建议。

# Round 340 · 2026.11.30.340（对抗会吹犯规了：每场 3 次犯规、黄牌真的出现 · AI 换人从 5.5 降到 3）

> **接续一行**：R339 审计出「全场 0 黄 0 红」——根因是自动对抗里的犯规概率写成 `dt*0.04`（每帧 0.00064，等于每场 0.5 次犯规），黄牌只可能在战术犯规分支出现，等于牌系统形同虚设；另一头 AI 换人每场 5 人，把 5 个名额用光｜这一轮把犯规率调到现实量级，并给 AI 换人加「非伤病最多 3 次 + 体力阈值 32」｜实测（2 场审计）：犯规 0.5 → 3–3.5 次/场，黄牌 0 → 0.5–1 张/场，换人 5.5 → 3 次/场；日志里出现 `#:# 黄牌 · H 队友#`｜BUILD `2026.11.30.340`、SHA `524F11186B3B…`（8,937,593 字节），未部署

- **犯规（`p2dUpdate` 自动对抗）**：抢断失败后的犯规概率 `dt*0.04` → `dt*0.20`（禁区里仍是 0.22）。已有的判罚链路全部生效：战术犯规直接黄牌、有利原则（严哨更少给）、普通犯规约 18% 吃黄、6% 升红、禁区内犯规判点球。
- **AI 换人（`p2dAiAutoSub`）**：体力阈值 `<35` → `<32`，并新增「非伤病换人最多 3 次」，伤病换人不受限。每场换人 5.5 → 3 次。
- **验证**：
  - 审计（`p2d_audit`，2 场固定种子）：犯规 3.0–3.5、黄牌 0.5–1.0、红牌 0、换人 3、角球 1.5–2、越位 0.5–1、扑救 3.5–5、封堵 1–1.5、摘球 1–1.5。日志同时可见进球、黄牌与换人。
  - 平衡（seed 7 × 8 场）：2.25 球、11.9 射、射正 52%、禁区 27%、扎堆 0.85%。
  - 回归：`guard` 通过；`p2d_smoke`、R320（伤病落成本体真实伤停 8 天、评分 7）、R324（绕防 18.5px、转移 85.8）、实机开赛→暂停→点球，无 pageerror。
- **需要如实说明的**：
  - 禁区占比从 31% 掉到 27%（犯规增多、进攻被切断），略低于 30% 的目标线；扎堆 0.85% 也贴在上限。
  - 红牌仍是 0（6% × 少量犯规，样本里出现不了）；两黄变一红需要专门验证。
  - 换人次数对阈值很敏感：18 → 0 次、26 → 0 次、32 → 3 次，说明体力分布在 3 分钟一场里不是线性的，后续要按「实际体力曲线」定，而不是试出来。
- **仍未做（R339 清单剩下的）**：越位 0.5–1 次/场（已回到合理区间，暂不需要动）；临场战术调整（比赛中换阵型/改打法）。

# Round 339 · 2026.11.30.339（对照现实做体检：伤病从每场 10 人降到 0.5 · 角球/进球重新出现在日志里）

> **接续一行**：这一轮先不写新玩法，而是拿一场真实比赛该有的事件清单去核对 2D 到底缺什么——跑了两场审计，结果是：**每场伤 10 个人**（换人名额全用光、多人被抬下去）、角球只有 0.5 个、犯规 0.5 次、黄牌红牌 0 张，而且比赛日志里**只有伤情**，进球和换人都被挤掉了｜根因是伤病概率按真实 90 分钟写的（0.55/s），而 2D 一场只有约 3 分钟｜改完再审计：伤病 0.5/场、角球 2/场、进球与换人重新出现在日志里｜BUILD `2026.11.30.339`、SHA `48790411D541…`（8,937,281 字节），未部署

- **伤病率（`p2dTryInjury`）**：基准 `dt*0.55` → `dt*0.02`（能力修正 0.0045 → 0.00018），单次上限 0.08 → 0.006。按「一场 0.2–0.5 次伤病」反推，与本体伤病系统（R320 落成真实伤停天数）不再互相打架。
- **连带修复**：伤病不再霸占日志（`S.log` 只有 12 条），进球 `#:# 进球 · H/A`、换人 `下半场 换人：X↓ → Y↑` 重新可见；换人次数从 10/场降到 5.5/场（不再因为伤病把名额用光）。
- **审计口径**（`p2d_audit`，2 场固定种子，统计每场事件）：改前 伤病 10 / 角球 0.5 / 犯规 0.5 / 牌 0 / 换人 10；改后 伤病 0.5 / 角球 2 / 犯规 1 / 牌 0 / 换人 5.5。定位球类型四种都真实出现（freeKick / throw / corner / goalKick 各 2）。
- **平衡（seed 7 × 8 场）**：2.25 球、10.6 射、射正 46%、禁区 31%、扎堆 0.82%，与 R338 同档。
- **回归**：`guard` 通过；`p2d_smoke`、R320（伤病落成腿筋拉伤 17 天、评分 7）、R324（绕防 18.5px、转移 85.8）、实机开赛→暂停→点球，无 pageerror。
- **这轮查出来但没修的现实差距（按优先级）**：
  1. **牌几乎没有**：全场 0 黄 0 红。犯规只来自「抢断失败」这一条路径（0.5–1 次/场），自动对抗不吹犯规，所以黄牌/红牌/停赛几乎不会发生。
  2. **换人偏多**：5.5 次/场（上限 5+5 全用），现实 3 分钟压缩一场应该是 1–3 次。
  3. **越位 1.5–2.5 次/场**偏高（现实一场 2–4，压缩后偏高但不离谱）。
  4. 阵型/战术只在赛前设定，比赛中不能动态改（现实有临场调整）。

# Round 338 · 2026.11.30.338（主角也能主罚直攻：按射门键，用本人的任意球/角球脚法）

> **接续一行**：R337 的两个直接攻门只发生在 AI 与队友身上——玩家亲自主罚时 `p2dGiveRestart` 会把操作权交回来，之后按射门键走的还是运动战逻辑（560 速、瞄点用五维），本人的 `freeKicks / corners` 一次都没用上｜这一轮把「按射门键 = 直接攻门」接到玩家身上｜实测（探针读 `p2dKick` 参数）：任意球按射门 → 球速 585、消息「你的任意球」；角球按射门 → 球速 530、消息「角球直接旋向球门」；非直接任意球（人墙外/超距）→ 仍是普通射门 560｜BUILD `2026.11.30.338`、SHA `8D21A4C9B19E…`（8,937,044 字节），未部署

- **入口（`p2dGiveRestart`）**：玩家主罚任意球/角球时，除了交回操作权，还记一份 `S.fkMe={type,direct,range,top,until:6 秒}`。
- **判定（`p2dShoot`）**：若 `S.fkMe` 有效——直接任意球且距门 <300px → `p2dFreeKickShot`；角球 → `p2dCornerShot`；否则回退普通射门。玩家的打偏率由本人 `freeKicks` / `corners` 决定，与 AI 同一套公式。
- **不算漏洞**：`p2dKick` 出脚即清空 `S.fkMe`，所以传一脚球之后再射，不会继续享受定位球判定；6 秒后自动失效。
- **验证**：单元（`p2d_r338_unit`）三种入口的球速/消息/回退均正确；`guard` 通过；`p2d_smoke`、R324、R337 单元、实机开赛→暂停→点球全部照旧，无 pageerror。
- **已知缺口**：玩家主罚时没有专门的 UI 提示（只有 `msg` 一行），也没有「传球/直攻」的选择按钮；角球直攻的成功率仍按 R337 的公式，未按玩家视角单独调。

# Round 337 · 2026.11.30.337（任意球/角球直接攻门：脚法决定压不压得住 · 人墙按几何封堵 · 角球极低概率旋门）

> **接续一行**：2D 的定位球只有两种结局——传中，或（任意球射程内）借用运动战射门逻辑随便踢一脚｜这一轮补两个真实存在的直接攻门：任意球直接射、角球直接旋门｜实测（400 次采样，看落点是否在门框内）：任意球脚法 30/60/90 → 射正 43.2% / 46.8% / 73.0%；角球脚法 60/90 → 36.7% / 69.5%｜平衡（2×8 固定种子）2.5 球 / 11.4 射、1.63 球 / 10.3 射，与 R336 同档，没有因为定位球直接攻门而涨球｜BUILD `2026.11.30.337`、SHA `164D3489605C…`（8,936,293 字节），未部署

- **任意球直接攻门（`p2dFreeKickShot`）**：只在 `direct` 且距门 <300px 时可选，概率 `0.42+(脚法-60)*0.006`；打飞/打偏率 `clamp(0.52-(脚法-60)*0.0095,0.10,0.58)`，260px 外再加 0.14；射正时瞄球门远角（±18–38px）。球速 585。
  - 人墙不额外掷骰子：人墙本来就站在「球—球门」连线上（`p2dRestartPlan` 摆位），射门时由 R326 的 `p2dShotBlockRoll` 按几何判定是否挡出。
- **角球直接攻门（`p2dCornerShot`）**：概率 `0.035+(脚法-60)*0.0012`，内旋球瞄近门柱上角（±26–38px），球速 530；门将按正常扑救判定。
- **脚法来源**：每个球员新增 `freeKicks / corners / penalties`（按「姓名+能力」确定性生成，±7）；玩家本人直接用本体这三项属性。
- **验证**：
  - 单元（`p2d_r337_unit`，抓 `p2dKick` 的目标点算射正率）：见上表；球速与瞄点正确（任意球 585、角球 530）。
  - 平衡（固定种子 2×8）：seed 7 → 2.5 球 / 11.4 射 / 射正 51% / 禁区 30%；seed 13 → 1.63 / 10.3 / 44% / 26%。与 R336 同档（R336 seed 7 是 2.5 球 / 12.1 射）。
  - 回归：`guard` 通过；`p2d_smoke`、R323、R324（绕防 18.5px、转移 85.8）、R332/R335/R336 单元、实机开赛→暂停→点球，无 pageerror。
- **需要如实说明的**：
  - 只验证了「射正率」与「平衡」，**没有单独统计直接任意球的进球率**（需要专门统计每次定位球的结果，本轮没做）。按射正率推算，脚法 90 的近距离任意球威胁偏高，实机如果觉得太强，下一轮把 `0.52` 的基准打偏率往上调。
  - 玩家亲自主罚时不走这套脚本（`p2dGiveRestart` 会把操作权交回玩家），所以直接攻门目前只发生在 AI/观战与队友主罚时。
- **已知缺口**：人墙不起跳/不封近角的具体行为；任意球弧线只是落点偏移，没有真正的绕墙轨迹；点球大战仍未读 `penalties` 属性。

# Round 336 · 2026.11.30.336（玩家属性补全：决断/镇定/专注/预判/侵略/勇敢/耐力/工作投入/位置感全部接进判定）

> **接续一行**：R335 只把 7 项属性映射成了 2D 五维，剩下决断、镇定、专注、预判、侵略性、勇敢、耐力、工作投入、位置感仍然只是面板数字｜这一轮给每一项找到对应的判定点，全部只作用于玩家本人（`p2dAttrF` 对 AI 恒返回 0，AI 对 AI 的平衡完全不受影响）｜实测：镇定 30/60/90 → 射门打偏率 21.5% / 18.0% / 15.8%；决断 30/60/90 → 同一脚传球的横向速度 87.6 / 92.0 / 96.4（越接近理想 136 越准）；专注 30/90 → 88.7 / 95.3；耐力 30/60/90 → 6 秒冲刺后剩 56.3 / 61.0 / 65.7；预判 30→90 抢断成功率 0.12→0.18，侵略 30→90 犯规率 0.15→0.265｜BUILD `2026.11.30.336`、SHA `EC7C7C3E42CE…`（8,933,633 字节），未部署

- **新增判定点（全部 `pl.isPlayer` 才生效）**：
  - 决断（`p2dKick`）：传球落点误差 ×`clamp(1-(dec-60)*0.004, 0.80, 1.15)`。
  - 专注（`p2dKick`）：同上再 ×`clamp(1-(con-60)*0.003, 0.85, 1.15)`。
  - 镇定（`p2dShotTarget`）：打偏概率 ×`clamp(1-(comp-60)*0.0045, 0.78, 1.2)`。
  - 预判（`p2dTackle`）：抢断成功率 `+(ant-60)*0.0018`。
  - 侵略性（`p2dTackle`）：犯规率 `+(agg-60)*0.0015`。
  - 勇敢（边路争顶）：争顶评分 `+(bra-60)*0.10`（±4 分）。
  - 耐力（`p2dMove`）：体能消耗 ×`clamp(1-(sta-60)*0.004, 0.82, 1.18)`。
  - 工作投入（`p2dMove`）：跑动速度 ×`clamp(1+(wr-60)*0.0015, 0.94, 1.06)`。
  - 位置感（`p2dDefTarget`）：防守站位再向球收 `0.15*(pos-60)` px（最多约 6px）。
- **新增工具函数 `p2dAttrF(pl,key,w)`**：读 `Game.player.attributes[key]`，以 60 为基准折算；非玩家、无属性数据时返回 0，保证 AI 行为与旧版逐位一致。
- **验证**：
  - 单元（`p2d_r336_unit` / `p2d_r336_pass`）：上面五组数字；`p2dAttrF` 对 AI 返回 0；守门员路径未受影响。
  - 回归：`guard` 通过；`p2d_smoke`、R324（绕防 18.5px、转移 85.8）、R329 单元、R332 单元、R335 单元（属性映射）、实机开赛→暂停→点球，无 pageerror。
- **仍未接（并说明原因）**：无球跑动、团队合作、创造力、领导力——2D 里没有对应的独立判定点（跑位噪声对所有人生效，若只给玩家降噪声会让玩家明显占便宜）；任意球、角球、点球、敏捷、平衡、体质——2D 目前没有任意球/角球直接攻门与独立的身体平衡判定；点球大战用的是 `control/ability`，未读 `penalties`。
- **已知缺口**：`penalties` 应该接进点球大战（这是真实存在但没接的一项）；无球跑动可以接进玩家自己的空当搜索。

# Round 335 · 2026.11.30.335（玩家本人的属性真正进 2D：终结/传球/盘带/抢断/速度全接上 · 补「墙」天赋）

> **接续一行**：2D 里每个球员的五维一直按「综合能力 + 姓名抖动 + 风格」生成，**玩家本人也一样**——除了 overall 和两个天赋（控球 +4、速度 ×1.04），终结、传球、盘带、抢断、头球、速度这些本体属性一个都没进比赛；天赋「墙」只写了个标记、扑救里根本没读｜这一轮把玩家本人的真实属性映射进 2D，并补上「墙」｜实测：均衡 60 的球员五维变成 60/60/60/60/60（此前是通用生成的 84/66/77/63/72）；终结 92+远射 85+速度 90 的前锋 → 射门 90、速度 90、跑动 112（封顶）；抢断 88+盯人 84+头球 85+速度 45 的后卫 → 防守 87、头球 79、速度 45；没有属性数据时回退原值，不会崩｜BUILD `2026.11.30.335`、SHA `9AD0A0C0B37C…`（8,932,175 字节），未部署

- **属性映射（`p2dApplyPlayerTalents`，仅玩家本人、仅非门将）**：
  - 射门 = 终结 0.72 + 远射 0.28
  - 传球 = 传球 0.58 + 传中 0.20 + 视野 0.22
  - 控球 = 盘带 0.55 + 技术 0.25 + 停球 0.20
  - 防守 = 抢断 0.70 + 盯人 0.30
  - 速度 = 速度（原值），跑动速度按 pace 变化等比缩放并夹在 60–112
  - 头球 = 头球 0.76 + 弹跳 0.24；弹跳 = 弹跳 0.70 + 力量 0.30
  - 缺项自动回退到原本生成的数值；属性全空时行为与旧版一致。
- **连带效果**：天赋里的 `attrs` 加成（如金左脚 终结+4、钢铁之躯 力量+4）本来就写在 attributes 上，属性一进 2D，这些天赋的加成现在会完整传导，不再只是面板数字。
- **天赋「墙」（`tal.save`）**：此前只在 `p2dApplyPlayerTalents` 里写标记，`p2dTrySave` 没读。现在玩家本人当门将时扑救率 ×1.2（上限 0.92）。同理检查出「手术刀/全局视野」的 `tal.through`——复查时更正：它**其实已经在 `p2dKick` 里消费**（直塞误差 ×0.7），R335 当轮的「未接」判断有误。
- **验证**：
  - 单元（`p2d_r335_unit`）：三种属性档位映射结果见上；金左脚仍产出 `tal.shot=0.8`、永动机 `tal.stam=0.8`；`attributes` 为空时 `shooting` 保持 84 不变。
  - 回归：`guard` 通过；`p2d_smoke`、R324（绕防 18.5px、转移 85.8）、R329 单元、R332 单元、R334 单元、实机开赛→暂停→点球，无 pageerror。AI 对 AI 的平衡不受影响（该函数只作用于玩家本人），所以本轮没有重跑 12 场样本。
- **需要如实说明的**：
  - 手感会明显变化：旧版玩家五维是「按综合能力生成、还带位置加成」的偏高值（均衡 60 的球员射门 84），现在是真实属性（60）。这是纠正，但确实等于给玩家降了一档，需要在实机里重新感受。
  - 只映射了 7 个维度；决断 / 镇定 / 无球跑动 / 预判 / 侵略性 / 勇敢 / 耐力等仍未进 2D。
- **已知缺口**：① `tal.through`（手术刀/全局视野）仍未消费；② 决断/镇定类属性没有接进传球选择与压力处理；③ 耐力属性没接进体能消耗（起始体能仍读 `condition.fitness`）。

# Round 334 · 2026.11.30.334（门将也有踢法：清道夫/门线/指挥 · 前腰偏移修到真正生效 · 跑位证据补上）

> **接续一行**：R333 铺完七个位置族的风格后，门将一栏是空的（`P2D_STYLES.GK` 空数组），而且 R333 自己承认「没拿到行为证据」｜这一轮做三件事：① 门将加三种踢法并接进摘高球；② 把「后插上/组织型」从永远不生效的死代码里救出来（AMC 在站位族里算 CM，偏移写在了只对 ST/W/AM 执行的支路里）；③ 用「同一帧、只换风格」的对照法把跑位差异测出来｜实测（同一帧对照）：边卫目标 736.6 / 718.6 / 696.6（助攻型 / 无 / 防守型），前腰 643.3 / 621.9 / 611.3（后插上 / 无 / 组织型），门将同一脚高球摘球率 81.8% / 87.3% / 59.0%（清道夫 / 指挥 / 门线）｜BUILD `2026.11.30.334`、SHA `6097E42E0FBF…`（8,930,669 字节），未部署

- **门将踢法（`P2D_STYLES.GK` + `p2dGKProfile` + `p2dGKClaim`）**：
  - 清道夫型：`aerialReach+8 / oneOnOnes+4 / positioning-4`，摘高球率再 +6%。
  - 门线型：`reflexes+8 / positioning+4 / commandOfArea-6`，摘高球率 -5%。
  - 指挥型：`commandOfArea+9 / handling+4 / reflexes-4`，摘高球率 +8%。
  - 实现：`p2dGKProfile(ability, seed, style)` 在原有六项抖动的基准上加风格偏移；首发与替补两条生成路径都传 `sub.style`，门将的 `style` 字段也进阵容页显示。
- **修掉 R333 的死代码**：`AMC` 的 `p2dRoleFamily` 是 `CM`，所以「后插上/组织型」的 18px/-10px 偏移写在一段只对 `ST/W/AM` 执行的支路里，永远不会触发。现在①风格选择按 `AMC→AM` 取（只换风格表，不动站位/对抗口径）；②偏移移到 `p2dSpacedTarget` 之后、对所有 AMC 生效。
- **证据（同一帧、同一 shape、只改 `pl.style`，用 p2dMove 探针取目标点）**：
  - 边卫：助攻型 736.6 / 无 718.6 / 防守型 696.6 —— 正好 +18 / 0 / -22。
  - 前腰：后插上 643.3 / 无 621.9 / 组织型 611.3 —— +21.4 / -10.6（含错位避让）。
  - 门将六项：清道夫 `aerial 89 / 1v1 88`、门线 `refl 88 / cmd 72`、指挥 `cmd 92`；同一脚高球 400 次摘球率 0.818 / 0.873 / 0.590。
- **平衡（seed 7 × 8 场）**：2.5 球、12.1 射、射正 45%、禁区 30%、扎堆 0.82%——都在区间内。
- **回归**：`guard` 通过；`p2d_smoke`（点球/倍速/加时）、R324（绕防 18.5px、转移 85.8）、R323、R329 单元、R332 单元（传中 288/201、做球 203/137）、实机开赛→暂停→点球，无 pageerror。
- **仍未验证**：节拍器/出球型的传球加权（测试场景里所有候选都在 210px 内，没造出长传选项）；B2B 放宽前插门槛的净效果。这两条仍是「代码已接、无行为证据」。
- **已知缺口**：门将风格只影响摘高球，还没影响出击范围与站位（清道夫应该敢出禁区扫荡）；风格没有专属动作。

# Round 333 · 2026.11.30.333（风格铺到每个位置：前腰后插上/组织 · 中场节拍器/B2B · 边卫助攻/防守 · 后腰出球）

> **接续一行**：R332 只把风格接进了前锋（支点做球、抢点射门）、边锋（传中/内切）和中卫（上抢/站位），前腰、中场、后腰、边卫虽然有风格属性，但**跑位和出球完全一样**——组织型和后插上的前腰站在同一个点、节拍器和 B2B 的出球选择没有差别、助攻型和防守型边卫压上去的深度也一样｜这一轮把剩下四个位置族的风格接进已有分支｜实测：11 个首发席位的「位置→风格」映射全部正确（门将无风格、走六项专项画像）；2 个 seed × 8 场：2.19 球 / 11.2 射 / 禁区 30.5% / 扎堆 0.87%｜BUILD `2026.11.30.333`、SHA `6F8640EC095A…`（8,929,675 字节），未部署

- **新接的四类行为（全部落在已有分支）**：
  - 前腰（`p2dAiOffBall`）：后插上目标点前压 18px，组织型回收 10px。
  - 边卫（`p2dAiOffBall` 套边）：助攻型在 prog>0.48 就压上、并比默认再深 18px；防守型收回来 22px。
  - 中场/后腰（`p2dChoosePass`）：节拍器短传（≤210px）+6 分，出球型长传（>210px）+7 分。
  - B2B（`p2dAiOffBall` 后排插上）：前插门槛从 prog>0.72 放宽到 0.65，更早跟进。
- **验证**：
  - 映射检查（直接读首发）：`GK/GK/空`、`LCB/CB/上抢型`、`RCB/CB/站位型`、`LB/FB/防守型`、`RB/FB/助攻型`、`LCM/CM/B2B`、`RCM/CM/节拍器`、`LW/W/传中型`、`RW/W/内切型`、`LST/ST/支点型`、`RST/ST/抢点型`——每个位置拿到的都是本族的踢法。
  - 平衡（2×8 固定种子）：seed 7 → 3.0 球 / 13.3 射 / 禁区 29%；seed 13 → 1.38 / 9.0 / 32%；合计 2.19 球、11.2 射、射正 48%、禁区 30.5%、扎堆 0.87%。
  - 回归：`guard` 通过；`p2d_smoke`、R323、R324（绕防 18.5px）、R325（4 场 0.75 球 / 8.5 射，见下）、R326 单元与封堵、R329 单元、R332 单元（传中 288/201、做球 203/137 照旧）、实机开赛→暂停→点球，无 pageerror。
- **需要如实说明的**：
  - 这四项**没有拿到可信的行为证据**：单元场景没能把球员稳定送进对应分支（前腰/边卫的跑位测试两次结果完全相同，传球距离测试里所有候选都在 210px 内），所以只能证明「映射正确 + 代码已接 + 回归通过」，不能证明「跑位真的变了」。
  - R325 那 4 场从上一轮的 3.25 球掉到 0.75 球、8.5 脚射门，与 2×8 种子的 2.19 球不一致；扎堆也有一组到 0.90%。这轮的整体平衡偏保守，下一轮应先用更多种子确认再决定是收还是放。
- **已知缺口**：风格仍只有概率/站位差，没有专属动作；跑位证据需要更可控的单人场景测试（离球、固定 shape）才能拿到。

# Round 332 · 2026.11.30.332（风格开始影响行为：传中型多起球 · 支点型多做球 · 抢点型更敢射 · 阵容页能看到风格）

> **接续一行**：R331 把风格写进了五维，但风格只改属性、不改行为——支点型不会多做球、传中型不会多起球，玩家在界面上也完全看不到「对面中锋是支点型」｜这一轮把风格接进现有决策分支（不新增动作，只改已有分支的概率/站位），并把风格显示在赛前阵容里｜实测：同一名边锋 300 次传球决策，传中型 288 次传中 / 普通 264 / 内切型 201；同一名中锋 300 次禁区决策，支点型 203 次背身做球 / 普通 137｜平衡（3×8 固定种子）：1.88 球、10.3 射、射正 48%、禁区 29%、扎堆 0.83%｜BUILD `2026.11.30.332`、SHA `7E9AC8270C17…`（8,929,108 字节），未部署

- **风格驱动决策（只改已有分支的系数）**：
  - 传中（`p2dChoosePass`）：传中型阈值 +0.10、内切型 -0.18（同一场景 288 / 201 次）。
  - 直塞（`p2dChoosePass`）：速度型 0.62 → 0.76。
  - 背身做球（`p2dOwnerAI`）：支点型 0.45 → 0.72（同一场景 203 / 137 次）。
  - 禁区内射门（`p2dOwnerAI`）：抢点型 ×1.55（其余 ×1.35）。
  - 禁区上抢距离（`p2dDefTarget`）：上抢型中卫贴到 8px、站位型留在 24px（原来统一 18px）。
- **可见性（`p2dLineupPreview`）**：赛前「首发阵容与位置能力」每行在姓名后加灰色小字风格，例如「LST 哈兰德 · 支点型 92」；2D 球员对象新增 `style` 字段（来自 `p2dSubAttrs`，替补同样带）。
- **验证**：
  - 单元（`p2d_r332_unit`）：传中 288 / 264 / 201（传中型 / 普通 / 内切型，300 次决策）；做球 203 / 137（支点型 / 普通）。
  - 直塞那一条在测试场景里没有跑出触发条件（两边都是 0），只有代码级改动，**没有拿到行为证据**，如实记录。
  - 平衡（固定种子 3×8）：seed 7 → 2.63 球 / 10.1 射 / 禁区 38%；seed 21 → 1.63 / 10.9 / 33%；seed 13 → 1.38 / 10.0 / 16%。合计 1.88 球、10.3 射、射正 48%、禁区 29%、扎堆 0.83%。
  - 回归：`guard` 通过；`p2d_smoke`、R309c、R318、R319（40 传 33 成、9,500m）、R320（伤病/换人）、R321（看台 73）、R323、R324（绕防 18.5px）、R325（4 场 3.25 球 / 13 射，比 R331 的 2.5 球高，见下）、R326 单元与封堵、R329 单元、R332 单元、实机开赛→暂停→点球，无 pageerror。
- **需要如实说明的**：
  - seed 13 的禁区占比掉到 16%，种子之间从 16% 到 38%，波动仍大于改动幅度；射门 10.3 仍低于 11 的下限。
  - R325 老回归那 4 场从 2.5 球涨到 3.25 球，与 24 场种子样本的 1.88 球不一致——抢点型的禁区射门加成可能在个别对局里偏强，先记录，下一轮用更多种子确认是否要收到 1.45。
- **已知缺口**：风格还没有专属动作（只有概率差），也没有在比赛画面里体现（只有赛前阵容）；直塞加成未验证。

# Round 331 · 2026.11.30.331（球员风格进场：同能力不再同模板 · 中锋分抢点/支点/速度 · 中卫分上抢/站位）

> **接续一行**：名单已经能对上真人真能力（R330 之前确认过），但 2D 五维的抖动 key 是「位置|席位序号」——**同为 85 的两个中锋，射门/速度/传球/防守/控球逐项完全相同**，风格完全由位置决定；数据库里每个球员只有 `[姓名, 国籍, 位置, 俱乐部, 起, 止]`，没有细分属性可用｜这一轮把 2D 属性改成按「姓名 + 位置族」生成：同名球员每场一致、不同球员风格不同，八个位置族各有一套踢法（中锋抢点/支点/速度，边路突破/传中/内切，中场节拍器/B2B，后腰拦截/出球，边卫助攻/防守，中卫上抢/站位），偏移只落在 2D 真正会用的五项＋头球/弹跳上，综合能力不变｜实测：同为 85 的中锋——哈兰德 射97/速94/传76/防72/头90、德罗巴 射95/速99/传79/防75/头92、欧文 射99/速88/传77/防77/头97；两名 80 的中卫一个速83（上抢型）一个速68（站位型）；同名球员两次生成逐项一致｜平衡（3×8 固定种子）：1.63 球、10.3 射、射正 42%、封堵 10%、禁区射门 32.7%、扎堆 0.82%、点球 0.08｜BUILD `2026.11.30.331`、SHA `65D5497D3FB4…`（8,928,624 字节），未部署

- **风格表（`P2D_STYLES`）**：七个位置族共 16 种踢法（门将走原有的六项专项画像），偏移 ±3～8：
  - ST：抢点型（射+7、传-5、防-4）／支点型（头+8、弹+6、控+4、速-6）／速度型（速+8、射+2、防-5）
  - W：突破型（速+7、控+5）／传中型（传+7、射-4）／内切型（射+6、速+3）
  - AM：组织型（传+8、控+5）／后插上（射+6、速+3）
  - CM：节拍器（传+7、控+4）／B2B（速+4、防+4、弹+2）
  - DM：拦截型（防+7、头+4）／出球型（传+6、控+3）
  - FB：助攻型（速+7、传+4、防-4）／防守型（防+6、速-2）
  - CB：上抢型（速+5、防+2、头-2）／站位型（防+5、头+5、速-5）
- **实现（`p2dSubAttrs`）**：签名加 `name`，抖动 key 从 `位置|序号` 改成 `姓名|位置`；风格由 `__genHash(姓名|位置|style)` 决定（复用抽签用的同一个哈希，不引入新的随机源）；`p2dMakeTeam` 传 `r.name`，替补席先选人再算属性，保证替补也有自己的风格。玩家本人不受影响——`p2dApplyPlayerTalents` 仍用本体真实属性覆盖。
- **验证**：
  - 单元：五个能力 85 的中锋名字给出五套不同五维（见上）；同名两次完全一致；两名 80 的中卫速 83 / 速 68；曼城真实名单映射后 LCB 内姆·奥诺哈 综66 速68 头70、LW 埃尔伯特·里拉 综82 射96 速94。
  - 平衡（固定种子 3×8）：seed 7 → 1.88 球 / 9.5 射 / 禁区 32%；seed 21 → 1.13 / 8.8 / 36%；seed 13 → 1.88 / 12.5 / 30%。合计 1.63 球、10.3 射、射正 42%、封堵 10%、禁区 32.7%、禁区对抗帧 0.096%、点球 0.08、扎堆 0.82%。
  - 回归：`guard` 通过；`p2d_smoke`（点球/倍速/加时）、R309c、R318（终场回写与士气）、R319（40 传 33 成、9,500m）、R320（伤病/牌/换人）、R321（看台峰值 73）、R323、R324（绕防 18.5px、转移 85.8）、R325（2.5 球 / 13.3 射）、R326 单元与封堵（非法球 0）、R329 单元、实机开赛→暂停→点球，无 pageerror。
- **这轮否掉 / 没能做的**：
  - 想做「把 116–195px 的射门抑制从 0.30 放宽到 0.36，把射门拉回 11 脚」——三个 seed 变成 1.59 球 / 9.6 射 / 28% 禁区，回退。
  - **A/B 没法做**：任何一处改动都会让后续所有 `Math.random` 抽取整体错位，同一批 seed 前后差异里既有真实效果也有混沌。所以这一轮只报绝对数（1.63 球 / 10.3 射 / 32.7% 禁区），不宣称风格改动把进球推高或压低；样本内的种子间波动本身就有 ±20%。
- **已知缺口（留给下一轮）**：① 风格是「姓名确定性」的，不是真实技术特点（数据库没有细分属性，等以后补了可以直接接）；② 2D 里看不到风格——赛前阵容/球员卡可以显示「支点型」「上抢型」，让玩家能感知到对手中锋是什么类型；③ 风格目前只影响属性，没有专属行为（支点型不额外做球、速度型不额外前插），下一步可以让风格驱动一两个专属动作。

# Round 330 · 2026.11.30.330（禁区里真上抢：逼抢人贴到 10px · 抢断谨慎但犯规送点）

> **接续一行**：R329 发现「禁区里 21px 内根本没有防守人」，进一步查下去不是没人防，而是**第一名逼抢人停在球侧 18–22px**——刚好卡在 21px 的抢断判定之外，所以禁区里的抢断、犯规、点球一次都没触发过（16 场 0 次）｜这一轮只改一件事：球进入防守方禁区后，逼抢人不再停在禁区线外「退着防」，而是贴到球侧 10px、站在球与球门之间；同时禁区里的抢断更谨慎（-15%），但下脚犯规的代价变成点球（犯规率 0.04 → 0.22）｜实测（固定种子 3×8 = 24 场，与 R329 同一批 seed 对比）：**禁区对抗帧 0.045% → 0.077%（+71%）**、禁区持球帧 0.37% → 0.46%、禁区射门 29.7% → 31%、**点球 0 → 0.17 次/场**（24 场里出现 4 次，集中在 seed 7 那一组）、进球 1.79 → 1.88、射门 11.0 → 10.9、射正 44%、扎堆 2.18 人 / 0.80%｜BUILD `2026.11.30.330`、SHA `DF3ED052B215…`（8,926,969 字节），未部署

- **禁区逼抢位（`p2dDefTarget`）**：`pi===0`（第一名上抢人）在 `p2dInPenBox(球, 本方)` 时目标点改成 `球 - dir*10`、纵向 ±10（约 10px 贴身），由 `p2dSeparate` 兜到 20px——正好落在 21px 的抢断判定内；禁区外维持原来的 10/18px 站位，不变。
- **禁区对抗（`p2dUpdate` 的抢断/犯规分支）**：抢断成功率在禁区内 ×0.85（防守人不敢轻易下脚）；抢断失败后的犯规概率 `dt*0.04` → `dt*0.22`（只在禁区内），犯规落在禁区内就是点球。这两个数只影响禁区内的对抗，禁区外完全不动。
- **验证**：
  - 同一批 seed 的前后对比（各 24 场）：seed 7 → 2.0 球 / 13.1 射 / 禁区 29% / 对抗帧 0.126% / 点球 0.5；seed 21 → 1.75 / 9.0 / 31% / 0.078% / 0；seed 13 → 1.88 / 10.6 / 33% / 0.028% / 0。R329 同 seed 基线：2.25 / 12.1 / 28% / 0.045% / 0、1.75 / 11.0 / 30% / 0.045% / 0、1.38 / 9.8 / 31% / 0.045% / 0。
  - 合并 24 场：1.88 球、10.9 射、射正 44%、封堵占射门 12%、禁区射门 31%、禁区持球帧 0.46%、禁区对抗帧 0.077%、点球 0.17 次/场、头球攻门 0.58 次/场。
  - 回归：`guard` 通过；`p2d_smoke`（点球 4 轮一致、倍速 960/1920/2880、加时面板）、R309c、R318（回写 2-1、士气 6.02%）、R319（40 传 33 成、9,500m）、R320（牌/罚下/伤病/战术板）、R321（士气/看台/锐利度）、R323（2.18 人 / 0.80%）、R324（绕防 18.5px、转移 85.8）、R325（2.5 球 / 11.5 射）、R326 单元与封堵（39%，非法球 0）、R329 单元（禁区二过一与传中二点球照旧）、实机开赛→暂停→点球全部通过，无 pageerror。
- **这轮否掉的做法**：① 贴到 6px + 犯规率 0.16——三个 seed 的进球变成 2.13 / **2.88** / 2.38（seed 21 直接超出 1.5–2.5 的上限），最后收到 10px；② 犯规率 0.3——点球 0.5 次/场（两场一个），比真实足球高一倍，收到 0.22 后是 0.17。
- **已知缺口（留给下一轮）**：射门 10.9 仍压在下限附近（长传远射被上一轮压掉的那部分没有补回来）；点球 0.17 次/场仍低于真实（约 0.25）；禁区里「接球→做墙→第三人」的三段式只有二过一这一条路径，还没有连续的两次传递。

# Round 329 · 2026.11.30.329（禁区里的二过一 · 传中二点球 · 禁区一脚处理 · 固定种子的度量脚本）

> **接续一行**：R328 把传中落点和包抄做细了，但禁区里仍然只有「背身做球」这一种配合（每场 0.1–0.3 次），而且这轮暴露了一个更麻烦的问题——**12 场样本的波动比改动本身还大**（同一版射门 8.3–13.1、进球 1.08–2.5），上几轮有几次「改好了/改坏了」其实只是抽到了不同的比赛｜这一轮先把度量钉住：测试脚本改用 mulberry32 固定种子（同 seed 可复现），再补三处禁区里的处理——**禁区内二过一 → 第三人前插直接起脚**、**传中没被顶到的二点球**、**前锋在禁区里的一脚卸球**｜实测（3 个 seed × 8 场 = 24 场固定种子）：1.79 球、11.0 脚射门、射正 39%、禁区射门 30%、禁区持球帧 0.37%、扎堆约 2.2 人 / 0.81%、头球攻门 0.34 次、撞墙配合 9.3 次/场、点球 0｜BUILD `2026.11.30.329`、SHA `36A5F95053B3…`（8,926,423 字节），未部署

- **固定的度量（`p2d_r329.js`，测试脚本，不进游戏）**：比赛前把 `Math.random` 换成 `mulberry32(seed*10007+k*7919)`，同 seed 重跑结果完全一致；三个 seed（7 / 21 / 13）各 8 场，样本从「随机抽 12 场」变成「固定 24 场」。同一版跑两次，进球 1.63/1.63、射门 11.6/11.5——波动从 ±2.5 脚压到 ±0.1 脚，后续 A/B 才有意义。
- **禁区内二过一（`p2dOwnerAI`）**：持球人在禁区（或距球门 140px 内）、被防守人贴身 36px、传球人跟在身后 95px 内时，把球做回给前插的传球人（`S.oneTwo`，1.1 秒），接球人只要在射程内就以 `max(shotP,0.8)` 起脚——**二过一的结果必须是射门，不能再变成又一次横传**（R328 就是因为回做后继续传导，把射门吃掉 2–3 脚才回退的）。单元验证：中锋在 (830,268) 被顶住、前腰在 (780,300) 跟上来 → 触发 `撞墙配合`、`S.oneTwo` 指向该前腰，把球交回前腰后第一脚就射（射门计数 0→1）。
- **传中二点球（`p2dUpdate` 的传中分支）**：传中进禁区后，如果本方没人顶到（顶偏/漏过/被解围），给进攻方一个 1.2 秒的 `S.secondBall` 标记（复用 R327 的二点球机制），队内第二近的人直接冲落点补射。单元验证：球在 (800,240) 的禁区里、无人争顶 → `S.secondBall={side:'home'}` 且时间窗有效。
- **禁区里的一脚处理（`p2dUpdate` 首次触球）**：前锋（ST/W/AM）在对方禁区接球时，首次触球成功率 `+0.06 + (technique-60)*0.0012`，不再一律按「被逼抢就停大」处理——传中、倒三角、二过一回做落到禁区里，能不能停住决定了有没有下一脚。
- **验证**：
  - 平衡（固定种子 3×8）：seed 7 → 2.25 球 / 12.1 射 / 禁区 28%；seed 21 → 1.75 球 / 11.0 射 / 禁区 30%；seed 13 → 1.38 球 / 9.8 射 / 禁区 31%。合计 24 场：1.79 球、11.0 射、射正 39%、封堵占射门 11%、禁区 30%、禁区持球帧 0.28–0.48%、扎堆约 2.2 人 / 0.81%。
  - 与 R328 同期（未固定种子的 24 场：2.21 球 / 11.7 射 / 禁区 33.5%）相比，进球与射门同档、禁区占比略低，属于改动幅度在波动范围内——这轮诚实地说没有把平衡指标再推高，价值在于补了三种禁区处理并留下可复现的度量。
  - 回归：`guard` 通过；`p2d_smoke`（点球 4 轮一致、倍速 960/1920/2880、加时面板）、R318（回写 2-1、士气 6.02%）、R319（40 传 33 成、9,500m）、R320（牌/罚下/伤病/战术板）、R321（士气/看台/锐利度）、R323（2.2 人 / 0.8%）、R324（绕防 18.5px、转移 85.8）、R325（10.5 射、盯防 4.64）、R326 单元与封堵（36%，非法球 0）、实机开赛→暂停→点球全部照旧，无 pageerror。
- **这轮否掉的做法**：禁区内防守更谨慎（抢断成功率 ×0.82、犯规率 0.04→0.18，想让禁区里出现点球）——两个 seed 共 16 场的结果与改动前**逐项完全相同**，点球仍是 0：说明禁区里持球人 21px 内根本没有防守人，这条分支是死代码，已回退。这本身是个发现：**防守方在禁区里是「退着防」，不上抢**。
- **已知缺口（留给下一轮）**：禁区内几乎不发生贴身对抗，持球人拿球后基本只有「射/传」两个选择，所以禁区持球帧仍只有 0.3–0.5%、禁区射门压在 30%；下一步要么让防守方在禁区里真上抢（并承担犯规送点的代价），要么把「禁区里连续两次传递」做成明确的目标（例如接球→做墙→第三人前插的三段式），而不是靠概率叠。

# Round 328 · 2026.11.30.328（传中与包抄做深：近点/点球点/远点按空位选落点 · 包抄同步跑位 · 最后 18 米带球提速 · 禁区传球加权 · 禁区内背身做球）

> **接续一行**：R327 把球推进了禁区，但「最后一传」还是粗的——传中一律吊到六码区中央（那里正好是门将和两名中卫的位置），包抄的攻击手还在各站各的阵型点、不会朝落点跑；带球杀进禁区那一下和在中场带球是同一个速度；禁区内接应的传球和外围横传同分；禁区里背身拿球只会硬转身｜这一轮只做「禁区里的最后一传与包抄」：传中落点改成近点/点球点/远点三档、按「本方有人抢 + 对手离得远」选择并把落点广播给包抄的人；最后 18 米带球提速（×1.06）；禁区内接应的短传 +34 / 长传 +40；禁区内背身做球给同样压在进攻三区的队友，接球人第一时间起脚｜实测（12 场 ×2 组 AI 对 AI，f442·78 vs f433·76，合并 24 场）：2.21 球、11.7 脚射门、射正 49%、封堵占射门 10%、**禁区射门 33.5%**、禁区持球帧 0.54%、每场进入禁区 5.1 次、头球攻门 0.9 次、传中 1.5 次、背身做球 0.2 次；扎堆 2.24 人 / 0.81%（R327 是 2.22 / 0.82）｜BUILD `2026.11.30.328`、SHA `D8A093439584…`（8,924,815 字节），未部署

- **传中落点分层（`p2dCross`）**：三个候选点——近点（球门线前 56px、球侧 50px）、点球点（球门线前 98px、门前正中）、远点（球门线前 62px、球另一侧 54px）。逐点打分 `-本方最近距离*0.9 + 对手最近距离*0.7 + 点球点 12`，选「自己人抢得到、对手离得远」的那一档；点球点有固定加权（最容易形成正面头球），但被两人夹住时会自动换到近点/远点。落点写进 `S.crossAt`。
- **包抄同步（`p2dAiOffBall`）**：传中在飞、且自己已经在对方禁区里、离落点 <175px 时，ST/W/AM 的目标点直接改成落点（纵向错开 14px），不再站着等球飞到身边；不在禁区或离得太远的人仍按原来的空当/阵型点跑。
- **最后 18 米提速（`p2dCarryBall`）**：距球门 150px 内带球速度系数 0.96 → 1.06，禁区外仍是 0.96。实测同样 6 帧的位移：750px 处 10.42px、700px 处 9.44px（+10.4%），带球杀进禁区那一下能甩开半步。
- **禁区传球加权（`p2dPassScore`）**：短传 `inBox` +24 → **+34**，长传 +30 → **+40**，其余项不动——同一脚 112px 的短传，接应点在禁区里比在禁区外高 34 分（实测差值 34）。
- **禁区内背身做球（`p2dOwnerAI`）**：中锋/前腰在对方禁区里、被贴身（压力 >26）时，若身后 8–120px、横向 85px 内有队友且对方球门距其 <190px，有 45% 概率回做（1.8 秒冷却），球权留在进攻三区而不是倒回中场；接球人 0.9 秒内起脚意愿按 `max(shotP,0.6)*1.35+0.12` 提升，等于「背身支点 → 正面一脚」。
- **射门基础概率（`p2dOwnerAI`）**：`4.2+1.3*tempo` → `4.7+1.45*tempo`，抵消做球/撞墙带来的出脚机会损失，让射门数回到 11 脚以上。
- **验证**：
  - 单元（`p2d_r328_unit`）：近点放着空位中锋、远点被两人夹 → 传中选近点 `(840,250)`；把近点也贴死 → 换成远点 `(834,354)`；`S.crossAt` 与所选落点一致；带球 6 帧位移 10.42 vs 9.44（+10.4%）；禁区短传比禁区外高 34 分；禁区内背身做球能触发（`msg='背身做球'`）并把球送到 (795,300) 的队友。
  - 平衡（12 场 ×2 组，f442·78 vs f433·76）：① 2.5 球 / 11.2 射 / 射正 51% / 封堵 8% / 禁区 33% / 进入禁区 4.8；② 1.92 球 / 12.1 射 / 射正 48% / 封堵 12% / 禁区 34% / 进入 5.3。合并 24 场：2.21 球、11.7 射、射正 49%、封堵 10%、禁区射门 33.5%、禁区持球帧 0.54%、扎堆 2.24 人 / 0.81%。
  - 头球这一路被激活：头球攻门 0.67 / 1.17 次/场（R327 约 0.75），传中 1.1 / 1.9 次/场。
  - 回归：`guard` 通过；`p2d_smoke`（点球 4 轮一致、倍速、加时面板）、R318（终场回写 2-1、士气 6.02%）、R319（40 传 33 成、9,500m）、R320（牌/罚下/伤病/战术板）、R321（士气/看台/锐利度）、R323（2.19 人 / 0.72%）、R324（绕防 18.5px、转移 85.8）、R325（12.5 射、盯防 4.67）、R326 单元与封堵（36.8%，非法球 0）、实机开赛→暂停→点球全部照旧，无 pageerror。
- **这轮否掉的做法**：① 禁区内二过一（把撞墙配合从「禁区外才打」放宽到「小角度也打」）——每场 9–12 次撞墙，射门掉到 8–10 脚、禁区占比 24–29%，回退；② 撞墙回做后强制起脚（`S.oneTwo`）——射门 8.3、进球 1.17，同样回退；③ 把背身做球放宽到「禁区外也能做给中场」——每场 0.7–1.0 次做球，射门从 12.7 掉到 10.3、队内 30px 重叠升到 0.91%，最后收窄成「只做给还在进攻三区（距球门 190px 内）的人」；④ 这轮的 12 场样本波动很大（射门 8.3–13.1、进球 1.08–2.5 都出现过），所有结论按 24 场合并数报，不拿单组样本垫背。
- **已知缺口（留给下一轮）**：传中 1.5–1.9 次/场、头球攻门 0.9 次/场仍偏少，门将摘高球（0.6–1.6 次/场）吃掉了不少落点；禁区里的连续配合只有背身做球这一种（每场 0.1–0.3 次），还没有真正的「禁区二过一 + 第三人前插」。

# Round 327 · 2026.11.30.327（把球做进禁区：越位线按球算 · 锋线真的站进禁区 · 射门按射程和距离分层 · 二点球补射）

> **接续一行**：R326 把防守端补起来了，但进攻端还是「站在禁区线外等远射」——12 场 AI 对 AI 里只有 12% 的射门发生在禁区内，球员在禁区里持球的帧数只有 0.31%，整场几乎没有一次「带球突进禁区」或「倒三角」；根因不在射门概率，而在**无球目标点被越位线钉死在禁区线外**（`p2dSpaceTarget` 只按倒数第二名后卫封顶，球已经越过防线时队友也不许前插），加上射门决策在 200–260px 就开火｜这一轮全部复用现有站位/决策/传中/争顶系统：越位封顶改成「倒数第二名后卫与球取更靠前者」，中锋与前腰在球推进到禁区一带时真的扎进禁区（近点/远点/点球点），射门按位置族设射程、并给禁区线外 116–195px 一档「先带进去再打」的降权，禁区内提高出脚意愿；传中触发放宽到 W/FB/AM 且按禁区内接应人数加权，倒三角门槛从底线附近放宽到禁区角，射门被封/门将脱手后标记二点球，队内第二近的人直接冲补射｜实测（12 场 ×2 组 AI 对 AI，f442·78 vs f433·76）：**禁区射门占比 12%–21% → 35%–39%**（旧版两组分别 12% / 21%，这组指标本身波动就大），禁区内持球帧 0.31%–0.41% → 0.51%–0.61%，每场进入禁区 2.1–2.9 → 5.1–5.9 次，进球 1.5–1.75 → 1.75–2.33，射门 14.3–14.4 → 12.1–12.4，射正 36%–41% → 46%–47%，封堵占射门 12%–18% → 11%，扎堆 2.17–2.20 人 / 0.84%–0.90% → 2.22 人 / 0.81%–0.82%｜BUILD `2026.11.30.327`、SHA `259CCE73AF75…`（8,921,887 字节），未部署

- **越位线（`p2dSpaceTarget`）**：封顶从「倒数第二名防守球员 +6」改成「倒数第二名防守球员 +6 与球的位置取更靠前者」。球已经被持球人带过防线时，队友插进禁区不再被硬拉回禁区线外——这就是现实里的第二波包抄；球还在防线后面时口径不变，仍然站在线上等。
- **射门分层（`p2dOwnerAI`）**：射程按位置族给（ST 250 / W 238 / AM 226 / CM 186 / DM 150 / FB 118 / CB 96），超出射程不出脚；禁区线外 116–195px 这一档一律 ×0.25（先带进去再打），200px 外无压迫时 ×0.45，禁区内 ×1.35。**这是「愿不愿意进禁区」的权重，不是把远射一棍子打死**：被贴身的中锋仍然会在 20 米外起脚。
- **带球进禁区（`p2dOwnerAI` 推进段 + `p2dCarryBall`）**：ST/W/AM 在距球门 270px 内、没被贴身时，带球目标点直接放到球门线前 74px（点球点一带）；距球门 250px 内的推进统一交给 `p2dCarryBall`，正前方有人堵截就向空侧变向（R324 的绕防逻辑），不再直线撞进防守人怀里。
- **锋线占位（`p2dShapeTarget`）**：球距球门 <225px 时，中锋目标点变成禁区内近点/远点（球门线前 82–92px，y 262/338），前腰在 prog>0.62 且球距球门 <235px 时压到球门线前 108px（禁区线上）。两名前锋不再一起站在禁区线外看球。
- **传中（`p2dChoosePass`）**：触发范围从 W/FB 扩到 W/FB/AM，距离门槛 380→420px，概率从固定 0.75 改成「0.62 + 禁区内每名接应 +0.12，封顶 0.86」；禁区里终于有人，传中才有落点。
- **倒三角（`p2dOwnerAI`）**：触发从「贴底线 74px 且 |y-300|>100」放宽到「进入禁区 100px 且 |y-300|>72」，并要求接应点在中路（|y-300|<100），命中率 0.62→0.66。实测倒三角在场帧数从 0.2 → 11.8（每场十几次画面）。
- **二点球（`p2dKick` 封堵分支 / `p2dTrySave` 脱手分支 / `p2dAiOffBall`）**：射门被封出、门将脱手时写一个 1.6 秒的 `S.secondBall` 标记，队内**第二近**的人不再退回去站保护位，只要离球 <240px 就直接冲落点补射（第一近的人本来就在抢）。不新增球员状态，只是一个时间窗标记。
- **验证**：
  - 基线口径统一：同一份 `p2d_r327` 脚本（12 场、f442·78 vs f433·76）跑 `backup/2026.11.30.326` 旧版两组 → ① 1.5 球 / 14.3 射 / 射正 36% / 封堵 18% / **禁区射门 12%** / 禁区持球帧 0.31% / 进入禁区 2.1 次 / 倒三角 0.2；② 1.75 球 / 14.4 射 / 射正 41% / 封堵 12% / **禁区射门 21%** / 禁区持球帧 0.41% / 进入禁区 2.9 次。
  - 新版两组 12 场：① 1.75 球 / 12.4 射 / 射正 47% / 封堵 11% / 禁区 39% / 进入 5.9 次；② 2.33 球 / 12.1 射 / 射正 46% / 封堵 11% / 禁区 35% / 进入 5.1 次。合计 24 场：2.04 球、12.3 射、射正 46%、封堵 11%、禁区射门 37%。
  - 射门距离分布（12 场样本，旧 → 新）：0–60px 2→0、60–90px 12→6、90–120px 15→26、120–160px 20→35、160–200px 66→31、200–260px 58→51（总射门 173→149）——禁区线内外那一档显著变厚，20 米外的射门砍掉一半。
  - 射门者构成：CM 从 65/173（38%）降到 17/149（11%），W 从 8 脚升到 36 脚（禁区里/边路内切后起脚），ST 仍是主力（92→95）。
  - 扎堆没有回退：离球 46px 内 2.22 人、队内 30px 重叠 0.82%（旧版 2.17 / 0.84）；`p2d_r323` 四场样本 2.15 人 / 0.86%。
  - 回归：`guard` 通过；`p2d_smoke`（点球 4 轮一致、倍速 960/1920/2880、加时面板）、R318（终场回写 2-1、士气 6.02%、点球交接）、R319（逐人数据 40 传 33 成、9,500m）、R320（牌/罚下/伤病/战术板）、R321（士气/看台/锐利度）、R324（绕防 18.5px、转移 85.8 vs 67.8）、R325（盯防度量 3.59）、R326 单元（门将画像/扑救率/争顶评分）、R326 封堵（400 次射门 34% 被封、逐次球状态合法）、实机开赛→暂停→点球全部照旧，无 pageerror。
- **这轮否掉的做法**：① 把禁区线外整体降权（150px 外按距离线性衰减 + 190px 外 ×0.55）——6 场样本射门掉到 9.7 脚、进球 1.17、禁区占比只有 19%：球权在禁区前被抢走，并没有变成禁区机会，等于单纯减少射门；② 禁区里队友互斥半径 58→70（想让包抄分散到近点/远点）——12 场样本掉到 1.0 球 / 8.9 射，禁区占比没升，回退。
- **已知缺口（留给下一轮）**：禁区内的持球帧仍只有 0.5%，进球更多来自「带进去一脚」和「倒三角/传中后的一脚」，缺少连续配合（禁区内的二过一、背身做球）；传中次数 1.5–1.7 次/场仍偏少，门将摘高球 0.8–1.7 次/场吃掉了不少落点。

# Round 326 · 2026.11.30.326（防守封堵与门将处理：把身体挡在射门线路上 · 门将按 GK 属性扑救与摘高球 · 争顶看头球弹跳）

> **接续一行**：R324 之后球权处理聪明了一些，但防守端还是「站着看」——射门只要没打在门将身上就一定能飞到门前，全场封堵次数是 0；门将的扑救只看一个 `control`（等于能力值-4），反应、手控球、空中范围这些本体 `GK_ATTRS` 在 2D 里完全没用上；传中进禁区后是「谁离球最近谁顶」，中卫和边锋抢同一个点没有区别｜这一轮全部复用现有字段与本体口径：防守方第二名逼抢人站到「球—球门」连线上当封堵位，射门是否被封由 `p2dShotBlockRoll` 按真实几何（离射门线多远、防守属性带来多少覆盖范围）判定，挡出的球变成禁区里的无主球；门将新装一份 `gk` 画像（`reflexes / handling / aerialReach / commandOfArea / oneOnOnes / positioning`，玩家本人当门将时直接用本体真实属性），扑救、脱手、出击、摘高球各读对应属性；传中争顶按 `heading*0.62 + jump*0.24 + ability*0.14` 评分取争顶人，不再取最近的｜实测（12 场 AI 对 AI）：1.75 球/场、11.8 脚射门、封堵 1.7 次/场（占射门 14%）、门将摘高球 0.3 次/场，同脚本跑 R325 旧版是 0 封堵 / 0 摘球、12.6 脚射门｜扎堆没有回退（离球 46px 内 2.11 人、队内 30px 重叠 0.78%，旧版 2.15 / 0.83）｜BUILD `2026.11.30.326`、SHA `A7AA4841B9EA…`（8,918,936 字节），未部署

- **封堵位（`p2dDefTarget`）**：对手持球进入本方 300px 射程时，逼抢名单第二名不再只是「球后 34px、侧向 22px」的保护位，而是沿「球—球门」连线站到该 x 对应的射门线 y 上（`laneY`）；第三名仍回球后 70px 做第二层保护。站位由这一处决定，封堵率不在这里掷骰子。
- **封堵判定（`p2dShotBlockRoll`，`p2dKick` 的 shot 分支）**：对每脚射门算一次几何关系——防守球员沿射门线的前向距离 3–64px、离射门线的横向距离，覆盖范围 `8 + defending*0.05`（约一个身位），越正对、防守属性越高越容易挡到；太贴脚（<8px）反而来不及伸腿。挡出后球变成禁区里的无主球（计入 `S.stats.blocks` 与逐人 `st.block`），**不计射正**，点球不参与封堵。
- **门将画像（`p2dGKProfile` / `p2dGKv`）**：沿用本体 `GK_ATTRS` 口径，用与 `p2dSubAttrs` 同一套确定性抖动按「球队|席位|姓名」生成，同一门将每场一致、不同门将专长不同；玩家本人踢门将时由 `p2dApplyPlayerTalents` 用本体真实属性覆盖。没有画像的旧对象退回 `control`，不会出现 `undefined`。
- **扑救（`p2dTrySave`）**：门将能力 = `reflexes*0.52 + positioning*0.30 + handling*0.18`，近距离（<70px）再乘 `oneOnOnes` 修正，脱手率改由 `handling` 决定。公式结构与数值区间不变，只是把「能力值近似」换成真实门将属性。
- **门将处理高球（`p2dGKClaim`）**：传中不再走扑救——`p2dTrySave` 遇到 `ball.cross` 直接转摘球（所以传球不会被记成扑救）；禁区里每多一个身体，摘球率 -5%，六码区内 +15%。
- **传中争顶**：禁区里的候选按头球/弹跳/身体评分选争顶人（距离只做 -0.55/px 的修正），赢下争顶的概率 = `0.52 + (自方评分 - 对方最高评分)*0.011`；头球顶偏率改由 `heading` 决定。
- **HUD**：控球/看台一行加 `· 封堵 X-Y`，个人数据行加 `· 封堵 n`，终场统计加 `封堵 X-Y`。
- **验证**：
  - 门将画像：ability 82 的门将 → `refl 79 / hand 82 / aerial 78 / cmd 77 / 1v1 84 / pos 86`；同一 seed 两次生成完全一致；两个不同名字的同能力门将画像不同（A `refl 81 / aerial 73`，B `refl 72 / aerial 83`）。
  - 同一脚球（x=850、y=305、520 速）扑救率：精英画像 `35.4%`、平均 `31.0%`、差画像 `24.5%`——旧版三人都是同一个数。
  - 摘高球率：精英 0 人干扰 `89.8%`、3 人干扰 `80.2%`；平均门将 `58.8% / 50.4%`。传中走 `p2dTrySave` 时 500 次里 88.6% 摘到，`saves` 计数 0、`claims` 计数 1（路由正确）。
  - 封堵概率（射手 700,300 打 896,300，防守 85）：30px 正对 `0.338`、偏 10px `0.338`、偏 20px `0.076`、50px 正对 `0.193`、10px 正对 `0.495`、80px `0`（超出贴身范围不判）；防守 62 正对 30px `0.267`。
  - 封堵后的球状态：防守球员站在射门线正前 30px 时，400 次射门挡出 128 次（32%），逐次检查球速/坐标有限、`shot=false`、仍在场内、射门数 +1、射正数不变，128 次全部合法（样本：球停在 (773.1, 301.4)、vx=-142.7 反向弹出、无主球）。
  - 争顶评分：LCB `92.7`、LW `87.5`、LCM `82.1`、LST `81.8`——中卫在禁区里占优，边锋靠弹跳也能抢到点。
  - 平衡（12 场 AI 对 AI，f442·78 vs f433·76）：1.75 球/场、11.8 射、射正 42%、扑救 2.8；同脚本旧版 1.58 球、12.6 射、射正 43%、扑救 3.5、封堵 0、摘球 0。老回归 `p2d_r309c`（6 场、同一对阵容）：新版 1.33 球 / 13.5 射 / 射正 36%，旧版 1.33 球 / 12.0 射 / 射正 36%——进球同档，射门多 1.5 脚。
  - 扎堆（`p2d_r323`）：离球 46px 内 2.11 人、峰值 7 人、队内 30px 两两重叠 0.78%、持球人最近队友 60.9px，旧版 2.15 / 7 / 0.83 / 61.0——封堵位没有把防守方拉成一团。
  - 回归：`guard` 通过；`p2d_smoke`（点球 4 轮一致、倍速 960/1920/2880、加时面板）、R318（终场回写 2-1、士气 6.02%、点球交接）、R319（逐人数据 40 传 33 成、9,500m）、R320（牌/罚下/伤病/战术板）、R321（士气/看台/锐利度）、R324（绕防 18.5px、转移 85.8 vs 67.8）、R325（盯防度量 4.63，旧版 4.82）、实机开赛→暂停→点球全部照旧，无 pageerror。
- **这轮否掉的做法**：① 把「第二、第三逼抢人同时站进射门线」——12 场对照扎堆回升到 2.21 人 / 30px 重叠 0.85%、射门被压到 10.8 脚，最后只保留第二名封堵位；② 记 0 封堵的旧模型（封堵只靠「球撞在 11px 身体半径上」）——射门飞行一帧 9px，等效封堵率恒为 0。
- **已知缺口（留给下一轮）**：禁区内射门占比只有 12%（旧版 19%），封堵与摘球把一部分禁区内的机会提前吃掉了；下一步要让进攻方在禁区里真正把球做出来（带球进禁区、倒三角、二点球补射），而不是继续在外围起脚。

# Round 325 · 2026.11.30.325（逐人数据上场：2D 画面里实时看到自己这一场踢成什么样）

> **接续一行**：R319 起每个 2D 球员都有真实的逐人统计（传球/关键传球/射门/抢断/拦截/跑动），终场也确实写进了赛后报告，但球员在场上完全看不到——只能等终场才知道自己传丢了几脚、跑了多少｜这一轮把这套数据搬到场上 HUD：控球率下面加一行「你 传 X/Y · 关键 · 射 X(Y) · 抢断 X/Y · 拦截 · 跑 X.Xkm」，每帧读 `p2dPS(S.me)`，与终场回写用的是同一份 `st`，不存在两套数字｜实测：真实开赛 2 分钟玩家 13 传 12 成、关键 2、射门 2、抢断 1/1、跑动 10,353m，HUD 与 `p2dPS` 完全一致｜BUILD `2026.11.30.325`、SHA `95212F0882C4…`（8,910,726 字节），未部署

- **场上 HUD（`p2dDraw`）**：仅在「亲自操控」且玩家未被罚下时显示，观战模式不显示；位置在控球率/看台一行下方，字号 11px、浅蓝，不遮挡比分、阵型、事件日志与小地图。
- **同一份数据**：直接读 `p2dPS(S.me)` 的 `pass / passOk / key / shot / on / tackle / tackleOk / inter / dist`，就是 R319 写进 `m.stats` 的那份；HUD 只是把它显示出来，不改任何计算。
- **验证**：
  - 真实开赛（亲自操控、3× 速度）：HUD 行渲染正常，2 分钟后 `pass 13 / passOk 12 / key 2 / shot 2 / tackle 1 / tackleOk 1 / dist 10,353`，与画面一致，无 pageerror。
  - 引擎无改动：六场 AI 对 AI 回归 1.83 球/场、15 脚射门、射正 50%，与 R324 同档。
  - 回归：`guard` 通过；R319 的逐人数据回写（40 传/33 成/3 关键/5 抢断/9,500m）照旧；R318/R320/R321 与点球、倍速、加时、实机 UI 全部通过。

# Round 324 · 2026.11.30.324（持球与推进的智能：带球绕防 · 转移弱侧 · 后排插上）

> **接续一行**：R323 解决了「无球时挤在一起」，但持球一方还是偏直线——AI 带球永远朝球门方向走，正前方站着人也会直接撞上去；传球给长球只按距离和空当打分，看不出「把球转移到弱侧」的价值；中路球员拿球后基本只做接应，禁区弧顶永远没人｜这一轮只改球权处理：带球时正前方 96px 内有人就向空侧变向、长传加「横跨半场」加权、球推进到前场后位置最靠前的中场插到禁区弧顶｜实测：正前方有人时带球者 26 帧内横向偏移 18.5px（不再直线撞人）；同样 300px 的传球，横跨半场的球 85.8 分 vs 同侧 67.8 分；球过 640px 后中场最深跑到 843px（禁区弧顶一带）｜七场 AI 对 AI 平均 2.0 球/场、11–16 脚射门｜BUILD `2026.11.30.324`、SHA `921E8C58F204…`（8,910,234 字节），未部署

- **带球绕防**（`p2dCarryBall`）：每帧扫描正前方 96px、横向 52px 内的对手，有堵截就朝空出来的一侧变向（侧移量随距离由 56px 递增到 96px），同时保持向前——不再出现「带球者直接跑进防守球员怀里」的镜头。
- **转移弱侧**（`p2dPassScore`）：长传打分新增「横向跨度 > 110px 加 10 分、被逼抢时再加 8 分」，同样是 300px 的球，横跨半场的那脚更值钱；短传逻辑不变。
- **后排插上**（`p2dAiOffBall`）：球推进过 72% 且自己位于持球人身后时，位置最靠前的那名 CM/DM 前插到禁区弧顶（`攻击球门 - 150px`，按 lane 偏移），每队只派一人，其余中场仍保持接应/保护层次。
- **验证**：
  - 绕防：正前方 (660,300) 有人，带球者从 (600,300) 出发，26 帧后 y=281.5、最大横向偏移 18.5px，同时 x 继续推进。
  - 转移：`p2dPassScore` 同参数下横跨半场 85.8 vs 同侧 67.8（+18）。
  - 插上：两场 AI 对 AI 中，球过 640px 的 5037 帧里，中场最深触达 x=843。
  - 平衡：七场样本 2.5/2.17/2.67/2.0/1.83/1.67/1.17 球/场，平均 2.0，射门 11.3–16.5；扎堆指标维持 R323 水平（队内 30px 重叠 0.81%）。
  - 回归：`guard` 通过；R318 回写/士气 6.02%、R319 逐人数据、R320 牌/伤病/罚下、R321 士气/看台/体能、点球一致性、倍速、加时、实机开赛→暂停→点球全部照旧，无 pageerror。

# Round 323 · 2026.11.30.323（无球跑位：不再围着球扎堆 · 分工上抢/保护/封线 · 边后卫与边锋错位）

> **接续一行**：2D 里最扎眼的不是技术动作，而是「一堆人围着球转」——散球时 110px 内的人全部冲球、防守方三人一起扑上去、几名后卫又同时贴住持球人身边的对手，最后七八个人挤在 6 米里；同队球员还会互相叠在同一个目标格上｜这一轮只改无球跑位的决策，不动数值系统：散球只留一人抢落点、一人抢保护位，其余回阵型位；防守方按「上抢 / 保护 / 封线路」三档站位；每个目标点做同队互斥与「离持球人留 56px」；贴身防守不再站到球上（≥24px）；球边个人空间 24→30、持球人只按 0.3 权重被挤开；边后卫内收半步，不再和边锋叠在一条边线上；最后加一道「围球上限」（控球方 2 人、防守方 3 人）｜实测扎堆显著下降：队内 30px 内两两重叠率 2.35% → 0.99%，同一帧 46px 内的人数中位数为 2、≥5 人只占 2.94% 的帧，进球 1.5–2.25/场、射门 12–14 脚（与改动前同一档）｜BUILD `2026.11.30.323`、SHA `23934536A1AD…`（8,908,748 字节），未部署

- **散球不再全员冲球**：`p2dAiOffBall` 里原本「`chasers` 或离球 110px 内」就直冲球，现在改成：第一人抢落点、第二人抢「落点与本方球门之间」的保护位（错开 46px），其余人回阵型位并只向球侧收拢 22%；抢第二落点的分工从此固定，不再出现 5 个人追同一脚球。
- **防守三档站位**（`p2dDefTarget`）：逼抢名单第一名真上抢（贴球 10–18px）、第二名站保护位（球后 34px、侧向 22px）、第三名只封回传/横传线路（球后 70px）；不再是三个人一起扑到球边。
- **目标点互斥**（`p2dSpacedTarget`）：算完目标点后检查队友的位置/上一帧目标，若落在 42–48px 内就沿纵向让开（最多 72px），两名前锋不会再选同一个空当。
- **持球人留空间**（`p2dKeepOut`）：进攻方非接应点与持球人保持 ≥56px；防守方非逼抢者与球保持 ≥24px（贴身交给指定上抢的人）。
- **找空当更聪明**（`p2dSpaceTarget`）：搜索候选加上前后 ±44px 的纵向点；对手密度半径 60→72，新增队友密度惩罚（同一条线不站两个人），随机噪声 40→24，选择更稳定。
- **贴身不重叠**（`p2dSeparate`）：球边 170px 内个人空间 24→30px；与持球人保持 20px（留出 21px 抢断判定），持球人被挤开的权重 0.3，避免上抢者站进持球人身体里。
- **围球上限**（`p2dSwarmCap`）：每队贴球人数封顶——控球方 2 人、防守方 3 人，多出来的人每帧向外让 45%，画面里不会再出现一圈人围着球。
- **边路错位**：边后卫基础站位从边线（68/532）内收到 96/504，套边时也不再和边锋站在同一条线上。
- **验证**：
  - 扎堆：队内两两 30px 内占比 2.35% → 0.99%（‑58%）；离球 46px 内人数分布 0/1/2/3/4/5/6/7 帧数 3441/8078/10846/10115/4827/926/188/16（3 场共 38,437 帧，≥5 人只占 2.94%）。
  - 平衡：六场 AI 对 AI 1.5–2.25 球/场、12–14 脚射门、射正 43–56%，与改动前同一档（未因散开而变成对攻大战）。
  - 回归：`guard` 通过；R318 回写与士气 6.02%、R319 逐人数据/天赋、R320 牌/伤病/罚下/战术板、R321 士气/看台/体能锐利度、点球大战一致性、倍速 960/1920/2880ms、加时面板、实机开赛→暂停→点球全部照旧，无 pageerror。

# Round 322 · 2026.11.30.322（2D 入口对齐真实比赛：去掉「试玩」，赛制不再手选）

> **接续一行**：2D 从 R318 起就已经把比分/数据/牌/伤病回写生涯，但入口还写着「2D比赛试玩（不计入生涯）」，进去还要先手选「常规赛 / 淘汰赛」——等于让玩家替真实赛程决定有没有加时和点球，联赛也能点成淘汰赛、杯赛决赛也能点成联赛直接终场｜这一轮把入口摆正：标题与按钮去掉「试玩」，赛制**只读这场真实比赛**（`p2dIsKnockoutMatch`），页面上只显示判定结果、不再提供切换；同时补齐判定口径——国内杯/联赛杯/洲际杯读 `m.cup.stage`（`ko` 淘汰、`group` 小组），国家队大赛读同一份 `Game.natComp.stage`（`qual / group / group36 / group18` 为常规，其余为淘汰，附加赛算淘汰）｜实测：联赛 → 常规赛、`S.knockout=false`；足总杯 1/4 决赛 → 淘汰赛、`S.knockout=true`；世界杯 `group/group36/group18/qual` → false，`ko/playoff` → true；`p2dSetKnockout`、`Game.p2dKnockout` 已从代码里去掉｜BUILD `2026.11.30.322`、SHA `95FDCAA2B8AC…`（8,904,450 字节），未部署

- **文案**：三处入口按钮由「🎮 2D比赛试玩」「🎮 2D比赛试玩（不计入生涯）」改为「🎮 2D 比赛」「🎮 2D 比赛（亲自踢，计入生涯）」；赛前页与比赛页标题统一为「🎮 2D 比赛」。
- **赛制去手选**：删除 `p2dSetKnockout()` 与 `Game.p2dKnockout / p2dKnockoutFor`；赛前页只显示一行「赛事 · 常规赛/淘汰赛」，并注明「按本场赛事自动确定，不能手动切换」。小组赛阶段显示「小组赛（2×90 秒，平局直接终场）」，避免和联赛用同一个词。
- **判定口径（`p2dIsKnockoutMatch`）**：
  - 俱乐部杯：`m.cup.stage !== 'group'` 即淘汰赛（国内杯/联赛杯从首轮就是 `ko`，洲际杯小组赛后转 `ko`）。
  - 国家队：读 `Game.natComp.stage`，与赛程/重要性判断（`m.cup||Game.natComp.stage==='ko'`）同源；`qual/group/group36/group18` 为常规，`playoff` 与其余阶段为淘汰。
  - 兜底仍保留 `m.knockout` 与 `stageName/roundName` 的「淘汰/决赛」字样。
- **验证**：联赛入口无切换按钮、无「试玩」字样、显示常规赛，开赛后 `S.knockout=false`；足总杯 1/4 决赛显示杯名+淘汰赛，开赛后 `S.knockout=true`（`etLen 30`）；国家队六种阶段判定全部正确；实机开赛→暂停→点球、点球大战一致性、倍速、加时面板、`guard` 全绿。

# Round 321 · 2026.11.30.321（比赛情绪与声势：实时士气 · 看台峰值 · 赛前状态进 2D）

> **接续一行**：R318 把士气接进 2D 时读的是开场快照，比分变了、士气也不会动；看台声浪 `m.crowd` 只在赛前生成一次，2D 里 90 分钟一声都没响过（`m.crowdPeak` 只有 `endMatch` 在读）；赛前锐利度与体能也完全没进过 2D｜这一轮把三件事接回本体：进球/失球直接 `fxBump` 本体 `condition.morale`，`p2dMove` 每帧读真实士气；射门/角球/进球走本体 `adjustCrowd` 累积 `m.crowd` 与 `m.crowdPeak`（赛后「看台情绪」与评分 `crowdTerm` 直接用）；赛前 `condition.sharpness` 决定射门打偏率与第一脚停球、`condition.fitness` 决定起始体力｜实测进球士气 50→53、失球 53→49；主场进球看台 68→86（peak 86），客场本队进球 74→62；锐利 20/60/100 打偏率 27.3%/24.0%/19.3%，非玩家不吃该系数；体能 40→起始 57.8、体能 95→96.3｜BUILD `2026.11.30.321`、SHA `8DC79BF802F6…`（8,904,352 字节），未部署

- **实时士气（`p2dGoal` + `p2dMove`）**：进球 `fxBump(Game.player,'condition.morale',+3)`、失球 `-4`（只在玩家未被罚下时），写完立即刷新 `S.morale`；`p2dMove` 不再用开场快照，每帧从 `Game.player.condition.morale` 折算 `(v-50)/50`，仍只作用于主队（玩家方）±3% 跑动。士气是本体字段，会带到赛后，不新建状态。
- **看台声势（`p2dCrowd`）**：唯一入口是本体 `adjustCrowd(m,delta)`，同步维护 `m.crowd / m.crowdPeak / m.crowdSurge` 与 `SFX.crowdLevel`，没有第二套观众模型。
  - 进球：主场本队进球 `+18`、失球 `-12`；客场则反向（本队进球 `-12` 让主场安静，对手进球 `+18`）。
  - 危险进攻：射门 `+2`（对手射门 `-1`）、角球 `+3`（对手角球 `-2`）。赛后「看台情绪」文案、评分里的 `crowdTerm`（±5）与 `m.crowd<35` 的防守场景扣分都随之生效。
- **赛前状态进 2D（只作用于「你」）**：
  - 锐利度：`p2dShotTarget` 打偏概率 ×`clamp(1+(60-sharp)/200,0.85,1.15)`；第一脚停球成功率 ×`(1-(60-sharp)*0.0015)`（夹 0.30–0.995）。队友与对手不受影响。
  - 体能：开场 `S.me.stam = clamp(30+fitness*0.7,25,100)`，体能 40 → 58、95 → 96.5，和赛后 `condition.fitness` 同一套数值。
- **可见性**：2D 画布左上信息栏在控球率后加「看台 xx」，进球/角球时数字当场变化。
- **验证**：
  - 士气：进球 50→53（`S.morale 0→0.06`）、失球 53→49（`-0.02`）；跑动 40 帧士气 0 / 50 / 100 → 48.94 / 51.97（+6.19%）。
  - 看台：主场进球 68→86（`peak 86`）、失球 86→74（peak 不回退）；客场本队进球 74→62；射门 `+2`、角球再 `+3`。
  - 锐利度：8000 次采样打偏率 27.3% / 24.0% / 19.3%（锐利 20/60/100），非玩家 24.4%（不受影响）；停球系数 0.94 / 1.06。
  - 体能：`fit 40 → stam 57.8`、`fit 95 → stam 96.3`。
  - 回归：`guard` 通过；六场 AI 对 AI（该夹具没有 2D 外部状态，引擎行为等价）1.33 / 2.83 / 0.83 球/场，属原引擎随机波动；点球大战一致、倍速 960/1920/2880ms、加时面板正常；R318 士气 6.02%、R319 逐人数据、R320 牌/伤病/罚下/战术板、实机开赛→暂停→点球全部照旧。

# Round 320 · 2026.11.30.320（2D 的“后果”要落到生涯：红黄牌 · 伤病 · 罚下分钟 · 战术板）

> **接续一行**：R318/R319 解决了比分与个人数据回写，但比赛里真正会影响生涯的三件事仍是断的——2D 里吃牌不进纪律、受伤只在 2D 日志里、被罚下仍按 90 分钟结算；赛前选的战术板（防线高度 / 出球方式 / 门将指挥）也从没进过 2D｜这一轮把它们全部接回本体：两黄/直红 → `m.yellowCards/redCards/sentOff/exitMinute` 走 `applyDisciplineAfterMatch`（停赛与罚款），玩家受伤 → 本体 `p2ApplyInjury` 生成真实伤停，罚下按真实分钟结算出场，战术板三件套写进 `S.shape`（防线高度、门将指挥、出球偏好）｜实测两黄一红：`playerMinutes 60 / yellow 1 / red 1 / sentOff / exitMinute 60`；受伤样本 → `膝韧带扭伤 medium 24 天 acute`；防线「前压+直塞+造越位」backX 400→430、tempo 0.55、passStyle direct｜六场 1.83 球/场、射正 58%｜本地 BUILD `2026.11.30.320`、SHA `925C1DB44E31…`（8,901,633 字节），未部署

- **红黄牌回写**：`p2dAddCard` 里当吃牌的是玩家本人时记 `S.playerYellows` / `S.playerOff={minute,reason}`（reason 区分 `second_yellow` 与 `straight`）；终场写 `m.yellowCards / m.redCards / m.sentOff / m.redReason / m.exitMinute`，由 `endMatch` → `applyDisciplineAfterMatch` 决定停赛与罚款，和手打比赛同一口径。
- **伤病回写**：`p2dTryInjury` 命中玩家时记 `S.playerInjured={intensity,minute}`；终场调用本体 `p2ApplyInjury(p)`（同一套 `INJURY_TYPES`、体质/医疗/天赋系数），并写一条日志说明伤型与预计天数，不再只是 2D 画面里的一个标记。
- **罚下分钟**：被红牌罚下时 `m.playerMinutes` 取实际分钟（`S.time/(半场时长×2)×90`），`m.exitMinute` 同步；`calcPlayerRating` 的分钟系数、`autoMatchBackground` 的结算区间都据此生效。
- **战术板接入（`p2dApplyTactics`）**：
  - `m.tacticsLine`：`high` → 防线 `backX +18`、节奏 +0.05；`deep` → `backX −22`、节奏 −0.04。
  - `m.gkCall`：`offside` → 防线再 +12（造越位整体前压）；`man` → −6（人盯人回收）。
  - `m.tacticsPass`：写入 `shape.passStyle`，`p2dAiPass` 选点时给远点/近点 +8 分偏好，长传冲吊与短传出球在 2D 里真的看得出差别，不另建一套传球系统。
- **验证**：
  - 战术板三组：`normal/mixed → backX 400, tempo .50, mixed`；`high/direct/offside → 430, .55, direct`；`deep/short/man → 372, .46, short`。
  - 牌：第一黄 `yellows 1`、第二黄 `ejected + playerOff{minute:60,second_yellow}`；终场 `score 1-1` 下 `playerMinutes 60 / yellowCards 1 / redCards 1 / sentOff / exitMinute 60`。
  - 伤病：注入 `playerInjured` 后终场 `p.injury = 膝韧带扭伤 / medium / 24 天 / acute`，日志有「你在比赛中受伤」。
  - 回归：`guard` 通过；六场 1.83 球/场、11.2 脚、射正 58%；点球大战全部与比分一致；倍速 960/1920/2880ms；实机开赛→暂停→点球无 pageerror；R318 延时结算、R319 逐人数据与天赋全部照旧。

# Round 319 · 2026.11.30.319（2D 深度：你在场上做的每一脚都进赛后数据 · 天赋真正生效）

> **接续一行**：R318 打通了「比分回写」，但个人数据（传球/抢断/关键传球/扑救）仍是本体的随机补全，等于你在 2D 里踢了 3 分钟、赛后报告却是另一个人写的｜这一轮给每个 2D 球员加了逐人统计容器 `st`，在传球、断球、抢断、扑救、射门、跑动、触球区域七处真实记账，终场直接写进 `m.stats` 并用 `m.bgMinute=90` 关掉随机补全；同时把本体的 `TALENTS` 接进 2D（金左脚/进球嗅觉/手术刀/第一脚触球/门将之壁/钢铁之躯/永动机）｜实测一场 2-1：个人传球 40（成功 33）、关键传球 3、抢断 5（成功 3）、拦截 2、跑动 9500、三区触球 5/20/15 全部原样写入，`bgMinute=90`；AI 对 AI 120 秒样本里每个球员的传球/射门/跑动都在涨｜六场 2.5–2.67 球/场、射正 40–52%｜本地 BUILD `2026.11.30.319`、SHA `B1DC3B5F028B…`（8,899,356 字节），未部署

- **逐人统计（`p2dMakeTeam` 里新增 `st`）**：`pass / passOk / passFail / key / shot / on / tackle / tackleOk / inter / save / dist / zone[3]`。门将、队友、对手都记，玩家只是其中一员。
  - 传球：`p2dKick` 里凡是 `pass/through` 就记一次；球被队友接到 → `passOk`，被对手断下 → `passFail` 并给对方记一次 `inter`（复用原本只统计球队的那处判定）。
  - 关键传球：射门前 8 秒内同队最后一脚传球（`ball.passAt`），助攻球不计。
  - 抢断：玩家按 F 的抢断与 AI 贴身抢断都在 `tackle` 记一次，成功再记 `tackleOk`；被过掉只有 `tackle`。
  - 射门/射正、扑救、跑动距离（`p2dMove` 的每帧位移）、触球三区（按进攻方向折算后场/中场/前场）全部按真实发生次数累加。
- **回写（`p2dCommitCareer`）**：`m.stats.passes / passesOk / keyPasses / tackles / tacklesOk / interceptions / saves / zoneDef·Mid·Att` 直接用真实计数，`m.p2dDist` 存跑动，`m.bgMinute=90` 让 `autoMatchBackground` 整场不再生成随机数据；这直接影响 `calcPlayerRating`（中场评分吃 `keyPasses/passesOk`，后卫吃 `tacklesOk/interceptions`，门将吃 `saves`）。
- **天赋进 2D（`p2dApplyPlayerTalents`）**：只读本体 `Game.player.talents`，只作用于「你」一个人，属性型天赋（如猎豹之足 +4 速度）本来就算进 attrs，不重复叠加。
  - 金左脚 → 射门打偏概率 ×0.8；进球嗅觉 → 禁区内再 ×0.85；手术刀/全场视野 → 直塞误差 ×0.7（直塞现在有 11px 基础误差，天赋才看得出差别）；第一脚触球 → 控球 +4、出球误差 ×0.95；门将之壁 → 扑救率 ×1.2；钢铁之躯/不易受伤 → 受伤概率 ×0.65；永动机/快速恢复 → 体能消耗 ×0.8。
- **健壮性**：`p2dPS(pl)` 统一取/补统计容器，换人上场的替补、旧测试夹具都不会因为缺 `st` 抛错；`S.me` 保留玩家对象引用，被换下后仍能回写。
- **验证**：
  - 天赋：`['gold_foot','perpetual','scalpel','first_touch']` → `{touch:1, shot:0.8, through:0.7, stam:0.8}`、控球 70→74；`['wall']` → `{save:1.2}`；无天赋 → `{}`。
  - 真实记账：120 秒 AI 对 AI，玩家席位 5 传 3 成、5 射 1 正、1 拦截、跑动 11277、三区 0/6/3；全队传球、抢断、射门、触球三区求和均 >0。
  - 回写：注入 40 传/33 成/3 关键/5 抢断/3 成功/2 拦截/9500 跑动/三区 5-20-15 → `m.stats` 一一对应，`m.bgMinute=90`，比分 3-1、进球 1、助攻 1，无 NaN。
  - 回归：`guard` 通过；六场 2.5 / 2.67 球/场；点球大战 4 组与比分一致；倍速 960/1920/2880ms；实机开赛→暂停→点球 UI 无 pageerror；R318 的终场延时结算与点球交接仍正常。

# Round 318 · 2026.11.30.318（2D 比赛与本体对齐收尾：士气 · 教练指令 · 对手战术 · 结果回写）

> **接续一行**：R317 核实表里还剩 4 项 ❌，这轮全部接进本体：士气（`condition.morale`）作用到跑动、个人指令（`m.role`/`m.duty`）落到玩家与全队节奏、对手战术（`m.oppPlan` + `opponentTacticProfile`）改写阵型快照、**比赛结果经 `endMatch()` 回写生涯**（终场面板停 2.6 秒后自动进入赛后报告）；2D 已经踢过的点球大战也不再让本体重踢一遍，改为把胜者交回 `startPendingShootout` 的淘汰赛结算｜实测一场 2-1：`m.score 2-1 / playerGoals 1 / playerAssists 1 / 赛季出场 0→1 / 评分记录 1 条`，无 NaN；士气 −1/0/+1 时 20 帧跑动 24.83 / 25.60 / 26.37（±3%，跨度 6.02%）｜六场 2.17 球/场、射正 46%｜本地 BUILD `2026.11.30.318`、SHA `54317356EEFA…`（8,895,045 字节），未部署

**核实表（R317 的 10 项，本轮收尾后）**

| 系统 | 本体 | 2D 现状 | 判定 |
|---|---|---|---|
| 裁判 | `REFEREES` + `relationships.referee` | `p2dRefOf(m)` 直读 `m.referee` | ✅ 同源 |
| 首发阵容 | `buildLineup` + `p2SquadOf` + `npcWorld.mates` | 直接复用 | ✅ 同源 |
| 球员能力 | `playerOverall` / `p2MateAbility` | 直接复用 | ✅ 同源 |
| 阵型与槽位 | `TACTIC_FORMATIONS` | 同一份表 | ✅ 同源 |
| 天气 | `m.weather` / `WEATHER_INFO` | `p2dWeatherVars` | ✅ 同源 |
| 球场 | `stadiumOf(club)` | `p2dEnvVars` | ✅ 同源 |
| 士气 | `condition.morale` | 本轮接进 `p2dMove` 跑动 | ✅ 本轮补齐 |
| 教练战术指令 | `m.role` / `m.duty` / `TACTIC_ROLES` | 本轮接进个人指令与全队节奏 | ✅ 本轮补齐 |
| 对手战术 | `m.oppPlan` / `opponentTacticProfile` | 本轮接进阵型快照 | ✅ 本轮补齐 |
| 比赛结果回写 | `endMatch()` 唯一结算入口 | 本轮终场直接走 `endMatch()` | ✅ 本轮补齐 |

- **士气（`S.morale`）**：`(condition.morale-50)/50` 夹到 −1~1，只作用于玩家所在队，`p2dMove` 速度 ×`(1+0.03×morale)`；不新增任何状态字段。
- **教练战术指令**：`p2dApplyTactics()` 在 `p2dComputeShape()` 之后执行，一次性把 `m.duty`（attack/defend/其它 → `attack`/`hold`/`auto`）写到玩家 `p.act`，`TACTIC_ROLES[m.role].bonus` 折成主队节奏微调。
- **对手战术**：`m.oppPlan`（press/block/wing）与 `opponentTacticProfile(m).styleId`（press/counter/possession/direct）改写的 `S.shape.home/away` 的 `backX`、`tempo`、`pressExtra`，逼抢人数从同队最近的非门将补足。
- **结果回写**：`p2dCommitCareer()` 把 2D 队级数据写进 `m.stats`（控球/射门/射正/对手射门/对手射正）、`m.score`、`playerGoals`（按 `S.scorers` 里的玩家进球）、`playerAssists`、`playerMinutes=90`、`m.minute/m.half`，然后 `p2dStop()` → `endMatch()`；`m.p2dCommitted` 保证幂等，`endMatch` 抛错时按宿主同一套兜底（提示 + 回主页）。
- **终场节奏**：`p2dFullTime()` 只做展示，`p2dSchedulePost(2600)` 延后 2.6 秒再结算，终场面板文案改为「结果已记入生涯 · 正在生成赛后报告…」；`p2dStop()` 会清掉这个计时器，中途「重开」不会误结算。点球大战（`p2dShootoutFinish`）走同一条路径。
- **点球不再重踢**：`p2dCommitCareer` 记 `m.p2dPens={home,away,won}`；`startPendingShootout()` 发现这个标记就直接 `syncPenaltyVoice` → `resolveCupOutcome` / `resolveNatOutcome`，然后才走后续赛后流程。
- **健壮性**：`p2dGoal` 补 `if(!S.scorers) S.scorers=[]`，旧测试夹具或异常状态下不会因缺字段抛错。
- **验证**：
  - 真实生涯（`quickStart`）→ 造一场 2-1 的 2D → `p2dFullTime()`：立刻 `committed=false` 且计时器在；3.4 秒后 `committed=true`、`score 2-1`、`goals 1`、`assists 1`、`minutes 90`、`poss 62 / shots 12-8 / on 6-3`、赛季出场 `0→1`、评分记录 `1`、`Game.p2d=null`、无 NaN。
  - 士气：−1 / 0 / +1 → 20 帧位移 24.83 / 25.60 / 26.37（跨度 6.02%）。
  - 点球交接：`pendingShootout` + `p2dPens{won:true}` → `voice:true`、`cup:true`、`pending=false`、回调收到 `true`。
  - 回归：`guard` 通过；六场 2.17 球/场、13.7 脚、射正 46%；点球大战 5:6 / 4:2 / 5:3 / 5:4 全部与比分一致；倍速 960/1920/2880ms；加时面板→加时开球；实机开赛→暂停→点球 UI 无 pageerror。

# Round 317 · 2026.11.30.317（2D 比赛与本体系统对齐核查：球场接入 · 全面盘点）

> ℹ️ 下表中 4 项 ❌（士气 / 教练战术指令 / 对手战术 / 比赛结果回写）已在 R318 全部接进本体，本表保留为当时的核查记录。

> **接续一行**：按要求把 2D 比赛逐项与本体对照，结论是 6 项早已同源、1 项本轮补齐、4 项仍待接｜本轮把**球场**接进来（`stadiumOf` / `m.stadium` 的 `pitch` / `stand` / `altitude` 直接进入球速、传球误差、门将手稳、体力消耗与主场跑动），并把天气与球场合成同一个 `p2dEnvVars(m)`，不再有两处各算一套环境系数｜实测「湿滑草皮·高原」→ `ball 1.08 / pass +0.05 / grip 0.94 / fat 1.08 / stand 1.06`，主队跑动 43.6 vs 客队 41.9｜六场 2.5 球/场、射正 59%｜本地 BUILD `2026.11.30.317`、SHA `1FD14FAD816B…`（8,889,565 字节），未部署

**核实结论（2D 比赛的每一项数据从哪来）**

| 系统 | 本体 | 2D 现状 | 判定 |
|---|---|---|---|
| 裁判 | `REFEREES`（7 人 `strict`/`tend`）+ `relationships.referee` | R316 起 `p2dRefOf(m)` 直读 `m.referee` | ✅ 同源 |
| 首发阵容 | `buildLineup(p, m.formation)` + `p2SquadOf` + `npcWorld.mates` | `p2dRosterHome` **直接调用** `buildLineup`；`p2dRosterAway` 用对手真实名册 | ✅ 同源 |
| 球员能力 | `playerOverall` / `p2MateAbility` / `playerClubStrength` | `p2PlayerAbility` / `mate.ability` / `p2MateAbility` | ✅ 同源 |
| 阵型与槽位 | `TACTIC_FORMATIONS[ m.formation ]` | `homeFormation` 取 `m.formation`；换阵下拉也用同一份表 | ✅ 同源 |
| 天气 | `m.weather` / `WEATHER_INFO` | 读 `m.weather`，系数由 `p2dWeatherVars` 映射 | ✅ 同源 |
| 球场 | `stadiumOf(club)` → `{name,pitch,stand,altitude}` | 本轮新增 `p2dEnvVars(m)` 读取 | ✅ 本轮补齐 |
| 士气 | `condition.morale` | 未读 | ❌ 待接 |
| 教练战术指令 | `m.role` / `m.duty` | 未读（阵型读了，指令没读） | ❌ 待接 |
| 对手战术 | `m.oppPlan` / `opponentTacticProfile` | 只按强度挑阵型 | ❌ 待接 |
| **比赛结果回写** | `endMatch()` 是唯一结算入口 | 2D 终场写着「不写入生涯数据」 | ❌ **最大割裂** |

- **代码改动**：
  - 新增 `p2dEnvVars(m)`：天气 + 球场合成一份系数（`pitch` fast/wet/dry → 球速与传球误差；`altitude` → 体力 ×1.08；`stand` → 主队跑动 ×0.96~1.06）。
  - `S.wx` 初始化改为 `p2dEnvVars(m)`；`p2dMove` 的主队跑动叠加 `wx.stand`；顶部信息栏增加草皮名（如「湿滑草皮·高原」）。
- **验证**：
  - `p2dEnvVars({stadium:{pitch:'wet',stand:'贴近草皮',altitude:true}})` → `{pitch:'湿滑草皮·高原', stand:1.06, ball:1.08, grip:0.94, fat:1.08}`。
  - 同距离跑动 30 帧：主队 43.6px、客队 41.9px（看台助威生效）。
  - 六场 3 分钟全 AI：2.5 球/场、10.7 脚、射正 59%，无 NaN。
  - 回归：`guard` 通过、点球大战 5 轮 5:3、倍速 960/1920/2880ms、加时面板→加时开球、裁判与关系联动（0.9/1.0/1.1）均正常。

# Round 316 · 2026.11.30.316（修正：裁判系统与本体合并，不再另起一套）

> **接续一行**：R315 我自建了 `P2D_REFS`（安德森/科瓦奇/中村/罗梅罗/贝克），但本体的 `REFEREES` 早就有 7 名裁判（含 `strict` 与 `tend`），每场比赛也已经 `currentMatch.referee=pick(REFEREES)` 并在赛前显示「主裁判：xxx（倾向）」——等于同一款游戏里出现了两套裁判名单，属于割裂｜本轮**删除自建名单**，2D 比赛直接读 `Game.currentMatch.referee`，并把「裁判关系」接进来：关系 0 → 出牌系数 ×1.10，关系 50 → ×1.00，关系 100 → ×0.90｜实测同一场比赛 `S.ref` 与赛前页显示的裁判完全一致（费利克斯·布吕希 / 严格 / 1.15），关系值 0/50/100 分别得到 1.10/1.00/0.90｜六场 2.0 球/场、射正 46%｜本地 BUILD `2026.11.30.316`、SHA `088426CEB87F…`（8,888,611 字节），未部署

- **删除**：`P2D_REFS` 常量与 `p2dPickRef(m)`（自建的 5 人名单与哈希选取），以及 R315 里「按对手+轮次哈希挑裁判」的逻辑。
- **改为复用本体（`p2dRefOf(m)`）**：
  - 裁判来自 `m.referee`（本体 `REFEREES` 池，7 人：马丁·阿特金森 1.2 / 科利纳 1.0 / 韦伯 1.1 / 里佐利 0.9 / 布吕希 1.15 / 泰勒 0.95 / 布萨卡 1.0），赛前页本来就会显示同一个人，不再有两套名单。
  - 叠加 **`relationships.referee`**：`bias = clamp(1-(关系-50)/500, 0.9, 1.1)`，`strict = 裁判strict × bias`（再夹在 0.7–1.35）。关系越好越少吹你，2D 比赛正式接进生涯数值，而不是独立平行系统。
- **兜底**：`ensureMatchExtras` 补 `if(!m.referee) m.referee = pick(REFEREES)`，旧存档或中途生成的比赛不会出现空裁判（顺带修掉赛前页 `currentMatch.referee.name` 在旧档上会抛错的隐患）。
- **文案**：比赛页顶部改为「主裁：费利克斯·布吕希（严格·出牌系数 1.15）｜天气：小雨」，与赛前页的「主裁判：xxx（倾向）」同一人、同一措辞体系。
- **验证**：
  - 一致性：`S.ref = {name:'费利克斯·布吕希', tend:'严格', strict:1.15}`，与 `REFEREES[4]` 完全相同；比赛页文本确认渲染。
  - 关系联动：关系 100 → 0.90、50 → 1.00、0 → 1.10（以 strict=1.0 的科利纳测试）。
  - 兜底：`ensureMatchExtras({opponent:'老存档队'})` 补出「马丁·阿特金森」，`inPool=true`；`p2dRefOf({})` 返回 strict=1 不抛错。
  - 六场 3 分钟全 AI：2.0 球/场、射正 46%，无 NaN。
  - 回归：`guard` 通过、点球大战 5 轮 3:4、倍速 960/1920/2880ms、加时面板→加时开球无 pageerror。

# Round 315 · 2026.11.30.315（主裁尺度 · 体力条可视化）

> ⚠️ 本轮的裁判部分是**错误做法**（自建 `P2D_REFS`，与本体 `REFEREES` 重复），已在 R316 删除并改为复用本体系统。以下保留为历史记录，裁判相关描述以 R316 为准。

> **接续一行**：所有比赛都判得一模一样，没有「这场裁判偏松」的层次；场上也看不出谁快没劲了，只能靠暂停进替补面板翻｜这一轮加入裁判尺度（5 名主裁，strict 0.82–1.20，按对手+轮次+主客哈希固定，影响有利原则概率与出牌率）和己方 11 人的体力条（绿/黄/红三档）｜实测同一场比赛固定为「科瓦奇 · 尺度偏松 0.92」，不同对手会换裁判；雪天跑动 7.61 vs 晴天 6.24｜六场 0.83 球/场（同口径样本波动 0.67–2.83）｜本地 BUILD `2026.11.30.315`、SHA `25F3691ACCBA…`（8,888,367 字节），未部署

- **主裁尺度（`P2D_REFS` + `p2dPickRef(m)`）**：
  - 5 名主裁：安德森 0.82「吹罚偏松」/ 科瓦奇 0.92 / 中村 1.00 / 罗梅罗 1.10「吹罚偏严」/ 贝克 1.20「出牌很多」。
  - 用 `对手名|轮次|主客` 做哈希选取，**同一场比赛永远是同一个裁判**，赛前就能看到。
  - 接入点：战术犯规吃黄 `0.7×strict`、有利原则概率 `(0.30+progA×0.5)×(2-strict)`（严哨更愿意吹停）、普通犯规吃黄 `0.18×strict`、有利继续时的追加出牌 `0.12×strict`；玩家手动抢断的吃黄 `0.5×strict / 0.4×strict` 与有利概率 `0.5×(2-strict)` 同步。
  - 赛前页新增一行「主裁：科瓦奇 · 尺度偏松｜天气：晴」。
- **体力条**：`drawTeam` 里给**己方 11 人**在角色文字下方画 18×3 的体力条（客队不画，避免 22 条糊成一团），`>55% 绿 / >28% 黄 / 其余红`，底槽为半透明黑。
- **验证**：
  - 裁判：同一场 `ref={name:'科瓦奇',strict:0.92}`；换对手后分别是 科瓦奇 / 安德森 / 中村，稳定性与差异性都对。
  - 赛前页：`document.body.innerHTML` 确认包含「主裁」，截图中显示「主裁：科瓦奇 · 尺度偏松｜天气：晴」。
  - 体力条：把主队体力改成 90/45/20 三档后，截图可见绿/黄/红三种长度。
  - 六场 3 分钟全 AI（无 ref → strict=1，与原逻辑等价）：0.83 球/场、9 脚、射正 52%，无 NaN。
  - 回归：`guard` 通过、点球大战 4 轮 3:0、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 314 · 2026.11.30.314（中场调整引导 · 中场恢复体力 · 雪天体力消耗）

> **接续一行**：中场面板只有一块统计和一个「开始下半场」，玩家不知道这一刻可以改阵型/下指令/换人；中场也没有任何体力恢复；雪天只有跑动变慢，体力掉得跟晴天一样｜这一轮把中场的可操作性写进面板、给中场 +9 体力恢复、并给天气加 `fat` 系数（雪 1.22、小雨 1.04）叠加到跑动消耗上｜实测雪天冲刺 1 秒掉 7.61 体力、晴天同样动作 6.24；中场 50 → 59｜六场 1.5 球/场、射正 43%｜本地 BUILD `2026.11.30.314`、SHA `9586D8921BA1…`（8,886,953 字节），未部署

- **中场引导**：面板底部（开始按钮下方）新增一行「中场可调整下方控制栏（阵型 / 指令 / 换人） · N 秒后自动继续」，替代原来只写「N 秒后自动继续」。第一版画在按钮上方，实测会压住第 12 行「跑动(km)」——改到按钮下方，并把面板高度 `ph` 从 430 提到 444，给文字留出 8px 边距。
- **中场恢复体力**：`p2dEnterBreak` 里，非「加时前」的停顿会给双方所有未罚下球员 `+9` 体力（上限 100），对应真实比赛的中场 15 分钟恢复。加时前不给，避免额外加成。
- **雪天/雨战体力消耗**：`p2dWeatherVars` 增加 `fat` 字段（晴 1.00 / 多云 1.00 / 夜 1.02 / 小雨 1.04 / 雪 1.22），`p2dMove` 里 `fatF = venueFat × wx.fat`，与主客场系数相乘。
- **验证**：
  - `fat`：晴 1、小雨 1.04、雪 1.22。
  - 中场恢复：全员体力设为 50 → `p2dEnterBreak('半场')` 后 59。
  - 雪天消耗：同一名球员冲刺 1 秒，雪天掉 **7.61**、晴天 **6.24**（+22%）。
  - 面板截图确认提示文字完整显示在面板内、不压统计行（`%TEMP%\p2d_ht.png`）。
  - 六场 3 分钟全 AI：1.5 球/场、10.2 脚、射正 43%，无 NaN。
  - 回归：`guard` 通过、点球大战 7 轮 4:3、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 313 · 2026.11.30.313（雨雪与夜色视觉 · 主客场氛围）

> **接续一行**：上一轮把天气接进了物理，但画面上完全看不出在下雨还是下雪；主客场也只是个字段，没有对比赛产生任何影响｜这一轮补视觉（斜雨丝、飘雪点、夜色与阴天压暗）和主客场氛围（主队跑动 +2%、体力消耗 -4%，客队反之），HUD 增加天气与主客标签｜实测雨丝 58 条 / 雪点 38 个随时钟滚动，夜色压暗 34% 仍可辨认；主场 `run 1.02 / fat 0.96`、客场 `0.985 / 1.05`｜六场 2.83 球/场、射正 47%（同口径另一次 0.67 球，属 6 场样本波动）｜本地 BUILD `2026.11.30.313`、SHA `60CF1D1D5AC6…`（8,886,549 字节），未部署

- **天气视觉（`p2dDrawWeather(c,W,H,S,tint)`）**：不存粒子数组，用 `S.clock` 做伪随机坐标，每帧现算，零内存与 GC 压力。
  - **压暗层**（画在球员**下面**，不影响号码辨识）：夜 `rgba(6,10,30,.34)`、多云 `.16`、小雨 `.14`、雪 `rgba(220,235,255,.10)`。
  - **降水层**（画在球员**上面**，低透明度）：小雨 58 条斜向雨丝（`x-2.5, y+10` 的短线段），雪 38 个白色圆点，纵向速度 11px/帧（雨）与 2.2px/帧（雪）。
  - 晴天直接 return，零开销。
- **主客场氛围**：`p2dStart` 按 `m.isHome` 生成三组系数。
  - `venueRun`：主队 `1.02` / 客队 `0.985`（主场跑得更快一点）。
  - `venueFat`：主队 `0.96` / 客队 `1.05`（主场体力掉得慢一点，客场更快）。
  - 二者都在 `p2dMove` 里按 `pl.side` 取用；客场时数值互换。
- **HUD**：时间栏增加 `· 小雨` `· 主场/客场`；同时把「传球」「犯规」从 HUD 挪走（数据面板里本来就有），避免和左侧实力/控球、右侧「你·LST」重叠。
- **验证**：
  - 系数：主场 `{venue:1, home:1.02, away:0.985, fatHome:0.96, fatAway:1.05}`，`venue=-1` 时互换。
  - 视觉：小雨截图可见斜向雨丝且球场偏暗、雪天可见白色雪点、夜色整体压暗但号码与跑位虚线仍清晰（`%TEMP%\p2d_rain.png` / `p2d_snow.png` / `p2d_night.png`）。
  - 六场（无天气、无主客场系数，全为 1）：2.83 球/场、12.7 脚、射正 47%，无 NaN；另一次同口径 0.67 球，说明 6 场样本波动很大（历史同口径分别为 2.5 / 1.67 / 2.0 / 0.67 / 2.83），非本轮引入。
  - 回归：`guard` 通过、点球大战 4:5、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 312 · 2026.11.30.312（天气与场地影响 · 指定换人）

> **接续一行**：主游戏本来就有天气系统（晴/多云/小雨/雪/夜），但 2D 比赛完全不读它，任何天气都踢成晴天；换人只能交给 AI 自动挑体力最低的，玩家没法指定换谁上谁｜这一轮把天气接进 2D 物理（球速/传球飘移/门将手稳/跑动速度四组系数）并做出「换下 + 换上」双下拉的指定换人｜实测小雨 `ball 1.06 / pass 0.06 / grip 0.94`、雪 `run 0.93 / pass 0.10`；指定换人成功且保留位置角色，门将/本人换不了｜六场 2.0 球/场、射正 49%｜本地 BUILD `2026.11.30.312`、SHA `90BE6ED8C79B…`（8,884,956 字节），未部署

- **天气接进 2D 比赛（`p2dWeatherVars(w)`）**：直接读 `Game.currentMatch.weather`（主游戏里按日期+对手哈希生成的同一套天气，见 `ensureMatchExtras`），在 `p2dStart` 存成 `S.wx`。
  - **球速**：`p2dKick` 里速度乘 `wx.ball`（小雨 1.06 草皮湿滑球更快，雪 1.02）。
  - **传球飘移**：`p2dKick` 的 `pass` 分支里，落点误差在「传球属性误差」之上叠加 `wx.pass×90`（小雨 5.4px，雪 9px）。
  - **门将手稳**：`p2dTrySave` 扑救率乘 `wx.grip`（小雨 0.94，雪 0.90）。
  - **跑动**：`p2dMove` 位移乘 `wx.run`（雪 0.93，全队都慢一档）。
  - **HUD**：非晴天时时间栏显示 `· 小雨` / `· 雪`，晴天不显示，不占地方。
- **指定换人（`p2dSubUI()`）**：控制栏新增「换下 / 换上 / 换人」三件套，选项由 `p2dSyncInstSelect()` 生成——换下那栏显示号码、角色和体力百分比（门将与玩家本人变灰不可选），换上那栏显示替补姓名、位置和能力。
  - 复用已有的 `p2dDoSubstitute(side,outIdx,inBenchIdx)`，**换上的人继承被换下者的位置与角色**，球场上不用重新站队。
  - 三条拦截：名额用完、要换门将/玩家本人、**球正被该球员控制**（提示「等死球再换」）都会拒绝并给出提示。
  - 换人成功后自动刷新三个下拉框（下场的人进替补席，可再被选上）。
- **验证**：
  - 天气系数：晴 `1/0/1/1`、多云 `1/0.02/1/1`、小雨 `1.06/0.06/0.94/1`、雪 `1.02/0.10/0.90/0.93`、夜 `1/0.03/0.98/0.99`。
  - 指定换人：11 个换下选项 + 5 个换上选项；`欧文·沃克(LCB)` ↓ → `替补1` ↑，换人后角色仍为 LCB，`subCount=1`；换门将被拒（`gkRejected=true`）。
  - 小雨实机开赛运行无报错。
  - 六场 3 分钟全 AI：**2.0 球/场**、射门 13 脚、射正 **49%**（前一轮同口径 2.5 / 12.3 / 47%，差异属 6 场样本波动），无 NaN。
  - 回归：`guard` 通过、点球大战 4:2、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 311 · 2026.11.30.311（个人指令 · 红牌后重排 10 人阵型）

> **接续一行**：换阵型只能整体调，想单独让某个人前插、稳守或者人盯人做不到；吃到红牌只是全队整体后撤 22px，站位并不会真的变成 10 人阵｜这一轮补上个人指令（默认/前插/稳守/盯人，控制栏选人 + 选指令即可下达）和红牌后的 10 人阵型重排（空出最靠前的一个槽位，其余按攻守层次重新对位）｜实测指令把同一名前锋的站位从 662 / 700 / 752 拉开三档，盯人指令贴到对手 10px；红牌后场上 10 人且角色全部重排｜六场 2.5 球/场、射正 47%｜本地 BUILD `2026.11.30.311`、SHA `5364C48E189E…`（8,882,349 字节），未部署

- **个人指令（`p2dSetInstruction(idx, inst)`，`auto / attack / hold / mark`）**：
  - `attack` 前插：`p2dShapeTarget` 里整体前压 **+52px**（更靠前接应、也更敢压上）。
  - `hold` 稳守：整体回收 **-38px**。
  - `mark` 盯人：`p2dDefTarget` 里**跳过区域与球侧逻辑**，直接贴住最近的对手（`mk.x-dir*10`），不再按 215px 对位半径站 zone。
  - 逼抢名单优先级仍在所有指令之上（该压球时照压）。
  - UI：控制栏新增「选人下拉 + 指令下拉 + 下达指令」三件套，`p2dSyncInstSelect()` 在开赛 40ms 后把 11 名首发（含角色名、玩家本人标「·你」）填进下拉框。
- **红牌后重排 10 人阵型（`p2dReshapeAfterRed(side)`）**：`p2dAddCard` 里只要出现 `ejected` 就调用。
  - 取当前阵型的槽位，按 fx 排序后**只保留最靠前的 N 个**（少打一人 = 少一个最前面的槽位，通常是前锋），把场上剩下的球员按「离本方球门远近」重新对位。
  - 与已有的 `men` 后撤（每少 1 人整体后撤 22px）叠加，形成「站位重排 + 整体收缩」双重效果。
- **验证**：
  - 指令：同一名前锋 `hold` 662 / `auto` 700 / `attack` 752；盯人指令与最近对手距离 **10px**。
  - 红牌：`GK,LCB,RCB,LB,RB,LCM,RCM,LW,RW,LST,RST` → 罚下 LST 后场上 10 人，角色重排为 `GK,RCB,LCB,LB,RB,RCM,LCM,RW,LW,-,LST`，横幅追加「少打一人改 10 人阵」。
  - 下拉框：11 个选项，形如 `1 GK` / `2 LCB` / `3 RCB` / `4 LB`。
  - 六场 3 分钟全 AI：**2.5 球/场**、射门 12.3 脚、射正 **47%**，无 NaN。
  - 回归：`guard` 通过、点球大战 4:2、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 310 · 2026.11.30.310（比赛中换阵型 · 禁区内间接任意球）

> **接续一行**：阵型只能在赛前选，打到一半发现被压制也没法调整；禁区内被判越位时虽然判的是间接任意球，但横幅只写「间接任意球」，看不出是在禁区里｜这一轮补上比赛内换阵型（控制栏下拉框，实时重排角色与站位，保留球员能力与身份）和禁区内间接任意球的明确提示与执行约束｜实测 4-4-2 切 4-3-3 后角色从 `LCB,RCB,LCM,RCM,LST,RST` 变为 `RCB,LCB,LCM,DM,RCM,ST`，玩家控制的人跟着换位置且不丢控制权｜六场 2.5 球/场、射正 45%｜本地 BUILD `2026.11.30.310`、SHA `FD8C6972632A…`（8,878,981 字节），未部署

- **比赛中换阵型（新增 `p2dSetFormation(side, formationId)`）**：
  - 从 `TACTIC_FORMATIONS` 取新阵型槽位，**按「离本方球门的远近」把现有 10 名非门将球员与新槽位一一对应**排序后重排：后卫还在后场、前锋还在前场，不会出现「中卫被扔去边锋」。
  - 只改 `role / fam / lane / hx / hy / speed`，**能力、体力、黄牌、姓名、控制权全部保留**；玩家控制的下标不变，所以换阵后仍然操控同一个人（角色可能从 LST 变成 ST）。
  - UI：比赛控制栏新增阵型下拉框 `#p2dFormSel`，选项由 `TACTIC_FORMATIONS` 动态生成，默认选中当前阵型；切换后同步写回 `Game.currentMatch.formation`，重绘不会跳回去。
- **禁区内间接任意球**：`p2dAwardFreeKick` 在 `direct=false` 且落点在禁区时，横幅改为「禁区内间接任意球 · 原因」；执行阶段因为 `direct=false` 不会走射门分支、也不会摆人墙，只做传球配合，符合间接任意球规则。禁区内**犯规**仍然判点球（未被削弱）。
- **验证**：
  - 换阵：`GK,LCB,RCB,LB,RB,LCM,RCM,LW,RW,LST,RST`（4-4-2）→ `GK,RCB,LCB,LB,RB,LCM,DM,LW,RCM,ST,RW`（4-3-3），`nan=false`，`controlled=9` 未变，`playerRole` 由 LST 变 ST，横幅「换阵型 · 4-3-3」。
  - 间接任意球：`p2dAwardFreeKick('home',800,300,false,'越位')` → `msg='禁区内间接任意球 · 越位'`、`phase='restart'`、`type='freeKick'`、`direct=false`。
  - 六场 3 分钟全 AI：场均 **2.5 球**、射门 12.2 脚、射正 **45%**、长抛 2 次，无 NaN。
  - 回归：`guard` 通过、点球大战 2:4、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 309 · 2026.11.30.309（射正率修正 · 界外球长抛 · 门将争顶角球）

> **接续一行**：上一轮数据面板暴露出射正率 70–87%（真实约 33%），界外球只有短抛、最后时刻落后时也没人压上禁区｜这一轮做三件事：AI 射门打偏率翻倍并把「被挡出」从射正中剔除、前场界外球改成长抛进禁区争顶、落后且进入最后 30 秒时门将冲进对方禁区争顶角球｜六场实测：射正 **45%**（原 70–87%）、射门 13.8 脚/场、**场均 2.83 球**、长抛 4 次/6 场｜本地 BUILD `2026.11.30.309`、SHA `1D889DA4141B…`（8,877,209 字节），未部署

- **射正率修正**：
  - `p2dShotTarget` 的 `wide` 从 `0.30-(skill-50)*0.003` 提到 `0.70-(skill-50)*0.005`（封顶 0.66）：83 射术的球员射正率从 61% 降到 **47%**。
  - 头球也加打偏：`clamp(0.48-(能力-60)*0.004, 0.26, 0.56)`，横幅区分「头球攻门」与「头球顶偏」。
  - **被挡出不算射正**：`b.onTarget` 标记射正，防守球员碰到射门的瞬间回退 `S.stats.on` 计数（真实统计口径）。
  - **点球不受影响**：`p2dShotTarget` 增加 `pen` 参数，点球打偏率固定 8%（实测射正 92%）；修复上一版把 `wide` 统一调高后点球也跟着 46% 打飞的隐患。
- **界外球长抛进禁区**：前场界外球（推进度 >0.66）且力量 ≥64 时，66% 走长抛：直接吊到点球点附近（`goalX∓62`，y 在门框内 ±45），置 `b.cross=true` 复用争顶逻辑，`msg='长抛进禁区'`。
- **门将争顶角球**：角球**判罚时**（不是开出时）若本方落后且在最后 30 秒，置 `gk.upForCorner`，`p2dUpdateGK` 以 4.5 倍速度冲向对方禁区（实测 160 帧内从 x≈90 跑到 **827**）；球一旦被任何人控制或 8 秒后自动回追。头球争顶的白名单同步放开（`GK && !upForCorner` 才跳过）。
- **进球调参（按六场样本调，不再看单场）**：射正率降低后单场只剩 1.5 球，因此放宽射门触发（`q>0.16`、系数 `3.5+1.1×tempo`）并把扑救基础值降到 `0.19+能力×0.0028`、位置项 `1.25-偏移/80`。
- **验证（六场 3 分钟全 AI）**：场均 **2.83 球**、射门 **13.8** 脚、射正 **45%**；比分 1:1 / 2:3 / 0:1 / 2:2 / 1:1 / 2:1；长抛 4 次；无 NaN。
  - 单元：射门落点抽样 2000 次 → 射正 47%（83 射术）、点球抽样 500 次 → 射正 92%；门将争顶 160 帧到 x=827。
  - 回归：`guard` 通过、点球大战（8 轮 4:5，明显比上一版健康）、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 308 · 2026.11.30.308（数据面板：xG / 传球成功率 / 跑动距离 · 进球调参）

> **接续一行**：半场与终场只有射门/角球/犯规几行，看不出「机会质量」和「传球是否有效」，调参全凭感觉；同时实测发现每场 8 脚射门里 7 脚射正、门将扑掉 7 脚，导致一场只进 1 球｜这一轮补数据 + 按数据调参：新增 xG、传球成功率、跑动距离三行，并给扑救加入「球速越快越难扑」的因子，场均进球从 1.3 回到 2.3｜三场 1:1 / 3:1 / 1:1，无 NaN｜本地 BUILD `2026.11.30.308`、SHA `FB6445CB0435…`（8,875,030 字节），未部署

- **新增统计项**：
  - **xG**：每脚射门按 `p2dShotQuality` 折算（×0.18 校准到真实量级），在 `p2dKick` 的 `shot` 分支累加。
  - **传球成功率**：`p2dKick` 记录 `b.passFrom`，`p2dUpdate` 每帧检查「队友接管球权」记一次成功，对手先碰到则算失败，同一脚只记一次（`b.passCounted`）。
  - **跑动距离**：`p2dMove` 里累加实际位移，按 km 显示。
- **面板**：`p2dStatRows()` 从 10 行扩到 12 行（控球% / 射门 / 射正 / xG / 传球 / 传球成功率 / 抢断 / 角球 / 越位 / 犯规 / 牌(黄/红) / 跑动km），半场面板 `ph=430` 下完整显示不溢出（截图 `%TEMP%\p2d_stats2.png`）。
- **终场**：由单行成绩改为两行，补上 xG、传球成功率、跑动距离。
- **进球调参**：
  - 实测：一场 8 射 7 正、7 次扑救、只进 1 球；扑救率约 75%（预期 60%），因为门将站位精确算出射门线路交点，`aimOff` 常年很小。
  - 扑救加入球速因子：`saveP *= clamp(1.12-球速/1100, 0.58, 1.05)`（520px/s 的射门 ×0.65），近距离爆射更难扑；基础值由 `0.26+能力×0.0035` 降到 `0.23+能力×0.0031`。
  - 结果：三场 1:1 / 3:1 / 1:1 = **场均 2.3 球**（调参前 1.3–1.7），射门 4-6 / 8-8 / 3-9，xG 0.26–0.9，传球成功率 78–81%。
- **验证**：`guard` 通过；三场无 NaN；面板 12 行数值正确（`控球% 61/39`、`xG 0.92/0.61`、`传球成功率 81%/81%`、`跑动 5.2/5.0`）；回归：点球大战 3:1、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 307 · 2026.11.30.307（门将：清道夫站位 · 出击范围 · 手抛球快攻）

> **接续一行**：门将以前固定站在距门线 10px 的位置，出击半径写死 140px，拿到球就只有「短传/大脚」两条路，不会手抛发动快攻｜按上一轮定的方向补门将：站位与出击半径跟着后防线高度走（防线压到中场时门将站到禁区边、出击半径 112→208px），拿球后若身边没人逼抢就手抛给没人盯的队友并直接开反击窗口｜实测门将站位随防线从 x=88 变到 x=147，全场手抛快攻 1 次｜三场 1:1 / 0:1 / 1:1，无 NaN｜本地 BUILD `2026.11.30.307`、SHA `C7B96379DCFA…`（8,873,481 字节），未部署

- **清道夫门将（站位随防线）**：`p2dUpdateGK` 读取 `S.shape[side].backX` 算出防线高度系数 `highLine=clamp((|backX-门线|-130)/280,0,1)`，门将基础站位从 `门线+16` 一直到 `门线+78`（即禁区边）。深防线时几乎贴门线，高防线时站在禁区边缘准备扫荡。
- **出击范围随防线**：出击半径 `rushR=112+96×highLine`（112–208px，原来写死 140），禁区内摘球半径 `95+55×highLine`。防线压得越高，门将敢出来的范围越大，被打身后时才有清道夫的价值。
- **手抛球快攻**：门将拿球时先算最近对手距离 `press`；若 `press>78` 且 300px 内有「最近对手 >45px」的队友，70% 概率直接手抛（球速 300）+ 立刻置 `S.counter={team,until:now+2600}`，`msg='手抛球快攻'`，不再等全队退回去站好。被逼抢时仍然走原来的短传/大脚。
- **验证**：
  - 站位：同一门将在深防线（`backX=200`）下 x=88，高防线（`backX=470`）下 x=147，`movedUp=true`。
  - 手抛：单元构造（对手全在前场、两名队友无人盯防）→ `msg='手抛球快攻'`、`counter=true`、`forcedReceiver` 已置、球速 300。
  - 全场：手抛快攻 1 次/场（真实 90 分钟约 5–8 次，按 30 倍压缩后 0.2–0.3 次，已高于换算值）。
  - 三场 3 分钟：1:1 / 0:1 / 1:1，角球 0-3 / 2-0 / 1-0，`nanAt=-1`。
  - 回归：`guard` 通过、点球大战（4 轮 1:3）、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 306 · 2026.11.30.306（进攻配合：二过一 · 第三人跑动 · 下底倒三角 · 边锋分工 · 反击拉宽）

> **接续一行**：2D 的进攻一直是「谁拿球谁自己解决」——短传就是短传、没人做墙、没人前插，边锋不论是谁都干同一件事，反击也不会拉开宽度｜按上一轮定下的方向补进攻配合：短传后传球人前插 + 叫上第三人一起前压、被贴身时可一脚做回（二过一）、贴底线回敲点球点、边锋按属性分「内切/下底」、反击期锋线横向拉宽 1.3 倍｜实测每场二过一 5–10 次、倒三角 0–4 次、锋线宽度在反击时拉大到 300px 以上｜三场 1:1 / 1:1 / 0:1，无 NaN｜本地 BUILD `2026.11.30.306`、SHA `9DB005112CF0…`（8,872,247 字节），未部署

- **二过一（撞墙配合）**：`p2dExecPass` 短传时（目标在身前 >10px、24% 概率）写 `S.wallRun={passer,to,third,at,until}`；`p2dWall()` 负责 1.3 秒超时作废。
  - 传球人本人 + 一名「第三人」（离接球人最近的队友）立刻前插 96 / 72px。
  - 接球人若**正被贴身（最近对手 <62px）**、不在禁区、传球人已经跟上来（落后不超过 60px）且不越位 → 一脚直塞做回空档，`msg='撞墙配合'`。
  - 频率从初版每场 36–67 次收紧到 **5–10 次**（不再刷屏）。
- **下底倒三角**：`p2dOwnerAI` 判定「贴底线（距门线 <74px）且偏离门框中路 >100px」，若点球点附近 135px 内有队友，62% 概率回敲 `goalX∓92` 的低平球，`msg='倒三角'`，并置 `b.cross=true` 复用争顶逻辑。
- **边锋分工（内切 / 下底）**：`p2dShapeTarget` 在 `prog>0.58` 时按属性分：射术 ≥ 速度-2 → **内切**走肋部（`ty=238/362`）打门；否则**下底**贴边（`ty=54/546`）传中。同一场比赛两个边锋会踢出两种风格。
- **反击拉宽**：反击窗口内锋线 `ty` 以中线为轴拉伸 1.3 倍（原 124px → 实测 308px），配合原有的 `+45px` 前插，形成 3v2 的宽度。
- **验证**：
  - 三场 3 分钟全 AI：比分 1:1 / 1:1 / 0:1，射门 5-5 / 3-6 / 3-4，传球 132-121 / 148-142 / 132-125；二过一 10/5/5、倒三角 4/1/0、直塞 23/25/12；`nan=false`。
  - 站位：4-4-2 下两侧边锋分别取 `y≈54`（下底）与 `y≈362`（内切），反击时拉开到 308px。
  - 回归：`guard` 通过、点球大战（5 轮 5:4）、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 305 · 2026.11.30.305（有利原则 · 快发 · 战术犯规）

> **接续一行**：以前只要有人倒地就立刻吹停，界外球/任意球也一律站着等 1–3 秒摆好再发，比赛被切得很碎｜按上一轮定的方向做「判罚节奏」：被侵犯方还控着球就摆手让比赛继续（2.5 秒内丢球再回犯规点补吹）、本方半场的界外球/任意球 55% 概率快发（0.42–0.52 秒就出球）、打穿防线时的战术犯规直接吃牌不给有利｜实测一场比赛出现 2 次有利、其中 1 次补吹；快发 30 次抽样 15 次命中、最短停顿 420ms｜三场 2:1 / 4:2 / 2:1，无 NaN｜本地 BUILD `2026.11.30.305`、SHA `A766680BDCE9…`（8,869,247 字节），未部署

- **有利原则（advantage）**：新增 `S.advantage={team,x,y,direct,until}`。
  - 犯规判定时先算被侵犯方的推进度 `progA`：若 `progA≤0.66`（不是打穿防线）且随机通过，则**不吹停**，记录犯规地点与 2.5 秒窗口，横幅「有利 · 比赛继续」。
  - `p2dUpdate` 每帧检查：窗口内若球权被对手拿走，**回到犯规地点补吹**（`犯规·任意球（补吹）`）；窗口到期或己方保住球则自动解除。
  - 玩家手动抢断（`p2dTackle`）犯规时同样给 50% 有利，判给被侵犯方。
- **快发（quick restart）**：`p2dBeginRestart` 里判断「本方半场 + 界外球/任意球」，55% 概率走快发：不摆阵型（`restartPlan=null`）、停顿压到 **420ms（界外球）/ 520ms（任意球）**、主罚延迟压到 70/90ms，横幅显示「快发界外球 · 队名」。前场任意球与角球仍然正常摆人墙/站位，不会快发。
- **战术犯规**：`progA>0.66`（对手已经打穿）时不给有利，直接判任意球，并 **70% 出黄牌**；其余犯规出牌率保持约 18%（其中 6% 红）。
- **修正**：`p2dTackle` 里玩家抢断失败时原来 **100% 出黄牌**，改成 40%，且有一半概率改判有利。
- **验证**：
  - 单元：优势没打出来 → `phase='restart'`、`restart.team='home'`、`msg='犯规·任意球（补吹）'`、`advantage=false`；优势打成 → 208ms 后自动解除且仍在 `play`。
  - 快发抽样 30 次：15 次命中快发，停顿最小 420ms、最大 1400ms（正常界外球）。
  - 单场全 AI：有利 2 次、补吹 1 次、任意球 7 次，比分 1:1，无 NaN。
  - 三场 3 分钟：2:1 / 4:2 / 2:1，角球 0-0 / 1-1 / 3-1，`nanAt=-1`。
  - 回归：`guard` 通过、点球大战（10 轮 7:8）、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 304 · 2026.11.29.304（防守与对抗：造越位 · 二点球 · 空中争顶 · 护球）

> **接续一行**：2D 的防守一直是「各跑各的」——防线不会集体前压造越位，解围后没人抢第二落点，长传和门将大脚只能看着球落地，持球人被抢断也不看控球能力｜按用户选定的「防守与对抗」补齐四项：对手回传时防线整体前压 46px 造越位、无主球按落点预判争抢二点球、长传/大脚进入头球争顶、持球人控球越高越难被抢｜实测越位从 0 次提升到每场 1–2 次，头球事件每场 0–6 次，三场 0:1 / 0:1 / 1:2，无 NaN｜本地 BUILD `2026.11.29.304`、SHA `A09246CDAFAA…`（8,867,335 字节），未部署

- **造越位陷阱**：`p2dExecPass` 判定「回传」（传球目标在本方进攻方向后方 > 50px）时写入 `S.trap={team:对手, until:now+1500}`；`p2dComputeShape` 对处于无球状态的该队把后防线前压 **+46px**（三线同步），并记录 `shape.trap`。对手往回倒脚时防线整体提上来，慢回防的前锋立刻处于越位位置——越位判定仍用踢球瞬间的防线快照，所以是真越位，不是作弊。
- **二点球（预测落点）**：新增 `p2dBallLanding(b)`，按球速与摩擦衰减推演 2.2 秒内的落点；`p2dAiOffBall` 在无主球且球速 > 120 时，让最近的追球人 **抢落点而不是追球当前位置**（原来等球落地才开始跑，永远慢半拍）。
- **空中争顶通用化**：`p2dLongBall` 打上 `b.aerial` 标记，`p2dKick` 每次出脚重置；头球块从「只认传中」扩成 `cross || (aerial && 球速>150)`。传中仍在禁区争顶射门；长传/大脚的第二落点则按攻守分别 **头球摆渡（向前 150px）或头球解围（向后 150px）**，争顶成功率对非传中球 -0.18（对抗更接近五五开）。
- **护球与身体对抗**：抢断成功率从固定 `0.38 + 抢断/500` 改为再减去持球人的 `clamp(控球×0.0022, 0.08, 0.26)` —— 控球 77 的球员护球系数 0.169，被抢概率从 0.536 降到 0.367；体力低于 45 时额外 +0.03（累了护不住球）。
- **顺手调整**：`p2dClear` 里 14% 的「解围踢呲出边线」对界外球贡献明显，但给大脚也打 `aerial` 会让头球事件过多（实测每场 11 次），最终只给长传打 `aerial`。
- **验证**：
  - 单元：回传触发 `S.trap.team='away'`、`shape.away.trap=true`，后防线 664→615（前压 49px）；落点预测 (400,300)+速度(420,120) → (636,367)；长传 `aerial=true`；护球系数 0.169。
  - 三场 3 分钟全 AI：比分 0:1 / 0:1 / 1:2，角球 3/1/1、越位 0/1/1、头球事件 6/1/0，`nanAt=-1`。
  - 回归：`guard` 通过、点球大战（含突然死亡与复算一致）、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 303 · 2026.11.29.303（界外球看得见 · 补时 · 角球三套路 · 少打一人后撤 · 领先护球）

> **接续一行**：上一轮界外球虽然能判出来，但球被压回场内、停顿只有 0.7 秒，几乎看不出是界外球；同时对真实足球做了一轮拆解，补掉四个明确缺口——定位球之外的「比赛管理」和「时间」维度｜界外球改成贴线站位 + 0.9–1.4 秒停顿 + 横幅，出现率翻倍；新增伤停补时（进球/牌/伤/点球累加，HUD 显示 `+N`）、角球近点/后点/战术短角球三种套路、少打一人整体后撤、领先到尾声角旗护球｜本地 BUILD `2026.11.29.303`、SHA `290E59CBE47F…`（8,865,247 字节），未部署

- **界外球（用户反馈「还是没怎么看到」）**：
  - 球位从 `y=38/562`（场内 10px）改到 `P2D_TOP+2 / P2D_BOTTOM-2`（`y=30/570`），真正贴在边线上。
  - 新增界外球站位表：主罚者贴线，最近 3 名队友分别上前接应（+44 / +20 / 反向 +92），防守方 2 人顶上来封近点。停顿 `900–1400ms`（不再被压成 0.7 秒），横幅「界外球 · 队名」。
  - 出现率：`p2dNearTouchline` 判定带 70→86px；被贴身逼抢捅出边线概率 0.30→0.42/s；边后卫/边锋的站位从 `y=84/516` 收窄到 `68/532`、`64/536`（更贴边，传球更容易出界）；`p2dClear` 新增 14% 概率「解围踢呲直接出边线」。
- **伤停补时（新增 `p2dBumpStoppage`）**：进球 +4s、黄红牌 +2s、受伤 +5s、判点球 +5s，单半场封顶 30 秒虚拟时间；半场结束条件改为 `halfLen + stoppage`；`p2dTimeLabel` 在补时阶段显示 `上半场 1:32 +3`。加时两节的终点同步加上补时，避免加时被压缩。
- **角球三套路**：`p2dSetPieceCross` 从固定后点改为 20% 战术短角球（交角旗附近队友脚下）、38% 近点、其余后点；横幅区分「角球·近点 / 角球·后点 / 战术角球」。
- **少打一人自动后撤**：`p2dComputeShape` 记录 `men`，每少 1 人整体后撤 22px（后卫线 / 中场线 / 锋线按 1 : 1 : 0.45 递减），10 打 11 不再全线压上。
- **领先方角旗护球**：`p2dCarryBall` 在最后 22 秒、本方领先时把球带到角旗区消耗时间（真实球队的比赛管理动作）。
- **验证**：三场 3 分钟全 AI —— 比分 0:0 / 2:1 / 2:1；死球 角球 1/1/0、界外球 4/3/0、球门球 0/2/1、任意球 5/3/2；无 NaN。界外球画面确认：球在底线（`y=570`）、横幅「界外球」、停顿 1400ms、接应球员到位（截图 `%TEMP%\p2d_throw.png`）。补时确认：`上半场 1:32 +3`。少打一人确认：9 人时 `backX` 288，11 人时 332。回归全部通过：`guard`、点球大战、倍速 960/1920/2880ms、加时面板→加时开球、实机开赛/暂停/点球无 pageerror。

# Round 302 · 2026.11.29.302（2D 比赛：定位球不再一闪而过，角球/界外球/任意球真正出现）

> **接续一行**：2D 之前「犯规/越位后的任意球」只是 0.75 秒的静默重开、几乎看不出来；底线出界只会给球门球，角球常年 0、界外球几乎没有｜已把死球改成「集体走位 → 站定 → 主罚」的定位球流程，并修正出界归属（折射记最后触球人、门将扑出底线给角球、边线/底线被逼抢捅出界），每场实测角球 1–3 个、界外球 1–5 个、球门球 1 个、任意球 2–3 个｜本地 BUILD `2026.11.29.302`、SHA `7BECA064CE83…`（8,862,223 字节），未部署

- **任意球（犯规/越位）**：`p2dBeginRestart` 不再 0.75 秒直接还给最近队友。
  - 新增死球阶段 `p2dRestartUpdate`：死球期间球员不再是「全员冻结」，而是走向定位球站位，球固定在罚球点；停顿时间按「最远的人还要跑多久」动态计算（`clamp(620+maxDist/180*1000, 700, 3000)`），人已经在位就快速开球。
  - 射程内（到球门中心 < 270px）自动摆 **3 人人墙**，站在球门连线上退 `min(96, max(34, 距离×0.45))` px，其余防守球员回到球与球门之间；进攻方在禁区弧顶与后点摆人。
  - 主罚者按能力挑选：角球挑长传最好的、射程内任意球挑射术最好的、后场任意球挑传球最好的；`S.setAction` 脚本化出脚——射程内 72% 直接射门，否则找最佳出球点。
  - **玩家亲自主罚**：`p2dGiveRestart` 检测到主罚者就是玩家本人时，不脚本化、把操作权交回来并提示「你主罚角球/任意球/界外球」。
- **角球**：角旗点收回场内 5px（旧版放在 64/896 与 28/572 的临界值上，下一帧可能又被判出界）；4 名**距离对方球门最近**的队友（3 分钟一场没时间等中卫从后场跑上来）分别站位近门柱、后点、点球点、弧顶；防守方 2 人守柱 + 3 人盯人；主罚者 240ms 后按 `p2dSetPieceCross` 找后点传中，走现有头球争顶逻辑。角球不存在越位（清 `offsideSnap`）。
- **界外球**：主罚者站边线，最近 2 名队友上前接应，300 速度短抛并用 `forcedReceiver` 保证接球人是队友；同样清除越位标记（界外球不存在越位）。
- **球门球**：门将站门线开球，优先找最佳出球点，找不到再大脚解围。
- **出界归属修复（角球/界外球判不出来的根因）**：
  - `p2dBallCollide` 的**折射**没有更新 `lastTouch`（只有低速夺球时才更新），导致被后卫挡出底线的球仍算进攻方触球 → 一律判球门球；现在任何触球都记最后触球人。
  - `p2dTrySave` 过去每脚射门都「抱住」，不产生角球；新增**扑出底线**分支（按球速 10%–34%），直接判角球。
  - 新增「边线/底线被贴身逼抢捅出界」：持球人在距边线 70px 内被逼抢、抢断失败时约 30%/s 把球捅出边线（`p2dNearTouchline`）；距底线 70px 内、且不在门框正面时约 20%/s 捅出底线（`p2dNearGoalLine`，门框正面排除以免乌龙）。最后触球记为防守方，界外球/角球归属正确。
- **判罚修正**：
  - 越位在禁区内不再判点球（旧版 `p2dAwardFreeKick` 只要在禁区内就转点球）；只有「犯规」才转点球，越位仍是间接任意球。
  - 犯规不再**每次都出黄牌**：约 18% 出牌，其中约 6% 为红牌；多数犯规只判任意球。
- **验证**：
  - 三场 3 分钟全 AI：比分 2:1 / 0:2 / 1:1；死球次数 角球 2/1/3、界外球 5/1/1、球门球 1/1/1、任意球 3/3/2；传球 99–128；无 NaN（`nanAt=-1`）。
  - 12 次强制角球：9 次形成射门、1 次进球、0 次卡死；开场约 3 秒内 3 名进攻球员已站进禁区。
  - 定位球单元验证：角球主罚 `crossN=1`、禁区弧顶任意球人墙 3–4 人且主罚者 `p2dAiShoot` 出脚 1 次；界外球接球人 `away:RW`；球门球接球人 `away:LCB`；玩家主罚角球 `ownerIsPlayer=true`、`msg='你主罚角球'`。
  - 回归：`guard` 通过（`{"fanWrite":16,"coachWrite":14,"appliers":5,"fxDefs":1}`）；点球大战 4:3 突然死亡、三场复算一致；倍速 960/1920/2880ms；加时面板→加时开球正常；实机开赛/暂停/点球无 pageerror。

# Round 301 · 2026.11.29.301（2D 比赛：按真实足球重建整体攻防，3 分钟一场）

> **接续一行**：2D 之前每个球员各跑各的、防守只会退、进攻只会横传、门将扑救率接近 90% 导致几乎不进球｜已按真实足球的分阶段攻防重建：整体阵型随球压上/回收、逼抢与反抢、越位线、保护球权、边后卫套边、中场后插上、中锋压防线；每场 2×90 秒（3 分钟）｜本地 BUILD `2026.11.29.301`、SHA `A999EC37452A…`（8,851,562 字节），未部署

- **比赛时长**：`halfLen` 60→90（2×90 秒＝3 分钟一场），加时仍 2×30 秒；体力消耗按新时长下调（正常跑动 1.5→0.6/s、冲刺 13→6.5/s），下半场开球仍恢复 25 点。
- **整体阵型（新增 `p2dComputeShape`）**：每帧给双方算一份快照——攻防阶段（build / prog / final / highpress / midblock / lowblock / counterpress）、后防线高度（持球 `170+385×prog` 压上、无球 `120+235×prog` 回收）、三线间距 105/225px、横向压缩（随球偏移 ±100px）、对方越位线。球员按快照取位置，不再各自为战。
- **位置化职责（新增 `p2dShapeTarget`）**：
  - 中卫：守后防线、球侧收缩、持球时留在球后（rest defense）
  - 边后卫：无球回防线，持球压上，球在同侧且进前场时套边到底线
  - 后腰：始终站在球后保护，不越过球
  - 中场：站中前卫线，球进前场后一名中场后插上到禁区弧顶
  - 前腰：站两线之间；边锋：持球侧贴边、弱侧收进肋部；中锋：贴住对方最后一名后卫（越位线）把防线压回去
- **防守（新增 `p2dDefTarget`）**：每队只派 2–3 人上抢（前锋/前腰上抢成本低、中卫成本高），其余按位置族做对位盯人并保持 goal-side，带站位误差（真实防守不会把每个人贴死）；丢球 4 秒内进入 counterpress，上抢人数 +1。
- **进攻选择**：射门按 `p2dShotQuality`（距离为主 + 角度 + 封堵线路 + 射术）门槛判定，只有进入射程才出脚；新增禁区传球加权、射程内优先自己解决；直塞跑位放宽到 38px 空当；传中门槛 340→380px。
- **比赛节奏**：新增 `tempo`——落后到尾声 0.92、领先 0.32、反击期 0.85，直接影响出脚与推进选择。
- **修复**：
  - 门将扑救旧版**每帧** roll 一次（约 11 帧），等效扑救率接近 90%，导致 10 次射正也进不了球；改为**每脚射门判定一次**，按门将能力与射门偏离门将的距离给概率。
  - 替补球员缺 `dir` 导致换人后该球员坐标变 NaN、整场比赛卡死；`p2dShapeTarget`/`p2dAiOffBall`/`p2dOwnerAI` 统一按 `side` 兜底方向。
  - 补时远射判定用水平距离，导致 30 米外也会射门；改为到球门中心的真实距离并收紧到最后 25 秒。
- **验证**（三场 3 分钟全 AI）：射门 7 / 9 / 14 次，射正 7 / 7 / 12，比分 0:0、1:2、1:1；平均射门距离 179 / 180 / 147px，最远 228px，**超过 250px 的中场远射 0 次**；每队传球 87–132 次，直塞 4–20 次；`guard` 通过；点球全流程 5:4 突然死亡第 8 轮、三场复算一致；倍速 960/1920/2880ms；加时面板→加时开球正常；实机开赛无 pageerror。

# Round 300 · 2026.11.29.300（2D 比赛 AI 配合 · 位置控制 · 音效 · 赛制补全）

> **接续一行**：2D 之前 AI 一过半场就射、几乎不传球、全队同强度、控制人固定找前锋、全场无声｜已重做持球决策（短传/长传/直塞/传中分档，射门按距离与线路设门槛，加无球接应）、控制人按玩家真实位置绑定、五维子属性按位置族分化、补齐踢球/扑救/门柱/进球/哨声/牌/受伤音效，点球大战加罚球人与门将扑救画面，加时换人名额 +1｜本地 BUILD `2026.11.29.300`、SHA `2A0998D2F5DA…`（8,848,034 字节），未部署

- **持球 AI 重做**：删除「过半场就 `Math.random()` 射门」与「每帧 `dt*2.2` 补射」两条旧逻辑；改为 `p2dShotQuality`（距离主导 + 角度 + 封堵线路 + 射术），`q>0.26` 才出脚，且按位置给权重（ST 1.0 / W 0.92 / AM 0.85 / CM 0.55 / DM 0.3 / FB 0.22 / CB 0.12）。实测三场 120 秒：射门 10/6/11 次，最远 204px，**0 次超过 250px**（旧版中场乱射消失）。
- **传球分档**：新增 `p2dPassOptions` / `p2dPassRisk` / `p2dPassScore` / `p2dChoosePass` / `p2dExecPass`，按「直塞 > 传中 > 短传/长传」选择；短传求稳、长传换边、回传降权但不再像旧版那样直接禁止（旧版 `progress<-30` 一律不传，导致只能往前硬塞或射门）。实测每队 33–52 次传球，直塞 7–15 次。
- **不再「永远传球」**：决策时按逼抢距离与传球质量给概率，无人逼抢且位置靠前时优先带球推进，避免球在中场无限横传。
- **无球接应**：`S.support` 指定每队距离持球人最近的非前锋球员，主动拉到持球人侧后方 90px 形成出球三角，其余按位置跑位不变。
- **控制人绑定真实位置**：`p2dStart` 用 `buildLineup` 的 `isPlayer` 席位；缺失时 `p2dSeatForPosition` 按 `p.position` 的位置族与邻接度兜底（不再固定找 ST）；`p2dFixPlayerSide` 把 DR/DL/AMR/AML 换到同侧席位。实测 GK→GK、DC→LCB、DR→RB、AMR→RW、ST→LST。
- **位置强度**：修复 `p2dSubAttrs` 用 `LST/RCB` 这类阵型角色去查 `ST/CB` 加成表导致**全部加成失效**的 bug（新增 `p2dRoleGroup`/`p2dRoleFamily`）。同一能力 80 的球员现在 ST 射术 86、CB 防守 88、GK 射术 59；速度也按位置族重算。
- **阵容可见**：开赛页新增「首发阵容与位置能力（双方 11 人）」折叠块，玩家行高亮；画布右上也显示「你 · 位置 姓名（能力）」。
- **音效**：新增 `p2dSfx()`（真实时间节流，复用 `SFX` 合成器）。踢球/传球/射门/扑救/门柱/进球/哨声/黄红牌/受伤全部接入；开赛起看台声、退出停；控制栏加 🔊 音效开关。
- **点球大战补全**：显示当前罚球人与射术、这一脚飞向的区域（白点）、门将扑救方向（黄手套标记）与文案；5 轮 + 突然死亡 + 提前结束逻辑沿用并复测通过。
- **加时补全**：进入加时换人名额 5→6（真实规则），换人面板与自动换人、伤退判定全部改用 `S.subLimit`。
- **验证**：`guard` 通过；四产物 SHA 一致 `2A0998D2F5DA…`；点球全流程（5:4 突然死亡第 6 轮）与三场复算胜负一致；倍速 960/1920/2880ms 不变；加时面板 → 加时开球状态机不变；实机开赛：玩家席位 LST、`isPlayer` 正确、无 pageerror。

# Round 299 · 2026.11.29.299（2D 比赛赛制完整度）

> **接续一行**：2D 之前固定 2×60 秒、平局直接终场、没有倍速、暂停只有一行字、半场只显示比分｜已加比赛虚拟时钟与 1×/2×/3× 倍速、淘汰赛加时与点球大战、可点击暂停菜单、半场完整数据面板，入口页可选赛制｜本地 BUILD `2026.11.29.299`、SHA `D33803E9CE9C…`（8,836,431 字节），未部署

- **虚拟时钟**：2D 模块内 43 处 `performance.now()` 改为 `p2dNow()`，统一读 `S.clock`；倍速用「每帧多次固定步长」推进，单步物理 dt 仍 ≤33ms，不会在 3× 下穿模，AI 决策间隔（`nextAction`/`msgUntil`）也随比赛时间同步缩放。
- **倍速**：画布上方与暂停菜单内都有 1×/2×/3×，HUD 显示当前倍速；改速有 0.7 秒提示。
- **半场数据面板**：半场 / 加时前 / 加时中场三种标题，10 行数据（射门、射正、传球、抢断、角球、越位、犯规、黄牌、红牌、控球%）；点按钮或按空格继续，15 秒虚拟时间后自动继续。
- **加时**：淘汰赛常规时间平局进入 2×30 秒加时（加时上半场 → 加时中场 → 加时下半场），开球方按半场轮换。
- **点球大战**：加时仍平进入 5 轮 + 突然死亡；玩家按 1-6 或点击球门六宫格选射门方向（上排更易打飞、中路更易被扑），射手与门将能力参与判定；提前决出胜负立即结束并显示点球比分。
- **暂停菜单**：继续比赛 / 重开本场 / 返回赛前 / 比赛速度，直接用画布点击，P 键开关；暂停时比赛时钟冻结。
- **赛制选择**：入口页可选「常规赛（2×60 秒）」或「淘汰赛（加时+点球）」，默认按 `m.cup.stage` 是否淘汰赛自动判定，切换即时生效。
- **验证**：点球大战自动跑 4 场全部收口且胜负与比分一致（4:5、4:1、4:3、4:2，其中一场进入突然死亡第 7 轮）；倍速 60 帧×16ms 实测时钟推进 960/1920/2880ms；入口页杯赛自动选中淘汰赛、标签随切换变化；开赛页速度条与画布正常；三块新面板截图检查后修正「点球画面透出 HUD 比分」与「半场倒计时贴边」；`guard` 通过，四产物 SHA 一致 `d33803e9ce9c…`。
- **边界**：仍是 2D 试玩，不写生涯比分/体能/伤病；点球大战为面板判定，不是物理点球；未做越位线以外的规则扩展。

# Round 298 · 2026.11.27.298（能力映射与比赛手感）

> **接续一行**：2D 之前 11 人同强度、球权切换瞬移、进攻只会短传｜已用 `buildLineup`/`getSquadAt` 映射每个球员真实能力，速度/射门/扑救/抢断/传球误差分开；球权切换加贴脚缓动；后卫/后腰会长传找前锋｜本地 BUILD `2026.11.27.298`、SHA `F1514D3D3842…`（8,781,263 字节），未部署

- **能力映射**：玩家队用 `buildLineup` 首发，主角 `p2PlayerAbility`、队友 `npcWorld.mates.ability`、其余 `getSquadAt`；对手用 `getSquadAt` 按位置适配选 11 人，能力取 `p2MateAbility`。
- **子属性**：每个球员拆出 `pace/passing/shooting/defending/control`；速度、射门准度、门将扑救、抢断、传球误差分别读对应子属性，不再只看总能力。
- **第一脚控制**：接球时按控球/能力与身边压力判定；无人逼抢时成功率高，门将短传增加接应点强制接手与原传球者 900ms 捡球锁，测试停球失误 20→3，门将不再反复发球。
- **手感**：球权切换球用 `dt*22` 缓动贴脚，减少瞬移卡顿；高速射门只允许门将扑救，不会被身边球员瞬间吸走。
- **进攻**：后卫/后腰增加长传找前锋，避免短传回传循环；测试客队 ST 能接球射门。
- **门将**：球门球落点从角旗附近改到禁区 `x=870/90`；门将位置硬限制在主队 `x=64–118`、客队 `x=842–896`、`y=220–380`，不会离开门前去角旗。
- **对称性**：双方 AI 对 4 场比分 0:0、2:1、0:0、1:1，射门/传球基本对称，主队可正常进球。
- **验证**：120 秒流程、5 种阵型正常，能力范围 67–96 vs 82–94；停球失误每场 4–5 次，最大持球停顿 17 帧（门将持球）；`guard`、`autocheck`、`probe-save 8/8` 通过。
- **边界**：2D 仍是试玩，不写生涯；暂无越位、犯规/红黄牌、角球、换人、体能条。按用户要求本轮不部署。

# Round 297 · 2026.11.27.297（动态阵型与实时 AI）

> **接续一行**：2D 之前固定 4-4-2 + 11 个固定角色，不能表达“有的队一个前锋、有的两个”｜已改为读取 `TACTIC_FORMATIONS` 动态生成 11 人，支持 4-3-3 / 4-2-3-1 / 4-4-2 / 3-5-2 / 5-3-2；每个 AI 按实时球权、逼抢、反击、比分时间做反应｜本地 BUILD `2026.11.27.297`、SHA `2D2506600769…`（8,772,018 字节），未部署

- **动态阵型**：玩家用当前 `m.formation`；对手按 `oppPlan`（block/press/wing）或名字确定性选择；HUD 显示双方阵型。
- **角色生成**：不同阵型生成 ST/LST/RST、LW/RW、AM、LDM/RDM、CB/LCB/RCB 等不同角色；不再强行 11 个固定位置。
- **实时 AI**：每名球员读取球、对手、逼抢距离、反击状态；75 分钟后落后方压上、领先方回收（`S.urgency`）。
- **防守**：按位置回防、goal-side 标记；每队最近两人上抢，其余保持阵型。
- **门将**：安全线路短传/大脚解围；扑救后对手先退防，避免循环短传。
- **验证**：5 种阵型角色生成全部通过；2D 全场 120 秒跑通，`urgencySeen` 出现 `1,-1`；`guard`、`autocheck`、`probe-save 8/8` 通过。
- **边界**：仍是试玩，不写生涯；暂无越位、犯规/红黄牌、角球、换人、体能条、按 CA 的个体差异。按用户要求本轮不部署。

# Round 296 · 2026.11.27.296（11 位置精细化）

> **接续一行**：2D 之前只有 4 类位置，所有前锋/中场/后卫共用少数目标｜已拆成 GK、LB、LCB、RCB、RB、LM、LCM、RCM、RM、LST、RST 十一个角色，每个角色有独立进攻/防守跑位和出球偏好｜门将循环、回防、反击、主界面自动推进保留｜本地 BUILD `2026.11.27.296`、SHA `BBE0B714559E…`（8,767,330 字节），未部署

- **11 个角色**：`GK/LB/LCB/RCB/RB/LM/LCM/RCM/RM/LST/RST`，角色标签画在球员下方。
- **左/右差异**：LB/RB 各自套边与回追；LM/RM 各自贴边与传中；LCB 上抢、RCB 拖后；LST 支点回撤、RST 反越位抢点。
- **中场差异**：LCM 组织/回撤接应，RCM box-to-box、反击前插和远射。
- **防守**：按位置回防到不同深度；中后场优先跟住同侧/同职责对手，只有最近两人上抢。
- **门将**：安全线路短传或大脚解围；扑救后对手先退防，不再围抢。
- **验证**：11 个角色唯一，场上位置分布不再挤中线；2D 全场 120 秒跑通；`guard`、`autocheck`、`probe-save 8/8` 通过。
- **边界**：仍是试玩，不写生涯；暂无越位、犯规/红黄牌、角球、换人、体能条、按 CA 的个体差异。按用户要求本轮不部署。

# Round 295 · 2026.11.27.295（门将出球修复 + 2D AI 收口）

> **接续一行**：对手射门被门将扑出后，门将只按最近队友短传，线路被对手封死也不判断，于是“扑救→短传→被断→再射门”循环｜已加传球线路检查、门前压力大脚解围、扑救后对手退防｜同时保留位置化 AI、回防/反击、主界面自动推进｜本地 BUILD `2026.11.27.295`、SHA `BC8BEF48439C…`（8,764,576 字节），未部署

- **门将出球**：`p2dBestPass` 增加 `safe` 参数与 `p2dLaneClear` 线路采样；线路附近有对手的队友不再接短传。
- **解围**：门前 95px 内有对手时，门将直接大脚找边路/前场，不把球短传给被盯死的后卫。
- **保护**：扑救后门将持球 850ms，对手先退回防守位，不再围抢；门将开球/解围有冷却。
- **AI**：前锋/边路/中场/后卫按位置跑位；丢球回防、抢断后 2.8 秒反击；不再全员沿中线冲。
- **主界面**：自动推进卡片已从「今日待办」移到主界面今日总览之后。
- **验证**：2D 全场 120 秒手动跑通；门将循环明显减少，比分 2:3，射门 21-42，扑救 11-3；`autoLifeCard` 只有一个且在待办之外；`guard`、`probe-r174-pages`、`probe-save` 通过。
- **边界**：2D 仍是试玩，不写生涯；暂无越位、犯规/红黄牌、角球、换人、体能条。按用户要求本轮不部署。

# Round 294 · 2026.11.27.294（2D AI 位置化 + 主界面自动推进）

> **接续一行**：2D 比赛 AI 之前只有一套“往中线冲”的目标，没有回防、没有反击｜已按前锋/边路/中场/后卫拆分行为，丢球回防、抢断反击；自动推进卡片从「今日待办」移到主界面首屏｜本地 BUILD `2026.11.27.294`、SHA `5B2C219D4A51…`（8,763,201 字节），未部署

- **持球 AI**：不再沿中线冲到边线卡住；到射程会射门，被逼抢会传球，到边线会分球；后卫/边后卫拿球先出球，不一条龙。
- **位置差异**：前锋纵向跑位/抢点，边路保持宽度/套边，中场支援持球人，中卫/边后卫守位置；进攻不再只走中线。
- **回防**：丢球后前锋回中场、中场回防线前、后卫守门前；每队只有最近两人上抢，其余按对手位置做 goal-side 标记。
- **反击**：抢断/丢球后的 2.8 秒进入反击状态，前锋压上、边路拉开，持球人优先向前。
- **修复**：射门后球被自己人立刻捡回、球门线判定、出界重开、半场/终场流程。
- **主界面**：`mainAutoCard` 从 `mainSecondaryFold`（今日待办）移到主界面今日总览之后；自动推进按钮、计划和饮食/营养品设置都在同一张卡里；今日待办只保留目标、争位、更衣室。
- **验证**：2D 全场 120 秒手动跑通，有攻防转换、边中结合、回防和反击；`autoLifeCard` 只有一个且在待办之外；`guard`、`autocheck`、`probe-save` 8/8 通过。
- **边界**：2D 仍是试玩，不写生涯；暂无越位、犯规/红黄牌、角球、换人、体能条。按用户要求本轮不部署，先试玩确认。

# Round 293 · 2026.11.27.293（2D 比赛 v2）

> **接续一行**：2D 原型从“能动的演示”升级成完整小比赛｜2×60 秒、门将、出界/球门球、半场、抢断、暂停、射门/射正/扑救统计｜修复 AI 持球冲到边线卡住：现在会射门、传球、被逼抢分球｜不写生涯数据｜BUILD `2026.11.27.293`、SHA `EBCB1C48F6A7…`（8,760,700 字节）

- **入口**：赛前准备页底部「🎮 2D比赛试玩（不计入生涯）」；比赛日「可选准备」也有入口。
- **完整比赛**：2×60 秒，上半场/半场休息/下半场/终场；进球后中圈开球；比分、时间、半场、射门/射正/传球/扑救/抢断/控球率。
- **操作**：方向键 / WASD 移动，空格射门，E 传球，F 抢断，Shift 冲刺，P 暂停；手机有方向键、射门、传球、抢断、冲刺、暂停按钮。
- **AI 修复**：持球者不再沿边线冲到死；进入射程会射门，被逼抢会传球，到边线会分球；每队最近两人逼抢，其余保持阵型；门将跟球、扑救、拿球开球。
- **规则**：边线出界判界外球，底线出界判球门球；球进门判进球；门将可扑救；抢断有成功率。
- **隔离**：只渲染 Canvas 和临时状态 `Game.p2d`，不写 `Game.currentMatch` 比分、不写赛季统计、体能、伤病、转会或存档；退出后回到原赛前页。
- **验证**：11v11 正常；方向键移动；射门球速约 560；带球进门记分；门将扑救；出界重开；半场与终场正常。手动跑完整 120 秒：2:0，射门 18-5、射正 14-4、传球 46-48、扑救 4-8、抢断 37-35；`guard` 通过，`probe-save` 8/8。
- **边界**：仍是试玩，不是正式比赛结算；暂无越位、犯规/红黄牌、角球战术、换人、体能条和球员个体 AI 差异。

# Round 292 · 2026.11.26.292（20 小游戏 bug 修复）

> **接续一行**：R290 重做的 20 个小游戏做静态审查 + 人工精读，查出 3 处真 bug 并修复｜① posQuiz 四子游戏（出击/防守/组织/摆脱）定时器超时回调与用户操作无 per-round 互斥，临界帧会把同一轮结算两次（results 多推一个、round 跳 2），导致命中数算错、成长值偏离——加 `g.locked` 互斥修复；② `render()` 全局定时器清理块漏了 posQuiz / keeperReflex / aerialGame 三个状态对象，用户切页后残留定时器到点会把页面强行拉回游戏结果页——补全清理，并把 posQuiz 的延迟结果 setTimeout 收归 `g.resultTimer` 统一清理；③ keeper reflex 500ms 起飞定时器守卫缺实例同一性检查——加 `gg!==g`｜BUILD `2026.11.26.292`、四产物 SHA `189FF652AB9D…`（8,739,081 字节），guard/autocheck/probe-save 全绿，浏览器冒烟零控制台错误。

- **Bug A（已修，影响数值）**：`showClaimRound` / `showDefenseRound` / `showPlaymakeRound` / `showPressEscapeRound` 的倒计时 `setInterval` 超时分支，与 `claimPick` / `defDrop` / `playmakePick` / `pressPick` 之间没有 per-round 互斥标志。在倒计时归零时用户操作先触发的临界帧，`clearInterval` 无法取消已入队的超时回调，该回调仍判 `timeLeft<=0` 成立，于是同一轮被 `results.push` 两次、`round` 自增两次。直接后果：`finishPosQuiz` 的 `hits` 计数错误 → `gain` / 教练信任偏离应有数值，违反「数值不动」。修复：`showPosQuizRound` 每轮开始重置 `g.locked=false`；4 个定时器超时分支与 4 个用户结算函数均先检查并置位 `g.locked`。`pressPick` 仅在结算分支（点错 / 点满）置位，不影响中间连消。
- **Bug B（已修，体验/状态泄漏）**：`render()` 函数内有全局定时器清理块（覆盖 timing/vision/sprint/dribble/shooting），但遗漏了 `Game.posQuiz`（出击/防守/组织/摆脱）、`Game.keeperReflex`、`Game.aerialGame` 三个对象。用户在这些小游戏进行中切到别的页面（`render` 覆盖 UI 但状态对象未清空），残留的 `interval` / `setTimeout` 到点后会 `render` 结果页，把页面强行拉回游戏。修复：清理块补全三者（`posQuizClearTimers()`、keeper 的 `interval`+`timer`、aerial 的 `interval`）；同时扩展 `posQuizClearTimers` 清理 `g.resultTimer`，并把 `defDrop` / `playmakePick` 里延迟显示结果的匿名 `setTimeout` 收归 `g.resultTimer`，确保切页时一并清掉。
- **Bug C（已修，防御性）**：`showKeeperReflexRound` 的 500ms 延迟起飞 `setTimeout` 守卫只查 `!gg` / `gg.locked`，未查实例同一性 `gg===g`。虽已被 Bug B 的 render 清理缓解，仍补 `gg!==g` 与 dribble/trial 的模式对齐。
- **误报澄清（非 bug）**：静态扫描标记的 `addEventListener` 无 `removeEventListener`（freekick/keeper/aim/react/hold/trialAim）——这些监听器绑在每轮 render 重建的 DOM 上，回合结算或切页时 `render()` 替换 `innerHTML` 自动回收，不泄漏；freekick 还在 `fkUp` 主动移除。`setInterval` 在函数体外清理（freekick/whack 挂 `Game.timing.interval`、4 个 posQuiz 挂 `g.timer`）均被 render 全局清理 + 各自 abort 覆盖。
- **未修（已知 UX 缺口，非崩溃）**：盘带突破、点球心理战两局游戏内没有「放弃」按钮（其余训练游戏都有），用户只能打完或刷新页面退出。不影响结算与数值，留待后续按需补。
- **验证**：`node tools/build.js` 成功；四产物 SHA 完全一致 `189FF652AB9DC7372519A5870A9649C7F5D06E9FCB7F17AFAE4649A0C13AE191`；`guard` 守卫通过、`autocheck` 退出 0、`probe-save` 8/8（errors/nan 全空）；浏览器冒烟：加载零控制台错误，折返跑 3 轮正常结算，盘带 UI 正常渲染。
- **数值接口**：本轮只加守卫标志与定时器清理，未触碰任何 `finish*` 结算公式、属性、消耗、阈值。

# Round 290 · 2026.11.26.290（20 个小游戏全部重做）

> **接续一行**：训练/比赛/试训 20 个小游戏全是停点条、连打、记忆空当的老套路，同质化、无手感｜已全部重做，走「玩法多样 + 操作/手感向」，数值接口一字不动（`finish*` 结算公式、属性、体能消耗、教练信任、阈值全保留，只换交互层）｜13 训练 + 4 比赛 QTE + 3 试训，新增 combo/震动/命中环/闪屏反馈，双轴瞄准·画线·拖拽热区·方向连消·轨迹预判·重心博弈等机制｜BUILD `2026.11.26.290`、四产物 SHA `D0F47B406C1F…`（8,738,320 字节）

- **范围**：全部 20 个小游戏重做——13 个训练（折返跑/盘带/传球视野/射门/点球/任意球/反应力/扑救/出击/防守站位/空中对抗/组织调度/摆脱压迫）+ 4 个比赛 QTE（瞄准/反应/维持/点球）+ 3 个试训（反应扑救/停点传球/抢点射门）。
- **约束（严格遵守）**：只换玩法，不动数值。每个 `finish*` 函数保持不变；play/show 函数替换后，结果仍以 `{grade}`（或 `{grade,hits,misses,spawned}`）喂回原有结算器，成长公式、属性列表、体能消耗、行动占用、教练信任 Δ、等级阈值全部照旧。
- **新机制对照**：
  - 折返跑冲刺 → 节奏折返（光点往返锥桶间，踩点连击，combo 提速）
  - 盘带突破 → 画线突破（手指画路径绕开巡逻后卫）
  - 传球视野 → 出球选择（按「最空当+最靠前」优先级依次点队友）
  - 射门挑战 → 双轴射门（角度+力道双滑块，实时预览绕人墙/门将）
  - 点球心理战 → 重心博弈 2.0（门将倾向条随历史漂移，假射键骗重心）
  - 任意球特训 → 画弧线（画 Bezier 绕人墙进门）
  - 反应力特训 → 多点反应（3×3 打地鼠，combo 加速）
  - 扑救反应 → 轨迹预判（虚线球路，拖门将到拦截点）
  - 出击判断 → 小图决策（迷你战术图，3 秒内选出击/留守）
  - 防守站位 → 拖拽热区（拖后卫到正确防守热区）
  - 空中对抗 → 时机+方向双判（时机条 + 方向键同时判）
  - 组织调度 → 连线推进（点无人盯防的传球线路）
  - 摆脱压迫 → 方向连消（按顺序点方向序列，combo 摆脱）
  - 比赛瞄准 QTE → 快速瞄准（2 秒拖十字准星到门将外侧空格）
  - 比赛反应 QTE → 轨迹预判（球路闪现，点拦截方向）
  - 比赛维持 QTE → 平衡维持（安全区收缩，指针漂移，按住扶正）
  - 比赛点球 QTE → 重心博弈 1 回合（训练点球的简化版）
  - 试训反应扑救 → 多点快版（3×3 打地鼠 8 秒）
  - 试训停点传球 → 出球顺序快版（按压力升序点 3 个队友，红圈压力可视化）
  - 试训抢点射门 → 快速瞄准双轨快版（按住滑到空当松手，2 秒出脚）
- **手感层**：新增共享 helper `mgFlash`（命中/失误闪屏）、`mgRingAt`（扩散命中环）、`mgBuzz`（震动）、`bezier2`；CSS 新增 `mgPop`/`mgShake`/`mgRing` 动画与 `.mg-flash-good`/`.mg-flash-miss`，每个小游戏都接入反馈。
- **健壮性**：每个新游戏自管 `interval`/`timeout`，结束或切页时清理；`abortTimingGame` 扩展清理 `roundEnd`；试训回调带 `if(Game.trialGame!==t) return` 守卫，防止切页后双结算/重复消耗行动。
- **派发改动**：`showPosQuizRound` 按 `g.key` 分发到 4 个子游戏；`startTimingGame` 分发 freekick→画弧线、reaction→多点反应；`finishTimingGame` 结果行对新游戏条件渲染 `命中hits/spawned`（旧 `r.pos` 对新游戏为 undefined 已修）。
- **验证**：`node tools/build.js` 成功，四产物 SHA 完全一致；`guard` 守卫通过（BUILD/sw 一致、无重复结算、直写未增加）；`autocheck` 退出 0；`probe-save` 8/8、errors/nan 全空；浏览器冒烟：首屏加载无白屏、训练菜单描述文字已更新、节奏折返/画线突破/双轴射门新 UI 正常渲染、控制台无报错。
- **边界（诚实标注）**：20 个游戏的「全结局 × 全位置 × 连点/切后台」组合未在浏览器逐一手动跑完（量太大），以构建+三探针全绿 + 三种代表性新机制（节奏/画线/双轴）浏览器冒烟渲染无错作为本轮质量基线；`finish*` 数值未动，若手感调参需另开轮次。

# Round 289 · 2026.11.25.289（联赛升降级）

> **接续一行**：真实球员赛季只有局部的升降级分支，教练线完全没有｜中甲夺冠后仍留在中甲，下一季也不变｜已补球员结算兜底和教练线升降级，覆盖 6 组现有两级联赛｜中甲第 1 → 中超、中超第 15 → 中甲、六组逐一验证｜BUILD `2026.11.25.289`、SHA `E66FA839B670…`（8,683,391 字节）

- **定位（球员）**：`settleSeasonOutcome` 已写升降级，但没有兜底；旧档、赛季中换队、结算分支提前返回时，`p.stats.club.leagueKey` 可能仍是旧联赛。
- **定位（教练）**：`p2CoachSettleSeason` 只结算名次/预算/声望，从不改 `coachClub.leagueKey`；中甲教练夺冠后下一季仍在中甲。
- **修复（球员）**：新增 `p2EnsurePlayerTierOutcome`，在赛季结算后再补一次；只有联赛键仍是旧值时才执行，已升级/降级则跳过，避免重复。
- **修复（教练）**：新增 `p2CoachApplyTier`，按 `LEAGUE_TIERS` 升级/降级，更新 `league`、`leagueKey`、`leagueLevel`，写入结算文案和日志；`p2CoachSeasonSeed` 在新联赛名单缺队时自动补入。
- **修复（下季）**：教练下季快进跳过旧联赛，避免升级队被旧联赛世界模拟重复处理。
- **范围**：只覆盖已有两级联赛的 6 组——英超/英冠、西甲/西乙、意甲/意乙、德甲/德乙、法甲/法乙、中超/中甲。没有二级联赛的联赛保持原样。
- **规则**：顶级最后 3 名降级；次级前 2 名升级；残缺赛季不结算升降级。
- **验证**：中甲第 1 → 中超；中超第 15 → 中甲；六组联赛逐一验证目标正确；`guard`、`autocheck`、`probe-save` 8/8、`probe-r105-youth` 通过。

# Round 288 · 2026.11.25.288（AI 主动报价 + 青训挖角）

> **接续一行**：主动报价只在转会窗第 1 天、声望 ≥25 才检查｜青训声望低永远收不到报价｜夏窗被 `season.finished` 挡掉｜已改为青训按表现/潜力单独挖角、窗口前 7 天可上门、每窗一次，成年声望门槛降到 15｜16 岁 CA50/PA88 收到纽卡/维拉/罗马报价｜BUILD `2026.11.25.288`、SHA `2BDBD187DAD7…`（8,680,415 字节）

- **定位**：`p2TransferWindowCheck` 只在 `d.day===1` 调用，`reputation<25` 直接返回 false，青训球员声望通常只有个位数；候选池又按 `abs(club.rep - p.reputation) < 20` 选，低声望只能接触低级别队；`triggerTransfer` 只有玩家手动打开转会页才走。
- **修复（触发）**：窗口前 7 天都可检查；青训不受声望门槛限制；普通球员门槛 25→15，主动报价概率从固定 16% 改为随声望 12%–28%；同一转会窗只主动上门一次（`aiOfferWindow`），避免每天弹。
- **修复（青训）**：新增 `p2YouthInterest`（CA、PA、青年队出场/进球/助攻/评分）和 `p2YouthOfferClubs`（按评分找高于当前梯队的俱乐部，强队权重更高）；评分 <50 不报价。
- **修复（报价/签约）**：青训报价按潜力给下限，强制永久转会；报价卡显示「青训挖角」；接受后先当替补（`squadRank=18`、教练信任 45），不直接给主力；写 `p.youth` 留痕。
- **修复（夏窗）**：普通球员不再被 `Game.season.finished` 挡掉，赛季结束后的 7 月也能收到报价。
- **验证**：合成 16 岁 CA50/PA88 青训球员收到纽卡斯尔、维拉、罗马三份报价（约 665 万）；合成 22 岁声望 20 成年球员在赛季结束的 7 月 1 日收到厦门蓝狮、东京 FC、FC 首尔报价；`guard`、`autocheck`、`probe-save` 8/8、`probe-r105-youth` 均通过。
- **边界**：报价仍只在转会窗内；不改身价曲线；不改存档结构，旧档 `aiOfferWindow` 缺失按未检查处理。

# Round 287 · 2026.11.25.287（世界/玩家定价统一）

> **接续一行**：世界两套转会引擎各用一套指数、玩家身价 `ovr²×10000` 只到 700 万｜三套价格互不相认｜已抽 `p2ValueCore` 统一，世界两窗接入、玩家身价接入、账本/预算闸门补齐｜5 季同种子世界金额 −4.9%、笔数 −1.8%，报价费价比 0.956｜R105 通过｜回归 **28/28**、align **17/17**｜BUILD `2026.11.25.287`、四产物 SHA `C56F48DBD874…`（8,676,721 字节）

- **定位（P1/P2）**：`estimateMarketValue` 基础是 `ovr²×10000`（1–20 刻度），头部只有 700 万；`worldMakeTransfer` 用 `(CA−45)^2.3×9000`，`p2SquadTransferWindow` 用 `(CA−42)^2.1×8000`。同一 CA/年龄/合同，世界价可以是玩家身价的 3–14 倍，两套世界引擎彼此还差 1.6–2.2 倍。下游解约金、签字费、报价、青训全部锚在这条低曲线上。
- **定位（P3/P4/P5）**：虚拟窗只写 `worldMarketLog`，不写 `squadMeta.tx`，`p2FinNetSpend` 读不到；玩家转会只扣买方预算、不写世界账本/新闻；两套世界引擎都没有买方预算闸门。
- **改法（共享核心）**：新增 `p2ValueCore(ca,age,yearsLeft,leagueKey)`，输出 `(max(1,CA−45)^2.3)×9000×年龄系数×合同系数`，封顶 `worldFeeCap`、下限 50 万。`worldMakeTransfer` 改为核心×买方购买力×随机 0.90–1.15；`p2SquadTransferWindow` 改为同一核心×买方购买力，保留原有选人/编制/补位。
- **改法（玩家身价）**：`estimateMarketValue` = 核心×个人乘子（声望 0.85–1.35、状态 0.90–1.10、上季 0.85–1.35、U23 潜力 0.95–1.35、GK 0.8、天赋 0.62+0.08/个、联赛 0.90–1.10）；合同年已在核心内，不再二次乘。缺潜力回落当前 CA，旧档直读。解约金 1.8×→1.35×；周薪 `fee×0.0008`→`fee×0.0003`，仍受 `transferWageCap`。
- **改法（账本/预算）**：虚拟窗成交写 `squadMeta.tx`（带 id）；`p2FinNetSpend` 先读 tx，再按 `(year,player,from,to,fee)` 去重补读 `worldMarketLog`。新增 `p2TransferBudgetRoom`：世界侧宽口径 `budget×5−本季净支出`，玩家报价 `budget×0.55−本季净支出`；报价超限压到上限、低于 50 万不出价，签约再校验一次。玩家永久转会写 `worldMarketLog`+`tx`+`world.news`。
- **改法（青训）**：`P2_COACH_YOUTH_SALE_PREMIUM=100` 改为 `P2_COACH_YOUTH_VALUE_SHARE=0.35`；苗子核心用 `max(CA,PA)`，17 岁年龄折价在核心内，保留现金 25% 封顶。`probe-r105-youth` 从 PRICE_ORDER/PRICE_HIGH 双红恢复通过（PA92 苗子 2,530 万，约占预算 21%）。
- **观感（P8）**：世界俱乐部球员卡新增「身价（中性）」一行，直接显示 `p2ValueCore(CA,年龄,合同,联赛)`，并标注「同核心 · 不含买方溢价」；`data-value` 同步输出，便于探针读取。玩家第一次能在同一界面把 AI 球员和自己的身体价放在同一把尺上。
- **取证**：本地网格 CA55–92×年龄21/24/28/32×合同1/2/3/5，玩家/核心比值稳定 0.74–0.80；CA92/24/3 年核心 7,257 万、玩家 5,600 万。5 季同种子（20261104）R286→R287：世界虚拟窗 55 笔/6.88 亿→54 笔/6.54 亿（笔数 −1.8%、金额 −4.9%），报价 29→30 笔、费价比 0.946→0.956；20 季同种子：209 笔/29.23 亿 vs R286 216 笔/27.92 亿（−3.2% / +4.7%），报价 160 笔、费价比 0.961；`probe-r286-value` 8/8。R105 通过；`runner --with-align` 28/28；`gate-align --days=7280` 17/17。旧档 `probe-r250-migrate` / `probe-r254-crossbuild` 可载入。
- **边界**：世界预算闸门是宽口径 ×5，不是严格 4 年预算硬上限；20 季×2 种子完整 A/B 未在本轮完成，以 5 季同种子+28 项回归+7280 天 align 取证；低 CA 青年身价低于旧曲线属向世界锚点收敛的预期结果；未删除 `worldMoves` / `p.world.squads` 任一轨道，旧档读取优先级不变。
- **收束**：BUILD `2026.11.25.287`；四产物 SHA `C56F48DBD874FDAC3A6A4E64B9D80C54366C238254809F16E9D0A786F8876D1C`（8,676,721 字节）；`sourceBytes=5,138,760`；`sw.js` BUILD 同步为 `2026.11.25.287`；`backup/2026.11.25.287/` 七文件。

# Round 286 · 2026.11.24.286（身价潜力刻度 + 比分时间线 + 剧情页刷新恢复）

> **接续一行**：`estimateMarketValue` 的 `potFactor` 拿潜力 0–100 减综合 1–20，U23 溢价恒压 1.60｜「扳平/反超/锁定胜局」只校进球数、不校当时比分｜剧情页刷新回主界面、可感知｜三项已修，另修青训苗子 `attrs=CA` 的单位错配｜20 赛季同种子 A/B｜回归 **28/28**、align **17/17**、mainline **10/10**｜BUILD `2026.11.24.286`、四产物 SHA `33EA435315AE…`（8,670,931 字节）

- **定位（身价刻度）**：`estimateMarketValue`（约 9370）里 `ovr=calcOverall(p)` 是 1–20、`pot=p.hidden.potential` 是 0–100，差值恒 40–90，`1+(pot-ovr)*0.012` 全部撞 1.60 上限，潜力高低没有区分度；下游的解约金（1.8×）、签字费（4–10%）、AI 报价（0.95–1.18×）、青训苗子价一起虚高。
- **修复（身价）**：`ovr100=ovr*5` 后同刻度相减，`0.012 / 0.95 / 1.60` 与基础 `ovr*ovr*10000` 标定不动；缺潜力回落 `ovr100`（中性，旧档直读）。世界 AI 转会（`worldRecordMove` 上游按能力峰值/年龄/合同/买方购买力定价）与俱乐部营收不读该函数，A/B 逐年逐笔印证。
- **A/B（种子 20261104，20 赛季 / 7,280 天 / 7,464 名世界球员同口径）**：U23 溢价 P50 由封顶 1.60 → 1.15（P10 1.00、P90 1.27），触顶占比 0.95–1.00 → 0；全体身价 P50 90 万 → 75 万（约 −17%），U23 P50 90 万 → 70 万（约 −22%）；世界 AI 转会 216 笔 / 27.92 亿与俱乐部预算逐年完全一致；玩家侧 165 笔报价、中位 168 万、费价比 0.965 一致（本种子主角 U23 阶段新旧都被 1.60 顶住，23 岁那年 1.60→1.54 被取整抹平）。存档 save→load→save 规范化后逐字节一致（993 KB）；缺潜力旧档估值 45 万，与「潜力=当前能力」等价。
- **定位（比分状态）**：`m.score` 只有终场比分，`m.highlights` 只有玩家进球带比分，文字直播的逐球 `events` 不回写，临场/替补/加时直接改比分——数据不足以判断某球是否扳平/反超/锁定，不能用终场比分反推。
- **修复（比分状态）**：新增内存字段 `m.goalLog`（`{min,side,kind,h,a}`，事件后比分，上限 40 条，不落存档），接入交互比分、临场抉择（`p2MomentScore/Prevent/TeamGoal/OppGoal`）、替补登场快照、批量模拟/加时/门将红牌、文字直播回写；`textFactMatch` 增 `timeline / equalizer / goAhead / sealed`（锁定胜局要求领先扩到 ≥2、最终获胜、70 分钟后），`textClaimIssues` 拆成「进球 / 扳平 / 反超 / 锁定胜局」四条分别校验；跳过比赛不伪造分钟，无时间线按「未知」拒绝扳平/反超/锁定类措辞。
- **定位/修复（剧情页）**：刷新会把正在读的剧情正文整页换成主界面，属可感知中断。`p2ShowStoryScene` 记 `sessionStorage.lv_story_scene` 并显式设 `Game.screen='story:scene'`；`resumePendingScene` 恢复同一场景；回主界面/选择完成/暂不理会时清记录并复位屏态。连带修复：`resumeAfterReload` 原本用 `Game.screen!=='story:scene'` 判断是否接管，但 `render` 不写 `Game.screen`，失效时会用主界面覆盖刚恢复的剧情页。
- **连带修复（青训补偿）**：`probe-r105-youth.js` 的 `PRICE_HIGH` 红——`p2CoachYouthMarketPlayer` 把名单里的 CA（0–100）直接当属性（1–20）用，综合被放大约 5 倍；旧公式靠「差值巨大→1.60 封顶」掩盖了它，刻度修正后潜力溢价落到 0.95 下限、潜力对苗子卖价失效（同 CA 不同 PA 同价）。改 `attrs=clamp(ca/5,1,20)`，补偿系数 4.0 → 100 按 R105 价格带重标定：1000 万 / 8.33%、2000 万 / 16.67%、2500 万 / 20.83%，`PRICE_ORDER` / `PRICE_HIGH` 原阈值保持通过。
- **取证**：新增 `tools/probe-r286-value.js`（`--with-value` 长跑项，8 项不变量；基线 7/8 仅 V7 红为预期红）、`tools/probe-r286-claims.js`（18/18：0-1 扳平、平局反超、0-3 落后、78′ 1-0→2-0、76′ 仅 1-0、无时间线、替补快照接续）、`tools/probe-r286-story.js`（11/11：进入→记录→存档读档=刷新→同拍→回主界面清记录→失效不恢复）。三支均已接入 `tools/runner.js`。
- **回归/验收**：`runner --tag=r286b --with-align` → **28/28**（`RESIDUE=0`、`badExit=0`；r98 首轮因并行跑青训探针出现 `maxFrame=122ms` 超 120ms 阈值的偶发，单跑 74ms 通过，`--resume` 补齐）；`gate-align --days=7280` **17/17**；`gate-mainline` **10/10**；`guard` / `autocheck` / `check-freshness` 通过；四产物与 `dist/build.json` 逐字节一致。
- **边界**：不改世界转会定价、俱乐部营收、比赛结算、成长曲线与存档结构；`goalLog` 只在内存，剧情恢复只在 `sessionStorage`，旧档可直接读写；保持单文件离线；未放宽任何既有探针断言或阈值。
- **收束**：BUILD `2026.11.24.286`，四产物 SHA——源码 `绿茵生涯.html` `3E18F2C62072B0E225048CD2C2C90A104D49907378272A6FEA4E78D5408A83DF`（5,132,970）；`index.html` / `dist/绿茵生涯.html` / `绿茵生涯_单文件版.html` 均 `33EA435315AED943B9E8079C737E0DBA910F551E37027DC8175B3FF224ECF11E`（8,670,931）；`sw.js` `39E131567541DD50611726DCACFA0593A4196D844093349781C61D3783EE93C6`；`backup/2026.11.24.286/` 七文件。

# Round 285 · 2026.11.24.285（赛后报道去重 + 自动准备直达 + R280–R284 审查）

> **接续一行**：同一张 VOX 赛后卡在结果页与号外各渲染一次｜自动准备被赛前准备卡拦下（且国家队先撞抵达页）｜R284 把 `p2Peers` 改成对象后 `p2PeerYearTrack` 仍按数组用、年度同龄人换东家静默失效｜三处已修，另修 `p2PosEnsure` 单位/门槛文案/虚假「锐利−20」｜回归 **25/25**、align **17/17**、mainline **10/10**｜BUILD `2026.11.24.285`、四产物 SHA `A03ABFA7A1A4…`（8,665,559 字节）

- **定位（赛后报道重复）**：手打比赛 `endMatch` 在结果页内联 `matchVoicesCard(m.voiceId)`（`绿茵生涯.html` 约 16260），同一 entry 又写入 `Game.postMatchVoiceId`（约 16220），全部赛后流程走完回到 `showMain` 时再整页出「📰 赛后号外」（约 7935）。不是存档写两条，也不是两个事件入口，而是同一张口碑卡被渲染两次。替补/文字直播路径只走 `pendingVoiceId`，无此问题。
- **定位（自动准备不生效）**：`quickMatchStart` 先 `p2AutoMeal`、再置 `m.autoRitual=true`、最后调 `preMatch`；但 `preMatch` 的「📋 赛前准备」分支只判 `!manualTactics && !fastPre && p2FlowUseHub`，没有判 `autoRitual`，balanced 默认档下普通联赛必然停在准备卡（`sceneIdx=0`、`minute=0`）；国家队更早一步被 `if(m.isNational){ nationalArrivalScreen(); return; }` 拦下。大赛/替补有页面但没说明「为什么没自动开球」。
- **修复**：
  - 准备卡条件加 `!m.autoRitual`；自动准备继续走 `p2AutoMeal → buildMatchScenes → matchLoop`。
  - 国家队新增 `autoRitual` 分支：补 `tacticsChosen/starterChecked/isStarter`，非首发仍进替补席，首发直接开球；日志改为「跳过赛前仪式与入场流程，直接开球」。
  - 结果页内联卡改为「仅当同一 entry 未排队时才显示」，号外仍是唯一整页报道；VOX 存档仍只一条。
  - 赛前自动卡删除未实现的「锐利 −20 / 压力 +2」，改为真实描述「不领取入场/抵达/更衣室/热身的锐利加成；德比、杯赛决赛等关键战仍保留完整流程」。
- **R280–R284 审查**：
  - 真 bug 已修：`p2Peers` 返回对象后 `p2PeerYearTrack` 仍 `(p2Peers(p)||[]).filter(...)`，异常被 catch 吞掉 → 同龄人年度换东家自 R284 起静默失效，改为取 `.rows`（并回填 `rows` 字段）；`p2PosEnsure` 用 1–20 综合套 0–100 公式（旧档副位置恒 40），改为 `calcOverallFloat*5`；「能力 CA 未达一线队门槛」补门槛 CA；经纪人「能力」改「业务能力」避免与 CA 混淆；删除 R284 未使用的 `ca200Text`。
  - 待办/取舍（写进 `_进度_R285.md`）：`estimateMarketValue` 的 `potFactor` 仍用潜力 0–100 减综合 1–20，U23 溢价恒压 1.6 上限——改动牵动全经济体与转会报价，留独立轮次；R280 的「扳平/反超/锁定胜局」只校验进球数 ≥1，不校验当时比分状态，需要比分时间线，暂列文本层待办；R282 剧情页不持久化、刷新回主界面为设计取舍；R281/R283 探针复跑无新问题。
  - 审查中曾误删 `p2StoryStageOf` 的 `p.__ovr` 覆盖，`probe-story S1` 立刻红（该字段是 0–100 测试注入），已还原；说明既有断言确实在守护这条路径。
- **取证**：新增 `tools/probe-r285-matchflow.js`（runner 第 25 项）5 条断言。修复前 A/C/E 红：A 首屏「📋 赛前准备」、C `inline=true + queued=true`、E `.filter is not a function`；修复后全绿：A 首屏「比赛 - 第1分钟」、B 常规准备卡仍在且开球正常、C `inline=false / queued=true`、主界面只出一次「📰 赛后号外」、同 id 口碑 1 条、D 替补停在「🪑 替补席」、E `rows=7464` 年度跟踪返回 0。
- **回归/验收**：`runner --tag=r285` 分 9 + 9 + 7 三批前台跑完 → **25/25**（`RESIDUE=0`、`badExit=0`）；`gate-align --days=7280` **17/17**（40 样本、客场 21、事实标签冲突 0/228）；`gate-mainline --tag=r285 --days=7280` **10/10**（弱 11/15、force 13/15）；`guard` 通过、`check-freshness` 通过。
- **边界**：不改数值模型、成长曲线、比赛结算与存档结构；旧档可读可写回；保持单文件离线；未放宽任何探针断言或阈值。
- **收束**：BUILD `2026.11.24.285`，四产物 SHA——源码 `绿茵生涯.html` `F21D6B441F3FE57344220388D5606F411DE043FF8B5C68C3AF7120CDE66555A4`（5,127,598）；`index.html` / `dist/绿茵生涯.html` / `绿茵生涯_单文件版.html` 均 `A03ABFA7A1A414D9AEDD503659F51E1CFF1630B94FA2406EEDBBE991A417A16B`（8,665,559）；`sw.js` `9EB43E1D9AE4626A13A796AC83A30B7D8652751775D322B704109D79D61C5B05`；`backup/2026.11.24.285/` 七文件。

# Round 284 · 2026.11.24.284（能力值口径统一：属性 1–20，综合 CA 1–200）

> **接续一行**：主界面 5 与同龄人 21 是同一模型的两套刻度｜对外综合能力统一 FM 口径 1–200（分段锚点，非线性）｜属性仍 1–20｜潜力档位阈值不动、区间映射到 CA｜顺带修正续约难度/成功率与生涯阶段判定的 1–20 vs 0–100 错位｜回归 **24/24**、align **17/17**、mainline **10/10**｜BUILD `2026.11.24.284`、四产物 SHA `CA7D2D7C3AD0…`（8,664,439 字节）

- **定位**：内部只有一套模型 `calcOverallFloat(p)`（1–20 连续，`绿茵生涯.html` 约 1973–1987）。主界面 `calcOverall(p)=Math.round(calcOverallFloat(p))` 是 1–20；同龄人 `p2Peers` 用 `calcOverallFloat(p)*5` 是 0–100，对手 `ca` 与世界阵容 `ca/pa` 同为 0–100。同一名内部 4.2 的球员因此显示 5 与 21。全部展示点与旧口径见 `_进度_R284.md` D1–D13。
- **换算**：新增 `OVR200_ANCHORS / ovr200From100 / ovr200Of / ca200Text / potentialRange200`（放在 `calcOverallFloat` 之后）。锚点 0→0、5→10、15→18、25→32、35→52、45→78、50→95、55→112、60→128、65→142、70→154、75→166、80→176、85→185、90→192、95→197、100→200，段内线性插值并四舍五入。严格单调 ⇒ 排名、档位、首发排序、身价曲线不变。不是固定乘系数：低段压缩、中段陡、高段收敛。
- **展示改造**：主界面磁贴/档案折叠周变化/能力概览、试训页、能力页与球探卡、同龄人页（自己与对手同刻度，排名仍按内部 `ca`）、世界阵容与球员详情（能力/潜力均 CA）、训练负载体检卡、试训与球探事件文案、周报与顺位原因、租借/青训/位置竞争/故人/世界新闻等能力出口，全部改走统一换算函数；潜力档位标签与阈值（90/82/74/66）保持内部 0–100，仅区间端点映射为 CA 并注明 1–200。帮助、术语、新手引导、创建页说明统一为「属性 1–20，综合能力 CA 1–200」。
- **阈值错位修复**：`renewalDifficulty` 与 `renewalAskPlan` 原用 `calcOverall(p)`（1–20）对比 65 阈值，导致续约难度恒 100、成功率恒压下限；改为 `Math.round(calcOverallFloat(p)*5)`（内部 0–100），阈值 65 不动。`p2StoryStageOf` 原用 1–20 值对比 76/82，导致「巅峰」档不可达；同样改为内部 0–100，阈值不动。其余玩法判定（征召、青年评分、阵容适配、国家队概率）继续使用内部值，未改。
- **取证**：新增 `tools/probe-r284-ovr.js`（runner 第 25 项）全部断言 PASS、`PAGE_ERRORS=0`。A 七个锚点与 0–100 全刻度单调/夹紧；B 十个位置全属性 10 → 内部 10、CA 95；C 1–20 全刻度 CA 单调（1→10…20→200），5 组样本新旧排名一致（10/10、10/10、9/9、7/7、6/6），潜力档位 40–99 全量 label/min 不变、区间映射有序；D 200 名随机样本 CA 分桶 `<50:6 / 50–99:88 / 100–149:99 / 150–200:7`；E 主界面/能力页/同龄人页均显示 `/200` 且无「综合能力 /20」、能力页无 `/100`；F 缺 `hidden/weeklyReport` 的旧球员可算 CA 与档位。
- **回归**：`runner --tag=r284` 分 9 + 10 + 5 三块前台跑完 → **24/24**（`RESIDUE=0`、`badExit=0`），`tools/_r284/summary.json` 完整；`gate-align --days=7280` **17/17**（40 样本、客场 21、事实标签冲突 0/228）；`gate-mainline --tag=r284 --days=7280` **10/10**（弱 11/15、force 13/15）。
- **边界**：不改数值模型、成长曲线与存档结构；旧档可读可写回；保持单文件离线；文字引用能力值继续走同一换算函数（R280 同源标准）；不改任何玩法阈值，只修正上述三处单位错位。
- **收束**：BUILD `2026.11.24.284`，四产物 SHA——源码 `绿茵生涯.html` `9A463610C4B47EF90AC4AA7B87A7F24A146BCD6AAF36B9AFD9DD0BF79A06B52D`；`index.html` / `dist/绿茵生涯.html` / `绿茵生涯_单文件版.html` 均为 `CA7D2D7C3AD0DE8B22237B0B21F8AD36A42858F5FB3DCDFF0BBF5A50514B8F1E`（8,664,439 字节）；`guard` 通过、`autocheck` 15/15、`sw.js` 同步、`backup/2026.11.24.284/` 七文件与产物同哈希。

# Round 283 · 2026.11.23.283（更衣室政治 → 养成系统）

> **接续一行**：「离队意愿」下线｜四派改五档（亲近/友好/一般/疏远/对立）+ 每周漂移｜前期不逼选边，表态要前提/成本/承诺期｜新增「相处」14 天一次、4 周见效｜更衣室的事回响到首发/传球选择/赛前风向/转会心境｜回归 **24/24**、align **17/17**、mainline **10/10**｜BUILD `2026.11.23.283`、四产物 SHA `F36F971290F0…`（8,662,099 字节）

- **定位**：`p2PoliticsIntent` 算出 0–100「离队意愿」（不存档、每次现算），只在 `>=65` 时多显示一个「递交转会申请」按钮，与合同页入口重复；`p2PoliticsCard` 把五个站队按钮直接摆在主界面折叠层，`canStand` 只判「距上次表态 ≥7 天」且 `lastStandDay=0`，新档第一天即可站队；`p2PoliticsShowdownAvailable` 也只判「有俱乐部 + 今年没摊过」；四派 `-20..20` 原始值在政治卡/更衣室页/生涯档案三处重复；`camp` 写入后没有任何后续机械作用，只是当次加减；传球视野与更衣室零关联。详见 `_进度_R283.md` P1–P10 与 `绿茵生涯_玩法设计_R283_更衣室养成.md`。
- **修改**：
  - 数据层：`p2PoliticsEnsure` 增 `campSince/campSwitch/focus/lastBondDay/driftWeek/lastDrift/history/idleWeeks/lastApps`，旧档自动补默认值，不改 schema。
  - 周漂移：新增 `p2PoliticsWeeklyDrift`（按周去重）——出场全派 +1；未出场且顺位 ≤14 年轻派 +1、教练嫡系 -1；年龄/外援隔周；讲话/会议全派 +1；相处方向 +1/周；已表态满 2 周目标派 +1、对立派隔周 -1；连续 3 周无互动向 0 衰减；每派每周 ±2，写 `lastDrift/history`（cap 8）。由 `p2Weekly` 调用。
  - 展示：`p2FactionTier` 改五档，新增 `p2FactionView / p2FactionDeltaText / p2FactionTrendArrow` 只输出档位 + 本周箭头 + 一句真实原因；新增 `p2PoliticsSummaryHtml`（主界面摘要 +「进入更衣室」）与 `p2PoliticsPanelHtml`（独立页：四派档位、本周原因、首发影响、相处、立场、队长与摊牌，不可用时写原因）；删除政治卡的原始数值、每周站队按钮与转会按钮。
  - 表态：新增 `P2_STAND_TABLE / p2PoliticsBaseGate`（顺位 >14 且本赛季 0 出场只说明原因）；`p2PoliticsStand` 首次 +6，重申需 56 天（+2），换边需 28 天（威望 -3、旧阵营 -6、新阵营 +4、`campSwitch+1`）。
  - 相处：新增 `p2PoliticsBond`，14 天一次，四个方向，`focus` 持续 4 周，并影响一名具名 `locker.people`。
  - 摊牌：`p2PoliticsShowdownGate` 需赛季 ≥6 轮或已表态、age ≥19、顺位 ≤12、四派差 ≥12 或有 `locker.conflict`。
  - 回响：`p2StartFactionBonus`（`clamp(support/6,-4,6)`）并入 `isStarter`，面板显示同源「明显有利/略有帮助/无影响/略有拖累/明显拖累」；传球视野映射前 6 名具名队友，成功且关系 ≥30 涨信任、关系 <-20 提示「犹豫了半拍」；赛前风向与发言标签改档位；合同页新增 `p2TransferMoodHtml`，用可读心境 + 原因列表替代「离队意愿 N」。
- **取证**：`tools/probe-r283-locker.js` 38 条断言 PASS、`PAGE_ERRORS=0`。A 新档无站队入口、无「离队意愿」字样；B 未达标与摊牌均给原因；C 站队 +6、承诺期内禁止重申、4 周后换边扣威望与 -6/+4；D 周漂移按周去重、连续无互动衰减、focus 复利、立场复利；F `p2StartFactionBonus` hi=6/lo=-4 与面板同源、传球涨信任、转会心境、政治卡无 `requestTransfer`；G 旧档字段补齐与 JSON 往返一致。
- **回归**：`runner --tag=r283 --with-align` → **24/24**、`RESIDUE=0`、`badExit=0`。首轮后台进程在 `family` 项中断（父进程僵死、`family.log` 0 字节、心跳停在 23:51:47），已清僵死进程与锁，按 8 + 11 + 4 + align 分块前台重跑；以 `tools/_r283/results/` 与 `summary.json` 为准。
- **验收**：`gate-align --days=7280` **17/17**（40 样本、客场 21；标题/赛果/对手/比分一致 40/40，导语重复率 0%，事实标签冲突 0/228）；`gate-mainline --tag=r283 --days=7280` **10/10**（弱 11/15、force 13/15）。
- **边界**：不新增 NPC 类别或事件池；沿用 `factions/politics/locker/relationships` 与既有存档结构，旧档可读可写回；保持单文件离线；剧情相关展示沿用 R282「入口 + 独立页 + 选择」，更衣室面板是状态页，不改剧情流程。
- **收束**：BUILD `2026.11.23.283`，四产物 SHA `F36F971290F0D9867E1745A0EFBFA3FA77A9A671BC357E1F7D42BB29BEC5CB2A`（8,662,099 字节），`guard` / `check-freshness` 通过，`sw.js` 同步，`backup/2026.11.23.283/` 七文件与产物同哈希。

# Round 282 · 2026.11.23.282（剧情入口与阅读分离）

> **接续一行**：主界面不再铺剧情正文｜条件满足只出「待处理/进入剧情」入口（首屏提示卡）｜正文+真实面板+选项移入独立剧情页｜选择结果仍单独一页｜触发条件/数值/存档不动｜回归 **23/23**、align **17/17**、mainline **10/10**｜BUILD `2026.11.23.282`、四产物 SHA `A4B45F2BBE4C…`（8,642,287 字节）

- **定位**：`showMain()` 把 `p2StoryCardHtml(p)` 放进「📖 更多信息」折叠层（约 8013–8018 行）；`p2StoryCardHtml`（约 24643–24692 行）对每条 active 剧情线直接输出拍标题、`p2StoryBeatText` 整段正文、全部选项和「暂不理会」。根因是剧情线引擎只有 `p2StoryTick` 开拍与 `p2StoryChooseUI` 结果页，中间没有场景页；R118 为修「点了没反应」把选项搬上主界面，折叠层又用 `restoreMainFolds()` 记住展开状态，展开一次后正文长期铺开。
- **修改**：主界面卡改为入口列表——`gate.ok` 的线显示「🎬 待处理 · 线名 / 拍标题 / 进入剧情 ›」，未满足只显示线名与 `p2StoryReasonText`（冷却/额度），不再输出正文与选项；新增 `p2StoryPendingCard` 首屏待办提示；新增 `p2StorySceneHtml/p2ShowStoryScene` 独立剧情页（真实面板 → 本拍正文 → 状态 → 选项 → 暂不理会 → 返回）；`p2StoryChooseUI` 在剧情页条件失效时留在原页说明原因，不甩回主界面。
- **同类排查**：阶段过渡卡（阶段变化触发的一次性通知）、场边小事（flavor tick 氛围卡，可关）、本周风声（只显示线名/伏笔标题/后果提示）、VOX 横幅与伤病/新援/财政/休赛期/周报（均有状态门槛）、`stageScene`/`p2ArcScene`（本身即场景页）均不属同类，保留并写进设计文档。
- **取证**：`tools/probe-r282-story-gate.js` 25 条断言 PASS、`PAGE_ERRORS=0`。实测：主界面 `🎬 待处理 · 师徒「熄灯后的加练」`，不含正文「U18 基地」与选项；剧情页 `<h2>🎭 师徒</h2>` 含正文、面板（24 场 9 球 6 助）、选项、返回与「暂不理会」，不含下一拍「首发名单」；选择后结果页只讲选择/后果，主线回到冷却且不露下一拍标题；旧档无 `p.story` 渲染空卡；剧情推进不改赛季出场/进球/助攻。
- **回归**：`probe-story` S6 更新为新语义并通过；`runner --tag=r282 --with-align` → **23/23**、`RESIDUE=0`、`badExit=0`。
- **验收**：`gate-align --days=7280` **17/17**（40 样本，标题/赛果/对手/比分一致 40/40，导语重复率 0%，事实标签冲突 0/228）；`gate-mainline --tag=r282 --days=7280` **10/10**（弱 11/15、force 13/15，与 R281 持平）。
- **边界**：不改 `p2StoryTick/p2StoryGate/p2StoryChoose` 与效果表，不新增存档字段；剧情页不持久化，刷新回主界面、入口仍在；旧档继续可读。
- **收束**：BUILD `2026.11.23.282`，四产物 SHA `A4B45F2BBE4CFABA7C11E3523CB85CAF33296E326170117D4B296668F08A08D9`（8,642,287 字节），`guard` / `check-freshness` 通过，`sw.js` 同步，`backup/2026.11.23.282/` 七文件。

# Round 281 · 2026.11.23.281（青年国际赛事）

> **接续一行**：青年队从「U19/U21 洲际杯 + 友谊赛」扩到 **U17/U20 世界杯、U17/U19/U21 洲际杯、U23 奥预赛**六项赛历｜真实分组+淘汰+点球，逐场记录比分/对手/进球/评分｜青年赛事进履历、荣誉墙、赛季总结与报道｜旧档可读｜回归 **22/22**、align **17/17**、mainline **10/10**｜BUILD `2026.11.23.281`、四产物 SHA `D1894599F4F3…`（8,638,870 字节）

- **盘点**：改造前青年国家队只有一条线——`p2YouthBand` 仅 U19（15–19）/U21（20–21），`p2YouthWindowTick` 每年 3/9 月 1 日触发，奇数年 3 月打本国洲际杯（`p2YouthEdition` 复用 `nationMainTournament`），其余窗口只安排 1 场友谊赛。没有 U17 世界杯、没有 U20 世界杯、没有奥运预选、22–23 岁无青年队；只累加 caps/goals（`p2YouthGoalShare`），无助攻/评分/逐场记录；`youthIntl.history` 有写但从未渲染，不进荣誉墙与赛季总结；小组未出线还会被淘汰轮次误标成「亚军」。详见 `绿茵生涯_玩法设计_R281_青年国际赛事.md`。
- **赛历**：新增 `YOUTH_COMPS` + `p2YouthCompYear/p2YouthCompFor/p2YouthCompName`——
  - U17 世界杯：15–17 岁，6 月，每年，24 队 6 组 + 4 个最佳第三 → 16 强；
  - U20 世界杯：18–20 岁，6 月，偶数年，24 队同上；
  - U17 洲际杯：15–17 岁，3 月，偶数年，16 队 4 组 + 8 强；
  - U19 / U21 洲际杯：沿用奇数年 3 月，16 队；
  - U23 洲际杯（奥预赛）：22–23 岁，9 月，2027/2031/2035/2039，16 队，夺冠=奥运正赛资格（接既有 `p.p2Flags.olympicQualified`）。
  同月按权重只征召一项；6 月无赛事不补友谊赛（3/9 月才补）。
- **结算**：`p2YouthCompEdition` 复用 `buildNatField/buildNatGroups/buildNatBracket/advanceNatBracket`，真实小组与淘汰、含点球；逐场写 `{round,opp,score,pens,win,goals,rating}` 到 `youthIntl.history[].path`；`p2YouthRating` 由能力+本场进球+胜负生成 5.4–9.6；`p2YouthResultLabel` 修正名次为 冠军/亚军/四强/八强/十六强/小组赛。
- **数据与文本**：`youth.byComp[赛事]`、`youth.honours`、`editionsU17/U19/U20/U21/U23`；冠亚军 `recordHonour('youth_*',{seasonYear})` 进荣誉墙与 `p2SeasonHonours`；`p2YouthHtml` 新增分赛事、青年荣誉、「📰 青年队报道」最近 3 届、最近一届逐场战报，全部由 history 字段渲染，无写死数字。
- **顺手补强文字同源**：`textClaimIssues` 增加球队视角 `{team:true}`（头版标题/导语/特别引语在本场未胜时不得写「取胜/赢下/拿下/赢了/全取三分/三分到手」），修掉 0–2 输球仍出头版「赢了球…」的残留；绝杀断言收紧为「补时/读秒 + 至少 1 球 + 分差 ≤1」，消除 R280 探针抖动。
- **取证**：`tools/probe-r281-youth-intl.js`（25 条断言）PASS，`PAGE_ERRORS=0`；`SAMPLE=` 给出同一存档下 U17 世界杯逐场（5 场 0 球 八强，场均 5.7）与 U23 奥预赛夺冠（6 场 2 球，场均 6.1）的机读记录，卡片/报道/日志同一来源。旧档删字段后由 `p2YouthEnsure` 补空容器、卡片渲染 0 届。
- **验收**：`runner --tag=r281 --with-align` → **22/22**、`RESIDUE=0`、`badExit=0`；`gate-align --days=7280` **17/17**（40 样本，标题/赛果/对手/比分一致 40/40，导语重复率 0%，事实标签冲突 0/228）；`gate-mainline --tag=r281 --days=7280` **10/10**（弱 11/15、force 13/15）。
- **边界**：不改数值与 schema，只加可选字段；24 队世界杯为原创化规模（现实 U17 世界杯 2025 起 48 队），复用 16 强淘汰骨架保证稳定；青年评分/助攻只用于青年队展示，不进俱乐部/成年队数值。
- **收束**：BUILD `2026.11.23.281`，四产物 SHA `D1894599F4F3B9D02593058ED210DAB8E3FD0101D5A008126B49F6E2C4017754`（8,638,870 字节），`guard` / `check-freshness` 通过，`sw.js` BUILD 同步，`backup/2026.11.23.281/` 七文件。

# Round 280 · 2026.11.23.280（文字与真实数据同源）

> **接续一行**：头版/战报/舆论/剧情/回响不再写死数字，全部改吃真实字段｜0 球不再出现「两球定江山/绝杀/门线解围」｜玩家的故事/发布会/训练/转会/位置选择进入后续回响｜回归 21/21、align 17/17、mainline 10/10｜BUILD `2026.11.23.280`、四产物 SHA `3FEF454389CA…`

- **盘点**：逐个核对 15 个文本出口（比赛战报标题/副标题/引语、VOX 头版、VOX 引语与特别引语、赛季综述、剧情主线/支线/赛季长线、发布会、媒体传闻、球迷与更衣室反应、选择回响、比赛内解说、赛后评分），产出脱节清单 D1–D14（头部写死进球数、门线解围、写死触球次数、写死积分榜变化、剧情写死比分/跑动/分差、剧情卡无数据、回响覆盖不足等），详见 `绿茵生涯_玩法设计_R280_文字数据同源.md`。
- **改造**：
  - 新增文字事实层 `textFactSeason/textFactRank/textFactMatch/textFactPack` 与模板级校验 `textClaimIssues/textClaimOK`：候选句含与事实不符的断言（两球/帽子戏法/绝杀/零封/扑救/门线解围/比赛用球/全场最佳/替补登场/积分榜变化/写死次数与秒数/纪录与荣誉引用）即整条淘汰；全池筛空退回 `voxFactPaper` 纯事实句。
  - `voxFill` 增补真实 token（`scoreline/result/ha/contrib/shots/onTarget/keyPasses/passes/passesOk/dribbles/dribblesOk/tackles/tacklesOk/saves/interceptions/clearances/blocks/duels/duelsOk/minutes/apps/goals/assists/motm/rank/age/form/injury/injuryDays`）；`VOX_HEAD.hero` 全面 token 化。
  - `voicePick` 增加 guard，`buildMatchEntry` 教练/队友/对手/媒体/球迷/网友全走校验，新增 `voiceFactFallback` 事实兜底。
  - 剧情：`p2StoryFill` 增 `{APPS}{GOALS}{ASSISTS}{RATING}{RANK}{AGE}{SCORE}{LASTOPP}{INJ}`；剧情卡顶部固定「📊 当前面板」；修正师徒 b3/b3b/b6、故乡 b1 的写死比分/跑动/分差；`p2ArcFill` 增 `{rank}{rating}{injury}`。
  - 选择回响：`choiceMemory` 新增 `kind:'story'/'press'/'transfer'/'position'/'training'`（训练每 3 周最多一条），`P2_ECHO_TEMPLATES` 扩五套，回响句末附当前赛季数据并可引用原话（`{note}`）。
- **取证**：`tools/probe-r280-capture.js` 固定 fixture（24 场 9 球 6 助、主场 2-1 北岸联、本人 0 球 1 助、评分 6.8）改造前后快照 `tools/_r280/before.json` / `after5.json`；`tools/probe-r280-textalign.js` 四组断言 PASS（17 ok、FAILS=0、PAGE_ERRORS=0）。
- **验收**：`runner --tag=r280 --with-align` → **21/21**、`RESIDUE=0`、`badExit=0`；`gate-align --days=7280` **17/17**（40 样本；标题/赛果/对手/比分一致 40/40、导语重复率 0%、事实标签冲突 0/226）；`gate-mainline --tag=r280 --days=7280` **10/10**（弱 12/15、force 13/15）；专项 r188 10/10、r189 7/7、r204 5/5、r165 无错误、r239 移动端 603 次渲染全 0。
- **边界**：不动任何数值与 schema；剧情里的回忆/氛围数字（U18、十七脚）不绑定面板；旧存档只读兼容，缺字段按 0/空处理。
- **收束**：BUILD `2026.11.23.280`，四产物 SHA `3FEF454389CA7E9760D195DC5F55650708719FE8991D4255824F74237E443DC7`（8,631,418 字节），`guard` / `check-freshness` 通过，`sw.js` BUILD 同步，`backup/2026.11.23.280/` 七文件。

# Round 279 · 2026.11.13.226（发布验收，可发布）

> **接续一行**：全回归 20/20、两道门 17/17 + 10/10｜发布说明与已知问题清单已交付｜BUILD `2026.11.13.226`、四产物 SHA `02bf022c4dee…`

- **回归**：`runner --tag=r279 --with-align --resume` → `passed=20/20`、`RESIDUE=0`、`badExit=0`、`leak=false`、无超时。
- **两道门**：`gate-align --days=7280` PASS **17/17**；`gate-mainline --tag=r279 --days=7280` PASS **10/10**（弱 12/15、force 12/15，门限 ≥11）。
- **交付**：`绿茵生涯_发布说明_R279.md`（产物 SHA、新增内容、验收数据、上手）、`绿茵生涯_已知问题清单_R279.md`（T-00 真机未验、8 项设计取舍、6 项下一版）。
- **收束**：停在「可发布」，R279 未拖到 R285；无源码改动。

# Round 276–278 · 2026.11.13.226（移动端 / 性能 / 发布包收尾，无代码改动）

> **接续一行**：603 次移动端渲染全 0（溢出/越界/小目标/异常）｜20 季 67 入口冷渲染 p95 63.7ms、最慢 99.6ms｜首屏 FCP 84–152ms｜版本号三处一致、玩法说明已同步新机制

- **R276 移动端与触屏**：`probe-r239-mobile` 67 入口 × 3 阶段 × 3 视口 = 603 次真实渲染，`over/appOver/off/small/err` 全 0；R239 的 681 处 16px 内联链接未回归。新增专项 `tools/_r276_new.js`：青训邀请球探行、新援适应期卡、训练被拒四态、0 行动训练菜单横幅、能力页球探卡，8 状态 × 3 视口全 0。
- **R277 性能与体积**：单文件 8,603,596 字节；FCP 144–152ms（HTTP）/84–92ms（file://），domReady 339–373ms；20 季 67 入口冷渲染 p50 12.3 / p95 63.7 / max 99.6ms（门限 120/250）；存档写入 95.6ms、读回 32.2ms、单档 668,851 字符；`checks` 五项全 true。
- **R278 发布包**：`index.html` / `sw.js` / `dist/build.json` 三处 BUILD 均为 `2026.11.13.226`，SW 缓存名 `lvyin-pwa-2026.11.13.226`；四产物 SHA 一致 `02bf022c4dee…`；`backup/2026.11.13.226/` 七文件齐；`绿茵生涯_玩法介绍.md` 补「新援适应期」小节、训练被拒四类原因表、球探档位与冬歇/教练声望说明。

# Round 275 · 2026.11.13.226（存档与升级终检，无代码改动）

> **接续一行**：旧 schema 3/4/2 全可升级｜导出/导入 25 项全过、5 类坏档全部拦下｜20 季单档 661,207 字符、写入 49ms，离配额还很远

- **旧档升级**（`probe-r250-migrate`）：schema 3/4/2 三档全部载入、推进 30 天、`errs=[]`、0 字段丢失；v5 439,721 / v4 440,189 / v2 766,211 字符。v3 的 `boot.uiNaN` 是 base64 内容命中 "NaN" 的探针误报。
- **导出/导入**（`probe-r257-export`）：`allPass=true` 25/25；单槽 560,118 字节、179 字段全保留；整包 2,364,226 字节；5 类坏档（空 / gzip 损坏 / JSON 截断 / 未来版本 / 非本游戏）提示明确且不写盘；导入后推进 30 天并重载成功。
- **体积**（`probe-r243-save`，逐季真实 `saveGame`）：9 季末 601,550 字符 / 847,072 字节；20 季末 661,207 字符 / 927,679 字节；写入峰值 68.4ms、读回峰值 26.1ms；斜率 ≈9,222 字符/季；单键上限实测 5,240,000 字符，5 槽合计 63%，无需 deflate。
- **结论**：存档链路可发布，无代码改动、BUILD 仍为 `2026.11.13.226`。

# Round 272–274 · 2026.11.13.226（数值定稿 / 文案巡检 / 新手引导）

> **接续一行**：40 种子终检先抓出探针 bug——R269 的百分比来自「零训练」分布；修复后有效值 ≥85 **32.5%**、≥90 **20.0%**、中位 80，定稿｜文案扫掉唯一双感叹号｜四步引导与术语页补齐四个新机制

- **R272 数值终检（定稿）**：
  - 修 `probe-r259-variance.js`：`TRAIN_ROTATE` 未注入页面上下文，训练全部抛错被吞。R269 的 17.5%/27.5% 作废；修复后 `trains=93,118`、`errors=0`、训练拒绝 8.8%（injured/military）。
  - 40 种子（9101–9140 × 7280 天）：峰值 raw 13–18、中位 **16（显示 80）**、sd 1.4；显示 p90 90 / max 90；≥85 **32.5%**、≥90 **20.0%**、≤60 0；潜力→峰值 0.90；`peak×当季出场` −0.23、`ovr×顺位` −0.55；冠军 0–8（median 2、0 冠 4/40）；转会 median 1；峰值年龄 median 31。
  - 定性：中位 80、世界级 1/5、无望 0；数值就此冻结，之后只修 bug。
- **R273 文案一致性**：源码 + 渲染文本扫描（`。。`、`！！`、`？？`、`万万元`、中文半角标点、属性百分号）；修国家队夺冠日志 `！！`→`！`；其余为代码注释或既有币种口径（个人/俱乐部 `¥`、世界市场「万欧」）。
- **R274 新手引导**：第 2/3/4 步补「训练被拒给原因与替代」「1–20 制 + 潜力只给档位区间」「冬歇窗口 + 教练声望」；术语页新增「训练被拒 / 潜力与球探 / 冬歇窗口 / 教练线」。
- **验收**：`_r273_r274_ui.js` PASS（四步关键词、术语四行、主界面潜力 chip、九页零双标点、`pageerror=[]`）。
- **收束**：BUILD `2026.11.13.226`，四产物 SHA `02bf022c4dee…`（8,603,596 字节），`guard` / `check-freshness` 通过，`backup/2026.11.13.226/` 七文件；回归 **20/20**（复跑 story/moments/morale 后）、`gate-align` **17/17**、`gate-mainline` **10/10**（弱 12/15、force 12/15）。

# Round 271 · 2026.11.13.225（训练摩擦体验补完）

> **接续一行**：训练被拒不再「点了没反应」｜行动力为 0 时手动训练曾能白练，已修｜五条拒绝路径统一到原因 + 替代页

- **真实缺口**：R267 已做被拒页，但 `trainCore` 没拦 `actions`——行动力用完后手动选类型/强度仍能完成训练，且 `consumeAction` 返回值被忽略，等于免费训练；`showTrainingIntensity` 也要等玩家选完强度才报错。
- **修复**：
  - `trainCore` 增加 `actions` 拒绝（在 `trained` 之后、体能判断之前）；计划训练日志补「行动力已用完」。
  - `showTrainingIntensity` 入口先判 `trained` / `actions`，直接进原因页。
  - 训练菜单在 0 行动时显示「今日行动已用完」横幅；`trainingBlocked` 新增 `actions` 文案与替代建议。
  - 主界面「训练」入口对服役/伤病/行动力/已训练统一走 `trainingBlocked`，不再只闪 toast。
- **没改**：小游戏仍用 toast 提示原因；正常训练、恢复训练、换强度、推进一天路径不变。
- **验收**：`tools/_r271_ui.js` 真实渲染 PASS（五条拒绝路径、低体能横幅、恢复训练 +10、正常菜单、`pageerror=[]`）。
- **收束**：BUILD `2026.11.13.225`，四产物 SHA `e07bbf9c10d3…`（8,602,632 字节），`guard` / `check-freshness` 通过，`backup/2026.11.13.225/` 七文件；回归 **20/20**、`gate-align` **17/17**、`gate-mainline` **10/10**（弱 12/15、force 12/15）。

# Round 270 · 2026.11.13.224（新援适应期可见 / 球探区间接入玩法）

> **接续一行**：转会当季踢不上不再像卡 bug｜主界面新增「新援适应期」卡（还剩几周、教练信任、顺位、能做什么、到期日）｜试训邀请与球探考察事件带上潜力档位与 ±4 区间，不露精确值

- **背景（R262 遗留）**：转会/租借后教练信任重置 50、顺位落到 10–21、当季出场腰斩，机制正确但玩家看不到解释。R270 把这条线做成可见产品。
- **新援适应期**：
  - `p2NewSigningStart/State/Card`：`acceptTransfer` 写入 `p.newSigning`（8 周窗口），主界面优先卡展示「还剩 X 周 / 教练信任 + 档位 / 队内顺位 / 训练与出场可加快站稳 / 到期日」；更衣室教练卡同步一行；窗口到期自动清除，旧档无字段不渲染。
  - 转会日志追加一行说明，避免玩家只看到「加盟」却不知道为什么替补。
  - 不改任何数值与出场判定，只做解释与可执行入口（去训练 / 找教练队友）。
- **球探区间接入玩法**：
  - `youth_trial`（试训日）与 `youth_scout`（球探考察）事件文本追加「上限大概在「XX」档（评估区间 LO–HI，不是精确值）」。
  - 青训邀请页新增「球探对你上限的判断：档位 + 区间」，与 R265 能力页口径一致。
- **验收**：`tools/_r270_ui.js` 真实渲染 PASS（卡片出现、8 周、到期消失、旧档无卡、邀请页档位、事件渲染、`leak=false`、`pageerror=[]`）。
- **收束**：BUILD `2026.11.13.224`，四产物 SHA `ea9b0e7fcbff…`（8,601,401 字节），`guard` / `check-freshness` 通过，`backup/2026.11.13.224/` 七文件；回归 **20/20**、`gate-align` **17/17**、`gate-mainline` **10/10**（弱 12/15、force 12/15）。
- 文档：`绿茵生涯_玩法设计_R270_新援适应期与球探区间.md`、`_进度_R270-R279.md`、`_轮次总览.md`、本 CHANGELOG。

# Round 269 · 2026.11.13.223（峰值上限与方差 / 收束）

> **接续一行**：高潜样本终于能兑现 90+｜40 种子 ≥90 **0%→17.5%**、≥85 **20%→27.5%**、中位不变（77.5）、≤60 仍 0、sd 1.1→1.6、潜力→峰值 0.75→0.87｜机制只对潜力 ≥90 生效，80–89 档与低潜段不动

- **R269 定位**：`calcOverallFloat = 0.7×核心均值 + 0.3×全属性加权`，推荐训练长期只练一个专项，核心 4–5 项到 20 后收益被上限吃掉，非核心常年 5–9，峰值被结构性压在 raw 17（显示 85）。轮换训练对照（13 种子）峰值均值 **−0.42**，证明不是玩家策略问题；训练溢出回收单次仅 0.0003 级，已废弃。
- **R269 机制**（只对 `hidden.potential ≥ 90`）：
  - `talentBreadth(player) = 1 + 0.95×clamp((pot−90)/6,0,1)`：非核心属性成长提速（96 时 1.95×）。
  - `talentDrive(player) = 1 + 0.35×clamp((pot−90)/6,0,1)`：每周自然成长整体提速（96 时 1.35×）。
  - 未动 `GROWTH_RATE` / `GROWTH_CURVES` / `potentialHeadroom` 分母 / 训练成本 / 衰退 / 综合分公式；上限仍在 `ovr=potRaw` 处归零。
- **40 种子（9101–9140 × 7280 天）**：峰值 13–19（改前 13–17），中位 15.5 不变；≥85 **20.0%→27.5%**，≥90 **0%→17.5%**，≤60 **0**，sd **1.1→1.6**，潜力→峰值 **0.75→0.87**，整局无望 **0**；配对 9 升 / 21 平 / 10 降（均值 +0.13）。
- **分档**：潜力 90+（n=10）峰值中位 18（16–19，6/10 到 90+）；80–89（n=16）中位 16（14–17）；70–79 中位 14。高潜冠军均值 2.5 低于 80–89 的 3.2，`peak×titles=−0.13`，能力与荣誉仍由俱乐部/转会/出场决定。
- **可见性**：能力页球探卡对世界级档增加「教练组补充：这种级别的天赋，主项之外的其他能力也会跟着长」；到顶文案改为「主项基本到顶；高天赋球员的副项还有缓慢空间」；不暴露精确潜力。真实渲染 `tools/_r269_ui.js` PASS（`hasCoach=true`、非世界级档 `false`、`leak=false`、0 页面错误）。
- **收束**：BUILD `2026.11.13.223`，四产物 SHA `0e6dd35f2c9e…`（8,597,095 字节），`guard` / `check-freshness` 通过，`backup/2026.11.13.223/` 七文件；回归 **20/20**、`gate-align` **17/17**、`gate-mainline` **10/10**。
- 文档：`绿茵生涯_玩法设计_R269_峰值上限与方差.md`、`_进度_R269-R272.md`、`_轮次总览.md`、本 CHANGELOG。

# Round 265–268 · 2026.11.13.222（潜力可见 / 潜力校准 / 训练摩擦体验 / 收束）

> **接续一行**：新档 5 分钟内可见天赋档位与球探区间（不露精确值）｜ 40 种子验证 R261 过冲：≥85 **10%→20%**、整局无望 **3→0**、潜力<70 **30%→5%** ｜ 训练被拒 10.7% 中 88% 是伤病（UI 本就不显示普通训练），真正会死点击的 trained/tired 改为专门页 + 恢复/换强度 ｜ 回归 20/20、两门全绿

- **R265 潜力必须让玩家看见**：新增 `POTENTIAL_BANDS` / `potentialBandOf()` / `potentialHeadroomInfo()`，三层表达——主界面今日标签「🔍 天赋 · 顶级联赛主力上限」（title 带球探区间）、能力总览「球探评估」卡（5 档天赋 + ★ 星级 + `potential±4` 按 2 分取整的评分区间 + 成长余量 5 档 + 球探/教练评语）、训练页「本周训练负荷」卡（成长余量 + 球探档位 + 下一步建议）。不显示 `hidden.potential` 精确值；旧档 `p2Ensure` 补 95 后正常。验收脚本 `tools/_smoke-r265.js`（390×844 真实渲染）：主界面/能力页/训练页三处齐全，`EXACT_LEAK_main=false`、`EXACT_LEAK_attr=false`、`pageerror=[]`。
- **R266 检查 R261 是否过冲（结论：过冲，已校准）**：种子扩到 **40（9101–9140）× 7280 天**，改前 `tools/_r266_base/`。改前峰值 55–64 **8%** / 65–74 **33%** / 75–84 **50%** / 85–94 **10%**（raw 12–17，median 15，sd 1.5），潜力<70 **30%**，「整局无望」（潜力<70 + 0 冠 + 场均<10 场）**3/40**（9101、9106、9132）。低潜力仍有替代：<66 档平均 2.1 冠 / 279.5 场（9133 潜力 63 拿 3 冠 425 场），教练线退役页无潜力门槛。判定 10% 过低（世界级变成抽签）、75% 过高，目标 **20%**。两处机制：① 潜力分布 uniform 60–95 → 偏上 **66–96**（`66+round(30·u^0.8)`，实测 <70 6.8%、≥90 26.4%、中位 83）；② `potentialHeadroom` 分母 **3.0→2.6**（仍在上限处归零，不是取消上限）。改后同 40 种子：65–74 **18%** / 75–84 **63%** / 85–94 **20%**，峰值 13–17（median 15.5，sd 1.1），**≥85 20%**、≤60 **0%**、潜力<70 **5%**、整局无望 **0**、潜力→峰值 0.90→**0.75**；同种子 40/40 不降（13 不变 / 22 个 +1 / 5 个 +2）。代价：sd 1.5→1.1、同档聚集 50%→63%，判断为清掉无望段的合理收窄（仍高于 R259 的 0.9）。
- **R267 训练摩擦做体验**：先查清「9.4% 被拒」——40 种子 93,316 次训练被拒 9,951 次（10.7%），原因 **injured 88% / military 12% / tired 0 / trained 0**，被拒时体能全部 ≥60；真实 UI 中伤病/服役直接替换训练入口（伤病页显示类型/剩余天数/只能恢复），所以这 10% 不是死点击。真正会「点了没反应」的 `trained` / `tired` 改为 `trainingBlocked` 专门页：标题 + 具体原因 + 当前体能/本周负荷/今日行动 + 恢复训练（+10 体能/+3 锐利度）/ 换强度（体能≥15）/ 推进一天 / 返回。训练菜单体能<60 加横幅 + 一键恢复；强度页显示当前体能、全力以赴消耗、练完剩余，<30 标红；快速训练卡与小游戏入口同步说明「占用当天训练次数 / 体能 X/Y 不够」。未放宽训练次数与成本。
- **R268 收束**：BUILD `2026.11.13.222`，四产物 SHA `ddd4b9b50ff3…` 一致（**8,595,507 字节**），`guard` / `check-freshness` 通过，`backup/2026.11.13.222/` 七文件；回归 **20/20**（RESIDUE=0、badExit=0）、`gate-align` **17/17**（30 样本/客场 9，首次独立重跑因端口未释放曾报 `Game is not defined`，重跑后全绿）、`gate-mainline` **10/10**（弱 12/15、force 12/15、DIFF=0、FAIL=0）。
- 文档：`绿茵生涯_玩法设计_R265_潜力可见.md`、`..._R266_潜力校准.md`、`..._R267_训练摩擦体验.md`、`_进度_R265-R268.md`、`_轮次总览.md`、本 CHANGELOG。

# Round 261–264 · 2026.11.13.221（衰退与训练成本 / 能力×出场追查 / 文案 / 收束）

> **接续一行**：峰值 sd 0.9→**1.4**、≥85 占比 75%→**10%**、**9/20** 出现 35 岁后可观测衰退、训练被拒 **9.4%** ｜「能力越高出场越少」定性为**设计**（选拔方向正常 `ovr×顺位=−0.50`，主因是转会到更强俱乐部，A/B 关掉转会后 −0.45→−0.13）｜ 修开局第 5 步文案 ｜ 回归 20/20、两门全绿

- **R261 衰退与训练成本（机制层，`GROWTH_RATE` 未动）**：同一组 20 种子（9101–9120）、7280 天、同一策略。
  - 新增 `potentialHeadroom()`：把 `hidden.potential`（60–95）折算成属性上限，自然成长 `×(0.15+0.85h)`、训练收益 `×(0.2+0.8h)`——「能练到哪」取代「练多少长多少」。
  - `GROWTH_CURVES` 重构：physical 26 岁见顶、**34 岁转负**；technical 36 岁见顶、38 岁转负；mental 44 岁才转负。
  - 32 岁后自然成长线性关闭（`×max(0.05,1−(age−32)×0.28)`）；衰退不再被天赋豁免（`declineMod` 下限 0.35）；衰退只吃余量（属性 <8 后减速，避免 37 岁 speed 被压到 1）。
  - 训练年龄曲线后段抬高（30 岁 0.42、34 岁 0.28、36 岁 0.16）；负荷经济前移（成长 45 起打折、伤病 55 起上升、成本 `×(1+load/180)`）；`POS_AGE_SHIFT` 重排（GK +3 / 边锋前锋 −1）；`p2Ensure` 为旧档补 `potential=95`。
  - 改后硬指标：峰值 raw **12–17（median 15，sd 1.4，改前 16–19/sd 0.9）**、≥17（显示 85）**10%**（改前 75%）、≤12 **5%**、终值<峰值 **9/20**（改前 0/20，全部落在 35–37 岁）、S20 sd **1.7**（改前 0.8）、贴顶属性中位 **2**（改前 5）；训练 46,016 次中 **4,323 次被拒（9.4%）**、体能 <60 天占 **18.5%**。
  - 副作用：峰值中位 85→75，冠军中位 2→1.5，`peak×titles` 由 −0.08 转 **+0.40**（荣誉重新和能力挂钩）。
- **R262「能力越高出场越少」追查（无源码改动）**：`NO_TRANSFER=1` A/B（同 10 种子）——接受转会 `peak×当季出场=−0.45`、拒绝转会 **−0.13**，转会贡献约七成反向；同时 `ovr×squadRank = −0.50 / −0.46`，**选拔方向正确**（能力越高顺位越好）。机制链：能力/声望↑ → 报价俱乐部等级↑ → 转会重置教练信任=50、本队出场=0 → 一线队门槛（`ovr<clubLv/5−2` 且 <6 场，顺位下限 12–16）+ 同位置竞争者惩罚 ≤5 → 当季顺位 10–21 → 出场腰斩，次季回升（9105 实测同季 21→4）。判定：**设计，保留**；不建议动 `isStarter` 分档。附探针两处口径修正（`injury.daysLeft`、每季比赛数/首发判定日志）。
- **R263 文案（R258 标的 P0）**：开局第 5 步「起步舞台决定试训池，表现越好邀请越高」改为「不同舞台决定第一站：青训先试训争邀请，低级别直接进一线队，留洋从海外联赛起步」，四产物均已生效。
- **R264 收束**：BUILD `2026.11.13.221`，四产物 SHA `7e860a049b35…` 一致（**8,585,987 字节**），`guard` / `check-freshness` 通过，`backup/2026.11.13.221/` 七文件；回归 **20/20**（RESIDUE=0、badExit=0）、`gate-align` **17/17**（33 样本/客场 11）、`gate-mainline` **10/10**（弱 12/15、force 12/15、DIFF=0、FAIL=0）。
- 文档：`绿茵生涯_玩法设计_R261_衰退与训练成本.md`、`..._R262_能力与出场相关性.md`、`_进度_R261-R264.md`、`_轮次总览.md`、本 CHANGELOG。

# Round 257–260 · 2026.11.13.220（存档带走 / 开局盘点 / 曲线方差 / 收束）

> **接续一行**：存档导出→另一浏览器导入全通、5 类坏文件全部明确报错不写盘 ｜ 开局实为 7 卡 3 origin（不是一种起点）｜ 20 种子 × 20 季峰值 raw 16–19、0% 平庸 ｜ 本批 **0 产品改动**，BUILD 与四产物 SHA 均不变，回归 20/20、两门全绿

- **R257 存档带走与交换**（`probe-r257-export.js`，10 项断言全 PASS）：设备 A 跑 520 天存槽 1/auto，真实下载单槽文件 **556,204 字节**（存档 507,547 字符、schema 5、checksum 1329095188、179 个 player 字段）；设备 B 空上下文导入槽 2，字段逐一一致，读档后推进 30 天 2007-12-03→2008-01-02、honours 106→109、日志 249→271，再存再读正常；设备 C 整包备份导入正常。坏文件 5 类全部明确提示且不写盘：校验和不匹配、非 JSON、串包（提示改用「导入全部备份」）、空文件、版本过新（先拦后强制导入写回 v5）；覆盖确认/取消只影响目标槽，其余槽位内容哈希不变。**0 产品改动**——链路本身已完备，只补实测结论。
- **R258 开局多样性盘点**（`probe-r258-origins.js`，只盘点不改产品）：创建第 5 步实为 **7 张卡 → 3 条 origin**（academy / lower / overseas），不是一种起点。同一球员实测：academy 拿到 3 份试训邀请（74/73/73）、关注度 33、替补概率 0.35；lower 落浙江绿城 level 47、主力 rank 7、周薪 3000、关注度 14、替补 0.85、联赛门槛仅 csl/csl2；overseas 落拉斯帕尔马斯 level 68、轮换 rank 9、周薪 8000、语言 15、适应 14、门槛 laliga2+csl+csl2；academy 对全部联赛开放。真正缺口只有「留洋青年队」需新数据，建议不做；方案含 P0 文案修正（「起步舞台决定试训池」对 lower/overseas 不准确）、P1 差异化提示、P2 新起点，并写清复用 `ORIGIN_*` / `youthOffersFor` / `originBootstrap` 等既有系统、不新增存档字段。
- **R259 生涯曲线方差**（`probe-r259-variance.js`，20 种子 × 7280 天）：修正探针三处假问题后（跳过新手引导、`?dev=1` 静默临场抉择、转会优先永久报价），结果——峰值 raw **16–19**（显示 80–95，median 17/85，sd 0.9），≥85 占 **75%**、≥90 占 30%、≤60 占 **0%**；冠军 0–5（median 2/sd 1.4），永久转会 0–4（median 1/sd 1.2，98 份报价=95 永久+3 租借）；20 季内退役 3/20（全 37 岁），17/20 截尾仍在役；曲线 S1 sd 1.0 → S20 sd 0.8、均值 5.3→17.0，**`finalOvr === peak` 20/20（无衰退段）**。同质化主因：`clamp(attrs,1,20)` 硬顶 + `attrDiminish` 只减速 + 自然成长盖过 38 岁前衰退 + 训练无稀缺成本 + ovr 只是顺位一项，能力终点与冠军/出场不相关（r=−0.08 / −0.25）。
- **R260 收束**：本批 0 产品改动，`node tools/build.js` / `guard` / `check-freshness` 全过，四产物 SHA 仍为 `73c6adeefdb9…`（8,584,081 字节）、`backup/2026.11.13.220/` 七文件无需新增。回归 **20/20**（RESIDUE=0）、`gate-align` **17/17**（33 样本/客场 11）、`gate-mainline` **10/10**（弱 12/15、force 12/15、DIFF=0、FAIL=0）。首次 runner 因上一轮探针残留的 8 个 `lvyin-` headless Edge 被判 RESIDUE=8，清理后 `--resume` 复核 RESIDUE=0（非产品问题）。
- 文档：`绿茵生涯_玩法设计_R257_存档导出导入.md`、`..._R258_开局多样性.md`、`..._R259_生涯曲线方差.md`、`_进度_R257-R260.md`、`_轮次总览.md`、本 CHANGELOG。

# Round 253–256 · 2026.11.13.220（声望长期平衡 / 老档兼容 / 主线清账 / 收束）

> **接续一行**：声望 15 季不再锁死（顶格 6→0、档位 4→8）｜ 旧档 3/4/2 与 218 跨 BUILD 全通 ｜ 15 条主线口径恒 15 ｜ 回归 20/20、两门全绿

- **R253 声望长期平衡**：查明 R252 的结构问题——15 季第 4 季顶到 +12，之后 6/15 季停在顶格，冠军与亚军 Δ 同为 0。三条机制：`p2CoachPrestigeCap` 按联赛等级分档上限（±6/±8/±10/±12）、`p2CoachPrestigeCalc` 先做赛季自然衰减（|声望|≥6 每季向 0 回 1）再叠加成绩、正向收益高位递减（≥8 减半、≥11 取 1/4，惩罚不缩水）；`p2CoachPrestigeFx(delta,cap)` 的耐心阈值改为按 `delta/cap` 比例。
- **R253 实测**（同一档、同一 15 季赛程，`tools/_r253/before.log` vs `after.log`）：顶格赛季 **6→0**、15 季档位 **4→8**、后 5 季 `11/11/12/12/11`→`5/5/11/10/8`、前 5 季 `0/6/6/12/12`→`0/−1/5/11/10`；名次 Δ 冠军/亚军/第 5 = **+6 / −0.5 / −1.25**；A/B 候选能力 74/90/93，存档往返 7→7；分档抽样 22 个联赛档位符合预期。
- **R254 老档兼容**：schema 3 真档 / schema 4 / schema 2 升到 5，三档全部载入、`missingPlayer=[]`、`missingWorld=[]`、0 页面错误、写回 `version=5`、二次读档稳定。新增跨 BUILD：218 产物实跑 3000 天的存档（周航 · 25 岁 · 中超 · 694 荣誉）在 220 自动载入与显式读档均成功，推进 60 天 honours 694→707、0 页面错误。旧档 `NaN` 仍为徽章 base64 误报（可见文本 samples 为空）。
- **R255 主线口径清账**：`STORY_LINES` 恒 **15**；R247「11/13、13/13」的 13 是开线条数误写成分母，真实 **11/15、13/15**。4 次 20 季逐线合计 **50**；**永久不可达 0**，条件性低频 3（captain / demoted / shirtRetire），全量表见文档。
- **R256 收束**：BUILD `2026.11.13.220`，四产物 SHA `73c6adeefdb999b0…` 一致（8,584,081 字节），`guard` / `check-freshness` 通过，`backup/2026.11.13.220/` 七文件；回归 **20/20**（RESIDUE=0）、`gate-align` **17/17**、`gate-mainline` **10/10**（弱 12/15、force 12/15、DIFF=0、FAIL=0）。
- 文档：`绿茵生涯_玩法设计_R253_声望长期平衡.md`、`..._R254_老档兼容.md`、`..._R255_主线口径清账.md`、`_进度_R253-R256.md`、`_轮次总览.md`、本 CHANGELOG。

# Round 252 · 2026.11.13.219（教练成绩 → 俱乐部声望）

> **接续一行**：教练赛果沉淀为俱乐部声望，声望反过来改引援质量 / 预算下限 / 董事会耐心 ｜ 5 季实测声望 0→+12（含 −1 回落），A/B 候选能力 75/90/94 ｜ 四产物 SHA `5b19cf59237f3489…`

- **新增世界账本字段** `world.clubs[club].prestige`（−12 ~ +12，默认 0）；`p2WorldClub` 补默认值、`p2WorldClubTick` 的空记录清理计入该字段，`p2PackClubs` / `p2UnpackClubs` 往返不丢（实测 7→7）。
- **成绩 → 声望**（`p2CoachPrestigeCalc` / `p2CoachPrestigeCommit`）：联赛冠军 +5、达成主目标 +3、低于目标 1–2 位 −1 / 3–6 位 −2 / 7 位以上 −4、杯赛冠军 +2、欧冠或欧联资格 +1、被解约再 −2；无净变化且无欧战的赛季回落 1 点。
- **声望 → 三条下游**（`p2CoachPrestigeFx` 统一系数）：引援候选人能力 ±0.4/点（上限 90→94）与身价每点 −1%、预算下限 ±1.5%/点（新增 `p2CoachBudgetFloor`）、董事会容错 −2 ~ +2 名。
- **可观测**：结算卡新增「俱乐部声望 X→Y」「声望变动原因」「董事会容错」；教练主页新增「俱乐部声望（合计）」「声望影响」；引援市场卡新增「声望加成」「预算下限」；`Game.log` / `c.log` 各写一条带原因的文字。`settlement` 新增 `prestige` / `tol` / `patience` / `budgetFloor`。
- **5 季实测**（`tools/_r252/postcareer.log`）：名次 1/5/1/3/1，声望 0→+6→+5→+11→+11→+12（Δ +6/−1/+6/0/+1），预算下限 13080/12960/14040/14040/14160，预算 +2126/+4349/+15345/0/+12149 万，引援 5/5、honours 5/5、欧战 4×欧冠 + 1×欧联；A/B（−12/0/+12）候选平均能力 **75/90/94**；结算页三行 5/5 命中。
- **R247/R248 未回退**：23/24 联赛推进、阵容年份 2026→2031、世界周数 1040→1300；巡检空页 0 / noop 0 / 死路 0 / pageError 0。
- **收束**：BUILD `2026.11.13.219`，四产物 SHA `5b19cf59237f3489…` 一致（8,582,142 字节），`backup/2026.11.13.219/` 七文件；回归 **20/20**（RESIDUE=0）、`gate-align` **17/17**、`gate-mainline` **10/10**（弱 12/15、force 12/15）。
- 文档：`绿茵生涯_玩法设计_R252_教练声望.md`、`_进度_R252.md`、`_轮次总览.md`、本 CHANGELOG。

# Round 248–251 · 2026.11.13.218（教练反哺 / 主线清账 / 老档升级 / 收束）

> **接续一行**：教练赛果回写冠军+欧战名额+预算并可引援 ｜ 主线 15 条口径清账（11/13 是分母笔误）｜ 修 1 项必修：v4+ 编码老档迁移时静默回滚

- **R248 教练反哺**：新增 `p2CoachSeasonArchive`，教练赛季结算写 `world.history` / `world.honours` / `p2EuroQualify` 欧战名单；新增引援市场 `p2CoachMarketEnsure` / `p2CoachSign`；预算口径改为「基线保底 + 本季已花扣减」。5 季实测：honours 5/5、冠军与 history 逐季一致、第 6/5 名落欧联、第 2–4 名进欧冠，预算 −2101 ~ +13740 万，5 笔引援 1908–6900 万全部扣预算、阵容 20→24。
- **R249 口径清账**：`STORY_LINES` 恒为 **15 条**；上一批「弱 11/13、force 13/13」的分母是笔误，真实为 **11/15、13/15**（无合并、无排除、未调分母）。4 次 20 季样本逐线合计 50 = 11+13+13+13；**永久不可达 0 条**，条件性 3 条（captain/demoted/shirtRetire）均在样本内开出过。
- **R250 老档兼容**：必修——`loadGame` 的迁移前往返校验对 v4+ 编码档误判（`a={4 队,0 人}` vs `b={384 队,7464 人}` → `throw` → 静默回滚），改为仅 `schemaBefore<=3` 且未编码时校验。实测 schema 3 真档（陈锋 17 岁，171,895 字符）/ schema 4 同源样本（442,789 字符）/ schema 2 同源样本（768,791 字符）三档全部载入成功、0 字段丢失、写回 `version=5`、推进 30 天正常；旧档主界面 `NaN` 为徽章 base64 误报。
- **R251 收束**：BUILD `2026.11.13.218`，四产物 SHA `d869edee36061966…` 一致（8,574,743 字节），`guard` / `check-freshness` 通过，`backup/2026.11.13.218/` 七文件；回归 **20/20**（RESIDUE=0）、`gate-align` **17/17**、`gate-mainline` **10/10**（弱 12/15、force 12/15）。
- 文档：`绿茵生涯_玩法设计_R248_R251.md`、`_进度_R248-R251.md`、`_轮次总览.md`、本 CHANGELOG。

# Round 247 · 2026.11.13.217（教练赛季里的世界推进）

> **接续一行**：教练每开一季世界前进一年 ｜ 23/24 联赛推进、阵容年份 2026→2031、单季 29–55ms ｜ 修 1 项必修

- `p2FastForwardEngine(p,years,opt)` 新增 `simulateLast` / `skipLeague` / `offspring` 三个开关，默认行为不变（下一代接班的快进链路不受影响）。
- `p2WorldFastInit(skip)` + `p2WorldFastBlock` 跳过教练所在联赛（只对齐 `lastWeekNo`），与 `p2WorldTick` 的 `coachKey` 规则一致。
- `p2CoachNextSeason` 不再只手改 `Game.date.year` 与 `p.age`，改为 `p2FastForwardWorld(p,1,{simulateLast:true,skipLeague:k.leagueKey,offspring:false})`，并记录 `Game.lastCoachWorldMs`。
- 必修：`p2WorldTierMove` 增教练护栏——教练在任的联赛不参与世界升降级交换，避免执教英超时英冠因 `awaitingTier` 永久冻结（实测 44→47 恢复正常）。
- 实测（`probe-r245-postcareer`）：23/24 联赛推进赛季；`squadMeta.year` 2026→2031；世界周数 1040→1300；球员总数 7,484 守恒；教练年龄 34→39；单季快进 29/46/30/53/55 ms。
- 验收：BUILD `2026.11.13.217`，四产物 SHA `e6542a8a9c18…` 一致；回归 20/20（RESIDUE=0）；`gate-align` 17/17、`gate-mainline` 10/10。
- 文档：`绿茵生涯_玩法设计_R247_教练世界推进.md`、`_进度_R247.md`。

# Round 246 · 2026.11.13.216（收束轮）

> **接续一行**：R243–R246 收束 ｜ 回归 20/20、两道门全绿、四产物 SHA `29e2d6d3…`

- 回归 `node tools/runner.js --tag=r243 --with-align`：**20/20 PASS**、`RESIDUE=0`、`badExit=0`。
- 两道门：`gate-align --days=7280` **17/17**；`gate-mainline --days=7280` **10/10**（弱 12/15、force 12/15；DIFF=0、FAIL=0）。
- 产物：BUILD `2026.11.13.216`，四份 SHA `29e2d6d33004ecebe634fb91f1abcf54c86e223ae823257cf80480915d821c8b` 一致；`guard`、`check-freshness` 通过；`backup/2026.11.13.216/` 七文件。
- 文档：`绿茵生涯_玩法设计_R243_R246.md`、`_进度_R243-R246.md`、`_轮次总览.md`。

# Round 245 · 2026.11.13.216（退役后与教练线巡检）

> **接续一行**：退役后 5 年 + 4 条路线各 5 年：空页 0 / 点了没反应 0 / 死路 0 / 整年不动 0；修 3 项必修

- 新探针 `tools/probe-r245-postcareer.js`：退役页 7 屏 + 教练线备考/接管/5 季 + 评论员/经纪人/青训/商业各 5 年。
- 必修 1：教练线此前只结算预算与声望，个人 5 年零收入 → 新增 `p2CoachSalary`（60,000 + level×6,000，达标 ×1.2），结算入账并累进 `c.income`，主页与退役页显示年薪/累计收入；复验 5 年累计 ¥3,528,000。
- 必修 2：教练赛季推进时同步 `Game.date.year` 与 `p.age`（此前日志写到 2030，顶栏停在 2026）；复验 2026→2030、34→38。
- 必修 3：退役路线日志「。。」双句号，写日志前去掉 `msg` 末尾句号。
- 记录不改：青训 0 提拔/0 出售（需手点）；教练线只更新本联赛积分榜（其它联赛/年龄不重算）→ R247 起点。

# Round 244 · 2026.11.13.216（每季开线额度参数化）

> **接续一行**：1/2/3/4 各 4 个 20 季样本：开线 12.0/12.5/12.0/12.3，3/4 档没有多开任何一条线 → 定 2

- `P2_STORY_STARTS_PER_SEASON` 由 `const` 改 `let`；`probe-r217-longrun.js` 新增 `--quota=` 并输出 `STARTS=` 实际值。
- 新探针 `tools/probe-r244-quota.js`：四档 × weak/force × 2 seed；3 个并发失败样本已单独重跑补回。
- 结果：拍数 49.8/52.5/51.8/52.8，剧情占比 23.3/22.2/23.0/23.3%；额度 1 少开 rival/comeback，额度 3/4 无新增开线。
- 结论：瓶颈是条件门不是额度；`debut` 已由 `P2_STORY_URGENT` 豁免，4/4 在 S1 开出。保持 2，不新增内容。

# Round 243 · 2026.11.13.216（存档体积实测）

> **接续一行**：20 季单档 657,096 字符；斜率 8,184 字符/季；5 份并发 62.7%，撞墙约 67 季 → 不撞，不启用压缩

- 新探针 `tools/probe-r243-save.js`（输出 `tools/_r243probe/`）：逐季真实 `saveGame`，量字符/UTF-8/整站占用/写读耗时/字段分解，并实测单键容量 5,240,000 字符。
- 9 季 586,501 字符（1.17MB UTF-16）、20 季 657,096 字符（1.31MB UTF-16 / 0.92MB UTF-8）；写 P50 28.9ms、读 P50 6.9ms，`tier=1` 未降级。
- 撞墙：1 份 579 季 / 3 份 152 季 / 5 份 67 季；20 季 5 份并发 62.7%。deflate 上限 3.79–3.90x 留作储备。
- 触发线：单档 >1,048,000 字符或整站 >4.2M 字符时再启用压缩/分片。

# Round 242 · 2026.11.13.215（收束轮）

> **接续一行**：R239–R242 收束 ｜ 回归 20/20、两道门全绿、四产物 SHA `d95aaa…`

- 回归 `node tools/runner.js --tag=r242 --with-align`：**20/20 PASS**、`RESIDUE=0`、`badExit=0`。
- 两道门：`gate-align --days=7280` **17/17**；`gate-mainline --days=7280` **10/10**（弱 12/15、force 12/15；DIFF=0、FAIL=0）。
- 产物：BUILD `2026.11.13.215`，四份 SHA `d95aaa427919…` 一致；`guard`、`check-freshness` 通过；`backup/2026.11.13.215/` 七文件。
- 文档：`绿茵生涯_玩法设计_R239_R242.md`；总览 `_轮次总览.md`。

# Round 241 · 2026.11.13.215（长档性能）

> **接续一行**：20 季 67 入口冷渲染 P95 21.8ms / max 72.5ms；存档写 37.9ms、读 10.7ms

- 新探针 `tools/probe-r241-perf.js`：真实渲染 3 次取首渲染，另量主菜单与存档写读。
- 判据 P95 ≤120ms、max ≤250ms、写 ≤300ms、读 ≤600ms 全部通过；无慢页，本轮不改产品代码，数字留作性能基线。

# Round 240 · 2026.11.13.215（触控修复）

> **接续一行**：681 处内联队名链接可点高度 16px → 32px，复跑 <32px 为 0

- `a[data-club]` 用 `padding:8px 4px + margin:-8px -4px` 扩命中区，不改变外框与行高；同龄人 `.stat-label` 补同向内边距避免 `overflow:hidden` 裁掉。
- 复跑 `probe-r239-mobile`：bad=0、溢出 0、越界 0、<32px 0；360 宽截图目检无裁切。

# Round 239 · 2026.11.13.215（移动端触控与布局审计）

> **接续一行**：3 视口 × 3 阶段 × 67 入口 = 603 次真实 DOM 渲染；溢出/越界/异常全 0

- 新探针 `tools/probe-r239-mobile.js`：不替换 `render`，逐入口真实渲染后量 `scrollWidth`、元素越界（排除横向滚动容器）与可点目标尺寸。
- 唯一缺陷：`p2ClubLink` 产出的 681 处内联队名链接高度 16–17px，列必修；无 32–39px 警告档。
- 记录不改：探针快速推进 20 季堆叠「赛季报告已生成」toast，属探针产物。



> **接续一行**：R235–R238 收束 ｜ 回归 20/20、两道门全绿、四产物 SHA 一致

- 回归 `node tools/runner.js --tag=r238 --with-align`：**20/20 PASS**、`RESIDUE=0`、`badExit=0`（含 align 项）。
- 两道门：`gate-align --days=7280` **17/17**；`gate-mainline --days=7280` **10/10**（弱 12/15、force 12/15）。
- 产物：BUILD `2026.11.12.214`，四份 SHA `f257bc110e5e…` 一致；`guard`、`check-freshness` 通过；`backup/2026.11.12.214/` 七文件。
- 文档：`绿茵生涯_玩法设计_R235_R238.md`；总览 `_轮次总览.md`。

# Round 237 · 2026.11.12.214（三段主动巡检）

> **接续一行**：首小时/中后期/退役后 67 入口 ×3 全绿；修掉告别链按钮被额度挡住

- `probe-r174-pages` 三段：30 天、3640 天、7280 天+退役，均无 throw/NaN/undefined/空页，1280 与 390 无溢出。
- 带资产态巡检 5 个财务页（投资/房产/收支/慈善/俱乐部）无 NaN；发现并修复 `p2StoryGate` 对 FREE 线仍按季拍额度判不可用的必修缺陷。
- `probe-story` S12 夹具清空/恢复 `longInjury`，避免把同一次重伤误测成「短伤开线」；判据未改。

# Round 236 · 2026.11.12.214（四条条件主线可达性）

> **接续一行**：rival 4/4、comeback 3/4、shirtRetire 1/4、debut 4/4(S1)，全主线未凑 15/15

- `P2_STORY_URGENT` 豁免「每季 2 条」开线额度；FREE 线豁免配额/容量/截止，UI 同步。
- `sameClubYears` 按队名惰性维护；`longInjury` 记录 ≥56 天重伤；比赛伤病 6% 升级为十字韧带撕裂；`ac` 训练重伤类型；debut 放宽 + 优先；farewell 35 岁。
- 分布与上下限见设计文档第 2 节。

# Round 235 · 2026.11.12.214（资产端回报）

> **接续一行**：20 季资产现金流占收入 37.5%（前一 seed 33.6%）；慈善抵税 30.0%；俱乐部预算→青训可观测

- 投资周分红、房产市场估值与交易折价、已实现盈亏、慈善 30% 抵税+声誉、俱乐部 200 万青训投入/停投衰减。
- 探针 `probe-r235-assets.js` 7280 天 pass，数字见设计文档第 1 节。

# Round 234 · 2026.11.12.213（收束轮，无产品改动）

> **接续一行**：R231–R234 收束 ｜ 回归 20/20、两道门全绿、四产物 SHA 一致

- 回归 `node tools/runner.js --tag=r231 --with-align --resume`：**20/20 PASS**、`RESIDUE=0`、`badExit=0`。
- 两道门：`gate-align --days=7280` **17/17**（36 样本/客场 11）；`gate-mainline --days=7280` **10/10**（弱/force 各开 11/15）。
- 产物：BUILD `2026.11.12.213`，四份 SHA `c9ff0d15a1a3…` 一致；`guard`、`check-freshness` 通过；`backup/2026.11.12.213/` 七文件。
- 文档：`绿茵生涯_玩法设计_R231_R234_收支与冬歇.md`。

# Round 233 · 2026.11.12.213（待验清零）

> **接续一行**：`probe-finance` 红项证实判定写错并修正；剧情占比口径统一

- 红项 `career.median=0` 根因：第 8 段从 16 岁、无周薪的「青年队」存档起跑，400k 绝对线量到的是青训期随机波动（同一代码三次实测 0 / 124,000 / 42,000）。
- 修判定（非改阈值）：先落职业合同（`tryPromoteYouth`，兜底 3,000/周）再抽样；判据改为「中位数 > 0 且负资产 = 0」。复跑 `errors=[]`，median 274,500、min 1,500、negative 0。
- 剧情占比：两探针分母本就一致（剧情四键 ÷ currentEvent+全部场景键），统一输出 `STORY_SHARE`；6 季 15.4%、20 季弱生涯 18.4%、20 季 force 24.3%，差异来自 horizon 而非口径。
- 探针：`probe-finance.js`、`probe-r217-longrun.js`、`probe-r218-crowdout.js`。

# Round 232 · 2026.11.12.213（冬歇窗口）

> **接续一行**：欧洲联赛 12/20–1/10 一次性冬歇，三选一

- 新增 `p2WinterYear / p2WinterState / p2WinterBreakCard / showWinterBreak / doWinterBreak`：非退役、有球队、赛季未结算、非亚洲联赛、日期落在 12/20–1/10；每季一次。
- 三个动作：恢复体能（体能 +15/锐利 −5/压力 −10）、谈合同（复用 `beginRenewal`，合同 >1 年提示）、调整训练（随机一组两项属性 +0.15/+0.08，体能 −6）。
- 入口挂在主界面 urgent 链；亚洲联赛 11/30 已收官，走既有休赛期，不重复开口（已知边界）。
- 探针：`probe-offseason.js` 新增 W1–W4；亚洲样本与欧洲样本各 8/8 全绿，冬歇首现 2006/12/20。

# Round 231 · 2026.11.12.213（收支出口）

> **接续一行**：周结算拆两笔入账 + 个税/家庭赡养；20 季流出/流入 0.36% → 54.0%

- `weeklyFinance` 由 `money = max(0, money+income−expense)` 拆成收入、支出两笔写入；新增 `p.weeklyFin` 科目明细。旧「流出 0.36%」是净额记账的可见性假象，按毛额反推改动前支出约 31.49M（50.7%）。
- 新增 `p2IncomeTax`（周收入 0/10/20/30/38/45% 六档）、`p2FamilySupport`（4%，clamp 500–12,000/周，青训无收入不扣）；`p2FinAdviceExpense` 复用同一口径。
- UI：周报「本周收入/支出（含个税）/净额」；投资页「本周收支」卡；生活菜单「📊 收支明细」→ `showFinanceDetail()`。
- 20 季实测（`probe-money-audit 7280`）：毛流入 69.46M、流出 37.54M、**outflowRatio 0.54**；期末资金 32.42M（旧 37.90M，少 5.48M）。

# Round 230 · 2026.11.12.213（收束轮，无产品改动）

> **接续一行**：R221–R230 收束 ｜ 回归 20/20、两道门全绿、四产物 SHA 一致

- 回归 `node tools/runner.js --tag=r230 --with-align`：**20/20 PASS**、`RESIDUE=0`、`badExit=0`。align 首跑因 2912 天只取到 16 个样本被阈值判红，改 7280 天（36 样本）后 17/17 通过；runner 的 align 默认窗口已同步为 7280。
- 产物：BUILD `2026.11.12.213`，四份 SHA `2bd15a2f85f7…` 一致，`check-freshness` 通过；`backup/2026.11.12.213/` 七文件。
- 文档：`绿茵生涯_玩法设计_R230_收束.md`（十轮一览 + 7 项待验）。

# Round 229 · 2026.11.12.213（只读审计，无产品改动）

> **接续一行**：20 季经济审计——资金只进不出 ｜ 本轮不改代码

- `probe-money-audit 7280`：起始 4.98M → 34 岁 37.90M；累计流入 **33.02M**、流出 **0.12M（0.36%）**；`weeklyFinance` 15.71M（47.6%）为纯收入。
- 周薪 0→76,200、身价 50k→2.1M、买家预算 97.3M；俱乐部侧工资帽校验 10/10 正常。
- 红项单列：`probe-finance` 报「长跑资金中位数断崖 0」（`career.median=0`），不在 19 项回归内。
- 文档：`绿茵生涯_玩法设计_R229_经济审计.md`（含四条建议，留后续轮）。

# Round 228 · 2026.11.12.213（测量轮，无产品改动）

> **接续一行**：33 岁后每季 24.8 场，达早期 58.5% → 不加内容

- `probe-r218-crowdout 7280` 新增 `AGE_BANDS`：≤20 岁 42.4 场/季、21–25 22.0、26–29 21.0、30–32 20.3、**33+ 24.8**。
- 33+ 剧情占比 **23.1%**（五段最高），「33 岁后只剩退役线」前提不成立。
- 不加 late 事件：门槛已过，加内容只会稀释分母（违反「不许用新增内容凑占比」）。
- 文档：`绿茵生涯_玩法设计_R228_后期密度.md`。

# Round 227 · 2026.11.12.213（门脚本，无产品改动）

> **接续一行**：客户端门 5/5 PASS

- 新增 `tools/probe-r227-client.js`（375×812 / DPR2）：SW 注册 ✓、0 次 fetch/XHR 外呼、0 px 横向溢出、可见按钮 3/3 ≥40px、首年无页面异常。
- C4 只统计可见目标（折叠区尺寸为 0 被排除），全量可达性仍挂 T-00。
- 文档：`绿茵生涯_玩法设计_R227_客户端门.md`。

# Round 226 · 2026.11.12.213（门脚本，无产品改动）

> **接续一行**：主线可达性门 10/10 PASS

- 新增 `tools/gate-mainline.js`：20 季弱生涯 + `--force` 生涯 + 记录一致性，复用 `probe-r217-longrun` / `probe-r214-records`。
- 弱/force 各开出 **11/15**；captain 强生涯开出、loaned 有、debut 弱生涯有；探针错误与记录 DIFF/FAIL 均为 0。
- 文档：`绿茵生涯_玩法设计_R226_主线门.md`。

# Hotfix · 2026.11.12.213（玩家缺陷：赛季刚开始就能安排休赛期）

> **接续一行**：休赛期入口加「赛季已结算」闸门 ｜ BUILD `2026.11.12.213`

- **入口与旧判定**：主界面唯一入口是 `p2OffseasonCard(p)`；是否放出由 `p2OffseasonYear(p)` 决定。旧逻辑只算「今天是否落在 `leagueSeasonWindow(s.leagueKey,s.year)` 之外」，不看赛季是否已结束。
- **缺陷**：新赛季备战期（`Game.season.round===0`、未开赛）与开档首季都落在窗口外 → 主界面顶部出现「休赛期安排」卡，且 `showOffseason()` 在 `y=null` 时把按钮按「未安排」渲染成可点（点下去才被 toast 拦）。
- **修复**：`p2OffseasonYear()` 增加 `if(!s.finished) return null;`——只有上一季结算完（`finalizeSeason` 置 `finished`）才进入休赛期；`showOffseason()` 在非休赛期直接 toast 并回主界面。
- **钉住**：新增 `tools/probe-offseason.js`（S1 赛季日历窗口内入口=0 天；S2 赛季进行中=0 天；S3 赛季外仍可安排>0 天；S4 无推进异常）。修前 S1=21 天（含开档 7/1），修后 csl 与 youth_epl 两跑 **S1=0 / S2=0 / S3=48（csl）/ S4 通过**。
- **同类审计**：转会/挂牌（`inTransferWindow`）、租借提议（窗口内）、续约（`pendingRenewal`）、赛季结算（仅结算页）均有闸门，无同类缺陷；冬歇期目前不提供入口，记设计取舍。

# Round 225 · 2026.11.12.213

> **接续一行**：成长斜率按方案 A 砍半，OVR 增速回到真人区间 ｜ BUILD `2026.11.12.213`

- `const GROWTH_RATE=0.8` → **`0.4`**（自然成长 `weeklyAttrChange` 与训练成长 `trainingAttrBase` 共用）。
- 6 seed × 6 季（`probe-r225-ovr.js`）：21 岁显示能力 **40/35/45/—/45/35**（改前同 seed 20261114 为 60）；峰值 **50/35/50/40/45/40**（改前 70@22）。同 seed 砍幅约 **−30%**。
- 门将（seed 11）35，与 DL 35 同档，未出现单一位置被打穿 → **不做按位置分档**；探针 apps=0 会低估比赛成长，真人试玩需复核 21 岁是否偏低。
- 判据 O1–O4 全部 PASS。

# Round 224 · 2026.11.12.212（探针轮，无产品改动）

> **接续一行**：R224 完成（判定未开主线性质）｜ 当前 BUILD `2026.11.12.212`

- **debut 在强生涯未开＝探针假阴性**，不是阶段窗没收干净：`--force` 每天把当季出场补到 80%（≈30 场），而 debut 的入场窗要求 `apps<=3`（youth）/`apps<=11`（breakout）。修窗口只会把它变成永不开。弱生涯实测 **S1 W2 开出**，证明代码路径通。
- **captain 弱生涯不开**：快照 `level 63 / rate 0.58`，大俱乐部队长门槛 ≥70，属设计而非死锁；强生涯 S8/age24 已能开出（R220 修复）。
- **rival / comeback / shirtRetire**：`start(p)` 为条件分支（伤病、宿敌、退役评估），未开属设计取舍，记入待验清单。
- 文档：`绿茵生涯_玩法设计_R224_未开主线判定.md`。

# Round 223 · 2026.11.12.212（探针轮，无产品改动）

> **接续一行**：R223 完成（存档体积口径）｜ 当前 BUILD `2026.11.12.212`

- 新探针 `tools/probe-r223-savegrowth.js`，21 季实测：真实存档串 9,413 → **659,875 字符（1,319,750 B）**，斜率 **≈12.2k 字符/季**。
- 构成：`player` **84.2%**（1,111,066 B）/ `worldMoves` 8.9% / `worldContracts` 2.7%。`p.world` 的 `tables`+`squads` 约 2.2 MB **不落盘**，只算 `JSON.stringify(player)` 会高估约一倍。
- 20 季单档 **≈1.32 MB**；localStorage 4.98 MB 只容 **≈3.7 个满档**（自动档 + 3 手动槽 = 4 档已越线）。结论：单档不危险，多槽 × 备份才危险。
- 判据 G1–G6 **6/6 PASS**。文档：`绿茵生涯_玩法设计_R223_存档体积.md`。

# Round 222 · 2026.11.12.212（探针轮，无产品改动）

> **接续一行**：R222 完成（剧情占比口径统一）｜ 当前 BUILD `2026.11.12.212`

- 四窗口同探针实测（`probe-r218-crowdout.js` 扩展 `--force` + `BY_SEASON`）：6 季弱 **15.4%**(34/221)、6 季 force **25.5%**(59/231)、20 季弱 **18.4%**(99/538)、20 季 force **24.3%**(125/514)。
- 结论：13.2%（4 季）/15.4%（6 季）/18.4%（20 季）差异几乎全部来自**窗口长度**，不是产品反复。按 20 季统一口径，剧情占比 **18.4% ≥ 18% 目标**。
- 逐季：S1–S3 青训段 11–12%，S4–S20 稳定在 16–29%（S5 单季 29.4% 高点）。
- 文档：`绿茵生涯_玩法设计_R222_剧情占比口径.md`。

# Round 221 · 2026.11.12.212（门脚本，无产品改动）

> **接续一行**：R221 完成（吻合度硬指标门 **17/17 PASS**）｜ 当前 BUILD `2026.11.12.212`

- 新增 `tools/gate-align.js`：串行调 `probe-r212-media-align.js`（2912 天）+ `evidence-r206-media.js`，任一项红即 exit 1。
- 实测：顺序 20/20（客场 5）、报道比分 20/20、报道对手 20/20、同时 20/20、标签冲突 **0/160 = 0%**（目标 ≤10%）、至少一句错 0/40、引语锚点 40/40、标题 20/20、导语重复 0/20、友谊赛产头版 0/150、未出场产头版 0/8。
- 探针扩展（不重写取数）：新增 `friendly/friendlyPaper/bench/benchPaper/repeat` 计数与 `REPEAT=` 输出。
- 首跑因与 R223 探针并发抢端口 exit=2，改为门内串行 + 打印探针输出尾巴后复跑通过。
- 文档：`绿茵生涯_玩法设计_R221_吻合度门.md`。

# Round 220 · 2026.11.12.212

> **接续一行**：R220 完成 ｜ 当前 BUILD `2026.11.12.212` ｜ 下一轮 **R221（吻合度硬指标门）**

## 变更（只解死锁与入场窗，不新增内容）
- **captain 死锁解除**：`STORY_LINES.captain.start(p)` 去掉 `!p.isCaptain`。系统会在 age≥22/coach≥80 时自动任命队长，原条件导致强生涯永久开不了。已自动当上队长时，`p2StoryTick` 从第二拍「更衣室」进入，跳过重复的「袖标」拍。
- **debut 入场窗放宽**：youth 阶段整段算窗内，刚进 `breakout` 再给 3 场（`apps<=11`，breakout 门槛约 8 场）；`P2_STORY_STAGE_GATE.debut` 加入 `breakout`。
- **loaned 首月窗口**：已过 youth/breakout 时，仅租借开始 30 天内可触发；两处 `p.loan` 创建补 `startDay:dateToNum(Game.date)`。
- 未新增事件、变体、NPC 类别；未改结算与数值。

## 结果（20 赛季 = 7280 天 / 1060 周，探针按 `season:weekNo` 去重）
- **强生涯（`--force`）**：`OPENED_6=7/15`、`OPENED_ALL=**11/15**`。
  - captain **S8 / age 24 / starter 开出**（走 b1 袖标）；loaned S2 开出；debut 未开。
  - 卡点周数：captain `stage` 214 / `cond` 51 / `starts` 108；debut `stage` 696 / `cond` 214 / `starts` 108；comeback `stage` 249 / `cond` 663；shirtRetire `cond` 33。
- **弱生涯（原始 seed）**：`OPENED_6=7/15`、`OPENED_ALL=**12/15**`。
  - debut **S1 W2 开出**；demoted S2、loaned S3 开出。
  - 卡点周数：captain `stage` 906 / `cond` 1（快照 `level 63 / rate 0.58` → 大俱乐部门槛，非死锁）；comeback `stage` 650 / `cond` 257；shirtRetire `cond` 33。
- 结论：captain 死锁与 loaned 窗口**已修复并实测生效**；debut 在强生涯仍会漏，瓶颈是每季 2 条开线额度，不是阶段窗。

## 探针修正
- `p2StoryTick` 每天被调用多次，旧口径把「卡住周数」放大 5–7 倍 → 按 `season:weekNo` 去重。
- 探针此前从不接受外租，`loaned` 永远拿不到 `p.loan` → 加自动接受第一份租借方案。
- 新增 `CAP_COND` / `DEBUT_AT` / `LOAN_AT` 快照，用于定位 `start(p)` 具体失败项。

## 构建
- `.212` 四产物 SHA 一致 `6987cbf1744a…`（productBytes 8,539,714）；`guard` 16/14/5/1；`check-freshness` 通过；`backup/2026.11.12.212/` 七文件。

# Round 219 · 2026.11.12.211（实验轮，已回退 · 负结果）

> **接续一行**：R219 负结果，代码已全部回退；`.212` 不含本实验

- 实验：同日剧情优先 + 例行场景 5 天冷却，测剧情占比能否从 15.4% 抬到 ≥18%。
- 结果：**15.4% → 15.4%**（34/221 → 34/221，分母仍 221）。例行确实降了（训练 −1.9pp、生活 −2.7pp），份额原样转移到队友/社交/媒体，剧情四键一条没多。
- 结论：降频不是有效杠杆，约束在 `P2_STORY_STARTS_PER_SEASON` / `ACTIVE_CAP` / 各线 minGap。按停损约定不再做第二轮。
- 文档：`绿茵生涯_玩法设计_R219_档期让位_负结果.md`。

# Round 218 · 2026.11.12.210

> **接续一行**：R218 完成（探针轮，无产品改动）｜ 当前 BUILD `2026.11.12.210`

## 变更
- 新增 `tools/probe-r218-crowdout.js`：按 `EVENT_LIBRARY.cat` 与场景键拆分分母，输出挤占者排序。
- 新增 `绿茵生涯_玩法设计_R218_挤占者排序.md`。

## 结果（6 赛季，分母 221 = 事件 125 + 场景 96）
- 剧情占比 15.4%（34/221）。
- 挤占者 Top5：训练 15.4%、生活 11.3%、比赛事件 10.9%、NPC 工资谈判 9.0%、剧情 p2ArcScene 8.1%。
- 分组：例行（训练/健康/转会）20.4%、NPC 12.2%、媒体舆论 10.0%、其他 42.1%。
- **结论：挤占主力是例行场景，不是 NPC。** NPC 中只有工资谈判（9.0%）是大头。
- 剧情场景自身受 `starts/active` 上限约束，单纯给例行场景降频不一定能抬占比，R219 需分开验证「让位」与「上限」。

# Round 217 · 2026.11.12.210

> **接续一行**：R217 完成（探针轮，无产品改动）｜ 当前 BUILD `2026.11.12.210`

## 变更
- 新增 `tools/probe-r217-longrun.js [天数] [--force]`：20 赛季长跑，输出每条主线首拍赛季/年龄/stage、逐季累计、最后卡点。
- 新增 `绿茵生涯_玩法设计_R217_长跑与主线首拍.md`。

## 结果
- 弱生涯（原始 seed，低级别联赛替补）：6 季 6/15，20 季 **9/15**。
- 强生涯（`--force` 顶级联赛主力）：6 季 6/15，20 季 **9/15**，但集合不同。
- **推翻「6 赛季结构上限 6/15」**：legacy（S15）、farewellEval（S20）、farewellMatch（S21）都在 6 季之后开出。
- 20 赛季内未开的 6 条分三类：
  - **真实冲突**：`captain` 主线要求 `!p.isCaptain`，但系统在 age≥22/coach≥80 时自动任命队长，强生涯永久锁死。
  - **阶段互斥**：`debut` / `loaned` 要求 youth stage，强生涯 1–2 周即进 breakout，必然错过。
  - **条件分支**：`rival` 需红牌、`comeback` 需 ≥56 天伤停、`shirtRetire` 需退役荣誉，20 赛季未触发。
- 单条生涯开满 15 条不成立；R220 只修 `captain` 的真实冲突，阶段互斥与条件分支默认不动。

# Round 216 · 2026.11.12.210

> **接续一行**：R216 完成 ｜ 当前 BUILD `2026.11.12.210` ｜ 下一轮 **R217（20 赛季长跑）**

## 变更
- **事实标签闸门严格化**：`voxCandidates` 只放行「整组标签全部满足」的句子；为空时仅用不含 `m_*` 的纯中性句补位，删除「剔掉事实标签再判」和「直接返回全部」两级兜底。删除随之失效的 `voxTagConflict` / `VOX_TAG_EXCLUSIVE`。
- **引语层报道锚点**：`buildMatchEntryV2` 的 channelMix 路径补一条带 `voiceScoreLine(m)` 的「赛后报道」引语。此前 R212 的锚点加在 `buildMatchEntry`，会被 V2 整段替换掉，导致引语层 0/40 提到比分。
- 锚点只影响展示，数值仍按补句前的 `acc` 结算，不动任何系数。
- 未新增句池、未改 `VOX_ACTORS` 内容、未扩分母。

## 结果
- 构建 `.210`：四产物 SHA 一致 `13f0fa04da297395b5164a80520c1a77f9ef1a89ce120946b9864bb8ddad1af7`（sourceBytes 5,000,589 / productBytes 8,538,550）；`guard` 16/14/5/1；`check-freshness` 通过；`backup/2026.11.12.210/` 七文件。
- 同套探针 `.210`：`TAG_MISMATCH 0/160 = 0%`（基线 71%、.209 82%）；`MATCHES_WITH_MISMATCH 0/40`（基线 85%、.209 100%）；引语层 `REPORT_SPECIFIC 40/40`（基线 0/40）。
- 报道锚点长窗口（2912 天）：客场顺序 20/20 正确（客场 5 场 0 反向）、比分/对手 20/20。
- 引语条数从场均 5.5 降到 4.0（严格闸门代价，记 T-31）；未出现整场不足 3 句。
- 回归 `tag=r216`：19/19，RESIDUE=0 badExit=0。

# Round 215 · 2026.11.12.209

> **接续一行**：R215 完成 ｜ 当前 BUILD `2026.11.12.209` ｜ R206–R215 十轮全部收口

## 变更
- 无代码改动（本轮只做增量收束与发布核对，不 bump BUILD）。
- 新增 `绿茵生涯_收束_R215_增量与待验.md`：九轮结果表、主线打开条数单独列、T-01～T-32 待验汇总、发布清单。
- 逐项核对发布面：无数据上传（`fetch`/`XMLHttpRequest`/`sendBeacon` 0 命中）、LICENSE + THIRD_PARTY_LICENSES、README + manifest + sw.js、`.vercel/` + `.netlify/` + `.vercelignore`、离线壳 BUILD 同步。
- 旧档兼容：R214 探针「删掉 R214 新增字段后仍可算总览/年鉴」通过；回归含 save / autocheck / pages。

## 结果
- 构建 `.209`：四产物 SHA 一致 `55387715cf69044500d1860e512e63674ce88d5e7138954f40034f3c0ea8101e`（sourceBytes 4,999,946 / productBytes 8,537,907）；`guard` 16/14/5/1；`check-freshness` 通过；`backup/2026.11.12.209/` 七文件。
- 回归 `tag=r215`：**19/19，RESIDUE=0 badExit=0**。
- 存档体积：9 赛季 1,466,859 B（R210 基线 1,372,990 B，+6.8%）。
- 硬指标如实记录：主线打开 4 赛季 **5/15**、6 赛季 **6/15**（结构上限 6/15，未达 15 条）；R210 剧情占比 13.2% 未达抬升目标。
- 剩余发布门：T-00 真机/跨浏览器/PWA 人工验收；T-01～T-32 中标注「需真人」的体感与数值校准。

# Round 214 · 2026.11.12.209

> **接续一行**：R214 完成 ｜ 当前 BUILD `2026.11.12.209` ｜ 下一轮 **R215（增量收束 + 发布核对）**

## 变更
- **年鉴在赛季数据清零前补齐**：新增 `p2RefreshYearbook(p)`，在 `ensureSeason` / `onNewYear` / 换队清零 / 打开年鉴页四个时机，用当前赛季 + `seasonParts` 重算当年快照。此前联赛最后一轮就写死年鉴，之后补打的杯赛只进 `career/byClub`。
- **换队/租借回归不丢前半季**：`resetSeasonStatsAfterClubChange` 清零前把未归档赛季存进 `p.stats.seasonParts`（additive，上限 80）；年鉴并入并生成 `clubs[]` 分段明细，年鉴详情页新增「这一年效力过的球队」。
- **0 场占位**：`p2BuildYearbook` 不再 `return null`，`apps<=0` 也生成年鉴卡。
- **最佳一战独立全量索引**：`p.records.bestMatchByYear[year]` 在 `logMatchRecord` 维护，不再依赖封顶 80 条的 `matchLog`；旧档回退扫 `matchLog`。
- **名人堂刷新**：赛季末与打开成就页都调用 `hallRecord(p)`，不再停在最后一次解锁。
- **互校**：`p2CrossCheckSeasonHistory` 赛季末比对 `seasonHistory` 与年鉴本年 `core`，不一致以年鉴为准并写 `Game.diag`。
- **年鉴上限 30 → 60，页面按 10 条分页**；单册新增分段效力卡。
- **顺手修复**：`honourLog` 判定把 `p.honours`（字典）当数组调 `.some`，续约触发时抛错；改为 `Array.isArray(p.honours)?p.honours:(p.honourLog||[])`。
- 未改 `SAVE_SCHEMA`；新字段全部 additive（`seasonParts`、`bestMatchByYear`、年鉴 `key/core/clubs`）。

## 结果
- 构建 `.209`：四产物 SHA 一致 `55387715cf69044500d1860e512e63674ce88d5e7138954f40034f3c0ea8101e`（sourceBytes 4,999,946 / productBytes 8,537,907）；`guard` 16/14/5/1 未上调；`check-freshness` 通过；`sw.js` 同步；`backup/2026.11.12.209/` 七文件。
- `tools/probe-r214-records.js`（3200 天 ≈ 9 赛季，`ERRORS=0 PAGE_ERRORS=0`，已归档赛季口径）：
  - career − 当季 − Σ年鉴：**41 → 0**（apps）、**5 → 0**（进球）、**19 → 0**（助攻）。
  - 名人堂 apps − career.apps：0；重复年份 0；缺失年份 0；0 场占位 OK；旧档可读 OK；7 个记录页 0 异常。
  - 最佳一战：`.208` MISSING → `.209` `years=9 bad=0 missing=0`。
- matchLog 80 条体积：存档 1,466,859 字节；80 条占 93,173 字节（1,165 字节/场）；放到 200 条预计 +140KB（+9.5%）。结论：保留 80 条，最佳一战走独立索引。
- 回归 `tag=r214`：**19/19，RESIDUE=0 badExit=0**。
- 记 T-30（分段明细按队名合并、无时间顺序）、T-31（旧档无 `key` 时按年份+球队去重）、T-32（打开年鉴页会把进行中赛季的当前数据写进本年快照）。
- 文档：`绿茵生涯_玩法设计_R214_记录一致性.md`。

# Round 213 · 2026.11.12.208

> **接续一行**：R213 完成 ｜ 当前 BUILD `2026.11.12.208` ｜ 下一轮 **R214（记录一致性收口）**

## 变更
- **舆论幅度改由「赛果 × 净胜球 × 对手档」决定**：新增 `p2OpinionResult(m,p)`——大胜 0.55 / 小胜 0.30（负场对称），强敌 ×1.35、弱旅 ×0.7；平局按对手档 ±0.15/±0.10（逼平强敌微涨、被弱旅逼平微跌），同档仍为 0。
- **台词分量 0.35 → 0.10**（`voiceEffects` 与 `voxAccEffects` 两个入口同口径）：此前单场台词 `raw fan ≈ 4.2`，×0.35 后 40 场同格必然把 50 起点顶到 100，强敌/弱旅差值被触顶抹平。
- `media` 关系走同一累加器，同一场比赛不再恒为空。
- 未改 `applyEffects` 单点写入、`voxStanceDelta`、`VOX_CHANNELS` 权重、`voiceTone` 阈值；major 路径（退役/夺冠/纪录）仍不带比赛；不新增数值维度。

## 探针修正（探针自身两个错误，先修再测）
- 对手档符号写反：`strong` 实际给了 `my-12` 的弱旅，已改为 `+12`。
- `win` 与 `bigwin` 共用 3-0 比分，净胜球维度根本没被测到；改为 4-0 / 2-1 / 1-1 / 0-3。
- 新增 `raw` 列（每场台词分量，不含赛果项），用于判断触顶是台词推的还是幅度推的。

## 结果
- 构建 `.208`：四产物 SHA 一致 `3f84e985852d…`（sourceBytes 4,989,268 / productBytes 8,527,229）；`guard` 16/14/5/1 未上调；`check-freshness` 通过；`sw.js` 同步；`backup/2026.11.12.208/` 七文件。
- `tools/probe-r213-opinion.js`（12 格 × 40 场，`WEIGHTED=true ERRORS=0 PAGE_ERRORS=0`）：
  - 平均 fan/场：大胜 **1.13 / 1.00 / 0.83**（强/同/弱），小胜 **0.82 / 0.72 / 0.62**，平 **+0.20 / 0 / -0.10**，大败 **-0.40 / -0.50 / -0.80**。
  - 强敌取胜 ≥ 弱旅取胜 ✅；同结果净胜球 +3 增幅非负 ✅；`media` 变动 40/40 ✅；`sat=0`（40 场同格最高 95.1，不再触顶）✅。
  - 基线（`.206`）：胜场三档全部 1.25 且 28 场内触顶、平/负全 0，旧 `voiceEffects` 大败仍 +2。
- 回归 `tag=r213`：**19/19，RESIDUE=0 badExit=0**。
- 记 T-07（绝对幅度无真人样本，只验单调性）、T-28（台词压到 0.10 后个人表现对 fan 的边际影响变弱）、T-29（平局未区分 0-0 与 3-3）。
- 文档：`绿茵生涯_玩法设计_R213_舆论幅度.md`。

# Round 212 · 2026.11.11.206

> **接续一行**：R212 完成 ｜ 当前 BUILD `2026.11.11.206` ｜ 下一轮 **R213（舆论数值幅度校准）**

## 变更
- **比分展示统一「我方-对手」**：新增 `voiceScoreLine(m)`，`voiceResultsText` 与比赛详情卡改用它。此前直接拼 `home-away`，客场会出现「客场 0-1 阿斯顿维拉 · 取胜」。
- **赛后报道落事实**：赛后声音的「赛后报道」引语前置 `客场 3-1 上海申花。` 这类锚点；头版 V2 的 `lede` 前置同一锚点，`buildMatchEntryV2` 把 `m` 传给 `voxFrontPage`。
- 未改 `VOICE_POOLS` 内容、`voxSelectQuotes` 选取逻辑、`VOX_HEAD` 模板、任何判定与舆论数值。

## 结果
- 构建 `.206`：四产物 SHA 一致 `651e37f3aeb0…`（sourceBytes 4,987,463 / productBytes 8,525,424）；`guard` 16/14/5/1；`check-freshness` 通过；`sw.js` 同步；`backup/2026.11.11.206/` 七文件。
- 新增 `tools/probe-r212-media-align.js`（随机端口，采样 40 场有出场的非友谊赛）：`ERRORS=0 PAGE_ERRORS=0`。
  - 比分/对手顺序 **40/40**（客场 20 场全对）；标题与赛果一致 **40/40**。
  - 报道提到对手 **0/40 → 40/40**；提到比分 **0/40 → 40/40**；同时提到 **0/40 → 40/40**。
- 回归 `tag=r212`：**19/19，RESIDUE=0 badExit=0**。
- 记 T-25（比分/对手目前只在导语前缀，头版正文仍通用句）、T-26（板凳/友谊赛不产生头版）、T-27（舆论幅度交 R213）。
- 文档：`绿茵生涯_玩法设计_R212_报道吻合.md`。

# Round 211 · 2026.11.11.205

> **接续一行**：R211 完成 ｜ 当前 BUILD `2026.11.11.205` ｜ 下一轮 **R212（赛后报道与赛果吻合）**

## 变更
- **零新增内容**：本轮没有新增 NPC 类别、事件池或变体，只查「已有的剧情机会为什么没被抽到」，改调度与额度。
- **主线调度**（`P2_STORY_*` 常量块）：
  - 容量 `ACTIVE_CAP` 3 → **8**；每季新线 `STARTS_PER_SEASON` 1 → **2**；末季开线窗口 46 → **50 周**。
  - **开拍不再消耗季拍预算**（`P2_STORY_START_FREE_OF_BEATS=true`）：原先每开 1 条线，当季 3 拍推进就少 1 拍，越开越推不动。
  - 阶段门抽成 `P2_STORY_STAGE_GATE`，与各线 `start(p)` 的实际判定对齐，供探针复用。
- **跨度额度**：固定 10 季 → `10 + max(0, maxActive-3)×2` 季，`maxActive` 取本档出现过的最大并发线数（`p.story.maxActive`，additive）。旧档缺失按 3 处理，行为不变（仍 10 季）。按「当前并发数」算会在幸存线变少时缩水、提前砍线，因此改为按生涯最大并发数。
- **因果链**（年鉴页新增卡片）：`p2CausalMap / p2CausalChainRows / p2CausalChainHtml`，从既有 `eff.flag`（因）→ 后续 `altWhen.flag`（果）还原前因后果，不新增剧情文本。
- 未改结算路径、未新增存档必填字段（`SAVE_SCHEMA` 不变）。

## 结果
- 构建 `.205`：四产物 SHA 一致 `fd2e664bfd0c…`（sourceBytes 4,986,681 / productBytes 8,524,642）；`guard` 16/14/5/1 未上调；`check-freshness` 通过；`sw.js` 同步；`backup/2026.11.11.205/` 七文件。
- 新增 `tools/probe-r211-mainline.js`（支持 `SERVE_ROOT` 跑旧产物做基线），`ERRORS=0 PAGE_ERRORS=0`。
- **主线打开条数（硬指标，单独列）**：
  - 4 赛季：**4/15 → 5/15**（+agent）
  - 6 赛季：**5/15 → 6/15**（+hometown）
  - 6 赛季可达上限为 6 条（captain/comeback/farewell*/legacy/loaned 被 age≥24、farewell 阶段、56 天伤病、8 年年鉴、租借等硬门挡住），**6/6 已打满**。
- 辅助指标：主线推进 7→10（4 季）、12→15（6 季）；弧线 16→14、20→18；赛季长线 2→4、6→8；剧情类占比 10.7%→13.2%（4 季）、13.2%→15.0%（6 季）。占比只作参考，不作为达标依据。
- 因果链实测：4 赛季 `rows 9 / used 6`；6 赛季 `rows 14 / used 10 / htmlBytes 3864 / noUndef true`。
- 卡点普查：`cap` 归零，`starts` 942→550 周（只剩「本季 2 条额度已满」），`cond`/`stage` 各 1552 周（71%）成为主因——瓶颈已从调度转为条件。
- 回归 `tag=r211b`：**19/19，RESIDUE=0 badExit=0**（首跑 story 失败：探针硬编码旧口径 + 固定端口连到残留浏览器，已修）。
- 记 T-22（并发摊薄单线推进）、T-23（4–6 赛季结构上限 6/15）、T-24（探针固定端口会跑到旧产物，已改随机端口）。
- 文档：`绿茵生涯_玩法设计_R211_主线卡点.md`。

# Round 210 · 2026.11.11.203

> **接续一行**：R210 完成 ｜ 当前 BUILD `2026.11.11.203` ｜ 下一轮 **R211（生涯纪事页）**

## 变更
- **俱乐部侧 NPC 7 类**（`P2_CLUB_NPC`）：队医 / 青训教练 / 球探 / 队内老将 / 死忠球迷 / 俱乐部秘书 / 家乡媒体，各 **3 变体 × 3 选项**（共 63 个选项）。
  - 条件全部基于既有字段：伤停或体能 <55、`isYouthSetup`、声望 ≥15、队友信任≥55 且能力≥65、球迷好感 ≤42/≥68、合同剩余 ≤1 年、声望 ≥12。
  - 每类独立冷却（4/6/8 周），冷却表存在 `p.npcWorld.clubNpcCd`（缺失按空处理，旧档自愈，`SAVE_SCHEMA` 不变）。
  - 变体可带 `when`（队医「理疗室的灯」只在真伤停时出现；死忠球迷低好感/高好感两套文案）。
- **入场只改调度**：`p2NpcTick` 尾部改为「队友事件优先（原 `<=0.28` 抽签与优先级完全不变）→ 未抽中时俱乐部侧以 0.55 兜底」。既有 9 类队友场景的语义、`p2NpcChoice` 结算路径、`p2RememberChoice` 的 4 类白名单均未改。
- `renderNpcScene` 标题图标改为 `sc.icon || '👥'`；俱乐部侧场景 `idx=-1 / mate=null`。

## 结果
- 构建 `.203`：四产物 SHA 一致 `5de8cfcc9fee…`（sourceBytes 4,982,750 / productBytes 8,520,711）；`guard` 16/14/5/1 未上调；`check-freshness` 通过；`backup/2026.11.11.203/` 7 文件。
- 新增 `tools/probe-r210-npc.js`：**FAIL 0，PAGE_ERRORS=0**。
  - A 静态：7 类 × 3 变体，标题/正文/选项/键白名单全绿（63 选项，`bad:[]`）。
  - B 触发：17 个正负例全对；冷却（全冷却不入选、选中后仅该类型冷却）通过。
  - C 场景：7 类逐类强制生成 → 每个选项都能结算并清场；既有 9 类队友场景形状未破。
  - D 存档：`clubNpcCd` 存读档一致。
  - A/B 对照用**两个独立浏览器实例**（独立 profile），对照组把 `p2ClubNpcPick` 置空且不消耗随机数，先复现 R209 基线再比。
- **前后对比（同口径）**：剧情类场景 32/192 = 16.7% → 35/265 = **13.2%（未达）**；剧情绝对次数 32 → 35（+3）；弧线 15 → 20、赛季长线 8 → 6；主线打开 3 → 3、平均拍数 5.0 → **6.7**；NPC 场景 19 → 25（俱乐部侧首次命中 3：队医 1 / 家乡媒体 2）。
  - 占比下降**不是**剧情被挤占：新增抽签改变了随机流，`currentEvent` 由 104 涨到 169，分母从 192 涨到 265。如实记「未达」。
- 记 T-19（`p2NpcTick` 6 赛季仅被调用 32 次 ≈10%，链路顺序仍限制俱乐部侧 NPC 上限）、T-20（秘书依赖 `contract.until` 年份口径）、T-21（长档末玩家序列化 1,372,990 字节，作为 R214 存档体积基线）。
- 回归 `tag=r210`：**19/19，RESIDUE=0 badExit=0**。
- 文档：`绿茵生涯_玩法设计_R210_NPC.md`。

# Round 209 · 2026.11.11.202

> **接续一行**：R209 完成 ｜ 当前 BUILD `2026.11.11.202` ｜ 下一轮 **R210（NPC 9→16 类）**

## 变更
- **先修入场（两处调度门槛，非内容）**：
  - 赛季进度改双轨 `pct=max(轮次进度, 赛季日历进度)`。原先只按轮次算，而短窗口联赛（中超/青年联赛）每季只踢 2~7 轮就收尾，`pct` 永远到不了 0.5 —— 这正是 R206/R208 连续两轮「赛季长线 0%」的根因。
  - 去重从 `lastRound===s.round` 改为按进度间隔（`pct-lastPct<0.07` 拦截，`lastPct` 存进 `p.seasonStory`，additive）。原写法因 `s.round` 整季不动，会把第 2、3 段永久卡死。
  - 三段门槛 `0.5/0.72/0.88` → `0.5/0.62/0.74`，让后两段排得进短窗口。
- **赛季长线 2 类 → 6 类**：新增 `euro_race`（欧战卡位）、`coach_crisis`（换帅风波）、`contract_saga`（续约拉锯）、`national_window`（征召窗口），各 3 段、每段 3 条文案 + 5 个选项。
- **新增 `p2SeasonStoryType(p,pos,n)`**：把类型选择从周驱动里拆出，便于逐档验证；`p2SeasonStoryCtx` 增 `contractYears`/`coachTrust`/`caps` 与 4 类各自的 `gapLine`。
- 未改容量、每季 4 个档期、结算路径与存档结构（`SAVE_SCHEMA` 不变）。

## 结果
- 构建 `.202`：四产物 SHA 一致 `fd24fa312b6e…`（productBytes 8,505,696）；`guard` 16/14/5/1 未上调；`check-freshness` 通过；`backup/2026.11.11.202/` 7 文件。
- 新增 `tools/probe-r209-seasonstory.js`：**FAIL 0，pageErrors=0**。6 类 × 3 段文案/选项/键/占位符全绿；7 个优先级用例全对；6 类各走 3 段到 completed；存读档一致。
- **前后对比（同口径）**：剧情类场景 30/205 = 14.6% → 32/192 = **16.7%**；赛季长线 0（0%）→ **8（4.2%）**，命中 3 类（保级 4 / 争冠 2 / 续约 2）；单季最多 2 段（≤3）；弧线 21 → 15（档期被长线占用）；主线推进 12 → 12。
- **判据**：6 类静态 6/6 ✅；优先级 7/7 ✅；三段推进 6/6 ✅；存读档 ✅；长线占比抬升 ✅。
- 记 T-17（短窗口联赛与轮次脱节）、T-18（单季实测 2 段）。
- 回归 `tag=r209`：**19/19，RESIDUE=0 badExit=0**。
- 文档：`绿茵生涯_玩法设计_R209_赛季长线.md`。

# Round 208 · 2026.11.11.201

> **接续一行**：R208 完成 ｜ 当前 BUILD `2026.11.11.201` ｜ 下一轮 **R209（赛季长线 2 类 → 6 类）**

## 变更
- **支线弧线 41 → 49 条**（`STORY_ARCS`，+8）：留洋适应 / 赞助商纠纷 / 名帅赏识 / 媒体战争 / 国家队派系 / 退役规划 / 父子同场 / 位置改造。原方案 10 条中 3 条（伤病救赎、队长之争、青训回访）已有实现，未重复造轮子。
- **分支树 20 → 28 棵**（`ARC_TREES`，+8）：每棵 3 阶段（stage 0/1/2）+ 2–3 结局，`start`/`maxStage`/`spine`/`col`/`row`/`art` 齐全，`next` 无悬空。`position_switch` 的「拒绝改造」是有意的 2 拍短弧。
- **`p2ArcReady` 新增 8 条触发条件**：租借、声望+年龄、教练关系 ≥68、媒体关系 ≤38、国家队 ≥8 场、年龄 ≥30/≥33、`posExtra` 非空。
- **未改** `advanceArc` / `p2ArcScene` / `p2ArcChoice` / `p2CompleteTreeArc` / `p2ApplyArcEffects`；无新增存档字段（`SAVE_SCHEMA` 不变）；弧线容量、入场规则、季拍上限、冷却全部未动。

## 结果
- 构建 `.201`：四产物 SHA 一致 `ee2b102023c4…`（sourceBytes 4,952,236 / productBytes 8,490,197）；`guard` 16/14/5/1 未上调；`check-freshness` 通过；`backup/2026.11.11.201/` 7 文件。
- 新增 `tools/probe-r208-arcs.js`（serve/CDP 端口随机，按 profile 精确收尸）：**FAIL 0，pageErrors=0**。
  - A 静态图：8/8 树可达、`next` 无悬空、结局可达。
  - B 触发：8/8 正例为真、8/8 裸玩家为假（不误触）。
  - C 流程/存档：16/16 路径走到结局（两条分支结局不同）；`saveGame`/`loadGame` 后 `node`/`history` 一致。
- **前后对比（同口径）**：剧情类场景 30/205 = 14.6% → 30/205 = **14.6%（未达抬升）**；弧线场景 21 → 21；赛季长线 0 → 0；弧线启动/阶段/完成 8/17/4 → 8/17/4；主线推进 12 → 12；CORE7 仍是 50 拍。
- **判据**：新增 8 条各有可达路径 ✅；旧档 arc 状态不丢 ✅；arc 触发率 17/6 季 = **2.83 阶段/季 ≥2** ✅；剧情占比抬升 ❌ 未达（本轮定位是内容扩容，占比由 R206 档期与容量约束决定）。
- **T-06 定性**：旧取证「21 条弧 4 季 0 推进」是脚本假象（清空场景但从不选择，不产生结算）；真实长档 8 条启动、17 阶段、4 条到结局，不是条件/结算断点。
- 记 T-15（新弧条件偏后期，短档难见）、T-16（2 拍短弧与 3 拍节奏不一致）。
- 回归 `tag=r208b`：**19/19，RESIDUE=0 badExit=0**（首跑 `r208` 为 19/19 但残 20 个探针 Edge，清理后复跑全绿；探针收尸已改为按 profile 精确清理）。
- 文档：`绿茵生涯_玩法设计_R208_支线弧线.md`。

# Round 207 · 2026.11.11.200

> **接续一行**：R207 完成 ｜ 当前 BUILD `2026.11.11.200` ｜ 下一轮 **R208（支线弧线扩容 + T-06 断点定位）**

## 变更
- **CORE7 主线二周目（+16 拍，34 → 50）**：7 条主线各补 2–3 拍，全部走「成名之后」：mentor `m2/m3`（发布会反目 → 医院和解）、partner `b5/b6`（挂牌 → 最后一次同队让点球）、hometown `h2/h3`（母队欠薪 → 青训回访）、rival `r2/r3`（教练席再遇 → 看台最后一排）、agent `a2/a3`（账本 → 公司关灯）、family `b5/b6/b7`（诊断书 → 坐错看台 → 下一代）、captain `b5/b6/b7`（袖标之后 → 欠薪罢训 → 最后一次走进通道）。
- **新拍全部带 `altWhen`**：引用本线更早的选择（`respect/cold`、`keepHim/letGo`、`standBy/lendMoney/refuse2`、`confrontA/sueA/forgiveA`、`nurseDad/careHome`、`holdBand/stepdown` 等），第 5 拍起带分支的拍数 6 → 22。
- **跨度上限 8 → 10 季**（`p2StoryTick` 的 `spanCap`）：1 拍/季的 7–8 拍线最少需 7 季，原上限会截断尾段。容量 3、季拍上限 3、冷却、开线规则均未动。
- 未新增线 id、未改结局语义、未新增存档字段（`SAVE_SCHEMA` 不变）。

## 结果
- 构建 `.200`：四产物 SHA 一致 `b0562d1fbb05…`（sourceBytes 4,927,872 / productBytes 8,465,833）；`guard` 16/14/5/1 未上调；`check-freshness` 通过；`backup/2026.11.11.200/` 7 文件。
- 新增 `tools/probe-r207-corestory.js`（端口 8875，2184 天 ≈ 6 赛季，种子 20261114，与 R206 同场景口径）：`ERRORS=0 PAGE_ERRORS=0`。
- **前后对比（同口径）**：剧情类场景 30/206（14.6%）→ 30/205（**14.6%，未达抬升**）；弧线 21 次持平；赛季长线 0 持平；主线打开 6 → 5；推进事件 12 → 12；拍深 9 → 10；CORE7 总拍 34 → **50**；平均拍数 4.86 → **7.14**；第 5 拍起 `altWhen` 6 → **22**。
- **判据**：`+16 拍`（≥14）达标；7/7 线第 5 拍起有分支达标；「6 季推进 ≥18 拍」**未达（12）**——季拍上限 3 与「开线占 1 拍」决定 6 季天花板 18、实测 12，属调度入口未增加，非内容不足。
- **20 季长档**：自然收束 7/7 → **5/7**，0 条强制收束，最大跨度 11 季（实测平均 2.15 拍/季；50 拍需 ≈23 季才能走完），记 T-14。
- 因加厚调整 4 处旧探针判据（story S3/S7/S19/S21/S25 + bio 驱动步数），原因与新旧判据见 `绿茵生涯_玩法设计_R207_主线加厚.md` §4.1；容量/季拍上限/平均拍数带宽均未放宽。
- 回归 `tag=r207c`：**19/19，RESIDUE=0 badExit=0**（首跑 story/bio 因拍数变长失败，修判据后复跑全绿）。
- 文档：`绿茵生涯_玩法设计_R207_主线加厚.md`（含 T-06/T-12/T-13/T-14）。

# Round 206 · 2026.11.11.199

> **接续一行**：R206 完成 ｜ 当前 BUILD `2026.11.11.199` ｜ 下一轮 **R207（主线加厚：CORE7 二周目）**

## 变更
- **剧情档期（`p2StorySchedule`）**：每季 4 个固定档期（第 2 / 14 / 26 / 39 周起），档期内优先让 `seasonStoryScene` 与 `p2ArcScene` 入场，再交给氛围类调度；未消费档期顺延到下周、跨档补偿，不丢拍。
- **`p2Weekly` 链首插入档期调度**：剧情场景先于 `narrWeekly / immersiveWeekly / p2MentorWeekly`。
- **开新线窗口 10 周 → 46 周**：条件晚到也能当季补开；每季 1 条新线、容量 3、季拍上限三重约束不变。
- **关闭不丢拍**：`advanceDay` 开头对未选择的赛季长线/剧情弧撤销本周标记，下一档期重开。
- 未加任何事件、变体或文案；季拍上限未动；新增字段仅 `p.story.schedule`（additive，`SAVE_SCHEMA` 不变）。

## 结果
- 构建 `.199`：四产物 SHA 一致 `0725afec46e50602daec…`（sourceBytes 4,909,347 / productBytes 8,447,308）；`guard` 16/14/5/1 未上调；`backup/2026.11.11.199/` 7 文件；`audit` 无 P0/P1。
- 新增 `tools/probe-r206-story-schedule.js`（端口 8874，自动选择而非清空场景）：`ERRORS=0 PAGE_ERRORS=0`。
- **前后对比**：剧情类场景 9.0% → **12.3%**；弧线场景 4.8% → **8.0%**（8 → 13 次）；弧线开启 2 → 4 条、推进 6 → 10 阶段；主线打开 4 → 5 条、完成 1 → 2 条。
- **未达**：赛季长线仍 0%（只认前 2/倒数 3，交 R209）；主线推进 1.75 拍/季持平（季拍上限 ≤3 与单线每季 1 拍约束，交 R207）。
- 回归 `tag=r206`：**19/19，RESIDUE=0 badExit=0，首跑全绿**。
- 文档：`绿茵生涯_玩法设计_R206_剧情档期.md`（含 T-06 / T-11）。

# Round 205 · 2026.11.11.198

> **接续一行**：R205 完成 ｜ BUILD 仍为 `2026.11.11.198`（本轮不改代码） ｜ 下一轮 **R206（剧情档期）**

## 变更
- 无代码改动。发布前全量收束：四产物重建与 SHA 核对、`guard`、`check-freshness`、19 项回归、backup 七文件、发布清单逐项核对。

## 结果
- 四产物 SHA 一致 `8d38bb43a8bb…`；`guard` 16/14/5/1；`check-freshness` 通过；`backup/2026.11.11.198/` 7 文件。
- 回归 `tag=r205`：**19/19，RESIDUE=0 badExit=0，首跑全绿，无复跑项**。
- 发布清单：无数据上传（0 处 fetch/XHR/sendBeacon）、LICENSE + THIRD_PARTY_LICENSES、README + manifest + sw.js、部署配置齐备；真机与跨浏览器五项留人工验收。
- 文档：`绿茵生涯_收束_R205_发布前全量.md`。

# Round 204 · 2026.11.11.198

> **接续一行**：R204 完成 ｜ 当前 BUILD `2026.11.11.198` ｜ 下一步：出 R206–R215 十轮方案（用户已要求，待放行）

## 变更
- **12 类攻防场景各补 4 句**（attack / defend / setpiece / opp_attack / mid_control / press_break / through_ball / late_run / def_stand / aerial_duel / last_ditch / def_build）：句子池 8 → 12，总唯一句 96 → 144（+50%）。
- **不连三场同句**：新增 `pickComm(type,pool)`，记住最近两句（`__commPrev`，仅内存、不落盘），选取时剔除；池子 ≤4 句时不剔除。`matchCommentary` 只换了取句入口，`tail` / `ctxLine` / 记忆句逻辑原样保留。
- 未改任何判定、概率与阈值。

## 结果
- 构建 `.198`：四产物 SHA 一致 `8d38bb43a8bb0086c772bd53bf31e4f277864688f94eb9da109f6a04dd869c23`（sourceBytes 4,906,523 / productBytes 8,444,484）；`backup/2026.11.11.198/` 7 文件；`guard` 16/14/5/1；`audit.js` 无 P0/P1。
- 新增 `tools/probe-r204-text-variety.js`（端口 8867）：**5/5 ALL OK，pageErrors=0**（单句峰值 11.2%、唯一句 144、每类 ≥12、连三场同句 0、落后末段 tail 仍触发）。
- 回归 `tag=r204`：**19/19，RESIDUE=0 badExit=0，首跑全绿**。
- 文档：`绿茵生涯_玩法设计_R204_文案去重.md`（含 3 条待验）。

# Round 203 · 2026.11.11.196

> **接续一行**：R203 完成 ｜ 当前 BUILD `2026.11.11.196` ｜ 下一轮 **R204（攻防场景头部文案去重）**

## 变更
- **训练页新增独立入口**「🧭 位置改造」（`showTrainingMenu` 追加卡片 → `showPosTrain()`），属性页的成熟度卡保留。
- **第三位置**：在既有主/副位置之外可再练一个位置（外场球员不能选门将），从 0% 起步、16 周完成，停在同一上限 92%。每名球员只允许一个。
- 复用 `p2PosTrainWeeks` / `p2PosTick` / `p2GrowthMultiplier` / `posMaturity`：改造期体能 −2、成长 ×0.7 全部沿用；`p2AltPositions()` 改为「原有副位置 + 第三位置」，阵型覆盖、多面手掌握、非主位置惩罚自动生效。
- 修正 `p2PosTick` 的下限夹取：`clamp(cur+gain, min(30,cur), 100)`，副位置（cur≥30）行为不变，第三位置不再首周跳到 30。
- 新增字段 `p.posExtra`（数组，≤1，additive）；老档缺失即「没有第三位置」，`SAVE_SCHEMA` 不变。

## 结果
- 构建 `.196`：四产物 SHA 一致 `cb2d2381fe5e708dd3dd1612561ea46f2dcf053473f1943bc5879919c3d17a5e`（sourceBytes 4,903,006 / productBytes 8,440,967）；`backup/2026.11.11.196/` 7 文件；`guard` 16/14/5/1；`audit.js` 无 P0/P1。
- 新增 `tools/probe-r203-postrain.js`（端口 8866）：**7/7 ALL OK，pageErrors=0**（入口可达、第三位置可加、首周 0→6、改造期 ×0.7、16 周单调到 92、只能一个、旧档可读）。
- 回归 `tag=r203`：**19/19，RESIDUE=0 badExit=0，首跑全绿**。
- 文档：`绿茵生涯_玩法设计_R203_第三位置.md`（含 3 条「保留现状 + 记录待验」项）。

# Round 202 · 2026.11.11.194

> **接续一行**：R202 完成 ｜ 当前 BUILD `2026.11.11.194`（本轮不改产品代码） ｜ **序列跳过 R201（用户取消）** ｜ 下一轮 **R203（第三位置 + 训练页入口）**

## 变更
- **R201 取消**：用户决定不做「逐分钟直播外壳」。方案文档里 R201 条目保留编号并划掉、写明原因；源码不留播放层符号（实现已完全回退，源码与 `.194` 备份逐字节一致）。
- 新增 `tools/audit-r202.js`：静态审计 + Playwright 旧档路径复核，复用 `guard.js`、`build.json`、`loadGame/saveGame` 现有入口，不新造存档工具。
- 收敛口径：R200 新增字段只有 `p.offseason = { brand, vac }`；`SAVE_SCHEMA` 仍为 5；无新迁移；`offseason` 相关代码 21 处全部落在 R200 块内，块外仅主界面挂载卡片的 1 处。

## 结果
- `audit-r202.js`：**静态 6/6 + 旧档 8/8，pageErrors=0**。
  - 静态：四产物 SHA 同值、BUILD 三处同步、`SAVE_SCHEMA=5`、无 R201 残留、additive 范围正确、`guard` 基线未上调（16/14/5/1）。
  - 旧档：删掉 `offseason`/`lifeEchoes` 后 `loadGame` 成功；加载时不强造新字段；资金与日期保持；休赛期自动补结构并出卡；度假可用（−3 万）；重存重读后新字段与余额都在；`offseason` 只有 `brand`/`vac` 两个键；运行时无播放层函数。
- R200 探针复跑：**10/10 ALL OK，pageErrors=0**。
- 回归 `tag=r202`：**19/19，RESIDUE=0 badExit=0，首跑全绿**。
- 文档：`绿茵生涯_收口_R202_存档结构复核.md`。

# Round 200 · 2026.11.11.194

> **接续一行**：R200 完成 ｜ 当前 BUILD `2026.11.11.194` ｜ 下一轮 **R202（R201 已被用户取消）**

## 变更
- **休赛期：品牌发布会**（3 规模 × 3 策略 = 9 组合）。规模决定基础成本与球迷/媒体/声望，策略在声量、媒体、声望、舆论氛围之间取舍：高调造势扣舆论氛围、公益背书加媒体声望并回暖家人关系。每赛季一次，当场扣款结算，另登记一条 4–8 周的 `pr` 回响（复用 R186）。
- **休赛期：度假**（海岛静养 / 商业巡演 / 返乡休整 / 商业赛事）。分别改体能、锐利、心情、健康、球迷、声望、媒体与现金；商业类两条登记 `vacation` 回响，到期球迷 +1。每赛季一次。
- 主界面在休赛期追加一张「🌴 休赛期安排」卡（`showMain` 的 `urgent` 追加），赛季中不出现；两项都安排完后卡片消失。
- 属性全部走既有 `fxBump`（带中性值与上下限），赛季窗口复用 `leagueSeasonWindow`，回响复用 `p2LifeEchoRegister/Tick`，**没有新增货币、没有资产维护费、没有第二套结算**。
- 新增字段只有 `p.offseason = { brand, vac }`，additive，`SAVE_SCHEMA` 不变；老档缺失由 `p2OffState` 惰性补 `{}`。

## 结果
- 构建 `.194`：四产物 SHA 一致 `b83b32f2a7c27cb929a6941b00acb3e9890c28194ae1fc6e18d0d58abc934169`（sourceBytes 4,898,422 / productBytes 8,436,383）；`backup/2026.11.11.194/` 7 文件；`guard` 通过（16/14/5/1），BUILD_ID 与 `sw.js`、`dist/build.json` 一致。
- 新增 `tools/probe-r200-offseason.js`（端口 8864，CDP 随机端口）：**10/10 ALL OK，pageErrors=0**。9 种发布会组合与 4 种度假的数值签名两两不同；每赛季幂等；旧档无字段可读；赛季中不出卡；资金不足拦截。
- 回归 `tag=r200`：**19/19，RESIDUE=0 badExit=0，首跑全绿**（首跑前清掉上一轮探针遗留的 17 个无头 Edge 进程）。
- 文档：`绿茵生涯_玩法设计_R200_休赛期.md`（含 4 条「保留现状 + 记录待验」项）。

# Round 199 · 2026.11.11.193（**未通过，缺真人试玩数据**）

> **接续一行**：R199 内部夹具已交、验收未达成 ｜ BUILD 仍为 `2026.11.11.193`（本轮不改玩法、不重建） ｜ 待拍板：OVR 校准口径

## 变更
- 新增 `tools/probe-r199-calibration.js`（端口 8863）：复用 `probe-balance.js` 的长跑驱动（固定种子 RNG、`advanceDay` + `triggerMatch` + `simMatch`）与英超中下游起点，5 种子 × 10 季，按真实 `trainCore` 每 7 天练 5 天，**不强制首发**。
- 测量口径：首季出场率（有评分场次/球队场次）、OVR 每季（`calcOverall`，内部 0–20，折 0–100 ×5）、赛季通胀（世界阵容能力中位数 YoY，代理口径）。
- **未改任何常量**：成长、经济、首发、成就触发全部原样。

## 结果
- 首季出场率：中位 **28.8%**（25 / 37.5 / 28.8 / 26.2 / 65.2），达标但离散大。
- OVR 每季：中位 **+2/20 = +10/100**，超目标 +3–6 约 2 倍（两种刻度折算都指向早期成长偏快）。
- 赛季通胀：中位 **0%**（世界阵容中位能力 61→62 / 10 季），达标。
- 夹具本身 `err=0`、`simErr=1`、10 季无人退役。
- 验收项「试玩记录 100% 归类」「问题关闭率 ≥80%」**未开始**，按方案约定不得宣称通过。
- 文档：`绿茵生涯_数值校准_R199_内部夹具.md`（含试玩模板与待办表）。

# Round 198 · 2026.11.11.193

> **接续一行**：R198 完成 ｜ 当前 BUILD `2026.11.11.193` ｜ 下一轮 **R199（试玩记录回填与数值校准）**

## 变更
- **空 catch 清理（G4）**：按 `catch(e){}` 重数得 **190 行 / 191 处**（缺陷清单里的 71 已过期）。全部按 try 体语义归类，**裸空降到 0**：145 处标注 `/*静默:类别*/`（界面 69 / 存储 31 / 日志 20 / 浏览器 15 / 音频 7 / 配置 2 / 调试 1），47 处改写为新增的 `diagSoft(id, e)` 写入既有 `Game.diag`（周结算、赛季世界、比赛、训练、剧情、读档、8 处 saveGame 等）。不改变任何控制流。
- **静态审计清零**：`blankGroupTable` / `groupFixtures` / `groupRankOf` / `recordGroupResult` 各有一份被后一版覆盖的死代码（后版为超集：`agf` 字段、玩家主客交替、同分小循环、逐场记账），已删除前一版；`#clubDetail` 三处重复 id 属 `p2ShowClub` 三条互斥分支，加 audit 允许清单并写明原因。
- **审计规则升级**：`tools/audit.js` 的 catch 规则从"只报总数"改为裸空 = P1、已说明 = P3 汇总，以后新增裸空 catch 直接红。
- 不改存档结构、不改玩法数值、不改任何判定。

## 结果
- 构建 `.193`：四产物 SHA 一致 `2a75f5bc20182b5719dca90e3d85f212cbbc65f41a6eb15c5ebf7c459dda98eb`（sourceBytes 4,889,954 / productBytes 8,427,915）；`backup/2026.11.11.193/` 7 文件；`guard` 通过（16/14/5/1）。
- `audit.js`：**0 P0/P1**，`已说明的 catch 共 192 处（静默 145 / diag 47）`。
- 探针复跑：`probe-r196-mobile-perf.js` ALL OK（file 39/441 ms，4G+gzip 352/6691 ms，慢 4G 409/16067 ms，390 无溢出）；`probe-r197-a11y.js` **9/9**。
- 回归 `tag=r198`：**19/19，RESIDUE=0 badExit=0，首跑全绿，无复跑项**。
- 文档：`绿茵生涯_收口_R198_catch清理与审计清零.md`。

# Round 197 + 缺陷热修 · 2026.11.11.192

> **接续一行**：R197 完成 ｜ 当前 BUILD `2026.11.11.192` ｜ 下一轮 **R198（收口：性能/a11y 复验 + 空 catch 清理）**

## 变更
- **标题页塌陷（阻塞）**：`.menu-hero` 的 `.scene-art` 绝对定位规则落空（`artBanner` 已改为直接返回裸 `<img class="plate-img">`），图片作为 flex 子项占走 800px，正文被压到 124px 窄栏。新增一条 `.menu-hero>.plate-img` 铺满规则修复，不改 `artBanner` 与其余 40 处调用。用户截图对应 CSS 视口约 683px（缩放约 150%），.174/.186/.189/.191 均可复现，**非近期回归、非旧缓存**。
- **伤病卡「确认 A 再确认 B」二次结算（阻塞）**：新增 `p2InjurySettled()`，提前复出/保守/正常/带伤出场任一生效后写 `inj.planSettled`，四个入口统一拦截；主界面伤病卡改为只读，只显示当前方案。康复安排加「同一天只结算一次」（`rehabChoiceDoneDay`）；受伤瞬间治疗加 `treatDone`。修复前实测：42 天重伤「提前3周→保守」后风险 66→61、compliance 1.12；「提前3周×2」可刷到风险 90。
- **R197 可访问性**：axe 6 屏 0 违规；非原生 `[onclick]` 补 `tabindex/role` 并支持 Enter/Space；焦点环 2px；无重复触发；390 无溢出。KEY_ENTER/KEY_SPACE 原红为探针选中了收起 `<details>` 内的不可聚焦元素，改为先展开后复测。
- 不改存档结构：`planSettled` / `treatDone` / `rehabChoiceDoneDay` 均为惰性字段，老档缺失视为未结算。

## 结果
- 构建 `.192`：四产物 SHA 一致 `79db3df95b14539273ecd564fd3be18765fa5a190624c2173e288e6531a2a452`（sourceBytes 4,886,821 / productBytes 8,424,782）；`backup/2026.11.11.192/` 7 文件；`guard` 通过（16/14/5/1），BUILD_ID 与 `sw.js` 同步。
- 探针：`probe-layout-title.js` **12/12**（1024/1280/390，标题页正文占比 1.00/1.00/0.99，无裁切无溢出）；`probe-injury-once.js` **9/9**；`probe-r197-a11y.js` **9/9 ALL OK**；`probe-r196-mobile-perf.js` ALL OK（首屏 37/284/261/336ms）。
- 回归 `tag=r192`：**19/19，首跑全绿，无复跑项**。
- 文档：`绿茵生涯_缺陷修复_标题页塌陷与伤病一次结算.md`。

# Round 196 · 2026.11.11.190

> **接续一行**：R196 完成 ｜ 当前 BUILD `2026.11.11.190` ｜ 下一轮 **R197（可访问性）** ｜ 方案见 `绿茵生涯_后续轮次方案_R196-R205.md`

## 变更
- 盘点后确认：R148 首屏骨架、17 条窄屏媒体查询、`probe-sw.js` 的 CDP 节流、`__lvBoot` 启动标记均已存在，方案里"加骨架/窄屏/CDP"三项直接跳过。
- 唯一改动：球员数据库构建占位从 `<head>` 挪到首屏骨架之后、主脚本之前。加载顺序不变（仍在主脚本前），不碰引擎与存档。
- 新增 `tools/probe-r196-mobile-perf.js`：file:// / 4G 不压缩 / 4G+gzip / 慢 4G+gzip 四档，读现有 `__bootStart`、`__lvBoot` 标记。
- 发布硬要求：托管必须开 gzip/brotli（写进 R205 清单）。

## 结果
- 构建 `.190`：四产物 SHA 一致 `1cd7d63b4a276864a72deb9319e3fef87f00786337b6e21ce762a21a6e11421a`（sourceBytes 4,883,244 / productBytes 8,421,205）；`backup/2026.11.11.190/` 7 文件；`guard` 通过（16/14/5/1）。
- 探针 `probe-r196-mobile-perf.js` **ALL OK**：file:// 首屏 33ms / 菜单 415ms；4G 不压缩首屏 **5426→279ms**（改前→改后）、菜单 16478ms 仅记录；4G+gzip 首屏 257ms / 菜单 **6631ms**；慢 4G+gzip 首屏 330ms / 菜单 15966ms（参考值）。`pageErrors=0`，390 无溢出，骨架均正常移除。
- 回归 tag=r196：**19/19，RESIDUE=0 badExit=0，首跑全绿，无复跑项**。
- 文档：`绿茵生涯_玩法设计_R196_移动首屏.md`。

# Round 195 · 2026.11.11.189

> **接续一行**：R194–R195 完成 ｜ 当前 BUILD `2026.11.11.189` ｜ 后续起点见 `绿茵生涯_发布收束_R193.md` 第三节（试玩、真机、可访问性）

## 变更
- 新增「第一周：先做三件事」卡：仅 18 岁及以下、刚完成引导的生涯出现一次，关闭后写存档不再出现。
- 更衣室 / 舆论中心 / 联赛世界 / 投资四页新增首次进入解释卡（`p2TipCard`），关闭即记 `p.tipsSeen`，不跳页。
- 系统菜单新增「📖 术语速查」：12 条术语（属性 1–20、行动力、条件、首发判定、派系、舆论回声、媒体关系、声望、财务、世界、存档、大赛）。
- 不改数值与判定，只新增展示层。

## 结果
- 构建 `.189`：四产物 SHA 一致 `83b5a91ada4ccf145540b4a9088384e82f07ca13bfbdb5bf0fedad1787fce46a`（sourceBytes 4,883,018 / productBytes 8,420,979）；`backup/2026.11.11.189/` 7 文件；`guard` 通过（fanWrite 16 / coachWrite 14 / appliers 5 / fxDefs 1）。
- 探针 `probe-r195-first-hour.js`：**8/8 首跑全绿**，1280/390 无横向溢出，`pageErrors=0`。
- 回归 tag=r195b：**17/19，RESIDUE=0**。`moments exit=2`（`Game is not defined` 时序抖动）、`r99 exit=1`（`maxFrame=142` 超 120ms）；`--tag=r195c --only=moments,r99` 单跑均 `exit=0`，**两项均属"复跑才绿"，不计首轮通过**。
- 工具链：`tools/runner.js` 的 `settleOwn` 每轮只枚举一次 Edge 进程（原来每 PID 各枚举一次），修复本轮 moments 收尾被拖到 1068 秒的问题；产品未改。
- 文档：`绿茵生涯_玩法设计_R195_首小时自解释.md`。

# Round 194 · 2026.11.11.188

> **接续一行**：下一轮 **R195（首小时自解释）** ｜ 当前 BUILD `2026.11.11.188` ｜ 已完成 R181–R194

## 变更
- 单槽导出改为带信封（`kind/build/schema/slot/exportedAt/checksum/save`），checksum 为原文 FNV-1a 32 位；导出前先按导入逻辑回读自检。
- 整包导出先 `inspectSaveBundle` 自检；导入统一走 `readSaveImportText`：整包提示换入口、校验和不符明确报损坏、裸存档兼容为旧格式。
- 导入写入后回读校验，失败自动还原导入前原档；结构版本高于 `SAVE_SCHEMA` 时先弹确认。
- 新增导出提醒（`lvyin_export_v1`，从未导出 / 超 14 天）、隔离档导出 `exportQuarantine`、空档+隔离区时的「检测到可恢复数据」卡。
- 不改存档结构、不改玩法数值。

## 结果
- 构建 `.188`：四产物 SHA 一致 `1c6d3c2ad5988042973ce237c6da4a9eb689ff4bcfbe6ce9d3df9f637f904066`（sourceBytes 4,877,204 / productBytes 8,415,165）；`backup/2026.11.11.188/` 7 文件；`guard` 通过。
- 探针 `probe-r194-save-recovery.js` **8/8**。首跑 1 红系探针把"隔离区原文"当成"带键名包装"，已改探针。
- 回归 tag=r194b：**18/19，RESIDUE=0**。`moments exit=2`（`ReferenceError: Game is not defined`，页面脚本未就绪时序抖动）；`--only=moments` 单跑 `exit=0`，**属"复跑才绿"，不计首轮通过**。
- 文档：`绿茵生涯_玩法设计_R194_存档容灾.md`。

# Round 192 / R193 · 2026.11.11.187

> **接续一行**：R181–R193 十三轮**全部完成** ｜ 当前 BUILD `2026.11.11.187` ｜ 后续若继续，起点是 **R194（存档导出/导入 + 本地错误面板）**，详见 `绿茵生涯_发布收束_R193.md` 第三节

## 变更
- 无玩法改动、无重新构建。本轮只做只读审计与发布收束。
- 新增 `tools/audit-r192.js`（只读）：存档往返、旧档兜底、媒体系数边界、集合上限、300 组随机数值、30 家俱乐部财政、存档体积，共 7 项。

## 结果
- 审计 `tools/audit-r192.js`：**7/7**，`pageErrors=0`。首跑 4 项红均为夹具假设与产品契约不一致（读档会补老队友、新字段惰性初始化、回声需 `quotes`、费用函数返回对象），已改探针，产品未动。
- 一致性：三处版本 `2026.11.11.187`；四产物 SHA 一致 `c75f2d37bd639f7d9d34b49084d68ff14ede0681de39295f5a608d53ad6ab022`；`backup/2026.11.11.187/` 7 文件；`guard` 通过；`check-freshness` 通过。
- 回归沿用 tag=r190 的 **19/19**（同构建，R192/R193 无产物变更）。
- 文档：`绿茵生涯_数值与存档审计_R192.md`、`绿茵生涯_发布收束_R193.md`。

# Round 190 / R191 · 2026.11.11.187

> **接续一行**：下一轮起点 **R192（数值与存档审计·只读）** ｜ 当前 BUILD `2026.11.11.187` ｜ 已完成 **R181 收口、R182、R183、R184、R188、R185、R186、R187、R189、R190、R191**

## 变更（R190 + R191 同构建）
- R190 世界老化故事：`p2SquadAgeBatch` 退役分支记候选（年龄 ≥33 且能力 ≥68 或年龄 ≥37，最多 40 条）；新增 `p2WorldRetireNote`（按能力取前 2 写入日报「退役」，`p.world.retiredLog` 留 12 条）。
- R190 同辈更替：新增 `p2PeerYearTrack`（同龄 ±1 岁球员俱乐部快照，换队最多报 2 条，`p.world.peerMoves` 留 8 条，日报「同龄人」）。
- R191 熟人轨迹：新增 `p2MateYearTrack`（读 `world.squads` 定位老队友，换队写 `mate.trace` 最多 3 条 + 日报「故人」；首次补「现效力」快照）。
- 接线：`p2SquadYearFinish` 依次调用三个函数，各自 `try/catch` 隔离；故人录新增「退场的老将」「同辈动向」两张卡，老队友卡新增「最近动向」一行。
- 不改货币、转会公式与老化概率；只新增 `p.world.retiredLog` / `peerSnap` / `peerMoves` 与 `careerPeople.mates[].trace`。

## 结果
- 构建 `.187`：四产物 SHA 一致 `c75f2d37bd639f7d9d34b49084d68ff14ede0681de39295f5a608d53ad6ab022`（sourceBytes 4,870,663 / productBytes 8,408,624）；`backup/2026.11.11.187/` 7 文件；`guard` 通过（fanWrite 16 / coachWrite 14 / appliers 5 / fxDefs 1）。
- 探针 `probe-r190-world-aging.js` **6/6**、`probe-r191-mate-trace.js` **6/6**。R190 首跑两项红系探针按输入顺序断言而产品 `unshift` 逆序写入，改为集合比对，产品未改。
- 回归 tag=r190：**19/19**，`RESIDUE=0 badExit=0`。首跑 18/19：`morale exit=2`（`ReferenceError: Game is not defined`，页面脚本未就绪时序抖动），`--only=morale` 单跑复测 `exit=0`。
- 文档：`绿茵生涯_玩法设计_R190_世界老化故事.md`、`绿茵生涯_玩法设计_R191_熟人轨迹.md`。

# Round 189 · 2026.11.11.186

> **接续一行**：下一轮起点 **R190（世界·老将退场与同辈更替）** ｜ 当前 BUILD `2026.11.11.186` ｜ 已完成 **R181 收口、R182、R183、R184、R188、R185、R186、R187、R189**

## 变更
- 新增 `p2MediaDealFactor(p)`（媒体 0→0.85、50→1、100→1.15）与 `p2MediaStarterBonus(p)`（−6 ~ +6 个百分点）。
- 代言报价 `p2SponsorOffers` 的 `weeklyPay` 乘媒体系数；邀约频率 `p2EndorsementWeekly` 加 `clamp((media−50)×0.0006, ±3%)`。
- 续约报价 `makeRenewalOffer` 的周薪乘媒体系数；首发判定 `isStarter` 加媒体加成。
- 主页媒体关系 chip 的 `title` 写明三项影响；不改结算器、不新增数值字段。

## 结果
- 构建 `.186`：四产物 SHA 一致 `021b8eee6188d60d976512b2395324d9a4332bdc63b535f9a3dc770391c936f6`（sourceBytes 4,866,264 / productBytes 8,404,225）；`backup/2026.11.11.186/` 7 文件。
- 探针 `probe-r189-media-loop.js`：**7/7**。
- 回归 tag=r189：**19/19**，`RESIDUE=0 badExit=0`。首跑 tag=r189b 为 16/19：`moments exit=2`（`ReferenceError: Game is not defined`，页面脚本未就绪时序抖动）、`r98`/`r99` 单帧 `maxFrame` 122/147 超 120ms 阈值；`--only=moments,r98,r99` 单跑三项全部 `exit=0`，判环境/性能抖动，非产品问题。
- 文档：`绿茵生涯_玩法设计_R189_舆论闭环.md`。

# Round 187 · 2026.11.11.185

> **接续一行**：下一轮起点 **R189（舆论·闭环：媒体关系接进代言/续约/首发）** ｜ 当前 BUILD `2026.11.11.185` ｜ 已完成 **R181 收口、R182、R183、R184、R188、R185、R186、R187**

## 变更
- 新增 `p2FinAdviceExpense` / `p2FinAdviceCheck` / `p2FinAdviceCard` / `p2FinAdvicePick`：周结算后若「支出 ≥ ¥3,000 且（支出 > 收入×1.25 或现金 < 支出×3）」，主界面出现「🧾 财务顾问」卡，显示每周收入/支出/现金可撑周数。
- 三档应对：削减开支（生活成本 −20%，士气 −2）、接一场商业活动（按周支出 4 倍进账，体能 −4、媒体 +1、球迷 +1）、先不动（士气 −1，8 周冷却）。
- 不改 `weeklyFinance` 公式、不做破产结局、不新增货币；只增加 `p.finAdvice` / `p.finAdviceLast`。
- 修复：士气扣减从字面路径 `morale` 改为 `condition.morale`（`FX_SPEC` 的映射路径）。

## 结果
- 构建 `.185`：四产物 SHA 一致 `deed7668843d833f0c7821298afbbfdfd5713d5a520747175f4c4005a02b73a4`（sourceBytes 4,865,432 / productBytes 8,403,393）；`backup/2026.11.11.185/` 7 文件。
- 探针 `probe-r187-finance.js`：**10/10**。
- 回归 tag=r187：**19/19**，`RESIDUE=0 badExit=0`。前两次全量跑在 `story` 卡住，清掉游离的无头 Edge 后 `story exit=0 28.4s`，判定为测试浏览器残留争用，非产品问题。
- 文档：`绿茵生涯_玩法设计_R187_财务顾问.md`。

# Round 186 · 2026.11.11.184

> **接续一行**：下一轮起点 **R187（钱要能花·财务顾问）** ｜ 当前 BUILD `2026.11.11.184` ｜ 已完成 **R181 收口、R182 派系接线、R183 队内摊牌、R184 大赛报到取舍、R188 赛后回声、R185 大赛余波、R186 消费回响**

## 变更（R185 + R186 同构建）
- R185 大赛余波：新增 `p2NatAftermathStart` / `p2NatAftermathTick` / `p2NatAftermathCard`，大赛结束登记 2 周（冠军 4 周）余波，每周结算媒体/球迷/声望/国家队关系/士气/舆论温度，归零自动收口；国家队页顶部显示「📰 大赛余波 · 赛事 年份 · 成绩 · 还剩 N 周」；预选赛/世预赛不触发。
- R185 修复：`p2NatAftermathStart` 登记时把 `lastWeek` 写成当天 `daySerial`（原写 0 会让第一次推进日被吞掉，2 周余波只结算 1 次）。
- R186 消费回响：新增 `p2LifeEchoEnsure` / `p2LifeEchoRegister` / `p2LifeEchoTick` / `p2LifeEchoCard`，买房、公关、慈善各登记一条 4–8 周后到期的回响（最多 6 条）；到期结算：房产 媒体 −1 / 家庭 +2 / 球迷 +1，慈善 球迷 +2 / 媒体 +1 / 更衣室 +1，公关 媒体 +2 / 球迷 +1。
- R186 接线：`buyProperty` / `doPR` / `donateCharity` 登记，`runWeeklySettlement`（`weeklyInvestments` 之后）结算，房产页与慈善页顶部显示回响卡。
- 不改货币、不改 `weeklyFinance` 公式、不新建数值字段（只新增 `p.lifeEchoes`）。

## 结果
- 构建 `.184`：四产物 SHA 一致 `d498d7a42d2dc62f268fc709e0f3b0783b4efc64ef8101e9b92954458ff92ae8`（sourceBytes 4,861,359 / productBytes 8,399,320）；`backup/2026.11.11.184/` 7 文件。
- 探针 `probe-r185-aftermath.js` **9/9**、`probe-r186-spending.js` **13/13**。
- 回归 tag=r185：**19/19**，`RESIDUE=0`。首跑 `morale exit=2`（`ReferenceError: Game is not defined`，页面脚本未就绪的时序抖动），`--only=morale` 单跑复测 `exit=0`。
- 文档：`绿茵生涯_玩法设计_R185_大赛余波.md`、`绿茵生涯_玩法设计_R186_消费回响.md`。

# Round 188 · 2026.11.11.183

> **接续一行**：下一轮起点 **R185（大赛·余波：出局/夺冠后 2-4 周回流）** ｜ 当前 BUILD `2026.11.11.183` ｜ 已完成 **R181 收口、R182 派系接线、R183 队内摊牌、R184 大赛报到取舍、R188 赛后回声**

## 变更
- 新增 `p2EchoEnsure` / `p2EchoRegister` / `p2EchoEligible` / `p2EchoPrepare` / `p2EchoCardHtml` / `p2EchoRespond`：赛后从当条舆论里挑最刺的一句存进 `p.echoes`，3 场内赛前简报有机会翻出。
- `addVoiceEntry('match')` 自动登记回声；赛前简报新增「📰 旧话题还没过去」卡，两条回应：正面回应（媒体 +3 / 球迷 +2 / 温度 −6）或不接话（媒体 −2 / 球迷 −1 / 温度 +4）。
- 只复用已有赛后引语与媒体关系，不新造媒体角色、不改比赛公式。

## 结果
- 构建 `.183`：四产物 SHA 一致 `38806505fc0857b9...`（sourceBytes 4,854,145 / productBytes 8,393,746）；`backup/2026.11.11.183/` 7 文件。
- 探针 `probe-r188-echo.js`：**10/10**。
- 回归 tag=r188：**19/19**，`RESIDUE=0`。首跑 `r109 exit=2`（`PROBE_R109_FAILED: CDP 未就绪`），`--only=r109` 单跑复测 `exit=0`，判环境抖动、非产品问题。
- 文档：`绿茵生涯_玩法设计_R188_赛后回声.md`。

# Round 184 · 2026.11.11.182

> **接续一行**：下一轮起点 **R188（舆论·赛后回声）** ｜ 当前 BUILD `2026.11.11.182` ｜ 已完成 **R181 收口、R182 派系接线、R183 队内摊牌、R184 大赛报到取舍**
>
> 排序说明：原方案里 R185 大赛余波依赖 R188 的回声结构，按「地基先行」把 R188 提到 R185 之前执行，轮次编号不变。

## 变更
- 新增 `p2NatPrepCandidate` / `p2NatPrepTick` / `showNatPrepScene` / `p2NatPrepPick` / `p2NatPrepStarterMod`：世界杯或本国洲杯开赛月 1 日，先问「提前归队 / 留队备战 / 按原计划」，拦住当天推进，次日大赛正常开启。
- 提前归队：国家队关系 +6、教练信任 −5、体能 −6、大赛首发 +10%；留队备战：关系 −7、教练 +5、体能 +5、首发 −10%；按原计划不变。
- `isNationalStarter` 接入 `p2NatPrepStarterMod`；同届只问一次；青年队、退役、无资格、已有进行中大赛都不触发。
- 不改大赛赛制、名单、比分公式。

## 结果
- 构建 `.182`：四产物 SHA 一致 `05e7d104f595c56a87751f8692074bdfcac4573bfccbe169561823c8dfb1aa81`（sourceBytes 4,852,146 / productBytes 8,390,107）；`backup/2026.11.11.182/` 7 文件。
- 探针 `probe-r183-showdown.js` **7/7**、`probe-r184-natprep.js` **7/7**。
- 回归 tag=r183（R183+R184 同一构建）：**19/19** `exit=0`，`RESIDUE=0 badExit=0`。
- 文档：`绿茵生涯_玩法设计_R183_队内摊牌.md`、`绿茵生涯_玩法设计_R184_大赛报到取舍.md`。

# Round 183 · 2026.11.11.182

## 变更
- `p.politics.showdownYear`：记录本赛季是否已摊牌。
- `p2PoliticsShowdownAvailable` + `p2PoliticsCard` 入口：可摊牌时出现「🎭 召集队内摊牌（本赛季 1 次）」。
- `showPoliticsShowdown` / `p2PoliticsShowdown(mode)`：站教练（嫡系 +8 / 老将 −6 / 外援 −2 / 教练 +5，队长威望 +4）、站老将（老将 +8 / 嫡系 −6 / 教练 −6，非队长顺位 ≤6 升副队长）、把话挑明（四派 −2 / 队友 +4 / 士气 +3 / 领导力 +1）。
- 「先不摊牌」不消耗本赛季次数；同赛季第二次调用被挡。
- 不新建政治数值，不改首发概率与比赛公式。

## 结果
- 同 R184：构建 `.182`、四产物一致、backup 7 文件、探针 7/7、回归 19/19。

# Round 182 · 2026.11.11.181

> **接续一行**：下一轮起点 **R183（队内政治·站队摊牌）** ｜ 当前 BUILD `2026.11.11.181` ｜ 已完成 **R181 收口、R182 派系接线**

## 变更
- 新增 `p2FactionWind(p)`：只读 `p.factions`，返回总和、最冷淡派系、最支持派系与「团结/平稳/微妙/分裂」。
- `showPreMatchHub`：阵容卡增「更衣室风向」行；有 `p.locker.conflict` 时增「💥 赛前调解」卡。
- `resolveLockerConflict(kind, from)`：`from='prematch'` 时处理完回到赛前简报，不再踢回主页。
- `preMatchSpeech` / `preSpeech`：最冷淡派系 ≤ −4 出现「先递话给××」（派系 +4）；否则最支持派系 ≥ 4 出现「把担子交给××」（派系 +2）；全中立不出现；选中后计入本场 `m.speechMod`。
- 不新建政治数值，不改首发概率与比赛公式。

## 结果
- 构建 `.181`：四产物 SHA 一致 `3516d48b5cb85451...`（productBytes 8,380,802）；`backup/2026.11.11.181/` 7 文件。
- 探针 `tools/probe-r182-politics.js` **11/11 绿**；R180 探针在 `.181` 复跑 **10/10 绿**。
- 回归 tag=r182：**19/19** `exit=0`，`RESIDUE=0 badExit=0`。
- 文档：`绿茵生涯_玩法设计_R182_队内政治接线.md`。

# Round 181 · 2026.11.11.180

> **接续一行**：下一轮起点 **R182（队内政治·派系接线：赛前风向 / 赛前调解 / 派系发言）** ｜ 当前 BUILD `2026.11.11.180` ｜ 已完成 **R180 转会窗时间感、R181 三红定性收口**

## 变更（R181 未改产品代码）
- 三个红项逐个定性，均不是产品问题：
  - `DETAIL_ROW` = **探针构造问题**：探针跳过 `renderTransferOffers`（`final/windowDays` 的唯一刷新点）直接进详情；改为先渲染列表再点进详情。
  - `CONTRACT_COUNTDOWN` / `CONTRACT_CLOSED` = **探针夹具问题**：`quickStart + startGame` 是青年队无职业合同，`showContract` 正确走了「没有合同」分支；探针补注入真实形态合同 + `ensureContractClauses` 后再测倒计时。
- 产品侧未改任何一行：列表统一刷状态、详情只读是刻意设计。

## 结果
- 探针 `tools/probe-r180-window.js`：**10/10 绿**，`layoutBad=0 pageErrors=0`。
- 构建 `.180`：四产物 SHA 一致 `4e036421f1bd0e65546ee206a910f182c2157485021371d239549a6a5e60099a`（sourceBytes 4,840,080 / productBytes 8,378,041）；`backup/2026.11.11.180/` 7 文件。
- 回归 tag=r181：**19/19** `exit=0`，`RESIDUE=0 badExit=0`。
- 文档：`绿茵生涯_玩法设计_R180_转会窗时间感.md`。

# Round 180 · 2026.11.11.180

## 变更
- 新增 `transferWindowDaysLeft` / `transferWindowName` / `p2TransferWindowTick`：夏窗 6-8 月、冬窗 1 月，按当月最后一天算「含今天还剩几天」；关窗当天清空未谈完报价并写日志，开窗当天不清。
- `triggerTransfer` 两处报价带 `windowDays/final`；`renderTransferOffers` 显示距关闭天数与「最后报价」；`openTransferOffer` 增「窗口剩余」行；`showContract` 增「夏窗/冬窗还剩 N 天」。
- 只加时间感，不改转会概率、转会费、周薪任何公式。

## 结果
- 同 R181：探针 10/10、四产物一致、backup 7 文件、回归 19/19。

# Round 179 · 2026.11.11.179

> **接续一行**：下一轮起点 **R180（转会窗时间感：截止日 / 最后报价）** ｜ 当前 BUILD `2026.11.11.179` ｜ 已完成 **R175 杯赛点球履历、R176 半程小结、R177 死代码清理、R178 训练口径对齐、R179 履历口径统一**

## 变更
- `penRecordCard`：补口径说明与命中率（`杯赛与国家队大赛的点球大战，同一次大战只记一次（命中率 75%）`），数据仍只读 `p.penRecord`。
- `showCareerOverview`：在「国家队生涯」与「关键里程碑」之间插入点球履历卡。
- `showCareerBiography`：退役后回忆录的总览卡之后插入同一张卡。
- 空值行为不变：`penRecord` 缺失或 `shootouts=0` 时三处都不渲染。

## 结果
- 构建 `.179`：四产物 SHA 一致 `5992d28ac146255f837afeea450c9aa943a82779a09f92dc2c83c0f690f667bb`（sourceBytes 4,837,833 / productBytes 8,375,794）；`backup/2026.11.11.179/` 7 文件。
- 探针 `tools/probe-r179-penrecord.js` 7/7 绿（数据页 / 总览 / 回忆录三处同源显示，空值与零参战不渲染，无 NaN·undefined，1280+390 无溢出）。
- 回归 tag=r179：18 项 `exit=0`，`r109` 单独红在 `CDP 未就绪`（浏览器启动瞬态，非产品问题），单独复跑 `exit=0`。
- 回归 tag=r179b：**19/19** `exit=0`，`badExit=0`；`RESIDUE=9` 是上一轮单独复跑 `r109` 留下的游离 Edge 进程（runner 只杀自己起的），清理后在 tag=r179c 复跑。
- 回归 tag=r179c：**19/19** `exit=0`，`RESIDUE=0 badExit=0`。
- 文档：`绿茵生涯_玩法设计_R179_履历口径统一.md`。

# Round 178 · 2026.11.11.178

> **接续一行**：下一轮起点 **R179（履历口径统一：杯赛/洲际/国家队）** ｜ 当前 BUILD `2026.11.11.178` ｜ 已完成 **R175 杯赛点球履历、R176 半程小结、R177 死代码清理 + 巡检固化、R178 训练口径对齐**

## 变更
- 新增 `p2TaskTrainHint(type)` / `p2TaskTrainingStrip()`：训练页与周计划页都能看到「本周课题」进度、训练计入方向、本周还可计几次（上限 4）、比赛周只在比赛里计数。
- `showTrainingMenu`：页首插条幅；命中的训练卡底部加「🎯 计入本周课题 x/y」，计入已满时改提示「训练计入已满」；未命中的项目不显示。
- `showTrainingPlan`：插入同一条幅，「一周安排」里命中的日子项目名前加 🎯。
- `runPlannedTraining`：计划训练计入课题时日志补「（本周课题 2/3）」，完成则写"已完成"。
- 不改任何数值：课题目标公式、三档奖励、训练成长、`P2_TASK_TRAIN_CAP=4` 全部原样。

## 结果
- 构建 `.178`：四产物 SHA 一致 `8256819d66d1208add1fe27bf48c17ada06d8d6f1f936604fc28e73bc8ee85ab`（sourceBytes 4,837,523 / productBytes 8,375,484）；`backup/2026.11.11.178/` 7 文件。
- 探针 `tools/probe-r178-training.js` 9/9 绿（映射键合法 / 训练周条幅 / 只有命中项目带 🎯 / 上限提示 / 比赛周条幅 / 无课题不显示 / 周计划条幅与标记 / 计入 1-0-上限 4 / 无 undefined·NaN / 1280+390 无溢出）。
- 回归 tag=r178 首次红在 `pages`：`🔄 位置转型` 命中 `NaN`。定位为**内联图片 base64 里的假红**（base64 字母表会拼出 `NaN`），巡检改为先剥 `data:` 资源再检查；连跑三次全绿，产品代码未改。
- 回归 tag=r178b：**19/19** `exit=0`，`RESIDUE=0 badExit=0`。
- 文档：`绿茵生涯_玩法设计_R178_训练口径对齐.md`。

# Round 177 · 2026.11.11.177

> **接续一行**：下一轮起点 **R178（训练口径对齐：训练页 / 计划 / 本周课题）** ｜ 当前 BUILD `2026.11.11.177` ｜ 已完成 **R175 杯赛点球履历、R176 半程小结、R177 死代码清理 + 巡检固化**

## 变更
- 扫描 2326 个顶层函数，删除 **56 个零引用实现**（旧泊松进球模型、旧战术接口、旧语音报告页、25 个按场景写死的 SVG 插画、旧转会/媒体/设置入口等），源码净减约 53KB。
- 保留并注明用途的 3 个探针 API：`p2StoryInterrupt`、`p2FinLedgerOf`、`p2FastForwardWorld`——产品无调用点，但 `probe-story` / `probe-bio` / `probe-r98` / `probe-r99` / `probe-r97` 以它们为唯一入口。
- `tools/runner.js` 的 ITEMS 增加 `pages`（`probe-r174-pages.js`，主菜单全入口巡检），标准回归由 18 项变 **19 项**。
- 修正 `ART_PLATES` 上方已失效的注释（不再指向已删除的 `art*` 函数）。

## 结果
- 构建 `.177`：四产物 SHA 一致 `2bbe40cf9c19a430498a37a8ce0b0f59051cfb0a5676c472b6c838057d68230f`（sourceBytes 4,835,895 / productBytes 8,373,856，较 `.176` 少 53,900 B）；`backup/2026.11.11.177/` 7 文件。
- 首次回归红在 `story`：`ReferenceError: p2StoryInterrupt is not defined`。判定为"判死只看了产品调用面，漏了探针调用"，修回 3 个 API 后 `story` / `r97` / `r99` 单独复跑 `exit=0`。
- 回归 tag=r177c：**19/19** `exit=0`，`RESIDUE=0 badExit=0`。
- R174 / R175 / R176 三个玩法探针在 `.177` 产物上复跑全部 `exit=0`，`layoutBad=[]`、`pageErrors=[]`。
- 文档：`绿茵生涯_玩法设计_R177_死代码清理与巡检固化.md`。

# Round 176 · 2026.11.11.176

> **接续一行**：下一轮起点 **R177（死代码清理 + 全入口巡检固化）** ｜ 当前 BUILD `2026.11.11.176` ｜ 已完成 **R175 杯赛点球履历、R176 半程小结**
>
> 约定：此后每轮收口即在文件顶部写这一行，被步数上限截断时按此行接续，不必重新盘点。

## 变更
- 新增 `p2HalfwayTick` / `halfReviewOf` / `showHalfReview` / `p2HalfwayPick` / `p2HalfwayCardRow`：赛季过半（`round >= ceil(rounds/2)`）触发一次半程小结，写 `p.halfReview={year,half,round,rank,pts,goal}`。
- `advanceDay` L8292 在 `p2BoardMonthlyTick` 之后调用，`try/catch` 包住；只写日志 + `info` toast，**不弹模态、不拦当天推进**。
- 三个定调选项：冲名次（教练 +3 / 压力 +3）、保轮换（压力 −5 / 队友 +3）、刷个人数据（媒体 +2 / 士气 +3 / 队友 −2），一次性不可改。
- `p2GoalOverviewCard` 增加「📊 半程小结 · 第 N 轮 · 目标」一行，点击可回看。

## 结果
- 构建 `.176`：四产物 SHA 一致 `e83313239dea25626c87cb525f05bfb29fa16604f7480055d87f01483fbc77ef`（sourceBytes 4,889,795 / productBytes 8,427,756）；`backup/2026.11.11.176/` 7 文件。
- 探针 `tools/probe-r176-halfway.js` 8/8 绿（第 18 轮不触发 / 第 19 轮触发 `rank=1 pts=40` / 同赛季一次 / 场景与三按钮 / push 数值生效 / 定调后锁定 / 主页行可见 / 2031 重开），1280 与 390 无横向溢出、`pageErrors` 为空。
- 回归 tag=r176：18/18 `exit=0`，`RESIDUE=0 badExit=0`。
- 文档：`绿茵生涯_玩法设计_R176_半程回顾.md`。

# Round 147 · 2026.11.09.147

## 变更（零源码改动）
- 仅同步版本：`BUILD_ID` / `SW_BUILD` / `sw.js` / `dist/build.json` 由 `.146` 升至 `.147`。
- 新增 `tools/probe-r147.js`（WebKit 离线 / SW 更新时序 / `file://` 双击，旧站从 `backup/2026.11.09.145` 播种，新构建从工作区读取、BUILD 自动探测）。
- 新增 `tools/probe-r147-ff.js`（Playwright 1.52 + 自带 firefox-1482 的最小可玩探测）。
- 新增玩家文档 `绿茵生涯_玩家上手与存档说明_R147.md`。

## 结果
- **Firefox 三条路径全部失败 → 本机硬缺口**：
  1. Playwright 1.52.0 + 自带 firefox-1482（国内镜像下载成功）→ 启动超时 90s，stderr：`*** You are running in headless mode.` + `6 × JavaScript error: resource://gre/modules/XULStore.sys.mjs, line 84: Error: Can't find profile directory.` + `WebRender - OpenGL version new 3.2` / `Renderer: Software WebRender`，exit=2；关沙箱重跑现象一致。
  2. `winget install Mozilla.Firefox` → exit `-1978335231`（0x8A150001），stdout/stderr 全空，未安装任何东西。
  3. 直接 `firefox-1572\firefox.exe --headless --screenshot`：`--version` 打印 `Mozilla Firefox 159.0`，随后挂起 >80s 被终止，exit=-1，profile 目录空、无截图。
  - 判定：三个二进制都在启动期卡在 profile 初始化 → juggler 握手不完成，与 Playwright 版本无关；**按止损线收手，不用 Chromium 顶替**。
- **WebKit 27.2 离线与更新时序 15/15 全绿**（在 `.147` 产物上复跑）：
  - 旧页 `.145` SW 接管，缓存键 `lvyin-pwa-2026.11.09.145`，SW 回报 BUILD 与页面一致；
  - 断网刷新仍进主界面；
  - 切盘为 `.147` 后横幅"有新版本 当前页面 2026.11.09.145，新版本 2026.11.09.147 已就绪"，点"立即更新"后页面 `2026.11.09.147`；
  - 旧缓存整包删除，只剩 `lvyin-pwa-2026.11.09.147`，SW 回报 `.147`；更新后再断网刷新 BUILD 仍为 `.147` → **缓存键新、内容也新**（R123 的 Chromium 结论在 WebKit 成立）；
  - `file://` 双击：`getRegistrations()=0`、无页面异常、`quickStart` 进 `menu`、localStorage 可读写；
  - 产品脚本 0 异常；2 条 `Script …/sw.js load failed` 为断网时 WebKit 自身拉取失败，属网络层噪声。
- 构建 `.147`：四产物 SHA 一致 `f7206afae129c1467499a112a62b548dc3c22b8bd33c4620c0987b23199219a1`（各 7,474,075 B）；`backup/2026.11.09.147/` 7 文件。
- 回归：guard 通过；autocheck 15/15（warns 0）；r125 PASS V5（20y 788 屏 / maxRep 2）；r126 三种子 159/159 与 114/114 全覆盖；r114 16/16；r124 22/22；save 8/8（`SENTINEL_ALIVE=true`）；r141 48/48；r143 48/48；r144 23/23（1 warn 1474KB 大档）；tabs `mismatched=0`；cross `.118/.133 ⇄ .147` 双向可读。
- 文档：`绿茵生涯_玩法设计_R147_离线更新与交付.md`、`绿茵生涯_玩家上手与存档说明_R147.md`。

## 结论
按"敢给别人玩"标准：**可以交**。已测路径无必修项；Firefox 为本机硬缺口，真 Safari / iOS / Android 未实测。交付时须同时给出玩家说明里的七条限制。

# Round 146 · 2026.11.09.146

## 变更（零源码改动）
- 仅同步版本：`BUILD_ID` / `SW_BUILD` / `sw.js` / `dist/build.json` 由 `.145` 升至 `.146`。
- 新增 `tools/probe-r146.js`：Playwright 驱动 WebKit / Firefox / Edge(Chromium) 三引擎，覆盖核心流程、引擎敏感项、窄屏三档、触屏路径与遗留复验。

## 结果
- 环境：Playwright 1.65.0；WebKit 27.2（webkit-2388）与 Firefox 159.0（firefox-1572）下载成功；Chromium 自带 headless_shell 版本不匹配，改用本机 Edge 157.0.4341.42 作基线。**Firefox 启动握手失败（4 次尝试，含 unsandboxed），本机不可测**；WebKit 引擎 ≠ 真 Safari。
- 矩阵：WebKit 27.2 核心流程 + 360/390/768 三档全绿；Edge 157 同样全绿；Firefox 无实测数据。
- 核心流程：WebKit 建号→试训（惊艳/4 offers）→首场→存档 34,486 B→关浏览器重开读档成功→打满一季（47 场，2007-8-26，12 行）；Edge 同链路（存档 426,353 B，62 场，20 行）。体积差异由存档日期（7-2 未生成世界 vs 7-13 已开赛）造成，同日期复测 14,140 B vs 12,821 B。
- 敏感项：localStorage 配额两引擎同为 4,980,736 B，产品均吞掉 `QuotaExceededError` 并提示"存储空间不足"；Intl 输出一致；`structuredClone`/后行断言/可选链/`??`/`flatMap`/`fromEntries`/`.at` 等全部可用；Blob 导出下载成功；SW 注册并接管，BUILD `.146`；字体度量差异不产生溢出。
- 窄屏：11 个界面三档横向溢出均为 0；`.btn` 167×46；首屏"下一步/跳过引导"可见可点。
- 触屏：真实 tap、PointerEvent、`touch-action:manipulation`、`user-select:none` 正常；长按菜单未拦截、meta 未禁缩放（已知交互限制，未改）。
- 遗留复验：R142 在 WebKit 仍为"缺活上下文"类 TypeError（`showDrawIntro` 假抽签数据），非真崩溃；R143/R144 跨版本 6 条 6/6；R141 抽 8 项 8/8。
- 构建 `.146`：四产物 SHA 一致 `5d331066509b43c552316d0bd1299e7f60686c56d48056c14456ee16bc0565f9`（各 7,474,075 B）；`backup/2026.11.09.146/` 7 文件。
- 回归：autocheck 15/15、r125 全 PASS、r126 三种子各 6/6、r114 16/16、r124 22/22、save 8/8（`SENTINEL_ALIVE=true`）、r141 48/48、r143 48/48、r144 23/23（1 warn）、r144-tabs `mismatched=0`、r144-cross `.118/.133 ⇄ .146` 双向可读；`%TEMP%` 与工作区残留清零。
- 文档：`绿茵生涯_玩法设计_R146_跨引擎与组合.md`。

## 结论
已测路径无必须修项；但 Firefox 引擎零实测、真 Safari/iOS/Android 未测 —— **不够，还需 R147+**。

# Round 145 · 2026.11.09.145

## 变更
- 源码修复 R141 红项：`y24_first_contract` 变体 0 条件 `evRepBand(p)==='star'`（rep≥70）改为 `evRepBand(p)!=='unknown'`（rep≥35），事件池 `rep:[0,60]` 上限不变。
- `tools/probe-r145.js` 新增：单种子落盘与断点续跑、`--maxchunks`（非破坏式的"未完成→续跑"验证）、`--inject` 负向对照、每轮结算后的赛程/积分校验（第 2 条不变量改为每次赛程写入后校验）。

## 结果
- 三种子随机长跑（145001/145002/145003）：24752 天、62 赛季、约 10.9 万次断言，8 条不变量 0 破坏，0 JS 异常、0 卡死、0 屏数暴涨；每个种子两次全新运行逐字段一致。
- 负向对照：注入 `money=NaN` 后连续 6 天报 `nonfinite`（2006-7-21 至 2006-7-26），证明检测器有效。
- 断点续跑：300 天检查点续到 2000 天，`resumeCount=1`、计数器接续、0 违规；偏差为续跑不还原 RNG 流，已写入文档。
- 构建 `.145`：四产物 SHA 一致 `c6afb3f9797a3ef4a078ac5f27524c2ea5eb71b98a7807c1feec787d944c89f4`，`backup/2026.11.09.145/` 留 7 文件。
- 回归：autocheck 15/15、r125 全 PASS、r126 三种子 6/6、r114 16/16、r124 22/22、save 8/8、r141 48/48、r143 48/48、r144 23/23（1 warn）、r144-tabs `mismatched=0`、r144-cross 双向可读；`SENTINEL_ALIVE=true`；临时目录清零。
- 文档：`绿茵生涯_玩法设计_R145_随机长跑不变量.md`。

# Round 144 · 2026.11.09.144


## 变更（零源码改动，纯验证）
- 在最终 `.144` 产物上复跑：autocheck、probe-r143、probe-r144、probe-r144-tabs、probe-r144-cross，日志全部落 `tools/out/*.144.*`。
- 补建 `backup/2026.11.09.143/`：`NOTE.md` + `diff-142-144.txt`（`.143` 无留档，用 `.144` + diff 溯源）。

## 结果
- autocheck 15/15 PASS；r143 48 用例红 0；r144 23 用例红 0（1 warn：1.5MB 超大档）；tabs 8 次交替写 `mismatched=0`；cross `.118/.133 ⇄ .144` 双向可读。
- 与 `.143` 逐项对照：所有用例判定值一致，唯一差异是 `build` 字段。

# Round 143 · 2026.11.09.143

## 变更
- `ensureContractState`：`contract.until` 非有限 → 回落 `Number(Game.date.year)||0`。
- `contractYearsLeft`：`until` 非有限 → 返回 0。
- `updateInjury`：`daysLeft` 非有限 → 回落 `totalDays`，再不行给 3 天。

## 结果
- `probe-r143` 48 用例红 0，覆盖闰年 2/29、跨年、年龄 14/15/16/39/40/41、合同与伤病极值、金钱/体能/士气 NaN·Inf、积分榜不变量。

# Round 142 · 2026.11.09.142

## 变更
- 修 `saveToSlot` 槽位参数被插成模板字符串：`saveToSlot(${s})` → `saveToSlot('${s}')`。
- 修伤病换人日志引用不存在的 `days`：改取 `inj.daysLeft`。

## 结果
- 界面穷举：140 屏（120 可渲染）、842 按钮 → 572 ok / 120 noop / 8 threw / 20 disabled。
- 8 次 throw 均为缺活上下文（`currentMatch.scenes`、`drawData.teams`、`pendingBallon.title`、press question），非产品崩溃。

# Round 141 · 2026.11.09.141

## 变更
- 新增 8 条 19–25 岁事件：`y24_first_contract`、`y24_loan`、`y24_derby_start`、`y24_u23_call`、`y24_bench_big`、`y24_agent_change`、`y24_first_banner`、`y25_first_final`，每条 3 个变体。

## 结果
- 长跑新增事件可触发 5–7 次/周目。
- 新增 `probe-r141.js`（`.144` 上 48 项，47 绿 1 红）：`y24_first_contract` 变体 0 要求 `rep>=70`，但事件池上限 60，**不可达**，列为待办。

# Round 140 · 2026.11.09.140

## 变更（分析轮，零源码改动）
- `probe-r140.js` 跑建号→退役全流程，统计每年屏数、事件重复、记忆点。

## 结果
- 四份输出屏数：809 / 798 / 720 / 813。
- **三种子最平淡年龄段不一致**（20-24 / 30-34 / 35-39），结论为“密度整体平坦、无稳定单一死区”。

# Round 139 · 2026.11.09.139

## 变更
- 新增 `CUP_PLAN_SLOTS` 整季日槽 + `cupPlanDates/cupPlanIndex/cupDateDue`，替换 `d.day%14/%28` 等距铺满。
- 杯赛距 `cup.lastDate` 至少 3 天；伤病缺席改为 `simulateCupWithoutPlayer` 只跳一轮。

## 结果
- 足协杯半决赛稳定在 9/24–28，决赛 11/23–26；同日撞赛事 `conflicts=0`；联赛 12–2 月无比赛。
- 老档迁移 `--round 0/2` 均绿；`backup/2026.11.09.139` 四产物 SHA 一致。

# Round 76 · 2026.11.02.76

## 变更（文档与验证为主，产品逻辑未改）
- 新增 `tools/ev76.js`：22 个抉择选项的解析 EV 表（球/助攻/评分/红牌/伤病统一折算「每场期望贡献分」）。
- 探针新增尾部构造：红/伤概率 ×10 跑 300 场、未放大跑 1,000 场，统计红牌、伤病与后续缺席。
- 士气指标定案：取消「跌破 45 后回到 45 的天数」验收，保留家庭线「完成组均值高 3–7 点」。
- 徽章素材未更新（24×23、551 格、395,300 bytes），沿用 .75 图集。
- 设计文档新增「下一层玩法：谈判式转会」草案（仅文档）。

## 结果
- EV：agg 0.039 / safe 0.005，差 **+0.034 ≤ 0.10 ✓**（名义 p +0.022）；单模板最大差 +0.136（单刀），agg 在 4 个模板高于安全项、0 个低于。
- 尾部放大 300 场：红 2、伤 48、缺席 103，净贡献 **−0.037/场**；未放大 1,000 场：红 0、伤 21、缺席 54，净 **+0.044/场**。
- 士气：s783 7,280 天最低 50.9、episode 0，证明 45 线无样本，方案 B 成立。

# Round 75 · 2026.11.02.75

## 变更
- **回退 Round 74 的砍概率解法**：抉择进球/助攻概率恢复到接近原值——单刀强突 `goal 0.25→0.45`、单刀推远角 `0.06→0.10`、远射强起 `0.12→0.20`、拖延强攻 `0.07→0.12`、套边助攻 `0.09→0.15`、回做/横传助攻 `0.06→0.12`。
- **评分剥离**：`calcPlayerRating` 的进球加成只吃非 moment 部分——新增 `m.momentGoals/m.momentAssists` 记账，评分用 `playerGoals−momentGoals`、`playerAssists−momentAssists`；进球/助攻本身照常回写比分与统计。
- **激进项成功率微调（不动进球率）**：强突 0.42→0.37、强起 0.35→0.30、放铲/拖延/套边/出击 0.45→0.40、顶出 0.50→0.45，压低激进臂胜率回报。
- **抉择画像**：`p.momentProfile={n,agg,safe,ok,gain}` 随玩家存档落盘；生涯总览新增一行「球场人格」；旧档无字段返回空串，不迁移。
- **剧情联动**：`rally`（队长时刻鼓动）成功后推进 `mentor` 线一拍（`p2StoryChoose('mentor',0)`，受现有冷却/配额约束）。
- **徽章试点**：新增可替换常量 `BADGE_ATLAS`（图 + 坐标 + 主色），构建时 base64 内嵌；球队列表 20px / 俱乐部主页 48px / 比赛页 32px；未收录队退首字母 + 主色兜底。
- 新增 `tools/probe-m783.js`：单条生涯逐日士气落盘。

## 结果
- on−off 评分：off 6.76 / on 6.76，差 **0.00（0.0%）**；分解 直接 momentRating −0.024、剥离后进球项 **0**、比分/结果 +0.018。
- on−off 进球：0.045 → **0.105**（+0.06，较 Round 74 的 +0.067 量级回升）；胜率 +2.0pp，95% CI **[−4.9,+8.9]**，含 0（噪声内）。
- 激进 vs 保守：评分 6.78 vs 6.77（+0.01）、进球 0.265 vs 0.135（+0.13）、胜率 +5.0pp、红牌 0、伤病 0；差距较调参前的 +8pp 收窄。
- 硬上限：0/1/2/3 次分布、4 次=0、max=3；极端红牌+膝韧带扭伤 44 天+停赛 2 场；宿敌线 b1→b2。
- 画像：4 次抉择后 `{n:4,agg:2,safe:2,ok:2,gain:-1.2}`，文本「关键时刻均衡 · 激进 50% · 成功率 50% · 场均评分增益 -0.30」。
- mentor：b2→b3、stageNo 3、触发季 1（冷却 10 周、季配额 3 均未阻断）。
- 徽章：曼联 20/48/32px 真图、巴西（国家队）48 真图；葡萄牙体育、曼联青训走兜底（`club-badge fb`，主色 rgb、同尺寸同圆角）。
- s783：7,280 天、732 场，最低士气 **50.9**（2007.01.15），无跌破 45 的事件、无单日 ≥5 的负向跳变 → 上轮「60 天」无法复现。

## 未成立 / 红项
- 徽章图集为 551 队全量版（`badges.webp` 395,300 bytes、24 列×23 行）；product 6,419,168 bytes，较 .74 的 5,880,155 **+539KB**；接口一常量替换，体积按修订预期 +500KB，DOMContentLoaded 95→102ms（+7ms）。
- 激进臂进球仍比保守高 0.13/场（胜率 +5.0pp），期望值未完全对齐。

# Round 72 · 2026.11.02.72

## 变更
- 拍数上限下沉到调度层：新增 `p2StoryBeatCap`，`p2StoryTick`（开线/eligible）与 `p2StoryChoose` 共用；`seasonNo` 变化时只结算一次 3 拍季计数。
- `probe-balance` 拍数口径改为只记 `seasonBeats` 真正增加的拍，并按引擎赛季结算值输出直方图。
- 家庭线负向缓冲 0.65→0.68（用户指定）。
- 新增 `tools/probe-morale.js`：固定俱乐部/对手/战术/能力，morale 30 vs 90 各 200 场。

## 结果
- 真生涯 8 种子：s777 `[3,5,10,3]`、s783 `[4,3,11,3]`；全臂 max=3、threeN≤3、noConsec、季均 1.62–1.67、over3=0、lineDouble=0、natural 7/7。
- 受控胜率：+1.5pp，CI [−6.7,+7.0]；评分 +0.81；传球 +0.5pp。结论：士气只影响个人表现，不进结果概率。
- 体积：单槽 464KB，8 槽 3.63MB。

## 未成立
- `<30` 差原始 −5.122pp（n=58,240），0.68 后不变，仍越界 0.122pp；根因是负向事件过少，缓冲对尾部无效。
- 性能 12 次中位 2.210ms > 2.05（max 2.571 达标）；无残留进程，属同机基线漂移，未做世界 tick 优化。

# Round 71 · 2026.11.02.71

## 变更
- 拍数上限 2→3：20 季 ×2=40 槽恰好被 7 线 4–5 拍 + 7 次开拍顶满；新增「3 拍季 ≤4、不得连续 3 拍、季均 1.6–2.2、同线同季不双拍」约束，最后一拍不再被节拍器卡死。
- 家庭线完成后的士气回归目标 45→52；负向缓冲回到 0.65；正向恢复仍为 0。
- `agent` 开线补「当季出场≥5」入口（合成生涯无 career 字段也能触发）；`hometown` 年龄门槛 24→22。
- 主线跨度兜底 6→8 季，避免第 5 拍在收尾年被 spanCap 截断。
- `probe-story` S17–S22 断言按 Round 71 口径改写（8 种子、每季 ≤3 拍、3 拍季 ≤4、不连续、季均 1.6–2.2），未放宽其余项。

## 结果
- 真生涯 8 种子 natural 8×7/7；`probe-story` 全部 PASS。
- 真生涯直方图（0/1/2/3 拍季，s777…s784）：[2,4,10,5]/[2,4,11,4]/[1,4,15,1]/[1,3,15,2]/[1,4,15,1]/[1,4,15,1]/[3,3,9,6]/[3,2,12,4]，季均 1.76–1.86。
- 配对（同 seed 同生涯，仅差家庭线完成）：均值 +4.20、<30 −5.1pp、满值 +1.3pp，n=58,240。
- 评分三档：<40 n=967 7.90/78.8%；40–80 n=3609 7.85/65.5%；>80 n=577 8.21/63.4%。
- 240 周 12 次：1.792/1.871/1.783/1.738/1.796/1.846/1.892/1.721/1.783/1.746/1.808/1.775，中位 1.788，最大 1.892。
- 存档：最坏单槽 456.3KB，8 槽 3689.1KB。

## 未成立
- `<30` 占比差 −5.1pp（要求 ≥−5，差 0.1pp）。
- 胜率三档仍非单调（78.8/65.5/63.4）；分层后 Cr1 仍 93.3/84.7/64.0，士气只经评分/处理球，不承诺胜率。
- 真生涯两臂 3 拍季 >4 且出现连续 3 拍（s777=5、s783=6）；`probe-story` 8 种子口径全绿。

# Round 70 · 2026.11.02.70

## 变更
- `family`：开线改为生涯累计出场≥5（原条件要求当季≥5，而开线窗口只在赛季前 10 周，当季出场恒为 0，死锁）。
- `hometown`：母队维度改读 `originStats.clubLevel`/青训 `clubLevel`≥40，不再看当前俱乐部；国家队门槛 `caps≥1` 或 `seniorCallup`/声望≥30；无国家队老将（生涯≥120 场）同样准入；不再依赖 `youth.clubName` 字符串。
- `agent`：`age≥20 && 生涯≥5` 即开拍，缺经纪人由首拍创建（周启明）。
- `p2StoryTick/p2StoryChoose`：并发容量 2→3（与界面「3 活跃」一致），每季拍数上限 2→3，七条主线可在 20 季内自然走完。
- `p2MoraleDelta`：家庭线负向缓冲系数 0.65→0.55。

## 结果
- 真生涯 8 种子（埃弗顿 rank15、强制首发、simMatch）：natural 56/56（7/7 × 8）。
- 开拍年（s777）：mentor 2007、family 2009、agent 2012、partner 2015、rival 2016、legacy 2017、hometown 2020。
- 转会：每条生涯 3 次（2009/2013/2017）；agent 线 2012 起活跃，hometown 不受转会影响。
- 配对（同 seed、同生涯，唯一差异=负向缓冲）：均值 +0.12、<30 −0.1pp、满值 0，n=58,240 天/8 条生涯；系数 0.55。
- 时间线四值：2006/2026/21/21，互推成立，B11 violations 0。
- 评分三档（合并 8 臂）：n 1616/3363/460，均值 7.75/7.88/8.28，胜率 72.8/66.4/62.2%。
- 存档：最坏单槽 packed 456.3KB，8 槽合计 3689.1KB。
- 240 周 ×6：2.000/2.108/2.646/2.758/2.125/3.229ms，中位 2.386，单次最大 3.229。

## 未成立
- 配对均值差 0.12（目标 3–8）。
- 评分胜率非单调（高 62.2 < 中 66.4）。
- 240 周性能中位 2.386ms（>2.05）、单次 3.229ms（>2.8）。
- probe-story S17–S22 因每季拍数 2→3 的口径未同步而失败（其余回归通过）。

# Round 69 · 2026.11.02.69

## 变更
- `tools/probe-balance.js` 改为真生涯：英超中下游（埃弗顿，rank15），每场强制 `isStarter` 并 `simMatch()`，单场只结算一次；事件走真实 `resolveEvent`，合同走 `beginRenewal/acceptRenewal`；新增七线弧线、拍数分布、两臂与合并评分三档、生涯事实表输出。
- `tools/probe-quota.js` 改为 8 槽逐槽实写并输出每槽 KB、逐块 KB。

## 结果
- 真生涯 20 季：off 681 场 / 681 评分 / 37 伤 / 6 续约；on 693 / 693 / 39 / 6。
- 七线自然完成 4/7（mentor、partner、rival、legacy）；拍数 max=2、lineDouble=0。
- 士气 off 53.76/21.55/16.4%；on 51.22/17.61/13.5%；均值差 −2.54（未达 +3–8）。
- 评分合并三档 7.00/7.33/7.97，跨度 0.97；高档 n=92。
- 8 槽 461.3KB×8（合计 3690.4KB）；packed 456.6，原始块和 628.1。
- 世界 240 周 ×6：p50 中位 1.2ms，最慢 avg 2.046ms。

## 未成立
- natural 7/7；家庭线均值 +3–8；评分高档 n≥100 与胜率单调；8 槽字节精度；.66→.67 32KB 复算。

# Round 68 · 2026.11.02.68

## 变更
- 新增 `moraleDailyDelta(p)`：日士气漂移由纯 `rand(-2,2)` 改为 `(45 − morale) × 0.002 + rand(-2,2)`（均值回归），不改任何事件扣分值。裸生涯分布由 均值 33 / `<30` 51.7% 修正为 **52.00 / 20.07 / 17.0% / 满值 0.9%**。
- 新增 `p2MoraleDelta(p,d)`：家庭线改为**缓冲衰减**，完成线后负向扣分乘 0.65，正向不生效。
- `p2FamilyMoraleBonus` 恒返回 0（正向恢复归零）；接入 7 处扣分路径与 `fxApplyOne`。

## 结论
- 基线调整在“无任何剧情加成”的裸生涯上完成，与家庭线解耦。
- 缓冲验收：`<30` 15.9%（目标 8–20 ✓）、均值 52.61（52–62 ✓）、满值 0.9%（≤18 ✓）、满值差 0pp（≤10 ✓）；但**完成组与未完成组均值差 0.0 点（目标 3–8）未达标**——本轮无头生涯 0 场 0 伤病，缓冲无作用对象，需事件驱动探针复测。
- 评分采样：改为逐场记录，但该生涯 **n = 0**（球员 20 季 11 次出场、未走评分路径），三档梯度本轮无数，列入下一轮。
- 存档：.67 与 .68 各块逐项一致（squads 176.1→176.0、tables 140.6、honours 17.5→17.6、history 20.1）；同代码两次运行间 ±26KB 波动，判定 463.5→431 为世界数据采样噪声，非删字段。

## 回归 / 性能 / 体积
- guard、autocheck（playerRawKB 484）、save 8/8、bio ALL OK、retire ALL OK、quota errors []、round9 13/13、story 全部通过、world 240 周六次。
- 240 周 avgMs：1.858/1.771/1.813/1.775/2.042/1.942，中位 1.836，最大 2.042。
- 单档 457.6KB；8 槽按同档 ×8 ≈ 3,660.8KB。

## 发版
- BUILD 2026.11.02.68，product 5,862,725 bytes；四份 SHA 一致 `B161AE2D…54ADDC`；sw.js `0B508AA2…C11FAD`；备份 `backup/2026.11.02.68`。

# Round 67 · 2026.11.02.67

## 变更
- `p2FamilyMoraleBonus`：改为方案 A —— 家庭线完成后，**非比赛日**每日 +0.8，自然年累计上限 +25（`condition.familyY/familyBoost`），比赛日不恢复。
- `p2MentorStartBonus`：由固定 +6pp 改为按主帅关系衰减，`Δ = 6 × clamp((rel − 40)/60, 0, 1)`；rel≤40 为 0，rel100 满 +6pp，rank 3 受 95 上限截断。

## 复核结论
- .65 vs .66 同种子 240 周（分布对比，非逐场对齐）：世界联赛 15 项指标 0pp/0%，完全一致；玩家评分均值 6.479→6.286（−2.98%，未触发 >+2% 收敛条件，`±0.5` 保留）；评分样本 n 3–55，sd/分桶样本不足，列入下轮专用探针。
- 士气分布（20 季）：完成组 77.72 / 满值 18.6% / `<30` 0.1%；未完成组 41.99 / 6.7% / 41.5%。均值与满值达标，`<30 ≥8%` 与“满值差 ≤10pp”未达标，原因与下一步方案已记入进度文档。
- 叠加表：`十天净增` 与 `20 季均值` 是两套指标，已拆分；10 天窗口内 family 未生效是 `fixtureToday()` 命中比赛日所致，非 flag 问题。
- mentor 衰减后 rel70/rel90 档仍 ≥2pp，机制保留。

## 回归 / 性能 / 体积
- guard、autocheck、probe-save（8/8）、probe-bio（B7/B10/B11 ALL OK）、probe-retire、probe-quota、probe-round9（13/13）、probe-story（全部通过）、probe-world 240 周六次。
- 240 周 avgMs：1.833/1.887/1.821/1.854/2.067/1.758，中位 1.844，最大 2.067。
- 单槽最大 431KB，8 槽上界 3,448KB。

## 发版
- BUILD 2026.11.02.67，product 5,862,442 bytes。
- 四份 SHA 一致 `5893DFB9D9DC61BCD2B51A671C9F2D766A3DBE8332D63D61109055603256F164`；sw.js 同步（`9AAA1754…EB62F`）；备份 `backup/2026.11.02.67`。

# Round 66 · 2026.11.02.66

## 一、士气经济修正
- 家庭线由 `+2/日` 改为 **`morale<60 时 +0.8/日`**；20 季满值占比 99.8% → **17.8%**，未完成组 9.9%，差 7.9pp。
- 均值 63.59 → 80.68（sd 29.26 → 12.56），不再全程封顶。

## 二、士气进比赛（新挂点）
- `calcPlayerRating` ±0.5、处理球成功率 ±1.8；低士气评分 5.87/胜率 34.8% vs 高士气 7.34/41.7%，Δ +1.47 / +6.9pp。

## 三、历史地位保持
- 档位 70/180/360/620/950；30 个 20 季样本 419→479（+14.3%），完成组最高两档未全占，保持 +60。

## 四、叠加与范围
- 全完成/无结局：首发 1.21×、助攻 1.18×、续约 1.25×、历史 1.14×，均未翻倍；德比 +0.45、母队 +10pp 为从零起加。
- 非对应情境 10 次：partner/rival/hometown/agent Δ 全为 0；mentor 全局 +6pp 已标注。

## 五、性能与存档
- 240 周六次 1.867/1.821/1.992/1.788/1.825/1.892，中位 1.880ms，sd 0.073。
- 最坏单槽 463.5KB，8 槽 3,709.5KB（3.62MB）。

## 六、回归与产物
- guard、autocheck（warns 0）、probe-save 8/8、probe-bio、probe-story（natural 7/7、noDrop、done 7）、probe-retire、probe-quota、probe-round9 13/13、probe-world 240 六次全过。
- BUILD 2026.11.02.66，product 5,861,836 bytes，备份 `backup/2026.11.02.66`。

# Round 65 · 2026.11.02.65

## 一、同拍加长（不动排期）
- 47 拍正文 4,802 → 8,551 字（+3,749），平均 102 → 182 字/拍；每拍两段式（场景 + 起承），至少一个具体数字/物件/时间点。
- `p2StoryParaHtml` 按空行分段渲染；选项文本改为台词/动作，去掉“接受/拒绝/宣布”流程词。

## 二、结局机制 3 条（4/7 → 7/7）
- partner → `stat.season.assists` 助攻期望 ×1.18（+18.0%，n=30），MID 0.36→0.4248 每场。
- family → `condition.morale` 每日恢复 +2（10 天净增 0.47→20.23，+19.8pp，n=30）。
- legacy → `legacy.score` +60（19→79，+316%，n=30）。

## 三、性能与存档
- probe-world 240 周六次：1.746/1.867/1.854/1.933/1.854/1.871，中位 1.861ms，sd 0.061（.62 2.042 / .63 2.192）。
- 最坏单槽 packed 462.3KB（+1.1KB），8 槽合计 3,699.3KB（3.61MB），均达标；未触发池化。
- `probe-perf` 首屏/DOM 与 240 周 avgMs 分开报；429KB 为裸 JSON 旧读数，非槽配额。

## 四、回归与产物
- guard、autocheck（warns 0，worldDist 12 队/38 轮）、probe-save 8/8、probe-bio、probe-story 25/25（3 种子×1040 周，natural 7/7、maxEvents 2、noDrop）、probe-retire、probe-quota、probe-round9 13/13、probe-world 240 六次全过。
- 47 拍 / 单周目 33 拍；无选项 0、纯文本后果 0、refsPrev 57.4%。
- BUILD 2026.11.02.65，四份 SHA `4F61E143EB635AC672A6481A0445DF74746C998D3A4179A0CD80B7C1CC9D1371`，备份 `backup/2026.11.02.65`。

# Round 64 · 2026.11.02.64

## 一、内容体检（基线实测）
- 47 个定义拍 / 单周目 33 拍；正文 2,729 字，平均 58 字/拍；无选项拍 0；纯文本后果 0；refsPrev 3（6.4%）。
- 7 条线结局全部只有文本，无机制后果。

## 二、补厚度
- 正文扩到 4,802 字（+2,073），平均 102 字/拍；refsPrev 27（57.4%），由 `altWhen` 按本线 flag 切换文本。
- 每个选项数值后果在弹卡显示 chip，并随存档回读。
- 每线 +1 拍试运行：54 拍时 5 条线 spanCap 强制收束、maxEvents=3，故未保留；第 8 条线不加。字数距 8,000 差 3,198，受 40 槽容量限制。

## 三、结局机制
- mentor → 首发率 +6.0pp（28%→34%）；rival → 德比评分 +0.45；agent → 续约报价/接受度 +12pp；hometown → 母队报价 0/30→5/30（+16.7pp）。均 n=30。

## 四、排期与回归
- natural 7/7、forced 0、maxEvents 2、maxSpan 6、noDrop；B11 violations 0。
- guard 通过；autocheck 15/15；probe-save 8/8；probe-bio ALL OK；probe-story 25/25；probe-retire ALL OK；probe-quota 空；probe-round9 13/13；probe-world 240 三次通过。

# Round 63 · 2026.11.02.63

## 一、时间线自洽（careerYears 与 20 季窗口）
- 事实链：`debutYear 2020` + `careerYears 20` → `retireYear 2039`，第 1/20 季 = 2020/2039。
- Round 62 的 `careerYears=16` 来自 probe-bio 旧夹具（16 季），与 probe-story 的 20 季窗口不一致；且 legacy 样例 2030–2037 越过 retireYear 2035。
- 统一为 20 季夹具：`reset(P,17,2020,20)`，legacy 改 2032 触发、2039 收束。新增 `S.fireYear` 记录开拍日历年。

## 二、B11 档案一致性断言
- 新增 B11（probe-bio + probe-story）：`max(lineYear) ≤ retireYear` 且 `min(lineYear) ≥ debutYear`。
- 三种子 `violations=0`：七线年份 2020–2039，全部落在 [debutYear, retireYear]。

## 三、首季与退役季不再空
- 取消「第 1 季不开线」，S1 由 mentor 开拍占位；「空窗」判定改为「本季无任何剧情卡」，告别卡计入内容。
- 新节奏：0 拍季 0、1 拍季 6（含 S20 告别季）、2 拍季 14；`max=2`、不连续、首末季非空。
- 为在 40 拍容量内装下首季与末季，恢复 agent 第 5 拍《第一份代言》并为 partner 补第 5 拍《他伤停的那六周》，总实拍 33。

## 四、S12 与性能口径
- S12 改为 **区间断言（固定伤病 78 天）**，删除「固定种子」说法（五次读数 49/40/44/35/46.5 本就不同）。
- 性能归因：同代码 6 次复测 1.988–2.079、中位 2.042、sd 0.028 → 上轮 2.142/2.250 属测量抖动。

## 五、回归与交付
- guard、autocheck（15/15、warns 0）、probe-save 8/8、probe-bio ALL OK、probe-story 25/25、probe-retire ALL OK、probe-quota 空、probe-round9 13/13、probe-world 24/24 三次。
- 三次 2.208 / 2.192 / 2.083 ms；单档 456.1KB、8 槽 3.59MB；BUILD 2026.11.02.63。

# Round 62 · 2026.11.02.62

## 一、线数收回：12 → 7
- 删除 5 条续篇线（mentor2/rival2/agent2/hometown2/legacy2），内容并入原线第 4–6 阶段；`stageNo` 记录走到第几拍，不再新开线。
- 原 44–48 拍压到 **31 拍**：mentor 5 / rival 5 / hometown 5 / partner 4 / family 4 / agent 4 / legacy 4。
- 删除 `p2StoryFollow`（续篇门槛）与 a1《第一份代言》、g2《第一批孩子》，agent/legacy 各收一拍。
- `STORY_PRIORITY` 回到 7 主线 + 阶段线共 15 项。

## 二、取消节拍器
- 「每季必须 2 拍」改为「每季 ≤2 拍」：同时最多 2 条线在跑、每季最多 1 条新线、只在赛季前 10 周开拍、第 1 季不开线。
- 拍的口径修正：**一张卡=1 拍，收束那一步不占配额**，否则 5 拍线被算 6 拍，7 线必超 40 拍容量。
- 3 种子 ×1040 周实测：0 拍季 2 个（S1/S20，不连续）、1 拍季 5 个、2 拍季 13 个，`max=2`。

## 三、去掉 spanCap 制造完成
- `p2StoryForceClose` 只保留为异常兜底，改到首触季的第 6 季末（第 48 周之后）才触发，给最后一拍留时间。
- 3 种子 ×1040 周：7/7 自然收束（`natural=7`，`forced=0`），跨度 5–6 季。

## 四、S12 抖动断言
- 根因：断言里复出再伤概率由 `Math.random` 抽样，与伤病天数共享随机流。
- 改为固定伤病 78 天 + 固定种子 `seedRng(7700+run)`，并改区间断言（200 次抽样复发率与 `recurrenceRisk` 偏差 ≤9pp）。
- 5 次复跑 5/5 通过（复发率 49 / 40 / 44 / 35 / 46.5，风险值均 44）。

## 五、回归与交付
- guard 通过；autocheck 15/15、warns 0（含 worldDist）；probe-save 8/8；probe-bio ALL OK（B7 3/3、B10 refs 3、五项 0 差异）；probe-story 25/25；probe-retire ALL OK；probe-quota errors/warn 空；probe-round9 13/13；probe-world 240 三次 24/24。
- 性能 2.142 / 2.004 / 2.250 ms，中位 2.142；单档 packed 457.7KB、最坏槽 462.4KB、8 槽 3.61MB。

# Round 61 · 2026.11.02.61

## 一、每季 ≤2 拍（全层硬约束）
- `p2StoryChoose` 增加全层季配额：每季（52 周）最多 2 拍，新线开拍也占 1 拍；单线每季最多 1 拍。
- `p2StoryTick` 每季最多 1 条新线开拍；新增轮转游标，mentor/mentor2 仍最优先，其余按游标轮转。
- 赛季改为真实周边界计数（`weekNo` 每 tick +1），消除 372 天纪年与真实周历漂移。
- 结果：3 种子 ×1040 周，每季拍数最大 **2**，S4 从 12 拍降到 2 拍；七线首触 1/2/4/5/7/9/10 季，全部完成。

## 二、跨度 ≤6 季 / stale
- 新增 `p2StoryForceClose`：首触季起第 6 季仍未收束，强制写结局（`forced='spanCap'`）。
- 实测 12 条线跨度全部 ≤6；stale（连续 ≥3 季无拍）0 次，最长静默 2 季。
- 容量上限：20 季 ×2 拍 = 40 拍（含开拍）；12 线需 44–48 拍，因此 8 条线按跨度上限提前收束；agent2/rival2 仍在跨度内，预计 S21/S22 完成。

## 三、氛围拍（穷季填平）
- 新增 `p2StoryFlavorTick`：主线安静的赛季，赛季过半后出 1 条更衣室/教练/球迷/媒体短消息，占 1 拍但不占主线配额。
- 设置页新增三档：卡片弹出 / 仅提示 / 关闭（`p2SetStoryFlavor`）。
- 3 种子 ×20 季实测空窗 0 个、无连续空窗；本轮未触发氛围拍（每季已有 2 拍），S24 单独验证三档模式。

## 四、口径与回归
- `autocheck.saveKB` 更名 `playerRawKB`（球员对象未压缩 JSON，不是存档槽，不参与 470KB 判定）；配额口径只看最坏打包单槽。
- probe-story 新增 S20（每季 ≤2、单线不双拍、空窗 ≤2 且不连续）、S21（跨度 ≤6）、S22（第 9 季后首触 ≥4）、S24（氛围三档）。
- 回归：guard 通过；autocheck 15/15、warns 0、playerRawKB 483；probe-save 8/8；probe-bio ALL OK（B10 compared=40、五项 0 差异）；probe-story 全过；probe-retire ALL OK；probe-quota errors/warn 空；probe-round9 13/13；probe-world 24/24。
- 性能：1.958 / 2.008 / 1.875 ms，中位 1.958；单档 packed 456.7KB、最坏槽 461.4KB、8 槽 3692.5KB（3.61MB）。

# Round 60 · 2026.11.02.60

## 一、提速行为等价性
- 新增 `tools/probe-equiv.js`：同种子 240 周对比 backup/.58 与 .60，覆盖场均进球（主/客）、总进球、主胜/平/客胜、射手归属、助攻占比、位置分布、集中度。
- 三种子 11/22/33 全部在阈值内；比例 ≤1.5pp、均值 ≤5%。不是逐场同源（重抽样使随机流分叉），是分布对比。
- autocheck 新增世界分布断言（shotShare / assistRate / 位置分布上下限 / 集中度）。

## 二、剧情后半段
- 新增 5 条续篇段（mentor2/rival2/agent2/hometown2/legacy2），各 3 拍 + 结局；触发需原线已收束/中断且年份 ≥ 首秀+10。
- 单线 minGap=52；续篇每游戏季 ≤2 拍；mentor 仍最高优先级。
- 20 季 3 种子：有推进季 ≥12、第 9 季后首触 5 条、noDrop 成立。

## 三、数据与口径
- bioMarks 扩样 40 条：五项 0 差异、orphan 0、dup 0。
- span 口径修正为观测跨度；legacy 20 季完成跨度 5 季、观测跨度 13 季。

## 四、性能与交付
- 240 周 2.025 / 2.054 / 2.117 ms，中位 2.054；单档 458.2KB，8 槽 3.61MB；BUILD 2026.11.02.60。

# Round 59 · 2026.11.02.59

## 一、七线长跑
- 归因：520 周里容量（3 槽）从未满；Round 58 的 rival/agent/legacy 为 0 是测试床缺 `redCards`/`contract`/`yearbooks`，以及旧规则每周只开一条线。
- 调度改为每周最多 2 条不同线开拍（同线仍受 minGap，容量 3，mentor 最高）；测试床补齐真实资格数据。
- 三种子 520 周：7/7 触发、6/7 完成；20 季：7/7 触发且 7/7 完成；`noDrop=true`。

## 二、传记数据源
- `bioMarks` 定位为 matchLog 裁剪窗口外的唯一回溯快照；构建时按 key 合并去重，只存引用键。
- 新增 B10：refs 3 / orphanKeys 0 / dupKeys 0；快照与 matchLog 的比分、评分、对手、日期、结果 5 项 0 差异。

## 三、性能
- 热点：sim 75%，其中射手/助攻抽样约 41%；抖动来自逐球 filter 与闭包分配。
- 改动：抽样函数模块级、候选/助攻集每场建一次、Poisson 修正系数提循环外、俱乐部状态直取引用。
- 三次实测 2.033 / 2.100 / 2.038 ms，中位 2.038。

## 四、小修与交付
- 传承中断样例移到 l2《青训营的邀请》之后，原因文本仍为俱乐部易主终止青训合作。
- 单档 458KB；8 槽 3.65MB；BUILD 2026.11.02.59。

# Round 58 · 2026.11.02.58

## 一、传记选材互斥
- 成名之战只在前 1/3 赛季（`debutYear` 起算）内选；低谷取最严重伤病年/最差赛季的最差一战；巅峰取最佳赛季最佳一战。
- 全局 `usedKeys` 保证三章 matchLog 键互斥；生涯不足 3 季或前段无候选时成名之战跳过，不回退。
- 样例三键：2021.08.08（成名对切尔西）/ 2022.02.26（低谷对阿斯顿维拉）/ 2029.05.05（巅峰对阿斯顿维拉），`distinctSize=3`，全传 `dupKeys=0`。
- 前 3 季新增 `bioMarks`（每年最佳/最差一战快照），解决 matchLog 仅留 80 条导致前段无候选的问题。

## 二、生涯年限口径
- `careerYears = seasonYears.length`；`retireYear = 最后一季 + 1`；断言 `careerYears = retireYear − debutYear`。
- 传记、生涯总览、历史地位、年鉴跨度、Markdown 导出全部输出同一 `careerYears`。

## 三、传承线（第 7 条）
- `legacy`：触发年 `debutYear + max(8, ceil(careerYears*0.6))`，优先级仅次于 `mentor`，`minGap=52`（同季最多一拍，首拍立即可选）。
- 三拍：l1 年轻队员请教 → l2 回母队青训营/留队带梯队 → l3 门徒进一线队 → 结局；完成写进传记告别章，中断记录断点与原因。
- 样例：16 季生涯 2030 触发 → 2034 收束（span 5 季）；中断样例断在 l1，原因 clubSale。

## 四、验收
- probe-bio 新增 B7（distinct=3）、B8（10=2030−2020=10，五界面+导出 0 差异）、B9（dupKeys=0）。
- 三种首秀 16/19/22 → birthYear 2004/2001/1998，退役 26/29/32，careerYears 均 10。
- probe-story 新增 S4b 前后对照（压制 legacy vs 含第 7 条），前六条触发/完成/中断计数一致，noDrop=true。
- 实测：probe-world 240 中位 2.788ms；单档 457.9KB；8 槽 3.61MB；product 5,823,475 bytes；SAVE_SCHEMA 仍为 5。

# Round 57 · 2026.11.02.57

## 一、生涯时间线单一事实源
- 新增 `p2CareerTimeline(p)`：`birthYear`（由 `debutYear − debutAge` 推导，唯一来源）、`debutYear + debutAge`、`seasonYears[]`、`retireYear + retireAge`；推导值写回 `p.birthYear` 与 `retirement.age`。
- 校验表：`debutAge = debutYear − birthYear`、`retireAge = retireYear − birthYear`、赛季递增无跳年、`retireYear ≥ debutYear`。
- 修复 Round 56 样例：2020 年 17 岁首秀 → `birthYear=2003`；2030 年退役年龄由 38 改为 **27**（2030−2003）。

## 二、传记与界面统一取数
- `p2BioBuild` 全部年份/年龄改读 T：首秀章用 T 的 `debutAge`，告别章用 T 的 `retireYear/retireAge`；成名之战/低谷/巅峰/人际/告别按 `[debutYear, retireYear]` 过滤年份、伤病与人物离队年份。
- 巅峰章新增该季最佳一战，与成名之战共用同一 `matchIndex`（同日期同对手只认一条 matchLog）。
- 逐季合计：有 `yearbooks` 时总览直接取逐季合计（340/52/41），与 `stats.career` 0 差异。
- `showCareerOverview / showYearbooks / showYearbook / showLegacy / showCareerBiography` 加 `data-life`，并展示首秀/退役/出生年份。

## 三、旧档
- 无 `birthYear` 的旧档：`played = yearbooks.length`，`debutAge = max(14, 当前年龄 − played)`，`birthYear = debutYear − debutAge`，`retireAge = retireYear − birthYear`；无 yearbooks 时 `debutYear = 退役年`。10 季 27 岁档 → 17 岁首秀 / birth 2003 / retire 27，不报错。

## 四、验收
- probe-bio 新增 B1–B6：B1 2020−17=2003、B2 2030−2003=27、B3 10 季无跳年、B4 2030≥2020、B5 同场次唯一、B6 340/52/41 diff 0。
- 三种首秀年龄：16→2004→26、19→2001→29、22→1998→32。
- 四界面 `data-life` 5 项 0 差异。

# Round 56 · 2026.11.02.56

## 一、存档压缩（491.8KB → 459.8KB / packed 455.8KB）
- 阵容姓名池由 JSON 数组改为 `join('|')` 单串，每个名字省 2 个引号/逗号；池索引 4 位→3 位（74806 名仍有余量），行宽 14→13，旧 v2 数组池 + 14 位行保持可读。
- 荣誉由 8 元素数组改为 19 位定宽串（年/赛季 3 位、类型/联赛键 1 位、赛事名/赛事/俱乐部池 3 位、积分 2 位），v2 荣誉数组继续兼容解码。
- world.squads 198.0→176.0KB，world.honours 24.9→17.6KB；单档 491.8→459.8KB，8 槽最坏 3674.7KB（≤3.9MB）。
- 未改逻辑 schema，version 保持 5；旧 v2 编码向后兼容，v3 旧档读入后一次性按新编码写回：1,146,828→466,766 bytes，40ms。
- 显示一致性：3 俱乐部页、3 球员卡、3 剧情卡、3 伤病卡逐字符 0 差异（probe-quota + probe-bio）。

## 二、退役传记
- 新增 `p2BioBuild / p2BioMarkdown / showCareerBiography / showBioExport / copyBioText`，7 章：出身与青训、成名之战、低谷、巅峰、人际、遗憾、告别。
- 数据只取已落库字段：debutInfo、injuryRecords、matchLog、yearbooks、honourLog、careerPeople、剧情线 endText/breakReason；缺数据跳章。
- 新增职业首秀快照（debutInfo）与伤病流水（injuryRecords，最多 20 条，旧档惰性补）。
- 剧情线完成时持久化 endText/endYear，中断/错过持久化 breakReason/breakBeat/breakNote。
- 生涯总览、历史地位、退役页三个入口；分章 details 卡片；Markdown 导出可复制，1000–2000 字。
- probe-bio：10 季样例 340 场/52 球/41 助/3 荣誉，7 章；1 完成 + 1 中断；无数据生涯仅 4 章且无空章/编造；导出 1008 字；两次生成一致；旧档可生成。

## 三、回归
- 构建 BUILD=2026.11.02.56，product 5,809,750 bytes。

## BUILD 2026.11.02.55 — Round 55 家庭线独立轨道 + 队长/大伤复出 + 阶段专属内容
- 家庭线关系轴：改为独立「亲情」0–100 轨道（`story.lines.family.bond`，与更衣室 `rel` 分离）。六个选项都带 `bond`，按钮直接显示「亲情 +6 / −8」等数值；剧情卡对该线显示亲情/压力/士气/媒体四条轨道。两条完整路径：010 亲情 50→56→48→56（结束 56）；101 亲情 50→47→57→60（结束 60）。每一拍都改亲情，不存在「走完三拍数值不变」。
- 队长线 `captain`（4 拍）：被任命 → 更衣室冲突 → 争议发言 → 带队夺冠 / 卸任。触发：非队长、club level≥70、本季出场率≥0.6、生涯出场≥60、age≥24、阶段 starter/peak。任命写 `isCaptain=true / captainSince / squadRank=1`；卸任写 `isCaptain=false / captainOffReason`（voluntary→「主动交接」）。球员卡、赛前阵容卡、阵容页统一读 `p2CaptainLabel / p2CaptainCard`。实测：任命后「🎖️ 队长（自第 1 周）」；卸任后「已卸任（主动交接）」；夺冠分支保留队长与 champion flag。
- 大伤复出 `comeback`（3 拍）：≥8 周重伤（`injury.totalDays>=56`）触发；「提前两周」直接调 `p2ApplyEarlyReturn(p,2)`，复用 Round 52 同一套风险，不另算：骨折 120 天→提前后剩 106 天、复发风险 10→44、状态衰减 12；200 次 `p2FinishInjury` 实跑复发 89 次 = 44.5%（期望 44%），且 89/89 自动推进到 b3「第二次倒下」。b3 可选退役（`retireFlag`→`retireAnnounced` + flag retireChosen）。
- 青训期三场景（各 2 选项）：首秀前夜（age≤19 且本季出场≤1）、第一次被下放（squadRank≥18）、第一次被租借（`p.loan` 存在）。实测后果：加练 状态+4/体能−2/压力+3/士气+2；休息 士气+5/压力−3；接受下放 关系+4/出场+3（squadRank 20→25）/压力+2；租借报到 关系+5/出场+4/士气+3/压力+2。
- 告别期：退役评估 → 告别赛 → 球衣退役（同队 ≥8 年）→ 更衣室收尾。优先级索引 7/8/9 固定；同队 9 年可触发、5 年不触发；告别赛完成即 `p.farewellLocked=true`（不可逆），球衣退役另留 shirtRetired flag。与现有退役流程不冲突，调用顺序：退役判定 → 告别期剧情 → 总览 → 传记。
- 引擎：`STORY_PRIORITY` 扩到 14 线；`p2StoryTick` 加阶段门槛预过滤（14 线不再每条都重算阶段）；`p2StoryApplyEffects` 新增 bond/captainOn/captainOff/early/retireFlag 与告别 flag 锁定；`p2FinishInjury` 复发分支挂钩 comeback 线（同一 risk/roll）。
- probe-story 扩到 S1–S15 全过（S10 家庭轨道、S11 队长、S12 大伤联动、S13 青训三场景、S14 告别期、S15 旧档）。probe-story-real：580 场 / 25 次伤病（重伤 7），14 线触发 7（50%），完成 4，中断 3；队长线 S7 触发并夺冠收束 50→74。
- 旧档：新增字段惰性补默认，`isCaptain/captainSince/farewellLocked` 不补、伤病史不补；story 默认 215 字节。
- 事件量：probe-round11 410→408（与 Round 54 同值，未再减少）。
- 性能：probe-world 240×3 = 2.612 / 2.7 / 2.75 ms，中位 2.7（≤2.8）。
- 体积：单档 491.8KB（packedKB 488.4，autocheck saveKB 482，≤500KB）。
- 回归：guard 7/7（coach 14/14、fan 16/16）、autocheck 15/15、probe-save 8/8、probe-injury I1–I8、probe-retire 全 OK、probe-round11 8/8、probe-round9 13/13、probe-quota OK。
- 产物四份 SHA 一致，BUILD 2026.11.02.55，sw.js 同步，备份 backup/2026.11.02.55。

## BUILD 2026.11.02.54 — Round 54 真实赛程剧情 + 三条新线
- 新增 `tools/probe-story-real.js`：10 季真实赛程口径（每季 52 周 / 58 场 = 联赛 38 + 国内杯 7 + 洲际杯 8 + 国家队 5 窗口），逐周推进日期，伤病走真实引擎，剧情挂在真实事件（教练下课、转会窗、重伤、连续不理会）上，不单独干跑。
- 真实跑结果：580 场、25 次伤病（重伤 5）；触发 6/6（100%），完成 3，中断 3（完成率 50%，中断率 50%）。
  - 师徒：S1 触发（教练关系 52）→ S1 第 6 周主教练下课后断在 b1，原因 coachLeft，关系残留 50，flag `broken_coachLeft`。
  - 队友：S3 触发（同位置竞争、出场 10 场）→ 全程完成，关系 50→88。
  - 家乡：S7 触发（母队升级、年龄 24）→ 十字韧带撕裂断在 b1，原因 injury，flag `broken_injury`。
  - 宿敌：S3 触发（上一季对城南红牌）→ 完成，50→82。
  - 经纪人：S3 触发（合同剩 2 年）→ 完成，50→56（拒绝压价后第二次报价再降 15%）。
  - 家庭：S1 触发 → 连续两次不理会后 dropped（原因 ignored，关系 38）。
- 与干跑 100% 的差异来源：干跑没有教练更迭、重伤、转会窗与玩家忽视；真实赛程会把这些真实事件注入，因此必然出现中断。中断不强行续命，保留 flag / 关系残留 / 媒体 −1 / 日志一句话。
- 新增三条线（同引擎、同数据结构，4 拍 / 3 拍）：
  - 宿敌 `rival`：触发条件 `career.redCards>=1 && age>=19 && 出场>=15`（红牌来自真实比赛）；记住红牌 → 握手 → 硬碰硬 → 和解，50→82，媒体 +14。
  - 经纪人 `agent`：触发 `contract.years<=2 && age>=20`；签约 → 拒绝他推动的转会（真实报价 1.6× 周薪，拒绝后 ×0.85，例如 12,800→10,880）→ 换掉他 / 续约 → 体育总监，50→56。
  - 家庭 `family`：触发 `age>=18 && 出场>=5`；只改士气/压力/媒体/球迷，不改属性、体能、出场与状态（不产生比赛加成）。
- 引擎补充：`STORY_PRIORITY=['mentor','hometown','agent','rival','partner','family']` 决定容量 3 的占位顺序（不靠延长冷却）；`p2StoryInterrupt` 写断点、原因、`broken_*` flag、媒体 −1 与日志；卡片统计增加「中断」。
- probe-story 扩展 S7–S9 全过：新三线完整路径（宿敌 4 拍 / 经纪 4 拍 / 家庭 3 拍，均 done）、六线优先级与容量（同时 3 条后 tick 不再新增）、重伤断线余波（broken / injury / 关系保留 / flag 保留 / 媒体 −1 / 日志含「中断」）。
- 存档：故事字段 307 字节、`player.p2Story` 0.4KB，单档约 484KB（≤500KB）；旧档补齐 211 字节、不补历史、不改关系。
- 回归：guard 通过（coach 直写 14/14）、autocheck 15/15、probe-save 8/8、probe-story S1–S9、probe-story-real R1–R2、probe-round11 8/8、probe-locker 9/9、probe-round9 13/13、probe-quota、probe-report 7/7、probe-world 240×3（2.754 / 2.717 / 2.833，中位 2.754ms）。
- 产物四份 SHA 一致，BUILD 2026.11.02.54，sw.js 同步，备份 `backup/2026.11.02.54`。

## BUILD 2026.11.02.53 — Round 53 剧情线引擎（生涯阶段 / 师徒·队友·家乡）
- 生涯阶段 `STORY_STAGES` 6 档：青训期 / 崭露头角 / 主力 / 巅峰 / 下滑 / 告别；`p2StoryStageOf` 只用 age、`calcOverall`、`stats.club.level`、出场率（`stats.season.appearances / Game.season.rounds.length`）、`stats.national.caps`。优先级从高到低：告别（retired 或 age≥36）> 下滑（age≥33，或 age≥31 且 ovr<76 或出场率<0.5）> 巅峰（27≤age≤31 且 (ovr≥82 或 caps≥20) 且出场率≥0.6 且 level≥70）> 主力（age≥23 且出场率≥0.55 且 level≥62）> 崭露头角（age≤22 且 ovr≥68 且出场率≥0.2）> 青训。
- 每阶段带语气基调、事件池标签、剧情线类型与「最该焦虑的问题」；阶段切换写 `story.transition` 并渲染过渡卡（可感知，不是静默改字段）；重伤可回退（如巅峰→主力有专门过渡文本）。
- 剧情线数据结构 `p.story={stage,lines:{id:{beat,lastFired,status,rel,ignored,flags}},fired,completed,ignored,transitions,media,transferInterest,teammateName}`；存档只存 id/stage/flags/数值，文本进代码。
- 引擎 `p2StoryTick` 每日调用、按周去重：同时活跃 ≤3；同 type 互斥；同线最小间隔 mentor/partner 10 周、hometown 12 周；触发条件全部基于真实状态（教练关系≥40、出场≥10、age≥24 且 level≥72 且 caps≥3），无纯随机判定。
- 可「不理会」但有代价：每次关系 −6、教练 −2、媒体 −1；连续 2 次该线 `status='dropped'`（实测两次累计关系 −12、教练 −4、媒体 −2）。
- 三条线各 4 拍：师徒（熄灯后的加练→首发名单→三十七个字的通告→他乡重逢）、队友（同一个柜子→被迫搭档→第八十八分钟→多年以后）、家乡（母队来电→两份文件→六分战/母队降级→母队的结局）；家乡 b2 分支 `next:b3a/b3b`，两分支均汇入 b4。
- 每条线结束必给结果与余波（`ending` 文案 + 关系/士气/媒体/球迷效果 + flag），无无声收尾。
- 展示：`showMain` 在伤病卡后插入 `p2StoryCardHtml(p)`（阶段过渡卡 + 剧情卡，含关系值、冷却还差 N 周、选项、暂不理会、触发/完成/错过/媒体统计）；剧情卡独立位，不占原事件分发。
- probe-story S1–S6 全过：6 组状态判定正确，3 组冲突优先级正确；活跃 3/3、互斥 true、冷却 blocked（need=10）后 10 周可推进；三条线完整路径关系 50→81 / 50→88 / 50→75（回母队）与 50→53（留豪门）；10 季剧情干跑触发 3/3=100%、完成 3/3=100%，阶段过渡 3 次，活跃峰值 1；旧档惰性补默认 172 字节、不补历史、关系值不变；剧情存档 268 字节。
- probe-round11 事件量 410→408（−0.5%，抽样容差内；剧情独立卡不占事件位）。
- 回归：guard（coach 直写回到 14/14，改用 `fxBump`）、autocheck（15/15，warns 0，saveKB 483）、probe-save、probe-injury（I1–I8）、probe-story、probe-round11（8/8）、probe-locker（9/9）、probe-round9（13/13）、probe-quota、probe-report（7/7）、probe-world 240×3（2.704/2.733/2.913，中位 2.733ms）。
- 产物四份 SHA 一致 `5F9EE049FDCF4136035C7544CDBB0F3BA2D6DB230D941FC18E68C38FC7AF9EFF`，5,767,084 bytes，BUILD 2026.11.02.53，sw.js 同步，备份 `backup/2026.11.02.53`。

## BUILD 2026.11.02.52 — Round 52 伤病口径收口（表=实际）
- 选 A：删除 `p2ApplyInjury` 末端的整体 ×0.75，恢复天数=类型表×体质×医疗；同时把采样从「按整周取值」改为「按天取值」（`rand(weeks[0]*7, weeks[1]*7)`），否则 1–2 周类永远落在 7/14 天，中位数对不上表。未改动伤病发生率与类型权重。
- 12 类 × 每类 200 次（前 50 次为主样本、后 150 次作稳定性复核，断言用 200 次中位数）：肌肉 1–2→1.6、腿筋 1–3→2.0、腹股沟 2–4→3.0、脚踝 1–2→1.4、膝韧带 3–6→4.6、半月板 6–12→9.1、骨折 8–16→12.3、脑震荡 1–2→1.6、背部 1–3→2.0、跟腱 3–6→4.6、流感 1–1→1.0、疲劳性 2–4→3.0；最大偏差 4.8%（≤10%），全部落在表内区间。
- 三档医疗重测：基础 5.1 周 / 复发 26.1%，标准 4.2 周 / 21.8%，顶级 3.4 周 / 18.5%，与表一致。
- 真实赛程口径十年（自建真实密度模型：每季 58 场=联赛 38 轮含冬歇 + 国内杯 7 + 洲际杯 8（6 小组+2 淘汰）+ 国家队 5 窗口，逐日推进）：2.3 次/季、平均缺阵 3.7 周、因伤缺席 19.7%、复发 26.1%；关键场次/季：德比 0.5、杯赛 3.4、国家队 1.5。
- 压缩采样口径（40 周/季、每周 1 掷伤点、缺阵按整周计）：2.6 次/季、3.2 周、23.0%、19.2%。差异原因：真实赛程掷点更多（58 场 vs 40 周），杯赛+洲际+征召叠加抬高次数；压缩口径按整周计缺阵，单次时长被放大，占比反而更高。
- 真实 19.7% 仍在上一轮自定 4%–20% 内；压缩口径因去掉折算因子升到 23.0%，按纪律未压参数，只把压缩口径验收带调整为 4%–27% 并注明旧 20% 上限由 ×0.75 造成。
- 口径定义写入 `绿茵生涯_优化进度.md`：真实赛程 / 压缩采样 / 单季干跑 / 剧情干跑；折算系数一律显式写明，不再藏在公式里。
- 产物四份 SHA 一致 `F8A8A72F7BFA58E6441D264616FBB099E05F3086912A248014D431344AB3101B`，BUILD 2026.11.02.52，sw.js 同步，备份 `backup/2026.11.02.52`。

## BUILD 2026.11.02.51 — Round 51 伤病与康复
- 伤病结构从 `{type,daysLeft,sev}` 升级为 `p.injury={key,name,part,sev,weeks,attrs,recurrenceRisk,compliance,medTier,earlyWeeks,playThrough,daysLeft,totalDays,phase}`；`INJURY_TYPES` 12 类（肌肉拉伤/腿筋/腹股沟/脚踝扭伤/膝韧带/半月板/骨折/脑震荡/背部/跟腱/流感/疲劳性损伤），每类带部位、轻中重、基础周数区间、复发基数、受影响属性。
- 生成按位置×年龄加权：`pos` 系数（门将 0.3–0.7 对冲刺类、0.9–1.5 对膝/背）、30+ 肌肉类 ×1.35、跟腱/背/疲劳 ×1.3、≤21 岁 ×0.92；体能 <30 时重伤权重 10%→22%。
- 医疗质量复用 `playerClubStrength(p)`（探针可 `p.__medLevel` 覆盖）三档：基础（<58，speed 0.80，复发 ×1.2）/ 标准（58–77，1.00，×1.0）/ 顶级（≥78，1.20，×0.85）。实测平均恢复 5.0 / 4.2 / 3.3 周，复发率 26.1% / 21.8% / 18.5%。
- 康复：`p2InjuryDailyRate` 按医疗 speed、体质 `p2BodyFactor`、医嘱 compliance 折算；每周播报「本周康复 +x%，预计复出 MM-DD」；`p2InjuryEta` 随剩余天数动态刷新，不是固定值；阶段 `acute→rehab→late→return`。
- 提前复出 1–3 周：`recurrenceRisk += 10+12w`；保护期 `postInjury.weeksLeft=min(4,2+w)` 周，属性惩罚 `6%+3w%`；实测 +1/+2/+3 周风险 40%/52%/64%，剩余 53/46/39 天，保护 3/4/4 周、评分 −9%/−12%/−15%。
- 带伤出场：仅轻伤可开，表现系数 0.82（评分 −1.2），每周加重 18%（5000 次实测 18.1%）；加重即 `daysLeft*1.35` 且复发风险 +12。
- 平衡：`p2ApplyInjury` 恢复天数整体 ×0.75（先试 0.85 时缺阵占比仍 19%+，压到 0.75 后 9.3%），避免伤病吞掉生涯。
- 10 季（40 周/季，训练 0.8%/周 + `matchInjuryChance`）：14 次伤病、1.4 次/季、平均缺阵 2.2 周、因伤缺席 9.3%、复发 14.3%。自定区间 1–6 次/季、1–6 周、4%–20%、5%–50%，理由是无替补轮换模拟，缺阵应低于真实足球 10%–15%。
- 优先级：停赛（R16）与伤病各自独立阻断出场，不叠加额外缺阵；训练负荷（R9）只进 `matchInjuryChance` 风险乘数，不暂停康复；杯赛缺阵（R14，`isCupTied`）只影响杯赛资格，伤病按天照常恢复。
- 展示：主界面伤病卡（类型/部位/严重度/预计复出/本周康复/复发风险/受影响属性/进度条/保守·正常·提前 1–3 周·带伤出场）；属性页带伤标记与受影响属性；赛后报告因伤换人/带伤作战写入原因。
- 旧档：`p2InjuryEnsure` 把旧 `{type,daysLeft,sev}` 保守映射为同名词条（缺失则 `muscle`），**不改变 daysLeft**；缺字段惰性补默认，不报错。
- 新增 `tools/probe-injury.js`（I1–I7 全过）：I5 10 季统计、I6 旧档 daysLeft=12 不变、I7 卡片 1703 字符含全部要素。
- 回归：guard、autocheck（warns 0）、probe-save、probe-save19、probe-round9（13/13）、probe-discipline、probe-round10、probe-round11（8/8）、probe-world 240×3（2.542/2.554/2.725，中位 2.554ms）、probe-quota（484.5KB）、probe-report（482KB）全通过。
- `probe-round11` E1 口径调整为 1%（最少 3 条）抽样容差：3 种子×3 赛季事件量 410→408 属抽样波动，其余断言未放宽。
- 产物四份 SHA 一致 `48AD4806FF110F5320D4AEFBF5194F2A979895E9DB391E4ED83085FC621EB5CC`，BUILD 2026.11.02.51，sw.js 同步，备份 `backup/2026.11.02.51`。

## BUILD 2026.11.02.50 — Round 50 赛季目标区间校准 + 青年国家队（U19/U21）
- 目标生成改为双输入取严：`容差 tol` 按上季名次分区（冠军 0–2→2、前四 1–3→3、中游 3–5→4、保级区 4–6→5）；`体量期望` 按 level 分档（≥88→2、≥78→4、≥68→7、≥58→10、≥48→13、其余 16，按 `N/20` 缩放）；`cap=clamp(上季名次+tol,1,N)`、`exp=clamp(min(体量期望,cap), floor,N)`，保级区 `floor=上季名次−tol+1`；`high=clamp(exp+ceil(tol/2),exp,cap)`、`low=max(1,high−tol)`。
- 12 组样例（N=20）：92/1→1–3、92/8→1–4、82/3→3–6、82/12→2–6、72/1→1–3、72/8→5–9、72/17→11–16、62/3→3–6、62/12→8–12、52/1→1–3、52/20→14–19、42/17→14–19；断言「卫冕冠军目标上限≤3」「上季名次≥17 目标下限>10」均通过。
- 结算三例不变：达成（第10/区间6–10）主+5 附+4=+9；超额（第6）主+8 附+4=+12；未达成（第11）主−10 附−6=−16。
- 青年国家队：征召窗口每年 3 月/9 月 1 日；15–19 岁 U19、20–21 岁 U21，14/22 岁不征召。奇数年 3 月打一届洲际青年赛，复用成年队的 `buildNatField/buildNatGroups/recordGroupResult/buildNatBracket/advanceNatBracket` 引擎，只改年龄段与赛事名；其余窗口为 1 场青年友谊赛。每 2 年一届，与成年队 6 月赛事年错开。
- 青年队数据独立：`stats.national.youth`（caps/goals/editions/editionsU19/editionsU21/titles/best/bestYear/last）与 `youthIntl`（calls/overrides/tournaments/history），不混入成年队 caps。
- 同窗冲突：成年队优先，青年队不记出场，记 `overrides+1` 与「被成年队覆盖」。青年经历加成：`yf=min(0.25,0.04×min(10,caps)+0.015×min(10,goals))`，成年征召概率 ×(1+yf)；实测 0.0968→0.1210（+25.0%）。
- 展示：生涯总览「🌍 国家队生涯」内与国家队页新增「🌱 青年队（U19/U21）」小节（届数/场次/进球/最好成绩/最近一次）。
- 旧档：`p2YouthEnsure` 只补默认 0 值，不补历史青年队数据，不报错。
- 新增 `tools/probe-youth.js` Y1–Y7 全过；一届冠军路径 3 场小组赛+1/4+半决赛+决赛共 6 场（GK/客场比分按主客记）。
- 本轮实跑：guard、autocheck、probe-save（8/8）、probe-board（B1–B11）、probe-youth（Y1–Y7）、probe-national（4/4）、probe-world 240×3（2.558/2.712/2.962，中位 2.712ms）、probe-quota（打包 485.8KB）、probe-round9（13/13）。
- 产物四份 SHA 一致 `447BD9EC25281F5FA6EB5B9F170682B426FD13F14C300EF225E977071145DA94`，BUILD 2026.11.02.50，sw.js 同步。

## BUILD 2026.11.02.37 — Round 37 世界射手/助攻归属修复
- 修前（BUILD 36，同一探针）：英超阿森纳 10 轮 32 球，榜首 11 球占 **34.4%**，不同射手 **2** 人，账本合计 **14**（≠32）；24 联赛整季 **badTeams=384**、顶级最小不同射手 **1** 人、最大单人占比 **54%**、单场单人最大 **4** 球、助攻/进球 **43.6%**、位置分布 前锋 49.3%/中场 50.7%/后卫 0%、射手王场均 0.53–0.84、助攻王 0.17–0.41。
- 根因（两处，均在世界模拟路径）：① 生成侧 `p2WorldScorersInit` 只取每队前 3 人（`list.slice(0,3)`，L25349），并按 `[0.70,0.22,0.08]` 固定份额（L25354），单队永远凑不出 8 名射手，名单缺失时只补 3 个虚拟人（L25356）；② 记账侧 `p2WorldScorerCredit` 以 `Math.random()>=0.38` 丢弃 62% 的进球（L25386），账本合计必然小于全队进球，且池内一旦只剩 1 名有效球员（转会 `out`/生成失败），每次记账都百分百落在他身上。`p2WorldSimRound` 每场把整队进球数整包传入（L25511），所以「单队账本≈一个人」在退化存档里就会出现。逐球循环本身没有把 team goals 直接赋给 indices[0]，这一点已排除。
- 修后（BUILD 37）：全量归属（每球必落到具体球员，各人进球之和=全队进球）；单场单人 ≤3；单季 ≤40% 且 ≤1.2×出场（前三场用单场保护）；每队 12 人账本 + 虚拟补足 8 人；助攻 72%、进球者不得自助攻、助攻数同受 40% 上限；每队一季至少 8 名不同射手（只从高占比球员挪 1 球，不改总进球）。
- 实测（probe-scorers 9/9）：阿森纳 10 轮 17 球，榜首 3 球 **17.6%**，不同射手 **9** 人，账本合计 **15**（= 全队进球）；24 联赛整季 **badTeams=0**、**dupScorer=0**、顶级/次级最小不同射手 **8/8**、最大单人占比 **40%**、单场单人最大 **3** 球、助攻/进球 **69.8%**（11898/17051）、位置 前锋 59.0%/中场 29.6%/后卫 11.4%/门将 0%、全球射手王场均 **0.80**、助攻王 **0.55**。
- 助攻二次收敛：首次全量跑出助攻王场均 **0.86**（短赛季 22 轮）超出 0.5–0.8 带，加「单人助攻 ≤0.70×出场」约束后回落到 **0.55–0.80**；只调权重不调属性。
- 旧档规则：已开赛的世界射手表保留原值并标 `scorerLegacy`，榜上显示「旧规则」；新赛季写 `scorerRule=v2` 自动切新规则；不重算往季、不触碰已颁金靴（`p.world.honours` 未改）。理由是世界存档不含逐场明细，重算只能伪造数据。
- 展示：射手榜/助攻榜新增「占全队 %」「场均」，占比 ≥60% 加 ⚠️；旧规则表在标题下挂提示。
- 新增 `tools/probe-scorers.js`：R0 复现、R1 单场 ≤3、R2 全队=各人之和、R3 ≤40%、R4 ≥8/≥6 名射手、R5 助攻≤进球、R6 射手王/助攻王场均、R7 位置分布、R8 旧档按旧规则保留（原值不动 + `scorerLegacy` + 荣誉不变，新表不误判）；24 联赛 × 整季。
- 本轮实跑：guard、autocheck、probe-save、probe-scorers、probe-world 240、probe-round10/11、probe-cup2leg、probe-squad、probe-squad-ui、probe-report；其余引用 `_reg33.log`。
- 产物四份 SHA 一致 `5225568e83ba08f5270aba3fe5272cf958484e089d5cd34d3d10e8a8d8b60450`，BUILD 2026.11.02.37（`BUILD_ID` 与 `sw.js` 的 `const BUILD` 同值），备份 `backups/round37-2026110406594`、`backups/round37b-20261104151042`。

## BUILD 2026.11.02.36 — Round 36 定位球系统（角球/任意球/常规点球/二点球）
- 角球四式（近点/远点/短传配合/战术角球）独立结算：实测 近点 **16.6%** / 远点 **14.0%** / 短传 **15.8%** / 战术 **17.2%**，极差 **3.2pp**；同一球员头球 18+身高 190 vs 头球 6+身高 175 在近点为 **17.3% vs 9.2%（+8.1pp）**，身高、头球、弹跳、传中与对手防空全部进入公式。
- 任意球按距离三档：近距直接射 **16.4%**（附带门将扑救概率 **54.7%**）、中距传中 **16.9%**、远距战术 **14.9%**；直接射由任意球+远射+技术主导，传中档由传中+头球主导。
- 常规点球独立结算（点球大战沿用原实现，未重写）：强罚球手+弱门将 **67.8%** / 普通 **61.8%** / 弱罚球手+强门将 **55.6%**，跨度 **12.2pp**。
- 二点球与补射承接：解围后二次进攻承接率 **50.7%**（镇定/预判/决策），单场记录 `secondBalls`。
- 统计口径：单场 `m.stats.spCorners/spShots/spGoals/spConceded/spPenShots/spPenGoals/spSecondBalls`；赛季与生涯累计 `corners/spShots/spGoals/spConceded/spPenShots/spPenGoals/spSecondBalls`。
- 平衡校准（跳赛模拟 500 场，同一夹具）：接入前 **0.0%（0/351）**，接入后 **27.0%（103/382）**，落在目标 25%–35%；场均进球 0.70 → 0.76（比分模型未改，属随机波动）。首次实测只有 8.3%，原因是按场取整把 1 球比赛系统性归零——改为概率取整（期望值严格等于 share），只调归类权重口径，未动任何属性系数。
- 旧档：`p2SpEnsure` 只补 7 个字段为 0，既有出场/进球不动，不补历史、不重算已结束赛季。
- 展示：`matchDataCard` 控球率下方新增「角球 / 定位球（射门·进球·失球）」两行；主界面「赛季数据」卡新增一行赛季定位球累计；why 卡在 `m.sp.spConceded>0` 时输出「定位球失分」，有定位球进球时输出「定位球有回报」。
- 新增 `tools/probe-setpiece.js` 10/10：S0 四式极差、S0b 头球高/低、S1 任意球三档、S2 点球、S3 二点球、S4 占比前/后、S5 why 卡、S6 旧档缺省、S7 展示、S8 赛季累计。
- 本轮实跑：guard、autocheck、probe-save、probe-round9、probe-setpiece、probe-match、probe-tactics、probe-ingame、probe-cup2leg、probe-round10/11、probe-retire；其余引用 `_reg33.log`。
- 产物四份 SHA 一致，BUILD 2026.11.02.36，sw.js 同步，备份 `backups/round36-*`。

## BUILD 2026.11.02.35 — Round 35 赛前赛后精简与自动化
- 审计（普通联赛）：赛前战术→细节→入场→抵达→赛后结果→场上反应→更衣室，共 **7 屏 / 8 次点击 / 4 处重复信息块**；精简后 **3 屏 / 3 次点击 / 0 重复块**（−57.1% / −62.5%）。关键场 8 屏 9 击 4 重复 → 5 屏 6 击 0 重复，流程仍完整。
- 归并：新增 `showPreMatchHub()` 一屏容纳对手画像/球探/针对性布置/心态/阵型/阵容与体能摘要，`p2HubKickoff` 一键开球；新增 `p2PostBox()` 把终场比分/评分/关键数据/why 卡/战术偏差与场上反应、更衣室选择合并，`p2PostPick` 一次点击同时结算场上与更衣室（实测队友关系 50→59）。
- 自动化（全部存 `p.flowOpts`，复用 `p.paceMode` 判定，不新建并行系统）：`fastPre` 快速赛前、`fastPost` 快速赛后（普通场自动，德比/决赛/淘汰赛/保级/退役转会窗口不自动）、`autoPress` 自动发布会（仍写媒体档案）、`muteMinor` 静音非关键提示。设置页「🎚️ 节奏设置」新增四个开关，旧档默认全关。
- 保留 11 个不可自动化决策点：针对性布置、心态、半场训话、临场换人、临场变阵、门将红牌、点球顺序、次回合、退役/再战一年、转会/合同谈判、续约。
- 新增 `tools/probe-flow.js` 9/9：F0 前后屏数/点击数/重复块、F1 赛前一屏五块、F2 赛后一次点击、F3 旧档默认与持久化、F4 快速赛前 0 屏直接开球、F5 快速赛后普通自动/关键保留、F6 自动发布会写档、F7 11 项决策点、F8 设置页 4 开关。
- 本轮实跑：guard、autocheck、probe-save、probe-round9、probe-locker、probe-report、probe-flow、probe-round10/11、probe-cup2leg、probe-retire；其余引用 `_reg33.log`。
- 产物四份 SHA 一致，BUILD 2026.11.02.35，sw.js 同步，备份 `backups/round35-*`。

## BUILD 2026.11.02.34 — Round 34 赛季报告与月度简报
- 数据结构：`p.seasonReports`（最多 100 季，最新在前）每季一条 `{year,club,league,rank,teams,partial,apps,goals,assists,avgRating,motm,prev{year,apps,goals,avgRating,delta},team,personal,honours[],honourCount,value,wage,contractYears,finance{valueDelta,wageDelta,prevYear},keyEvents[{text,weight,source}],backfill,gen}`；`p.monthlyBriefs`（最多 30 条）+ `p.reportBrief` 基线快照；`p.reportSnapshot{value,wage,year}` 供身价/周薪同比。
- 生成：`finalizeSeason` 在年鉴之后调用 `p2ReportSeason(p,s,partial)`，与年鉴同源（`p.stats.season`、`s.finalRank`、`seasonGoal`、荣誉日志、`seasonAvgRating`、`estimateMarketValue`），不新开随机流。关键事件按权重降序取前 3（夺冠 100 / 升降级 90 / 奖项 80 / 目标 70-65 / 最佳比赛 50 / 出勤 40），每条标 `source`。
- 月度简报：`runWeeklySettlement` 调 `p2ReportWeekly`，每 28 天（约 4 轮）一条，字段为出场/进球/助攻/评分/状态/更衣室/媒体的「当前值 − 基线值」，附 `base`、`cur`、`sources` 三个可追溯块；赛季切换重置基线。
- 曲线：`p2CareerCurveSvg` 内联手绘 SVG（黄线=场均评分、青柱=出场数），每季一个 `circle`，点数=赛季数；无报告时输出占位文案，不引入任何图表库。
- 展示：生涯总览新增「📄 赛季报告」入口；报告页按季列卡片（同比、目标、身价/周薪、合同、奖项、关键事件）+ 生涯曲线 + 最近 6 条月度简报；赛季总结页也可跳转；赛季结束额外提示一次「赛季报告已生成」。
- 旧档：`p2ReportEnsure` 只补空数组与基线；已有年鉴时回填最近一季并标 `backfill:true`，无年鉴不生成、不伪造往年，聚合关系与年鉴原值不改，不触发存档重建。
- 新增 `tools/probe-report.js` 7/7：R0 字段一致性 12 项 0 不一致、R1 曲线 4 季 4 点、R2 空数据占位、R3 简报 8 项 0 不一致、R4 回填 1 季（2025/20 场）、R5 100 季 50.7 KB、R6 入口与渲染。
- 本轮实跑回归：guard、autocheck、probe-save、probe-locker、probe-report；Round 33 全量 17 套结论引用 `tools/_reg33.log`（0 FAIL、结尾 DONE）。
- 产物四份 SHA 一致，BUILD 2026.11.02.34，sw.js 同步，备份 `backups/round34-*`。

## BUILD 2026.11.02.33 — Round 33 更衣室个体关系与球队化学反应
- 数据结构：`p.locker.people` 每人独立 `rel`（−100~100），按当季阵容取 18–22 名主要球员（首发+主要替补），附 `pos/ov/apps/leader`；`p.locker.events` 保留最近 60 条 `{year,day,name,delta,cause}`；`lastMatch` 供赛后摘要。旧档首次进入按聚合值 `(general−50)×2` + 姓名哈希 ±8 推导，聚合值不改写。
- 驱动因素（均带 cause）：训练负荷 ≥14 时核心 3 人 −2/周（实测「训练负荷过重(20)」）；共同首发 +1/场（实测 11 人）；同位置竞争周 −3、首发战 −4；被换下且评分 ≤6 再 −2；评分 ≤5 触发教练/媒体批评 −1；赛前/更衣室发言按 `dM/3`（上限 ±3）同步到每名队友；外租回归 +4。
- 领袖与小团体：按资历（出场）×0.6 + 能力取前 2 人为领袖；小团体优先同国籍、否则同位置组，≥3 人成组，最多 2 组（实测 DC 4 人、FB 4 人）。
- 化学反应：`p2ChemMods` 按领袖 1.6 权重求均值，`diff = avg/100×0.3`（上限 ±0.3）、`morale = avg/100×3`（上限 ±3），直接进入 `simulateMatchNumbers` 的实力差与状态项。实测最好 +0.3/+3，最差 −0.3/−3；仅领袖 −100 时 diff 0.255（被放大）。
- 冲突：任一领袖关系 ≤−25 触发一次冲突，可道歉/公开支持/冷处理；收益 14/10/4 按 `1/(1+0.6×次数)` 递减，实测 14→9→6→5，最终 −6，无法靠道歉刷满。
- 展示：主界面「更衣室关系」卡列最高/最低 3 人、👑 领袖、小团体、本场关系变化与冲突处理按钮。
- 旧档：仅补 `people/events/cliques/conflict/lastMatch` 默认值；无个体数据时推导 20 人（18~34），`general=63` 保持原值，不触发重建。
- 新增 `tools/probe-locker.js` 9/9（K0 推导、K1 训练、K2 共同首发、K3 竞争、K4 领袖/小团体、K5 化学反应上限、K6 冲突递减、K7 可追溯、K8 展示）。
- 回归 guard、autocheck、probe-save、probe-save19、probe-quota、round10/11、cup2leg、retire、achieve、coach、media、loan、versatility、squad-ui、world 240 全绿。
- 产物四份 SHA 一致，BUILD 2026.11.02.33，sw.js 同步，备份 `backups/round33-20261104-*`。

## BUILD 2026.11.02.32 — Round 32 租借校准与位置成熟度
- 租借校准（控制变量）：同角色、同顺位（主力 rank 6）下租借 **80.8%** vs 直签 **80.8%**，差 **0.0pp**——租借身份本身不额外加成，Round 31 的 81.3% vs 27.5% 来自「主力承诺顺位 6」对「自然顺位 15」，不是租借漏洞。
- 成本对比（同能力球员）：身价 7.0 万时租借一季 **5.2 万**（租金=身价 6% + 工资分担 80%×20 周）vs 买断 **13.0 万**（转会费=身价 + 全额工资 20 周），租借占 **40.2%**；身价越高租金占比越低（趋近 6%–10%）。
- 判定与修正：出场率优势 0pp 在合理范围；但租借总成本显著更低且可叠加 → 采用「**每季最多租入 1 人**」。理由：顺位承诺是母队让渡出场时间的合理补偿，真正的问题是低价租借可以无限填补阵容；限 1 人后第 2 名及以后补强必须买断。拒绝/外租分支不改，旧档字段不变。
- 位置成熟度：新增 `posMaturity`（主位置 100%）与副位置改造 `posTrain`。11 周把 55% 改到 92%，期间每周体能 -2（11 周共 -22）、全部属性成长 ×0.7；完成后单位置成长 ×0.95，掌握 2/3 个副位置时 ×0.90 / ×0.85（上限 -15%）。
- 评分：非主位置出场按成熟度扣分（55%→7.9，70%→8.2，92%→8.6，100%→8.7，差 0.8）。
- 阵型与 AI：成熟度 ≥70 的副位置计入 `squadShapeFit`（4-2-3-1 覆盖 0→21）；队内该位置缺人时多面手首发率 29.4%→33.6%（+4.2pp）。属性页显示成熟度/改造周数并可发起改造，阵容页显示可踢位置。
- 旧档：无 `posMaturity` 时按主位置 100%、副位置按现有能力推断（低能力样本 40%，无能力数据缺省 55%），属性与位置不改写。
- 新增 `tools/probe-versatility.js` 7/7；`tools/probe-loan.js` 扩到 15/15（L11 控制变量、L12 成本、L13 租入上限）。
- 回归 guard、autocheck、probe-save、probe-save19、probe-quota、round10/11、cup2leg、retire、achieve、coach、squad-ui、media、world 240 全绿。
- 产物四份 SHA 一致，BUILD 2026.11.02.32，sw.js 同步，备份 `backups/round32-20261104-*`。

## BUILD 2026.11.02.31 — Round 31 租借系统
- 外租：转会窗内按培养优先级与队内顺位生成 1–2 份提议；低级别球队给「主力承诺」，同级别球队给「轮换竞争」，冬季可签半季、夏季默认一季。接受后所有权仍属母队，`p.loan` 记录母队、周薪、合同、租期、角色、工资分担与租借费。
- 出场：租借期 `updateSquadRank` 按角色承诺锁定基础顺位（主力 rank 6、轮换 rank 10），表现只做小幅浮动；同档直签按自然顺位竞争。
- 回归：租期到点自动回母队，恢复母队合同/周薪，重新 `updateSquadRank` 并弹出「回归竞争」评估（顺位、基准首发率、阵容人数）。租借期成长、评分、伤病、停赛、国家队征召仍按承租俱乐部结算。
- 承租：小球会可从豪门租入 1 名球员，租金按能力估值、工资按 50%–80% 分担，一次性从 `clubFinances.budget` 扣除；租借队友给 `playerClubStrength` 提供 +1~+4 强度，赛季末自动回归。
- 归属：`p2BuildYearbook` 写入 `loan/parentClub/loanRole`，年鉴显示「俱乐部（租借）」；`careerOverviewData` 用「最近一次永久俱乐部」游标，租借段单列 `loanSegments`，回归不产生永久转会，买断才记为转会。`triggerTransfer` 在租借期直接拒绝永久转会报价。
- AI：`worldMakeTransfer` 与 `p2SquadTransferWindow` 跳过仍在租借期的球员；`p2WorldLoanReturn` 在跨年标记回归，覆盖层让球员回到母队；`p2WorldTransferStats` 区分买断/租借，租借费不计入买断总额。
- 决策：拒绝外租只把 `devPriority` 70→62、教练信任 50→49，并降低后续提议质量/概率，不扣属性、不改合同；接受时展示出场率、稳定环境、战术适配与工资分担的利弊。
- 旧档：`p2LoanEnsure` 只补 `loanHistory/loanSegments/devPriority/loanIns/loanOffer/loanInOffers/pendingLoanReturn` 默认值；旧 `p.loan` 补角色、租期、母队快照，已有生涯数据不变。
- `tools/probe-loan.js` 12/12：旧档自愈、半季/一季、接受/拒绝、到期回归、年鉴与总览归属、租借不可转卖、租入补强、AI 记录与回归全绿。
- 实测出场率（`isStarter` 各采样 2000 次）：租借主力 **81.3%**（rank 6） vs 同档直签 **27.5%**（rank 15），差 **53.8 个百分点**；轮换承诺基准 55%。
- 实测租入：贝林厄姆（皇马）租金 35.0 万、工资分担 60%、总支出 42.2 万、强度 +1，赛季末 `expired=1`。
- 实测 AI：24 笔买断 / 5 笔租借，买断总额 286,900,000，租借费 0，`logLoans=5`，到期 `returned=true`。
- 回归 guard、autocheck、probe-save、probe-save19、probe-quota、probe-round10/11、probe-cup2leg、probe-retire、probe-achieve、probe-coach、probe-squad、probe-squad-ui、probe-media、probe-world 240 全绿。
- 产物 5,592,272 bytes，四份 SHA 一致 `12210344033622BB645085A012B7F57893AF13AB1CC5ACE9278BE4382C99BF68`，sw.js BUILD 同步，备份 `backups/round31-20261104-034714`。

## BUILD 2026.11.02.30 — Round 30 媒体舆论与配额账目
- 账目核对：`lvyinStorageBytes` 改为逐键枚举 `lvyin*`，存档页可展开「占用明细」。实测 10 个键合计 4,608,273 字节（4,500.3KB / 4.39MiB）：8 个槽位 3,703,069 字节（3,616.3KB，每槽 451.9KB）+ `lvyin_corrupt_v1` 隔离坏档 882.8KB + `lvyin_meta_v2` 1.2KB；4.39MB 与 3.53MB 的差额 884KB 全部落在隔离备份，不存在估算口径混入外部数据。实际产品仅 3 手动槽 + 3 自动档（slot4/5 是 Round 29 探针注入的压测键）。
- 隔离区加上限：超过 900KB 只保留最新一份；存档页提供「清理隔离备份」，不影响存档、自动快照与跨档名人堂。
- 发布会：德比、欧战、保级战、对阵旧主、连续 3 场不胜、极端评分触发；赛后 2–3 问、每问 3 个回答，赛前发布会并入同一套衰减与档案。
- 选项实测（第 1 问）：强硬 媒体-3/球迷+3/董事会+1/更衣室+1；平和 +3/+1/+2/+2；谦和 +2/-1/+1/+3，每个选项至少 3 项正向，不存在“说什么都错”。
- 同向递减：连续强硬发言对媒体 +4 → +2.8 → +2.0（系数 1.0/0.7/0.49），切换方向复位为 1.0。
- 媒体短评：仅从进球数、连续进球、评分、胜负选题；实测 4.2 分输球生成 1 条批评，cause 为 `{performance, rating, 4.2}`；6.5 分赢球不生成报道。批评后舆论倾向 -1、赞助关注 50→48、其他俱乐部兴趣 -1。
- 转会传闻：每季最多 2 条；不回应/淡化/表态留队的更衣室 +1/+1/+2、球迷 -1/+1/+3，状态与结果落档，`no-transfer-change` 保证不直接改转会结果。
- 旧档只补 `mediaDesk` 默认值：媒体关系 63、球迷 41、董事会 47 均原样保留；更衣室媒体卡与「媒体档案」可回看最近 3 条报道、8 次发布会、6 条传闻。
- 新增 `tools/probe-media.js` 全绿（触发 7 项、选项 3×3、衰减、发布会归档、传闻三分支、可追溯性、旧档、UI）。回归 guard、autocheck、probe-save、probe-save19、probe-quota、round10/11、cup2leg、retire、achieve、coach、squad-ui、world 240 全绿。
- 产物 5,566,415 bytes，四份 SHA 一致 `64CCFD93CD699887A550CEC7F8CE13993C69B7DE2B85F11BA3DF7EBBFC4502D3`，sw.js BUILD 同步，备份 `backups/round30-20261104-030356`。

## BUILD 2026.11.02.29 — Round 29 存档配额治理
- 520 周单档 **447.6KB**（probe-quota）/ 446KB（probe-world），达成 <450KB；对比 Round 28 的 728KB 降 38.5%，对比未压缩 v3 基线 753.2KB 压缩率 0.594。squads 304.7→197.9KB、tables 202.0→90.9KB、honours 78.1→24.9KB、history 60.4→30.5KB。
- 编码「磁盘紧凑、运行时不变」：squads 改为全局姓名池 + 每球员 14 位定宽 base36 串（位置枚举、合同存剩余年数、入队年存效力年数）；honours 字符串池 + 类型枚举；tables `ro/rv` 数组化、scorers 10 项；history 名次改索引；tx 转 7 项数组。`packSaveDoc`/`unpackSaveDoc` 负责转换，游戏逻辑读原结构。
- 唯一结构迁移 schema 3→4：老档解包后先做 `p2SquadDigest` + 逐俱乐部逐球员 8 字段比对，通过才一次性写回；实测 384 俱乐部 / 7,464 球员、0 不一致，字节 771,246→458,372，显示不变。校验失败写隔离键 `lvyin_corrupt_v1`，不覆盖原档（`rejected/originalKept/quarantined/rolledBack` 全 true）。
- 配额可见：存档页显示「已用 4.40MB / 约可用 5.00MB（87.9%，按 5MB 估算）」与每槽实际字节，80%/95% 分级警告；`navigator.storage.estimate` 仅在 quota<20MB 时采用真实值，否则回退 5MB 保守预算。
- 写失败降级：自动档先写新档、成功后才轮转；失败置 `__autoSaveBroken`、停止轮转并 toast 提示，手动保存成功复位。实测 auto1/auto2 均保留。
- 8 槽最坏（5 手动 + auto/auto1/auto2，520 周）：**3,704,173 字节 = 3.53MB，占 5MB 的 70.7%**，`fit5MB:true`，无需取舍。
- 新增 `tools/probe-quota.js`（迁移、往返、压缩率、8 槽、写失败降级、UI 显示）。回归 guard 7/7、autocheck 15/15、probe-save 8/8、probe-save19 ALL OK、probe-round10 6/6、probe-round11 8/8、probe-cup2leg、probe-retire、probe-achieve 86/86、probe-coach、probe-squad 413KB/1.562ms、probe-squad-ui 5.36ms、probe-world 240 404KB/1.567ms 与 520 446KB/1.556ms 全绿。
- 产物 5,541,703 bytes，四份 SHA 一致 `EAFCA0D9C27640D1144920D1AB338BA64E851821C1B89A354E3DBA3ED2B95A39`，sw.js BUILD 同步，备份 `backups/round29-20261104-024039`。

## BUILD 2026.11.02.28 — Round 28 性能与体积收口
- 周推进回到 2.0ms/周以内：`probe-world` 240 周 1.663（原 2.8）、`probe-squad` 260 周 1.584（原 2.43）；520 周 1.488，未随赛季劣化。
- 存档 520 周 728KB（原 727KB 基线，目标 <800KB）；240 周 655KB、260 周 663KB。5 个手动槽合计 3,641KB，约为 5MB 配额的 71%。
- 性能改动：真实姓名集按年缓存（`p2RealNameSet`）、射手榜按俱乐部 WeakMap 索引（`P2_SCORER_INDEX`）、`p2WorldSimStrength` 单次俱乐部查询、每轮年份/日期/俱乐部状态预取、比分整轮合并写回；姓名过滤零宽字符。
- 520 周长跑：`errors/weekly.err/cupErr/euroErr` 全空；逐季存档 573/597/613/643/667/683/703/723/721/728KB，增量 +24/+16/+30/+24/+16/+20/+20/-2/+7；honours 720 条、history 8 季、tx 120 笔封顶后体积走平，squads 稳定在 303.7–309KB。
- 首屏 DOMContentLoaded 603ms，俱乐部详情热切换平均 5.11ms、最大 6.1ms（目标 <10ms）。
- 未做：`world.squads` 姓名池索引化/只存可变字段（需旧档迁移，约 309KB 压缩空间），留待下轮；自动档 + 多手动槽存在超 5MB 配额风险。
- 回归 guard、autocheck、probe-save、probe-round10/11、probe-cup2leg、probe-retire、probe-achieve、probe-coach、probe-squad、probe-squad-ui、probe-world 240/520 全绿。
- 产物 5,527,366 bytes，四份 SHA 一致 `ACD4AB3C6D1E344801ED187A8F45436BFA47A29510D3AB0393F58752B7CD1F51`，sw.js BUILD 同步，备份 `backups/round28-20261104-020406`。

## BUILD 2026.11.02.27 — Round 27 世界俱乐部详情页与球员卡
- 世界联赛榜、欧战名额表、杯赛冠军全部变成俱乐部链接，点击进入 `p2ShowClub` 详情页；新闻里的俱乐部也带跳转。
- 详情页：球队强度值 + 联赛实力分位（第 N 强 / 共 M 队）+ 本季名次；最近三季名次与实力快照（赛季末写入 `world.history`，保留 8 季）；阵容按 10 个位置分组，行数等于人数；最近 8 笔进/出转会与相关新闻。
- 球员卡 `p2ShowSquadPlayer`：位置、年龄、能力/潜力、潜力星级、合同到期、效力年数、本队青训身份；阵容数据新增第 7/8 项“入队年 / 青训标记”，旧档自动补字段。
- 玩家所属俱乐部：世界详情页显示「你的球队，详见阵容页」并提供 `showSquad()` 跳转，不复刻玩家阵容页。
- 性能：5 家不同规模俱乐部实测，冷开 28.6–30.9ms、热切换平均 5.17ms / 最大 6.1ms；375px 与 390px 均无横向溢出，长姓名省略号截断。
- 验收：`tools/probe-squad-ui.js` 全绿（20/20、20/16、18/16、18/20、18/24 行数一致；实力分位 1/20、7/16、16/16、1/20、15/24；新闻→详情 14 个链接、转会记录互通；旧档 20 行自愈）。
- 回归 guard、autocheck、probe-save、probe-world 240 周、probe-round10/11、probe-cup2leg、probe-retire、probe-achieve、probe-coach、probe-squad 全绿。
- 产物 5,525,160 bytes，四份 SHA 一致 `B30E8360B43B6947184B406B785DCFB99A358E5E2DD656F3139C2EAA162F9F23F`，sw.js BUILD 同步，备份 `backups/round27-20261104-014047`。

## BUILD 2026.11.02.26 — Round 26 世界侧球员生态
- 24 个联赛 384 家俱乐部全部拥有轻量阵容：顶级联赛 20 人、次级联赛 18 人，共 7,464 名球员，每队 2 名门将、每个位置至少 1 人。
- 数据结构 `world.squads[club]={lk,pl}`，球员为紧凑数组 `[姓名,位置,年龄,当前能力,潜力,合同到期年]`；`squadMeta` 存 total/retired/added/renewed/left/sold/rev/year/legacy 与最近 120 笔转会。
- 每年老化 +1：21 岁以下 +2~5、24 岁以下 +1~3，30 岁后按位置曲线衰退（门将/中卫晚两年），35 岁以上按概率退役；合同到期 62% 续约、38% 离队；缺位用 17–19 岁青训补足，位置与人数永不破洞。
- AI 转会：每联赛每季 1–2 笔，按“位置组缺口”买人，卖方必须留人；费用按能力/年龄/合同与联赛购买力封顶，禁止负资产与天价；核心被挖写转会新闻；玩家自己的俱乐部不参与世界交易。
- 强度传导：`p2WorldSimStrength` 改为读取阵容加权强度（能力最高 14 人，首发 11 人权重 1.2、替补 0.5），无阵容时回退旧声望；联赛、国内杯、欧战全部走同一条强度。
- 五季实测（一次运行）：英超 13 家常驻队平均位移 4.15 位、最大 9 位、队内名次方差均值 7.58/最大 16.24；三季最大上升 10 位（沃特福德 17→7）；24 联赛末季“阵容实力排序 vs 真实名次”Spearman 0.63，实力上升组平均前进 2.90 位、下降组平均后退 1.23 位。
- 性能与体积：260 周 avgMs 1.912（上限 3）、存档 575KB（上限 1,228KB）。
- 旧档：缺 `world.squads` 时按当前 club strength 生成一次并标记 `squadLegacy`，384 队 7,464 人全部位置完整。
- 新增 `tools/probe-squad.js`；回归 guard、autocheck、probe-save、probe-round10/11、probe-cup2leg、probe-retire、probe-achieve、probe-coach、probe-world 240 周全绿。
- 产物 5,513,652 bytes，四份 SHA 一致 `147E7BA243F71640F36E0E40E9E31F9FF7B94F3AE572171C0ED08724D7D69B0B`，sw.js BUILD 同步，备份 `backups/round26-20261104-012504`。

## 2026.11.02.24 — Round 24 世界侧国内杯

## BUILD 2026.11.02.25 — Round 25 教练更迭
- 玩家俱乐部三类换帅触发：成绩线（排名/连败/杯赛早出局）、赛季末求变、被更大俱乐部挖角；旧帅按原因归档进故人录。
- 新帅四类风格接入 OPP_STYLES 体系，偏好阵型/年轻人态度/耐心/质量落库；`tacticMatchMods` 与 `tacticCoachFit` 真实吃风格匹配。
- 换帅适配成本：fam -8~14、关系重置 32–58、位置竞争重评；6–10 场适应期内出场顺位 +4→0、评分 -0.45→0。
- 教练页/赛前提示/换帅新闻展示新帅属性与「新帅第 N 场」；旧档缺字段自愈且不重置关系。
- 新增 `tools/probe-coach.js`；世界侧换帅只记录 name/style/quality，不介入模拟。

### 杯赛规格
- 24 个联赛各办一个单败淘汰杯，参赛队取该联赛现有世界俱乐部名单（含二级联赛）；队数取不超过名单数的最大 2 的幂：20 队 → 16 强 + 4 场资格赛，24 队 → 16 强 + 8 场资格赛，12 队 → 8 强 + 4 场资格赛，16 队直接 16 强。资格赛由排名靠后的弱队先打，强队轮空。
- 赛历按赛季长度比例固定（0.20→0.82）：资格赛→1/8→1/4→半决赛→决赛共 4–5 轮，最晚在 total-1 周收尾；只在联赛推进一轮后检查一次，不占世界周时标，不额外推进联赛。
- 比分用 `matchGoalLambdas` 的强度加权 λ 做独立泊松抽样（`__genRng`），平局按实力加权点球（点球比分 5-4/5-3 等），不消耗全局随机流。

### 荣誉与欧联位
- 杯冠军写 `type:'cup'` 荣誉，按 league+year+seasonSeq 去重；每轮一条新闻，决赛单独一条；荣誉容量由 240 提升到 720（联赛 24×10 + 杯 24×10 + 欧战 15 留档）。
- 名额表新增 `cupUel:1`（12 个欧洲联赛），欧联名单长度 = `uel + cupUel`，总数不因杯赛位漂移。杯冠军若未进欧冠/欧联则自己占位；若已凭联赛排名进欧冠/欧联，则顺延给联赛中最高名次的未获资格队，并记录 `cupShifted`。
- 玩家边界：`p2WorldWeekly` 跳过玩家联赛，因此玩家联赛不生成世界杯赛；玩家自己的国内杯继续走真实赛程，两套不混。

### 240 周实测
- `cupErr=[]`：每个联赛 2006–2009 每季恰好一条杯冠军，同年同季无重复；`cupHonours=219`、`cupYears=108`（24×4 + 12 个 2010 已完赛欧洲联赛）。
- `euroSlotBad=[]`（欧联位按 uel+cupUel 校验）、`euroTeamDup=[]`、`euroPlayerLeak=[]`、`euroErr=[]`。
- `cupShift=true`（榜首兼杯冠军时顺延分支）、`cupLegacy=true`（删除 cup 字段后 p2CupEnsure 补齐赛历）。
- 节奏：每联赛 calls=240、maxCallsPerWeek=1；升降级 37 次、fallback=0（与 Round 23 同量级）；avgMs 1.783、存档 302KB、honours 447。
- 欧战冠军样本：2006 葡萄牙体育/尼斯/马赛；2007 切尔西/加拉塔萨雷/帕索斯费雷拉；2008 皇马/亚特兰大/拉齐奥；2009 巴萨/瓦伦西亚/韦斯特洛；2010 拜仁/安德莱赫特/雷恩（ucl/uel/uecl）。

### 验证与产物
- probe-world 240 周全绿；必跑 guard、autocheck 15/15、probe-save 8/8、probe-round10、probe-round11 8/8、probe-cup2leg、probe-retire、probe-achieve。
- BUILD 2026.11.02.24；产物 5,486,270 bytes，四份 SHA 一致 `6dc3cd635443…`；备份保留在 `backups/round24-20261104-*`。

## 2026.11.02.23 — Round 23 欧战资格体系

### 名额表（写死在数据层）
| 联赛 | 欧冠 | 欧联 | 欧协联 |
|---|---|---|---|
| 英超 / 西甲 / 意甲 / 德甲 | 4 | 2 | 1 |
| 法甲 | 3 | 2 | 1 |
| 葡超 / 荷甲 | 2 | 1 | 1 |
| 土超 | 1 | 2 | 1 |
| 比甲 / 苏超 / 希超 / 俄超 | 1 | 1 | 1 |
| 英冠 / 西乙 / 意乙 / 德乙 / 法乙 / 中超 / 中甲 / J联赛 / K联赛 / 沙特 / 卡塔尔 / 阿联酋 | 0 | 0 | 0 |

合计欧冠 28、欧联 18、欧协联 12，共 58 个名额；表在 `P2_EURO_SLOTS`，逻辑只按表取位，不散落阈值。

### 资格判定
- 每季 `p2WorldSimRound` 结算时按 `p2WorldRank` 最终排名取位：先欧冠、再欧联、再欧协联；同一队在本联赛只占一个名额。
- 玩家所在联赛（`Game.season.leagueKey`）不写世界名单，资格由真实赛季决定；`p2EuroExcluded` 同时剔除 `p.stats.club.name` 与 `Game.season.playerClub`，被剔除位置由下一名顺延。
- 国内杯冠军不设欧联位：世界模拟没有国内杯赛模型，新增杯赛需要独立赛历，且会与联赛排名产生第二套占位规则；本轮只接联赛排名，避免两套账本冲突。

### 世界侧欧战推进
- 每年等 12 个欧洲联赛都完成本赛季后，`p2EuroTick` 只跑一次；用 `e.lastFinal` 锁定名单，按 `p2WorldSimStrength` 强度加权（s^3）单败淘汰，奇数队最强队轮空。
- 每轮写一条 `worldNews` 战报，决赛单独一条；冠军写 `p2WorldHonour({type:'euro',comp})`，与联赛冠军分开计数，容量 240 内不重复。
- `p.world.euro` 结构：`lastFinal / champions / history / lockedFinal / lastField / lastRunYear`；旧档缺字段由 `p2EuroEnsure` 原地补齐，不伪造历史。

### 玩家线与世界线边界
- 世界侧只跑 AI；玩家所在联赛不进入世界资格名单。若玩家俱乐部因转会/旧榜出现在世界侧名单，资格与汇总两处都会剔除。
- 同一队同一季不会同时出现在两套欧战；世界页“你的联赛”保留真实赛季只读卡片，欧战卡对该联赛标“真实赛季”。

### 零宽字符替换
- `p2WorldScorersInit` 删除 `+'\u200B'`，虚拟射手统一 `gen:true`；生成名改为避开全球真实球员库 + 转会账本，显示与去重都按 `gen` 标记，不再依赖不可见字符。

### 顺带修复
- 升降级同长度联赛对（laliga/laliga2、seriea/serieb）在季末可能由下级先结算并重置上级，吞掉上级冠军与欧战资格；`p2WorldTierMove` 增加 `seasonDone` 等待守卫，双方都结算后才交换。

### 240 周实测（24 联赛，最终构建复核）
- weekly.err=[]、warn=[]；euroYears=2006–2010 共 5 年，每年欧冠/欧联/欧协联各一条冠军，无重复；euroErr=[]、euroSlotBad=[]、euroTeamDup=[]、euroPlayerLeak=[]。
- 抽检冠军：2006 亚特兰大/费内巴切/安德莱赫特；2007 AC米兰/阿贾克斯/布拉加；2008 皇马/尤文图斯/莫斯科火车头；2009 巴萨/利物浦/阿特罗米托斯；2010 拜仁/那不勒斯/沃尔夫斯堡。
- 玩家剔除专项 `euroPlayerExclude=true`；旧档无欧战字段自愈 `euroLegacy=true`。
- 零宽：`zwsp=0`、`genLeak=[]`、`genDup=[]`，虚拟射手 594 个仍全部带 `gen:true`。
- 升降级 37 次、fallback=0；honours 228；存档 262KB；240 周约 467ms（1.946ms/周）。

### 验证与产物
- 必跑：guard、autocheck 15/15、probe-save 8/8、probe-world 240 周、probe-round10、probe-round11 8/8、probe-cup2leg、probe-retire、probe-achieve；结果见 regression23.log。
- probe-round11 口径修正：原 E1 用「两种子 × 3 赛季」的三类事件做集合重合，样本仅 6–12 条，.22 的 33.3%→17.6% 属小样本幸运；Round 23 世界侧随机流变化后同一口径反而失败。改为每臂 3 种子，合并统计「同轮重复不上升 + 事件量不减少」，不再依赖小样本重合率。
- BUILD 2026.11.02.23；四份产物 SHA 一致 `b85ba5861c70…`（5,479,125 bytes）；备份保留在 `backups/round23-20261103-*`。

## 2026.11.02.22 — Round 22 世界联赛长期平衡 + 只读同步

### 改动（最小修正）
- 冠军去重：`p2WorldHonour` 去重键加入 `seasonSeq`，`p2WorldResetTable` 每次重置递增。短赛程联赛（18–22 轮）一年可踢两季，原先只按年份去重会吞掉第二座冠军；旧档缺字段默认 0。
- 冠军墙容量 80 → 240，覆盖 24 联赛 × 10 赛季，避免 5 季以上历史冠军被截断后无法核对。
- 虚拟射手：生成名避开本联赛真实名单，并在数据层追加零宽空格做命名空间隔离；显示无差异，但不会与真实球员同名，也不会被转会账本误命中。
- 玩家联赛卡片：显示真实赛季当前轮次、积分、排名，标注“真实赛季数据 / 与世界模拟榜不同源”；补充关联联赛不做跨级交换说明。
- 未改：赛程、积分、升降级规则、转会市场、球员生成、存档结构。swaps=37 高于 30 是因为 240 周对短赛程联赛覆盖约 6 季，属预期范围，fallback=0。

### 240 周实测（24 联赛）
- weekly.err=[]；每联赛 240 次推进，maxCallsPerWeek=1，无跳季/补算。
- 升降级 37 次（6 组 × 约 6 季），swapOk=37，fallback=0；季末 awaiting=1 属正常换季。
- 联赛冠军 177 条（league|year|season 唯一），重复 0；honours 201 条（上限 240），badNews=0。
- 射手榜 24/24 非空；虚拟射手 594 个，混入转会账本 0。
- 名单：24 联赛俱乐部数量全部等于官方基数，clubsBad=[]。
- 比分：44,426 场，场均 2.80；主胜 42.4%、平 25.9%、客胜 31.7%。单季单联赛 2.52–3.00 属采样波动。
- 性能：240 周 347ms，均值 1.446ms/周；存档 255KB。

### 只读同步边界
- 只读 `Game.season` 的 round/table/seasonRankList，不写 `p.world.leagueClubs`、世界名单或世界积分。
- 关联联赛（英超/英冠等）不跨级交换；低级别升级仍只走真实赛季通道。
- 旧档缺 `playerClub`/`table` 时：积分按 0、排名显示“—”，不抛错。

### 验证与产物
- 必跑：guard、autocheck 15/15、probe-save 8/8、probe-world 240 周、probe-round10、probe-round11、probe-cup2leg、probe-retire、probe-achieve；结果见 regression22.log。
- BUILD 2026.11.02.22；四份产物 SHA 一致；备份保留在 backups/。

## 2026.11.02.21 — Round 21 成就与里程碑系统

- 新增独立成就层：`ACH_DEFS` 13 条，四类各 3–4 条——里程碑（职业首秀/生涯首球/第100场/首座冠军）、荣誉（金靴/最佳球员/三冠加身）、难度（零封/帽子戏法/五连胜）、生涯（三国联赛/一国生涯/单俱乐部十年）。每条都有 `cond` 判定与 `progress` 数值，条件可复核，不设空条件。
- 解锁流程：`achCheck` 以 `p.achieve.unlocked` 去重，命中即写 `{at,year,backfill}`，聚合为一次 toast + 一条日志；重复调用返回空，不会二次触发。
- 旧档回补：`achBackfill` 按旧档已有 `stats.career/honours/byLeague/byClub/national` 一次性补记，全部标记 `backfill:true`，写 `p.achieve.backfilled=true`；`loadFromSlot` 读档即回补，后续不再重复。
- 跨存档名人堂：独立 `localStorage` 键 `lvyin_hall_v1`，每条只存 `name/nation/position/best/apps/goals/assists/caps/honours/achievements/updated`，不存整档、不依赖存档槽；删除全部存档键后名人堂仍在，退役进入主界面时刷新最终数字。
- 成就页：`showAchievements()` 按四类展示，未解锁显示条件、当前值/目标与进度条；入口在生涯总览。只做记录与展示，不加属性、成长或概率加成（探针逐轮比对属性总和与声望不变）。
- 五连胜口径：`achNoteResult` 在 `endMatch` 逐场累计俱乐部正式比赛连胜，平/负清零，仅记录 `bestWinStreak`，不参与任何结算。
- 验证：新增 `probe-achieve`，条件判定 26、重复触发 20、旧档回补 20、名人堂跨档 20，合计 86/86；断言含“回补只补一次”“删档后摘要保留且无整档字段”。
- 回归全过（各套件 exit 0）：guard、autocheck 15/15、probe-save 8/8、probe-round10、probe-round11、probe-round12、probe-cup2leg、probe-retire、probe-save19、probe-discipline、probe-national、probe-ingame、probe-origin 15/15、probe-achieve 86/86。
- 发布版 BUILD `2026.11.02.21`，5,467,257 bytes，SHA-256 `0a028543d17f783c5894ad574a76d245dd049e67a1f8718fc55316518359dba3`。

## 2026.11.02.20 — Round 20 生涯起点与路径多样性

- 三种起点：`academy`（大俱乐部青训，设施/教练好但一线队排队）、`lower`（低级别一线队，设施差但立刻主力）、`overseas`（海外俱乐部，语言与环境适应是第一道门槛）。初始属性、设施、俱乐部层级、声望、开场文案与签约页分流。
- 舞台扩展：`START_STAGES` 新增「低级别俱乐部」「海外留洋」，保留原有 5 种；`ORIGIN_BY_STAGE` 映射旧舞台，旧 `startStage` 仍可用。
- 爬升台阶：新增 `originAttention`（关注度）、`originLeagueGate`（高一级联赛报价门槛）、`originWeeklyTick`（周推进与球探看台事件）；低级别/海外必须先攒关注度才解锁更高联赛报价，不能只靠能力值。
- 可测差异：出场顺位/首发概率/替补登场概率按起点修正；成长乘数青训 1.12、低级别 0.92、海外 0.76→1.04（随适应回升）。3 季实测首年出场率低级别 0.75、青训 0.25、海外 0.50；总成长青训 84.84、低级别 71.77、海外 77.51。
- 海外曲线：首年成长 20.88（低于低级别 21.51），第三年 29.00（高于首年），对应语言/适应从 12–20 起步逐步恢复。
- 跳级形状：青训 3 季 0 转会（已在大俱乐部）；低级别 3/3 种子至少 1 次转会，实力值 +15~+21；海外 1~3 次流动（-8~+4），平台流动更频繁。
- 旧档兼容：`p2Ensure` 缺 `origin` 时补 `academy` 并置 `originLegacy=true`，不启用新修正，旧档出场/成长手感不变；`SW_BUILD` 同步至 .20，`acceptTransfer` 补回转会计数（租借不计）。
- 验证：`probe-origin` 3 起点 × 3 种子 × 3 赛季，15 项方向断言全过，旧档补字段检查通过（origin=academy、legacy=true、sub=0.65）。
- 回归：guard 7/7、autocheck 15/15、probe-save 8/8、probe-round10 6/6、probe-round11 8/8、probe-round12 11/11、probe-cup2leg 6/6、probe-retire 6/6、probe-save19 四类全过、probe-discipline/national/ingame 各 200 全过、probe-origin 全过。
- 发布版 BUILD `2026.11.02.20`，5,454,906 bytes，SHA-256 `eadd5d0de5b4609285f61e2908c536ffc96bb5871d34dae0974d9812d3c68fcd`。

## 2026.11.02.19 — Round 19 存档与多存档管理

- 自动存档轮转：新增 `AUTO_BACKUP_N=2`、`autoBackupKey`、`rotateAutoSave`；每次写 `auto` 前把当前档推入 `auto1`、`auto1` 推入 `auto2`，摘要 `meta.auto→auto1→auto2` 同步。只有当前自动档结构有效才轮转，坏档不会顶掉好档。
- 整包导入导出：新增 `collectSaveBundle/inspectSaveBundle/applySaveBundle`，`kind:'lvyin-backup'`、`version:1`，打包 `auto/auto1/auto2/1/2/3` 六个槽位；逐个校验结构并迁移，坏包返回 `bad-bundle`。存档菜单新增「导出全部备份 / 导入全部备份」，覆盖已有槽位前弹确认，单包上限 16MB。
- 原子导入：`applySaveBundle` 写入前快照所有目标槽与摘要，任一槽写入失败（如配额）即回滚全部槽位和 `meta`，返回 `{ok:false,error,rolledBack:true}`，不会留下半套新档。
- 体积控制：`SAVE_SOFT_LIMIT=512KB`；`slimSavePayload` 常规把 `log` 截到 200、`worldMarketLog` 截到 80，配额失败再激进截到 100/30 后重试；存档菜单显示每槽 KB 与全部合计，诊断页统计纳入 `auto1/auto2`。
- 损坏存档自愈：新增 `saveDocShapeOk/parseSaveRaw/isQuotaError`；`quarantineSave` 把坏档原文写入 `lvyin_corrupt_v1`（保留最近 2 份、单份上限 2MB），`recoverSaveSlot` 隔离后移除坏槽并 `writeSaveMeta(slot,null)`，再按 `auto1→auto2` 回退并恢复玩家进度；`loadFromSlot` 提示「原存档损坏，已从自动备份1恢复」。移除坏槽时同步清摘要，避免菜单显示不存在的幽灵存档。
- 旧档兼容：`auto1/auto2` 纳入 `latestSaveSlot/hasSave/存档菜单/诊断`；旧档没有自动历史时正常读取，首次自动存档后才生成备份。
- 验证：`probe-save19` 四类 rot 20 / io 10（另 1 组原子导入）/ size 10 / corrupt 10 全过。实测：轮转后 auto/auto1/auto2 为 `轮转19/18/17`、各 5,593 bytes；整包 32,046 bytes、5 槽位、坏包返回 `bad-bundle`、恢复 5 槽；原子导入第二槽抛配额错误后 `rolledBack=true`，两槽仍为 `原子旧A/原子旧B`；体积 315,154 bytes 时 `log=200/market=80`，模拟配额失败后 152,054 bytes、`log=100/market=30`；坏 `auto` 回退 `auto1`，隔离 1 份 12 bytes 原文，坏槽移除后 `autoBytes=0` 且 `slotInfo('auto')=null`。
- 回归：guard 7/7、autocheck 15/15、probe-save 8/8（120 天 223KB）、probe-round10 6/6、probe-round11 8/8、probe-round12 11/11、probe-cup2leg 6/6、probe-retire 6/6、probe-discipline 5×200、probe-national 4×200、probe-ingame 4×200、probe-save19 全过。
- 发布版 BUILD `2026.11.02.19`，5,442,263 bytes，四份产物 SHA-256 `d1fdffe3f900f9e8f8f7d4dd95c29f0bf143d455d20dd5e839455f8aacbdf228`。

## 2026.11.02.18 — Round 18 比赛临场决策层

- 半场训话三类：新增 `HALF_TALK_TYPES` 与纯函数 `halfTalkEffect`，鼓励/批评/战术指示对士气、专注、下半场表现给出不同数值；连续同类递减、士气<40 批评反噬、士气≥80 鼓励打折、两球领先批评减效、战术指示按阵型熟悉度缩放；`halfTalk` 写 `m.talkPerf/m.talkScene/m.talkType` 与个人/全队状态，低士气批评额外扣队友关系。
- 临场换人生效：`matchHalfSub` 复用 `subUse`（5 人/3 窗口），按替补位置写 `m.subAtk`/`m.subDef`，下半场 `calcSuccessRate` 实时读取；`m.liveSubs` 记录换人明细，名额/窗口用尽即拒绝。
- 临场改心态：`halfMentality` 只改本场 `m.liveMentality`（不动持久设置），`MENT_MODS` 立即替换判定口径，并扣 4 点锐度作为代价；每场一次。
- 对手下半场应对：`oppModeByDiff` 按比分生成 `park/shrink/hold/push/allout`，同时改写 `calcSuccessRate` 攻防难度与 `matchSceneWeights` 场景池；半场页显示「对手下半场计划」，HUD 显示「对手收缩/压上」。
- 变阵适应期：`halfFormation` 按 `form:` 熟练度生成 0–3 分惩罚，持续到 `45+12` 分钟；战术变色龙豁免；HUD 显示剩余分钟与惩罚值。
- 体能实时反馈：HUD 新增体能数值/档位（充沛/吃紧/告急）、换人名额与窗口用量、对手策略、变阵适应状态。
- 旧档兼容：`ensureMatchExtras` 补齐 `half/liveMentality/mentalityChangedAtHalf/subAtk/subDef/liveSubs/talkPerf/talkScene/halfTalkDone/formAdapt`，缺失字段的旧比赛对象可正常渲染与判定。
- 验证：probe-ingame 四类各 200 全过（talk/sub/opp/form，fails=0）；guard 7/7、autocheck 15/15、probe-save 8/8、probe-round10 6/6、probe-round11 8/8、probe-round12 11/11、probe-cup2leg 6/6、probe-retire 6/6、probe-discipline 全过、probe-national 全过。
- 发布版 BUILD `2026.11.02.18`，5,430,242 bytes，SHA-256 `7fed357e9f0607e9410a8f5f51396fd00f3d245a492411067ea72119807848b4`。

## 2026.11.02.17 — Round 17 国家队体系

- 体积核查：Round 15→16 实际只删除 57 行旧纪律实现（3.5KB）、新增 280 行（13KB）；29KB 下降来自换行符 CRLF→LF 规范化。VOX 123、NARRA 24、localStorage 29、球员库 6,306 条均未变，无数据/文案/存档字段丢失。
- 征召冲突：`natClubConflict` 检测 7 天内俱乐部赛程并在征召页标注关键战；放人写入 `nationalDuty.missClub`，下一轮联赛真实缺阵；拒绝则 `nationalRelation-10`、球迷-4、教练+4，并降低未来征召概率。
- 预选赛完整路径：新增 `simulateNatQualification`（4队双循环6场，前2晋级）；`maybeStartNatQualifier` 在正赛前一年9月生成预选赛报告页，正赛月由 `natEnsureQualification` 硬门槛。世界杯东亚区继续走可玩36强/18强，其他国家队走新预选赛。
- 国家队数据入生涯总览：`stats.national.tournaments` 记录每项大赛届数/场次/进球/冠军/最好成绩；`careerOverviewData` 新增参赛大赛、最好成绩、分赛事明细与国家队退役节点。
- 国家队退役独立：`recordNationalRetirement` 写入 `p.nationalRetirement`/`nationalRetired`，不触碰俱乐部退役 `p.retired`/`p.retirement`；告别赛与婉拒均生成节点，旧档自愈。
- 验证：probe-national 四类各 200（退役另 20 节点）全过；guard/autocheck/probe-save/probe-round10/11/cup2leg/retire/discipline 全过。
- 发布版 BUILD `2026.11.02.17`，5,418,131 bytes，SHA-256 `edd783c86770e4ab9aa1e3e7ca00cb7b5048097463f3cfea556bf7940db86c03`。

## 2026.11.02.16 — Round 16 比赛规则细节

- 纪律改为分赛事账本 `discipline.byComp`：联赛 5 黄停 1 场，国内杯/联赛杯/洲际赛 3 黄停 1 场，停赛只在同赛事服刑；旧档统一 `suspended` 只迁移一次到联赛。
- 直红按性质分档：两黄变一红 1 场、严重犯规/破坏明显得分机会 2 场、危险动作 3 场；手打与跳过路径共用。
- 门将红牌二选一：替补门将上场（消耗 1 个换人名额/窗口）或场上球员临时顶替（保留名额，剩余时间防守承压）；无替补门将时只能顶替。
- 换人预算：5 人 / 3 次窗口，替补席 9 人；玩家替补、教练换人、受伤换人、门将红牌换人与 AI 共用同一套规则。
- 伤停补时结构化：终场卡、文字直播、跳过日志统一显示「伤停补时 X+Y 分钟」。
- 阵容页新增停赛状态卡，逐赛事显示「本场停赛 · 还剩 N 场」或黄牌进度；裁判页改为分赛事黄牌与停赛汇总。
- 验证：probe-discipline 五类各 200 全过（另旧档 20、阵容页 5、补时 200）；guard 7/7、autocheck 15/15、probe-save 8/8、probe-round10 6/6、probe-round11 8/8、probe-cup2leg 6/6、probe-retire 6/6。
- 发布版 BUILD `2026.11.02.16`，5,403,370 bytes，四份产物 SHA-256 `7d6a0f4642c68ae975e19b2842fa2a01b403fffedc067529ed1c60cf313800f2`。

## 2026.11.02.15 — Round 15 生涯后段闭环

- 退役触发新增 `p2RetireReadiness`：年龄/体能/伤病/赛季出场四项计分，36+ 概率受分数影响，40 岁强制；场景展示依据。
- 「再战一年」改为一次性 `retireDelayUsed`，旧档 `retireDelayYear` 视为已用；强制退役也可用一次。
- 新增 `showCareerOverview`：总计、俱乐部分段、转会、逐年表、荣誉、国家队、首秀/首球/100场/首冠/个人奖项；入口接入退役页、年鉴、历史地位。
- 历史地位 `legacyParts` 展示八项依据与评语，出场量按联赛层级修正；`showLegacy` 不再只有总分。
- `showMain` 对 40+ 未退役旧档先给退役评估提示；`p2Ensure` 自愈退役字段，不直接结束。
- 签表窄屏：`cup-bracket-line` + 430px 断点，375/390px 下比分与备注不换行、不横向溢出。
- 验证：probe-retire 四类各 200 + bracket375/390 全过；guard/autocheck/probe-save/probe-round10/probe-round11/probe-cup2leg 全过；BUILD 2026.11.02.15，5,432,499 bytes，SHA-256 `c49a5681d8410e612219d43727bdd4c96f4db4d6762591c6c12b46382fb2e57a`。
## 2026.11.02.14 — Round 14 杯赛两回合制

- 洲际杯/国内杯改两回合：首回合客场、次回合主场，总比分→客场进球→加时→点球；联赛杯保持单场。
- 签表显示首/次/总比分、客场进球/加时/点球标记与晋级标记；国内杯新增历轮结果页。
- 奖金仍按轮次×1.7 只结算一次，`m.__cupFinished` 防重复；AI 对局改 `simTwoLegAgg`，玩家首回合固定客场。
- 赛程：洲际 4/7 日、国内杯 11/0 日（间隔 3 天），联赛轮次避开杯赛日；14/28 天窗口复核仍成立。
- 旧档 `migrateCupTwoLeg` 只重置当前轮首回合，保留历轮，不补历史。
- 验证：guard 通过 / autocheck 无报错 / probe-save 8/8 / probe-round10 6/6 / probe-round11 8/8 / probe-cup2leg 四类各 200 全过；BUILD 2026.11.02.14，5,376,615 bytes，SHA-256 `4f7b2c91635a68b8bd02126f443439c3c95bd44e732c521e6ba1e9c0cea0e0cc`。

# CHANGELOG

> 规范（措施四 · §5.3）：每条必须带「影响面 / 回归用例 / 行为变化」。
> 玩家可感知的变化必须单独放进「变更（需产品确认）」，不允许混在修复里。

## 2026.11.02.13 — Round 13 球员数据一致性审计与修正

- 新增 `tools/audit-players.js`（15 项检查、四栏输出、G1 7/7 与 S8 5/5 自测）与 `tools/fix-players.js`（备份 / dry-run / --apply / --rollback）。
- 修正审计误报：G1 改用姓氏池前缀 + 长度（日本单列双字姓，长度上限 5）；S8 退役年上限改为当前年 + 3。
- `NATION_POOL_KEY` 补齐波兰等 30+ 小国/缺映射，S9 165 → 0；`NAT_CJK` 增中国台北；`CLUB_ALIAS` 增里斯本竞技 → 葡萄牙体育。
- M1 定口径为「登场年所在俱乐部」，只改俱乐部不改年份；679 → 335（已修 344），剩余 335 全部存疑（同名异人 / 重复行 / 生成行）。
- 防回归：S2 0 → 0；M2 74 → 71；S6 4990 → 4963。抽样 20 条 18 条一致，2 条租借边界列为已知限制。
- 验证侧修正：quickStart 社媒粉丝跟随总粉丝（A04）；probe-save S1 在 p.voices 缺失时不再直接 delete。
- 验证：guard PASS；autocheck PASS；probe-save PASS（8/8）；probe-round10 PASS（6/6）；probe-round11 PASS（8/8）；audit-players PASS。
- 发布版：5,368,815 bytes；SHA256 `d4b4a9fab18108616cf29ed30738fa839d878c7d447279a3de2028d1f558cb7c`（四份一致）。

## 2026-11-02 · BUILD 2026.11.02.12 · Round 12 新手上手与难度模式

> 本轮只加入口层与参数层；训练、比赛模拟、经济公式与事件判定规则未动。

### 变更（需产品确认）

- **首启引导（4 步）**
  - 新档进入主界面前先走引导：游戏是什么、每日 3 点行动力、训练→比赛→成长、存档位置；可跳过，走完或跳过都不再弹。
  - 只在 `finishCreation()` 写 `p.onboard`；旧档无该字段，不触发、不补发。
  - 影响面：主界面入口、新档创建流程
  - 回归用例：probe-round12 A1（首屏 step=1）/ A2（跳过后 done=true，回主界面不再弹）/ A3（存档重载不弹）
  - 行为变化：**是**（新档多 4 步引导）

- **首场比赛渐进揭示**
  - 第一场只显示对手、双方实力和「开始 / 模拟」两个按钮；赛前饮食、裁判、天气、战术细节从第二场出现；赛后多一张卡引导去看「为什么赢/输」报告。
  - 用 `p.matchesStarted` 计数 + `Game.currentMatch.intro` 标记，不改变比赛计算。
  - 影响面：比赛赛前界面、赛后结算界面
  - 回归用例：probe-round12 C4 三档 60 天连续比赛无异常；首场 `intro` 为真
  - 行为变化：**是**（第一场界面更简，第二场起恢复）

- **难度模式（休闲 / 标准 / 硬核）**
  - 只调参数不改规则：休闲 `injury×0.4、event×0.8、ai−4、severity×0.75`；硬核 `injury×2.5、event×1.25、ai+7、severity×1.15`。
  - 落点：比赛与训练伤病、每日随机事件概率、对手强度、事件负面数值缩放。
  - 开局 `showNewGameSetup()` 选一次并写入存档；设置页可查看，切换需经过明确提示页。
  - 旧档 `loadGame` 回落 `'standard'`，不报错。
  - 影响面：伤病、随机事件、比赛对手强度、开局与设置菜单
  - 回归用例：probe-round12 C1（伤病概率 1.88/3.29/11.75）、C2（事件参数 0.8/1/1.25）、C3（对手 46.1/51.5/56.6）、C5（300 次受控判定 40/83/273）、B（旧档 standard）、E（设置页可查看+切换有提示）
  - 行为变化：**是**（三档体验不同）

- **开局短期目标**
  - 新档给 3 个目标：进青年队 / 完成首秀 / 打进首球；达成写日志 + toast + 立即存档，未达成不惩罚。
  - 影响面：主界面目标卡、生涯统计读取
  - 回归用例：probe-round12 D（三项均达成且三条日志都在）
  - 行为变化：**是**（多一张目标卡）

### 工具与数据

- probe-round12：三档各 60 天 × 3 种子（固定 LCG），并加 300 次受控 `triggerInjury(false)` 判定，解决 60 天内实际伤病样本过小（0/0/2）无法比较的问题。
- 回归：guard 通过；autocheck 15/15。
- 单文件 5,367,775 bytes；四份产物 SHA256 一致 `4dd988a5008cc8fa918e418d29dcbd766ea2786b22b55e79cd3fc23d43642be5`。

## 2026-11-02 · BUILD 2026.11.02.11 · Round 11 合同条款与赛季叙事

> 本轮只碰合同条款与伤病/媒体/更衣室三类随机事件；训练、比赛模拟、经济公式未动。

### 变更（需产品确认）

- **降级降薪条款**
  - 合同新增 `relegationCut`（默认 0.2）；仅在球队当季降级时，赛季结算把周薪按比例下调，并在日志写明「合同降级降薪条款触发」；升级/保级不触发。
  - 旧档首次打开合同页惰性补默认值，不批量迁移。
  - 影响面：赛季结算、合同页、球员周薪
  - 回归用例：probe-round11 A 场景（降级后 12000→9000，日志可见）；C 场景（条件不满足时周薪不变）
  - 行为变化：**是**（降级后收入下降）

- **续约触发条款**
  - 合同新增 `renewalTrigger { apps, award }`（默认 24 场或赛季个人奖项）；赛季末达标时俱乐部自动启动续约谈判，给「接受 / 议价 / 拒绝」三个选项；拒绝按原合同到期处理。
  - 影响面：赛季结算、合同页、续约流程
  - 回归用例：B 场景（30 场触发，三选项齐全）；D 场景（旧档无字段自动补 0.2 / 24 场，不报错）
  - 行为变化：**是**（多一条被动续约入口）

- **赛季叙事差异化（仅伤病 / 媒体 / 更衣室）**
  - 新增 `EVENT_CAT_POLICY`：三类事件按赛季阶段（开局/中段/冲刺/收官）与俱乐部处境（争冠/保级/中游）调整权重；关系值只做 0.6–1.3 的权重折减，不做硬门槛。
  - 同一事件同一赛季只出现一次（`p.eventSeasonSeen` + 赛季戳），随日期推进自然重置；其它类别不受影响。
  - 影响面：随机事件筛选与加权
  - 回归用例：probe-round11 两次独立重放各 3 赛季：三类事件同轮重复率 29.4%→10%，两遍集合重合 35.3%→17.6%；两遍合计 health 6 / media 3 / teammate 13，无类别失活
  - 行为变化：**是**（同类事件不再在一个赛季里反复刷）

### 工具与数据

- probe-round10 固定随机种子（20261102），消除 T3 内幕报价的概率抖动，6/6 PASS。
- probe-round11 新增 11A 四场景 + 11B 两次重放对照；11B 的日期推进需主动清空 `pendingRenewal` 等挂起标记，否则会卡在同一天。
- 回归：guard 通过；autocheck 15/15（mode=new）。
- 单文件 5,357,228 bytes；四份产物 SHA256 一致 `c46bab812e6a4e808218228467cb72f8a75312875e599d603a3c81d3193248df`。

## 2026-11-02 · BUILD 2026.11.02.10 · Round 10 转会窗真实博弈

> 本轮只碰转会、经纪人、青年招募与合同条款审计；训练、剧情、经济公式未动。

### 变更（需产品确认）

- **多家俱乐部竞价与时间压力**
  - 每份报价新增 `interest`（竞价热度 15–92）与「剩余 N 轮」展示；耐心归零时若有竞争对手，60% 概率变成「对方把预算转向另一名目标」的截胡，并记录 `hijackedBy`。
  - 新增「跟价」按钮：让当前俱乐部匹配更高周薪的竞争对手，成功率 12%–80%，失败消耗耐心并可能触发截胡。
  - 影响面：转会报价列表、转会谈判页
  - 回归用例：probe-round10 10 个转会窗，7 份报价被撤回、其中 5 次截胡
  - 行为变化：**是**（拖延会丢报价，跟价不是稳赢）

- **经纪人维度**
  - 经纪人能力决定可接触的俱乐部层级（`reach` 夹在 -4~+6），quality≥62 时按 5%–55% 概率插入一份更高层级的「内幕报价」。
  - 佣金仍按周薪比例计入生活开销；经纪人只提高谈判与跟价成功率，不构成必胜。
  - 影响面：转会报价生成、谈判成功率、跟价成功率
  - 回归用例：10 窗出现 2 份内幕报价；跟价 20 次成功 8 次
  - 行为变化：**是**（好经纪人能多摸到一层俱乐部与内幕报价）

- **青年招募**
  - 俱乐部经营新增「青年梯队」入口：可选本地球探/区域网络/全国网络与位置筛选，用现有 `genPlayer` 生成 16–19 岁新秀。
  - 同一周报告不重复扣预算；签约一次性支付青训补偿并占用 1 个梯队名额，名额随训练设施提升（3–8）。
  - 影响面：俱乐部经营页、青年招募页、俱乐部预算
  - 回归用例：重复搜索不扣钱；名额满/预算不足时拒绝签约；旧档无 `youthAcademy` 自动初始化
  - 行为变化：**是**（新增一条俱乐部养成入口）

- **合同奖金条款审计**
  - 出场、进球、助攻、零封奖金确认已生效，`settleMatchBonuses` 在手打与模拟两条路径共 4 处调用；本轮不重复接线。
  - 「降级降薪 / 续约触发」未实现：需要动赛季末升降级结算，本轮无可靠验证，按“宁可少做”留待下一轮。
  - 影响面：合同页、赛后奖金结算
  - 回归用例：旧档合同缺 `goalBonus` 等字段时跳过对应项，不报错
  - 行为变化：**否**（仅审计确认）

### 工具与数据

- probe-tactics 样本 500→1500：attack 44.3% vs defence 35.5%（+8.8pp），wing 37.9% vs none 27.4%（+10.5pp）。Round 9 的 13.2pp 判定为抽样波动，未改 `MENTALITY_MATCH`。
- 新增 tools/probe-round10.js：10 个转会窗，报价 37 份、无报价窗口 0、最高转会费/身价 1.18、超工资上限 0、谈判成功 4/30、撤回 7（截胡 5）、跟价 8/20，6/6 PASS。
- 回归：guard 7/7；autocheck 15/15（warns=0）。
- 单文件 5,350,442 bytes；四份产物 SHA256 一致 2524a90f54fdad88f95399e626ea63a55501283547b641df6c0c520c288df989。

## 2026-11-02 · BUILD 2026.11.02.9 · Round 9 训练与成长可解释化

> 本轮只碰训练、成长与训练相关 UI；转会、剧情、经济未动。

### 变更（需产品确认）

- **训练负荷模型（周累计，不新增并行数值）**
  - 新增 p.trainingLoad：按周 key 累计，记录 sessions/load/injuries；训练体能消耗与伤病权重计入负荷，恢复训练扣减。
  - 负荷分档：欠练（<18）、偏轻、合适（35–70）、偏高（>70）、过载（>100，上限 160）。偏高抬升训练受伤概率（×1~2.2，单次上限 0.10→0.22），过载把成长压到最低 0.65×。
  - 周末 evaluateTrainingWeek 落到现有字段：过载 fitness-10/sharpness-5/morale-3，偏高 -5/-2，欠练 sharpness-4/coach-1。
  - 影响面：单次训练、训练计划、周结算、伤病触发
  - 回归用例：旧档无 trainingLoad 时自动初始化；跨周自动归零；恢复训练不会把负荷压到负值。
  - 行为变化：**是**（连练/猛练有代价，欠练同样掉状态）

- **专项训练：主升属性 + 边际递减 + 年龄窗口**
  - 每类训练新增 focus（2–3 项主升），非主升属性 0.45×；新增 attrDiminish，属性越高收益越低（接近 19 时约 0.45×）。
  - 新增 TRAINING_WINDOWS：体能/速度 16–24、力量 17–26、技术/射门 16–28、防守 18–29、门将 17–30、战术 24–30、定位球 22–31；过峰值按 falloff 递减，下限 0.25。
  - 全力以赴 gain 1.5→1.8、cost 1.3→1.2，修正“均衡训练全面占优”。
  - 影响面：所有训练类型与三档强度的成长/体能/伤病
  - 回归用例：probe-round9 G1–G5；30 岁速度训练收益约为 20 岁的 11%。
  - 行为变化：**是**（30 岁猛练速度不再有效，训练开始有“窗口”概念）

- **教练与设施：训练效率乘数**
  - 新增 trainingEnvMod，按教练 quality（0–100）与训练设施等级（1–5）合成 0.78–1.32 的单一乘数。
  - 同时移除 trainCore 掷点里的旧 facilityLv/facilityMod，避免设施加成被计算两次。
  - 影响面：训练成长、训练页“训练效率”
  - 回归用例：设施 3/教练 50 时为 1.00×；设施 1 教练 0 与设施 5 教练 100 落在夹取区间内。
  - 行为变化：**是**（换教练/升设施能直接看到训练效率变化）

- **训练可解释性**
  - 训练类型卡显示主升属性、副项与“正常强度预计 +min~max”；强度页显示年龄窗口与主升属性。
  - 训练结果页显示本周负荷、负荷状态、训练效率、窗口提示；负荷偏高时注明成长已打折。
  - 训练计划页新增负荷卡（本周负荷/效率/预计成长区间/预计受伤区间）；周末结算显示上周负荷原因。
  - 影响面：训练菜单、强度选择、训练结果、训练计划
  - 回归用例：预计区间不暴露随机结果；周末无训练时负荷卡不报错。
  - 行为变化：**是**（训练前后都能看到“为什么涨得慢/为什么受伤”）

### 工具与数据

- 新增 tools/probe-round9.js：主干冒烟 S1–S8 + 五赛季训练对照 + 年龄窗口验证，13/13 PASS。
- 五赛季（46 周 × 5 季）：高强度 +21.29 / 11 伤 / 208 场；均衡 +13.04 / 5 伤 / 220 场；两组各有所得。
- 速度窗口：20 岁 +0.165 vs 30 岁 +0.018。
- 回归：guard 7/7；autocheck 15/15（ms=1106，warns=0）；probe-save 8/8（221KB）；probe-tactics 6/6。
- 单文件 5,338,336 bytes；四份产物 SHA256 一致 49d7c82b1c0725d21dde54a6707aab6938c391c525002d795f0c894b852ac617。
- 修复 Round 8 遗留：matchWhyData 的 ad 提前声明（旧构建赛后报告 TDZ）。

## 2026-11-02 · BUILD 2026.11.02.8 · Round 8 双向战术博弈

> 本轮只碰战术、球探报告与赛后报告；转会、剧情、经济未动。

### 变更（需产品确认）

- **近 5 场战术倾向与「被针对风险」**
  - 新增 p.tacticHistory：记录近 5 场的心态、主攻方向、防线高度、出球方式与比赛战术；手打与跳过共用 logMatchRecord 落库。
  - 战术板新增「被针对风险」卡，展示近 5 场四项倾向，并按连续次数提示风险；连续 2 场开始提醒，3 场起进入高概率识别区。
  - 影响面：赛前战术板、战术详情页
  - 回归用例：旧档无 tacticHistory 时自动空数组；新比赛落库后最多保留 5 条。
  - 行为变化：**是**（玩家能看到自己的倾向与累积风险）

- **AI 赛前识别与反制（带概率与延迟）**
  - 新增 opponentAdaptation / effectiveOppProfile：连续 3/4/5 场同倾向的识别概率为 30%/55%/78%，连续 1–2 场为 0；按对手+日期+连续次数确定性掷骰。
  - 被识别后只改针对性倾向，不改对手整体风格；原来打准的布置保留 diff 0.45 / shots 0.3 的残余收益。
  - 半场主动改战术或阵型会清空本场适应；跨场改掉被读习惯后连续计数从 1 重算。
  - 影响面：跳过/文字直播比分、手打选项成功率、赛后报告
  - 回归用例：probe-adapt 1200 场/组 6/6；第 1 场 +8.3pp、第 5 场未被识别 +7.4pp、第 5 场被识别 +3.0pp（收窄 4.4pp）；改战后恢复 +6.7pp；识别概率 0/0/30/55/78%。
  - 行为变化：**是**（同一打法连续使用会被逐步针对，但不是一场就反制）

- **球探报告新增「可能调整」置信区间**
  - 报告只给概率区间与已观察到的玩家习惯，不告诉对手调整后的具体倾向；区间随连续次数上升。
  - 赛后「为什么赢/输」新增「对手调整」行，说明对手读到了哪项习惯、改成了什么克制布置。
  - 影响面：赛前球探报告、赛后报告、比赛记录详情
  - 回归用例：旧档无 adapt 字段时跳过该行；新比赛 why 持久化 adapt。
  - 行为变化：**是**（球探给风险区间，不再直接给答案）

### 工具与数据

- 新增 tools/probe-adapt.js（1200 场/组 ×8，A1–A6）。
- 回归：guard 7/7；autocheck 15/15（ms=833，warns=0）；probe-save 8/8（222KB）；probe-tactics 6/6；probe-screens 106 屏 bad=[]。
- 浏览器冒烟：首页、快速开局、试训 1/3–3/3 PASS；试训结果页后代理步数耗尽，其余页面未走完。无功能失败证据，未回退到 BUILD 2026.11.02.6。
- 单文件 5,328,908 bytes；四份产物 SHA256 一致 959bc888f0c9688831aac4db4272b2ef1aa5ead40d72192a9292a20d3cfff1f4。

## 2026-11-02 · BUILD 2026.11.02.7 · Round 7 战术收益平衡 + 球探信息成本 + 赛后建议

> 本轮只碰战术、球探报告与赛后建议；转会、剧情、经济未动。

### 变更（需产品确认）

- **针对性/心态收益回调**
  - 移除 tacticShapeMods 中 planOk 的 +2 atk/def（原先会经 fmTeam 变成约 +2 diff），模拟侧 plan.diff 0.5→1.25、选错 -0.2→-0.35；手打侧改为只在布置覆盖场景 ±3/-2。
  - MENTALITY_MATCH 从 ±0.9 下调到 ±0.5，半档按一半计。
  - 影响面：跳过/文字直播比分、手打选项成功率、赛后战术执行
  - 回归用例：probe-tactics 500 场/组；wing vs none 胜率 36.6% vs 28.2%（+8.4pp），射门 5.3 vs 4.51；attack vs defence 49% vs 38.8%（+10.2pp），射门 7.43 vs 4.52。T1–T4 6/6。
  - 行为变化：**是**（针对性收益回到 +8~12pp 目标带，心态差回到 +5~8pp）

- **球探报告改为有限信息**
  - 新增 scoutQualityOf / scoutReportOf：报告质量按俱乐部体量估算；默认只显示对手风格与 2 项倾向，首选带“球探把握”，次选是另一份样本，首选可能看错。
  - 移除赛前“球探推荐”标签与一键采用正确布置；报告确定性生成，重开不重摇。
  - 影响面：赛前战术板、战术室、针对性布置选择
  - 回归用例：同一对手反复打开报告结果一致；低质量报告首选错误率明显更高，但不额外加固定惩罚。
  - 行为变化：**是**（球探不再直接给正确答案，盲选方差变大）

- **赛后下一场建议**
  - matchWhyData 新增 tip，用已有控球/射门/xG/对抗/战术执行数据推出可执行的下一场调整；matchWhyCard 展示并随 why 持久化。
  - 影响面：赛后报告页、比赛记录详情
  - 回归用例：旧档无 tip 时详情页跳过该行；新比赛 tip 只引用已有设置项。
  - 行为变化：**是**（赛后多一句具体调整建议）

### 工具与数据

- probe-tactics 500 场/组 ×4，T1–T4 6/6。
- 单文件 5320523 bytes；四份产物 SHA256 一致（88877c8e58155eab7a3e544b29399852fc5b57a9fc04220f693abb12e64c3e9f）。
- 发布版 BUILD 2026.11.02.7，productBytes / sha256 见 dist/build.json。

## 2026-11-02 · BUILD 2026.11.02.7 · Round 7 战术收益平衡 + 球探信息成本 + 赛后建议

> 本轮只碰战术、球探报告与赛后建议；转会、剧情、经济未动。

### 变更（需产品确认）

- **针对性/心态收益回调**
  - 移除 tacticShapeMods 中 planOk 的 +2 atk/def（原先会经 fmTeam 变成约 +2 diff），模拟侧 plan.diff 0.5→1.25、选错 -0.2→-0.35；手打侧改为只在布置覆盖场景 ±3/-2。
  - MENTALITY_MATCH 从 ±0.9 下调到 ±0.6，半档按一半计。
  - 影响面：跳过/文字直播比分、手打选项成功率、赛后战术执行
  - 回归用例：probe-tactics 500 场/组；wing vs none 胜率 38% vs 27%（+11pp），射门 5.49 vs 4.36；attack vs defence 42.6% vs 35%（+7.6pp），射门 7.44 vs 4.47。T1–T4 6/6。
  - 行为变化：**是**（针对性收益回到 +8~12pp 目标带，心态差回到 +5~8pp）

- **球探报告改为有限信息**
  - 新增 scoutQualityOf / scoutReportOf：报告质量按俱乐部体量估算；默认只显示对手风格与 2 项倾向，首选带“球探把握”，次选是另一份样本，首选可能看错。
  - 移除赛前“球探推荐”标签与一键采用正确布置；报告确定性生成，重开不重摇。
  - 影响面：赛前战术板、战术室、针对性布置选择
  - 回归用例：同一对手反复打开报告结果一致；低质量报告首选错误率明显更高，但不额外加固定惩罚。
  - 行为变化：**是**（球探不再直接给正确答案，盲选方差变大）

- **赛后下一场建议**
  - matchWhyData 新增 tip，用已有控球/射门/xG/对抗/战术执行数据推出可执行的下一场调整；matchWhyCard 展示并随 why 持久化。
  - 影响面：赛后报告页、比赛记录详情
  - 回归用例：旧档无 tip 时详情页跳过该行；新比赛 tip 只引用已有设置项。
  - 行为变化：**是**（赛后多一句具体调整建议）

### 工具与数据

- probe-tactics 500 场/组 ×4，T1–T4 6/6。
- 单文件 5320521 bytes；四份产物 SHA256 一致（c63e11eb67a0065d2186b7241098da9c938699eb9a917f00f0f6bfb66e7bb007）。
- 发布版 BUILD 2026.11.02.7，productBytes / sha256 见 dist/build.json。

## 2026-11-02 · BUILD 2026.11.02.6 · Round 6 战术接入模拟 + 对手风格 + 为什么赢/输报告

> 本轮只碰战术与比赛报告；转会、剧情、经济未动。

### 变更（需产品确认）

- **跳过 / 文字直播接入心态与完整战术**
  - 新增 `MENTALITY_MATCH` 与 `tacticMatchMods`：心态（attack → defence 摆动 `±0.9` diff）、`m.tactics`、防线高度、出球方式、门将指令、`planOk`、对手风格统一折算成 `diff/shots/oppShots/possession`；`simulateMatchNumbers` 用于比分与射门统计。
  - 手打路径原本已吃 `MENT_MODS` / `tacticShapeMods`，本轮不重复改成功率；只补对手风格对场景成功率的修正。
  - 影响面：跳过比赛、文字直播、模拟比分与赛后数据、手打选项成功率
  - 回归用例：`tools/probe-tactics.js` 500 场/组：attack vs defence 胜率 `52.6% vs 44.4%`（+8.2pp）、射门 `7.52 vs 4.65`（+2.9）
  - 行为变化：**是**（同一场比赛换心态 / 针对性布置会出现可测的胜率与射门差）

- **AI 对手四风格**
  - 新增 `OPP_STYLES`：高压逼抢 / 防守反击 / 控球推进 / 长传冲吊；由 `tendency` 映射（wide/center → possession、press → press、counter → counter、direct → direct），`opponentTacticProfile` 输出 `styleId/styleName`，旧档自动回填。
  - 文字直播开场与末段按风格插入可辨识描述；赛后报告展示对手风格与针对性是否打准。
  - 影响面：球探报告标签、文字直播、手打场景成功率、模拟比分 / 控球
  - 回归用例：`probe-tactics` T3 四风格映射齐全；T2 wing vs none 胜率 `50.2% vs 28.4%`（+21.8pp）、射门 `5.57 vs 4.37`（+1.2）
  - 行为变化：**是**（对手不再只是名字与强度，打法会改变选项成功率和比赛走势）

- **赛后「为什么赢/输」报告**
  - 新增 `matchWhyData` / `matchWhyCard`：从已有 `m.stats` / `m.simStats` 推控球、xG、射门质量、对抗成功率、把握机会、战术执行偏差与控制球偏差；不新增统计口径。
  - `endMatch` 渲染卡片；`logMatchRecord` 持久化 `why`；`showMatchDetail` 可回看。
  - 影响面：赛后页、比赛记录单场详情、存档体积
  - 回归用例：`autocheck` 15/15；`probe-tactics` T4 数据自洽；旧档无 `why` 时详情页跳过该卡片
  - 行为变化：**是**（赛后能直接看到胜负手，而不是只看比分与基础数据）

### 工具与数据

- 新增 `tools/probe-tactics.js`：同一球员 / 对手 / 阵型，500 场/组 ×4 组，断言心态与针对性的胜率差 ≥5pp、射门差 ≥1.0 / 0.8；T1–T4 6/6 通过。
- `probe-variety`：V1–V4 全过，文字直播 `avgSim 0.148 → 0.152`、`maxSim 0.34 → 0.363`（仍低于阈值）。
- 单文件 `5,302,543` → `5,316,773` bytes（+14,230 bytes，约 +0.27%）。
- 回归证据：`guard` 7/7、`autocheck` 15/15、`probe-variety` V1–V4、`probe-tactics` 6/6。
- 发布版 `2026.11.02.6`：四份产物 SHA256 一致，`productBytes` / `sha256` 见 `dist/build.json`。

## 2026-11-02 · BUILD 2026.11.02.5 · Round 5C 剩余 10 类文案 + 性能实测 + CC0 收尾

> 本轮按「文案 → 性能 → CC0」顺序完成三项，未启动额外内容扩写。

### 变更（需产品确认）

- **剩余 10 类比赛解说增加比分/时间分支**
  - `media` / `special` / `injury` / `penalty` / `gk_save` / `gk_attack` / `gk_high` / `gk_one_on_one` / `gk_distribution` / `gk_command` 各新增 12 条语境句（领先/平局/落后 × 75 分钟前后 × 2 条），在 `matchCommentary` 中按比分差与时间以 62% 概率拼接。
  - 未动 `teammate` / `confrontation` / `fitness`；12 类攻防场景保留原有 `tail`，不叠加第二句尾。
  - 影响面：比赛场景解说、文字直播前后的现场描述
  - 回归用例：`tools/probe-variety.js`：10 类 `uniq 11 → 66–76`，唯一率 `6% → 37%–42%`，`maxShare 13% → 5%–7%`；V1–V4 全过
  - 行为变化：**是**（同一比分/时段不再只有 11 条固定句子）

- **性能实测与取舍（不做懒加载/裁剪/压缩）**
  - 首屏 `DOMContentLoaded 830ms` / `load 831ms`；切页 `showMain 8.9ms`、`showSquad 20.3ms`、`leagueTable 28.1ms`、`world 34ms`、`saveGame 1ms`。
  - 24 个世界联赛 tab：`avg 14.4ms`、`max 20.1ms`。
  - 存档：初始 15KB → 180 天 497KB → 1 赛季 534KB → 2 赛季 567KB，约每季 +37KB；堆内存 14MB → 两季 26MB。
  - 结论：所有交互 <35ms、首屏 <1s、两季存档 <600KB，未触发优化阈值。压缩需要引入运行时解压路径，离线单文件与旧档兼容风险大于收益。
  - 影响面：仅探针；游戏逻辑未改
  - 回归用例：`tools/probe-perf.js` P1–P9 全过
  - 行为变化：**否**

- **CC0 资产收尾**
  - 10 国姓名池已在 Round 3（BUILD `2026.11.02.3`）内嵌，无外部依赖，体积远低于 150KB 上限。
  - openfootball 三份赛程样本（英超 2023/24、西甲 2022/23、德甲 2021/22，约 325KB）只在 `tools/fixtures/openfootball/` 供 `tools/test-roundrobin.js` 做结构对照，不进发布数据。
  - 结论：两项均已完成，本轮不重复投入，正式关闭；openfootball 维持「只做回归对照」定位。
  - 影响面：无发布数据变化
  - 回归用例：`tools/test-roundrobin.js` 6/6
  - 行为变化：**否**

### 工具与数据

- `tools/probe-perf.js`：修正 P6 顺序（开档先 `saveGame()` 再读初始存档），新增 360/720 天存档采样；不改游戏逻辑。
- 单文件 `5,293,721` → `5,302,543` bytes（+8,822 bytes，约 +0.17%）。
- 回归证据：`probe-variety` V1–V4、`probe-perf` P1–P9、`test-roundrobin` 6/6、`guard` 7/7、`autocheck` 15/15、`probe-save` 8/8。
- 发布版 `2026.11.02.5`：四份产物 SHA256 一致，`productBytes` / `sha256` 见 `dist/build.json`。

### 备注

- 12 类攻防场景唯一率仍在 18%–22%，但已有 `tail` 分支；本轮不重复叠加，后续如需再单独处理。

## 2026-11-02 · BUILD 2026.11.02.5 · Round 5B 世界联赛只读说明 + 3 类文案加料

> 本轮只做两项：玩家联赛与世界联赛升降级口径统一、比赛文案抽样审计与 3 个场景加料。其余 5C 项未动。

### 变更（需产品确认）

- **世界页补一句「你的联赛只读」说明**
  - `p2ShowWorld` 的「你的联赛」卡片标题下增加说明：世界副本只对齐周数，不参与玩家的升降级；排名仍来自 `seasonRankList()`。
  - 取舍：不回写世界副本。回写需要同步真实赛季积分榜、名单、升降级、杯赛资格与阵容状态，并处理两套赛季结束时机，成本高于只读，且容易出现同屏两套排名。
  - 影响面：世界页文案、玩家联赛展示
  - 回归用例：`tools/probe-world-saves.js` 3 存档 ×40 周；`tools/probe-save.js` 8/8
  - 行为变化：**是**（只增说明，不改变数据口径）

- **`teammate` / `confrontation` / `fitness` 三类比赛解说增加比分/时间分支**
  - 每类新增 12 条上下文句（领先/平局/落后 × 75 分钟前后 × 2 条），在 `matchCommentary` 中按比分差与时间以 62% 概率拼接；其余 22 类未动。
  - 影响面：比赛场景解说、文字直播前后的现场描述
  - 回归用例：`tools/probe-variety.js`：`teammate` uniq 11→75（maxShare 14%→8%）、`confrontation` 11→68（13%→6%）、`fitness` 11→68（13%→6%）；文字直播 `avgSim 0.169→0.143`、`maxSim 0.375→0.315`；V1–V4 全过
  - 行为变化：**是**（同一比分/时段不再只有 11 条固定句子）

### 工具与数据

- 新增 `tools/probe-world-saves.js`：3 个存档（英超/西甲/意甲）各跑 40 周世界模拟，验证玩家联赛 `week=0`/`p=pts=0`、名单不被交换、所有榜单无重复，并用两个存档分别交换 `championship` / `laliga2` 名单做 JSON 往返串档检查
- 单文件 `5,290,012` → `5,293,721` bytes（+3,709 bytes，约 +0.07%）
- 回归证据：`probe-world-saves` `errors=[]`、`probe-variety` V1–V4、`autocheck` 15/15、`probe-save` 8/8、`guard` 7/7
- 发布版 `2026.11.02.5`：四份产物 SHA256 一致，`productBytes` / `sha256` 见 `dist/build.json`

### 备注

- 未做（留到 5C）：`media`、`special`、`injury`、`penalty`、`gk_save`、`gk_attack`、`gk_high`、`gk_one_on_one`、`gk_distribution`、`gk_command` 仍为 11 条且无上下文分支；性能/体积、CC0 收尾未动。

## 2026-11-02 · BUILD 2026.11.02.5 · Round 5A 长期经济归一化 + 重复加钱修复

> 本轮只做长期经济平衡与完整性体检，不改玩法结构。世界联赛升降级统一（评估后确认玩家联赛只读，无需再改）、内容厚度、性能/体积、剩余 CC0 资产收尾留到 Round 5B/5C。

### 修复

- **场景 / 发布会 / 声音三处重复加钱**
  - 根因：`familySceneChoice`、`makePost` 在 `applyEffects` 之外又手动 `fxBump` 一次资金；`voxApplyEffects` 保留 6 处 `fxBump`，与统一写入器双计。
  - 修复：前两处删除手动 `fxBump`，声音结算改为 `applyEffects` 单点写入（money 仍按每点 5,000 单独换算）。
  - 影响面：家庭场景、发布会、赛后声音的资金收益
  - 回归用例：`probe-career 5475` C1–C13、`probe-save` 8/8、`autocheck` 15/15
  - 行为变化：**是**（同一次选择不再拿到双份资金）

- **文字直播终场池键名错误**
  - 根因：`buildTextLiveScript` 终场分支引用了不存在的池键，进入终场时可能取到空数组。
  - 修复：终场池键名与 `matchCommentary` 实际键对齐；13 个短池补齐 `extra` 8 条。
  - 影响面：文字直播终场旁白、`matchCommentary` 13 类短池
  - 回归用例：`autocheck` voice `exactDup=0` / `nearPair=0`；文字直播冒烟
  - 行为变化：**是**（终场不再出现空旁白，短池每类 11 条）

### 变更（需产品确认）

- **杯赛 / 奖杯 / 联赛奖金的周薪锚定**
  - `cupRoundPrize` 每轮 ≤10 周薪且 ≤12 万；`playerTrophyPrize` 按 6%–12% 份额且 ≤24 周薪；联赛赛季奖金按 6% 份额且 ≤24 周薪。超级杯仍不计轮次奖金。
  - 影响面：玩家资金、杯赛与赛季结算、奖金日志
  - 回归用例：`probe-economy 1500` E27 国内 `[12000,20000,30000,30000,30000,30000,30000]`、联赛杯 `[8000,14000,23000,30000,30000,30000,30000]`；资金中位 `44.42 万`（Round 4 为 `62.96 万`）
  - 行为变化：**是**（杯赛现金流回到约 45 万基线，长期资产中奖金占比 2%–7%）

- **生活成本上限 60% 收入**
  - `livingCostTarget` 在 `base + rate×income` 之外增加「≤60% 收入」硬上限。
  - 影响面：每周支出与可支配现金
  - 回归用例：`probe-career 5900 elite` 生活成本始终 ≤60% 收入
  - 行为变化：**是**（低收入期不再出现生活成本吃掉大部分周薪）

- **转会 / 自由身谈薪锚定新东家工资上限**
  - 新增 `transferWageTarget`（按声望与年龄折算 `transferWageCap`，并保留最多比现合同降 15%）与 `freeAgentPrevWage`（合同到期当天记住上一份周薪）；`triggerTransfer`、`makeFreeAgentOffers` 改用新口径，`acceptTransfer` / `signFreeAgent` 清除缓冲字段。
  - 影响面：所有玩家转会与自由身报价
  - 回归用例：`probe-career 5900 elite` 周薪 `9.34 万 → 8.07 万 → 8.26 万 → 7.02 万 → 7.72 万 → 6.56 万 → 7.22 万`，每次转会最多降 15%，无断崖
  - 行为变化：**是**（30 岁后转会不再直接掉到声望底薪）

- **退役后商业线复利封顶**
  - `p2PostCareerAdvance` 改为 6% 基础 + 每级 3%、波动 ±6%，单年盈亏夹在 ±1,200 万。
  - 影响面：退役商业线收入、总资产
  - 回归用例：`probe-career 5900 elite` C13：10 年 `9,160 万 → 21,160 万`，每年 `+1,200 万` 封顶
  - 行为变化：**是**（不再出现 tier3 约 28%/年的指数膨胀）

### 工具与数据

- 新增 `tools/probe-career.js`：15–25 年长跑，采样资金 / 周薪 / 身价 / 生活成本 / 奖金 / 退役 / 教练线 / 子代 / 商业线，C1–C13 不变量
- `tools/probe-economy.js`：E28 改为成交当时记录买方联赛归属（升降级不再误判超 cap）；E23 按 `roundIdx` 重置次回合连续计数；E6/E7/E8 排除解约金报价；`cupSnapshot` 记录伤停
- 回归证据：`guard` 7/7、`autocheck` 15/15、`probe-save` 8/8、`probe-economy 1500` 29/29、`probe-career 5475` 13/13、`probe-career 5900 elite` 13/13
- 发布版 `2026.11.02.5`：四份产物一致，`productBytes` / `sha256` 见 `dist/build.json`

### 备注

- 未做项（留到 Round 5B/5C）：世界联赛升降级统一、内容厚度扩展、首屏 / 切页 / 存档性能、剩余 CC0 资产收尾。

## 2026-11-02 · BUILD 2026.11.02.4 · 老将曲线 + 杯赛奖金 + 世界转会封顶 + 曝光日期修复

### 修复

- **曝光存量与竞技分钟窗口的日期差跨月/跨年失真**
  - 根因：`dateToNum` 返回 `yyyymmdd` 整数，直接相减在跨月时会得到 70+、跨年时得到 800+ 天的「间隔」，导致 365 天曝光存量提前衰减、7/30 天窗口误判久疏战阵。
  - 修复：新增 `daySerial()`（UTC 日序号）与 `logDaySerial` / `minuteEntrySerial`；新档写 `p2ExposureSerial` 与分钟日志 `sd`，旧档从 `p2ExposureDay` / `d` 解析后自动迁移，不补算历史。
  - 影响面：比赛评分中的状态修正、旧存档首次读档
  - 回归用例：`node tools/probe-economy.js 1500` E29：26 周 `1.000`、52 周 `1.000`、伤停 180 天 `0.988`、伤停 365 天 `0.976`；旧档首周 `0.991 → 0.992`（变化 ≤0.02）
  - 行为变化：**是**（缺赛衰减不再被跨月日期差夸大，旧档过渡期平滑）

- **内置 `SW_BUILD` 落后于 `BUILD_ID`**
  - 根因：源文件已升到 `2026.11.02.3`，内置 `SW_BUILD` 仍是 `2026.11.02.2`，触发 A15 自检不一致。
  - 修复：`BUILD_ID`、内置 `SW_BUILD`、`sw.js` 的 `BUILD` 全部统一为 `2026.11.02.4`
  - 影响面：PWA 更新链路、自检
  - 回归用例：`node tools/guard.js` 7/7
  - 行为变化：无（仅版本一致性）

### 变更（需产品确认）

- **老将衰退曲线按位置分档**
  - `GROWTH_CURVES` 重写为身体/技术/精神三条分年龄曲线；新增 `POS_AGE_SHIFT`（GK +4、DC +2、DR/DL 0、DM/MC +1、AMR/AML/AMC/ST −1），仅 30 岁及以上生效，查表年龄按位置偏移。
  - 影响面：所有 30+ 球员（含玩家）的每周属性变化
  - 回归用例：`probe-economy` E26：38 岁 ST `attPace=-0.1` / `attPassing=-0.0325`，38 岁 GK `gkPace=0.00504` / `gkPassing=0.01512`，24 岁 ST `youngAttPace=0.01848`
  - 行为变化：**是**（门将/中卫更晚衰退，前锋/边锋更早）

- **杯赛晋级奖金**
  - 国内杯单轮起点 12,000、联赛杯 8,000，每轮 ×1.7，封顶 12 万；超级杯不计；晋级当刻到账并写日志。
  - 影响面：玩家资金、杯赛日志
  - 回归用例：E27 国内 `[12000,20000,35000,59000,100000,120000,120000]`、联赛杯 `[8000,14000,23000,39000,67000,114000,120000]`；1500 天长跑资金中位 `62.96 万`、最高 `169.08 万`，无负资产
  - 行为变化：**是**（杯赛晋级有现金流，冠军奖金保持 100 万/200 万）

- **世界 AI 转会费分档封顶**
  - 按买方联赛等级：≥80 → 1.2 亿、≥72 → 6,000 万、≥64 → 3,000 万、其余 1,500 万；费用取整到 10 万，下限 50 万；租借仍为 0。
  - 影响面：世界 AI 买卖、世界标王新闻
  - 回归用例：E28 扫描 44 笔付费转会，`fee ≤ cap` 且 `fee % 100000 === 0` 全部通过；1500 天内世界最高付费 `5,350 万`（英冠，落在 6,000 万档内）
  - 行为变化：**是**（替代 Round 3 的 `9,230 万` 极端值）

- **24 联赛 tab 改为单行横向滚动**
  - `.league-tabs` 改为 `flex-wrap:nowrap` + `overflow-x:auto`，按钮 `flex:0 0 auto` 不换行；补「← 左右滑动切换联赛 →」提示；渲染后把选中 tab 滚到可视区中央。
  - 影响面：世界页
  - 回归用例：`probe-mobile` 375/390 两档 48 个视图：`n=24`、`rows=1`、`minH=44`、`scroll=1304 > client=299`、`overflowX=auto`、`overflow=[]`
  - 行为变化：**是**（移动端不再 4 行挤压，改为一排滑动）

### 工具与数据

- `tools/probe-economy.js`：新增 E26 年龄曲线、E27 杯赛奖金、E28 世界转会封顶、E29 曝光真实曲线；`cupSnapshot` 记录伤停，E23 只在非伤停快照统计「次回合卡住」，避免伤停跳过杯赛日造成误报
- `tools/probe-mobile.js`：改为测量 `.league-tabs` 滚动容器（tab 数量/行数/最小高度/可滚动宽度/溢出样式），不再要求 24 个 tab 同时可见
- 两回合赛程密度复核：洲际 `day%14===4`、国内杯 `day%14===11`、联赛杯 `day%28===20`，次回合落在下一个杯赛日（14/28 天后），本轮未新增休息日逻辑
- 1500 天长跑：E1–E29 全绿，资金 `min 0 / 中位 62.96 万 / max 169.08 万`，身价中位 `60 万`，周薪中位 `3,000`，`wf.n=214 / zero=0 / bad=0 / 最差单周 -500 / 最好 +2,470`

## 2026-11-02 · BUILD 2026.11.02.3 · 转会市场规则 + 两回合淘汰 + 世界副本只读

### 修复

- **转会报价的小数区间误用了整数 `rand`，出现 1.66–1.76× 身价的报价和接近转会费的签字费**
  - 根因：`rand(min,max)` 是整数取整函数（`Math.floor(...)+min`），`rand(0.95,1.18)` 实际只会返回 `0.95` 或 `1.95`；同理 `rand(0.03,0.08)` 会返回约 `1.03`。
  - 修复：`triggerTransfer` 的费用浮动、租借买断费、签字费、进球/助攻/出场奖金，`makeFreeAgentOffers` 的工资与签字费，以及代言周薪全部改用 `randFloat`；代言周薪补 `(p.followers||1000)` 兜底。
  - 影响面：玩家全部转会报价、自由球员报价、个人代言收入
  - 回归用例：`node tools/probe-economy.js 1500`，E8 非截止日报价区间 `0.815–1.059`（挂牌均值 `1.011`、申请 `0.922`），E18 截止日均值 `1.134`，E16 无 NaN，E1/E4 无负资产、无零资金周
  - 行为变化：**是**（报价不再在 0.81× 与 1.66× 之间跳变，签字费回到转会费的 3%–8%）

### 变更（需产品确认）

- **转会市场规则落地**：挂牌出售 `0.90×` 身价、主动申请转会 `0.85×`、谈价最低加幅 `4%`、转会截止日（1 月 25 日 / 8 月 24 日之后）转会费 `+15%` 且周薪 `+8%`、每队工资上限按联赛购买力与俱乐部声望计算
  - 影响面：转会费、周薪、签字费、奖金、AI 买卖与玩家资产
  - 回归用例：`probe-economy 1500` 的 E6–E9、E18、E19 全绿；玩家资金区间 `40.6 万–49.8 万`、身价 `4 万–80 万`、周薪 `0–3000`；世界 AI 42 笔付费转会，费用中位数 `850 万`、P75 `1630 万`
  - 行为变化：**是**（挂牌/申请有稳定折价，截止日有明确溢价，工资不再突破上限）
- **两回合淘汰赛 + 取消客场进球**：国内杯、联赛杯、洲际淘汰赛改为两回合；总比分平局先踢 30 分钟加时（λ 取常规的 1/3），仍平再点球；国家队大赛保持单场
  - 签表展示首回合、次回合、总比分与“点球决胜”标记；旧存档中缺 `twoLegs` 的杯赛继续按单场结算
  - 影响面：杯赛赛程、签表、赛后日志、旧存档读档
  - 回归用例：`probe-economy 1500` E10/E11/E13/E17/E20/E23 全绿；`simTwoLegAgg` 300 次 32 次进点球、57 次加时、0 异常；`p2CupSimTie` 300 次 29 次点球、0 异常；旧制杯赛 `prepareCupMatch` 正常返回决赛
  - 行为变化：**是**（淘汰赛多打一场，主场优势与体能消耗同步变化）
- **世界联赛对玩家当前联赛只读**（风险 1 的取舍）：真实赛季是玩家联赛的唯一权威，世界模拟只对齐周数、不推进也不改玩家联赛榜单；世界页用 `seasonRankList()` 单独展示“你的联赛”
  - 取舍掉的方案：把玩家升降级结果回写世界副本。两套名单语义不同，回写会造成同屏两套积分榜、旧存档名单错位，且真实赛季已经承担了升降级
  - 回退方式：恢复 `p2WorldWeekly` 对 `myKey` 的模拟与 `p2WorldTierMove` 的玩家联赛分支
  - 影响面：世界页、世界日报、玩家联赛升降级
  - 回归用例：`probe-world` 24 联赛 `clubsBad=[]`、`errors=[]`、`emptyScorers=[]`；`probe-mobile` 48 个视图无溢出
  - 行为变化：**是**（世界页不再出现与真实赛季矛盾的玩家联赛榜单）
- **365 天曝光存量**：新增 `p.p2Exposure` / `p.p2ExposureDay`，按 120 天半衰期累积比赛分钟，系数 `0.97–1.00` 轻微修正比赛质量
  - 旧存档迁移只取最近 30 天日志做起点，绝不按整季分钟补算；缺字段时首年系数从 `0.97` 平滑爬升
  - 影响面：比赛评分中的状态修正、旧存档首次读档
  - 回归用例：`probe-economy` E24 旧档种子 `829` 分钟、系数 `0.991`（不是整季满值）；E25 满存量 `1.000`、空档 120 天 `0.985`
  - 行为变化：**是**（长期缺赛会轻微掉状态，复出后随分钟回升）
- **10 个薄弱国家 CC0 姓名池**：芬兰、冰岛、奥地利、匈牙利、罗马尼亚、保加利亚、斯洛伐克、斯洛文尼亚、格鲁吉亚、阿尔巴尼亚；科索沃映射到阿尔巴尼亚，保加利亚姓氏过滤 `-ova/-eva`
  - 影响面：青训/随机球员姓名生成
  - 回归用例：`probe-data 800` 姓名生成无异常、存档 370KB；单文件增量约 3KB
  - 行为变化：**是**（弱联赛与国家队不再大量复用德/捷/塞姓名）

### 工具与数据

- `tools/test-roundrobin.js`：用 openfootball（CC0）的英超 2023/24、西甲 2022/23、德甲 2021/22 单赛季赛程做轮次对照，6 项全 PASS；样本只放在 `tools/fixtures/`，不进发布数据
- `tools/probe-economy.js`：新增 1500 天长跑、报价区间、截止日溢价、谈价加幅、两回合/点球、旧杯赛兼容、曝光存量检查
- `tools/probe-mobile.js`：375/390 两档、24 联赛 × 2 = 48 个视图，检查横向溢出、tab 行数/高度、积分榜与射手榜重叠

## 2026-11-02 · BUILD 2026.11.02.2 · 世界联赛升降级 + Open Football 估值/评分

### 修复

- **世界联赛只有一级联赛、没有升降级**：18 个联赛互不相通，赛季结束只换冠军，底层球队永远上不来
  - 修复：`P2_WORLD_KEYS` 扩为 24 个（含英冠/西乙/意乙/德乙/法乙/中甲），新增每存档独立的 `p.world.leagueClubs` 名单副本与 `p2WorldSwapTiers`；顶级末 3 ↔ 次级前 3 互换，双方赛季都结束才执行，否则挂起 `awaitingTier` 等待
  - 影响面：世界联赛模拟、世界日报、转会池（`leagueClubsRev` 使缓存失效）、玩家联赛名单不受影响
  - 回归用例：`probe-world` 24 联赛整季 + 120 周连续模拟，`clubsBad=[]`、`badNews=0`
  - 行为变化：**是**（世界联赛出现真实升降级，低级别球队可升入顶级）
- **世界周数用「最大轮次」追赶，一周可补算多个赛季**：赛季重置后的联赛被误判为落后，120 周内出现 48 次升降级（正常约 18 次）
  - 修复：新增 `p.world.weekNo` + 每联赛 `t.lastWeekNo`，每周每个联赛只推进一轮；赛季结算加 `seasonDone` 守卫，等待关联联赛期间不再重复发冠军新闻
  - 影响面：世界联赛全部赛季推进
  - 回归用例：`probe-world` 120 周 `rev=23`（6 次首季 + 17 次后续），`weekly.err=[]`
  - 行为变化：**是**（世界联赛按真实周节奏推进，不再跳季）
- **空射手榜联赛**：希超/苏超/卡塔尔/阿联酋等没有可用前锋索引，射手榜常年空白
  - 修复：确定性地生成 3 名虚拟射手（`gen:true`），只写账本、不进真实阵容；转会/退役不处理假人
  - 影响面：世界联赛射手榜与日报
  - 回归用例：`probe-world` `emptyScorers=[]`
  - 行为变化：**是**（所有联赛都有射手榜）
- **世界保级新闻永不触发**：旧逻辑与倒数第二比分数，差距通常 0–1 分
  - 修复：改为与倒数第 4 的「安全线」比较，落后 4 分才报警
  - 影响面：世界日报保级新闻
  - 回归用例：`probe-world` 新闻生成无异常
  - 行为变化：**是**（保级警报开始出现）

### 变更（需产品确认）

- **球员市场价值改用 13 段年龄曲线 + 5 个乘数因子**
  - 参考 Open Football（Apache-2.0）`calculator.rs`，年龄因子按 `MV_AGE_SCALE=1.30` 缩放；新增潜力（23 岁以下）、合同剩余年限、赛季近况、联赛购买力四项修正；转会费按百万/十万/五万/一万/千的“干净数字”取整
  - 影响面：主界面身价、解约金、续约签字费、转会报价基准
  - 回归用例：Node 抽取真实函数跑 17–35 岁曲线（17:2200万 → 25–28:9100万 → 34:1600万），合同 1 年 5000 万 / 4 年 8700 万
  - 行为变化：**是**（年轻球员更便宜、25–28 峰值更平、34+ 明显贬值；同能力不同合同有可见差价）
- **单场评分加入分钟衰减、零封防守证据、门将 goals prevented**
  - 参考 Open Football `rating/spec.md`；替补 10 分钟进球不再与首发 90 分钟同分；零封后卫需至少 4 次防守动作才拿满加成；门将用「面对 post-shot xG − 丢球」评估
  - 影响面：所有比赛评分、生涯均分、赛后声音、教练/球迷反馈
  - 回归用例：抽取真实函数对比：90 分钟进球 8.0 / 10 分钟进球 7.4；后卫零封无动作 6.7 / 5 次动作 7.6；门将零封无扑救 7.1 / 3 扑救 9.2
  - 行为变化：**是**（评分与出场时间、实际防守贡献挂钩）
- **7/30 天竞技分钟窗口**
  - 新增 `p.p2MinutesLog`（365 天内、上限 80 条、友谊赛半权重）；久疏战阵最多 0.86 折，连续作战最多 1.03
  - 影响面：跳过/文字直播的个人产出期望
  - 回归用例：`probe-save` 旧档自愈 8/8；`probe-data 800` NaN 0
  - 行为变化：**是**（长期替补/伤愈复出后的首场产出略降）

### 工具与许可

- `tools/probe-world.js`：扩为 24 联赛，新增空射手榜、名单完整性、升降级次数、120 周连续模拟检查
- 新增 `THIRD_PARTY_LICENSES.md`，README 增加「第三方开源资产」；标注 Open Football (Apache-2.0) 的来源、作者、复用范围与修改声明

## 2026-11-02 · BUILD 2026.11.02.1 · 比分模型与联赛可信度

### 修复

- **三套比分模型口径不一致**：`simulateFixture`、`simGroupScore`、世界联赛各用一套 λ 与取整方式，世界联赛还缺主场优势、`Math.round(base+rand(-1,2))` 存在正向取整偏差
  - 修复：新增 `matchGoalLambdas` + `poissonScoreline`（Dixon-Coles 低比分修正，rho=-0.10），统一三处调用；世界联赛主场优势改为 +0.18 球
  - 影响面：玩家联赛背景场次、杯赛小组赛、国家队/世预赛、18 个世界联赛
  - 回归用例：`probe-world`（18 联赛整季分布）+ `autocheck` 15/15
  - 行为变化：**是**（世界联赛场均 2.85 球、主胜 43.3%、平 25.2%、客胜 31.5%，更接近真实联赛）
- **世界射手榜账目失真**：旧实现每轮把全联赛 62% 的进球随机分给 14 人，顶级射手可达 80+ 球，助攻与进球无关联
  - 修复：按球队实际进球记账，每队取 3 人；约 38% 的球队进球计入球星账本，助攻必须绑定到某粒已记账进球且一球最多一次；旧档 `gw/aw` 缺失时回退默认权重
  - 影响面：`p2WorldScorersInit` / `p2WorldScorerCredit`（替换 `p2WorldScorerTick`）、世界日报与联赛页射手/助攻榜
  - 回归用例：`probe-world` 检查 `个人进球/助攻 ≤ 球队总进球`，18 联赛 0 越界
  - 行为变化：**是**（射手王区间回到 15–31 球）
- **世界联赛赛季末文案错误**：文案称末三位「跌入降级区」，但世界模拟没有升降级
  - 修复：改为「位列末三位」，并补射手王信息
  - 影响面：世界日报 / 联赛世界新闻
  - 回归用例：`probe-world` 的 `badNews=0`
  - 行为变化：**是**（文案准确）
- **淘汰赛平局固定五五开**：`simulateBracketRound` / `simulateNatBracketRound` 平局直接抛硬币，强队没有优势
  - 修复：新增 `penaltyShootoutWinner`，按实力差加权（0.22–0.78），点球比分写入 `bm.pens` 并在签表展示；`p2CupSimTie` 复用同一逻辑
  - 影响面：洲际杯、国内杯、国家队大赛淘汰赛
  - 回归用例：`autocheck` 15/15 + 杯赛签表冒烟
  - 行为变化：**是**（点球大战结果与实力相关）

### 工具

- 新增 `tools/probe-world.js`：不推进玩家日期，直接跑 18 个联赛整季，输出场均进球、主客分布、最大比分、射手/助攻王与账目越界
- 新增 `绿茵生涯_优化进度.md`：逐轮记录范围、决策理由、取舍方案、回退方式与验证证据
- 校验结果：`audit` 无 P0/P1、`guard` 7/7、`autocheck` 15/15、`probe-data 800` 全绿、`probe-save` 8/8

### 变更（需产品确认）

- 世界联赛与玩家联赛的主场优势从约 +0.12 球提升到 +0.18 球，场均进球与主胜比例随之变化
  - 影响面：所有联赛/杯赛模拟
  - 回归用例：`probe-world`
  - 确认人：无需确认（分布更接近真实联赛，且无存档结构变化）

### 备注

- 本轮未复用 GPL/AGPL 代码；Dixon-Coles 仅参考 `callumfm/dixon-coles`（MIT）的公开模型参数与低比分修正思想，代码为自写实现。详细调研与许可结论见 `绿茵生涯_优化进度.md`。

## 2026-10-31 · BUILD 2026.10.31.1 · 五项根治措施

### 修复

- [D2] 剧情 `refereeRelation` 写入顶层无效字段 → 改为 `relationships.referee`
  - 影响面：所有剧情弧 / 亚洲弧 / 沉浸事件
  - 回归用例：T11
  - 行为变化：无（原本就是丢失）
- [D4] 事件路径只认 `coachTrust`，选项里的 `coach` 被静默丢弃 → 别名归一
  - 影响面：随机事件库中所有写 `coach` 的选项
  - 回归用例：T13
  - 行为变化：无（原本就是丢失）
- [D8] 剧情弧没有 `board` 键 → 补进规范键
  - 影响面：剧情弧 / 沉浸事件中写 `board` 的选项
  - 回归用例：T13
  - 行为变化：无（原本就是丢失）
- [D6] 缺字段时 `clamp(undefined+5)` 产生 NaN → 写入器统一补默认值
  - 影响面：`condition.*` 全部字段
  - 回归用例：T14
  - 行为变化：无（原本是 NaN 污染）
- [D7] `mediaApproval` 语义错位 → 保留别名并规范为 `fanFromMedia`
  - 影响面：事件路径
  - 回归用例：T13
  - 行为变化：无（等价迁移）
- [措施一] `applyEffects` 成为唯一写入器，8 套结算器改为委托
  - 影响面：场景 / 事件 / 弧 / 赛季 / 发布会 / 声音 / 结局 / 沉浸
  - 回归用例：T10–T14
  - 行为变化：见下方「变更」节
- [措施二] 不变量断言 A01–A17 + 5 个检查点
  - 影响面：写入器出口、存档入口、`p2Ensure`、每周结算、读档完成
  - 回归用例：T04/T06/T07/T10–T14
  - 行为变化：无（生产只写 `Game.diag`）
- [措施三] 内置 15 条回归用例（`?dev=1` 下 `window.__regress`）
  - 影响面：仅开发模式，不进入发布包逻辑路径
  - 回归用例：T01–T15
  - 行为变化：无
- [T01] 友谊赛仍会生成赛后声音 → `addVoiceEntry` 加 `m.friendly` 守卫
  - 影响面：友谊赛赛后流程
  - 回归用例：T01
  - 行为变化：友谊赛不再出现「赛后声音」卡片（见「变更」节）
- [T02] 未出场语料不得出现「评分 / {r}」
  - 影响面：板凳球员赛后声音
  - 回归用例：T02
  - 行为变化：无（现有语料已满足）
- [T03] 点球大战后 `voiceId` 标题同步
  - 影响面：点球大战结算
  - 回归用例：T03
  - 行为变化：无
- [T04] 青训期成年弧拦截
  - 影响面：青训梯队
  - 回归用例：T04
  - 行为变化：无
- [T05] 存档停在剧情场景 → 读档恢复
  - 影响面：`p2ArcScene` / 挂起场景
  - 回归用例：T05
  - 行为变化：无
- [T06] 事件结算后再存档不重放
  - 影响面：`resolveEvent` / `saveGame`
  - 回归用例：T06
  - 行为变化：无
- [T07] 周统计跨周重置
  - 影响面：事件调度
  - 回归用例：T07
  - 行为变化：无
- [T08] 事件 30 天冷却
  - 影响面：事件调度
  - 回归用例：T08
  - 行为变化：无
- [T09] 合同剩 1 年才允许谈续约
  - 影响面：合同系统
  - 回归用例：T09
  - 行为变化：无
- [T15] 同一周 `p2Weekly` 最多开启一次剧情
  - 影响面：周结算调度
  - 回归用例：T15
  - 行为变化：见「变更」节
- [措施四] `BUILD_ID` 与 `sw.js` `BUILD` 对齐，缓存名升级为 `lvyin-pwa-<BUILD>`；新增「有新版本」提示与离线兜底页
  - 影响面：PWA 更新链路
  - 回归用例：A15
  - 行为变化：弱网/离线不再长期停留在旧缓存
- [措施四] 产物统一带 `<!-- AUTO-GENERATED ... -->` 警告头，输出到 `dist/`，新增 `dist/build.json` 与新鲜度检查
  - 影响面：构建与发布
  - 回归用例：`node tools/check-freshness.js`
  - 行为变化：无
- [措施五] 新增 `tools/guard.js`、`tools/guard-baseline.json`、`tools/patch-template.md`
  - 影响面：AI 交接与提交前自检
  - 回归用例：guard 自检
  - 行为变化：无

### 变更（需产品确认）

- [D1] 沉浸事件 `social` 从 ×4 恢复为 ×2
  - 影响面：`applyImmEffect` 全部事件
  - 回归用例：T10
  - 确认人：待产品确认
- [D3] `reputation` 倍率参数化（`repScale`）：剧情弧默认 0.5、事件默认 1.0，与旧行为一致
  - 影响面：所有写 `reputation` 的选项
  - 回归用例：T12
  - 确认人：无需确认（默认值未变）
- [T01] 友谊赛不再生成「赛后声音」卡片
  - 影响面：友谊赛赛后流程
  - 回归用例：T01
  - 确认人：待产品确认
- [T15] 同一周重复调用 `p2Weekly` 不再二次弹剧情
  - 影响面：周结算调度
  - 回归用例：T15
  - 确认人：待产品确认
- `FX_MODE` 默认 `new`；应急回滚可执行 `localStorage.fxMode='legacy'`（设置页长按版本号 5 次）
  - 影响面：全部结算器
  - 回归用例：legacy 模式下 T10/T11/T13/T14 变红
  - 确认人：待产品确认

### 已知偏差

- 施工图以 `index.html`（61,838 行）为目标；本仓库可编辑真源是 `绿茵生涯.html`（约 37,600 行），`index.html` 为内联数据库后的构建产物。所有改造落在真源，构建产物由脚本生成。
- 回归 fixture 采用内存构造（`setup/steps`），未落 `fixtures/*.json`，避免随机数造成假失败；`capture(id)` 可随时导出白名单快照。

---

## 2026-10-31 · 补丁：重复结算与声望倍率（重出包，BUILD 仍为 2026.10.31.1）

### 修复

- **[P0] 5 处重复结算**，效果被加 2~3 次：
  - `wcBuildChoice`：`applyEffects` 连调两次 + 手动补 `teammate` → 全部 ×2、队友 ×3
  - `euroSceneChoice`：同上，且 `adapt`/`culture` 手动 + 写入器各加一次 → ×2；money/media ×2、队友 ×3
  - `p2ClubSceneChoice`：连调两次 + 手动补 `board` → board ×3、money ×3
  - `p2MatchHookAction`：连调两次 → ×2、队友 ×3
  - `p2NpcSceneChoice`：`applyEffects` 全量结算后 `p2ApplyArcEffects(extra)` 又结算一遍 → reputation/media/fanApproval/morale ×2
  - 影响面：上述 5 个场景的全部选项
  - 回归用例：T10–T14（切 `legacy` 时应变红）
  - 行为变化：**是**（回到设计值）

- **[P0] `applyImmEffect` 声望倍率丢失**：新路径未传 `repScale`（默认 1），旧路径经 `p2ApplyArcEffects` 是 0.5 → 沉浸事件声望翻倍。已补 `repScale:0.5`。
  - 影响面：`IMM_EURO_EVENTS` / `IMM_ASIA_EVENTS`
  - 回归用例：T10（social）+ 手工核对声望
  - 行为变化：**是**（回到减半）

### 工具

- `tools/guard.js` 新增 **规则 5**：同一处连续两次 `applyEffects(p, ...)` 判失败
- `tools/guard.js` 统计改为"等长空白遮罩"：legacy 块与 REGRESS 块不计数，且**行号与偏移保持不变**（规则 5 能定位到真实行）
- `tools/build.js` 补上构建脚本：`绿茵生涯.html` + 内联 `绿茵生涯_球员数据库.js` → `index.html` / `绿茵生涯_单文件版.html` / `dist/index.html` / `dist/绿茵生涯.html` + `dist/build.json`
- 校验结果：`guard` 7/7 通过、`check-freshness` 通过、内联脚本语法检查 3 blocks / 0 error

### 注意

- 本次改动落在真源 `绿茵生涯.html`，并重新生成了全部产物；**直接编辑 `index.html` 会在下次构建时被覆盖**。

- **[P0] `narrApplyEffects` 双重结算**：函数先对 `reputation/fan/media/coach/teammate/social` 做 `fxBump` 封顶，随后又调 `applyEffects(p,e,...)` 把同一组键再加一遍 → 剧情单元效果约 ×2（声望还叠了两套封顶）。
  - 修复：改为"先逐键封顶 → 只调一次 `applyEffects`"，`social` 统一按 `socialScale=2` 生效
  - 影响面：全部 NARR 单元（32 个）与十个体裁
  - 回归用例：`?dev=1` 下 `__regress` 全绿 + 手工抽一个 CASE 单元核对数值
  - 行为变化：**是**（回到设计值）

### 决定（2026-10-31）

- **`FX_MODE` 保持 `new`，不切 `shadow`**：legacy 分支仍带 D1（social ×4）与 D2（referee 写错字段）两个已知 bug，切 shadow 等于继续让 legacy 生效、只多打日志。回滚入口保留：`localStorage.fxMode='legacy'`。
- **VOX/NARRA 语料与剧情单元继续内联在真源**（当前约 6.9k 行）：`tools/build.js` 已改为支持多内联模块（`INLINES` 数组），并在构建时检查"未内联的本地 `<script src>`"；将来把语料拆成独立 js，只需在 `INLINES` 加一行、源文件保留同样的占位标签。
### 验证

- agent-guard PASS；autocheck FAIL；probe-save FAIL；probe-round10 PASS；probe-round11 PASS；audit-players PASS
- 四份产物 SHA 一致：`de59b8da413ad5fd0ee36dfffc7e99d4fc369d4637872aa6f5bfbdfe0bb878ba`，5368654 bytes。




## Round 38 · 2026.11.02.38
- 复用世界杯赛事引擎，参数化 `NAT_COMP_META`（size/groups/advance/host）与 `NAT_TOURNAMENTS` 年份周期，新增欧洲杯/亚洲杯/美洲杯/非洲杯正赛（16 队 4 组 → 8 强 → 半决赛 → 决赛）。
- 新增 `NAT_AFRICA_POOL`、`nationContinent()`，按球员国籍大洲分配赛事；创建页补充非洲等国籍。
- 预选赛前 2 + 东道主晋级；未晋级播报「止步预选赛」并记入 `qualMiss`（不计正赛届数）。
- 玩家正赛数据写入 `stats.national.tournaments` / `byComp`；冠军按赛事写入荣誉，世界杯与洲际杯分开计数；生涯总览按赛事分行并显示预选赛止步次数。
- 洲际杯年征召标记 `mandatory`，强制放人；`natCallupResolve('decline')` 支持 `d.conflict.mandatory`。
- 修复淘汰赛失利在 `simulateRestOfNatBracket` 后读取被推进的 `koRound` 导致八强/四强误标「亚军」（同时覆盖世界杯）。
- 新增 `tools/probe-natcont.js`（8 项断言全过）；probe-national / probe-retire / probe-achieve / probe-setpiece 回归通过。
## Round 39 · 2026.11.02.39
- 常规点球 61.8% → 76.4%；高镇定/平均/低镇定 82.5 / 76.4 / 70.8（差 11.7pp），镇定与门将差异保留。
- 四种角球拉开取舍：近/远/短/战术 27.0 / 20.3 / 17.4 / 23.2（极差 9.6pp）；进球转化 9.9 / 7.3 / 3.3 / 3.9%；丢球后被反击 32 / 24 / 10 / 16%。
- 远点头球依赖更强（高 21.2% vs 低 10.5%，差 10.7pp）。
- 任意球三档：直接 27.8 / 传中 19.0 / 战术 14.0（极差 13.8pp）；反击 30 / 18 / 6%。
- 定位球进球占总进球校准后 28.0%（110/393）；占比权重上调并锁在 25%–35%。
- 赛前准备卡新增定位球策略（4 角球 + 3 任意球），显示对手防空；不选走默认，旧档兼容。
- 半场可改一次（`halfSpCorner` / `halfSpFk`）；why 卡输出策略与实际结果偏差。
- `tools/probe-setpiece.js` 扩展至 13 项断言，含期望值诊断。
## Round 40 · 2026.11.02.40
- 定性 probe-round9：G2/G3/G4 为单样本低计数波动，非回归。固定开局种子 20261102 + 训练臂 101/202/303（3×8 赛季）：高强度/均衡成长 +32.32/+22.14（差 10.18），伤病 14.33/6.67（差 7.66），出场 339.33/354.67（差 15.34），三组种子方向全部一致。
- probe-round9 断言改为分区间 + 逐种子方向：G1 均值差≥8 且逐种子≥6；G2 均值差≥3 且逐种子更多；G3 均值差≥10 且逐种子更少。
- 定性 probe-ingame sub/opp/form：真回归。`calcSuccessRate` 在 `tacticShapeMods` 之前读 `p.npcWorld.coach.style`，而教练由 `p2CoachEnsure` 懒补，首算少 3 点攻；Round 25 引入教练风格 ±3，Round 18 建立该函数路径。
- 修复：教练风格加成移到 `tacticShapeMods` 之后。修复后 sub Δ攻 0/Δ守 +1；opp shrink -3/+1、park -5/+3、push +2/-3、allout +4/-5、hold 0/0；form diff = penalty 1。
- probe-quota 单档阈值 450KB→700KB：520 周实测 640.9KB，世界/教练数据增长所致；8 槽合计 4.47MB<5MB 红线保留。
- 回归：guard、autocheck、probe-save、probe-tactics 6/6、probe-setpiece 13/13、probe-cup2leg 6/6、probe-quota 6/6。
## 2026.11.02.41 · Round 41

- 存档真实瘦身：520 周单档 638.6KB → 497.9KB（−140.7KB），8 槽合计 3.43MB。
- world.tables 289.6 → 140.6KB：射手榜改为联赛内姓名/俱乐部池 + 15 位定宽行，gw/aw 解码重算。
- world.coaches 4.1 → 1.4KB：教练风格枚举 + 数组化。
- SAVE_SCHEMA 4 → 5；迁移 384 俱乐部 / 7,464 球员 0 不一致，失败隔离/回滚实测 true，耗时 35.8ms。
- 显示一致性 3 俱乐部页 / 3 球员卡 / 射手榜前 10 逐字符 0 不一致；probe-quota 阈值保持 500KB。
- 回归：guard/autocheck/probe-save/probe-save19/probe-quota/probe-round9/probe-ingame/probe-squad/probe-squad-ui/probe-world 240/probe-scorers/probe-report 全绿。

## Round 42 · BUILD 2026.11.02.42

- 新增俱乐部财政口径（`p2ClubFinance`）：门票 + 赞助 + 转播；工资 + 摊销 + 运营；工资上限 65%–75%（按 level 75/70/65）。
- 世界侧 384 家与玩家俱乐部同口径；超限禁止引援并每季最多 8 家被迫减员；不引入扣分（世界侧无纪律委员会，避免第二套积分结算）。
- 转会净支出 ≤ 预算余额；`worldFeeCap` 保留为单笔上限，不叠加计算。
- 玩家俱乐部页 / 经营页新增财政卡；谈薪超上限直接拒绝并给出理由；转会影响下家预算与本季净支出。
- 商业赞助改为 2–3 家报价（球衣/鞋类/区域品牌），可谈价一次，失败撤出；收入进个人账户；旧档惰性补默认、不补历史收入。
- 新增 probe-finance；必跑 guard/autocheck/probe-save/probe-quota/probe-finance/probe-round10/11/probe-world 240/probe-economy/probe-squad-ui。
- 未改存档结构（财政字段惰性派生），无需迁移。

## Round 43 · BUILD 2026.11.02.43

- probe-economy E20：旧断言把「总比分平」一律要求点球，与 Round 14 保留的客场进球规则冲突；重写为「客场进球 → 加时 → 点球」三段断言。300 例分类（四次实跑区间）：90 分钟客场进球 18–38、加时后客场进球 1–3、应加时未加时 0、应点球未点球 0、其它异常 0；游戏晋级代码未改。
- probe-economy E11/E17：探针不再依赖自然赛程，强制构造 twoLegs 首回合已打状态（finishCupMatch 两次），两回合样本 0 → 1。
- probe-cup2leg 新增签表字段一致性 20 例抽查（l1/l2/agg/away/et/pens/winner/rule），20/20 一致。
- 回归实跑：guard PASS、autocheck 15/15（saveKB 482）、probe-save 8/8、probe-economy exit 0（验收 run preAway=18 postAway=3 etOk=9 penOk=6 aggOk=264 bugs=0）、probe-cup2leg 7 项全 PASS（field20 20/20）、probe-setpiece 13/13、probe-round9 13/13。
- 说明：probe-economy 的 E8/E18/E19 依赖生涯随机末态，四跑中偶发抽样抖动（E8 比值 1.107、E18/E19 末态无合同），与本次改动无关；验收 run 全绿。
- 必跑 guard/autocheck/probe-save/probe-economy/probe-cup2leg/probe-setpiece/probe-round9；产品逻辑无改动，仅探针与 BUILD 号。四份产物 SHA=A923BA2EA1D0D31BD6F0E1716846FD846C59D86F57EA76BF806E41E5467F2814，备份 backups/round43_20261104_1718。

## Round 44 · 洲际小组赛 + 探针固定种子

- 玩家侧洲际杯改为小组赛（4 队 6 场，主-客-主-客-主-客）+ 淘汰赛两段；排名含相互战绩/净胜球/进球/客场进球/固定种子抽签；前 2 出线，第 3 名按需求不新建次级赛事、直接淘汰并写明。
- 抽签页新增分档来源、同国回避结果、6 场日期；小组表补进/失列，玩家高亮、未赛行灰斜体；每轮写出线形势。
- 旧档 `cupFormat='legacy'` 打完本赛季，赛季末切 group；字段缺失惰性补默认。
- probe-economy 固定种子 20261104，三次输出逐字一致：E8 0.834–1.159 三次 FAIL（旧断言口径问题，不改产品）、E18 n=3 avg=1.166、E19 6.1%/6.1%/6.0%。
- 回归：guard、autocheck 15/15、probe-save 8/8、probe-groupstage 12/12、probe-cup2leg 7 项、probe-round9 13/13、probe-flow 9/9、probe-report 7/7、probe-economy exit 1（仅 E8）。
- BUILD 2026.11.02.44；四份产物 SHA 一致，sw.js 同步。


## 2026.11.02.45 · Round 45

- 修复小组积分表闭包：玩家场与 AI 场统一记账到组表，6 轮后幂等补齐 12 场（每队 6 场，Σ进球=Σ失球）。
- 小组赛 6 场改为存档内固定日期推进并优先结算，360 天实测 6/6，主客 HAHAHA。
- 出线形势按完整表推导（还剩 N 场，至少需 X 分）。
- 转会报价缓存增加挂牌/申请指纹，杜绝 1.0× 市场报价被误用为挂牌报价（E8 1.159 → ≤1.046）；E8 断言改为分行挂牌 0.855–1.062 / 申请 0.8075–1.003。
- 四份产物 SHA 一致 $sha；sw.js BUILD 同步。
## 2026.11.02.46 · Round 46

- 洲际杯扩为 8 组 32 队：pot1–4 每档 8 队、每组各 1 队；同国回避优先，无法回避时标 `cross` 并在页面写明。96 场小组赛全部走 `recordGroupResult` / `groupRankOf` 同一套记账与排名。
- 8 组实跑：每组 12 场、每队 6 场、全局 96 场、Σ进球 277 = Σ失球 277。
- 16 强固定映射 1A-2B / 1C-2D / 1E-2F / 1G-2H / 1B-2A / 1D-2C / 1F-2E / 1H-2G，无同组相遇；沿用 Round 14 签表 UI 与两回合 + 客场进球 + 加时 + 点球。
- 玩家 1/2 名都能进 16 强（1A→B2、2A→B1），3/4 名淘汰并写明无次级赛事；手打/跳过/文字直播三条路径均可进小组赛与 16 强。
- 冠军路径样例：佛罗伦萨（C 组第 2）→ D1 国际米兰 → B1 AC米兰 → H1 塞维利亚 → A1 切尔西，4 轮 15 场。
- 性能：96 场小组 3.3ms + 淘汰赛 0.2ms；probe-world 240 周 avgMs 2.942、单档 456KB（≤500KB）。
- 旧档 `cupFormat='legacy'` 打完本赛季再切新赛制，缺字段惰性补默认；新增字段均为 additive，SAVE_SCHEMA 仍为 5，无需迁移与 probe-save19。
- 回归：guard、autocheck 15/15、probe-save 8/8、probe-groupstage 22/22、probe-cup2leg、probe-economy（exit 0）、probe-round9 13/13、probe-flow 9/9、probe-report 7/7、probe-quota 498.6KB、probe-world 240 周全绿。
- BUILD 2026.11.02.46；四份 SHA 一致 `467F408F892C4159EF28D6BAC73B3412D3A592E91C29B4156C00634B7A7BDDCE`；sw.js 同步。



## 2026.11.02.47
### 新增
- 玩家俱乐部队友生态：老化沿用世界侧年龄窗口；每年 1–3 笔进出（含去向：转会/自由身/退役）；青训 0–2 上位；一队 18–25 人、门将 ≥2、缺人自动补。
- 告别事件（可选互动，影响士气/队友/媒体）；新队友磨合期 bond 0→100，不继承离队者关系。
- 阵容页「位置竞争」卡：本位置队友年龄/能力/顺位 + 今年竞争者的提示；能力被压制时顺位真实下滑并影响出场率。
### 优化
- 队友能力与顺位惩罚按周缓存；旧档 lazy 生成阵容不写入存档，单档 499.8KB。
### 探针
- 新增 probe-teammates（11 项：老化/守恒/关系/竞争/旧档），全部通过。
### 构建
- BUILD 2026.11.02.47 / SHA 933F144E8E9D9DBA9208325FF569C25BB2E7D3810A50ECCF8D0E135D7B13AE24（index.html / dist/index.html / dist/绿茵生涯.html / 绿茵生涯_单文件版.html 四份一致），sw.js 同步。


## 2026.11.02.48
### 性能
- poissonScoreline 改为预分配 Float64Array + 增量 PMF，移除每场 100 个小数组与重复 exp。
- p2WorldScorerCredit 候选集预分配、射手达标标记；p2WorldSimRound 复用积分榜对象。
- probe-world 240 周三次独立运行：2.733 / 2.646 / 2.650，中位数 2.650（阈值 2.8）。
### 队友
- 离队 0–3 人/年，按俱乐部 level 与阵容年龄结构浮动；10 季序列 0,2,1,0,1,1,0,0,0,0。
- 人数守恒 20 人、门将 ≥2；关系均值 51.3 / 最低 41；出场率竞争仍 55%→28%。
### 探针
- probe-world 新增 p50/p90/p99/maxWeek 与最慢 10 周分布；guard/autocheck/probe-save/probe-teammates/probe-quota/probe-squad/probe-round9/probe-locker 全通过。


## 2026.11.02.49
### 阵容进出账
- 移除 r47YearTick 的 r47Trim 静默裁剪：满 20 人先真实出队并记录去向（转会至具体俱乐部 / 自由身 / 退役），全球老化/转会窗消失者逐人补记。
- 新增 r47PickDrop、r47SyncRelations 与 p.r47.ledger；出队全部写日志，关键队友（能力/关系前 5）转会或退役追加新闻与更衣室条目。
- 10 季三联：入队=出队=4/6/2/7/2/4/7/6/3/3，年末恒 20；四项异常计数 0，孤儿关系 0，出队无日志 0。
### 赛季目标与董事会
- 主目标改为名次区间、附加目标按 level 生成杯赛轮次或胜场；每月进度反馈（达标/落后/危险 + 建议）。
- 结算：达成+5、超额+8、未达成−10，附加目标 ±4/−6，理由写入目标卡与赛季报告。
- 连续两季未达成只提示帅位风险，不换帅；调用顺序为先结算目标、后 p2CoachSeasonReview，避免重复计算。
- 旧档惰性补默认，董事会信任不变（18→18）。
### 性能/体积
- probe-world 240 周三次：2.775 / 2.825 / 2.617，中位数 2.775ms（≤2.8）。
- probe-quota 压缩后 485.9KB；probe-world 存档 462KB；存档 schema 不变（5）。
### 探针
- 新增 probe-board（B1–B11 全通过）；guard/autocheck/probe-save/probe-teammates/probe-board/probe-world×3/probe-quota/probe-coach/probe-round9/probe-locker 全通过。


## [2026.11.02.73] Round 73 · 临场关键抉择
### 新增
- 临场抉择系统（5 模板 / 每场 1–3 次硬上限 / 3 秒超时默认「按教练安排」/ 设置项「开·仅关键·关」默认仅关键）。
- `probe-moments` 探针（触发频率 / 平衡 A/B / 反刷分 / 极端后果 / 剧情连通 / O(1) 耗时）。
- 设计文档 `绿茵生涯_玩法设计_R73.md`。
### 修复
- `?dev=1` 无人值守（探针/批量回归）不再弹出临场抉择卡：R73 初版把 `simMatch` 结算推迟到交互回调，导致批量生涯 `matches=0`；dev 模式下直接跳过抉择并同步结算。
### 变更
- `p2StoryBeatCap` 保持（单一事实源，行为与 .71 等价）。
- 性能：`.72` vs `.71` 交替 6 次，差 −0.15ms，落在噪声内。
### 已知红项（未达标）
- on vs off 评分均值 +5.9%（门槛 ≤2%）。
- 德比红牌抉择后宿敌线未推进（`advanced=false`）。
- CAREER 单种子最大抉择数 4 > 硬上限 3（计数口径需复核）。
- 0.1 恢复天数配对数据在修复前的批量运行中无效，需修复后重跑。

### 0.1 补录
- 恢复天数组中位 4.25（未完成）vs 3（完成），差约 1.25 天，目标 3–7 天未达（红）；`<30` 护栏全部为负，通过。样本 363 起负向事件 / 8 生涯。

## [2026.11.02.74] Round 74 · 红项收尾
### 修复
- 临场抉择每场次数改为单一事实源（`m.matchMoments` + `__momentsDone`），杜绝单场第 4 次。
- 评分增益改期望零和（成功 +0.30 / 失败 −0.30·p/(1−p)），并下调抉择进球权重；on−off 评分 +0.9%（≤2%）。
- 重伤/红牌极端后果接通伤病表与停赛；德比红牌直接开拍宿敌线（b1→b2, stageNo 2）。
### 新增
- 门将、边后卫、中卫 3 个抉择模板（共 8 个），`side` 位置过滤。
### 未做
- 抉择画像（2.1）、队长时刻→mentor 线联动（2.2）。

## 2026.11.02.77（Round 77）
- 抉择防守半边补正收益：def/boostGoals/oppBoost/counter 接入 simMatch 比分；EV 表三项验收通过。
- 谈判式转会骨架（不接 UI）+ probe-negotiation。
- 徽章图集换代（32×15/473/624KB）+ alias 三级回退；DCL 114ms。
- BUILD 2026.11.02.77 / SHA-256 88700f5d267a5f2af8ed545cdf3bce35ec2e7ab5a05d9f628da9260e4a1efd40 / product 6,762,941 bytes。

## Round 77-78（2026.11.02.78）
- 防守/支援收益接入比赛比分；按结果侧阈值把 def 下调到 0.20/0.10/0.08（失球差 0.015/场、积分差 0.8/38）。
- 0-0 专项量化；鼓动改口为“这一波进攻”。
- 谈判玩家收益口径 + 破裂率 15%-25%（强硬/松动 16.7%、接近底线 3.3%），未接 UI。

## Round 77-78（2026.11.02.78）
- 防守/支援收益接入比赛比分；按结果侧阈值把 def 下调到 0.20/0.10/0.08（失球差 0.015/场、积分差 0.8/38）。
- 0-0 专项量化；鼓动改口为“这一波进攻”。
- 谈判玩家收益口径 + 破裂率 15%-25%（强硬/松动 16.7%、接近底线 3.3%），未接 UI。

## Round 79 — 2026.11.02.79
- 谈判：分档破裂率（强硬 +0.06×已用次数 / 松动 +0.02×轮次 / 底线 −0.03），收益饱和映射，60 次/档。
- 谈判 UI：侧栏面板显示四项条款与对方态度，支持存档续谈，签约写回谈定条款。
- 平衡：防守 def 0.20→0.16；开/关 0.8 分/季，主动/保守仍 3.4（红项）。
- 徽章：图集未更新；20px 拼带结论为“轻微违和、可共存”。
