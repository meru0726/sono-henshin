// ============================================================
//  台本ファイル
//  セリフ・選択肢・コメント・解説の文は、このファイルを書きかえる。
//  next: "〇〇" で、次にどの場面（SCENES の中の名前）へ進むかを決める。
//  登場する人・学校・SNS はすべて架空。
// ============================================================

// 架空のSNSの名前
const APP_NAME = "Hibi";

// 遊ぶ話の選択肢（ready: true のものだけ押せる。start は最初の場面、desc は下に出る説明）
// 18歳以上の話は scenario_18.js で足す
const AGES = [
  { name: "中学生向け", desc: "こわい表現をひかえめにした話", ready: true, start: "dm1" }
];

// 登場人物（icon は icons フォルダのイラストの名前）
const PEOPLE = {
  me:    { name: "あなた", initial: "あ", color: "#8a8794" },
  souta: { name: "ソウタ", initial: "ソ", color: "#3d6fe0", icon: "souta" },
  mio:   { name: "ミオ", initial: "ミ", color: "#e0742a", handle: "@mio_dance", icon: "mio" },
  haru:  { name: "ハル", initial: "ハ", color: "#2f8f6f", icon: "haru" },
  uwasa: { name: "○○中のうわさ", initial: "噂", color: "#55525e", handle: "@uwasa_maruchu" }
};

// ソウタがDMで共有する、ミオの投稿
const MIO_POST = {
  text: "文化祭のダンス、みんなで1か月練習した！見てね",
  likes: 32
};

// 「もし、ちがう返信をしていたら？」で使う悪い返信
const DEFAULT_BAD = "わかる、正直イタいよね笑";

// ------------------------------------------------------------
//  場面（シーン）
//  type の種類：
//    dm       … ソウタとのDM。messages を順に出し、choices（選択肢）か next へ
//    black    … 黒い画面に文字（場面の切りかえ）
//    notify   … ロック画面の通知
//    exposed  … DMのスクショがさらされた投稿と、集まるコメント
//    inbox    … 知らない人から届くメッセージ
//    feelings … 気持ちの場面
//    calm     … 何も起きなかったときの場面
//    explain  … 最後の解説（文は下の EXPLAIN に書く）
//  選択肢の bad: true は「悪い返信」。選ぶと、さらされるルートに入る。
// ------------------------------------------------------------
const SCENES = {

  // ---------- DM（1回目） ----------
  dm1: {
    type: "dm",
    messages: [
      { from: "souta", text: "なあ" },
      { from: "souta", text: "ミオの投稿見た？" },
      { from: "souta", post: true },
      { from: "souta", text: "ちょっと調子にのってない？笑" }
    ],
    choices: [
      { text: "わかる、正直イタいよね笑", bad: true, next: "dmBad" },
      { text: "そう？がんばってたと思うけど", next: "dmGood" },
      { sticker: true, label: "スタンプだけ返す", next: "dm2" }
    ]
  },

  // ---------- DM（スタンプだけ返したとき：周りに合わせるよう押される） ----------
  dm2: {
    type: "dm",
    messages: [
      { from: "souta", text: "ノリ悪いな〜" },
      { from: "souta", text: "お前もそう思うだろ？" }
    ],
    choices: [
      { text: "まあ…ちょっとね笑", bad: true, next: "dmBad" },
      { text: "いや、思わない", next: "dmGood" }
    ]
  },

  // ---------- 悪い返信のあと ----------
  dmBad: {
    type: "dm",
    messages: [
      { from: "souta", text: "だよな笑笑" },
      { from: "souta", text: "やっぱそう思うよな" }
    ],
    next: "later"
  },

  // ---------- いい返信のあと ----------
  dmGood: {
    type: "dm",
    messages: [
      { from: "souta", text: "まあ、たしかにな" },
      { from: "souta", text: "てか明日の英語の小テストやばくね？" }
    ],
    choices: [
      { text: "それな、全然勉強してない笑", next: "dmGood2" }
    ]
  },
  dmGood2: {
    type: "dm",
    messages: [
      { from: "souta", text: "おれも笑 がんばろうぜ" }
    ],
    next: "laterGood"
  },

  // ---------- 場面の切りかえ ----------
  later:     { type: "black", lines: ["3日後の夜"], next: "notify" },
  laterGood: { type: "black", lines: ["3日後の夜"], next: "calm" },
  whatIf:    { type: "black", lines: ["もし、あのとき", "「" + DEFAULT_BAD + "」と", "返していたら…"], next: "later" },

  // ---------- さらされるルート ----------
  notify: {
    type: "notify",
    time: "21:14",
    date: "金曜日",
    items: [
      "ハル：これお前？",
      "ハル：画像を送信しました",
      "○○中のうわさ さんが、あなたのDMのスクショを投稿しました"
    ],
    next: "dmHaru"
  },

  // ---------- 友達から「これお前？」とスクショが届く ----------
  dmHaru: {
    type: "dm",
    with: "haru",
    messages: [
      { from: "haru", text: "これお前？" },
      { from: "haru", shotOf: "exposed" },   // さらされた投稿の画像（exposed の場面の中身で作る）
      { from: "haru", text: "クラスのグループでめっちゃ回ってるんだけど" }
    ],
    choices: [
      { text: "え、なにこれ", next: "dmHaru2" }
    ]
  },
  dmHaru2: {
    type: "dm",
    with: "haru",
    messages: [
      { from: "haru", text: "うわさのアカウントに上がってる。コメントもすごいことになってるよ" }
    ],
    next: "exposed"
  },

  exposed: {
    type: "exposed",
    postText: "2年のだれかさん、裏でこんなこと言ってる…",
    // スクショはソウタのスマホの画面（ソウタが撮って流した）。
    // ソウタの発言が右、あなたの返信が左に出る
    shotLine: "ちょっと調子にのってない？笑",   // スクショに写るソウタの発言
    likes: 2100,          // いいねは、この数まで増えていく
    reposts: 640,         // 再投稿は、この数まで増えていく
    totalComments: 486,   // コメントの合計（画面に出すのは下の分だけ）
    // 本物らしくするため、わざと誤字・脱字・くずした書き方をまぜている
    //（こうゆう＝こういう、「2年○組やつ」＝「の」がぬけている、など）
    comments: [
      { name: "ゆう", text: "性格わるすぎ" },
      { name: "user_83920", text: "こうゆう人ほんと無理" },
      { name: "りん", text: "ミオちゃんかわいそ…" },
      { name: "かける", text: "これだれ？" },
      { name: "たくみ", text: "これソウタのグループで回ってきたやつじゃん" },
      { name: "匿名さん", text: "特定した、2年○組やつ" },
      { name: "みさき", text: "さらすのも、ちがうと思う…" },
      { name: "user_10477", text: "↑かばうの？同類じゃん" },
      { name: "そら", text: "学校に言っといた" },
      { name: "nao", text: "親の顔がみてみたい" },
      { name: "拡散希望", text: "拡散しとくｗ" },
      { name: "けい", text: "一生ネットにのこるね" },
      { name: "user_55102", text: "もうSNSやめれば?" }
    ],
    next: "inbox"
  },

  inbox: {
    type: "inbox",
    messages: [
      { from: "mio", text: "…あれ、本当にそう思ってたの？" },
      { name: "user_20931", text: "最低" },
      { name: "知らないアカウント", text: "見たよｗ" },
      { name: "user_77010", text: "ミオに謝れば?" },
      { name: "ゆう", text: "学校どこ？" },
      { name: "user_31415", text: "スクショ保存した" }
    ],
    next: "feelings"
  },

  feelings: {
    type: "feelings",
    lines: [
      "スマホを見るのがこわい。",
      "通知が鳴るたびに、心臓がどきっとする。",
      "明日学校に行ったら、みんな知っている気がする。",
      "あの1行は、ソウタにだけ送ったはずだった。"
    ],
    next: "explain"
  },

  // ---------- 何も起きないルート ----------
  calm: {
    type: "calm",
    lines: ["何も起きなかった。", "ミオも、あなたも、いつもどおりの1日。"],
    comments: [
      { name: "ゆう", text: "ダンス最高だった！" },
      { name: "りん", text: "1か月の練習、すごいね" },
      { from: "mio", text: "ありがとう！みんなでがんばった！" }
    ],
    whatIf: "whatIf",
    next: "explain"
  },

  // ---------- 最後の解説 ----------
  explain: { type: "explain" }
};

// ------------------------------------------------------------
//  解説の文
// ------------------------------------------------------------
const EXPLAIN = {
  leadBad: "通知が止まらなかったとき、どんな気持ちになりましたか？",
  leadGood: "あなたの返信では、何も起きませんでした。でも、ちがう返信をしていたら？",
  roles: [
    {
      who: "言われた人（ミオ）",
      text: "さっきあなたが感じた気持ちは、ミオがあなたの言葉を見たときの気持ちと同じかもしれません。"
    },
    {
      who: "言った人（あなた）",
      text: "DMや鍵アカでも、スクショ1枚で外に出ます。いちど広まったものは、完全には消せません。"
    },
    {
      who: "周りの人（さらした人・コメントした人）",
      text: "さらすことも、悪口のコメントも誹謗中傷です。「正義感」からでも、たくさん集まれば集団攻撃になります。再投稿しただけでも、責任を問われることがあります。"
    }
  ],
  facts: [
    {
      num: "約0.5%",
      text: "1年のあいだに炎上に書き込んだ人の割合（ネットの利用者のうち）。書き込むのはごく一部でも、受ける側には「みんなに責められている」ように見えます。"
    },
    {
      num: "6〜7割",
      text: "炎上に書き込む人のうち、理由が「正義感」の人の割合。自分が誹謗中傷をしていると気づいていないことが多いのです。"
    }
  ],
  checks: [
    "その言葉、本人の前でも言える？",
    "スクショされて、クラスのみんなに見られても平気？",
    "「みんな言ってるから」で送ろうとしていない？"
  ],
  help: [
    { name: "24時間子供SOSダイヤル", detail: "0120-0-78310（通話無料・24時間）" },
    { name: "違法・有害情報相談センター", detail: "ネットの書き込みについての相談", url: "https://www.ihaho.jp/" }
  ],
  sources: "出典：総務省「インターネットトラブル事例集（2026年版）」、総務省「情報通信白書 令和元年版」、山口真一の炎上の研究（総務省の資料）"
};
