import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Activity, ChevronDown, CircleHelp, Flame, Headphones, Pause, Play, Power, RotateCcw, SlidersHorizontal, Upload, Volume2, Waves } from "lucide-react";

export const Route = createFileRoute("/demoniq")({
  head: () => ({ meta: [{ title: "DEMONIQ | NoDAW Labs" }, { name: "description", content: "Infernal vocal transformation and browser-based sound design by NoDAW Labs." }, { name: "theme-color", content: "#090807" }] }),
  component: Demoniq,
});

type Preset = { name: string; group: string; pitch: number; formant: number; fire: number; space: number; mix: number; growl?: number; };
const PRESETS: Preset[] = [
  {name:"The Possessed",group:"Possession",pitch:-5,formant:62,fire:24,space:38,mix:78,growl:78},
  {name:"Underworld King",group:"Possession",pitch:-12,formant:35,fire:42,space:28,mix:82,growl:88},
  {name:"Demon Choir",group:"Possession",pitch:-3,formant:74,fire:16,space:86,mix:72,growl:62},
  {name:"Hellspawn",group:"Aggressive",pitch:-9,formant:28,fire:88,space:20,mix:84,growl:96},
  {name:"Ancient Entity",group:"Possession",pitch:-7,formant:46,fire:30,space:92,mix:68,growl:72},
  {name:"Whispering Demon",group:"Whispers",pitch:-2,formant:88,fire:14,space:48,mix:55,growl:34},
  {name:"Beast Form",group:"Aggressive",pitch:-14,formant:22,fire:76,space:34,mix:90,growl:94},
  {name:"Infernal Radio",group:"Textures",pitch:-4,formant:70,fire:64,space:18,mix:74,growl:48},
  {name:"Cathedral Below",group:"Space",pitch:-6,formant:52,fire:20,space:100,mix:70,growl:84},
  {name:"Ashen Oracle",group:"Possession",pitch:-4,formant:80,fire:28,space:66,mix:67,growl:58},
  {name:"Furnace Breath",group:"Aggressive",pitch:-8,formant:32,fire:94,space:16,mix:86,growl:91},
  {name:"The Hollow",group:"Whispers",pitch:-3,formant:92,fire:12,space:74,mix:60,growl:30},
  {name:"Grave Monarch",group:"Possession",pitch:-10,formant:40,fire:52,space:46,mix:82,growl:86},
  {name:"Ritual Double",group:"Textures",pitch:-1,formant:68,fire:18,space:58,mix:62,growl:44},
  {name:"Cinder Wraith",group:"Textures",pitch:-5,formant:78,fire:44,space:80,mix:72,growl:67},
  {name:"Black Tongue",group:"Aggressive",pitch:-11,formant:30,fire:82,space:22,mix:88,growl:93},
  {name:"Dread Whisper",group:"Whispers",pitch:-2,formant:90,fire:20,space:54,mix:58,growl:38},
  {name:"Pit Choir",group:"Space",pitch:-8,formant:48,fire:36,space:96,mix:76,growl:82},
  {name:"Ember Saint",group:"Possession",pitch:-4,formant:72,fire:34,space:62,mix:70,growl:54},
  {name:"Molten Beast",group:"Aggressive",pitch:-13,formant:24,fire:90,space:30,mix:90,growl:97},
  {name:"Sulfur Chamber",group:"Space",pitch:-6,formant:56,fire:46,space:88,mix:74,growl:71},
  {name:"Broken Vessel",group:"Possession",pitch:-5,formant:64,fire:58,space:42,mix:78,growl:76},
  {name:"Abyssal Signal",group:"Textures",pitch:-3,formant:84,fire:68,space:36,mix:72,growl:59},
  {name:"Final Incantation",group:"Space",pitch:-9,formant:44,fire:56,space:100,mix:84,growl:89},
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');
.dmq{--bg:#090807;--panel:#11100e;--panel2:#171411;--line:#33261e;--muted:#93877e;--text:#f8eee5;--ember:#ff6b2d;--gold:#ffb35c;min-height:100dvh;padding:clamp(12px,2vw,28px);background:radial-gradient(ellipse at 50% -15%,#3a1b0d 0,transparent 48%),radial-gradient(ellipse at 5% 90%,#2b110b 0,transparent 35%),var(--bg);color:var(--text);font-family:Manrope,system-ui,sans-serif}
.dmq *{box-sizing:border-box}.dmq button,.dmq input,.dmq select{font:inherit}.dmq button{color:inherit;cursor:pointer}.dmq .shell{max-width:1440px;margin:auto;border:1px solid #4b3021;border-radius:26px;overflow:hidden;background:linear-gradient(145deg,#17120f 0%,#0c0b0a 45%,#14100d 100%);box-shadow:0 30px 100px #0009,inset 0 1px #ffffff13;position:relative}
.dmq .shell:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.24;background:radial-gradient(ellipse at 50% 0%,#ff762b26,transparent 45%);z-index:0}
.dmq .top,.dmq .content,.dmq .bottom{position:relative;z-index:1}.dmq .top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 26px;border-bottom:1px solid #ffffff12}
.dmq .brand{display:flex;align-items:center;gap:14px}.dmq .sigil{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(145deg,#ff9c4b,#c33318);box-shadow:0 0 28px #ff5b242c,inset 0 1px #fff8}.dmq .brand strong{display:block;font-size:17px;letter-spacing:.16em;font-weight:800}.dmq .brand small{display:block;color:#a28c7d;font:10px 'DM Mono',monospace;letter-spacing:.19em;margin-top:4px}.dmq .topright{display:flex;align-items:center;gap:10px}.dmq .eyebrow{font:10px 'DM Mono',monospace;letter-spacing:.16em;color:#b19a88}.dmq .chip{border:1px solid #543323;background:#1b120d;border-radius:99px;padding:8px 12px;color:#e4b18c;font:10px 'DM Mono',monospace;letter-spacing:.08em}
.dmq .content{padding:24px;display:grid;gap:18px}.dmq .titlebar{display:flex;justify-content:space-between;align-items:end;gap:18px}.dmq h1{font-size:clamp(25px,3vw,38px);letter-spacing:-.055em;line-height:1;margin:0;font-weight:700}.dmq h1 span{color:#ff8a4d}.dmq .sub{margin:10px 0 0;color:#a99b8f;font-size:12px;letter-spacing:.01em}.dmq .sectionlabel{font:10px 'DM Mono',monospace;color:#a58b77;letter-spacing:.17em;text-transform:uppercase}
.dmq .presetrow{display:grid;grid-template-columns:minmax(220px,1fr) auto;gap:12px;align-items:center}.dmq .selectwrap{position:relative}.dmq select{appearance:none;width:100%;border:1px solid #483123;border-radius:13px;padding:15px 42px 15px 16px;background:linear-gradient(180deg,#201811,#120f0d);color:#fff0e5;outline:none}.dmq .selectwrap svg{position:absolute;right:15px;top:50%;transform:translateY(-50%);pointer-events:none;color:#c98b62}.dmq .presetmeta{font:10px 'DM Mono',monospace;color:#9b8b7c;white-space:nowrap}.dmq .workspace{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:18px}.dmq .maincol{display:grid;gap:18px;min-width:0}.dmq .card{border:1px solid #33271f;border-radius:19px;background:linear-gradient(145deg,#17130f,#0f0d0b);box-shadow:inset 0 1px #ffffff08;min-width:0}.dmq .display{padding:18px;overflow:hidden;position:relative;min-height:300px;background:radial-gradient(ellipse at 50% 110%,#9f2d0d2b,transparent 52%),linear-gradient(145deg,#1a110d,#0b0a09)}.dmq .displayhead{display:flex;justify-content:space-between;align-items:center;gap:10px}.dmq .live{display:flex;align-items:center;gap:8px;font:10px 'DM Mono',monospace;color:#a58e7c}.dmq .dot{width:6px;height:6px;border-radius:50%;background:#f77a3a;box-shadow:0 0 12px #ff6c32}.dmq .visual{height:190px;position:relative;display:grid;place-items:center;isolation:isolate}.dmq .heat{position:absolute;inset:10px 0 0;opacity:.95;filter:drop-shadow(0 0 18px #e94916aa);background:radial-gradient(ellipse at 50% 85%,#ff4d1b30,transparent 42%);overflow:hidden}.dmq .heat:before,.dmq .heat:after{content:"";position:absolute;inset:-20% -10% 0;background:repeating-radial-gradient(ellipse at 50% 100%,transparent 0 17px,#ff6b2d16 18px 20px,transparent 21px 35px);mask-image:linear-gradient(0deg,#000,transparent 88%);animation:heatshift 8s ease-in-out infinite alternate}.dmq .heat:after{background:radial-gradient(ellipse at 50% 100%,#ff7a2a44,transparent 54%);animation-duration:5s;mix-blend-mode:screen}.dmq .core{position:relative;width:min(100%,520px);height:150px;display:flex;align-items:center;justify-content:center;gap:5px;z-index:2}.dmq .bar{width:3px;max-height:100%;border-radius:99px;background:linear-gradient(0deg,#7f210f,#ff5725 55%,#ffc178);box-shadow:0 0 10px #ff5b2433;transform-origin:center;animation:wave 1.5s ease-in-out infinite alternate}.dmq .bar:nth-child(3n){animation-delay:-.8s}.dmq .bar:nth-child(4n){animation-delay:-.4s}.dmq .bar:nth-child(5n){animation-delay:-1.1s}.dmq .visual[data-playing="true"] .bar{animation-duration:.45s}.dmq .visual[data-playing="false"] .bar{animation-play-state:paused;opacity:.62}
.dmq .displayfoot{display:flex;justify-content:space-between;align-items:center;gap:10px;color:#8d7a6b;font:9px 'DM Mono',monospace;letter-spacing:.08em}.dmq .transport{display:flex;align-items:center;justify-content:center;gap:16px;padding:18px 0 4px}.dmq .play{width:58px;height:58px;border-radius:50%;border:1px solid #ff9a5d;background:radial-gradient(circle at 35% 25%,#ffb16b,#d84b20 58%,#7e2413);display:grid;place-items:center;box-shadow:0 0 0 5px #ff6b2d13,0 0 32px #ff5c2638,inset 0 1px #fff8}.dmq .transport button:not(.play){width:42px;height:42px;border-radius:50%;border:1px solid #463025;background:#17110d;color:#b9a18d;display:grid;place-items:center}.dmq .upload{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;padding:13px;border:1px dashed #5b3b29;border-radius:12px;background:#17100c;color:#d2a07b;font-size:12px}.dmq .side{display:grid;gap:18px;align-content:start}.dmq .sidecard{padding:18px}.dmq .sidehead{display:flex;justify-content:space-between;align-items:center;margin-bottom:17px}.dmq .sidehead h2{font-size:12px;margin:0;letter-spacing:.04em}.dmq .power{border:1px solid #4b3628;background:#21170f;border-radius:50%;width:30px;height:30px;display:grid;place-items:center;color:#bda18b}.dmq .power.on{color:#ff9a52;border-color:#9d4b26;background:#3a1a0c;box-shadow:0 0 16px #ff5e2527}.dmq .effect{padding:13px 0;border-top:1px solid #ffffff0d}.dmq .effect:first-of-type{border-top:0;padding-top:0}.dmq .effectline{display:flex;justify-content:space-between;align-items:center;margin-bottom:11px}.dmq .effectname{font-size:11px;font-weight:700;letter-spacing:.08em}.dmq .effectsub{font:9px 'DM Mono',monospace;color:#907b69;margin-top:4px}.dmq .range{width:100%;accent-color:#ff7b39;height:3px}.dmq .rangevalue{font:10px 'DM Mono',monospace;color:#ffb078}.dmq .knobrow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.dmq .knob{display:grid;justify-items:center;gap:8px;min-width:0}.dmq .dial{width:55px;height:55px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(from 220deg,#ff6b2d var(--angle),#34241b var(--angle));box-shadow:inset 0 0 0 5px #17120e,inset 0 1px 5px #000,0 0 0 1px #563322;position:relative}.dmq .dial:after{content:"";position:absolute;inset:9px;border-radius:50%;background:radial-gradient(circle at 35% 25%,#4b3020,#17100c 70%);box-shadow:inset 0 1px 4px #000}.dmq .dial i{position:absolute;width:2px;height:12px;background:#ffd1a1;top:7px;left:50%;transform:translateX(-50%);z-index:1;border-radius:3px}.dmq .knob label{font:9px 'DM Mono',monospace;color:#aa9480;text-align:center}.dmq .knob output{font:10px 'DM Mono',monospace;color:#f2c29c}.dmq .knob input{width:100%;accent-color:#ff7b39}
.dmq .lower{display:grid;grid-template-columns:1fr 1fr;gap:18px}.dmq .lowercard{padding:18px}.dmq .lowerhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:15px}.dmq .lowerhead h2{font-size:12px;margin:0}.dmq .meter{height:8px;border-radius:99px;background:#2b1d15;overflow:hidden}.dmq .meter span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#a32b14,#ff6a2d,#ffc27a);box-shadow:0 0 12px #ff6a2d66}.dmq .meterlabels{display:flex;justify-content:space-between;margin-top:8px;color:#8f7b69;font:9px 'DM Mono',monospace}.dmq .bottom{padding:14px 26px;border-top:1px solid #ffffff12;display:flex;justify-content:space-between;align-items:center;gap:12px;color:#8b7a6c;font:9px 'DM Mono',monospace;letter-spacing:.06em}.dmq .footbrand{color:#c38c63}.dmq .hidden{display:none!important}.dmq .sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@keyframes wave{0%{transform:scaleY(.18);opacity:.58}100%{transform:scaleY(var(--peak,1));opacity:1}}@keyframes heatshift{0%{transform:translateY(9px) scaleX(.96)}100%{transform:translateY(-7px) scaleX(1.04)}}
@media(max-width:900px){.dmq .workspace{grid-template-columns:1fr}.dmq .side{grid-template-columns:repeat(2,minmax(0,1fr))}.dmq .sidecard:last-child{grid-column:1/-1}}
@media(max-width:620px){.dmq{padding:7px}.dmq .shell{border-radius:18px}.dmq .top{padding:16px;align-items:flex-start}.dmq .topright .eyebrow{display:none}.dmq .content{padding:12px;gap:12px}.dmq .titlebar{align-items:flex-start;flex-direction:column}.dmq .presetrow{grid-template-columns:1fr}.dmq .presetmeta{display:none}.dmq .display{padding:13px;min-height:260px}.dmq .visual{height:155px}.dmq .side{grid-template-columns:1fr}.dmq .sidecard:last-child{grid-column:auto}.dmq .lower{grid-template-columns:1fr}.dmq .bottom{padding:13px 16px;flex-wrap:wrap}.dmq .brand strong{font-size:14px}.dmq .brand small{font-size:8px}.dmq .chip{font-size:9px;padding:7px 9px}}
@media(prefers-reduced-motion:reduce){.dmq .heat:before,.dmq .heat:after,.dmq .bar{animation:none!important}}

/* DEMONIQ: infernal environment system */
.dmq{background:#080605;position:relative;isolation:isolate;overflow:hidden}
.dmq:before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 50% 110%,#b52b0d24,transparent 43%),radial-gradient(ellipse at 15% 60%,#5b160e1c,transparent 40%),radial-gradient(ellipse at 85% 30%,#8d2c0c12,transparent 36%);animation:hellglow 9s ease-in-out infinite alternate}
.dmq .shell{border-color:#714128;background:linear-gradient(145deg,#21140f 0%,#100b09 34%,#090807 72%,#1a100c 100%);box-shadow:0 40px 130px #000e,0 0 80px #c33b1510,inset 0 1px #ffddb31b}
.dmq .display{min-height:370px;overflow:hidden;background:radial-gradient(ellipse at 50% 110%,#fa4b142d,transparent 52%),linear-gradient(180deg,#120d0b,#080707 78%);border-color:#714126;isolation:isolate}
.dmq .visual{height:250px;overflow:hidden;isolation:isolate}
.dmq .infernal-scene{position:absolute;inset:-12px -5px -20px;z-index:0;overflow:hidden;filter:url(#dmq-heat-distort);background:radial-gradient(ellipse at 50% 100%,#ff4c1426,transparent 57%)}
.dmq .infernal-scene:before{content:"";position:absolute;inset:5% -15% -12%;background:radial-gradient(ellipse at 50% 100%,#ffb14b50 0%,#e33d1b32 24%,transparent 62%);filter:blur(18px);animation:flamepulse 2.8s ease-in-out infinite alternate}
.dmq .infernal-scene:after{content:"";position:absolute;inset:-20% -10% 15%;opacity:.7;background:repeating-radial-gradient(ellipse at 50% 100%,transparent 0 26px,#ff8b3a13 27px 29px,transparent 30px 48px);mask-image:linear-gradient(0deg,#000,transparent 85%);animation:heatflow 7s linear infinite}
.dmq .flame-art{position:absolute;inset:auto 0 -9px;width:100%;height:90%;z-index:1;overflow:visible;filter:drop-shadow(0 -4px 15px #ff4b1c55);mix-blend-mode:screen}
.dmq .flame-art path{transform-origin:50% 100%;animation:flameflicker 1.8s ease-in-out infinite alternate}
.dmq .flame-art path:nth-child(2n){animation-delay:-.7s;animation-duration:2.3s}
.dmq .flame-art path:nth-child(3n){animation-delay:-1.2s;animation-duration:1.4s}
.dmq .smoke-layer{position:absolute;z-index:2;inset:-15% -20% 24%;pointer-events:none;opacity:.54;filter:blur(15px);background:radial-gradient(ellipse at 18% 45%,#9d999025,transparent 34%),radial-gradient(ellipse at 45% 22%,#b2a49b24,transparent 36%),radial-gradient(ellipse at 76% 42%,#8e878329,transparent 31%);animation:smokerise 13s ease-in-out infinite alternate}
.dmq .embers{position:absolute;z-index:3;inset:0;pointer-events:none;background-image:radial-gradient(circle,#ffc27a 0 1px,transparent 2px),radial-gradient(circle,#ff6b2d 0 1.5px,transparent 2.5px),radial-gradient(circle,#ffb45c 0 1px,transparent 2px);background-size:113px 97px,173px 151px,239px 193px;background-position:10px 20px,48px 74px,91px 31px;opacity:.55;animation:embersrise 9s linear infinite}
.dmq .core{z-index:4;filter:drop-shadow(0 0 10px #ff5b24aa)}
.dmq .bar{background:linear-gradient(0deg,#54120c 0%,#bd2b16 30%,#ff5925 65%,#ffd18a 100%);box-shadow:0 0 12px #ff5b2477,0 0 2px #fff2}
.dmq .displayhead,.dmq .displayfoot,.dmq .transport,.dmq .upload{position:relative;z-index:5}
.dmq .sigil{background:radial-gradient(circle at 32% 20%,#ffc17a,#f35a24 42%,#751a0c 100%);box-shadow:0 0 30px #ff592d40,inset 0 1px #fff9}
.dmq .titlebar h1 span{background:linear-gradient(100deg,#ffe0a3 0%,#ff9a4c 25%,#f04a23 62%,#9f2116 100%);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:0 0 28px #e8492520}
.dmq .card{border-color:#4c3022;background:linear-gradient(145deg,#1d1510,#0d0a09 75%);box-shadow:inset 0 1px #ffffff0d,0 18px 42px #0005}
.dmq .dial{background:conic-gradient(from 220deg,#ffb35e 0%,#f04b22 var(--angle),#392019 var(--angle));box-shadow:inset 0 0 0 5px #17100d,0 0 0 1px #9a5934,0 5px 14px #000b}
.dmq .dial:after{background:radial-gradient(circle at 30% 20%,#6e4932,#1b100c 75%)}
.dmq .power.on{color:#ffd09b;border-color:#d46b36;background:radial-gradient(circle at 30% 20%,#8d3a18,#32150c);box-shadow:0 0 22px #ff592d55,inset 0 1px #fff3}
@keyframes hellglow{0%{filter:saturate(.85);opacity:.75}100%{filter:saturate(1.35);opacity:1}}
@keyframes flamepulse{0%{transform:scaleY(.86) scaleX(.96);opacity:.7}100%{transform:scaleY(1.15) scaleX(1.04);opacity:1}}
@keyframes heatflow{0%{transform:translate3d(-1%,5px,0) scale(1)}100%{transform:translate3d(1%,-8px,0) scale(1.04)}}
@keyframes flameflicker{0%{transform:scaleY(.82) skewX(-1deg);opacity:.65}45%{transform:scaleY(1.08) skewX(1.5deg);opacity:1}100%{transform:scaleY(.94) skewX(-.7deg);opacity:.83}}
@keyframes smokerise{0%{transform:translate3d(-2%,9%,0) scale(.92);opacity:.22}100%{transform:translate3d(3%,-8%,0) scale(1.13);opacity:.7}}
@keyframes embersrise{0%{background-position:10px 240px,48px 310px,91px 270px}100%{background-position:10px -80px,48px -90px,91px -120px}}
@media(max-width:620px){.dmq .visual{height:210px}.dmq .display{min-height:340px}}
@media(prefers-reduced-motion:reduce){.dmq:before,.dmq .infernal-scene:before,.dmq .infernal-scene:after,.dmq .flame-art path,.dmq .smoke-layer,.dmq .embers{animation:none!important}}

/* Instrument-grade finish */
.dmq .shell{border-color:#563522;background:linear-gradient(135deg,#1b1511 0%,#0d0b0a 42%,#15100d 100%);box-shadow:0 34px 110px #000b,inset 0 1px #ffffff16,0 0 0 1px #ff7a3010}
.dmq .top{background:linear-gradient(90deg,#ffffff03,transparent 60%);padding-top:24px;padding-bottom:24px}
.dmq .sigil{position:relative;overflow:hidden}.dmq .sigil:after{content:"";position:absolute;inset:-60%;background:linear-gradient(115deg,transparent 42%,#fff5 50%,transparent 58%);transform:translateX(-55%);transition:transform .8s ease}.dmq .sigil:hover:after{transform:translateX(55%)}
.dmq .content{gap:20px}.dmq .card{border-color:#3a2b21;background:linear-gradient(145deg,#191511 0%,#100e0c 70%);box-shadow:inset 0 1px #ffffff0b,0 12px 32px #0002;transition:border-color .2s,transform .2s}.dmq .card:hover{border-color:#59402e}
.dmq .titlebar h1{font-weight:800;letter-spacing:-.065em}.dmq .titlebar h1 span{background:linear-gradient(95deg,#ffb86f,#ff6b2d 58%,#b83c1c);-webkit-background-clip:text;background-clip:text;color:transparent}
.dmq .chip{transition:background .18s,border-color .18s,transform .18s}.dmq .chip:hover{background:#2c180f;border-color:#a45b32;transform:translateY(-1px)}
.dmq select{font-weight:600;box-shadow:inset 0 1px #ffffff0b;transition:border-color .2s,box-shadow .2s}.dmq select:focus-visible{border-color:#ff8547;box-shadow:0 0 0 3px #ff6b2d20;outline:none}
.dmq .display{background:radial-gradient(ellipse at 50% 110%,#a63a102e,transparent 54%),linear-gradient(145deg,#1b130e,#0b0a09);border-color:#4a3021}
.dmq .display:after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(180deg,#ffffff04,transparent 30%,#0002);box-shadow:inset 0 0 0 1px #ffffff04}
.dmq .heat{filter:drop-shadow(0 0 22px #e9491688)}.dmq .bar{width:clamp(2px,.26vw,4px);background:linear-gradient(0deg,#7f210f 0%,#e94b21 45%,#ff9b4b 78%,#ffe0a4 100%);box-shadow:0 0 12px #ff5b243b}
.dmq .play{transition:transform .16s,box-shadow .16s,filter .16s}.dmq .play:hover:not(:disabled){transform:translateY(-2px) scale(1.025);filter:brightness(1.12);box-shadow:0 0 0 6px #ff6b2d18,0 0 38px #ff5c2655,inset 0 1px #fff9}.dmq .play:active:not(:disabled){transform:scale(.97)}.dmq .play:disabled{opacity:.42;cursor:not-allowed;filter:saturate(.5)}
.dmq .transport button:not(.play){transition:color .16s,border-color .16s,background .16s}.dmq .transport button:not(.play):hover{color:#ffb078;border-color:#9b512d;background:#26170f}
.dmq .upload{transition:border-color .18s,background .18s,color .18s}.dmq .upload:hover{border-color:#a85a30;background:#21140d;color:#ffd0a5}
.dmq .sidecard{background:linear-gradient(145deg,#17130f,#0e0c0a)}.dmq .sidehead{padding-bottom:13px;border-bottom:1px solid #ffffff0b}.dmq .sidehead h2{font-size:11px;text-transform:uppercase;letter-spacing:.12em}
.dmq .effect{padding:15px 0}.dmq .effectname{letter-spacing:.1em}.dmq .power{transition:all .18s}.dmq .power:hover{border-color:#b86a3b;color:#ffb078}.dmq .power.on{background:radial-gradient(circle at 30% 20%,#5a2a13,#27130c);box-shadow:0 0 18px #ff5e2530,inset 0 1px #ffbd7b1c}
.dmq input[type=range]{cursor:pointer}.dmq input[type=range]:focus-visible{outline:2px solid #ff9a5d;outline-offset:4px;border-radius:5px}.dmq .range{height:4px;background:#3a281c;border-radius:99px}.dmq .knob{padding:9px 6px 4px;border:1px solid #ffffff08;border-radius:12px;background:linear-gradient(180deg,#ffffff03,transparent);transition:border-color .18s,background .18s}.dmq .knob:hover{border-color:#69412b;background:#ff762b08}
.dmq .dial{width:64px;height:64px;background:conic-gradient(from 220deg,#ff6b2d var(--angle),#3b2b20 var(--angle));box-shadow:inset 0 0 0 5px #17120e,inset 0 2px 5px #000,0 0 0 1px #68432b,0 4px 12px #0008}.dmq .dial:after{inset:10px;background:radial-gradient(circle at 33% 24%,#63412c,#21160f 72%);box-shadow:inset 0 2px 5px #0009,inset 0 1px #ffffff10}.dmq .dial i{height:13px;top:7px;box-shadow:0 0 6px #ffb07888}
.dmq .meter{height:7px;background:repeating-linear-gradient(90deg,#2c2119 0 5px,#100e0c 5px 7px);border:1px solid #332319}.dmq .meter span{background:linear-gradient(90deg,#a52e18 0%,#ed5525 58%,#ffb76a 100%)}
.dmq .bottom{background:#09080770}.dmq button:focus-visible{outline:2px solid #ff9a5d;outline-offset:3px}
@media(min-width:1200px){.dmq .workspace{grid-template-columns:minmax(0,1fr) 320px}.dmq .display{min-height:330px}.dmq .visual{height:215px}.dmq .content{padding:28px}.dmq .sidecard{padding:20px}}
@media(max-width:620px){.dmq .top{gap:8px}.dmq .sigil{width:36px;height:36px}.dmq .brand{gap:10px}.dmq .displayfoot{font-size:8px}.dmq .knob{padding:8px 3px}.dmq .dial{width:56px;height:56px}}

`;

function Demoniq() {
  const [presetIndex,setPresetIndex]=useState(0);
  const [enabled,setEnabled]=useState([true,true,true]);
  const [values,setValues]=useState({pitch:PRESETS[0].pitch,formant:PRESETS[0].formant,fire:PRESETS[0].fire,space:PRESETS[0].space,mix:PRESETS[0].mix,growl:PRESETS[0].growl??68});
  const [fileName,setFileName]=useState("");
  const [playing,setPlaying]=useState(false);
  const [hasAudio,setHasAudio]=useState(false);
  const [status,setStatus]=useState("LOAD A VOCAL TO BEGIN");
  const [isReady,setIsReady]=useState(false);
  const audioRef=useRef<HTMLAudioElement>(null);
  const inputRef=useRef<HTMLInputElement>(null);
  const ctxRef=useRef<AudioContext|null>(null);
  const nodesRef=useRef<any>(null);
  const urlRef=useRef<string|null>(null);

  const applyValues=(next:any,active=enabled)=>{
    setValues(next);
    const n=nodesRef.current;if(!n)return;
    n.formant.frequency.setTargetAtTime(260+next.formant*13,ctxRef.current!.currentTime,.04);
    n.formant.Q.setTargetAtTime(0.6+next.formant/20,ctxRef.current!.currentTime,.04);
    n.formantGain.gain.setTargetAtTime(active[0]?0.12+next.formant/125:0,ctxRef.current!.currentTime,.04);
    n.lowShelf.gain.setTargetAtTime(active[0]?-2+next.formant*.055:0,ctxRef.current!.currentTime,.04);
    n.highFormant.frequency.setTargetAtTime(1450+next.formant*21,ctxRef.current!.currentTime,.04);
    n.highFormant.Q.setTargetAtTime(1.1+next.formant/38,ctxRef.current!.currentTime,.04);
    n.highFormant.gain.setTargetAtTime(active[0]?Math.min(10,next.formant*.085):0,ctxRef.current!.currentTime,.04);
    n.subGain.gain.setTargetAtTime(active[0]?Math.pow(next.growl/100,1.7)*.11:0,ctxRef.current!.currentTime,.08);
    n.subOsc.frequency.setTargetAtTime(42+next.growl*.48,ctxRef.current!.currentTime,.08);
    const amount=active[1]?next.fire/100:0;
    const curve=new Float32Array(2048);for(let i=0;i<curve.length;i++){const x=i*2/(curve.length-1)-1;curve[i]=(1+amount*18)*x/(1+amount*18*Math.abs(x));}
    n.shaper.curve=amount>0?curve:null;
    n.delay.delayTime.setTargetAtTime(.045+(next.space/100)*.38,ctxRef.current!.currentTime,.04);
    n.feedback.gain.setTargetAtTime(active[2]?Math.min(.48,next.space/215):0,ctxRef.current!.currentTime,.04);
    n.reverbGain.gain.setTargetAtTime(active[2]?0.04+(next.space/100)*.42:0,ctxRef.current!.currentTime,.06);
    n.chorusGain.gain.setTargetAtTime(active[2]?0.08+(next.space/100)*.18:0,ctxRef.current!.currentTime,.06);
    n.chorusDepth.gain.setTargetAtTime(.002+(next.space/100)*.009,ctxRef.current!.currentTime,.06);
    n.wet.gain.setTargetAtTime(next.mix/100,ctxRef.current!.currentTime,.04);
    n.dry.gain.setTargetAtTime(1-next.mix/100*.72,ctxRef.current!.currentTime,.04);
  };

  const setupAudio=()=>{
    const el=audioRef.current;if(!el||ctxRef.current)return;
    const AC=window.AudioContext||(window as any).webkitAudioContext;if(!AC)return;
    const ctx:AudioContext=new AC();const source=ctx.createMediaElementSource(el);
    const lowShelf=ctx.createBiquadFilter();lowShelf.type="lowshelf";lowShelf.frequency.value=180;lowShelf.gain.value=-1;
    const formant=ctx.createBiquadFilter();formant.type="peaking";formant.frequency.value=800;formant.Q.value=2;
    const formantGain=ctx.createGain();formantGain.gain.value=.2;
    const highFormant=ctx.createBiquadFilter();highFormant.type="peaking";highFormant.frequency.value=2200;highFormant.Q.value=2;highFormant.gain.value=2;
    const shaper=ctx.createWaveShaper();shaper.oversample="4x";
    const dry=ctx.createGain();const wet=ctx.createGain();const delay=ctx.createDelay(1);const feedback=ctx.createGain();const output=ctx.createGain();
    const subOsc=ctx.createOscillator();subOsc.type="sawtooth";subOsc.frequency.value=72;const subFilter=ctx.createBiquadFilter();subFilter.type="lowpass";subFilter.frequency.value=145;subFilter.Q.value=.8;const subGain=ctx.createGain();subGain.gain.value=0;subOsc.connect(subFilter);subFilter.connect(subGain);subGain.connect(output);subOsc.start();
    const convolver=ctx.createConvolver();const impulseLength=Math.floor(ctx.sampleRate*2.8);const impulse=ctx.createBuffer(2,impulseLength,ctx.sampleRate);
    for(let channel=0;channel<2;channel++){const data=impulse.getChannelData(channel);for(let i=0;i<impulseLength;i++){const decay=Math.pow(1-i/impulseLength,2.7);data[i]=(Math.random()*2-1)*decay;}}
    convolver.buffer=impulse;const reverbGain=ctx.createGain();
    const chorusDelay=ctx.createDelay(.08);chorusDelay.delayTime.value=.022;const chorusLfo=ctx.createOscillator();chorusLfo.type="sine";chorusLfo.frequency.value=.23;
    const chorusDepth=ctx.createGain();chorusDepth.gain.value=.006;const chorusGain=ctx.createGain();chorusLfo.connect(chorusDepth);chorusDepth.connect(chorusDelay.delayTime);chorusLfo.start();
    source.connect(lowShelf);lowShelf.connect(formant);formant.connect(formantGain);formantGain.connect(highFormant);highFormant.connect(shaper);
    shaper.connect(dry);dry.connect(output);
    shaper.connect(delay);delay.connect(feedback);feedback.connect(delay);delay.connect(wet);wet.connect(output);
    shaper.connect(convolver);convolver.connect(reverbGain);reverbGain.connect(output);
    shaper.connect(chorusDelay);chorusDelay.connect(chorusGain);chorusGain.connect(output);
    output.connect(ctx.destination);
    ctxRef.current=ctx;nodesRef.current={lowShelf,formant,formantGain,highFormant,shaper,dry,wet,delay,feedback,convolver,reverbGain,chorusDelay,chorusLfo,chorusDepth,chorusGain,subOsc,subGain,output};setIsReady(true);applyValues(values);
  };
  const loadFile=(file?:File)=>{
    if(!file)return;if(urlRef.current)URL.revokeObjectURL(urlRef.current);
    const url=URL.createObjectURL(file);urlRef.current=url;setFileName(file.name);setHasAudio(true);setPlaying(false);setStatus("VOCAL LOADED · READY");if(audioRef.current){audioRef.current.src=url;audioRef.current.load();}
  };
  const togglePlay=async()=>{
    const el=audioRef.current;if(!el||!hasAudio)return;
    setupAudio();const ctx=ctxRef.current;if(ctx?.state==="suspended")await ctx.resume();
    if(el.paused){try{await el.play();setPlaying(true);setStatus("SIGNAL ACTIVE · LIVE PROCESSING");}catch{setStatus("PLAYBACK BLOCKED · TAP PLAY AGAIN");}}
    else{el.pause();setPlaying(false);setStatus("SIGNAL PAUSED");}
  };
  const choosePreset=(index:number)=>{
    setPresetIndex(index);const p=PRESETS[index];const next={pitch:p.pitch,formant:p.formant,fire:p.fire,space:p.space,mix:p.mix,growl:p.growl??68};applyValues(next);setStatus("PRESET LOADED · "+p.name.toUpperCase());
  };
  const toggleModule=(index:number)=>{
    const next=[...enabled];next[index]=!next[index];setEnabled(next);applyValues(values,next);
  };
  const update=(key:keyof typeof values,value:number)=>{const next={...values,[key]:value};applyValues(next);if(key==="pitch"&&audioRef.current)audioRef.current.playbackRate=Math.pow(2,value/12);setStatus("PARAMETER UPDATED");};
  const reset=()=>{choosePreset(0);setEnabled([true,true,true]);applyValues({pitch:PRESETS[0].pitch,formant:PRESETS[0].formant,fire:PRESETS[0].fire,space:PRESETS[0].space,mix:PRESETS[0].mix,growl:PRESETS[0].growl??68},[true,true,true]);};
  useEffect(()=>()=>{if(audioRef.current){audioRef.current.pause();}ctxRef.current?.close();if(urlRef.current)URL.revokeObjectURL(urlRef.current);},[]);
  const bars=Array.from({length:96},(_,i)=>{const shape=Math.abs(Math.sin(i*.19)*Math.cos(i*.071));const h=12+shape*76+Math.abs(Math.sin(i*.43))*12;return <i className="bar" key={i} style={{height:`${h}%`,"--peak":playing?1.15:1} as CSSProperties}/>;});
  const knob=(key:keyof typeof values,label:string,min:number,max:number,suffix="")=><div className="knob" key={key}><div className="dial" style={{"--angle":`${((values[key]-min)/(max-min))*280}deg`} as CSSProperties}><i/></div><label>{label}</label><output>{values[key]}{suffix}</output><input aria-label={label} type="range" min={min} max={max} value={values[key]} onChange={e=>update(key,Number(e.target.value))}/></div>;
  const module=(index:number,title:string,desc:string,key:keyof typeof values,min:number,max:number,suffix="")=><div className="effect" key={title}><div className="effectline"><div><div className="effectname">{title}</div><div className="effectsub">{desc}</div></div><button className={`power ${enabled[index]?"on":""}`} aria-label={`${enabled[index]?"Disable":"Enable"} ${title}`} onClick={()=>toggleModule(index)}><Power size={14}/></button></div><input className="range" aria-label={title+" amount"} type="range" min={min} max={max} value={values[key]} onChange={e=>update(key,Number(e.target.value))}/></div>;
  return <main className="dmq"><style>{CSS}</style><div className="shell">
    <header className="top"><div className="brand"><div className="sigil"><Flame size={22} strokeWidth={2.2}/></div><div><strong>DEMONIQ</strong><small>NODAW LABS · VOCAL INFERNAL ENGINE</small></div></div><div className="topright"><span className="eyebrow">BROWSER AUDIO PROCESSOR</span><span className="chip">LOCAL SIGNAL PATH</span></div></header>
    <section className="content">
      <div className="titlebar"><div><div className="sectionlabel">Vocal transformation system / 01</div><h1>Give your voice <span>another origin.</span></h1><p className="sub">Shape monstrous character, infernal weight, and otherworldly space.</p></div><button className="chip" onClick={reset}><RotateCcw size={12} style={{display:"inline",marginRight:7}}/> RESET SESSION</button></div>
      <div className="presetrow"><div className="selectwrap"><label className="sr" htmlFor="preset">Preset</label><select id="preset" value={presetIndex} onChange={e=>choosePreset(Number(e.target.value))}>{PRESETS.map((p,i)=><option value={i} key={p.name}>{String(i+1).padStart(2,"0")} / {p.name} · {p.group}</option>)}</select><ChevronDown size={15}/></div><div className="presetmeta">24 EDITABLE PRESETS&nbsp; / &nbsp;{PRESETS[presetIndex].group.toUpperCase()}</div></div>
      <div className="workspace"><div className="maincol">
        <section className="card display"><div className="displayhead"><span className="sectionlabel">Signal chamber</span><span className="live"><i className="dot"/> {playing?"PROCESSING":"STANDBY"}</span></div><div className="visual" data-playing={playing}>
          <svg aria-hidden="true" width="0" height="0" style={{position:"absolute"}}><filter id="dmq-heat-distort" x="-20%" y="-20%" width="140%" height="150%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.035" numOctaves="2" seed="8" result="noise"><animate attributeName="baseFrequency" values="0.012 0.035;0.018 0.045;0.012 0.035" dur="7s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="noise" scale="13" xChannelSelector="R" yChannelSelector="G"><animate attributeName="scale" values="9;17;9" dur="4s" repeatCount="indefinite"/></feDisplacementMap></filter></svg>
          <div className="infernal-scene"><div className="smoke-layer"/><div className="embers"/><svg className="flame-art" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="dmq-flame-a" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor="#5d100b"/><stop offset=".38" stopColor="#d52b13"/><stop offset=".72" stopColor="#ff6928"/><stop offset="1" stopColor="#ffd28a" stopOpacity=".05"/></linearGradient><linearGradient id="dmq-flame-b" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor="#a91e0e"/><stop offset=".55" stopColor="#ff5521"/><stop offset="1" stopColor="#ffbd65" stopOpacity=".05"/></linearGradient></defs><path fill="url(#dmq-flame-a)" d="M0 260 C45 190 15 155 100 96 C78 166 145 157 142 55 C205 142 166 191 250 260Z"/><path fill="url(#dmq-flame-b)" d="M145 260 C210 185 174 129 272 25 C254 130 337 149 330 0 C402 131 349 192 450 260Z"/><path fill="url(#dmq-flame-a)" d="M390 260 C450 182 420 142 510 46 C492 143 584 161 575 5 C660 145 601 193 700 260Z"/><path fill="url(#dmq-flame-b)" d="M650 260 C720 188 680 142 790 20 C760 137 860 160 850 48 C932 148 891 194 1000 260Z"/></svg></div>
          <div className="core">{bars}</div></div><div className="displayfoot"><span>{status}</span><span>48 KHZ · STEREO · LOCAL</span></div><div className="transport"><button aria-label="Upload vocal" onClick={()=>inputRef.current?.click()}><Upload size={17}/></button><button className="play" aria-label={playing?"Pause":"Play"} onClick={togglePlay} disabled={!hasAudio}>{playing?<Pause size={22} fill="currentColor"/>:<Play size={22} fill="currentColor" style={{marginLeft:3}}/>}</button><button aria-label="Output" onClick={()=>setStatus("OUTPUT MONITOR ACTIVE")}><Volume2 size={17}/></button></div><input ref={inputRef} className="hidden" type="file" accept="audio/*" onChange={e=>loadFile(e.target.files?.[0])}/><audio ref={audioRef} onEnded={()=>{setPlaying(false);setStatus("PLAYBACK COMPLETE");}} onError={()=>{setPlaying(false);setStatus("UNABLE TO DECODE AUDIO FILE");}}/><button className="upload" onClick={()=>inputRef.current?.click()}><Upload size={15}/><span>{fileName||"Import a vocal recording"}</span><span style={{marginLeft:"auto",color:"#8d7662"}}>{fileName?"REPLACE":"WAV · MP3 · M4A"}</span></button></section>
        <section className="card lower"><div className="lowercard"><div className="lowerhead"><h2>Input / output level</h2><Activity size={15} color="#bd7950"/></div><div className="meter"><span style={{width:hasAudio?"76%":"0%"}}/></div><div className="meterlabels"><span>−60 dBFS</span><span>{hasAudio?"SIGNAL PRESENT":"NO INPUT"}</span><span>0 dBFS</span></div></div><div className="lowercard"><div className="lowerhead"><h2>Blend control</h2><span className="rangevalue">{values.mix}% WET</span></div><input className="range" aria-label="Wet mix" type="range" min="0" max="100" value={values.mix} onChange={e=>update("mix",Number(e.target.value))}/><div className="meterlabels"><span>DRY</span><span>PARALLEL BLEND</span><span>WET</span></div></div></section>
      </div><aside className="side">
        <section className="card sidecard"><div className="sidehead"><h2>Infernal modules</h2><SlidersHorizontal size={15} color="#c38b62"/></div>{module(0,"FORMANT SHIFT","VOICE CHARACTER","formant",0,100)}{module(1,"HELLFIRE DRIVE","SATURATION / GRIT","fire",0,100)}{module(2,"UNDERWORLD SPACE","DELAY / FEEDBACK","space",0,100)}</section>
        <section className="card sidecard"><div className="sidehead"><h2>Voice shaping</h2><Waves size={15} color="#c38b62"/></div><div className="knobrow">{knob("pitch","PITCH", -16,4," st")}{knob("formant","FORMANT",0,100,"%")}{knob("growl","SUB-GROWL",0,100,"%")}{knob("fire","DRIVE",0,100,"%")}</div></section>
        <section className="card sidecard"><div className="sidehead"><h2>Spatial character</h2><Headphones size={15} color="#c38b62"/></div><div className="knobrow">{knob("space","SPACE",0,100,"%")}{knob("mix","WET",0,100,"%")}<div className="knob"><div className="dial" style={{"--angle":"220deg"} as CSSProperties}><i/></div><label>OUTPUT</label><output>−1.0 dB</output><input aria-label="Output level" type="range" min="-12" max="0" defaultValue="-1" onChange={e=>{if(nodesRef.current)nodesRef.current.output.gain.value=Math.pow(10,Number(e.target.value)/20);}}/></div></div></section>
      </aside></div>
    </section><footer className="bottom"><span><span className="footbrand">DEMONIQ</span> / NoDAW Labs</span><span>PROCESSING RUNS IN YOUR BROWSER · AUDIO STAYS LOCAL</span><span>BUILD 0.1.0 · <CircleHelp size={11} style={{display:"inline",verticalAlign:"middle"}}/></span></footer>
  </div></main>;
}
