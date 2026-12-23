// ============================================================
//  動かす仕組み（ふつうは書きかえなくてよい）
//  セリフや選択肢は scenario.js / scenario_18.js（台本）を書きかえる。
// ============================================================
{
  const phone = document.querySelector(".phone");
  const screen = document.getElementById("screen");
  const quitBtn = document.getElementById("quit");
  const dialog = document.getElementById("dialog");

  // 画面に出すアイコンの色（コメントした人など、名前だけの人に順番に使う）
  const COLORS = ["#7b6ee8", "#2f8f6f", "#d0752b", "#4a83d4", "#c34f86", "#7d7a87"];

  // スタンプの絵（だまって汗をかいている顔）
  const STICKER =
    '<svg class="sticker" viewBox="0 0 120 120" role="img" aria-label="スタンプ（だまって汗をかいている顔）">' +
    '<circle cx="60" cy="62" r="48" fill="#ffd34d" stroke="#1b1a22" stroke-width="4"/>' +
    '<circle cx="44" cy="56" r="5" fill="#1b1a22"/><circle cx="76" cy="56" r="5" fill="#1b1a22"/>' +
    '<path d="M46 82h28" stroke="#1b1a22" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M95 24q8 12 0 19q-8-7 0-19z" fill="#5fb3ff" stroke="#1b1a22" stroke-width="2"/></svg>';

  // ミオの投稿の写真（ステージでおどる3人）
  const STAGE =
    '<svg class="pimg" viewBox="0 0 240 130" role="img" aria-label="ステージでおどる3人のイラスト">' +
    '<rect width="240" height="130" fill="#2c2a3b"/>' +
    '<path d="M70 0L30 112H110Z" fill="#fff" opacity=".13"/><path d="M170 0L130 112H210Z" fill="#fff" opacity=".13"/>' +
    '<rect y="108" width="240" height="22" fill="#4a465f"/>' +
    '<g stroke="#ffb59e" stroke-width="6" stroke-linecap="round" fill="none">' +
    '<path d="M70 50v28M70 78l-12 26M70 78l12 26M70 58l-16-18M70 58l16-14"/>' +
    '<path d="M120 48v28M120 76l-14 24M120 76l10 28M120 56l-18 6M120 56l18-16"/>' +
    '<path d="M170 50v28M170 78l-12 26M170 78l12 26M170 58l-16-14M170 58l16-18"/></g>' +
    '<g fill="#ffb59e"><circle cx="70" cy="40" r="9"/><circle cx="120" cy="38" r="9"/><circle cx="170" cy="40" r="9"/></g></svg>';

  // リナの投稿の写真（机の上の内定通知書と桜）
  const LETTER =
    '<svg class="pimg" viewBox="0 0 240 130" role="img" aria-label="机の上の内定通知書と桜のイラスト">' +
    '<rect width="240" height="130" fill="#f1e4d4"/>' +
    '<rect y="100" width="240" height="30" fill="#c99f7b"/>' +
    '<g fill="#f7b6c8"><circle cx="22" cy="20" r="7"/><circle cx="40" cy="12" r="5"/><circle cx="34" cy="32" r="6"/>' +
    '<circle cx="212" cy="22" r="6"/><circle cx="226" cy="38" r="5"/><circle cx="202" cy="42" r="4"/></g>' +
    '<rect x="72" y="14" width="96" height="98" rx="4" fill="#fff" stroke="#1b1a22" stroke-width="3"/>' +
    '<text x="120" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#1b1a22">内定通知書</text>' +
    '<path d="M88 56h64M88 68h64M88 80h44" stroke="#c4beb5" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="148" cy="96" r="8" fill="none" stroke="#e0262b" stroke-width="3"/></svg>';

  // 投稿の写真の名前と絵（台本の img: "stage" などで選ぶ）
  const IMAGES = { stage: STAGE, letter: LETTER };

  // 通知のベルの絵
  const BELL =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0" fill="none" stroke="#1b1a22" stroke-width="2" stroke-linejoin="round"/></svg>';

  // アイコンのイラスト（icons フォルダ）。DiceBear で作った CC0 1.0 のイラスト
  //   Notionists（Zoish）・Lorelei（Lisa Wischofsky）・Open Peeps（Pablo Stanley）・Thumbs（DiceBear）
  // 名前だけの人には、名前から決まった1つを使う（同じ名前ならいつも同じアイコン）
  const ICONS = ["p01", "p02", "p03", "p04", "p05", "p06", "p07", "p08", "p09", "p10", "p11", "p12"];

  // アイコンを設定していない人（user_ で始まる名前）の、灰色の人型
  const BLANK =
    '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" fill="#cfcbd4"/>' +
    '<circle cx="20" cy="16" r="7" fill="#f4f2f6"/><path d="M6 38c1-8 7-12 14-12s13 4 14 12z" fill="#f4f2f6"/></svg>';

  // 受話器の絵（電話の画面のボタン）
  const PHONE =
    '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M5 3h4l1.6 4.6-2.4 1.6a12 12 0 0 0 6.6 6.6l1.6-2.4L21 15v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z" fill="#fff"/></svg>';

  // 虫めがねの絵（検索の画面）
  const LENS =
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="6" fill="none" stroke="#6b6774" stroke-width="2.4"/><path d="M15 15l5 5" stroke="#6b6774" stroke-width="2.4" stroke-linecap="round"/></svg>';

  // ------------------------------------------------------------
  //  いまの状態
  //    scene   … いまの場面の名前
  //    history … DMで表示したメッセージの記録
  //    mark    … その場面が始まったときの history の長さ（途中から再開するときに使う）
  //    badLine … 選んだ悪い返信（さらされた投稿のスクショに出す）
  //    sawBad  … さらされるルートを見たかどうか
  //    start   … 選んだ年齢の最初の場面（「もう一度やる」で使う）
  // ------------------------------------------------------------
  let startScene = "dm1";
  let state = newState();
  let runId = 0;   // 場面が変わるたびに1ずつ増える番号。古い場面の続きを止めるために使う

  // 入力してもらった名前（入れなかったときは ""）。
  // 画面に出すだけで、どこにも送らず、保存もしない（ページを閉じると消える）
  let playerName = "";

  // ---------- 音とバイブ ----------
  let audio = null;      // 音を鳴らす道具（最初に画面を押したときに用意する。ブラウザの決まり）
  let soundOn = true;    // 音とバイブを使うかどうか（最初の画面で切りかえられる）

  function prepareSound() {
    if (!soundOn) return;
    if (!audio) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audio = new AC();
    }
    if (audio.state === "suspended") audio.resume();
  }

  // 高さ freq の音を、start 秒から len 秒だけ鳴らす（音の素材は使わず、その場で作る）
  function beep(freq, start, len, vol) {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + len);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + len + 0.05);
  }

  // 通知の音。kind は "notif"（通知）・"msg"（メッセージ）・"soft"（コメントの小さい音）
  // quiet が true なら小さく鳴らす
  function sound(kind, quiet) {
    if (!soundOn || !audio || audio.state !== "running") return;
    let v = 1;
    if (quiet) v = 0.25;
    const t = audio.currentTime + 0.01;
    if (kind === "notif") {
      beep(1046, t, 0.18, 0.22 * v);
      beep(1568, t + 0.12, 0.32, 0.18 * v);
    } else if (kind === "msg") {
      beep(784, t, 0.12, 0.18 * v);
      beep(1175, t + 0.08, 0.2, 0.15 * v);
    } else if (kind === "ring") {
      // 電話の着信音（高い音と低い音を細かくくり返す × 2回）
      for (let k = 0; k < 16; k++) {
        let f = 880;
        if (k % 2 === 1) f = 1109;
        let start = t + k * 0.06;
        if (k >= 8) start = start + 0.25;
        beep(f, start, 0.06, 0.16 * v);
      }
    } else {
      beep(1319, t, 0.1, 0.1 * v);
    }
  }

  // バイブ。pattern はミリ秒（[振動, 休み, 振動] のように書ける）。
  // バイブが使えるスマホ（Androidなど）だけ動く。iPhone では動かない
  function buzz(pattern) {
    if (!soundOn || !navigator.vibrate) return;
    try {
      navigator.vibrate(pattern);
    } catch (e) {
      // 使えないときは何もしない
    }
  }

  // 着信音とバイブを、止めるまでくり返す
  let ringTimer = 0;
  function startRing() {
    stopRing();
    ringOnce();
    ringTimer = setInterval(ringOnce, 2000);
  }
  function ringOnce() {
    if (!dialog.hidden) return;   // 「やめる」の確認が出ているあいだは鳴らさない
    sound("ring");
    buzz([800]);
  }
  function stopRing() {
    if (ringTimer) clearInterval(ringTimer);
    ringTimer = 0;
    buzz(0);
  }

  // 画面のどこかを押したら、音の準備をする
  document.addEventListener("pointerdown", prepareSound);
  document.addEventListener("click", prepareSound);

  function newState() {
    return { scene: "title", history: [], mark: 0, badLine: "", sawBad: false, start: startScene };
  }

  // ---------- 小さな道具 ----------

  // ms ミリ秒まつ。「やめる」の確認が出ているあいだは、先へ進まずにまつ
  async function wait(ms) {
    await sleep(ms);
    while (!dialog.hidden) {
      await sleep(200);
    }
  }
  function sleep(ms) {
    return new Promise(function (done) {
      setTimeout(done, ms);
    });
  }

  // 文字を、HTMLとして読まれないように変える（< や & など）
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // 台本の {名前} を、入力された名前にする。
  // 名前を入れていないときは「あなたの名前」の札にする
  function withName(s) {
    let name = '<span class="nm">あなたの名前</span>';
    if (playerName) name = esc(playerName);
    return esc(s).split("{名前}").join(name);
  }

  // さらされたスクショの上に出る「あなた」の名前とアイコン
  function meShown() {
    const me = PEOPLE.me;
    if (!playerName) return me;
    return { name: playerName, initial: playerName.charAt(0), color: me.color };
  }

  // 丸いアイコン（icon があればイラスト、blank なら灰色の人型、どちらもなければ頭文字）
  function avatar(p, small) {
    let cls = "av";
    if (small) cls = "av sm";
    if (p.icon) return '<img class="' + cls + '" src="icons/' + p.icon + '.svg" alt="">';
    if (p.blank) return '<span class="' + cls + ' blank">' + BLANK + "</span>";
    return '<span class="' + cls + '" style="background:' + p.color + '">' + esc(p.initial) + "</span>";
  }

  // 名前から決まった数を作る（同じ名前なら、いつも同じ数になる）
  function hash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h * 31 + s.charCodeAt(i)) % 100000;
    }
    return h;
  }

  // 名前だけの人（コメントした人など）を、アイコンつきの人にする
  //   user_ で始まる名前 → 灰色の人型（アイコンを設定していない人）
  //   それ以外 → イラストのアイコン（5人に1人くらいは頭文字のまま）
  function stranger(name) {
    const h = hash(name);
    const p = { name: name, initial: name.charAt(0), color: COLORS[h % COLORS.length] };
    if (name.indexOf("user_") === 0) {
      p.blank = true;
    } else {
      const k = h % (ICONS.length + 3);
      if (k < ICONS.length) p.icon = ICONS[k];
    }
    return p;
  }

  // 数字を 2,100 のようにする
  function num(n) {
    return n.toLocaleString("ja-JP");
  }

  // 画面の明るさ（light = 白い画面、dark = 黒い画面、brand = 最初の画面）
  function setMode(mode) {
    phone.dataset.mode = mode;
  }

  // 下までスクロールする
  function toBottom(el) {
    el.scrollTop = el.scrollHeight;
  }

  // 場面が切りかわっていたら true（古い場面の処理をそこで止める）
  function stopped(myRun) {
    return myRun !== runId;
  }

  // ------------------------------------------------------------
  //  場面を切りかえる
  // ------------------------------------------------------------
  function go(id) {
    runId = runId + 1;
    const myRun = runId;
    stopRing();   // 電話が鳴っていたら止める
    state.scene = id;
    state.mark = state.history.length;
    quitBtn.hidden = id === "title";

    if (id === "title") {
      buzz(0);   // 鳴っているバイブを止める
      showTitle();
      return;
    }
    const scene = SCENES[id];
    if (scene.type === "dm") showDm(scene, myRun);
    else if (scene.type === "black") showBlack(scene, myRun);
    else if (scene.type === "notify") showNotify(scene, myRun);
    else if (scene.type === "exposed") showExposed(scene, myRun);
    else if (scene.type === "inbox") showInbox(scene, myRun);
    else if (scene.type === "feelings") showFeelings(scene, myRun);
    else if (scene.type === "calm") showCalm(scene);
    else if (scene.type === "warn") showWarn(scene);
    else if (scene.type === "name") showName(scene);
    else if (scene.type === "call") showCall(scene, myRun);
    else if (scene.type === "search") showSearch(scene, myRun);
    else if (scene.type === "explain") showExplain(scene);
  }

  // 最初からやり直す
  function restart() {
    state = newState();
    go(startScene);
  }

  // ------------------------------------------------------------
  //  最初の画面（タイトルと年齢の選択）
  // ------------------------------------------------------------
  function showTitle() {
    setMode("brand");
    let ages = "";
    AGES.forEach(function (a, i) {
      if (a.ready) {
        let desc = "";
        if (a.desc) desc = "<small>" + esc(a.desc) + "</small>";
        ages += '<button class="age go" data-i="' + i + '">' + esc(a.name) + desc + "</button>";
      } else {
        ages += '<button class="age" disabled>' + esc(a.name) + "<small>準備中</small></button>";
      }
    });
    let soundLabel = "音・バイブ：オン";
    if (!soundOn) soundLabel = "音・バイブ：オフ";
    screen.innerHTML =
      '<div class="title">' +
        '<div class="hero">' +
          '<div class="bubbles">' +
            '<span class="l">ミオの投稿見た？</span>' +
            '<span class="l">ちょっと調子にのってない？笑</span>' +
            '<span class="r"><i></i><i></i><i></i></span>' +
          "</div>" +
          "<h1>その返信、<br>送る前に。</h1>" +
          '<p class="lead">友達から届いたDMに、あなたならどう返す？</p>' +
        "</div>" +
        '<div class="rest">' +
          '<p class="label">どちらで遊びますか？</p>' +
          '<div class="ages">' + ages + "</div>" +
          '<button class="sound" id="sound" aria-pressed="' + soundOn + '">' + soundLabel + "</button>" +
          '<p class="note">通知の音が鳴ります（バイブはAndroidのスマホだけ）。これは作り話です。登場する人・学校・会社・SNSはすべて架空です。とちゅうでつらくなったら、右上の「やめる」を押してください。</p>' +
          '<p class="tiny">試作版（タイトルは仮）／アイコンのイラスト：DiceBear（Notionists・Lorelei・Open Peeps・Thumbs、CC0 1.0）</p>' +
        "</div>" +
      "</div>";

    // 音とバイブのオン・オフ
    document.getElementById("sound").addEventListener("click", function () {
      soundOn = !soundOn;
      if (soundOn) prepareSound();
      else buzz(0);
      showTitle();
      document.getElementById("sound").focus();
    });

    screen.querySelectorAll(".age.go").forEach(function (btn) {
      btn.addEventListener("click", function () {
        startScene = AGES[Number(btn.dataset.i)].start;
        playerName = "";   // 年齢を選びなおしたら、名前も入れなおし
        restart();
      });
    });
  }

  // ------------------------------------------------------------
  //  DM
  // ------------------------------------------------------------

  // DMの画面を作り、これまでのメッセージ（history）を並べる
  // 相手は scene.with（書いていなければソウタ）
  function buildChat(scene) {
    setMode("light");
    const p = PEOPLE[scene.with || "souta"];
    screen.innerHTML =
      '<div class="chat">' +
        '<header class="apphead"><span class="back">‹</span>' + avatar(p) +
          "<div><b>" + esc(p.name) + "</b><small>" + esc(APP_NAME) + " メッセージ</small></div></header>" +
        '<div class="log" id="log"></div>' +
        '<div class="choices" id="choices"></div>' +
      "</div>";
    const log = document.getElementById("log");
    state.history.forEach(function (m) {
      log.insertAdjacentHTML("beforeend", msgHtml(m));
    });
    toBottom(log);
  }

  // 投稿のカード（post が true のときや書いていないときは、ミオの投稿）
  function postHtml(post) {
    if (!post || post === true) {
      post = { by: "mio", text: MIO_POST.text, likes: MIO_POST.likes, img: "stage" };
    }
    const p = PEOPLE[post.by];
    let img = "";
    if (IMAGES[post.img]) img = IMAGES[post.img];
    return (
      '<div class="pcard">' +
        '<div class="ph">' + avatar(p, true) + "<b>" + esc(p.name) + "</b><small>" + esc(p.handle) + "</small></div>" +
        img +
        "<p>" + esc(post.text) + "</p>" +
        '<span class="likes">♡ ' + num(post.likes) + "</span>" +
      "</div>"
    );
  }

  // メッセージ1つ分のHTML
  function msgHtml(m) {
    if (m.from === "me") {
      if (m.sticker) return '<div class="msg r">' + STICKER + "</div>";
      return '<div class="msg r"><p class="bub">' + esc(m.text) + "</p></div>";
    }
    const p = PEOPLE[m.from];
    if (m.post) return '<div class="msg l">' + avatar(p, true) + postHtml(m.post) + "</div>";
    if (m.shotOf) return '<div class="msg l">' + avatar(p, true) + shotCardHtml(SCENES[m.shotOf]) + "</div>";
    return '<div class="msg l">' + avatar(p, true) + '<p class="bub">' + esc(m.text) + "</p></div>";
  }

  async function showDm(scene, myRun) {
    // ちがう人とのDMになったら、前の人とのメッセージは消して新しく始める
    const partner = scene.with || "souta";
    if (state.chat !== partner) {
      state.chat = partner;
      state.history = [];
      state.mark = 0;
      buildChat(scene);
    }
    if (!document.getElementById("log")) buildChat(scene);
    const log = document.getElementById("log");
    document.getElementById("choices").innerHTML = "";

    for (const m of scene.messages) {
      // 「入力中…」を少し見せてから、メッセージを出す
      log.insertAdjacentHTML(
        "beforeend",
        '<div class="msg l typing">' + avatar(PEOPLE[m.from], true) + '<p class="bub"><i></i><i></i><i></i></p></div>'
      );
      toBottom(log);
      await wait(900);
      if (stopped(myRun)) return;
      log.lastElementChild.remove();
      state.history.push(m);
      log.insertAdjacentHTML("beforeend", msgHtml(m));
      sound("msg", true);
      toBottom(log);
      await wait(500);
      if (stopped(myRun)) return;
    }

    if (scene.choices) {
      showChoices(scene, myRun);
    } else {
      await wait(1600);
      if (stopped(myRun)) return;
      go(scene.next);
    }
  }

  // 返信の選択肢を出す
  function showChoices(scene, myRun) {
    const box = document.getElementById("choices");
    let html = '<p class="ask">どう返信する？</p>';
    scene.choices.forEach(function (c, i) {
      let label = c.text;
      if (c.sticker) label = c.label;
      html += '<button class="choice" data-i="' + i + '">' + esc(label) + "</button>";
    });
    box.innerHTML = html;
    box.querySelectorAll(".choice").forEach(function (btn) {
      btn.addEventListener("click", function () {
        choose(scene.choices[Number(btn.dataset.i)], myRun);
      });
    });
  }

  // 選んだ返信を送る
  async function choose(c, myRun) {
    const log = document.getElementById("log");
    document.getElementById("choices").innerHTML = "";
    let m = { from: "me", text: c.text };
    if (c.sticker) m = { from: "me", sticker: true };
    if (c.bad) state.badLine = c.text;
    state.history.push(m);
    log.insertAdjacentHTML("beforeend", msgHtml(m));
    toBottom(log);
    await wait(900);
    if (stopped(myRun)) return;
    go(c.next);
  }

  // ------------------------------------------------------------
  //  黒い画面（場面の切りかえ）
  // ------------------------------------------------------------
  async function showBlack(scene, myRun) {
    setMode("dark");
    screen.innerHTML = '<div class="black" id="black"></div>';
    const box = document.getElementById("black");
    for (const line of scene.lines) {
      box.insertAdjacentHTML("beforeend", '<p class="fade">' + esc(line) + "</p>");
      await wait(1100);
      if (stopped(myRun)) return;
    }
    await wait(900);
    if (stopped(myRun)) return;
    go(scene.next);
  }

  // ------------------------------------------------------------
  //  ロック画面の通知
  //  items の1つ1つは、文字だけなら Hibi の通知。
  //  { app: "メール", icon: "@", color: "#4a83d4", text: "…" } と書くと、ほかのアプリの通知になる
  // ------------------------------------------------------------
  async function showNotify(scene, myRun) {
    setMode("dark");
    screen.innerHTML =
      '<div class="lock">' +
        '<p class="ltime">' + esc(scene.time) + "</p>" +
        '<p class="ldate">' + esc(scene.date) + "</p>" +
        '<div class="nlist" id="nlist"></div>' +
        '<p class="hint" id="hint" hidden>通知をタップして開く</p>' +
      "</div>";
    const list = document.getElementById("nlist");
    for (const item of scene.items) {
      await wait(1000);
      if (stopped(myRun)) return;
      let n = item;
      if (typeof item === "string") n = { text: item };
      const app = n.app || APP_NAME;
      const icon = n.icon || app.charAt(0);
      let style = "";
      if (n.color) style = ' style="background:' + n.color + ';color:#fff"';
      list.insertAdjacentHTML(
        "beforeend",
        '<button class="notif"><span class="nicon"' + style + ">" + esc(icon) + "</span>" +
          "<span><b>" + esc(app) + "</b>" + withName(n.text) + "</span></button>"
      );
      sound("notif");
      buzz([180, 90, 180]);
    }
    document.getElementById("hint").hidden = false;
    list.querySelectorAll(".notif").forEach(function (btn) {
      btn.addEventListener("click", function () {
        go(scene.next);
      });
    });
  }

  // ------------------------------------------------------------
  //  さらされた投稿と、集まるコメント
  // ------------------------------------------------------------
  function snsHead() {
    return (
      '<header class="snshead"><b class="logo">' + esc(APP_NAME) + "</b>" +
        '<span class="bell">' + BELL + '<span class="badge" id="badge" hidden>0</span></span></header>'
    );
  }

  // DMのスクショ（友達のスマホの画面：上に相手（あなた）の名前、友達の発言が右、あなたの返信が左）
  function shotHtml(scene) {
    const me = meShown();
    let line = state.badLine;
    if (!line) line = scene.defaultBad || DEFAULT_BAD;
    return (
      '<div class="shot">' +
        '<p class="shotbar">' + avatar(me, true) + esc(me.name) + "</p>" +
        '<div class="msg r"><p class="bub">' + esc(scene.shotLine) + "</p></div>" +
        '<div class="msg l">' + avatar(me, true) + '<p class="bub mark">' + esc(line) + "</p></div>" +
      "</div>"
    );
  }

  // 友達がDMで送ってくる「さらされた投稿」の画像（scene は exposed の場面）
  function shotCardHtml(scene) {
    const u = PEOPLE[scene.by || "uwasa"];
    return (
      '<div class="scard">' +
        '<div class="ph">' + avatar(u, true) + "<b>" + esc(u.name) + "</b></div>" +
        '<p class="stext">' + esc(scene.postText) + "</p>" +
        shotHtml(scene) +
        '<p class="scount">♡ ' + num(Math.round(scene.likes / 4)) + "　コメント " + num(Math.round(scene.totalComments / 4)) + "</p>" +
      "</div>"
    );
  }

  async function showExposed(scene, myRun) {
    setMode("light");
    state.sawBad = true;
    const u = PEOPLE[scene.by || "uwasa"];   // さらしたアカウント

    screen.innerHTML =
      '<div class="sns">' +
        snsHead() +
        '<div class="feed" id="feed">' +
          '<article class="post">' +
            '<div class="ph">' + avatar(u) +
              "<div><b>" + esc(u.name) + "</b><small>" + esc(u.handle) + "・" + esc(scene.ago || "3時間前") + "</small></div></div>" +
            '<p class="ptext">' + esc(scene.postText) + "</p>" +
            shotHtml(scene) +
            '<div class="counts"><span>♡ <b id="likes">0</b></span><span>↻ <b id="reposts">0</b></span>' +
              '<span>コメント <b id="ccount">0</b></span></div>' +
          "</article>" +
          '<div id="comments"></div>' +
          '<div class="next" id="next"></div>' +
        "</div>" +
      "</div>";

    const feed = document.getElementById("feed");
    const list = document.getElementById("comments");
    const badge = document.getElementById("badge");
    const total = scene.comments.length;
    const gap = scene.interval || 1300;   // コメントが出る間かく（ミリ秒）

    await wait(1500);
    for (let i = 0; i < total; i++) {
      await wait(gap);
      if (stopped(myRun)) return;
      const c = scene.comments[i];
      const p = stranger(c.name, i);
      list.insertAdjacentHTML(
        "beforeend",
        '<div class="cm">' + avatar(p, true) + "<div><b>" + esc(p.name) + "</b><p>" + withName(c.text) + "</p></div></div>"
      );

      // 進み具合（0〜1）。後になるほど一気に増えるように2乗する
      const step = (i + 1) / total;
      const grow = step * step;
      document.getElementById("likes").textContent = num(Math.round(scene.likes * grow));
      document.getElementById("reposts").textContent = num(Math.round(scene.reposts * grow));
      document.getElementById("ccount").textContent = num(Math.max(i + 1, Math.round(scene.totalComments * grow)));
      const bell = Math.round(120 * step);
      badge.hidden = false;
      if (bell > 99) badge.textContent = "99+";
      else badge.textContent = String(bell);
      sound("soft");
      buzz(50);
      toBottom(feed);
    }

    list.insertAdjacentHTML("beforeend", '<p class="more">ほかのコメント ' + num(scene.totalComments - total) + "件</p>");
    document.getElementById("next").innerHTML =
      '<button class="btn" id="go">' + esc(scene.button || "知らない人からのメッセージを見る") + "</button>";
    toBottom(feed);
    document.getElementById("go").addEventListener("click", function () {
      go(scene.next);
    });
  }

  // ------------------------------------------------------------
  //  知らない人から届くメッセージ
  // ------------------------------------------------------------
  async function showInbox(scene, myRun) {
    setMode("light");
    screen.innerHTML =
      '<div class="sns">' +
        '<header class="snshead"><span class="back">‹</span><b>メッセージ</b><span></span></header>' +
        '<div class="feed" id="feed"><div id="ilist"></div><div class="next" id="next"></div></div>' +
      "</div>";
    const feed = document.getElementById("feed");
    const list = document.getElementById("ilist");
    let labelShown = false;

    for (let i = 0; i < scene.messages.length; i++) {
      await wait(900);
      if (stopped(myRun)) return;
      const m = scene.messages[i];
      if (m.from) {
        const p = PEOPLE[m.from];
        list.insertAdjacentHTML(
          "beforeend",
          '<div class="irow friend">' + avatar(p) + "<div><b>" + esc(p.name) + "</b><p>" + withName(m.text) + "</p></div></div>"
        );
      } else {
        if (!labelShown) {
          list.insertAdjacentHTML("beforeend", '<p class="ilabel">メッセージリクエスト（知らない人から）</p>');
          labelShown = true;
        }
        const p = stranger(m.name, i);
        list.insertAdjacentHTML(
          "beforeend",
          '<div class="irow">' + avatar(p) + "<div><b>" + esc(p.name) + "</b><p>" + withName(m.text) + "</p></div></div>"
        );
      }
      sound("msg");
      buzz(120);
      toBottom(feed);
    }

    // auto があれば、ボタンを出さずに auto ミリ秒後に次へ（電話がかかってくる演出など）
    if (scene.auto) {
      await wait(scene.auto);
      if (stopped(myRun)) return;
      go(scene.next);
      return;
    }
    await wait(1200);
    if (stopped(myRun)) return;
    document.getElementById("next").innerHTML = '<button class="btn" id="go">' + esc(scene.button || "スマホをとじる") + "</button>";
    toBottom(feed);
    document.getElementById("go").addEventListener("click", function () {
      go(scene.next);
    });
  }

  // ------------------------------------------------------------
  //  気持ちの場面
  // ------------------------------------------------------------
  async function showFeelings(scene, myRun) {
    setMode("dark");
    screen.innerHTML = '<div class="black feel" id="black"></div>';
    const box = document.getElementById("black");
    for (let i = 0; i < scene.lines.length; i++) {
      box.insertAdjacentHTML("beforeend", '<p class="fade">' + esc(scene.lines[i]) + "</p>");
      // phantom: true なら、1行目のあとに小さく通知の音（聞こえる気がする音）
      if (i === 0 && scene.phantom) {
        await wait(900);
        if (stopped(myRun)) return;
        sound("notif", true);
      }
      await wait(1800);
      if (stopped(myRun)) return;
    }
    box.insertAdjacentHTML("beforeend", '<button class="btn light fade" id="go">' + esc(scene.button || "ふり返る") + "</button>");
    document.getElementById("go").addEventListener("click", function () {
      go(scene.next);
    });
  }

  // ------------------------------------------------------------
  //  何も起きなかったとき
  // ------------------------------------------------------------
  function showCalm(scene) {
    setMode("light");
    let lines = "";
    scene.lines.forEach(function (t, i) {
      if (i === 0) lines += "<h2>" + esc(t) + "</h2>";
      else lines += '<p class="sub">' + esc(t) + "</p>";
    });
    let comments = "";
    scene.comments.forEach(function (c, i) {
      let p = stranger(c.name || "", i);
      if (c.from) p = PEOPLE[c.from];
      comments += '<div class="cm">' + avatar(p, true) + "<div><b>" + esc(p.name) + "</b><p>" + esc(c.text) + "</p></div></div>";
    });
    screen.innerHTML =
      '<div class="calm">' +
        lines +
        postHtml(scene.post) +
        '<div class="cms">' + comments + "</div>" +
        '<div class="next">' +
          '<button class="btn line" id="whatif">もし、ちがう返信をしていたら？</button>' +
          '<button class="btn" id="go">ふり返る</button>' +
        "</div>" +
      "</div>";
    document.getElementById("whatif").addEventListener("click", function () {
      state.badLine = scene.defaultBad || DEFAULT_BAD;
      go(scene.whatIf);
    });
    document.getElementById("go").addEventListener("click", function () {
      go(scene.next);
    });
  }

  // ------------------------------------------------------------
  //  はじめる前の注意（強い言葉が出てくる話の前に出す）
  // ------------------------------------------------------------
  function showWarn(scene) {
    setMode("dark");
    let lines = "";
    scene.lines.forEach(function (t) {
      lines += "<p>" + esc(t) + "</p>";
    });
    screen.innerHTML =
      '<div class="warn">' +
        '<p class="wtag">' + esc(scene.tag) + "</p>" +
        "<h2>" + esc(scene.title) + "</h2>" +
        lines +
        '<div class="next">' +
          '<button class="btn light" id="go">' + esc(scene.button) + "</button>" +
          '<button class="btn line" id="home">もどる</button>' +
        "</div>" +
      "</div>";
    document.getElementById("go").addEventListener("click", function () {
      go(scene.next);
    });
    document.getElementById("home").addEventListener("click", function () {
      go("title");
    });
  }

  // ------------------------------------------------------------
  //  名前を入れてもらう画面
  //  入れた名前は、台本の {名前} と、さらされたスクショの上に出る
  // ------------------------------------------------------------
  function showName(scene) {
    setMode("dark");
    let lines = "";
    scene.lines.forEach(function (t) {
      lines += "<p>" + esc(t) + "</p>";
    });
    screen.innerHTML =
      '<form class="warn" id="nameForm">' +
        '<p class="wtag">' + esc(scene.tag) + "</p>" +
        "<h2>" + esc(scene.title) + "</h2>" +
        lines +
        '<label class="nlabel" for="nameInput">名前（' + scene.max + "文字まで）</label>" +
        '<input class="ninput" id="nameInput" maxlength="' + scene.max + '" autocomplete="off" placeholder="' + esc(scene.placeholder) + '" value="' + esc(playerName) + '">' +
        '<div class="next">' +
          '<button class="btn light" type="submit">この名前ではじめる</button>' +
          '<button class="btn line" type="button" id="skip">名前を入れずにはじめる</button>' +
        "</div>" +
      "</form>";

    // 「この名前ではじめる」（Enterキーでもよい）
    document.getElementById("nameForm").addEventListener("submit", function (e) {
      e.preventDefault();   // ページを読みこみなおさないようにする
      playerName = document.getElementById("nameInput").value.trim();
      go(scene.next);
    });
    // 「名前を入れずにはじめる」
    document.getElementById("skip").addEventListener("click", function () {
      playerName = "";
      go(scene.next);
    });
  }

  // ------------------------------------------------------------
  //  知らない人からの電話（とつぜん着信の画面になる）
  //  calls の1つずつ：{ name: "非通知", number: "…", lines: [応答したときに聞こえること] }
  //  「拒否」「応答」を押すか、ringFor ミリ秒たつと（不在着信）、次の電話がかかってくる。
  //  全部終わったら着信履歴を出し、button のボタンで next へ
  // ------------------------------------------------------------

  // 秒を 0:05 のような形にする
  function clock(sec) {
    let s = String(sec % 60);
    if (s.length < 2) s = "0" + s;
    return Math.floor(sec / 60) + ":" + s;
  }

  async function showCall(scene, myRun) {
    setMode("dark");
    const history = [];   // 着信履歴に出す記録

    for (const c of scene.calls) {
      screen.innerHTML =
        '<div class="call ringing">' +
          '<p class="ctag" id="ctag">着信</p>' +
          '<p class="cname">' + esc(c.name) + "</p>" +
          '<p class="csub">' + esc(c.number || "") + "</p>" +
          '<div class="cpic">' + BLANK + "</div>" +
          '<div class="clines" id="clines"></div>' +
          '<div class="cbtns" id="cbtns">' +
            '<div class="cb"><button class="cbtn no" id="decline" aria-label="拒否">' + PHONE + "</button><span>拒否</span></div>" +
            '<div class="cb"><button class="cbtn yes" id="answer" aria-label="応答">' + PHONE + "</button><span>応答</span></div>" +
          "</div>" +
        "</div>";

      // どちらかが押されるか、時間切れになるまでまつ（鳴っているあいだ、音とバイブをくり返す）
      let picked = "";
      document.getElementById("decline").addEventListener("click", function () {
        picked = "decline";
      });
      document.getElementById("answer").addEventListener("click", function () {
        picked = "answer";
      });
      startRing();
      let t = 0;
      while (picked === "" && t < scene.ringFor) {
        await wait(200);
        if (stopped(myRun)) return;
        t = t + 200;
      }
      stopRing();

      screen.querySelector(".call").classList.remove("ringing");
      document.getElementById("cbtns").innerHTML = "";
      const tag = document.getElementById("ctag");
      const lines = document.getElementById("clines");

      if (picked === "answer") {
        // 応答：聞こえることを1行ずつ出す
        let sec = 0;
        tag.textContent = "通話中 " + clock(sec);
        for (const line of c.lines) {
          await wait(1400);
          if (stopped(myRun)) return;
          sec = sec + 1;
          tag.textContent = "通話中 " + clock(sec);
          lines.insertAdjacentHTML("beforeend", '<p class="fade">' + withName(line) + "</p>");
        }
        await wait(1400);
        if (stopped(myRun)) return;
        tag.textContent = "通話終了";
        history.push({ name: c.name, note: "通話 " + clock(sec + 1), missed: false });
      } else if (picked === "decline") {
        tag.textContent = "拒否しました";
        history.push({ name: c.name, note: "拒否", missed: true });
      } else {
        tag.textContent = "不在着信";
        history.push({ name: c.name, note: "不在着信", missed: true });
      }
      await wait(1300);
      if (stopped(myRun)) return;
    }

    // 着信履歴（新しいものが上。scene.before は、その前からあった不在着信）
    let rows = "";
    for (let i = history.length - 1; i >= 0; i--) {
      const h = history[i];
      let cls = "crow";
      if (h.missed) cls = "crow miss";
      rows += '<div class="' + cls + '"><b>' + esc(h.name) + "</b><span>" + esc(h.note) + "</span></div>";
    }
    (scene.before || []).forEach(function (h) {
      rows += '<div class="crow miss"><b>' + esc(h.name) + "</b><span>" + esc(h.note) + "</span></div>";
    });
    screen.innerHTML =
      '<div class="call clogview">' +
        '<p class="ctag">着信履歴</p>' +
        '<div class="clog">' + rows + "</div>" +
        '<div class="next"><button class="btn light" id="go">' + esc(scene.button || "つづける") + "</button></div>" +
      "</div>";
    document.getElementById("go").addEventListener("click", function () {
      go(scene.next);
    });
  }

  // ------------------------------------------------------------
  //  検索の画面（時間がたっても、名前で検索すると出てくる）
  // ------------------------------------------------------------
  async function showSearch(scene, myRun) {
    setMode("light");
    screen.innerHTML =
      '<div class="sns">' +
        '<header class="snshead"><span class="back">‹</span><b>検索</b><span></span></header>' +
        '<div class="feed" id="feed">' +
          '<div class="sbox">' + LENS + withName(scene.query) + "</div>" +
          '<ul class="suggest" id="suggest"></ul>' +
          '<div id="results"></div>' +
          '<div class="snote" id="snote"></div>' +
          '<div class="next" id="next"></div>' +
        "</div>" +
      "</div>";
    const feed = document.getElementById("feed");

    // 検索の候補が1つずつ出る
    const sug = document.getElementById("suggest");
    for (const s of scene.suggest) {
      await wait(600);
      if (stopped(myRun)) return;
      sug.insertAdjacentHTML("beforeend", "<li>" + LENS + "<span>" + withName(scene.query) + " <b>" + esc(s) + "</b></span></li>");
    }

    // 検索の結果
    await wait(900);
    if (stopped(myRun)) return;
    const res = document.getElementById("results");
    res.insertAdjacentHTML("beforeend", '<p class="shead">検索結果</p>');
    for (const r of scene.results) {
      await wait(900);
      if (stopped(myRun)) return;
      res.insertAdjacentHTML(
        "beforeend",
        '<div class="res"><small>' + esc(r.site) + "</small><b>" + withName(r.title) + "</b><p>" + esc(r.text) + "</p></div>"
      );
      toBottom(feed);
    }

    // 下に出る文（最後の1行は色をかえる）
    const note = document.getElementById("snote");
    for (let i = 0; i < scene.lines.length; i++) {
      await wait(1600);
      if (stopped(myRun)) return;
      let cls = "";
      if (i === scene.lines.length - 1) cls = ' class="last"';
      note.insertAdjacentHTML("beforeend", "<p" + cls + ">" + esc(scene.lines[i]) + "</p>");
      toBottom(feed);
    }

    await wait(1200);
    if (stopped(myRun)) return;
    document.getElementById("next").innerHTML = '<button class="btn" id="go">' + esc(scene.button || "ふり返る") + "</button>";
    toBottom(feed);
    document.getElementById("go").addEventListener("click", function () {
      go(scene.next);
    });
  }

  // ------------------------------------------------------------
  //  最後の解説（scene.data に解説の文。書いていなければ EXPLAIN）
  // ------------------------------------------------------------
  function showExplain(scene) {
    setMode("light");
    let X = EXPLAIN;
    if (scene.data) X = scene.data;
    let lead = X.leadGood;
    if (state.sawBad) lead = X.leadBad;

    let roles = "";
    X.roles.forEach(function (r) {
      roles += '<section class="role"><b>' + esc(r.who) + "</b><p>" + esc(r.text) + "</p></section>";
    });
    let facts = "";
    X.facts.forEach(function (f) {
      facts += '<div class="fact"><b>' + esc(f.num) + "</b><p>" + esc(f.text) + "</p></div>";
    });
    let checks = "";
    X.checks.forEach(function (c) {
      checks += "<li>" + esc(c) + "</li>";
    });
    let help = "";
    X.help.forEach(function (h) {
      let name = esc(h.name);
      if (h.url) name = '<a href="' + esc(h.url) + '">' + name + "</a>";
      help += "<li><b>" + name + "</b><span>" + esc(h.detail) + "</span></li>";
    });

    let again = "";
    if (!state.sawBad) again = '<button class="btn line" id="whatif">ちがう返信をした場合を見る</button>';

    screen.innerHTML =
      '<div class="explain">' +
        '<div class="xhead"><h2>ふり返り</h2><p>' + esc(lead) + "</p></div>" +
        '<div class="xbody">' +
          "<h3>3つの立場から考える</h3>" + roles +
          "<h3>数字で見る</h3>" + '<div class="facts">' + facts + "</div>" +
          "<h3>送る前に、3つのチェック</h3>" + '<ul class="checks">' + checks + "</ul>" +
          "<h3>こまったときは</h3>" + '<ul class="help">' + help + "</ul>" +
          '<p class="src">' + esc(X.sources) + "</p>" +
          '<div class="next">' + again +
            '<button class="btn" id="again">もう一度やる</button>' +
            '<button class="btn line" id="home">はじめにもどる</button>' +
          "</div>" +
        "</div>" +
      "</div>";

    if (!state.sawBad) {
      document.getElementById("whatif").addEventListener("click", function () {
        state.badLine = X.defaultBad || DEFAULT_BAD;
        go(X.whatIf || "whatIf");
      });
    }
    document.getElementById("again").addEventListener("click", restart);
    document.getElementById("home").addEventListener("click", function () {
      go("title");
    });
  }

  // ------------------------------------------------------------
  //  「やめる」ボタン
  // ------------------------------------------------------------
  quitBtn.addEventListener("click", function () {
    dialog.hidden = false;
  });
  document.getElementById("dQuit").addEventListener("click", function () {
    dialog.hidden = true;
    go("title");
  });
  document.getElementById("dBack").addEventListener("click", function () {
    dialog.hidden = true;
  });

  // ------------------------------------------------------------
  //  はじめる
  //  （ページが新しい版に入れかわったとき、同じ場面から続けられるようにしている）
  // ------------------------------------------------------------
  function start(data) {
    if (data && data.scene && SCENES[data.scene]) {
      state = data;
      if (state.start) startScene = state.start;
      state.history = state.history.slice(0, state.mark);
      go(state.scene);
    } else {
      go("title");
    }
  }

  const hot = window.claude && window.claude.hot;
  if (hot) {
    hot.snapshot(function () {
      return state;
    });
  }
  if (hot && hot.ready) {
    hot.ready(start);
  } else {
    start({});
  }
}
