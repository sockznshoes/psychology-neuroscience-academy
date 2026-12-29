"use strict";
(() => {
 const MODEL="https://cdn.jsdelivr.net/gh/itayinbarr/brainproject@main/brain-atlas/models/brain.glb";
 const MANIFEST="https://cdn.jsdelivr.net/gh/itayinbarr/brainproject@main/brain-atlas/models/manifest.json";
 const DRACO="https://cdn.jsdelivr.net/gh/itayinbarr/brainproject@main/brain-atlas/vendor/draco/gltf/";
 const COLORS={cortex:0xe7dec9,white_matter:0xd7dde8,deep_grey:0xb57be0,diencephalon:0x7e8cf2,brainstem:0xe8b24a,cerebellum:0xf0894e,ventricles:0x3fc8d6,arteries:0xf05068,veins_sinuses:0x5078e8,cranial_nerves:0xd9d24a,meninges_dura:0xcc63cc,tracts:0x46c2b0};
 const CAT_SHADE={cortex:.62,white_matter:.8};
 const CAT_EMISS={cortex:.05,white_matter:.16,deep_grey:.44,diencephalon:.42,brainstem:.22,cerebellum:.12,ventricles:.54,arteries:.6,veins_sinuses:.5,cranial_nerves:.54,meninges_dura:.06,tracts:.5};
 const MAX_OPACITY={meninges_dura:.34,ventricles:.9};
 const VESSEL=new Set(["arteries","veins_sinuses","cranial_nerves","tracts"]);
 const DEFAULT_LAYERS={cortex:true,white_matter:true,deep_grey:true,diencephalon:true,brainstem:true,cerebellum:true,ventricles:true,arteries:false,veins_sinuses:false,cranial_nerves:false,meninges_dura:false,tracts:true};
 const WHOLE_LAYERS={cortex:true,white_matter:false,deep_grey:false,diencephalon:false,brainstem:true,cerebellum:true,ventricles:false,arteries:false,veins_sinuses:false,cranial_nerves:false,meninges_dura:false,tracts:false};
 const shade=(category,color)=>{const c=new THREE.Color(color);if(CAT_SHADE[category])c.multiplyScalar(CAT_SHADE[category]);return c;};
 const INFO={
 "Hippocampus":["Memory formation and spatial navigation","The hippocampus helps form and organize many new memories. It also contributes to building mental maps of places and is part of the medial temporal lobe.","Think of me as the brain's memory librarian. I help organize new experiences so they can become memories you can revisit."],
 "Amygdaloid body":["Emotional learning and significance","The amygdala is a group of nuclei that helps detect and learn the emotional significance of events. It contributes to threat learning, reward learning, and emotional memory. It is not simply a fear centre.","I help tag experiences with emotional importance. I work with many other regions, not all by myself!"],
 "Thalamus":["Sensory and motor information routing","The thalamus is a major hub that relays and processes many signals travelling between subcortical systems and the cerebral cortex.","I'm a busy relay station, routing many kinds of information to the right networks."],
 "Hypothalamus":["Homeostasis and endocrine regulation","The hypothalamus helps regulate temperature, hunger, thirst, circadian rhythms, autonomic activity, and hormone release through its connections with the pituitary gland.","I help keep the body's internal environment in balance. Tiny structure, enormous to-do list."],
 "Precentral gyrus":["Voluntary movement","The precentral gyrus contains the primary motor cortex. Its neurons contribute to voluntary movement through descending motor pathways.","I'm part of the brain's movement-command network."],
 "Postcentral gyrus":["Touch and body-sense processing","The postcentral gyrus contains the primary somatosensory cortex, which processes touch, pressure, proprioception, and other bodily sensations.","I help map information coming from the body, including touch and position."],
 "Cerebellum":["Coordination, timing, and motor learning","The cerebellum helps coordinate movement, balance, timing, and motor learning. Research also links it to aspects of cognition and affect.","I'm a fine-tuning specialist. I help actions become smoother and better timed."],
 "Corpus callosum":["Communication between hemispheres","The corpus callosum is the largest cerebral commissure. Its axons connect regions across the two cerebral hemispheres.","I'm a major bridge that lets the two hemispheres exchange information."],
 "Occipital lobe":["Visual processing","The occipital lobe contains primary and association visual areas that process features of visual information.","I'm a major part of the brain's visual-processing territory."],
 "Temporal lobe":["Auditory processing, memory, and language","The temporal lobe contains regions involved in hearing, language, memory, and recognition. Its functions depend on distributed networks.","I work with sound, meaning, memory, and recognition."],
 "Parietal lobe":["Somatosensation and spatial attention","The parietal lobe integrates bodily sensory information and contributes to spatial attention, body representation, and visually guided action.","I help combine body-sense information with where things are in space."],
 "Frontal lobe":["Planning, control, and action","The frontal lobe contains networks supporting voluntary movement, planning, working memory, decision-making, language production, and cognitive control.","I'm home to networks that help plan, select, and regulate actions."],
 "Insula":["Interoception and salience processing","The insula contributes to interoception, taste, salience processing, and integration of bodily and emotional information.","I help the brain notice and interpret signals from inside the body."],
 "Pons":["Communication and sleep-wake functions","The pons is part of the brainstem. It contains pathways and nuclei involved in communication between brain regions, sleep, arousal, and cranial-nerve functions.","I'm a bridge in the brainstem with roles in communication and sleep."],
 "Medulla oblongata":["Essential autonomic functions","The medulla contains circuits and nuclei important for breathing, cardiovascular regulation, swallowing, and other vital functions.","I help coordinate automatic functions that keep the body running."],
 "Midbrain":["Movement, orienting, and arousal","The midbrain contains structures involved in movement, visual and auditory orienting, arousal, and reward-related processes.","I help connect systems involved in movement, attention, and orienting."],
 "Nucleus accumbens":["Motivation and reward learning","The nucleus accumbens is part of the ventral striatum and contributes to motivation, reinforcement learning, and reward-guided behaviour.","I help connect motivation, learning, and choices."],
 "Substantia nigra":["Dopamine and movement circuits","The substantia nigra is a midbrain structure with important roles in basal-ganglia circuits. Dopamine-producing neurons in its pars compacta contribute to movement and learning.","I contribute dopamine signals to circuits that regulate movement and learning."]
 };
 const HIP_ASSET_VERSION="?v=hip-assets-20261226c";
 const HIP_ASSET_BASE=new URL("assets/hip/",document.baseURI).href;
 const HIP_SPRITES=Object.freeze({
  neutral:HIP_ASSET_BASE+"hip-neutral.webp"+HIP_ASSET_VERSION,
  explaining:HIP_ASSET_BASE+"hip-explaining.webp"+HIP_ASSET_VERSION,
  thinking:HIP_ASSET_BASE+"hip-thinking.webp"+HIP_ASSET_VERSION,
  curious:HIP_ASSET_BASE+"hip-curious.webp"+HIP_ASSET_VERSION,
  pleased:HIP_ASSET_BASE+"hip-pleased.webp"+HIP_ASSET_VERSION,
  serious:HIP_ASSET_BASE+"hip-serious.webp"+HIP_ASSET_VERSION
 });
 const HIP_STRUCTURE_EXPRESSIONS=Object.freeze({
  "hippocampus":"thinking",
  "amygdaloid body":"curious",
  "amygdala":"curious",
  "thalamus":"explaining",
  "hypothalamus":"curious",
  "precentral gyrus":"pleased",
  "postcentral gyrus":"curious",
  "cerebellum":"pleased",
  "corpus callosum":"explaining",
  "occipital lobe":"curious",
  "temporal lobe":"thinking",
  "parietal lobe":"curious",
  "frontal lobe":"serious",
  "insula":"curious",
  "pons":"explaining",
  "medulla oblongata":"serious",
  "midbrain":"thinking",
  "nucleus accumbens":"pleased",
  "substantia nigra":"serious"
 });
 const HIP_WELCOME="Welcome to the Interactive Brain Atlas. Select a structure on the 3D model and I will guide you through what it does and why it matters.";
 function mount(root){
  if(!root||root.dataset.pnra3dMounted)return;root.dataset.pnra3dMounted="1";
  root.innerHTML='<div class="pnra3d-shell"><div class="pnra3d-stage"><div class="pnra3d-loading" role="status">Preparing the 3D brain model…</div><canvas aria-label="Interactive color-coded brain cutaway. Drag to rotate, scroll to zoom, choose a hemisphere, and click a structure to learn about it."></canvas><div class="pnra3d-hint">Drag to rotate · Scroll to zoom · Choose left, right, or both hemispheres · Click a structure</div><div class="pnra3d-hover-label" aria-live="polite"></div><button type="button" class="pnra3d-expand" aria-expanded="false">Expand atlas</button></div><aside class="pnra3d-info pnra3d-novel" aria-label="Hip O. Campus learning companion"><header class="pnra3d-novel-header"><img class="pnra3d-novel-logo" src="corcon-cognitive-prism.webp" alt="Official CorCon Cortex Context logo"><div><p class="pnra3d-novel-brand corcon-role-brandline"><span class="corcon-stacked-wordmark" aria-label="Cortex stacked above Context"><strong>CORTEX</strong><strong>CONTEXT</strong></span><span>CORCON ACADEMY</span></p><h3>Hip O. Campus</h3><p class="pnra3d-novel-tagline">Your guide to the mind, and beyond.</p></div></header><div class="pnra3d-character-stage"><img class="pnra3d-character-sprite" src="assets/hip/hip-neutral.webp?v=hip-assets-20261226c" alt="Hip O. Campus, CorCon Academy neuroscience guide." decoding="async" fetchpriority="high"></div><section class="pnra3d-dialogue-box" aria-live="polite" aria-atomic="true"><div class="pnra3d-dialogue-name">HIP O. CAMPUS</div><p class="pnra3d-dialogue-text">Welcome to the Interactive Brain Atlas. Select a structure on the 3D model and I will guide you through what it does and why it matters.</p><div class="pnra3d-dialogue-controls"><button type="button" class="pnra3d-dialogue-button secondary" data-dialogue-more disabled>Tell me more</button><button type="button" class="pnra3d-dialogue-button" data-dialogue-next disabled>Next →</button></div></section><section class="pnra3d-more-panel" hidden><span class="pnra3d-more-kicker">ANATOMICAL DETAIL</span><h4 class="pnra3d-more-name"></h4><p class="pnra3d-more-side"></p><h5 class="pnra3d-more-function"></h5><p class="pnra3d-more-description"></p><p class="pnra3d-more-path"></p></section><button type="button" class="pnra3d-reset">Reset view</button><p class="pnra3d-credit">3D anatomy by Brain Project (Itay Inbar), using Z-Anatomy / BodyParts3D assets. Educational use only. <a href="https://github.com/itayinbarr/brainproject#attribution--licence" target="_blank" rel="noopener">Credits & licensing</a>.</p></aside></div>';
  const css=String.raw`.pnra3d-shell{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(260px,.8fr);gap:14px;position:relative}
.pnra3d-stage{height:min(76vh,760px);min-height:500px;position:relative;overflow:hidden;border-radius:16px;background:radial-gradient(ellipse at 50% 42%,#293a55,#0c1018 76%);border:1px solid #384356}
.pnra3d-stage canvas{width:100%;height:100%;display:block;cursor:grab;touch-action:none}
.pnra3d-view-controls{position:absolute;top:12px;left:12px;z-index:4;display:grid;gap:8px;width:218px;max-width:calc(100% - 250px);padding:10px;border-radius:11px;background:#101722df;border:1px solid #58657b;color:#f5eee4;font:11px system-ui;box-shadow:0 4px 18px #0005}
.pnra3d-control-label{font:700 9px system-ui;letter-spacing:.12em;color:#b8c3d4}
.pnra3d-hemi-buttons,.pnra3d-preset-buttons{display:flex;gap:4px}
.pnra3d-view-controls button,.pnra3d-expand{border:1px solid #738096;border-radius:7px;padding:6px 8px;background:#263449;color:#f5eee4;font:600 10px system-ui;cursor:pointer}
.pnra3d-view-controls button[aria-pressed=true],.pnra3d-view-controls button.active{background:#446ca5;border-color:#9dc2f2;color:#fff}
.pnra3d-hemi-buttons button,.pnra3d-preset-buttons button{flex:1}
.pnra3d-opacity-row{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px}
.pnra3d-opacity-row input{grid-column:1/-1;width:100%;accent-color:#8ec7eb}
.pnra3d-opacity-row output{font-variant-numeric:tabular-nums;color:#e8c99c}
.pnra3d-layer-controls{position:absolute;top:12px;right:12px;z-index:3;display:flex;flex-direction:column;gap:4px;width:196px;max-height:calc(100% - 84px);overflow:auto;padding:8px;border-radius:10px;background:#101722d9;border:1px solid #46546b}
.pnra3d-layer-controls button{display:flex;align-items:center;gap:8px;text-align:left;border:1px solid #3e4e66;border-radius:7px;padding:6px 8px;background:#263449;color:#f5eee4;font:600 10px system-ui;cursor:pointer}
.pnra3d-layer-controls button[aria-pressed=false]{opacity:.42;text-decoration:line-through;background:#111827}
.pnra3d-layer-dot{width:8px;height:8px;flex:0 0 8px;border-radius:99px;box-shadow:0 0 7px currentColor}
.pnra3d-loading{position:absolute;inset:0;display:grid;place-items:center;color:#f5e9d5;font:600 14px system-ui;z-index:2;pointer-events:none}
.pnra3d-hint{position:absolute;bottom:12px;left:12px;right:220px;text-align:center;color:#e8e5e0;background:#111827c9;padding:9px;border-radius:9px;font:11px system-ui;pointer-events:none}
.pnra3d-hover-label{position:absolute;top:12px;left:250px;max-width:calc(100% - 480px);padding:8px 11px;border-radius:9px;background:#101722ed;color:#fff3df;font:600 12px system-ui;pointer-events:none;opacity:0;transition:opacity .12s}
.pnra3d-hover-label.is-visible{opacity:1}
.pnra3d-expand{position:absolute;right:12px;bottom:12px;z-index:5;background:#42648f;border-color:#a6bddb}
.pnra3d-info{border:1px solid var(--border,#d4c6b3);border-radius:16px;padding:17px;background:var(--panel,#fbf8f1);color:var(--ink,#302a29);display:flex;flex-direction:column;min-height:500px}
.pnra3d-mascot{width:220px;max-width:88%;min-height:220px;margin:0 auto 8px;display:flex;justify-content:center;align-items:flex-end;overflow:visible}
.pnra3d-mascot img{display:block;width:100%;height:auto;max-height:340px;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 8px 10px rgba(35,25,42,.18))}
.pnra3d-brand,.pnra3d-kicker{font:700 10px system-ui;letter-spacing:.14em;color:#8b5364;text-align:center}
.pnra3d-info h3{font:700 22px Georgia,serif;text-align:center;margin:6px 0 2px}
.pnra3d-full-name{font:700 10px system-ui;letter-spacing:.2em;text-align:center;color:#9a7650;margin:0 0 10px!important}
.pnra3d-info p{font:14px/1.55 system-ui;color:var(--muted,#625c58)}
.pnra3d-detail{border-top:1px solid var(--border,#d4c6b3);margin-top:12px;padding-top:12px}
.pnra3d-detail .pnra3d-kicker{display:block}
.pnra3d-detail h3{text-align:left;font-size:21px}
.pnra3d-side{font-size:12px!important;margin-top:-7px}
.pnra3d-function{font:700 13px system-ui;color:#8b5364;margin:12px 0 2px}
.pnra3d-description{margin:0}
.pnra3d-hip-note{background:#f0e8ef;border-left:4px solid #8b789e;border-radius:8px;padding:10px 12px;margin-top:12px}
.pnra3d-hippo-note strong{font:700 12px system-ui;color:#58445f}
.pnra3d-hippo-note p{margin:4px 0 0;color:#4d405a}
.pnra3d-path{font:11px/1.5 system-ui!important;margin-top:12px!important}
.pnra3d-reset{margin-top:auto;align-self:flex-start;border:1px solid var(--border,#d4c6b3);border-radius:9px;background:transparent;padding:9px 13px;color:inherit;cursor:pointer}
.pnra3d-credit{font-size:10px!important;margin-top:14px}
.pnra3d-credit a{color:inherit}
.pnra3d-shell.is-expanded{position:fixed;inset:10px;z-index:100000;grid-template-columns:minmax(0,1fr) minmax(250px,300px);gap:12px;padding:10px;background:#111a28;border:1px solid #46546b;border-radius:16px;box-shadow:0 18px 70px #000a;overflow:auto}
.pnra3d-shell.is-expanded .pnra3d-stage{height:calc(100vh - 42px);min-height:0}
.pnra3d-shell.is-expanded .pnra3d-info{height:calc(100vh - 42px);min-height:0;overflow:auto}
@media(max-width:850px){.pnra3d-shell{grid-template-columns:1fr}.pnra3d-stage{height:64vh;min-height:430px}.pnra3d-info{min-height:0}.pnra3d-mascot{width:140px}.pnra3d-view-controls{width:190px;max-width:calc(100% - 218px)}.pnra3d-layer-controls{width:178px}.pnra3d-hover-label{left:210px;max-width:calc(100% - 410px)}.pnra3d-hint{right:195px}}
@media(max-width:600px){.pnra3d-stage{height:67vh;min-height:470px}.pnra3d-view-controls{width:158px;max-width:calc(100% - 172px);padding:7px}.pnra3d-layer-controls{width:148px;top:12px;right:8px;max-height:calc(100% - 100px)}.pnra3d-layer-controls button{padding:5px 6px;font-size:9px}.pnra3d-hover-label{left:8px;top:184px;max-width:calc(100% - 16px)}.pnra3d-hint{left:8px;right:8px;bottom:44px;font-size:10px}.pnra3d-expand{right:8px;bottom:8px}.pnra3d-shell.is-expanded{inset:0;border-radius:0;grid-template-columns:1fr;padding:6px}.pnra3d-shell.is-expanded .pnra3d-stage{height:62vh;min-height:400px}.pnra3d-shell.is-expanded .pnra3d-info{height:auto;overflow:visible}}

.pnra3d-info.pnra3d-novel{display:flex;flex-direction:column;gap:0;min-height:0;padding:0;background:linear-gradient(155deg,#f5ead8 0%,#e6d4bb 100%);border:1px solid #b58b4d;color:#2b1718;overflow:hidden;box-shadow:0 10px 30px rgba(33,15,18,.16)}
.pnra3d-novel-header{display:flex;align-items:center;gap:10px;padding:12px;background:linear-gradient(120deg,#351018,#641c2a);color:#f5e7ce;border-bottom:2px solid #bd965a}
.pnra3d-novel-logo{width:54px;height:64px;flex:0 0 54px;object-fit:contain;background:#f2e6d3;border:1px solid #c49b5b;border-radius:4px;padding:2px}
.pnra3d-novel-brand{margin:0;color:#d9b878!important;font:700 8px/1.4 system-ui!important;letter-spacing:.13em;text-align:left!important}
.pnra3d-novel-header h3{margin:2px 0!important;color:#fff0d7;font:700 21px/1.15 Georgia,serif!important;text-align:left!important}
.pnra3d-novel-tagline{margin:4px 0 0!important;color:#e4cda9!important;font:italic 11px/1.35 Georgia,serif!important}
.pnra3d-character-stage{position:relative;width:100%;aspect-ratio:1/1;overflow:hidden;display:flex;align-items:stretch;justify-content:center;background:radial-gradient(ellipse at 50% 40%,#70505a 0%,#34232b 58%,#1d171c 100%);border-bottom:1px solid #b58b4d}
.pnra3d-character-sprite{display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom;filter:drop-shadow(0 8px 12px rgba(0,0,0,.3));opacity:1;transform:translateY(0);transition:opacity .18s ease,transform .18s ease}
.pnra3d-character-sprite.is-switching{opacity:.22;transform:translateY(3px)}
@media(prefers-reduced-motion:reduce){.pnra3d-character-sprite{transition:none}.pnra3d-character-sprite.is-switching{transform:none}}

.pnra3d-dialogue-box{position:relative;margin:12px;padding:17px 13px 12px;background:linear-gradient(180deg,#fff5e4,#f0dfc7);border:2px solid #aa7b40;border-radius:12px;box-shadow:inset 0 0 0 2px #fffaf0,0 4px 12px #3d202016}
.pnra3d-dialogue-name{display:inline-block;margin:-30px 0 9px;padding:5px 12px;background:#4a1622;border:1px solid #c69a58;border-radius:7px;color:#f6e4c4;font:700 10px system-ui;letter-spacing:.11em}
.pnra3d-dialogue-text{min-height:92px;margin:0 0 13px;color:#2c1b1b;font:15px/1.55 Georgia,serif}
.pnra3d-dialogue-controls{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.pnra3d-dialogue-button{border:1px solid #875c37;border-radius:7px;padding:8px 11px;background:linear-gradient(180deg,#6b2430,#43151e);color:#fff0d9;font:600 11px system-ui;cursor:pointer;transition:transform .15s ease,filter .15s ease}
.pnra3d-dialogue-button.secondary{background:transparent;color:#55232a}
.pnra3d-dialogue-button:hover:not(:disabled){filter:brightness(1.1);transform:translateY(-1px)}
.pnra3d-dialogue-button:focus-visible{outline:3px solid #d0a55f;outline-offset:2px}
.pnra3d-dialogue-button:disabled{opacity:.42;cursor:not-allowed}
.pnra3d-more-panel{margin:0 12px 12px;padding:12px;background:#f7eddd;border:1px solid #b58b4d;border-left:4px solid #7a3340;border-radius:8px}
.pnra3d-more-kicker{display:block;color:#87543d;font:700 9px system-ui;letter-spacing:.13em}
.pnra3d-more-name{margin:4px 0;color:#45202a;font:700 18px Georgia,serif}
.pnra3d-more-side{margin:0 0 7px!important;color:#765d50!important;font:11px system-ui!important}
.pnra3d-more-function{margin:8px 0 4px;color:#6f2633;font:700 12px system-ui}
.pnra3d-more-description{margin:0;color:#3c302c;font:12px/1.55 system-ui}
.pnra3d-more-path{margin:9px 0 0!important;padding-top:8px;border-top:1px solid #d9c5a9;color:#725a4d!important;font:10px/1.5 system-ui!important}
.pnra3d-info.pnra3d-novel .pnra3d-reset{align-self:center;margin:0 12px 9px;border:1px solid #9e7948;background:transparent;color:#52232b}
.pnra3d-info.pnra3d-novel .pnra3d-credit{margin:0;padding:0 13px 12px;color:#68574d;font-size:9px!important}
.pnra3d-shell.is-expanded .pnra3d-info.pnra3d-novel{height:calc(100vh - 42px);min-height:0;overflow:auto}
@media(max-width:850px){.pnra3d-character-stage{max-width:380px;margin:0 auto}.pnra3d-info.pnra3d-novel{width:100%}}
@media(max-width:600px){.pnra3d-character-stage{max-width:320px}.pnra3d-dialogue-text{min-height:74px;font-size:14px}.pnra3d-novel-header{padding:10px}.pnra3d-novel-logo{width:46px;height:56px;flex-basis:46px}.pnra3d-novel-header h3{font-size:19px!important}.pnra3d-dialogue-controls{gap:6px}.pnra3d-dialogue-button{padding:8px 9px}.pnra3d-shell.is-expanded .pnra3d-info.pnra3d-novel{height:auto;overflow:visible}}

`;
  const st=document.createElement("style");st.textContent=css;root.append(st);
  const canvas=root.querySelector("canvas"),loading=root.querySelector(".pnra3d-loading"),hoverLabel=root.querySelector(".pnra3d-hover-label");
  const characterSprite=root.querySelector(".pnra3d-character-sprite"),dialogueText=root.querySelector(".pnra3d-dialogue-text"),nextDialogueButton=root.querySelector("[data-dialogue-next]"),moreDialogueButton=root.querySelector("[data-dialogue-more]"),morePanel=root.querySelector(".pnra3d-more-panel");
  const moreName=root.querySelector(".pnra3d-more-name"),moreSide=root.querySelector(".pnra3d-more-side"),moreFunction=root.querySelector(".pnra3d-more-function"),moreDescription=root.querySelector(".pnra3d-more-description"),morePath=root.querySelector(".pnra3d-more-path");
  let activeLabel="",activeInfo=null,dialoguePages=[],dialoguePage=0,moreOpen=false;
  const hipSpriteImages=new Map();
  let hipSpriteRequest=0;
  function preloadHipSprites(){
    Object.entries(HIP_SPRITES).forEach(([name,src])=>{
      const preload=new Image();
      preload.decoding="async";
      preload.onload=()=>hipSpriteImages.set(name,preload);
      preload.onerror=()=>console.warn("[Hip] Could not preload expression:",name,src);
      preload.src=src;
      hipSpriteImages.set(name,preload);
    });
  }
  function setHipExpression(expression){
    const next=HIP_SPRITES[expression]?expression:"neutral";
    if(characterSprite.dataset.expression===next&&characterSprite.complete&&characterSprite.naturalWidth>0)return;
    const request=++hipSpriteRequest;
    const sprite=hipSpriteImages.get(next);
    const src=sprite&&sprite.complete&&sprite.naturalWidth>0?sprite.src:HIP_SPRITES[next];
    characterSprite.dataset.expression=next;
    characterSprite.alt="Hip O. Campus, CorCon Academy neuroscience guide, "+next+" expression.";
    characterSprite.classList.add("is-switching");
    const reveal=()=>{
      if(request!==hipSpriteRequest)return;
      characterSprite.classList.remove("is-switching");
    };
    characterSprite.onload=reveal;
    characterSprite.onerror=()=>{
      if(request!==hipSpriteRequest)return;
      characterSprite.onerror=null;
      characterSprite.classList.remove("is-switching");
      if(next!=="neutral"){
        setHipExpression("neutral");
        return;
      }
      if(!characterSprite.dataset.legacyFallback){
        characterSprite.dataset.legacyFallback="true";
        characterSprite.alt="Hip O. Campus, CorCon Academy neuroscience guide.";
        characterSprite.src=new URL("hippo-campus.webp",document.baseURI).href;
        return;
      }
      characterSprite.alt="Hip O. Campus image could not be loaded.";
    };
    characterSprite.src=src;
    if(characterSprite.complete&&characterSprite.naturalWidth>0)reveal();
  }
  function expressionFor(label,page){
    if(page>0)return "serious";
    if(moreOpen)return "thinking";
    const key=String(label||"").trim().toLowerCase().replace(/\s+/g," ");
    if(HIP_STRUCTURE_EXPRESSIONS[key])return HIP_STRUCTURE_EXPRESSIONS[key];
    if(/hippocamp|memory|thalam|corpus callosum|temporal|episodic|semantic/.test(key))return "thinking";
    if(/amygd|insula|hypothalam|postcentral|parietal|attention|emotion|salience|occipital|visual/.test(key))return "curious";
    if(/cerebell|precentral|motor|movement|nucleus accumbens|reward|motivation|basal ganglia/.test(key))return "pleased";
    if(/medulla|pons|autonomic|substantia nigra|brainstem|frontal|prefrontal/.test(key))return "serious";
    if(/synapse|action potential|dopamine|serotonin|gaba|glutamate|neurotransmitter/.test(key))return "explaining";
    let hash=0;
    for(let i=0;i<key.length;i++)hash=(hash*31+key.charCodeAt(i))>>>0;
    const fallback=["explaining","curious","thinking","pleased","serious"];
    return fallback[hash%fallback.length];
  }
  function renderDialogue(){
    const hasSelection=!!activeLabel&&dialoguePages.length>0;
    dialogueText.textContent=hasSelection?dialoguePages[dialoguePage]:HIP_WELCOME;
    nextDialogueButton.disabled=!hasSelection;
    moreDialogueButton.disabled=!hasSelection;
    nextDialogueButton.textContent=dialoguePage===0?"Next →":"Back to overview";
    moreDialogueButton.textContent=moreOpen?"Hide details":"Tell me more";
    setHipExpression(hasSelection?expressionFor(activeLabel,dialoguePage):"neutral");
  }
  nextDialogueButton.addEventListener("click",()=>{
    if(!dialoguePages.length)return;
    dialoguePage=dialoguePage===0?1:0;
    renderDialogue();
  });
  moreDialogueButton.addEventListener("click",()=>{
    if(!activeInfo)return;
    moreOpen=!moreOpen;
    morePanel.hidden=!moreOpen;
    renderDialogue();
  });
  preloadHipSprites();
  setHipExpression("neutral");
  const layerNames={cortex:"Cortex",white_matter:"White matter",deep_grey:"Deep nuclei",diencephalon:"Diencephalon",brainstem:"Brainstem",cerebellum:"Cerebellum",ventricles:"Ventricles",arteries:"Arteries",veins_sinuses:"Veins",cranial_nerves:"Cranial nerves",meninges_dura:"Meninges",tracts:"White-matter tracts"};
  const layerState={...DEFAULT_LAYERS};
  let hemisphere="left",cortexOpacity=.18;
  let activePreset="cutaway";
  let meshes=[],manifest=[],manifestById=new Map(),drag=false,lastX=0,lastY=0,downX=0,downY=0,loaded=false,hovered=null,selected=null;
  const shell=root.querySelector(".pnra3d-shell"),stage=root.querySelector(".pnra3d-stage");
  const layerBar=document.createElement("div");layerBar.className="pnra3d-layer-controls";layerBar.setAttribute("aria-label","Brain anatomy layers");
  const viewControls=document.createElement("div");viewControls.className="pnra3d-view-controls";
  viewControls.innerHTML='<div class="pnra3d-control-label">HEMISPHERE VIEW</div><div class="pnra3d-hemi-buttons"><button type="button" data-hemi="left" aria-pressed="true">Left</button><button type="button" data-hemi="both" aria-pressed="false">Both</button><button type="button" data-hemi="right" aria-pressed="false">Right</button></div><div class="pnra3d-opacity-row"><span class="pnra3d-control-label">CORTEX OPACITY</span><output>18%</output><input type="range" min="0" max="1" step=".02" value=".18" aria-label="Cortex opacity"></div><div class="pnra3d-control-label">ANATOMY PRESETS</div><div class="pnra3d-preset-buttons"><button type="button" data-view="cutaway" class="active">Cutaway</button><button type="button" data-view="whole">Whole brain</button><button type="button" data-view="deep">Deep</button></div>';
  const hemiButtons=[...viewControls.querySelectorAll("[data-hemi]")],opacitySlider=viewControls.querySelector('input[type="range"]'),opacityOutput=viewControls.querySelector("output"),presetButtons=[...viewControls.querySelectorAll("[data-view]")];
  function refreshControlStates(){
    hemiButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.hemi===hemisphere)));
    opacitySlider.value=String(cortexOpacity);opacityOutput.textContent=Math.round(cortexOpacity*100)+"%";
    presetButtons.forEach(button=>button.classList.toggle("active",button.dataset.view===activePreset));
    layerBar.querySelectorAll("[data-layer]").forEach(button=>button.setAttribute("aria-pressed",String(!!layerState[button.dataset.layer])));
  }
  function applyVisibility(){
    meshes.forEach(mesh=>{
      const category=mesh.userData.bx_cat,side=mesh.userData.bx_side||"median";
      const sideOn=hemisphere==="both"||side==="median"||side===hemisphere;
      const layerOn=layerState[category]!==false;
      const opacity=category==="cortex"?cortexOpacity:(MAX_OPACITY[category]??1);
      mesh.material.transparent=opacity<.999;mesh.material.opacity=opacity;
      mesh.material.depthWrite=opacity>=.98;
      mesh.visible=sideOn&&layerOn&&opacity>.012;
    });
  }
  function clearSelected(){
    if(selected)paintMatches(selected,"none");
    selected=null;
    activeLabel="";activeInfo=null;dialoguePages=[];dialoguePage=0;moreOpen=false;
    morePanel.hidden=true;
    renderDialogue();
  }
  function setHemisphere(side){
    hemisphere=side;refreshControlStates();applyVisibility();
    if(selected&&!meshes.some(mesh=>mesh.userData.bx_id===selected.userData.bx_id&&mesh.visible))clearSelected();
  }
  function setPreset(name){
    activePreset=name;
    if(name==="whole"){hemisphere="both";cortexOpacity=1;Object.assign(layerState,WHOLE_LAYERS);}
    else if(name==="deep"){hemisphere="left";cortexOpacity=.05;Object.assign(layerState,DEFAULT_LAYERS);}
    else{hemisphere="left";cortexOpacity=.18;Object.assign(layerState,DEFAULT_LAYERS);}
    clearSelected();refreshControlStates();applyVisibility();
  }
  Object.entries(layerNames).forEach(([key,label])=>{
    const button=document.createElement("button");button.type="button";button.dataset.layer=key;button.setAttribute("aria-pressed",String(!!layerState[key]));
    const dot=document.createElement("span");dot.className="pnra3d-layer-dot";dot.style.background="#"+COLORS[key].toString(16).padStart(6,"0");dot.style.color=dot.style.background;
    const text=document.createElement("span");text.textContent=label;button.append(dot,text);
    button.addEventListener("click",()=>{
      layerState[key]=!layerState[key];refreshControlStates();applyVisibility();
      if(selected&&selected.userData.bx_cat===key&&!layerState[key])clearSelected();
    });
    layerBar.append(button);
  });
  hemiButtons.forEach(button=>button.addEventListener("click",()=>setHemisphere(button.dataset.hemi)));
  opacitySlider.addEventListener("input",()=>{
    cortexOpacity=Number(opacitySlider.value);activePreset="custom";refreshControlStates();applyVisibility();
  });
  presetButtons.forEach(button=>button.addEventListener("click",()=>setPreset(button.dataset.view)));
  const expandButton=root.querySelector(".pnra3d-expand");
  function setExpanded(on){
    shell.classList.toggle("is-expanded",on);expandButton.setAttribute("aria-expanded",String(on));expandButton.textContent=on?"Exit full view":"Expand atlas";
  }
  expandButton.addEventListener("click",()=>setExpanded(!shell.classList.contains("is-expanded")));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&shell.classList.contains("is-expanded"))setExpanded(false);});
  stage.append(viewControls,layerBar);
  setPreset("cutaway");
  if(!window.THREE){loading.textContent="The 3D renderer could not load. Please refresh and try again.";return;}
  const T=THREE,scene=new T.Scene();scene.background=new T.Color(0x0c1018);const camera=new T.PerspectiveCamera(38,1,.01,200);
  const renderer=new T.WebGLRenderer({canvas:canvas,antialias:true,alpha:true,powerPreference:"high-performance"});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.LinearToneMapping;renderer.toneMappingExposure=.95;
  scene.add(new T.HemisphereLight(0xc6d2ff,0x14171f,.5));const key=new T.DirectionalLight(0xffffff,1.05);key.position.set(4,6.5,7);scene.add(key);const fill=new T.DirectionalLight(0xaebfff,.34);fill.position.set(-6,1,3);scene.add(fill);const rim=new T.DirectionalLight(0x8ee0ff,.8);rim.position.set(-3,3,-8);scene.add(rim);const rim2=new T.DirectionalLight(0xff9bb6,.3);rim2.position.set(5,-2,-6);scene.add(rim2);
  const group=new T.Group();group.rotation.y=-.25;scene.add(group);const ray=new T.Raycaster(),pointer=new T.Vector2();
  const resize=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(canvas);resize();
  const reset=()=>{setPreset("cutaway");group.rotation.set(0,-.25,0);camera.position.set(3.58,6.67,.63);camera.lookAt(0,-.05,0);};root.querySelector(".pnra3d-reset").addEventListener("click",reset);
  function show(node,mesh){
    const label=node?.label||mesh?.name||"Selected structure",side=node?.side||"median",info=INFO[label]||[String(node?.category||"Anatomical structure").replace(/_/g," "),"This is "+label+", an individually identified anatomical structure in the 3D brain atlas. Its precise role depends on its connections and the wider neural systems in which it participates.",label+" is one part of a much larger network. Study its connections as well as its location."];
    activeLabel=label;activeInfo=info;dialoguePages=[info[2],info[1]];dialoguePage=0;moreOpen=false;morePanel.hidden=true;
    moreName.textContent=label;
    moreSide.textContent=side==="median"?"Midline structure":side.charAt(0).toUpperCase()+side.slice(1)+" hemisphere";
    moreFunction.textContent=info[0];
    moreDescription.textContent=info[1];
    morePath.textContent=node?.ta2?.length?"Anatomical pathway: "+node.ta2.filter(x=>!["Brain","Head","Nervous system","Scene Collection","Regions of human body","Main divisions"].includes(x)).join(" › "):"Category: "+(node?.category||"Anatomy");
    renderDialogue();
   }
  function resolveHit(e){
   const rect=canvas.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;ray.setFromCamera(pointer,camera);
   const candidates=meshes.filter(m=>m.visible&&(m.userData.bx_cat!=="cortex"||m.material.opacity>.35));
   const hit=ray.intersectObjects(candidates,false)[0];if(!hit)return null;
   let m=hit.object;while(m&&m.userData.bx_id==null&&m.parent)m=m.parent;
   return m&&m.userData.bx_id!=null?m:null;
  }
  function paint(mesh,mode){
   if(!mesh||!mesh.material)return;
   const mats=Array.isArray(mesh.material)?mesh.material:[mesh.material];
   mats.forEach(mat=>{
    if(!mat.emissive)return;
    if(mode==="none"){mat.emissive.copy(mat.userData.pnraBaseEmissive||new T.Color(0));mat.emissiveIntensity=mat.userData.pnraBaseEmissiveIntensity??.06;}
    else{mat.emissive.set(mode==="selected"?0xffb45e:0x5ee7ff);mat.emissiveIntensity=mode==="selected"?1.25:.95;}
   });
  }
  function matchingMeshes(mesh){
   if(!mesh)return [];
   const node=manifest.find(n=>n.id===mesh.userData.bx_id);
   if(!node)return [mesh];
   return meshes.filter(candidate=>{const other=manifest.find(n=>n.id===candidate.userData.bx_id);return other&&other.label===node.label;});
  }
  function paintMatches(mesh,mode){matchingMeshes(mesh).forEach(item=>paint(item,mode));}
  function setHover(mesh){
   if(mesh===hovered)return;if(hovered&&hovered!==selected)paintMatches(hovered,"none");hovered=mesh;
   if(hovered&&hovered!==selected)paintMatches(hovered,"hover");
   if(hovered){const n=manifest.find(x=>x.id===hovered.userData.bx_id);hoverLabel.textContent=n?.label||hovered.name||"Brain structure";hoverLabel.classList.add("is-visible");canvas.style.cursor="pointer";}
   else{hoverLabel.textContent="";hoverLabel.classList.remove("is-visible");canvas.style.cursor="grab";}
  }
  function pick(e){
   if(!loaded)return;const m=resolveHit(e);if(!m)return;
   if(selected&&selected!==m)paintMatches(selected,hovered===selected?"hover":"none");
   selected=m;paintMatches(selected,"selected");show(manifest.find(n=>n.id===m.userData.bx_id),m);
  }
  canvas.addEventListener("pointerdown",e=>{drag=true;lastX=e.clientX;lastY=e.clientY;downX=e.clientX;downY=e.clientY;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener("pointermove",e=>{if(!drag){if(loaded)setHover(resolveHit(e));return;}const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;group.rotation.y+=dx*.006;group.rotation.x+=dy*.006;});
  canvas.addEventListener("pointerup",e=>{if(drag&&Math.hypot(e.clientX-downX,e.clientY-downY)<6)pick(e);drag=false;});canvas.addEventListener("pointercancel",()=>drag=false);canvas.addEventListener("pointerleave",()=>{if(!drag)setHover(null);});canvas.addEventListener("wheel",e=>{e.preventDefault();const target=new T.Vector3(0,-.05,0),offset=camera.position.clone().sub(target),distance=Math.max(2.6,Math.min(16,offset.length()*(1+e.deltaY*.0009)));camera.position.copy(target).add(offset.normalize().multiplyScalar(distance));camera.lookAt(target);},{passive:false});
  async function start(){try{
   const mr=await fetch(MANIFEST);if(!mr.ok)throw Error("Manifest unavailable");manifest=(await mr.json()).nodes||[];manifestById=new Map(manifest.map(node=>[node.id,node]));
   const draco=new T.DRACOLoader();draco.setDecoderPath(DRACO);const loader=new T.GLTFLoader();loader.setDRACOLoader(draco);
   loader.load(MODEL,gltf=>{
    group.add(gltf.scene);
    gltf.scene.traverse(o=>{
     if(!o.isMesh)return;
     let categoryData={},idData={},source=o;
     while(source){if(source.userData?.bx_cat!=null){categoryData=source.userData;break;}source=source.parent;}
     source=o;while(source){if(source.userData?.bx_id!=null){idData=source.userData;break;}source=source.parent;}
     const id=idData.bx_id??categoryData.bx_id??null,node=id!=null?manifestById.get(id):null;
     const category=categoryData.bx_cat||node?.category||"other",side=categoryData.bx_side||idData.bx_side||node?.side||"median";
     const base=shade(category,COLORS[category]??0xc9c3b9),baseIntensity=CAT_EMISS[category]??.06;
     const material=new T.MeshStandardMaterial({color:base.clone(),roughness:VESSEL.has(category)?.5:.82,metalness:0,transparent:true,opacity:1,emissive:base.clone(),emissiveIntensity:baseIntensity,side:category==="meninges_dura"?T.DoubleSide:T.FrontSide,depthWrite:true});
     material.userData.pnraBaseEmissive=base.clone();material.userData.pnraBaseEmissiveIntensity=baseIntensity;
     o.material=material;o.userData={...o.userData,bx_id:id,bx_cat:category,bx_side:side};meshes.push(o);
    });
    const core=new T.Box3();let hasCore=false;
    meshes.forEach(mesh=>{const node=manifestById.get(mesh.userData.bx_id);if(node&&node.core){core.expandByObject(mesh);hasCore=true;}});
    const box=hasCore?core:new T.Box3().setFromObject(gltf.scene),center=box.getCenter(new T.Vector3()),radius=box.getBoundingSphere(new T.Sphere()).radius||1;
    gltf.scene.position.sub(center);gltf.scene.rotation.y=Math.PI;group.scale.setScalar(1.7/radius);
    reset();loaded=true;applyVisibility();loading.remove();
   },xhr=>{if(xhr.total)loading.textContent="Loading 3D anatomy · "+Math.round(xhr.loaded/xhr.total*100)+"%";},err=>{console.error(err);loading.textContent="The 3D model could not load. Please refresh and try again.";});
  }catch(err){console.error(err);loading.textContent="The anatomy index could not load. Please refresh and try again.";}}
  function animate(){requestAnimationFrame(animate);renderer.render(scene,camera);}animate();start();
 }
 window.PNRA3DBrain={mount:mount};
})();