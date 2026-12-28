# 多学科题库维护规范（V15）

本目录是正式题库的唯一维护源；发布站点继续使用构建产物 `bank.json` 和 `index.html` 内嵌题库，无需额外网络请求或改变 PWA 数据库。

| 文件 | 内容 |
|---|---|
| biology.json | 生物学科题目 |
| geography.json | 地理学科题目 |
| history.json | 历史学科题目（含八上 21 课原创练习） |
| english.json | 八上英语词形变换（240 题）及重点短语（290 题）原创专项 |
| shared.json | 全局原卷元数据、题库描述、历史去重/选项映射 |
| question-order.json | 已发布题目稳定排列；新题自动追加，不手工重排 |

## 新增科目与题目

1. 在 `subjects.js` 的 JSON 配置中新增稳定学科 ID 和显示名称，配置 `questionBank: "banks/<学科ID>.json"`。已有的历史学科已经注册。
2. 维护学科 JSON：根对象为 `{"subject":"历史","questions":[…]}`。仅允许单选 `single`、多选 `multi`、填空 `fill`。
3. 每题必需字段：`id`（全局唯一）、`subject`、`topic`、`prompt`、`type`、`options`、`answer`、`source`、`kind`。新 ID 推荐学科前缀，如 `HIS-年份-地区-卷标-题号`；不要使用字面示例作为真实 ID。
4. 选择题四个固定选项位置；单选 answer 为 0–3（A–D），多选为四位 bit mask（A=1、B=2、C=4、D=8，正确项相加）。填空 options=[]、answer=null，提供 reference 或原卷答案页；默认按现有 App 自评；只有显式配置精确判分规则的英语填空自动判分。OCR 部分缺失须标出 textStatus、optionMissing/optionImage 及原卷。
5. 源文件明确年级、学期时才写 `grade`: 7/8/9、`semester`: 七上/七下/八上/八下/九上/九下、`semesterChapter`；保留题源、答案出处、OCR 状态和材料。缺少可靠信息不猜测。
6. 原卷在 shared.json 的 papers 中使用唯一键及现有 qfile/afile/start/end/astart/aend 结构，配图保存在 assets/<folder>/<三位页码>.webp。新卷不覆盖旧资产。原卷图默认隐藏；新增路径由构建器自动附加到 Service Worker 缓存清单。
7. `dedupmap` 是历史 ID 及选项映射，不可删除或覆盖，也不可使用 alias ID 创建新题。对于疑似同题，先人工复核，保留原题及出处，不自动删除已发布 ID。

## 构建与上线

```bash
python3 scripts/build_bank.py --write
python3 scripts/build_bank.py --check
python3 tests/test_build_bank.py
node tests/compatibility.test.cjs
node tests/rewards.test.cjs
node tests/multisubject.test.cjs
node tests/english.test.cjs
node tests/phrases.test.cjs
```

- `--write` 验证所有源文件，再生成 bank.json、HTML 内嵌 JSON、追加新 ID 到 question-order.json、新原卷文件到 sw.js FILES。生成内容可重复构建；仅在发生差异时写入。
- `--check` 同样执行构建验证，不改文件；生成内容过时即失败。GitHub Actions 在发布前强制执行。
- 对题目 ID 冲突、疑似文本重复（包括选项顺序不同、空格差异）、题型/答案编码、学科归属、原卷/配图引用、去重映射、缺失已发布 ID 和生成产物不一致进行检查。含不同原图的题不因为文字相同而自动合并。此检查不能替代教学内容和正确答案人工审核。
- 运行时内容改变后更新 sw.js 的 CACHE 版本，提交源文件和构建产物；勿手改 bank.json 或 index.html 中三个内嵌 JSON。页面 UI 与普通脚本仍可正常编辑。
- 学习记录只同步原有 Supabase 答题事件，题库源文件不包含任何用户学习记录或密码。

V12 原创历史题 ID 为 HIS-G8A-L01-001 至 HIS-G8A-L21-012（逐课编号）；标注 `kind`、`knowledgePoint`、`sourcePages`、`answerOrigin` 和解释，区分原创练习与真题，不发布原始 PDF。


V14 英语使用 ENG-G8A-U01-001 等 ID（逐单元编号），`skillCategory` 标识专项，`knowledgePoint` 标识源词族，`wordFamily` 提供带词性/含义的对照列表（提交后展示）。自动填空使用 `grading: {"mode":"exact","accepted":["organization","organisation"],"caseSensitive":false}`，首个允许答案必须与 reference 相同，只有一个空；choice 仍以用户原始输入字符串存储，self=false。已发布 grading 不得静默调整。未配置 grading 的既有填空保持自评。此规则只用于正式内置题库；本机自定义导入仍按原格式自评。


V15 重点短语使用独立 ENG-G8A-PH-U01-001 等 ID，`skillCategory: "重点短语"`，`knowledgePoint` 为标准短语，`phraseMeaning` 为中文含义，`phraseExerciseType` 为四类练习侧重点之一。所有题均用 `type: "single"`，无 `grading`，提交后展示完整短语及释义。原词形变换保持 168 单选、72 自动填空。源材料原 PDF 不随题库发布，题目注明来源页码及原创性质。

## V18 质量准入与逐题复核进度

初始待核对 261 道。首批复核 PAPER-22-地理II-021、PAPER-22-地理II-022、PAPER-22-地理II-023：原卷第 27 页、参考答案第 37 页；其余 258 道（生物150、地理108）仍暂缓。按原卷集中核对（先填空，再选择），复核后必须标注准确的文字来源及答案来源，并在填空题明确作答范围。不要将答案编造、未核实的图表 OCR 或原卷简答混入填空。不要删除或更改已有 ID、答题编码与原卷元数据。执行构建器及 quality-gate.test.cjs 后再发布。

## V19 第二批原卷复核清单

| 原卷编号 | 恢复题号 | 核实题干页 | 参考答案页 |
|---|---|---|---|
| 12（深圳2020真题） | 31、32、33、65、66 | 4–5、11–12 | 13/1–2 |
| 18（深圳2022生物真题） | 31–34 | 3–4 | 19/1 |
| 30（2022生物模拟一） | 31–34 | 5–6 | 30/7–8 |
| 32（2022生物模拟三） | 31–34 | 4–6 | 32/7 |
| 34（2023生物押题密卷） | 31–34 | 8–10 | 34/11–12 |
| 36（2023生物最后一卷） | 31–34 | 7–9 | 36/10 |
| 22-地理III（2021地理必刷卷III） | 31–34 | 22/33–35 | 23/40–41 |

新增29道可练填空；剩余72道填空及157道选择仍待复核。12/34 因原答案遗漏第（3）小问，不恢复。其他明显缺损或简答小问不纳入作答，备注处理原因。原卷与答案页完整保留。禁止为了增加题量降低准入标准。

## V20 第三批复核清单

| 原卷编号 | 恢复题号 | 原卷图像页 | 参考答案图像页 |
|---|---|---|---|
| 00（2025深圳65校联考地理） | 26 | 7–8 | 12 |
| 01（2025罗湖生物） | 26–30 | 6–10 | 20–23 |
| 22-生物I | 26–32 | 22/3–5 | 23/1–2 |
| 22-生物II | 26–31 | 22/9–11 | 23/3–4 |
| 22-地理I | 26–31 | 22/20–23 | 23/34–35 |
| 22-地理II | 24–27、29–30 | 22/28–30 | 23/37–39 |
| 33（2023地理押题密卷） | 31–32 | 7–8 | 9 |
| 35（2023地理最后一卷） | 31–32 | 7–8 | 9 |

累计本批35道恢复，仍待复核37道填空和157道选择。保留全部原题与历史关联；对原答案与图示矛盾、题号错列、跨题材料残留等记录审校处理依据。
