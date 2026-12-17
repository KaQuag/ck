/* Logic website: điều hướng, máy tính, quiz, tiến độ, checklist, nhật ký.
   Không cần build, không cần thư viện ngoài. Chạy được trên GitHub Pages. */
(function () {
  "use strict";
  const C = window.COURSE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const main = $("#main");

  /* ── Lưu trữ an toàn (localStorage có thể bị chặn) ── */
  const KEY = "hoc-chung-khoan-v1";
  let memory = {};
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) memory = JSON.parse(raw) || {}; } catch (e) {}
    memory.done = memory.done || {}; memory.best = memory.best || {};
    memory.check = memory.check || {}; memory.journal = memory.journal || [];
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) {} }
  load();

  /* ── Định dạng số kiểu Việt Nam ── */
  const fmt = (n, d = 0) => (isFinite(n) ? Number(n).toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—");
  const money = (n) => (isFinite(n) ? (n > 0 ? "+" : n < 0 ? "−" : "") + fmt(Math.abs(n)) + " đ" : "—");
  const pct = (n, d = 2) => (isFinite(n) ? (n > 0 ? "+" : n < 0 ? "−" : "") + fmt(Math.abs(n) * 100, d) + "%" : "—");
  const cls = (n) => (n > 0 ? "pos" : n < 0 ? "neg" : "");
  const num = (el) => { const v = parseFloat(String(el.value).replace(",", ".")); return isFinite(v) ? v : NaN; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const row = (label, value, c = "") => `<div class="row"><span>${label}</span><span class="${c}">${value}</span></div>`;

  /* ── Máy tính ── */
  function tickHOSE(p) { return p < 10000 ? 10 : p < 50000 ? 50 : 100; }
  const CALCS = {
    band: {
      title: "Tính giá trần, giá sàn",
      fields: [["ref", "Giá tham chiếu (đồng)", 8900], ["ex", "Sàn", "HOSE", ["HOSE", "UPCoM"]]],
      run(v) {
        const b = v.ex === "UPCoM" ? 0.15 : 0.07;
        const tick = (p) => (v.ex === "HOSE" ? tickHOSE(p) : 100);
        const upRaw = Math.round(v.ref * (1 + b) * 1000) / 1000, dnRaw = Math.round(v.ref * (1 - b) * 1000) / 1000;
        const up = Math.floor(upRaw / tick(upRaw)) * tick(upRaw);
        const dn = Math.ceil(dnRaw / tick(dnRaw)) * tick(dnRaw);
        return row("Biên độ", "±" + fmt(b * 100) + "%") + row("Giá trần", fmt(up) + " đ", "ceil") +
          row("Giá tham chiếu", fmt(v.ref) + " đ", "ref") + row("Giá sàn", fmt(dn) + " đ", "floor") +
          `<div class="hint">Bước giá HOSE: dưới 10.000 đ là 10 đ; 10.000–49.950 đ là 50 đ; từ 50.000 đ là 100 đ. UPCoM: 100 đ. Từ 28/12/2026 các mã HNX chuyển sang HOSE, áp dụng ±7%.</div>`;
      }
    },
    dividend: {
      title: "Giá tham chiếu ngày GDKHQ",
      fields: [["p", "Giá trước GDKHQ (đồng)", 30000], ["cash", "Cổ tức tiền mỗi cổ (đồng)", 0], ["stock", "Cổ tức cổ phiếu (%)", 17.9636], ["q", "Số cổ đang có", 100]],
      run(v) {
        const adj = (v.p - v.cash) / (1 + v.stock / 100);
        const qn = Math.floor(v.q * (1 + v.stock / 100));
        const before = v.p * v.q, after = adj * qn + v.cash * v.q;
        return row("Giá tham chiếu điều chỉnh", "≈ " + fmt(adj) + " đ") +
          row("Số cổ sau khi nhận (làm tròn xuống)", fmt(qn) + " cổ") +
          row("Giá trị trước", fmt(before) + " đ") + row("Giá trị sau (cổ phiếu + tiền)", fmt(after) + " đ") +
          `<div class="hint">Giá trị gần như không đổi: giá giảm nhưng bạn có thêm cổ phiếu hoặc tiền. Phần lẻ cổ phiếu thường được trả bằng tiền; cổ tức tiền còn bị khấu trừ thuế thu nhập cá nhân 5%.</div>`;
      }
    },
    growth: {
      title: "Phân tích ngang: tăng trưởng",
      fields: [["prev", "Kỳ trước", 19052], ["curr", "Kỳ này", 20029]],
      run(v) {
        const ch = v.curr - v.prev, g = v.prev !== 0 ? ch / Math.abs(v.prev) : NaN;
        return row("Thay đổi tuyệt đối", (ch > 0 ? "+" : "") + fmt(ch, 2), cls(ch)) + row("Thay đổi %", pct(g), cls(g)) +
          `<div class="hint">Nhập cùng một đơn vị (ví dụ tỷ đồng) và cùng độ dài kỳ. Nếu kỳ trước âm, % tăng trưởng không có ý nghĩa, hãy đọc số tuyệt đối.</div>`;
      }
    },
    valuation: {
      title: "Tính EPS, P/E, P/B, ROE",
      fields: [["price", "Giá cổ phiếu (đồng)", 30000], ["np", "LNST cổ đông mẹ 4 quý (tỷ đồng)", 1800], ["sh", "Số cổ phiếu lưu hành (triệu cổ)", 600], ["eq", "Vốn chủ sở hữu bình quân (tỷ đồng)", 10000]],
      run(v) {
        const eps = (v.np * 1e9) / (v.sh * 1e6), bvps = (v.eq * 1e9) / (v.sh * 1e6);
        const pe = v.price / eps, pb = v.price / bvps, roe = v.np / v.eq;
        return row("EPS", fmt(eps) + " đ") + row("P/E", fmt(pe, 1) + " lần") + row("Giá trị sổ sách mỗi cổ (BVPS)", fmt(bvps) + " đ") +
          row("P/B", fmt(pb, 2) + " lần") + row("ROE", fmt(roe * 100, 1) + "%") +
          row("Lợi suất lợi nhuận (1 ÷ P/E)", fmt(100 / pe, 1) + "%") +
          `<div class="hint">Số mặc định là ví dụ giả định. Lấy LNST 4 quý gần nhất và số cổ phiếu trên báo cáo tài chính hoặc app CTCK để tính cho mã thật.</div>`;
      }
    },
    pnl: {
      title: "Lãi lỗ thật sau phí và thuế",
      fields: [["buy", "Giá mua (đồng)", 8950], ["q", "Khối lượng (cổ)", 200], ["sell", "Giá bán (đồng)", 9500], ["fb", "Phí mua (%)", 0.15], ["fs", "Phí bán (%)", 0.15], ["tax", "Thuế bán (%)", 0.1]],
      run(v) {
        const cost = v.buy * v.q * (1 + v.fb / 100), rec = v.sell * v.q * (1 - v.fs / 100 - v.tax / 100), net = rec - cost;
        const be = (v.buy * (1 + v.fb / 100)) / (1 - v.fs / 100 - v.tax / 100);
        return row("Tổng tiền bỏ ra (gồm phí)", fmt(cost) + " đ") + row("Tiền thu về (sau phí, thuế)", fmt(rec) + " đ") +
          row("Lãi / lỗ ròng", money(net), cls(net)) + row("Tỷ suất", pct(net / cost), cls(net)) +
          row("Giá hòa vốn", "≈ " + fmt(be) + " đ") +
          `<div class="hint">Phí môi giới mỗi CTCK một khác; xem biểu phí trong app của bạn.</div>`;
      }
    },
    plan: {
      title: "Kế hoạch 5 kịch bản trước khi mua",
      fields: [["buy", "Giá mua (đồng)", 8950], ["q", "Khối lượng (cổ)", 200], ["tp", "Giá chốt lời (đồng)", 9500], ["sl", "Giá cắt lỗ (đồng)", 8550], ["slip", "Trượt giá khi cắt lỗ (%)", 1.75], ["worst", "Giá xấu nhất (đồng)", 7970], ["fee", "Phí mỗi chiều (%)", 0.15], ["tax", "Thuế bán (%)", 0.1]],
      run(v) {
        const f = v.fee / 100, t = v.tax / 100, cost = v.buy * v.q * (1 + f);
        const pl = (p) => p * v.q * (1 - f - t) - cost;
        const be = (v.buy * (1 + f)) / (1 - f - t);
        const slipP = v.sl * (1 - v.slip / 100);
        const sc = [["Chốt lời", v.tp], ["Hòa vốn", be], ["Cắt lỗ đúng kế hoạch", v.sl], ["Cắt lỗ bị trượt giá", slipP], ["Kịch bản xấu nhất", v.worst]];
        const rr = pl(v.tp) / -pl(v.sl);
        let h = `<table><thead><tr><th>Kịch bản</th><th>Giá bán</th><th>Lãi/lỗ</th><th>%</th></tr></thead><tbody>`;
        sc.forEach(([n, p]) => { const x = pl(p); h += `<tr><td>${n}</td><td>${fmt(p)}</td><td class="${cls(Math.round(x))}">${money(Math.round(x))}</td><td>${pct(x / cost, 1)}</td></tr>`; });
        h += `</tbody></table>`;
        const ok = rr >= 1.5;
        return h + row("Tỷ lệ lãi / rủi ro", isFinite(rr) && rr > 0 ? fmt(rr, 2) + (ok ? " ✓ đạt (≥ 1,5)" : " ✗ dưới 1,5: lãi kỳ vọng chưa đủ bù rủi ro") : "—", ok ? "pos" : "neg") +
          `<div class="hint">Nếu bạn không chấp nhận được dòng "Kịch bản xấu nhất", hãy giảm khối lượng.</div>`;
      }
    },
    sizing: {
      title: "Nên mua bao nhiêu cổ? (phân bổ vốn theo rủi ro)",
      fields: [["cap", "Tổng vốn đầu tư (đồng)", 10000000], ["risk", "Rủi ro tối đa mỗi lệnh (%)", 2], ["buy", "Giá mua (đồng)", 20000], ["sl", "Giá cắt lỗ (đồng)", 19000], ["fee", "Phí + thuế cả vòng (%)", 0.4]],
      run(v) {
        const maxLoss = v.cap * v.risk / 100;
        const perShare = v.buy - v.sl + v.buy * v.fee / 100;
        if (!(perShare > 0)) return `<div class="neg">Giá cắt lỗ phải thấp hơn giá mua.</div>`;
        let q = Math.floor(maxLoss / perShare);
        const byCash = Math.floor(v.cap / (v.buy * 1.0015));
        const limited = q > byCash; if (limited) q = byCash;
        const lot = Math.floor(q / 100) * 100;
        return row("Lỗ tối đa chấp nhận", fmt(maxLoss) + " đ") + row("Lỗ dự kiến mỗi cổ (gồm phí)", fmt(perShare) + " đ") +
          row("Số cổ tối đa", fmt(q) + " cổ") + row("Làm tròn về lô chẵn", fmt(lot) + " cổ" + (lot === 0 ? " (chỉ mua được lô lẻ)" : "")) +
          row("Tiền cần dùng", fmt(q * v.buy) + " đ (" + fmt(q * v.buy / v.cap * 100, 1) + "% vốn)") +
          (limited ? `<div class="hint">Bị giới hạn bởi số tiền bạn có, không phải bởi mức rủi ro.</div>` : "") +
          `<div class="hint">Với vốn nhỏ, rủi ro 1–2% mỗi lệnh có thể chỉ cho phép mua vài chục cổ. Đó là tín hiệu nên cân nhắc ETF thay vì cổ phiếu riêng lẻ.</div>`;
      }
    }
  };
  function renderCalc(host) {
    const id = host.getAttribute("data-calc"), c = CALCS[id];
    if (!c) return;
    let h = `<div class="calc"><h4>${c.title}</h4><div class="fields">`;
    c.fields.forEach(([k, label, def, opts]) => {
      h += opts
        ? `<label>${label}<select data-k="${k}">${opts.map((o) => `<option${o === def ? " selected" : ""}>${o}</option>`).join("")}</select></label>`
        : `<label>${label}<input data-k="${k}" type="number" step="any" inputmode="decimal" value="${def}"></label>`;
    });
    h += `</div><div class="out" aria-live="polite"></div></div>`;
    host.innerHTML = h;
    const out = $(".out", host);
    const update = () => {
      const v = {};
      $$("[data-k]", host).forEach((el) => { v[el.dataset.k] = el.tagName === "SELECT" ? el.value : num(el); });
      const bad = Object.values(v).some((x) => typeof x === "number" && !isFinite(x));
      out.innerHTML = bad ? `<span class="hint">Nhập đủ các ô để xem kết quả.</span>` : c.run(v);
    };
    $$("input,select", host).forEach((el) => el.addEventListener("input", update));
    update();
  }

  /* ── Quiz ── */
  function renderQuiz(host, source, key) {
    let answered = 0, right = 0;
    // Xáo thứ tự đáp án mỗi lần làm để không học thuộc vị trí
    const questions = source.map((q) => { const order = shuffle(q.options.map((_, i) => i)); return Object.assign({}, q, { options: order.map((i) => q.options[i]), a: order.indexOf(q.a) }); });
    host.innerHTML = questions.map((q, i) => `<div class="q" data-i="${i}"><p class="qt">Câu ${i + 1}. ${esc(q.q)}</p>${q.options.map((o, j) => `<button class="opt" data-j="${j}">${String.fromCharCode(65 + j)}. ${esc(o)}</button>`).join("")}</div>`).join("") +
      `<div class="card score" aria-live="polite">Trả lời hết các câu để xem điểm.</div>`;
    $$(".q", host).forEach((box) => {
      const q = questions[+box.dataset.i];
      $$(".opt", box).forEach((b) => b.addEventListener("click", () => {
        const j = +b.dataset.j;
        $$(".opt", box).forEach((x) => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add("right"); });
        if (j !== q.a) b.classList.add("wrong"); else right++;
        answered++;
        box.insertAdjacentHTML("beforeend", `<div class="explain"><b>${j === q.a ? "Chính xác." : "Chưa đúng."}</b> ${esc(q.explain)}</div>`);
        if (answered === questions.length) {
          const s = right / questions.length, pass = s >= 0.8;
          if (key) {
            memory.best[key] = Math.max(memory.best[key] || 0, s);
            if (pass) memory.done[key] = true;
            save(); renderNav(); renderProgress();
          }
          $(".score", host).innerHTML = `Bạn đúng ${right}/${questions.length} câu (${Math.round(s * 100)}%). ` +
            (pass ? "Đạt yêu cầu, có thể chuyển sang bài tiếp theo." : "Nên đọc lại phần giải thích rồi làm lại (cần từ 80%).") +
            ` <button class="btn ghost" id="retry">Làm lại</button>`;
          $("#retry", host).addEventListener("click", () => renderQuiz(host, key ? source : shuffle(allQuestions()).slice(0, 15), key));
        }
      }));
    });
  }
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const allQuestions = () => C.modules.flatMap((m) => m.quiz);

  /* ── Điều hướng ── */
  const PAGES = [
    ["may-tinh", "Máy tính chỉ số"], ["checklist", "Checklist trước khi mua"], ["nhat-ky", "Nhật ký giao dịch"],
    ["thuat-ngu", "Thuật ngữ"], ["kiem-tra", "Kiểm tra tổng hợp"]
  ];
  function renderNav() {
    const cur = location.hash.slice(1) || "";
    let h = `<h4>Bắt đầu</h4><a href="#" class="${cur === "" ? "active" : ""}">🏠 Trang chủ &amp; lộ trình</a><h4>Lộ trình 8 tuần</h4>`;
    C.modules.forEach((m) => { h += `<a href="#${m.id}" class="${cur === m.id ? "active" : ""}"><span class="wk">${m.week}</span><span>${m.title}</span>${memory.done[m.id] ? '<span class="done-dot">✓</span>' : ""}</a>`; });
    h += `<h4>Công cụ</h4>`;
    PAGES.forEach(([id, t]) => { h += `<a href="#${id}" class="${cur === id ? "active" : ""}">${t}</a>`; });
    $("#sidebar").innerHTML = h;
  }
  function renderProgress() {
    const n = C.modules.filter((m) => memory.done[m.id]).length;
    $("#progressMini").textContent = `Đã xong ${n}/${C.modules.length} chặng`;
  }

  /* ── Trang ── */
  function home() {
    const nQ = allQuestions().length;
    const done = C.modules.filter((m) => memory.done[m.id]).length;
    const next = C.modules.find((m) => !memory.done[m.id]);
    let steps = "";
    C.modules.forEach((m, i) => {
      if (m.id === "tuan-7-8") steps += `<div class="step gate"><div class="wk">Cổng kiểm tra</div><div class="t">Chỉ dùng tiền thật khi…</div><div class="o">làm đúng bài tập các tuần trước, đạt từ 80% ở mọi bài kiểm tra, và tự tính được lỗ tối đa của lệnh định đặt.</div></div>`;
      steps += `<a class="step${memory.done[m.id] ? " done" : ""}" href="#${m.id}"><span class="meta">${m.time}${memory.done[m.id] ? " · ✓ đã xong" : ""}</span><div class="wk">${m.week}</div><div class="t">${m.title}</div><div class="o">Đầu ra: ${m.outcome}</div></a>`;
    });
    return `<section class="hero"><h1>Học đọc chỉ số chứng khoán từ con số 0</h1>
<p class="lead">Lộ trình 8 tuần cho người mới, đi từ bảng giá, báo cáo tài chính, chỉ số định giá, chỉ số ngân hàng, phân tích kỹ thuật đến quản trị rủi ro. Mỗi bài có giải thích chi tiết, ví dụ số liệu thật trên thị trường Việt Nam, máy tính để tự thử và bài kiểm tra có đáp án.</p>
<div class="btn-row"><a class="btn" href="#${next ? next.id : C.modules[0].id}">${done ? "Học tiếp: " + (next ? next.week : "ôn lại") : "Bắt đầu Tuần 1"}</a><a class="btn ghost" href="#may-tinh">Mở máy tính chỉ số</a></div>
<div class="stats"><div class="stat"><b>${C.modules.length}</b><span>chặng học</span></div><div class="stat"><b>${C.modules.reduce((s, m) => s + m.sections.length, 0)}</b><span>bài giảng</span></div><div class="stat"><b>${nQ}</b><span>câu hỏi có giải thích</span></div><div class="stat"><b>${Object.keys(CALCS).length}</b><span>máy tính</span></div><div class="stat"><b>${done}/${C.modules.length}</b><span>bạn đã hoàn thành</span></div></div></section>
<h2>Lộ trình</h2><p>Học theo thứ tự. Mỗi chặng kết thúc bằng bài kiểm tra ngắn; đạt từ 80% thì chặng được đánh dấu hoàn thành.</p>
<div class="roadmap">${steps}</div>
<h2>Công cụ đi kèm</h2>
<div class="tools-grid">
<a href="#may-tinh"><b>Máy tính chỉ số</b><span>Trần/sàn, GDKHQ, tăng trưởng, P/E, P/B, ROE, lãi lỗ sau phí, 5 kịch bản, phân bổ vốn</span></a>
<a href="#checklist"><b>Checklist trước khi mua</b><span>10 câu tự hỏi trước mỗi lệnh</span></a>
<a href="#nhat-ky"><b>Nhật ký giao dịch</b><span>Ghi lý do, điểm chốt lời, cắt lỗ; xuất ra file CSV</span></a>
<a href="#thuat-ngu"><b>Thuật ngữ</b><span>${C.glossary.length} thuật ngữ, có ô tìm kiếm</span></a>
<a href="#kiem-tra"><b>Kiểm tra tổng hợp</b><span>15 câu ngẫu nhiên từ mọi chặng</span></a>
</div>
<h2>Cách học hiệu quả</h2>
<ol><li>Mỗi tuần dành 4–10 giờ: đọc bài, thử máy tính với số liệu thật, làm phần thực hành.</li>
<li>Đọc ví dụ thực tế rồi tự tìm một ví dụ tương tự trên app của bạn.</li>
<li>Chưa dùng tiền thật cho đến khi qua "cổng kiểm tra" trước Tuần 7–8.</li>
<li>Khi bắt đầu giao dịch, ghi mọi lệnh vào nhật ký, kể cả lệnh lỗ.</li></ol>`;
  }

  function lesson(m) {
    const i = C.modules.indexOf(m), prev = C.modules[i - 1], next = C.modules[i + 1];
    const best = memory.best[m.id];
    let h = `<p class="small">${m.week} · ${m.time}</p><h1>${m.title}</h1>
<div class="goal"><b>Mục tiêu:</b> ${m.goal}</div>
<ol class="toc">${m.sections.map((s, k) => `<li><a href="#${m.id}/${k}">${s.h}</a></li>`).join("")}<li><a href="#${m.id}/quiz">Bài kiểm tra</a></li></ol>`;
    m.sections.forEach((s, k) => { h += `<h2 id="${m.id}-${k}">${s.h}</h2>${s.html}`; });
    h += `<h2 id="${m.id}-quiz">Bài kiểm tra ${m.week}</h2><p>${m.quiz.length} câu. Bấm vào đáp án để xem giải thích.${best != null ? ` Điểm cao nhất của bạn: ${Math.round(best * 100)}%.` : ""}</p><div class="quiz" id="quiz"></div>
<div class="btn-row"><button class="btn ghost" id="markDone">${memory.done[m.id] ? "✓ Đã hoàn thành (bấm để bỏ)" : "Đánh dấu đã học xong"}</button></div>
<div class="pager">${prev ? `<a class="btn ghost" href="#${prev.id}">← ${prev.week}: ${prev.title}</a>` : "<span></span>"}${next ? `<a class="btn" href="#${next.id}">${next.week}: ${next.title} →</a>` : `<a class="btn" href="#kiem-tra">Làm bài kiểm tra tổng hợp →</a>`}</div>`;
    return h;
  }

  function calcPage() {
    return `<h1>Máy tính chỉ số</h1><p class="lead">Tất cả máy tính trong khóa học, gom về một chỗ. Giá nhập bằng đồng (ví dụ 8,95 trên bảng giá = 8950).</p>` +
      Object.keys(CALCS).map((k) => `<div data-calc="${k}"></div>`).join("");
  }
  function glossaryPage() {
    return `<h1>Thuật ngữ</h1><input class="search" id="gq" type="search" placeholder="Tìm thuật ngữ, ví dụ: P/E, nợ xấu…" aria-label="Tìm thuật ngữ"><dl class="gl" id="gl">${C.glossary.map(([t, d]) => `<div data-s="${esc((t + " " + d).toLowerCase())}"><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl><p id="gnone" class="hint" hidden>Không tìm thấy thuật ngữ phù hợp.</p>`;
  }
  function checklistPage() {
    const n = C.checklist.filter((_, i) => memory.check[i]).length;
    return `<h1>Checklist trước khi mua</h1><p class="lead">Chỉ đặt lệnh khi đánh dấu được cả 10 mục. Mỗi lần xét một mã mới, bấm "Làm lại".</p>` +
      C.checklist.map((t, i) => `<label class="check${memory.check[i] ? " on" : ""}"><input type="checkbox" data-c="${i}"${memory.check[i] ? " checked" : ""}><span>${i + 1}. ${esc(t)}</span></label>`).join("") +
      `<div class="card score" id="cs">${n}/${C.checklist.length} mục. ${n === C.checklist.length ? "Đủ điều kiện xem xét đặt lệnh." : "Chưa đủ, chưa nên mua."}</div><button class="btn ghost" id="creset">Làm lại</button>`;
  }
  function journalPage() {
    const today = new Date().toISOString().slice(0, 10);
    const rows = memory.journal.map((e, i) => `<tr><td>${esc(e.date)}</td><td><b>${esc(e.code)}</b></td><td>${esc(e.side)}</td><td>${fmt(e.price)}</td><td>${fmt(e.qty)}</td><td>${e.tp ? fmt(e.tp) : ""}</td><td>${e.sl ? fmt(e.sl) : ""}</td><td class="reason">${esc(e.reason)}</td><td class="reason">${esc(e.review || "")}</td><td><button class="del" data-d="${i}" aria-label="Xóa dòng">✕</button></td></tr>`).join("");
    return `<h1>Nhật ký giao dịch</h1><p class="lead">Ghi lại trước khi đặt lệnh, xem lại sau khi đóng lệnh. Dữ liệu chỉ lưu trên trình duyệt này; nhớ xuất CSV định kỳ để không mất.</p>
<form class="card jform" id="jf">
<label>Ngày<input name="date" type="date" value="${today}" required></label>
<label>Mã cổ phiếu<input name="code" required maxlength="10" placeholder="HHV"></label>
<label>Mua / bán<select name="side"><option>Mua</option><option>Bán</option></select></label>
<label>Giá (đồng)<input name="price" type="number" step="any" required placeholder="8950"></label>
<label>Khối lượng<input name="qty" type="number" step="1" required placeholder="200"></label>
<label>Chốt lời (đồng)<input name="tp" type="number" step="any" placeholder="9500"></label>
<label>Cắt lỗ (đồng)<input name="sl" type="number" step="any" placeholder="8550"></label>
<label class="wide">Lý do mua / bán (doanh nghiệp, chỉ số, kỹ thuật)<textarea name="reason" rows="2" required placeholder="Ví dụ: giá về gần hỗ trợ 8,6–8,7, P/E khoảng 7,4, tỷ lệ lãi/rủi ro 1,2"></textarea></label>
<label class="wide">Bài học sau khi đóng lệnh (điền sau)<textarea name="review" rows="2" placeholder="Đúng vì phân tích, hay đúng vì may mắn?"></textarea></label>
<div class="wide"><button class="btn" type="submit">Thêm vào nhật ký</button></div></form>
${memory.journal.length ? `<table class="jtable"><thead><tr><th>Ngày</th><th>Mã</th><th>Lệnh</th><th>Giá</th><th>KL</th><th>Chốt lời</th><th>Cắt lỗ</th><th>Lý do</th><th>Bài học</th><th></th></tr></thead><tbody>${rows}</tbody></table>
<div class="btn-row"><button class="btn ghost" id="jcsv">Xuất file CSV</button></div>` : `<p class="hint">Chưa có giao dịch nào.</p>`}`;
  }
  function testPage() {
    return `<h1>Kiểm tra tổng hợp</h1><p class="lead">15 câu ngẫu nhiên từ toàn bộ ${allQuestions().length} câu hỏi của khóa học. Làm lại để gặp bộ câu khác.</p><div class="quiz" id="quiz"></div>`;
  }

  /* ── Bộ định tuyến ── */
  function route() {
    const raw = decodeURIComponent(location.hash.slice(1));
    const [page, sub] = raw.split("/");
    const m = C.modules.find((x) => x.id === page);
    let html;
    if (m) html = lesson(m);
    else if (page === "may-tinh") html = calcPage();
    else if (page === "thuat-ngu") html = glossaryPage();
    else if (page === "checklist") html = checklistPage();
    else if (page === "nhat-ky") html = journalPage();
    else if (page === "kiem-tra") html = testPage();
    else html = home();
    main.innerHTML = html;
    $$("[data-calc]", main).forEach(renderCalc);
    if (m) {
      renderQuiz($("#quiz"), m.quiz, m.id);
      $("#markDone").addEventListener("click", () => { memory.done[m.id] = !memory.done[m.id]; save(); route(); });
    }
    if (page === "kiem-tra") renderQuiz($("#quiz"), shuffle(allQuestions()).slice(0, 15), null);
    if (page === "thuat-ngu") bindGlossary();
    if (page === "checklist") bindChecklist();
    if (page === "nhat-ky") bindJournal();
    renderNav(); renderProgress();
    $("#sidebar").classList.remove("open");
    document.title = (m ? m.week + ": " + m.title : page && PAGES.find((p) => p[0] === page) ? PAGES.find((p) => p[0] === page)[1] : "Lộ trình 8 tuần") + " · Học đọc chỉ số chứng khoán";
    const target = sub != null && m ? document.getElementById(m.id + "-" + sub) : null;
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }

  function bindGlossary() {
    const items = $$("#gl > div");
    $("#gq").addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase(); let shown = 0;
      items.forEach((d) => { const ok = !q || d.dataset.s.includes(q); d.hidden = !ok; if (ok) shown++; });
      $("#gnone").hidden = shown > 0;
    });
  }
  function bindChecklist() {
    $$("[data-c]").forEach((cb) => cb.addEventListener("change", () => { memory.check[cb.dataset.c] = cb.checked; save(); route(); }));
    $("#creset").addEventListener("click", () => { memory.check = {}; save(); route(); });
  }
  function bindJournal() {
    $("#jf").addEventListener("submit", (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(e.target).entries());
      d.code = d.code.trim().toUpperCase(); d.price = +d.price; d.qty = +d.qty; d.tp = d.tp ? +d.tp : ""; d.sl = d.sl ? +d.sl : "";
      memory.journal.unshift(d); save(); route();
    });
    $$("[data-d]").forEach((b) => b.addEventListener("click", () => { memory.journal.splice(+b.dataset.d, 1); save(); route(); }));
    const csvBtn = $("#jcsv");
    if (csvBtn) csvBtn.addEventListener("click", () => {
      const head = ["Ngày", "Mã", "Lệnh", "Giá", "Khối lượng", "Chốt lời", "Cắt lỗ", "Lý do", "Bài học"];
      const q = (v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"';
      const lines = [head.map(q).join(",")].concat(memory.journal.map((e) => [e.date, e.code, e.side, e.price, e.qty, e.tp, e.sl, e.reason, e.review].map(q).join(",")));
      const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "nhat-ky-giao-dich.csv"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }

  $("#updated").textContent = C.updated;
  $("#menuBtn").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  window.addEventListener("hashchange", route);
  route();
})();
