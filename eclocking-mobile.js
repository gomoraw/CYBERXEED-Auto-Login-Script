//sig:ZiFf4yFCWrFgkSTZ7F3Cv1rbNwpzwG2ZO+L3SWExOSFWTVQ4HeEiZtl7mjdDqUcsARmrBq8B/2mV3qMpNPuJJA==
(function(d){var s=d.createElement('style');s.id='cx-mobile-css';s.textContent="/* CYBERXEED e-clocking Mobile Optimization FINAL v2 (CSS ONLY) */\n\n/* 1. 全要素の幅リセット（1画面に収めるための基本設定） */\n* {\n    width: auto !important;\n    min-width: 0 !important;\n    max-width: 100% !important;\n    box-sizing: border-box !important;\n    margin-left: 0 !important;\n    margin-right: 0 !important;\n}\n\nhtml, body {\n    width: 100vw !important;\n    overflow-x: hidden !important;\n    position: relative !important;\n}\n\n/* 2. 主要コンテナの縦並び強制 */\n.main-container, .header, .page-container, .page-dox-wrapper, xew-1000,\n.app-content, .time-enter, .inner, .left-group, .date-time,\n.punch-item-group, .announce-container, .l-information, h4, .info-container {\n    width: 100% !important;\n    min-width: 0 !important;\n    max-width: 100% !important;\n    display: block !important;\n    padding-left: 5px !important;\n    padding-right: 5px !important;\n    margin: 0 !important;\n}\n\n/* 3. ヘッダー調整 */\nheader.header {\n    background-color: #006666 !important;\n    padding: 10px !important;\n}\n.user-info {\n    display: block !important;\n    text-align: center !important;\n    color: white !important;\n    font-size: 12px !important;\n    margin-bottom: 10px !important;\n}\n.btn-tools {\n    display: flex !important;\n    justify-content: space-around !important;\n    width: 100% !important;\n}\n.btn-tools a {\n    flex: 1 !important;\n    text-align: center !important;\n    margin: 0 5px !important;\n    padding: 8px 0 !important;\n    background: rgba(255,255,255,0.2) !important;\n    border-radius: 4px !important;\n    color: white !important;\n    font-size: 14px !important;\n}\n\n/* 4. 時刻表示 */\n.date-time {\n    text-align: center !important;\n    padding: 15px 0 !important;\n}\n.date-time .date { font-size: 18px !important; display: block !important; }\n.date-time .time {\n    font-size: 50px !important;\n    font-weight: bold !important;\n    display: flex !important;\n    justify-content: center !important;\n    line-height: 1 !important;\n}\n\n/* 5. 打刻項目のボタン化と【選択状態の視覚化】 */\n.punch-item-group {\n    display: grid !important;\n    grid-template-columns: 1fr 1fr !important;\n    gap: 10px !important;\n    margin: 15px 0 !important;\n}\n\n/* ラジオボタン自体は隠すが、判定のために存在させる */\n.punch-item-group input[type=\"radio\"] {\n    position: absolute !important;\n    opacity: 0 !important;\n    width: 0 !important;\n    height: 0 !important;\n}\n\n/* 通常時のラベル（ボタン）スタイル */\n.punch-item-group label {\n    display: flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    height: 70px !important;\n    background: #ffffff !important;\n    border: 2px solid #dddddd !important;\n    border-radius: 10px !important;\n    font-size: 16px !important;\n    font-weight: bold !important;\n    color: #333333 !important;\n    transition: all 0.2s ease !important;\n    cursor: pointer !important;\n}\n\n/* 【重要】選択された時のスタイル（input:checked の直後の label） */\n.punch-item-group input:checked + label {\n    background-color: #007bff !important; /* 鮮やかな青 */\n    color: #ffffff !important;           /* 文字を白に */\n    border-color: #0056b3 !important;    /* 枠線を濃い青に */\n    box-shadow: inset 0 2px 5px rgba(0,0,0,0.2) !important; /* 押し込まれた感 */\n    transform: scale(0.98) !important;\n}\n\n/* 6. 打刻ボタン（決定ボタン） */\n.punch-enter {\n    width: 100% !important;\n    height: 90px !important;\n    margin: 20px 0 !important;\n    background-color: #ff8c00 !important;\n    color: white !important;\n    font-size: 28px !important;\n    font-weight: bold !important;\n    border-radius: 12px !important;\n    display: flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    text-decoration: none !important;\n    box-shadow: 0 4px 10px rgba(0,0,0,0.2) !important;\n}\n\n/* 7. その他調整 */\n.info-container li { font-size: 13px !important; padding: 8px 0 !important; border-bottom: 1px solid #eee !important; width: 100% !important; }\n.branding, .logo, .seperator { display: none !important; }\n";(d.head||d.documentElement).appendChild(s)}(document));
/* CYBERXEED e-clocking - 自動ログイン修正版 + Back自動クリック */
(() => {
  'use strict';

  const VER = 'v1';
  if (window.__cxEclocking) return; // 二重に動くと打刻も二重になる
  window.__cxEclocking = VER;

  const logBox = document.createElement('div');
  logBox.style.cssText = 'position:fixed;bottom:0;left:0;right:0;height:120px;background:rgba(0,0,0,0.9);color:#0f0;font:11px monospace;overflow-y:auto;z-index:999999;padding:5px;';
  document.body.appendChild(logBox);

  const log = (msg) => {
    const line = document.createElement('div');
    line.textContent = `${new Date().toLocaleTimeString()} ${msg}`;
    logBox.appendChild(line);
    logBox.scrollTop = logBox.scrollHeight;
  };

  log('[BOOT] 起動 ' + VER);

  const CFG = {
    punchDelay: 500,
    // ローダーの T='BACK' で、打刻を確定しない試運転になる
    TARGET: document.documentElement.dataset.cxTarget || 'OK'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const clickX = (el) => {
    if (!el) return;
    try { el.click(); } catch {}
    ['mousedown','mouseup','click'].forEach(t => {
      try { el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, view: window, buttons: 1 })); } catch {}
    });
    if (typeof PointerEvent === 'function') {
      try { el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); } catch {}
      try { el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); } catch {}
    }
  };

  // --- One-tap punch ---
  const startPunch = () => {
    if (startPunch._on) return;
    startPunch._on = true;

    document.addEventListener('click', (e) => {
      const label = e.target?.closest?.('.punch-item-group label');
      if (!label) return;

      log('[PUNCH] ラベル検出');
      setTimeout(() => {
        const punch = $('.punch-enter');
        if (!punch) {
          log('[PUNCH] .punch-enter なし');
          return;
        }
        log('[PUNCH] 打刻クリック');
        clickX(punch);
      }, CFG.punchDelay);
    });
  };
  startPunch._on = false;

  // --- ポーリングでBack/OK検出（連続対応） ---
  let lastClickTime = 0;

  const pollForTarget = () => {
    const now = Date.now();
    if (now - lastClickTime < 3000) return;

    const btn = $$('button').find(b => {
      const t = (b.innerText || '').trim().toUpperCase();
      return t === CFG.TARGET.toUpperCase();
    });

    if (btn && btn.offsetParent !== null) {
      lastClickTime = now;
      log('[POLL] ' + CFG.TARGET + ' 発見');
      
      setTimeout(() => {
        log('[CLICK] ' + CFG.TARGET + ' クリック');
        btn.click();
      }, 500);
    }
  };

  setInterval(pollForTarget, 300);

  // タップ監視
  document.addEventListener('click', (ev) => {
    if (ev.target.matches?.('button,a,.btn')) {
      if (!ev.isTrusted && /LOGIN|ログイン/i.test(ev.target.textContent || '')) log('[LOGIN] 実行');
      log('[TAP] "' + (ev.target.innerText || '').trim().slice(0, 10) + '" t=' + ev.isTrusted);
    }
  }, { capture: true });

  // boot
  startPunch();
})();
