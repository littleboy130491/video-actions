// Paste at the top of each use_figma script (no state persists between calls).
const hex = h=>({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});
const SOL=h=>[{type:"SOLID",color:hex(h)}];
const E={io:{type:"CUSTOM_CUBIC_BEZIER",easingFunctionCubicBezier:{x1:0.76,y1:0,x2:0.24,y2:1}},  // quart in-out
 out:{type:"CUSTOM_CUBIC_BEZIER",easingFunctionCubicBezier:{x1:0.16,y1:1,x2:0.3,y2:1}},          // expo-ish out
 hold:{type:"HOLD"}, lin:{type:"LINEAR"}};
const F=v=>({type:"FLOAT",value:v}); const V=v=>({type:"VECTOR",value:{x:v,y:v}});
const kf=kfs=>kfs.map(([t,v,e])=>({timelinePosition:+t.toFixed(4), value: typeof v==='number'?F(v):v, ...(e?{easing:e}:{})}));
// node-level property track: TRANSLATION_X/Y (additive px), SCALE_XY (VECTOR, pivot = node centre), SCALE_X/Y, ROTATION, OPACITY, WIDTH, HEIGHT
function track(node,name,kfs){ node.applyManualKeyframeTrack({type:"PROPERTY",name},{keyframes:kf(kfs)}); }
// fill colour track (INDEXED_ITEM form is rejected for fills → write manualKeyframeTracks directly)
const C=(h,a=1)=>({type:"COLOR",value:{...hex(h),a}});
function fillTrack(node,kfs){ node.manualKeyframeTracks={...(node.manualKeyframeTracks??{}),fills:{0:{keyframes:kf(kfs)}}}; }
const show=(n,t)=>track(n,"OPACITY",[[t-0.01,0],[t,1,E.hold]]);
// Effect track example (layer blur radius, effect index 0):
// n.applyManualKeyframeTrack({type:"INDEXED_ITEM",collection:"effects",index:0,field:"RADIUS"},{keyframes:kf([[t0,0],[t1,120,E.out]])});
// Camera: a 1080x1920 frame "cam" (no clip) inside the scene; scale pivots at (540,960).
// To put content point (X,Y) (cam-local px) at screen (sx,sy) with scale s:  Tx = sx-540 - s*(X-540);  Ty = sy-960 - s*(Y-960)
// Typing: clip frame (clipsContent) holding a text clone, WIDTH stepped with HOLD keyframes + 3-4px caret moved with TRANSLATION_X.
// Multi-line: one clip per line (height = lineH, child offset -i*lineH).
// !! NEVER set visible=false on a child of an auto-layout frame (siblings reflow → collisions). Use opacity=0 and absolute-position the clips (layoutPositioning="ABSOLUTE").
// Rest state hygiene: any overlay with an OPACITY track → static opacity 0; slabs that slide in → rest offscreen and keyframe relative values.
// Timeline length: const [tl]=node.timelines; node.setTimelineDuration(tl.id, seconds)  (call on any descendant).
// Cursor: frame "Cursor Imajiner" containing vector path "M 0 0 L 0 46 L 12 35 L 20 52 L 28 48 L 20 32 L 36 32 Z" (fill #1E1E1E, stroke white 3) + blue #0D99FF tag "Imajiner" Inter Semi Bold 24-28.
// Selection: blue #0D99FF 3-4px stroke frame + pill (Inter Semi Bold, white on #0D99FF) with REAL dimensions (source px).
