/*
  MCMS DISTRIBUTION LLC · QUOTE CATALOG (hosted version)
  GoDaddy loads this file. To add or change products, edit the PRODUCTS list below,
  then upload this file to GitHub again with the same name.
*/
(function(){
  var me = document.currentScript;
  var host = document.getElementById("mcms-catalog");
  if(!host){ host = document.createElement("div"); me.parentNode.insertBefore(host, me); }

  // Fonts + styles
  var f = document.createElement("link"); f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap";
  document.head.appendChild(f);
  var st = document.createElement("style");
  st.textContent = "/* Layout: a supply-room catalog. Category tabs, a grid of product \"labels\", and a quote list that reads like an order sheet. Light-only on purpose so it matches the GoDaddy site. */\n:root{\n  --ink:#0a2a4c;        /* logo navy: text and main buttons */\n  --ink-soft:#4b5a6d;\n  --kraft:#be912a;      /* logo gold: badges and fills */\n  --kraft-pale:#f2f4f7;\n  --paper:#ffffff;\n  --rule:#e2e6eb;\n  --teal:#0a2a4c;       /* action color (navy) */\n  --teal-pale:#e8eef6;\n  --gold:#be912a;       /* logo gold */\n  --gold-ink:#8a6716;   /* darker gold for small text */\n  --ok:#2f7a3e;\n  --display:\"Montserrat\",system-ui,-apple-system,\"Segoe UI\",Arial,sans-serif;\n  --body:\"Montserrat\",system-ui,-apple-system,\"Segoe UI\",Arial,sans-serif;\n  --mono:\"Montserrat\",system-ui,-apple-system,\"Segoe UI\",Arial,sans-serif;\n  color-scheme:light;\n}\n.mq,.mq *{box-sizing:border-box}\n.mq [hidden]{display:none!important}\nbody{background:transparent;color:var(--ink);margin:0}\n.mq{font-family:var(--body);font-size:15px;line-height:1.55;font-variant-numeric:tabular-nums;color:var(--ink);background:transparent;\n  max-width:1180px;margin:0 auto;padding-inline:16px;padding-block:24px 40px;position:relative}\n:where(.mq) :where(button,input,select,textarea){font:inherit;color:inherit}\n.mq :focus-visible{outline:3px solid var(--gold);outline-offset:2px}\n\n/* Header */\n.mq-head{display:flex;flex-wrap:wrap;gap:16px;align-items:end;justify-content:space-between;\n  border-bottom:3px solid var(--gold);padding-bottom:16px}\n.mq-eyebrow{font-family:var(--mono);font-weight:600;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-soft);margin:0}\n.mq-title{font-family:var(--display);font-weight:800;font-size:clamp(26px,4vw,38px);line-height:1.05;margin:6px 0 8px;text-transform:uppercase;letter-spacing:.02em;text-wrap:balance}\n.mq-sub{margin:0;color:var(--ink-soft);max-width:60ch}\n.mq-listbtn{display:inline-flex;align-items:center;gap:10px;background:var(--ink);color:#fff;border:0;border-radius:4px;\n  padding:12px 18px;font-weight:600;cursor:pointer;white-space:nowrap}\n.mq-listbtn:hover{background:#000}\n.mq-count{font-family:var(--mono);background:var(--kraft);color:var(--ink);border-radius:999px;min-width:26px;height:26px;\n  display:inline-grid;place-items:center;font-size:13px;padding-inline:6px}\n.mq-count.bump{animation:bump .35s ease}\n@keyframes bump{50%{transform:scale(1.25)}}\n\n/* How it works */\n.mq-steps{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}\n.mq-steps li{display:flex;gap:10px;align-items:baseline;font-size:15px;color:var(--ink-soft)}\n.mq-steps b{font-family:var(--mono);font-weight:800;color:var(--gold-ink);font-size:13px}\n\n/* Controls */\n.mq-controls{display:flex;flex-direction:column;gap:12px;margin-top:22px}\n.mq-search{width:100%;border:1.5px solid var(--rule);background:#fff;border-radius:4px;padding:12px 14px;font-size:16px}\n.mq-search:focus{border-color:var(--teal);outline:none}\n.mq-tabs{display:flex;flex-wrap:wrap;gap:8px}\n.mq-tab{border:1.5px solid var(--rule);background:#fff;border-radius:999px;padding:7px 14px;cursor:pointer;font-weight:600;font-size:14px}\n.mq-tab[aria-pressed=\"true\"]{background:var(--ink);border-color:var(--ink);color:#fff}\n.mq-tab span{font-family:var(--mono);font-size:12px;opacity:.7;margin-left:4px}\n.mq-subs{display:flex;flex-wrap:wrap;gap:6px}\n.mq-sub-chip{border:0;background:var(--kraft-pale);border-radius:4px;padding:5px 10px;font-size:14px;cursor:pointer;color:var(--ink-soft)}\n.mq-sub-chip[aria-pressed=\"true\"]{background:var(--ink);color:#fff;font-weight:600}\n\n/* Grid */\n.mq-section{margin-top:28px}\n.mq-section h3{border-left:4px solid var(--gold);padding-left:10px;font-family:var(--display);font-weight:800;text-transform:uppercase;font-size:19px;letter-spacing:.04em;flex-wrap:wrap;margin:0 0 12px;\n  display:flex;align-items:baseline;gap:10px}\n.mq-section h3 small{font-family:var(--mono);font-size:12px;font-weight:500;color:var(--ink-soft);letter-spacing:0;text-transform:none;font-weight:500}\n.mq-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}\n.mq-card{background:#fff;border:1px solid var(--rule);border-radius:6px;display:flex;flex-direction:column;overflow:hidden}\n.mq-img{aspect-ratio:1/1;max-width:100%;background:#fff;border-bottom:1px solid var(--rule);display:grid;place-items:center;border:0;padding:12px;cursor:zoom-in;width:100%}\n.mq-img img{max-height:100%;object-fit:contain}\n.mq-ph{font-family:var(--display);font-weight:800;text-transform:uppercase;font-size:16px;letter-spacing:.04em;color:var(--ink-soft);text-align:center;line-height:1.1}\n.mq-ph small{display:block;font-family:var(--mono);font-size:11px;text-transform:none;margin-top:6px}\n.mq-body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:6px;flex:1}\n.mq-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\n.mq-pack{font-family:var(--mono);font-weight:600;font-size:11px;letter-spacing:.03em;background:var(--ink);color:#fff;border-radius:3px;padding:2px 7px}\n.mq-sku{font-family:var(--mono);font-size:11px;letter-spacing:.02em;color:var(--ink-soft)}\n.mq-name{font-weight:600;font-size:15px;line-height:1.3;margin:0}\n.mq-cat{font-size:13px;color:var(--ink-soft);margin:0}\n.mq-add{margin-top:auto;display:flex;gap:8px;padding-top:8px}\n.mq-qty{display:flex;border:1.5px solid var(--rule);border-radius:4px;overflow:hidden}\n.mq-qty button{border:0;background:var(--kraft-pale);width:34px;cursor:pointer;font-size:18px;line-height:1}\n.mq-qty input{width:44px;border:0;text-align:center;font-variant-numeric:tabular-nums;-moz-appearance:textfield}\n.mq-qty input::-webkit-outer-spin-button,.mq-qty input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}\n.mq-addbtn{flex:1;border:0;border-radius:4px;background:var(--gold);color:var(--ink);font-weight:600;cursor:pointer;padding:9px 10px}\n.mq-addbtn:hover{filter:brightness(.92)}\n.mq-addbtn.added{background:var(--ok)}\n.mq-empty{padding:40px 16px;text-align:center;color:var(--ink-soft);border:1.5px dashed var(--rule);border-radius:6px;margin-top:24px}\n\n/* Panels (quote list + product view) */\n.mq-overlay{position:absolute;inset:0;background:rgba(10,42,76,.45);z-index:50;display:flex;justify-content:center;align-items:flex-start;padding:16px}\n.mq-panel{background:var(--paper);width:min(720px,100%);border-radius:8px;box-shadow:0 20px 50px rgba(0,0,0,.25);overflow:hidden;\n  position:sticky;top:16px}\n.mq-panel-head{display:flex;justify-content:space-between;align-items:center;gap:12px;background:var(--ink);color:#fff;padding:14px 18px;border-bottom:3px solid var(--gold)}\n.mq-panel-head h3{font-family:var(--display);font-weight:800;text-transform:uppercase;font-size:17px;margin:0;letter-spacing:.02em}\n.mq-x{border:0;background:transparent;color:#fff;font-size:28px;line-height:1;cursor:pointer;padding:0 4px}\n.mq-panel-body{padding:18px;display:flex;flex-direction:column;gap:18px}\n.mq-lines{width:100%;border-collapse:collapse;font-size:15px}\n.mq-lines th{font-family:var(--mono);font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:var(--ink-soft);text-align:left;\n  border-bottom:2px solid var(--ink);padding:6px 6px}\n.mq-lines td{border-bottom:1px solid var(--rule);padding:10px 6px;vertical-align:middle}\n.mq-lines td.n{font-variant-numeric:tabular-nums}\n.mq-lines .mq-sku{display:block}\n.mq-rm{border:0;background:transparent;color:var(--ink-soft);cursor:pointer;text-decoration:underline;font-size:14px}\n.mq-tablewrap{overflow-x:auto}\n.mq-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.mq-field{display:flex;flex-direction:column;gap:4px;min-width:0}\n.mq-field.full{grid-column:1/-1}\n.mq-field label{font-size:13px;font-weight:600}\n.mq-field label i{font-style:normal;color:var(--gold-ink)}\n.mq-field input,.mq-field textarea,.mq-field select{border:1.5px solid var(--rule);background:#fff;border-radius:4px;padding:10px 12px;width:100%}\n.mq-field input:focus,.mq-field textarea:focus,.mq-field select:focus{border-color:var(--teal);outline:none}\n.mq-hp{position:absolute;left:-9999px}\n.mq-submit{background:var(--teal);color:#fff;border:0;border-radius:4px;padding:14px 18px;font-weight:600;font-size:17px;cursor:pointer;width:100%}\n.mq-submit[disabled]{opacity:.6;cursor:wait}\n.mq-note{font-size:14px;color:var(--ink-soft);margin:0}\n.mq-error{color:#a32020;font-size:14px;margin:0}\n.mq-done{text-align:center;padding:12px 4px;display:flex;flex-direction:column;gap:12px;align-items:center}\n.mq-done h4{font-family:var(--display);font-weight:800;text-transform:uppercase;font-size:22px;margin:0}\n.mq-summary{width:100%;font-family:var(--mono);font-size:13px;line-height:1.5;background:#fff;border:1px solid var(--rule);border-radius:4px;padding:10px;min-height:140px;resize:vertical}\n.mq-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}\n.mq-ghost{border:1.5px solid var(--ink);background:transparent;border-radius:4px;padding:10px 16px;font-weight:600;cursor:pointer;color:var(--ink);text-decoration:none}\n.mq-detail{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:18px;align-items:start}\n.mq-detail .mq-img{cursor:default}\n.mq-detail p{margin:0}\n.mq-brand{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--gold-ink);margin:2px 0 -4px}\n.mq-flag{font-size:11px;font-weight:600;background:#fdf0d5;color:#7a4b00;border-radius:3px;padding:2px 6px}\n.mq-size{display:flex;flex-direction:column;gap:3px;font-size:12px;font-weight:600;color:var(--ink-soft);margin-top:4px}\n.mq-size select{border:1.5px solid var(--rule);background:#fff;border-radius:4px;padding:7px 8px;font-size:14px;font-weight:500;color:var(--ink);width:100%}\n.mq-dcol{display:flex;flex-direction:column;gap:10px;min-width:0}\n.mq-panel-body > .mq-ghost{align-self:flex-start}\n.mq-desc{font-size:13px;line-height:1.45;color:var(--ink-soft);margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.mq-bx-wrap{margin-top:22px}\n.mq-kicker{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-soft);margin:0 0 10px}\n.mq-bx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}\n.mq-bx{position:relative;text-align:left;background:#fff;border:1.5px solid var(--rule);border-radius:8px;padding:16px 18px 14px;cursor:pointer;display:flex;flex-direction:column;gap:5px;transition:border-color .15s,box-shadow .15s}\n.mq-bx:hover{border-color:var(--ink-soft)}\n.mq-bx[aria-pressed=\"true\"]{border-color:var(--ink);box-shadow:inset 0 4px 0 var(--gold)}\n.mq-bx-name{font-weight:800;font-size:20px;text-transform:uppercase;letter-spacing:.03em;line-height:1.1;padding-right:70px}\n.mq-bx-tag{font-size:13px;color:var(--ink-soft)}\n.mq-bx-meta{font-size:11px;font-weight:700;color:var(--gold-ink);letter-spacing:.08em;text-transform:uppercase;margin-top:4px}\n.mq-bx-cats{font-size:12px;color:var(--ink-soft)}\n.mq-bx-on{position:absolute;top:14px;right:14px;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;background:var(--teal-pale);color:var(--teal);padding:3px 8px;border-radius:999px}\n.mq-art{display:grid;place-items:center;width:100%;height:100%}\n.mq-art svg{width:86%;height:auto;max-height:100%}\n.mq-rq{padding-left:76px;min-height:96px}\n.mq-rq .mq-bx-name{padding-right:0}\n.mq-rq-ic{position:absolute;left:16px;top:16px;width:46px;height:46px;border-radius:10px;background:var(--teal-pale);color:var(--ink);box-shadow:inset 0 -3px 0 var(--gold);display:grid;place-items:center}\n.mq-rq-ic svg{width:27px;height:27px}\n.mq-field .mq-qty input{width:64px;flex:none}\n.mq-rq-intro{margin:0;color:var(--ink-soft)}\n.mq-chips{display:flex;flex-wrap:wrap;gap:6px}\n.mq-chip{position:relative}\n.mq-chip input{position:absolute;opacity:0;width:1px;height:1px}\n.mq-chip span{display:inline-block;border:1.5px solid var(--rule);border-radius:999px;padding:7px 13px;font-size:14px;font-weight:500;cursor:pointer;background:#fff;color:var(--ink)}\n.mq-chip input:checked+span{background:var(--ink);border-color:var(--ink);color:#fff}\n.mq-chip input:focus-visible+span{outline:3px solid var(--teal);outline-offset:2px}\n.mq-field legend{font-size:13px;font-weight:600;padding:0;margin-bottom:6px}\n.mq-field legend i{font-style:normal;color:var(--teal)}\nfieldset.mq-field{border:0;margin:0;padding:0;min-width:0}\n.mq-rq-done{display:flex;flex-direction:column;gap:12px;align-items:flex-start}\n.mq-rq-done h4{font-weight:800;text-transform:uppercase;font-size:18px;margin:0}\n.mq-rq-sum{background:#fff;border:1px solid var(--rule);border-radius:6px;padding:12px 14px;font-size:14px;width:100%}\n.mq-trust{margin-top:36px;border-top:1px solid var(--rule);padding-top:14px;display:flex;flex-wrap:wrap;gap:8px 24px;font-size:14px;color:var(--ink-soft)}\n.mq-trust b{color:var(--ink)}\n\n@media (max-width:640px){\n  .mq-steps{grid-template-columns:1fr}\n  .mq-form{grid-template-columns:1fr}\n  .mq-detail{grid-template-columns:1fr}\n  .mq-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n  .mq-add{flex-direction:column}\n  .mq-qty{justify-content:space-between}\n  .mq-qty input{flex:1}\n  .mq-listbtn{width:100%;justify-content:center}\n}\n@media (prefers-reduced-motion:reduce){.mq *{animation:none!important;transition:none!important}}";
  document.head.appendChild(st);
  var st2 = document.createElement("style"); st2.textContent = "\n.mq-layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:28px;margin-top:24px;align-items:start}\n.mq-side{position:sticky;top:16px;border:1px solid var(--rule);border-radius:8px;padding:16px;background:#fff}\n.mq-side-toggle{display:none}\n.mq-side-group{display:flex;flex-direction:column;gap:2px;margin-bottom:20px}\n.mq-side-group:last-child{margin-bottom:0}\n.mq-side .mq-kicker{margin:0 0 6px}\n.mq-side .mq-kicker.mq-dept{margin-top:14px}\n.mq-nl{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;background:none;border:0;border-radius:4px;padding:9px 10px;font-weight:600;font-size:15px;cursor:pointer;color:var(--ink);min-height:40px}\n.mq-nl:hover{background:var(--kraft-pale)}\n.mq-nl small{font-weight:500;font-size:13px;color:var(--ink-soft)}\n.mq-nl[aria-current=\"true\"]{background:var(--ink);color:#fff;box-shadow:inset 4px 0 0 var(--gold)}\n.mq-nl[aria-current=\"true\"] small{color:#e2c77f}\n.mq-nl .mq-rqtag{font-size:10px;font-weight:700;letter-spacing:.1em;color:var(--gold-ink)}\n.mq-subnav{display:flex;flex-direction:column;margin:4px 0 6px 10px;padding-left:10px;border-left:2px solid var(--rule)}\n.mq-sl{display:flex;justify-content:space-between;gap:8px;text-align:left;background:none;border:0;padding:7px 8px;font-size:14px;color:var(--ink-soft);cursor:pointer;border-radius:4px;min-height:36px;align-items:center}\n.mq-sl small{font-size:12px}\n.mq-sl:hover{background:var(--kraft-pale);color:var(--ink)}\n.mq-sl[aria-current=\"true\"]{color:var(--ink);font-weight:700}\n.mq-main{min-width:0;display:flex;flex-direction:column;gap:14px}\n.mq-main .mq-subs{display:none}\n.mq-main #mq-results .mq-section:first-child{margin-top:0}\n.mq-ill{width:78%;height:auto;max-height:100%}\n@media (max-width:820px){\n  .mq-layout{grid-template-columns:1fr;gap:12px;margin-top:18px}\n  .mq-side{position:static;padding:0;border:0;background:transparent}\n  .mq-side-toggle{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;background:var(--ink);color:#fff;border:0;border-radius:6px;padding:14px 16px;font-weight:700;font-size:15px;box-shadow:inset 0 -3px 0 var(--gold);cursor:pointer;text-align:left}\n  .mq-side-toggle::after{content:\"\u25be\";font-size:14px;margin-left:6px}\n  .mq-side.open .mq-side-toggle::after{content:\"\u25b4\"}\n  #mq-side-now{font-weight:500;color:#e2c77f;font-size:13px;margin-left:auto}\n  .mq-side-body{display:none;border:1px solid var(--rule);border-top:0;border-radius:0 0 8px 8px;padding:14px;background:#fff}\n  .mq-side.open .mq-side-body{display:block}\n  .mq-side.open .mq-side-toggle{border-radius:6px 6px 0 0}\n  .mq-main .mq-subs{display:flex;flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;-webkit-overflow-scrolling:touch}\n  .mq-main .mq-sub-chip{white-space:nowrap;padding:8px 12px}\n}\n"; st2.textContent += "\n.mq,.mq-main,.mq-card,.mq-body,.mq-side{text-align:left}\n.mq-img{overflow:hidden}\n.mq-img img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}\n@media (max-width:640px){\n  .mq-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n  .mq-card .mq-img{aspect-ratio:1/1;padding:10px}\n  .mq-card .mq-body{padding:8px 10px 10px;gap:4px}\n  .mq-card .mq-desc,.mq-card .mq-brand,.mq-card .mq-sku,.mq-card .mq-cat{display:none}\n  .mq-card .mq-name{font-size:13px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.5em}\n  .mq-card .mq-meta span{font-size:10px;padding:2px 5px}\n  .mq-card .mq-size{margin-top:0}\n  .mq-card .mq-size>span{display:none}\n  .mq-card .mq-size select{padding:5px 6px;font-size:12px}\n  .mq-card .mq-add{flex-direction:column;padding-top:4px;gap:6px}\n  .mq-card .mq-qty{height:32px}\n  .mq-card .mq-qty{display:flex;width:100%}\n  .mq-card .mq-qty input{flex:1 1 0;min-width:0;width:0;font-size:14px}\n  .mq-card .mq-qty button{flex:none}\n  .mq-card .mq-qty button{width:32px}\n  .mq-card .mq-addbtn{padding:8px 6px;font-size:13px}\n  .mq-section h3 small{display:block;margin-top:4px}\n}\n"; st2.textContent += "\n.mq-new{display:inline-block;background:var(--gold);color:var(--ink);font-size:10px;font-weight:800;letter-spacing:.12em;padding:2px 7px;border-radius:999px;vertical-align:1px}\n.mq-side .mq-kicker.mq-feat{color:var(--ink)}\n.mq-feature{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px;align-items:center;background:var(--ink);color:#fff;border-radius:8px;padding:20px 22px;border-bottom:4px solid var(--gold);margin-bottom:22px}\n.mq-feature h3{margin:6px 0 4px;font-size:22px;font-weight:800;text-transform:uppercase;letter-spacing:.03em;color:#fff}\n.mq-feature p{margin:0;color:#c9d4e2;font-size:14px;max-width:52ch}\n.mq-feature-btns{display:flex;flex-wrap:wrap;gap:8px;max-width:420px;justify-content:flex-end}\n.mq-feature-btn{border:0;border-radius:4px;background:var(--gold);color:var(--ink);font-weight:700;font-size:14px;padding:10px 14px;cursor:pointer}\n.mq-feature-btn.ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 1.5px #c9d4e2}\n@media (max-width:820px){.mq-feature{grid-template-columns:1fr}.mq-feature-btns{justify-content:flex-start;max-width:none}.mq-feature-btn{flex:1 1 calc(50% - 8px)}}\n"; document.head.appendChild(st2); var st3=document.createElement("style"); st3.textContent="\n.mq-filters{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}\n.mq-filters label{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--ink-soft);letter-spacing:.02em}\n.mq-filters select{border:1px solid var(--rule);border-radius:6px;padding:8px 12px;font:inherit;font-size:14px;font-weight:600;color:var(--ink);background:#fff;min-height:40px;cursor:pointer}\n.mq-filters select:focus{outline:2px solid var(--gold);outline-offset:1px}\n.mq-reset{background:none;border:0;color:var(--gold-ink);font-weight:700;font-size:13px;text-decoration:underline;cursor:pointer;padding:6px 0}\n.mq-catchips{display:none}\n.mq-filters [hidden]{display:none!important}\n.mq-side .mq-kicker.mq-dept:first-of-type{margin-top:18px}\n@media (max-width:820px){\n  .mq-steps{display:none}\n  .mq-layout{grid-template-columns:1fr;margin-top:12px}\n  .mq-side{display:none}\n  .mq-filters{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n  .mq-filters label span{display:none}\n  .mq-filters.one{grid-template-columns:1fr}\n  .mq-filters select{width:100%;font-size:14px}\n  .mq-reset{grid-column:1/-1;justify-self:start;padding:0}\n  .mq-catchips{display:flex;gap:8px;overflow-x:auto;padding:2px 0 6px;-webkit-overflow-scrolling:touch;scrollbar-width:none;margin:0 -2px}\n  .mq-catchips::-webkit-scrollbar{display:none}\n  .mq-cchip{flex:none;white-space:nowrap;border:1px solid var(--rule);background:#fff;border-radius:999px;padding:9px 15px;font-weight:700;font-size:14px;color:var(--ink);cursor:pointer}\n  .mq-cchip[aria-pressed=\"true\"]{background:var(--ink);color:#fff;border-color:var(--ink);box-shadow:inset 0 -2px 0 var(--gold)}\n  .mq-cchip.rq{border-style:dashed;color:var(--gold-ink)}\n  .mq-main .mq-sub-chip{font-size:13px;padding:7px 12px}\n  .mq-main .mq-subs{scrollbar-width:none;gap:6px}\n  .mq-main .mq-subs::-webkit-scrollbar{display:none}\n  #mq-results{padding-bottom:72px}\n}\n@media (max-width:640px){\n  .mq-feature{padding:14px 16px;margin-bottom:16px;gap:0}\n  .mq-feature h3{font-size:17px;margin:6px 0 2px}\n  .mq-feature p{font-size:13px}\n  .mq-feature-btns{display:none}\n}\n"; document.head.appendChild(st3);

  // Page structure
  host.innerHTML = "<div class=\"mq\" id=\"mq\">\n  <svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs><linearGradient id=\"mqBody\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\".55\" stop-color=\"#f4f6f8\"/><stop offset=\"1\" stop-color=\"#dfe4ea\"/></linearGradient><linearGradient id=\"mqTeal\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#0d7f8a\"/><stop offset=\"1\" stop-color=\"#095c64\"/></linearGradient><linearGradient id=\"mqNavy\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#2a384a\"/><stop offset=\"1\" stop-color=\"#141c26\"/></linearGradient><linearGradient id=\"mqGold\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#cfa23c\"/><stop offset=\"1\" stop-color=\"#a47b20\"/></linearGradient><linearGradient id=\"mqInk\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#17406b\"/><stop offset=\"1\" stop-color=\"#06213f\"/></linearGradient></defs></svg>\n  <header class=\"mq-head\">\n    <div>\n      <p class=\"mq-eyebrow\">MCMS Distribution LLC · Veteran owned</p>\n      <h2 class=\"mq-title\">Product Catalog</h2>\n      <p class=\"mq-sub\">Safety gear, cleaning chemicals, mops and floor tools. Build your list and we'll send pricing within one business day.</p>\n    </div>\n    <button class=\"mq-listbtn\" id=\"mq-open\" type=\"button\">Quote list <span class=\"mq-count\" id=\"mq-count\">0</span></button>\n  </header>\n\n  <ol class=\"mq-steps\">\n    <li><b>01</b> Add products and quantities to your quote list.</li>\n    <li><b>02</b> Send the list with your contact info. No payment online.</li>\n    <li><b>03</b> We reply with pricing and delivery options.</li>\n  </ol>\n\n  <div class=\"mq-layout\">\n    <aside class=\"mq-side\" id=\"mq-side\">\n      <nav class=\"mq-side-group\" id=\"mq-nav\" aria-label=\"Categories\"></nav>\n    </aside>\n    <div class=\"mq-main\">\n      <label for=\"mq-q\" class=\"mq-hp\">Search products</label>\n      <input id=\"mq-q\" class=\"mq-search\" type=\"search\" placeholder=\"Search gloves, degreaser, item #...\" autocomplete=\"off\">\n      <div class=\"mq-filters\"><label><span>Industry</span><select id=\"mq-ind\" aria-label=\"Industry\"></select></label><label><span>Brand</span><select id=\"mq-brand\" aria-label=\"Brand\"></select></label><button type=\"button\" class=\"mq-reset\" id=\"mq-reset\" data-reset hidden>Clear filters</button></div>\n      <div class=\"mq-catchips\" id=\"mq-cats\" role=\"group\" aria-label=\"Category\"></div>\n      <div class=\"mq-subs\" id=\"mq-subs\" role=\"group\" aria-label=\"Type\"></div>\n      <div id=\"mq-results\"></div>\n    </div>\n  </div>\n\n  <footer class=\"mq-trust\">\n    <span><b>Questions?</b> <span id=\"mq-email-foot\"></span></span>\n    <span>Prices are quoted per order. Case and pail sizes shown on each product.</span>\n  </footer>\n\n  <div class=\"mq-overlay\" id=\"mq-overlay\" hidden>\n    <div class=\"mq-panel\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"mq-ptitle\" id=\"mq-panel\"></div>\n  </div>\n</div>";

  // Catalog
  (function(){
  /* ============ SETTINGS ============ */
  var BUSINESS_EMAIL = "MCMSDistributionLLC@gmail.com";
  var SHEET_URL      = "";   // Google Sheet web app link (ends in /exec). When set, quotes go to the Sheet + Gmail.
  var WEB3FORMS_KEY  = "c2589c51-23b5-4c50-8c4b-b72b3399479c";   // backup sender, used only if SHEET_URL is blank   // free key from web3forms.com, sent to BUSINESS_EMAIL. Leave blank to use the email fallback.
  
  /* ============ PRODUCTS ============
     SINGLE-SIZE product (one item number):
       {id:"short-unique-id", name:"Product name", cat:"Warewash", sub:"Pot & Pan", pack:"4/Gal.", sku:"PB0011428AB"}
     MULTI-SIZE product (ProBlend "group" page). List the sizes you know in opts; customers can also pick "Other size":
       {id:"...", name:"...", cat:"...", sub:"...", code:"PROBCPPXXXXX", opts:[{pack:"5 Gal.", sku:"PB..."}]}
     Optional: note:"Min. order 36", img:"full image URL" (otherwise built from the item number)
     sub can be a list when a product fits two types: sub:["High Temp Dish Machine","All Temp Dish Machine"]
  */
  var IMG = "https://images.jmcatalog.com/prdimgs/Sea23te3x4/PROB/PROB";
  var PRODUCTS = [
    /* ---------- WAREWASH ---------- */
    // High Temp Dish Machine
    {id:"crystal-ht", name:"Crystal High Temperature Detergent", cat:"Warewash", sub:"High Temp Dish Machine", code:"PROBCHTXXXXX", opts:[{pack:"4/Gal.", sku:"PB0020740AB"},{pack:"5 Gal.", sku:"PB0020740AA"}], desc:"Chlorinated high-temp dish machine detergent with extra destaining. Works scale free in hard, high-solids water."},
    {id:"encap-dish", name:"Encap Dish Powdered Detergent", cat:"Warewash", sub:"High Temp Dish Machine", pack:"10 lb.", sku:"PB0013920AA"},
    {id:"solid-force", name:"Solid Force Dishmachine Detergent", cat:"Warewash", sub:"High Temp Dish Machine", pack:"4/8 lb.", sku:"PB0021195AA"},
    {id:"solid-force-np", name:"Solid Force NP Dishmachine Detergent", cat:"Warewash", sub:"High Temp Dish Machine", pack:"4/8 lb.", sku:"PB0021198AA"},
    {id:"solid-metal-power", name:"Solid Metal Power Dishmachine Detergent", cat:"Warewash", sub:"High Temp Dish Machine", pack:"8 lb.", sku:"PB0021277AA"},
    {id:"rinse-free", name:"Rinse Free Rinsing Agent", cat:"Warewash", sub:["High Temp Dish Machine","All Temp Dish Machine"], code:"PROBRFRXXXXX", opts:[{pack:"4/Gal.", sku:"PB0014409AB", note:"Min. order 36"},{pack:"5 Gal.", sku:"PB0014409AA"}], desc:"Concentrated rinse agent that speeds drying and helps control foam in the wash tank."},
    {id:"sparkle", name:"Sparkle Drying Agent", cat:"Warewash", sub:"High Temp Dish Machine", pack:"5 Gal.", sku:"PB0021945AA"},
    // All Temp Dish Machine
    {id:"lt-detergent", name:"LT Detergent Dishmachine Detergent", cat:"Warewash", sub:"All Temp Dish Machine", code:"PROBLTDXXXXX", opts:[{pack:"4/Gal.", sku:"PB0018138AB"},{pack:"5 Gal.", sku:"PB0018138AA"}], desc:"Economical alkaline dish machine detergent. Best results in medium to soft water."},
    {id:"hw-lt", name:"HW LT Detergent", cat:"Warewash", sub:"All Temp Dish Machine", code:"PROBHWLTDXXXXX", opts:[{pack:"4/Gal.", sku:"PB0018145AB"},{pack:"2.5 Gal.", sku:"PB0018145AC"},{pack:"5 Gal.", sku:"PB0018145AA"}], desc:"Made for hard water in low-temp dish machines."},
    {id:"lt-rinse", name:"LT Rinse Aid Drying Agent", cat:"Warewash", sub:"All Temp Dish Machine", code:"PROBLTRXXXXX", opts:[{pack:"4/Gal.", sku:"PB0020733AB"},{pack:"2.5 Gal.", sku:"PB0020733AC"},{pack:"5 Gal.", sku:"PB0020733AA"}], desc:"Drying agent that sheets water off glasses and silverware for spot-free results."},
    {id:"lt-san", name:"LT San", cat:"Warewash", sub:"All Temp Dish Machine", code:"PROBLTSXXXXX", opts:[{pack:"4/Gal.", sku:"PB0005205AB"},{pack:"2.5 Gal.", sku:"PB0005205AK"},{pack:"5 Gal.", sku:"PB0005205AC"}], desc:"10% sodium hypochlorite sanitizer for dishes and utensils in low-temp dish machines. EPA registered."},
    // Sanitizers & Disinfectants
    {id:"dd5000", name:"DD 5000 Sanitizer", cat:"Warewash", sub:"Sanitizers & Disinfectants", code:"PROBDD5XXXXX", opts:[{pack:"2/Gal. (FS)", sku:"PB0013546AA"},{pack:"2/Gal.", sku:"PB0013546AB"},{pack:"4/Gal.", sku:"PB0013546AC"},{pack:"2.5 Gal.", sku:"PB0013546AF"},{pack:"5 Gal.", sku:"PB0013546AE"}], desc:"Third-sink sanitizer that cleans, sanitizes and disinfects kitchen and facility surfaces. EPA registered."},
    {id:"dsq10", name:"DSQ 10 Sanitizer Disinfectant", cat:"Warewash", sub:"Sanitizers & Disinfectants", code:"PROBDSQXXXXX", opts:[{pack:"2/Gal.", sku:"PB0013960AA"},{pack:"4/Gal.", sku:"PB0013960AB"},{pack:"5 Gal.", sku:"PB0013960AC"}], desc:"Third-sink sanitizer and disinfectant for kitchens, hospitals, hotels and schools. EPA registered."},
    {id:"guardian", name:"Guardian RTU Sanitizer/Disinfectant", cat:"Warewash", sub:"Sanitizers & Disinfectants", pack:"6/1 Qt.", sku:"PB0011186AA"},
    // Floor Cleaners
    {id:"bio-force", name:"Bio Force Floor Cleaner", cat:"Warewash", sub:"Floor Cleaners", pack:"4/Gal.", sku:"PB0011680AB"},
    {id:"suregrip", name:"SureGrip Daily Cleaner & Degreaser", cat:"Warewash", sub:"Floor Cleaners", code:"PROBDCDXXXXX", opts:[{pack:"2/Gal. (FS)", sku:"PB0021150AA"},{pack:"4/Gal.", sku:"PB0021150AB"},{pack:"5 Gal.", sku:"PB0021150AC"}], desc:"Daily floor cleaner that improves traction and leaves no residue. Co-branded with SureGrip."},
    {id:"floor-touch", name:"Floor Touch Multi-Purpose Cleaner", cat:"Warewash", sub:"Floor Cleaners", code:"PROBFTXXXXX", opts:[{pack:"4/Gal.", sku:"PB0018570AB"},{pack:"5 Gal.", sku:"PB0018570AC"}], desc:"Neutral cleaner for oil, grease and dirt. Safe on floor finish. Citrus scent."},
    {id:"galaxy-41", name:"Galaxy 41 Enviro Mop Floor Cleaner", place:[["Warewash","Floor Cleaners"],["Housekeeping","Galaxy Dispensing System"]], pack:"Galaxy", sku:"PB00BIO23AA"},
    // Cooking Surfaces
    {id:"eliminator", name:"Eliminator Plus Oven Cleaner", cat:"Warewash", sub:"Cooking Surfaces", code:"PROBEPXXXXX", opts:[{pack:"6/Qt.", sku:"PB0027180AA"},{pack:"4/Gal.", sku:"PB0027180AC"}], desc:"Heavy-duty oven cleaner for baked-on grease on ovens, grills and stoves."},
    {id:"ht-grill", name:"HT Grill Cleaner", cat:"Warewash", sub:"Cooking Surfaces", pack:"Qt.", sku:"PB0015210AA"},
    {id:"workforce-oven", name:"Workforce Non-Caustic Oven & Grill Cleaner", cat:"Warewash", sub:"Cooking Surfaces", pack:"Qt.", sku:"PB00MAG02BA"},
    // Presoaks
    {id:"oxy-complete", name:"Oxy Complete", cat:"Warewash", sub:"Presoaks", pack:"5 lb.", sku:"PB0014727AA"},
    {id:"silver-brilliant", name:"Silver Brilliant Presoak", cat:"Warewash", sub:"Presoaks", code:"PROBSBPXXXXX", opts:[{pack:"4/Gal.", sku:"PB0018340AA"},{pack:"5 Gal.", sku:"PB0018340AB"}], desc:"Flatware presoak that brightens silver, prevents tarnish and improves sheeting."},
    {id:"solid-silver-brite", name:"Solid Silver Brite Solid Flatware Soak", cat:"Warewash", sub:"Presoaks", pack:"2/8 lb.", sku:"PB0011034AA"},
    // Cleaners & Degreasers
    {id:"citra-sol", name:"Citra Sol Cleaner Degreaser", cat:"Warewash", sub:"Cleaners & Degreasers", pack:"4/Gal.", sku:"PB00RD102AB"},
    {id:"hd-pride", name:"HD Pride Cleaner", cat:"Warewash", sub:"Cleaners & Degreasers", pack:"Gal.", sku:"PB0015770AB"},
    {id:"lavender-express", name:"Lavender Express Cleaner Degreaser", cat:"Warewash", sub:"Cleaners & Degreasers", code:"PROBLEXXXXX", opts:[{pack:"4/Gal.", sku:"PB0016600AD"},{pack:"5 Gal.", sku:"PB0016600AE"}], desc:"Multi-purpose cleaner and degreaser with a bold lavender scent."},
    // Pot & Pan
    {id:"bar-glass", name:"Bar Glass Manual Detergent", cat:"Warewash", sub:"Pot & Pan", pack:"4/Gal.", sku:"PB0011428AB"},
    {id:"clean-pro", name:"Clean Pro Pot & Pan Detergent", cat:"Warewash", sub:"Pot & Pan", code:"PROBCPPXXXXX", opts:[{pack:"4/Gal.", sku:"PB0019865AB"},{pack:"5 Gal.", sku:"PB0019865AC"}], desc:"Thick-sudsing pot and pan detergent for all water types. Baby powder scent."},
    {id:"emerald", name:"Emerald Phosphate Free Detergent", cat:"Warewash", sub:"Pot & Pan", code:"PROBEPFXXXXX", opts:[{pack:"4/Gal.", sku:"PB0017840AA"},{pack:"5 Gal.", sku:"PB0017840AB"}], desc:"Phosphate-free detergent, tough on soil and gentle on hands. Citrus scent."},
    {id:"lf-zircon", name:"LF Zircon Phosphate Free Detergent", cat:"Warewash", sub:"Pot & Pan", pack:"5 Gal.", sku:"PB0017835AB", note:"Min. order 36"},
    {id:"sapphire", name:"Sapphire Phosphate Free Detergent", cat:"Warewash", sub:"Pot & Pan", code:"PROBSPXXXXX", opts:[{pack:"2/Gal. (FS)", sku:"PB0021000AB"},{pack:"4/Gal.", sku:"PB0021000AC"},{pack:"2.5 Gal.", sku:"PB0021000AG"},{pack:"5 Gal.", sku:"PB0021000AD"}], desc:"Premium phosphate-free pot and pan detergent with long-lasting suds."},
    {id:"sapphire-spray", name:"Sapphire Power Spray Foaming Hand Dish Detergent", cat:"Warewash", sub:"Pot & Pan", pack:"6/22 oz.", sku:"PB0011187AA"},
    {id:"solid-clean", name:"Solid Clean Pot & Pan Detergent", cat:"Warewash", sub:"Pot & Pan", pack:"2/5 lb.", sku:"PB0021280AA"},
    // Specialty Cleaners
    {id:"chlor-clean", name:"Chlor Clean High-Foaming Chlorinated Cleaner", cat:"Warewash", sub:"Specialty Cleaners", pack:"4/1 Gal.", sku:"PB0012310AA"},
    {id:"clean-freeze", name:"Clean Freeze Alkaline Cleaner", cat:"Warewash", sub:"Specialty Cleaners", pack:"Gal.", sku:"PB0023330AA"},
    {id:"enhance", name:"Enhance Aerosol Spray Cleaner", place:[["Warewash","Specialty Cleaners"],["Housekeeping","Polishes"]], pack:"14.5 oz.", sku:"PB00QUE01AA"},
    {id:"grease-free", name:"Grease Free Degreaser", cat:"Warewash", sub:"Specialty Cleaners", code:"PROBGFDXXXXX", opts:[{pack:"4/Gal.", sku:"PB0010661AC"},{pack:"5 Gal.", sku:"PB0010661AB"}], desc:"Bacteria-based treatment that digests grease and controls odors in drain lines and grease traps."},
    {id:"produceshield", name:"ProduceShield+", cat:"Warewash", sub:"Specialty Cleaners", pack:"2.5 Gal.", sku:"PB0005089AA"},
    {id:"scalaway", name:"Scalaway Lime Scale Remover", cat:"Warewash", sub:"Specialty Cleaners", pack:"Gal.", sku:"PB0021020AA"},
  
    /* ---------- HAND CARE ---------- */
    {id:"hand-soap-floral", name:"Amenities Hand Soap, Floral", cat:"Hand Care", sub:"Hand Soaps", pack:"4/1 Gal.", sku:"PB0013950AA", place:[["Hand Care","Hand Soaps"],["Housekeeping","Amenities Hygiene System"]]},
    {id:"af-hand-soap", name:"Antibacterial Foaming Hand Soap", cat:"Hand Care", sub:"Hand Soaps", pack:"Gal.", sku:"PB00CUS08AE"},
    {id:"blue-foaming-silk", name:"Blue Foaming Silk, Mountain Spring Scent", cat:"Hand Care", sub:"Hand Soaps", pack:"2/Gal.", sku:"PB0027234AF"},
    {id:"clean-simple-lotion", name:"Clean & Simple Lotion Soap", cat:"Hand Care", sub:"Hand Soaps", pack:"Gal.", sku:"PB0015485AB"},
    {id:"clear-foaming-silk", name:"Clear Foaming Silk Dye Free Foaming Hand Soap", cat:"Hand Care", sub:"Hand Soaps", pack:"Gal.", sku:"PB0027235AA"},
    {id:"clear-silk-lotion", name:"Clear Silk Lotion Soap", cat:"Hand Care", sub:"Hand Soaps", pack:"Gal.", sku:"PB0027230AB"},
    {id:"e3-gal", name:"E3 Foaming Hand Sanitizer", cat:"Hand Care", sub:"Hand Sanitizers", pack:"Gal.", sku:"PB00CUS08AF"},
    {id:"alcohol-foam", name:"Alcohol Foaming Hand Sanitizer", cat:"Hand Care", sub:"Hand Sanitizers", pack:"Gal.", sku:"PB00CUS08AG"},
    {id:"af-cart-citrus", name:"Antibacterial Foaming Hand Soap Cartridge, Citrus Spice", cat:"Hand Care", sub:"Cartridge System", pack:"3/1250 mL", sku:"PB00CUS08AB"},
    {id:"e3-cart", name:"E3 Foaming Hand Sanitizer Cartridge, Dye & Fragrance Free", cat:"Hand Care", sub:"Cartridge System", pack:"3/1250 mL", sku:"PB00CUS08AC"},
    {id:"foam-cart-tropical", name:"Foaming Hand Soap Cartridge, Tropical Scent", cat:"Hand Care", sub:"Cartridge System", pack:"3/1250 mL", sku:"PB00CUS08AD"},
    {id:"manual-dispensers", name:"Manual Dispensers", cat:"Hand Care", sub:"Cartridge System", code:"PROBMDSXXXXX", opts:[{pack:"White", sku:"PB00OPH02AA"},{pack:"Black", sku:"PB00OPH02AB"}], optLabel:"Color", desc:"Manual dispenser for 1.25 L cartridges. ADA compliant, up to 3,125 uses per cartridge."},
    {id:"touchfree-dispensers", name:"Touch-Free Dispensers", cat:"Hand Care", sub:"Cartridge System", code:"PROBTFDXXXXX", opts:[{pack:"White", sku:"PB00OPH02AC"},{pack:"Black", sku:"PB00OPH02AD"}], optLabel:"Color", desc:"Touch-free dispenser for 1.25 L cartridges. ADA compliant, up to 3,125 uses per cartridge."},
  
    /* ---------- HOUSEKEEPING ---------- */
    {id:"eraser", name:"Eraser Cleaner & Destainer", cat:"Housekeeping", sub:"Bathroom Cleaners", pack:"Qt.", sku:"PB0012690AB"},
    {id:"protect24", name:"Protect24 Sanitizer/Disinfectant", cat:"Housekeeping", sub:"All Purpose Cleaners", code:"PROBP24XXXXX", opts:[{pack:"6/Qt.", sku:"PB0004629AA"},{pack:"2/Gal.", sku:"PB0004629AB"}], desc:"Ready-to-use sanitizer/disinfectant that keeps killing 99.9% of bacteria for 24 hours. Gallons refill the quart bottles."},
    {id:"actizone-f5", name:"Actizone F5 24 Hour Sanitizer/Disinfectant RTU", cat:"Housekeeping", sub:"All Purpose Cleaners", pack:"Qt.", sku:"PB00NEX01AA"},
    {id:"citrus-clean", name:"Citrus Clean All Purpose Cleaner", cat:"Housekeeping", sub:"All Purpose Cleaners", pack:"4/Gal.", sku:"PB0015120AD"},
    {id:"lavender-q", name:"Lavender Q Cleaner", cat:"Housekeeping", sub:"All Purpose Cleaners", pack:"Gal.", sku:"PB0016759AA"},
    {id:"lemon-q", name:"Lemon Q Cleaner", cat:"Housekeeping", sub:"All Purpose Cleaners", pack:"Gal.", sku:"PB0016760AB"},
    {id:"pine-q", name:"Pine Q All Purpose Cleaner", cat:"Housekeeping", sub:"All Purpose Cleaners", pack:"Gal.", sku:"PB0019740AA"},
    {id:"metal-brite", name:"Metal Brite Stainless Steel Cleaner", cat:"Housekeeping", sub:"Polishes", pack:"Qt.", sku:"PB0022020AA"},
    {id:"rejuvenate", name:"Rejuvenate Polish", cat:"Housekeeping", sub:"Polishes", pack:"17 oz.", sku:"PB00QUE01AB"},
    {id:"clear-view-conc", name:"Clear View Concentrate Glass Cleaner", cat:"Housekeeping", sub:"Glass Cleaners", pack:"Gal.", sku:"PB0023040AB"},
    {id:"clear-view-rtu", name:"Clear View RTU Glass Cleaner", cat:"Housekeeping", sub:"Glass Cleaners", pack:"Qt.", sku:"PB0023140AA"},
    {id:"glass-guard", name:"Glass Guard Pro RTU Glass Cleaner & Protectant", cat:"Housekeeping", sub:"Glass Cleaners", pack:"6/1 Qt.", sku:"PB0011192AA"},
    {id:"spots-away", name:"Spots Away Carpet Stain Remover", cat:"Housekeeping", sub:"Carpet Cleaners", pack:"18 oz.", sku:"PB00QUE01AC"},
    {id:"urinal-mat", name:"Antimicrobial Urinal Mat", cat:"Housekeeping", sub:"Restroom Care", pack:"", sku:"PB00WIZ01AB"},
    {id:"splash-hog", name:"Splash Hog Urinal Screen", cat:"Housekeeping", sub:"Restroom Care", pack:"", sku:"PB00WIZ01AA"},
    {id:"smoke-odor", name:"Extreme Smoke Odor Out", cat:"Housekeeping", sub:"Air Care", pack:"6/32 oz.", sku:"PB0011062AA"},
    {id:"cannabis-odor", name:"Extreme Cannabis Odor Out", cat:"Housekeeping", sub:"Air Care", pack:"6/32 oz.", sku:"PB0011063AA"},
    {id:"linen-fresh-rtu", name:"Linen Fresh RTU Fabric Refresher & Softener", cat:"Housekeeping", sub:"Air Care", pack:"Qt.", sku:"PB0027258AA"},
    {id:"amen-shampoo", name:"Amenities Shampoo Cartridge", cat:"Housekeeping", sub:"Amenities Hygiene System", pack:"", sku:"00026"},
    {id:"amen-conditioner", name:"Amenities Conditioner Cartridge", cat:"Housekeeping", sub:"Amenities Hygiene System", pack:"", sku:"00027"},
    {id:"amen-bodywash", name:"Amenities Body Wash Cartridge", cat:"Housekeeping", sub:"Amenities Hygiene System", pack:"", sku:"00028"},
    {id:"amen-handsoap", name:"Amenities Hand Soap Cartridge", cat:"Housekeeping", sub:"Amenities Hygiene System", pack:"", sku:"00029"},
    {id:"amen-pump", name:"Amenities Cartridge Pump", cat:"Housekeeping", sub:"Amenities Hygiene System", pack:"", sku:"00036"},
    {id:"amen-dispenser", name:"Amenities Dispenser", cat:"Housekeeping", sub:"Amenities Hygiene System", opts:[{pack:"White", sku:"00038"},{pack:"Black", sku:"00040"}], optLabel:"Color"},
    {id:"g10", name:"Galaxy 10 Lemon Ginger Odor Counteractant", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"2/Gal. (FS)", sku:"PB0027215AB"},
    {id:"g11", name:"Galaxy 11 Luxury Suite Fabric Refresher & Softener", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"2/Gal.", sku:"PB0027259AA"},
    {id:"g12", name:"Galaxy 12 Linen Fresh Fabric Refresher", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0027225AB"},
    {id:"g14", name:"Galaxy 14 Lavender Fresh Air Freshener", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0027205AA"},
    {id:"g15", name:"Galaxy 15 Polynesian Tiare Air Freshener", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0013685AA"},
    {id:"galaxy-20", name:"Galaxy 20 Bath Force Ultra Bathroom Cleaner", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0027263AA"},
    {id:"g21", name:"Galaxy 21 Bathroom Disinfectant", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Gal.", sku:"PB0027240AA"},
    {id:"g22", name:"Galaxy 22 Green Care Oxygen Power Cleaner", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0014081AA"},
    {id:"g25", name:"Galaxy 25 Citrus Tub & Tile Bathroom Cleaner", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0027210AA"},
    {id:"g31", name:"Galaxy 31 Clear Vision Glass Cleaner", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0023040AA"},
    {id:"g40", name:"Galaxy 40 Easy Mop Floor Cleaner", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0018570AA"},
    {id:"g50", name:"Galaxy 50 Green Oxy Plus", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Gal.", sku:"PB0014081AC"},
    {id:"g51", name:"Galaxy 51 Wave Plus All Purpose Cleaner", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB00RD102AC"},
    {id:"galaxy-53", name:"Galaxy 53 Lavender Plus All Purpose Cleaner", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Galaxy", sku:"PB0016600AA"},
    {id:"g54", name:"Galaxy 54 Neutral Disinfectant", cat:"Housekeeping", sub:"Galaxy Dispensing System", pack:"Gal.", sku:"PB0027241AA"},
  
    /* ---------- LAUNDRY ---------- */
    {id:"break-out", name:"Break Out Alkali Laundry Detergent", cat:"Laundry", sub:"Alkali, Solvent & Conditioner", code:"PROBBOXXXXX", opts:[{pack:"5 Gal.", sku:"PB0016900AA"},{pack:"15 Gal.", sku:"PB0016900AB"},{pack:"55 Gal.", sku:"PB0016900AG"}], desc:"Concentrated laundry break for heavy grease soils. Works in all water conditions."},
    {id:"conditioner-se", name:"Conditioner SE Laundry Conditioner", cat:"Laundry", sub:"Alkali, Solvent & Conditioner", pack:"5 Gal.", sku:"PB0021025AA", note:"Min. order 36"},
    {id:"linen-boost", name:"Linen Boost", cat:"Laundry", sub:"Alkali, Solvent & Conditioner", pack:"5 Gal.", sku:"PB0022679AA"},
    {id:"suds-all", name:"Suds All Liquid Laundry Detergent", cat:"Laundry", sub:"Detergents", code:"PROBSALXXXXX", opts:[{pack:"2/Gal.", sku:"PB0015780AB"},{pack:"5 Gal.", sku:"PB0015780AA"}], desc:"High-sudsing liquid detergent for light to medium soil in home-style machines. Citrus scent."},
    {id:"victory-he", name:"Victory HE Laundry Detergent", cat:"Laundry", sub:"Detergents", code:"PROBVHEXXXXX", opts:[{pack:"2.5 Gal.", sku:"PB0027245AF"},{pack:"15 Gal.", sku:"PB0027245AE"}], desc:"Hypoallergenic high-efficiency detergent, dye and fragrance free. Hot or cold water."},
    {id:"detergent-plus", name:"Detergent Plus", cat:"Laundry", sub:"Detergents", code:"PROBDPXXXXX", opts:[{pack:"5 Gal.", sku:"PB0017005AA"},{pack:"15 Gal.", sku:"PB0017005AB"},{pack:"55 Gal.", sku:"PB0017005AC"}], desc:"Liquid detergent for oily soils like lipstick, shoe polish and sunscreen. Citrus scent."},
    {id:"enzyme-power", name:"Enzyme Power Laundry Detergent", cat:"Laundry", sub:"Detergents", code:"PROBEPLXXXXX", opts:[{pack:"5 Gal.", sku:"PB0016905AF"},{pack:"15 Gal.", sku:"PB0016905AI"}], desc:"Detergent that removes the need for separate break and sour steps. Works at lower temperatures."},
    {id:"es-bright", name:"ES Laundry Bright Detergent", cat:"Laundry", sub:"Detergents", code:"PROBESLXXXXX", opts:[{pack:"2.5 Gal.", sku:"PB0023385AH"},{pack:"5 Gal.", sku:"PB0023385AB"},{pack:"15 Gal.", sku:"PB0023385AC"}], desc:"One-shot low-temp liquid detergent for hotels, motels and nursing homes."},
    {id:"tribute-he", name:"Tribute HE Laundry Detergent", cat:"Laundry", sub:"Detergents", code:"PROBTLDXXXXX", opts:[{pack:"2/Gal.", sku:"PB0027243AA"},{pack:"2.5 Gal.", sku:"PB0027243AI"},{pack:"5 Gal.", sku:"PB0027243AC"},{pack:"15 Gal.", sku:"PB0027243AH"}], desc:"High-efficiency detergent that cleans hard and stays gentle on fabric. Hot or cold water."},
    {id:"wave", name:"Wave Laundry Detergent", cat:"Laundry", sub:"Detergents", code:"PROBWXXXXX", opts:[{pack:"5 Gal.", sku:"PB0013775AA"},{pack:"15 Gal.", sku:"PB0013775AB"},{pack:"55 Gal.", sku:"PB0013775AI"}], desc:"Economical liquid laundry concentrate with optical brighteners for home and commercial machines."},
    {id:"enzyme-clean", name:"Enzyme Clean Laundry Detergent", cat:"Laundry", sub:"Detergents", code:"PROBECXXXXX", opts:[{pack:"4/9 lb.", sku:"PB0014190AC"},{pack:"50 lb.", sku:"PB0014190AB"}], desc:"Detergent with color-safe bleach and brighteners. Works in low temperatures. Citrus scent."},
    {id:"new-clean", name:"New Clean Laundry Detergent", cat:"Laundry", sub:"Detergents", pack:"50 lb.", sku:"PB0012540AA", note:"Min. order 36"},
    {id:"new-clean-3", name:"New Clean III Laundry Detergent", cat:"Laundry", sub:"Detergents", pack:"50 lb.", sku:"PB0012665AB"},
    {id:"opti-brite", name:"Opti-Brite All-In-One Towel & Rag Powder Laundry Detergent", cat:"Laundry", sub:"Detergents", pack:"50 lb.", sku:"PB0011691AA"},
    {id:"oxy-brilliant", name:"Oxy Brilliant Bleach", cat:"Laundry", sub:"Destainers", code:"PROBOBBXXXXX", opts:[{pack:"2.5 Gal.", sku:"PB0017150AH"},{pack:"5 Gal.", sku:"PB0017150AB"},{pack:"15 Gal.", sku:"PB0017150AC"},{pack:"55 Gal.", sku:"PB0017150AI"}], desc:"Concentrated peroxide bleach that is safe for most colored fabrics."},
    {id:"chlor-white", name:"Chlor White Liquid Bleach", cat:"Laundry", sub:"Destainers", code:"PROBCWXXXXX", opts:[{pack:"2.5 Gal.", sku:"PB0005205AJ", note:"Min. order 48"},{pack:"5 Gal.", sku:"PB0005205AD"},{pack:"15 Gal.", sku:"PB0005205AE"},{pack:"55 Gal.", sku:"PB0005205AI", note:"Min. order 4"}], desc:"Maximum-strength liquid bleach for cotton and synthetics. Not for silk, wool or nylon."},
    {id:"sour-ultra", name:"Sour Ultra", cat:"Laundry", sub:"Sours", opts:[{pack:"5 Gal.", sku:"PB0011204AA"},{pack:"15 Gal.", sku:"PB0011204AB"}]},
    {id:"sour-advanced", name:"Sour Advanced", cat:"Laundry", sub:"Sours", pack:"5 Gal.", sku:"PB0027242AB"},
    {id:"sour-all", name:"Sour All", cat:"Laundry", sub:"Sours", pack:"5 Gal.", sku:"PB0022630AA"},
    {id:"sour-extra", name:"Sour Extra", cat:"Laundry", sub:"Sours", code:"PROBSEXXXXX", opts:[{pack:"5 Gal.", sku:"PB0016894AA"},{pack:"15 Gal.", sku:"PB0016894AB"},{pack:"55 Gal.", sku:"PB0016894AE"}], desc:"Laundry sour that removes iron and rust spots and brightens yellowed linens."},
    {id:"soft-free", name:"Soft Free Softener", cat:"Laundry", sub:"Softeners", pack:"15 Gal.", sku:"PB0027248AC", img:"https://images.jmcatalog.com/prdimgs/Sea23te3x4/PROB/PROBPB0027247AC.JPG", desc:"Fragrance-free fabric softener. Photo shows the matching softener drum."},
    {id:"soft-select", name:"Soft Select Softener", cat:"Laundry", sub:"Softeners", code:"PROBSSCXXXXX", opts:[{pack:"2.5 Gal.", sku:"PB0027247AE"},{pack:"5 Gal.", sku:"PB0027247AC"},{pack:"15 Gal.", sku:"PB0027247AD"}], desc:"Concentrated softener that leaves linen smelling fresh. Springtime scent."},
    {id:"soft-sunset", name:"Soft Sunset Softener", cat:"Laundry", sub:"Softeners", code:"PROBSUNXXXXX", opts:[{pack:"5 Gal.", sku:"PB0027249AA"},{pack:"15 Gal.", sku:"PB0027249AB"}], desc:"Concentrated softener that reduces static and leaves linen soft. Island Escape scent."},
    {id:"soft-touch", name:"Soft Touch Softener", cat:"Laundry", sub:"Softeners", pack:"5 Gal.", sku:"PB0017340AA"},
    {id:"soft-touch-plus", name:"Soft Touch Plus Softener", cat:"Laundry", sub:"Softeners", code:"PROBSTPXXXXX", opts:[{pack:"5 Gal.", sku:"PB0027071AA"},{pack:"15 Gal.", sku:"PB0027071AB"},{pack:"55 Gal.", sku:"PB0027071AH"}], desc:"Concentrated softener that reduces wrinkles and static. April fresh scent."},
    {id:"sour-soft-plus", name:"Sour/Soft Plus", cat:"Laundry", sub:"Sour/Softener", code:"PROBSSPXXXXX", opts:[{pack:"5 Gal.", sku:"PB0016898AA"},{pack:"15 Gal.", sku:"PB0016898AB"}], desc:"Concentrated sour and anti-yellowing agent that neutralizes leftover alkalinity in linens. Citrus scent."},
    {id:"size-all", name:"Size All Sizing", cat:"Laundry", sub:"Sizing", pack:"5 Gal.", sku:"PB00ALP01AD"},
    {id:"stain-pro-b", name:"Stain Pro B Pre-Spotter", cat:"Laundry", sub:"Pre-Spotters", pack:"Qt.", sku:"PB0027185AA"},
    {id:"stain-pro-c", name:"Stain Pro C Pre-Spotter", cat:"Laundry", sub:"Pre-Spotters", pack:"Qt.", sku:"PB0012690AC"},
    {id:"stain-pro-e", name:"Stain Pro E Pre-Spotter", place:[["Laundry","Pre-Spotters"],["Housekeeping","Carpet Cleaners"]], pack:"Qt.", sku:"PB0014050AD"},
    {id:"stain-pro-o", name:"Stain Pro O Pre-Spotter", cat:"Laundry", sub:"Pre-Spotters", pack:"Qt.", sku:"PB0022679AC"},
    {id:"stain-pro-r", name:"Stain Pro R Pre-Spotter", cat:"Laundry", sub:"Pre-Spotters", pack:"Qt.", sku:"PB0027190AA"},
    {id:"stain-pro-kit", name:"Stain Pro Pre-Spotter Starter Kit", cat:"Laundry", sub:"Pre-Spotters", pack:"6/1 Qt.", sku:"PB00PSSTRKT"},
    {id:"spotter-chart", name:"Pre-Spotters Chart", cat:"Laundry", sub:"Pre-Spotters", opts:[{pack:"Regular", sku:"PB00CHARTSP"},{pack:"Small", sku:"PB00CHARTSPS"}]},
    {id:"stain-pro-1", name:"Stain Pro 1 Reclaim", cat:"Laundry", sub:"Reclaim", code:"PROBSP1XXXXX", opts:[{pack:"10/1.5 lb.", sku:"PB0027170AA"},{pack:"20 lb.", sku:"PB0027170AB"}], desc:"Reclaims tough stains on white linen that were missed in pre-spotting or washing."},
    {id:"stain-pro-2", name:"Stain Pro 2 Reclaim", cat:"Laundry", sub:"Reclaim", pack:"1.5 lb.", sku:"PB0027175AA"},
    {id:"stain-pro-3", name:"Stain Pro 3 Reclaim", cat:"Laundry", sub:"Reclaim", pack:"1 lb.", sku:"PB0004950AA"},
    /* ---------- MOPS (shown as "Mops", no brand name on the cards) ----------
       sku = the maker's item number, so the quote email tells you exactly what to order. */
    // Looped-End Wet Mops
    // Wet Mops
    {"id": "m-looped-blend", "brand": "tuway", "name": "Blended Looped-End Wet Mop", "cat": "Mops", "sub": "Wet Mops", "kind": "Looped-End Wet Mops", "desc": "Cotton/synthetic blend with looped ends for less lint and longer life than cut-end mops. Launderable.", "pack": "20 oz, 1\" band, natural", "sku": "BLL-20-1", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWBLL.JPG"},
    {"id": "m-looped-economy", "brand": "tuway", "name": "Economy Looped-End Wet Mop", "cat": "Mops", "sub": "Wet Mops", "kind": "Looped-End Wet Mops", "desc": "100% cotton looped-end mop at a budget price. Good for restrooms, spot cleaning and heavy soil. 12 per case.", "opts": [{"pack": "Medium, 1\" band", "sku": "DOL16-1", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW18.JPG"}, {"pack": "Medium/Large, 1\" band", "sku": "DOL20-1", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW18.JPG"}, {"pack": "Large, 1\" band", "sku": "DOL24-1", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW18.JPG"}, {"pack": "Large, 5\" band", "sku": "DOL24-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW18.JPG"}, {"pack": "X-Large, 1\" band", "sku": "DOL32-1", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW18.JPG"}], "code": "MDOLXXXXX"},
    {"id": "m-cut-cotton", "brand": "tuway", "name": "Cotton Cut-End Wet Mop", "cat": "Mops", "sub": "Wet Mops", "kind": "Cut-End Wet Mops", "desc": "Classic 4-ply cotton mop. Absorbent and dependable for damp mopping, restrooms, kitchens and stripping.", "opts": [{"pack": "12 oz, 1\" band", "sku": "SO1216", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTB-SO.JPG"}, {"pack": "16 oz, 1\" band", "sku": "SO1620", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTB-SO.JPG"}, {"pack": "20 oz, 1\" band", "sku": "SO2024", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTB-SO.JPG"}, {"pack": "20 oz, 5\" band", "sku": "SO2024-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTB-SO.JPG"}, {"pack": "24 oz, 1\" band", "sku": "SO2432", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTB-SO.JPG"}, {"pack": "32 oz, 1\" band", "sku": "SO32", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTB-SO.JPG"}], "code": "MSOXXXXX"},
    {"id": "m-cut-blend", "brand": "tuway", "name": "Blended Cotton Cut-End Wet Mop", "cat": "Mops", "sub": "Wet Mops", "kind": "Cut-End Wet Mops", "desc": "Cotton blend that holds more water and wrings out easier. Color-coded options keep areas separate.", "opts": [{"pack": "16 oz, blue", "sku": "BLC16-B", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWBLC.JPG"}, {"pack": "24 oz, blue", "sku": "BLC24-B", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWBLC.JPG"}, {"pack": "24 oz, natural", "sku": "BLC24-N", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWBLC.JPG"}, {"pack": "32 oz, blue", "sku": "BLC32-B", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWBLC.JPG"}], "code": "MBLCXXXXX"},
    {"id": "m-screw-on", "brand": "tuway", "name": "Screw-On Cut-End Wet Mop", "cat": "Mops", "sub": "Wet Mops", "kind": "Cut-End Wet Mops", "desc": "12 oz cotton mop that screws onto a threaded handle. Quick to change, no clamp needed.", "pack": "12 oz, screw-on", "sku": "SO1216-MM", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTB-SO.JPG"},
    {"id": "m-cut-rayon", "brand": "tuway", "name": "Rayon Cut-End Wet Mop", "cat": "Mops", "sub": "Wet Mops", "kind": "Cut-End Wet Mops", "desc": "Great for laying disinfectant, sealer, stripper and finish. Resists mold and mildew so it stays fresher longer.", "pack": "16 oz, 1 1/4\" band", "sku": "TOS1620", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWTOS.JPG"},
    {"id": "m-rough", "brand": "tuway", "name": "Rough-Floor Wet Mop", "cat": "Mops", "sub": "Wet Mops", "kind": "Specialty Wet Mops", "desc": "Tightly woven fiber that holds up on rough, abrasive and anti-slip floors. Low lint. 12 per case.", "pack": "Medium", "sku": "RM-MED", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW57.JPG"},
    {"id": "m-finish", "brand": "tuway", "name": "Floor Finish Mop", "cat": "Mops", "sub": "Wet Mops", "kind": "Floor Finish Mops", "desc": "Rayon looped-end mop made just for laying floor finish. Wide spread for gap-free coverage in one pass.", "opts": [{"pack": "Medium, 1\" band", "sku": "FM16-1", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTR-FM.JPG"}, {"pack": "Medium/Large, 1\" band", "sku": "FM20-1", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTR-FM.JPG"}, {"pack": "Large, 1\" band", "sku": "FM24-1", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTR-FM.JPG"}, {"pack": "Large, 5\" band", "sku": "FM24-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWWTR-FM.JPG"}], "code": "MFMXXXXX"},
    {"id": "m-wall-head", "brand": "tuway", "name": "Wall Wash Mop Head", "cat": "Mops", "sub": "Wet Mops", "kind": "Wall & Ceiling Mops", "desc": "Cotton mop head for washing walls and ceilings. Stands up to repeat laundering. 12 per case.", "pack": "7\" x 3 5/8\"", "sku": "716C", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW74.JPG"},
    {"id": "m-wall-frame", "brand": "tuway", "name": "Wall Wash Frame & Handle", "cat": "Mops", "sub": "Wet Mops", "kind": "Wall & Ceiling Mops", "desc": "Frame and handle for the wall wash mop head.", "pack": "Frame + handle", "sku": "716", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW75.JPG"},
    // Dust Mops
    {"id": "m-dust-cotton", "brand": "tuway", "name": "Cotton Dust Mop Head", "cat": "Mops", "sub": "Dust Mops", "kind": "Cut-End Dust Mops", "desc": "Economical long-fringe cotton dust mop. Fits standard wire frames.", "opts": [{"pack": "18\" x 5\"", "sku": "SS18-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSS24-5.JPG"}, {"pack": "24\" x 5\"", "sku": "SS24-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSS24-5.JPG"}, {"pack": "36\" x 5\"", "sku": "SS36-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSS24-5.JPG"}, {"pack": "48\" x 5\"", "sku": "SS48-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSS24-5.JPG"}, {"pack": "60\" x 5\"", "sku": "SS60-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSS24-5.JPG"}, {"pack": "72\" x 5\"", "sku": "SS72-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSS24-5.JPG"}, {"pack": "24\" x 3 1/4\"", "sku": "BX24-3-4", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWASS-SS.JPG"}, {"pack": "48\" x 3 1/4\"", "sku": "BX48-3-4", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSS24-5.JPG"}], "code": "MSSXXXXX"},
    {"id": "m-dust-looped", "brand": "tuway", "name": "Launderable Looped Dust Mop", "cat": "Mops", "sub": "Dust Mops", "kind": "Looped-End Dust Mops", "desc": "Twisted polyester loops that won't unravel. Built for daily dust mopping and heavy laundering. 5\" wide, natural.", "opts": [{"pack": "12\"", "sku": "LM12-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWLMM-LM.JPG"}, {"pack": "18\"", "sku": "LM18-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWLMM-LM.JPG"}, {"pack": "24\"", "sku": "LM24-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWLMM-LM.JPG"}, {"pack": "36\"", "sku": "LM36-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWLMM-LM.JPG"}, {"pack": "48\"", "sku": "LM48-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWLMM-LM.JPG"}, {"pack": "60\"", "sku": "LM60-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWLMM-LM.JPG"}], "code": "MLMXXXXX"},
    {"id": "m-dust-looped-blue", "brand": "tuway", "name": "Color-Coded Looped Dust Mop, Blue", "cat": "Mops", "sub": "Dust Mops", "kind": "Looped-End Dust Mops", "desc": "Same long-lasting looped dust mop in blue, so you can keep one for each area.", "opts": [{"pack": "24\"", "sku": "LM24-5B", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWLMM-LM.JPG"}, {"pack": "48\"", "sku": "LM48-5B", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWLMM-LM.JPG"}]},
    {"id": "m-dust-disp", "brand": "tuway", "name": "Disposable Treated Dust Mop", "cat": "Mops", "sub": "Dust Mops", "kind": "Disposable Dust Mops", "desc": "Pre-treated cotton blend for good pick-up with the convenience of a disposable. Great for warehouses and construction clean-up. 12 per case.", "opts": [{"pack": "18\" x 5\"", "sku": "D18-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWDT-D.JPG"}, {"pack": "24\" x 5\"", "sku": "D24-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWDT-D.JPG"}, {"pack": "36\" x 5\"", "sku": "D36-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWDT-D.JPG"}, {"pack": "48\" x 5\"", "sku": "D48-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWDT-D.JPG"}], "code": "MDXXXXX"},
    {"id": "m-dust-roll", "brand": "tuway", "name": "Disposable Dust Mop Roll, 40 ft", "cat": "Mops", "sub": "Dust Mops", "kind": "Disposable Dust Mops", "desc": "Tear off a fresh section for each use. Fits Velcro dust mop frames.", "pack": "40 ft roll", "sku": "MOD-40", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWZL-MOD-40.JPG"},
    {"id": "m-wedge-head", "brand": "tuway", "name": "Wedge Dust Mop Head", "cat": "Mops", "sub": "Dust Mops", "kind": "Small-Area Dust Mops", "desc": "Lies flat to reach under desks and furniture. Made for classrooms and offices.", "pack": "Cotton", "sku": "1010C", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWTWH-1010C.JPG"},
    {"id": "m-wedge-frame", "brand": "tuway", "name": "Wedge Dust Mop Frame & Handle", "cat": "Mops", "sub": "Dust Mops", "kind": "Small-Area Dust Mops", "desc": "Frame and wood handle for the wedge mop head.", "pack": "Frame + handle", "sku": "1010", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW1010.JPG"},
    {"id": "m-twoway-head", "brand": "tuway", "name": "Two-Way Dust Mop Head", "cat": "Mops", "sub": "Dust Mops", "kind": "Small-Area Dust Mops", "desc": "Replacement head for the two-way dust mop frame.", "pack": "12\"", "sku": "1019C", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWTWH.JPG"},
    {"id": "m-twoway", "brand": "tuway", "name": "Two-Way Dust Mop Frame & Handle", "cat": "Mops", "sub": "Dust Mops", "kind": "Small-Area Dust Mops", "desc": "Compact frame and handle for smaller rooms.", "opts": [{"pack": "12\"", "sku": "1019", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW1016.JPG"}, {"pack": "15\"", "sku": "1023", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW1016.JPG"}]},
    // Microfiber
    {"id": "m-mf-flat", "brand": "tuway", "name": "Microfiber Flat Mop Pad", "cat": "Mops", "sub": "Microfiber", "kind": "Microfiber Mops", "desc": "For damp mopping, dusting or laying finish. Velcro back fits flat mop frames.", "opts": [{"pack": "18\"", "sku": "MFG-18", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW40.JPG"}, {"pack": "24\"", "sku": "MFG-24", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW40.JPG"}]},
    {"id": "m-mf-damp", "brand": "tuway", "name": "Microfiber Damp Mop Pad", "cat": "Mops", "sub": "Microfiber", "kind": "Microfiber Mops", "desc": "Split microfiber grabs dirt and bacteria with just water or a little cleaner. Launderable.", "opts": [{"pack": "18\", blue", "sku": "MMS-18ZL", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWMMS-18ZLB.JPG"}, {"pack": "18\", green", "sku": "MMS-18ZLG", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWMMS-18ZLG.JPG"}], "optLabel": "Color"},
    {"id": "m-mf-looped-pad", "brand": "tuway", "name": "Looped Microfiber Damp Pad, 9 in", "cat": "Mops", "sub": "Microfiber", "kind": "Microfiber Mops", "desc": "Small looped pad for tight spaces and stairs.", "pack": "9\", green & white", "sku": "MMS-9GWL", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW90.JPG"},
    {"id": "m-mf-dust-looped", "brand": "tuway", "name": "Flat Looped Dust Mop Pad, Green", "cat": "Mops", "sub": "Microfiber", "kind": "Microfiber Mops", "desc": "Looped microfiber dust pad. Lint free and launderable. Velcro back.", "opts": [{"pack": "24\"", "sku": "MFL-24LOOPGR", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW92.JPG"}, {"pack": "60\"", "sku": "MFL-60LOOPGR", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW92.JPG"}]},
    {"id": "m-bucketless", "brand": "tuway", "name": "Bucketless Mop System", "cat": "Mops", "sub": "Microfiber", "kind": "Bucketless Mop Systems", "desc": "All-in-one tank, push-button sprayer and microfiber pad. No bucket or wringer. Use for damp mopping or laying floor finish.", "opts": [{"pack": "16\" frame", "sku": "MMS-K18", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWZIPLINEII.JPG"}, {"pack": "21\" frame", "sku": "MMS-K24", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWZIPLINEII.JPG"}]},
    {"id": "m-bucketless-refill", "brand": "tuway", "name": "Bucketless Mop Refill Pad", "cat": "Mops", "sub": "Microfiber", "kind": "Bucketless Mop Systems", "desc": "Replacement damp mop pad for the bucketless mop system.", "pack": "18\"", "sku": "MMS-18", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWMMS.JPG"},
    {"id": "m-cloth", "brand": "tuway", "name": "Microfiber Terry Cloth, 16 x 16 in", "cat": "Mops", "sub": "Microfiber", "kind": "Microfiber Cloths", "desc": "All-purpose cloth for counters, glass, metal and any hard surface. Color-code by area.", "opts": [{"pack": "Blue", "sku": "MFB-74", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW89.JPG"}, {"pack": "Green", "sku": "MFB-74G", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW89.JPG"}, {"pack": "Red", "sku": "MFB-74R", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW89.JPG"}], "optLabel": "Color"},
    // Handles & Frames
    {"id": "m-frame-snap", "brand": "tuway", "name": "Snap-On Wire Dust Mop Frame", "cat": "Mops", "sub": "Handles & Frames", "kind": "Dust Mop Frames", "desc": "Heavy-duty welded wire, black powder coated against rust. Snaps onto the snap-on handle.", "opts": [{"pack": "12\" x 5\"", "sku": "SN12-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "18\" x 5\"", "sku": "SN18-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "24\" x 5\"", "sku": "SN24-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "30\" x 5\"", "sku": "SN30-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "36\" x 5\"", "sku": "SN36-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "60\" x 5\"", "sku": "SN60-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "72\" x 5\"", "sku": "SN72-5", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "18\" x 3 1/4\"", "sku": "SN18-4", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "24\" x 3 1/4\"", "sku": "SN24-4", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN.JPG"}, {"pack": "72\" x 3 1/4\" with bracket", "sku": "SN72-4", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN48-4.JPG"}], "code": "MSNXXXXX"},
    {"id": "m-frame-velcro", "brand": "tuway", "name": "Velcro Dust Mop Frame", "cat": "Mops", "sub": "Handles & Frames", "kind": "Dust Mop Frames", "desc": "No welds to break, so it outlasts wire frames. Velcro face holds microfiber pads.", "opts": [{"pack": "18\" x 5\"", "sku": "SZ18", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWZIPLINE.JPG"}, {"pack": "24\" x 5\"", "sku": "SZ24", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWZIPLINE.JPG"}, {"pack": "36\" x 5\"", "sku": "SZ36", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWZIPLINE.JPG"}, {"pack": "48\" x 5\"", "sku": "SZ48", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWZIPLINE.JPG"}]},
    {"id": "m-frame-alum", "brand": "tuway", "name": "Aluminum Flat Mop Frame", "cat": "Mops", "sub": "Handles & Frames", "kind": "Flat Mop Frames", "desc": "Lightweight aluminum frame with Velcro strips for quick pad changes.", "opts": [{"pack": "18\"", "sku": "18ALM-FRM", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW86.JPG"}, {"pack": "24\"", "sku": "24ALM-FRM", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW86.JPG"}, {"pack": "48\"", "sku": "48ALM-FRM", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW86.JPG"}]},
    {"id": "m-bigjob", "brand": "tuway", "name": "Wide Hallway Dust Mop Tool", "cat": "Mops", "sub": "Handles & Frames", "kind": "Dust Mop Frames", "desc": "Scissor design funnels dirt and folds narrow for tight spots. Swivel center and curved handle.", "opts": [{"pack": "36\"", "sku": "BJD-72", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW5.JPG"}, {"pack": "48\"", "sku": "BJD-96", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW5.JPG"}]},
    {"id": "m-handle-snap", "brand": "tuway", "name": "Snap-On Dust Mop Handle", "cat": "Mops", "sub": "Handles & Frames", "kind": "Handles", "desc": "One-hand attach to any snap-on wire frame. 360° swivel with slide lock.", "pack": "1\" x 60\", wood", "sku": "SN-H-60", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWSN-SN-60.JPG"},
    {"id": "m-handle-tele", "brand": "tuway", "name": "Telescopic Handle, 70 in", "cat": "Mops", "sub": "Handles & Frames", "kind": "Handles", "desc": "Adjustable aluminum handle for flat mop frames and pads.", "pack": "Up to 70\"", "sku": "70-HANDLE", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW86.JPG"},
    // Dusters
    {"id": "m-hd-frame", "brand": "tuway", "name": "Flexible High Duster Frame", "cat": "Mops", "sub": "Dusters", "kind": "High Dusters", "desc": "Bendable frame that reaches tops of lights, vents and ledges. Threads onto standard handles.", "pack": "27 1/2\"", "sku": "FF20FR", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWFF20FRC.JPG"},
    {"id": "m-hd-sleeve", "brand": "tuway", "name": "Flexible High Duster Sleeve", "cat": "Mops", "sub": "Dusters", "kind": "High Dusters", "desc": "20\" black and white microfiber sleeve for the flexible high duster frame. Launderable.", "pack": "20\"", "sku": "FF20MOP-TS", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWFF20MOP-TS.JPG"},
    {"id": "m-hd-kit", "brand": "tuway", "name": "Microfiber High Duster Kit", "cat": "Mops", "sub": "Dusters", "kind": "High Dusters", "desc": "Microfiber duster with a telescoping handle. Shake or vacuum to clean.", "pack": "20\" duster + handle", "sku": "FD22G-KIT", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWFD22G-KIT.JPG"},
    // Carpet & Floor Pads
    {"id": "m-bonnet-scrub", "brand": "tuway", "name": "Carpet Scrubbing Bonnet", "cat": "Mops", "sub": "Carpet & Floor Pads", "kind": "Carpet Bonnets", "desc": "Reversible bonnet with scrubber strips on both sides for light to medium soil.", "opts": [{"pack": "17\"", "sku": "C-17", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW61.JPG"}, {"pack": "19\"", "sku": "C-19", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW61.JPG"}, {"pack": "20\"", "sku": "C-20", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW61.JPG"}, {"pack": "21\"", "sku": "C-21", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUW61.JPG"}]},
    {"id": "m-floor-pad", "brand": "tuway", "name": "Microfiber Floor Machine Pad", "cat": "Mops", "sub": "Carpet & Floor Pads", "kind": "Floor Machine Pads", "desc": "Microfiber pad for floor machines. Dust, damp mop or buff hard floors.", "opts": [{"pack": "14\"", "sku": "MF-FP-14", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWMF-FP-20.JPG"}, {"pack": "20\"", "sku": "MF-FP-20", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWMF-FP-20.JPG"}, {"pack": "20\", Velcro", "sku": "MF-FP-20-V", "img": "https://images.jmcatalog.com/prdimgs/1dem5nEw1/TUW/450/TUWMF-FP-20.JPG"}]},
    /* ---------- PIP SAFETY & PPE (featured partner) ---------- */
    {"id": "p-maxiflex-ult", "brand": "pip", "name": "MaxiFlex Ultimate Nitrile Grip Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Manufacturing", "Construction", "Warehousing"], "desc": "PIP's #1 seller. Thin, breathable nylon/Lycra knit with a micro-foam nitrile palm. Great grip and dexterity for assembly, maintenance and handling.", "pack": "1 pair (sizes XS–XXL)", "sku": "34-874", "img": "https://flare.fullsource.com/images/items/a/273/PIP-34-874-A1_273x0.jpg"},
    {"id": "p-gtek-pu", "brand": "pip", "name": "PU Coated Nylon Work Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Manufacturing", "Warehousing"], "desc": "Lightweight seamless knit with a smooth polyurethane palm. A low-cost everyday glove for assembly, packing and light handling.", "opts": [{"pack": "Black", "sku": "33-B125", "img": "https://flare.fullsource.com/images/items/a/273/PIP-33-B125-A1_273x0.jpg"}, {"pack": "Gray", "sku": "33-G125", "img": "https://flare.fullsource.com/images/items/a/273/PIP-33-G125-A1_273x0.jpg"}, {"pack": "White", "sku": "33-125", "img": "https://flare.fullsource.com/images/items/a/273/PIP-33-125-A1_273x0.jpg"}], "optLabel": "Color"},
    {"id": "p-gtek-latex", "brand": "pip", "name": "Latex Crinkle Grip Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Construction", "Warehousing"], "desc": "Cotton/poly knit with a latex crinkle palm that grips rough, wet and dirty materials. A jobsite staple.", "pack": "1 pair", "sku": "39-1310", "img": "https://flare.fullsource.com/images/items/a/273/PIP-39-1310-A2_273x0.jpg"},
    {"id": "p-gtek-npg", "brand": "pip", "name": "Nitrile Coated Nylon Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Manufacturing", "Warehousing"], "desc": "Smooth nitrile palm that resists oils and grease better than PU. Economical for general handling.", "pack": "1 pair", "sku": "34-225", "img": "https://flare.fullsource.com/images/items/a/273/PIP-34-225-A2_273x0.jpg"},
    {"id": "p-maxiflex-end", "brand": "pip", "name": "MaxiFlex Endurance Micro-Dot Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Manufacturing", "Construction"], "desc": "Long-lasting nitrile palm with a micro-dot finish for extra grip and wear life.", "pack": "1 pair", "sku": "34-844", "img": "https://flare.fullsource.com/images/items/a/273/PIP-34-844-A1_273x0.jpg"},
    {"id": "p-maxiflex-act", "brand": "pip", "name": "MaxiFlex Active Ultra-Light Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Manufacturing", "Warehousing"], "desc": "Ultra-thin nitrile coating for jobs that need bare-hand feel, like small parts and electronics.", "pack": "1 pair", "sku": "34-8264", "img": "https://flare.fullsource.com/images/items/a/273/PIP-34-8264-A1_273x0.jpg"},
    {"id": "p-maxifoam", "brand": "pip", "name": "MaxiFoam Premium Foam Grip Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Manufacturing", "Construction"], "desc": "Cushioned foam nitrile palm for comfort through long shifts.", "pack": "1 pair", "sku": "34-800", "img": "https://flare.fullsource.com/images/items/a/273/PIP-34-800-A1_273x0.jpg"},
    {"id": "p-posigrip", "brand": "pip", "name": "PosiGrip Foam Nitrile Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Manufacturing", "Warehousing"], "desc": "Value polyester knit with a foam nitrile palm. Good grip on light oil.", "pack": "1 pair", "sku": "713SNF", "img": "https://flare.fullsource.com/images/items/a/273/PIP-713SNF-A2_273x0.jpg"},
    {"id": "p-touch", "brand": "pip", "name": "Touchscreen Work Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Warehousing", "Manufacturing"], "desc": "Foam nitrile grip with touchscreen fingertips, so workers can scan and use phones without taking gloves off.", "pack": "1 pair", "sku": "715SNFTP", "img": "https://flare.fullsource.com/images/items/a/273/PIP-715SNFTP-A2_273x0.jpg"},
    {"id": "p-maxidry", "brand": "pip", "name": "MaxiDry Fully Dipped Oil-Grip Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Manufacturing"], "desc": "Fully coated nitrile keeps hands dry in oils and fluids while staying flexible.", "pack": "1 pair", "sku": "56-426", "img": "https://flare.fullsource.com/images/items/a/273/PIP-56-426-A1_273x0.jpg"},
    {"id": "p-hivis-gloves", "brand": "pip", "name": "Hi-Vis Coated Work Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Construction", "Warehousing"], "desc": "Bright knit shell keeps hands visible for signaling. Smooth PU grip.", "opts": [{"pack": "Hi-vis yellow", "sku": "33-425LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-33-425LY-A1_273x0.jpg"}, {"pack": "Hi-vis orange", "sku": "33-425OR", "img": "https://flare.fullsource.com/images/items/a/273/PIP-33-425OR-A1_273x0.jpg"}], "optLabel": "Color"},
    {"id": "p-waterproof", "brand": "pip", "name": "Waterproof Double-Dipped Latex Gloves", "place": [["Gloves", "Coated Grip"]], "ind": ["Construction"], "desc": "Double latex coating keeps water and mud out. Good for concrete and wet work.", "pack": "1 pair", "sku": "55-1600", "img": "https://flare.fullsource.com/images/items/a/273/PIP-55-1600-A2_273x0.jpg"},
    {"id": "p-leather-palm", "brand": "pip", "name": "Leather Palm Work Gloves", "place": [["Gloves", "Leather"]], "ind": ["Construction", "Warehousing"], "desc": "Economy cowhide palm with fabric back. Classic all-purpose jobsite glove.", "pack": "Dozen pairs", "sku": "85-7500", "img": "https://flare.fullsource.com/images/items/a/273/PIP-85-7500-A_273x0.jpg"},
    {"id": "p-drivers", "brand": "pip", "name": "Cowhide Leather Drivers Gloves", "place": [["Gloves", "Leather"]], "ind": ["Construction", "Warehousing", "Manufacturing"], "desc": "Top grain cowhide, straight thumb. Durable and comfortable for drivers and material handling.", "pack": "Dozen pairs", "sku": "68-106", "img": "https://flare.fullsource.com/images/items/a/273/PIP-68-106-A_273x0.jpg"},
    {"id": "p-ironcat", "brand": "pip", "name": "Premium Leather Drivers Gloves", "place": [["Gloves", "Leather"]], "ind": ["Construction"], "desc": "Premium top grain palm with split cowhide back and keystone thumb for better fit.", "pack": "1 pair", "sku": "9414", "img": "https://flare.fullsource.com/images/items/a/273/PIP-9414-A_273x0.jpg"},
    {"id": "p-impact", "brand": "pip", "name": "Impact-Protection Leather Gloves", "place": [["Gloves", "Leather"]], "ind": ["Construction", "Manufacturing"], "desc": "Goatskin leather with back-of-hand impact guards and a cut-resistant blend lining for heavy work.", "pack": "1 pair", "sku": "9916", "img": "https://flare.fullsource.com/images/items/a/273/PIP-9916-A3_273x0.jpg"},
    {"id": "p-maxiflex-cut", "brand": "pip", "name": "MaxiFlex Cut-Resistant Gloves", "place": [["Gloves", "Cut-Resistant"]], "ind": ["Manufacturing", "Warehousing"], "desc": "The MaxiFlex fit and grip with built-in cut protection for sheet metal, glass and box cutters.", "pack": "1 pair", "sku": "34-8743", "img": "https://flare.fullsource.com/images/items/a/273/PIP-34-8743-A_273x0.jpg"},
    {"id": "p-polykor", "brand": "pip", "name": "PolyKor Cut-Resistant Gloves", "place": [["Gloves", "Cut-Resistant"]], "ind": ["Manufacturing", "Construction"], "desc": "Light, cool PolyKor yarn with cut protection and a smooth PU grip.", "pack": "1 pair", "sku": "16-564", "img": "https://flare.fullsource.com/images/items/a/273/PIP-16-564-A_273x0.jpg"},
    {"id": "p-maxicut", "brand": "pip", "name": "MaxiCut Ultra Cut-Resistant Gloves", "place": [["Gloves", "Cut-Resistant"]], "ind": ["Manufacturing", "Warehousing"], "desc": "Higher cut level with a premium foam nitrile grip. For metal stamping and sharp parts.", "pack": "1 pair", "sku": "44-3745", "img": "https://flare.fullsource.com/images/items/a/273/PIP-44-3745-A1_273x0.jpg"},
    {"id": "p-novax-kit", "brand": "pip", "name": "Class 0 Electrical Glove Kit", "place": [["Gloves", "Electrical"]], "ind": ["Electrical & Utility"], "desc": "Rubber insulating gloves rated to 1,000 V, leather protectors and a storage bag. Meets ASTM D120 and NFPA 70E.", "opts": [{"pack": "Size 8", "sku": "147-SK-0/8-KIT", "img": "https://flare.fullsource.com/images/items/a/273/PIP-147-SK-0-A1_273x0.jpg"}, {"pack": "Size 9", "sku": "147-SK-0/9-KIT", "img": "https://flare.fullsource.com/images/items/a/273/PIP-147-SK-0-A1_273x0.jpg"}, {"pack": "Size 10", "sku": "147-SK-0/10-KIT", "img": "https://flare.fullsource.com/images/items/a/273/PIP-147-SK-0-A1_273x0.jpg"}, {"pack": "Size 11", "sku": "147-SK-0/11-KIT", "img": "https://flare.fullsource.com/images/items/a/273/PIP-147-SK-0-A1_273x0.jpg"}], "optLabel": "Size", "code": "147SKXXXX"},
    {"id": "p-novax-glove", "brand": "pip", "name": "Class 0 Rubber Insulating Gloves", "place": [["Gloves", "Electrical"]], "ind": ["Electrical & Utility"], "desc": "Natural rubber lineman's gloves, 11 in cuff. Each pair is numbered for testing records. Wear with leather protectors.", "opts": [{"pack": "Size 9", "sku": "150-0-11/9", "img": "https://flare.fullsource.com/images/items/a/273/PIP-150-0-11-A_273x0.jpg"}, {"pack": "Size 10", "sku": "150-0-11/10", "img": "https://flare.fullsource.com/images/items/a/273/PIP-150-0-11-A_273x0.jpg"}, {"pack": "Size 11", "sku": "150-0-11/11", "img": "https://flare.fullsource.com/images/items/a/273/PIP-150-0-11-A_273x0.jpg"}], "optLabel": "Size", "code": "150XXXX"},
    {"id": "p-recon", "brand": "pip", "name": "Anti-Fog Safety Glasses", "place": [["Eyewear & Hearing", "Safety Glasses"]], "ind": ["Manufacturing", "Construction", "Warehousing"], "desc": "Sporty wraparound with anti-fog lens. Indoor/outdoor lens cuts glare when moving in and out.", "opts": [{"pack": "Clear anti-fog", "sku": "250-32-0020", "img": "https://flare.fullsource.com/images/items/a/273/250-32-0020-A_273x0.jpg"}, {"pack": "Indoor/outdoor anti-fog", "sku": "250-32-0226", "img": "https://flare.fullsource.com/images/items/a/273/250-32-0226-A_273x0.jpg"}], "optLabel": "Lens"},
    {"id": "p-anser", "brand": "pip", "name": "Wraparound Safety Glasses", "place": [["Eyewear & Hearing", "Safety Glasses"]], "ind": ["Construction", "Warehousing"], "desc": "Lightweight wrap frame with anti-scratch coating.", "opts": [{"pack": "Clear anti-fog", "sku": "250-AN-10520", "img": "https://flare.fullsource.com/images/items/a/273/PIP-250-AN-10520-A_273x0.jpg"}, {"pack": "Silver mirror", "sku": "250-AN-10125", "img": "https://flare.fullsource.com/images/items/a/273/250-AN-10125-A_273x0.jpg"}], "optLabel": "Lens"},
    {"id": "p-5900", "brand": "pip", "name": "Traditional Safety Glasses", "place": [["Eyewear & Hearing", "Safety Glasses"]], "ind": ["Manufacturing"], "desc": "Classic metal-look frame with side shields and anti-fog lens.", "opts": [{"pack": "Clear anti-fog", "sku": "249-5907-400", "img": "https://flare.fullsource.com/images/items/a/273/249-5907-400-A1_273x0.jpg"}, {"pack": "Gray anti-fog", "sku": "249-5907-401", "img": "https://flare.fullsource.com/images/items/a/273/PIP-249-5907-401-A1_273x0.jpg"}], "optLabel": "Lens"},
    {"id": "p-oversite", "brand": "pip", "name": "Over-Glasses Safety Glasses", "place": [["Eyewear & Hearing", "Safety Glasses"]], "ind": ["Manufacturing", "Warehousing"], "desc": "Fits over prescription glasses. Great for visitors and new hires.", "pack": "1 pair, clear", "sku": "250-98-0000", "img": "https://flare.fullsource.com/images/items/a/273/PIP-250-98-0000-A1_273x0.jpg"},
    {"id": "p-arc-glasses", "brand": "pip", "name": "Non-Conductive Safety Glasses", "place": [["Eyewear & Hearing", "Safety Glasses"]], "ind": ["Electrical & Utility"], "desc": "Metal-free frame for work around electricity.", "opts": [{"pack": "Gray lens", "sku": "250-24-0001", "img": "https://flare.fullsource.com/images/items/a/273/250-24-0001-A_273x0.jpg"}, {"pack": "Gray lens, red/white/blue frame", "sku": "250-24-0301", "img": "https://flare.fullsource.com/images/items/a/273/250-24-0301-A_273x0.jpg"}], "optLabel": "Style"},
    {"id": "p-z12r", "brand": "pip", "name": "Bifocal Reader Safety Glasses", "place": [["Eyewear & Hearing", "Readers"]], "ind": ["Manufacturing", "Construction", "Warehousing"], "desc": "Safety glasses with built-in reading magnifiers. A best seller for workers who need readers.", "opts": [{"pack": "Clear lens", "sku": "250-27-001", "img": "https://flare.fullsource.com/images/items/a/273/PIP-250-27-0010-A1_273x0.jpg"}, {"pack": "Gray lens", "sku": "250-27-01", "img": "https://flare.fullsource.com/images/items/a/273/PIP-250-27-01-A1_273x0.jpg"}], "optLabel": "Lens"},
    {"id": "p-mag", "brand": "pip", "name": "Magnifier Reader Safety Glasses", "place": [["Eyewear & Hearing", "Readers"]], "ind": ["Manufacturing"], "desc": "Black frame safety readers with bifocal magnifiers.", "opts": [{"pack": "Clear lens", "sku": "250-25-00", "img": "https://flare.fullsource.com/images/items/a/273/250-25-0010-A1_273x0.jpg"}, {"pack": "Gray lens", "sku": "250-25-01", "img": "https://flare.fullsource.com/images/items/a/273/PIP-250-25-01-A-1795467209375_273x0.jpg"}], "optLabel": "Lens"},
    {"id": "p-earplugs", "brand": "pip", "name": "Foam Ear Plugs, NRR 30", "place": [["Eyewear & Hearing", "Hearing"]], "ind": ["Manufacturing", "Construction", "Warehousing"], "desc": "Soft disposable foam plugs that twist in easily. 200 pairs per box.", "pack": "Box of 200 pairs", "sku": "267-HPF610", "img": "https://flare.fullsource.com/images/items/a/273/PIP-267-HPF610-A_273x0.jpg"},
    {"id": "p-kilimanjaro", "brand": "pip", "name": "Full Brim Hard Hat, Ratchet", "place": [["Hard Hats", "Hard Hats"]], "ind": ["Construction", "Manufacturing"], "desc": "Type II full brim hard hat with 4-point ratchet suspension. Side-impact rated.", "opts": [{"pack": "White", "sku": "280-HP642R-CH-01", "img": "https://flare.fullsource.com/images/items/a/273/PIP-280-HP642R-CH-01-A_273x0.jpg"}, {"pack": "Black", "sku": "280-HP642R-CH-11", "img": "https://flare.fullsource.com/images/items/a/273/PIP-280-HP642R-CH-11-A_273x0.jpg"}, {"pack": "Royal blue", "sku": "280-HP642R-CH-17", "img": "https://flare.fullsource.com/images/items/a/273/PIP-280-HP642R-CH-17-A_273x0.jpg"}], "optLabel": "Color"},
    {"id": "p-kili-value", "brand": "pip", "name": "Full Brim Hard Hat, Value", "place": [["Hard Hats", "Hard Hats"]], "ind": ["Construction", "Warehousing"], "desc": "Economy full brim hard hat with 4-point ratchet suspension.", "pack": "White", "sku": "280-HP641R-01", "img": "https://flare.fullsource.com/images/items/a/273/PIP-280-HP641R-01-A_273x0.jpg"},
    {"id": "p-evolution", "brand": "pip", "name": "Vented Full Brim Hard Hat", "place": [["Hard Hats", "Hard Hats"]], "ind": ["Construction", "Manufacturing"], "desc": "Top-rated vented full brim with wheel ratchet. Stays cooler in Texas heat.", "opts": [{"pack": "White", "sku": "280-EV6161V-10", "img": "https://flare.fullsource.com/images/items/a/273/JSP-280-EV6161V-10-A3_273x0.jpg"}, {"pack": "Yellow", "sku": "280-EV6161V-20", "img": "https://flare.fullsource.com/images/items/a/273/JSP-280-EV6161V-20-A3_273x0.jpg"}, {"pack": "Gray", "sku": "280-EV6161V-40", "img": "https://flare.fullsource.com/images/items/a/273/JSP-280-EV6161V-40-A01_273x0.jpg"}, {"pack": "Hi-vis lime", "sku": "280-EV6161V-LY", "img": "https://flare.fullsource.com/images/items/a/273/JSP-280-EV6161V-LY-A01_273x0.jpg"}, {"pack": "Hi-vis orange", "sku": "280-EV6161V-OR", "img": "https://flare.fullsource.com/images/items/a/273/JSP-280-EV6161V-OR-A01_273x0.jpg"}, {"pack": "Blue", "sku": "280-EV6161V-50", "img": "https://flare.fullsource.com/images/items/a/273/JSP-280-EV6161V-50-A01_273x0.jpg"}, {"pack": "Red", "sku": "280-EV6161V-60", "img": "https://flare.fullsource.com/images/items/a/273/JSP-280-EV6161V-60-A01_273x0.jpg"}, {"pack": "Green", "sku": "280-EV6161V-30", "img": "https://flare.fullsource.com/images/items/a/273/JSP-280-EV6161V-30-A01_273x0.jpg"}], "optLabel": "Color"},
    {"id": "p-linesman", "brand": "pip", "name": "Lineman Hard Hat", "place": [["Hard Hats", "Hard Hats"]], "ind": ["Electrical & Utility"], "desc": "Type II hard hat built for line work, with a short brim for climbing and overhead work.", "pack": "White", "sku": "280-AHS240-10", "img": "https://flare.fullsource.com/images/items/a/273/280-AHS240-10-A_273x0.jpg"},
    {"id": "p-traverse", "brand": "pip", "name": "Climbing-Style Safety Helmet", "place": [["Hard Hats", "Helmets & Bump Caps"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Type II safety helmet with chin strap. Protects from top and side impacts.", "pack": "Vented", "sku": "280-HP1491RVM", "img": "https://flare.fullsource.com/images/items/a/273/PIP-280-HP1491RVM-01-A2_273x0.jpg"},
    {"id": "p-bumpcap", "brand": "pip", "name": "Baseball Bump Cap", "place": [["Hard Hats", "Helmets & Bump Caps"]], "ind": ["Warehousing", "Manufacturing"], "desc": "Ball cap with a hard inner shell for bumps in tight spaces. Not for falling objects.", "opts": [{"pack": "Navy", "sku": "282-ABR170-21", "img": "https://flare.fullsource.com/images/items/a/273/282-ABR170-21-A_273x0.jpg"}, {"pack": "Black", "sku": "282-ABR170-11", "img": "https://flare.fullsource.com/images/items/a/273/282-ABR170-11-A_273x0.jpg"}], "optLabel": "Color"},
    {"id": "p-vest-c3", "brand": "pip", "name": "Class 3 Mesh Safety Vest", "place": [["Hi-Vis", "Vests"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Economy Class 3 vest for roadside and high-traffic work. Dual sizes.", "pack": "Hi-vis yellow", "sku": "303-V100LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-303-V100LY-A_273x0.jpg"},
    {"id": "p-vest-c2z", "brand": "pip", "name": "Class 2 Mesh Vest, Zipper", "place": [["Hi-Vis", "Vests"]], "ind": ["Construction", "Warehousing"], "desc": "Economy Class 2 vest with zipper and two pockets.", "pack": "Hi-vis yellow", "sku": "302-0702Z-LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-302-0702Z-LY-A_273x0.jpg"},
    {"id": "p-surveyor", "brand": "pip", "name": "Class 2 Surveyor Vest, 6 Pockets", "place": [["Hi-Vis", "Vests"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Two-tone surveyor vest with six pockets for tools, radios and paperwork.", "opts": [{"pack": "Hi-vis yellow", "sku": "302-0500-YEL", "img": "https://flare.fullsource.com/images/items/a/273/PIP-302-0500-YEL-A_273x0.jpg"}, {"pack": "Hi-vis orange", "sku": "302-0500-ORG", "img": "https://flare.fullsource.com/images/items/a/273/PIP-302-0500-ORG-A_273x0.jpg"}], "optLabel": "Color"},
    {"id": "p-breakaway", "brand": "pip", "name": "Class 2 Breakaway Safety Vest", "place": [["Hi-Vis", "Vests"]], "ind": ["Warehousing", "Manufacturing"], "desc": "Breaks away if snagged by moving equipment. Good around forklifts and conveyors.", "pack": "Hi-vis yellow", "sku": "302-0212-LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-302-0212-LY-A_273x0.jpg"},
    {"id": "p-dring", "brand": "pip", "name": "Class 2 D-Ring Surveyor Vest", "place": [["Hi-Vis", "Vests"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Has a D-ring slot for use over a fall protection harness.", "pack": "Hi-vis yellow", "sku": "302-0800D-LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-302-0800D-LY-A_273x0.jpg"},
    {"id": "p-tee-ls", "brand": "pip", "name": "Class 3 Long Sleeve Safety Shirt", "place": [["Hi-Vis", "Shirts & Sweatshirts"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Moisture-wicking long sleeve shirt that meets Class 3 on its own.", "pack": "Hi-vis yellow", "sku": "313-1300-LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-313-1300-LY-A_273x0.jpg"},
    {"id": "p-tee-ss", "brand": "pip", "name": "Class 2 Short Sleeve Safety Shirt", "place": [["Hi-Vis", "Shirts & Sweatshirts"]], "ind": ["Construction", "Warehousing"], "desc": "Lightweight hi-vis T-shirt for hot days.", "pack": "Hi-vis yellow", "sku": "312-1200-LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-312-1200-LY-A_273x0.jpg"},
    {"id": "p-hoodie", "brand": "pip", "name": "Class 3 Hooded Safety Sweatshirt", "place": [["Hi-Vis", "Shirts & Sweatshirts"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Hi-vis hoodie for cool mornings.", "pack": "Hi-vis yellow", "sku": "323-HSSELY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-323-HSSELY-A1_273x0.jpg"},
    {"id": "p-pants", "brand": "pip", "name": "Class E Mesh Safety Pants", "place": [["Hi-Vis", "Pants"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Hi-vis mesh pants that pair with a Class 2 vest to make a full Class 3 outfit for night roadwork.", "pack": "Hi-vis yellow", "sku": "319-MTPLY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-319-MTPLY-A_273x0.jpg"},
    {"id": "p-raincoat", "brand": "pip", "name": "Class 3 Hi-Vis Raincoat, 48 in", "place": [["Rain, Cold & Heat", "Rain Gear"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Long hi-vis raincoat for wet weather on the road or jobsite.", "opts": [{"pack": "Hi-vis yellow", "sku": "353-1048-LY", "img": "https://flare.fullsource.com/images/items/a/273/353-1048-LY-A_273x0.jpg"}, {"pack": "Hi-vis orange", "sku": "353-1048-OR", "img": "https://flare.fullsource.com/images/items/a/273/PIP-353-1048-OR-A1_273x0.jpg"}], "optLabel": "Color"},
    {"id": "p-rainsuit", "brand": "pip", "name": "Three-Piece Rain Suit", "place": [["Rain, Cold & Heat", "Rain Gear"]], "ind": ["Construction", "Warehousing"], "desc": "Jacket, hood and bib pants. A low-cost rain set for any crew.", "pack": "1 suit", "sku": "4035", "img": "https://flare.fullsource.com/images/items/a/273/PIP-4035-A_273x0.jpg"},
    {"id": "p-bomber", "brand": "pip", "name": "Class 3 Insulated Bomber Jacket", "place": [["Rain, Cold & Heat", "Cold Weather"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Black-bottom bomber with quilted liner. Hides dirt and keeps crews warm.", "opts": [{"pack": "Hi-vis yellow", "sku": "333-1740-LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-333-1740-LY-A_273x0.jpg"}, {"pack": "Hi-vis orange", "sku": "333-1740-OR", "img": "https://flare.fullsource.com/images/items/a/273/PIP-333-1740-OR-A_273x0.jpg"}], "optLabel": "Color"},
    {"id": "p-neckshade", "brand": "pip", "name": "Hard Hat Sun Visor & Neck Shade", "place": [["Rain, Cold & Heat", "Heat Relief"]], "ind": ["Construction", "Electrical & Utility"], "desc": "Flame-resistant hi-vis shade that clips to a hard hat. Keeps sun off face and neck.", "pack": "1 each", "sku": "396-801FR-YEL", "img": "https://flare.fullsource.com/images/items/a/273/PIP-396-801FR-YEL-A_273x0.jpg"},
    {"id": "p-ranger", "brand": "pip", "name": "Hi-Vis Ranger Sun Hat", "place": [["Rain, Cold & Heat", "Heat Relief"]], "ind": ["Construction", "Warehousing"], "desc": "Wide-brim hi-vis hat that shades face, ears and neck.", "pack": "Hi-vis yellow", "sku": "350-RANGER", "img": "https://flare.fullsource.com/images/items/a/273/PIP-350-RANGER-A1_273x0.jpg"},
    {"id": "p-cooltowel", "brand": "pip", "name": "Evaporative Cooling Towel", "place": [["Rain, Cold & Heat", "Heat Relief"]], "ind": ["Construction", "Manufacturing", "Warehousing"], "desc": "Soak, wring and wear. Stays cool for hours. A must for Valley summers.", "pack": "Hi-vis yellow", "sku": "396-EZ900-LY", "img": "https://flare.fullsource.com/images/items/a/273/PIP-396-EZ900-LY-A_273x0.jpg"},

  ];
  /* ============ BRANDS ============
     One box per company. To add a company:
     1. Add it to BRANDS below (id = short lowercase name, no spaces).
     2. Give each of its products  brand:"thatid"  in PRODUCTS.
     Products with no brand belong to the FIRST brand in this list.
  */
  var BRANDS = [
    {id:"problend", name:"ProBlend", hideName:true, vendor:"ProBlend", tagline:"Commercial cleaning and sanitation chemicals",
     categories:["Warewash","Hand Care","Housekeeping","Laundry"],
     blurbs:{
       "Warewash":"Dish machine, pot and pan, sanitizing and kitchen cleaning",
       "Hand Care":"Soaps and sanitizers for staff and guest areas",
       "Housekeeping":"Restroom, glass, air care, polish and the Galaxy dispensing system",
       "Laundry":"On-premise laundry detergents, bleach, sours, softeners and spotters"
     }},
    /* hideName:true = customers see the box and category name only, never the maker's name.
       vendor = the maker's name, used only in the quote email so you know who to order from. */
    {id:"pip", name:"PIP", vendor:"PIP", tagline:"Gloves, safety glasses, hard hats, hi-vis and more",
     categories:["Gloves","Eyewear & Hearing","Hard Hats","Hi-Vis","Rain, Cold & Heat"],
     blurbs:{"Gloves":"Grip, leather, cut-resistant and electrical gloves","Eyewear & Hearing":"Safety glasses, readers and ear plugs","Hard Hats":"Hard hats, climbing helmets and bump caps","Hi-Vis":"Class 2 and 3 vests, shirts, sweatshirts and pants","Rain, Cold & Heat":"Rain suits, insulated jackets and heat relief"}},
    {id:"tuway", name:"Tuway", hideName:true, vendor:"Tuway", tagline:"Wet mops, dust mops, microfiber, handles, frames and dusters",
     categories:["Mops"],
     blurbs:{"Mops":"Wet and dust mops, microfiber, handles, frames, dusters and carpet bonnets"}}
  ];
  /* Backup photos from ProBlend's brand site (problendsolutions.com), used when the catalog photo is missing */
  var PB_SITE="https://problendsolutions.com/images/products/thumbs/";
  var BACKUP={"crystal-ht":"1407269093warewash_crystal.jpg","encap-dish":"1478787820warewash_encap-dish.jpg","solid-force":"1478787861warewash_solid-force.jpg","solid-force-np":"1478787877warewash_solid-force-np.jpg","solid-metal-power":"1478787943warewash_solid-metal-power.jpg","rinse-free":"1410980844warewash_rinsefree.jpg","sparkle":"1407269299warewash_sparkle.jpg","lt-detergent":"1410987327warewash_ltdetergent.jpg","hw-lt":"1410987372warewash_hwltdetergent.jpg","lt-rinse":"1410987455warewash_ltrinseaid.jpg","lt-san":"1410987580warewash_ltsan.jpg","oxy-complete":"1478786840warewash_oxy-complete.jpg","silver-brilliant":"1410987614warewash_silverbrilliant.jpg","solid-silver-brite":"1478786924warewash_solid-silver-brite.jpg","bar-glass":"1553874699pb0011428ab_bar-glass.png","clean-pro":"1411589548warewash_cleanpropot&pan.jpg","emerald":"1411589908warewash_emerald.jpg","sapphire":"1408457310warewash_sapphire.jpg","solid-clean":"1478786140warewash_solid-clean.jpg","dd5000":"1567090275pb0013546_dd-5000.png","dsq10":"1567090670pb0013960_dsq-10.png","guardian":"1729260958guardian-sanitizer-qt.jpg","eliminator":"1552933239eliminator-plus.png","ht-grill":"1643060454pb0015210aa_htgrillcleaner.png","workforce-oven":"1635521320pb00mag02ba_ncovengrill.png","citra-sol":"1643060630pb00rd102ab_citra-sol.png","hd-pride":"1546448356hdpridecleaner.jpg","lavender-express":"1567090981pb0016600_lavender-express.png","chlor-clean":"1719923902pb0012310aa-chlor-clean-1g.jpg","clean-freeze":"1552935422clean-freeze.png","enhance":"1496776620enhance-14.5oz.jpg","grease-free":"1552935549greasefree.png","produceshield":"1553878110pb0027264aa_produceshield.png","scalaway":"1552935477scalaway.png","bio-force":"1553870453pb0011680ab_bio-force.png","suregrip":"1496777793suregrip-f-style.jpg","floor-touch":"1478788137warewash_floortouch.jpg","galaxy-41":"1567189148pb00bio23aa_galaxy41.png","citrus-clean":"1553875972pb0015120_citrus-clean.png","lavender-q":"1588275397pb0016759aa_lavender-q-cleaner.png","lemon-q":"1567111398pb0016760ab_lemon-q-cleaner.png","pine-q":"1553876110pb0019740aa_pine-q-cleaner.png","metal-brite":"1553877860pb0022020aa_metal-brite.png","rejuvenate":"1491492331rejuvenate-17oz.jpg","clear-view-conc":"1413227275housekeeping_clearviewconc.jpg","clear-view-rtu":"1410883240housekeeping_clearviewrtu.jpg","cannabis-odor":"1719942813extreme-cannabisodorout.jpg","smoke-odor":"1719942920extreme-smokeodorout.jpg","linen-fresh-rtu":"1719943833pb0027258aa-rt-linen-fresh-rtu.jpg","spots-away":"1567172840spotsaway-18oz.jpg","stain-pro-e":"1720028640pb0014050ad-stain-pro-e.jpg","eraser":"1421812162housekeeping_eraser.jpg","urinal-mat":"1518714837wizkid_antimicrobial-mat.jpg","splash-hog":"1518714629wizkid_splash-hog.jpg","amen-shampoo":"1719946629pb00for07aa-shampoo.jpg","amen-conditioner":"1719947001pb00for07ab-conditioner.jpg","amen-bodywash":"1719947097pb00for07ac-bodywash.jpg","amen-handsoap":"1719948698pb00rd120ab-handsoap-almond.jpg","hand-soap-floral":"1719929476pb00rd120ab-handsoap-almond.jpg","g10":"1652971715pb0027215aa-g10-lemonginger.jpg","g11":"1652971790pb0027259aa-g11-luxurysuite.jpg","g12":"1567188806pb0027225ab_galaxy12.png","g14":"1567188880pb0027205aa_galaxy14.png","g15":"1567196630pb0013685aa_galaxy-15.png","galaxy-20":"1567188924pb0027263aa_galaxy20.png","g21":"1567188953pb0027240aa_galaxy21.png","g22":"1567196683pb0014081aa_galaxy-22.png","g25":"1567189008pb0027210aa_galaxy25.png","g31":"1567196707pb0023040aa_galaxy-31.png","g40":"1567189114pb0018570aa_galaxy40.png","g50":"1567189193pb0014081ac_galaxy50.png","g51":"1567196733pb00rd102ac_galaxy-51.png","galaxy-53":"1567196752pb0016600aa_galaxy-53.png","g54":"1567189232pb0027241aa_galaxy54.png","af-hand-soap":"1719929339pb00cus08ae-antibacterial-foaming-hand-soap.jpg","blue-foaming-silk":"1719929721pb0027234af_blue-foaming-silk.jpg","clear-foaming-silk":"1567097725pb0027235aa_clear-foaming-silk.png","clean-simple-lotion":"1553874244pb0015485ab_clean-and-simple.png","clear-silk-lotion":"1553872803pb0027230ab_clear-silk.png","alcohol-foam":"1719929023pb00cus08ag-alcohol-foaming-hand-sanitizer.jpg","e3-gal":"1719929166pb00cus08af-e3-foaming-hand-sanitizer.jpg","af-cart-citrus":"1705005887pb00cus08ab_antibacterial-foaming-hand-soap.png","e3-cart":"1705006070pb00cus08ac_e3-hand-sanitizer.png","foam-cart-tropical":"1705006154pb00cus08ad_foaming-hand-soap.png","manual-dispensers":"1605215343pb00mag02_manual-disp.jpg","touchfree-dispensers":"1605215687pb00mag02_touch-free-disp.jpg","break-out":"1385061841laundry_breakout.jpg","conditioner-se":"1552928158pb0021025aa_conditionerse.jpg","linen-boost":"1412868549laundry_linenboost.jpg","detergent-plus":"1412868612laundry_detergentplus.jpg","enzyme-clean":"1478782218laundry_enzyme-clean.jpg","enzyme-power":"1553875509pb0016905af_enzyme-power.png","es-bright":"1553875657pb0023385ah_es-laundry-bright.png","new-clean":"1491407780newclean-50lb.jpg","new-clean-3":"1496846607newcleaniii-50lbpail.jpg","opti-brite":"1491407246opti-brite-50lb.jpg","suds-all":"1553875600pb0015780aa_suds-all.png","tribute-he":"1647033367pb0027243-tribute.jpg","victory-he":"1553875202pb0027245af_victory.png","wave":"1553874810pb0013775aa_wave.png","chlor-white":"1553874379pb0005205aj_chlor-white.png","oxy-brilliant":"1553874473pb0017150ah_oxy-brilliant.png","sour-advanced":"1478779321laundry_sour-advanced2.jpg","sour-all":"1412871670laundry_sourall.jpg","sour-extra":"1412871692laundry_sourextra.jpg","soft-select":"1553878307pb0027247ae_soft-select.png","soft-sunset":"1496865117softsunset-5g.jpg","soft-touch":"1496865150softtouch-5g.jpg","soft-touch-plus":"1496865177softtouchplus-5g.jpg","sour-soft-plus":"1567192810pb0016898_sour-soft-plus.png","size-all":"1478781869image.jpg","stain-pro-b":"1720028441pb0027185aa-stain-pro-b.jpg","stain-pro-c":"1720028493pb0012690ac-stain-pro-c.jpg","stain-pro-o":"1720028693pb0022679ac-stain-pro-o.jpg","stain-pro-r":"1720028725pb0027190aa-stain-pro-r.jpg","stain-pro-kit":"1720028863pb00psstrkt_stain-pro-starter-kit.png","stain-pro-1":"1370386867stainpro1.jpg","stain-pro-2":"1370386892stainpro2.jpg","stain-pro-3":"1370386910stainpro3.jpg"};
  var BYBRAND = {}; BRANDS.forEach(function(b){BYBRAND[b.id]=b});
  function cats(bid){
    if(bid==="all"){var a=[];BRANDS.forEach(function(b){cats(b.id).forEach(function(c){if(a.indexOf(c)<0)a.push(c)})});return a}
    var b=BYBRAND[bid], out=(b.categories||[]).slice();
    PRODUCTS.forEach(function(p){if(p.brand===bid)p.cats.forEach(function(c){if(out.indexOf(c)<0)out.push(c)})});
    return out;
  }
  function inBrand(p,bid){return bid==="all"||p.brand===bid}
  /* Shop by industry. PIP items list their own industries; everything else gets them from its category. */
  var INDUSTRIES = [
    {id:"restaurants", name:"Restaurants & Food Service", match:/#(restaurant|food)/},
    {id:"hotels", name:"Hotels & Lodging", match:/#(hotel|lodging)/},
    {id:"schools", name:"Schools, Offices & Churches", match:/#(school|office|church)/},
    {id:"manufacturing", name:"Manufacturing", match:/#(manufactur|industrial|plant)/},
    {id:"construction", name:"Construction", match:/#construction/},
    {id:"warehousing", name:"Warehousing", match:/#warehous/},
    {id:"utility", name:"Electrical & Utility", match:/#(electrical-utility|utility|utilities)/}
  ];
  var IND_BY_CAT = {
    "Warewash":["Restaurants & Food Service"],
    "Hand Care":["Restaurants & Food Service","Hotels & Lodging","Schools, Offices & Churches","Manufacturing"],
    "Housekeeping":["Restaurants & Food Service","Hotels & Lodging","Schools, Offices & Churches"],
    "Laundry":["Hotels & Lodging"],
    "Mops":["Restaurants & Food Service","Hotels & Lodging","Schools, Offices & Churches","Manufacturing","Warehousing"]
  };
  function inInd(p){return state.ind==="all"||p.ind.indexOf(state.ind)>-1}
  function vis(p,bid){return inBrand(p,bid===undefined?state.brand:bid)&&inInd(p)}
  function blurb(bid,c){var b=BYBRAND[bid];return (b&&b.blurbs&&b.blurbs[c])||""}
  var OTHER = "~other";
  // "4/Gal." -> "Case of 4 × 1 gal", "5 Gal." -> "5 gal", "6/22 oz." -> "Case of 6 × 22 oz"
  function size(pack){
    if(!pack)return "";
    if(pack==="Galaxy")return "Galaxy system";
    var m=pack.match(/^(.*?)(\s*\(FS\))?$/), base=m[1], fs=m[2]?" (FS)":"";
    var unit=function(u){u=u.replace(/\.$/,"").trim();if(/^(gal|qt)$/i.test(u))return "1 "+u.toLowerCase();return u.replace(/Gal$/,"gal").replace(/Qt$/,"qt")};
    var c=base.match(/^(\d+)\/(?:1\s+)?(.+)$/);
    return (c?"Case of "+c[1]+" × "+unit(c[2]):unit(base))+fs;
  }
  var TW_IMG = "https://images.jmcatalog.com/prdimgs/Sea23te3x4/TUW/TUW";
  function imgFor(sku,p){if(PHOTO[sku])return PHOTO[sku];if(p&&p.brand==="tuway")return TW_IMG+encodeURIComponent(sku.replace(/\s+/g,""))+".JPG";return IMG+sku+".JPG"}
  var PHOTO={};
  function imgsFor(sku,p){if(PHOTO[sku])return [PHOTO[sku]];if(p&&(p.brand==="pip"||p.brand==="tuway"))return [];if(p&&p.brand==="tuway")return [imgFor(sku,p),TW_IMG+"-"+encodeURIComponent(sku.replace(/\s+/g,""))+".JPG"];return [imgFor(sku)]}
  function inCat(p,c){return p.cats.indexOf(c)>-1}
  function subsIn(p,c){return p.place.filter(function(x){return c==="All"||x[0]===c}).map(function(x){return x[1]})}
  /* ================================== */
  
  var $ = function(id){return document.getElementById(id)};
  var root = $("mq");
  var state = {brand:BRANDS.length>1?"all":BRANDS[0].id, ind:"all", cat:"All", sub:"All", q:""};
  var KEY = "mcms-quote-list-v2";
  
  // Every orderable line, keyed by item number (or product code + "~other" for "size to confirm")
  var LINES = {}, BYID = {};
  PRODUCTS.forEach(function(p){(p.opts||[]).forEach(function(o){if(o.img)PHOTO[o.sku]=o.img});if(p.img&&p.sku)PHOTO[p.sku]=p.img});
  PRODUCTS.forEach(function(p){
    BYID[p.id]=p;
    p.brand = p.brand || BRANDS[0].id;
    var B=(BYBRAND[p.brand]||BRANDS[0]); p.brandName = B.hideName?"":B.name; p.vendor = B.vendor||B.name;
    p.place = p.place || [].concat(p.sub).map(function(s){return [p.cat,s]});
    p.cats = []; p.subs = [];
    p.place.forEach(function(x){if(p.cats.indexOf(x[0])<0)p.cats.push(x[0]);if(p.subs.indexOf(x[1])<0)p.subs.push(x[1])});
    p.cat = p.cats[0];
    if(!p.ind){p.ind=[];p.cats.forEach(function(c){(IND_BY_CAT[c]||[]).forEach(function(x){if(p.ind.indexOf(x)<0)p.ind.push(x)})})}
    p.multi = !!(p.opts||p.code);
    if(p.multi){
      p.opts = p.opts||[];
      p.opts.forEach(function(o){LINES[o.sku]={p:p,pack:size(o.pack),sku:o.sku,note:o.note}});
      if(p.code)LINES[p.code+OTHER]={p:p,pack:"Size to confirm",sku:p.code.replace(/X+$/,"")};
      p.imgs = (p.img?[p.img]:[]); p.opts.forEach(function(o){p.imgs=p.imgs.concat(imgsFor(o.sku,p))});
      if(BACKUP[p.id])p.imgs.push(PB_SITE+BACKUP[p.id]);
    }else{
      LINES[p.sku]={p:p,pack:size(p.pack),sku:p.sku,note:p.note};
      p.imgs = (p.img?[p.img]:[]).concat(imgsFor(p.sku,p));
      if(BACKUP[p.id])p.imgs.push(PB_SITE+BACKUP[p.id]);
    }
  });
  
  /* ============ SPEC REQUESTS (can liners, paper) ============
     Questions shown when someone picks Can Liners or Paper Products.
     type: select | chips | text | textarea | qty.  req:true = must answer.
     show:[...] = only show when "What do you need?" matches one of these.
  */
  var REQ_FORMS = {
    aed:{title:"AEDs & Emergency", item:"AED / Emergency", intro:"Tell us what you need and we'll quote the right equipment. Not sure what model you have? Leave it blank and we'll help.", fields:[
      {id:"kind", label:"What do you need?", type:"chips", req:true, opts:["AED (defibrillator)","AED pads","AED batteries","AED wall cabinet or sign","Bleeding control kit","First aid kit","CPR / AED training","AED program management"]},
      {id:"site", label:"Where will it be used?", type:"select", opts:["Office","School","Church","Gym or sports","Restaurant","Warehouse or plant","Vehicle","Other"]},
      {id:"model", label:"Make and model of your AED", type:"text", ph:"Printed on the front or back of the unit", show:["AED pads","AED batteries","AED wall cabinet or sign"]},
      {id:"pads", label:"Pads for", type:"chips", opts:["Adults","Children","Both"], show:["AED pads","AED (defibrillator)"]},
      {id:"people", label:"How many people to train", type:"text", ph:"e.g. 12", show:["CPR / AED training"]},
      {id:"qty", label:"How many", type:"qty"},
      {id:"note", label:"Anything else", type:"textarea", ph:"Expiration dates, how many locations, timeline"}
    ]},
    liners:{title:"Can Liners", item:"Can Liners", intro:"Tell us what you use and we'll quote the right liner. Not sure on something? Pick “Not sure” and we'll help.", fields:[
      {id:"size", label:"Can size", type:"select", req:true, opts:["4–6 gal (17 x 18 in) desk bins","7–10 gal (24 x 24 in)","12–16 gal (24 x 33 in)","20–30 gal (30 x 37 in)","33 gal (33 x 40 in)","40–45 gal (40 x 46 in)","55–60 gal (38 x 58 in)","56 gal (43 x 47 in)","60–64 gal (38 x 63 in)","Not sure, help me choose"]},
      {id:"color", label:"Color", type:"chips", req:true, opts:["Clear","Black","Gray","White","Not sure"]},
      {id:"duty", label:"How tough?", type:"select", opts:["Light: office paper and tissue","Medium: everyday trash","Heavy: food waste and kitchens","Extra heavy: wet, sharp or construction waste","Not sure"]},
      {id:"mat", label:"Material", type:"select", opts:["High density (thin, crinkly, holds weight)","Low density (soft, stretchy, resists punctures)","Not sure"]},
      {id:"mil", label:"Exact thickness, if you know it", type:"text", ph:"e.g. 1.5 mil or 16 micron"},
      {id:"pack", label:"Packaging", type:"chips", opts:["Rolls","Flat packed","No preference"]},
      {id:"brand", label:"Preferred brand (optional)", type:"text", ph:"Any brand you use now"},
      {id:"qty", label:"How many cases", type:"qty"},
      {id:"note", label:"Anything else", type:"textarea", ph:"How many you go through a month, scented, drawstring, recycled content"}
    ]},
    paper:{title:"Paper Products", item:"Paper", intro:"Pick what you need and we'll match it to your dispensers.", fields:[
      {id:"kind", label:"What do you need?", type:"chips", req:true, opts:["Toilet tissue","Roll paper towels","Folded paper towels","Kitchen roll towels","Napkins","Facial tissue","Toilet seat covers"]},
      {id:"ply", label:"Ply", type:"chips", opts:["1-ply","2-ply","Not sure"], show:["Toilet tissue","Kitchen roll towels","Napkins","Facial tissue"]},
      {id:"tt", label:"Roll type", type:"select", opts:["Standard roll","Jumbo roll (JRT)","Coreless roll","Not sure"], show:["Toilet tissue"]},
      {id:"rt", label:"Towel roll type", type:"select", opts:["Hardwound roll","Touchless / controlled roll","Center-pull roll","Not sure"], show:["Roll paper towels"]},
      {id:"len", label:"Roll size", type:"select", opts:["About 8 in x 350–425 ft","About 8 in x 600 ft","About 8 in x 700–1,000 ft","Not sure"], show:["Roll paper towels"]},
      {id:"fold", label:"Fold", type:"select", opts:["Multifold","C-fold","Single fold","Not sure"], show:["Folded paper towels"]},
      {id:"nap", label:"Napkin type", type:"select", opts:["Beverage / cocktail","Lunch","Dinner","Dispenser napkins","Not sure"], show:["Napkins"]},
      {id:"color", label:"Color", type:"chips", opts:["White","Natural / kraft","Not sure"], show:["Roll paper towels","Folded paper towels","Kitchen roll towels","Napkins"]},
      {id:"disp", label:"Dispenser it needs to fit (optional)", type:"text", ph:"Brand or model on your dispenser", show:["Toilet tissue","Roll paper towels","Folded paper towels","Napkins","Toilet seat covers"]},
      {id:"brand", label:"Preferred brand (optional)", type:"text", ph:"Any brand you use now"},
      {id:"qty", label:"How many cases", type:"qty"},
      {id:"note", label:"Anything else", type:"textarea", ph:"How much you go through a month, recycled content, sheet count"}
    ]}
  };
  var REQKEY = "mcms-quote-reqs-v1";
  var REQS = (function(){try{var v=JSON.parse(localStorage.getItem(REQKEY)||"{}");return (v&&typeof v==="object")?v:{}}catch(e){return {}}})();
  function saveReqs(){try{localStorage.setItem(REQKEY,JSON.stringify(REQS))}catch(e){}}
  function addReqLine(k,r){LINES[k]={p:{id:k,name:r.name,brandName:"",cat:"Request",subs:["Request"]},pack:r.pack,sku:"",req:true}}
  for(var rk in REQS){addReqLine(rk,REQS[rk])}
  
  var list = load();
  function load(){try{var v=JSON.parse(localStorage.getItem(KEY)||"{}");var out={};for(var k in v){if(LINES[k]&&v[k]>0)out[k]=v[k]|0}return out}catch(e){return {}}}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}}
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function lineCount(){return Object.keys(list).length}
  function qtyInList(p){var n=0;for(var k in list){if(LINES[k].p===p)n+=list[k]}return n}
  
  // Text shown when a product has no photo anywhere

  // Product drawings: shown when a product has no photo, so every card has a picture
  var ILL = {"jug": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"31\" y=\"26\" width=\"18\" height=\"11\" rx=\"2.5\" fill=\"url(#mqInk)\"/><path d=\"M26 46q0-10 10-10h18l6-8h22q10 0 10 10v64a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"67\" y=\"38\" width=\"16\" height=\"16\" rx=\"6\" fill=\"#dfe4ea\"/><rect x=\"34\" y=\"64\" width=\"50\" height=\"34\" rx=\"2.5\" fill=\"url(#mqGold)\"/><rect x=\"39\" y=\"70\" width=\"28\" height=\"3.2\" rx=\"1.6\" fill=\"#fff\" opacity=\".95\"/><rect x=\"39\" y=\"77\" width=\"36\" height=\"2.2\" rx=\"1.1\" fill=\"#fff\" opacity=\".6\"/></svg>", "pail": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M30 24 C30 6 90 6 90 24\" fill=\"none\" stroke=\"#8f99a6\" stroke-width=\"2.5\"/><path d=\"M28 32h64l-5 70a6 6 0 0 1-6 6H39a6 6 0 0 1-6-6z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"25\" y=\"26\" width=\"70\" height=\"10\" rx=\"3\" fill=\"url(#mqInk)\"/><path d=\"M31 44h58M35 100h50\" stroke=\"#d3d9e0\" stroke-width=\"2\"/><rect x=\"38\" y=\"54\" width=\"44\" height=\"32\" rx=\"2.5\" fill=\"url(#mqGold)\"/><rect x=\"43\" y=\"60\" width=\"24\" height=\"3.2\" rx=\"1.6\" fill=\"#fff\" opacity=\".95\"/><rect x=\"43\" y=\"67\" width=\"31\" height=\"2.2\" rx=\"1.1\" fill=\"#fff\" opacity=\".6\"/></svg>", "spray": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M44 26h30a5 5 0 0 1 5 5v9H50z\" fill=\"url(#mqInk)\"/><rect x=\"78\" y=\"28\" width=\"16\" height=\"7\" rx=\"2\" fill=\"url(#mqInk)\"/><rect x=\"48\" y=\"40\" width=\"22\" height=\"11\" rx=\"2.5\" fill=\"url(#mqInk)\"/><path d=\"M45 50h28l5 52a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"45\" y=\"68\" width=\"28\" height=\"26\" rx=\"2.5\" fill=\"url(#mqGold)\"/><rect x=\"50\" y=\"74\" width=\"15\" height=\"3.2\" rx=\"1.6\" fill=\"#fff\" opacity=\".95\"/><rect x=\"50\" y=\"81\" width=\"19\" height=\"2.2\" rx=\"1.1\" fill=\"#fff\" opacity=\".6\"/></svg>", "pump": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M44 20h28a3 3 0 0 1 3 3v4H44z\" fill=\"url(#mqInk)\"/><path d=\"M73 21h17a2 2 0 0 1 2 2v3H75z\" fill=\"url(#mqInk)\"/><rect x=\"56\" y=\"27\" width=\"7\" height=\"14\" fill=\"#8f99a6\"/><rect x=\"48\" y=\"40\" width=\"24\" height=\"10\" rx=\"2.5\" fill=\"url(#mqInk)\"/><rect x=\"36\" y=\"49\" width=\"48\" height=\"60\" rx=\"9\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"42\" y=\"66\" width=\"36\" height=\"28\" rx=\"2.5\" fill=\"url(#mqGold)\"/><rect x=\"47\" y=\"72\" width=\"20\" height=\"3.2\" rx=\"1.6\" fill=\"#fff\" opacity=\".95\"/><rect x=\"47\" y=\"79\" width=\"26\" height=\"2.2\" rx=\"1.1\" fill=\"#fff\" opacity=\".6\"/></svg>", "bag": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M32 30h56l4 74a5 5 0 0 1-5 5H33a5 5 0 0 1-5-5z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><path d=\"M32 30l6-10h44l6 10z\" fill=\"url(#mqInk)\"/><rect x=\"38\" y=\"52\" width=\"44\" height=\"34\" rx=\"2.5\" fill=\"url(#mqGold)\"/><rect x=\"43\" y=\"58\" width=\"24\" height=\"3.2\" rx=\"1.6\" fill=\"#fff\" opacity=\".95\"/><rect x=\"43\" y=\"65\" width=\"31\" height=\"2.2\" rx=\"1.1\" fill=\"#fff\" opacity=\".6\"/></svg>", "box": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M22 44l38-14 38 14v54l-38 12-38-12z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><path d=\"M22 44l38 12 38-12M60 56v54\" stroke=\"#c3cad3\" stroke-width=\"1.5\" fill=\"none\"/><path d=\"M28 50l26 8v20l-26-8z\" fill=\"url(#mqGold)\"/><path d=\"M41 37l38 13\" stroke=\"#0a2a4c\" stroke-width=\"5\" opacity=\".8\"/></svg>", "cart": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M40 22h40v62q0 14-20 22-20-8-20-22z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"40\" y=\"22\" width=\"40\" height=\"10\" rx=\"2\" fill=\"url(#mqInk)\"/><rect x=\"45\" y=\"46\" width=\"30\" height=\"24\" rx=\"2.5\" fill=\"url(#mqGold)\"/><rect x=\"49\" y=\"51\" width=\"16\" height=\"3.2\" rx=\"1.6\" fill=\"#fff\" opacity=\".95\"/><rect x=\"49\" y=\"58\" width=\"20\" height=\"2.2\" rx=\"1.1\" fill=\"#fff\" opacity=\".6\"/><rect x=\"56\" y=\"104\" width=\"8\" height=\"6\" rx=\"1\" fill=\"#8f99a6\"/></svg>", "disp": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"32\" y=\"14\" width=\"56\" height=\"86\" rx=\"10\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"40\" y=\"26\" width=\"40\" height=\"30\" rx=\"4\" fill=\"#0a2a4c\" opacity=\".12\"/><rect x=\"40\" y=\"62\" width=\"40\" height=\"18\" rx=\"3\" fill=\"url(#mqInk)\"/><rect x=\"46\" y=\"68\" width=\"18\" height=\"3\" rx=\"1.5\" fill=\"#e2c77f\"/><rect x=\"54\" y=\"100\" width=\"12\" height=\"7\" rx=\"2\" fill=\"#8f99a6\"/></svg>", "wetmop": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"57\" y=\"4\" width=\"5\" height=\"68\" rx=\"2.5\" fill=\"url(#mqInk)\" transform=\"rotate(10 60 40)\"/><rect x=\"40\" y=\"68\" width=\"40\" height=\"9\" rx=\"2.5\" fill=\"url(#mqInk)\"/><rect x=\"38\" y=\"76\" width=\"44\" height=\"6\" fill=\"url(#mqGold)\"/><path d=\"M38 82h44l12 21q-2 5-8 5H34q-6 0-8-5z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><path d=\"M43 85l-7 19M51 85l-4 20M60 85v20M69 85l4 20M77 85l7 19\" stroke=\"#d3d9e0\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>", "dustmop": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"57\" y=\"6\" width=\"5\" height=\"70\" rx=\"2.5\" fill=\"url(#mqInk)\" transform=\"rotate(-18 60 40)\"/><path d=\"M44 78l16-6 16 6\" fill=\"none\" stroke=\"#0a2a4c\" stroke-width=\"3\"/><rect x=\"12\" y=\"78\" width=\"96\" height=\"10\" rx=\"3\" fill=\"url(#mqGold)\"/><path d=\"M10 88h100l-3 16H13z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><path d=\"M18 90v12M30 90v13M42 90v13M54 90v13M66 90v13M78 90v13M90 90v13M102 90v12\" stroke=\"#d3d9e0\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>", "pad": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"57\" y=\"6\" width=\"5\" height=\"72\" rx=\"2.5\" fill=\"url(#mqInk)\" transform=\"rotate(-14 60 42)\"/><rect x=\"52\" y=\"74\" width=\"16\" height=\"8\" rx=\"2\" fill=\"url(#mqInk)\"/><rect x=\"14\" y=\"82\" width=\"92\" height=\"12\" rx=\"4\" fill=\"url(#mqInk)\"/><rect x=\"12\" y=\"93\" width=\"96\" height=\"11\" rx=\"5\" fill=\"#e8eef6\" stroke=\"#c3cad3\"/><rect x=\"12\" y=\"97\" width=\"96\" height=\"3\" fill=\"url(#mqGold)\" opacity=\".85\"/></svg>", "cloth": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M22 86l40-10 40 10-40 12z\" fill=\"#dfe4ea\" stroke=\"#c3cad3\"/><path d=\"M22 74l40-10 40 10-40 12z\" fill=\"#e8eef6\" stroke=\"#c3cad3\"/><path d=\"M22 62l40-10 40 10-40 12z\" fill=\"#0a2a4c\" opacity=\".85\"/><path d=\"M22 50l40-10 40 10-40 12z\" fill=\"url(#mqGold)\"/></svg>", "frame": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"57\" y=\"4\" width=\"5\" height=\"64\" rx=\"2.5\" fill=\"url(#mqInk)\" transform=\"rotate(-18 60 36)\"/><path d=\"M46 80l14-14 14 14\" fill=\"none\" stroke=\"#0a2a4c\" stroke-width=\"3\"/><rect x=\"12\" y=\"80\" width=\"96\" height=\"14\" rx=\"3\" fill=\"none\" stroke=\"#0a2a4c\" stroke-width=\"3\"/><path d=\"M30 80v14M48 80v14M72 80v14M90 80v14\" stroke=\"#0a2a4c\" stroke-width=\"2\"/><rect x=\"54\" y=\"74\" width=\"12\" height=\"8\" rx=\"2\" fill=\"url(#mqGold)\"/></svg>", "handle": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"56\" y=\"6\" width=\"8\" height=\"96\" rx=\"4\" fill=\"url(#mqInk)\" transform=\"rotate(-20 60 54)\"/><rect x=\"56\" y=\"6\" width=\"8\" height=\"18\" rx=\"4\" fill=\"url(#mqGold)\" transform=\"rotate(-20 60 54)\"/><path d=\"M70 92l14 8-6 8-14-8z\" fill=\"#8f99a6\"/></svg>", "bucketless": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"57\" y=\"4\" width=\"5\" height=\"76\" rx=\"2.5\" fill=\"url(#mqInk)\" transform=\"rotate(-12 60 42)\"/><rect x=\"56\" y=\"30\" width=\"22\" height=\"34\" rx=\"6\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"56\" y=\"44\" width=\"22\" height=\"9\" fill=\"url(#mqGold)\"/><rect x=\"20\" y=\"86\" width=\"80\" height=\"10\" rx=\"4\" fill=\"url(#mqInk)\"/><rect x=\"18\" y=\"95\" width=\"84\" height=\"9\" rx=\"4\" fill=\"#e8eef6\" stroke=\"#c3cad3\"/></svg>", "duster": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"57\" y=\"40\" width=\"5\" height=\"70\" rx=\"2.5\" fill=\"url(#mqInk)\" transform=\"rotate(14 60 75)\"/><ellipse cx=\"54\" cy=\"30\" rx=\"18\" ry=\"24\" fill=\"#e8eef6\" stroke=\"#c3cad3\"/><path d=\"M42 16q12 8 24 0M38 28q16 8 32 0M40 40q14 8 28 0\" stroke=\"#c3cad3\" stroke-width=\"2\" fill=\"none\"/><rect x=\"48\" y=\"52\" width=\"14\" height=\"8\" rx=\"2\" fill=\"url(#mqGold)\"/></svg>", "bonnet": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><ellipse cx=\"60\" cy=\"74\" rx=\"44\" ry=\"20\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><ellipse cx=\"60\" cy=\"70\" rx=\"44\" ry=\"20\" fill=\"#e8eef6\" stroke=\"#c3cad3\"/><path d=\"M28 66h64M28 74h64\" stroke=\"url(#mqGold)\" stroke-width=\"6\" stroke-linecap=\"round\"/><ellipse cx=\"60\" cy=\"70\" rx=\"7\" ry=\"3\" fill=\"url(#mqInk)\"/></svg>", "mitt": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M40 104V52q0-20 18-20h6q18 0 18 20v52z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><path d=\"M40 70q-14-4-14-18 0-8 8-8 6 0 6 10\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"40\" y=\"92\" width=\"42\" height=\"12\" fill=\"url(#mqInk)\"/><rect x=\"46\" y=\"60\" width=\"30\" height=\"5\" rx=\"2.5\" fill=\"url(#mqGold)\"/></svg>"};
  var ILL2 = {"glove": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M38 108V60l-6-22a5 5 0 0 1 9-3l7 18V22a5 5 0 0 1 10 0v26-30a5 5 0 0 1 10 0v30-26a5 5 0 0 1 10 0v30-20a5 5 0 0 1 10 0v44q0 18-12 26v8z\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><path d=\"M38 70l4-6 8 4 8-6 8 4 8-6 8 4 4-4v12q0 12-8 20H46q-8-8-8-22z\" fill=\"url(#mqInk)\" opacity=\".92\"/><rect x=\"38\" y=\"96\" width=\"46\" height=\"12\" rx=\"2\" fill=\"url(#mqGold)\"/></svg>", "glasses": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M14 54q46-14 92 0\" fill=\"none\" stroke=\"#0a2a4c\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M16 56h40q2 22-18 24-20 0-22-24zM64 56h40q-2 24-22 24-20-2-18-24z\" fill=\"#9fb4ca\" opacity=\".55\" stroke=\"#0a2a4c\" stroke-width=\"3\"/><path d=\"M14 54l-6 14M106 54l6 14\" stroke=\"#0a2a4c\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M24 62l10 8M72 62l10 8\" stroke=\"#fff\" stroke-width=\"3\" opacity=\".8\" stroke-linecap=\"round\"/></svg>", "hardhat": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M22 78q0-42 38-42t38 42z\" fill=\"url(#mqGold)\"/><path d=\"M52 36h16l-2 42H54z\" fill=\"#fff\" opacity=\".35\"/><rect x=\"10\" y=\"76\" width=\"100\" height=\"10\" rx=\"5\" fill=\"url(#mqGold)\"/><rect x=\"10\" y=\"82\" width=\"100\" height=\"4\" fill=\"#0a2a4c\" opacity=\".15\"/></svg>", "vest": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M40 18l20 16 20-16 16 10v78H24V28z\" fill=\"#d8e85a\" stroke=\"#b8c43c\"/><path d=\"M60 34v72\" stroke=\"#0a2a4c\" stroke-width=\"2\" opacity=\".4\"/><rect x=\"24\" y=\"62\" width=\"72\" height=\"8\" fill=\"#e8eef6\" stroke=\"#c3cad3\"/><rect x=\"24\" y=\"80\" width=\"72\" height=\"8\" fill=\"#e8eef6\" stroke=\"#c3cad3\"/></svg>", "jacket": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M40 16l20 12 20-12 24 14 8 50-14 4-4-30v52H26V54l-4 30-14-4 8-50z\" fill=\"#d8e85a\" stroke=\"#b8c43c\"/><path d=\"M26 92h68v14H26z\" fill=\"url(#mqInk)\"/><rect x=\"26\" y=\"66\" width=\"68\" height=\"7\" fill=\"#e8eef6\" stroke=\"#c3cad3\"/><path d=\"M60 28v78\" stroke=\"#0a2a4c\" stroke-width=\"2\" opacity=\".5\"/></svg>", "earplug": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><rect x=\"22\" y=\"40\" width=\"40\" height=\"64\" rx=\"4\" fill=\"url(#mqBody)\" stroke=\"#c3cad3\" stroke-width=\"1\"/><rect x=\"22\" y=\"58\" width=\"40\" height=\"22\" fill=\"url(#mqInk)\"/><ellipse cx=\"80\" cy=\"84\" rx=\"12\" ry=\"16\" fill=\"#e8a23c\"/><ellipse cx=\"96\" cy=\"70\" rx=\"10\" ry=\"14\" fill=\"#f0b552\"/><path d=\"M84 78q6-6 10-4\" stroke=\"#0a2a4c\" stroke-width=\"1.5\" fill=\"none\"/></svg>", "towel": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M24 34h72v56H24z\" fill=\"#d8e85a\" stroke=\"#b8c43c\"/><path d=\"M24 46h72M24 78h72\" stroke=\"#b8c43c\" stroke-width=\"2\"/><path d=\"M40 98q20 10 40 0\" stroke=\"#7fb3d8\" stroke-width=\"3\" fill=\"none\"/><path d=\"M48 20q4 6 0 10M60 18q4 6 0 10M72 20q4 6 0 10\" stroke=\"#7fb3d8\" stroke-width=\"2.5\" fill=\"none\" stroke-linecap=\"round\"/></svg>", "elecglove": "<svg class=\"mq-ill\" viewBox=\"0 0 120 120\" aria-hidden=\"true\"><ellipse cx=\"60\" cy=\"111\" rx=\"40\" ry=\"4.5\" fill=\"#0a2a4c\" opacity=\".10\"/><path d=\"M38 108V60l-6-22a5 5 0 0 1 9-3l7 18V22a5 5 0 0 1 10 0v26-30a5 5 0 0 1 10 0v30-26a5 5 0 0 1 10 0v30-20a5 5 0 0 1 10 0v44q0 18-12 26v8z\" fill=\"#e8742c\" stroke=\"#c35a18\"/><path d=\"M58 56l-8 16h10l-6 16 16-22H60l6-10z\" fill=\"#fff\"/></svg>"};
  for(var k2 in ILL2)ILL[k2]=ILL2[k2];
  function illKind(p){
    if(p.brand==="pip"){
      var t=p.subs.join(" ")+" "+p.name;
      if(/Electrical Glove|Insulating/.test(p.name))return "elecglove";
      if(/Glove/.test(p.name))return "glove";
      if(/Glasses/.test(p.name))return "glasses";
      if(/Hard Hat|Helmet|Bump Cap/.test(p.name))return "hardhat";
      if(/Ear/.test(p.name))return "earplug";
      if(/Towel/.test(p.name))return "towel";
      if(/Jacket|Raincoat|Rain Suit|Sweatshirt|Shirt|Pants/.test(p.name))return "jacket";
      if(/Hat|Shade/.test(p.name))return "hardhat";
      return "vest";
    }
    if(p.brand==="tuway"){
      var k=(p.kind||"")+" "+p.name;
      if(/Bucketless/.test(k))return "bucketless";
      if(/Cloth/.test(k))return "cloth";
      if(/Bonnet|Spotter|Spotting/.test(k))return "bonnet";
      if(/Mitt/.test(k))return "mitt";
      if(/Duster|Pipe/.test(k))return "duster";
      if(/Handle/.test(p.name)&&!/Frame/.test(p.name))return "handle";
      if(/Frame|Hallway/.test(p.name))return "frame";
      if(/Pad|Flat/.test(p.name))return "pad";
      if(/Dust|Wedge|Two-Way/.test(k))return "dustmop";
      return "wetmop";
    }
    var pk=(p.pack||(p.opts&&p.opts[0]&&p.opts[0].pack)||"")+" "+p.name;
    if(/Dispenser/i.test(p.name))return "disp";
    if(/Cartridge|mL/.test(pk))return "cart";
    if(/Urinal|Mat|Screen|Chart|Kit|Pump/.test(p.name))return "box";
    if(/lb/.test(pk))return "bag";
    if(/(2\.5|5|15|55) Gal/.test(pk))return "pail";
    if(/Hand Soap|Sanitizer|Lotion|Shampoo|Conditioner|Body Wash/.test(p.name))return "pump";
    if(/Qt|oz/.test(pk))return "spray";
    return "jug";
  }
  function art(p){return ILL[illKind(p)]||ILL.jug}
  function imgHTML(p,src){
    var list=(src?[src]:[]).concat((p.imgs||[]).filter(function(u){return u!==src}));
    if(!list.length) return art(p);
    return '<img src="'+esc(list[0])+'" alt="'+esc(p.name)+'" loading="lazy" data-pid="'+esc(p.id)+'" data-alt="'+esc(list.slice(1).join("|"))+'">';
  }
  // Photo missing? Try the next size's photo, then fall back to the product art
  root.addEventListener("error",function(e){
    var t=e.target; if(t.tagName!=="IMG"||!t.dataset.pid)return;
    var rest=t.dataset.alt?t.dataset.alt.split("|"):[];
    if(rest.length){t.dataset.alt=rest.slice(1).join("|");t.src=rest[0];return}
    t.outerHTML=art(BYID[t.dataset.pid]);
  },true);
  
  var DEPTS = [
    {name:"Safety & PPE", cats:["Gloves","Eyewear & Hearing","Hard Hats","Hi-Vis","Rain, Cold & Heat"], reqs:[["aed","AEDs & First Aid"]], badge:"NEW"},
    {name:"Cleaning Chemicals", cats:["Warewash","Hand Care","Housekeeping","Laundry"]},
    {name:"Tools & Supplies", cats:["Mops"], reqs:[["liners","Can Liners"],["paper","Paper Products"]]}
  ];
  function countIn(bid,c){return PRODUCTS.filter(function(p){return vis(p,bid)&&(c==="All"||inCat(p,c))}).length}
  function renderBrands(){
    var pub=BRANDS.filter(function(b){return !b.hideName});
    var bo=[{id:"all",name:"All brands"}].concat(pub.map(function(b){return {id:b.id,name:b.name}}));
    var hiddenPick=state.brand!=="all"&&BYBRAND[state.brand]&&BYBRAND[state.brand].hideName;
    $("mq-brand").innerHTML=bo.map(function(b){return '<option value="'+esc(b.id)+'"'+(state.brand===b.id?' selected':'')+'>'+esc(b.name)+'</option>'}).join("")+(hiddenPick?'<option value="'+esc(state.brand)+'" selected>Selected line</option>':'');
    var noBrand=pub.length<2&&!hiddenPick; $("mq-brand").parentNode.hidden=noBrand; $("mq-brand").parentNode.parentNode.classList.toggle("one",noBrand);
    $("mq-ind").innerHTML='<option value="all">All industries</option>'+INDUSTRIES.map(function(x){return '<option'+(state.ind===x.name?' selected':'')+'>'+esc(x.name)+'</option>'}).join("");
    $("mq-reset").hidden=(state.brand==="all"&&state.ind==="all");
  }
  function subsFor(c){
    var subs=[];
    if(c==="All")return subs;
    PRODUCTS.forEach(function(p){if(vis(p)&&inCat(p,c))subsIn(p,c).forEach(function(s){if(subs.indexOf(s)<0)subs.push(s)})});
    var rank=function(sub){for(var i=0;i<PRODUCTS.length;i++){var x=PRODUCTS[i].place[0];if(vis(PRODUCTS[i])&&x[0]===c&&x[1]===sub)return i}return 1e6};
    return subs.sort(function(x,y){return rank(x)-rank(y)});
  }
  function renderTabs(){
    var have=cats(state.brand), subs=subsFor(state.cat);
    var nav='<button type="button" class="mq-nl" data-cat="All" aria-current="'+(state.cat==="All")+'">All products<small>'+countIn(state.brand,"All")+'</small></button>';
    DEPTS.forEach(function(d){
      var cs=d.cats.filter(function(c){return have.indexOf(c)>-1&&countIn(state.brand,c)>0});
      var rq=(state.brand==="all")?(d.reqs||[]):[];
      if(!cs.length&&!rq.length)return;
      nav+='<p class="mq-kicker mq-dept'+(d.badge?' mq-feat':'')+'">'+esc(d.name)+(d.badge?' <span class="mq-new">'+esc(d.badge)+'</span>':'')+'</p>';
      cs.forEach(function(c){
        var on=state.cat===c;
        nav+='<button type="button" class="mq-nl" data-cat="'+esc(c)+'" aria-current="'+on+'">'+esc(c)+'<small>'+countIn(state.brand,c)+'</small></button>';
        if(on&&subs.length>1){
          nav+='<div class="mq-subnav">'+["All"].concat(subs).map(function(s){
            var n=s==="All"?countIn(state.brand,c):PRODUCTS.filter(function(p){return vis(p)&&subsIn(p,c).indexOf(s)>-1}).length;
            return '<button type="button" class="mq-sl" data-sub="'+esc(s)+'" aria-current="'+(state.sub===s)+'">'+esc(s==="All"?"All types":s)+'<small>'+n+'</small></button>';
          }).join("")+'</div>';
        }
      });
      rq.forEach(function(r){nav+='<button type="button" class="mq-nl" data-req="'+r[0]+'">'+esc(r[1])+'<span class="mq-rqtag">REQUEST</span></button>'});
    });
    // any category not in a department still shows
    have.forEach(function(c){var known=DEPTS.some(function(d){return d.cats.indexOf(c)>-1});if(!known)nav+='<button type="button" class="mq-nl" data-cat="'+esc(c)+'" aria-current="'+(state.cat===c)+'">'+esc(c)+'<small>'+countIn(state.brand,c)+'</small></button>'});
    $("mq-nav").innerHTML=nav;
    var chips='<button type="button" class="mq-cchip" data-cat="All" aria-pressed="'+(state.cat==="All")+'">All</button>';
    DEPTS.forEach(function(d){
      d.cats.forEach(function(c){if(have.indexOf(c)>-1&&countIn(state.brand,c)>0)chips+='<button type="button" class="mq-cchip" data-cat="'+esc(c)+'" aria-pressed="'+(state.cat===c)+'">'+esc(c)+'</button>'});
      if(state.brand==="all")(d.reqs||[]).forEach(function(r){chips+='<button type="button" class="mq-cchip rq" data-req="'+r[0]+'">'+esc(r[1])+'</button>'});
    });
    $("mq-cats").innerHTML=chips;
    var on=$("mq-cats").querySelector('[aria-pressed="true"]');
    if(on&&on.dataset.cat!=="All"){try{$("mq-cats").scrollLeft=on.offsetLeft-$("mq-cats").offsetLeft-16}catch(e){}}
    $("mq-subs").hidden=subs.length<2;
    $("mq-subs").innerHTML=subs.length<2?"":["All"].concat(subs).map(function(s){
      return '<button type="button" class="mq-sub-chip" data-sub="'+esc(s)+'" aria-pressed="'+(state.sub===s)+'">'+esc(s==="All"?"All types":s)+'</button>';
    }).join("");
  }
  function featureHTML(){
    if(state.cat!=="All"||state.q||state.ind!=="all"||(state.brand!=="all"&&state.brand!=="pip"))return "";
    var secs=BYBRAND.pip?BYBRAND.pip.categories:[];
    return '<section class="mq-feature" aria-label="New: Safety and PPE"><div class="mq-feature-copy"><span class="mq-new">NEW</span><h3>Safety &amp; PPE from PIP</h3><p>Gloves, safety glasses, hard hats, hi-vis and rain gear from one of the biggest names in worker safety.</p></div><div class="mq-feature-btns">'+secs.map(function(c){return '<button type="button" class="mq-feature-btn" data-cat="'+esc(c)+'">'+esc(c)+'</button>'}).join("")+'<button type="button" class="mq-feature-btn ghost" data-req="aed">AEDs &amp; First Aid</button></div></section>';
  }
  function closeSide(){var sd=$("mq-side");if(sd.classList.contains("open")){sd.classList.remove("open");$("mq-side-toggle").setAttribute("aria-expanded","false");try{$("mq-results").scrollIntoView({behavior:"smooth",block:"start"})}catch(e){}}}

  function matches(p){
    if(!vis(p))return false;
    if(state.cat!=="All"&&!inCat(p,state.cat))return false;
    if(state.sub!=="All"&&subsIn(p,state.cat).indexOf(state.sub)<0)return false;
    if(!state.q)return true;
    var extra=p.multi?p.opts.map(function(o){return o.pack+" "+size(o.pack)+" "+o.sku}).join(" "):(p.pack+" "+size(p.pack)+" "+p.sku);
    var hay=(p.brandName+" "+p.name+" "+(p.desc||"")+" "+extra+" "+p.cats.join(" ")+" "+p.subs.join(" ")+" "+(p.note||"")).toLowerCase();
    return state.q.toLowerCase().split(/\s+/).every(function(w){return hay.indexOf(w)>-1});
  }
  
  function sizePicker(p,prefix){
    if(!p.multi) return "";
    var o=p.opts.map(function(x){return '<option value="'+esc(x.sku)+'">'+esc(size(x.pack))+(x.note?' · '+esc(x.note):'')+'</option>'}).join("");
    if(p.code)o+='<option value="'+esc(p.code+OTHER)+'">'+(p.opts.length?"Not sure, help me choose":(p.optLabel==="Color"?"Color to confirm":"Size to confirm"))+'</option>';
    return '<label class="mq-size"><span>'+esc(p.optLabel||"Size")+'</span><select id="'+prefix+esc(p.id)+'" data-size>'+o+'</select></label>';
  }
  function metaHTML(p){
    var word=(p.optLabel||"Size").toLowerCase()+"s";
    var chip=p.multi?(p.opts.length>1?p.opts.length+" "+word:(p.opts.length===1&&!p.code?size(p.opts[0].pack):"Multiple "+word)):size(p.pack);
    var sku=p.multi?"":'<span class="mq-sku">#'+esc(p.sku)+'</span>';
    return '<div class="mq-meta">'+(chip?'<span class="mq-pack">'+esc(chip)+'</span>':'')+sku+(p.note?'<span class="mq-flag">'+esc(p.note)+'</span>':'')+'</div>';
  }
  function addRow(p,prefix){
    var n=qtyInList(p);
    return '<div class="mq-add">'+
      '<div class="mq-qty"><button type="button" data-step="-1" aria-label="Less">−</button>'+
      '<input type="number" min="1" value="1" inputmode="numeric" aria-label="Quantity" id="'+prefix+'q-'+esc(p.id)+'">'+
      '<button type="button" data-step="1" aria-label="More">+</button></div>'+
      '<button type="button" class="mq-addbtn'+(n?" added":"")+'" data-add="'+esc(p.id)+'">'+(n?"✓ In list ("+n+")":"Add to quote")+'</button>'+
    '</div>';
  }
  function card(p,c,i){
    return '<article class="mq-card">'+
      '<button type="button" class="mq-img" data-view="'+esc(p.id)+'" aria-label="View '+esc(p.name)+'">'+imgHTML(p)+'</button>'+
      '<div class="mq-body">'+metaHTML(p)+
        (p.brandName?'<p class="mq-brand">'+esc(p.brandName)+'</p>':'')+
        '<h4 class="mq-name">'+esc(p.name)+'</h4>'+
        '<p class="mq-cat">'+esc(p.kind||subsIn(p,c).join(" · "))+'</p>'+
        (p.desc?'<p class="mq-desc">'+esc(p.desc)+'</p>':'')+
        sizePicker(p,"s"+i+"-")+addRow(p,"c"+i)+
      '</div></article>';
  }
  
  function renderResults(){
    var shown=PRODUCTS.filter(matches);
    var out="";
    if(!shown.length){
      out=!state.q?'<div class="mq-empty">Nothing here with these filters. <button type="button" class="mq-rm" data-reset>Show everything</button></div>':'<div class="mq-empty">No products match “'+esc(state.q)+'”. Try a shorter word, or <button type="button" class="mq-rm" data-clear>clear the search</button>. Need something not listed? Add it in the notes when you send your list.</div>';
    }else{
      var groups=[], i=0, seen={};
      (state.brand==="all"?BRANDS.map(function(b){return b.id}).sort(function(a,b){return (b==="pip")-(a==="pip")}):[state.brand]).forEach(function(bid){
        cats(bid).forEach(function(c){groups.push([bid,c])});
      });
      groups.forEach(function(g){
        var bid=g[0], c=g[1], idx=i++;
        if(state.cat!=="All"&&c!==state.cat)return;
        var items=shown.filter(function(p){return p.brand===bid&&inCat(p,c)&&(state.cat!=="All"||!seen[p.id])});
        if(state.cat==="All")items.forEach(function(p){seen[p.id]=1});
        if(!items.length)return;
        var title=c, bl=blurb(bid,c);
        out+='<section class="mq-section"><h3>'+esc(title)+' <small>'+items.length+' products'+(bl?' · '+esc(bl):'')+'</small></h3><div class="mq-grid">'+items.map(function(p){return card(p,c,idx)}).join("")+'</div></section>';
      });
    }
    $("mq-results").innerHTML=featureHTML()+out;
  }
  
  /* Phones: a quote bar pinned to the bottom of the screen once something is in the list.
     GoDaddy shows this catalog inside a frame, so the bar goes on the outer page when the browser allows it. */
  var BAR=null, BARWIN=window;
  function makeBar(){
    var d=document;
    try{if(window.top!==window&&window.top.document&&window.top.document.body){d=window.top.document;BARWIN=window.top}}catch(e){d=document;BARWIN=window}
    BAR=d.createElement("div");
    BAR.setAttribute("style","position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;display:none;align-items:center;justify-content:space-between;gap:12px;background:#0a2a4c;color:#fff;border-radius:10px;padding:10px 10px 10px 16px;box-shadow:0 8px 24px rgba(10,42,76,.35);border-bottom:3px solid #be912a;font:700 15px/1.2 Montserrat,Arial,sans-serif");
    BAR.innerHTML='<span>Quote list · <span data-n>0</span></span><button type="button" style="background:#be912a;color:#0a2a4c;border:0;border-radius:6px;padding:11px 16px;font:800 14px Montserrat,Arial,sans-serif;cursor:pointer">View quote</button>';
    BAR.querySelector("button").addEventListener("click",function(){openPanel(listHTML())});
    d.body.appendChild(BAR);
    BARWIN.addEventListener("resize",syncBar);
  }
  function syncBar(){
    if(!BAR)makeBar();
    var n=lineCount(), small=(BARWIN.innerWidth||999)<=820;
    BAR.querySelector("[data-n]").textContent=n+(n===1?" item":" items");
    BAR.style.display=(n>0&&small&&$("mq-overlay").hidden)?"flex":"none";
  }
  function updateCount(bump){
    var el=$("mq-count"); el.textContent=lineCount(); try{syncBar()}catch(e){}
    if(bump){el.classList.remove("bump");void el.offsetWidth;el.classList.add("bump")}
  }
  
  /* ---- Panels ---- */
  function openPanel(html){
    $("mq-panel").innerHTML=html; $("mq-overlay").hidden=false; try{syncBar()}catch(e){}
    try{$("mq-panel").scrollIntoView({behavior:"smooth",block:"start"})}catch(e){}
    var f=$("mq-panel").querySelector(".mq-x"); if(f)f.focus();
  }
  function closePanel(){$("mq-overlay").hidden=true;$("mq-panel").innerHTML="";renderResults();try{syncBar()}catch(e){}}
  
  function viewProduct(id){
    var p=BYID[id]; if(!p)return;
    var sizes=p.desc?'<p>'+esc(p.desc)+'</p>':'';
    openPanel('<div class="mq-panel-head"><h3 id="mq-ptitle">'+esc(p.cat)+'</h3><button type="button" class="mq-x" data-close aria-label="Close">×</button></div>'+
      '<div class="mq-panel-body"><div class="mq-detail"><div class="mq-img">'+imgHTML(p)+'</div><div class="mq-dcol">'+
      metaHTML(p)+(p.brandName?'<p class="mq-brand">'+esc(p.brandName)+'</p>':'')+
      '<h4 class="mq-name" style="font-size:19px">'+esc(p.name)+'</h4><p class="mq-cat">'+esc(p.subs.join(" · "))+'</p>'+sizes+
      sizePicker(p,"sd-")+addRow(p,"d")+
      '<p class="mq-note">Need a spec sheet or SDS? Ask in your quote notes and we will send it.</p></div></div></div>');
  }
  
  function reqFieldHTML(kind,f){
    var id="rq-"+f.id, star=f.req?' <i>*</i>':'', sh=f.show?' data-show="'+esc(f.show.join("|"))+'" hidden':'';
    if(f.type==="chips"){
      return '<fieldset class="mq-field full"'+sh+'><legend>'+esc(f.label)+star+'</legend><div class="mq-chips">'+
        f.opts.map(function(o,i){return '<label class="mq-chip"><input type="radio" name="'+id+'" value="'+esc(o)+'"'+(i===0&&!f.req?'':'')+'><span>'+esc(o)+'</span></label>'}).join("")+'</div></fieldset>';
    }
    var inner;
    if(f.type==="select") inner='<select id="'+id+'"><option value="">'+(f.req?'Choose one':'Choose one (optional)')+'</option>'+f.opts.map(function(o){return '<option>'+esc(o)+'</option>'}).join("")+'</select>';
    else if(f.type==="textarea") inner='<textarea id="'+id+'" rows="2" placeholder="'+esc(f.ph||"")+'"></textarea>';
    else if(f.type==="qty") inner='<div class="mq-qty" style="align-self:flex-start"><button type="button" data-step="-1" aria-label="Less">−</button><input id="'+id+'" type="number" min="1" value="1" inputmode="numeric"><button type="button" data-step="1" aria-label="More">+</button></div>';
    else inner='<input id="'+id+'" type="text" placeholder="'+esc(f.ph||"")+'">';
    var full=(f.type==="textarea"||f.type==="select")?' full':'';
    return '<div class="mq-field'+full+'"'+sh+'><label for="'+id+'">'+esc(f.label)+star+'</label>'+inner+'</div>';
  }
  function openReq(kind){
    var F=REQ_FORMS[kind]; if(!F)return;
    openPanel('<div class="mq-panel-head"><h3 id="mq-ptitle">'+esc(F.title)+'</h3><button type="button" class="mq-x" data-close aria-label="Close">×</button></div>'+
      '<div class="mq-panel-body"><p class="mq-rq-intro">'+esc(F.intro)+'</p>'+
      '<form class="mq-form" id="mq-reqform" data-kind="'+esc(kind)+'" novalidate>'+F.fields.map(function(f){return reqFieldHTML(kind,f)}).join("")+
      '<p class="mq-error full" id="mq-rqerr" hidden></p>'+
      '<div class="mq-field full"><button type="submit" class="mq-submit">Add to quote</button></div></form></div>');
  }
  function reqVal(f){
    var id="rq-"+f.id;
    if(f.type==="chips"){var c=root.querySelector('input[name="'+id+'"]:checked');return c?c.value:""}
    var el=$(id); return el?el.value.trim():"";
  }
  function reqVisible(f,kindVal){return !f.show||f.show.indexOf(kindVal)>-1}
  function submitReq(form){
    var kind=form.dataset.kind, F=REQ_FORMS[kind], kindVal=reqVal({id:"kind",type:"chips"});
    var miss=F.fields.filter(function(f){return f.req&&reqVisible(f,kindVal)&&!reqVal(f)}).map(function(f){return f.label.toLowerCase()});
    var err=$("mq-rqerr");
    if(miss.length){err.textContent="Please choose: "+miss.join(", ")+".";err.hidden=false;return}
    var parts=[], qty=1;
    F.fields.forEach(function(f){
      if(!reqVisible(f,kindVal)||f.id==="kind")return;
      var v=reqVal(f); if(!v)return;
      if(f.type==="qty"){qty=Math.max(1,parseInt(v,10)||1);return}
      if(f.type==="text"||f.type==="textarea")parts.push(f.label.replace(/ \(optional\)|, if you know it/g,"")+": "+v);
      else parts.push(v);
    });
    var name=kind==="paper"?kindVal:F.item;
    var key="req:"+Date.now().toString(36)+Math.floor(Math.random()*1e4);
    REQS[key]={name:name,pack:parts.join(" · ")||"Details to confirm"}; saveReqs(); addReqLine(key,REQS[key]);
    list[key]=qty; save(); updateCount(true);
    openPanel('<div class="mq-panel-head"><h3 id="mq-ptitle">Added to your quote</h3><button type="button" class="mq-x" data-close aria-label="Close">×</button></div>'+
      '<div class="mq-panel-body"><div class="mq-rq-done"><h4>'+esc(name)+'</h4><div class="mq-rq-sum"><strong>'+qty+' case'+(qty>1?'s':'')+'</strong> · '+esc(REQS[key].pack)+'</div>'+
      '<p class="mq-note">We will match this to the right product and include it in your quote.</p>'+
      '<div class="mq-row" style="justify-content:flex-start"><button type="button" class="mq-submit" style="width:auto" data-openlist>View quote list</button>'+
      '<button type="button" class="mq-ghost" data-req="'+esc(kind)+'">Add another '+esc(F.item.toLowerCase())+' request</button>'+
      '<button type="button" class="mq-ghost" data-close>Keep browsing</button></div></div></div>');
  }
  
  function listHTML(){
    var rows=Object.keys(list).map(function(k){
      var L=LINES[k];
      return '<tr><td><strong>'+esc(L.p.name)+'</strong><span class="mq-sku">'+esc(L.pack)+((k.indexOf(OTHER)>0||L.req)?'':' · #'+esc(L.sku))+'</span></td>'+
        '<td class="n"><div class="mq-qty"><button type="button" data-lstep="-1" data-key="'+esc(k)+'" aria-label="Less">−</button><input type="number" min="1" value="'+list[k]+'" data-lqty="'+esc(k)+'" aria-label="Quantity for '+esc(L.p.name)+'"><button type="button" data-lstep="1" data-key="'+esc(k)+'" aria-label="More">+</button></div></td>'+
        '<td><button type="button" class="mq-rm" data-remove="'+esc(k)+'">Remove</button></td></tr>';
    }).join("");
    var head='<div class="mq-panel-head"><h3 id="mq-ptitle">Your quote list</h3><button type="button" class="mq-x" data-close aria-label="Close">×</button></div>';
    if(!rows){
      return head+'<div class="mq-panel-body"><div class="mq-empty" style="margin:0">Your list is empty. Tap <strong>Add to quote</strong> on any product to start.</div><button type="button" class="mq-ghost" data-close>Browse products</button></div>';
    }
    return head+'<div class="mq-panel-body">'+
      '<div class="mq-tablewrap"><table class="mq-lines"><thead><tr><th>Product</th><th>Qty</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
      '<button type="button" class="mq-ghost" data-close style="align-self:flex-start">+ Add more products</button>'+
      '<form class="mq-form" id="mq-form" novalidate>'+
        field("mq-name","Your name",true,"text","name")+
        field("mq-biz","Business name",false,"text","organization")+
        field("mq-mail","Email",true,"email","email")+
        field("mq-phone","Phone",true,"tel","tel")+
        field("mq-city","City or ZIP for delivery",false,"text","postal-code")+
        '<div class="mq-field"><label for="mq-pref">Best way to reach you</label><select id="mq-pref"><option>Email</option><option>Phone call</option><option>Text</option></select></div>'+
        '<div class="mq-field full"><label for="mq-notes">Notes</label><textarea id="mq-notes" rows="3" placeholder="Sizes you need, delivery timing, how often you reorder, products not listed"></textarea></div>'+
        '<input class="mq-hp" type="text" id="mq-website" tabindex="-1" autocomplete="off" aria-hidden="true">'+
        '<p class="mq-error full" id="mq-err" hidden></p>'+
        '<div class="mq-field full"><button type="submit" class="mq-submit" id="mq-send">Request my quote</button></div>'+
        '<p class="mq-note full">No payment is taken here. We will reply with pricing, usually within one business day.</p>'+
      '</form></div>';
  }
  function field(id,label,req,type,ac){
    return '<div class="mq-field"><label for="'+id+'">'+label+(req?' <i>*</i>':'')+'</label><input id="'+id+'" type="'+type+'" autocomplete="'+ac+'"'+(req?' required':'')+'></div>';
  }
  
  function summaryText(f){
    var lines=Object.keys(list).map(function(k){var L=LINES[k];
      if(L.req)return "• "+list[k]+" case(s) x "+L.p.name+" (spec request): "+L.pack;
      return "• "+list[k]+" x "+(L.p.vendor||L.p.brandName)+" "+L.p.name+" ("+L.pack+")"+(k.indexOf(OTHER)>0?" [code "+L.sku+"]":" #"+L.sku)+(L.note?" ["+L.note+"]":"")});
    return "QUOTE REQUEST\n\nName: "+f.name+"\nBusiness: "+(f.biz||"-")+"\nEmail: "+f.mail+"\nPhone: "+f.phone+
      "\nCity/ZIP: "+(f.city||"-")+"\nPreferred contact: "+f.pref+"\n\nPRODUCTS\n"+lines.join("\n")+"\n\nNOTES\n"+(f.notes||"-");
  }
  
  function doneHTML(sent,text){
    var head='<div class="mq-panel-head"><h3 id="mq-ptitle">'+(sent?"Request sent":"One more step")+'</h3><button type="button" class="mq-x" data-close aria-label="Close">×</button></div>';
    if(sent){
      return head+'<div class="mq-panel-body"><div class="mq-done"><h4>Thank you</h4><p>Your quote request is in. We will reach out soon with pricing.</p><button type="button" class="mq-ghost" data-close>Back to catalog</button></div></div>';
    }
    var mail="mailto:"+BUSINESS_EMAIL+"?subject="+encodeURIComponent("Quote request")+"&body="+encodeURIComponent(text);
    return head+'<div class="mq-panel-body"><div class="mq-done"><p>Send this list to <strong style="user-select:all">'+esc(BUSINESS_EMAIL)+'</strong> and we will reply with pricing.</p>'+
      '<textarea class="mq-summary" id="mq-sum" readonly>'+esc(text)+'</textarea>'+
      '<div class="mq-row"><a class="mq-submit" style="width:auto;text-decoration:none" href="'+esc(mail)+'" target="_top">Open in my email</a>'+
      '<button type="button" class="mq-ghost" id="mq-copy">Copy list</button></div>'+
      '<p class="mq-note">If your email app doesn\'t open, copy the list and paste it into an email to us.</p></div></div>';
  }
  
  function readForm(){
    return {name:$("mq-name").value.trim(),biz:$("mq-biz").value.trim(),mail:$("mq-mail").value.trim(),phone:$("mq-phone").value.trim(),
      city:$("mq-city").value.trim(),pref:$("mq-pref").value,notes:$("mq-notes").value.trim()};
  }
  
  function submit(e){
    e.preventDefault();
    if($("mq-website").value)return;
    var f=readForm(), err=$("mq-err");
    var miss=[]; if(!f.name)miss.push("name"); if(!/^\S+@\S+\.\S+$/.test(f.mail))miss.push("a valid email"); if(f.phone.replace(/\D/g,"").length<7)miss.push("phone number");
    if(miss.length){err.textContent="Please add your "+miss.join(", ")+".";err.hidden=false;return}
    err.hidden=true;
    var text=summaryText(f);
    var btn=$("mq-send");
    var ok=function(){list={};save();REQS={};saveReqs();updateCount();openPanel(doneHTML(true))};
    var fail=function(){openPanel(doneHTML(false,text))};
    if(SHEET_URL){
      btn.disabled=true; btn.textContent="Sending…";
      var items=Object.keys(list).map(function(k){var L=LINES[k];
        if(L.req)return {qty:list[k],name:L.p.name+" (spec request)",size:L.pack,sku:"",note:"Match to spec"};
        return {qty:list[k],name:(L.p.vendor||L.p.brandName)+" "+L.p.name,size:L.pack,sku:k.indexOf(OTHER)>0?"":L.sku,note:L.note||(k.indexOf(OTHER)>0?"Help choosing size":"")}});
      fetch(SHEET_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},
        body:JSON.stringify({name:f.name,biz:f.biz,mail:f.mail,phone:f.phone,city:f.city,pref:f.pref,notes:f.notes,items:items,website:""})})
      .then(ok).catch(fail);
      return;
    }
    if(!WEB3FORMS_KEY){fail();return}
    btn.disabled=true; btn.textContent="Sending…";
    fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({access_key:WEB3FORMS_KEY,subject:"Quote request from "+(f.biz||f.name),from_name:"MCMS Website",
        replyto:f.mail,name:f.name,email:f.mail,phone:f.phone,message:text})})
    .then(function(r){return r.json()})
    .then(function(d){
      if(d&&d.success){list={};save();REQS={};saveReqs();updateCount();openPanel(doneHTML(true))}
      else throw new Error();
    })
    .catch(function(){openPanel(doneHTML(false,text))});
  }
  
  /* ---- Events ---- */
  root.addEventListener("click",function(e){
    var t=e.target.closest("button,a"); if(!t||!root.contains(t))return;
    if(t.dataset.req){closeSide();openReq(t.dataset.req);return}
    if(t.hasAttribute("data-openlist")){openPanel(listHTML());return}
    if(t.hasAttribute("data-reset")){state.brand="all";state.ind="all";state.cat="All";state.sub="All";state.q="";$("mq-q").value="";refresh();return}
    if(t.dataset.cat){state.cat=t.dataset.cat;state.sub="All";renderTabs();renderResults();if(t.classList.contains("mq-nl")&&!subsFor(state.cat).length)closeSide();return}
    if(t.dataset.sub){state.sub=t.dataset.sub;renderTabs();renderResults();if(t.classList.contains("mq-sl"))closeSide();return}
    if(t.hasAttribute("data-clear")){state.q="";$("mq-q").value="";renderResults();return}
    if(t.dataset.step){
      var inp=t.parentNode.querySelector("input"); inp.value=Math.max(1,(parseInt(inp.value,10)||1)+(+t.dataset.step));return}
    if(t.dataset.add){
      var p=BYID[t.dataset.add], box=t.closest(".mq-body,.mq-dcol");
      var q=box.querySelector(".mq-qty input"), sel=box.querySelector("[data-size]");
      var key=p.multi?sel.value:p.sku;
      list[key]=(list[key]||0)+Math.max(1,parseInt(q.value,10)||1); save(); updateCount(true);
      q.value=1; t.classList.add("added"); t.textContent="✓ In list ("+qtyInList(p)+")"; return}
    if(t.dataset.view){viewProduct(t.dataset.view);return}
    if(t.id==="mq-open"){openPanel(listHTML());return}
    if(t.hasAttribute("data-close")){closePanel();return}
    if(t.dataset.remove){if(REQS[t.dataset.remove]){delete REQS[t.dataset.remove];saveReqs()}delete list[t.dataset.remove];save();updateCount();openPanel(listHTML());return}
    if(t.dataset.lstep){var k=t.dataset.key;list[k]=Math.max(1,(list[k]||1)+(+t.dataset.lstep));save();
      t.parentNode.querySelector("input").value=list[k];return}
    if(t.id==="mq-copy"){
      var ta=$("mq-sum");
      var fallback=function(){ta.focus();ta.select();t.textContent="Selected. Press copy"};
      try{navigator.clipboard.writeText(ta.value).then(function(){t.textContent="Copied ✓"},fallback)}catch(err){fallback()}
    }
  });
  function refresh(){if(cats(state.brand).indexOf(state.cat)<0||countIn(state.brand,state.cat)===0)state.cat="All";if(state.sub!=="All"&&subsFor(state.cat).indexOf(state.sub)<0)state.sub="All";renderBrands();renderTabs();renderResults()}
  $("mq-brand").addEventListener("change",function(e){state.brand=e.target.value;refresh()});
  $("mq-ind").addEventListener("change",function(e){state.ind=e.target.value;refresh()});
  root.addEventListener("change",function(e){
    if(e.target.hasAttribute&&e.target.hasAttribute("data-size")){
      var v=e.target.value, card=e.target.closest(".mq-card,.mq-detail"), box=card&&card.querySelector(".mq-img");
      if(box&&v.indexOf(OTHER)<0){box.innerHTML=imgHTML(LINES[v].p,imgFor(v,LINES[v].p))}
      return;
    }
    var k=e.target.dataset&&e.target.dataset.lqty; if(!k)return;
    list[k]=Math.max(1,parseInt(e.target.value,10)||1); e.target.value=list[k]; save();
  });
  root.addEventListener("submit",function(e){if(e.target.id==="mq-form")submit(e);if(e.target.id==="mq-reqform"){e.preventDefault();submitReq(e.target)}});
  root.addEventListener("change",function(e){
    if(e.target.name!=="rq-kind")return;
    var v=e.target.value;
    root.querySelectorAll("#mq-reqform [data-show]").forEach(function(el){el.hidden=el.dataset.show.split("|").indexOf(v)<0});
  });
  $("mq-overlay").addEventListener("click",function(e){if(e.target.id==="mq-overlay")closePanel()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("mq-overlay").hidden)closePanel()});
  var timer; $("mq-q").addEventListener("input",function(e){clearTimeout(timer);timer=setTimeout(function(){state.q=e.target.value.trim();renderResults()},120)});
  
  $("mq-email-foot").textContent=BUSINESS_EMAIL;
  // Open a category from a link like /catalog#laundry or /catalog?cat=hand-care
  (function(){
    var where=[location.hash+" "+location.search];
    try{if(window.top!==window)where.push(window.top.location.hash+" "+window.top.location.search)}catch(e){}
    var txt=where.join(" ").toLowerCase();
    var slug=function(x){return x.toLowerCase().replace(/[^a-z0-9]+/g,"-")};
    if(/#(safety|ppe)/.test(txt))state.brand="pip";
    INDUSTRIES.forEach(function(x){if(x.match.test(txt))state.ind=x.name});
    BRANDS.forEach(function(b){if(txt.indexOf("#"+b.id)>-1||txt.indexOf("brand="+b.id)>-1)state.brand=b.id});
    cats("all").forEach(function(c){
      if(txt.indexOf("#"+slug(c))>-1||txt.indexOf("cat="+slug(c))>-1){
        state.cat=c;
        if(cats(state.brand).indexOf(c)<0){for(var j=0;j<BRANDS.length;j++){if(cats(BRANDS[j].id).indexOf(c)>-1){state.brand=BRANDS[j].id;break}}}
      }
    });
  })();
  renderBrands(); renderTabs(); renderResults(); updateCount();
  // Links like /store#can-liners or /store#paper-products open the questionnaire
  (function(){
    var txt=location.hash.toLowerCase();
    try{if(window.top!==window)txt+=" "+window.top.location.hash.toLowerCase()}catch(e){}
    if(/#(can-)?liners/.test(txt))openReq("liners");
    else if(/#paper/.test(txt))openReq("paper");
    else if(/#(aed|cardio|emergency)/.test(txt))openReq("aed");
  })();
  })();
})();
