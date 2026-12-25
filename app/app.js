/* WHO HOLDS THE SKY, a memento terrae. (c) 2026 Amelia Winger-Bearskin. All rights reserved. */
(function () {
  var head = document.head;
  [['preconnect', 'https://fonts.googleapis.com'], ['stylesheet', 'https://fonts.googleapis.com/css2?family=Tenor+Sans&family=Pontano+Sans:wght@400;600&display=swap'], ['stylesheet', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css']].forEach(function (l) {
    if (document.querySelector('link[href="' + l[1] + '"]')) return;
    var e = document.createElement('link'); e.rel = l[0]; e.href = l[1]; head.appendChild(e);
  });
  var st = document.createElement('style'); st.textContent = "\n#ww{--ink:#fff;--quiet:#9a9a9a;--line:#ffffff30;background:#000;color:var(--ink);font:16px/1.5 \"Pontano Sans\",system-ui,sans-serif;width:100%}\n#ww *{box-sizing:border-box;min-width:0}\n@media (prefers-reduced-motion:reduce){#ww *,#ww *::before,#ww *::after{animation:none!important;transition:none!important}}\n#ww .pad{padding:clamp(20px,4vw,40px)}\n#ww h1{font:400 clamp(28px,4.6vw,48px)/1.05 \"Tenor Sans\",serif;margin:0;color:var(--ink);text-transform:none;letter-spacing:.01em}\n#ww h2{font:400 22px/1.2 \"Tenor Sans\",serif;margin:0 0 12px;color:var(--ink);text-transform:none}\n#ww .sub{color:var(--quiet);margin:6px 0 0}\n#ww button,#ww .btn{font:600 12px \"Pontano Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#000;background:#fff;border:1px solid #fff;border-radius:0;padding:12px 20px;min-height:44px;cursor:pointer;transition:background .2s,color .2s}\n#ww button:not(:disabled):hover{background:#000;color:#fff}\n#ww button.ghost:not(:disabled):hover{background:#fff;color:#000}\n#ww button.ghost{background:transparent;color:#fff}\n#ww button:disabled{opacity:.35;cursor:default}\n#ww button:focus-visible,#ww input:focus-visible{outline:2px solid #fff;outline-offset:3px}\n#ww input{font:16px \"Pontano Sans\",sans-serif;background:#000;color:#fff;border:0;border-bottom:1px solid #fff;border-radius:0;padding:11px 2px;min-height:44px;width:min(320px,100%)}\n#ww .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}\n#ww .step{border-top:1px solid var(--line);padding-top:24px;margin-top:24px}\n#ww .chips{display:flex;flex-wrap:wrap;gap:8px}\n#ww .chip{background:transparent;color:#fff;border:1px solid #ffffff55;font-weight:400;letter-spacing:.1em}\n#ww .chip[aria-pressed=true]{background:#fff;color:#000}\n#ww .chip.placed{opacity:.4}\n#ww #ww-map{height:min(78vh,720px);background:#111;margin-top:16px}\n#ww .leaflet-tile-pane{filter:grayscale(1) contrast(1.15) brightness(.9)}\n#ww .leaflet-container{font:inherit;background:#111}\n#ww .leaflet-control-attribution{background:#000c;color:#aaa;font-size:11px}\n#ww .leaflet-control-attribution a{color:#ddd}\n#ww .wlabel{position:absolute;left:0;top:0;width:0;height:0;cursor:grab}\n#ww .wlabel .pin{position:absolute;left:-1px;top:-30px;width:1.5px;height:30px;background:#222}\n#ww .wlabel .pin::before{content:'';position:absolute;left:-9px;top:-18px;width:18px;height:18px;background:#fff;outline:1px solid #000;box-shadow:2px 3px 5px #0006}\n#ww .wlabel .pin::after{content:'';position:absolute;left:-3.5px;bottom:-4px;width:8px;height:8px;border-radius:50%;background:#c1121f;box-shadow:0 0 0 1.5px #fff}\n#ww .wlabel b{position:absolute;left:14px;top:-47px;white-space:nowrap;font:600 10px/1 \"Pontano Sans\",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#f4f1ea;background:#000;padding:4px 14px 4px 7px;clip-path:polygon(0 0,100% 0,86% 50%,100% 100%,0 100%)}\n#ww .obj{position:absolute;left:0;top:0;width:0;height:0;cursor:grab}\n#ww .obj::before{content:'';position:absolute;left:-1px;top:-30px;width:1.5px;height:30px;background:#222}\n#ww .obj::after{content:'';position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:#c1121f;box-shadow:0 0 0 1.5px #fff}\n#ww .obj .glow{position:absolute;left:0;top:-62px;width:150px;height:150px;transform:translate(-50%,-50%);border-radius:50%;background-size:cover;background-position:center;filter:blur(28px) saturate(1.6);opacity:0;transition:opacity 2.5s;pointer-events:none;mix-blend-mode:screen}\n#ww .obj button{position:absolute;left:-27px;top:-84px;width:54px;height:54px;padding:0;border:0;background:none;border-radius:0;opacity:0;transform:translateY(-10px);transition:opacity 1.2s,transform 1.2s;min-height:0}\n#ww .obj img{max-width:none!important;display:block;width:54px;height:54px;object-fit:cover;border:3px solid #fff;outline:1px solid #000;border-radius:0;box-shadow:3px 5px 9px #0008;background:#ddd}\n#ww .obj button:hover img,#ww .obj button:focus-visible img{outline:2px solid #c1121f}\n#ww .obj .tag{position:absolute;left:32px;top:-80px;font:600 10px/1 \"Pontano Sans\",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#f4f1ea;background:#000;padding:4px 14px 4px 7px;white-space:nowrap;opacity:0;transition:opacity 1.2s;clip-path:polygon(0 0,100% 0,86% 50%,100% 100%,0 100%)}\n#ww .obj.in .glow{opacity:.75}\n#ww .wlabel.wait{animation:wwpulse 1.4s ease-in-out infinite}\n@keyframes wwpulse{50%{opacity:.45}}\n#ww .obj.in button,#ww .obj.in .tag{opacity:1;transform:none}\n#ww .status{color:var(--quiet);margin:12px 0 0;min-height:1.5em}\n#ww .shade{position:fixed;inset:0;background:#000d;z-index:999;display:none}\n#ww .shade.on{display:block}\n#ww .card{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(720px,calc(100% - 32px));max-height:calc(100vh - 40px);overflow:auto;background:#000;border:1px solid #fff;padding:24px;z-index:1000;display:none}\n#ww .card.on{display:block}\n#ww .card img{width:100%;max-height:62vh;object-fit:contain;margin-bottom:14px;cursor:zoom-in}\n#ww .card .go{display:inline-block;margin-top:14px;background:#fff;color:#000;padding:12px 20px;border-radius:0;text-decoration:none;font:600 12px \"Pontano Sans\",sans-serif;letter-spacing:.14em;text-transform:uppercase}\n#ww .card h3{font:400 22px/1.2 \"Tenor Sans\",serif;margin:0 0 6px;color:#fff;text-transform:none}\n#ww .card p{margin:0 0 4px;color:var(--quiet)}\n#ww .card .lives{color:#fff;margin-top:10px}\n#ww .card .lives a{color:#fff}\n#ww .card .x{position:absolute;right:8px;top:8px;background:none;color:#fff;border:1px solid #fff6;padding:0;width:44px;height:44px}\n#ww [hidden]{display:none!important}\n#ww textarea{font:16px/1.5 \"Pontano Sans\",sans-serif;background:#000;color:#fff;border:1px solid #fff;border-radius:0;padding:12px 16px;width:min(620px,100%);min-height:96px;resize:vertical}\n#ww textarea:focus-visible{outline:2px solid #fff;outline-offset:3px}\n#ww .pc{container-type:inline-size;width:min(900px,100%);aspect-ratio:3/2;background:#fff;color:#000;display:grid;grid-template-columns:62.2% 37.8%;margin:22px 0;overflow:hidden;box-shadow:0 24px 60px #000c;font-family:\"Pontano Sans\",sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n#ww .pc-l{position:relative;overflow:hidden;background:#fff}\n#ww .pc-tiles{position:absolute;inset:0;filter:grayscale(1) contrast(2.2) brightness(1.1)}\n#ww .pc-tiles img{position:absolute;display:block;max-width:none}\n#ww .pc-wash{position:absolute;left:0;top:0;width:100%;height:100%;mix-blend-mode:multiply;-webkit-mask-image:linear-gradient(#000 0%,#000 22%,transparent 58%);mask-image:linear-gradient(#000 0%,#000 22%,transparent 58%);pointer-events:none}\n#ww .pc-svg{position:absolute;inset:0;width:100%;height:100%}\n#ww .pc-pin{position:absolute;width:0;height:0}\n#ww .pc-pin img{max-width:none!important;max-height:none!important;position:absolute;left:-3.3cqw;top:-6.6cqw;width:6.6cqw;height:6.6cqw;object-fit:cover;border:.3cqw solid #fff;outline:.12cqw solid #000;box-shadow:.3cqw .45cqw .6cqw #0006;background:#ddd}\n#ww .pc-pin b{position:absolute;left:3.6cqw;top:-6cqw;background:#000;color:#f4f1ea;font:600 .85cqw/1 \"Pontano Sans\",sans-serif;letter-spacing:.16em;padding:.35cqw 1.1cqw .35cqw .55cqw;white-space:nowrap;clip-path:polygon(0 0,100% 0,88% 50%,100% 100%,0 100%)}\n#ww .pc-r{padding:3.6cqw 3.2cqw 2.4cqw 3cqw;display:flex;flex-direction:column;border-left:.35cqw solid #000;min-width:0}\n#ww .pc-k{font:600 1cqw \"Pontano Sans\",sans-serif;letter-spacing:.42em;margin:0;color:#c1121f}\n#ww .pc-from{font:400 4.3cqw/1.02 \"Tenor Sans\",serif;margin:1.6cqw 0 .8cqw;color:#000;text-transform:none}\n#ww .pc-feel{font-size:1.1cqw;color:#444;margin:0;letter-spacing:.06em}\n#ww .pc-msg{margin:1.8cqw 0 1.6cqw;border:.15cqw solid #000;background:#f7f4ee;padding:1cqw 1.3cqw 1.2cqw;box-shadow:.4cqw .4cqw 0 #c1121f}\n#ww .pc-msg{display:block;cursor:text}\n#ww .pc-msg textarea.pc-note{display:block;width:100%;min-height:0;border:0;border-radius:0;padding:0;resize:none;outline:none;color:#000;box-shadow:none}\n#ww .pc-msg textarea.pc-note::placeholder{color:#c1121f;opacity:.8;font-style:italic}\n#ww .pc-msg:focus-within{outline:.25cqw solid #c1121f;outline-offset:.4cqw}\n#ww .pc-msg span{display:block;font:600 .8cqw \"Pontano Sans\",sans-serif;letter-spacing:.3em;color:#c1121f;margin-bottom:.5cqw}\n#ww .pc-note{margin:0;height:13.2cqw;font:400 2cqw/3.3cqw \"Pontano Sans\",sans-serif;color:#000;white-space:pre-wrap;overflow:hidden;background:repeating-linear-gradient(to bottom,transparent 0,transparent calc(3.3cqw - 1px),#00000030 calc(3.3cqw - 1px),#00000030 3.3cqw)}\n#ww .pc-idx{flex:1;overflow:hidden;min-height:0}\n#ww .pc-idx div{display:flex;gap:.9cqw;font-size:1cqw;line-height:1.5;white-space:nowrap}\n#ww .pc-idx b{width:7.6cqw;flex:none;font-size:.85cqw;letter-spacing:.16em;font-weight:600}\n#ww .pc-idx span{color:#555;overflow:hidden;text-overflow:ellipsis}\n#ww .pc-foot{border-top:.35cqw solid #c1121f;padding-top:.9cqw;display:flex;flex-wrap:wrap;gap:.3cqw 1.2cqw;white-space:nowrap;justify-content:space-between;font-size:.95cqw;letter-spacing:.12em}\n#ww .pc-foot b{font-weight:600}\n#ww .pc-credit{font-size:.72cqw;color:#777;margin:.6cqw 0 0;letter-spacing:.03em}\n#ww .mapwrap{position:relative}\n#ww .ov{position:absolute;right:16px;top:16px;z-index:1000;width:min(380px,calc(100% - 32px));background:#000000e6;border:1px solid #fff;padding:18px 20px}\n#ww .ov-k{font:600 10px \"Pontano Sans\",sans-serif;letter-spacing:.3em;color:#bbb;margin:0 0 10px}\n#ww .ov-t{font:400 20px/1.25 \"Tenor Sans\",serif;margin:0 0 8px;color:#fff}\n#ww .ov-s{color:#ccc;margin:0 0 14px;font-size:15px}\n#ww .ov .row button{min-height:40px;padding:10px 16px}\n#ww .fold{position:relative;overflow:hidden;transition:height .7s cubic-bezier(.65,0,.25,1);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}\n#ww .track{display:flex;width:100%;transition:transform .9s cubic-bezier(.65,0,.25,1);background-color:#000;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='520' height='360'%3E%3Cg fill='none' stroke='%23ffffff' stroke-opacity='.07' stroke-width='1'%3E%3Cpath d='M-20 60 C80 20 160 110 260 70 S440 30 540 80'/%3E%3Cpath d='M-20 110 C90 70 170 160 270 120 S450 80 540 130'/%3E%3Cpath d='M-20 170 C70 130 180 220 280 175 S430 140 540 190'/%3E%3Cpath d='M-20 230 C100 190 160 280 260 240 S460 200 540 250'/%3E%3Cpath d='M-20 290 C80 250 190 340 290 300 S440 260 540 310'/%3E%3Cpath d='M140 0 C150 90 110 180 150 360' stroke-dasharray='2 6'/%3E%3Cpath d='M380 0 C360 120 410 220 380 360' stroke-dasharray='2 6'/%3E%3C/g%3E%3C/svg%3E\");background-size:520px 360px;will-change:transform}\n#ww .panel{flex:0 0 100%;width:100%;position:relative;align-self:flex-start}\n#ww .panel.txt{min-height:min(72vh,640px);padding:clamp(24px,5vw,56px) clamp(20px,5vw,56px) 40px}\n#ww .panel::after{content:\"\";position:absolute;top:0;bottom:0;right:-1px;width:28px;pointer-events:none;background:linear-gradient(90deg,transparent,#ffffff10 45%,#ffffff40 50%,#00000080 52%,transparent);z-index:2}\n#ww .panel:last-child::after{display:none}\n#ww .panel .step{border-top:0;margin-top:28px;padding-top:0}\n#ww .panel #ww-map{margin-top:0}\n#ww .fnav{display:flex;align-items:center;gap:14px;padding:12px clamp(16px,4vw,40px);border-bottom:1px solid var(--line);background:#000}\n#ww .fnav button{min-height:40px;padding:10px 14px}\n#ww .fnav .prog{flex:1;display:flex;gap:4px}\n#ww .fnav .prog button{flex:1;background:transparent;color:var(--quiet);border:0;border-top:2px solid #ffffff30;padding:8px 2px 0;min-height:36px;font-size:10px;letter-spacing:.16em;text-align:left}\n#ww .fnav .prog button.done{color:#fff;border-top-color:#fff}\n#ww .fnav .prog button.on{color:#fff;border-top-color:#e0322b}\n#ww .fnav .prog button:disabled{opacity:.45}\n#ww .fnav .prog button:not(:disabled):hover{background:transparent;color:#fff}\n@media (max-width:560px){#ww .fnav .prog button span{display:none}#ww .fnav{gap:8px}}\n#ww .panel{height:var(--fh,640px);overflow:hidden}\n#ww .panel.txt{min-height:0;overflow-y:auto}\n#ww .panel #ww-map{height:var(--fh,640px)}\n#ww .panel.p4{padding-top:clamp(14px,3vh,32px);padding-bottom:12px}\n#ww .panel.p4 .step{margin-top:0}\n#ww .panel.p4 h2{margin-bottom:4px}\n#ww #ww-s4 .sub{margin:0 0 10px}\n#ww #ww-s4 .pcflip{width:min(100%,calc((var(--fh,640px) - 205px) * 1.5));margin:0 0 12px}\n@media (max-width:560px){#ww .panel.p4{padding-left:12px;padding-right:12px}}\n#ww .obj.me .tag{background:#c1121f}\n#ww .pc-pin.me b{background:#c1121f}\n#ww .card #ww-another{margin-top:10px;width:100%}\n#ww .ex-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px 32px;margin:18px 0 20px}\n#ww .ex .exname{font:400 19px/1.25 \"Tenor Sans\",serif;color:#fff;text-decoration:none;border-bottom:1px solid #ffffff80}\n#ww .ex .exname:hover{border-bottom-color:#fff}\n#ww .ex ul{list-style:none;padding:0;margin:10px 0 0;font-size:14px;line-height:1.4}\n#ww .ex li{margin:0 0 6px}\n#ww .ex li a{color:var(--quiet);text-decoration:none}\n#ww .ex li a:hover{color:#fff}\n#ww .ex-also{color:var(--quiet);font-size:13px;margin:0 0 18px}\n#ww .ex-also a{color:var(--quiet)}\n#ww .intro{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(20px,4vw,56px);align-items:start}\n#ww .lede{margin:0 0 12px;max-width:52ch;color:#ddd;font-size:17px;line-height:1.55}\n#ww .lede em{color:#fff}\n#ww .how{margin:14px 0 0;padding:0;list-style:none;counter-reset:h;max-width:62ch}\n#ww .how li{counter-increment:h;position:relative;padding:0 0 8px 30px;color:var(--quiet);font-size:14px;line-height:1.45}\n#ww .how li::before{content:counter(h);position:absolute;left:0;top:0;width:20px;height:20px;border:1px solid #fff;color:#fff;font:600 11px/18px \"Pontano Sans\",sans-serif;text-align:center}\n#ww .how b{color:#fff;font-weight:600}\n#ww .intro .step{margin-top:20px}\n#ww .intro-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:end}\n#ww .intro-f figure{margin:0}\n#ww .intro-f figure{display:flex;flex-direction:column;justify-content:flex-end}\n#ww .intro-f a{display:block}\n#ww .intro-f img{display:block;width:100%;height:auto;max-height:clamp(180px,42vh,420px);object-fit:contain;object-position:bottom}\n\n#ww .intro-f figcaption{font-size:11px;line-height:1.35;color:var(--quiet);margin-top:5px}\n#ww .meaning{font:italic 400 17px/1.4 \"Tenor Sans\",serif;color:#f4f1ea;margin:2px 0 8px}\n#ww .pc-idx span i{color:#222;font-style:italic}\n@media (max-width:760px){#ww .intro{grid-template-columns:1fr}#ww .intro-f{display:none}#ww .lede{font-size:14px}}\n#ww #ww-s4:not([hidden]){display:grid;grid-template-columns:auto minmax(200px,280px);column-gap:28px;align-content:start;justify-content:start}\n#ww #ww-s4 > *{grid-column:2}\n#ww #ww-s4 > .pcflip{grid-column:1;grid-row:1 / span 6;width:min(calc(100vw - 470px),calc((var(--fh,640px) - 72px) * 1.5));margin:0}\n#ww #ww-s4 > h2{margin-top:4px}\n#ww #ww-s4 .row{flex-direction:column;align-items:stretch;margin-top:14px}\n@media (max-width:760px){#ww #ww-s4:not([hidden]){display:block}#ww #ww-s4 > .pcflip{width:100%;margin:0 0 12px}#ww #ww-s4 .row{flex-direction:row;margin-top:0}}\n#ww.full{position:fixed;inset:0;z-index:99990;overflow:hidden;height:100%}\nhtml.ww-lock,html.ww-lock body{overflow:hidden!important}\n#ww.full > .pad{padding-top:clamp(14px,2.4vh,28px);padding-bottom:clamp(12px,2vh,22px);position:relative}\n#ww .home{position:absolute;right:clamp(20px,4vw,40px);top:clamp(16px,2.6vh,30px);color:var(--quiet);font-size:12px;letter-spacing:.14em;text-transform:uppercase;text-decoration:none}\n#ww .home:hover{color:#fff}\n#ww .card.about h3{font:400 26px/1.15 \"Tenor Sans\",serif;margin:0 30px 12px 0}\n#ww .card.about h4{font:600 11px \"Pontano Sans\",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#fff;margin:20px 0 6px}\n#ww .card.about p,#ww .card.about li{font-size:14px;line-height:1.55;color:#ccc}\n#ww .card.about ul{margin:0;padding-left:18px}\n#ww .card.about .apis li{margin:0 0 5px}\n#ww .card.about a{color:#fff}\n#ww .ex-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:start}\n#ww .p5 .ex-grid{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}\n#ww .ex-also{display:none}\n#ww .ex-thanks{border-left:1px solid var(--line);padding-left:clamp(18px,3vw,40px)}\n#ww .ex-thanks h3{font:400 22px/1.2 \"Tenor Sans\",serif;margin:0 0 6px;color:#fff}\n#ww .ex-thanks > p{color:var(--quiet);font-size:13px;margin:0 0 12px}\n#ww .thanks{list-style:none;margin:0;padding:0}\n#ww .thanks li{font-size:12.5px;line-height:1.4;color:var(--quiet);padding:5px 0;border-top:1px solid #ffffff14}\n#ww .thanks .tn{color:#fff;text-decoration:none;font-weight:600}\n#ww .thanks .tn:hover{text-decoration:underline}\n#ww .thanks .ta{color:#c1121f;text-decoration:none;font-size:10px;letter-spacing:.14em;white-space:nowrap}\n#ww .thanks .ta:hover{color:#fff}\n@media (max-width:860px){#ww .ex-wrap{grid-template-columns:1fr}#ww .ex-thanks{border-left:0;padding-left:0;border-top:1px solid var(--line);padding-top:16px}}\n#ww .ww-load{display:flex;align-items:center;gap:16px;margin-top:18px;color:#fff;font-size:16px}\n#ww .ww-load[hidden],#ww .rip[hidden]{display:none}\n#ww .rip{position:relative;width:46px;height:46px;flex:none;display:block}\n#ww .rip i{position:absolute;inset:0;border:1px solid #fff;border-radius:50%;opacity:0;animation:wwrip 2.4s ease-out infinite}\n#ww .rip i:nth-child(2){animation-delay:.8s}\n#ww .rip i:nth-child(3){animation-delay:1.6s}\n#ww .rip b{position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#c1121f}\n#ww .rip.sm{width:30px;height:30px;float:right;margin:0 0 6px 12px}\n@keyframes wwrip{0%{transform:scale(.15);opacity:.95}100%{transform:scale(1);opacity:0}}\n@media (prefers-reduced-motion:reduce){#ww .rip i{opacity:.45}#ww .rip i:nth-child(1){transform:scale(.4)}#ww .rip i:nth-child(2){transform:scale(.7)}}\n#ww .s1busy button{opacity:.35;pointer-events:none}\n#ww .card.is-sound #ww-cimglink{float:left;width:88px;margin:4px 16px 6px 0}\n#ww .card.is-sound #ww-cimg{width:88px;height:88px;max-height:none;margin:0;cursor:default}\n#ww .card.is-sound #ww-caudio{clear:both;border:1px solid #fff;background:#111;padding:16px 18px;margin:16px 0 4px}\n#ww .card.is-sound #ww-caudio audio{display:block;width:100%;height:54px;margin:6px 0 12px!important}\n#ww .card .listen{font:600 11px \"Pontano Sans\",sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#fff;margin:0}\n#ww .card.is-sound #ww-caudio p:last-child{font-size:14px;line-height:1.5;color:#ccc;margin:0}\n#ww .p5 .thanks > li a{display:block;color:#fff;text-decoration:none;font:400 16px/1.3 \"Tenor Sans\",serif;margin-bottom:2px}\n#ww .p5 .thanks > li a:hover{text-decoration:underline}\n#ww .p5 .thanks > li span{display:block}\n#ww .p5 .thanks{columns:3 260px;column-gap:clamp(28px,4vw,56px);margin:18px 0 22px;list-style:none;padding:0}\n#ww .p5 .thanks > li{break-inside:avoid;font-size:13px;line-height:1.4;color:var(--quiet);padding:10px 0;border-top:1px solid #ffffff1f}\n#ww .p5 .thanks > li.mine{border-left-color:#c1121f}\n#ww .p5 .thanks .tn{color:#fff;text-decoration:none;font-weight:600}\n#ww .p5 .thanks .tn:hover{text-decoration:underline}\n#ww .p5 .thanks .ta{color:#bbb;text-decoration:none;font-size:10px;letter-spacing:.14em;white-space:nowrap}\n#ww .p5 .thanks .ta:hover{color:#fff}\n#ww .p5 .yours{list-style:none;margin:4px 0 0;padding:0}\n#ww .p5 .yours li{font-size:12px;line-height:1.35;margin:2px 0}\n#ww .p5 .yours b{color:#c1121f;font-weight:600;letter-spacing:.06em;font-size:10.5px;text-transform:uppercase}\n#ww .p5 .yours a{color:#ddd;text-decoration:none}\n#ww .p5 .yours a:hover{color:#fff;text-decoration:underline}\n#ww .qas{display:grid;gap:12px;max-width:56ch}\n#ww .qa p{margin:0;color:#ddd;font-size:15px;line-height:1.5}\n#ww .qa .qk{font:600 11px \"Pontano Sans\",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#c1121f;margin-bottom:3px}\n@media (max-width:760px){#ww .qa p{font-size:14px}#ww .qas{gap:9px}}\n#ww .intro .lede{color:#eee;font-size:17px;line-height:1.55;margin:0 0 14px}\n#ww .flow{margin:20px 0 0;color:#fff;font:600 11px/2 \"Pontano Sans\",sans-serif;letter-spacing:.16em;text-transform:uppercase}\n#ww .flow span{color:var(--quiet);margin:0 6px}\n@media (max-width:760px){#ww .intro .lede{font-size:15px}}\n#ww .wlabel b em,#ww .obj .tag em{display:block;font:italic 400 11px/1.25 \"Tenor Sans\",serif;letter-spacing:0;text-transform:none;color:#f4f1ea;opacity:.85;margin-top:3px}\n#ww .moved .wlabel b::before,#ww .moved .obj .tag::before{content:\"\\25CF  \";color:#ff5a5f}\n#ww .wlabel.nudge .pin{animation:wwnudge 1s ease-in-out 4;transform-origin:50% 100%}\n#ww .wlabel.nudge::after{content:attr(data-tip);position:absolute;left:14px;top:-86px;white-space:nowrap;background:#f4f1ea;color:#000;font:400 13px \"Pontano Sans\",sans-serif;padding:6px 10px;box-shadow:0 4px 14px #0008}\n@keyframes wwnudge{0%,100%{transform:rotate(0)}25%{transform:rotate(-9deg)}75%{transform:rotate(9deg)}}\n#ww .spot{position:absolute;left:50%;top:50%;z-index:1001;display:flex;flex-direction:column;gap:10px;width:min(460px,calc(100% - 40px));background:#000000ee;border:1px solid #fff;padding:14px;opacity:0;transform:translate(-50%,-46%) scale(.94);transition:opacity .6s,transform .6s;pointer-events:none;box-shadow:0 20px 60px #000c}\n#ww .spot.on{opacity:1;transform:translate(-50%,-50%)}\n#ww .spot.fly{opacity:0;transform:translate(calc(-50% + var(--tx,0px)),calc(-50% + var(--ty,0px))) scale(.06);transition:transform .85s cubic-bezier(.55,0,.8,.2),opacity .85s ease-in}\n#ww .spot img{width:100%;height:min(46vh,400px);object-fit:contain;flex:none;background:#111}\n#ww .spot-w{font:600 12px \"Pontano Sans\",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#fff;margin:0}\n#ww .spot-m{font:italic 400 22px/1.2 \"Tenor Sans\",serif;color:#f4f1ea;margin:4px 0 8px}\n#ww .spot-t{font-size:12px;line-height:1.35;color:#aaa;margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n#ww .closing{font:400 clamp(22px,2.6vw,30px)/1.2 \"Tenor Sans\",serif;color:#fff;margin:0 0 18px}\n#ww #ww-city{border:1px solid #fff;padding:11px 14px;background:#0c0c0c;width:min(340px,100%)}\n#ww .yo{margin-top:8px;border-top:1px solid var(--line);padding-top:10px}\n#ww .yo-h{font:600 11px \"Pontano Sans\",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#fff;margin:0 0 8px}\n#ww .yo ul{list-style:none;margin:0;padding:0}\n#ww .yo .yo-i{display:flex;gap:10px;align-items:center;width:100%;background:transparent;border:0;border-bottom:1px solid #ffffff14;padding:3px 0;min-height:0;text-align:left;text-transform:none;letter-spacing:0;color:#ddd;cursor:pointer}\n#ww .yo .yo-i:hover{background:#ffffff0d;color:#fff}\n#ww .yo img{width:30px;height:30px;object-fit:cover;flex:none;background:#111}\n#ww .yo span{display:flex;flex-direction:column;min-width:0;font:400 12px/1.3 \"Pontano Sans\",sans-serif}\n#ww .yo span b{font-weight:600;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#fff}\n#ww .yo span i{font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#ww .yo span small{font-size:11px;color:var(--quiet);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#ww .pcflip{perspective:2400px;position:relative}\n#ww .pcin{position:relative;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.45,.1,.2,1)}\n#ww .pcflip.flipped .pcin{transform:rotateY(180deg)}\n#ww .pcin > .pc{width:100%!important;margin:0!important;-webkit-backface-visibility:hidden;backface-visibility:hidden}\n#ww .pcin > .pcb{position:absolute;inset:0;transform:rotateY(180deg)}\n#ww .pcb{display:grid;grid-template-columns:57% 43%;background:#fbf8f2}\n#ww .pcb-l{padding:3.4cqw 2.6cqw 2.4cqw 3.4cqw;display:flex;flex-direction:column;min-width:0}\n#ww .pcb-k{font:600 1cqw \"Pontano Sans\",sans-serif;letter-spacing:.42em;color:#c1121f;margin:0}\n#ww .pcb-h{font:400 3.1cqw/1.1 \"Tenor Sans\",serif;margin:.8cqw 0 2.2cqw;color:#000;text-transform:none;letter-spacing:0}\n#ww .pcb-g{display:grid;grid-template-columns:repeat(4,11cqw);gap:3.4cqw 1.3cqw}\n#ww .pcb-s{display:block;width:11cqw;text-decoration:none;color:#000;cursor:pointer;background:none;border:0;padding:0;min-height:0;text-align:left;text-transform:none;letter-spacing:0}\n#ww .pcb-st{display:block;width:11cqw;height:11cqw;padding:1cqw;box-sizing:border-box;background:radial-gradient(circle,#fbf8f2 .34cqw,transparent .37cqw) -.55cqw -.55cqw/1.1cqw 1.1cqw,#fff;filter:drop-shadow(.15cqw .25cqw .25cqw #0004)}\n#ww .pcb-st img{display:block;width:100%;height:100%;object-fit:cover;max-width:none!important}\n#ww .pcb-s b{display:block;font:600 .8cqw \"Pontano Sans\",sans-serif;letter-spacing:.2em;margin-top:.7cqw}\n#ww .pcb-s i{display:block;font:400 .85cqw/1.3 \"Pontano Sans\",sans-serif;font-style:normal;color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#ww .pcb-s small{display:block;font-size:.72cqw;color:#777;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#ww .pcb-end{margin-top:auto;font:400 1.5cqw/1.3 \"Tenor Sans\",serif;color:#000}\n#ww .pcb-r{position:relative;border-left:.18cqw solid #000;margin:3cqw 0;padding:0 3.2cqw 0 3cqw;display:flex;flex-direction:column;min-width:0}\n#ww .pcb-stamp{position:absolute;right:3.2cqw;top:0;width:13.2cqw;height:15.4cqw;padding:1.1cqw;box-sizing:border-box;background:radial-gradient(circle,#fbf8f2 .38cqw,transparent .41cqw) -.55cqw -.55cqw/1.1cqw 1.1cqw,#fff;filter:drop-shadow(.15cqw .3cqw .3cqw #0005);transform:rotate(2deg)}\n#ww .pcb-stamp img{display:block;width:100%;height:calc(100% - 2.2cqw);object-fit:cover;max-width:none!important}\n#ww .pcb-stamp span{display:block;font:600 .75cqw \"Pontano Sans\",sans-serif;letter-spacing:.2em;text-align:center;margin-top:.6cqw;color:#000}\n#ww .pcb-pm{position:absolute;right:12.5cqw;top:9.5cqw;width:13cqw;height:13cqw;opacity:.78;transform:rotate(-12deg);pointer-events:none}\n#ww .pcb-wave{position:absolute;right:22.5cqw;top:12cqw;width:10cqw;height:5cqw;opacity:.7;pointer-events:none}\n#ww .pcb-to{margin-top:23cqw}\n#ww .pcb-to p{font:600 .85cqw \"Pontano Sans\",sans-serif;letter-spacing:.3em;margin:0 0 .6cqw;color:#000}\n#ww .pcb-to div{height:3.4cqw;border-bottom:.12cqw solid #000}\n#ww .pcb-foot{margin-top:auto;border-top:.35cqw solid #c1121f;padding-top:.9cqw;font-size:.95cqw;letter-spacing:.12em;color:#000;line-height:1.5}\n#ww .pcb-foot b{font-weight:600}\n#ww .pc{position:relative}\n#ww #ww-pc{grid-template-columns:100%}\n#ww .pc-cap{position:absolute;left:3cqw;bottom:3cqw;background:#fff;padding:1.4cqw 2.2cqw 1.3cqw;box-shadow:.35cqw .45cqw 0 #000;z-index:4;max-width:42cqw}\n#ww .pc-cap p{font:600 .9cqw \"Pontano Sans\",sans-serif;letter-spacing:.42em;color:#c1121f;margin:0}\n#ww .pc-cap h4{font:400 4.6cqw/1 \"Tenor Sans\",serif;margin:.7cqw 0 .5cqw;color:#000;text-transform:none;letter-spacing:0}\n#ww .pc-cap span{font:400 1cqw \"Pontano Sans\",sans-serif;color:#444;letter-spacing:.08em}\n#ww .pcb .pc-r{border-left:0;padding:3.2cqw 3cqw 2.4cqw 3.4cqw}\n#ww .pc-idx .ix{align-items:center;gap:1cqw;margin-bottom:.55cqw;cursor:pointer}\n#ww .pc-idx .ix img{width:2.9cqw;height:2.9cqw;object-fit:cover;flex:none;border:.1cqw solid #000;max-width:none!important}\n#ww .pc-idx .ixt{display:flex;flex-direction:column;min-width:0;flex:1;color:#000}\n#ww .pc-idx .l1,#ww .pc-idx .l2{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35}\n#ww .pc-idx .l1 b{display:inline-block;width:7.6cqw;color:#000}\n#ww .pc-idx .l2{font-size:.85cqw;color:#666}\n#ww .deco{position:absolute;inset:0;pointer-events:none;z-index:5;overflow:hidden}\n#ww .deco > *{position:absolute}\n#ww .tape{width:12cqw;height:3.3cqw;background:repeating-linear-gradient(90deg,#fff0 0 .9cqw,#ffffff30 .9cqw 1cqw),linear-gradient(#f3f1ecb8,#e9e6dfa8);box-shadow:0 .1cqw .3cqw #0002;clip-path:polygon(0 8%,3% 0,6% 10%,9% 0,12% 8%,88% 6%,91% 0,94% 9%,97% 0,100% 7%,100% 92%,97% 100%,94% 91%,91% 100%,88% 93%,12% 94%,9% 100%,6% 91%,3% 100%,0 93%);display:flex;align-items:center;justify-content:center;font:600 .62cqw \"Pontano Sans\",sans-serif;letter-spacing:.32em;color:#0007;white-space:nowrap;overflow:hidden}\n#ww .tape.clear{background:repeating-linear-gradient(90deg,#fff0 0 1.4cqw,#fff4 1.4cqw 1.5cqw),linear-gradient(#ffffff70,#ffffff50);box-shadow:0 0 0 .05cqw #0001,0 .15cqw .3cqw #0001}\n#ww .tape.ink{background:repeating-linear-gradient(-45deg,#111 0 .45cqw,#2a2a2a .45cqw .9cqw);color:#fffc;opacity:.92}\n#ww .stk{filter:drop-shadow(.12cqw .25cqw .3cqw #0005)}\n#ww .stk svg{display:block;width:100%;height:100%;overflow:visible}\n#ww .mem{container-type:inline-size;position:relative;width:100%;aspect-ratio:4/5;background:#1f4d2b;overflow:hidden;box-shadow:0 24px 60px #000c;font-family:\"Pontano Sans\",sans-serif;color:#111}\n#ww .mem-bg{position:absolute;inset:0;width:100%;height:100%;display:block}\n#ww .mem-card{position:absolute;left:7.5cqw;right:7.5cqw;top:7cqw;bottom:7cqw;background:#fff;padding:4.4cqw 4.6cqw 3.4cqw;display:flex;flex-direction:column;align-items:center;text-align:center;box-shadow:0 1cqw 3cqw #0007}\n#ww .mem-k{font:400 2.2cqw \"Tenor Sans\",serif;letter-spacing:.06em;margin:0;color:#000}\n#ww .mem-place{position:relative;font:400 7.6cqw/1.05 \"Tenor Sans\",serif;margin:1.8cqw 0 1.2cqw;padding:.8cqw 4.5cqw 1.2cqw;color:#000;text-transform:none;letter-spacing:0;white-space:nowrap;max-width:100%}\n#ww .mem-oval{position:absolute;left:-1cqw;top:-.6cqw;width:calc(100% + 2cqw);height:calc(100% + 1.2cqw);overflow:visible;pointer-events:none}\n#ww .mem-date{font-size:1.55cqw;color:#2e7d4f;margin:0 0 2.6cqw;letter-spacing:.04em}\n#ww .mem-mid{display:grid;grid-template-columns:1.35fr 1fr;gap:2.4cqw;width:100%;align-items:stretch}\n#ww .mem-map{position:relative;overflow:hidden;aspect-ratio:3/2;container-type:inline-size;outline:.25cqw solid #111;outline-offset:.6cqw;background:#fff}\n#ww .mem .mem-msg{margin:.6cqw 0 0;display:flex;flex-direction:column;text-align:left;box-shadow:.45cqw .45cqw 0 #7b1fa2;padding:1.2cqw 1.4cqw}\n#ww .mem .mem-msg span{font-size:1.1cqw}\n#ww .mem .mem-msg textarea.pc-note{flex:1;height:auto;font-size:2cqw;line-height:3.3cqw}\n#ww .mem-idx{width:100%;margin-top:3.4cqw;text-align:left;flex:none}\n#ww .mem-idx .ix{font-size:1.55cqw;gap:1.4cqw;margin-bottom:.8cqw}\n#ww .mem-idx .ix img{width:4cqw;height:4cqw}\n#ww .mem-idx .l1 b{width:10cqw;font-size:1.2cqw;letter-spacing:.16em}\n#ww .mem-idx .l1 span i{color:#222}\n#ww .mem-idx .l2{font-size:1.3cqw;color:#2e7d4f}\n#ww .mem-end{font:400 2.3cqw/1.25 \"Tenor Sans\",serif;margin:auto 0 1cqw;color:#000}\n#ww .mem-url{font-size:1.3cqw;letter-spacing:.14em;margin:0;color:#111}\n#ww .mem-url b{font-weight:600}\n#ww .mem .mem-credit{font-size:.95cqw;color:#2e7d4f;margin:.9cqw 0 0;line-height:1.4;letter-spacing:.02em}\n@media (max-width:760px){#ww #ww-s4 > .pcflip{width:100%}}\n#ww .mem.van{aspect-ratio:9/16;background:#120d08;color:#f3ead8}\n#ww .van-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none!important;display:block}\n#ww .van-top{position:absolute;left:0;right:0;top:0;padding:8cqw 7cqw 12cqw;text-align:center;background:linear-gradient(#0d0906f2 0%,#0d0906c8 55%,#0d090600 100%)}\n#ww .van-k{font:600 2.3cqw \"Pontano Sans\",sans-serif;letter-spacing:.34em;color:#c9a55a;margin:0;text-transform:uppercase}\n#ww .van-k span{letter-spacing:.34em}\n#ww .van-title{font:400 8.6cqw/1.08 \"Tenor Sans\",serif;margin:3.4cqw 0 2.4cqw;color:#f6eedd;text-transform:none;letter-spacing:0;text-shadow:0 .4cqw 2cqw #000a}\n#ww .van-rare{display:inline-block;font:600 1.9cqw \"Pontano Sans\",sans-serif;letter-spacing:.22em;color:#120d08;background:#c9a55a;padding:1cqw 2.4cqw;margin:0}\n#ww .van-read{font:400 3.3cqw/1.45 \"Pontano Sans\",sans-serif;font-style:normal;margin:0 auto 4cqw;max-width:80cqw;color:#efe4cf;text-align:center;text-shadow:0 .3cqw 1.5cqw #000c}\n#ww .van-wall{position:absolute;left:5cqw;right:5cqw;top:46cqw;height:36cqw}\n#ww .van-wall button{all:unset;position:absolute;cursor:pointer;box-sizing:border-box;padding:1.1cqw;background:linear-gradient(135deg,#6b4a1c,#d9b765 30%,#8a6526 55%,#e6c77a 75%,#6b4a1c);box-shadow:.6cqw 1.2cqw 1.6cqw #000c,inset 0 0 0 .25cqw #3a2709}\n#ww .van-wall button::before{content:\"\";position:absolute;left:50%;top:-3.2cqw;width:.25cqw;height:3.4cqw;background:#8a6526;transform:translateX(-50%)}\n#ww .van-wall img{display:block;width:100%;height:100%;object-fit:cover;max-width:none!important;border:.5cqw solid #1a120a;box-sizing:border-box}\n#ww .van-wall span{position:absolute;left:50%;bottom:-3cqw;transform:translateX(-50%);font:600 1.3cqw \"Pontano Sans\",sans-serif;letter-spacing:.16em;color:#c9a55a;white-space:nowrap;text-transform:uppercase;text-shadow:0 .2cqw .6cqw #000}\n#ww .van-bot{position:absolute;left:0;right:0;bottom:0;padding:16cqw 7cqw 6cqw;background:linear-gradient(#0d090600 0%,#0d0906d0 26%,#0d0906f5 100%)}\n#ww .van-h{font:600 2cqw \"Pontano Sans\",sans-serif;letter-spacing:.34em;color:#c9a55a;margin:0 0 2cqw;text-align:center}\n#ww .van-sym{list-style:none;margin:0 0 3cqw;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:2cqw 4cqw}\n#ww .van-sym li{font:400 2.5cqw/1.35 \"Pontano Sans\",sans-serif;color:#d9ccb4}\n#ww .van-sym b{display:block;font:400 3cqw/1.2 \"Tenor Sans\",serif;color:#f6eedd}\n#ww .van-sym b::first-letter{text-transform:uppercase}\n#ww .van-th{display:flex;justify-content:center;gap:1.6cqw;margin:0 0 3.4cqw}\n#ww .van-th button{all:unset;cursor:pointer;width:9.6cqw;text-align:center}\n#ww .van-th img{display:block;width:9.6cqw;height:9.6cqw;object-fit:cover;border:.5cqw solid #c9a55a;box-sizing:border-box;max-width:none!important}\n#ww .van-th span{display:block;font:600 1.5cqw \"Pontano Sans\",sans-serif;letter-spacing:.14em;color:#c9a55a;margin-top:.8cqw;text-transform:uppercase}\n#ww .van-msg{position:relative;display:flex;align-items:flex-end;gap:1.6cqw;margin:0 0 3.4cqw;padding:0 0 .6cqw;border-bottom:.3cqw solid #c9a55a;border-radius:.4cqw .4cqw 0 0;transition:box-shadow .3s,background .3s}\n#ww .van-x{font:400 4.4cqw/1 \"Tenor Sans\",serif;color:#c9a55a;padding-bottom:1cqw}\n#ww .van-pen{all:unset;cursor:pointer;width:7cqw;height:7cqw;flex:none;margin-bottom:.4cqw;animation:penbob 2.4s ease-in-out infinite}\n#ww .van-pen svg,#ww .pen-btn svg{display:block;width:100%;height:100%}\n#ww .pen-btn{display:flex;align-items:center;justify-content:center;gap:10px}\n#ww .pen-btn svg{width:20px;height:20px}\n@keyframes penbob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-.8cqw) rotate(-8deg)}}\n@keyframes sigglow{0%,100%{box-shadow:0 0 0 0 #c9a55a00;background:#c9a55a00}50%{box-shadow:0 0 3cqw .6cqw #c9a55a66;background:#c9a55a1f}}\n#ww .van-msg.glow{animation:sigglow 1.3s ease-in-out infinite}\n#ww.penmode .tab-tag{cursor:text}\n#ww .mem.exporting .van-pen{display:none}\n#ww .mem.van textarea.pc-note{display:block;flex:1;width:auto;background:transparent;border:0;color:#f6eedd;font:400 5.4cqw/1.25 \"Special Elite\",\"Tenor Sans\",cursive;text-align:left;padding:1cqw 0 .2cqw;overflow:hidden;resize:none;height:auto;min-height:0;box-shadow:none;outline:none;background-image:none}\n#ww .mem.van textarea.pc-note::placeholder{color:#c9a55a;opacity:.9;font-size:4.6cqw}\n#ww .van-url{font-size:2.1cqw;letter-spacing:.24em;margin:0;text-align:center;color:#f3ead8}\n#ww .van-url b{font-weight:600}\n#ww .van-credit{font-size:1.45cqw;color:#b8a88c;margin:1.6cqw 0 0;text-align:center;line-height:1.45}\n@media (max-width:760px){\n#ww .home{display:none}\n#ww .ov{top:auto;bottom:10px;left:10px;right:10px;width:auto;padding:12px 14px}\n#ww .ov-k{font-size:9px;margin:0 0 6px}\n#ww .ov-t{font-size:16px;margin:0 0 4px}\n#ww .ov-s{font-size:13px;margin:0 0 10px;line-height:1.35}\n#ww .spot{width:calc(100% - 20px);padding:10px;gap:8px}\n#ww .spot img{height:min(38vh,320px)}\n#ww .spot-m{font-size:17px;margin:2px 0 4px}\n#ww .spot-t{-webkit-line-clamp:2}\n}\n@media (max-width:760px){\n#ww .panel.txt.p4{padding:10px 10px 8px}\n#ww #ww-s4:not([hidden]){display:flex!important;flex-direction:column;align-items:center;gap:8px}\n#ww #ww-s4 > h2,#ww #ww-s4 > .sub{display:none}\n#ww #ww-s4 > .pcflip{width:100%!important;margin:0!important}\n#ww #ww-s4 > .row{display:grid!important;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;margin:0!important}\n#ww #ww-s4 > .row button{min-height:36px;padding:6px 4px;font-size:10.5px;letter-spacing:.08em}\n#ww #ww-s4 > .row .pen-btn svg{width:15px;height:15px}\n#ww #ww-pcstatus{font-size:12px;margin:0;text-align:center}\n#ww .keephint{font-size:12px;margin:0;text-align:center;max-width:none}\n}\n#ww .mem.tab{aspect-ratio:3/2;background:#e9e6df;color:#1c1c1c}\n#ww .tab-map{position:absolute;inset:0;width:100%;height:100%;container-type:inline-size;background:#ecebe6}\n#ww .tab-map .pc-tiles{filter:grayscale(1) contrast(1.25) brightness(1.08);opacity:.85}\n#ww .tab-map .pc-svg,#ww .tab-map .pc-pin,#ww .tab-map .pc-wash{display:none}\n#ww .tab-map::after{content:\"\";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,transparent 62%,#00000026 100%)}\n#ww .tab-thread{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}\n#ww .tab-objs{position:absolute;inset:0;z-index:3;pointer-events:none}\n#ww .tab-objs button{all:unset;position:absolute;width:11.4cqw;cursor:pointer;pointer-events:auto;box-sizing:border-box;background:#eee3c8;background-image:radial-gradient(ellipse at 80% 15%,#c9a86a33,transparent 45%),radial-gradient(ellipse at 15% 90%,#a07d4529,transparent 50%),radial-gradient(ellipse at 50% 50%,transparent 55%,#8a6a3a26 100%);box-shadow:.2cqw .45cqw .9cqw #0005,inset 0 0 0 .08cqw #b49a6a66;padding-bottom:1.3cqw}\n#ww .tab-objs button::after{content:\"\";position:absolute;left:50%;bottom:.45cqw;width:.75cqw;height:.75cqw;margin-left:-.375cqw;border-radius:50%;background:#2d2d2d;box-shadow:inset 0 .1cqw .15cqw #000}\n#ww .tab-fr{display:block;position:relative;padding:.9cqw .9cqw .3cqw}\n#ww .tab-objs img{display:block;width:100%;height:5.6cqw;object-fit:contain;max-width:none!important;background:transparent;box-shadow:0 .1cqw .3cqw #0003}\n#ww .tab-fr::before,#ww .tab-fr::after{content:\"\";position:absolute;top:.35cqw;width:3.4cqw;height:1.2cqw;background:linear-gradient(#ffffffa6,#f4f1e6b0);box-shadow:0 0 0 .05cqw #0000001a;z-index:2}\n#ww .tab-fr::before{left:.2cqw;transform:rotate(-32deg)}\n#ww .tab-fr::after{right:.2cqw;transform:rotate(32deg)}\n#ww .tab-num{position:absolute;right:-.7cqw;top:-.7cqw;z-index:3;width:2.4cqw;height:2.4cqw;border-radius:50%;display:flex;align-items:center;justify-content:center;font:400 1.3cqw/1 \"Special Elite\",\"Courier New\",monospace;color:#4a3006;text-shadow:.06cqw .06cqw 0 #fbe9b0;background:radial-gradient(circle at 35% 30%,#f6dc8e,#b88a2e 55%,#6b4a12);box-shadow:.1cqw .25cqw .4cqw #0006,inset 0 0 0 .08cqw #5a3f14}\n#ww .tab-cap{display:block;padding:.2cqw .8cqw .7cqw;text-align:left}\n#ww .tab-cap b{display:block;font:400 1.05cqw/1.3 \"Special Elite\",\"Courier New\",monospace;letter-spacing:.06em;text-transform:uppercase;color:#111}\n#ww .tab-cap em{display:block;font:400 .78cqw/1.3 \"Special Elite\",\"Courier New\",monospace;font-style:normal;color:#5a4a30;margin-top:.25cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#ww .tab-cap i{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font:400 .82cqw/1.33cqw \"Special Elite\",\"Courier New\",monospace;font-style:normal;color:#333}\n#ww .tab-label{position:absolute;left:34cqw;width:32cqw;top:1.6cqw;z-index:3;background:#ffffffeb;color:#111;padding:1.1cqw 2cqw .8cqw;text-align:center;box-shadow:0 .3cqw 1cqw #0003}\n#ww .tab-k{font:600 .85cqw \"Pontano Sans\",sans-serif;letter-spacing:.34em;color:#555;margin:0;text-transform:uppercase}\n#ww .tab-place{font:400 3.1cqw/1.05 \"Tenor Sans\",serif;margin:.35cqw 0 .2cqw;color:#111;text-transform:none;letter-spacing:0}\n#ww .tab-date{font:400 1.15cqw \"Pontano Sans\",sans-serif;letter-spacing:.12em;color:#444;margin:0 0 .3cqw}\n#ww .tab-tag{position:absolute;left:36cqw;top:13.6cqw;z-index:4;display:flex;align-items:flex-start;gap:.5cqw;background:#fbf8ef;padding:.6cqw 1cqw .6cqw .5cqw;box-shadow:.15cqw .35cqw .8cqw #0005;max-width:30cqw;touch-action:none}\n#ww .tab-tag::before{content:\"\";position:absolute;left:50%;top:-.7cqw;width:4cqw;height:1.3cqw;transform:translateX(-50%) rotate(-3deg);background:linear-gradient(#ffffffb0,#f1eee3b8);box-shadow:0 0 0 .05cqw #0000001a}\n#ww .tab-grip{cursor:grab;color:#999;font-size:1.4cqw;line-height:1;padding:.4cqw .2cqw;user-select:none}\n#ww .tab-tag.dragging .tab-grip{cursor:grabbing}\n#ww .mem.tab .tab-sig{margin:0;border:0;padding:0;gap:.6cqw;align-items:flex-start;display:flex}\n#ww .mem.tab .tab-sig .van-pen{width:2.2cqw;height:2.2cqw;animation:none;margin:0}\n#ww .mem.tab textarea.pc-note{border:0;background:transparent;width:24cqw;min-height:0;height:2.1cqw;max-height:6.3cqw;overflow:hidden;resize:none;outline:none;box-shadow:none;font:400 1.45cqw/2.1cqw \"Special Elite\",\"Courier New\",monospace;color:#111;padding:0;text-align:left;white-space:pre-wrap}\n#ww .mem.tab textarea.pc-note::placeholder{color:#8a8a8a}\n#ww .mem.exporting .tab-grip,#ww .mem.exporting .tab-tag .van-pen,#ww .mem.exporting .tab-tag.empty{display:none}\n#ww .tab-read{position:absolute;left:14cqw;bottom:1.2cqw;z-index:3;width:34cqw;margin:0;font:italic 400 1.55cqw/1.4 \"Tenor Sans\",serif;color:#111;background:#ffffffe0;padding:.8cqw 1.2cqw}\n#ww .tab-url{position:absolute;right:1.6cqw;bottom:1.2cqw;z-index:3;margin:0;font-size:.85cqw;letter-spacing:.22em;color:#333;background:#ffffffcc;padding:.3cqw .7cqw}\n#ww .tab-url b{font-weight:600}\n#ww .wlabel b em,#ww .obj .tag em,#ww .spot-m,#ww .pc-idx span i{display:none!important}\n#ww .locnote{color:var(--quiet);font-size:12px;margin:6px 0 0}\n#ww .sub.gift{color:#fff;font-size:15px;line-height:1.45}\n#ww .reflect{font:italic 400 19px/1.4 \"Tenor Sans\",serif;color:#ccc;margin:0 0 18px}\n#ww .thx{margin-top:22px;border-top:1px solid var(--line);padding-top:12px}\n#ww .thx summary{cursor:pointer;color:var(--quiet);font-size:12px;letter-spacing:.14em;text-transform:uppercase}\n#ww .more{display:contents}\n#ww .more[hidden]{display:none!important}\n#ww .tab-no{font:400 .85cqw \"Special Elite\",\"Courier New\",monospace;letter-spacing:.12em;color:#666;margin:.15cqw 0 0}\n#ww .tab-snd{display:inline;margin-left:.4cqw;text-transform:none;letter-spacing:0;font:400 .78cqw \"Special Elite\",\"Courier New\",monospace;color:#7a1f1f}\n#ww .tab-zoom{position:absolute;right:35cqw;bottom:.9cqw;z-index:5;min-height:0!important;width:3.2cqw;height:3.2cqw;padding:0!important;font-size:1.8cqw!important;line-height:1;background:#ffffffd9!important;color:#111!important;border:1px solid #0003!important}\n#ww .mem.exporting .tab-zoom{display:none}\n#ww .pcflip.big{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;margin:0!important;z-index:100000;background:#000e;display:flex;align-items:center;justify-content:center}\n#ww .pcflip.big #ww-pc{width:min(96vw,calc(96vh * 1.5))}\n@media (orientation:portrait){#ww .pcflip.big #ww-pc{width:min(96vh,calc(96vw * 1.5));transform:rotate(90deg);flex:none}}\n@media (max-width:760px){#ww .wlabel b{font-size:12px;padding:6px 16px 6px 9px}#ww .tab-grip{font-size:2.6cqw;padding:.6cqw .4cqw}}\n#ww .bones{margin:6px 0 12px}\n#ww .bones-cloth{position:relative;height:118px;display:flex;align-items:flex-end;justify-content:center;gap:6px;background:radial-gradient(ellipse at 50% 70%,#2a2118,#120d08 75%);border:1px solid #ffffff22;padding:0 10px 10px;overflow:hidden}\n#ww .bone{display:block;width:78px;height:54px;animation:bonefall 1.5s cubic-bezier(.2,.7,.25,1) both;transform:translate(var(--x),0) rotate(var(--r1))}\n#ww .bone svg{display:block;width:100%;height:100%;filter:drop-shadow(2px 4px 3px #000a)}\n@keyframes bonefall{0%{transform:translate(calc(var(--x) * 3),-140px) rotate(var(--r0));opacity:0}15%{opacity:1}55%{transform:translate(var(--x),0) rotate(calc(var(--r1) + 40deg))}72%{transform:translate(var(--x),-14px) rotate(calc(var(--r1) - 10deg))}100%{transform:translate(var(--x),0) rotate(var(--r1))}}\n@media (prefers-reduced-motion:reduce){#ww .bone{animation:none}}\n#ww .bones-r{font:400 15px \"Special Elite\",\"Courier New\",monospace;color:#f1e6c8;margin:8px 0 0;min-height:1.4em}\n#ww .vibe{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none}\n#ww .vibe i{position:absolute;left:-34px;top:-34px;width:68px;height:68px;border:2.5px solid #7a4f0e;border-radius:50%;opacity:0;animation:wwrip 2.4s ease-out infinite}\n#ww .vibe i:nth-child(2){animation-delay:.8s}\n#ww .vibe i:nth-child(3){animation-delay:1.6s}\n#ww .vibe::before{content:\"\";position:absolute;left:-6px;top:-6px;width:12px;height:12px;border-radius:50%;background:#d6b052;box-shadow:0 0 0 2px #4a3006,0 0 14px 4px #f6dc8e}\n#ww .vibe b{position:absolute;left:-60px;top:36px;width:120px;text-align:center;font:400 11px \"Special Elite\",\"Courier New\",monospace;color:#000;background:#fffc;padding:2px 4px}\n#ww .tab-bones{font:400 .85cqw \"Special Elite\",\"Courier New\",monospace;letter-spacing:.06em;color:#6a5020;margin:.15cqw 0 0}\n#ww .tab-bones:empty{display:none}\n#ww .vibe-g circle{transform-box:fill-box;transform-origin:center;animation:vibepulse 3.2s ease-in-out infinite}\n#ww .mem.exporting .vibe-g circle{animation:none}\n@keyframes vibepulse{50%{transform:scale(1.08)}}\n#ww .keephint{color:var(--quiet);font-size:13px;line-height:1.45;margin:10px 0 0;max-width:34ch}\n#ww footer{color:var(--quiet);font-size:13px;border-top:1px solid var(--line)}\n"; head.appendChild(st);
  var mount = document.getElementById('ww-mount') || document.body;
  mount.insertAdjacentHTML('beforeend', "<div id=\"ww\">\n  <div class=\"pad\">\n    <a class=\"home\" href=\"/\">studioamelia.com</a>\n    <h1>WHO HOLDS THE SKY</h1>\n    <p class=\"sub\">A memento terrae, made from the world's museums and libraries.</p>\n  </div>\n  <nav class=\"fnav\" aria-label=\"Steps\">\n    <button type=\"button\" class=\"ghost\" id=\"ww-back\" disabled>← Back</button>\n    <div class=\"prog\" id=\"ww-prog\">\n      <button type=\"button\" data-i=\"0\">1<span> · Place</span></button>\n      <button type=\"button\" data-i=\"1\" disabled>2<span> · Map &amp; bones</span></button>\n      <button type=\"button\" data-i=\"2\" disabled>3<span> · Memento</span></button>\n      <button type=\"button\" data-i=\"3\" disabled>4<span> · Thank you</span></button>\n    </div>\n    <button type=\"button\" id=\"ww-next\" disabled>Next →</button>\n  </nav>\n  <div class=\"fold\" id=\"ww-fold\"><div class=\"track\" id=\"ww-track\">\n  <section class=\"panel txt\" aria-label=\"Step 1, your place\">\n    <div class=\"intro\">\n    <div class=\"intro-t\">\n      <p class=\"lede\">A vanitas is a still life that asks you to pause and remember you will die. This work makes a new kind: a <em>memento terrae</em>, “remember the land.”</p>\n      <p class=\"lede\">Choose a place. Move seven words to where they live in your life, then cast the bones to find what vibrates there. The world’s museums and libraries answer each one with an object.</p>\n    <div class=\"step\" id=\"ww-s1\">\n      <h2>1. Choose a place</h2>\n      <form class=\"row\" id=\"ww-placeform\">\n        <input id=\"ww-city\" type=\"text\" placeholder=\"Type a city\" aria-label=\"City\" autocomplete=\"off\">\n        <button type=\"submit\">Begin</button>\n        <button type=\"button\" class=\"ghost\" id=\"ww-locate\">Use where I am</button>\n      </form>\n      <div class=\"ww-load\" id=\"ww-load\" hidden role=\"status\" aria-live=\"polite\"><span class=\"rip\"><i></i><i></i><i></i><b></b></span><span id=\"ww-loadtxt\"></span></div>\n      <p class=\"status\" id=\"ww-placestatus\"></p>\n      <p class=\"locnote\">“Use where I am” only finds your city on the map. This site keeps nothing.</p>\n    </div>\n    </div>\n    <div class=\"intro-f\" id=\"ww-vanitas\" aria-label=\"Three vanitas from The Metropolitan Museum of Art\"></div>\n    </div>\n\n  </section>\n  <div hidden>\n    <div class=\"step\" id=\"ww-s2\" hidden>\n      <h2>2. A feeling for today</h2>\n      <p class=\"sub\">How do you feel today? One word or a few, anything at all.</p>\n      <form class=\"row\" id=\"ww-feelform\" style=\"margin-top:18px\">\n        <input id=\"ww-feel\" type=\"text\" maxlength=\"40\" placeholder=\"Today I feel…\" aria-label=\"How you feel today\" autocomplete=\"off\" enterkeyhint=\"go\">\n        <button type=\"submit\">Continue →</button>\n      </form>\n      <p class=\"status\" id=\"ww-feelhint\">For example: hopeful, homesick, like the first warm day.</p>\n    </div>\n\n    <div id=\"ww-s3\" hidden><div class=\"chips\" id=\"ww-words\" hidden></div></div>\n  </div>\n  <section class=\"panel\" aria-label=\"Step 2, the land\">\n  <div class=\"mapwrap\">\n    <div id=\"ww-map\" hidden></div>\n    <div class=\"spot\" id=\"ww-spot\" hidden aria-live=\"polite\"><img id=\"ww-spotimg\" alt=\"\"><div><p class=\"spot-w\" id=\"ww-spotw\"></p><p class=\"spot-m\" id=\"ww-spotm\"></p><p class=\"spot-t\" id=\"ww-spott\"></p></div></div>\n    <div class=\"ov\" id=\"ww-ov\" hidden>\n      <span class=\"rip sm\" id=\"ww-ovrip\" hidden aria-hidden=\"true\"><i></i><i></i><i></i><b></b></span>\n      <p class=\"ov-k\" id=\"ww-ovk\"></p>\n      <p class=\"ov-t\" id=\"ww-ovt\"></p>\n      <div class=\"bones\" id=\"ww-bones\" hidden aria-live=\"polite\"><div class=\"bones-cloth\" id=\"ww-bonecloth\"></div><p class=\"bones-r\" id=\"ww-boner\"></p></div>\n      <p class=\"ov-s\" id=\"ww-buildstatus\"></p>\n      <div class=\"row\">\n        <button type=\"button\" id=\"ww-build\" disabled>Cast the bones →</button>\n        <button type=\"button\" class=\"ghost\" id=\"ww-see\" hidden>See my memento →</button>\n        <button type=\"button\" class=\"ghost\" id=\"ww-auto\" hidden>Place the words again</button>\n      </div>\n    </div>\n  </div>\n\n  </section>\n  <section class=\"panel txt p4\" aria-label=\"Step 3, your memento\">\n    <div class=\"step\" id=\"ww-s4\" hidden>\n      <h2>3. Your Memento</h2>\n      <p class=\"sub gift\" id=\"ww-gift\"></p>\n      <p class=\"sub\">Tap any card to see the object larger and where it lives.</p>\n      <div class=\"pcflip\" id=\"ww-pcflip\">\n      <div class=\"mem tab\" id=\"ww-pc\" aria-label=\"Your memento terrae\">\n        <div class=\"pc-l tab-map\" id=\"ww-pcmapbox\"></div>\n        <svg class=\"tab-thread\" id=\"ww-thread\" viewBox=\"0 0 1000 667\" preserveAspectRatio=\"none\" aria-hidden=\"true\"></svg>\n        <div class=\"tab-objs\" id=\"ww-vthumbs\"></div>\n        <div class=\"tab-label\">\n          <p class=\"tab-k\">MEMENTO TERRAE</p>\n          <h3 class=\"tab-place\" id=\"ww-pcfrom\"></h3>\n          <p class=\"tab-date\" id=\"ww-tdate\"></p>\n          <p class=\"tab-no\" id=\"ww-tno\"></p>\n          <p class=\"tab-bones\" id=\"ww-tbones\"></p>\n\n        </div>\n        <div class=\"tab-tag empty\" id=\"ww-tag\"><span class=\"tab-grip\" id=\"ww-grip\" aria-label=\"Drag the label\" title=\"Drag the label\">⠿</span><label class=\"van-msg tab-sig\" id=\"ww-sig\"><textarea class=\"pc-note\" id=\"ww-note\" maxlength=\"180\" rows=\"1\" aria-label=\"Type a label\" placeholder=\"type a label…\"></textarea><button type=\"button\" class=\"van-pen\" id=\"ww-pen2\" aria-label=\"Type a label\"><svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><rect x=\"9\" y=\"3\" width=\"14\" height=\"9\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><path d=\"M11.5 6.5h9M11.5 9h6\" stroke=\"#111\" stroke-width=\".8\"/><rect x=\"3\" y=\"11\" width=\"26\" height=\"9\" rx=\"1.5\" fill=\"#222\"/><rect x=\"5\" y=\"20\" width=\"22\" height=\"8\" rx=\"1\" fill=\"#3a3a3a\"/><g fill=\"#eee\"><circle cx=\"8.5\" cy=\"23\" r=\"1\"/><circle cx=\"12\" cy=\"23\" r=\"1\"/><circle cx=\"15.5\" cy=\"23\" r=\"1\"/><circle cx=\"19\" cy=\"23\" r=\"1\"/><circle cx=\"22.5\" cy=\"23\" r=\"1\"/><rect x=\"10\" y=\"25.4\" width=\"12\" height=\"1.4\" rx=\".7\"/></g></svg></button><p class=\"pc-note\" id=\"ww-pcnote\" hidden></p></label></div>\n        <p class=\"tab-read\">Every place calls something out of the archives. Contemplate the land, the sky, history, futures, and something new vibrating in your city.</p>\n        <button type=\"button\" class=\"tab-zoom\" id=\"ww-zoom\" aria-label=\"View larger\" title=\"View larger\">⤢</button>\n        <p class=\"tab-url\"><b>WHO HOLDS THE SKY</b> · <span id=\"ww-pcurl\"></span></p>\n        <div hidden><h3 id=\"ww-vtitle\"></h3><p id=\"ww-vrare\"></p><img id=\"ww-vimg\" alt=\"\"><p id=\"ww-vread\"></p><ul id=\"ww-vsym\"></ul><span id=\"ww-vcredit\"></span><p id=\"ww-pcfeel\"></p><div id=\"ww-pcgrid\"></div><p id=\"ww-pccredit\"></p></div>\n        <span id=\"ww-pccap\" hidden></span><span id=\"ww-pccapd\" hidden></span>\n      </div>\n      </div>\n      <div class=\"row\">\n        <button type=\"button\" class=\"ghost pen-btn\" id=\"ww-pen\"><svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><rect x=\"9\" y=\"3\" width=\"14\" height=\"9\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.2\"/><path d=\"M11.5 6.5h9M11.5 9h6\" stroke=\"#111\" stroke-width=\".8\"/><rect x=\"3\" y=\"11\" width=\"26\" height=\"9\" rx=\"1.5\" fill=\"#222\"/><rect x=\"5\" y=\"20\" width=\"22\" height=\"8\" rx=\"1\" fill=\"#3a3a3a\"/><g fill=\"#eee\"><circle cx=\"8.5\" cy=\"23\" r=\"1\"/><circle cx=\"12\" cy=\"23\" r=\"1\"/><circle cx=\"15.5\" cy=\"23\" r=\"1\"/><circle cx=\"19\" cy=\"23\" r=\"1\"/><circle cx=\"22.5\" cy=\"23\" r=\"1\"/><rect x=\"10\" y=\"25.4\" width=\"12\" height=\"1.4\" rx=\".7\"/></g></svg> Type a label</button>\n        <button type=\"button\" id=\"ww-share\">Keep your memento</button>\n        <span hidden><button type=\"button\" id=\"ww-morebtn\"></button><span id=\"ww-more\"><button type=\"button\" id=\"ww-print\"></button><button type=\"button\" id=\"ww-email\"></button></span></span>\n        <button type=\"button\" class=\"ghost\" id=\"ww-toexplore\">Finish →</button>\n      </div>\n      <p class=\"keephint\" id=\"ww-keephint\"></p>\n      <p class=\"status\" id=\"ww-pcstatus\"></p>\n    </div>\n  </section>\n  <section class=\"panel txt p5\" aria-label=\"Step 4, keep exploring\">\n    <div class=\"step\">\n      <p class=\"closing\">Look again at the place where you are.</p>\n      <p class=\"reflect\" id=\"ww-reflect\">You placed seven words in your city, and the bones found an eighth place, vibrating. Which one surprised you?</p>\n      <div class=\"row\">\n        <button type=\"button\" id=\"ww-restart\">Start a new map ↺</button>\n        <button type=\"button\" class=\"ghost\" id=\"ww-aboutbtn\">About the collections</button>\n      </div>\n      <details class=\"thx\"><summary>Thank you to the collections that answered</summary>\n        <p class=\"sub\">Your memento is yours to keep. These open collections and their APIs are free for the public to explore and create with.</p>\n        <ul class=\"thanks\" id=\"ww-thanks\"></ul>\n      </details>\n    </div>\n  </section>\n  </div></div>\n\n  <div class=\"shade\" id=\"ww-shade\"></div>\n  <div class=\"card about\" id=\"ww-about\" role=\"dialog\" aria-modal=\"true\" aria-label=\"About the collections and choices\">\n    <button class=\"x\" id=\"ww-aboutx\" type=\"button\" aria-label=\"Close\">✕</button>\n    <h3>About the collections and choices</h3>\n    <p>WHO HOLDS THE SKY is a work by Amelia Winger-Bearskin. Every object comes from an open museum, library or archive collection, searched live each time someone makes a memento.</p>\n    <h4>How your memento is made</h4>\n    <h4>Casting the bones</h4>\n    <p>Knucklebones, the small ankle bones of sheep and goats, are among the oldest dice: people cast them to play and to read fortunes. Here four knucklebones are cast for you. Their order sets a direction and their total a distance, pointing to a place in your city where something vibrates. The archives answer that place with an eighth object.</p>\n    <p>Your place is found on OpenStreetMap. Its land is read for water, hills, parks, libraries, stations and more, and each word is pinned to a matching place nearby. Each word is then searched across the collections below, and one open object is chosen for it at random.</p>\n    <h4>What we leave out</h4>\n    <ul>\n      <li>War, the draft, fighting, armies, weapons, flags and patriotism.</li>\n      <li>Medical and anatomical images, and shocking images of death. Death as it appears in art, like the skull in a vanitas, is welcome.</li>\n      <li>Ethnographic material, sacred and ceremonial objects, burial objects and human remains.</li>\n    </ul>\n    <p>Collection records don't always mark these, so something may slip through. If you see an object that shouldn't be here, please let us know.</p>\n    <h4>Indigenous collections</h4>\n    <p>Native and Indigenous collections join by invitation and partnership, not by automatic search. Communities choose what to share, and their <a href=\"https://localcontexts.org/labels/traditional-knowledge-labels/\" target=\"_blank\" rel=\"noopener\">Traditional Knowledge Labels</a> from Local Contexts travel with each object.</p>\n    <h4>The collections and their open data</h4>\n    <ul class=\"apis\">\n      <li><a href=\"https://www.metmuseum.org/art/collection\" target=\"_blank\" rel=\"noopener\">The Metropolitan Museum of Art</a>: open access, CC0 · <a href=\"https://metmuseum.github.io/\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://www.clevelandart.org/art/collection/search\" target=\"_blank\" rel=\"noopener\">The Cleveland Museum of Art</a>: open access, CC0 · <a href=\"https://openaccess-api.clevelandart.org/\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://www.si.edu/openaccess\" target=\"_blank\" rel=\"noopener\">Smithsonian Institution</a> art and design museums: CC0 · <a href=\"https://www.si.edu/openaccess/devtools\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://www.rijksmuseum.nl/en/collection\" target=\"_blank\" rel=\"noopener\">Rijksmuseum</a>: public domain · <a href=\"https://data.rijksmuseum.nl/\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://www.loc.gov/free-to-use/\" target=\"_blank\" rel=\"noopener\">The Library of Congress</a>: images and sound recordings with no known restrictions · <a href=\"https://www.loc.gov/apis/\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://wellcomecollection.org/collections\" target=\"_blank\" rel=\"noopener\">Wellcome Collection</a>: public domain and CC BY · <a href=\"https://developers.wellcomecollection.org/\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://harvardartmuseums.org/collections\" target=\"_blank\" rel=\"noopener\">Harvard Art Museums</a>: images cleared for display, non-commercial use · <a href=\"https://github.com/harvardartmuseums/api-docs\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://www.biodiversitylibrary.org/\" target=\"_blank\" rel=\"noopener\">Biodiversity Heritage Library</a>: illustrated books before 1900, public domain · <a href=\"https://www.biodiversitylibrary.org/docs/api3.html\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://images.nasa.gov/\" target=\"_blank\" rel=\"noopener\">NASA Image and Video Library</a>: public domain, for the sky words · <a href=\"https://api.nasa.gov/\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://archive.org/details/audio\" target=\"_blank\" rel=\"noopener\">Internet Archive</a>: public domain sound recordings · <a href=\"https://archive.org/developers/\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li><a href=\"https://www.europeana.eu/\" target=\"_blank\" rel=\"noopener\">Europeana</a>: open licences, credited to each collection · <a href=\"https://pro.europeana.eu/page/apis\" target=\"_blank\" rel=\"noopener\">API</a></li>\n      <li>Map: © <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">OpenStreetMap contributors</a>, with <a href=\"https://photon.komoot.io/\" target=\"_blank\" rel=\"noopener\">Photon</a> and the <a href=\"https://overpass-api.de/\" target=\"_blank\" rel=\"noopener\">Overpass API</a></li>\n    </ul>\n  </div>\n  <div class=\"card\" id=\"ww-card\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Object record\">\n    <button class=\"x\" id=\"ww-x\" type=\"button\" aria-label=\"Close\">✕</button>\n    <a id=\"ww-cimglink\" target=\"_blank\" rel=\"noopener\"><img id=\"ww-cimg\" alt=\"\"></a>\n    <p class=\"meaning\" id=\"ww-cmean\"></p>\n    <h3 id=\"ww-ctitle\"></h3>\n    <p id=\"ww-cmaker\"></p>\n    <p id=\"ww-cmedium\"></p>\n    <div id=\"ww-caudio\"></div>\n    <p class=\"lives\" id=\"ww-clives\"></p>\n    <a class=\"go\" id=\"ww-cgo\" target=\"_blank\" rel=\"noopener\">See it in the collection ↗</a>\n    <button type=\"button\" class=\"ghost\" id=\"ww-another\">Find another</button>\n  </div>\n\n</div>");
})();
const WWK = window.WW_KEYS || {};
{
const REGIONS = [
  ['water', 'Water', ['water', 'river', 'sea', 'lake', 'wave']],
  ['air', 'Air', ['bird', 'feather', 'flight', 'kite']],
  ['wind', 'Wind', ['wind', 'storm', 'sail', 'breeze']],
  ['earth', 'Earth', ['earth', 'field', 'harvest', 'soil']],
  ['rock', 'Rock', ['rock', 'stone', 'mountain', 'cliff']],
  ['landscape', 'Landscape', ['landscape', 'valley', 'forest']],
  ['view', 'View', ['view', 'vista', 'window', 'horizon']],
  ['sky', 'Sky', ['sky', 'cloud', 'sunset']],
  ['stars', 'Stars', ['star', 'stars', 'constellation']],
  ['moon', 'Moon', ['moon', 'crescent', 'moonlight']],
  ['dawn', 'Dawn', ['dawn', 'sunrise', 'daybreak']],
  ['hope', 'Hope', ['hope', 'dawn', 'spring', 'sunrise']],
  ['longing', 'Longing', ['farewell', 'journey', 'waiting', 'departure']],
  ['love', 'Love', ['love', 'lovers', 'embrace', 'kiss']],
  ['today', 'Today', ['city', 'street', 'morning'], o => o.year && o.year >= 1900],
  ['yesterday', 'Yesterday', ['ancient', 'ruins', 'memory'], o => o.year && o.year < 1700],
  ['dream', 'Dream', ['dream', 'sleep', 'vision', 'reverie']],
  ['calm', 'Calm', ['calm', 'still', 'quiet', 'tranquil']],
  ['wisdom', 'Wisdom', ['wisdom', 'scholar', 'philosopher', 'owl']]
];
const MEANING = {};
const FEELINGS = ['Calm', 'Joy', 'Hope', 'Longing', 'Wonder', 'Tender', 'Grief', 'Restless', 'Grateful', 'Tired'];
const LAND = {
  water: t => t.natural === 'water' || !!t.waterway,
  rock: t => /peak|cliff|bare_rock|rock/.test(t.natural || ''),
  earth: t => /farmland|allotments|meadow|orchard/.test(t.landuse || ''),
  landscape: t => t.leisure === 'park' || t.natural === 'wood',
  view: t => t.tourism === 'viewpoint',
  stars: t => t.man_made === 'observatory',
  air: t => t.aeroway === 'aerodrome',
  longing: t => t.railway === 'station',
  yesterday: t => !!t.historic,
  today: t => /marketplace|townhall/.test(t.amenity || ''),
  hope: t => t.amenity === 'library',
  love: t => t.leisure === 'garden'
};
const CARE = /ceremon|sacred|funer|burial|grave|human remains|ritual|medicine bundle|reliquar|relic|shrine|altar|deity|buddha|bodhisattva|amulet|votive|crucifix|saint|icon\b|mummy|coffin|sarcophag/i;
const SITE = 'studioamelia.com/holds-the-sky';
const MUSEUMS = { met: 'The Metropolitan Museum of Art', cma: 'The Cleveland Museum of Art', loc: 'The Library of Congress', wel: 'Wellcome Collection', si: 'Smithsonian Institution', rijks: 'Rijksmuseum', snd: 'The Library of Congress', harv: 'Harvard Art Museums', bhl: 'Biodiversity Heritage Library', nasa: 'NASA Image and Video Library', ia: 'Internet Archive', eur: 'Europeana' };
const COLL = { met: 'https://www.metmuseum.org/art/collection', cma: 'https://www.clevelandart.org/art/collection/search', loc: 'https://www.loc.gov/free-to-use/', snd: 'https://www.loc.gov/audio/', wel: 'https://wellcomecollection.org/collections', si: 'https://www.si.edu/openaccess', rijks: 'https://www.rijksmuseum.nl/en/collection', harv: 'https://harvardartmuseums.org/collections', bhl: 'https://www.biodiversitylibrary.org/', nasa: 'https://images.nasa.gov/', ia: 'https://archive.org/details/audio', eur: 'https://www.europeana.eu/en/collections' };
const WAR = /\b(war|wars|warfare|wartime|battle|army|armies|soldier|military|navy|naval|marine corps|draft|drafted|conscript|fight|fighting|fighter|combat|weapon|gun|guns|rifle|musket|pistol|sword|saber|sabre|cannon|bomb|patriot|patriotic|patriotism|regiment|troop|troops|enlist|recruit|veteran|warship|battleship|artillery|infantry|cavalry|militia|bayonet|missile|propaganda|flag|flags|siege|invasion|massacre|uniform|helmet|helmets|armor|armour|armors|armours|cuirass|chain mail|samurai|victory|oorlog\w*|zeeslag\w*|slag bij|slag om|veldslag\w*|zeegevecht\w*|gevecht\w*|strijd\w*|soldaat|soldaten|leger|legers|kanon\w*|zwaard\w*|geweer\w*|belegering|guerre|bataille|soldat|soldats|krieg\w*|schlacht\w*|guerra|guerras|batalla|batalha|combate)\b/i;
const SI_KEY = WWK.si;
function waveImg(key) {
  let h = 7; for (const c of String(key || 'sound')) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const wash = ['#9fb6c9', '#b8aed0', '#e9cfa8', '#c4d4c0', '#d9b8a6'][h % 5], seed = h % 97;
  let r = h, bars = '';
  const rnd = () => { r = (r * 1103515245 + 12345) >>> 0; return (r >>> 8) / 16777216; };
  for (let i = 0; i < 23; i++) {
    const x = 10 + i * 3.64, env = Math.sin(Math.PI * (i + 0.5) / 23), a = (6 + 30 * env * (0.35 + 0.65 * rnd()));
    bars += '<line x1="' + x.toFixed(1) + '" y1="' + (50 - a / 2).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (50 + a / 2).toFixed(1) + '"/>';
  }
  return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><filter id="w" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="' + seed + '"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter><filter id="b"><feGaussianBlur stdDeviation="4"/></filter></defs><rect width="100" height="100" fill="#f4f1ea"/><ellipse cx="50" cy="50" rx="44" ry="26" fill="' + wash + '" opacity=".55" filter="url(#b)"/><g filter="url(#w)"><line x1="6" y1="50" x2="94" y2="50" stroke="#c1121f" stroke-width=".8"/><g stroke="#1d1d1d" stroke-width="1.6" stroke-linecap="round">' + bars + '</g></g></svg>');
}
const WAVE = waveImg('sound');
const DEATHW = /death|dead|dying|skull|skelet|memento mori|vanitas|mourning/i;
const ARTM = /paint|print|drawing|etching|engraving|woodcut|lithograph|watercolou?r|oil|canvas|panel|sculpt|still life|ink|gouache|tempera|fresco|manuscript|pastel|charcoal|mezzotint|aquatint/i;
const medBlock = o => MEDCARE.test(o.text) || (DEATHW.test(o.text) && !ARTM.test(String(o.medium || '')));
const MEDCARE = /anatom|micrograph|microscop|bacill|bacteri|virus|parasit|infect|germs\b|pathogen|specimen slide|tachycard|cardio|cardiac|ventric|electrocardio|\becg\b|\bekg\b|pulse|heart ?beat|arrhythm|fibrillat|x-ray|radiograph|tuberc|fever|cholera|diagnos|symptom|clinic|surg|disease|patholog|corpse|cadaver|dissect|wound|operation|tumou?r|syphilis|plague|lepros|leper|insan|asylum|lunatic|deform|monster|execution|torture|abortion|foetus|fetus|embryo|birth|obstetric|genital|venereal|naked|nude|patient|hospital|medicine|medical|pharmac|drug|poison|skin|blood|amputat|bone|teeth|tooth|racial|phrenolog|ethnolog|anthropometr|native|indian|tribe|tribal/i;
const $ = id => document.getElementById(id);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

const state = { place: null, feeling: null, spots: {}, objs: [], names: {}, pick: null };
const GROUND = ['earth', 'rock', 'landscape', 'view'], ABOVE1 = ['sky', 'air', 'wind'], ABOVE2 = ['stars', 'moon', 'dawn'], HEART = ['hope', 'longing', 'love', 'today', 'yesterday', 'dream', 'calm', 'wisdom'];
function pickWords() { const one = a => a[Math.floor(Math.random() * a.length)]; return ['water', one(GROUND), one(ABOVE1), one(ABOVE2)].concat(shuffle(HEART.slice()).slice(0, 3)); }
const needWords = () => { if (!state.pick) state.pick = pickWords(); return state.pick.some(k => !state.spots[k]); };
let map = null, armed = null, wordMarkers = {}, objLayer = null;

async function getJSON(u, opt, ms) { const c = new AbortController(); const t = setTimeout(() => c.abort(), ms || 20000); try { const r = await fetch(u, Object.assign({ signal: c.signal }, opt || {})); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); } }

/* 1. Place */
function busy(on, text) {
  $('ww-load').hidden = !on; $('ww-loadtxt').textContent = text || '';
  $('ww-s1').classList.toggle('s1busy', !!on);
  if (on) $('ww-placestatus').textContent = '';
}
function showMap(lat, lon, name) {
  state.place = { lat, lon, name };
  $('ww-placestatus').textContent = name;
  $('ww-map').hidden = false;
  if (!map) {
    map = L.map('ww-map', { zoomControl: true, scrollWheelZoom: false }).setView([lat, lon], 12);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© OpenStreetMap contributors' }).addTo(map);
    map.on('click', e => { if (armed) { const k = armed; placeWord(k, e.latlng); markMoved(k); $('ww-buildstatus').textContent = label4(k) + ' has moved. Move another, or cast the bones.'; } });
    objLayer = L.layerGroup().addTo(map);
  } else {
    map.setView([lat, lon], 12);
    for (const k of Object.keys(state.spots)) delete state.spots[k]; state.pick = null;
    for (const k of Object.keys(wordMarkers)) { map.removeLayer(wordMarkers[k]); delete wordMarkers[k]; }
    objLayer.clearLayers(); for (const k of Object.keys(objMarkers)) delete objMarkers[k]; state.objs = []; soundTaken = 0; takenBy = {};
    $('ww-s4').hidden = true; $('ww-build').textContent = 'Cast the bones →'; $('ww-build').className = ''; $('ww-build').disabled = true; $('ww-see').hidden = true;
    if (state.feeling) setTimeout(landNow, 400);
  }
  setTimeout(() => map.invalidateSize(), 100);
  $('ww-s2').hidden = false;
  reach(1); if (!placing && needWords()) landNow();
}

$('ww-placeform').onsubmit = async e => {
  e.preventDefault();
  const q = $('ww-city').value.trim(); if (!q) return;
  busy(true, 'Finding ' + q + ' and drawing its map…');
  try {
    let hit = null;
    try { const r = await getJSON('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(q), null, 8000); if (r && r.length) hit = { lat: +r[0].lat, lon: +r[0].lon, name: r[0].display_name.split(',').slice(0, 3).join(',') }; } catch (e) {}
    if (!hit) { const p = await getJSON('https://photon.komoot.io/api/?limit=1&q=' + encodeURIComponent(q), null, 10000); const f = p && p.features && p.features[0]; if (f) { const pr = f.properties || {}; hit = { lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], name: [pr.name, pr.state, pr.country].filter(Boolean).join(', ') }; } }
    if (!hit) { busy(false); $('ww-placestatus').textContent = 'We could not find that place. Try another spelling or a nearby city.'; return; }
    showMap(hit.lat, hit.lon, hit.name);
  } catch (err) { busy(false); $('ww-placestatus').textContent = 'The map did not answer. Try again in a moment.'; }
};

$('ww-locate').onclick = () => {
  if (!navigator.geolocation) { $('ww-placestatus').textContent = 'Your browser cannot share a location. Type a city instead.'; return; }
  busy(true, 'Finding where you are…');
  navigator.geolocation.getCurrentPosition(async p => {
    const { latitude: lat, longitude: lon } = p.coords;
    let name = 'Where you are';
    try { const r = await getJSON('https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&lat=' + lat + '&lon=' + lon, null, 8000); if (r && r.address) name = r.address.city || r.address.town || r.address.village || r.address.county || name; } catch (e) {}
    if (name === 'Where you are') { try { const p = await getJSON('https://photon.komoot.io/reverse?lat=' + lat + '&lon=' + lon, null, 8000); const pr = (p.features && p.features[0] && p.features[0].properties) || {}; name = pr.city || pr.county || pr.state || name; } catch (e) {} }
    showMap(lat, lon, name);
  }, () => { busy(false); $('ww-placestatus').textContent = 'No location shared. Type a city instead.'; }, { timeout: 15000 });
};

/* 2. Feeling */
const MOODS = [['Grateful', /grate|thank|bless|lucky|apprecia/], ['Grief', /grie|sad|loss|lost|mourn|blue|down|heavy|cry|hurt|sorrow|broken|funeral|died|death/], ['Restless', /restless|anx|nerv|stress|angry|mad|frustrat|wild|busy|overwhelm|worr|tense|scared|afraid/], ['Tired', /tired|sleep|exhaust|weary|drain|slow|burn|worn/], ['Longing', /long|miss|homesick|yearn|nostalg|far|lonely|away|apart/], ['Tender', /tender|love|soft|warm|gentle|care|sweet|close|kind/], ['Wonder', /wonder|awe|curious|amaz|magic|dream|star|inspir/], ['Hope', /hope|optimis|new|begin|fresh|spring|forward|better/], ['Joy', /joy|happy|glad|delight|excit|elat|fun|great|good|sun|bright|cheer|alive/], ['Calm', /calm|peace|still|quiet|relax|serene|content|easy|okay|ok\b|fine/]];
const STOPW = /^(i|im|i'm|am|feel|feeling|like|the|a|an|and|of|to|so|very|really|today|day|bit|little|kind|sort|just|my|me|is|it|in|on|for|with|but|not|too|quite|kinda|pretty|bit)$/;
const MOODW = { Calm: ['still water', 'calm'], Joy: ['dance', 'celebration', 'sunlight'], Hope: ['spring', 'sunrise', 'blossom'], Longing: ['journey', 'home', 'distance'], Wonder: ['wonder', 'stars', 'marvel'], Tender: ['embrace', 'flowers'], Grief: ['rain', 'evening', 'solitude'], Restless: ['storm', 'waves', 'wind'], Grateful: ['harvest', 'bouquet', 'abundance'], Tired: ['rest', 'sleep', 'evening'] };
function setFeelRegion(t) {
  const toks = String(t).toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOPW.test(w)).slice(0, 3);
  const words = toks.concat(MOODW[moodOf(t)] || []);
  const label = t.length > 22 ? t.slice(0, 21) + '…' : t;
  let fe = REGIONS.find(r => r[0] === 'feel');
  if (!fe) { fe = ['feel', label, words]; REGIONS.unshift(fe); }
  else { fe[1] = label; fe[2] = words; state.objs.forEach(o => { if (o.key === 'feel') o.region = label; }); }
  if (state.place && !state.spots.feel) state.spots.feel = L.latLng(state.place.lat, state.place.lon);
}
function moodOf(t) { t = String(t || '').toLowerCase(); for (const [k, re] of MOODS) if (re.test(t)) return k; let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return FEELINGS[h % FEELINGS.length]; }
$('ww-feelform').onsubmit = e => {
  e.preventDefault();
  let t = $('ww-feel').value.trim().replace(/^(today\s+)?(i\s+feel|i'?m|i\s+am|feeling)\s+/i, '').replace(/[.!]+$/, '');
  if (!t) { $('ww-feel').focus(); $('ww-feelhint').textContent = 'Write anything at all, even one word.'; return; }
  state.feeling = t; $('ww-feel').blur(); $('ww-s3').hidden = false; setFeelRegion(t);
  if (!placing && needWords()) landNow(); else { if (state.objs.length) refind('feel'); goTo(2); }
};
$('ww-fold').addEventListener('scroll', () => { $('ww-fold').scrollLeft = 0; });

/* 3. Words */
for (const [key, label] of REGIONS) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = label; b.dataset.k = key; b.setAttribute('aria-pressed', 'false');
  b.onclick = () => { armed = key; [...$('ww-words').children].forEach(c => c.setAttribute('aria-pressed', c === b)); $('ww-buildstatus').textContent = 'Now tap your map where ' + label + ' belongs.'; };
  $('ww-words').append(b);
}

function placeWord(key, latlng) {
  const label = REGIONS.find(r => r[0] === key)[1];
  state.spots[key] = latlng; delete state.names[key];
  if (wordMarkers[key]) { wordMarkers[key].setLatLng(latlng); if (!objMarkers[key] && !map.hasLayer(wordMarkers[key])) wordMarkers[key].addTo(map); }
  else {
    const m = L.marker(latlng, { draggable: true, icon: L.divIcon({ className: '', html: '<span class="wlabel"><i class="pin"></i><b>' + label + (MEANING[key] ? '<em>' + MEANING[key] + '</em>' : '') + '</b></span>', iconSize: null }) }).addTo(map);
    m.on('dragstart', unNudge);
    m.on('click', () => { if (placing) return; armed = key; unNudge(); $('ww-buildstatus').textContent = 'Now tap the map where ' + label + ' lives for you.'; });
    m.on('dragend', () => { state.spots[key] = m.getLatLng(); delete state.names[key]; markMoved(key); });
    wordMarkers[key] = m;
  }
  const chip = $('ww-words').querySelector('[data-k="' + key + '"]'); chip.classList.add('placed'); chip.setAttribute('aria-pressed', 'false');
  armed = null;
  const left = REGIONS.filter(r => !state.spots[r[0]]).length;
  $('ww-buildstatus').textContent = left ? left + ' words left to place.' : 'All your words are placed.';
  if (objMarkers[key]) objMarkers[key].setLatLng(latlng);
}

const NOM = {
  water: [['lake', 'natural:water'], ['pond', 'natural:water'], ['river', 'waterway:river'], ['bay', 'natural:bay'], ['beach', 'natural:beach']],
  rock: [['hill', 'natural:peak'], ['rock', 'natural:rock'], ['cliff', 'natural:cliff']],
  earth: [['farm', 'landuse:farmland'], ['garden', 'landuse:allotments'], ['meadow', 'landuse:meadow'], ['orchard', 'landuse:orchard']],
  landscape: [['park', 'leisure:park'], ['forest', 'natural:wood']],
  view: [['view', 'tourism:viewpoint'], ['overlook', 'tourism:viewpoint'], ['pier', 'man_made:pier']],
  stars: [['observatory', 'man_made:observatory'], ['planetarium', 'amenity:planetarium']],
  air: [['airport', 'aeroway:aerodrome'], ['heliport', 'aeroway:heliport']],
  longing: [['station', 'railway:station'], ['ferry', 'amenity:ferry_terminal']],
  yesterday: [['monument', 'historic:monument'], ['memorial', 'historic:memorial'], ['museum', 'tourism:museum']],
  today: [['market', 'amenity:marketplace'], ['hall', 'amenity:townhall']],
  hope: [['library', 'amenity:library']],
  love: [['garden', 'leisure:garden']],
  wind: [['windmill', 'man_made:windmill'], ['pier', 'man_made:pier'], ['beach', 'natural:beach']],
  dawn: [['beach', 'natural:beach'], ['view', 'tourism:viewpoint']],
  dream: [['theatre', 'amenity:theatre'], ['cinema', 'amenity:cinema']],
  calm: [['pond', 'natural:water'], ['garden', 'leisure:garden'], ['park', 'leisure:park']],
  wisdom: [['university', 'amenity:university'], ['college', 'amenity:college'], ['library', 'amenity:library']]
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
let placing = false;
function markMoved(key) {
  state.moved = state.moved || {}; state.moved[key] = true;
  [wordMarkers[key], objMarkers[key]].forEach(m => { const el = m && m.getElement && m.getElement(); if (el) el.classList.add('moved'); });
}
function label4(k) { const r = REGIONS.find(x => x[0] === k); return r ? r[1] : 'Your word'; }
function demoWord() {
  const k = state.pick && state.pick.find(x => !(state.moved || {})[x]) , m = k && wordMarkers[k]; if (!m || !map) return;
  const a = m.getLatLng(), p = map.latLngToContainerPoint(a), t0 = performance.now();
  const step = t => { const f = Math.min(1, (t - t0) / 1600), d = Math.sin(f * Math.PI) * 46; m.setLatLng(map.containerPointToLatLng(L.point(p.x + d, p.y - d * .4))); if (f < 1) requestAnimationFrame(step); else m.setLatLng(a); };
  requestAnimationFrame(step);
}
function unNudge() { document.querySelectorAll('#ww .nudge').forEach(e => e.classList.remove('nudge')); }
async function landNow() {
  state.moved = {}; state.bones = null; state.vibe = null; if (vibeMarker && map) { map.removeLayer(vibeMarker); vibeMarker = null; }
  placing = true; busy(false); $('ww-ovrip').hidden = false; $('ww-build').disabled = true; $('ww-auto').disabled = true; $('ww-see').hidden = true;
  const city = state.place.name.split(',')[0].trim();
  $('ww-ov').hidden = false; $('ww-ovk').textContent = 'STEP 2 OF 4 \u00b7 READING YOUR PLACE'; $('ww-ovt').textContent = 'Pinning your words to ' + city + '…';
  reach(1); goTo(1);
  $('ww-buildstatus').textContent = '';
  await placeByLand();
  if (state.feeling) setFeelRegion(state.feeling);
  if (!state.spots.feel && state.feeling) state.spots.feel = L.latLng(state.place.lat, state.place.lon);
  for (const k of Object.keys(wordMarkers)) { const w = wordMarkers[k].getElement(); if (w) w.querySelector('.wlabel').classList.remove('wait'); }
  map.fitBounds(L.latLngBounds(Object.values(state.spots)).pad(0.2));
  placing = false; $('ww-ovrip').hidden = true; $('ww-build').disabled = false; $('ww-auto').disabled = false;
  $('ww-ovt').textContent = state.pick.length + ' words are pinned to ' + city + '.';
  setTimeout(() => { const k = state.pick && state.pick[0], m = k && wordMarkers[k], el = m && m.getElement(); if (el && !state.moved[k]) { const w = el.querySelector('.wlabel'); w.dataset.tip = 'Drag me to where ' + REGIONS.find(r => r[0] === k)[1] + ' lives for you'; w.classList.add('nudge'); setTimeout(unNudge, 9000); demoWord(); } }, 900);
  $('ww-buildstatus').textContent = 'Drag each word to where it lives in your life: a park, a street, a window. Or tap a word, then tap the map. Move at least one, then cast the bones.';
}
async function placeByLand() {
  const { lat, lon } = state.place, R = 6000;
  const a = '(around:' + R + ',' + lat + ',' + lon + ')';
  const q = '[out:json][timeout:15];(' + ['nwr' + a + '["natural"="water"]', 'way' + a + '["waterway"="river"]', 'nwr' + a + '["natural"~"peak|cliff|bare_rock"]', 'nwr' + a + '["landuse"~"farmland|allotments|meadow|orchard"]', 'nwr' + a + '["leisure"="park"]', 'nwr' + a + '["tourism"="viewpoint"]', 'nwr' + a + '["man_made"="observatory"]', 'nwr' + a + '["aeroway"="aerodrome"]', 'nwr' + a + '["railway"="station"]', 'nwr' + a + '["historic"~"monument|memorial|ruins|castle"]', 'nwr' + a + '["amenity"~"library|marketplace|townhall"]', 'nwr' + a + '["leisure"="garden"]'].join(';') + ';);out center 600;';
  let els = [];
  try { const j = await getJSON('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q) }, 9000); if (j && j.elements) els = j.elements; } catch (e) {}
  const pts = els.map(e => ({ t: e.tags || {}, lat: e.lat || (e.center && e.center.lat), lon: e.lon || (e.center && e.center.lon) })).filter(p => p.lat);
  const used = Object.values(state.spots).map(s => [s.lat, s.lng]);
  const far = (la, lo) => used.every(u => Math.hypot(u[0] - la, u[1] - lo) > 0.006);
  const b = L.latLngBounds([lat - 0.05, lon - 0.065], [lat + 0.05, lon + 0.065]);
  const vb = [b.getWest(), b.getNorth(), b.getEast(), b.getSouth()].join(',');
  const pb = [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()].join(',');
  let found = 0;
  if (!state.pick) state.pick = pickWords();
  for (const [key, label] of REGIONS) {
    if (!state.pick.includes(key)) continue;
    if (state.spots[key]) continue;
    $('ww-buildstatus').textContent = 'Finding a place for ' + label + ' in ' + state.place.name + '…';
    let spot = null;
    if (LAND[key] && pts.length) {
      const c = shuffle(pts.filter(p => LAND[key](p.t) && far(p.lat, p.lon)))[0];
      if (c) { spot = L.latLng(c.lat, c.lon); placeWord(key, spot); if (c.t.name) state.names[key] = c.t.name; }
    } else if (NOM[key]) {
      for (const term of NOM[key]) {
        try {
          let list = [];
          try { const p = await getJSON('https://photon.komoot.io/api/?limit=10&q=' + encodeURIComponent(term[0]) + '&osm_tag=' + term[1] + '&bbox=' + pb, null, 8000); list = ((p && p.features) || []).map(f => ({ lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], name: (f.properties && (f.properties.name || f.properties.street)) || '' })); } catch (e) {}
          if (!list.length) { try { const r = await getJSON('https://nominatim.openstreetmap.org/search?format=json&limit=10&bounded=1&viewbox=' + vb + '&q=' + encodeURIComponent(term[0]), null, 8000); list = (r || []).map(x => ({ lat: +x.lat, lon: +x.lon, name: x.name || x.display_name.split(',')[0] })); } catch (e) {} await sleep(1100); }
          const c = shuffle(list.filter(x => b.contains([x.lat, x.lon]) && far(x.lat, x.lon)))[0];
          if (c) { spot = L.latLng(c.lat, c.lon); placeWord(key, spot); state.names[key] = c.name; break; }
        } catch (e) { await sleep(300); }
      }
    }
    if (spot) found++;
    if (!spot) {
      for (let i = 0; i < 30 && !spot; i++) {
        const northern = ['sky', 'stars', 'moon', 'air'].includes(key);
        const la = northern ? b.getNorth() - Math.random() * (b.getNorth() - b.getSouth()) * 0.3 : b.getSouth() + (0.05 + Math.random() * 0.85) * (b.getNorth() - b.getSouth());
        const lo = b.getWest() + (0.08 + Math.random() * 0.84) * (b.getEast() - b.getWest());
        if (far(la, lo) || i === 29) spot = L.latLng(la, lo);
      }
    }
    used.push([spot.lat, spot.lng]);
    if (!wordMarkers[key] || !state.spots[key]) placeWord(key, spot);
  }
  return found;
}

$('ww-auto').onclick = async () => {
  if (!state.place) return;
  $('ww-auto').disabled = true; $('ww-build').disabled = true;
  for (const k of Object.keys(state.spots)) { delete state.spots[k]; } state.pick = null; state.names = {};
  for (const k of Object.keys(wordMarkers)) { map.removeLayer(wordMarkers[k]); delete wordMarkers[k]; }
  objLayer.clearLayers(); for (const k of Object.keys(objMarkers)) delete objMarkers[k];
  [...$('ww-words').children].forEach(c => c.classList.remove('placed'));
  $('ww-s4').hidden = true; $('ww-build').textContent = 'Cast the bones →'; $('ww-build').className = '';
  await landNow();
};

/* 4. Build */
async function fromMet(word) {
  const s = await getJSON('https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&q=' + encodeURIComponent(word) + '&limit=80');
  const ids = shuffle(s.objectIDs || []).slice(0, 6);
  const got = await Promise.allSettled(ids.map(id => getJSON('https://collectionapi.metmuseum.org/public/collection/v1/objects/' + id)));
  return got.filter(g => g.status === 'fulfilled' && g.value.isPublicDomain && g.value.primaryImageSmall).map(g => { const d = g.value; return { museum: 'met', id: d.objectID, title: d.title || 'Untitled', maker: d.artistDisplayName || d.culture || '', date: d.objectDate || '', medium: d.medium || '', img: d.primaryImageSmall, url: d.objectURL, year: d.objectBeginDate, text: [d.title, d.culture, d.medium, d.classification].join(' ') }; });
}
async function fromSI(word) {
  const s = await getJSON('https://api.si.edu/openaccess/api/v1.0/category/art_design/search?rows=30&api_key=' + SI_KEY + '&q=' + encodeURIComponent(word + ' AND online_media_type:Images'));
  return (((s.response || {}).rows) || []).filter(r => !/^(NMAI|NMNH)/.test(r.unitCode || '')).map(r => {
    const d = (r.content && r.content.descriptiveNonRepeating) || {}, fr = (r.content && r.content.freetext) || {};
    const m = ((d.online_media || {}).media || []).find(x => (x.usage || {}).access === 'CC0' && x.content);
    if (!m) return null;
    const date = ((fr.date || [])[0] || {}).content || ''; const yr = String(date).match(/\d{4}/);
    return { museum: 'si', home: d.data_source || 'Smithsonian Institution', id: r.id, title: r.title || 'Untitled', maker: ((fr.name || [])[0] || {}).content || '', date, medium: ((fr.physicalDescription || [])[0] || {}).content || '', img: /deliveryService/.test(m.content) ? m.content + '&max=800' : (m.thumbnail || m.content), url: d.record_link || d.guid, year: yr ? +yr[0] : undefined, text: [r.title, (fr.topic || []).map(x => x.content).join(' '), (fr.notes || []).map(x => x.content).join(' '), (fr.objectType || []).map(x => x.content).join(' '), (fr.culture || []).map(x => x.content).join(' ')].join(' ') };
  }).filter(Boolean);
}
async function fromRIJKS(word) {
  const H = { headers: { Accept: 'application/ld+json' } };
  const s = await getJSON('https://data.rijksmuseum.nl/search/collection?imageAvailable=true&description=' + encodeURIComponent(word), H);
  const out = [];
  for (const it of shuffle((s.orderedItems || []).slice()).slice(0, 3)) {
    try {
      const o = await getJSON(it.id, H, 10000);
      const names = (o.identified_by || []).filter(x => x.type === 'Name');
      const en = names.find(x => x.language && x.language[0] && /300388277$/.test(x.language[0].id || '')) || names[0] || {};
      const text = [names.map(x => x.content).join(' '), (o.referred_to_by || []).map(x => x.content).filter(Boolean).join(' ')].join(' ');
      const vis = (o.shows || [])[0]; if (!vis) continue;
      const v = await getJSON(vis.id, H, 10000); const dg = (v.digitally_shown_by || [])[0]; if (!dg) continue;
      const dd = await getJSON(dg.id, H, 10000); const ap = ((dd.access_point || [])[0] || {}).id; if (!ap) continue;
      const page = (o.subject_of || []).map(x => (((x.digitally_carried_by || [])[0] || {}).access_point || [])[0]).filter(Boolean).map(x => x.id).find(u => /rijksmuseum\.nl/.test(u)) || it.id;
      const date = ((((o.produced_by || {}).timespan || {}).identified_by) || []).map(x => x.content)[0] || ''; const yr = String(date).match(/\d{4}/);
      out.push({ museum: 'rijks', id: it.id, title: en.content || 'Untitled', maker: '', date, medium: '', img: ap.replace('/full/max/', '/full/800,/'), url: page, year: yr ? +yr[0] : undefined, text });
      break;
    } catch (e) {}
  }
  return out;
}
async function fromSND(word) {
  const s = await getJSON('https://www.loc.gov/audio/?fo=json&c=30&fa=online-format:audio&q=' + encodeURIComponent(word));
  const out = [];
  for (const d of shuffle((s.results || []).filter(d => !d.access_restricted && /^no known restrictions/i.test(String((d.item && d.item.rights_advisory) || '')))).slice(0, 5)) {
    const text = [d.title, (d.subject || []).join(' '), [].concat(d.description || []).join(' '), (d.partof || []).join(' ')].join(' ');
    if (CARE.test(text) || MEDCARE.test(text) || DEATHW.test(text) || WAR.test(text)) continue;
    try {
      const it = await getJSON(String(d.id).replace(/^http:/, 'https:').replace(/\/?$/, '/') + '?fo=json', null, 10000);
      const f = (it.resources || []).flatMap(r => [].concat(...(r.files || []))).find(x => /audio\/(mp3|mpeg)/.test(x.mimetype || ''));
      if (!f) continue;
      const desc = [].concat((it.item && (it.item.summary || it.item.notes)) || d.description || []).join(' ').slice(0, 420);
      const yr = String(d.date || '').match(/\d{4}/);
      out.push({ museum: 'snd', home: 'The Library of Congress (sound recording)', id: d.id, title: d.title || 'Untitled recording', maker: (d.contributor && d.contributor[0]) || '', date: d.date || '', medium: 'Sound recording', img: waveImg(d.identifier || d.id), audio: String(f.url).replace(/^http:/, 'https:'), desc, url: String(d.url || d.id).replace(/^http:/, 'https:'), year: yr ? +yr[0] : undefined, text });
      break;
    } catch (e) {}
  }
  return out;
}
async function fromWEL(word) {
  const s = await getJSON('https://api.wellcomecollection.org/catalogue/v2/works?pageSize=25&items.locations.locationType=iiif-image&include=items,subjects,genres,contributors,production&query=' + encodeURIComponent(word));
  return (s.results || []).filter(w => w.thumbnail && w.thumbnail.url).map(w => {
    const lic = (w.items || []).flatMap(i => i.locations || []).map(l => l.license && l.license.id).filter(Boolean);
    const text = [w.title, (w.subjects || []).map(x => x.label).join(' '), (w.genres || []).map(x => x.label).join(' '), w.description || ''].join(' ');
    const date = (w.production && w.production[0] && w.production[0].dates && w.production[0].dates[0] && w.production[0].dates[0].label) || '';
    const m = String(date).match(/\d{4}/);
    return { ok: lic.some(l => /^(pdm|cc-0|cc-by)$/.test(l)) && !!m && +m[0] < 1950 && !/health|hospital|nurs|physician|doctor|surgeon|clinic|pharmac|medic|patient|organ|cell|biolog/i.test(text) && !MEDCARE.test(text) && !DEATHW.test(text), museum: 'wel', id: w.id, title: w.title || 'Untitled', maker: (w.contributors && w.contributors[0] && w.contributors[0].agent && w.contributors[0].agent.label) || '', date, medium: (w.genres || []).map(x => x.label).slice(0, 2).join(', '), img: w.thumbnail.url.replace(/\/full\/[^/]+\//, '/full/!600,600/'), url: 'https://wellcomecollection.org/works/' + w.id, year: m ? +m[0] : undefined, text };
  }).filter(o => o.ok);
}
async function fromLOC(word) {
  const kind = Math.random() < 0.7 ? 'photos' : 'maps';
  const s = await getJSON('https://www.loc.gov/' + kind + '/?fo=json&c=25&fa=online-format:image&q=' + encodeURIComponent(word));
  return (s.results || []).filter(d => d.image_url && d.image_url.length && !d.access_restricted && /^no known restrictions/i.test(String((d.item && d.item.rights_advisory) || ''))).map(d => {
    const imgs = d.image_url.map(u => String(u).split('#')[0]);
    let img = imgs[Math.min(imgs.length - 1, 2)]; if (img.startsWith('//')) img = 'https:' + img;
    const m = String(d.date || '').match(/\d{4}/); const yr = m ? +m[0] : undefined;
    return { museum: 'loc', id: d.id, title: d.title || 'Untitled', maker: (d.contributor && d.contributor[0]) || '', date: d.date || '', medium: (d.original_format || []).join(', '), img, url: d.url || d.id, year: yr, text: [d.title, (d.subject || []).join(' '), [].concat(d.description || []).join(' ')].join(' ') };
  });
}
async function fromCMA(word) {
  const s = await getJSON('https://openaccess-api.clevelandart.org/api/artworks/?cc0=1&has_image=1&limit=15&skip=' + Math.floor(Math.random() * 30) + '&q=' + encodeURIComponent(word));
  return (s.data || []).filter(d => d.images && d.images.web).map(d => ({ museum: 'cma', id: d.id, title: d.title || 'Untitled', maker: (d.creators && d.creators[0] && d.creators[0].description) || (d.culture || [])[0] || '', date: d.creation_date || '', medium: d.technique || d.type || '', img: d.images.web.url, url: d.url, year: d.creation_date_earliest, text: [d.title, (d.culture || []).join(' '), d.technique, d.description].join(' ') }));
}
async function fromHARV(word) {
  const s = await getJSON('https://api.harvardartmuseums.org/object?apikey=' + WWK.harvard + '&hasimage=1&size=20&page=' + (1 + Math.floor(Math.random() * 3)) + '&fields=id,title,primaryimageurl,imagepermissionlevel,url,people,dated,classification,culture,technique,medium,datebegin,description&keyword=' + encodeURIComponent(word));
  return (s.records || []).filter(d => d.primaryimageurl && d.imagepermissionlevel === 0).map(d => ({ museum: 'harv', id: d.id, title: d.title || 'Untitled', maker: (d.people && d.people[0] && d.people[0].name) || d.culture || '', date: d.dated || '', medium: d.medium || d.technique || d.classification || '', img: d.primaryimageurl + '?width=800', url: d.url, year: d.datebegin, text: [d.title, d.culture, d.classification, d.technique, d.medium, d.description].join(' ') }));
}
async function fromBHL(word) {
  const B = 'https://www.biodiversitylibrary.org/api3?format=json&apikey=' + WWK.bhl;
  const s = await getJSON(B + '&op=PublicationSearch&searchtype=C&searchterm=' + encodeURIComponent(word));
  const items = shuffle((s.Result || []).filter(x => x.ItemID && parseInt(x.PublicationDate) < 1900)).slice(0, 4);
  for (const it of items) {
    const m = await getJSON(B + '&op=GetItemMetadata&pages=t&id=' + it.ItemID);
    const I = (m.Result || [])[0];
    if (!I) continue;
    const pages = (I.Pages || []).filter(p => (p.PageTypes || []).some(t => /Illustration|Plate/i.test(t.PageTypeName)));
    if (!pages.length) continue;
    const who = (it.Authors || []).map(a => a.Name).filter(Boolean)[0] || '';
    return pages.map(p => ({ museum: 'bhl', id: p.PageID, title: it.Title || 'Untitled', maker: who, date: it.PublicationDate || '', medium: 'Illustrated page, ' + (it.Genre || 'book').toLowerCase(), img: 'https://www.biodiversitylibrary.org/pagethumb/' + p.PageID + ',600,800', url: p.PageUrl || ('https://www.biodiversitylibrary.org/page/' + p.PageID), year: parseInt(it.PublicationDate), home: I.HoldingInstitution ? 'Biodiversity Heritage Library, from ' + I.HoldingInstitution : 'Biodiversity Heritage Library', text: [it.Title, it.Genre, word].join(' ') }));
  }
  return [];
}
async function fromNASA(word) {
  const s = await getJSON('https://images-api.nasa.gov/search?media_type=image&page_size=40&q=' + encodeURIComponent(word));
  return ((s.collection && s.collection.items) || []).map(it => { const d = (it.data || [])[0] || {}, l = (it.links || []).find(x => x.render === 'image'); return { d, l }; }).filter(x => x.l && x.d.nasa_id).map(({ d, l }) => ({ museum: 'nasa', id: d.nasa_id, title: d.title || 'Untitled', maker: d.photographer || d.center || 'NASA', date: (d.date_created || '').slice(0, 10), medium: 'Photograph', img: l.href.replace(/^http:/, 'https:'), url: 'https://images.nasa.gov/details/' + encodeURIComponent(d.nasa_id), year: parseInt(d.date_created), text: [d.title, d.description, (d.keywords || []).join(' ')].join(' ') }));
}
async function fromEUR(word) {
  const s = await getJSON('https://api.europeana.eu/record/v2/search.json?wskey=' + WWK.europeana + '&qf=TYPE:IMAGE&reusability=open&media=true&thumbnail=true&rows=30&start=' + (1 + Math.floor(Math.random() * 40)) + '&query=' + encodeURIComponent(word));
  const str = a => [].concat(a || []).filter(x => typeof x === 'string' && !/^https?:/.test(x));
  return (s.items || []).filter(x => (x.edmPreview || [])[0] && x.guid).map(x => { const prov = str(x.dataProvider)[0] || ''; const yr = String((x.year || [])[0] || '').match(/\d{4}/); return { museum: 'eur', home: prov ? 'Europeana, from ' + prov : 'Europeana', id: x.id, title: str(x.title)[0] || 'Untitled', maker: str(x.dcCreator)[0] || '', date: (x.year || [])[0] || '', medium: str(x.dcTypeLangAware && x.dcTypeLangAware.en || x.dcType)[0] || '', img: String(x.edmPreview[0]).replace(/^http:/, 'https:'), url: String(x.guid).replace(/^http:/, 'https:'), year: yr ? +yr[0] : undefined, text: [str(x.title).join(' '), str(x.dcDescription).join(' '), str(x.dcSubject).join(' '), prov].join(' ') }; });
}
async function fromIA(word) {
  const q = '(title:(' + word + ') OR subject:(' + word + ')) AND mediatype:audio AND licenseurl:(*publicdomain*)';
  const s = await getJSON('https://archive.org/advancedsearch.php?q=' + encodeURIComponent(q) + '&fl%5B%5D=identifier&fl%5B%5D=title&rows=30&output=json');
  for (const d of shuffle(((s.response && s.response.docs) || []).slice()).slice(0, 4)) {
    try {
      const m = await getJSON('https://archive.org/metadata/' + encodeURIComponent(d.identifier), null, 10000);
      const md = m.metadata || {};
      if (!/publicdomain/i.test(md.licenseurl || '')) continue;
      const f = (m.files || []).find(x => /\.mp3$/i.test(x.name || ''));
      if (!f) continue;
      const desc = String([].concat(md.description || '').join(' ')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 420);
      const text = [md.title, [].concat(md.subject || []).join(' '), desc].join(' ');
      if (CARE.test(text) || MEDCARE.test(text) || DEATHW.test(text) || WAR.test(text)) continue;
      const yr = String(md.date || md.year || '').match(/\d{4}/);
      return [{ museum: 'ia', home: 'Internet Archive (sound recording)', id: d.identifier, title: [].concat(md.title || d.title || 'Untitled recording')[0], maker: [].concat(md.creator || '')[0], date: [].concat(md.date || '')[0], medium: 'Sound recording', img: waveImg(d.identifier || d.id), audio: 'https://archive.org/download/' + encodeURIComponent(d.identifier) + '/' + encodeURIComponent(f.name), desc, url: 'https://archive.org/details/' + encodeURIComponent(d.identifier), year: yr ? +yr[0] : undefined, text }];
    } catch (e) {}
  }
  return [];
}
let soundTaken = 0, takenBy = {};
const CAP = m => m === 'nasa' ? 1 : 2;
const BORING = /briefing|press conference|news conference|general sessions?|\bsession\b|conference|webinar|meeting|ceremony|award|headshot|interview|lecture|panel discussion|program update|\bupdate\b|officials?\b|administrator|press release/i;
const PEOPLEPHOTO = /portrait|group of|\b(men|women|man|woman|boys?|girls?|children|family|crowd|people|members|delegat\w*|workers?|students?|soldiers?|team|crew|astronauts?)\b|\bmr\.|\bmrs\.|\bmiss\b|posed|\bwith (his|her) \w+|smiling/i;
const NASAKEEP = /earth|moon|lunar|planet|nebula|galax|\bstars?\b|aurora|\bsun\b|solar|cloud|storm|hurricane|\bsky\b|horizon|ocean|comet|mars|saturn|jupiter|venus|eclipse|lightning|volcano|glacier|\bice\b|desert|river|coast|city lights|milky way|sunrise|sunset|cosmic/i;
async function find(region) {
  const [, , words, test] = region;
  for (const w of shuffle(words)) for (const m of shuffle(['met', 'cma', 'loc', 'wel', 'si', 'rijks', 'snd', 'harv', 'bhl', 'ia', 'eur'].concat(/^(sky|stars|moon)$/.test(region[0]) ? ['nasa'] : []))) {
    if ((m === 'snd' || m === 'ia') && soundTaken >= 2) continue;
    if ((takenBy[m] || 0) >= CAP(m)) continue;
    try {
      const list = (await ({ met: fromMet, cma: fromCMA, loc: fromLOC, wel: fromWEL, si: fromSI, rijks: fromRIJKS, snd: fromSND, harv: fromHARV, bhl: fromBHL, nasa: fromNASA, ia: fromIA, eur: fromEUR })[m](w)).filter(o => !CARE.test(o.text) && !medBlock(o) && !WAR.test(o.text) && !BORING.test(o.title || '') && !((o.museum === 'nasa' || o.museum === 'loc') && PEOPLEPHOTO.test(o.title || '')) && !(o.museum === 'nasa' && (!NASAKEEP.test(o.title + ' ' + (o.text || '')) || /briefing|press conference|news conference|portrait|administrator/i.test(o.text || ''))) && !state.objs.some(p => p.museum === o.museum && p.id === o.id) && (!test || test(o)));
      if (list.length) { const o = pick(list); if (o.audio) { if (soundTaken >= 2) continue; soundTaken++; } if ((takenBy[m] || 0) >= CAP(m)) continue; takenBy[m] = (takenBy[m] || 0) + 1; return o; }
    } catch (e) {}
  }
  return null;
}
const objMarkers = {};
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function showObj(key, o) {
  const label = REGIONS.find(r => r[0] === key)[1];
  const html = '<div class="obj' + (key === 'feel' ? ' me' : '') + '"><div class="glow" style="background-image:url(&quot;' + esc(o.img) + '&quot;)"></div><button type="button" aria-label="' + esc(o.title) + ', lives at ' + esc((o.home || MUSEUMS[o.museum])) + '"><img alt="" src="' + esc(o.img) + '"></button><span class="tag">' + esc(label) + (MEANING[key] ? '<em>' + esc(MEANING[key]) + '</em>' : '') + '</span></div>';
  if (objMarkers[key]) objLayer.removeLayer(objMarkers[key]);
  const m = L.marker(state.spots[key], { draggable: true, icon: L.divIcon({ className: '', html, iconSize: null }), keyboard: false }).addTo(objLayer);
  objMarkers[key] = m;
  m.on('click', () => openCard(o));
  if (state.moved && state.moved[key]) setTimeout(() => markMoved(key), 0);
  m.on('dragend', async () => { state.spots[key] = m.getLatLng(); delete state.names[key]; markMoved(key); if (wordMarkers[key]) wordMarkers[key].setLatLng(m.getLatLng()); await resolveNames(); renderPostcard(); });
  const el = m.getElement();
  el.querySelector('button').onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openCard(o); } };
  const img = el.querySelector('img');
  const go = () => requestAnimationFrame(() => el.querySelector('.obj').classList.add('in'));
  if (img.complete) go(); else img.onload = go;
  if (wordMarkers[key]) map.removeLayer(wordMarkers[key]);
}
let curObj = null;
async function refind(key) {
  const r = REGIONS.find(x => x[0] === key); if (!r || !state.spots[key]) return null;
  const old = state.objs.find(o => o.key === key);
  soundTaken = state.objs.filter(x => x.audio && x !== old).length;
  const o = await find(r); if (!o) return null;
  o.region = r[1]; o.key = key;
  if (old) state.objs.splice(state.objs.indexOf(old), 1, o); else state.objs.push(o);
  showObj(key, o); renderPostcard(); return o;
}
function openCard(o) {
  curObj = o; $('ww-another').hidden = !o.key; $('ww-another').disabled = false; $('ww-another').textContent = 'Find another for ' + (o.region || 'this pin');
  $('ww-cimg').src = o.img; $('ww-cimg').alt = o.title;
  $('ww-ctitle').textContent = o.title;
  $('ww-cmaker').textContent = [o.maker, o.date].filter(Boolean).join(', ');
  $('ww-cmedium').textContent = o.medium;
  $('ww-cmean').textContent = o.key ? [o.region, MEANING[o.key], state.names[o.key]].filter(Boolean).join('  ·  ') : '';
  $('ww-clives').textContent = 'Lives at ' + String(o.home || MUSEUMS[o.museum]).replace(/ \(sound recording\)$/, '') + '.';
  const au = $('ww-caudio'); au.innerHTML = '';
  if (o.audio) { const a = document.createElement('audio'); a.controls = true; a.preload = 'none'; a.src = o.audio; a.style.cssText = 'width:100%;margin:12px 0 8px'; const p = document.createElement('p'); p.textContent = String(o.desc || '').replace(/^index data:\s*/i, ''); const k = document.createElement('p'); k.className = 'listen'; k.textContent = 'Listen'; a.preload = 'metadata'; au.append(k, a, p); }
  if (o.audio) $('ww-cimglink').removeAttribute('href'); else $('ww-cimglink').href = o.url; $('ww-card').classList.toggle('is-sound', !!o.audio); $('ww-cgo').href = o.url;
  $('ww-cgo').textContent = 'See it in the collection ↗';
  $('ww-card').classList.add('on'); $('ww-shade').classList.add('on'); $('ww-x').focus();
}

let revealQ = [], revealing = null;
function showSpot(key, o) {
  const r = REGIONS.find(x => x[0] === key);
  $('ww-spotimg').src = o.img; $('ww-spotw').textContent = r ? r[1] : '';
  $('ww-spotm').textContent = MEANING[key] || ''; $('ww-spott').textContent = shortTitle(o) + ' · lives at ' + (o.home || MUSEUMS[o.museum]);
  const sp = $('ww-spot'); sp.classList.remove('fly'); sp.hidden = false; void sp.offsetWidth; requestAnimationFrame(() => sp.classList.add('on'));
}
function hideSpot() { const sp = $('ww-spot'); sp.classList.remove('on'); }
function flySpot(ll) {
  const sp = $('ww-spot');
  if (map && ll && sp.offsetParent) { const p = map.latLngToContainerPoint(ll), m = $('ww-map').getBoundingClientRect(), w = sp.offsetParent.getBoundingClientRect(); sp.style.setProperty('--tx', (p.x + m.left - w.left - w.width / 2).toFixed(0) + 'px'); sp.style.setProperty('--ty', (p.y + m.top - w.top - w.height / 2 - 60).toFixed(0) + 'px'); }
  sp.classList.remove('on'); sp.classList.add('fly');
}
function reveal(key, o) { revealQ.push([key, o]); if (!revealing) revealing = (async () => { while (revealQ.length) { const [k, ob] = revealQ.shift(); showSpot(k, ob); await sleep(1700); flySpot(state.spots[k]); await sleep(550); showObj(k, ob); await sleep(200); } $('ww-spot').hidden = true; revealing = null; })(); return revealing; }
const BONE_SVG = v => '<svg viewBox="0 0 64 44" aria-hidden="true"><defs><radialGradient id="bg' + v + '" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fbf4e2"/><stop offset=".55" stop-color="#d8c9a4"/><stop offset="1" stop-color="#8f7c56"/></radialGradient></defs><path d="M5 22C3 12 12 6 20 9C24 5 31 7 32 10C34 6 41 5 44 9C52 6 61 12 59 22C61 31 53 38 45 35C41 39 34 38 32 34C29 38 23 39 20 35C12 38 3 32 5 22Z" fill="url(#bg' + v + ')" stroke="#6e5d3c" stroke-width="1.1"/><path d="M20 13C24 18 24 27 20 32M44 13C40 18 40 27 44 32M28 12C30 15 34 15 36 12"  fill="none" stroke="#8a7650" stroke-width="1" stroke-opacity=".7"/><text x="32" y="27" text-anchor="middle" font-family="Special Elite, Courier New, monospace" font-size="13" fill="#4a3a1e">' + v + '</text></svg>';
function throwBone() { const r = Math.random(); return r < .1 ? 1 : r < .5 ? 3 : r < .9 ? 4 : 6; }
let vibeMarker = null;
async function castBones() {
  const vals = [throwBone(), throwBone(), throwBone(), throwBone()], cloth = $('ww-bonecloth');
  $('ww-ovk').textContent = 'STEP 2 OF 4 \u00b7 CASTING THE BONES'; $('ww-ovt').textContent = 'The bones are cast\u2026'; $('ww-buildstatus').textContent = '';
  cloth.innerHTML = vals.map((v, i) => '<span class="bone" style="--r0:' + (Math.random() * 720 - 360).toFixed(0) + 'deg;--r1:' + (Math.random() * 60 - 30).toFixed(0) + 'deg;--x:' + (Math.random() * 30 - 15).toFixed(0) + 'px;animation-delay:' + (i * 0.12).toFixed(2) + 's">' + BONE_SVG(v) + '</span>').join('');
  $('ww-boner').textContent = ''; $('ww-bones').hidden = false;
  await sleep(1900);
  const all = new Set(vals).size === 4, dogs = vals.every(v => v === 1);
  const sum = vals.reduce((a, b) => a + b, 0);
  $('ww-boner').textContent = 'The bones fell ' + vals.join(' \u00b7 ') + (all ? '. The Venus throw.' : dogs ? '. The Dog throw.' : '.');
  state.bones = vals;
  // where the bones point: inside the area the words cover
  const pts = Object.values(state.spots), b = L.latLngBounds(pts), c = b.getCenter();
  const ang = (vals[0] * 60 + vals[1] * 30 + vals[2] * 15 + vals[3] * 7.5) * Math.PI / 180, rad = .15 + (sum - 4) / 20 * .55;
  const ll = L.latLng(c.lat + Math.sin(ang) * rad * (b.getNorth() - b.getSouth()) / 2, c.lng + Math.cos(ang) * rad * (b.getEast() - b.getWest()) / 2);
  state.vibe = { ll, name: '' };
  if (vibeMarker) map.removeLayer(vibeMarker);
  vibeMarker = L.marker(ll, { interactive: false, keyboard: false, icon: L.divIcon({ className: '', html: '<span class="vibe"><i></i><i></i><i></i><b>something vibrates here</b></span>', iconSize: null }) }).addTo(map);
  $('ww-ovt').textContent = 'The bones point to a place in your city where something vibrates. The archives will answer it too.';
  getJSON('https://photon.komoot.io/reverse?lat=' + ll.lat + '&lon=' + ll.lng, null, 8000).then(pr => { const q = (pr && pr.features && pr.features[0] && pr.features[0].properties) || {}; state.vibe.name = q.name || q.street || q.district || ''; }).catch(() => {});
  await sleep(2600);
  $('ww-bones').hidden = true;
}
async function build() {
  if (!state.place) return;
  if (!state.objs.length && !needWords() && !Object.keys(state.moved || {}).length) { $('ww-buildstatus').textContent = 'Move at least one word to where it lives in your life first. Drag it, or tap it and then tap the map.'; demoWord(); return; }
  $('ww-build').disabled = true; $('ww-auto').disabled = true;
  if (needWords()) await landNow();
  if (!state.bones) await castBones();
  $('ww-build').disabled = true; $('ww-auto').disabled = true;
  const keys = REGIONS.filter(r => state.spots[r[0]]);
  map.fitBounds(L.latLngBounds(keys.map(r => state.spots[r[0]])).pad(0.2));
  $('ww-see').hidden = true; $('ww-ovk').textContent = 'STEP 2 OF 4 \u00b7 THE COLLECTIONS ANSWER'; $('ww-ovt').textContent = 'The bones have spoken. The archives are being searched…'; $('ww-ovrip').hidden = false; $('ww-buildstatus').textContent = '';
  objLayer.clearLayers(); for (const k of Object.keys(objMarkers)) delete objMarkers[k]; state.objs = []; soundTaken = 0; takenBy = {};
  for (const k of Object.keys(wordMarkers)) { if (!map.hasLayer(wordMarkers[k])) wordMarkers[k].addTo(map); const w = wordMarkers[k].getElement(); if (w) w.querySelector('.wlabel').classList.add('wait'); }
  const order = shuffle(keys.slice()); let done = 0;
  const worker = async () => { while (order.length) { const r = order.shift(); const o = await find(r); done++; if (o) { o.title = String(o.title || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(); o.region = r[1]; o.key = r[0]; state.objs.push(o); reveal(r[0], o); } else if (wordMarkers[r[0]]) { const w = wordMarkers[r[0]].getElement(); if (w) w.querySelector('.wlabel').classList.remove('wait'); } $('ww-buildstatus').textContent = done + ' of ' + keys.length + ' words have found their object. Tap any object on the map to see it closer.'; } };
  const vibeP = state.vibe ? find(['vibe', 'Vibrating', shuffle(['bell', 'drum', 'dance', 'music', 'lightning', 'echo', 'wave', 'song', 'harp', 'thunder', 'resonance', 'firefly']).slice(0, 5), null]).catch(() => null) : null;
  await Promise.all([worker(), worker(), worker(), worker(), worker(), resolveNames()]);
  while (revealing) await revealing;
  state.vibeObj = null;
  if (state.vibe) {
    $('ww-buildstatus').textContent = 'And the vibrating place\u2026';
    const o = await vibeP;
    if (o) {
      o.title = String(o.title || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(); o.region = 'Vibrating'; o.key = 'vibe'; state.vibeObj = o; state.names.vibe = state.vibe.name || '';
      $('ww-spotimg').src = o.img; $('ww-spotw').textContent = 'Vibrating'; $('ww-spotm').textContent = ''; $('ww-spott').textContent = shortTitle(o) + ' \u00b7 lives at ' + (o.home || MUSEUMS[o.museum]);
      const sp = $('ww-spot'); sp.classList.remove('fly'); sp.hidden = false; void sp.offsetWidth; requestAnimationFrame(() => sp.classList.add('on')); await sleep(1700); flySpot(state.vibe.ll); await sleep(650); sp.hidden = true; sp.classList.remove('fly');
    }
  }
  $('ww-ovt').textContent = 'Your memento is ready.'; $('ww-ovrip').hidden = true;
  $('ww-buildstatus').textContent = state.objs.length + ' objects from ' + new Set(state.objs.map(o => o.museum)).size + ' collections now live on your map. Tap any one to see it up close, then see your memento.';
  $('ww-build').disabled = false; $('ww-auto').disabled = false;
  $('ww-build').textContent = 'Try other objects'; $('ww-build').className = 'ghost'; $('ww-see').className = ''; $('ww-see').hidden = false;
  $('ww-see').parentNode.prepend($('ww-see'));
  renderPostcard();
}

/* 5. Postcard */
async function resolveNames() {
  for (const [key] of REGIONS) {
    const p = state.spots[key]; if (!p || state.names[key]) continue;
    let label = '';
    try {
      const pr = await getJSON('https://photon.komoot.io/reverse?lat=' + p.lat + '&lon=' + p.lng, null, 8000);
      const q = (pr && pr.features && pr.features[0] && pr.features[0].properties) || {};
      const here = q.name || q.street || '', hood = q.district || q.locality || q.city || '';
      label = [here, hood].filter(Boolean).filter((x, i, s) => s.indexOf(x) === i).join(', ');
    } catch (e) {}
    if (!label) {
      try {
        const r = await getJSON('https://nominatim.openstreetmap.org/reverse?format=json&zoom=17&lat=' + p.lat + '&lon=' + p.lng, null, 8000);
        const a = (r && r.address) || {};
        const hood = a.neighbourhood || a.quarter || a.suburb || a.hamlet || a.village || a.town || '';
        const here = (r && r.name && r.name !== a.road ? r.name : '') || a.road || a.water || a.natural || '';
        label = [here, hood].filter(Boolean).filter((x, i, s) => s.indexOf(x) === i).join(', ') || a.city || a.county || '';
      } catch (e) {}
      await sleep(1100);
    }
    state.names[key] = label;
    await sleep(250);
  }
}
function renderPostcard() {
  if (!state.objs.length) return;
  const city = state.place.name.split(',')[0].trim();
  const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  $('ww-pcfrom').textContent = city; $('ww-pccap').textContent = city; $('ww-pccapd').textContent = date;
  $('ww-pcfeel').textContent = (state.feeling ? 'Feeling ' + state.feeling + '  \u00b7  ' : '') + date;
  $('ww-pcurl').textContent = SITE;
  $('ww-pcnote').textContent = $('ww-note').value;
  const idx = $('ww-pcgrid'); idx.innerHTML = '';
  const list = [];
  for (const [key, label] of REGIONS) {
    const o = state.objs.find(x => x.region === label); if (!o || !state.spots[key]) continue;
    list.push({ key, label, o, ll: state.spots[key] });
    const row = document.createElement('div'), b = document.createElement('b'), sp = document.createElement('span');
    row.className = 'ix'; row.dataset.i = list.length - 1; row.onclick = () => openCard(o);
    const th = document.createElement('img'); th.alt = ''; th.src = o.img;
    const tx = document.createElement('span'), l1 = document.createElement('span'), l2 = document.createElement('span'); tx.className = 'ixt'; l1.className = 'l1'; l2.className = 'l2';
    l2.textContent = (o.title || 'Untitled') + '  \u00b7  lives at ' + String(o.home || MUSEUMS[o.museum] || '').replace(/ \(sound recording\)$/, '');
    b.textContent = key === 'feel' ? 'FEELING' : label.toUpperCase(); if (MEANING[key]) { const mi = document.createElement('i'); mi.textContent = MEANING[key]; sp.append(mi, document.createTextNode(state.names[key] ? '  \u00b7  ' + state.names[key] : '')); } else sp.textContent = state.names[key] || ''; l1.append(b, sp); tx.append(l1, l2); row.append(th, tx); idx.append(row);
  }
  $('ww-pccredit').textContent = 'Objects: ' + [...new Set(list.map(i => i.o.home || MUSEUMS[i.o.museum]))].join(' \u00b7 ') + '. Map \u00a9 OpenStreetMap contributors.';
  const box = $('ww-pcmapbox'); box.innerHTML = '';
  if (!list.length) return;
  const W = 900, H = 600, padX = 110, padT = 120, padB = 60;
  let z = 16, px = [];
  for (; z >= 8; z--) {
    px = list.map(i => map.project(i.ll, z));
    const xs = px.map(p => p.x), ys = px.map(p => p.y);
    if (Math.max(...xs) - Math.min(...xs) <= W - 2 * padX && Math.max(...ys) - Math.min(...ys) <= H - padT - padB) break;
  }
  const xs = px.map(p => p.x), ys = px.map(p => p.y);
  const ox = (Math.min(...xs) + Math.max(...xs)) / 2 - W / 2;
  const oy = (Math.min(...ys) + Math.max(...ys)) / 2 - (padT + (H - padT - padB) / 2);
  state.pcProj = { z, ox, oy, W, H };
  const tl = document.createElement('div'); tl.className = 'pc-tiles';
  const n = 2 ** z;
  for (let tx = Math.floor(ox / 256); tx <= Math.floor((ox + W) / 256); tx++) for (let ty = Math.floor(oy / 256); ty <= Math.floor((oy + H) / 256); ty++) {
    if (ty < 0 || ty >= n) continue;
    const im = document.createElement('img'); im.alt = '';
    im.src = 'https://tile.openstreetmap.org/' + z + '/' + (((tx % n) + n) % n) + '/' + ty + '.png';
    im.style.cssText = 'left:' + ((tx * 256 - ox) / W * 100) + '%;top:' + ((ty * 256 - oy) / H * 100) + '%;width:' + (25600 / W) + '%;height:' + (25600 / H) + '%';
    tl.append(im);
  }
  box.append(tl);
  const PAL = { Calm: ['#7d8fa8', '#a9b8cc', '#c9d3df', '#6a7f9c'], Joy: ['#e8b98f', '#f2d3a8', '#a9b8cc', '#e7a7a0'], Hope: ['#9fb6c9', '#e9cfa8', '#c4d4c0', '#7d8fa8'], Longing: ['#6a5f86', '#9a8fb4', '#c9b8cc', '#7d8fa8'], Wonder: ['#5b6fa0', '#9a8fb4', '#d9b8a6', '#2f3e63'], Tender: ['#e2b6b0', '#f0d6cc', '#b9c4d6', '#c99fa8'], Grief: ['#5d6270', '#8b8f9c', '#b3b0b8', '#3e4250'], Restless: ['#c07a5a', '#6a5f86', '#d9a07a', '#4b5d7a'], Grateful: ['#d9b77a', '#a9b8cc', '#e8cfa0', '#8a9a6c'], Tired: ['#8b8fa6', '#b8b6c4', '#d6cfd2', '#6d7088'] };
  const pal = PAL[state.feeling ? moodOf(state.feeling) : FEELINGS[Math.floor(Math.random() * FEELINGS.length)]] || PAL.Calm, fid = 'wc' + Date.now(), seed = Math.floor(Math.random() * 999);
  let wash = '<svg class="pc-wash" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs><filter id="' + fid + '" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="' + seed + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="80"/><feGaussianBlur stdDeviation="7"/></filter><filter id="' + fid + 'e"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="' + (seed + 7) + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="40"/><feGaussianBlur stdDeviation="1.4"/></filter></defs><g filter="url(#' + fid + ')">';
  for (let k = 0; k < 9; k++) wash += '<ellipse cx="' + (Math.random() * W).toFixed(0) + '" cy="' + (20 + Math.random() * 200).toFixed(0) + '" rx="' + (110 + Math.random() * 150).toFixed(0) + '" ry="' + (45 + Math.random() * 70).toFixed(0) + '" fill="' + pal[k % pal.length] + '" fill-opacity="' + (0.28 + Math.random() * 0.3).toFixed(2) + '"/>';
  wash += '</g><g filter="url(#' + fid + 'e)" fill="none">';
  for (let k = 0; k < 3; k++) wash += '<path d="M' + (-20) + ' ' + (60 + k * 55 + Math.random() * 30).toFixed(0) + ' C ' + (W * 0.3).toFixed(0) + ' ' + (30 + Math.random() * 160).toFixed(0) + ', ' + (W * 0.6).toFixed(0) + ' ' + (60 + Math.random() * 160).toFixed(0) + ', ' + (W + 20) + ' ' + (50 + k * 50 + Math.random() * 30).toFixed(0) + '" stroke="' + pal[(k + 1) % pal.length] + '" stroke-opacity=".55" stroke-width="' + (6 + Math.random() * 10).toFixed(0) + '"/>';
  wash += '</g></svg>';
  box.insertAdjacentHTML('beforeend', wash);
  const base = px.map(p => ({ x: p.x - ox, y: p.y - oy }));
  const head = base.map(p => ({ x: p.x, y: p.y - 34 }));
  for (let it = 0; it < 80; it++) for (let a = 0; a < head.length; a++) for (let c = a + 1; c < head.length; c++) {
    const dx = head[c].x - head[a].x, dy = head[c].y - head[a].y, d = Math.hypot(dx, dy) || 0.01, m = 74;
    if (d < m) { const k = (m - d) / 2 / d; head[a].x -= dx * k; head[a].y -= dy * k; head[c].x += dx * k; head[c].y += dy * k; }
  }
  head.forEach(h => { h.x = Math.max(40, Math.min(W - 120, h.x)); h.y = Math.max(76, Math.min(H - 12, h.y)); });
  const order = [0]; const left = base.map((_, i) => i).slice(1);
  while (left.length) { const p = base[order[order.length - 1]]; let bi = 0; left.forEach((q, j) => { if (Math.hypot(base[q].x - p.x, base[q].y - p.y) < Math.hypot(base[left[bi]].x - p.x, base[left[bi]].y - p.y)) bi = j; }); order.push(left.splice(bi, 1)[0]); }
  let svg = '<svg class="pc-svg" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">';
  svg += '<polyline points="' + order.map(i => base[i].x.toFixed(1) + ',' + base[i].y.toFixed(1)).join(' ') + '" fill="none" stroke="#c1121f" stroke-width="1.6" stroke-dasharray="4 4"/>';
  base.forEach((p, i) => { svg += '<line x1="' + p.x.toFixed(1) + '" y1="' + p.y.toFixed(1) + '" x2="' + head[i].x.toFixed(1) + '" y2="' + head[i].y.toFixed(1) + '" stroke="#222" stroke-width="1.3"/>'; });
  base.forEach(p => { svg += '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="3.6" fill="#c1121f" stroke="#fff" stroke-width="1"/>'; });
  svg += '</svg>';
  box.insertAdjacentHTML('beforeend', svg);
  list.forEach((it, i) => {
    const pin = document.createElement('div'); pin.className = 'pc-pin' + (it.key === 'feel' ? ' me' : '');
    pin.style.left = (head[i].x / W * 100) + '%'; pin.style.top = (head[i].y / H * 100) + '%';
    const im = document.createElement('img'); im.src = it.o.img; im.alt = it.o.title;
    const b = document.createElement('b'); b.textContent = it.label.toUpperCase();
    pin.append(im, b); box.append(pin); it.mx = base[i].x / W; it.my = base[i].y / H;
  });
  $('ww-s4').hidden = false; reach(3); renderExplore(); renderYours(list);
}
const STATUS_T = 'Type your label. Press Return for a new line, up to three lines. Drag ⠿ to move it anywhere.';
const fitNote = (n = $('ww-note')) => {
  let v = n.value.split('\n'); if (v.length > 3) n.value = v.slice(0, 3).join('\n');
  const lh = parseFloat(getComputedStyle(n).lineHeight) || 20, max = lh * 3 + 2;
  n.style.height = 'auto';
  while (n.scrollHeight > max && n.value.length) { n.value = n.value.slice(0, -1); }
  n.style.height = Math.min(n.scrollHeight, max) + 'px';
  n.closest('.tab-tag').classList.toggle('empty', !n.value.trim());
};
function wireTag(tag) {
  const n = tag.querySelector('textarea'); let st = null;
  n.addEventListener('input', () => { prepMem(); fitNote(n); if (n.id === 'ww-note') $('ww-pcnote').textContent = n.value; });
  n.addEventListener('keydown', e => { if (e.key === 'Enter') { const lh = parseFloat(getComputedStyle(n).lineHeight) || 20; if (n.value.split('\n').length >= 3 || n.scrollHeight > lh * 2.5) e.preventDefault(); } });
  n.addEventListener('focus', () => { $('ww-sig').classList.remove('glow'); $('ww').classList.add('penmode'); $('ww-pcstatus').textContent = STATUS_T; });
  n.addEventListener('blur', () => { $('ww').classList.remove('penmode'); const k = $('ww-pc').querySelectorAll('.tab-tag').length; $('ww-pcstatus').textContent = n.value ? 'Drag ⠿ to place your label anywhere' + (k < 3 ? ', or press Type a label again for another' : '') + '. Then save or share.' : ''; });
  const down = e => { if (e.target.closest('textarea') || e.target.closest('button')) return; const pc = $('ww-pc').getBoundingClientRect(), r = tag.getBoundingClientRect(); st = { x: e.clientX - r.left, y: e.clientY - r.top, pc }; tag.classList.add('dragging'); tag.setPointerCapture(e.pointerId); e.preventDefault(); };
  const move = e => { if (!st) return; const pc = st.pc, w = tag.offsetWidth, h = tag.offsetHeight; const x = Math.max(0, Math.min(pc.width - w, e.clientX - pc.left - st.x)), y = Math.max(0, Math.min(pc.height - h, e.clientY - pc.top - st.y)); tag.style.left = (x / pc.width * 100) + 'cqw'; tag.style.top = (y / pc.width * 100) + 'cqw'; };
  const up = () => { if (st) prepMem(); st = null; tag.classList.remove('dragging'); };
  tag.addEventListener('pointerdown', down); tag.addEventListener('pointermove', move); tag.addEventListener('pointerup', up); tag.addEventListener('pointercancel', up);
}
wireTag($('ww-tag'));
function newLabel() {
  const tags = [...$('ww-pc').querySelectorAll('.tab-tag')];
  const empty = tags.find(t => !t.querySelector('textarea').value.trim());
  if (empty) { empty.querySelector('textarea').focus(); return; }
  if (tags.length >= 3) { $('ww-pcstatus').textContent = 'You have three labels, the most a memento can hold. Drag them where you like, then save or share.'; return; }
  const t = $('ww-tag').cloneNode(true), k = tags.length;
  t.removeAttribute('id'); t.classList.add('extra', 'empty'); t.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
  t.querySelectorAll('button').forEach(b => b.remove());
  const n = t.querySelector('textarea'); n.value = ''; n.style.height = '';
  const base = tags[tags.length - 1]; t.style.left = 'calc(' + (base.style.left || '36cqw') + ' + 2cqw)'; t.style.top = 'calc(' + (base.style.top || '13.6cqw') + ' + 7cqw)';
  $('ww-pc').append(t); wireTag(t); n.focus();
}
const loadJS = u => new Promise((ok, no) => { if (document.querySelector('script[src="' + u + '"]')) return ok(); const sc = document.createElement('script'); sc.src = u; sc.onload = ok; sc.onerror = no; document.head.append(sc); });
const viaRelay = u => !u || /^data:|openstreetmap\.org|nasa\.gov|wellcomecollection\.org|europeana\.eu|harvard\.edu|wsrv\.nl/.test(u) ? u : 'https://wsrv.nl/?url=' + encodeURIComponent(u);
const escH = t => String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const H2I = 'https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js';
const memName = ext => 'Memento Terrae ' + state.place.name.split(',')[0].trim().replace(/[^\p{L}\p{N} ]/gu, '').trim() + '.' + ext;
async function memImage(type) {
  const pc = $('ww-pc'), note = $('ww-note'), ph = note.placeholder, swapped = [];
  await loadJS(H2I);
  try {
    pc.querySelectorAll('img').forEach(im => { const r = viaRelay(im.src); if (r !== im.src) { swapped.push([im, im.src]); im.crossOrigin = 'anonymous'; im.src = r; } });
    note.placeholder = ''; pc.classList.add('exporting');
    await Promise.all([...pc.querySelectorAll('img')].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
    const G = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==';
    pc.querySelectorAll('img').forEach(im => { if (!im.getAttribute('src') || !im.naturalWidth) { if (!swapped.some(s2 => s2[0] === im)) swapped.push([im, im.getAttribute('src')]); im.removeAttribute('crossorigin'); im.src = G; } });
    await new Promise(r => setTimeout(r, 120));
    try { await document.fonts.ready; } catch (e) {}
    const opt = { pixelRatio: 1620 / pc.offsetWidth, quality: .93, backgroundColor: '#e9e6df', includeQueryParams: true, imagePlaceholder: 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==' };
    return type === 'png' ? await htmlToImage.toBlob(pc, opt) : await htmlToImage.toJpeg(pc, opt);
  } finally {
    note.placeholder = ph; pc.classList.remove('exporting'); swapped.forEach(([im, u]) => { im.removeAttribute('crossorigin'); if (u) im.src = u; else im.removeAttribute('src'); });
  }
}
(() => { if (!document.querySelector('link[href*="Special+Elite"]')) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Special+Elite&display=swap'; document.head.append(l); } })();
function pickUpPen(focusNow) {
  const ww = $('ww'), sig = $('ww-sig'), note = $('ww-note');
  ww.classList.add('penmode'); sig.classList.add('glow');
  $('ww-pcstatus').textContent = 'Type your label. Press Return for a new line, up to three lines. Drag ⠿ to move it anywhere.';
  if (focusNow) note.focus();
}
$('ww-pen').onclick = () => { pickUpPen(false); newLabel(); };
$('ww-pen2').onclick = e => { e.preventDefault(); pickUpPen(true); };
let memReady = null, memTimer = 0, memChain = Promise.resolve();
const renderMem = () => (memChain = memChain.catch(() => {}).then(() => memImage('png')).then(blob => new File([blob], memName('png'), { type: 'image/png' })));
const canShareFiles = (() => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.png', { type: 'image/png' })] })); } catch (e) { return false; } })();
function prepMem(delay) {
  clearTimeout(memTimer); memReady = null;
  memTimer = setTimeout(() => { const r = renderMem(); memReady = r; r.catch(() => { if (memReady === r) memReady = null; }); }, delay == null ? 1500 : delay);
}
function setKeepHint() {
  $('ww-keephint').textContent = canShareFiles ? 'Opens your share options: save it to your photos, or send it by text or email with the picture attached, or post it.' : 'Saves your memento as a picture in your downloads, ready to attach to an email, post or print.';
}
$('ww-share').onclick = async () => {
  const st = $('ww-pcstatus'), btn = $('ww-share');
  if (btn.disabled) return;
  const city = state.place.name.split(',')[0].trim(), text = 'The world\u2019s museums answered my map of ' + city + '. Make your own memento terrae \u2192 https://' + SITE;
  btn.disabled = true;
  try {
    if (!memReady) { st.textContent = 'Making your memento\u2026'; clearTimeout(memTimer); memReady = renderMem(); }
    const file = await memReady;
    if (canShareFiles) {
      try { await navigator.share({ files: [file], title: 'Memento Terrae', text }); st.textContent = 'Kept. Thank you for carrying it with you.'; }
      catch (e) { if (e && e.name === 'NotAllowedError') { st.textContent = 'Your memento is ready. Tap \u201cKeep your memento\u201d once more.'; } else st.textContent = ''; }
    } else {
      const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.append(a); a.click(); a.remove();
      st.textContent = 'Saved to your downloads as \u201c' + file.name + '\u201d. Attach it to an email, post it, or print it.';
    }
  } catch (e) { memReady = null; st.textContent = 'Sorry, your memento could not be made this time. Please try again.'; }
  finally { btn.disabled = false; }
};
$('ww-print').onclick = async () => {
  const st = $('ww-pcstatus'), btn = $('ww-print');
  if (btn.disabled) return; btn.disabled = true; st.textContent = 'Making your memento\u2026';
  try {
    const blob = await memImage('png'), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = memName('png'); document.body.append(a); a.click(); a.remove();
    st.textContent = 'Your memento is saved as a picture, ready to post, text or print.';
  } catch (e) { st.textContent = 'Sorry, your memento could not be made this time. Please try again.'; }
  finally { btn.disabled = false; }
};
$('ww-email').onclick = () => {
  const city = state.place.name.split(',')[0].trim();
  const lbl = [...$('ww-pc').querySelectorAll('.tab-tag textarea')].map(t => t.value.trim()).filter(Boolean).join('\n\n'); const body = (lbl ? lbl + '\n\n' : '') + 'I built a world in ' + city + ' from the world\'s museums and libraries. Make your own at https://' + SITE + '\n\nWhat answered me:\n' + yours.map(it => it.label + ': ' + (it.o.title || 'Untitled') + ', lives at ' + String(it.o.home || MUSEUMS[it.o.museum] || '').replace(/ \(sound recording\)$/, '') + (it.o.url ? '\n' + it.o.url : '')).join('\n\n') + (state.vibeObj ? '\n\nVibrating' + (state.vibe && state.vibe.name ? ' (near ' + state.vibe.name + ')' : '') + ': ' + (state.vibeObj.title || 'Untitled') + ', lives at ' + String(state.vibeObj.home || MUSEUMS[state.vibeObj.museum] || '') : '') + (state.bones ? '\n\nThe bones fell ' + state.bones.join(' \u00b7 ') + '.' : '') + '\n\n(Attach your memento picture here.)';
  location.href = 'mailto:?subject=' + encodeURIComponent('A memento terrae from ' + city) + '&body=' + encodeURIComponent(body);
  $('ww-pcstatus').textContent = 'Your email opened with your note, your objects and their links. To include the picture, use Share it or Download first, then attach it.';
};
$('ww-build').onclick = build;
$('ww-see').onclick = () => goTo(2);
(async () => {
  const box = $('ww-vanitas'); if (!box) return;
  for (const id of [436485, 435918, 359336]) {
    try {
      const o = await getJSON('https://collectionapi.metmuseum.org/public/collection/v1/objects/' + id, null, 10000);
      if (!o.primaryImageSmall) continue;
      const f = document.createElement('figure'), a = document.createElement('a'), im = document.createElement('img'), c = document.createElement('figcaption');
      a.href = o.objectURL; a.target = '_blank'; a.rel = 'noopener'; im.src = o.primaryImageSmall; im.alt = o.title + ' by ' + o.artistDisplayName; im.loading = 'lazy';
      c.textContent = o.artistDisplayName + ', ' + o.title + (o.objectDate && o.objectDate !== 'n.d.' ? ', ' + o.objectDate : '') + '. Lives at The Met.';
      a.append(im); f.append(a, c); box.append(f);
    } catch (e) {}
  }
})();
if (window.self === window.top) { document.body.appendChild($('ww')); $('ww').classList.add('full'); document.documentElement.classList.add('ww-lock'); }
let cur = 0, reached = 0;
const panels = [...document.querySelectorAll('#ww-track > .panel')];
function fitFold() {
  if (document.activeElement && /^(TEXTAREA|INPUT)$/.test(document.activeElement.tagName) && $('ww-fold').style.height) return;
  const top = $('ww').querySelector('.pad').offsetHeight + $('ww-fold').previousElementSibling.offsetHeight;
  const fh = Math.max(420, Math.round((window.visualViewport ? visualViewport.height : innerHeight) - top));
  $('ww').style.setProperty('--fh', fh + 'px'); $('ww-fold').style.height = fh + 'px';
  if (map) map.invalidateSize();
}
function navState() {
  [...$('ww-prog').children].forEach((b, i) => { b.disabled = i > reached; b.classList.toggle('on', i === cur); b.classList.toggle('done', i < cur || (i <= reached && i !== cur)); b.setAttribute('aria-current', i === cur ? 'step' : 'false'); });
  $('ww-back').disabled = cur === 0; $('ww-next').disabled = cur >= reached;
}
function reach(i) { reached = i; if (cur > reached) goTo(reached); navState(); }
function goTo(i, quiet) {
  i = Math.max(0, Math.min(i, reached)); cur = i;
  $('ww-track').style.transform = 'translateX(' + (-100 * i) + '%)';
  panels.forEach((p, k) => { p.inert = k !== i; p.setAttribute('aria-hidden', k !== i); });
  fitFold(); navState();
  const top = $('ww').getBoundingClientRect().top; if (!quiet && Math.abs(top) > 2) scrollBy({ top, behavior: 'smooth' });
  if (i === 1 && map) setTimeout(() => map.invalidateSize(), 950);
}
$('ww-back').onclick = () => goTo(cur - 1);
$('ww-next').onclick = () => goTo(cur + 1);
$('ww-prog').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) goTo(+b.dataset.i); };
if (window.ResizeObserver) { const ro = new ResizeObserver(fitFold); panels.forEach(p => ro.observe(p)); }; addEventListener('resize', fitFold);
let tx = null;
let ty = 0;
$('ww-track').addEventListener('touchstart', e => { const x = e.touches[0].clientX, w = $('ww-fold').getBoundingClientRect(); const edge = x - w.left < 36 || w.right - x < 36; tx = (cur === 1 && !edge && !e.target.closest('.ov')) || e.target.closest('.leaflet-marker-icon') ? null : x; ty = e.touches[0].clientY; }, { passive: true });
$('ww-track').addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(cur + (dx < 0 ? 1 : -1)); tx = null; });
let wlock = false;
$('ww-fold').addEventListener('wheel', e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (wlock || Math.abs(e.deltaX) < 25) return; wlock = true; goTo(cur + (e.deltaX > 0 ? 1 : -1)); setTimeout(() => { wlock = false; }, 1000); }, { passive: false });
if (window.visualViewport) visualViewport.addEventListener('resize', fitFold);
goTo(0, true);

$('ww-another').onclick = async () => {
  if (!curObj || !curObj.key) return;
  const b = $('ww-another'); b.disabled = true; b.textContent = 'Looking in the collections…';
  const n = await refind(curObj.key);
  if (n) openCard(n); else { b.textContent = 'Nothing else found just now'; b.disabled = false; }
};
const THANKS = [
  ['met', 'The Metropolitan Museum of Art', 'https://www.metmuseum.org/art/collection', 'https://metmuseum.github.io/', 'Shares images of its public-domain artworks freely with everyone.'],
  ['cma', 'The Cleveland Museum of Art', 'https://www.clevelandart.org/art/collection/search', 'https://openaccess-api.clevelandart.org/', 'Opened its collection to all under CC0.'],
  ['si', 'Smithsonian Institution', 'https://www.si.edu/openaccess', 'https://www.si.edu/openaccess/devtools', 'Open access images from its art and design museums.'],
  ['rijks', 'Rijksmuseum', 'https://www.rijksmuseum.nl/en/collection', 'https://data.rijksmuseum.nl/', 'Dutch masters and art from around the world, in the public domain.'],
  ['loc', 'The Library of Congress', 'https://www.loc.gov/free-to-use/', 'https://www.loc.gov/apis/', 'Photographs, prints, maps and sound recordings, many free to use.'],
  ['wel', 'Wellcome Collection', 'https://wellcomecollection.org/collections', 'https://developers.wellcomecollection.org/', 'A free museum and library about health and human experience.'],
  ['harv', 'Harvard Art Museums', 'https://harvardartmuseums.org/collections', 'https://github.com/harvardartmuseums/api-docs', 'Artworks from Harvard’s museums, for non-commercial use.'],
  ['bhl', 'Biodiversity Heritage Library', 'https://www.biodiversitylibrary.org/', 'https://www.biodiversitylibrary.org/docs/api3.html', 'An open library of natural history, full of drawings.'],
  ['nasa', 'NASA Image and Video Library', 'https://images.nasa.gov/', 'https://api.nasa.gov/', 'Photographs of Earth, the moon and the sky.'],
  ['ia', 'Internet Archive', 'https://archive.org/details/audio', 'https://archive.org/developers/', 'A non-profit library of free books, films and recordings.'],
  ['eur', 'Europeana', 'https://www.europeana.eu/', 'https://pro.europeana.eu/page/apis', 'Europe’s shared home for culture, from thousands of collections.'],
  ['osm', 'OpenStreetMap', 'https://www.openstreetmap.org/copyright', 'https://wiki.openstreetmap.org/wiki/API', 'The free map of the world, made by volunteers, with Photon and Overpass.']
];
let yours = [];
function renderYours(list) {
  yours = list;
  renderBack();
  renderVanitas();
  const ul = $('ww-yolist'); if (!ul) return; ul.innerHTML = '';
  for (const it of list) {
    const o = it.o, li = document.createElement('li'), b = document.createElement('button'), im = document.createElement('img'), tx = document.createElement('span'), w = document.createElement('b'), t = document.createElement('i'), h = document.createElement('small');
    b.type = 'button'; b.className = 'yo-i'; im.src = o.img; im.alt = '';
    w.textContent = it.label; const title = String(o.title || 'Untitled'); t.textContent = title.length > 52 ? title.slice(0, 50) + '…' : title;
    h.textContent = String(o.home || MUSEUMS[o.museum]).replace(/ \(sound recording\)$/, '');
    tx.append(w, t, h); b.append(im, tx); b.onclick = () => openCard(o); li.append(b); ul.append(li);
  }
}
function renderBack() {
  const b = $('ww-pcbr'); if (!b) return;
  const city = state.place.name.split(',')[0].trim(), date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase();
  const first = yours[0] && yours[0].o, c = escH(city.toUpperCase());
  const cs = c.length > 6 ? Math.max(6, Math.round(11 * 6 / c.length * 10) / 10) : 11;
  b.innerHTML = (first ? '<div class="pcb-stamp"><img alt="" src="' + escH(first.img) + '"><span>MEMENTO TERRAE</span></div>' : '') +
    '<svg class="pcb-wave" viewBox="0 0 100 50"><g fill="none" stroke="#000" stroke-width="2.2">' + [8, 19, 30, 41].map(y => '<path d="M0 ' + y + ' q6.25 -6 12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0 t12.5 0"/>').join('') + '</g></svg>' +
    '<svg class="pcb-pm" viewBox="0 0 120 120"><defs><path id="pmt" d="M18 60 a42 42 0 0 1 84 0"/><path id="pmb" d="M14 60 a46 46 0 0 0 92 0"/></defs><g fill="none" stroke="#000" stroke-width="2"><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="33"/></g>' +
    '<text font-family="Pontano Sans, sans-serif" font-weight="600" font-size="9.5" letter-spacing="2.4" fill="#000"><textPath href="#pmt" startOffset="50%" text-anchor="middle">WHO HOLDS THE SKY</textPath></text>' +
    '<text font-family="Pontano Sans, sans-serif" font-weight="600" font-size="9" letter-spacing="2.4" fill="#000"><textPath href="#pmb" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">REMEMBER THE LAND</textPath></text>' +
    '<text x="60" y="57" text-anchor="middle" font-family="Tenor Sans, serif" font-size="' + cs + '" fill="#000">' + c + '</text><text x="60" y="72" text-anchor="middle" font-family="Pontano Sans, sans-serif" font-size="7.5" letter-spacing="1" fill="#000">' + escH(date) + '</text></svg>' +
    '<div class="pcb-to"><p>TO</p><div></div><div></div><div></div><div></div></div>' +
    '<p class="pcb-end">Look again at the place where you are.</p>';
}
const VAN = {"water":{"fig":"Carrier","read":["You let things pass through without holding on to them.","Change tends to reach you gradually, then all at once."],"sym":[["half-filled roemer glass","flow"],["peeled lemon","beauty with bitterness"],["clear-shelled portable CD player","music as memory"],["single pearl","grief turned into value"]]},"air":{"fig":"Riser","read":["You tend to lift when conditions get heavy.","You do well with lightness and room."],"sym":[["white feathers","lift"],["soap bubble","brief joy"],["paper airplane folded from printed directions","a plan released"],["beeper on a belt clip","availability"]]},"wind":{"fig":"Releaser","read":["Much of what shaped you could not be kept.","You notice what stays after something passes."],"sym":[["guttering candle","passing time"],["hourglass","limits"],["tangled wired earbuds","everyday complications"],["wind-up tin toy","energy running down"]]},"earth":{"fig":"Grower","read":["You feed others and are fed in return.","Slow, steady care is your method."],"sym":[["broken loaf of bread","nourishment"],["plums with their bloom","short-lived sweetness"],["egg-shaped virtual pet toy","care for small things"],["clay pot with a seedling","patience"]]},"rock":{"fig":"Anchor","read":["You stay when others move on.","Your consistency is how you care for people."],"sym":[["fossil shell","permanence"],["indestructible brick phone","durability"],["brass key","access"],["river stone","slow change"]]},"landscape":{"fig":"Wanderer","read":["You are shaped by the places you move through.","The views you return to have changed you."],"sym":[["folded paper map","chosen routes"],["disposable camera","saved moments"],["brass compass","direction home"],["pressed dried flowers","a remembered place"]]},"view":{"fig":"Observer","read":["You notice what others overlook.","Your position is a useful vantage point."],"sym":[["silver ewer reflecting a window","reflection"],["stereo picture viewer toy","depth of view"],["magnifying lens","attention"],["open window latch","looking outward"]]},"sky":{"fig":"Holder","read":["You make room for many people and ideas at once.","Openness is your main strength."],"sym":[["celestial globe","the whole"],["glass sphere","fragility"],["translucent handheld game console","play"],["blue silk ribbon","commitment"]]},"stars":{"fig":"Navigator","read":["You steer by private reference points.","Older directions still work for you."],"sym":[["brass astrolabe","guidance"],["sheet of glow-in-the-dark star stickers","childhood wonder"],["stylus pocket organizer","planning"],["burning taper","persistence"]]},"moon":{"fig":"Returner","read":["You come back to the same places and people over time.","What you lose tends to return in another form."],"sym":[["open oyster with a pearl","return"],["silver pocket music player","repetition"],["string of pearls","cycles"],["crescent of pale cheese","the moon, made ordinary"]]},"dawn":{"fig":"Starter","read":["You restart easily, and often.","Mornings work in your favour."],"sym":[["cracked egg","beginnings"],["struck match","a first spark"],["digital alarm clock","routine"],["ripe peach","early sweetness"]]},"hope":{"fig":"Seeker","read":["You orient toward what has not happened yet.","Your hope tends to turn into action."],"sym":[["blue butterfly","aspiration"],["flip phone with one unread message","expected news"],["sprouting onion","growth"],["bird's nest with one egg","waiting"]]},"longing":{"fig":"Rememberer","read":["You keep absent people present by remembering them.","Distance has not reduced your attachment."],"sym":[["folded letter","absence"],["wilting roses","fading love"],["cassette tape with a handwritten label","shared music"],["stopped pocket watch","a fixed moment"]]},"love":{"fig":"Keeper","read":["You keep what matters close and let the rest go.","The people near you are central to how you live."],"sym":[["open locket","closeness"],["cherries","being chosen"],["instant photograph","a kept face"],["red ribbon","connection"]]},"today":{"fig":"Noticer","read":["You pay attention to the present moment.","Ordinary days carry most of your meaning."],"sym":[["fresh tulip","the present"],["half-eaten pastry","small pleasure"],["keyboard smartphone with a blinking light","demands"],["warm cup of coffee","ritual"]]},"yesterday":{"fig":"Inheritor","read":["You carry the people who came before you.","Your history travels with you."],"sym":[["skull","mortality"],["old book with worn edges","inheritance"],["video tape in a paper sleeve","recorded memory"],["snuffed candle","an ending"]]},"dream":{"fig":"Imaginer","read":["You split your attention between what is and what could be.","Others are drawn to your ideas."],"sym":[["red poppies","sleep"],["game controller with a coiled cord","imagined worlds"],["moth","attraction to light"],["open book face down","an unfinished story"]]},"calm":{"fig":"Restorer","read":["Others come to you to rest.","Stillness is one of your strengths."],"sym":[["still glass of water","stillness"],["white lily","peace"],["coiled white earbuds","chosen quiet"],["closed book","completion"]]},"wisdom":{"fig":"Learner","read":["You learned from difficulty and kept the lessons.","You tend to share what you know."],"sym":[["stack of old books","knowledge"],["graphing calculator","effort"],["spectacles","clarity"],["owl feather","watchfulness"]]}};
const VAN_IMG = {}; // word -> painting URL, filled as Amelia's paintings arrive
const VAN_STANDIN = [436485, 435918, 359336];
let stillLifeIds = null;
async function standInPainting() {
  // a different open-access Dutch or Flemish still life for each visitor, until Amelia's paintings arrive
  try {
    if (!stillLifeIds) {
      const q = await Promise.all(['vanitas', 'still life'].map(t => getJSON('https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&departmentId=11&q=' + encodeURIComponent(t), null, 10000).catch(() => ({}))));
      stillLifeIds = [...new Set(q.flatMap(x => x.objectIDs || []))];
    }
    for (const id of shuffle(stillLifeIds.slice()).slice(0, 6)) {
      const o = await getJSON('https://collectionapi.metmuseum.org/public/collection/v1/objects/' + id, null, 10000).catch(() => null);
      if (o && o.isPublicDomain && o.primaryImage && /still life|vanitas|flowers|fruit|breakfast|banquet|table/i.test((o.title || '') + ' ' + (o.objectName || '') + ' ' + (o.tags || []).map(t => t.term).join(' ')) && !medBlock({ text: (o.title || '') + ' ' + (o.tags || []).map(t => t.term).join(' '), medium: o.medium }) && !WAR.test(o.title || '')) return o.primaryImage;
    }
  } catch (e) {}
  const o = await getJSON('https://collectionapi.metmuseum.org/public/collection/v1/objects/' + VAN_STANDIN[Math.floor(Math.random() * 3)], null, 10000).catch(() => ({}));
  return o.primaryImage || o.primaryImageSmall || '';
}
const SPREAD = { gathered: ['GATHERED', 'Your seven points sit close together, a pattern seen in about 1 in 6 maps.'], wandering: ['WANDERING', 'Your points form a centre with a few outliers, seen in about 1 in 3 maps.'], scattered: ['SCATTERED', 'Your points are spread widely across the area, seen in about 1 in 2 maps.'] };
function readVanitas() {
  const keys = yours.map(it => it.key).filter(k => VAN[k] && state.spots[k]);
  const ll = keys.map(k => state.spots[k]);
  let hearth = keys[0], best = Infinity;
  keys.forEach((k, i) => { const d = ll.reduce((t, p) => t + map.distance(ll[i], p), 0); if (d < best) { best = d; hearth = k; } });
  const c = L.latLng(ll.reduce((t, p) => t + p.lat, 0) / ll.length, ll.reduce((t, p) => t + p.lng, 0) / ll.length);
  const mean = ll.reduce((t, p) => t + map.distance(c, p), 0) / Math.max(1, ll.length);
  const spread = mean < 1300 ? 'gathered' : mean < 3600 ? 'wandering' : 'scattered';
  const names = keys.map(k => state.names[k] || '').join(' | ').toLowerCase();
  const count = re => (names.match(re) || []).length;
  const realms = [['WATERFRONT', count(/river|bay|pond|pier|harbou?r|beach|creek|lake|canal|basin|waterfront|pool|marina|shore/g)], ['HIGH GROUND', count(/hill|heights|mount|ridge|rock|summit|cliff|bluff/g)], ['GREEN SPACE', count(/park|garden|grove|field|wood|meadow|green|botanic|cemetery/g)], ['STREETS', count(/street|avenue|road|square|place|lane|boulevard|plaza|\bst\b|\bave\b/g)]];
  const top = realms.reduce((a, b) => b[1] > a[1] ? b : a, ['MIXED GROUND', 0]);
  const v = VAN[hearth] || VAN.calm;
  return { hearth, v, spread, habitat: top[0], title: 'The ' + v.fig };
}
function shortTitle(o) {
  let t = String(o.title || '').replace(/\s+/g, ' ').trim();
  if (/@[a-z]{2,3}\b/.test(t)) t = t.split(',')[0].replace(/@[a-z]{2,3}\b/g, '').trim();
  if (!t || /^[A-Z0-9]{2,}[-_ .]?[A-Za-z0-9-]*\d{3,}[A-Za-z0-9-]*$/.test(t) || /^[A-Z]{2,5}-\d/.test(t)) t = o.medium || o.maker || 'Untitled';
  if (t.length > 60) { const s1 = t.split(/(?<=[.;:])\s/)[0]; t = s1.length >= 12 && s1.length <= 60 ? s1 : t.slice(0, 58).replace(/\s+\S*$/, '') + '\u2026'; }
  return t.replace(/[.,;:]$/, '');
}
let twine = [], twRAF = 0;
function swayTwine() {
  cancelAnimationFrame(twRAF);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const gs = [...$('ww-thread').querySelectorAll('g.tw')].map(g => [...g.querySelectorAll('path')]); let last = 0;
  const tick = t => {
    twRAF = requestAnimationFrame(tick);
    if (t - last < 40 || !$('ww-thread').isConnected || $('ww-pc').classList.contains('exporting')) return; last = t;
    twine.forEach((w, i) => { const k = t / 1000 * w.sp + w.ph, ox = Math.sin(k) * 3.2, oy = Math.sin(k * .8 + 1.3) * 4.5; const d = 'M' + w.sx.toFixed(1) + ' ' + w.sy.toFixed(1) + ' Q' + (w.mx + ox).toFixed(1) + ' ' + (w.my + oy).toFixed(1) + ' ' + w.dx.toFixed(1) + ' ' + w.dy.toFixed(1); (gs[i] || []).forEach(pth => pth.setAttribute('d', d)); });
  };
  twRAF = requestAnimationFrame(tick);
}
function layTable() {
  twine = [];
  $('ww-pc').querySelectorAll('.tab-tag.extra').forEach(t => t.remove());
  const box = $('ww-vthumbs'), svg = $('ww-thread'); box.innerHTML = ''; svg.innerHTML = '';
  const now = new Date(), dstr = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), city = state.place.name.split(',')[0].trim();
  $('ww-tdate').textContent = dstr;
  let h = 0; for (const c of city + yours.map(it => it.o.id).join('|') + now.getTime()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const pad = n => String(n).padStart(2, '0');
  $('ww-tno').textContent = 'No. ' + now.getFullYear() + '\u00b7' + pad(now.getMonth() + 1) + pad(now.getDate()) + '\u00b7' + String(h % 10000).padStart(4, '0');
  $('ww-gift').textContent = 'This is your memento terrae: ' + yours.length + ' objects from the world\u2019s collections, placed by you in ' + city + ' on ' + dstr + '. No one else has this one.';
  $('ww-tbones').textContent = state.bones ? 'the bones fell ' + state.bones.join(' \u00b7 ') : '';
  let vibeSvg = '', vibePos = null;
  if (state.vibe && state.pcProj && map) { const P = state.pcProj, q = map.project(state.vibe.ll, P.z), vx = (q.x - P.ox) / P.W * 1000, vy = (q.y - P.oy) / P.H * 666.7; if (vx > 130 && vx < 870 && vy > 20 && vy < 650) { vibePos = [vx, vy]; const nm = state.vibe.name ? 'near ' + String(state.vibe.name).split(',')[0] : 'here'; vibeSvg = '<g class="vibe-g"><circle cx="' + vx.toFixed(1) + '" cy="' + vy.toFixed(1) + '" r="32" fill="none" stroke="#6b4510" stroke-opacity=".55" stroke-width="1.6"/><circle cx="' + vx.toFixed(1) + '" cy="' + vy.toFixed(1) + '" r="21" fill="none" stroke="#6b4510" stroke-opacity=".8" stroke-width="1.8" stroke-dasharray="3 3"/><circle cx="' + vx.toFixed(1) + '" cy="' + vy.toFixed(1) + '" r="10" fill="#d6b052" fill-opacity=".45" stroke="#4a3006" stroke-opacity=".95" stroke-width="1.8"/><circle cx="' + vx.toFixed(1) + '" cy="' + vy.toFixed(1) + '" r="2.4" fill="#4a3006"/><text x="' + vx.toFixed(1) + '" y="' + (vy + 44).toFixed(1) + '" text-anchor="middle" font-family="Special Elite, Courier New, monospace" font-size="11" fill="#3a2a10" stroke="#fff" stroke-width="3" paint-order="stroke">something vibrates ' + esc(nm) + '</text></g>'; } }
  setKeepHint(); prepMem(2500);
  setTimeout(() => { $('ww-pcstatus').textContent = 'Type a label for your memento: a name, a date, a person.'; $('ww-sig').classList.add('glow'); }, 600);
  const CX = 500, CY = 360;
  const dot = it => [(it.mx || .5) * 1000, (it.my || .5) * 666.7];
  const SLOTS = [[70, 90], [70, 245], [70, 400], [70, 555], [930, 90], [930, 245], [930, 400], [930, 555]];
  const ang = (x, y) => Math.atan2(y - CY, x - CX);
  const src = yours.concat(state.vibeObj && vibePos ? [{ key: 'vibe', label: 'Vibrating', o: state.vibeObj, mx: vibePos[0] / 1000, my: vibePos[1] / 666.7 }] : []);
  if (src.length > yours.length) $('ww-gift').textContent = 'This is your memento terrae: ' + src.length + ' objects from the world\u2019s collections, seven placed by you and one by the bones, in ' + city + ' on ' + dstr + '. No one else has this one.';
  const items = src.map((it, i) => ({ it, i, d: dot(it) })).sort((p, q) => ang(p.d[0], p.d[1]) - ang(q.d[0], q.d[1]));
  const sl = SLOTS.slice().sort((p, q) => ang(p[0], p[1]) - ang(q[0], q[1]));
  let best = 0, bestC = Infinity;
  for (let k = 0; k < sl.length; k++) { let c = 0; items.forEach((p, j) => { const s2 = sl[(j + k) % sl.length]; c += Math.hypot(s2[0] - p.d[0], s2[1] - p.d[1]); }); if (c < bestC) { bestC = c; best = k; } }
  let lines = '';
  const asg = items.map((p, j) => [p, sl[(j + best) % sl.length]]), numOf = new Map(asg.slice().sort((A, B) => (A[1][0] > 500) - (B[1][0] > 500) || A[1][1] - B[1][1]).map((A, i) => [A[0], i + 1]));
  items.forEach((p, j) => {
    const [x, y] = sl[(j + best) % sl.length], [dx, dy] = p.d, N = numOf.get(p);
    const sx = x < 500 ? x + 55 : x - 55, sy = y - 20, mx = (sx + dx) / 2, my = (sy + dy) / 2 + 18 + Math.min(40, Math.hypot(dx - sx, dy - sy) * .07);
    twine.push({ sx, sy, dx, dy, mx, my, ph: Math.random() * 6.28, sp: .55 + Math.random() * .35 }); 
    const hx = dx - 7, hy = dy - 14, num = String(N);
    lines += '<ellipse cx="' + (dx + 5).toFixed(1) + '" cy="' + (dy - 4).toFixed(1) + '" rx="9" ry="4.5" fill="#000" fill-opacity=".28" filter="url(#tw-sh)"/>';
    lines += '<ellipse cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" rx="1.8" ry="1.1" fill="#222" fill-opacity=".7"/>';
    lines += '<line x1="' + dx.toFixed(1) + '" y1="' + dy.toFixed(1) + '" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="url(#tw-steel)" stroke-width="1.8" stroke-linecap="round"/>';
    lines += '<circle cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="11" fill="url(#tw-pin)" stroke="#5a3f14" stroke-width=".7"/><circle cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="8.6" fill="none" stroke="#7a5a1c" stroke-opacity=".55" stroke-width=".6"/>';
    lines += '<text x="' + (hx + .5).toFixed(1) + '" y="' + (hy + 4.9).toFixed(1) + '" text-anchor="middle" font-family="Special Elite, Courier New, monospace" font-size="13" fill="#fbe9b0" fill-opacity=".8">' + num + '</text><text x="' + hx.toFixed(1) + '" y="' + (hy + 4.4).toFixed(1) + '" text-anchor="middle" font-family="Special Elite, Courier New, monospace" font-size="13" fill="#4a3006">' + num + '</text>';
    const b = document.createElement('button'), fr = document.createElement('span'), im = document.createElement('img'), cap = document.createElement('span'), w = document.createElement('b'), t = document.createElement('i');
    b.type = 'button'; fr.className = 'tab-fr'; cap.className = 'tab-cap'; im.alt = ''; im.src = p.it.o.img;
    w.textContent = p.it.label; t.textContent = shortTitle(p.it.o);
    const loc = document.createElement('em'); const nm = (state.names && state.names[p.it.key]) || ''; loc.textContent = nm ? 'at ' + String(nm).split(',')[0] : '';
    b.style.cssText = 'left:' + ((x - 55) / 10) + 'cqw;top:' + ((y - 62) / 10) + 'cqw';
    b.setAttribute('aria-label', p.it.label + ': ' + t.textContent + '. Tap to see it larger and where it lives.');
    const nb = document.createElement('span'); nb.className = 'tab-num'; nb.textContent = String(N); b.append(nb); fr.append(im); cap.append(w, t); if (loc.textContent) cap.append(loc); if (p.it.o.audio) { const sn = document.createElement('span'); sn.className = 'tab-snd'; sn.textContent = ' \u266a listen'; w.append(sn); } b.append(fr, cap); b.onclick = () => openCard(p.it.o); box.append(b);
  });
  lines = vibeSvg + lines;
  svg.innerHTML = '<defs><filter id="tw-sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter><linearGradient id="tw-steel" x1="0" x2="1"><stop offset="0" stop-color="#888"/><stop offset=".5" stop-color="#f2f2f2"/><stop offset="1" stop-color="#777"/></linearGradient><radialGradient id="tw-pin" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#f6dc8e"/><stop offset=".55" stop-color="#b88a2e"/><stop offset="1" stop-color="#6b4a12"/></radialGradient></defs>' + lines;
}
async function renderVanitas() {
  const r = readVanitas(), city = state.place.name.split(',')[0].trim();
  $('ww-pcfrom').textContent = city; $('ww-pcurl').textContent = SITE;
  $('ww-vtitle').textContent = r.title;
  $('ww-vrare').textContent = r.habitat + ' \u00b7 ' + SPREAD[r.spread][0] + ' \u00b7 1 OF 57';
  $('ww-vread').textContent = r.v.read.join(' ') + ' ' + SPREAD[r.spread][1];
  const ul = $('ww-vsym'); ul.innerHTML = '';
  r.v.sym.forEach(([o, m]) => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = o; li.append(b, document.createTextNode(m)); ul.append(li); });
  layTable();
}
async function stitchBg() {
  const cv = $('ww-membg'), mem = $('ww-pc'); if (!cv || !mem) return;
  const W = Math.round(mem.offsetWidth * 2) || 1080, H = Math.round(W * 1.25), cols = 64, rows = 80, cell = W / cols;
  cv.width = W; cv.height = H;
  const sm = document.createElement('canvas'); sm.width = cols; sm.height = rows; const g = sm.getContext('2d');
  g.fillStyle = '#2f7d45'; g.fillRect(0, 0, cols, rows);
  const load = u => new Promise(ok => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => ok(im); im.onerror = () => ok(null); im.src = viaRelay(u); });
  const imgs = (await Promise.all(yours.filter(it => !it.o.audio).map(it => load(it.o.img)))).filter(Boolean);
  const cover = im => { const r = Math.max(cols / im.width, rows / im.height); g.drawImage(im, (cols - im.width * r) / 2, (rows - im.height * r) / 2, im.width * r, im.height * r); };
  if (imgs.length) cover(imgs[0]);
  const ang = -0.5 + Math.random() * 0.25;
  let pos = -rows * 0.6;
  for (let i = 1; i < imgs.length + 2; i++) {
    const w = rows * (0.18 + Math.random() * 0.28);
    g.save(); g.translate(cols / 2, rows / 2); g.rotate(ang); g.beginPath(); g.rect(-cols * 1.5, pos, cols * 3, w); g.restore(); g.save(); g.clip();
    if (i < imgs.length && Math.random() > .2) cover(imgs[i]); else { g.fillStyle = Math.random() < .5 ? '#2f7d45' : '#1f5a33'; g.fillRect(0, 0, cols, rows); }
    g.restore(); pos += w + rows * 0.04;
  }
  let px; try { px = g.getImageData(0, 0, cols, rows).data; } catch (e) { return; }
  const c = cv.getContext('2d'); c.fillStyle = '#16261a'; c.fillRect(0, 0, W, H); c.lineCap = 'round';
  const k = cell * 0.17;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = (y * cols + x) * 4, col = 'rgb(' + px[i] + ',' + px[i + 1] + ',' + px[i + 2] + ')', x0 = x * cell, y0 = y * cell;
    c.strokeStyle = col; c.lineWidth = cell * 0.36;
    c.beginPath(); c.moveTo(x0 + k, y0 + k); c.lineTo(x0 + cell - k, y0 + cell - k); c.stroke();
    c.beginPath(); c.moveTo(x0 + cell - k, y0 + k); c.lineTo(x0 + k, y0 + cell - k); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = cell * 0.1;
    c.beginPath(); c.moveTo(x0 + cell - k * 1.2, y0 + k * 1.2); c.lineTo(x0 + cell * 0.5, y0 + cell * 0.5); c.stroke();
  }
}
let decoN = 0;
function holoDefs(id) {
  const h = Math.floor(Math.random() * 360);
  return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' + [0, 60, 130, 200, 270].map((d, i) => '<stop offset="' + (i / 4) + '" stop-color="hsl(' + ((h + d) % 360) + ',85%,86%)"/>').join('') + '</linearGradient><linearGradient id="' + id + 's" x1="0" y1="0" x2="1" y2="0"><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>';
}
function sticker(kind, city) {
  const id = 'hg' + (++decoN), F = 'font-family="Pontano Sans, sans-serif" font-weight="600"';
  const W = '<g stroke="#fff" stroke-width="7" stroke-linejoin="round" paint-order="stroke">';
  if (kind === 'pill') { const t = escH(city.toUpperCase()) + ' \u2726'; const w = Math.max(120, 30 + t.length * 11); return [w / 10, 4.2, '<svg viewBox="-6 -6 ' + (w + 12) + ' 54">' + holoDefs(id) + W + '<rect width="' + w + '" height="42" rx="21" fill="url(#' + id + ')"/></g><rect width="' + w + '" height="42" rx="21" fill="url(#' + id + 's)"/><text x="' + w / 2 + '" y="27" text-anchor="middle" ' + F + ' font-size="15" letter-spacing="2.5" fill="#000">' + t + '</text></svg>']; }
  if (kind === 'burst') { let p = ''; for (let i = 0; i < 24; i++) { const r = i % 2 ? 40 : 50, a = i * Math.PI / 12; p += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1); } return [8.5, 8.5, '<svg viewBox="-6 -6 112 112">' + W + '<path d="' + p + 'Z" fill="#111"/></g><text x="50" y="47" text-anchor="middle" ' + F + ' font-size="11" letter-spacing="1.5" fill="#fff">REMEMBER</text><text x="50" y="61" text-anchor="middle" ' + F + ' font-size="11" letter-spacing="1.5" fill="#fff">THE LAND</text></svg>']; }
  if (kind === 'ring') return [8, 8, '<svg viewBox="-6 -6 112 112">' + holoDefs(id) + '<defs><path id="' + id + 'p" d="M18 50 a32 32 0 1 1 64 0 a32 32 0 1 1 -64 0"/></defs>' + W + '<circle cx="50" cy="50" r="48" fill="url(#' + id + ')"/></g><circle cx="50" cy="50" r="48" fill="url(#' + id + 's)"/><text ' + F + ' font-size="10.5" letter-spacing="2.2" fill="#000"><textPath href="#' + id + 'p">LOOK AGAIN \u00b7 LOOK AGAIN \u00b7 </textPath></text><text x="50" y="58" text-anchor="middle" font-size="24" fill="#000">\u2600</text></svg>'];
  if (kind === 'blob') return [9, 6.4, '<svg viewBox="-6 -6 152 112">' + W + '<path d="M20 18 C45 -6 95 4 122 14 C150 26 142 70 120 88 C96 106 40 104 18 86 C-6 66 -4 34 20 18Z" fill="#d7ff3a"/></g><text x="70" y="47" text-anchor="middle" font-family="Tenor Sans, serif" font-size="19" fill="#000">who holds</text><text x="70" y="70" text-anchor="middle" font-family="Tenor Sans, serif" font-size="19" fill="#000">the sky?</text></svg>'];
  if (kind === 'star') return [6.5, 6.5, '<svg viewBox="-8 -8 116 116">' + holoDefs(id) + W + '<path d="M50 0 C55 35 65 45 100 50 C65 55 55 65 50 100 C45 65 35 55 0 50 C35 45 45 35 50 0Z" fill="url(#' + id + ')"/></g><path d="M50 0 C55 35 65 45 100 50 C65 55 55 65 50 100 C45 65 35 55 0 50 C35 45 45 35 50 0Z" fill="url(#' + id + 's)"/></svg>'];
  return [8, 3.4, '<svg viewBox="-6 -6 132 46">' + W + '<rect width="120" height="34" rx="5" fill="#fff"/></g><rect x="1.5" y="1.5" width="117" height="31" rx="4" fill="none" stroke="#111" stroke-width="1.5"/><text x="60" y="22" text-anchor="middle" ' + F + ' font-size="11" letter-spacing="2" fill="#111">MEMENTO \u00b7 2027</text></svg>'];
}
function decorate() {
  const city = state.place.name.split(',')[0].trim(), rnd = (a, b) => a + Math.random() * (b - a), shuf = a => a.sort(() => Math.random() - .5);
  const kinds = shuf(['pill', 'burst', 'ring', 'blob', 'star', 'label']);
  const put = (face, html, x, y, w, h, rot) => { const d = document.createElement('div'); d.innerHTML = html; const el = d.firstChild; el.style.cssText += ';left:' + x + 'cqw;top:' + y + 'cqw;width:' + w + 'cqw;height:' + h + 'cqw;transform:rotate(' + rot + 'deg)'; face.append(el); };
  const tape = (face, x, y, rot, style) => put(face, '<div class="tape ' + (style || '') + '">' + (style === 'clear' ? '' : 'WHO HOLDS THE SKY') + '</div>', x, y, 12, 3.3, rot);
  const stk = (face, kind, x, y, rot) => { let [w, h, svg] = sticker(kind, city); w *= 1.45; h *= 1.45; put(face, '<div class="stk">' + svg + '</div>', x - w / 2, y - h / 2, w, h, rot); };
  [['ww-pc', 0], ['ww-pcb', 1]].forEach(([fid, back]) => {
    const pc = $(fid); if (!pc) return; pc.querySelectorAll('.deco').forEach(n => n.remove());
    const face = document.createElement('div'); face.className = 'deco'; pc.append(face);
    const tStyles = shuf(['', 'clear', 'ink']);
    if (!back) {
      tape(face, rnd(1.5, 3.5), rnd(4.5, 6), rnd(-40, -30), tStyles[0]);
      tape(face, rnd(84, 86), rnd(115, 117), rnd(-40, -30), tStyles[1]);
      stk(face, kinds[0], rnd(88, 91), rnd(16, 20), rnd(-12, 14));
      stk(face, kinds[1], rnd(10, 13), rnd(110, 114), rnd(-14, 10));
    } else {
      tape(face, rnd(81, 84), rnd(.5, 2), rnd(-8, 8), tStyles[0]);
      stk(face, kinds[2], rnd(88, 92), rnd(47, 51), rnd(-10, 10));
      if (Math.random() < .6) tape(face, rnd(-3.5, -2), rnd(13, 14), rnd(-40, -32), tStyles[1]);
    }
  });
}
function renderExplore() {
  const box = $('ww-thanks'); if (!box || box.childElementCount) return;
  for (const [, name, , api, text] of THANKS) {
    const li = document.createElement('li'), a = document.createElement('a'), sp = document.createElement('span');
    a.href = api; a.target = '_blank'; a.rel = 'noopener'; a.textContent = name + ' ↗'; sp.textContent = text;
    li.append(a, sp); box.append(li);
  }
}
renderExplore();
$('ww-toexplore').onclick = () => goTo(3);
$('ww-morebtn').onclick = () => { const m = $('ww-more'), open = m.hidden; m.hidden = !open; $('ww-morebtn').setAttribute('aria-expanded', open); $('ww-morebtn').hidden = open; };
let zoomHome = null;
function setZoom(on) {
  const f = $('ww-pcflip');
  if (on && !zoomHome) { zoomHome = document.createComment('pc'); f.before(zoomHome); $('ww').append(f); f.classList.add('big'); }
  else if (!on && zoomHome) { f.classList.remove('big'); zoomHome.replaceWith(f); zoomHome = null; }
  $('ww-zoom').textContent = on ? '\u2715' : '\u2922'; $('ww-zoom').setAttribute('aria-label', on ? 'Close the larger view' : 'View larger');
}
$('ww-zoom').onclick = e => { e.stopPropagation(); setZoom(!zoomHome); };
$('ww-pcflip').addEventListener('click', e => { if (e.target === $('ww-pcflip') && zoomHome) setZoom(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && zoomHome) setZoom(false); });
$('ww-restart').onclick = () => { location.href = location.pathname + '?new=' + Date.now(); };
const closeCard = () => { const pa = document.querySelector('#ww-caudio audio'); if (pa) pa.pause(); $('ww-card').classList.remove('on'); $('ww-about').classList.remove('on'); $('ww-shade').classList.remove('on'); };
$('ww-aboutbtn').onclick = () => { $('ww-about').classList.add('on'); $('ww-shade').classList.add('on'); $('ww-aboutx').focus(); };
$('ww-aboutx').onclick = closeCard;
$('ww-x').onclick = closeCard; $('ww-shade').onclick = closeCard;
addEventListener('keydown', e => { if (e.key === 'Escape') closeCard(); });
}

