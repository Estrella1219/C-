/* C++ 像素学习地图：地图渲染、进度、成就、节点详情 */
const NODE_MAP = Object.fromEntries(NODES.map(n => [n.id, n]));
const STORAGE_KEY = "cpp-pixel-map-v1";

const KIND_LABEL = {
  syntax: "语法",
  toolbox: "工具箱",
  think: "解题思维",
  book: "书摘"
};

const ZONE_LABEL = {
  syntax: "语法与工具箱",
  think: "解题思维",
  book: "C++ Primer Plus"
};

const COLOR = {
  syntax: "#5e9b3f",
  toolbox: "#4e97b5",
  think: "#e58b32",
  book: "#8e79c7"
};

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 1200;
const BOOK_ZONE_TOP = 760;

const CPP_BOOK_POSITIONS = [
  [120, 840], [312, 840], [504, 840], [696, 840], [888, 840], [1080, 840],
  [120, 960], [312, 960], [504, 960], [696, 960], [888, 960], [1080, 960],
  [120, 1080], [312, 1080], [504, 1080], [696, 1080], [888, 1080], [1080, 1080]
];

const CPP_BOOK_NODE_LINKS = [
  ["cpp2", "basics"], ["cpp3", "basics"],
  ["cpp4", "array"], ["cpp4", "pointer"],
  ["cpp7", "func"], ["cpp8", "func"], ["cpp9", "pointer"],
  ["cpp10", "class"], ["cpp12", "class"], ["cpp13", "class"],
  ["cpp16", "vector"], ["cpp16", "setmap"], ["cpp16", "stack"], ["cpp16", "sort"],
  ["cpp17", "array"], ["cpp18", "pointer"], ["cpp18", "class"], ["cpp18", "vector"]
];

function integrateCppBookNodes() {
  if (typeof CPP_BOOK_CHAPTERS === "undefined") return;

  CPP_BOOK_CHAPTERS.forEach((chapter, index) => {
    const position = CPP_BOOK_POSITIONS[index] || [120, 840];
    const node = {
      id: chapter.id,
      zone: "book",
      kind: "book",
      icon: String(chapter.no).padStart(2, "0"),
      title: chapter.title,
      mapTitle: chapter.shortTitle || chapter.title,
      sub: "C++ Primer Plus",
      x: position[0],
      y: position[1],
      desc: chapter.summary,
      points: chapter.points || [],
      code: chapter.code || "",
      output: chapter.output || ""
    };

    NODES.push(node);
    NODE_MAP[node.id] = node;
  });

  CPP_BOOK_CHAPTERS.forEach((chapter, index) => {
    if (index > 0) {
      EDGES.push([CPP_BOOK_CHAPTERS[index - 1].id, chapter.id]);
    }
  });

  CPP_BOOK_NODE_LINKS.forEach(edge => EDGES.push(edge));
}

integrateCppBookNodes();

const PROOF_DB = "cpp-learning-map-proofs";
const PROOF_STORE = "proofs";
const PROOF_FALLBACK_PREFIX = "cpp-map-proof-";

function isImageFile(file) {
  return file.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|bmp)$/i.test(file.name);
}

function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function openProofDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }

    const request = indexedDB.open(PROOF_DB, 1);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PROOF_STORE)) {
        db.createObjectStore(PROOF_STORE, { keyPath: "nodeId" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveProof(nodeId, record) {
  const payload = { ...record, nodeId, time: Date.now() };

  try {
    const db = await openProofDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(PROOF_STORE, "readwrite");
      tx.objectStore(PROOF_STORE).put(payload);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return;
  } catch (err) {
    /* 浏览器不支持 IndexedDB 时，退回 localStorage */
    localStorage.setItem(PROOF_FALLBACK_PREFIX + nodeId, JSON.stringify(payload));
  }
}

async function loadProof(nodeId) {
  try {
    const db = await openProofDB();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(PROOF_STORE, "readonly");
      const request = tx.objectStore(PROOF_STORE).get(nodeId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    if (record) return record;
  } catch (err) {
    /* 继续尝试 localStorage */
  }

  try {
    const raw = localStorage.getItem(PROOF_FALLBACK_PREFIX + nodeId);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

async function clearProofs() {
  try {
    const db = await openProofDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(PROOF_STORE, "readwrite");
      tx.objectStore(PROOF_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    /* 忽略，继续清 localStorage */
  }

  try {
    const keys = [];
    for (let i = 0; i < localStorage.length; ++i) {
      const key = localStorage.key(i);
      if (key && key.startsWith(PROOF_FALLBACK_PREFIX)) keys.push(key);
    }
    keys.forEach(key => localStorage.removeItem(key));
  } catch (err) {
    /* 忽略 */
  }
}

const CPP_KEYWORDS = new Set([
  "int", "long", "short", "char", "bool", "double", "float", "void",
  "return", "if", "else", "for", "while", "do", "break", "continue",
  "const", "auto", "class", "struct", "public", "private", "protected",
  "true", "false", "using", "namespace", "include", "static", "new",
  "delete", "this", "template", "typename", "operator", "default"
]);

const CPP_TYPES = new Set([
  "string", "vector", "set", "map", "queue", "stack", "priority_queue",
  "unordered_map", "unordered_set", "pair", "long long"
]);

if (typeof SYNTAX_DEEP !== "undefined") {
  Object.entries(SYNTAX_DEEP).forEach(([id, extra]) => {
    const node = NODE_MAP[id];
    if (!node) return;
    if (extra.morePoints) node.points = [...node.points, ...extra.morePoints];
    if (extra.deep) node.deep = extra.deep;
    if (extra.pitfalls) node.pitfalls = extra.pitfalls;
  });
}

const state = loadState();

let searchQuery = "";
let activeFilter = "all";
const SEARCH_TEXT = new Map();

function buildSearchIndex() {
  NODES.forEach(node => {
    const practice = (typeof PRACTICE !== "undefined" && PRACTICE[node.id]) || [];
    const deep = node.deep || [];
    const pitfalls = node.pitfalls || [];
    const problems = node.problems || [];

    const parts = [
      node.title,
      node.sub,
      node.desc,
      ...(node.points || []),
      ...deep.flatMap(section => [section.title, section.body]),
      ...pitfalls.flatMap(item => [item.title, item.wrong, item.right, item.why]),
      ...problems.flatMap(item => [item.title, item.text, item.hint]),
      ...practice.flatMap(item => [item.source, item.title, item.note])
    ];

    SEARCH_TEXT.set(node.id, parts.join(" ").toLowerCase());
  });
}

function freshState() {
  return { done: [], selected: "basics", proofs: [], mistakes: [] };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const data = JSON.parse(raw);
    return {
      done: Array.isArray(data.done) ? data.done.filter(id => NODE_MAP[id]) : [],
      selected: NODE_MAP[data.selected] ? data.selected : "basics",
      proofs: Array.isArray(data.proofs) ? data.proofs.filter(id => NODE_MAP[id]) : [],
      mistakes: Array.isArray(data.mistakes)
        ? data.mistakes.filter(item => item && NODE_MAP[item.nodeId])
        : []
    };
  } catch (err) {
    return freshState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    /* 本地文件或隐私模式下可能无法写入，忽略即可 */
  }
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInline(text) {
  return esc(text).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
}

function formatDate(time) {
  if (!time) return "";
  return new Date(time).toLocaleString("zh-CN");
}

function outputBlockHtml(text) {
  return `
    <div class="output-shell">
      <div class="output-label">运行结果（示例）</div>
      <pre class="output-pre">${esc(text)}</pre>
    </div>
  `;
}

/* 轻量 C++ 高亮：注释、字符串、关键字和数字 */
function highlightCpp(code) {
  const re = /(\/\/.*$)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])*')|\b(\d+)\b|\b([A-Za-z_]\w*)\b/g;

  return code.split("\n").map(line => {
    let out = "";
    let last = 0;
    let match;

    while ((match = re.exec(line)) !== null) {
      out += esc(line.slice(last, match.index));
      const token = match[0];

      if (match[1]) {
        out += `<span class="tok-comment">${esc(token)}</span>`;
      } else if (match[2] || match[3]) {
        out += `<span class="tok-string">${esc(token)}</span>`;
      } else if (match[4]) {
        out += `<span class="tok-number">${esc(token)}</span>`;
      } else if (CPP_KEYWORDS.has(token)) {
        out += `<span class="tok-keyword">${esc(token)}</span>`;
      } else if (CPP_TYPES.has(token)) {
        out += `<span class="tok-type">${esc(token)}</span>`;
      } else {
        out += esc(token);
      }

      last = match.index + token.length;
    }

    out += esc(line.slice(last));
    return `<span class="code-line">${out || " "}</span>`;
  }).join("\n");
}

function neighborsOf(id) {
  const ids = new Set();
  EDGES.forEach(([a, b]) => {
    if (a === id) ids.add(b);
    if (b === id) ids.add(a);
  });
  return [...ids].map(x => NODE_MAP[x]).filter(Boolean);
}

function renderMap() {
  const map = document.getElementById("map");

  const edgesSvg = EDGES.map(([a, b]) => {
    const na = NODE_MAP[a];
    const nb = NODE_MAP[b];
    if (!na || !nb) return "";
    return `<line class="edge" data-a="${esc(a)}" data-b="${esc(b)}" x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}"></line>`;
  }).join("");

  map.innerHTML = `
    <svg class="map-svg" viewBox="0 0 1200 1200" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id="zoneGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur"></feGaussianBlur>
          <feMerge><feMergeNode in="blur"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
        </filter>
      </defs>

      <rect x="24" y="24" width="656" height="712" rx="4"
            fill="rgba(250,235,196,0.22)" stroke="#f1d27a" stroke-dasharray="8 8"></rect>
      <rect x="716" y="24" width="460" height="712" rx="4"
            fill="rgba(244,163,76,0.18)" stroke="#f6c96b" stroke-dasharray="8 8"></rect>
      <rect x="24" y="760" width="1152" height="400" rx="4"
            fill="rgba(142,121,199,0.16)" stroke="#c5b8ea" stroke-dasharray="8 8"></rect>

      <text x="42" y="42" class="map-zone-label" fill="#fff1c9">SYNTAX FARM</text>
      <text x="42" y="724" class="map-zone-sub" fill="#f7e4b9">语法 / STL / 数据结构</text>
      <text x="734" y="42" class="map-zone-label" fill="#ffe2a2">THINKING GROVE</text>
      <text x="734" y="724" class="map-zone-sub" fill="#f7e4b9">模拟 / 贪心 / 图 / 数论</text>
      <text x="42" y="782" class="map-zone-label" fill="#eee8ff">C++ PRIMER PLUS</text>
      <text x="42" y="1148" class="map-zone-sub" fill="#f3efff">18章 / 类 / 继承 / STL / 文件 / C++11</text>

      ${edgesSvg}
    </svg>
  `;

  const doneSet = new Set(state.done);

  NODES.forEach(node => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `node kind-${node.kind}`;
    button.dataset.id = node.id;
    button.style.left = `${(node.x / MAP_WIDTH) * 100}%`;
    button.style.top = `${(node.y / MAP_HEIGHT) * 100}%`;
    button.setAttribute("aria-label", `${node.title}：${node.sub}`);
    button.innerHTML = `
      <span class="node-icon">${esc(node.icon)}</span>
      <span class="node-text">
        <span class="node-title">${esc(node.mapTitle || node.title)}</span>
        <span class="node-sub">${esc(node.sub)}</span>
      </span>
      <span class="node-check" aria-hidden="true">✓</span>
      <span class="node-mistake" aria-hidden="true">!</span>
    `;

    if (doneSet.has(node.id)) button.classList.add("done");
    if (node.id === state.selected) button.classList.add("selected");
    if (state.mistakes.some(item => item.nodeId === node.id)) button.classList.add("has-mistake");
    map.appendChild(button);
  });
}

function selectNode(id, open = false) {
  if (!NODE_MAP[id]) return;

  state.selected = id;
  saveState();

  document.querySelectorAll(".node").forEach(button => {
    button.classList.toggle("selected", button.dataset.id === id);
  });

  document.querySelectorAll(".edge").forEach(line => {
    const active = line.dataset.a === id || line.dataset.b === id;
    line.classList.toggle("active", active);
  });

  renderDetail();

  if (open) {
    openDetailPanel();
  }
}

function openDetailPanel() {
  const node = NODE_MAP[state.selected];
  const overlay = document.getElementById("detailOverlay");
  const detail = document.getElementById("detail");

  if (!node || !overlay) return;

  const sub = document.getElementById("detailTopSub");
  if (sub) sub.textContent = `${node.title} · ${node.sub}`;

  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  detail.scrollTop = 0;

  const closeButton = document.getElementById("closeDetail");
  if (closeButton) closeButton.focus();
}

function closeDetailPanel() {
  const overlay = document.getElementById("detailOverlay");
  if (!overlay) return;

  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  const selected = document.querySelector(".node.selected");
  if (selected) selected.focus();
}

function renderDetail() {
  const detail = document.getElementById("detail");
  const node = NODE_MAP[state.selected];
  if (!node) return;

  const problems = node.problems || [];
  const practice = (typeof PRACTICE !== "undefined" && PRACTICE[node.id]) || [];
  const related = neighborsOf(node.id);
  const nodeMistakes = state.mistakes
    .filter(item => item.nodeId === node.id)
    .sort((a, b) => (b.time || 0) - (a.time || 0));

  detail.style.setProperty("--node-color", COLOR[node.kind]);

  const codeBlocks = [];
  const codeBlockHtml = (code, label) => {
    const index = codeBlocks.length;
    codeBlocks.push(code);
    return `
      <div class="code-shell">
        <div class="code-top">
          <span>${esc(label)}</span>
          <button class="copy-btn" type="button" data-code-index="${index}">复制</button>
        </div>
        <pre><code>${highlightCpp(code)}</code></pre>
      </div>
    `;
  };

  const deepHtml = (node.deep || []).map((section, index) => `
    <div class="section-title">${esc(section.title)}</div>
    <div class="deep-body">${formatInline(section.body)}</div>
    ${section.code ? codeBlockHtml(section.code, section.file || `example-${index + 1}.cpp`) : ""}
    ${section.output ? outputBlockHtml(section.output) : ""}
  `).join("");

  const pitfallHtml = (node.pitfalls || []).map(item => `
    <div class="pitfall-card">
      <h4>${esc(item.title)}</h4>
      <div class="pitfall-line bad"><span>✗</span><code>${esc(item.wrong)}</code></div>
      <div class="pitfall-line good"><span>✓</span><code>${esc(item.right)}</code></div>
      <p>${formatInline(item.why)}</p>
    </div>
  `).join("");

  const problemHtml = problems.map(problem => `
    <article class="problem">
      <h3>${esc(problem.title)}</h3>
      <p>${formatInline(problem.text)}</p>
      <details>
        <summary>看思路</summary>
        <p>${formatInline(problem.hint)}</p>
      </details>
    </article>
  `).join("");

  const practiceHtml = practice.map(item => {
    const sourceClass = item.source === "洛谷" ? "luogu" : "leetcode";
    return `
      <a class="practice-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
        <span class="practice-source ${sourceClass}">${esc(item.source)}</span>
        <span class="practice-main">
          <strong>${esc(item.title)}</strong>
          <small>${esc(item.note)}</small>
        </span>
        <span class="practice-arrow" aria-hidden="true">↗</span>
      </a>
    `;
  }).join("");

  const mistakeHtml = nodeMistakes.map(item => `
    <div class="mistake-item">
      <p>${formatInline(item.text || "")}</p>
      <div class="mistake-meta">
        <span>${esc(formatDate(item.time))}</span>
        <button class="mistake-del" type="button" data-mistake-id="${esc(item.id)}">删除</button>
      </div>
    </div>
  `).join("");

  detail.innerHTML = `
    <div class="detail-head">
      <div class="detail-kicker">
        <span class="kind-pill">${esc(KIND_LABEL[node.kind])}</span>
        <span>${esc(ZONE_LABEL[node.zone])}</span>
      </div>

      <div class="detail-title-row">
        <div class="detail-icon">${esc(node.icon)}</div>
        <div>
          <h2 id="detailTitle">${esc(node.title)}</h2>
          <div class="detail-sub">${esc(node.sub)}</div>
        </div>
      </div>
    </div>

    <div class="detail-body">
      <p class="desc">${formatInline(node.desc)}</p>

      <div class="section-title">关键要点</div>
      <ul class="point-list">
        ${node.points.map(point => `<li>${formatInline(point)}</li>`).join("")}
      </ul>

      ${node.code ? `
        <div class="section-title">${node.zone === "think" ? "核心模板" : "示例代码"}</div>
        ${codeBlockHtml(node.code, `${node.id}.cpp`)}
        ${node.output ? outputBlockHtml(node.output) : ""}
      ` : ""}

      ${deepHtml}

      ${pitfallHtml ? `
        <div class="section-title">易错点</div>
        <div class="pitfall-list">${pitfallHtml}</div>
      ` : ""}

      ${practice.length ? `
        <div class="section-title">推荐题目</div>
        <div class="practice-list">${practiceHtml}</div>
      ` : ""}

      <div class="section-title">我的错题</div>
      <div class="mistake-area">
        ${nodeMistakes.length
          ? `<div class="mistake-list">${mistakeHtml}</div>`
          : `<div class="mistake-empty">这个知识点还没有错题记录。</div>`}
        <textarea id="mistakeText" class="mistake-text"
                  placeholder="记一下：我哪里错了 / 正确思路是什么..."></textarea>
        <button id="addMistakeBtn" class="proof-btn" type="button">记下这个坑</button>
      </div>

      ${problems.length ? `
        <div class="section-title">本卷练习</div>
        <div class="problems">${problemHtml}</div>
      ` : ""}

      <div class="section-title">完成证明</div>
      <div class="proof-area" id="proofArea">
        <div class="proof-loading">读取证明中...</div>
      </div>

      <div class="section-title">关联节点</div>
      <div class="chips">
        ${related.map(item => `
          <button class="chip" type="button" data-id="${esc(item.id)}">
            ${esc(item.icon)} ${esc(item.title)}
          </button>
        `).join("")}
      </div>
    </div>
  `;

  detail.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => selectNode(chip.dataset.id));
  });

  detail.querySelectorAll(".copy-btn").forEach(button => {
    const index = Number(button.dataset.codeIndex);
    button.addEventListener("click", () => copyCode(codeBlocks[index] || "", button));
  });

  const addMistakeBtn = document.getElementById("addMistakeBtn");
  if (addMistakeBtn) {
    addMistakeBtn.addEventListener("click", () => addMistake(node.id));
  }

  detail.querySelectorAll(".mistake-del").forEach(button => {
    button.addEventListener("click", () => deleteMistake(button.dataset.mistakeId));
  });

  renderProofArea(node.id);
}

async function renderProofArea(nodeId) {
  const area = document.getElementById("proofArea");
  if (!area) return;

  let proof = null;
  try {
    proof = await loadProof(nodeId);
  } catch (err) {
    proof = null;
  }

  if (!area.isConnected || state.selected !== nodeId) return;

  const isDone = state.done.includes(nodeId);
  let preview = "";

  if (proof) {
    const date = proof.time ? new Date(proof.time).toLocaleString("zh-CN") : "";
    if (proof.type === "image") {
      preview = `
        <div class="proof-card">
          <div class="proof-status">✓ 已提交证明</div>
          <img class="proof-image" src="${esc(proof.data || "")}" alt="完成证明">
          <div class="proof-meta">${esc(proof.name || "图片")} · ${esc(date)}</div>
        </div>
      `;
    } else {
      preview = `
        <div class="proof-card">
          <div class="proof-status">✓ 已提交证明</div>
          <pre class="proof-code">${esc(proof.text || "")}</pre>
          <div class="proof-meta">${esc(proof.name || "代码")} · ${esc(date)}</div>
        </div>
      `;
    }
  }

  const buttonText = proof
    ? "更换证明（不重复奖励）"
    : isDone
      ? "上传证明"
      : "提交证明，领取 +20 XP";

  area.innerHTML = `
    ${preview}
    <div class="proof-form">
      <label class="proof-label" for="proofFile">上传截图 / 代码文件</label>
      <input id="proofFile" class="proof-file" type="file"
             accept="image/*,.cpp,.cc,.c,.cs,.txt,.py,.java">
      <textarea id="proofText" class="proof-text"
                placeholder="也可以直接粘贴代码..."></textarea>
      <button id="proofBtn" class="proof-btn" type="button">${buttonText}</button>
      <div class="proof-hint">支持图片或代码文件；每个知识点只能领取一次奖励。</div>
    </div>
  `;

  const button = document.getElementById("proofBtn");
  if (button) {
    button.addEventListener("click", () => handleProofSubmit(nodeId));
  }
}

async function handleProofSubmit(nodeId) {
  const fileInput = document.getElementById("proofFile");
  const textarea = document.getElementById("proofText");
  const file = fileInput && fileInput.files ? fileInput.files[0] : null;
  const pasted = textarea ? textarea.value.trim() : "";

  if (!file && !pasted) {
    showToast("请上传图片/代码文件，或粘贴代码");
    return;
  }

  const wasDone = state.done.includes(nodeId);

  try {
    let record;

    if (file) {
      if (file.size > 6 * 1024 * 1024) {
        showToast("文件太大，请压缩到 6MB 以内");
        return;
      }

      if (isImageFile(file)) {
        record = {
          type: "image",
          name: file.name,
          data: await fileToDataURL(file)
        };
      } else {
        record = {
          type: "code",
          name: file.name,
          text: await file.text()
        };
      }
    } else {
      record = {
        type: "code",
        name: "粘贴的代码",
        text: pasted
      };
    }

    await saveProof(nodeId, record);

    if (!state.proofs.includes(nodeId)) state.proofs.push(nodeId);
    if (!state.done.includes(nodeId)) state.done.push(nodeId);

    saveState();
    refresh();
    showToast(wasDone ? "证明已更新" : "点亮节点！+20 XP");
  } catch (err) {
    showToast("保存失败，请重试或换小一点的文件");
  }
}

function addMistake(nodeId) {
  const textarea = document.getElementById("mistakeText");
  const text = textarea ? textarea.value.trim() : "";

  if (!text) {
    showToast("先写一小句：错在哪里？");
    if (textarea) textarea.focus();
    return;
  }

  state.mistakes.unshift({
    id: `${Date.now()}${Math.random().toString(36).slice(2, 7)}`,
    nodeId,
    text,
    time: Date.now()
  });

  saveState();
  refresh();

  const notebook = document.getElementById("mistakeOverlay");
  if (notebook && notebook.classList.contains("show")) renderMistakePanel();

  showToast("错题已记下");
}

function deleteMistake(mistakeId) {
  const index = state.mistakes.findIndex(item => item.id === mistakeId);
  if (index < 0) return;

  state.mistakes.splice(index, 1);
  saveState();
  refresh();

  const notebook = document.getElementById("mistakeOverlay");
  if (notebook && notebook.classList.contains("show")) renderMistakePanel();

  showToast("已删除这条错题");
}

function clearMistakes() {
  if (!state.mistakes.length) {
    showToast("错题本已经是空的");
    return;
  }

  if (!window.confirm("确定清空全部错题吗？")) return;

  state.mistakes = [];
  saveState();
  refresh();
  renderMistakePanel();
  showToast("错题本已清空");
}

function openMistakePanel() {
  const detailOverlay = document.getElementById("detailOverlay");
  const bookOverlay = document.getElementById("bookOverlay");
  const githubOverlay = document.getElementById("githubOverlay");
  const cppBookOverlay = document.getElementById("cppBookOverlay");
  if (detailOverlay && detailOverlay.classList.contains("show")) closeDetailPanel();
  if (bookOverlay && bookOverlay.classList.contains("show")) closeBookPanel();
  if (githubOverlay && githubOverlay.classList.contains("show")) closeGithubPanel();
  if (cppBookOverlay && cppBookOverlay.classList.contains("show")) closeCppBookPanel();

  renderMistakePanel();

  const overlay = document.getElementById("mistakeOverlay");
  if (!overlay) return;

  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  const closeButton = document.getElementById("closeMistakes");
  if (closeButton) closeButton.focus();
}

function closeMistakePanel() {
  const overlay = document.getElementById("mistakeOverlay");
  if (!overlay) return;

  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  const trigger = document.getElementById("mistakeBtn");
  if (trigger) trigger.focus();
}

function renderMistakePanel() {
  const body = document.getElementById("mistakeBody");
  if (!body) return;

  const modules = new Set(state.mistakes.map(item => item.nodeId)).size;
  const sub = document.getElementById("mistakeTopSub");
  if (sub) sub.textContent = `${state.mistakes.length} 条记录 · ${modules} 个模块`;

  body.innerHTML = `
    <div class="mistake-toolbar">
      <div class="search-wrap notebook-search">
        <span class="search-icon" aria-hidden="true">⌕</span>
        <input id="mistakeSearch" type="search" autocomplete="off"
               placeholder="在错题本里搜索：空指针、unique、getline...">
      </div>
      <span id="mistakeSummary" class="search-count"></span>
      <button id="clearMistakesBtn" class="chip danger" type="button">清空错题本</button>
    </div>
    <div id="mistakeList" class="notebook-list"></div>
  `;

  const search = document.getElementById("mistakeSearch");
  if (search) search.addEventListener("input", updateMistakeList);

  const clearButton = document.getElementById("clearMistakesBtn");
  if (clearButton) clearButton.addEventListener("click", clearMistakes);

  updateMistakeList();
}

function updateMistakeList() {
  const list = document.getElementById("mistakeList");
  const summary = document.getElementById("mistakeSummary");
  if (!list) return;

  const input = document.getElementById("mistakeSearch");
  const query = (input ? input.value : "").trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);

  const groups = NODES.map(node => {
    const items = state.mistakes
      .filter(item => item.nodeId === node.id)
      .filter(item => {
        if (!terms.length) return true;
        const hay = `${SEARCH_TEXT.get(node.id) || ""} ${item.text}`.toLowerCase();
        return terms.every(term => hay.includes(term));
      })
      .sort((a, b) => (b.time || 0) - (a.time || 0));

    return { node, items };
  }).filter(group => group.items.length);

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  if (summary) {
    summary.textContent = query
      ? `找到 ${total} / ${state.mistakes.length} 条`
      : `${state.mistakes.length} 条 · ${groups.length} 个模块`;
  }

  if (!state.mistakes.length) {
    list.innerHTML = `
      <div class="notebook-empty">
        <strong>错题本还是空的</strong>
        <p>打开任意节点的手账，在“我的错题”里记下你踩过的坑。</p>
      </div>
    `;
    return;
  }

  if (!groups.length) {
    list.innerHTML = `
      <div class="notebook-empty">
        <strong>没有找到相关错题</strong>
        <p>换一个关键词试试。</p>
      </div>
    `;
    return;
  }

  list.innerHTML = groups.map(group => {
    const node = group.node;
    const items = group.items.map(item => `
      <div class="notebook-item">
        <p>${formatInline(item.text)}</p>
        <div class="mistake-meta">
          <span>${esc(formatDate(item.time))}</span>
          <button class="mistake-del" type="button" data-mistake-id="${esc(item.id)}">删除</button>
        </div>
      </div>
    `).join("");

    return `
      <section class="notebook-group">
        <div class="notebook-group-head">
          <div class="notebook-node">
            <span class="notebook-node-icon" style="background:${COLOR[node.kind]}">${esc(node.icon)}</span>
            <div>
              <strong>${esc(node.title)}</strong>
              <small>${esc(node.sub)}</small>
            </div>
          </div>
          <button class="chip notebook-review" type="button" data-review="${esc(node.id)}">去复习</button>
        </div>
        <div class="notebook-items">${items}</div>
      </section>
    `;
  }).join("");

  list.querySelectorAll(".mistake-del").forEach(button => {
    button.addEventListener("click", () => deleteMistake(button.dataset.mistakeId));
  });

  list.querySelectorAll(".notebook-review").forEach(button => {
    button.addEventListener("click", () => {
      const nodeId = button.dataset.review;
      closeMistakePanel();
      selectNode(nodeId, true);
    });
  });
}

function openBookPanel() {
  const detailOverlay = document.getElementById("detailOverlay");
  const mistakeOverlay = document.getElementById("mistakeOverlay");
  const githubOverlay = document.getElementById("githubOverlay");
  const cppBookOverlay = document.getElementById("cppBookOverlay");
  if (detailOverlay && detailOverlay.classList.contains("show")) closeDetailPanel();
  if (mistakeOverlay && mistakeOverlay.classList.contains("show")) closeMistakePanel();
  if (githubOverlay && githubOverlay.classList.contains("show")) closeGithubPanel();
  if (cppBookOverlay && cppBookOverlay.classList.contains("show")) closeCppBookPanel();

  renderBookPanel();

  const overlay = document.getElementById("bookOverlay");
  if (!overlay) return;

  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  const closeButton = document.getElementById("closeBook");
  if (closeButton) closeButton.focus();
}

function closeBookPanel() {
  const overlay = document.getElementById("bookOverlay");
  if (!overlay) return;

  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  const trigger = document.getElementById("bookBtn");
  if (trigger) trigger.focus();
}

function bookChapterHtml(chapter, open) {
  return `
    <details class="book-card" data-chapter="${esc(chapter.id)}" ${open ? "open" : ""}>
      <summary>
        <span class="book-no">第${chapter.no}章</span>
        <strong>${esc(chapter.title)}</strong>
        ${chapter.priority ? `<span class="book-priority-tag">重点</span>` : ""}
      </summary>
      <div class="book-card-body">
        <p class="book-summary">${formatInline(chapter.summary)}</p>
        <ul class="book-points">
          ${chapter.points.map(point => `<li>${formatInline(point)}</li>`).join("")}
        </ul>
        ${chapter.code ? `<pre class="book-code"><code>${highlightCpp(chapter.code)}</code></pre>` : ""}
        ${chapter.output ? outputBlockHtml(chapter.output) : ""}
        ${chapter.cpp ? `<div class="book-bridge"><strong>C++ 对照</strong><p>${formatInline(chapter.cpp)}</p></div>` : ""}
      </div>
    </details>
  `;
}

function renderBookPanel() {
  const body = document.getElementById("bookBody");
  if (!body || typeof BOOK_CHAPTERS === "undefined") return;

  const sub = document.getElementById("bookTopSub");
  if (sub) {
    sub.textContent = `${BOOK_CHAPTERS.length} 章 · ${BOOK_PARTS.length} 个部分 · C → C++ 对照`;
  }

  const priority = BOOK_CHAPTERS.filter(chapter => chapter.priority);
  const priorityHtml = priority.map(chapter => `
    <button class="priority-chip" type="button" data-open-chapter="${esc(chapter.id)}">
      第${chapter.no}章 ${esc(chapter.title)}
    </button>
  `).join("");

  const diffHtml = BOOK_CPP_DIFF.map(row => `
    <tr>
      <td>${esc(row.c)}</td>
      <td>${esc(row.cpp)}</td>
      <td>${formatInline(row.note)}</td>
    </tr>
  `).join("");

  body.innerHTML = `
    <div class="book-hero">
      <div class="book-warning">${formatInline(BOOK_META.warning)}</div>
      <p>${formatInline(BOOK_META.intro)}</p>
      <div class="book-priority">
        <strong>先看重点：</strong>
        ${priorityHtml}
      </div>
    </div>

    <div class="book-toolbar">
      <div class="search-wrap notebook-search">
        <span class="search-icon" aria-hidden="true">⌕</span>
        <input id="bookSearch" type="search" autocomplete="off"
               placeholder="搜索书摘：指针、malloc、文件、位运算...">
      </div>
      <button id="bookExpand" class="chip" type="button">展开全部</button>
      <button id="bookCollapse" class="chip" type="button">收起全部</button>
      <span id="bookSummary" class="search-count"></span>
    </div>

    <div id="bookList" class="book-list"></div>

    <div class="section-title">C 与 C++ 对照</div>
    <table class="cpp-diff-table">
      <thead>
        <tr><th>C 语言</th><th>C++</th><th>说明</th></tr>
      </thead>
      <tbody>${diffHtml}</tbody>
    </table>
  `;

  const search = document.getElementById("bookSearch");
  if (search) search.addEventListener("input", updateBookList);

  const expand = document.getElementById("bookExpand");
  if (expand) {
    expand.addEventListener("click", () => {
      document.querySelectorAll("#bookList .book-card").forEach(card => {
        card.open = true;
      });
    });
  }

  const collapse = document.getElementById("bookCollapse");
  if (collapse) {
    collapse.addEventListener("click", () => {
      document.querySelectorAll("#bookList .book-card").forEach(card => {
        card.open = false;
      });
    });
  }

  document.querySelectorAll(".priority-chip").forEach(button => {
    button.addEventListener("click", () => {
      const chapterId = button.dataset.openChapter;
      const card = document.querySelector(`#bookList .book-card[data-chapter="${chapterId}"]`);
      if (card) {
        card.open = true;
        card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  updateBookList();
}

function updateBookList() {
  const list = document.getElementById("bookList");
  const summary = document.getElementById("bookSummary");
  if (!list) return;

  const input = document.getElementById("bookSearch");
  const query = (input ? input.value : "").trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);

  const groups = BOOK_PARTS.map(part => {
    const chapters = part.chapters
      .map(id => BOOK_CHAPTERS.find(chapter => chapter.id === id))
      .filter(Boolean)
      .filter(chapter => {
        if (!terms.length) return true;
        const hay = [
          chapter.title,
          chapter.summary,
          ...(chapter.points || []),
          chapter.cpp || "",
          chapter.code || ""
        ].join(" ").toLowerCase();
        return terms.every(term => hay.includes(term));
      });

    return { part, chapters };
  }).filter(group => group.chapters.length);

  const total = groups.reduce((sum, group) => sum + group.chapters.length, 0);
  if (summary) {
    summary.textContent = query
      ? `找到 ${total} / ${BOOK_CHAPTERS.length} 章`
      : `显示 ${total} / ${BOOK_CHAPTERS.length} 章`;
  }

  if (!groups.length) {
    list.innerHTML = `
      <div class="book-empty">
        <strong>没有找到相关章节</strong>
        <p>试试：指针、malloc、文件、结构体、位运算。</p>
      </div>
    `;
    return;
  }

  list.innerHTML = groups.map(group => `
    <section class="book-part">
      <h3>${esc(group.part.title)}</h3>
      ${group.chapters.map(chapter => bookChapterHtml(chapter, Boolean(query))).join("")}
    </section>
  `).join("");
}

function scrollToBookZone() {
  const map = document.getElementById("map");
  if (!map) return;

  const rect = map.getBoundingClientRect();
  const target = window.scrollY + rect.top + rect.height * (BOOK_ZONE_TOP / MAP_HEIGHT) - 90;
  window.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
}

function focusCppBookZone() {
  const detailOverlay = document.getElementById("detailOverlay");
  const mistakeOverlay = document.getElementById("mistakeOverlay");
  const bookOverlay = document.getElementById("bookOverlay");
  const githubOverlay = document.getElementById("githubOverlay");
  if (detailOverlay && detailOverlay.classList.contains("show")) closeDetailPanel();
  if (mistakeOverlay && mistakeOverlay.classList.contains("show")) closeMistakePanel();
  if (bookOverlay && bookOverlay.classList.contains("show")) closeBookPanel();
  if (githubOverlay && githubOverlay.classList.contains("show")) closeGithubPanel();

  activeFilter = "book";
  searchQuery = "";

  const search = document.getElementById("searchInput");
  if (search) search.value = "";
  const clear = document.getElementById("clearSearch");
  if (clear) clear.disabled = true;

  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.classList.toggle("active", chip.dataset.filter === "book");
  });

  applyFilters();
  scrollToBookZone();
  showToast("已定位到 C++ Primer Plus 章节");
}

function openCppBookPanel() {
  const detailOverlay = document.getElementById("detailOverlay");
  const mistakeOverlay = document.getElementById("mistakeOverlay");
  const bookOverlay = document.getElementById("bookOverlay");
  const githubOverlay = document.getElementById("githubOverlay");
  if (detailOverlay && detailOverlay.classList.contains("show")) closeDetailPanel();
  if (mistakeOverlay && mistakeOverlay.classList.contains("show")) closeMistakePanel();
  if (bookOverlay && bookOverlay.classList.contains("show")) closeBookPanel();
  if (githubOverlay && githubOverlay.classList.contains("show")) closeGithubPanel();

  renderCppBookPanel();

  const overlay = document.getElementById("cppBookOverlay");
  if (!overlay) return;

  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  const closeButton = document.getElementById("closeCppBook");
  if (closeButton) closeButton.focus();
}

function closeCppBookPanel() {
  const overlay = document.getElementById("cppBookOverlay");
  if (!overlay) return;

  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  const trigger = document.getElementById("cppBookBtn");
  if (trigger) trigger.focus();
}

function cppBookChapterHtml(chapter) {
  const mapLinks = (chapter.mapNodes || [])
    .map(id => NODE_MAP[id])
    .filter(Boolean)
    .map(node => `
      <button class="cpp-map-link" type="button" data-map-node="${esc(node.id)}">
        ${esc(node.icon)} ${esc(node.title)}
      </button>
    `).join("");

  return `
    <details class="book-card cppbook-card" data-chapter="${esc(chapter.id)}" open>
      <summary>
        <span class="book-no">第${chapter.no}章</span>
        <strong>${esc(chapter.title)}</strong>
        ${chapter.priority ? `<span class="book-priority-tag">重点</span>` : ""}
      </summary>
      <div class="book-card-body">
        <p class="book-summary">${formatInline(chapter.summary)}</p>
        <ul class="book-points">
          ${chapter.points.map(point => `<li>${formatInline(point)}</li>`).join("")}
        </ul>
        ${chapter.code ? `<pre class="book-code"><code>${highlightCpp(chapter.code)}</code></pre>` : ""}
        ${mapLinks ? `<div class="cpp-map-row"><span>去地图复习：</span>${mapLinks}</div>` : ""}
      </div>
    </details>
  `;
}

function renderCppBookPanel() {
  const body = document.getElementById("cppBookBody");
  if (!body || typeof CPP_BOOK_CHAPTERS === "undefined") return;

  const sub = document.getElementById("cppBookTopSub");
  if (sub) {
    sub.textContent = `${CPP_BOOK_CHAPTERS.length} 章 · ${CPP_BOOK_PARTS.length} 个部分 · C++ Primer Plus 6th`;
  }

  const quickHtml = CPP_BOOK_QUICK.map(item => `
    <button class="cpp-quick-chip" type="button" data-open-cpp-chapter="${esc(item.chapter)}">
      ${esc(item.label)}
    </button>
  `).join("");

  const githubHtml = CPP_BOOK_GITHUB.map(item => `
    <a class="cpp-github-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
      ${esc(item.label)} ↗
    </a>
  `).join("");

  body.innerHTML = `
    <div class="book-hero cppbook-hero">
      <div class="book-warning">${formatInline(CPP_BOOK_META.note)}</div>
      <p>${formatInline(CPP_BOOK_META.intro)}</p>
      <div class="cpp-quick">
        <strong>高频入口：</strong>
        ${quickHtml}
      </div>
      <div class="cpp-github-links">
        <strong>配套 GitHub：</strong>
        ${githubHtml}
      </div>
      <div class="cpp-source">${esc(CPP_BOOK_META.source)}</div>
    </div>

    <div class="book-toolbar cppbook-toolbar">
      <div class="search-wrap notebook-search">
        <span class="search-icon" aria-hidden="true">⌕</span>
        <input id="cppBookSearch" type="search" autocomplete="off"
               placeholder="搜索 C++：构造、拷贝、虚函数、STL、智能指针...">
      </div>
      <button id="cppExpandAll" class="chip" type="button">展开全部</button>
      <button id="cppCollapseAll" class="chip" type="button">收起全部</button>
      <span id="cppBookSummary" class="search-count"></span>
    </div>

    <div id="cppBookList" class="book-list"></div>
  `;

  const search = document.getElementById("cppBookSearch");
  if (search) search.addEventListener("input", updateCppBookList);

  const expand = document.getElementById("cppExpandAll");
  if (expand) {
    expand.addEventListener("click", () => {
      document.querySelectorAll("#cppBookList .cppbook-card").forEach(card => {
        card.open = true;
      });
    });
  }

  const collapse = document.getElementById("cppCollapseAll");
  if (collapse) {
    collapse.addEventListener("click", () => {
      document.querySelectorAll("#cppBookList .cppbook-card").forEach(card => {
        card.open = false;
      });
    });
  }

  document.querySelectorAll(".cpp-quick-chip").forEach(button => {
    button.addEventListener("click", () => {
      const chapterId = button.dataset.openCppChapter;
      const card = document.querySelector(`#cppBookList .cppbook-card[data-chapter="${chapterId}"]`);
      if (card) {
        card.open = true;
        card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  updateCppBookList();
}

function updateCppBookList() {
  const list = document.getElementById("cppBookList");
  const summary = document.getElementById("cppBookSummary");
  if (!list) return;

  const input = document.getElementById("cppBookSearch");
  const query = (input ? input.value : "").trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);

  const groups = CPP_BOOK_PARTS.map(part => {
    const chapters = part.chapters
      .map(id => CPP_BOOK_CHAPTERS.find(chapter => chapter.id === id))
      .filter(Boolean)
      .filter(chapter => {
        if (!terms.length) return true;
        const haystack = [
          chapter.title,
          chapter.summary,
          ...(chapter.points || []),
          chapter.code || ""
        ].join(" ").toLowerCase();
        return terms.every(term => haystack.includes(term));
      });

    return { part, chapters };
  }).filter(group => group.chapters.length);

  const total = groups.reduce((sum, group) => sum + group.chapters.length, 0);
  if (summary) {
    summary.textContent = query
      ? `找到 ${total} / ${CPP_BOOK_CHAPTERS.length} 章`
      : `显示 ${total} / ${CPP_BOOK_CHAPTERS.length} 章`;
  }

  if (!groups.length) {
    list.innerHTML = `
      <div class="book-empty">
        <strong>没有找到相关章节</strong>
        <p>试试：构造、继承、模板、STL、文件、智能指针。</p>
      </div>
    `;
    return;
  }

  list.innerHTML = groups.map(group => `
    <section class="book-part">
      <h3>${esc(group.part.title)}</h3>
      ${group.chapters.map(cppBookChapterHtml).join("")}
    </section>
  `).join("");

  list.querySelectorAll(".cpp-map-link").forEach(button => {
    button.addEventListener("click", () => {
      const nodeId = button.dataset.mapNode;
      closeCppBookPanel();
      selectNode(nodeId, true);
    });
  });
}

function formatStars(value) {
  const number = Number(value) || 0;
  if (number >= 1000) return `${(number / 1000).toFixed(1)}k`;
  return String(number);
}

function openGithubPanel() {
  const detailOverlay = document.getElementById("detailOverlay");
  const mistakeOverlay = document.getElementById("mistakeOverlay");
  const bookOverlay = document.getElementById("bookOverlay");
  const cppBookOverlay = document.getElementById("cppBookOverlay");
  if (detailOverlay && detailOverlay.classList.contains("show")) closeDetailPanel();
  if (mistakeOverlay && mistakeOverlay.classList.contains("show")) closeMistakePanel();
  if (bookOverlay && bookOverlay.classList.contains("show")) closeBookPanel();
  if (cppBookOverlay && cppBookOverlay.classList.contains("show")) closeCppBookPanel();

  renderGithubPanel();

  const overlay = document.getElementById("githubOverlay");
  if (!overlay) return;

  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  const closeButton = document.getElementById("closeGithub");
  if (closeButton) closeButton.focus();
}

function closeGithubPanel() {
  const overlay = document.getElementById("githubOverlay");
  if (!overlay) return;

  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  const trigger = document.getElementById("githubBtn");
  if (trigger) trigger.focus();
}

function githubRepoHtml(repo) {
  return `
    <article class="github-card">
      <div class="github-head">
        <span class="github-rank">#${repo.rank}</span>
        <div class="github-title">
          <span class="github-owner">${esc(repo.owner)} /</span>
          <strong>${esc(repo.displayName)}</strong>
          <div class="github-full">${esc(repo.fullName)}</div>
        </div>
        <div class="github-stars">
          <span class="github-star-icon">★</span>
          <strong>${esc(formatStars(repo.stars))}</strong>
          <small>${esc(Number(repo.stars).toLocaleString())} stars</small>
        </div>
      </div>
      <p class="github-desc">${esc(repo.description)}</p>
      <div class="github-tags">
        <span class="github-category">${esc(repo.category)}</span>
        ${(repo.tags || []).map(tag => `<span class="github-tag">${esc(tag)}</span>`).join("")}
      </div>
      <ul class="github-points">
        ${(repo.points || []).map(point => `<li>${esc(point)}</li>`).join("")}
      </ul>
      <div class="github-note">
        <strong>怎么用</strong>
        <p>${formatInline(repo.use)}</p>
      </div>
      <div class="github-note exam">
        <strong>期中 / 考试</strong>
        <p>${formatInline(repo.exam)}</p>
      </div>
      <div class="github-footer">
        <span>${esc(Number(repo.forks).toLocaleString())} forks · ${esc(repo.language)}</span>
        <a class="github-link" href="${esc(repo.url)}" target="_blank" rel="noopener noreferrer">打开 GitHub ↗</a>
      </div>
    </article>
  `;
}

function renderGithubPanel() {
  const body = document.getElementById("githubBody");
  if (!body || typeof GITHUB_REPOS === "undefined") return;

  const sub = document.getElementById("githubTopSub");
  if (sub) {
    sub.textContent = `${GITHUB_REPOS.length} 个仓库 · 按 stars 排序 · 抓取于 ${GITHUB_META.fetchedAt}`;
  }

  const takeawayHtml = GITHUB_TAKEAWAYS.map(item => `
    <div class="github-takeaway">
      <strong>${esc(item.title)}</strong>
      <p>${formatInline(item.body)}</p>
    </div>
  `).join("");

  const excludedHtml = GITHUB_EXCLUDED.map(item => `
    <li>
      <strong>${esc(item.name)}</strong>（${esc(formatStars(item.stars))} stars）：${formatInline(item.reason)}
    </li>
  `).join("");

  body.innerHTML = `
    <div class="github-hero">
      <div class="github-warning">${formatInline(GITHUB_META.note)}</div>
      <p>${formatInline(GITHUB_META.intro)}</p>
    </div>

    <div class="book-toolbar github-toolbar">
      <div class="search-wrap notebook-search">
        <span class="search-icon" aria-hidden="true">⌕</span>
        <input id="githubSearch" type="search" autocomplete="off"
               placeholder="搜索仓库：STL、面试、算法、书配套、路线图...">
      </div>
      <span id="githubSummary" class="search-count"></span>
    </div>

    <div id="githubList" class="github-list"></div>

    <div class="section-title">我们怎么选</div>
    <div class="github-takeaways">${takeawayHtml}</div>

    <div class="section-title">没放进榜单的高星项目</div>
    <div class="github-excluded">
      <p>下面这些也很火，但不是“C++ 专项学习仓库”，所以只作为补充：</p>
      <ul>${excludedHtml}</ul>
    </div>
  `;

  const search = document.getElementById("githubSearch");
  if (search) search.addEventListener("input", updateGithubList);

  updateGithubList();
}

function updateGithubList() {
  const list = document.getElementById("githubList");
  const summary = document.getElementById("githubSummary");
  if (!list) return;

  const input = document.getElementById("githubSearch");
  const query = (input ? input.value : "").trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);

  const repos = GITHUB_REPOS.filter(repo => {
    if (!terms.length) return true;
    const haystack = [
      repo.owner,
      repo.displayName,
      repo.fullName,
      repo.description,
      repo.category,
      repo.language,
      ...(repo.tags || []),
      ...(repo.points || []),
      repo.use,
      repo.exam
    ].join(" ").toLowerCase();
    return terms.every(term => haystack.includes(term));
  });

  if (summary) {
    summary.textContent = query
      ? `找到 ${repos.length} / ${GITHUB_REPOS.length} 个仓库`
      : `显示 ${repos.length} / ${GITHUB_REPOS.length} 个仓库`;
  }

  if (!repos.length) {
    list.innerHTML = `
      <div class="github-empty">
        <strong>没有找到相关仓库</strong>
        <p>试试：STL、面试、算法、C++ Primer、路线图。</p>
      </div>
    `;
    return;
  }

  list.innerHTML = repos.map(repo => githubRepoHtml(repo)).join("");
}

function nodeMatchesFilter(node) {
  const isDone = state.done.includes(node.id);
  const hasMistake = state.mistakes.some(item => item.nodeId === node.id);

  if (activeFilter === "todo" && isDone) return false;
  if (activeFilter === "done" && !isDone) return false;
  if (activeFilter === "syntax" && node.kind !== "syntax") return false;
  if (activeFilter === "toolbox" && node.kind !== "toolbox") return false;
  if (activeFilter === "think" && node.kind !== "think") return false;
  if (activeFilter === "book" && node.zone !== "book") return false;
  if (activeFilter === "mistake" && !hasMistake) return false;

  const terms = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return true;

  const text = SEARCH_TEXT.get(node.id) || "";
  return terms.every(term => text.includes(term));
}

function applyFilters() {
  const matched = new Set(NODES.filter(nodeMatchesFilter).map(node => node.id));

  document.querySelectorAll(".node").forEach(button => {
    button.classList.toggle("filtered-out", !matched.has(button.dataset.id));
  });

  document.querySelectorAll(".edge").forEach(line => {
    const visible = matched.has(line.dataset.a) && matched.has(line.dataset.b);
    line.classList.toggle("filtered-out", !visible);
  });

  const count = document.getElementById("searchCount");
  if (count) {
    const defaultView = activeFilter === "all" && !searchQuery.trim();
    count.textContent = `${defaultView ? "显示" : "匹配"} ${matched.size} / ${NODES.length}`;
  }
}

function refresh() {
  const doneSet = new Set(state.done);
  const mistakeNodes = new Set((state.mistakes || []).map(item => item.nodeId));

  document.querySelectorAll(".node").forEach(button => {
    button.classList.toggle("done", doneSet.has(button.dataset.id));
    button.classList.toggle("has-mistake", mistakeNodes.has(button.dataset.id));
  });

  renderDetail();
  updateHUD();
  renderBadges();
  applyFilters();
}

function updateHUD() {
  const done = state.done.length;
  const total = NODES.length;
  const xp = done * 20;
  const level = 1 + Math.floor(xp / 100);
  const currentXp = xp % 100;
  const percent = total ? Math.round((done / total) * 100) : 0;

  document.getElementById("level").textContent = `Lv.${level}`;
  document.getElementById("xp").textContent = `${currentXp} / 100`;
  document.getElementById("progress").textContent = `${done} / ${total}`;
  document.getElementById("progressText").textContent = `${percent}%`;
  document.getElementById("progressBar").style.width = `${percent}%`;

  const quest = Math.min(done, 3);
  document.getElementById("questCount").textContent = `${quest} / 3`;
  document.getElementById("questText").textContent =
    done >= 3 ? "主线完成：继续探索隐藏支线" : "点亮任意 3 个节点";

  const mistakeCount = document.getElementById("mistakeCount");
  if (mistakeCount) mistakeCount.textContent = state.mistakes.length;
}

function renderBadges() {
  const done = new Set(state.done);
  const syntaxDone = NODES.filter(n => n.zone === "syntax" && done.has(n.id)).length;
  const thinkDone = NODES.filter(n => n.zone === "think" && done.has(n.id)).length;

  const proofDone = Array.isArray(state.proofs) ? state.proofs.length : 0;

  const badges = [
    { icon: "★", label: "初入江湖", achieved: done.size >= 1, title: "点亮 1 个节点" },
    { icon: "◆", label: "语法猎人", achieved: syntaxDone >= 5, title: "点亮 5 个语法/工具节点" },
    { icon: "▲", label: "思维学徒", achieved: thinkDone >= 3, title: "点亮 3 个思维节点" },
    { icon: "✿", label: "证明达人", achieved: proofDone >= 3, title: "上传 3 份完成证明" },
    { icon: "∞", label: "全图点亮", achieved: done.size === NODES.length, title: "点亮全部节点" }
  ];

  const box = document.getElementById("badges");
  box.innerHTML = badges.map(badge => `
    <div class="badge ${badge.achieved ? "achieved" : ""}" title="${esc(badge.title)}">
      <span class="badge-icon">${esc(badge.icon)}</span>
      <span class="badge-label">${esc(badge.label)}</span>
    </div>
  `).join("");
}

function randomNext() {
  const done = new Set(state.done);
  const remaining = NODES.filter(n => !done.has(n.id));

  if (!remaining.length) {
    showToast("全图已点亮，去复习一下自己的错题吧！");
    return;
  }

  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  selectNode(pick.id, true);
  showToast(`下一站：${pick.title}`);
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

async function copyCode(code, button) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(code);
      button.textContent = "已复制";
      setTimeout(() => (button.textContent = "复制"), 1200);
      return;
    }
  } catch (err) {
    /* 继续尝试兼容方案 */
  }

  const area = document.createElement("textarea");
  area.value = code;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();

  try {
    document.execCommand("copy");
    button.textContent = "已复制";
    setTimeout(() => (button.textContent = "复制"), 1200);
  } catch (err) {
    button.textContent = "复制失败";
  }

  document.body.removeChild(area);
}

async function resetProgress() {
  if (!window.confirm("确定要清除所有学习进度、证明和错题本吗？")) return;

  state.done = [];
  state.proofs = [];
  state.mistakes = [];
  state.selected = "basics";
  saveState();

  await clearProofs();

  closeDetailPanel();
  closeMistakePanel();
  closeBookPanel();
  closeGithubPanel();
  closeCppBookPanel();
  document.querySelectorAll(".edge").forEach(line => line.classList.remove("active"));
  refresh();
  selectNode("basics", false);
  showToast("进度、证明和错题本已重置");
}

function init() {
  buildSearchIndex();
  renderMap();
  updateHUD();
  renderBadges();
  selectNode(state.selected);
  applyFilters();

  const map = document.getElementById("map");
  map.addEventListener("click", event => {
    const button = event.target.closest(".node");
    if (!button) return;
    selectNode(button.dataset.id, true);
  });

  document.getElementById("randomBtn").addEventListener("click", randomNext);
  document.getElementById("resetBtn").addEventListener("click", resetProgress);
  document.getElementById("mistakeBtn").addEventListener("click", openMistakePanel);
  document.getElementById("bookBtn").addEventListener("click", openBookPanel);
  document.getElementById("cppBookBtn").addEventListener("click", focusCppBookZone);
  document.getElementById("githubBtn").addEventListener("click", openGithubPanel);

  const closeButton = document.getElementById("closeDetail");
  if (closeButton) closeButton.addEventListener("click", closeDetailPanel);

  const closeMistakes = document.getElementById("closeMistakes");
  if (closeMistakes) closeMistakes.addEventListener("click", closeMistakePanel);

  const closeBook = document.getElementById("closeBook");
  if (closeBook) closeBook.addEventListener("click", closeBookPanel);

  const closeGithub = document.getElementById("closeGithub");
  if (closeGithub) closeGithub.addEventListener("click", closeGithubPanel);

  const closeCppBook = document.getElementById("closeCppBook");
  if (closeCppBook) closeCppBook.addEventListener("click", closeCppBookPanel);

  const searchInput = document.getElementById("searchInput");
  const clearSearch = document.getElementById("clearSearch");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      if (clearSearch) clearSearch.disabled = !searchQuery;
      applyFilters();
    });
  }
  if (clearSearch) {
    clearSearch.addEventListener("click", () => {
      if (!searchInput) return;
      searchInput.value = "";
      searchQuery = "";
      clearSearch.disabled = true;
      searchInput.focus();
      applyFilters();
    });
    clearSearch.disabled = true;
  }

  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter;
      document.querySelectorAll(".filter-chip").forEach(item => {
        item.classList.toggle("active", item === chip);
      });
      applyFilters();
      if (activeFilter === "book") {
        setTimeout(scrollToBookZone, 60);
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const githubOverlay = document.getElementById("githubOverlay");
      const cppBookOverlay = document.getElementById("cppBookOverlay");
      const bookOverlay = document.getElementById("bookOverlay");
      const mistakeOverlay = document.getElementById("mistakeOverlay");
      const detailOverlay = document.getElementById("detailOverlay");
      if (githubOverlay && githubOverlay.classList.contains("show")) {
        closeGithubPanel();
      } else if (cppBookOverlay && cppBookOverlay.classList.contains("show")) {
        closeCppBookPanel();
      } else if (bookOverlay && bookOverlay.classList.contains("show")) {
        closeBookPanel();
      } else if (mistakeOverlay && mistakeOverlay.classList.contains("show")) {
        closeMistakePanel();
      } else if (detailOverlay && detailOverlay.classList.contains("show")) {
        closeDetailPanel();
      }
    }
  });
}

init();
