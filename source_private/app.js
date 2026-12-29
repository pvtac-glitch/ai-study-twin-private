// =========================================================================
// AI STUDY TWIN — LOGIC ỨNG DỤNG (TÁCH RIÊNG KHỎI DỮ LIỆU)
// Hỗ trợ 2 chế độ: Bản Thường (Free, không chấm AI Nói/Viết) & Bản Cao (BYOK Gemini API)
// =========================================================================

const SKILL_META = {
  listen_speak: { label: 'Nghe – Nói', p1: 'Nghe (3 bài: 2 MCQ + IELTS P1)', p2: 'Nói (Part 1 + Part 2)' },
  read_write: { label: 'Đọc – Viết', p1: 'Đọc (3 bài: 2 đọc hiểu + TOEIC)', p2: 'Viết (6 câu + 1 đoạn văn)' },
  vocab_grammar: { label: 'Từ vựng – Ngữ pháp', p1: 'Từ vựng (15 từ + 2 bài + Cloze)', p2: 'Ngữ pháp (3 dạng × 8 câu)' }
};

const GROUP_META = {
  knowledge: { label: 'Kiến thức nền', defaultTopic: 'Daily Routines' },
  situation: { label: 'Tình huống giao tiếp', defaultTopic: 'Workplace (Công sở)' }
};

const STORAGE_KEY = 'ai_study_twin_v4';
const MODE_KEY = 'ai_study_twin_mode';
const API_KEY_STORAGE = 'ai_study_twin_gemini_key';
const MODEL_STORAGE = 'ai_study_twin_gemini_model';

// Hợp nhất dữ liệu từ các file data/*.js
const TOPIC_CONTEXT = Object.assign({}, window.TOPICS_KNOWLEDGE || {}, window.TOPICS_SITUATIONS || {});
const TOPIC_QA_BANK = window.TOPIC_QA_BANK || {};
const TOPIC_GRAMMAR_BANK = window.TOPIC_GRAMMAR_BANK || {};
const TOPIC_V4_EXPANSION = window.TOPIC_V4_EXPANSION || {};

let appState = {
  selectedSkill: 'listen_speak',
  selectedGroup: 'knowledge',
  selectedTopic: 'Daily Routines',
  mode: 'standard', // 'standard' | 'pro'
  apiKey: '',
  aiModel: 'gemini-2.5-flash',
  savedLessons: [],
  currentLesson: null,
  currentPart: 1,
  part1Score: 0,
  part2Score: null, // null = Bản Thường tự luyện phần Nói/Viết
  part1Answers: {},
  timerSeconds: 3600,
  timerInterval: null
};

// =========================================================================
// TIỆN ÍCH CHUNG & LƯU TRỮ
// =========================================================================
function loadStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('ai_study_twin_v3');
    if (raw) {
      const data = JSON.parse(raw);
      if (Array.isArray(data.savedLessons)) appState.savedLessons = data.savedLessons;
    }
    const savedKey = localStorage.getItem(API_KEY_STORAGE) || '';
    const savedModel = localStorage.getItem(MODEL_STORAGE) || 'gemini-2.5-flash';
    const savedMode = localStorage.getItem(MODE_KEY) || (savedKey ? 'pro' : 'standard');
    appState.apiKey = savedKey;
    appState.aiModel = savedModel;
    appState.mode = savedMode === 'pro' && savedKey ? 'pro' : 'standard';
  } catch (e) {}
}

function saveStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ savedLessons: appState.savedLessons }));
  } catch (e) {}
}

function saveModeSettings() {
  try {
    localStorage.setItem(MODE_KEY, appState.mode);
    localStorage.setItem(API_KEY_STORAGE, appState.apiKey);
    localStorage.setItem(MODEL_STORAGE, appState.aiModel);
  } catch (e) {}
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('translate-y-4', 'opacity-0');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('translate-y-4', 'opacity-0'), 3000);
}

function speakText(text, rate = 1) {
  if (!('speechSynthesis' in window)) {
    showToast('Trình duyệt không hỗ trợ đọc âm thanh.');
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate;
  window.speechSynthesis.speak(u);
}

function isProActive() {
  return appState.mode === 'pro' && Boolean(appState.apiKey && appState.apiKey.trim().length > 10);
}

function updateModeUI() {
  const pro = isProActive();
  const headerBtn = document.getElementById('btn-open-mode');
  const headerLabel = document.getElementById('header-mode-label');
  const bannerPill = document.getElementById('banner-mode-pill');
  const cardStd = document.getElementById('card-mode-standard');
  const cardPro = document.getElementById('card-mode-pro');
  const badgeStd = document.getElementById('badge-mode-standard');
  const badgePro = document.getElementById('badge-mode-pro');

  if (pro) {
    headerBtn.className = 'px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border border-violet-300 bg-violet-50 text-violet-700 hover:bg-violet-100 transition flex items-center gap-1.5';
    headerLabel.textContent = 'Bản Cao (AI)';
    bannerPill.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/30 text-emerald-50 text-xs font-semibold';
    bannerPill.textContent = 'Chế độ: Bản Cao (đã kết nối Gemini AI)';
    cardStd.className = 'text-left p-4 rounded-2xl border-2 border-slate-200 hover:border-indigo-300 bg-white shadow-sm transition flex items-start gap-3';
    cardPro.className = 'text-left p-4 rounded-2xl border-2 border-violet-600 bg-violet-50/40 shadow-sm transition flex items-start gap-3';
    badgeStd.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600';
    badgeStd.textContent = 'Chuyển đổi';
    badgePro.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-600 text-white';
    badgePro.textContent = 'Đang dùng';
  } else {
    headerBtn.className = 'px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition flex items-center gap-1.5';
    headerLabel.textContent = 'Bản Thường';
    bannerPill.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/25 text-amber-100 text-xs font-semibold';
    bannerPill.textContent = 'Chế độ: Bản Thường (không chấm AI Nói/Viết)';
    cardStd.className = 'text-left p-4 rounded-2xl border-2 border-indigo-600 bg-indigo-50/30 shadow-sm transition flex items-start gap-3';
    cardPro.className = 'text-left p-4 rounded-2xl border-2 border-slate-200 hover:border-violet-400 bg-white shadow-sm transition flex items-start gap-3';
    badgeStd.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white';
    badgeStd.textContent = 'Đang dùng';
    badgePro.className = 'text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600';
    badgePro.textContent = appState.apiKey ? 'Đã lưu key' : 'Chưa kích hoạt';
  }
}

// =========================================================================
// GỌI GEMINI API TRỰC TIẾP TỪ TRÌNH DUYỆT (CHẾ ĐỘ BẢN CAO — BYOK)
// =========================================================================
async function callGeminiJSON(promptText) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(appState.aiModel)}:generateContent?key=${encodeURIComponent(appState.apiKey.trim())}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        temperature: 0.3,
        responseMimeType: 'application/json'
      }
    })
  });

  if (!res.ok) {
    let errMsg = `HTTP ${res.status}`;
    try {
      const errData = await res.json();
      if (errData && errData.error && errData.error.message) errMsg = errData.error.message;
    } catch (_) {}
    throw new Error(errMsg);
  }

  const data = await res.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  if (!rawText) throw new Error('AI không trả về nội dung.');

  const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  return JSON.parse(cleaned);
}

async function gradeSpeakingOrWritingWithAI(skillType, topic, promptTask, learnerText, sampleText) {
  const isSpeaking = skillType === 'speaking';
  const taskName = isSpeaking ? 'Speaking (bài nói tiếng Anh)' : 'Writing (bài viết tiếng Anh)';
  const aiPrompt = `Bạn là giáo viên tiếng Anh thân thiện, chấm bài cho người học Việt Nam ở trình độ A2–B2.
Hãy chấm bài ${taskName} sau đây về chủ đề "${topic}".

Đề bài: ${promptTask}
Bài làm của học viên:
"""
${learnerText}
"""

Câu/bài mẫu tham khảo: "${sampleText}"

Trả về DUY NHẤT một đối tượng JSON đúng schema sau (tất cả nhận xét bằng tiếng Việt dễ hiểu, riêng improvedVersion bằng tiếng Anh tự nhiên):
{
  "score": <số nguyên hoặc thập phân 1 chữ số từ 0 đến 10>,
  "criteria": [
    { "name": "${isSpeaking ? 'Mức độ hoàn thành & Trôi chảy' : 'Nội dung & Mạch lạc'}", "point": "<x/10>", "note": "<nhận xét 1 câu>" },
    { "name": "Từ vựng", "point": "<x/10>", "note": "<nhận xét 1 câu>" },
    { "name": "Ngữ pháp", "point": "<x/10>", "note": "<nhận xét 1 câu>" }
  ],
  "strengths": "<1–2 điểm làm tốt>",
  "improvements": "<tóm tắt ngắn hướng cải thiện chung>",
  "errors": [
    {
      "original": "<chép CHÍNH XÁC cụm từ/từ sai xuất hiện trong bài làm của học viên>",
      "suggestion": "<cách sửa đúng hoặc tự nhiên hơn>",
      "type": "<chọn đúng 1 trong 5 nhãn: Ngữ pháp | Từ vựng | Chính tả | Dấu câu | Diễn đạt>",
      "explanation": "<giải thích ngắn gọn bằng tiếng Việt vì sao sai và quy tắc áp dụng>"
    }
  ],
  "improvedVersion": "<phiên bản nâng cấp tự nhiên, giữ nguyên ý chính của học viên>"
}
Lưu ý quan trọng: Nếu có lỗi, liệt kê tối đa 10 lỗi quan trọng nhất và trường "original" BẮT BUỘC phải khớp chính xác chuỗi ký tự trong bài làm gốc để hệ thống tô sáng trực tiếp. Nếu bài không có lỗi nào đáng kể, trả về "errors": [].`;
  return await callGeminiJSON(aiPrompt);
}

// =========================================================================
// TẠO BÀI HỌC TỪ NGÂN HÀNG DỮ LIỆU ĐÃ TÁCH
// =========================================================================
function rotateOptions(item, seed) {
  const opts = [...item.options];
  const correctText = opts[item.ans];
  const shift = seed % opts.length;
  for (let s = 0; s < shift; s++) opts.unshift(opts.pop());
  return { ...item, options: opts, ans: opts.indexOf(correctText) };
}

function buildMultiPassageSet(topic, ctx, variantNum, mode) {
  const exp = TOPIC_V4_EXPANSION[topic] || {};
  const p1Title = mode === 'listen'
    ? `${ctx.ls1Title} (Bài 1)`
    : `${ctx.rw1Title} (Bài 1)`;
  const p2Title = mode === 'listen'
    ? `${ctx.ls2Title} (Bài 2)`
    : `${ctx.rw2Title} (Bài 2)`;

  const bank = TOPIC_QA_BANK[topic];
  const raw1 = bank ? (mode === 'listen' ? bank.listen1 : bank.read1) : [];
  const raw2 = bank ? (mode === 'listen' ? bank.listen2 : bank.read2) : [];

  const text1 = mode === 'listen' ? ctx.ls1Script : ctx.rw1Passage;
  const text2 = mode === 'listen' ? ctx.ls2Script : ctx.rw2Passage;
  const rot = (variantNum + (mode === 'listen' ? 0 : 1)) % 4;

  const passages = [
    {
      id: `${mode}_p1`,
      type: 'mcq',
      label: 'Bài 1 (5 câu)',
      title: p1Title,
      instruction: mode === 'listen'
        ? `Nghe Bài 1 về "${topic}" và chọn đáp án đúng theo chi tiết nghe được.`
        : `Đọc Bài 1 về "${topic}" và chọn đáp án đúng theo thông tin trong đoạn văn.`,
      text: text1,
      questions: raw1.map((item, idx) =>
        rotateOptions({ q: item.q, options: item.options, ans: item.ans, exp: `Dẫn chứng trong bài: "${item.kw}".` }, idx + rot)
      )
    },
    {
      id: `${mode}_p2`,
      type: 'mcq',
      label: 'Bài 2 (5 câu)',
      title: p2Title,
      instruction: mode === 'listen'
        ? `Nghe Bài 2 về "${topic}" và chọn đáp án đúng theo chi tiết nghe được.`
        : `Đọc Bài 2 về "${topic}" và chọn đáp án đúng theo thông tin trong đoạn văn.`,
      text: text2,
      questions: raw2.map((item, idx) =>
        rotateOptions({ q: item.q, options: item.options, ans: item.ans, exp: `Dẫn chứng trong bài: "${item.kw}".` }, idx + rot + 2)
      )
    }
  ];

  if (mode === 'listen' && exp.listen3) {
    passages.push({
      id: 'listen_p3',
      type: 'ielts_form',
      label: 'Bài 3 • IELTS Part 1 (5 chỗ trống)',
      title: exp.listen3.title,
      instruction: exp.listen3.instruction,
      text: exp.listen3.script,
      formTitle: exp.listen3.formTitle,
      fields: exp.listen3.fields
    });
  } else if (mode === 'read' && exp.read3) {
    passages.push({
      id: 'read_p3',
      type: 'toeic_notice',
      label: 'Bài 3 • TOEIC Notice/Ad (4 câu)',
      title: exp.read3.title,
      instruction: 'Đọc mẫu thông báo/quảng cáo/chỉ dẫn ngắn dưới đây và chọn đáp án chính xác nhất.',
      docType: exp.read3.docType,
      docHeader: exp.read3.docHeader,
      docBody: exp.read3.docBody,
      docFooter: exp.read3.docFooter,
      questions: exp.read3.questions.map((item, idx) =>
        rotateOptions({ q: item.q, options: item.options, ans: item.ans, exp: `Dẫn chứng trong thông báo: "${item.kw}".` }, idx + rot + 1)
      )
    });
  }

  return { passages };
}

function buildThreeGrammarSets(topic, ctx, variantNum) {
  const gBank = TOPIC_GRAMMAR_BANK[topic] || {};
  const exp = TOPIC_V4_EXPANSION[topic] || {};
  const s1 = (gBank.set1 || []).slice(0, 8);
  const s2 = (gBank.set2 || []).slice(0, 8);
  const errItems = (exp.errorId || []).slice(0, 8);

  return {
    sets: [
      {
        id: 'gram_mcq',
        type: 'mcq',
        label: 'Dạng 1 • Trắc nghiệm (8 câu)',
        ruleTitle: ctx.grammar1Title || 'Ngữ pháp trọng tâm 1',
        ruleDesc: ctx.grammar1Desc || 'Chọn đáp án đúng nhất để hoàn thành mỗi câu.',
        questions: s1.map((item, idx) =>
          rotateOptions({ q: `Câu ${idx + 1}: ${item.q}`, options: item.options, ans: item.ans, exp: item.exp }, idx + variantNum)
        )
      },
      {
        id: 'gram_fill',
        type: 'fill',
        label: 'Dạng 2 • Điền từ vào chỗ trống (8 câu)',
        ruleTitle: ctx.grammar2Title || 'Ngữ pháp trọng tâm 2',
        ruleDesc: (ctx.grammar2Desc ? ctx.grammar2Desc + ' — ' : '') + 'Gõ đáp án đúng hoặc bấm chọn gợi ý bên dưới mỗi câu.',
        questions: s2.map((item, idx) => {
          const correctText = item.options[item.ans];
          const rotated = rotateOptions({ q: item.q, options: item.options, ans: item.ans, exp: item.exp }, idx + variantNum + 1);
          return {
            q: `Câu ${idx + 1}: ${rotated.q}`,
            hintOptions: rotated.options,
            answerText: correctText,
            exp: item.exp
          };
        })
      },
      {
        id: 'gram_err',
        type: 'mcq',
        label: 'Dạng 3 • Tìm lỗi sai (8 câu)',
        ruleTitle: 'Error Identification (Xác định phần sai A/B/C/D)',
        ruleDesc: 'Chọn phần gạch chân/đánh dấu (A, B, C hoặc D) chứa lỗi ngữ pháp hoặc dùng từ chưa chính xác.',
        questions: errItems.map((item, idx) => ({
          q: `Câu ${idx + 1}: ${item.sentence}`,
          options: item.options,
          ans: item.ans,
          exp: `Sửa lại: "${item.fix}". ${item.exp}`
        }))
      }
    ]
  };
}

function getTopicContext(topic) {
  return TOPIC_CONTEXT[topic] || TOPIC_CONTEXT['Daily Routines'];
}

function generateLessonForSelection(skillPair, topic, variantNum) {
  const ctx = getTopicContext(topic);
  const exp = TOPIC_V4_EXPANSION[topic] || {};
  const groupKey = ctx.group || 'knowledge';
  const variantId = `${skillPair}_${topic.toLowerCase().replace(/[^a-z0-9]+/g, '_')}_v${variantNum}`;

  if (skillPair === 'listen_speak') {
    const speakData = exp.speak || {};
    return {
      variantId,
      group: groupKey,
      title: `${topic} — Nghe (3 bài) & Nói (Part 1 + 2) (Lượt #${variantNum})`,
      part1: buildMultiPassageSet(topic, ctx, variantNum, 'listen'),
      part2: {
        prompt: groupKey === 'situation'
          ? `Nhập vai giao tiếp & trả lời phỏng vấn trong tình huống "${topic}" (${ctx.vnHint}).`
          : `Luyện nói 2 phần (Part 1 & Part 2) về chủ đề "${topic}" (${ctx.vnHint}).`,
        keywords: ctx.speakKw || [],
        sample: ctx.speakSample || '',
        part1Topics: speakData.part1 || [],
        part2Cue: speakData.part2 || null
      }
    };
  }

  if (skillPair === 'read_write') {
    return {
      variantId,
      group: groupKey,
      title: `${topic} — Đọc (3 bài) & Viết (6 câu + Đoạn văn) (Lượt #${variantNum})`,
      part1: buildMultiPassageSet(topic, ctx, variantNum, 'read'),
      part2: {
        prompt: groupKey === 'situation'
          ? `Viết tin nhắn / email / ghi chú thực tế (60–100 từ) cho tình huống "${topic}" (${ctx.vnHint}).`
          : `Viết một đoạn văn (80–120 từ) bằng tiếng Anh về chủ đề "${topic}" (${ctx.vnHint}).`,
        rubricHints: ctx.writeHints || [],
        sample: ctx.writeSample || '',
        sentenceBuilding: exp.sentenceBuilding || []
      }
    };
  }

  const baseWords = (ctx.vocab || []).slice(0, 10);
  const extraWords = (exp.extraVocab || []).slice(0, 5);
  const words = baseWords.concat(extraWords);

  const makeVocabQuizItem = (w, idx) => {
    const maskedSentence = maskVocabInContext(w.example, w.word);
    return rotateOptions({
      q: maskedSentence,
      meaningHint: w.meaning,
      options: [
        w.word,
        words[(idx + 1) % words.length].word,
        words[(idx + 3) % words.length].word,
        words[(idx + 6) % words.length].word
      ],
      ans: 0,
      exp: `"${w.word}" (${w.ipa}) — ${w.meaning}. Câu hoàn chỉnh: "${w.example}"`
    }, idx + variantNum);
  };

  return {
    variantId,
    group: groupKey,
    title: `${topic} — 15 Từ vựng (2 bài + Cloze) & Ngữ pháp (24 câu) (Lượt #${variantNum})`,
    part1: {
      words,
      quizSet1: words.slice(0, 8).map((w, i) => makeVocabQuizItem(w, i)),
      quizSet2: words.slice(8, 15).map((w, i) => makeVocabQuizItem(w, i + 8)),
      cloze: exp.cloze || null
    },
    part2: buildThreeGrammarSets(topic, ctx, variantNum)
  };
}

// =========================================================================
// ĐIỀU HƯỚNG, TIMER & CHỌN CHỦ ĐỀ
// =========================================================================
function renderTopicPills() {
  const kWrap = document.getElementById('topic-pills-knowledge');
  const sWrap = document.getElementById('topic-pills-situation');
  kWrap.innerHTML = '';
  sWrap.innerHTML = '';

  const buildBtn = (topicName, groupKey) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.topic = topicName;
    btn.dataset.group = groupKey;
    btn.textContent = topicName;
    btn.className = topicName === appState.selectedTopic
      ? 'topic-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white transition'
      : 'topic-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
    btn.addEventListener('click', () => {
      appState.selectedTopic = topicName;
      appState.selectedGroup = groupKey;
      document.querySelectorAll('.topic-btn').forEach(b => {
        b.className = b === btn
          ? 'topic-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white transition'
          : 'topic-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
      });
      updateHeaderBadges();
    });
    return btn;
  };

  Object.keys(window.TOPICS_KNOWLEDGE || {}).forEach(k => kWrap.appendChild(buildBtn(k, 'knowledge')));
  Object.keys(window.TOPICS_SITUATIONS || {}).forEach(s => sWrap.appendChild(buildBtn(s, 'situation')));
}

function showView(viewId) {
  ['view-setup', 'view-generating', 'view-lesson', 'view-summary', 'view-library'].forEach(id => {
    document.getElementById(id).classList.toggle('hidden', id !== viewId);
  });
  const timerPill = document.getElementById('header-timer-pill');
  if (viewId === 'view-lesson') {
    timerPill.classList.remove('hidden');
    timerPill.classList.add('flex');
  } else {
    timerPill.classList.add('hidden');
    timerPill.classList.remove('flex');
  }
}

function goHome() {
  clearInterval(appState.timerInterval);
  window.speechSynthesis && window.speechSynthesis.cancel();
  const modalMode = document.getElementById('modal-mode');
  const modalQr = document.getElementById('modal-qr');
  if (modalMode) modalMode.classList.add('hidden');
  if (modalQr) modalQr.classList.add('hidden');
  showView('view-setup');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startTimer() {
  clearInterval(appState.timerInterval);
  appState.timerSeconds = 3600;
  updateTimerDisplay();
  appState.timerInterval = setInterval(() => {
    if (appState.timerSeconds > 0) {
      appState.timerSeconds -= 1;
      updateTimerDisplay();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = String(Math.floor(appState.timerSeconds / 60)).padStart(2, '0');
  const s = String(appState.timerSeconds % 60).padStart(2, '0');
  document.getElementById('header-timer-text').textContent = `${m}:${s}`;
}

function updateHeaderBadges() {
  document.getElementById('saved-count-badge').textContent = appState.savedLessons.length;
  document.getElementById('stat-completed-sessions').textContent = appState.savedLessons.filter(l => l.completed).length;

  const ctx = getTopicContext(appState.selectedTopic);
  const isSit = (ctx.group || appState.selectedGroup) === 'situation';
  const badgeEl = document.getElementById('preview-group-badge');
  badgeEl.textContent = isSit ? 'Tình huống giao tiếp' : 'Kiến thức nền';
  badgeEl.className = isSit
    ? 'px-2 py-0.5 rounded-md bg-violet-100 text-violet-700 font-bold shrink-0'
    : 'px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 font-bold shrink-0';
  document.getElementById('preview-context-text').textContent = `Trọng tâm thực hành: ${ctx.vnHint}`;

  const usedCount = appState.savedLessons.filter(
    l => l.skillPair === appState.selectedSkill && l.topic === appState.selectedTopic
  ).length;
  document.getElementById('anti-dup-status').textContent = usedCount === 0
    ? `Chưa lưu lượt nào cho "${appState.selectedTopic}". Sẽ mở lượt học #1.`
    : `Đã lưu ${usedCount} lượt cho "${appState.selectedTopic}". Sẽ tạo lượt mới #${usedCount + 1}.`;
}

function switchTopicGroup(groupKey) {
  appState.selectedGroup = groupKey;
  const isKnowledge = groupKey === 'knowledge';
  document.getElementById('panel-group-knowledge').classList.toggle('hidden', !isKnowledge);
  document.getElementById('panel-group-situation').classList.toggle('hidden', isKnowledge);

  document.getElementById('tab-group-knowledge').className = isKnowledge
    ? 'group-tab px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white text-indigo-700 shadow-sm transition flex items-center gap-1.5'
    : 'group-tab px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5';
  document.getElementById('tab-group-situation').className = !isKnowledge
    ? 'group-tab px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-white text-violet-700 shadow-sm transition flex items-center gap-1.5'
    : 'group-tab px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5';

  const currentCtx = TOPIC_CONTEXT[appState.selectedTopic];
  if (!currentCtx || currentCtx.group !== groupKey) {
    appState.selectedTopic = GROUP_META[groupKey].defaultTopic;
  }

  document.querySelectorAll('.topic-btn').forEach(b => {
    b.className = b.dataset.topic === appState.selectedTopic
      ? 'topic-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white transition'
      : 'topic-btn px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
  });
  updateHeaderBadges();
}

function generateNonDuplicateLesson(skillPair, topic) {
  const existingCount = appState.savedLessons.filter(l => l.skillPair === skillPair && l.topic === topic).length;
  const variantNum = existingCount + 1;
  const candidate = generateLessonForSelection(skillPair, topic, variantNum);

  const lessonObj = {
    uid: 'lesson_' + Date.now(),
    variantId: candidate.variantId,
    group: candidate.group || 'knowledge',
    skillPair,
    topic,
    title: candidate.title,
    part1: candidate.part1,
    part2: candidate.part2,
    createdAt: new Date().toLocaleString('vi-VN'),
    completed: false,
    score1: null,
    score2: null
  };

  appState.savedLessons.unshift(lessonObj);
  saveStorage();
  updateHeaderBadges();
  return lessonObj;
}

function startLesson(lessonObj) {
  appState.currentLesson = lessonObj;
  appState.currentPart = 1;
  appState.part1Score = 0;
  appState.part2Score = null;
  appState.part1Answers = {};

  const meta = SKILL_META[lessonObj.skillPair];
  const grpKey = lessonObj.group || (TOPIC_CONTEXT[lessonObj.topic] && TOPIC_CONTEXT[lessonObj.topic].group) || 'knowledge';
  const grpBadge = document.getElementById('lesson-badge-group');
  grpBadge.textContent = GROUP_META[grpKey].label;
  grpBadge.className = grpKey === 'situation'
    ? 'px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700 text-xs font-bold'
    : 'px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 text-xs font-bold';

  document.getElementById('lesson-badge-skill').textContent = meta.label;
  document.getElementById('lesson-badge-topic').textContent = lessonObj.topic;
  document.getElementById('lesson-badge-variant').textContent = `ID: ${lessonObj.variantId}`;
  document.getElementById('lesson-title').textContent = lessonObj.title;
  document.getElementById('step-name-1').textContent = meta.p1.split(' ')[0];
  document.getElementById('step-name-2').textContent = meta.p2.split(' ')[0];

  startTimer();
  showView('view-lesson');
  renderCurrentPart();
}

function updateStepperUI() {
  const p1 = document.getElementById('step-pill-1');
  const p2 = document.getElementById('step-pill-2');
  const backLabel = document.getElementById('btn-lesson-back-label');
  if (appState.currentPart === 1) {
    p1.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white flex items-center gap-1.5 cursor-pointer transition';
    p2.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-500 flex items-center gap-1.5';
    if (backLabel) backLabel.textContent = 'Về Home';
  } else {
    p1.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-100 hover:bg-emerald-200 text-emerald-700 flex items-center gap-1.5 cursor-pointer transition';
    p2.className = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white flex items-center gap-1.5';
    if (backLabel) backLabel.textContent = 'Về Phần 1';
  }
}

// =========================================================================
// HIỂN THỊ BÀI HỌC PHẦN 1 & PHẦN 2
// =========================================================================
function renderCurrentPart() {
  updateStepperUI();
  const container = document.getElementById('lesson-stage-container');
  const lesson = appState.currentLesson;

  if (appState.currentPart === 1) {
    if (lesson.skillPair === 'listen_speak') renderMultiPassagePart1(container, lesson.part1, 'listen');
    else if (lesson.skillPair === 'read_write') renderMultiPassagePart1(container, lesson.part1, 'read');
    else renderVocabPart1(container, lesson.part1);
  } else {
    if (lesson.skillPair === 'listen_speak') renderSpeakingPart2(container, lesson.part2);
    else if (lesson.skillPair === 'read_write') renderWritingPart2(container, lesson.part2);
    else renderGrammarPart2(container, lesson.part2);
  }
  if (window.lucide) lucide.createIcons();
}

function renderMultiPassagePart1(container, part1Data, mode) {
  const isListen = mode === 'listen';
  const accentColor = isListen ? 'text-indigo-600' : 'text-emerald-600';
  const skillLabel = isListen
    ? 'Phần 1 • Kỹ năng Nghe (3 bài: 2 trắc nghiệm + 1 IELTS Part 1)'
    : 'Phần 1 • Kỹ năng Đọc (3 bài: 2 đọc hiểu + 1 TOEIC Notice/Ad)';

  const totalItems = part1Data.passages.reduce((acc, p) => {
    return acc + (p.type === 'ielts_form' ? (p.fields || []).length : (p.questions || []).length);
  }, 0);

  container.innerHTML = `
    <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider ${accentColor}">${skillLabel}</span>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 mt-0.5">Hoàn thành đủ cả 3 bài (khung luyện tập ~30 phút)</h3>
        </div>
        <span class="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 self-start sm:self-auto">Tổng: ${totalItems} mục</span>
      </div>

      <div id="multi-passages-wrap" class="space-y-8"></div>
      <div id="p1-ai-feedback" class="hidden rounded-2xl p-4 bg-emerald-50 border border-emerald-200 text-sm text-emerald-900"></div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <button id="btn-grade-p1" type="button" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition">Chấm điểm Phần 1 (${totalItems} mục)</button>
        <button id="btn-go-p2" type="button" class="hidden px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold items-center gap-1.5 transition">
          <span>Chuyển sang Phần 2</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `;

  const wrap = document.getElementById('multi-passages-wrap');
  const gradables = [];

  part1Data.passages.forEach((p, pIdx) => {
    const pSection = document.createElement('div');
    pSection.className = 'p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4';

    if (isListen) {
      pSection.innerHTML = `
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${p.type === 'ielts_form' ? 'bg-violet-100 text-violet-700' : 'bg-indigo-100 text-indigo-700'}">${escapeHtml(p.label)}</span>
          <h4 class="text-base font-bold text-slate-900 mt-1">${escapeHtml(p.title)}</h4>
          <p class="text-xs text-slate-600">${escapeHtml(p.instruction)}</p>
        </div>
        <div class="bg-indigo-50/80 border border-indigo-100 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <button type="button" data-pidx="${pIdx}" class="btn-play-passage w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow transition">
              <i data-lucide="play" class="w-4 h-4 ml-0.5"></i>
            </button>
            <div>
              <p class="text-xs sm:text-sm font-bold text-slate-900">Phát băng nghe — ${escapeHtml(p.label)}</p>
              <p class="text-[11px] text-slate-500">Nghe lại hoặc mở transcript khi cần đối chiếu</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <select id="rate-p-${pIdx}" class="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2 py-1">
              <option value="0.8">0.8x Chậm</option>
              <option value="1" selected>1.0x Chuẩn</option>
              <option value="1.15">1.15x Nhanh</option>
            </select>
            <button type="button" data-target="script-p-${pIdx}" class="btn-toggle-text text-xs font-semibold px-3 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100">Xem Transcript</button>
          </div>
        </div>
        <p id="script-p-${pIdx}" class="hidden text-sm text-slate-700 bg-white p-3.5 rounded-xl border border-slate-200 leading-relaxed">${escapeHtml(p.text)}</p>
      `;
    } else if (p.type === 'toeic_notice') {
      const bodyLines = (p.docBody || []).map(l => `<p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${escapeHtml(l)}</p>`).join('');
      pSection.innerHTML = `
        <div class="space-y-3">
          <div>
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">${escapeHtml(p.label)}</span>
            <h4 class="text-base font-bold text-slate-900 mt-1">${escapeHtml(p.title)}</h4>
            <p class="text-xs text-slate-600">${escapeHtml(p.instruction)}</p>
          </div>
          <div class="rounded-2xl border-2 border-amber-200 bg-amber-50/40 overflow-hidden shadow-sm">
            <div class="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold tracking-widest uppercase text-amber-300">${escapeHtml(p.docType || 'NOTICE')}</span>
              <span class="text-xs font-bold">${escapeHtml(p.docHeader || '')}</span>
            </div>
            <div class="p-4 space-y-2 bg-white">${bodyLines}</div>
            ${p.docFooter ? `<div class="px-4 py-2 bg-amber-50 border-t border-amber-200 text-xs font-medium text-amber-900">${escapeHtml(p.docFooter)}</div>` : ''}
          </div>
        </div>
      `;
    } else {
      pSection.innerHTML = `
        <div class="space-y-2">
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">${escapeHtml(p.label)}</span>
          <h4 class="text-base font-bold text-slate-900">${escapeHtml(p.title)}</h4>
          <p class="text-xs text-slate-600">${escapeHtml(p.instruction)}</p>
          <div class="bg-white border border-slate-200 rounded-2xl p-4 text-sm text-slate-800 leading-relaxed">${escapeHtml(p.text)}</div>
        </div>
      `;
    }

    if (p.type === 'ielts_form') {
      const formWrap = document.createElement('div');
      formWrap.className = 'rounded-2xl border-2 border-violet-200 bg-white overflow-hidden';
      formWrap.innerHTML = `<div class="bg-violet-600 text-white px-4 py-2.5 text-xs sm:text-sm font-bold tracking-wide">${escapeHtml(p.formTitle || 'FORM COMPLETION')}</div>`;
      const fieldsDiv = document.createElement('div');
      fieldsDiv.className = 'p-4 space-y-3';
      (p.fields || []).forEach((fld, fIdx) => {
        const gIdx = gradables.length;
        gradables.push({ kind: 'blank', field: fld });
        const row = document.createElement('div');
        row.className = 'flex flex-col sm:flex-row sm:items-center gap-2 pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0';
        row.innerHTML = `
          <span class="text-xs sm:text-sm font-bold text-slate-700 sm:w-40 shrink-0">${fIdx + 1}. ${escapeHtml(fld.label)}</span>
          <div class="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-800 flex-1">
            ${fld.before ? `<span>${escapeHtml(fld.before)}</span>` : ''}
            <input id="ielts-in-${gIdx}" type="text" placeholder="Nhập đáp án..." class="px-3 py-1.5 w-36 rounded-lg border border-violet-300 bg-violet-50/40 focus:outline-none focus:ring-2 focus:ring-violet-500 text-xs sm:text-sm font-semibold text-slate-900" />
            ${fld.after ? `<span>${escapeHtml(fld.after)}</span>` : ''}
          </div>
          <span id="q-fb-${gIdx}" class="hidden text-xs font-semibold px-2.5 py-1 rounded-lg"></span>
        `;
        fieldsDiv.appendChild(row);
      });
      formWrap.appendChild(fieldsDiv);
      pSection.appendChild(formWrap);
    } else {
      const qList = document.createElement('div');
      qList.className = 'space-y-3';
      (p.questions || []).forEach((item, qInPassageIdx) => {
        const globalIdx = gradables.length;
        gradables.push({ kind: 'mcq', item });

        const box = document.createElement('div');
        box.className = 'p-3.5 rounded-xl border border-slate-200 bg-white space-y-2';
        box.innerHTML = `<p class="font-semibold text-sm text-slate-900">${escapeHtml(p.label)} • Câu ${qInPassageIdx + 1}: ${escapeHtml(item.q)}</p>`;

        const opts = document.createElement('div');
        opts.className = 'grid grid-cols-1 sm:grid-cols-2 gap-2';
        item.options.forEach((opt, oIdx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'text-left px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-400 text-xs sm:text-sm font-medium transition';
          btn.textContent = opt;
          btn.addEventListener('click', () => {
            if (box.dataset.locked === '1') return;
            appState.part1Answers[globalIdx] = oIdx;
            opts.querySelectorAll('button').forEach(b => b.className = 'text-left px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs sm:text-sm font-medium transition');
            btn.className = 'text-left px-3 py-2 rounded-xl border-2 border-indigo-600 bg-indigo-50 text-indigo-900 text-xs sm:text-sm font-semibold transition';
          });
          opts.appendChild(btn);
        });

        const fb = document.createElement('p');
        fb.id = `q-fb-${globalIdx}`;
        fb.className = 'hidden text-xs rounded-xl p-2 font-medium';
        box.appendChild(opts);
        box.appendChild(fb);
        qList.appendChild(box);
      });
      pSection.appendChild(qList);
    }

    wrap.appendChild(pSection);
  });

  wrap.querySelectorAll('.btn-play-passage').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.pidx, 10);
      const rate = parseFloat(document.getElementById(`rate-p-${idx}`).value);
      speakText(part1Data.passages[idx].text, rate);
    });
  });

  wrap.querySelectorAll('.btn-toggle-text').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.target).classList.toggle('hidden');
    });
  });

  document.getElementById('btn-grade-p1').addEventListener('click', () => {
    let correct = 0;
    gradables.forEach((g, gIdx) => {
      const fb = document.getElementById(`q-fb-${gIdx}`);
      fb.classList.remove('hidden');
      if (g.kind === 'blank') {
        const input = document.getElementById(`ielts-in-${gIdx}`);
        const val = (input.value || '').trim().toLowerCase().replace(/\s+/g, ' ');
        input.disabled = true;
        const ok = (g.field.ans || []).some(a => val === a.toLowerCase());
        if (ok) {
          correct += 1;
          fb.className = 'text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800';
          fb.textContent = `Đúng (${g.field.displayAns})`;
        } else {
          fb.className = 'text-xs font-semibold px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800';
          fb.textContent = `Đáp án: ${g.field.displayAns}`;
        }
      } else {
        const item = g.item;
        fb.parentElement.dataset.locked = '1';
        if (appState.part1Answers[gIdx] === item.ans) {
          correct += 1;
          fb.className = 'text-xs rounded-xl p-2 font-medium bg-emerald-100 text-emerald-800';
          fb.textContent = `Chính xác! ${item.exp}`;
        } else {
          fb.className = 'text-xs rounded-xl p-2 font-medium bg-rose-100 text-rose-800';
          fb.textContent = `Đáp án đúng: "${item.options[item.ans]}". ${item.exp}`;
        }
      }
    });

    const scoreOutOf10 = Math.round((correct / gradables.length) * 10);
    appState.part1Score = scoreOutOf10;
    const fb = document.getElementById('p1-ai-feedback');
    fb.classList.remove('hidden');
    fb.innerHTML = `<strong>Kết quả Phần 1: ${scoreOutOf10}/10</strong> (Đúng ${correct}/${gradables.length} mục). ${scoreOutOf10 >= 7 ? 'Khả năng nắm ý và bắt từ khóa rất tốt!' : 'Hãy xem lại dẫn chứng từng câu để ghi nhớ tốt hơn nhé.'}`;

    document.getElementById('btn-grade-p1').classList.add('hidden');
    const goBtn = document.getElementById('btn-go-p2');
    goBtn.classList.remove('hidden');
    goBtn.classList.add('inline-flex');
  });

  document.getElementById('btn-go-p2').addEventListener('click', () => {
    window.speechSynthesis && window.speechSynthesis.cancel();
    appState.currentPart = 2;
    appState.part1Answers = {};
    renderCurrentPart();
  });
}

function maskVocabInContext(example, word) {
  if (!example || !word) return example || '';
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const BLANK = '________';
  const variants = word.split('/').map(v => v.trim()).filter(Boolean);
  let out = example;
  let masked = false;

  const tryReplace = (regex) => {
    const next = out.replace(regex, BLANK);
    if (next !== out) {
      out = next;
      masked = true;
      return true;
    }
    return false;
  };

  for (const raw of variants) {
    const parts = raw.split(/[\s-]+/).filter(Boolean);
    if (!parts.length) continue;

    // 1. Exact phrase (flexible space/hyphen, case-insensitive, common inflections)
    const exactPat = parts.map(esc).join('[\\s-]+');
    tryReplace(new RegExp('\\b' + exactPat + '(?:s|es|ed|ing|d|r|er|est)?\\b', 'gi'));

    // 2. Multi-word phrase with inflected first word (e.g. "take notes" -> "took/taking notes")
    if (!masked && parts.length > 1) {
      const first = parts[0].toLowerCase();
      const firstStem = first.length > 3 ? first.slice(0, -1) : first;
      const restPat = parts.slice(1).map(esc).join('[\\s-]+');
      tryReplace(new RegExp('\\b' + esc(firstStem) + '[a-z]*[\\s-]+' + restPat + '(?:s|es|ed|ing|d)?\\b', 'gi'));
    }

    // 3. Single word stem variations (y->ies/ied, e->ing/ed, f->ves, double consonant)
    if (!masked && parts.length === 1 && raw.length >= 4) {
      const low = raw.toLowerCase();
      const stems = [low];
      if (low.endsWith('y')) stems.push(low.slice(0, -1) + 'i');
      if (low.endsWith('e')) stems.push(low.slice(0, -1));
      if (low.endsWith('f')) stems.push(low.slice(0, -1) + 'v');
      stems.push(low + low.slice(-1));
      for (const s of stems) {
        if (tryReplace(new RegExp('\\b' + esc(s) + '(?:s|es|ed|ing|d|er|est|ly|ment|tion|able|ive|al)?\\b', 'gi'))) {
          break;
        }
      }
    }
  }
  return out;
}

function renderVocabPart1(container, p1) {
  const wordsHtml = p1.words.map((w, idx) => `
    <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-1">
      <div class="flex items-center justify-between gap-2">
        <span class="font-bold text-indigo-700 text-sm sm:text-base">${idx + 1}. ${escapeHtml(w.word)}</span>
        <div class="flex items-center gap-1.5">
          <span class="text-[11px] font-mono text-slate-500">${escapeHtml(w.ipa)}</span>
          <button type="button" data-word="${escapeHtml(w.word)}" class="btn-speak-word p-1 rounded-lg bg-white border border-slate-200 hover:bg-indigo-50 text-indigo-600" title="Nghe phát âm">
            <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
      <p class="text-xs sm:text-sm font-semibold text-slate-800">${escapeHtml(w.meaning)}</p>
      <p class="text-[11px] sm:text-xs text-slate-600 italic">"${escapeHtml(w.example)}"</p>
    </div>
  `).join('');

  const q1 = p1.quizSet1 || [];
  const q2 = p1.quizSet2 || [];
  const cloze = p1.cloze;
  const clozeCount = cloze ? cloze.blanks.length : 0;
  const totalCount = q1.length + q2.length + clozeCount;

  let clozeHtml = '';
  if (cloze) {
    const bankChips = cloze.bank.map(b => `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">${escapeHtml(b)}</span>`).join('');
    let passageHtml = escapeHtml(cloze.text);
    cloze.blanks.forEach(b => {
      const opts = ['<option value="">-- chọn từ --</option>']
        .concat(cloze.bank.map(w => `<option value="${escapeHtml(w)}">${escapeHtml(w)}</option>`)).join('');
      const sel = `<select id="cloze-sel-${b.id}" class="mx-1 px-2 py-0.5 rounded-lg border-2 border-amber-400 bg-amber-50 text-slate-900 font-semibold text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500">${opts}</select>`;
      passageHtml = passageHtml.replace(`{{${b.id}}}`, `(${b.id}) ${sel}`);
    });
    clozeHtml = `
      <div class="pt-4 border-t border-slate-100 space-y-3">
        <div>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">Bài tập 3 • Cloze Text (${clozeCount} chỗ trống)</span>
          <h4 class="text-base font-bold text-slate-900 mt-1">${escapeHtml(cloze.title)}</h4>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-2xl p-3">
          <span class="text-xs font-semibold text-slate-500 mr-1">Ngân hàng từ:</span>${bankChips}
        </div>
        <div class="p-4 rounded-2xl border border-slate-200 bg-white text-sm text-slate-800 leading-8">${passageHtml}</div>
        <div id="cloze-feedback-list" class="hidden space-y-1.5 text-xs"></div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-amber-600">Phần 1 • Từ vựng trọng tâm (15 mục + 2 bài + Cloze)</span>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 mt-1">Ghi nhớ 15 từ/cụm từ và hoàn thành 3 bài tập thực hành</h3>
        </div>
        <div class="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button id="btn-toggle-vocab-list" type="button" class="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition">Ẩn bảng 15 từ để tự kiểm tra</button>
          <span class="text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">${p1.words.length} từ • ${totalCount} mục</span>
        </div>
      </div>
      <div id="p1-vocab-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${wordsHtml}</div>

      <div class="pt-3 border-t border-slate-100 space-y-3">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">Bài tập 1 • Điền từ theo câu — Set 1 (${q1.length} câu)</span>
        <div id="p1-quiz-wrap-1" class="space-y-3"></div>
      </div>

      <div class="pt-3 border-t border-slate-100 space-y-3">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700">Bài tập 2 • Điền từ theo câu — Set 2 (${q2.length} câu)</span>
        <div id="p1-quiz-wrap-2" class="space-y-3"></div>
      </div>

      ${clozeHtml}

      <div id="p1-ai-feedback" class="hidden rounded-2xl p-4 bg-emerald-50 border border-emerald-200 text-sm text-emerald-900"></div>
      <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button id="btn-grade-p1" type="button" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition">Chấm điểm Từ vựng (${totalCount} mục)</button>
        <button id="btn-go-p2" type="button" class="hidden px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold items-center gap-1.5 transition">
          <span>Chuyển sang Phần 2</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `;

  container.querySelectorAll('.btn-speak-word').forEach(btn => {
    btn.addEventListener('click', () => speakText(btn.dataset.word, 0.95));
  });

  const vocabGrid = document.getElementById('p1-vocab-grid');
  const toggleVocabBtn = document.getElementById('btn-toggle-vocab-list');
  if (vocabGrid && toggleVocabBtn) {
    toggleVocabBtn.addEventListener('click', () => {
      const isHidden = vocabGrid.classList.toggle('hidden');
      toggleVocabBtn.textContent = isHidden ? 'Hiện lại bảng 15 từ' : 'Ẩn bảng 15 từ để tự kiểm tra';
    });
  }

  const allMcq = q1.concat(q2);
  const renderQuizInto = (targetEl, list, offset) => {
    list.forEach((item, localIdx) => {
      const qIdx = offset + localIdx;
      const box = document.createElement('div');
      box.className = 'p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2';
      const formattedSentence = escapeHtml(item.q).replace(
        /________/g,
        '<span class="inline-block min-w-[78px] border-b-2 border-indigo-500 bg-indigo-50/80 text-indigo-700 font-mono text-xs px-2 py-0.5 rounded mx-0.5 text-center align-baseline">______</span>'
      );
      const hintHtml = item.meaningHint
        ? `<p class="text-xs text-slate-500 mt-1">Gợi ý nghĩa: <span class="font-medium text-slate-700">${escapeHtml(item.meaningHint)}</span></p>`
        : '';
      box.innerHTML = `
        <div>
          <p class="font-semibold text-sm text-slate-900 leading-relaxed">Câu ${qIdx + 1}: <span class="font-medium">${formattedSentence}</span></p>
          ${hintHtml}
        </div>`;
      const opts = document.createElement('div');
      opts.className = 'grid grid-cols-1 sm:grid-cols-2 gap-2';
      item.options.forEach((opt, oIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'text-left px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-indigo-400 text-xs sm:text-sm font-medium transition';
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          if (box.dataset.locked === '1') return;
          appState.part1Answers[qIdx] = oIdx;
          opts.querySelectorAll('button').forEach(b => b.className = 'text-left px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-medium transition');
          btn.className = 'text-left px-3 py-2 rounded-xl border-2 border-indigo-600 bg-indigo-50 text-indigo-900 text-xs sm:text-sm font-semibold transition';
        });
        opts.appendChild(btn);
      });
      const fb = document.createElement('p');
      fb.id = `q-fb-${qIdx}`;
      fb.className = 'hidden text-xs rounded-xl p-2 font-medium';
      box.appendChild(opts);
      box.appendChild(fb);
      targetEl.appendChild(box);
    });
  };

  renderQuizInto(document.getElementById('p1-quiz-wrap-1'), q1, 0);
  renderQuizInto(document.getElementById('p1-quiz-wrap-2'), q2, q1.length);

  document.getElementById('btn-grade-p1').addEventListener('click', () => {
    let correct = 0;
    allMcq.forEach((item, qIdx) => {
      const fb = document.getElementById(`q-fb-${qIdx}`);
      fb.classList.remove('hidden');
      fb.parentElement.dataset.locked = '1';
      if (appState.part1Answers[qIdx] === item.ans) {
        correct += 1;
        fb.className = 'text-xs rounded-xl p-2 font-medium bg-emerald-100 text-emerald-800';
        fb.textContent = `Chính xác! ${item.exp}`;
      } else {
        fb.className = 'text-xs rounded-xl p-2 font-medium bg-rose-100 text-rose-800';
        fb.textContent = `Đáp án đúng: "${item.options[item.ans]}". ${item.exp}`;
      }
    });

    if (cloze) {
      const cFbWrap = document.getElementById('cloze-feedback-list');
      cFbWrap.classList.remove('hidden');
      cFbWrap.innerHTML = '';
      cloze.blanks.forEach(b => {
        const sel = document.getElementById(`cloze-sel-${b.id}`);
        const picked = (sel.value || '').trim().toLowerCase();
        sel.disabled = true;
        const ok = picked === b.answer.toLowerCase();
        if (ok) correct += 1;
        sel.className = ok
          ? 'mx-1 px-2 py-0.5 rounded-lg border-2 border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold text-xs sm:text-sm'
          : 'mx-1 px-2 py-0.5 rounded-lg border-2 border-rose-500 bg-rose-50 text-rose-900 font-semibold text-xs sm:text-sm';
        const line = document.createElement('p');
        line.className = ok ? 'p-2 rounded-lg bg-emerald-50 text-emerald-800' : 'p-2 rounded-lg bg-rose-50 text-rose-800';
        line.textContent = ok
          ? `(${b.id}) Chính xác "${b.answer}" — ${b.exp}`
          : `(${b.id}) Đáp án đúng: "${b.answer}" — ${b.exp}`;
        cFbWrap.appendChild(line);
      });
    }

    const score = Math.round((correct / totalCount) * 10);
    appState.part1Score = score;
    const mainFb = document.getElementById('p1-ai-feedback');
    mainFb.classList.remove('hidden');
    mainFb.innerHTML = `<strong>Kết quả Từ vựng: ${score}/10</strong> (Đúng ${correct}/${totalCount} mục).`;
    document.getElementById('btn-grade-p1').classList.add('hidden');
    const goBtn = document.getElementById('btn-go-p2');
    goBtn.classList.remove('hidden');
    goBtn.classList.add('inline-flex');
  });

  document.getElementById('btn-go-p2').addEventListener('click', () => {
    appState.currentPart = 2;
    appState.part1Answers = {};
    renderCurrentPart();
  });
}

const ERROR_STYLE_MAP = {
  'Ngữ pháp':  { mark: 'bg-rose-100 text-rose-900 border-b-2 border-rose-500', badge: 'bg-rose-600 text-white', pill: 'bg-rose-100 text-rose-700 border-rose-200' },
  'Từ vựng':   { mark: 'bg-amber-100 text-amber-900 border-b-2 border-amber-500', badge: 'bg-amber-600 text-white', pill: 'bg-amber-100 text-amber-800 border-amber-200' },
  'Chính tả':  { mark: 'bg-purple-100 text-purple-900 border-b-2 border-purple-500', badge: 'bg-purple-600 text-white', pill: 'bg-purple-100 text-purple-700 border-purple-200' },
  'Dấu câu':   { mark: 'bg-orange-100 text-orange-900 border-b-2 border-orange-500', badge: 'bg-orange-600 text-white', pill: 'bg-orange-100 text-orange-700 border-orange-200' },
  'Diễn đạt':  { mark: 'bg-sky-100 text-sky-900 border-b-2 border-sky-500', badge: 'bg-sky-600 text-white', pill: 'bg-sky-100 text-sky-700 border-sky-200' }
};

function getErrorStyle(type) {
  return ERROR_STYLE_MAP[type] || ERROR_STYLE_MAP['Diễn đạt'];
}

function buildHighlightedEssay(rawText, errors) {
  const text = String(rawText || '');
  if (!Array.isArray(errors) || errors.length === 0) {
    return escapeHtml(text).replace(/\n/g, '<br>');
  }

  // Tìm vị trí khớp không chồng lấn trong văn bản gốc
  const matches = [];
  const lowerText = text.toLowerCase();
  const usedRanges = [];

  errors.forEach((err, idx) => {
    const orig = String(err.original || '').trim();
    if (!orig) return;
    const lowerOrig = orig.toLowerCase();
    let searchFrom = 0;
    while (searchFrom < lowerText.length) {
      const pos = lowerText.indexOf(lowerOrig, searchFrom);
      if (pos === -1) break;
      const end = pos + orig.length;
      const overlaps = usedRanges.some(r => pos < r.end && end > r.start);
      if (!overlaps) {
        usedRanges.push({ start: pos, end });
        matches.push({ start: pos, end, idx: idx + 1, err });
        break;
      }
      searchFrom = pos + 1;
    }
  });

  matches.sort((a, b) => a.start - b.start);

  let html = '';
  let cursor = 0;
  for (const m of matches) {
    if (m.start > cursor) {
      html += escapeHtml(text.slice(cursor, m.start)).replace(/\n/g, '<br>');
    }
    const st = getErrorStyle(m.err.type);
    const tip = `${m.err.type}: ${m.err.suggestion} — ${m.err.explanation}`;
    html += `<mark class="px-1 py-0.5 rounded-md font-medium ${st.mark} cursor-help" title="${escapeHtml(tip)}">${escapeHtml(text.slice(m.start, m.end))}<sup class="ml-0.5 px-1 py-0.2 rounded-full text-[9px] font-bold ${st.badge}">${m.idx}</sup></mark>`;
    cursor = m.end;
  }
  if (cursor < text.length) {
    html += escapeHtml(text.slice(cursor)).replace(/\n/g, '<br>');
  }
  return html;
}

function renderAIGradingResult(fbEl, result, label, learnerText) {
  const errors = Array.isArray(result.errors) ? result.errors : [];
  const criteriaHtml = (result.criteria || []).map(c => `
    <div class="bg-white/95 border border-violet-100 rounded-xl p-3">
      <div class="flex items-center justify-between gap-2 text-xs font-bold text-slate-800">
        <span>${escapeHtml(c.name)}</span>
        <span class="text-violet-700">${escapeHtml(c.point)}</span>
      </div>
      <p class="text-xs text-slate-600 mt-1">${escapeHtml(c.note)}</p>
    </div>
  `).join('');

  const legendHtml = Object.entries(ERROR_STYLE_MAP).map(([t, st]) => `
    <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${st.pill}">
      <span class="w-2 h-2 rounded-full ${st.badge.split(' ')[0]}"></span>${t}
    </span>
  `).join('');

  const highlightedHtml = buildHighlightedEssay(learnerText, errors);
  const errorCount = errors.length;

  const errorListHtml = errorCount === 0
    ? `<div class="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs sm:text-sm text-emerald-800 font-medium">Không phát hiện lỗi đáng kể nào trong bài làm! Cách diễn đạt rất rõ ràng.</div>`
    : `<div class="space-y-2.5">
        ${errors.map((e, i) => {
          const st = getErrorStyle(e.type);
          return `
            <div class="bg-white border border-slate-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-start gap-2.5">
              <div class="flex items-center gap-2 shrink-0">
                <span class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${st.badge}">${i + 1}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold border ${st.pill}">${escapeHtml(e.type || 'Diễn đạt')}</span>
              </div>
              <div class="flex-1 text-xs sm:text-sm space-y-1 min-w-0">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="line-through text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded font-medium">${escapeHtml(e.original)}</span>
                  <span class="text-slate-400">→</span>
                  <span class="text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded font-semibold">${escapeHtml(e.suggestion)}</span>
                </div>
                <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(e.explanation)}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>`;

  const improvedText = String(result.improvedVersion || '');

  fbEl.classList.remove('hidden');
  fbEl.className = 'rounded-2xl p-4 sm:p-5 bg-violet-50 border border-violet-200 text-sm space-y-4';
  fbEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <p class="font-extrabold text-violet-900 text-base sm:text-lg">AI Chấm điểm ${escapeHtml(label)}: ${escapeHtml(result.score)}/10</p>
        <span class="px-2.5 py-0.5 rounded-full bg-white border border-violet-200 text-violet-700 text-[11px] font-bold">${errorCount} điểm cần chú ý</span>
      </div>
      <span class="px-2.5 py-0.5 rounded-full bg-violet-600 text-white text-[11px] font-bold">Bản Cao • Gemini AI</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">${criteriaHtml}</div>

    <div class="space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="text-xs font-bold uppercase tracking-wider text-slate-700">So sánh bài gốc (tô sáng lỗi) & Phiên bản nâng cấp</p>
        <div class="flex flex-wrap gap-1">${legendHtml}</div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-1.5">
          <p class="text-[11px] font-bold uppercase tracking-wider text-rose-700">Bài làm gốc (có đánh dấu số thứ tự lỗi)</p>
          <p class="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">${highlightedHtml}</p>
        </div>

        <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3.5 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Phiên bản nâng cấp tự nhiên</p>
            <div class="flex items-center gap-1.5">
              <button type="button" class="btn-ai-listen px-2 py-1 rounded-lg bg-white border border-emerald-200 hover:bg-emerald-100 text-emerald-800 text-[11px] font-semibold">Nghe</button>
              <button type="button" class="btn-ai-copy px-2 py-1 rounded-lg bg-white border border-emerald-200 hover:bg-emerald-100 text-emerald-800 text-[11px] font-semibold">Sao chép</button>
            </div>
          </div>
          <p class="text-xs sm:text-sm text-emerald-950 leading-relaxed select-text">${escapeHtml(improvedText)}</p>
        </div>
      </div>
    </div>

    <div class="space-y-2">
      <p class="text-xs font-bold uppercase tracking-wider text-slate-700">Phân tích & Giải thích từng lỗi chi tiết</p>
      ${errorListHtml}
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      <p class="text-xs sm:text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl p-3"><strong>Điểm làm tốt:</strong> ${escapeHtml(result.strengths)}</p>
      <p class="text-xs sm:text-sm text-indigo-900 bg-white border border-indigo-200 rounded-xl p-3"><strong>Hướng cải thiện chung:</strong> ${escapeHtml(result.improvements)}</p>
    </div>
  `;

  const listenBtn = fbEl.querySelector('.btn-ai-listen');
  if (listenBtn) listenBtn.addEventListener('click', () => speakText(improvedText, 0.95));

  const copyBtn = fbEl.querySelector('.btn-ai-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(improvedText);
        showToast('Đã sao chép phiên bản nâng cấp!');
      } catch (_) {
        showToast('Không thể sao chép tự động.');
      }
    });
  }
}

function renderSpeakingPart2(container, p2) {
  const pro = isProActive();
  const kwHtml = (p2.keywords || []).map(k => `<span class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">${escapeHtml(k)}</span>`).join('');

  let part1Html = '';
  if (p2.part1Topics && p2.part1Topics.length) {
    part1Html = `
      <div class="p-4 sm:p-5 rounded-2xl border border-violet-200 bg-violet-50/40 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-violet-600 text-white">Speaking Part 1 • Phỏng vấn (2 chủ đề × 2 câu)</span>
          <span class="text-[11px] font-semibold text-violet-700">Trả lời ngắn 2–3 câu/hỏi</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${p2.part1Topics.map((st, sIdx) => `
            <div class="p-3.5 rounded-xl bg-white border border-violet-100 space-y-3">
              <p class="text-xs font-bold uppercase tracking-wide text-violet-700">Chủ đề ${sIdx + 1}: ${escapeHtml(st.subtopic)}</p>
              ${st.questions.map((qObj, qIdx) => `
                <div class="space-y-1.5 pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0">
                  <div class="flex items-start justify-between gap-2">
                    <p class="text-xs sm:text-sm font-semibold text-slate-900">${qIdx + 1}. ${escapeHtml(qObj.q)}</p>
                    <button type="button" data-q="${escapeHtml(qObj.q)}" class="btn-speak-prompt shrink-0 p-1 rounded-lg bg-violet-50 hover:bg-violet-100 text-violet-700" title="Nghe câu hỏi">
                      <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                    </button>
                  </div>
                  <p class="text-[11px] text-slate-500">Gợi ý: ${escapeHtml(qObj.tip)}</p>
                  <button type="button" data-target="sp1-sample-${sIdx}-${qIdx}" class="btn-toggle-sp1 text-[11px] font-semibold text-indigo-600 hover:underline">Xem câu mẫu</button>
                  <p id="sp1-sample-${sIdx}-${qIdx}" class="hidden text-xs italic text-indigo-900 bg-indigo-50/70 rounded-lg p-2">"${escapeHtml(qObj.sample)}"</p>
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  const cue = p2.part2Cue;
  const cueSample = (cue && cue.sample) ? cue.sample : p2.sample;
  const cueBulletsHtml = cue && cue.bullets
    ? `<ul class="space-y-1 text-xs sm:text-sm text-slate-700">${cue.bullets.map(b => `<li>• ${escapeHtml(b)}</li>`).join('')}</ul>`
    : '';

  container.innerHTML = `
    <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-violet-600">Phần 2 • Kỹ năng Nói (Part 1 + Part 2 Cue Card)</span>
          <h3 class="text-lg font-bold text-slate-900 mt-1">${escapeHtml(p2.prompt)}</h3>
        </div>
        <span class="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full ${pro ? 'bg-violet-100 text-violet-700' : 'bg-amber-100 text-amber-800'}">
          ${pro ? 'Bản Cao: Có AI chấm' : 'Bản Thường: Tự luyện (không chấm AI)'}
        </span>
      </div>

      ${part1Html}

      <div class="p-4 sm:p-5 rounded-2xl border border-indigo-200 bg-indigo-50/30 space-y-3">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-600 text-white">Speaking Part 2 • Phát triển chủ đề (Cue Card 1–2 phút)</span>
        <h4 class="text-sm sm:text-base font-bold text-slate-900">${escapeHtml(cue ? cue.topic : p2.prompt)}</h4>
        ${cueBulletsHtml}
        <div class="flex flex-wrap items-center gap-1.5 pt-1">
          <span class="text-xs font-semibold text-slate-500">Từ khóa gợi ý:</span>
          ${kwHtml}
        </div>
      </div>

      <div class="space-y-3">
        <div class="flex flex-wrap items-center gap-2">
          <button id="btn-mic-speak" type="button" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold flex items-center gap-2 transition">
            <i data-lucide="mic" class="w-4 h-4"></i>
            <span id="mic-status-text">Bắt đầu nói (Micro)</span>
          </button>
          <button id="btn-listen-sample-speak" type="button" class="px-3.5 py-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition">
            <i data-lucide="volume-2" class="w-4 h-4"></i>
            <span>Nghe bài mẫu Part 2</span>
          </button>
          <button id="btn-toggle-sample-speak" type="button" class="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition">
            Xem bài mẫu Part 2
          </button>
        </div>
        <p id="sample-speak-box" class="hidden text-xs sm:text-sm text-indigo-900 bg-indigo-50/70 border border-indigo-200 p-3.5 rounded-xl italic">"${escapeHtml(cueSample)}"</p>
        <textarea id="speaking-transcript" rows="4" placeholder="Nội dung bài nói của bạn sẽ hiện ở đây (bạn có thể thu âm hoặc gõ trực tiếp câu trả lời Part 1 & Part 2)..." class="w-full rounded-2xl border border-slate-300 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
      </div>

      ${pro ? '' : `
        <div class="rounded-2xl p-4 bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p class="font-bold">Đang ở Bản Thường — Không chấm điểm AI phần Nói</p>
            <p class="text-xs mt-0.5 text-amber-800">Bạn vẫn có thể thu âm, nghe bài mẫu và tự đối chiếu. Muốn AI chấm chi tiết từng lỗi, hãy chuyển sang Bản Cao.</p>
          </div>
          <button id="btn-upgrade-from-speak" type="button" class="shrink-0 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition">Mở Bản Cao</button>
        </div>
      `}

      <div id="p2-ai-feedback" class="hidden rounded-2xl p-4 text-sm space-y-2"></div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        ${pro
          ? `<button id="btn-grade-speaking" type="button" class="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold transition">AI Chấm điểm Nói (Gemini)</button>`
          : `<span></span>`}
        <button id="btn-finish-session" type="button" class="${pro ? 'hidden' : ''} px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition">
          ${pro ? 'Hoàn thành buổi học' : 'Hoàn thành (đã tự luyện Nói)'}
        </button>
      </div>
    </div>
  `;

  container.querySelectorAll('.btn-speak-prompt').forEach(btn => {
    btn.addEventListener('click', () => speakText(btn.dataset.q, 0.95));
  });
  container.querySelectorAll('.btn-toggle-sp1').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.target).classList.toggle('hidden');
    });
  });

  document.getElementById('btn-listen-sample-speak').addEventListener('click', () => speakText(cueSample, 0.95));
  document.getElementById('btn-toggle-sample-speak').addEventListener('click', () => {
    document.getElementById('sample-speak-box').classList.toggle('hidden');
  });

  const upBtn = document.getElementById('btn-upgrade-from-speak');
  if (upBtn) upBtn.addEventListener('click', () => openModeModal('pro'));

  document.getElementById('btn-mic-speak').addEventListener('click', () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showToast('Trình duyệt chưa hỗ trợ Micro trực tiếp — bạn có thể gõ nội dung bài nói vào ô bên dưới.');
      return;
    }
    const rec = new SR();
    rec.lang = 'en-US';
    const label = document.getElementById('mic-status-text');
    label.textContent = 'Đang thu âm...';
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      const box = document.getElementById('speaking-transcript');
      box.value = (box.value ? box.value + ' ' : '') + text;
      label.textContent = 'Bắt đầu nói (Micro)';
    };
    rec.onerror = () => { label.textContent = 'Bắt đầu nói (Micro)'; showToast('Không thu được âm thanh.'); };
    rec.onend = () => { label.textContent = 'Bắt đầu nói (Micro)'; };
    rec.start();
  });

  const gradeBtn = document.getElementById('btn-grade-speaking');
  if (gradeBtn) {
    gradeBtn.addEventListener('click', async () => {
      const ans = document.getElementById('speaking-transcript').value.trim();
      if (ans.split(/\s+/).filter(Boolean).length < 5) {
        showToast('Hãy nói hoặc nhập ít nhất 5 từ để AI chấm điểm nhé!');
        return;
      }
      gradeBtn.disabled = true;
      gradeBtn.textContent = 'Đang chấm bằng Gemini AI...';
      try {
        const result = await gradeSpeakingOrWritingWithAI('speaking', appState.currentLesson.topic, cue ? cue.topic : p2.prompt, ans, cueSample);
        appState.part2Score = Math.min(10, Math.max(0, Number(result.score) || 0));
        renderAIGradingResult(document.getElementById('p2-ai-feedback'), result, 'Nói', ans);
        document.getElementById('btn-finish-session').classList.remove('hidden');
      } catch (err) {
        showToast('Lỗi kết nối AI: ' + err.message);
      } finally {
        gradeBtn.disabled = false;
        gradeBtn.textContent = 'AI Chấm điểm lại';
      }
    });
  }

  document.getElementById('btn-finish-session').addEventListener('click', completeCurrentSession);
}

function renderWritingPart2(container, p2) {
  const pro = isProActive();
  const hints = (p2.rubricHints || []).map(h => `<li>• ${escapeHtml(h)}</li>`).join('');
  const sbList = p2.sentenceBuilding || [];

  const sbHtml = sbList.length ? `
    <div class="p-4 sm:p-5 rounded-2xl border border-emerald-200 bg-emerald-50/30 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white">Bài tập 1 • Sentence Building (${sbList.length} câu)</span>
        <span class="text-[11px] font-semibold text-emerald-800">Viết thành câu hoàn chỉnh từ các từ gợi ý</span>
      </div>
      <div class="space-y-3">
        ${sbList.map((item, idx) => `
          <div class="p-3 rounded-xl bg-white border border-emerald-100 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="text-xs sm:text-sm font-bold text-slate-900">Câu ${idx + 1}: <span class="font-mono text-indigo-700">${escapeHtml(item.cues)}</span></p>
              <span class="text-[11px] text-slate-500">${escapeHtml(item.hint || '')}</span>
            </div>
            <input type="text" placeholder="Nhập câu hoàn chỉnh của bạn..." class="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            <button type="button" data-target="sb-ans-${idx}" class="btn-toggle-sb text-[11px] font-semibold text-emerald-700 hover:underline">Xem câu mẫu đối chiếu</button>
            <p id="sb-ans-${idx}" class="hidden text-xs italic bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg p-2">"${escapeHtml(item.sample)}"</p>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-600">Phần 2 • Kỹ năng Viết (6 câu Sentence Building + Đoạn văn)</span>
          <h3 class="text-lg font-bold text-slate-900 mt-1">${escapeHtml(p2.prompt)}</h3>
        </div>
        <span class="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full ${pro ? 'bg-violet-100 text-violet-700' : 'bg-amber-100 text-amber-800'}">
          ${pro ? 'Bản Cao: Có AI chấm' : 'Bản Thường: Tự luyện (không chấm AI)'}
        </span>
      </div>

      ${sbHtml}

      <div class="space-y-3 pt-1">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">Bài tập 2 • Viết đoạn văn / Email ứng dụng</span>
        <ul class="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-1">${hints}</ul>
        <div>
          <div class="flex justify-between text-xs text-slate-500 mb-1">
            <span>Bài viết của bạn</span>
            <div class="flex items-center gap-3">
              <button id="btn-toggle-sample-write" type="button" class="text-indigo-600 font-semibold hover:underline">Xem bài mẫu tham khảo</button>
              <span id="writing-word-count">0 từ</span>
            </div>
          </div>
          <p id="sample-write-box" class="hidden text-xs sm:text-sm text-indigo-900 bg-indigo-50/70 border border-indigo-200 p-3.5 rounded-xl mb-2 italic">"${escapeHtml(p2.sample)}"</p>
          <textarea id="writing-input" rows="6" placeholder="Write your message or paragraph here..." class="w-full rounded-2xl border border-slate-300 p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
        </div>
      </div>

      ${pro ? '' : `
        <div class="rounded-2xl p-4 bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p class="font-bold">Đang ở Bản Thường — Không chấm điểm AI phần Viết</p>
            <p class="text-xs mt-0.5 text-amber-800">Bạn vẫn có thể tự đối chiếu câu mẫu và đoạn văn mẫu. Muốn AI chấm điểm & sửa từng câu, hãy chuyển sang Bản Cao.</p>
          </div>
          <button id="btn-upgrade-from-write" type="button" class="shrink-0 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold transition">Mở Bản Cao</button>
        </div>
      `}

      <div id="p2-ai-feedback" class="hidden rounded-2xl p-4 text-sm space-y-2"></div>

      <div class="flex flex-wrap items-center justify-between gap-3">
        ${pro
          ? `<button id="btn-grade-writing" type="button" class="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold transition">AI Chấm điểm Viết (Gemini)</button>`
          : `<span></span>`}
        <button id="btn-finish-session" type="button" class="${pro ? 'hidden' : ''} px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition">
          ${pro ? 'Hoàn thành buổi học' : 'Hoàn thành (đã tự luyện Viết)'}
        </button>
      </div>
    </div>
  `;

  container.querySelectorAll('.btn-toggle-sb').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.target).classList.toggle('hidden');
    });
  });

  document.getElementById('btn-toggle-sample-write').addEventListener('click', () => {
    document.getElementById('sample-write-box').classList.toggle('hidden');
  });

  const upBtn = document.getElementById('btn-upgrade-from-write');
  if (upBtn) upBtn.addEventListener('click', () => openModeModal('pro'));

  const textarea = document.getElementById('writing-input');
  textarea.addEventListener('input', () => {
    const wc = textarea.value.trim().split(/\s+/).filter(Boolean).length;
    document.getElementById('writing-word-count').textContent = `${wc} từ`;
  });

  const gradeBtn = document.getElementById('btn-grade-writing');
  if (gradeBtn) {
    gradeBtn.addEventListener('click', async () => {
      const text = textarea.value.trim();
      const wc = text.split(/\s+/).filter(Boolean).length;
      if (wc < 10) {
        showToast('Hãy viết ít nhất 10 từ để AI chấm bài nhé!');
        return;
      }
      gradeBtn.disabled = true;
      gradeBtn.textContent = 'Đang chấm bằng Gemini AI...';
      try {
        const result = await gradeSpeakingOrWritingWithAI('writing', appState.currentLesson.topic, p2.prompt, text, p2.sample);
        appState.part2Score = Math.min(10, Math.max(0, Number(result.score) || 0));
        renderAIGradingResult(document.getElementById('p2-ai-feedback'), result, 'Viết', text);
        document.getElementById('btn-finish-session').classList.remove('hidden');
      } catch (err) {
        showToast('Lỗi kết nối AI: ' + err.message);
      } finally {
        gradeBtn.disabled = false;
        gradeBtn.textContent = 'AI Chấm điểm lại';
      }
    });
  }

  document.getElementById('btn-finish-session').addEventListener('click', completeCurrentSession);
}

function renderGrammarPart2(container, p2) {
  const totalQ = p2.sets.reduce((acc, s) => acc + (s.questions || []).length, 0);

  container.innerHTML = `
    <div class="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-amber-600">Phần 2 • Ngữ pháp bám sát chủ điểm (3 dạng × 8 câu)</span>
          <h3 class="text-base sm:text-lg font-bold text-slate-900 mt-0.5">Hoàn thành đủ 3 dạng bài ngữ pháp (chấm tự động 100%)</h3>
        </div>
        <span class="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 self-start sm:self-auto">Tổng: ${totalQ} câu</span>
      </div>

      <div id="p2-grammar-sets-wrap" class="space-y-8"></div>
      <div id="p2-ai-feedback" class="hidden rounded-2xl p-4 bg-emerald-50 border border-emerald-200 text-sm text-emerald-900"></div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <button id="btn-grade-p2-gram" type="button" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition">Chấm điểm Ngữ pháp (${totalQ} câu)</button>
        <button id="btn-finish-session" type="button" class="hidden px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition">Hoàn thành buổi học</button>
      </div>
    </div>
  `;

  const wrap = document.getElementById('p2-grammar-sets-wrap');
  const p2Answers = {};
  const allGramItems = [];

  p2.sets.forEach((setObj) => {
    const sec = document.createElement('div');
    sec.className = 'p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4';
    sec.innerHTML = `
      <div class="space-y-1.5">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${setObj.type === 'fill' ? 'bg-sky-100 text-sky-800' : (setObj.id === 'gram_err' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800')}">${escapeHtml(setObj.label)}</span>
        <h4 class="text-base font-bold text-slate-900">${escapeHtml(setObj.ruleTitle)}</h4>
        <p class="text-xs sm:text-sm text-slate-600 bg-amber-50 border border-amber-200 rounded-xl p-3">${escapeHtml(setObj.ruleDesc)}</p>
      </div>
    `;

    const qList = document.createElement('div');
    qList.className = 'space-y-3';

    setObj.questions.forEach((item) => {
      const gIdx = allGramItems.length;
      allGramItems.push({ type: setObj.type, item });

      const box = document.createElement('div');
      box.className = 'p-3.5 rounded-xl border border-slate-200 bg-white space-y-2';

      if (setObj.type === 'fill') {
        box.innerHTML = `
          <p class="font-semibold text-sm text-slate-900">${escapeHtml(item.q)}</p>
          <div class="flex flex-wrap items-center gap-2">
            <input id="gram-fill-in-${gIdx}" type="text" placeholder="Gõ từ cần điền..." class="px-3 py-1.5 rounded-lg border border-sky-300 bg-sky-50/40 text-xs sm:text-sm font-semibold text-slate-900 w-44 focus:outline-none focus:ring-2 focus:ring-sky-500" />
            <span class="text-[11px] text-slate-400">Gợi ý chọn nhanh:</span>
            ${(item.hintOptions || []).map(h => `<button type="button" data-gidx="${gIdx}" data-val="${escapeHtml(h)}" class="btn-gram-chip px-2 py-0.5 rounded-md border border-slate-200 bg-slate-50 hover:bg-sky-100 text-xs text-slate-700 font-medium">${escapeHtml(h)}</button>`).join('')}
          </div>
        `;
      } else {
        box.innerHTML = `<p class="font-semibold text-sm text-slate-900">${escapeHtml(item.q)}</p>`;
        const opts = document.createElement('div');
        opts.className = 'grid grid-cols-1 sm:grid-cols-2 gap-2';
        item.options.forEach((opt, oIdx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'text-left px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-indigo-400 text-xs sm:text-sm font-medium transition';
          btn.textContent = opt;
          btn.addEventListener('click', () => {
            p2Answers[gIdx] = oIdx;
            opts.querySelectorAll('button').forEach(b => b.className = 'text-left px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs sm:text-sm font-medium transition');
            btn.className = 'text-left px-3 py-2 rounded-xl border-2 border-indigo-600 bg-indigo-50 text-indigo-900 text-xs sm:text-sm font-semibold transition';
          });
          opts.appendChild(btn);
        });
        box.appendChild(opts);
      }

      const fb = document.createElement('p');
      fb.id = `p2-fb-${gIdx}`;
      fb.className = 'hidden text-xs rounded-xl p-2 font-medium';
      box.appendChild(fb);
      qList.appendChild(box);
    });

    sec.appendChild(qList);
    wrap.appendChild(sec);
  });

  wrap.querySelectorAll('.btn-gram-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const inp = document.getElementById(`gram-fill-in-${chip.dataset.gidx}`);
      if (inp && !inp.disabled) inp.value = chip.dataset.val;
    });
  });

  document.getElementById('btn-grade-p2-gram').addEventListener('click', () => {
    let correct = 0;
    allGramItems.forEach((entry, gIdx) => {
      const fb = document.getElementById(`p2-fb-${gIdx}`);
      fb.classList.remove('hidden');
      if (entry.type === 'fill') {
        const inp = document.getElementById(`gram-fill-in-${gIdx}`);
        const val = (inp.value || '').trim().toLowerCase();
        const ans = (entry.item.answerText || '').trim().toLowerCase();
        inp.disabled = true;
        if (val === ans) {
          correct += 1;
          fb.className = 'text-xs rounded-xl p-2 font-medium bg-emerald-100 text-emerald-800';
          fb.textContent = `Chính xác ("${entry.item.answerText}")! ${entry.item.exp}`;
        } else {
          fb.className = 'text-xs rounded-xl p-2 font-medium bg-rose-100 text-rose-800';
          fb.textContent = `Đáp án đúng: "${entry.item.answerText}". ${entry.item.exp}`;
        }
      } else {
        const item = entry.item;
        if (p2Answers[gIdx] === item.ans) {
          correct += 1;
          fb.className = 'text-xs rounded-xl p-2 font-medium bg-emerald-100 text-emerald-800';
          fb.textContent = `Chính xác! ${item.exp}`;
        } else {
          fb.className = 'text-xs rounded-xl p-2 font-medium bg-rose-100 text-rose-800';
          fb.textContent = `Đáp án đúng: "${item.options[item.ans]}". ${item.exp}`;
        }
      }
    });
    const score = Math.round((correct / allGramItems.length) * 10);
    appState.part2Score = score;
    const mainFb = document.getElementById('p2-ai-feedback');
    mainFb.classList.remove('hidden');
    mainFb.innerHTML = `<strong>Kết quả Ngữ pháp: ${score}/10</strong> (Đúng ${correct}/${allGramItems.length} câu).`;
    document.getElementById('btn-grade-p2-gram').classList.add('hidden');
    document.getElementById('btn-finish-session').classList.remove('hidden');
  });

  document.getElementById('btn-finish-session').addEventListener('click', completeCurrentSession);
}

// =========================================================================
// TỔNG KẾT & KHO BÀI ĐÃ LƯU
// =========================================================================
function completeCurrentSession() {
  clearInterval(appState.timerInterval);
  const lesson = appState.currentLesson;
  lesson.completed = true;
  lesson.score1 = appState.part1Score;
  lesson.score2 = appState.part2Score;
  saveStorage();
  updateHeaderBadges();

  const meta = SKILL_META[lesson.skillPair];
  document.getElementById('summary-subtitle').textContent = `${meta.label} • ${lesson.topic}`;
  document.getElementById('summary-label-1').textContent = meta.p1;
  document.getElementById('summary-label-2').textContent = meta.p2;
  document.getElementById('summary-score-1').textContent = `${appState.part1Score}/10`;

  if (appState.part2Score === null) {
    document.getElementById('summary-score-2').textContent = 'Tự luyện';
    document.getElementById('summary-total').textContent = `${appState.part1Score}/10`;
    document.getElementById('summary-ai-comment').textContent =
      `Bạn đã hoàn thành buổi học "${lesson.topic}" ở Bản Thường (Phần 1 đạt ${appState.part1Score}/10, Phần 2 đã tự luyện & đối chiếu mẫu). Nếu muốn AI chấm điểm Nói/Viết chi tiết hơn, hãy gắn Gemini API key ở mục Bản Cao nhé!`;
  } else {
    const total = ((appState.part1Score + appState.part2Score) / 2).toFixed(1);
    document.getElementById('summary-score-2').textContent = `${appState.part2Score}/10`;
    document.getElementById('summary-total').textContent = `${total}/10`;
    document.getElementById('summary-ai-comment').textContent =
      parseFloat(total) >= 8
        ? `Xuất sắc! Bạn đạt ${total}/10 cho "${lesson.topic}". Bài học đã được lưu vào Kho bài để bạn ôn lại bất cứ lúc nào.`
        : `Bạn đã hoàn thành buổi học "${lesson.topic}" (${total}/10). Hãy xem lại các lỗi gợi ý và bấm "Học lại bài này" vào cuối tuần để nâng điểm nhé!`;
  }

  showView('view-summary');
}

function renderLibrary() {
  const list = document.getElementById('library-list');
  if (appState.savedLessons.length === 0) {
    list.innerHTML = `
      <div class="col-span-full bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-2">
        <p class="text-slate-700 font-bold">Chưa có bài học nào được lưu</p>
        <p class="text-xs text-slate-500">Chọn kỹ năng, chủ đề hoặc tình huống giao tiếp và nhấn "Bắt đầu buổi học 60 phút".</p>
      </div>
    `;
    return;
  }

  list.innerHTML = appState.savedLessons.map(item => {
    const meta = SKILL_META[item.skillPair];
    const grpKey = item.group || (TOPIC_CONTEXT[item.topic] && TOPIC_CONTEXT[item.topic].group) || 'knowledge';
    const grpLabel = GROUP_META[grpKey].label;
    const grpClass = grpKey === 'situation'
      ? 'px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-700 text-[11px] font-bold'
      : 'px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-bold';

    const scoreText = item.score2 === null
      ? `${item.score1}/10 + tự luyện`
      : `${((item.score1 + item.score2) / 2).toFixed(1)}/10`;
    const statusBadge = item.completed
      ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">Hoàn thành (${scoreText})</span>`
      : `<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[11px] font-bold">Đang học dở</span>`;

    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4">
        <div class="space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <span class="${grpClass}">${grpLabel}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">${meta.label}</span>
            </div>
            ${statusBadge}
          </div>
          <h3 class="font-bold text-slate-900">${escapeHtml(item.title)}</h3>
          <p class="text-xs text-slate-500">Nội dung: <strong>${escapeHtml(item.topic)}</strong> • ${escapeHtml(item.createdAt)}</p>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-slate-100">
          <span class="text-[11px] font-mono text-slate-400">${escapeHtml(item.variantId)}</span>
          <button data-replay-uid="${escapeHtml(item.uid)}" class="btn-replay-saved px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">
            Học lại bài này
          </button>
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('.btn-replay-saved').forEach(btn => {
    btn.addEventListener('click', () => {
      const found = appState.savedLessons.find(l => l.uid === btn.dataset.replayUid);
      if (found) startLesson(found);
    });
  });
}

// =========================================================================
// MODAL CHẾ ĐỘ (BẢN THƯỜNG / BẢN CAO) & MODAL MÃ QR
// =========================================================================
function openModeModal(initialTab = 'standard') {
  const modal = document.getElementById('modal-mode');
  modal.classList.remove('hidden');
  document.getElementById('input-api-key').value = appState.apiKey;
  document.getElementById('select-ai-model').value = appState.aiModel;
  document.getElementById('api-key-status').textContent = appState.apiKey ? 'Đã có API key lưu trên trình duyệt này.' : '';
  switchModalTab(initialTab);
}

function switchModalTab(tab) {
  const isPro = tab === 'pro';
  document.getElementById('modal-panel-standard').classList.toggle('hidden', isPro);
  document.getElementById('modal-panel-pro').classList.toggle('hidden', !isPro);
  document.getElementById('modal-tab-standard').className = !isPro
    ? 'py-2 rounded-xl text-xs sm:text-sm font-bold bg-white text-slate-900 shadow-sm transition'
    : 'py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 transition';
  document.getElementById('modal-tab-pro').className = isPro
    ? 'py-2 rounded-xl text-xs sm:text-sm font-bold bg-white text-violet-700 shadow-sm transition'
    : 'py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 transition';
}

function renderQRCode(url) {
  const cleanUrl = (url || '').trim();
  if (!/^https?:\/\//i.test(cleanUrl)) {
    showToast('Vui lòng nhập đường dẫn hợp lệ bắt đầu bằng https://');
    return;
  }
  const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=12&data=${encodeURIComponent(cleanUrl)}`;
  document.getElementById('qr-image').src = qrApi;
  document.getElementById('qr-url-caption').textContent = cleanUrl;
  document.getElementById('qr-download-link').href = qrApi;
  const wrap = document.getElementById('qr-preview-wrap');
  wrap.classList.remove('hidden');
  wrap.classList.add('flex');
}

// =========================================================================
// KHỞI TẠO & GẮN SỰ KIỆN
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
  loadStorage();
  renderTopicPills();
  updateHeaderBadges();
  updateModeUI();

  // Skill cards
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('click', () => {
      appState.selectedSkill = card.dataset.skill;
      document.querySelectorAll('.skill-card').forEach(c => {
        const active = c === card;
        c.className = active
          ? 'skill-card text-left p-4 rounded-2xl border-2 border-indigo-600 bg-indigo-50/60 transition flex flex-col gap-2'
          : 'skill-card text-left p-4 rounded-2xl border-2 border-slate-200 hover:border-indigo-300 bg-white transition flex flex-col gap-2';
      });
      updateHeaderBadges();
    });
  });

  // Group tabs
  document.querySelectorAll('.group-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTopicGroup(tab.dataset.group));
  });

  // Mode cards & header button
  document.getElementById('btn-open-mode').addEventListener('click', () => openModeModal(appState.mode));
  document.getElementById('card-mode-standard').addEventListener('click', () => {
    appState.mode = 'standard';
    saveModeSettings();
    updateModeUI();
    showToast('Đã chuyển sang Bản Thường (không chấm AI Nói/Viết).');
  });
  document.getElementById('card-mode-pro').addEventListener('click', () => openModeModal('pro'));

  // Mode modal controls
  document.getElementById('btn-close-mode').addEventListener('click', () => document.getElementById('modal-mode').classList.add('hidden'));
  document.getElementById('modal-tab-standard').addEventListener('click', () => switchModalTab('standard'));
  document.getElementById('modal-tab-pro').addEventListener('click', () => switchModalTab('pro'));
  document.getElementById('btn-use-standard').addEventListener('click', () => {
    appState.mode = 'standard';
    saveModeSettings();
    updateModeUI();
    document.getElementById('modal-mode').classList.add('hidden');
    showToast('Đang sử dụng Bản Thường.');
  });

  document.getElementById('btn-save-test-key').addEventListener('click', async () => {
    const key = document.getElementById('input-api-key').value.trim();
    const model = document.getElementById('select-ai-model').value;
    const statusEl = document.getElementById('api-key-status');
    if (key.length < 15) {
      statusEl.className = 'text-xs text-rose-600 font-semibold';
      statusEl.textContent = 'API key có vẻ chưa đúng. Hãy kiểm tra chuỗi bắt đầu bằng AIza...';
      return;
    }
    statusEl.className = 'text-xs text-violet-700 font-semibold';
    statusEl.textContent = 'Đang kiểm tra kết nối Gemini API...';
    const prevKey = appState.apiKey;
    const prevModel = appState.aiModel;
    appState.apiKey = key;
    appState.aiModel = model;
    try {
      await callGeminiJSON('Trả về JSON ngắn: {"ok": true}');
      appState.mode = 'pro';
      saveModeSettings();
      updateModeUI();
      statusEl.className = 'text-xs text-emerald-700 font-semibold';
      statusEl.textContent = 'Kết nối thành công! Đã kích hoạt Bản Cao.';
      setTimeout(() => document.getElementById('modal-mode').classList.add('hidden'), 650);
    } catch (err) {
      appState.apiKey = prevKey;
      appState.aiModel = prevModel;
      statusEl.className = 'text-xs text-rose-600 font-semibold';
      statusEl.textContent = 'Không kết nối được: ' + err.message;
    }
  });

  document.getElementById('btn-clear-key').addEventListener('click', () => {
    appState.apiKey = '';
    appState.mode = 'standard';
    document.getElementById('input-api-key').value = '';
    document.getElementById('api-key-status').textContent = 'Đã xóa API key khỏi trình duyệt.';
    saveModeSettings();
    updateModeUI();
  });

  // QR modal controls
  document.getElementById('btn-open-qr').addEventListener('click', () => {
    document.getElementById('modal-qr').classList.remove('hidden');
    const input = document.getElementById('input-qr-url');
    if (!input.value && /^https?:\/\//i.test(window.location.href)) {
      input.value = window.location.href;
      renderQRCode(window.location.href);
    }
  });
  document.getElementById('btn-close-qr').addEventListener('click', () => document.getElementById('modal-qr').classList.add('hidden'));
  document.getElementById('btn-gen-qr').addEventListener('click', () => {
    renderQRCode(document.getElementById('input-qr-url').value);
  });

  // Start lesson & nav
  document.getElementById('btn-generate-lessons').addEventListener('click', () => {
    showView('view-generating');
    setTimeout(() => {
      const newLesson = generateNonDuplicateLesson(appState.selectedSkill, appState.selectedTopic);
      startLesson(newLesson);
    }, 400);
  });
  const btnHome = document.getElementById('btn-nav-home');
  if (btnHome) btnHome.addEventListener('click', goHome);
  const brandHome = document.getElementById('brand-home-link');
  if (brandHome) brandHome.addEventListener('click', goHome);
  const btnLessonBack = document.getElementById('btn-lesson-back');
  if (btnLessonBack) {
    btnLessonBack.addEventListener('click', () => {
      if (appState.currentPart === 2) {
        window.speechSynthesis && window.speechSynthesis.cancel();
        appState.currentPart = 1;
        renderCurrentPart();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        goHome();
      }
    });
  }
  const stepPill1 = document.getElementById('step-pill-1');
  if (stepPill1) {
    stepPill1.addEventListener('click', () => {
      if (appState.currentPart === 2) {
        window.speechSynthesis && window.speechSynthesis.cancel();
        appState.currentPart = 1;
        renderCurrentPart();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
  document.getElementById('btn-nav-setup').addEventListener('click', goHome);
  document.getElementById('btn-nav-library').addEventListener('click', () => {
    clearInterval(appState.timerInterval);
    window.speechSynthesis && window.speechSynthesis.cancel();
    renderLibrary();
    showView('view-library');
  });
  document.getElementById('btn-lib-new-session').addEventListener('click', () => showView('view-setup'));
  document.getElementById('btn-summary-new').addEventListener('click', () => showView('view-setup'));
  document.getElementById('btn-summary-library').addEventListener('click', () => {
    renderLibrary();
    showView('view-library');
  });
  document.getElementById('btn-summary-replay').addEventListener('click', () => {
    if (appState.currentLesson) startLesson(appState.currentLesson);
  });

  if (window.lucide) lucide.createIcons();
});
