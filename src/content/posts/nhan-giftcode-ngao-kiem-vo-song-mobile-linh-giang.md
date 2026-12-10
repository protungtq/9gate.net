---
title: "Giftcode Ngạo Kiếm Vô Song Mobile mừng máy chủ Linh Giang, nhận mã tại đây"
description: "myG tặng độc giả 9Gate 400 giftcode Ngạo Kiếm Vô Song Mobile mừng máy chủ Linh Giang khai mở 11h00 ngày 11/12/2026. Mỗi người nhận một mã riêng, hết mã là kết thúc."
date: 2026-12-10T16:29:00+07:00
image: https://i.postimg.cc/yxzxzNjg/nkvs-cover.webp
game: ngao-kiem-vo-song-mobile
type: "Cập nhật"
tags: ["Ngạo Kiếm Vô Song Mobile", "tải game Ngạo Kiếm Vô Song Mobile", myG, "Giftcode Ngạo Kiếm Vô Song Mobile", "cập nhật Ngạo Kiếm Vô Song Mobile", "Kiếm hiệp", MMORPG]
---

**Ngạo Kiếm Vô Song Mobile** sẽ khai mở máy chủ mới **Linh Giang (S10)** vào lúc **11h00 ngày 11/12/2026**. Nhân dịp này, nhà phát hành myG dành tặng độc giả 9Gate **400 giftcode** mừng máy chủ mới, mỗi mã chỉ dùng được một lần.

## Nhận giftcode tại đây

Bấm nút bên dưới để nhận mã của bạn. Hệ thống cấp một mã riêng cho mỗi người, nhận rồi tải lại trang vẫn hiện đúng mã đó. Số mã còn lại được hiển thị ngay trong khung nhận code, hết 400 mã đợt phát sẽ kết thúc.

<div class="g8gc" id="g8gc-box">
  <div class="g8gc-head">
    <span class="g8gc-gift">🎁</span>
    <div>
      <div class="g8gc-title">Nhận giftcode miễn phí</div>
      <div class="g8gc-sub" id="g8gc-status">Đang kiểm tra số code còn lại…</div>
    </div>
  </div>
  <div class="g8gc-ts" id="g8gc-turnstile"></div>
  <button class="g8gc-btn" id="g8gc-claim" type="button" disabled>Nhận giftcode</button>
  <div class="g8gc-result" id="g8gc-result" hidden>
    <div class="g8gc-code-row">
      <code class="g8gc-code" id="g8gc-code"></code>
      <button class="g8gc-copy" id="g8gc-copy" type="button">Sao chép</button>
    </div>
    <div class="g8gc-note" id="g8gc-note"></div>
  </div>
  <div class="g8gc-msg" id="g8gc-msg"></div>
</div>

<style>
  .g8gc { border: 1px solid #d1d5db; border-radius: 14px; padding: 16px; margin: 20px 0; background: #f8fafc; font-family: inherit; }
  .g8gc-head { display: flex; gap: 12px; align-items: center; margin-bottom: 12px; }
  .g8gc-gift { font-size: 30px; line-height: 1; }
  .g8gc-title { font-weight: 700; font-size: 18px; color: #065f46; }
  .g8gc-sub { font-size: 14px; color: #475569; margin-top: 2px; }
  .g8gc-ts { margin: 8px 0 12px; min-height: 0; }
  .g8gc-btn { display: block; width: 100%; padding: 13px 16px; font-size: 16px; font-weight: 700; color: #fff; background: #059669; border: 0; border-radius: 10px; cursor: pointer; }
  .g8gc-btn:disabled { background: #9ca3af; cursor: not-allowed; }
  .g8gc-btn:not(:disabled):active { background: #047857; }
  .g8gc-result { margin-top: 14px; }
  .g8gc-code-row { display: flex; gap: 8px; align-items: stretch; }
  .g8gc-code { flex: 1; display: flex; align-items: center; justify-content: center; font-size: 19px; font-weight: 700; letter-spacing: 1px; background: #ecfdf5; border: 1.5px dashed #059669; border-radius: 10px; padding: 10px 6px; color: #064e3b; word-break: break-all; text-align: center; }
  .g8gc-copy { padding: 0 14px; font-size: 14px; font-weight: 600; border-radius: 10px; border: 1px solid #059669; color: #047857; background: #fff; cursor: pointer; white-space: nowrap; }
  .g8gc-note { font-size: 13.5px; color: #475569; margin-top: 8px; }
  .g8gc-msg { font-size: 14px; margin-top: 10px; color: #b91c1c; }
  .g8gc-msg:empty { margin-top: 0; }
  @media (prefers-color-scheme: dark) {
    .g8gc { background: #111827; border-color: #374151; }
    .g8gc-title { color: #34d399; }
    .g8gc-sub, .g8gc-note { color: #9ca3af; }
    .g8gc-code { background: #052e22; color: #6ee7b7; }
    .g8gc-copy { background: #111827; color: #34d399; border-color: #34d399; }
  }
</style>

<script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" async defer></script>
<script>
(function () {
  var G8GC_API = 'https://api.game8.info';
  var G8GC_CAMPAIGN = 'ngao-kiem-vo-song-mobile-linh-giang-9gate';
  var G8GC_SITEKEY = '0x4AAAAAAGo-5BR8zgDrvU9X';

  var LS_KEY = 'g8gc:' + G8GC_CAMPAIGN;
  var box = document.getElementById('g8gc-box');
  if (!box) return;
  var statusEl = document.getElementById('g8gc-status');
  var tsEl = document.getElementById('g8gc-turnstile');
  var btn = document.getElementById('g8gc-claim');
  var resultEl = document.getElementById('g8gc-result');
  var codeEl = document.getElementById('g8gc-code');
  var noteEl = document.getElementById('g8gc-note');
  var copyBtn = document.getElementById('g8gc-copy');
  var msgEl = document.getElementById('g8gc-msg');
  var tsToken = '';
  var tsWidgetId = null;
  var myCode = '';

  try { myCode = localStorage.getItem(LS_KEY) || ''; } catch (e) { myCode = ''; }

  function showCode(code, note) {
    myCode = code;
    try { localStorage.setItem(LS_KEY, code); } catch (e) {}
    codeEl.textContent = code;
    noteEl.textContent = note || '';
    resultEl.hidden = false;
    btn.hidden = true;
    tsEl.style.display = 'none';
    statusEl.textContent = 'Đây là giftcode của bạn — mỗi người chỉ nhận được 1 code.';
  }

  function showMsg(text) { msgEl.textContent = text || ''; }

  function renderTurnstile() {
    if (!window.turnstile || tsWidgetId !== null) return;
    tsWidgetId = window.turnstile.render(tsEl, {
      sitekey: G8GC_SITEKEY,
      callback: function (token) { tsToken = token; if (!myCode) btn.disabled = false; },
      'expired-callback': function () { tsToken = ''; btn.disabled = true; },
      'error-callback': function () { tsToken = ''; btn.disabled = true; showMsg('Không tải được phần xác minh chống bot. Vui lòng tải lại trang.'); }
    });
  }
  var tsWait = setInterval(function () {
    if (window.turnstile) { clearInterval(tsWait); renderTurnstile(); }
  }, 300);
  setTimeout(function () { clearInterval(tsWait); }, 15000);

  function resetTurnstile() {
    tsToken = '';
    btn.disabled = true;
    if (window.turnstile && tsWidgetId !== null) window.turnstile.reset(tsWidgetId);
  }

  function refreshStatus() {
    fetch(G8GC_API + '/api/status?campaign=' + encodeURIComponent(G8GC_CAMPAIGN))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) { statusEl.textContent = 'Chưa kiểm tra được trạng thái đợt phát code.'; return; }
        if (d.my_code && !myCode) showCode(d.my_code, d.description || '');
        if (myCode) return;
        if (d.state === 'not_started') {
          statusEl.textContent = 'Đợt phát code chưa bắt đầu. Quay lại vào giờ mở phát nhé!';
          btn.disabled = true; btn.textContent = 'Chưa mở phát';
        } else if (d.state === 'closed') {
          statusEl.textContent = 'Đợt phát code đã kết thúc.';
          btn.disabled = true; btn.textContent = 'Đã kết thúc';
        } else if (!d.has_stock) {
          statusEl.textContent = 'Đã hết code đợt này. Theo dõi Game8 để nhận đợt tiếp theo nhé!';
          btn.disabled = true; btn.textContent = 'Đã hết code';
        } else {
          statusEl.textContent = 'Còn ' + d.remaining + ' / ' + d.total + ' code. Mỗi người nhận 1 code.';
        }
      })
      .catch(function () { statusEl.textContent = 'Chưa kiểm tra được trạng thái đợt phát code.'; });
  }

  btn.addEventListener('click', function () {
    if (!tsToken) { showMsg('Vui lòng chờ phần xác minh chống bot hoàn tất rồi bấm lại.'); return; }
    showMsg('');
    btn.disabled = true;
    btn.textContent = 'Đang lấy code…';
    fetch(G8GC_API + '/api/claim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ campaign: G8GC_CAMPAIGN, turnstileToken: tsToken })
    })
      .then(function (r) { return r.json().then(function (d) { return { status: r.status, d: d }; }); })
      .then(function (res) {
        var d = res.d || {};
        if (d.ok && d.code) {
          showCode(d.code, d.instructions || '');
          return;
        }
        showMsg(d.message || 'Có lỗi xảy ra. Vui lòng thử lại.');
        btn.textContent = 'Nhận giftcode';
        resetTurnstile();
        refreshStatus();
      })
      .catch(function () {
        showMsg('Không kết nối được máy chủ. Vui lòng thử lại sau ít phút.');
        btn.textContent = 'Nhận giftcode';
        resetTurnstile();
      });
  });

  copyBtn.addEventListener('click', function () {
    var code = codeEl.textContent;
    function done() { copyBtn.textContent = 'Đã chép ✓'; setTimeout(function () { copyBtn.textContent = 'Sao chép'; }, 2000); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done).catch(function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = code; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  });

  if (myCode) showCode(myCode, '');
  refreshStatus();
})();
</script>

## Máy chủ Linh Giang có gì?

Linh Giang đón hai gương mặt đồng hành là diễn viên võ thuật **Anh Tóc Dài** và streamer **Lê Khôi**, cùng cuộc đua top máy chủ với phần thưởng lớn nhất là **iMac M6 2026**. Người chơi vào máy chủ mới còn nhận quà tân thủ gồm Tọa Kỵ Lãnh Long Câu, Tôn Hiệu Nhất Mộng Giang Hồ và Rương Đồng Đội.

![Máy chủ mới Linh Giang khai mở 11h00 ngày 11/12](https://i.postimg.cc/yxzxzNjg/nkvs-cover.webp)

## Hỏi nhanh

**Máy chủ Linh Giang mở lúc mấy giờ?**
11h00 ngày 11/12/2026.

**Giftcode nhận thế nào?**
Bấm nút Nhận giftcode trong bài này, hệ thống cấp một mã riêng cho bạn. Mỗi người chỉ nhận được một mã.

**Đua top Linh Giang nhận gì?**
Phần thưởng nổi bật là iMac M6 2026, kèm tôn hiệu độc quyền, tọa kỵ Lãnh Long Câu và quà tặng trong game dịp khai mở.

Nguồn: myG
