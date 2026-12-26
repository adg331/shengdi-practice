# 学了么（原生地练）· 长期维护规则

本仓库为正在使用的 GitHub Pages PWA（https://adg331.github.io/shengdi-practice/）。任何人或 Agent 修改它，都必须保护 iPad 等现有设备的学习记录。除非用户明确批准有风险的迁移，不得以重新安装、清空浏览器数据、更换域名或新账号作为升级方案。

## 三条不可破坏的兼容约束

1. **题目 ID 永久稳定。** 新题分配全新 ID；修改正文、排版、配图时保留 ID。不得删除、复用或重编号已发布 ID；不得更改既有题型、答案编码或颠倒已发布选项位置。保留所有去重 alias 和 choiceMap。确需纠正原有答案、合并题目或处理错误 ID 时，先请用户确认影响，再记录迁移、提供映射并验证历史选择、历史正确性和错题关联。更新 `bank.json` 与 `index.html` 内置 JSON 要保持完全一致。不得为了通过测试而直接删除或重写兼容基线。
2. **学习数据向下兼容。** 保留 IndexedDB `shengdi2027-local`、object store `data`、key `state`，以及回退键 `shengdi2027-state`。旧 `schema:1` 备份（imported、attempts）必须可读、可迁移、可恢复。保留 Supabase 同步表 `shengdi_attempts_v1`、既有认证/绑定 storage keys、自然键事件哈希和追加式合并语义；不得重置、删除或覆盖已存在的用户数据。确需变更时提供向后兼容迁移、备份、回退方案、兼容性测试，并在实际修改数据库或账户配置前取得用户确认。服务端管理员密钥、个人答题记录、真实登录凭据不得写入仓库。
3. **已获得的奖励不可回收。** 当前规则 V1：北京时间从 2026-12-24 起每天完成 20 道不同题目（已判分，答错也计入），同日一张卡；卡片顺序由 12 款原始图鉴、辑号确定。所有已生效规则不可编辑或删除。新增目标只允许在 `rewards.js` 的 `REWARD_RULES` 末尾追加版本，生效日须晚于本次发布的北京时间日期；每个历史日期仍使用当日有效规则。不能重排/删除既有卡片 ID、改变旧辑映射或重算旧奖品；若需要改变图鉴结构、达标口径等，必须使用独立版本/明确迁移并验证旧奖励仍可恢复。注意：当前收藏由持续保留的答题记录推导，非独立奖励账本；不得清除答题历史。

## 发布流程

- 先阅读 `MIGRATIONS.md` 和 `tests/compatibility.test.cjs`。正常修改在本地通过 `node tests/compatibility.test.cjs`、`node tests/rewards.test.cjs`，以及相关功能测试。
- 任何改变 HTML/JS、资源等运行时内容的正式版本必须更新 `sw.js` 的 CACHE 版本，并保证完整缓存清单；Service Worker 只清除旧静态缓存，不应清除 IndexedDB 或 localStorage。
- GitHub Actions 通过当前代码与原始兼容基线、最新正式发布标签进行比较；测试失败则不部署 Pages。不得直接通过分支发布、禁用检查、强制跳过门禁或尝试更改测试以掩盖失败。
- 通过门禁后才发布；成功部署自动打 Git Tag。线上版本需要核验，回滚只回滚应用代码，不回滚或清除学习记录；如回滚会影响新题 ID 或已生效规则，不得直接回退，须准备兼容的修复版本。
- 所有测试数据必须合成；禁止为测试向真实 Supabase 写入答题记录。

## 多学科扩展约束

- 新学科通过 `subjects.js` 新增唯一稳定的学科 ID、显示名称、章节配置、可选考试日期；不得重命名或移除已注册学科 ID/名称，旧题所属学科不得直接改动。
- 学科元数据使用源文件实际年级/学期，未知项留空并显示“未标注”。新题 ID 全局唯一，建议使用学科缩写前缀；新原卷及资源路径不得覆盖历史原卷。
- 新学科没有内置题库时可保持 disabled，已有题目的学科仍应显示；不要伪造题目或考试日期。学科配置、题库、离线缓存清单及发布打包必须同步更新。
- 每次发布增加 `node tests/multisubject.test.cjs` 测试；多学科共用原数据格式及打卡奖励，不重置历史记录。

## V11 模块化题库构建

- 正式题库以 `banks/<学科ID>.json`、`banks/shared.json` 为唯一维护源；学科在 `subjects.js` 配置 `questionBank`。不要手工编辑生成的 bank.json 和 index.html 内嵌题库 JSON。
- `banks/question-order.json` 固定已发布题目顺序；新题由构建器追加，严禁删除旧 ID、重排或直接改历史别名/原卷元数据。详见 `banks/README.md`。
- 编辑源文件后运行 `python3 scripts/build_bank.py --write`；再执行 `python3 scripts/build_bank.py --check`、`python3 tests/test_build_bank.py` 和既有 Node.js 三组回归测试。构建器检测内容疑似重复时不自行删除历史题；先人工确认并处理新题。
- 构建器补充新原卷资源缓存条目；发布前仍须更新 SW CACHE 版本。CI 不能跳过生成产物一致性检查。

## PWA 品牌升级约束（V13）

- 可更新品牌名称及图标，但固定 PWA 的 `id`、`start_url`、`scope` 和站点 URL，不随品牌更名修改。缓存版本必须更新，manifest 和 Apple 图标路径都必须指向实际存在的离线资源。


## 英语精确判分（V14）

- 自动填空是显式的内置英语题 `grading` 契约；已发布的允许答案、大小写规则和自动/自评模式不可静默更改。兼容测试保护既有 grading；未设 grading 的既有填空继续自评。任何新增精确判分利用现有 choice 字符串及 self=false，不另建数据结构。
- 增加英语题时核对词形、词性、语境及所有合理答案，词族对照仅在提交后展示。发布前须运行 `node tests/english.test.cjs`；CI 强制执行。
