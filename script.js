// ─── 問題プール（100問） ──────────────────────────────
const questionPool = [
  // ── 形容詞 ──────────────────────────────────────────
  { word: "beautiful",   choices: ["大きい",       "美しい",         "速い",           "古い"],           answer: "美しい",         hint: "「美しい・きれいな」という意味の形容詞です。" },
  { word: "important",   choices: ["危険な",       "退屈な",         "重要な",         "親切な"],         answer: "重要な",         hint: "「重要な・大切な」という意味の形容詞です。" },
  { word: "friendly",    choices: ["静かな",       "親しみやすい",   "難しい",         "有名な"],         answer: "親しみやすい",   hint: "「親しみやすい・友好的な」という意味の形容詞です。" },
  { word: "delicious",   choices: ["まずい",       "おいしい",       "辛い",           "冷たい"],         answer: "おいしい",       hint: "「おいしい・美味しい」という意味の形容詞です。" },
  { word: "wonderful",   choices: ["悲しい",       "素晴らしい",     "怖い",           "退屈な"],         answer: "素晴らしい",     hint: "「素晴らしい・すてきな」という意味の形容詞です。" },
  { word: "difficult",   choices: ["簡単な",       "楽しい",         "難しい",         "短い"],           answer: "難しい",         hint: "「難しい・困難な」という意味の形容詞です。" },
  { word: "popular",     choices: ["古い",         "人気のある",     "若い",           "大きい"],         answer: "人気のある",     hint: "「人気のある・流行の」という意味の形容詞です。" },
  { word: "special",     choices: ["普通の",       "特別な",         "一般的な",       "平凡な"],         answer: "特別な",         hint: "「特別な・特殊な」という意味の形容詞です。" },
  { word: "comfortable", choices: ["不快な",       "窮屈な",         "快適な",         "危険な"],         answer: "快適な",         hint: "「快適な・心地よい」という意味の形容詞です。" },
  { word: "exciting",    choices: ["眠い",         "わくわくする",   "退屈な",         "怖い"],           answer: "わくわくする",   hint: "「わくわくする・興奮させる」という意味の形容詞です。" },
  { word: "interesting", choices: ["退屈な",       "おもしろい",     "悲しい",         "短い"],           answer: "おもしろい",     hint: "「おもしろい・興味深い」という意味の形容詞です。" },
  { word: "dangerous",   choices: ["安全な",       "大きい",         "危険な",         "小さい"],         answer: "危険な",         hint: "「危険な・有害な」という意味の形容詞です。" },
  { word: "healthy",     choices: ["病気の",       "健康的な",       "弱い",           "眠い"],           answer: "健康的な",       hint: "「健康的な・丈夫な」という意味の形容詞です。" },
  { word: "hungry",      choices: ["満腹の",       "眠い",           "お腹が空いた",   "寒い"],           answer: "お腹が空いた",   hint: "「お腹が空いた・空腹の」という意味の形容詞です。" },
  { word: "tired",       choices: ["元気な",       "疲れた",         "嬉しい",         "楽しい"],         answer: "疲れた",         hint: "「疲れた・疲労した」という意味の形容詞です。" },
  { word: "angry",       choices: ["嬉しい",       "悲しい",         "怒った",         "驚いた"],         answer: "怒った",         hint: "「怒った・腹を立てた」という意味の形容詞です。" },
  { word: "nervous",     choices: ["落ち着いた",   "嬉しい",         "緊張した",       "眠い"],           answer: "緊張した",       hint: "「緊張した・不安な」という意味の形容詞です。" },
  { word: "lonely",      choices: ["賑やかな",     "孤独な",         "嬉しい",         "元気な"],         answer: "孤独な",         hint: "「孤独な・寂しい」という意味の形容詞です。" },
  { word: "brave",       choices: ["臆病な",       "優しい",         "勇敢な",         "賢い"],           answer: "勇敢な",         hint: "「勇敢な・度胸のある」という意味の形容詞です。" },
  { word: "honest",      choices: ["意地悪な",     "正直な",         "嘘つきな",       "冷たい"],         answer: "正直な",         hint: "「正直な・誠実な」という意味の形容詞です。" },
  { word: "creative",    choices: ["退屈な",       "創造的な",       "不思議な",       "静かな"],         answer: "創造的な",       hint: "「創造的な・独創的な」という意味の形容詞です。" },
  { word: "curious",     choices: ["無関心な",     "好奇心が強い",   "静かな",         "怖い"],           answer: "好奇心が強い",   hint: "「好奇心が強い・知りたがりな」という意味の形容詞です。" },
  { word: "gentle",      choices: ["荒々しい",     "忙しい",         "怖い",           "優しい"],         answer: "優しい",         hint: "「優しい・穏やかな」という意味の形容詞です。" },
  { word: "busy",        choices: ["暇な",         "眠い",           "忙しい",         "退屈な"],         answer: "忙しい",         hint: "「忙しい・せわしない」という意味の形容詞です。" },
  { word: "quiet",       choices: ["うるさい",     "元気な",         "静かな",         "明るい"],         answer: "静かな",         hint: "「静かな・おとなしい」という意味の形容詞です。" },
  { word: "strong",      choices: ["弱い",         "遅い",           "細い",           "強い"],           answer: "強い",           hint: "「強い・たくましい」という意味の形容詞です。" },
  { word: "smart",       choices: ["愚かな",       "賢い",           "遅い",           "弱い"],           answer: "賢い",           hint: "「賢い・頭がよい」という意味の形容詞です。" },
  { word: "lucky",       choices: ["不運な",       "幸運な",         "悲しい",         "弱い"],           answer: "幸運な",         hint: "「幸運な・ラッキーな」という意味の形容詞です。" },
  { word: "funny",       choices: ["退屈な",       "悲しい",         "おかしい",       "怖い"],           answer: "おかしい",       hint: "「おかしい・ユーモラスな」という意味の形容詞です。" },
  { word: "kind",        choices: ["意地悪な",     "冷たい",         "親切な",         "怖い"],           answer: "親切な",         hint: "「親切な・優しい」という意味の形容詞です。" },
  { word: "clean",       choices: ["汚い",         "きれいな",       "古い",           "壊れた"],         answer: "きれいな",       hint: "「きれいな・清潔な」という意味の形容詞です。" },
  { word: "dark",        choices: ["明るい",       "広い",           "暗い",           "短い"],           answer: "暗い",           hint: "「暗い・暗黒の」という意味の形容詞です。" },
  { word: "loud",        choices: ["静かな",       "うるさい",       "小さい",         "遅い"],           answer: "うるさい",       hint: "「うるさい・音が大きい」という意味の形容詞です。" },
  // ── 動詞 ──────────────────────────────────────────
  { word: "enjoy",       choices: ["楽しむ",       "走る",           "忘れる",         "始める"],         answer: "楽しむ",         hint: "「楽しむ・満喫する」という意味の動詞です。" },
  { word: "collect",     choices: ["集める",       "作る",           "売る",           "買う"],           answer: "集める",         hint: "「集める・収集する」という意味の動詞です。" },
  { word: "protect",     choices: ["壊す",         "守る",           "逃げる",         "攻める"],         answer: "守る",           hint: "「守る・保護する」という意味の動詞です。" },
  { word: "challenge",   choices: ["失敗",         "成功",           "挑戦",           "努力"],           answer: "挑戦",           hint: "「挑戦する・困難に立ち向かう」という意味です。" },
  { word: "travel",      choices: ["料理する",     "旅行する",       "勉強する",       "寝る"],           answer: "旅行する",       hint: "「旅行する・移動する」という意味の動詞です。" },
  { word: "discover",    choices: ["隠す",         "発見する",       "忘れる",         "捨てる"],         answer: "発見する",       hint: "「発見する・見つける」という意味の動詞です。" },
  { word: "create",      choices: ["壊す",         "買う",           "創造する",       "売る"],           answer: "創造する",       hint: "「創造する・作り出す」という意味の動詞です。" },
  { word: "imagine",     choices: ["忘れる",       "描く",           "想像する",       "聞く"],           answer: "想像する",       hint: "「想像する・思い浮かべる」という意味の動詞です。" },
  { word: "believe",     choices: ["疑う",         "見る",           "忘れる",         "信じる"],         answer: "信じる",         hint: "「信じる・思う」という意味の動詞です。" },
  { word: "improve",     choices: ["悪くする",     "壊す",           "向上させる",     "減らす"],         answer: "向上させる",     hint: "「向上させる・改善する」という意味の動詞です。" },
  { word: "celebrate",   choices: ["悲しむ",       "祝う",           "怒る",           "忘れる"],         answer: "祝う",           hint: "「祝う・お祝いする」という意味の動詞です。" },
  { word: "share",       choices: ["独占する",     "捨てる",         "分け合う",       "隠す"],           answer: "分け合う",       hint: "「分け合う・共有する」という意味の動詞です。" },
  { word: "support",     choices: ["批判する",     "無視する",       "支持する",       "捨てる"],         answer: "支持する",       hint: "「支持する・支援する」という意味の動詞です。" },
  { word: "understand",  choices: ["誤解する",     "理解する",       "見る",           "聞く"],           answer: "理解する",       hint: "「理解する・わかる」という意味の動詞です。" },
  { word: "remember",    choices: ["忘れる",       "覚えている",     "見る",           "眠る"],           answer: "覚えている",     hint: "「覚えている・思い出す」という意味の動詞です。" },
  { word: "prepare",     choices: ["片付ける",     "忘れる",         "準備する",       "壊す"],           answer: "準備する",       hint: "「準備する・用意する」という意味の動詞です。" },
  { word: "arrive",      choices: ["出発する",     "到着する",       "帰る",           "迷う"],           answer: "到着する",       hint: "「到着する・着く」という意味の動詞です。" },
  { word: "choose",      choices: ["捨てる",       "選ぶ",           "買う",           "失う"],           answer: "選ぶ",           hint: "「選ぶ・選択する」という意味の動詞です。" },
  { word: "explain",     choices: ["隠す",         "説明する",       "聞く",           "忘れる"],         answer: "説明する",       hint: "「説明する・解説する」という意味の動詞です。" },
  { word: "graduate",    choices: ["入学する",     "休む",           "転校する",       "卒業する"],       answer: "卒業する",       hint: "「卒業する・修了する」という意味の動詞です。" },
  { word: "borrow",      choices: ["返す",         "売る",           "借りる",         "買う"],           answer: "借りる",         hint: "「借りる・一時的に使う」という意味の動詞です。" },
  { word: "reduce",      choices: ["増やす",       "維持する",       "変える",         "減らす"],         answer: "減らす",         hint: "「減らす・削減する」という意味の動詞です。" },
  { word: "recycle",     choices: ["捨てる",       "購入する",       "壊す",           "リサイクルする"], answer: "リサイクルする", hint: "「リサイクルする・再利用する」という意味の動詞です。" },
  { word: "perform",     choices: ["休む",         "演技する",       "逃げる",         "準備する"],       answer: "演技する",       hint: "「演技する・演奏する」という意味の動詞です。" },
  { word: "achieve",     choices: ["諦める",       "失う",           "達成する",       "壊す"],           answer: "達成する",       hint: "「達成する・成し遂げる」という意味の動詞です。" },
  { word: "express",     choices: ["隠す",         "伝える",         "忘れる",         "壊す"],           answer: "伝える",         hint: "「伝える・表現する」という意味の動詞です。" },
  { word: "connect",     choices: ["切る",         "切り離す",       "つなげる",       "壊す"],           answer: "つなげる",       hint: "「つなげる・接続する」という意味の動詞です。" },
  { word: "accept",      choices: ["拒否する",     "受け入れる",     "無視する",       "捨てる"],         answer: "受け入れる",     hint: "「受け入れる・承認する」という意味の動詞です。" },
  // ── 名詞 ──────────────────────────────────────────
  { word: "nature",      choices: ["科学",         "自然",           "文化",           "歴史"],           answer: "自然",           hint: "「自然・本質」という意味の名詞です。" },
  { word: "adventure",   choices: ["冒険",         "科学",           "記憶",           "平和"],           answer: "冒険",           hint: "「冒険・探検」という意味の名詞です。" },
  { word: "courage",     choices: ["友情",         "希望",           "勇気",           "知恵"],           answer: "勇気",           hint: "「勇気・勇敢さ」という意味の名詞です。" },
  { word: "dream",       choices: ["現実",         "未来",           "夢",             "過去"],           answer: "夢",             hint: "「夢・目標」という意味の名詞です。" },
  { word: "memory",      choices: ["想像",         "感情",           "思考",           "記憶"],           answer: "記憶",           hint: "「記憶・思い出」という意味の名詞です。" },
  { word: "freedom",     choices: ["平等",         "自由",           "責任",           "正義"],           answer: "自由",           hint: "「自由・解放」という意味の名詞です。" },
  { word: "surprise",    choices: ["感謝",         "驚き",           "喜び",           "悲しみ"],         answer: "驚き",           hint: "「驚き・サプライズ」という意味の名詞・動詞です。" },
  { word: "environment", choices: ["冒険",         "技術",           "環境",           "文化"],           answer: "環境",           hint: "「環境・自然環境」という意味の名詞です。" },
  { word: "culture",     choices: ["科学",         "文化",           "歴史",           "政治"],           answer: "文化",           hint: "「文化・文明」という意味の名詞です。" },
  { word: "knowledge",   choices: ["技術",         "友情",           "知識",           "勇気"],           answer: "知識",           hint: "「知識・学識」という意味の名詞です。" },
  { word: "energy",      choices: ["安静",         "エネルギー",     "眠り",           "記憶"],           answer: "エネルギー",     hint: "「エネルギー・活力」という意味の名詞です。" },
  { word: "technology",  choices: ["自然",         "技術",           "芸術",           "歴史"],           answer: "技術",           hint: "「技術・テクノロジー」という意味の名詞です。" },
  { word: "friendship",  choices: ["孤独",         "友情",           "競争",           "怒り"],           answer: "友情",           hint: "「友情・友達関係」という意味の名詞です。" },
  { word: "festival",    choices: ["学校",         "病院",           "祭り",           "図書館"],         answer: "祭り",           hint: "「祭り・フェスティバル」という意味の名詞です。" },
  { word: "community",   choices: ["個人",         "地域社会",       "建物",           "学校"],           answer: "地域社会",       hint: "「地域社会・コミュニティ」という意味の名詞です。" },
  { word: "tradition",   choices: ["革命",         "未来",           "伝統",           "科学"],           answer: "伝統",           hint: "「伝統・慣習」という意味の名詞です。" },
  { word: "future",      choices: ["過去",         "現在",           "記憶",           "未来"],           answer: "未来",           hint: "「未来・将来」という意味の名詞です。" },
  { word: "success",     choices: ["失敗",         "成功",           "問題",           "挑戦"],           answer: "成功",           hint: "「成功・成就」という意味の名詞です。" },
  { word: "treasure",    choices: ["ゴミ",         "問題",           "宝物",           "罰"],             answer: "宝物",           hint: "「宝物・財宝」という意味の名詞です。" },
  { word: "history",     choices: ["科学",         "地理",           "数学",           "歴史"],           answer: "歴史",           hint: "「歴史・過去の出来事」という意味の名詞です。" },
  { word: "language",    choices: ["音楽",         "絵画",           "言語",           "数字"],           answer: "言語",           hint: "「言語・言葉」という意味の名詞です。" },
  { word: "opinion",     choices: ["事実",         "質問",           "意見",           "答え"],           answer: "意見",           hint: "「意見・考え」という意味の名詞です。" },
  { word: "experience",  choices: ["想像",         "記憶",           "経験",           "夢"],             answer: "経験",           hint: "「経験・体験」という意味の名詞です。" },
  { word: "journey",     choices: ["家",           "旅",             "学校",           "仕事"],           answer: "旅",             hint: "「旅・旅行」という意味の名詞です。" },
  { word: "promise",     choices: ["嘘",           "秘密",           "約束",           "計画"],           answer: "約束",           hint: "「約束・誓い」という意味の名詞です。" },
  { word: "hope",        choices: ["絶望",         "希望",           "恐怖",           "怒り"],           answer: "希望",           hint: "「希望・望み」という意味の名詞です。" },
  { word: "talent",      choices: ["努力",         "才能",           "練習",           "成功"],           answer: "才能",           hint: "「才能・能力」という意味の名詞です。" },
  { word: "effort",      choices: ["休息",         "遊び",           "努力",           "眠り"],           answer: "努力",           hint: "「努力・尽力」という意味の名詞です。" },
  { word: "season",      choices: ["天気",         "時間",           "場所",           "季節"],           answer: "季節",           hint: "「季節・シーズン」という意味の名詞です。" },
  { word: "breakfast",   choices: ["昼食",         "朝食",           "夕食",           "おやつ"],         answer: "朝食",           hint: "「朝食・朝ごはん」という意味の名詞です。" },
  { word: "vegetable",   choices: ["果物",         "肉",             "野菜",           "魚"],             answer: "野菜",           hint: "「野菜・野菜類」という意味の名詞です。" },
  { word: "medicine",    choices: ["食べ物",       "飲み物",         "薬",             "お菓子"],         answer: "薬",             hint: "「薬・医薬品」という意味の名詞です。" },
  { word: "weather",     choices: ["気候",         "天気",           "季節",           "温度"],           answer: "天気",           hint: "「天気・天候」という意味の名詞です。" },
  { word: "library",     choices: ["病院",         "学校",           "公園",           "図書館"],         answer: "図書館",         hint: "「図書館・図書室」という意味の名詞です。" },
  { word: "airport",     choices: ["港",           "空港",           "駅",             "バス停"],         answer: "空港",           hint: "「空港・飛行場」という意味の名詞です。" },
  { word: "uniform",     choices: ["水着",         "普段着",         "制服",           "パジャマ"],       answer: "制服",           hint: "「制服・ユニフォーム」という意味の名詞です。" },
  { word: "planet",      choices: ["星",           "月",             "惑星",           "彗星"],           answer: "惑星",           hint: "「惑星・プラネット」という意味の名詞です。" },
  { word: "ocean",       choices: ["湖",           "川",             "池",             "海"],             answer: "海",             hint: "「海・大洋」という意味の名詞です。" },
  { word: "volcano",     choices: ["山",           "火山",           "島",             "砂漠"],           answer: "火山",           hint: "「火山・ボルカノ」という意味の名詞です。" },
  { word: "forest",      choices: ["砂漠",         "草原",           "森",             "海岸"],           answer: "森",             hint: "「森・森林」という意味の名詞です。" },
  { word: "island",      choices: ["大陸",         "半島",           "島",             "岬"],             answer: "島",             hint: "「島・島嶼」という意味の名詞です。" },
  { word: "experiment",  choices: ["発見",         "研究",           "実験",           "観察"],           answer: "実験",           hint: "「実験・実験を行う」という意味の名詞です。" },
  { word: "pollution",   choices: ["清潔",         "保護",           "汚染",           "自然"],           answer: "汚染",           hint: "「汚染・環境汚染」という意味の名詞です。" },
  { word: "athlete",     choices: ["芸術家",       "科学者",         "医者",           "スポーツ選手"],   answer: "スポーツ選手",   hint: "「スポーツ選手・アスリート」という意味の名詞です。" },
  { word: "practice",    choices: ["休憩",         "競争",           "練習",           "勝利"],           answer: "練習",           hint: "「練習・実践」という意味の名詞・動詞です。" },
  { word: "award",       choices: ["罰",           "賞",             "練習",           "試合"],           answer: "賞",             hint: "「賞・表彰」という意味の名詞です。" },
  { word: "subject",     choices: ["趣味",         "スポーツ",       "友達",           "科目"],           answer: "科目",           hint: "「科目・教科」という意味の名詞です。" },
  { word: "problem",     choices: ["解決策",       "問題",           "答え",           "質問"],           answer: "問題",           hint: "「問題・課題」という意味の名詞です。" },
];

const TOTAL = 5;
const FISH_EMOJIS = ['🐠','🐡','🐟','🦈','🐬','🦑','🦐','🐙','🦀','🐋','🐳','🦞','🐢','🦭'];

let questions = [];
let current   = 0;
let score     = 0;

// ─── DOM refs ────────────────────────────────────────
const screenStart  = document.getElementById('screen-start');
const screenQuiz   = document.getElementById('screen-quiz');
const screenResult = document.getElementById('screen-result');
const elProgress   = document.getElementById('progress-bar');
const elQNum       = document.getElementById('question-num');
const elQText      = document.getElementById('question-text');
const elChoices    = document.getElementById('choices');
const elFeedback   = document.getElementById('feedback');
const elBtnNext    = document.getElementById('btn-next');
const elBtnSound   = document.getElementById('btn-sound');
const animLayer    = document.getElementById('anim-layer');

// おめでとうテキスト専用レイヤー（カード前面・z-index:10）
const congratLayer = document.createElement('div');
congratLayer.className = 'congrat-layer';
document.body.appendChild(congratLayer);

// ─── イベント ────────────────────────────────────────
document.getElementById('btn-start').addEventListener('click', startQuiz);
elBtnNext.addEventListener('click', nextQuestion);
document.getElementById('btn-retry').addEventListener('click', resetQuiz);
elBtnSound.addEventListener('click', () => speakWord(questions[current].word));

// ─── 画面切り替え ────────────────────────────────────
function showScreen(screen) {
  [screenStart, screenQuiz, screenResult].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

// ─── クイズの流れ ────────────────────────────────────
function pickQuestions() {
  return [...questionPool].sort(() => Math.random() - 0.5).slice(0, TOTAL);
}

function startQuiz() {
  questions = pickQuestions();
  current   = 0;
  score     = 0;
  showScreen(screenQuiz);
  renderQuestion();
}

function renderQuestion() {
  const q = questions[current];
  elProgress.style.width  = `${(current / TOTAL) * 100}%`;
  elQNum.textContent      = `問題 ${current + 1} / ${TOTAL}`;
  elQText.textContent     = q.word;
  elFeedback.className    = 'feedback hidden';
  elFeedback.textContent  = '';
  elBtnNext.classList.add('hidden');

  elChoices.innerHTML = '';
  [...q.choices].sort(() => Math.random() - 0.5).forEach(choice => {
    const btn       = document.createElement('button');
    btn.className   = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => handleAnswer(choice, q));
    elChoices.appendChild(btn);
  });
}

function handleAnswer(selected, q) {
  const correct = selected === q.answer;
  if (correct) score++;

  document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === q.answer)             btn.classList.add('correct');
    if (btn.textContent === selected && !correct) btn.classList.add('wrong');
  });

  elFeedback.classList.remove('hidden', 'correct-fb', 'wrong-fb');
  if (correct) {
    elFeedback.classList.add('correct-fb');
    elFeedback.textContent = '⭕ 正解！ ' + q.hint;
    spawnFish();
  } else {
    elFeedback.classList.add('wrong-fb');
    elFeedback.textContent = `❌ 不正解… 正解は「${q.answer}」。${q.hint}`;
  }

  elBtnNext.textContent = current < TOTAL - 1 ? '次の問題 →' : '結果を見る 🏁';
  elBtnNext.classList.remove('hidden');
}

function nextQuestion() {
  current++;
  if (current < TOTAL) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  elProgress.style.width = '100%';
  showScreen(screenResult);

  const rate = score / TOTAL;
  let icon, title, msg;

  if (rate === 1) {
    icon  = '🏆';
    title = '完璧！パーフェクト！';
    msg   = 'すべて正解！すごい！\nこの調子でもっと単語を増やそう！';
    spawnJellyfish();
  } else if (rate >= 0.6) {
    icon  = '🐬';
    title = 'よくできました！';
    msg   = 'あと少しで満点！\n間違えた単語をもう一度確認しよう。';
  } else {
    icon  = '🐙';
    title = 'もう少しがんばろう！';
    msg   = '難しかったかな？\nくり返し練習すると絶対に覚えられるよ！';
  }

  document.getElementById('result-icon').textContent  = icon;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-score').textContent = `${score} / ${TOTAL} 問正解`;
  document.getElementById('result-msg').textContent   = msg;
}

function resetQuiz() {
  animLayer.innerHTML    = '';
  congratLayer.innerHTML = '';
  showScreen(screenStart);
  elProgress.style.width = '0%';
}

// ─── 発音（Web Speech API） ──────────────────────────
function speakWord(word) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const utter  = new SpeechSynthesisUtterance(word);
  utter.lang   = 'en-US';
  utter.rate   = 0.85;
  utter.pitch  = 1.0;
  speechSynthesis.speak(utter);
}

// ─── 魚バースト（正解・放射状） ──────────────────────
function spawnFish() {
  // 画面対角線の長さ → 必ず画面端まで届く距離を確保
  const diagLen = Math.sqrt(window.innerWidth ** 2 + window.innerHeight ** 2);

  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const el       = document.createElement('div');
      el.className   = 'anim-fish';
      el.textContent = FISH_EMOJIS[Math.floor(Math.random() * FISH_EMOJIS.length)];

      const angle    = Math.random() * Math.PI * 2;
      const distance = diagLen * (0.65 + Math.random() * 0.4); // 画面端を超える距離
      const dx       = Math.cos(angle) * distance;
      const dy       = Math.sin(angle) * distance;
      const size     = 56 + Math.floor(Math.random() * 44);   // 2倍サイズ: 56〜100px
      const dur      = (10 + Math.random() * 5).toFixed(1); // クラゲと同速: 10〜15s

      el.style.fontSize = size + 'px';
      el.style.setProperty('--fdx',  dx  + 'px');
      el.style.setProperty('--fdy',  dy  + 'px');
      el.style.setProperty('--fdur', dur + 's');

      animLayer.appendChild(el);
      setTimeout(() => el.remove(), parseFloat(dur) * 1000 + 100);
    }, i * 55);
  }
}

// ─── おめでとう：ライダー＋集合テキスト ──────────────
function showCongratText() {
  const text       = 'おめでとう！';
  const chars      = [...text];
  // クラゲと同じ x 位置
  const xPositions = [6, 20, 37, 53, 70, 85];

  const RIDE_DUR  = 7;   // ライダーのアニメーション秒数
  const SETTLE_AT = 5.2; // ライダー開始から何秒後に集合文字を出すか

  // 集合用コンテナ（リトライまで消えない・前面レイヤーへ）
  const finalContainer = document.createElement('div');
  finalContainer.className = 'congrat-final';
  congratLayer.appendChild(finalContainer);

  chars.forEach((char, i) => {
    const jDelay = i * 0.85; // クラゲと同じ遅延

    // ① ライダー：クラゲの頭上に乗って一緒に上昇（前面レイヤー）
    const rider = document.createElement('div');
    rider.className   = 'congrat-rider';
    rider.textContent = char;
    rider.style.left  = xPositions[i] + '%';
    rider.style.setProperty('--ride-dur',   RIDE_DUR + 's');
    rider.style.setProperty('--ride-delay', jDelay   + 's');
    congratLayer.appendChild(rider);
    setTimeout(() => rider.remove(), (jDelay + RIDE_DUR + 0.3) * 1000);

    // ② セトラー：上昇後に集合場所へポップイン（自動削除しない）
    setTimeout(() => {
      const span = document.createElement('span');
      span.className   = 'congrat-settled-char';
      span.textContent = char;
      finalContainer.appendChild(span);
    }, (jDelay + SETTLE_AT) * 1000);
  });
}

// ─── クラゲアニメーション（全問正解） ────────────────
function buildJellyfishSVG(id) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 100 200">
    <defs>
      <radialGradient id="jg${id}" cx="42%" cy="36%" r="60%">
        <stop offset="0%"   stop-color="#ffffff" stop-opacity="0.97"/>
        <stop offset="52%"  stop-color="#d0eaff" stop-opacity="0.80"/>
        <stop offset="100%" stop-color="#88c4f0" stop-opacity="0.30"/>
      </radialGradient>
      <filter id="jf${id}" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2.8" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <path d="M10,48 Q10,8 50,8 Q90,8 90,48 Q90,70 50,74 Q10,70 10,48Z"
          fill="url(#jg${id})" filter="url(#jf${id})"/>
    <path d="M22,44 Q22,20 50,18 Q78,20 78,44"
          stroke="rgba(255,255,255,0.52)" stroke-width="1.5" fill="none"/>
    <ellipse cx="37" cy="30" rx="13" ry="9" fill="rgba(255,255,255,0.44)"/>
    <path d="M28,72 C26,88 30,104 25,120 C22,133 27,146 23,162" stroke="rgba(185,225,255,0.65)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M37,74 C35,92 39,110 34,128 C31,142 36,155 32,172" stroke="rgba(185,225,255,0.50)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M50,75 C50,94 48,114 50,134 C51,150 48,163 50,180" stroke="rgba(185,225,255,0.72)" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M63,74 C65,92 61,110 66,128 C69,142 64,155 68,172" stroke="rgba(185,225,255,0.50)" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M72,72 C74,88 70,104 75,120 C78,133 73,146 77,162" stroke="rgba(185,225,255,0.65)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function spawnJellyfish() {
  const xPositions = [6, 20, 37, 53, 70, 85];
  xPositions.forEach((xPct, i) => {
    const el     = document.createElement('div');
    el.className = 'anim-jellyfish';

    const w     = 55 + Math.random() * 40;
    const dur   = (10 + Math.random() * 5).toFixed(1);
    const delay = (i * 0.85).toFixed(1);

    el.style.left   = xPct + '%';
    el.style.width  = w + 'px';
    el.style.height = (w * 2) + 'px';
    el.style.setProperty('--jdur',   dur   + 's');
    el.style.setProperty('--jdelay', delay + 's');
    el.innerHTML = buildJellyfishSVG(i);

    animLayer.appendChild(el);
    setTimeout(() => el.remove(), (parseFloat(dur) + parseFloat(delay) + 1) * 1000);
  });

  // クラゲが少し上がってきたところでテキストを表示
  setTimeout(showCongratText, 1500);
}
