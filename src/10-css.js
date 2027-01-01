// ---------------------------------------------------------------- Gestaltung
// Entwurfsbreite 1280 px – die ganze Bühne wird passend zum Bildschirm skaliert.
const CSS = `
:host{display:block;position:relative;overflow:hidden;background:#6f9fe0;touch-action:manipulation}
*{box-sizing:border-box;margin:0;padding:0}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#stage{position:absolute;left:0;top:0;width:1280px;height:800px;transform-origin:0 0;overflow:hidden;color:#fff;opacity:.999;
  font-family:'Outfit',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;
  user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;text-rendering:optimizeLegibility;
  background:linear-gradient(177deg,#5789d6 0%,#6798de 24%,#7ba8e5 52%,#9bbfec 82%,#aecbf0 100%)}
.amb{position:absolute;inset:-18%;pointer-events:none;
  background:radial-gradient(520px 380px at 20% 24%,rgba(255,255,255,.10),transparent 70%),
    radial-gradient(760px 520px at 80% 82%,rgba(255,255,255,.10),transparent 70%),
    radial-gradient(640px 440px at 72% 6%,rgba(58,104,200,.38),transparent 70%);
}
.amb.move{animation:drift 70s ease-in-out infinite alternate}
@keyframes drift{from{transform:translate3d(-2%,-1%,0) scale(1)}to{transform:translate3d(3%,2%,0) scale(1.08)}}
.ic{width:1em;height:1em;font-size:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}
.ic.f{fill:currentColor;stroke:none}
ha-icon.ic{--mdc-icon-size:1em;display:inline-flex;stroke:none;fill:currentColor}
[data-act]{cursor:pointer}
.tap{transition:transform .2s cubic-bezier(.2,.8,.2,1)}
.tap:active{transform:scale(.96)}
.scroll{overflow-y:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.scroll::-webkit-scrollbar{display:none}

/* ---------- Kopfzeile */
header{position:absolute;left:0;right:0;top:0;height:92px;padding:20px 28px 0 30px;display:flex;align-items:flex-start;gap:18px;z-index:3}
.clock{font-size:60px;font-weight:300;line-height:1;letter-spacing:-.5px;font-variant-numeric:tabular-nums;margin-top:-2px}
.dw{display:flex;flex-direction:column;gap:3px;margin-top:5px}
.date{display:flex;flex-direction:column;line-height:1.2;white-space:nowrap}
.date b{font-size:22px;font-weight:600}
.date span{font-size:17px;color:color-mix(in srgb,currentColor 86%,transparent)}
.wx{font-size:16px;display:flex;align-items:center;gap:7px;white-space:nowrap}
.wx .chev{font-size:14px;color:color-mix(in srgb,currentColor 55%,transparent)}
.wx .wi{font-size:19px}
.chips{margin-left:auto;display:flex;gap:10px;margin-top:6px}
.chip{height:40px;border-radius:20px;padding:0 17px 0 13px;display:flex;align-items:center;gap:9px;font-size:15.5px;font-weight:500;white-space:nowrap;
  background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.18);animation:pop .45s cubic-bezier(.3,1.4,.5,1) backwards}
@keyframes pop{from{opacity:0;transform:scale(.9) translateY(-6px)}to{opacity:1;transform:none}}
.chip .ic{font-size:19px}
.chip.warn .ic{color:#ffa860}
.chip.ppl{padding-left:8px}
.avs{display:flex}
.av{width:27px;height:27px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;font-weight:600;background:#dcebfc;color:#3b5c96;
  border:2px solid rgba(255,255,255,.9);margin-left:-9px;background-size:cover;background-position:center;transition:opacity .4s,filter .4s}
.av:first-child{margin-left:0}
.av.away{background-color:rgba(196,210,232,.8);color:rgba(60,85,130,.55);border-color:rgba(255,255,255,.45);filter:grayscale(.6);opacity:.75}

.hall{position:absolute;left:50%;top:20px;transform:translateX(-50%);height:52px;min-width:236px;padding:0 24px;border:0;border-radius:26px;display:flex;align-items:center;justify-content:center;gap:12px;
  background:#f8c754;color:#4d3407;font-size:18px;font-weight:600;white-space:nowrap;box-shadow:0 8px 26px rgba(248,190,80,.28);transition:background-color .35s,color .35s,box-shadow .35s,transform .18s}
.hall .ic{font-size:21px;stroke-width:2.2}
.hall em{font-style:normal;min-width:26px;height:26px;padding:0 7px;border-radius:13px;background:rgba(77,52,7,.16);display:grid;place-items:center;font-size:15px}
.hall:active{transform:translateX(-50%) scale(.95)}
.hall.armed{background:#e4604a;color:#fff;box-shadow:0 8px 26px rgba(228,96,74,.4)}
.hall:disabled{background:rgba(255,255,255,.12);color:rgba(255,255,255,.75);box-shadow:none;cursor:default}

/* ---------- Seiten */
main{position:absolute;left:0;right:0;top:92px;bottom:80px;padding:4px 26px 0;z-index:1;transition:opacity .15s ease,transform .15s ease}
main.leave{opacity:0;transform:scale(.985)}
main.enter [data-in]{animation:in .55s cubic-bezier(.2,.8,.2,1) backwards;animation-delay:calc(var(--i,0)*26ms)}
@keyframes in{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
.col{display:flex;flex-direction:column;min-height:0;min-width:0}
.lbl{font-size:16px;font-weight:500;height:30px;display:flex;align-items:center;gap:10px;padding:0 4px;flex:none}
.lbl small{margin-left:auto;font-size:14px;font-weight:400;color:color-mix(in srgb,currentColor 85%,transparent)}
.lbl .lr2{margin-left:auto;display:flex;align-items:center;gap:10px;font-size:15px}
.tile{position:relative;border-radius:22px;background:linear-gradient(158deg,rgba(255,255,255,.12) 0%,rgba(255,255,255,.19) 52%,rgba(255,255,255,.27) 100%);border:1px solid rgba(255,255,255,.2);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 10px 30px rgba(45,85,160,.10);overflow:hidden;
  transition:transform .2s cubic-bezier(.2,.8,.2,1),background-color .4s,opacity .4s}
.tile::before{content:"";position:absolute;inset:0;border-radius:inherit;opacity:0;transition:opacity .7s ease;pointer-events:none;
  background:radial-gradient(125% 95% at 100% 0%,rgba(255,198,130,.88),transparent 58%),radial-gradient(115% 95% at 0% 100%,rgba(255,188,120,.8),transparent 60%)}
.tile.warm::before{opacity:1}
.tile>*{position:relative}
.ib{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.2);
  transition:background-color .45s,color .45s,box-shadow .45s,border-color .45s;flex:none}
.ib .ic{font-size:21px}
.ib.amber{background:#f8c754;border-color:transparent;color:#6b4a10;box-shadow:0 4px 14px rgba(255,190,80,.45)}
.ib.orange{background:#f7a65c;border-color:transparent;color:#6b3a10;box-shadow:0 4px 14px rgba(255,160,80,.4)}
.ib.sky{background:#8fdcf8;border-color:transparent;color:#1f5f9a}
.ib.green{background:#7fe0a8;border-color:transparent;color:#17603a}
.ni{width:42px;height:42px;border-radius:12px;background:rgba(70,100,150,.42);display:grid;place-items:center;flex:none;transition:background-color .4s,color .4s}
.ni .ic{font-size:22px}
.ni.dark{background:#17181c}
.ni.hl{color:#ffbb6e}
.ni.violet{background:rgba(124,112,236,.75)}.ni.tan{background:rgba(196,170,138,.85)}.ni.blue{background:rgba(92,128,236,.8)}.ni.sand{background:rgba(214,204,186,.8)}
.ni.red{background:rgba(232,110,90,.8)}.ni.greenb{background:rgba(74,184,134,.8)}
.nt{flex:1;min-width:0}
.nt b{display:block;font-size:16.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nt span{display:block;font-size:13.5px;color:color-mix(in srgb,currentColor 88%,transparent);line-height:1.3;overflow:hidden;text-overflow:ellipsis}
.nt span em{font-style:normal;color:#ffd08f}
.pw{width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;flex:none;transition:background-color .35s,color .35s,transform .2s}
.pw .ic{font-size:17px;color:color-mix(in srgb,currentColor 90%,transparent)}
.pw.on{background:#f8c754;color:#6b4a10}
.pw:active{transform:scale(.88)}
.oo{height:36px;border-radius:18px;background:rgba(58,98,180,.46);padding:3px;display:flex;position:relative;flex:none}
.oo button{width:46px;border:0;background:none;color:#fff;font-size:13.5px;font-weight:600;border-radius:15px;position:relative;z-index:1;padding:0;transition:color .3s,transform .18s}
.oo button:active{transform:scale(.9)}
.oo .si{position:absolute;top:3px;bottom:3px;left:3px;width:46px;border-radius:15px;background:rgba(255,255,255,.3);opacity:0;transition:left .38s cubic-bezier(.3,1.3,.5,1),opacity .3s,background-color .3s}
.oo.on .si{opacity:1;background:#f8c754}
.oo.on button:first-of-type{color:#6b4a10}
.oo.off .si{opacity:1;left:49px}
.pill{height:24px;padding:0 10px;border-radius:12px;font-size:12.5px;font-weight:600;display:inline-flex;align-items:center;gap:5px;background:rgba(58,88,150,.6);white-space:nowrap;flex:none;transition:background-color .4s}
.pill .ic{font-size:14px}
.pill .dot{width:7px;height:7px;margin-right:1px;background:#fff;box-shadow:0 0 7px rgba(255,255,255,.9)}
.pill.heat{background:#de7b58}.pill.ok{background:#49b783}.pill.warnp{background:#e89a4a}
.sw{width:54px;height:32px;border-radius:16px;background:rgba(255,255,255,.26);position:relative;flex:none;transition:background-color .3s}
.sw::after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.2);transition:transform .34s cubic-bezier(.3,1.4,.5,1)}
.sw.on{background:#56cf74}
.sw.on::after{transform:translateX(22px)}
.gbtn{border-radius:23px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.14);color:#fff;font-size:15.5px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:8px;height:46px;transition:transform .2s,background-color .3s}
.gbtn .ic{font-size:16px}
.gbtn:active{transform:scale(.96);background:rgba(255,255,255,.26)}
.empty{font-size:14px;color:color-mix(in srgb,currentColor 84%,transparent);padding:8px 4px}

/* ---------- Navigation + Hinweis */
nav{position:absolute;left:0;right:0;margin:0 auto;width:max-content;bottom:16px;height:50px;padding:5px;border-radius:25px;display:flex;gap:2px;z-index:4;
  background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 10px 30px rgba(45,85,160,.12)}
nav .ind{position:absolute;top:5px;left:5px;width:0;height:38px;border-radius:19px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.26);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3);transition:left .45s cubic-bezier(.3,1.3,.5,1),width .45s cubic-bezier(.3,1.3,.5,1);pointer-events:none}
nav button{position:relative;height:38px;padding:0 17px;border:0;background:none;font-size:15.5px;display:flex;align-items:center;gap:9px;border-radius:19px;color:rgba(255,255,255,.92);transition:color .25s,transform .2s;white-space:nowrap}
nav button.on{color:#fff}
nav button.dflt{font-weight:600;background:rgba(255,255,255,.14);margin-right:11px;color:#fff}
nav button.dflt::after{content:'';position:absolute;right:-7px;top:9px;bottom:9px;width:1px;background:rgba(255,255,255,.3)}
nav button.dflt .ic{stroke-width:2.2}
nav button:active{transform:scale(.94)}
nav button .ic{font-size:18px}
#toast{position:absolute;left:50%;bottom:86px;transform:translate(-50%,14px) scale(.94);opacity:0;pointer-events:none;z-index:9;height:42px;padding:0 20px;border-radius:21px;
  background:#1d2b4d;color:#fff;font-size:15.5px;font-weight:600;display:flex;align-items:center;gap:9px;box-shadow:0 12px 30px rgba(20,35,80,.35);
  transition:opacity .22s,transform .32s cubic-bezier(.3,1.4,.5,1);white-space:nowrap}
#toast.show{opacity:1;transform:translate(-50%,0)}

/* ---------- Zuhause */
.page-home{display:grid;grid-template-columns:1fr 1.95fr;gap:32px}
.page-home .ov{gap:14px}
.page-home .ov .now{flex:none;height:72px;min-height:0;border-radius:22px;padding:7px 20px;gap:17px}
.page-home .ov .nt b{font-size:18px}
.page-home .ov .nt{min-width:0}
.page-home .ov .nt span{font-size:15px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.page-home .ov .ni{width:46px;height:46px;border-radius:14px}
.page-home .ov .nv{font-size:27px}
.page-other{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:220px;gap:20px;align-content:start}
.page-other .now{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr;border-radius:26px;padding:22px 24px;gap:0;min-height:0}
.page-other .now .ni{width:60px;height:60px;border-radius:18px;grid-area:1/1}
.page-other .now .ni .ic{font-size:31px}
.page-other .now .nt{grid-area:2/1/3/3;align-self:end}
.page-other .now .nt b{font-size:22px}
.page-other .now .nt span{font-size:17px}
.page-other .now .pw{grid-area:1/2;width:52px;height:52px}
.page-other .now .pw .ic{font-size:24px}
.net .ni{background:#3f7fd6;color:#fff}
.net .nv{margin-top:-3px;height:60px;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.net .nv strong{display:block;font-size:30px;font-weight:400;line-height:1.15}.net .nv span{font-size:18px;opacity:.85}
.net .nv em{font-style:normal;font-size:.8em;opacity:.7;margin-right:5px}.net .nv small{font-size:14px;opacity:.8;margin-left:5px}
.net .nb{display:grid;gap:5px;margin-top:12px}.net .nb i{display:block;height:7px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden}
.net .nb s{display:block;height:100%;min-width:7px;border-radius:4px;background:#8fc3ff;transition:width .8s}.net .nb .dn s{background:#2560c4}.dark .net .nb .dn s{background:#8fc3ff}.net .nb .up s{background:#fff}
.ov{flex:1;display:flex;flex-direction:column;gap:10px;min-height:0}
.nv{font-size:24px;font-weight:300;flex:none;white-space:nowrap}
.ni.lit{background:#f8c754;color:#6b4a10}
.dark .ni.lit{background:#f8c754}
.cald{flex:1;min-height:0;padding:14px 18px 8px;border-radius:20px;display:flex;flex-direction:column;gap:6px}
.cald .t1{font-size:16.5px;font-weight:600;flex:none}
.cald .t2{font-size:14px}
.cdl{flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column}
.cdr{display:grid;grid-template-columns:82px 4px 1fr;gap:12px;align-items:center;min-height:33px;flex:0 0 auto;font-size:15px}
.cdr b{font-weight:500;display:inline-block;min-width:27px;margin-right:5px}
.cdr span{font-size:12.5px;color:color-mix(in srgb,currentColor 80%,transparent)}
.cdr i{height:20px;border-radius:2px;background:#ff5d5d}
.cdr p{line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cdr.soon b{color:#ffd08f}

/* ---------- Raum-Fenster */
#sheet{position:absolute;inset:0;z-index:6;display:grid;place-items:center;pointer-events:none}
#sheet.open{pointer-events:auto}
#sheet.out{opacity:0;transition:opacity .16s ease;pointer-events:none}
#sheet .dim{position:absolute;inset:0;background:rgba(18,34,76,.5);animation:fade .25s ease;cursor:default}
.dark #sheet .dim{background:rgba(4,8,20,.66)}
.sheet{position:relative;width:940px;max-width:94%;max-height:90%;border-radius:30px;padding:20px 24px 24px;display:flex;flex-direction:column;min-height:0;
  background:linear-gradient(158deg,#5786d3,#86ade6);border:1px solid rgba(255,255,255,.32);box-shadow:0 30px 80px rgba(15,30,75,.45);animation:sheet .32s cubic-bezier(.2,.9,.3,1.1)}
.dark .sheet{background:linear-gradient(158deg,#1c2849,#273458);border-color:rgba(255,255,255,.14);box-shadow:0 30px 80px rgba(0,0,0,.6)}
.sheet.one{width:520px}
@keyframes sheet{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
.shh{display:flex;align-items:center;gap:18px;margin-bottom:16px;flex:none}
.shh>b{font-size:26px;font-weight:600}
.shh>span{font-size:18px;display:flex;align-items:center;gap:6px}
.shh .wo{color:#ffb27a}
.shh .rb{margin-left:auto;width:46px;height:46px}
.shb{display:grid;grid-template-columns:1.1fr 1fr;gap:18px;min-height:0}
.sheet.one .shb{grid-template-columns:1fr}
.shc{display:flex;flex-direction:column;gap:10px;min-height:0;min-width:0}
.shc>*{flex:none}
.sheet .lt:only-child{grid-column:1/-1}
#stage:not(.dark) #sheet .lt.on{background:linear-gradient(160deg,#cb8a52,#b06f50);border-color:rgba(255,226,190,.5)}
#sheet .tile{box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
.hs{height:68px;border-radius:20px;padding:0 13px 0 16px;display:flex;align-items:center;gap:8px}
.hs>b{flex:1;min-width:0;font-size:16px;font-weight:600;display:flex;align-items:center;gap:8px;white-space:nowrap}
.hs em{font-style:normal;font-weight:400;color:color-mix(in srgb,currentColor 84%,transparent)}
.hs .fl{font-size:15px;color:#ff9450}
.hs .hx{font-size:15px;margin-right:6px}
.rcams{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.rcam{height:128px;border-radius:20px;background:rgba(20,32,66,.6)}
.rcam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.rcam b{position:absolute;left:0;right:0;bottom:0;padding:22px 14px 9px;font-size:15px;font-weight:600;background:linear-gradient(transparent,rgba(8,14,32,.75))}
.big{padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;min-height:0}
.big .top{display:flex;justify-content:space-between;align-items:flex-start}
.big .num{font-size:35px;font-weight:300;line-height:1;display:flex;align-items:baseline;gap:5px;margin-top:3px;letter-spacing:-.5px}
.big .num small{font-size:14px;font-weight:400;color:color-mix(in srgb,currentColor 90%,transparent);letter-spacing:0}
.big .t1{font-size:17.5px;font-weight:600}
.big .t2{font-size:14px;color:color-mix(in srgb,currentColor 88%,transparent);line-height:1.38;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.big .ev{display:flex;align-items:center;gap:8px;font-size:14px;line-height:1.45;white-space:nowrap;overflow:hidden}
.ev i{width:7px;height:7px;border-radius:50%;background:#ff5d5d;flex:none}
.ev span{overflow:hidden;text-overflow:ellipsis}
.scn{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;padding:7px;border-radius:22px;height:86px;flex:none}
.sc{border-radius:16px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
  font-size:14px;color:rgba(255,255,255,.88);transition:transform .18s,background-color .35s,color .3s;min-width:0}
.sc span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;padding:0 4px}
.sc .ic{font-size:19px}
.sc:active{transform:scale(.94)}
.sc.armed{background:rgba(255,206,164,.66);color:#fff;animation:pulse 1.1s ease-in-out infinite}
.sc.active{background:rgba(255,174,98,.78);color:#fff}
@keyframes pulse{50%{background:rgba(255,190,140,.85)}}
.rooms{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(112px,129.3px);align-content:start;gap:14px;min-height:0}
.room{border-radius:22px;padding:13px 18px 12px;display:flex;flex-direction:column;justify-content:space-between}
.room .rn{font-size:17.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.room .rt{display:flex;align-items:center;gap:7px;min-height:26px}
.room .tv{font-size:31px;font-weight:300;line-height:1}
.room .tv small{font-size:13px;color:color-mix(in srgb,currentColor 84%,transparent);margin-left:6px;font-weight:400}
.room .fl{font-size:15px;color:#ff9450}
.room .hum{margin-left:auto;font-size:15.5px;font-weight:500;display:flex;align-items:center;gap:4px}
.hum .ic{font-size:13px;color:color-mix(in srgb,currentColor 70%,transparent)}
.room .rl{display:flex;align-items:center;gap:7px;font-size:15px;color:color-mix(in srgb,currentColor 92%,transparent);height:18px;white-space:nowrap}
.rl .ic{font-size:17px}
.rl .wn{color:#ff9a52;margin-left:6px}
.room.warm .rl .ic:first-child{color:#ffd88a}
.nowl{flex:1;display:flex;flex-direction:column;gap:10px;min-height:0}
.now{border-radius:20px;padding:13px 16px;display:flex;align-items:center;gap:14px;min-height:68px;flex:none}

/* ---------- Planer */
.page-planer{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:18px}
.pcard{border-radius:24px;padding:14px 16px;display:flex;flex-direction:column;min-height:0;flex:1}
.week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-bottom:6px;flex:none}
.wd{border-radius:14px;height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:rgba(255,255,255,.1);font-size:12.5px}
.wd b{font-size:19px;font-weight:400;line-height:1.1}
.wd.today{background:#fff;color:#2c3550;box-shadow:0 6px 16px rgba(20,40,100,.18)}
.wd i{width:5px;height:5px;border-radius:50%;background:#ff7b6b;opacity:0}
.wd.has i{opacity:1}
.ag{flex:1;min-height:0}
.agd{font-size:12.5px;letter-spacing:1.2px;text-transform:uppercase;color:color-mix(in srgb,currentColor 84%,transparent);margin:10px 4px 5px;font-weight:500}
.age{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:14px;background:rgba(255,255,255,.1);margin-bottom:6px}
.age i{width:4px;height:30px;border-radius:2px;background:#ff7b6b;flex:none}
.age b{font-size:15.5px;font-weight:500;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.age span{font-size:13px;color:color-mix(in srgb,currentColor 84%,transparent)}
.age div{min-width:0}
.wnow{display:flex;align-items:center;gap:14px;margin:2px 2px 10px}
.wnow .ic{font-size:50px;stroke-width:1.3}
.wnow b{font-size:44px;font-weight:300;line-height:1;letter-spacing:-1px}
.wnow span{font-size:14px;color:color-mix(in srgb,currentColor 90%,transparent);line-height:1.4}
.fc{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:13px;background:rgba(255,255,255,.1);margin-bottom:6px;font-size:15px}
.fc b{font-weight:500;width:34px}
.fc .ic{font-size:21px}
.fc span{color:color-mix(in srgb,currentColor 85%,transparent);font-size:13.5px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fc em{font-style:normal;font-weight:500;white-space:nowrap}
.fc em small{color:color-mix(in srgb,currentColor 84%,transparent);font-weight:400;font-size:13.5px;margin-left:6px}
.td{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:14px;background:rgba(255,255,255,.1);margin-bottom:6px;font-size:15.5px}
.td i{width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,255,255,.8);flex:none;display:grid;place-items:center;transition:background-color .3s}
.td span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.td small{margin-left:auto;font-size:13px;color:rgba(255,255,255,.84);white-space:nowrap;padding-left:8px}
.td i .ic{font-size:13px;color:#3b5c96;stroke-width:2.6}
.td.done{opacity:.62}
.td.done i{background:#fff}
.tadd{display:flex;gap:8px;margin-top:8px;flex:none;align-items:center}
.tin{flex:1;min-width:0;height:46px;border-radius:23px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.2);color:#fff;font:inherit;font-size:16px;padding:0 18px;outline:none;user-select:text;-webkit-user-select:text}
.tin::placeholder{color:rgba(255,255,255,.72)}
.tin:focus{border-color:#fff;background:rgba(255,255,255,.26)}

/* ---------- Licht */
.page-lights{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;align-items:start;padding-bottom:10px}
.lcol{display:flex;flex-direction:column;gap:16px;min-width:0}
.grp{padding:12px 14px 14px;border-radius:24px}
.gh{display:flex;align-items:center;gap:10px;height:42px;padding:0 2px 0 6px;margin-bottom:8px}
.gh b{font-size:18px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh span{font-size:14px;color:color-mix(in srgb,currentColor 88%,transparent);white-space:nowrap}
.gp{margin-left:auto;width:40px;height:40px;border-radius:50%;border:0;background:#f8c754;color:#6b4a10;display:grid;place-items:center;box-shadow:0 4px 14px rgba(255,190,80,.4);
  flex:none;animation:pop .4s cubic-bezier(.3,1.4,.5,1) backwards;transition:transform .2s}
.gp:active{transform:scale(.88)}
.lg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lt{position:relative;height:118px;border-radius:17px;padding:12px 14px;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.14);display:flex;flex-direction:column;justify-content:flex-end;
  transition:transform .18s cubic-bezier(.2,.8,.2,1),background-color .5s,border-color .5s,color .4s;min-width:0}
.lt:active{transform:scale(.95)}
.lt .ib{position:absolute;left:12px;top:9px;width:34px;height:34px}
.lt .ib .ic{font-size:18px}
.lt b{font-size:16px;font-weight:600;line-height:1.12;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.lt span{font-size:13.5px;color:color-mix(in srgb,currentColor 88%,transparent)}
.lt.on{background:rgba(255,222,184,.74);border-color:rgba(255,240,220,.5)}
.lt.na{background:rgba(255,255,255,.07);color:rgba(255,255,255,.62)}
.lt.na .ib{background:none;border:1px dashed rgba(255,255,255,.42)}
.ring{position:absolute;right:11px;top:12px;width:26px;height:26px;border-radius:50%;
  background:conic-gradient(#ff5e5e,#ffb84d,#f6f05a,#5de08a,#4dc4ff,#7b6dff,#e267ff,#ff5e5e);
  -webkit-mask:radial-gradient(circle,transparent 7.5px,#000 8.5px);mask:radial-gradient(circle,transparent 7.5px,#000 8.5px);transition:transform .2s}
.ring:active{transform:scale(1.2) rotate(40deg)}
.sum{height:76px;border-radius:24px;padding:0 15px 0 16px;display:flex;align-items:center;gap:13px}
.sum .ib{flex:none}
.sum .num{flex:1;min-width:0;font-size:30px;font-weight:300;line-height:1;display:flex;align-items:baseline;gap:6px;letter-spacing:-.5px;white-space:nowrap}
.sum .abtn{height:46px;border-radius:23px;padding:0 20px;flex:none;font-size:15.5px}
.sum .num small{font-size:14px;letter-spacing:0;color:color-mix(in srgb,currentColor 90%,transparent)}
.abtn{height:50px;border-radius:25px;border:0;background:rgba(255,255,255,.3);color:#fff;font-size:16px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:9px;
  transition:transform .2s,background-color .35s}
.abtn:active{transform:scale(.96)}
.abtn.armed{background:rgba(255,206,164,.8);animation:pulse 1.1s ease-in-out infinite}
.abtn[disabled]{opacity:.55}

/* ---------- Klima */
.page-climate{display:grid;gap:14px;grid-auto-rows:minmax(0,1fr);padding-bottom:4px}
.cl{border-radius:24px;padding:14px 16px 12px;display:flex;flex-direction:column;min-height:0}
.ch{display:flex;align-items:center;justify-content:space-between;gap:8px;height:28px;flex:none}
.ch b{font-size:17.5px;font-weight:600;white-space:nowrap;min-width:0;display:flex;align-items:center;gap:8px}
.ch b span{overflow:hidden;text-overflow:ellipsis}
.ch b .ic{font-size:14px;color:color-mix(in srgb,currentColor 60%,transparent)}
.cr{display:flex;align-items:flex-end;gap:12px;margin-top:2px;flex:none}
.ct{font-size:42px;font-weight:300;line-height:1.05;letter-spacing:-.5px;white-space:nowrap}
.cs,.ce{display:flex;flex-direction:column;font-size:14px;line-height:1.5;padding-bottom:5px;white-space:nowrap}
.cs b{font-weight:500;display:flex;align-items:center}
.ce{margin-left:auto;align-items:flex-end;font-weight:500;font-size:17.5px;padding-bottom:4px}
.ce span{display:flex;align-items:center;gap:5px}
.ce .ic{font-size:17px}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff8a5c;margin-right:6px;box-shadow:0 0 8px #ff8a5c;animation:glow 1.8s ease-in-out infinite}
@keyframes glow{50%{opacity:.45}}
.chart{flex:1;min-height:54px;margin-top:6px;border-radius:14px;background:rgba(30,50,108,.74);position:relative;overflow:hidden;display:grid;place-items:center;font-size:14px;font-weight:500}
.chart svg{position:absolute;inset:0;width:100%;height:100%}
.chart .ln{fill:none;stroke:#cfe3ff;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1;animation:draw 1.4s .15s ease-out forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.chart .ar2{fill:url(#gh-area);animation:fade 1.2s .5s backwards}
@keyframes fade{from{opacity:0}to{opacity:1}}
.chart .tg{stroke:#ffb27a;stroke-width:1.2;stroke-dasharray:4 5;vector-effect:non-scaling-stroke;opacity:.8}
.chart .lab{position:absolute;font-size:11px;font-weight:400;color:color-mix(in srgb,currentColor 84%,transparent);left:9px}
.chart .lab.hi{top:6px}.chart .lab.lo{bottom:6px}.chart .lab.r{left:auto;right:9px;bottom:6px}
.cc{display:flex;align-items:center;gap:6px;margin-top:5px;height:40px;flex:none}
.rb{width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;flex:none;transition:transform .15s,background-color .2s}
.rb .ic{font-size:17px}
.rb:active{transform:scale(.86);background:rgba(255,255,255,.3)}
.set{font-size:19px;min-width:60px;text-align:center;font-variant-numeric:tabular-nums}
.set.pend{color:#ffe1b8}
.preset{font-size:13px;color:color-mix(in srgb,currentColor 84%,transparent);margin-left:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
.rb.pwr{margin:0 auto}
.cc .boost{margin-left:0}
.cc.nar{gap:4px}
.cc.nar .rb{width:36px;height:36px}
.cc.nar .set{min-width:50px;font-size:18px}
.cc.nar .boost{height:36px;padding:0 11px;gap:5px;font-size:15px}
.cl{transition:background .5s,border-color .5s,color .5s}
.cl.off{background:linear-gradient(158deg,rgba(112,122,142,.34) 0%,rgba(104,114,134,.42) 100%);border-color:rgba(255,255,255,.12);color:rgba(255,255,255,.62)}
.cl.off .pill{background:rgba(255,255,255,.14)}
.con{flex:1;min-height:0;display:grid;place-items:center;padding-bottom:18px}
.con .rb{width:50px;height:50px;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.26);color:#fff;animation:pop .45s cubic-bezier(.3,1.4,.5,1) backwards}
.con .rb .ic{font-size:21px}
.boost{margin-left:auto;height:38px;padding:0 16px;border-radius:19px;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:15.5px;font-weight:500;display:flex;align-items:center;gap:7px;flex:none;
  transition:transform .2s,background-color .35s,color .35s}
.boost .ic{font-size:16px}
.boost:active{transform:scale(.94)}
.boost.on{background:#f7a65c;color:#5a2e08}
.hz .hrs{margin-top:5px}
#stage.short .hz .hrs{margin-top:2px}
#stage.short .hz .hr{padding:2px 0}
#stage.short .hz .hr .ni{width:34px;height:34px}
.hrs{flex:1;min-height:0}
.hr{display:flex;align-items:center;gap:12px;padding:6px 0}
.hr .ni{width:36px;height:36px;border-radius:11px}
.hr .ni .ic{font-size:19px}
.hr .nt b{font-size:15.5px}
.hr .nt span{font-size:12.5px;white-space:nowrap}
.hr em{font-style:normal;font-size:14px;font-weight:500;margin-left:auto;white-space:nowrap}

/* ---------- Rollos */
.page-covers{display:grid;grid-template-columns:1fr 1.06fr;gap:20px}
.cvg{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:minmax(150px,1fr);gap:12px;min-height:0}
.cv{border-radius:22px;padding:10px;display:flex;flex-direction:column;min-height:0}
.cv.na{opacity:.6}
.win{position:relative;flex:1;min-height:40px;border-radius:13px;overflow:hidden;background:linear-gradient(180deg,rgba(78,120,222,.5),rgba(104,146,230,.36));border:1px solid rgba(255,255,255,.12);touch-action:none}
.win .mu{position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(255,255,255,.22)}
.shw{position:absolute;left:7px;right:7px;top:7px;bottom:7px;pointer-events:none}
.shade{position:absolute;left:0;right:0;top:0;height:0;min-height:3px;transition:height .8s cubic-bezier(.4,0,.2,1);
  background:repeating-linear-gradient(180deg,rgba(236,243,255,.66) 0 5px,rgba(120,152,218,.5) 5px 6px);border-bottom:3px solid #fff;border-radius:2px;box-shadow:0 2px 8px rgba(20,40,100,.2)}
.win.drag .shade{transition:none}
.win .pct{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:32px;padding:0 13px;border-radius:16px;background:rgba(29,43,77,.9);font-size:15px;font-weight:600;display:none;align-items:center}
.win.drag .pct{display:flex}
.badges{position:absolute;right:7px;top:10px;display:flex;flex-direction:column;align-items:flex-end;gap:5px}
.badge{height:26px;padding:0 10px;border-radius:13px;background:rgba(29,43,77,.88);font-size:12.5px;font-weight:500;display:flex;align-items:center;gap:5px;white-space:nowrap;animation:pop .4s backwards}
.badge .ic{font-size:14px}
.badge.warn{color:#ffc27a}
.cn{display:flex;align-items:center;gap:7px;font-size:16px;font-weight:500;margin:8px 4px 0;white-space:nowrap;overflow:hidden}
.cn .ic{font-size:13px;color:color-mix(in srgb,currentColor 60%,transparent)}
.cst{font-size:13.5px;color:color-mix(in srgb,currentColor 92%,transparent);margin:1px 4px 2px;display:flex;align-items:center;gap:5px;height:19px;white-space:nowrap}
.cst .ic{font-size:14px}
.cst i{font-style:normal;display:inline-block}
.cst.mv i{animation:bob .9s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(2px)}}
.cva{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:12px;flex:none}
.auto{border-radius:24px;padding:14px 18px;flex:none}
.ah{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.ah b{font-size:18px;font-weight:600}
.ah span{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tlw{position:relative;height:98px;margin:0 8px 2px}
.tl-in{position:absolute;left:40px;right:16px;top:0;bottom:0}
.tl-base{position:absolute;left:-12px;right:-16px;top:54px;height:4px;border-radius:2px;background:rgba(255,255,255,.22)}
.tl-seg{position:absolute;top:53px;height:6px;border-radius:3px;background:linear-gradient(90deg,#f6b25c,#f8c873);box-shadow:0 0 12px rgba(255,190,100,.6);transition:left .6s,width .6s}
.tl-h{position:absolute;left:0;top:47px;font-size:12.5px;color:color-mix(in srgb,currentColor 84%,transparent)}
.tl-p{position:absolute;top:47px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#aebdea;border:3px solid #24356b;box-shadow:0 0 0 1px rgba(255,255,255,.35)}
.tl-p.hot{background:#f4e6c8}
.tl-t{position:absolute;transform:translateX(-50%);font-size:12.5px;line-height:1.25;text-align:center;white-space:nowrap}
.tl-t b{display:block;font-size:14px;font-weight:500}
.tl-t.up{bottom:50px}.tl-t.dn{top:70px}
.tl-t.past{color:color-mix(in srgb,currentColor 84%,transparent)}.tl-t.next b{font-weight:600}
.tl-t.mid{top:6px;opacity:1}.tl-t.mid b{font-weight:600}
.tl-now{position:absolute;top:44px;width:2px;height:24px;margin-left:-1px;background:#fff;border-radius:1px;box-shadow:0 0 6px rgba(255,255,255,.7)}
.tl-nowl{position:absolute;top:72px;transform:translateX(-50%);height:19px;padding:0 8px;border-radius:10px;background:rgba(255,255,255,.3);font-size:12px;font-weight:600;display:flex;align-items:center}
.ar{display:flex;align-items:center;gap:14px;padding:6px 0}
.ar .ni{width:38px;height:38px;border-radius:11px}
.ar .ni .ic{font-size:20px}
.chips2{display:flex;align-items:center;gap:7px;margin-top:6px;overflow:hidden}
.chips2 small{font-size:12px;line-height:1.15;color:color-mix(in srgb,currentColor 92%,transparent);width:84px;flex:none}
.ck{height:34px;padding:0 12px;border-radius:17px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.14);font-size:14px;display:block;line-height:32px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:44px;flex:0 1 auto;transition:background-color .3s,color .3s,transform .2s}
.ck:active{transform:scale(.94)}
.ck.on{background:#f7a65c;color:#4a2606;font-weight:500;border-color:transparent}
.log{border-radius:24px;padding:14px 18px;margin-top:14px;flex:1;min-height:0;overflow:hidden}
.log .h{font-size:17px;font-weight:600;display:block;margin-bottom:6px}
.lr{display:flex;align-items:center;gap:14px;font-size:14.5px;padding:5px 0;white-space:nowrap}
.lr time{width:44px;color:color-mix(in srgb,currentColor 84%,transparent);font-variant-numeric:tabular-nums;flex:none}
.lr .ic{font-size:16px;color:color-mix(in srgb,currentColor 90%,transparent)}
.lr span{overflow:hidden;text-overflow:ellipsis}
.lr span b{font-weight:500}

/* ---------- Kameras */
.page-cameras{display:flex;flex-direction:column;gap:14px;padding-bottom:4px}
.crow{display:grid;gap:14px}
.crow .cam{min-width:0}
.cam{position:relative;border-radius:22px;overflow:hidden;background:linear-gradient(135deg,#3a5286,#1c2948);box-shadow:0 10px 30px rgba(30,60,130,.2)}
.cam .imgs{position:absolute;inset:0}
.cam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .7s}
.cam img.show{opacity:1}
.cam::after{content:"";position:absolute;inset:auto 0 0 0;height:55%;background:linear-gradient(180deg,transparent,rgba(8,14,30,.72));pointer-events:none}
.ci{position:absolute;left:18px;bottom:14px;right:74px;z-index:1}
.ci b{display:block;font-size:19px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ci span{display:flex;align-items:center;gap:6px;font-size:14px;color:color-mix(in srgb,currentColor 95%,transparent);margin-top:1px;white-space:nowrap}
.ci .ic{font-size:15px}
.play{position:absolute;right:16px;bottom:14px;z-index:1;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.95);color:#1d2b4d;display:grid;place-items:center;box-shadow:0 6px 16px rgba(0,0,0,.25);transition:transform .2s}
.cam:active .play{transform:scale(.88)}
.play .ic{font-size:18px;margin-left:2px}
.cb{position:absolute;right:14px;top:12px;z-index:1;width:32px;height:32px;border-radius:50%;background:rgba(15,22,40,.6);display:grid;place-items:center}
.cb .ic{font-size:16px}
.cb.warn{color:#ffb14d}
.live{position:absolute;left:16px;top:14px;z-index:1;height:24px;padding:0 10px;border-radius:12px;background:rgba(15,22,40,.55);font-size:12px;font-weight:600;letter-spacing:.8px;display:flex;align-items:center;gap:6px}
.live i{width:7px;height:7px;border-radius:50%;background:#ff5d5d;box-shadow:0 0 7px #ff5d5d;animation:glow 1.6s ease-in-out infinite}
.live{animation:fade .5s backwards;transition:background-color .4s}
.live.mv{background:rgba(214,60,60,.85)}
.live.mv i{background:#fff;box-shadow:0 0 7px #fff}
.ph{position:absolute;inset:0;display:grid;place-items:center;color:color-mix(in srgb,currentColor 30%,transparent)}
.ph .ic{font-size:64px;stroke-width:1.2}

/* ---------- Saugroboter */
.page-vacuum{display:grid;grid-template-columns:1.42fr 1fr;gap:18px;padding-bottom:4px}
.map{border-radius:26px;padding:14px 18px 16px;display:flex;flex-direction:column;min-height:0;flex:1}
.mh{display:flex;align-items:center;gap:14px;height:38px;flex:none;position:relative;z-index:2}
.mh b{font-size:18px;font-weight:600}
.mh span{font-size:13.5px;color:color-mix(in srgb,currentColor 84%,transparent);display:flex;align-items:center;gap:7px;white-space:nowrap;overflow:hidden}
.dk{margin-left:auto;height:36px;padding:0 16px;border-radius:18px;border:0;background:rgba(29,43,77,.82);color:#fff;font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px;flex:none;animation:pop .35s backwards;transition:transform .2s}
.dk .ic{font-size:15px}
.dk:active{transform:scale(.94)}
.mapw{position:relative;flex:1;min-height:0;margin-top:8px}
.zb{margin-left:auto;height:36px;padding:0 15px;border-radius:18px;border:1px solid rgba(255,255,255,.34);background:rgba(255,255,255,.16);color:#fff;font-size:15px;font-weight:500;display:flex;align-items:center;gap:8px;flex:none;transition:transform .2s,background-color .3s}
.zb .ic{font-size:16px}
.zb.on{background:rgba(29,43,77,.82);border-color:transparent;font-weight:600}
.zb:active{transform:scale(.94)}
.zb~.dk{margin-left:8px}
.mapw.zoning{cursor:crosshair;touch-action:none}
.mapw.zoning .rp{pointer-events:none;opacity:.32}
.rp{transition:opacity .3s}
.zr{position:absolute;border:2px dashed #fff;border-radius:7px;background:rgba(255,255,255,.28);box-shadow:0 0 0 1px rgba(29,43,77,.4),0 6px 18px rgba(20,40,100,.25);pointer-events:none}
.zr span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(29,43,77,.9);color:#fff;font-size:13px;font-weight:600;padding:4px 10px;border-radius:12px;white-space:nowrap}
.est.zl{display:flex;align-items:center;gap:10px;overflow:visible}
.est.zl span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}
.zx{height:28px;padding:0 12px;border-radius:14px;border:1px solid rgba(255,255,255,.34);background:rgba(255,255,255,.16);color:#fff;font-size:13.5px;font-weight:600;flex:none}
.zx:active{transform:scale(.93)}
.start.off{opacity:.6}
.mapi{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.mapi .rp{pointer-events:auto}
.mapi img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none;filter:drop-shadow(0 10px 20px rgba(20,50,120,.25))}
.rp{position:absolute;transform:translate(-50%,-50%);height:34px;padding:0 14px 0 6px;border-radius:17px;display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:600;
  background:rgba(255,255,255,.95);color:#3a4a6b;box-shadow:0 4px 12px rgba(20,40,100,.25);transition:background-color .3s,color .3s,transform .2s cubic-bezier(.3,1.4,.5,1);white-space:nowrap;border:0}
.rp:active{transform:translate(-50%,-50%) scale(.92)}
.rp i{width:22px;height:22px;border-radius:50%;border:3px solid #f08a4b;box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 6px #f08a4b;flex:none;transition:border-color .3s,box-shadow .3s}
.rp.sel{background:rgba(29,43,77,.93);color:#fff}
.rp.sel i{border-color:#a9bce0;box-shadow:inset 0 0 0 3px #1d2b4d,inset 0 0 0 6px #7188b4}
.rpl{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;flex:none}
.rpl .rp{position:static;transform:none}
.rpl .rp:active{transform:scale(.92)}
.vst{border-radius:24px;padding:12px 18px;display:flex;align-items:center;gap:16px;flex:none}
.bot{width:54px;height:54px;flex:none;filter:drop-shadow(0 6px 8px rgba(20,40,100,.3))}
.bot.run{animation:spin 6s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.vb{font-size:11.5px;letter-spacing:2.5px;color:color-mix(in srgb,currentColor 84%,transparent);text-transform:uppercase;white-space:nowrap}
.vb small{letter-spacing:1px;font-size:10.5px;color:color-mix(in srgb,currentColor 90%,transparent);margin-left:5px}
.vs{font-size:23px;font-weight:600;line-height:1.2;white-space:nowrap}
.vd{font-size:14.5px;color:color-mix(in srgb,currentColor 92%,transparent);white-space:nowrap}
.bat{margin-left:auto;text-align:right;flex:none}
.bat b{font-size:20px;font-weight:600;display:block;white-space:nowrap}
.bat span{font-size:12.5px;color:color-mix(in srgb,currentColor 84%,transparent)}
.cln{border-radius:24px;padding:13px 16px;margin-top:10px;flex:none}
.cap{font-size:13px;letter-spacing:1.4px;text-transform:uppercase;color:color-mix(in srgb,currentColor 85%,transparent);font-weight:500;display:flex;justify-content:space-between;align-items:center;margin:0 4px 6px;min-height:24px}
.cap small{letter-spacing:0;text-transform:none;font-size:13px;font-weight:500}
.fan{display:flex;align-items:center;gap:8px;letter-spacing:0;text-transform:none;color:#fff;margin:-3px -4px 5px auto}
.fan>.ic{font-size:16px}
.fs{height:32px;border-radius:16px;background:rgba(58,98,180,.46);padding:3px;display:flex;position:relative}
.fs button{flex:none;width:56px;border:0;background:none;color:#fff;font-size:13px;font-weight:500;padding:0;border-radius:13px;position:relative;z-index:1;white-space:nowrap;transition:transform .18s}
.fs button:active{transform:scale(.9)}
.fs .si{position:absolute;top:3px;bottom:3px;left:3px;width:56px;border-radius:13px;background:rgba(255,255,255,.3);transition:left .38s cubic-bezier(.3,1.3,.5,1),opacity .3s}
.prs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.prs.one{grid-template-columns:1fr}
.prs.one .pr{min-height:48px;flex-direction:row;align-items:center;justify-content:space-between;gap:12px}
.prs.one .pr span{flex:none}
.pr{border-radius:14px;padding:9px 14px;background:rgba(58,98,180,.44);min-height:50px;display:flex;flex-direction:column;justify-content:center;transition:background-color .3s,color .3s,transform .18s,box-shadow .3s;min-width:0}
.pr:active{transform:scale(.96)}
.pr b{font-size:15px;font-weight:600;line-height:1.25;overflow:hidden;text-overflow:ellipsis}
.pr span{font-size:12.5px;color:color-mix(in srgb,currentColor 88%,transparent);display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden}
.pr span .ic{font-size:13px}
.pr span em{font-style:normal;color:#c4e2ff;display:inline-flex;align-items:center;gap:4px}
.pr.sel{background:#fff;color:#2c3550;box-shadow:0 6px 16px rgba(20,40,100,.2)}
.pr.sel b{font-weight:500}
.pr.sel span em{color:#5b78b8}
.est{font-size:14.5px;font-weight:500;margin:8px 4px;height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.go{display:flex;gap:10px;align-items:center}
.seg{flex:1.45;height:48px;border-radius:24px;background:rgba(58,98,180,.46);padding:4px;display:flex;position:relative;min-width:0}
.seg button{flex:1;border:0;background:none;font-size:14.5px;font-weight:500;border-radius:20px;position:relative;z-index:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 6px}
.seg .si{position:absolute;top:4px;bottom:4px;left:4px;width:0;border-radius:20px;background:rgba(255,255,255,.28);transition:left .38s cubic-bezier(.3,1.3,.5,1),width .38s}
.start{flex:1;height:48px;border-radius:24px;border:0;background:#fff;color:#2c3550;font-size:16.5px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:9px;
  box-shadow:0 6px 16px rgba(20,40,100,.2);transition:transform .2s,opacity .3s;white-space:nowrap;min-width:0}
.start .ic{font-size:17px}
.start:active{transform:scale(.95)}
.start.sec{background:rgba(255,255,255,.2);color:#fff;box-shadow:none}
.care{border-radius:24px;padding:10px 16px;margin-top:10px;flex:1;min-height:0;overflow:hidden}
.bars{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:14px;margin:0 4px}
.bar b{font-size:16px;font-weight:600;display:flex;align-items:center;gap:8px;white-space:nowrap}
.bar b .ic{font-size:16px}
.bar i{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.22);margin:5px 0 4px;overflow:hidden}
.bar i u{display:block;height:100%;background:#fff;border-radius:3px;transition:width .9s cubic-bezier(.2,.8,.2,1)}
.bar span{font-size:12.5px;color:color-mix(in srgb,currentColor 84%,transparent);white-space:nowrap;display:block;overflow:hidden;text-overflow:ellipsis}
.bar.low i u{background:#ffb14d}
.bar.low b{color:#ffcf96}
.dacts{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin-top:9px}
.dact{height:34px;border-radius:17px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.15);color:#fff;font-size:13.5px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;min-width:0;padding:0 8px;transition:transform .18s,background-color .3s,color .3s}
.dact .ic{font-size:15px;flex:none}
.dact span{overflow:hidden;text-overflow:ellipsis}
.dact:active{transform:scale(.95)}
.dact.on{background:#fff;color:#2c3550;border-color:transparent;font-weight:600}
.dact.na{opacity:.55}
.vst.alert{background:linear-gradient(158deg,rgba(255,196,128,.5),rgba(255,160,96,.36));border-color:rgba(255,222,180,.7)}
.vst.alert .vd{color:#fff;font-weight:500;display:flex;align-items:center;gap:6px;min-width:0}
.vst.alert .vd .ic{font-size:15px;flex:none}
.vst.alert .vd span{overflow:hidden;text-overflow:ellipsis}
#stage.short .vst{padding:9px 18px}
#stage.short .bot{width:48px;height:48px}
#stage.short .vs{font-size:21.5px}
#stage.short .cln{padding:10px 16px;margin-top:8px}
#stage.short .prs.one .pr{min-height:44px;padding-top:6px;padding-bottom:6px}
#stage.short .est{margin:6px 4px}
#stage.short .seg,#stage.short .start{height:46px}
#stage.short .care{padding:8px 16px;margin-top:8px}
#stage.short .care .cap{margin-bottom:4px}
#stage.short .bar i{margin:4px 0 3px}
#stage.short .dact{height:32px}
#stage.short .dacts{margin-top:7px}
.cnote{font-size:12.5px;color:color-mix(in srgb,currentColor 84%,transparent);margin:10px 4px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* ---------- Kameras: Live-Bild */
.cam .vid{position:absolute;inset:0;overflow:hidden;opacity:0;transition:opacity .7s;pointer-events:none}
.cam .vid[data-on]{opacity:1}
.cam .vid>*{position:absolute;inset:0;width:100%;height:100%;display:block}
.cam .vid>img{opacity:1;object-fit:cover}

/* ---------- Schalter Hell / Dunkel */
.thm{position:relative;width:74px;height:40px;border-radius:20px;padding:0 9px;display:flex;align-items:center;justify-content:space-between;flex:none;
  background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 1px 0 rgba(255,255,255,.18);transition:transform .2s,background-color .5s;animation:pop .45s cubic-bezier(.3,1.4,.5,1) backwards}
.thm:active{transform:scale(.93)}
.thm i{position:absolute;left:3px;top:3px;width:32px;height:32px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(20,40,100,.25);
  transition:transform .55s cubic-bezier(.3,1.4,.5,1),background-color .5s,box-shadow .5s}
.thm .ic{position:relative;font-size:18px;transition:color .45s,transform .7s cubic-bezier(.3,1.4,.5,1),opacity .45s}
.thm .ic:first-of-type{color:#e69a1c;stroke-width:2}
.thm .ic:last-of-type{color:#fff;opacity:.8;transform:rotate(-70deg) scale(.86)}
.thm.dk i{transform:translateX(34px);background:#27365f;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 0 14px rgba(120,150,255,.45)}
.thm.dk .ic:first-of-type{color:#fff;opacity:.6;transform:rotate(90deg) scale(.86)}
.thm.dk .ic:last-of-type{color:#dfe7ff;opacity:1;transform:none}
.wipe{position:absolute;inset:0;z-index:20;pointer-events:none;background:linear-gradient(177deg,#5789d6 0%,#6798de 24%,#7ba8e5 52%,#9bbfec 82%,#aecbf0 100%)}
.wipe.dark{background:linear-gradient(177deg,#080d1b 0%,#0b1326 30%,#0f1a34 62%,#152447 100%)}

/* ---------- Dunkles Design */
#stage.dark{background:linear-gradient(177deg,#080d1b 0%,#0b1326 30%,#0f1a34 62%,#152447 100%)}
.dark .amb{background:radial-gradient(520px 380px at 20% 24%,rgba(92,128,236,.17),transparent 70%),
    radial-gradient(760px 520px at 80% 82%,rgba(124,112,236,.15),transparent 70%),
    radial-gradient(640px 440px at 72% 6%,rgba(40,96,210,.24),transparent 70%)}
.dark .chip,.dark .thm{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
.dark .tile{background:linear-gradient(158deg,rgba(255,255,255,.045) 0%,rgba(255,255,255,.075) 52%,rgba(255,255,255,.115) 100%);border-color:rgba(255,255,255,.1);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 10px 30px rgba(0,0,0,.3)}
.dark .tile::before{background:radial-gradient(125% 95% at 100% 0%,rgba(255,176,96,.5),transparent 58%),radial-gradient(115% 95% at 0% 100%,rgba(255,150,80,.4),transparent 60%)}
.dark .ib{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.12)}
.dark .ib.amber,.dark .ib.orange,.dark .ib.sky,.dark .ib.green{border-color:transparent}
.dark .ib.amber{background:#f8c754}.dark .ib.orange{background:#f7a65c}.dark .ib.sky{background:#8fdcf8}.dark .ib.green{background:#7fe0a8}
.dark .ni{background:rgba(130,150,200,.2)}
.dark .ni.dark{background:#05070c}
.dark .ni.violet{background:rgba(124,112,236,.6)}.dark .ni.tan{background:rgba(196,170,138,.6)}.dark .ni.blue{background:rgba(92,128,236,.62)}.dark .ni.sand{background:rgba(214,204,186,.55)}
.dark .ni.red{background:rgba(232,110,90,.66)}.dark .ni.greenb{background:rgba(74,184,134,.62)}
.dark .pw{background:rgba(255,255,255,.1)}
.dark .pw.on{background:#f8c754}
.dark .oo,.dark .fs,.dark .seg{background:rgba(255,255,255,.07)}
.dark .oo .si,.dark .fs .si,.dark .seg .si{background:rgba(255,255,255,.2)}
.dark .oo.on .si{background:#f8c754}
.dark .pill{background:rgba(255,255,255,.13)}
.dark .pill.heat{background:#c9694a}.dark .pill.ok{background:#3c9c70}.dark .pill.warnp{background:#cf8539}
.dark .sw{background:rgba(255,255,255,.16)}
.dark .sw.on{background:#4bbf68}
.dark .gbtn{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.1)}
.dark nav{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 10px 30px rgba(0,0,0,.35)}
.dark nav .ind{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.14)}
.dark nav button.dflt{background:rgba(255,255,255,.08)}
.dark #toast{background:#eef2fb;color:#17213d;box-shadow:0 12px 30px rgba(0,0,0,.5)}
.dark .sc{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.08)}
.dark .sc.armed{background:rgba(255,170,110,.5)}
.dark .sc.active{background:rgba(255,160,84,.6)}
.dark .wd,.dark .age,.dark .fc,.dark .td{background:rgba(255,255,255,.06)}
.dark .wd.today{background:#eef2fb;color:#17213d;box-shadow:0 6px 16px rgba(0,0,0,.35)}
.dark .tin{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}
.dark .tin:focus{background:rgba(255,255,255,.13);border-color:rgba(255,255,255,.7)}
.dark .lt{background:rgba(255,255,255,.065);border-color:rgba(255,255,255,.085)}
.dark .lt.on{background:linear-gradient(160deg,rgba(255,200,132,.46),rgba(255,158,92,.26));border-color:rgba(255,208,150,.42)}
.dark .lt.na{background:rgba(255,255,255,.03)}
.dark .abtn{background:rgba(255,255,255,.14)}
.dark .abtn.armed{background:rgba(255,170,110,.6)}
.dark .chart{background:rgba(0,0,0,.3)}
.dark .rb{background:rgba(255,255,255,.09)}
.dark .boost{background:rgba(255,255,255,.1)}
.dark .boost.on{background:#f7a65c}
.dark .cl.off{background:linear-gradient(158deg,rgba(255,255,255,.02) 0%,rgba(255,255,255,.035) 100%);border-color:rgba(255,255,255,.07);color:rgba(255,255,255,.55)}
.dark .con .rb{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.16)}
.dark .win{background:linear-gradient(180deg,rgba(64,96,190,.36),rgba(40,62,130,.2));border-color:rgba(255,255,255,.09)}
.dark .shade{background:repeating-linear-gradient(180deg,rgba(196,208,238,.34) 0 5px,rgba(70,90,150,.42) 5px 6px);border-bottom-color:#c9d4f0;box-shadow:0 2px 8px rgba(0,0,0,.35)}
.dark .win .pct,.dark .badge{background:rgba(6,10,22,.86)}
.dark .tl-base{background:rgba(255,255,255,.14)}
.dark .tl-p{border-color:#0e1730}
.dark .tl-nowl{background:rgba(255,255,255,.18)}
.dark .ck{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.1)}
.dark .ck.on{background:#f7a65c;border-color:transparent}
.dark .cam{box-shadow:0 10px 30px rgba(0,0,0,.4)}
.dark .dk{background:rgba(255,255,255,.17)}
.dark .zb{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.2)}
.dark .zb.on{background:rgba(255,255,255,.24);border-color:transparent}
.dark .zx{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.2)}
.dark .rp{box-shadow:0 4px 12px rgba(0,0,0,.45)}
.dark .rp.sel{box-shadow:0 0 0 1.5px rgba(255,255,255,.6),0 4px 12px rgba(0,0,0,.45)}
.dark .pr{background:rgba(255,255,255,.07)}
.dark .pr.sel,.dark .start,.dark .dact.on{background:#eef2fb;color:#17213d;box-shadow:0 6px 16px rgba(0,0,0,.35)}
.dark .start.sec{background:rgba(255,255,255,.12);color:#fff;box-shadow:none}
.dark .bar i{background:rgba(255,255,255,.14)}
.dark .dact{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.16)}
.dark .vst.alert{background:linear-gradient(158deg,rgba(255,176,104,.36),rgba(255,140,80,.2));border-color:rgba(255,200,150,.45)}
/* ---------- Einstellungen */
nav button.ico{padding:0 12px;margin-left:11px}
nav button.ico::before{content:'';position:absolute;left:-7px;top:10px;bottom:10px;width:1px;background:rgba(255,255,255,.24)}
nav button.ico .ic{font-size:19px;transition:transform .6s cubic-bezier(.3,1.4,.5,1)}
nav button.ico.on .ic{transform:rotate(90deg)}
.page-settings{display:grid;grid-template-columns:1.25fr 1fr;gap:18px;align-items:start;max-width:980px;margin:0 auto}
.stt{border-radius:24px;padding:14px 18px 10px}
.stt .seg{height:48px;margin:2px 0 8px;flex:none}
.stt .seg button{font-size:15.5px}
.stt .ar{padding:8px 0;transition:opacity .4s}
.stt .ar.dim{opacity:.45;pointer-events:none}
.stp{display:flex;align-items:center;gap:6px;flex:none}
.stp .set{min-width:74px}
/* ---------- Groupalarm */
nav .alarm .ic{animation:blau 1s steps(1) infinite}
@keyframes blau{0%,24%,50%{fill:#0a5cff;filter:drop-shadow(0 0 5px #4d9bff)}12%,37%{fill:#d5e6ff;filter:drop-shadow(0 0 9px #7ab4ff)}62%,100%{fill:rgba(20,60,150,.6);filter:none}}
.page-groupalarm{display:grid;grid-template-columns:1fr 1.25fr;grid-template-rows:minmax(0,1fr) 96px;gap:14px 16px;padding-bottom:12px}
.gal{display:flex;flex-direction:column;gap:14px;min-height:0;min-width:0}
.gah{flex:1;min-height:0;border-radius:24px;padding:18px 20px;display:flex;flex-direction:column;gap:14px}
.gah.act{background:linear-gradient(158deg,rgba(214,48,58,.78),rgba(232,84,72,.55));border-color:rgba(255,190,180,.4)}
.gah.act::before{opacity:1;background:radial-gradient(75% 90% at 0% 0%,rgba(60,130,255,.95),transparent 65%);animation:blitz 1.6s ease-in-out infinite}
@keyframes blitz{0%,20%,40%{opacity:.95}10%,30%{opacity:.35}65%,90%{opacity:.12}}
.gat{display:flex;align-items:center;gap:15px;flex:none}
.gab{width:58px;height:58px;border-radius:18px;background:rgba(255,255,255,.18);display:grid;place-items:center;flex:none}
.gab .ic{font-size:33px;fill:#2f7dff}
.gat .nt b{font-size:25px;line-height:1.15;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.gat .nt span{font-size:15.5px;margin-top:2px}
.gat .pill{height:30px;border-radius:15px;padding:0 13px;font-size:14px;text-shadow:0 1px 2px rgba(0,0,0,.35)}
.gam{flex:1;min-height:0;font-size:19px;line-height:1.36;white-space:pre-line;overflow-wrap:anywhere}
.gau{display:flex;flex-wrap:wrap;gap:7px;flex:none}
.gau span{height:28px;padding:0 12px;border-radius:14px;background:rgba(255,255,255,.18);font-size:13.5px;font-weight:500;display:flex;align-items:center;white-space:nowrap}
.gah.none{align-items:center;justify-content:center}
.gah.none .gab{width:84px;height:84px;border-radius:50%}
.gah.none .gab .ic{font-size:44px}
.gah.none b{font-size:22px;font-weight:500}
.gac{flex:none;height:78px;border-radius:22px;display:grid;grid-template-columns:repeat(3,1fr);align-items:center}
.gac>div{display:flex;align-items:center;justify-content:center;gap:8px}
.gac b{font-size:30px;font-weight:400;line-height:1}
.gac span{font-size:14px}
.gac .ic{font-size:20px;stroke-width:2.6}
.gac .y .ic{color:#7ff0ab}.gac .n .ic{color:#ffa79c}.gac .o .ic{color:#ffd88a}
.gai{flex:none;height:78px;border-radius:22px;padding:0 18px;display:flex;align-items:center;gap:14px}
.tile.gmap{border-radius:24px;min-height:0;background:#a9c6ea}
.tile.gmap>.gmt{position:absolute;inset:0;overflow:hidden;touch-action:none;cursor:grab}
.gml,.gmp{position:absolute;inset:0}
.gml{isolation:isolate;background:#dde5ee;filter:saturate(.85)}
.gml::after{content:"";position:absolute;inset:0;background:#8fb8f0;mix-blend-mode:multiply;opacity:.3;z-index:1}
.gml.dk2{filter:none;background:#141c33}
.gml.dk2 img{filter:invert(1) hue-rotate(180deg) brightness(.8) contrast(.72)}
.gml.dk2::after{background:#5b7fd0;mix-blend-mode:color;opacity:.6}
.gml img{position:absolute;opacity:0;transition:opacity .35s;max-width:none}
.gml img.ok{opacity:1}
.gmp{pointer-events:none}
.gmp small{position:absolute;right:10px;top:7px;font-size:9.5px;color:#23375f;opacity:.75}
.dark .gmp small{color:#dfe8ff;opacity:.6}
.gph,.gpa{position:absolute;width:0;height:0}
.gph .ic{position:absolute;left:-15px;top:-15px;width:30px;height:30px;padding:6px;border-radius:50%;background:#fff;color:#3b5c96;box-shadow:0 4px 12px rgba(20,40,90,.35)}
.gpa b{position:absolute;left:-23px;top:-23px;width:46px;height:46px;border-radius:50%;background:#e2383f;border:3px solid #fff;display:grid;place-items:center;box-shadow:0 6px 18px rgba(20,40,90,.45)}
.gpa .ic{font-size:23px;fill:#2f7dff;color:#fff}
.gpa i{position:absolute;left:-60px;top:-60px;width:120px;height:120px;border-radius:50%;background:rgba(47,125,255,.45);transform:scale(.3);opacity:0}
.gpa.act i{animation:welle 2.2s ease-out infinite}
.gpa.act i+i{animation-delay:1.1s}
@keyframes welle{from{transform:scale(.3);opacity:.9}to{transform:scale(1.25);opacity:0}}
.tile.gmap>.gmz{position:absolute;right:14px;top:26px;display:flex;flex-direction:column;gap:8px}
.gmz button{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(50,84,150,.82);color:#fff;display:grid;place-items:center;transition:transform .18s}
.gmz button:active{transform:scale(.9)}
.tile.gmap>.gma{position:absolute;left:14px;right:14px;bottom:14px;min-height:54px;padding:9px 18px;border-radius:19px;display:flex;align-items:center;gap:14px;background:rgba(44,76,140,.88);border:1px solid rgba(255,255,255,.25);pointer-events:none}
.gma b{flex:1;font-size:18.5px;font-weight:600;line-height:1.2}
.gma span{font-size:18px;white-space:nowrap}
.dark .gmap{background:#101a34}
.dark .gmz button,.dark .tile.gmap>.gma,.dark.tile.gmap>.gma{background:rgba(16,26,54,.9);border-color:rgba(255,255,255,.16)}
.gar{grid-column:1/-1;display:grid;grid-auto-flow:column;grid-template-columns:1.35fr 1.35fr;grid-auto-columns:1fr;gap:16px}
.gbig{border-radius:26px;border:1px solid rgba(255,255,255,.3);color:#fff;font-size:26px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:14px;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 10px 26px rgba(30,60,120,.2);transition:transform .18s,opacity .35s,filter .35s,box-shadow .35s}
.gbig .ic{font-size:33px;stroke-width:2.4}
.gbig:active{transform:scale(.97)}
.gbig.accepted{background:linear-gradient(160deg,#35c46d,#1b9a4f)}
.gbig.declined{background:linear-gradient(160deg,#f0584f,#cf2f34)}
.gbig.light{background:rgba(255,255,255,.17);font-size:20px}
.gbig.light .ic{font-size:26px}
.gbig.light.run{background:#f8c754;color:#6b4a10}
.gbig:disabled{opacity:.32;filter:saturate(.45);box-shadow:none;cursor:default}
.gbig.other{opacity:.5}
.gbig.me{box-shadow:0 0 0 4px rgba(255,255,255,.9),0 10px 26px rgba(30,60,120,.3)}
.gbig.busy{animation:sende .8s ease-in-out infinite alternate}
@keyframes sende{to{opacity:.55}}
.dark .gbig.light{background:rgba(255,255,255,.09);border-color:rgba(255,255,255,.12)}
.dark .gbig.light.run{background:#f8c754}

/* ---------- Einstellungen: Reiter, darunter eine Kachel */
.page-settings{grid-template-columns:minmax(0,1fr);justify-items:center;max-width:none;align-items:stretch;align-content:start;padding-bottom:12px}
.page-settings .stt{width:100%;max-width:820px;display:flex;flex-direction:column;padding:16px 22px 14px}
.page-settings .stt>.ar{flex:1;max-height:76px}
.sg2{display:grid;grid-template-columns:1fr 1fr;gap:0 36px;flex:none}
.cap.sub{margin-top:12px;padding-top:14px;border-top:1px solid rgba(255,255,255,.16)}
.alr{display:flex;align-items:center;gap:12px;height:46px;min-width:0}
.alr b{flex:1;min-width:0;font-size:16.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* ---------- Energie */
nav button{padding-left:13px;padding-right:13px}
.env{position:absolute;left:0;top:-92px;pointer-events:none;overflow:hidden}
.env>*{position:absolute;inset:0;width:100%;height:100%}
.env .eli{opacity:var(--lit,0)}
.snw{fill:#fff;opacity:max(calc(var(--snow,0)*.94),var(--rime,0))}.snw.nur{opacity:calc(var(--snow,0)*.94)}.reif{fill:#fff;opacity:var(--rime,0)}.eis{fill:#e6f4ff;opacity:calc(var(--ice,0)*.9)}.lawn{fill:var(--lawn,#7cb98c)}
.pt,.pg,.pc,.pd{fill:none;stroke-linecap:round}
.pt{stroke:#fff;stroke-opacity:.2;stroke-width:3}
.pg{stroke:var(--c);stroke-opacity:.2}.pc{stroke:var(--c);stroke-opacity:.72}
.pd{stroke:#fff;stroke-width:4;stroke-dasharray:0 18;animation:enpd var(--d) linear infinite}
.rev .pd{animation-direction:reverse}
@keyframes enpd{from{stroke-dashoffset:36}to{stroke-dashoffset:0}}
.cell{animation:encell 1.8s ease-in-out infinite}@keyframes encell{50%{opacity:.6}}
.bnp{animation:bnp 2.8s ease-in-out infinite}.bns{opacity:.6}.bnd{filter:brightness(.6)}.bnh .bnp{animation:bnh .8s ease-in-out infinite}.still .bnp{animation:none}
@keyframes bnh{0%,100%{opacity:0}50%{opacity:1}}@keyframes bnp{0%,100%{transform:none}50%{transform:scale(1.1)}}
.enly{position:absolute;width:1280px;height:720px;transform-origin:0 0;pointer-events:none}
.enly>[data-act]{pointer-events:auto}
main.enter .enly,main.enter .env{animation:fade .5s backwards}
.enly small,.enpop small{font-size:.55em;font-weight:500;margin-left:3px;opacity:.9}
.enly strong,.enpop strong{font-weight:400;font-variant-numeric:tabular-nums;white-space:nowrap}
.enly .good,.enpop .good{color:#a9f5c8}
.enly .hit{position:absolute;border-radius:20px}
.efl{position:absolute;display:flex;align-items:center;gap:8px;height:36px;padding:0 14px 0 5px;border-radius:18px;transform:translate(-50%,-50%);white-space:nowrap;font-size:15px;background:rgb(30,50,100);border:1.5px solid var(--c)}
.efl::after{content:"";position:absolute;inset:-5px 0}
.efl em,.erme em{font-style:normal;flex:none;display:grid;place-items:center;border-radius:50%;background:var(--c);color:#1c2a4d;width:26px;height:26px}
.efl .ic{font-size:16px}.efl strong{font-size:18px;font-weight:500}.efl b{font-weight:500}
.efl.aus{border-color:rgba(255,255,255,.25)}.efl.aus em,.efl.aus strong{opacity:.55}.efl.aus span{opacity:.7}
.efl.gross{border-color:rgba(255,255,255,.5)}.efl.gross strong{font-size:21px}
.esoc{position:absolute;transform:translateX(-50%);font-size:17px;font-weight:600;text-shadow:0 1px 5px rgba(12,24,60,.7)}
.ekp{position:absolute;inset:0;width:1280px;height:720px}
.enly .node{position:absolute;border-radius:50%;background:linear-gradient(158deg,rgba(38,62,120,.94),rgba(52,79,141,.94));box-shadow:0 10px 30px rgba(12,24,60,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.node>svg:first-child{position:absolute;inset:0;width:100%;height:100%}
.node .ic{font-size:27px}.node strong{font-size:27px;line-height:1.15}.node span{font-size:14.5px;max-width:86%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.node i{font-style:normal;font-size:14.5px}
.node.eng4{gap:0}.node.eng4 .ic{font-size:22px}.node.eng4 strong{font-size:25px;line-height:1.1}.node.eng4 span,.node.eng4 i{font-size:14px;line-height:1.2}
.node.big .ic{font-size:40px}.node.big strong{font-size:46px;font-weight:300}.node.big span{font-size:17px}
.enly .ecor{position:absolute;width:226px;height:112px;padding:14px 18px;background:rgba(36,59,116,.92);border-color:rgba(255,255,255,.2)}
.ecor h4{font-size:15.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ecor strong{display:block;font-size:31px;line-height:1.2}.ecor p{font-size:14.5px;white-space:nowrap}.ecor b,.eside b{font-weight:600}
.eside{position:absolute;font-size:15px;line-height:1.35;white-space:nowrap;text-shadow:0 1px 5px rgba(12,24,60,.6)}
.enhw{order:9;text-align:right;font-size:15px;line-height:1.35;margin-top:7px;white-space:nowrap}
.enhw b{display:block;font-size:17px;font-weight:500}.enhw span{opacity:.9}
.eni{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--ec);color:#22304f;transition:background-color .5s,color .5s}
.eni .ic{font-size:22px}
.enp .rb{width:44px;border-radius:19px;font-size:14px;font-weight:500}
.enp{gap:5px}
.enp .set{min-width:88px;white-space:nowrap}
/* Fenster der Energie-Seite */
.sheet.enpop{width:960px;background:linear-gradient(160deg,rgba(38,60,118,.98),rgba(24,40,86,.99));border-color:rgba(255,255,255,.2)}
.enph{display:flex;align-items:center;gap:14px;margin-bottom:14px;flex:none}
.ebi{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--c);color:#1c2a4d;flex:none}.ebi .ic{font-size:24px}
.eti{flex:1;min-width:0}.eti b{display:block;font-size:23px;font-weight:600;line-height:1.15}.eti span{font-size:14.5px;opacity:.88}
.enph .rb{width:46px;height:46px}
.spn{display:flex;gap:4px;background:rgba(255,255,255,.1);border-radius:21px;padding:4px}
.spn button{border:0;background:none;color:#fff;height:36px;padding:0 15px;border-radius:18px;font:inherit;font-size:14.5px;font-weight:500}.spn button.on{background:#fff;color:#1c2a4d}
.emit{display:grid;grid-template-columns:220px 1fr;gap:28px;align-items:center;flex:none}
.ebld{text-align:center}.ebld svg{width:210px;display:block;margin:0 auto 4px;overflow:visible}.ebld strong{font-size:28px;display:block;line-height:1.1}.ebld span{font-size:14px;opacity:.9}
.ecv{width:100%;display:block;overflow:visible}.ecv text{fill:#fff;font-size:13px;font-weight:500}
.vl{min-width:0;flex:none}.vlp{touch-action:none;cursor:crosshair}.vlp svg{pointer-events:none}
.vlk{display:flex;align-items:baseline;gap:12px;height:40px;white-space:nowrap;font-variant-numeric:tabular-nums}.enpop .vlk strong{font-size:27px;font-weight:500;line-height:38px}
.vlk span{font-size:15.5px;font-weight:500}.vlk em{font-style:normal;font-size:14.5px;opacity:.85}.enpop .vlk em small{font-size:.8em}.vlk em u{display:inline-block;width:22px;border-top:2px dashed #fff;margin:0 7px 4px 0}
.vlb{margin-left:auto;display:flex;gap:6px;align-self:flex-start}.vlb button{height:36px;min-width:36px;border:0;border-radius:18px;background:rgba(255,255,255,.14);color:#fff;display:flex;align-items:center;justify-content:center;gap:7px;font:inherit;font-size:14px;font-weight:500;padding:0 9px}.vlb .mt{padding:0 14px 0 11px}.vlb .ic{font-size:17px}
.ecv .li{fill:none;stroke-width:3;stroke-linejoin:round}.ecv .da{fill:none;stroke:#fff;stroke-width:2;stroke-dasharray:3 5;opacity:.55}.ecv .gi{stroke:#fff;stroke-opacity:.12}.ecv .ach{font-size:12px;fill:#d5def2;paint-order:stroke;stroke:#22376f;stroke-width:4px;stroke-linejoin:round}
.ecv .cu{stroke:#fff;stroke-width:1.5;opacity:.9}.ecv .ma{fill:#fff;opacity:.14}.ecv .mr{stroke:#fff;stroke-width:2}
.vls{position:relative;height:38px;margin-top:10px;border-radius:10px;background:rgba(255,255,255,.07);touch-action:none;cursor:pointer}.vls svg{position:absolute;inset:0;width:100%;height:100%;opacity:.55;pointer-events:none;border-radius:10px}
.vls i{position:absolute;top:0;bottom:0;background:rgba(14,24,54,.6);pointer-events:none}.vls b{position:absolute;top:0;bottom:0;border:2px solid #fff;border-radius:10px;pointer-events:none}
.vls b::before,.vls b::after{content:'';position:absolute;top:50%;width:10px;height:22px;margin-top:-11px;border-radius:5px;background:#fff}.vls b::before{left:-6px}.vls b::after{right:-6px}
.seg.gr3{width:330px}
.efkt{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:16px;flex:none}
.efkt>div{background:rgba(255,255,255,.09);border-radius:16px;padding:10px 15px;min-height:76px;min-width:0}
.efkt span{font-size:13.5px;opacity:.9;white-space:nowrap}.efkt>div>span{display:block}
.efkt b{display:block;font-size:23px;font-weight:500;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.efkt b span,.efkt i span{font-size:inherit;opacity:1}
.efkt i{font-style:normal;font-size:13px;opacity:.88}
.erme{display:grid;grid-template-columns:repeat(4,1fr);gap:4px 18px;margin-top:12px;font-size:14.5px;min-height:0}
.erme>div{display:flex;align-items:center;gap:8px;height:38px;min-width:0}.erme .ic{font-size:16px}
.erme span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.erme b{margin-left:auto;font-weight:500;white-space:nowrap}
.etn{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:14px}
.etn>div{background:rgba(255,255,255,.09);border:1.5px solid transparent;border-radius:20px;padding:20px 12px 16px;text-align:center;min-width:0}.etn>.an{border-color:var(--t)}
.etn svg{display:block;height:112px;margin:0 auto 12px}.etn .snw{display:none}
.etn>.an svg{transform-origin:50% 92%;animation:etn 2.8s ease-in-out infinite}.etn.still>.an svg{animation:none}
@keyframes etn{0%,100%{transform:none;filter:drop-shadow(0 0 3px transparent)}50%{transform:scale(1.06);filter:drop-shadow(0 0 12px var(--t))}}
.etn span{display:block;font-size:15.5px;opacity:.9}.etn b{display:block;font-size:25px;font-weight:600;line-height:1.3}
.etn strong{display:block;font-size:16.5px;line-height:1.35;margin-top:6px}.etn i{display:block;font-style:normal;font-size:14px;opacity:.8;margin-top:10px}
.ehop{display:flex;justify-content:center;gap:10px;margin-top:14px;flex:none}
.ehop button{width:46px;height:46px;border-radius:50%;border:0;display:grid;place-items:center;background:rgba(255,255,255,.1);color:var(--c)}.ehop .ic{font-size:22px}.ehop button.on{background:var(--c);color:#1c2a4d}
/* Zuordnen */
.sheet.encf{width:680px}
.enfs,.enpk{min-height:0;display:flex;flex-direction:column;gap:8px}.enpk{height:430px;margin-top:12px}
.enfr,.enpk>div{display:flex;align-items:center;gap:12px;min-height:62px;padding:8px 16px;border-radius:18px;background:rgba(255,255,255,.09);flex:none}
.enfr .chev,.enq .chev{font-size:17px;opacity:.7}
.enfr strong,.enpk strong{font-size:17px;font-weight:500}.enfr.leer .nt span{opacity:.65}
.enfr.nam{margin-bottom:8px}.enfr .tin{flex:0 0 300px}.enfr .enx{padding:0;justify-content:flex-end}.enfr.ri{flex-direction:column;align-items:stretch;gap:9px;padding:12px 16px}.enfr.ri .nt{flex:none}.enfr.ri .enx{justify-content:flex-start}.enfr .stp .set{min-width:74px;font-size:17px}
.enpop input.tin{user-select:text;-webkit-user-select:text}.enpk+.tin,.sheet>.tin{flex:none}
.enpk i{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.4);display:grid;place-items:center;flex:none}.enpk .on i{background:#fff;border-color:#fff;color:#1c2a4d}.enpk i .ic{font-size:16px;stroke-width:2.6}
.enpk .on{background:rgba(255,255,255,.18)}
.enl2{display:flex;align-items:center;gap:13px;padding:7px 0;min-width:0}.enl2.leer .eni{background:rgba(255,255,255,.14);color:#fff}.enl2.leer .nt{opacity:.65}
.page-settings{grid-auto-rows:max-content}
.page-settings .enset{max-width:none}
.stabs{flex:none;width:100%}.stabs button{padding:0 2px}
.ged{font-size:16px;user-select:text;-webkit-user-select:text;--primary-text-color:#fff;--secondary-text-color:rgba(255,255,255,.78);--divider-color:rgba(255,255,255,.2);--card-background-color:rgba(255,255,255,.12);--secondary-background-color:rgba(255,255,255,.16);--primary-color:#f8c754;--ged-text:#fff;--ged-on:#4a3508;--ged-sw:#56cf74;--error-color:#ffd3cb}
.enhd{display:flex;align-items:center;justify-content:space-between}
.stt .enhd .seg{flex:0 0 260px;height:44px;margin:0}
.ehs{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.ehs>svg{position:absolute}.ehs button{padding:14px 10px 10px;border-radius:18px;background:rgba(255,255,255,.1);border:2px solid transparent;color:inherit;font:inherit;font-size:15px;cursor:pointer}.ehs button.on{border-color:#ffcb57;background:rgba(255,255,255,.2)}.ehs button svg{display:block;width:100%;margin-bottom:8px}
.enset .cap.sub{margin-top:10px}
.enset .enpr{margin-right:0;letter-spacing:1.4px}
.enset .enpr .seg{flex:0 0 260px;height:44px;margin:0;text-transform:none;letter-spacing:0;color:#fff}
.enx{display:flex;flex-wrap:wrap;gap:7px;padding:10px 0 3px}
.enc{height:38px;padding:0 14px;border-radius:19px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.12);font-size:14.5px;font-weight:500;transition:background-color .3s,color .3s}
.enc.on{background:#fff;color:#2c3550}
.enn{font-size:15px;opacity:.75;padding:6px 0 8px}
/* ---------- Leiste: Symbole, Kurz, Kompakt */
.nv-icons,.nv-short{height:56px;border-radius:28px;bottom:13px;gap:3px}
.nv-icons .ind,.nv-short .ind{height:44px;border-radius:22px}
.nv-icons>button,.nv-short>button{height:44px;min-width:54px;padding:0 16px;border-radius:22px;font-size:16px;justify-content:center}
.nv-icons>button .ic,.nv-short>button .ic{font-size:21px}
.nv-icons>button.on,.nv-short>button{padding:0 19px}
.nv-icons>button.dflt,.nv-short>button.dflt,.nv-labels>button.dflt{margin-right:13px}
.nv-icons>button.ico,.nv-short>button.ico,.nv-labels>button.ico{margin-left:13px}
.nv-short>button.ico{padding:0 14px}
.nv-icons>button.dflt::after,.nv-short>button.dflt::after,.nv-labels>button.dflt::after{right:-9px;top:11px;bottom:11px}
.nv-icons>button.ico::before,.nv-short>button.ico::before,.nv-labels>button.ico::before{left:-9px;top:11px;bottom:11px;background:rgba(255,255,255,.3)}
.nv-short .more .ic{stroke-width:2.6}.nv-short .more.on .ic{stroke-width:inherit}
.nv-labels{height:64px;border-radius:24px;bottom:9px;gap:0}
.nv-labels .ind{height:52px;border-radius:19px}
.nv-labels>button{height:52px;min-width:80px;padding:0 8px;flex-direction:column;justify-content:center;gap:4px;font-size:13px;border-radius:19px}
.nv-labels>button .ic{font-size:21px}
.nvd{position:absolute;inset:-2000px;z-index:-1}
.nvm{position:absolute;left:50%;bottom:calc(100% + 12px);transform:translateX(-50%);display:grid;grid-template-columns:repeat(3,150px);gap:10px;padding:14px;border-radius:26px;background:rgba(88,132,206,.98);border:1px solid rgba(255,255,255,.28);box-shadow:0 18px 50px rgba(20,45,100,.35);animation:fade .18s ease}
.dark .nvm{background:rgba(32,42,62,.98)}
.nvm button{height:84px;padding:0;border-radius:18px;background:rgba(255,255,255,.15);flex-direction:column;justify-content:center;gap:9px}
.nvm button.cur{background:rgba(255,255,255,.3)}
.nvm button .ic{font-size:25px}
.dark .nvm button{background:rgba(255,255,255,.09)}.dark .nvm button.cur{background:rgba(255,255,255,.22)}
.nvc{padding:8px 0 4px;contain:inline-size}
/* ---------- Netzwerk */
.page-network{display:grid;grid-template-columns:1fr 340px;gap:16px;padding-bottom:4px}
.nwm{border-radius:26px;padding:12px 16px 14px;display:flex;flex-direction:column;min-height:0;min-width:0}
.nwc{display:flex;flex-direction:column;gap:12px;min-height:0;min-width:0}
.seg.nwv{position:absolute;left:50%;top:20px;width:440px;transform:translateX(-50%)}
.nwa{margin-left:auto;display:flex;gap:8px}.nwa .zb{margin:0}.nwa .ri{width:36px;padding:0;justify-content:center}.nwa .na{opacity:.4;pointer-events:none}
.nwg i{width:10px;height:10px;border-radius:50%;margin-left:8px}.nwg i:first-child{margin-left:2px}.nwg u{width:22px;border-top:2px dashed #c3cfe6;margin-left:8px}
.nwp{position:relative;flex:1;min-height:0;margin-top:6px}
.nwp{touch-action:none}.nwp.zo{overflow:hidden;border-radius:16px;cursor:grab}.nwp.zo:active{cursor:grabbing}
.nwi{position:absolute;left:0;top:0;width:100%;height:100%}
.nwi img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;-webkit-user-drag:none}
.nwi img.pl{filter:grayscale(1) brightness(1.35) contrast(.7);opacity:.42}.dark .nwi img.pl{opacity:.26}
.nwx{flex:1;height:100%;display:grid;place-items:center;font-size:16px;text-align:center}
.nwl{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.nwl .gu{stroke-width:2;stroke-dasharray:2 7}.nwl .nl{stroke-width:1.5;opacity:.3}.nwl .nl.an{opacity:.75}.nwl .aus{opacity:.1}
.nwn{position:absolute;width:0;height:0;border:0;background:none;padding:0;color:#fff;transition:opacity .25s;z-index:1}
.nwn i{position:absolute;left:-20px;top:-20px;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#20345f;border:3px solid var(--q);box-shadow:0 4px 12px rgba(10,20,50,.4)}
.nwn i .ic{font-size:19px}.nwn.router i{width:46px;height:46px;left:-23px;top:-23px}.nwn.router i .ic{font-size:22px}
.nwn.br i{width:58px;height:58px;left:-29px;top:-29px;background:#3f7fd6;border-color:#fff}.nwn.br i .ic{font-size:28px}
.nwn span{position:absolute;top:24px;left:0;transform:translateX(-50%);width:max-content;max-width:132px;text-align:center;font-size:13px;font-weight:500;line-height:17px;padding:2px 8px 3px;border-radius:10px;background:rgba(18,30,62,.82)}
.nwn.router span{top:27px}.nwn.br span{top:33px}
.nwn em{font-style:normal;font-weight:600;color:var(--q);white-space:nowrap}.nwn em::before{content:' '}
.nwn.off i{background:#4a5468;border-style:dashed}.nwn.aus{opacity:.22}.nwn.sel{z-index:3}.nwn.sel i{box-shadow:0 0 0 5px rgba(255,255,255,.35)}
.zb.dreh .ic{animation:spin 1.2s linear infinite}
#stage:not(.dark) .nwm,#stage:not(.dark) .nwt{background:linear-gradient(158deg,rgba(33,58,118,.8),rgba(44,74,142,.72))}
#stage:not(.dark) .nwi img.pl{opacity:.34}
:is(.vacuum,.rooms,.image) .nwn span{max-width:138px;text-wrap:balance}
:is(.vacuum,.rooms,.image) .nwn i{width:36px;height:36px;left:-18px;top:-18px}:is(.vacuum,.rooms,.image) .nwn.router i{width:40px;height:40px;left:-20px;top:-20px}:is(.vacuum,.rooms,.image) .nwn.br i{width:50px;height:50px;left:-25px;top:-25px}
:is(.vacuum,.rooms,.image) .nwn i .ic{font-size:18px}:is(.vacuum,.rooms,.image) .nwn.br i .ic{font-size:25px}
.nwn span{z-index:2}
.nwp.ed{touch-action:none;border-radius:16px;background-image:radial-gradient(rgba(255,255,255,.2) 1px,transparent 1.5px);background-size:22px 22px}
.nwp.ed .nwn{cursor:grab}.nwp.ed .nwl{opacity:.35}.nwn.frei i{animation:nwf 1.4s ease-in-out infinite alternate}
@keyframes nwf{to{box-shadow:0 0 0 7px rgba(255,255,255,.3)}}
.nwr{position:absolute;border:2px solid rgba(255,255,255,.42);background:rgba(255,255,255,.07);border-radius:6px}
.nwr b{position:absolute;left:10px;top:6px;font-size:13px;font-weight:500;opacity:.85;white-space:nowrap}
.nwr.ed{cursor:move;border-color:#fff;background:rgba(255,255,255,.13)}
.nwr u{position:absolute;right:-13px;bottom:-13px;width:34px;height:34px;cursor:nwse-resize;z-index:2}.nwr u::after{content:'';position:absolute;inset:9px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.4)}
.nwt{flex:1;min-height:0;border-radius:22px;padding:14px 14px 10px;display:flex;flex-direction:column}
.nws{min-height:0;flex:1}.nws .cap{margin-top:8px}
.nwf{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:0 0 12px;text-align:center}
.nwf b{display:block;font-size:27px;font-weight:400;line-height:1.2}.nwf span{font-size:12.5px;opacity:.9}.nwf .poor b{color:#ffb09e}
.nwz{width:100%;border:0;background:none;display:flex;align-items:center;gap:11px;text-align:left;padding:6px 4px;min-height:54px;border-radius:14px;color:#fff}
.nwz:active{background:rgba(255,255,255,.1)}.nwz .ni{width:36px;height:36px;border-radius:11px}.nwz .ni .ic{font-size:19px}
.nwz .nt b{font-size:15px;font-weight:500}.nwz .nt span{font-size:12.5px;white-space:nowrap}.nwz strong{font-size:15px;font-weight:500;font-variant-numeric:tabular-nums}.nwz.off{opacity:.6}
.nwb{display:flex;align-items:flex-end;gap:3px;height:16px;flex:none}.nwb s{width:4px;height:6px;border-radius:2px;background:rgba(255,255,255,.22)}.nwb s:nth-child(2){height:11px}.nwb s:nth-child(3){height:16px}.nwb s.on{background:var(--q)}
.nwsb{display:flex;gap:2px;letter-spacing:0;text-transform:none}.nwsb button{border:0;background:none;color:#fff;font:inherit;font-size:13px;height:32px;padding:0 10px;border-radius:16px;opacity:.8}.nwsb button.on{background:rgba(255,255,255,.18);font-weight:600;opacity:1}.nwsb i{font-style:normal;margin-left:4px}
.zb.nwlb{margin:8px 0 2px;justify-content:center;height:40px;border-radius:20px}
.sheet.enpop.nwpp{width:520px}.nwpl{height:410px;margin-top:6px}.nwpl .cap{margin-top:10px}.nwpl .nwz:active{background:none}.nwz.weg strong{color:#ffb09e}
.nwh{display:flex;align-items:center;gap:12px}
.nwk{margin:12px 0 2px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.1);border-left:5px solid var(--q)}
.nwk b{display:block;font-size:26px;font-weight:400;line-height:1.2}.nwk small{font-size:14px;margin-left:5px}.nwk span{font-size:14px}
.nwl path{fill:none;stroke-width:3;vector-effect:non-scaling-stroke;stroke-linecap:round;transition:opacity .25s}
.nwo{position:absolute;left:calc(50% - var(--r)*1%);top:calc((var(--m) - var(--h))*1%);width:calc(var(--r)*2%);height:calc(var(--h)*2%);border-radius:50%;border:1.5px solid color-mix(in srgb,var(--q) 55%,transparent);background:color-mix(in srgb,var(--q) 7%,transparent)}
.baum .nwn span{top:-10px;left:28px;transform:none;max-width:none;white-space:nowrap;background:none;font-size:14.5px;line-height:20px;padding:0 6px}.baum .nwn.voll span{background:#22335c}.baum .nwn.br span{top:33px;left:0;transform:translateX(-50%)}
.baum .nwn i{width:36px;height:36px;left:-18px;top:-18px}.baum .nwn.br i{width:58px;height:58px;left:-29px;top:-29px}.baum .nwn i .ic{font-size:18px}.baum .nwn.br i .ic{font-size:28px}
.radar .nwn i{width:34px;height:34px;left:-17px;top:-17px}.radar .nwn i .ic{font-size:17px}.radar .nwn.br i{width:48px;height:48px;left:-24px;top:-24px}.radar .nwn.br i .ic{font-size:24px}
.radar .nwn span{top:19px;max-width:116px;font-size:12.5px;line-height:15px;padding:2px 7px 3px}.radar .nwn.br span{top:26px}
.nwrc{flex:1;min-height:0;margin-top:8px;columns:3;column-gap:12px}
.nwq .nt b,.nwq .nt span{white-space:normal}.nwq .nt b{line-height:1.2}
.nwq{break-inside:avoid;background:rgba(255,255,255,.08);border-radius:18px;padding:10px 10px 6px;margin-bottom:12px}
`;
