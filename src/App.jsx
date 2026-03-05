import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --git: #F05032;
    --github: #24292e;
    --yellow: #FFD93D;
    --green: #6BCB77;
    --blue: #4D96FF;
    --purple: #C77DFF;
    --pink: #FF6B9D;
    --bg: #0d1117;
    --card: #161b22;
    --border: #30363d;
  }

  body {
    font-family: 'Nunito', sans-serif;
    background: var(--bg);
    color: white;
    overflow-x: hidden;
  }

  .hero {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem;
    position: relative;
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 20% 50%, rgba(240,80,50,0.15) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, rgba(77,150,255,0.15) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 80%, rgba(107,203,119,0.1) 0%, transparent 50%);
    pointer-events: none;
  }

  .floating-emojis {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .float-em {
    position: absolute;
    font-size: 2rem;
    animation: floatUp 8s infinite linear;
    opacity: 0.4;
  }

  @keyframes floatUp {
    0% { transform: translateY(110vh) rotate(0deg); opacity: 0; }
    10% { opacity: 0.5; }
    90% { opacity: 0.5; }
    100% { transform: translateY(-10vh) rotate(360deg); opacity: 0; }
  }

  .hero-badge {
    background: linear-gradient(135deg, var(--git), var(--pink));
    color: white;
    padding: 0.4rem 1.2rem;
    border-radius: 50px;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    margin-bottom: 1.5rem;
    display: inline-block;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }

  .hero h1 {
    font-family: 'Fredoka One', cursive;
    font-size: clamp(2.5rem, 8vw, 6rem);
    line-height: 1.1;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #fff 0%, var(--yellow) 50%, var(--git) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero p {
    font-size: clamp(1rem, 2vw, 1.3rem);
    color: #8b949e;
    max-width: 600px;
    margin-bottom: 2.5rem;
    line-height: 1.6;
  }

  .hero-btns {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .btn-primary {
    background: linear-gradient(135deg, var(--git), var(--pink));
    color: white;
    border: none;
    padding: 0.9rem 2rem;
    border-radius: 50px;
    font-size: 1.1rem;
    font-weight: 800;
    font-family: 'Nunito', sans-serif;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0 4px 20px rgba(240,80,50,0.4);
  }

  .btn-primary:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 8px 30px rgba(240,80,50,0.6);
  }

  .btn-secondary {
    background: transparent;
    color: white;
    border: 2px solid var(--border);
    padding: 0.9rem 2rem;
    border-radius: 50px;
    font-size: 1.1rem;
    font-weight: 700;
    font-family: 'Nunito', sans-serif;
    cursor: pointer;
    transition: all 0.3s;
  }

  .btn-secondary:hover {
    border-color: var(--blue);
    background: rgba(77,150,255,0.1);
    transform: translateY(-3px);
  }

  /* SECTIONS */
  .section {
    padding: 5rem 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .section-title {
    font-family: 'Fredoka One', cursive;
    font-size: clamp(1.8rem, 4vw, 3rem);
    margin-bottom: 0.5rem;
  }

  .section-sub {
    color: #8b949e;
    font-size: 1.1rem;
    margin-bottom: 3rem;
  }

  /* WHAT IS GIT */
  .git-vs-github {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    margin-bottom: 4rem;
  }

  @media (max-width: 768px) {
    .git-vs-github { grid-template-columns: 1fr; }
  }

  .vs-card {
    background: var(--card);
    border: 2px solid var(--border);
    border-radius: 20px;
    padding: 2rem;
    position: relative;
    overflow: hidden;
    transition: all 0.3s;
    cursor: pointer;
  }

  .vs-card:hover {
    transform: translateY(-5px);
    border-color: var(--accent);
  }

  .vs-card.git-card { --accent: var(--git); }
  .vs-card.github-card { --accent: var(--blue); }

  .vs-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    background: var(--accent);
  }

  .vs-card .icon {
    font-size: 4rem;
    margin-bottom: 1rem;
    display: block;
  }

  .vs-card h3 {
    font-family: 'Fredoka One', cursive;
    font-size: 2rem;
    color: var(--accent);
    margin-bottom: 0.5rem;
  }

  .vs-card p {
    color: #8b949e;
    line-height: 1.6;
    font-size: 1rem;
  }

  .vs-card ul {
    margin-top: 1rem;
    list-style: none;
  }

  .vs-card ul li {
    padding: 0.3rem 0;
    color: #c9d1d9;
    font-size: 0.95rem;
  }

  .vs-card ul li::before {
    content: '✅ ';
  }

  /* ANALOGY SECTION */
  .analogy-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 4rem;
  }

  .analogy-card {
    background: var(--card);
    border: 2px solid var(--border);
    border-radius: 16px;
    padding: 1.5rem;
    text-align: center;
    transition: all 0.4s;
    cursor: pointer;
    position: relative;
  }

  .analogy-card:hover {
    transform: scale(1.05) rotate(-1deg);
    border-color: var(--yellow);
    box-shadow: 0 10px 40px rgba(255,217,61,0.2);
  }

  .analogy-card .emoji {
    font-size: 3.5rem;
    margin-bottom: 0.8rem;
    display: block;
    transition: transform 0.3s;
  }

  .analogy-card:hover .emoji {
    transform: scale(1.3) rotate(10deg);
  }

  .analogy-card h4 {
    font-family: 'Fredoka One', cursive;
    font-size: 1.3rem;
    color: var(--yellow);
    margin-bottom: 0.5rem;
  }

  .analogy-card p {
    color: #8b949e;
    font-size: 0.9rem;
    line-height: 1.5;
  }

  /* COMMANDS SECTION */
  .commands-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .cmd-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    transition: all 0.3s;
  }

  .cmd-card:hover {
    border-color: var(--green);
    transform: translateY(-3px);
    box-shadow: 0 8px 30px rgba(107,203,119,0.15);
  }

  .cmd-header {
    background: #0d1117;
    padding: 0.8rem 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    border-bottom: 1px solid var(--border);
  }

  .dot { width: 12px; height: 12px; border-radius: 50%; }
  .dot-red { background: #ff5f57; }
  .dot-yellow { background: #febc2e; }
  .dot-green { background: #28c840; }

  .cmd-title {
    font-family: 'Fredoka One', cursive;
    font-size: 0.9rem;
    color: #8b949e;
    margin-left: 0.5rem;
  }

  .cmd-body {
    padding: 1.2rem;
  }

  .cmd-emoji {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .cmd-name {
    font-family: 'Fredoka One', cursive;
    font-size: 1.4rem;
    color: var(--green);
    margin-bottom: 0.3rem;
  }

  .cmd-desc {
    color: #8b949e;
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }

  .cmd-code {
    background: #0d1117;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0.6rem 1rem;
    font-family: 'Courier New', monospace;
    font-size: 0.9rem;
    color: var(--yellow);
    cursor: pointer;
    transition: all 0.2s;
  }

  .cmd-code:hover {
    border-color: var(--yellow);
    background: rgba(255,217,61,0.05);
  }

  /* QUIZ GAME */
  .quiz-container {
    background: var(--card);
    border: 2px solid var(--border);
    border-radius: 24px;
    padding: 2.5rem;
    max-width: 700px;
    margin: 0 auto;
  }

  .quiz-progress {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 2rem;
  }

  .progress-dot {
    flex: 1;
    height: 8px;
    border-radius: 50px;
    background: var(--border);
    transition: background 0.4s;
  }

  .progress-dot.done { background: var(--green); }
  .progress-dot.active { background: var(--yellow); animation: pulse 1s infinite; }

  .quiz-q {
    font-size: 1.5rem;
    font-weight: 800;
    margin-bottom: 2rem;
    line-height: 1.4;
  }

  .quiz-emoji {
    font-size: 3rem;
    display: block;
    margin-bottom: 1rem;
  }

  .quiz-options {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  @media (max-width: 500px) {
    .quiz-options { grid-template-columns: 1fr; }
  }

  .quiz-opt {
    background: #0d1117;
    border: 2px solid var(--border);
    border-radius: 12px;
    padding: 1rem;
    cursor: pointer;
    font-size: 1rem;
    font-family: 'Nunito', sans-serif;
    font-weight: 700;
    color: white;
    transition: all 0.3s;
    text-align: left;
  }

  .quiz-opt:hover:not(:disabled) {
    border-color: var(--blue);
    background: rgba(77,150,255,0.1);
    transform: scale(1.02);
  }

  .quiz-opt.correct {
    border-color: var(--green);
    background: rgba(107,203,119,0.15);
    animation: bounce 0.5s;
  }

  .quiz-opt.wrong {
    border-color: var(--git);
    background: rgba(240,80,50,0.15);
    animation: shake 0.4s;
  }

  @keyframes bounce {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-8px); }
    75% { transform: translateX(8px); }
  }

  .quiz-feedback {
    margin-top: 1.5rem;
    padding: 1rem;
    border-radius: 12px;
    font-weight: 700;
    font-size: 1.1rem;
    text-align: center;
    animation: fadeIn 0.3s;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .feedback-correct { background: rgba(107,203,119,0.15); color: var(--green); }
  .feedback-wrong { background: rgba(240,80,50,0.15); color: var(--git); }

  .score-display {
    text-align: center;
    padding: 2rem;
  }

  .score-big {
    font-family: 'Fredoka One', cursive;
    font-size: 5rem;
    background: linear-gradient(135deg, var(--yellow), var(--git));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* DRAG GAME */
  .drag-container {
    background: var(--card);
    border: 2px solid var(--border);
    border-radius: 24px;
    padding: 2rem;
  }

  .drag-title {
    font-family: 'Fredoka One', cursive;
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    color: var(--purple);
  }

  .drag-zones {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    margin: 1.5rem 0;
  }

  @media (max-width: 600px) {
    .drag-zones { grid-template-columns: 1fr; }
  }

  .drop-zone {
    min-height: 150px;
    background: #0d1117;
    border: 2px dashed var(--border);
    border-radius: 16px;
    padding: 1rem;
    transition: all 0.3s;
  }

  .drop-zone.over {
    border-color: var(--purple);
    background: rgba(199,125,255,0.05);
  }

  .drop-zone h4 {
    font-family: 'Fredoka One', cursive;
    margin-bottom: 0.8rem;
    font-size: 1.1rem;
  }

  .drag-items {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    min-height: 40px;
  }

  .drag-chip {
    background: linear-gradient(135deg, var(--purple), var(--blue));
    color: white;
    padding: 0.4rem 0.9rem;
    border-radius: 50px;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: grab;
    transition: all 0.2s;
    user-select: none;
    border: none;
    font-family: 'Nunito', sans-serif;
  }

  .drag-chip:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 15px rgba(199,125,255,0.4);
  }

  .drag-chip:active { cursor: grabbing; transform: scale(0.95); }

  .chip-correct { background: linear-gradient(135deg, var(--green), #2ecc71) !important; }
  .chip-wrong { background: linear-gradient(135deg, var(--git), var(--pink)) !important; }

  /* TIMELINE */
  .timeline {
    position: relative;
    padding-left: 2rem;
  }

  .timeline::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, var(--git), var(--blue), var(--green));
    border-radius: 3px;
  }

  .timeline-item {
    position: relative;
    margin-bottom: 2rem;
    padding-left: 1.5rem;
    animation: slideIn 0.5s backwards;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .timeline-dot {
    position: absolute;
    left: -2.35rem;
    top: 0.3rem;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    font-weight: 700;
    color: white;
  }

  .timeline-item h4 {
    font-family: 'Fredoka One', cursive;
    font-size: 1.2rem;
    margin-bottom: 0.3rem;
  }

  .timeline-item p {
    color: #8b949e;
    font-size: 0.95rem;
    line-height: 1.5;
  }

  .timeline-item code {
    background: #0d1117;
    border: 1px solid var(--border);
    padding: 0.15rem 0.5rem;
    border-radius: 6px;
    font-family: monospace;
    color: var(--yellow);
    font-size: 0.85rem;
  }

  /* TERMINAL GAME */
  .terminal {
    background: #0d1117;
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    font-family: 'Courier New', monospace;
    margin: 2rem 0;
  }

  .term-header {
    background: #161b22;
    padding: 0.6rem 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    border-bottom: 1px solid var(--border);
  }

  .term-body {
    padding: 1.2rem;
    min-height: 200px;
    max-height: 300px;
    overflow-y: auto;
  }

  .term-line {
    margin-bottom: 0.3rem;
    animation: typeIn 0.2s backwards;
  }

  @keyframes typeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .term-prompt { color: var(--green); }
  .term-cmd { color: var(--yellow); }
  .term-out { color: #8b949e; }
  .term-success { color: var(--green); }
  .term-error { color: var(--git); }

  .term-input-row {
    padding: 0.8rem 1.2rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    border-top: 1px solid var(--border);
  }

  .term-input {
    background: transparent;
    border: none;
    color: var(--yellow);
    font-family: 'Courier New', monospace;
    font-size: 0.95rem;
    flex: 1;
    outline: none;
  }

  /* STARS COUNTER */
  .stars-bar {
    position: fixed;
    top: 1rem;
    right: 1rem;
    background: var(--card);
    border: 2px solid var(--yellow);
    border-radius: 50px;
    padding: 0.5rem 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 800;
    font-size: 1rem;
    z-index: 100;
    box-shadow: 0 4px 20px rgba(255,217,61,0.3);
  }

  /* NAV */
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 99;
    background: rgba(13,17,23,0.9);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
    padding: 1rem 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .nav-logo {
    font-family: 'Fredoka One', cursive;
    font-size: 1.3rem;
    background: linear-gradient(135deg, var(--git), var(--yellow));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .nav-links {
    display: flex;
    gap: 1rem;
    list-style: none;
  }

  .nav-links a {
    color: #8b949e;
    text-decoration: none;
    font-weight: 700;
    font-size: 0.9rem;
    transition: color 0.2s;
  }

  .nav-links a:hover { color: white; }

  /* PROGRESS BAR */
  .level-progress {
    background: var(--card);
    border: 2px solid var(--border);
    border-radius: 16px;
    padding: 1.5rem;
    margin: 2rem 0;
  }

  .level-title {
    font-family: 'Fredoka One', cursive;
    font-size: 1.3rem;
    margin-bottom: 1rem;
    display: flex;
    justify-content: space-between;
  }

  .progress-track {
    background: #0d1117;
    border-radius: 50px;
    height: 16px;
    overflow: hidden;
    position: relative;
  }

  .progress-fill {
    height: 100%;
    border-radius: 50px;
    background: linear-gradient(90deg, var(--git), var(--yellow), var(--green));
    transition: width 1s cubic-bezier(0.34, 1.56, 0.64, 1);
    position: relative;
  }

  .progress-fill::after {
    content: '🚀';
    position: absolute;
    right: -4px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1.2rem;
  }

  /* FOOTER */
  footer {
    text-align: center;
    padding: 3rem 2rem;
    color: #484f58;
    border-top: 1px solid var(--border);
  }

  footer .footer-logo {
    font-family: 'Fredoka One', cursive;
    font-size: 1.5rem;
    color: var(--git);
    margin-bottom: 0.5rem;
  }

  .celebration {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .confetti {
    position: absolute;
    font-size: 2rem;
    animation: confettiFall 2s forwards;
  }

  @keyframes confettiFall {
    0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
`;

const QUIZ_QUESTIONS = [
  {
    emoji: "🗃️",
    q: "GIT nima uchun kerak?",
    options: [
      "Rasmlar saqlash",
      "Kod versiyalarini boshqarish",
      "Video ko'rish",
      "Internet uchun",
    ],
    correct: 1,
    explanation:
      "GIT - bu kodingizni saqlash va o'zgarishlarni kuzatish uchun versiya boshqaruv tizimi! 🎉",
  },
  {
    emoji: "☁️",
    q: "GitHub bu nima?",
    options: [
      "Bulutdagi GIT omborxonasi",
      "O'yinlar sayti",
      "Video platforma",
      "E-mail xizmati",
    ],
    correct: 0,
    explanation:
      "GitHub - kodlarni internetda saqlash va do'stlar bilan baham ko'rish uchun! 🌐",
  },
  {
    emoji: "💾",
    q: "'git commit' nima qiladi?",
    options: [
      "Faylni o'chiradi",
      "O'zgarishlarni saqlaydi",
      "Internet ulanadi",
      "Yangi fayl yaratadi",
    ],
    correct: 1,
    explanation:
      "Commit - o'zgarishlaringizni 'rasm oldirish' kabi muhrlaydi! 📸",
  },
  {
    emoji: "🌿",
    q: "'Branch' (shox) nima?",
    options: [
      "Daraxt shoxlari",
      "Alohida ish yo'nalishi",
      "Xato message",
      "Fayl turi",
    ],
    correct: 1,
    explanation:
      "Branch - asosiy kodga ta'sir qilmay alohida ishlash imkoniyati! 🌳",
  },
  {
    emoji: "🔀",
    q: "'git merge' nima qiladi?",
    options: [
      "Kodni o'chiradi",
      "Ikkita branch'ni birlashtiradi",
      "Yangi branch yaratadi",
      "Faylni yuboradi",
    ],
    correct: 1,
    explanation: "Merge - ikki branch'ni bir joyga birlashtirib yuboradi! 🤝",
  },
  {
    emoji: "📥",
    q: "'git clone' nima qiladi?",
    options: [
      "Kodni nusxa ko'chiradi",
      "Kodni o'chiradi",
      "Yangi repo yaratadi",
      "Xatolarni tuzatadi",
    ],
    correct: 0,
    explanation:
      "Clone - GitHub'dagi loyihani o'z kompyuteringizga yuklab oladi! 📦",
  },
];

const COMMANDS = [
  {
    emoji: "🎬",
    name: "git init",
    desc: "Yangi git loyiha boshlash",
    color: "#F05032",
  },
  {
    emoji: "📸",
    name: "git add .",
    desc: "Barcha o'zgarishlarni tayyorlash",
    color: "#FFD93D",
  },
  {
    emoji: "💾",
    name: "git commit -m",
    desc: "O'zgarishlarni saqlash",
    color: "#6BCB77",
  },
  {
    emoji: "☁️",
    name: "git push",
    desc: "GitHub'ga yuborish",
    color: "#4D96FF",
  },
  { emoji: "📥", name: "git pull", desc: "GitHub'dan olish", color: "#C77DFF" },
  {
    emoji: "🔍",
    name: "git status",
    desc: "Holatni ko'rish",
    color: "#FF6B9D",
  },
  { emoji: "📜", name: "git log", desc: "Tarixni ko'rish", color: "#FFD93D" },
  { emoji: "🌿", name: "git branch", desc: "Shox yaratish", color: "#6BCB77" },
];

const TERMINAL_COMMANDS = {
  "git init": {
    out: "Initialized empty Git repository in /my-project/.git/",
    type: "success",
  },
  "git status": {
    out: "On branch main\nNothing to commit, working tree clean",
    type: "success",
  },
  "git add .": { out: "Changes staged for commit", type: "success" },
  "git commit -m 'first commit'": {
    out: "[main (root-commit)] first commit\n1 file changed, 1 insertion(+)",
    type: "success",
  },
  "git push": {
    out: "Enumerating objects: 3, done.\nTo https://github.com/user/repo.git\n   abc123..def456  main -> main",
    type: "success",
  },
  "git log": {
    out: "commit abc1234\nAuthor: Sen <sen@email.com>\nDate:   Thu Mar 5 2026\n\n    first commit",
    type: "success",
  },
  "git branch": { out: "* main", type: "success" },
  "git --version": { out: "git version 2.43.0", type: "success" },
  help: {
    out: "Buyruqlar: git init, git status, git add ., git commit -m 'xabar', git push, git log, git branch, git --version",
    type: "out",
  },
  clear: { out: "__CLEAR__", type: "" },
};

const DRAG_ITEMS = [
  { id: 1, label: "Lokal versiya boshqaruvi", target: "git" },
  { id: 2, label: "GitHub.com sayti", target: "github" },
  { id: 3, label: "git init buyruği", target: "git" },
  { id: 4, label: "Pull Request", target: "github" },
  { id: 5, label: "Offline ishlaydi", target: "git" },
  { id: 6, label: "Hamkorlik platformasi", target: "github" },
  { id: 7, label: "git commit", target: "git" },
  { id: 8, label: "Issues va Projects", target: "github" },
];

export default function App() {
  const [stars, setStars] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [celebration, setCelebration] = useState([]);
  const [termLines, setTermLines] = useState([
    { text: "Xush kelibsiz! GIT terminal simulatori", type: "success" },
    { text: "'help' yozing buyruqlar ro'yxatini ko'rish uchun", type: "out" },
  ]);
  const [termInput, setTermInput] = useState("");
  const [copied, setCopied] = useState(null);
  const [dragItems, setDragItems] = useState(DRAG_ITEMS);
  const [gitZone, setGitZone] = useState([]);
  const [githubZone, setGithubZone] = useState([]);
  const [dragChecked, setDragChecked] = useState(false);
  const [dragOver, setDragOver] = useState(null);
  const [dragging, setDragging] = useState(null);
  const termRef = useRef(null);

  const progress = Math.round(
    (score / QUIZ_QUESTIONS.length) * 40 + (stars / 20) * 60,
  );

  const addStar = (n = 1) => {
    setStars((s) => s + n);
    spawnConfetti();
  };

  const spawnConfetti = () => {
    const emojis = ["⭐", "🎉", "🎊", "✨", "🏆", "🌟"];
    const items = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      left: Math.random() * 90 + "%",
      top: Math.random() * 30 + "%",
      delay: Math.random() * 0.5 + "s",
    }));
    setCelebration(items);
    setTimeout(() => setCelebration([]), 2500);
  };

  const handleQuizSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowFeedback(true);
    const isCorrect = idx === QUIZ_QUESTIONS[quizIdx].correct;
    setAnswers((a) => [...a, isCorrect]);
    if (isCorrect) {
      setScore((s) => s + 1);
      addStar(3);
    }
    setTimeout(() => {
      setShowFeedback(false);
      setSelected(null);
      if (quizIdx + 1 >= QUIZ_QUESTIONS.length) {
        setQuizDone(true);
      } else {
        setQuizIdx((i) => i + 1);
      }
    }, 1800);
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setScore(0);
    setSelected(null);
    setAnswers([]);
    setQuizDone(false);
    setShowFeedback(false);
  };

  const handleTermCmd = (e) => {
    if (e.key !== "Enter") return;
    const cmd = termInput.trim().toLowerCase();
    if (!cmd) return;
    const result = TERMINAL_COMMANDS[cmd] || {
      out: `'${cmd}' buyruq topilmadi. 'help' yozing.`,
      type: "error",
    };
    if (result.out === "__CLEAR__") {
      setTermLines([]);
    } else {
      setTermLines((l) => [
        ...l,
        { text: cmd, type: "cmd" },
        ...result.out.split("\n").map((t) => ({ text: t, type: result.type })),
      ]);
      if (result.type === "success") addStar(1);
    }
    setTermInput("");
    setTimeout(() => {
      if (termRef.current)
        termRef.current.scrollTop = termRef.current.scrollHeight;
    }, 100);
  };

  const copyCmd = (cmd) => {
    setCopied(cmd);
    addStar(1);
    setTimeout(() => setCopied(null), 1500);
  };

  const handleDragStart = (item) => setDragging(item);

  const handleDrop = (zone) => {
    if (!dragging) return;
    setDragItems((d) => d.filter((i) => i.id !== dragging.id));
    setGitZone((g) =>
      zone === "git" ? [...g, dragging] : g.filter((i) => i.id !== dragging.id),
    );
    setGithubZone((g) =>
      zone === "github"
        ? [...g, dragging]
        : g.filter((i) => i.id !== dragging.id),
    );
    // If dropped in wrong zone, remove and re-add to pool
    if (zone === "git" && dragging.target !== "git") {
      setTimeout(() => {
        setGitZone((g) => g.filter((i) => i.id !== dragging.id));
        setDragItems((d) => [...d, dragging]);
      }, 500);
    }
    if (zone === "github" && dragging.target !== "github") {
      setTimeout(() => {
        setGithubZone((g) => g.filter((i) => i.id !== dragging.id));
        setDragItems((d) => [...d, dragging]);
      }, 500);
    }
    setDragging(null);
    setDragOver(null);
  };

  const checkDrag = () => {
    const gitCorrect = gitZone.every((i) => i.target === "git");
    const ghCorrect = githubZone.every((i) => i.target === "github");
    const allPlaced = dragItems.length === 0;
    setDragChecked(true);
    if (gitCorrect && ghCorrect && allPlaced) addStar(5);
  };

  const floatEmojis = [
    "🌿",
    "⭐",
    "💻",
    "🐙",
    "🔀",
    "📦",
    "🚀",
    "💾",
    "🎯",
    "🌟",
  ];

  return (
    <>
      <style>{styles}</style>

      {/* Celebration */}
      {celebration.length > 0 && (
        <div className="celebration">
          {celebration.map((c) => (
            <span
              key={c.id}
              className="confetti"
              style={{ left: c.left, top: c.top, animationDelay: c.delay }}
            >
              {c.emoji}
            </span>
          ))}
        </div>
      )}

      {/* Stars */}
      <div className="stars-bar">⭐ {stars} yulduz</div>

      {/* Nav */}
      <nav>
        <div className="nav-logo">🐙 GitKids</div>
        <ul className="nav-links">
          <li>
            <a href="#nima">GIT nima?</a>
          </li>
          <li>
            <a href="#buyruqlar">Buyruqlar</a>
          </li>
          <li>
            <a href="#terminal">Terminal</a>
          </li>
          <li>
            <a href="#quiz">Quiz</a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="floating-emojis">
          {floatEmojis.map((e, i) => (
            <span
              key={i}
              className="float-em"
              style={{
                left: i * 10 + 5 + "%",
                animationDelay: i * 0.8 + "s",
                animationDuration: 7 + (i % 3) + "s",
              }}
            >
              {e}
            </span>
          ))}
        </div>
        <div className="hero-badge">🎮 O'yinlar bilan o'rgan!</div>
        <h1>
          GIT va GitHub
          <br />
          ni o'rgan!
        </h1>
        <p>
          Dasturchilar dunyo'siga qadam qo'y! GIT va GitHub'ni o'yinlar, quizlar
          va interaktiv mashqlar orqali o'rgan. 🚀
        </p>
        <div className="hero-btns">
          <button
            className="btn-primary"
            onClick={() =>
              document
                .getElementById("nima")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            🎯 Boshlash
          </button>
          <button
            className="btn-secondary"
            onClick={() =>
              document
                .getElementById("quiz")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            🧠 Quizga o'tish
          </button>
        </div>
      </section>

      {/* PROGRESS */}
      <div className="section">
        <div className="level-progress">
          <div className="level-title">
            <span>📊 Umumiy progress</span>
            <span style={{ color: "var(--yellow)" }}>
              {Math.min(progress, 100)}%
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: Math.min(progress, 100) + "%" }}
            ></div>
          </div>
        </div>
      </div>

      {/* GIT VS GITHUB */}
      <section id="nima" className="section">
        <h2 className="section-title">🤔 GIT va GitHub farqi</h2>
        <p className="section-sub">Bularni tushunish hamma narsaning asosi!</p>
        <div className="git-vs-github">
          <div className="vs-card git-card">
            <span className="icon">🔧</span>
            <h3>GIT</h3>
            <p>
              Sizning kompyuteringizda ishlaydigan <strong>vosita</strong>. Kod
              o'zgarishlarini kuzatadi va saqlaydi.
            </p>
            <ul>
              <li>Lokal kompyuterda ishlaydi</li>
              <li>Internet kerak emas</li>
              <li>Kod tarixini saqlaydi</li>
              <li>Xatolardan qaytish mumkin</li>
            </ul>
          </div>
          <div className="vs-card github-card">
            <span className="icon">🐙</span>
            <h3>GitHub</h3>
            <p>
              GIT omborlarini <strong>internetda saqlash</strong> va do'stlar
              bilan ishlash uchun platforma.
            </p>
            <ul>
              <li>Internet orqali ishlaydi</li>
              <li>Hamkorlik qilish mumkin</li>
              <li>Kodni ulashish</li>
              <li>Issues va Projects</li>
            </ul>
          </div>
        </div>

        <h2 className="section-title">🍕 Qiziqarli misolar</h2>
        <p className="section-sub">GIT'ni real hayot bilan qiyoslang!</p>
        <div className="analogy-grid">
          {[
            {
              emoji: "📷",
              title: "Rasm olish",
              desc: "Commit - loyihangizning suratini olish kabi. Har doim o'sha paytga qayta olasiz!",
            },
            {
              emoji: "🎮",
              title: "O'yin saqlash",
              desc: "Git commit - o'yinda 'Save' qilish kabi. Xato qilsang, qayta yuklaysan!",
            },
            {
              emoji: "🌳",
              title: "Daraxt shoxlari",
              desc: "Branch - daraxt shoxlari kabi. Har bir shox alohida rivojlanadi!",
            },
            {
              emoji: "🏗️",
              title: "Qurilish",
              desc: "Merge - ikki qurilishni birlashtirish kabi. Barcha qismlar yagona bo'ladi!",
            },
            {
              emoji: "📦",
              title: "Omborxona",
              desc: "Repository - loyihangizning omborxonasi. Hamma narsa tartibli!",
            },
            {
              emoji: "👥",
              title: "Jamoa ishi",
              desc: "GitHub - loyiha ustida bir vaqtda ishlash imkoniyati!",
            },
          ].map((item, i) => (
            <div key={i} className="analogy-card" onClick={() => addStar(1)}>
              <span className="emoji">{item.emoji}</span>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMMANDS */}
      <section id="buyruqlar" className="section">
        <h2 className="section-title">⌨️ Asosiy buyruqlar</h2>
        <p className="section-sub">
          Bosing va nusxa oling! Har bir bosganda yulduz olasiz ⭐
        </p>
        <div className="commands-grid">
          {COMMANDS.map((cmd, i) => (
            <div key={i} className="cmd-card">
              <div className="cmd-header">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
                <span className="cmd-title">terminal</span>
              </div>
              <div className="cmd-body">
                <div className="cmd-emoji">{cmd.emoji}</div>
                <div className="cmd-name" style={{ color: cmd.color }}>
                  {cmd.name}
                </div>
                <div className="cmd-desc">{cmd.desc}</div>
                <div
                  className="cmd-code"
                  onClick={() => copyCmd(cmd.name)}
                  style={{
                    borderColor: copied === cmd.name ? cmd.color : undefined,
                  }}
                >
                  {copied === cmd.name ? "✅ Nusxa olindi!" : `$ ${cmd.name}`}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WORKFLOW TIMELINE */}
      <section className="section">
        <h2 className="section-title">🗺️ Git'dan foydalanish yo'li</h2>
        <p className="section-sub">Qadama-qadam amal qiling!</p>
        <div className="timeline">
          {[
            {
              bg: "#F05032",
              num: "1",
              title: "🎬 Loyiha boshlash",
              desc: "Yangi papka yarating va git'ni ishga tushiring",
              code: "git init",
            },
            {
              bg: "#FFD93D",
              num: "2",
              title: "📝 Kod yozish",
              desc: "Fayllar yarating va kodni yozing",
              code: "touch index.html",
            },
            {
              bg: "#6BCB77",
              num: "3",
              title: "📸 Stage qilish",
              desc: "O'zgarishlarni saqlashga tayyorlang",
              code: "git add .",
            },
            {
              bg: "#4D96FF",
              num: "4",
              title: "💾 Commit qilish",
              desc: "O'zgarishlarni muhrlang va xabar yozing",
              code: 'git commit -m "birinchi commit"',
            },
            {
              bg: "#C77DFF",
              num: "5",
              title: "☁️ GitHub'ga yuborish",
              desc: "Kodingizni internetga joylang",
              code: "git push origin main",
            },
            {
              bg: "#FF6B9D",
              num: "6",
              title: "🔄 Qaytarib olish",
              desc: "Do'stlaringizning o'zgarishlarini oling",
              code: "git pull",
            },
          ].map((step, i) => (
            <div
              key={i}
              className="timeline-item"
              style={{ animationDelay: i * 0.1 + "s" }}
            >
              <div className="timeline-dot" style={{ background: step.bg }}>
                {step.num}
              </div>
              <h4>{step.title}</h4>
              <p>
                {step.desc} — <code>{step.code}</code>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TERMINAL */}
      <section id="terminal" className="section">
        <h2 className="section-title">💻 Terminal simulatori</h2>
        <p className="section-sub">
          Haqiqiy git buyruqlarini sinab ko'ring! Har to'g'ri buyruq = 1 yulduz
          ⭐
        </p>
        <div className="terminal">
          <div className="term-header">
            <span className="dot dot-red"></span>
            <span className="dot dot-yellow"></span>
            <span className="dot dot-green"></span>
            <span
              style={{
                color: "#8b949e",
                fontSize: "0.85rem",
                marginLeft: "0.5rem",
              }}
            >
              my-project — bash
            </span>
          </div>
          <div className="term-body" ref={termRef}>
            {termLines.map((line, i) => (
              <div key={i} className={`term-line term-${line.type}`}>
                {line.type === "cmd" && <span className="term-prompt">$ </span>}
                {line.text}
              </div>
            ))}
          </div>
          <div className="term-input-row">
            <span className="term-prompt">$</span>
            <input
              className="term-input"
              value={termInput}
              onChange={(e) => setTermInput(e.target.value)}
              onKeyDown={handleTermCmd}
              placeholder="git buyrug'ini yozing va Enter bosing..."
            />
          </div>
        </div>
      </section>

      {/* DRAG GAME */}
      <section className="section">
        <h2 className="section-title">🎮 Saralash o'yini</h2>
        <p className="section-sub">
          GIT va GitHub'ga tegishli narsalarni to'g'ri joyiga tashlang!
        </p>
        <div className="drag-container">
          <div className="drag-title">📦 Saralash kerak:</div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              minHeight: "50px",
              padding: "0.5rem 0",
            }}
          >
            {dragItems.map((item) => (
              <button
                key={item.id}
                className="drag-chip"
                draggable
                onDragStart={() => handleDragStart(item)}
              >
                {item.label}
              </button>
            ))}
            {dragItems.length === 0 && (
              <span style={{ color: "#8b949e" }}>✅ Hammasi saralandi!</span>
            )}
          </div>
          <div className="drag-zones">
            <div
              className={`drop-zone${dragOver === "git" ? " over" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver("git");
              }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => handleDrop("git")}
            >
              <h4 style={{ color: "var(--git)" }}>🔧 GIT</h4>
              <div className="drag-items">
                {gitZone.map((item) => (
                  <span
                    key={item.id}
                    className={`drag-chip${dragChecked ? (item.target === "git" ? " chip-correct" : " chip-wrong") : ""}`}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
            <div
              className={`drop-zone${dragOver === "github" ? " over" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver("github");
              }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => handleDrop("github")}
            >
              <h4 style={{ color: "var(--blue)" }}>🐙 GitHub</h4>
              <div className="drag-items">
                {githubZone.map((item) => (
                  <span
                    key={item.id}
                    className={`drag-chip${dragChecked ? (item.target === "github" ? " chip-correct" : " chip-wrong") : ""}`}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <button className="btn-primary" onClick={checkDrag}>
            ✅ Tekshirish (+5 yulduz to'g'ri bo'lsa!)
          </button>
          {dragChecked && (
            <div
              style={{
                marginTop: "1rem",
                padding: "1rem",
                background: "rgba(107,203,119,0.1)",
                borderRadius: "12px",
                color: "var(--green)",
                fontWeight: 700,
              }}
            >
              {dragItems.length === 0 &&
              gitZone.every((i) => i.target === "git") &&
              githubZone.every((i) => i.target === "github")
                ? "🎉 Zo'r! Hammasi to'g'ri! +5 yulduz oldingiz!"
                : "💡 Ba'zilar noto'g'ri joy! Qayta urinib ko'ring."}
            </div>
          )}
        </div>
      </section>

      {/* QUIZ */}
      <section id="quiz" className="section">
        <h2 className="section-title">🧠 Bilim testi</h2>
        <p className="section-sub">Har to'g'ri javob = 3 yulduz! 🌟</p>
        <div className="quiz-container">
          {!quizDone ? (
            <>
              <div className="quiz-progress">
                {QUIZ_QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`progress-dot${i < quizIdx ? " done" : i === quizIdx ? " active" : ""}`}
                  ></div>
                ))}
              </div>
              <div>
                <span className="quiz-emoji">
                  {QUIZ_QUESTIONS[quizIdx].emoji}
                </span>
                <div className="quiz-q">
                  {quizIdx + 1}. {QUIZ_QUESTIONS[quizIdx].q}
                </div>
                <div className="quiz-options">
                  {QUIZ_QUESTIONS[quizIdx].options.map((opt, i) => (
                    <button
                      key={i}
                      className={`quiz-opt${selected === i ? (i === QUIZ_QUESTIONS[quizIdx].correct ? " correct" : " wrong") : ""}`}
                      onClick={() => handleQuizSelect(i)}
                      disabled={selected !== null}
                    >
                      {["A", "B", "C", "D"][i]}. {opt}
                    </button>
                  ))}
                </div>
                {showFeedback && (
                  <div
                    className={`quiz-feedback ${selected === QUIZ_QUESTIONS[quizIdx].correct ? "feedback-correct" : "feedback-wrong"}`}
                  >
                    {selected === QUIZ_QUESTIONS[quizIdx].correct
                      ? "🎉 To'g'ri! " + QUIZ_QUESTIONS[quizIdx].explanation
                      : "❌ Noto'g'ri! " + QUIZ_QUESTIONS[quizIdx].explanation}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="score-display">
              <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>
                {score >= 5 ? "🏆" : score >= 3 ? "🌟" : "💪"}
              </div>
              <div className="score-big">
                {score}/{QUIZ_QUESTIONS.length}
              </div>
              <div
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  margin: "1rem 0",
                  color: score >= 5 ? "var(--green)" : "var(--yellow)",
                }}
              >
                {score >= 5
                  ? "Ustoz darajasida! 🎓"
                  : score >= 3
                    ? "Yaxshi ish! 👍"
                    : "Davom eting! 💪"}
              </div>
              <p style={{ color: "#8b949e", marginBottom: "1.5rem" }}>
                {score} ta to'g'ri javob — {score * 3} yulduz qo'shildi!
              </p>
              <button className="btn-primary" onClick={resetQuiz}>
                🔄 Qayta o'ynash
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">🐙 GitKids</div>
        <p>GIT va GitHub'ni o'rganish — kelajak dasturchilar uchun!</p>
        <p style={{ marginTop: "0.5rem", fontSize: "0.85rem" }}>
          Jami yulduzlar: ⭐ {stars} • Quizda: {score}/{QUIZ_QUESTIONS.length}
        </p>
      </footer>
    </>
  );
}
