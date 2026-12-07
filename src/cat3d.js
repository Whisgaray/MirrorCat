// MirrorCat — Motor 3D WebGL (basado en LittleOne + mejoras MirrorCat)
import {
  C as _0x115afb,
  D as _0x5024ee,
  E as _0x3d40bc,
  O as _0x1400f4,
  S as _0x32de0a,
  T as _0x20bd8f,
  _ as _0x30df1e,
  a as _0x1347cf,
  b as _0x177763,
  c as _0x2841ed,
  d as _0x142f32,
  f as _0x1861ae,
  g as _0x5e24d6,
  h as _0x20c5e8,
  i as _0x18ca9d,
  k as _0x4bca83,
  l as _0x270b47,
  m as _0x528dd2,
  n as _0xe1fc28,
  o as _0x5da906,
  p as _0x2829e2,
  r as _0x757fab,
  s as _0x5b5420,
  u as _0xd31ecd,
  v as _0x508e74,
  w as _0x2b8795,
  x as _0x4440f0,
  y as _0x5ae7b0
} from './three-vendor.js';

export function ue(_0x186de1,_0x575f4a={}){let _0x522b6c=_0x186de1,_0x2388b5=document["createElement"]("div"),_0x28fa45={},_0x2a742e=_0x27247b=>_0x28fa45[_0x27247b]||(_0x28fa45[_0x27247b]=document['createElement'](_0x27247b["startsWith"]("btn")?"button":"div")),_0x55c455=[],_0x11cc8f=(_0x2b5c7e,_0x525d70,_0x198c01)=>{window["addEventListener"](_0x2b5c7e,_0x525d70,_0x198c01),_0x55c455["push"](()=>window["removeEventListener"](_0x2b5c7e,_0x525d70,_0x198c01));},_0x266b8c=!0x1,_0x4a0c85=0x0,_0x36ff05=!0x1,_0x2ded77=-0x3b9aca00,_0x3e6943=-0x3b9aca00,_0x4662fc=0x0,_0x3cda38=!0x1,_0x4f62a6=-0x3b9aca00,_0xaa6984=!0x1,_0x4f8e96='',_0x25e534='',_0x429273=0x0,_0x4e9cb3=new _0x5b5420("#fbfbf3"),_0x29a8ee=_0x575f4a["outline"]===!0x0,_0x51e139=!0x1,_0x44a35b=matchMedia("(prefers-reduced-motion: reduce)")['matches'],_0x3e624c=(_0x2d642d,_0x159f56,_0x21dff3)=>Math["max"](_0x159f56,Math["min"](_0x21dff3,_0x2d642d)),_0x31ccb0=(_0x4cd70b,_0x1f801e,_0x352237)=>_0x4cd70b+(_0x1f801e-_0x4cd70b)*_0x352237,_0x421df4=(_0x1e6668,_0x4e8074)=>_0x1e6668+Math["random"]()*(_0x4e8074-_0x1e6668),_0x9bedc7=(_0x545878,_0x3e769b,_0x107f95)=>new _0x3d40bc(_0x545878,_0x3e769b,_0x107f95),_0x4dafe6;try{_0x4dafe6=new _0x4bca83({'antialias':!0x0,'alpha':!0x0});}catch{return null;}_0x4dafe6['setPixelRatio'](Math["min"](0x2,devicePixelRatio||0x1)),_0x522b6c['appendChild'](_0x4dafe6['domElement']);let _0x350f2b=_0x4dafe6["capabilities"]["isWebGL2"]&&_0x5024ee?new _0x5024ee(0x1,0x1,{'samples':0x4}):new _0x1400f4(0x1,0x1),_0x5a6c6b=new _0x177763({'uniforms':{'map':{'value':_0x350f2b['texture']},'px':{'value':new _0x20bd8f()},'rim':{'value':new _0x5b5420("#f1eee2")},'on':{'value':0x1}},'vertexShader':"varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",'fragmentShader':"uniform sampler2D map; uniform vec2 px; uniform vec3 rim; uniform float on; varying vec2 v; void main() { vec4 c = texture2D(map, v); float a = 0.0; for (int i = 0; i < 8; i++) { float k = float(i) * 0.7853982; a = max(a, texture2D(map, v + vec2(cos(k), sin(k)) * px).a); } a *= on; gl_FragColor = vec4(c.rgb + rim * a * (1.0 - c.a), c.a + a * (1.0 - c.a)); }",'depthTest':!0x1,'depthWrite':!0x1,'blending':0x0,'toneMapped':!0x1}),_0x5e2e1c=new _0x5ae7b0(),_0x2eb196=new _0x2829e2(-0x1,0x1,0x1,-0x1,0x0,0x1);_0x5e2e1c["add"](new _0x142f32(new _0x5e24d6(0x2,0x2),_0x5a6c6b));let _0x439e0b=0x1,_0x199580=()=>{if(!_0x29a8ee){_0x4dafe6["render"](_0x8245a5,_0x794f87);return;}let _0xf91878=_0x4dafe6["domElement"]["width"],_0x4e82d3=_0x4dafe6["domElement"]["height"];(_0x350f2b["width"]!==_0xf91878||_0x350f2b["height"]!==_0x4e82d3)&&_0x350f2b["setSize"](_0xf91878,_0x4e82d3);let _0x5a325a=_0x439e0b*_0x4dafe6['getPixelRatio']();_0x5a6c6b["uniforms"]['on']["value"]=+!!_0x29a8ee,_0x5a6c6b["uniforms"]['px']["value"]["set"](_0x5a325a/_0xf91878,_0x5a325a/_0x4e82d3),_0x4dafe6['setRenderTarget'](_0x350f2b),_0x4dafe6["render"](_0x8245a5,_0x794f87),_0x4dafe6["setRenderTarget"](null),_0x4dafe6["render"](_0x5e2e1c,_0x2eb196);},_0x8245a5=new _0x5ae7b0(),_0x794f87=new _0x20c5e8(0x1d,0x1,0.1,0x64),_0x356ee9=_0x9bedc7(0x0,4.05,8.15),_0xef7c19=_0x9bedc7(0x0,1.24,0.48),_0x1bfb35=new URLSearchParams(location['search']),_0x120bcf=_0x2856d1=>new _0x1861ae({'color':_0x2856d1}),_0x285649=_0x19f596=>new _0x1861ae({'color':_0x19f596,'side':0x1}),_0x333447=(_0x358822,_0x36f376)=>new _0x1861ae({'color':_0x358822,'polygonOffset':!0x0,'polygonOffsetFactor':-0x4*_0x36f376,'polygonOffsetUnits':-0x4*_0x36f376}),_0x4da99e={'lid':_0x333447("#101010",0x3),'blush':_0x120bcf("#f08f9c"),'shut':_0x333447("#8b8f86",0x1),'fur':_0x120bcf("#101010"),'patch':_0x120bcf("#101010"),'line':_0x285649('#8b8f86'),'eye':_0x333447('#b9d36b',0x1),'pupil':_0x333447("#0b0b0b",0x2),'whisker':_0x120bcf("#f4f4ee"),'whiskerOut':_0x120bcf("#101010"),'stripe':_0x333447("#101010",0x1),'inner':_0x120bcf("#101010")},_0x3518e3=_0x120bcf("#e9ebb6"),_0xebc3f6=_0x120bcf("#1c1d1a"),_0x154f85=new _0x142f32(new _0xe1fc28(0x28,0.4,0x7),_0x3518e3);_0x154f85["position"]["set"](0x0,-0.2,1.2),_0x8245a5['add'](_0x154f85),_0x154f85["visible"]=!0x1;let _0x28ced7=new _0x142f32(new _0xe1fc28(0x28,0.05,0.05),_0xebc3f6);_0x28ced7['position']['set'](0x0,0x0,-2.3),_0x8245a5['add'](_0x28ced7),_0x28ced7["visible"]=!0x1;let _0x420702=[[["Backquote",0x1,'`'],["Digit1",0x1,'1'],["Digit2",0x1,'2'],["Digit3",0x1,'3'],['Digit4',0x1,'4'],["Digit5",0x1,'5'],["Digit6",0x1,'6'],["Digit7",0x1,'7'],["Digit8",0x1,'8'],["Digit9",0x1,'9'],["Digit0",0x1,'0'],["Minus",0x1,'-'],['Equal',0x1,'='],["Backspace",0x2,'⌫']],[['Tab',1.5,'⇥'],["KeyQ",0x1,'Q'],["KeyW",0x1,'W'],["KeyE",0x1,'E'],["KeyR",0x1,'R'],["KeyT",0x1,'T'],["KeyY",0x1,'Y'],["KeyU",0x1,'U'],["KeyI",0x1,'I'],['KeyO',0x1,'O'],["KeyP",0x1,'P'],['BracketLeft',0x1,'['],['BracketRight',0x1,']'],["Backslash",1.5,'\x5c']],[["CapsLock",1.75,'⇪'],['KeyA',0x1,'A'],["KeyS",0x1,'S'],["KeyD",0x1,'D'],['KeyF',0x1,'F'],["KeyG",0x1,'G'],["KeyH",0x1,'H'],["KeyJ",0x1,'J'],['KeyK',0x1,'K'],['KeyL',0x1,'L'],["Semicolon",0x1,';'],["Quote",0x1,'\x27'],["Enter",2.25,'⏎']],[["ShiftLeft",2.25,'⇧'],["KeyZ",0x1,'Z'],["KeyX",0x1,'X'],['KeyC',0x1,'C'],["KeyV",0x1,'V'],['KeyB',0x1,'B'],['KeyN',0x1,'N'],["KeyM",0x1,'M'],["Comma",0x1,','],["Period",0x1,'.'],["Slash",0x1,'/'],["ShiftRight",2.75,'⇧']],/Windows/['test'](navigator["userAgent"])?[['ControlLeft',1.25,"ctrl"],["MetaLeft",1.25,"win"],['AltLeft',1.25,"alt"],["Space",7.5,"space"],["AltRight",1.25,"alt"],["MetaRight",1.25,"win"],["ControlRight",1.25,'ctrl']]:[["ControlLeft",1.25,'⌃'],['AltLeft',1.25,'⌥'],["MetaLeft",1.25,'⌘'],["Space",7.5,"space"],["MetaRight",1.25,'⌘'],["AltRight",1.25,'⌥'],['ControlRight',1.25,'⌃']]],_0x1c0a90={'unit':0.18,'z0':0.92,'x0':0x0},_0x403f83=0.2825,_0xe464d0=new _0x270b47();_0x8245a5["add"](_0xe464d0);let _0xfd953b=(_0x2548f8,_0x1543cf,_0x49fca2,_0x4c8f67)=>{let _0x51fce5=new _0x4440f0(),_0x335534=_0x2548f8/0x2,_0x55aa61=_0x1543cf/0x2;_0x51fce5["moveTo"](-_0x335534+_0x49fca2,-_0x55aa61),_0x51fce5["lineTo"](_0x335534-_0x49fca2,-_0x55aa61),_0x51fce5["quadraticCurveTo"](_0x335534,-_0x55aa61,_0x335534,-_0x55aa61+_0x49fca2),_0x51fce5['lineTo'](_0x335534,_0x55aa61-_0x49fca2),_0x51fce5['quadraticCurveTo'](_0x335534,_0x55aa61,_0x335534-_0x49fca2,_0x55aa61),_0x51fce5['lineTo'](-_0x335534+_0x49fca2,_0x55aa61),_0x51fce5["quadraticCurveTo"](-_0x335534,_0x55aa61,-_0x335534,_0x55aa61-_0x49fca2),_0x51fce5["lineTo"](-_0x335534,-_0x55aa61+_0x49fca2),_0x51fce5["quadraticCurveTo"](-_0x335534,-_0x55aa61,-_0x335534+_0x49fca2,-_0x55aa61);let _0x5c2f91=new _0x2841ed(_0x51fce5,{'depth':_0x4c8f67,'bevelEnabled':!0x1,'curveSegments':0x6});return _0x5c2f91["rotateX"](-Math['PI']/0x2),_0x5c2f91;},_0x456bcf=new _0x142f32(_0xfd953b(0xf*_0x1c0a90["unit"]+0.2,0x5*_0x1c0a90["unit"]+0.2,0.11,0.1),_0x120bcf("#22231f"));_0x456bcf["position"]["set"](_0x403f83,0x0,_0x1c0a90['z0']+2.5*_0x1c0a90["unit"]),_0xe464d0['add'](_0x456bcf);let _0x5c2769={'plain':new _0x5b5420('#fbfbf3'),'mod':new _0x5b5420("#e3dfce"),'accent':new _0x5b5420("#f2b25c")},_0x153cce=[],_0x5042d7={'px':null,'pz':null,'at':-0x3b9aca00,'vx':0x0,'vz':0x0},_0x1dca4a=new Map();new _0x5b5420("#fbfbf3");let _0x1bffe0=new _0x5b5420('#b9d36b');_0x420702['forEach']((_0x3a3139,_0x30ede7)=>{let _0x166e1d=0x0;_0x3a3139['forEach'](([_0x3e5c85,_0x472897,_0x1575d5])=>{let _0x561a18=_0x403f83+(7.5-(_0x166e1d+_0x472897/0x2))*_0x1c0a90["unit"],_0x224754=_0x1c0a90['z0']+(0x4-_0x30ede7+0.5)*_0x1c0a90["unit"],_0x52f0a9=_0x3e5c85==='Enter'||_0x3e5c85==="Backquote"?_0x5c2769["accent"]:_0x472897>0x1&&_0x3e5c85!=="Space"||/^(Alt|Meta|Control)/["test"](_0x3e5c85)?_0x5c2769['mod']:_0x5c2769["plain"],_0x189fbb=new _0x142f32(_0xfd953b(_0x472897*_0x1c0a90['unit']-0.03,_0x1c0a90['unit']-0.03,0.035,0.09),_0x120bcf("#fbfbf3"));_0x189fbb["geometry"]['translate'](0x0,-0.045,0x0),_0x189fbb["position"]["set"](_0x561a18,0.145,_0x224754),_0xe464d0["add"](_0x189fbb),_0x1dca4a["set"](_0x3e5c85,{'code':_0x3e5c85,'label':_0x1575d5,'mesh':_0x189fbb,'base':_0x52f0a9,'ox':_0x561a18-_0x403f83,'x':_0x561a18,'z':_0x224754,'w':_0x472897*_0x1c0a90['unit']-0.03,'d':_0x1c0a90['unit']-0.03,'down':!0x1,'glow':0x0});{let _0x16195a=Math['round'](0x60*Math["max"](0x1,_0x472897)),_0x5449bb=document["createElement"]('canvas');_0x5449bb["width"]=_0x16195a,_0x5449bb["height"]=0x60;let _0x1d20d2=_0x5449bb["getContext"]('2d'),_0x17c0a1=String(_0x1575d5||'');_0x1d20d2["fillStyle"]="#4a473e",_0x1d20d2["textAlign"]='center',_0x1d20d2["textBaseline"]="middle";let _0x19856c=_0x17c0a1["length"]<=0x1?0x3e:_0x17c0a1["length"]<=0x3?0x28:0x1e;for(_0x1d20d2["font"]='700\x20'+_0x19856c+"px ui-rounded, 'SF Pro Rounded', system-ui, sans-serif";_0x1d20d2["measureText"](_0x17c0a1)["width"]>_0x16195a*0.86&&_0x19856c>0xe;)_0x19856c-=0x2,_0x1d20d2["font"]='700\x20'+_0x19856c+"px ui-rounded, system-ui, sans-serif";_0x1d20d2["fillText"](_0x17c0a1,_0x16195a/0x2,0x32);let _0x35f16a=new _0x1347cf(_0x5449bb);_0x35f16a["anisotropy"]=0x4;let _0x270cea=new _0x142f32(new _0x5e24d6(_0x472897*_0x1c0a90['unit']-0.05,_0x1c0a90["unit"]-0.05),new _0x1861ae({'map':_0x35f16a,'transparent':!0x0,'depthWrite':!0x1}));_0x270cea["rotation"]["set"](-Math['PI']/0x2,0x0,Math['PI']),_0x270cea['position']['y']=0.047,_0x270cea["renderOrder"]=0x2,_0x270cea["visible"]=_0x575f4a['capLetters']===!0x0,_0x189fbb["add"](_0x270cea),_0x153cce['push'](_0x270cea);}_0x166e1d+=_0x472897;});});let _0x4d90b3=_0x9bedc7(-1.5125,0x0,1.08),_0x2a5098=new _0x270b47();_0x2a5098['position']["copy"](_0x4d90b3),_0x8245a5["add"](_0x2a5098);let _0x43a647='L',_0x33d11f=0x1;function _0x114eb3(_0x2bc2a4){_0x33d11f=_0x2bc2a4?-0x1:0x1,_0x43a647=_0x2bc2a4?'R':'L',_0x456bcf["position"]['x']=_0x403f83*_0x33d11f,_0x1dca4a["forEach"](_0x21adb9=>{_0x21adb9['x']=_0x403f83*_0x33d11f+_0x21adb9['ox'],_0x21adb9["mesh"]["position"]['x']=_0x21adb9['x'];}),(_isGChar()?(_0x4d90b3.set(-1.02*_0x33d11f,0.22,0.52),_0x52cd6d.position.x=0.12*_0x33d11f,(()=>{const _ts=-_0x33d11f;const gTailPts=[[_ts*0.32,0.24,-0.48],[_ts*0.76,0.16,-0.40],[_ts*1.16,0.24,-0.32],[_ts*1.50,0.44,-0.26],[_ts*1.78,0.66,-0.22],[_ts*2.00,0.82,-0.20]];const gSleepPts=[[_ts*0.30,0.36,-0.75],[_ts*0.84,0.15,-0.62],[_ts*1.22,0.12,-0.42],[_ts*1.44,0.12,-0.10],[_ts*1.46,0.12,0.26],[_ts*1.30,0.12,0.52]];_0x1dd94c.forEach((p,idx)=>p.set(...gTailPts[idx]));_0xf2a2a3.forEach((p,idx)=>p.set(...gSleepPts[idx]));_0x3d1076=-1;_0x214126(_0x4ef56d.tailDown||0,0);})(),_0x5b5b4c()):_0x4d90b3.set(-1.5125*_0x33d11f,0,1.08));}let _0x7ba7aa=new Set("Escape.F1.F2.F3.F4.F5.Backquote.Digit1.Digit2.Digit3.Digit4.Digit5.Tab.KeyQ.KeyW.KeyE.KeyR.KeyT.CapsLock.KeyA.KeyS.KeyD.KeyF.KeyG.ShiftLeft.KeyZ.KeyX.KeyC.KeyV.KeyB.ControlLeft.AltLeft.MetaLeft"["split"]('.')),_0x4f8ddc=_0x2d153d=>_0x7ba7aa["has"](_0x2d153d)?'R':'L',_0x1d8140=new _0x142f32(new _0x32de0a(0.3,0x18,0x10),_0x120bcf('#fbfbf3'));_0x1d8140["scale"]["set"](0.7,0.42,1.2),_0x1d8140['position']['y']=0.1,_0x2a5098['add'](_0x1d8140);let _0x51ec3c=new _0x142f32(_0x1d8140["geometry"],_0x285649("#1c1d1a"));_0x51ec3c["scale"]["set"](0.77,0.47,1.27),_0x51ec3c['position']['y']=0.1,_0x2a5098['add'](_0x51ec3c);let _0x73be1e=new _0x142f32(new _0xe1fc28(0.018,0.02,0.16),_0x120bcf("#1c1d1a"));_0x73be1e["position"]["set"](0x0,0.215,0.24),_0x2a5098["add"](_0x73be1e);let _0x3149a8=new _0x142f32(new _0xe1fc28(0.04,0.03,0.09),_0x120bcf('#f2b25c'));_0x3149a8['position']["set"](0x0,0.222,0.16),_0x2a5098['add'](_0x3149a8);let _0x44aa93=_0x34cb15=>{let _0x6a8f1f=new _0x142f32(new _0x32de0a(0.303,0x10,0x8,_0x34cb15?Math['PI']/0x2:0x0,Math['PI']/0x2,0x0,1.5),_0x3149a8["material"]);return _0x6a8f1f['scale']["copy"](_0x1d8140["scale"]),_0x6a8f1f['position']['y']=0.1,_0x6a8f1f["visible"]=!0x1,_0x2a5098["add"](_0x6a8f1f),_0x6a8f1f;},_0x5e1c0e=_0x44aa93(!0x0),_0x6d73b7=_0x44aa93(!0x1),_0x52cd6d=new _0x270b47();_0x52cd6d['position']['set'](0x0,0x0,0.08),_0x8245a5["add"](_0x52cd6d);let _0x21b5cf=(_0x25f04b,_0x577253,_0x1f8ab5=0x1,_0x5f177a=0x1,_0x5e66f0=0x1)=>{let _0x381b32=new _0x142f32(new _0x32de0a(_0x25f04b,0x28,0x1c),_0x577253);return _0x381b32["scale"]["set"](_0x1f8ab5,_0x5f177a,_0x5e66f0),_0x381b32;},_0x1dc943=(_0x33b701,_0x2b0579,_0x72a010,_0x36b019,_0x42662d)=>(_0x2b0579['position']['set'](_0x72a010,_0x36b019,_0x42662d),_0x33b701["add"](_0x2b0579),_0x2b0579),_0x207282=_0x1d84e7=>{let _0x550fee=new _0x115afb(_0x1d84e7["map"](([_0x5aba46,_0x3e00ff])=>new _0x20bd8f(_0x5aba46,_0x3e00ff)))["getPoints"](0x78);return _0x42ae06=>{let _0x267c86=0x0;for(;_0x267c86<_0x550fee["length"]-0x2&&_0x550fee[_0x267c86+0x1]['x']<_0x42ae06;)_0x267c86++;let _0x34f996=_0x550fee[_0x267c86],_0x1a2874=_0x550fee[_0x267c86+0x1],_0x2576a1=_0x3e624c((_0x42ae06-_0x34f996['x'])/Math["max"](0.000001,_0x1a2874['x']-_0x34f996['x']),0x0,0x1);return _0x34f996['y']+(_0x1a2874['y']-_0x34f996['y'])*_0x2576a1;};},_0x233b1a=2.5,_0x105cdd=_0x207282([[0x0,0.86],[0.07,0.9],[0.3,0x1],[0.62,1.03],[0.95,0.93],[1.3,0.75],[1.6,0.58],[1.85,0.47],[2.02,0.41],[_0x233b1a,0.37]]),_0x16471a=_0x207282([[0x0,0.4],[0.07,0.43],[0.3,0.5],[0.6,0.54],[0.95,0.52],[1.3,0.48],[1.6,0.46],[1.9,0.42],[2.02,0.4],[_0x233b1a,0.36]]),_0x989cdf=_0x207282([[0x0,-1.14],[0.07,-1.19],[0.3,-1.32],[0.6,-1.38],[0.95,-1.24],[1.3,-0x1],[1.6,-0.76],[1.9,-0.56],[2.02,-0.5],[_0x233b1a,-0.44]]),_0x396bb1=_0x328c52=>(_0x16471a(_0x328c52)-_0x989cdf(_0x328c52))/0x2,_0x9ae49=_0x49598b=>(_0x16471a(_0x49598b)+_0x989cdf(_0x49598b))/0x2,_0x567095=new _0x270b47();_0x52cd6d['add'](_0x567095);let _0x12f55f=new _0x270b47();_0x567095['add'](_0x12f55f);let _0x2cba03=0x1,_0x2dc2a1=0x1,_0x33c355=-0x1,_0x132397=new _0x142f32(new _0x18ca9d(),new _0x1861ae({'color':0x101010,'side':0x2}));_0x12f55f["add"](_0x132397),_0x4da99e["body"]=_0x132397["material"];function _0x4f4f3b(){_0x33c355!==_0x2cba03+_0x2dc2a1*0x64&&(_0x33c355=_0x2cba03+_0x2dc2a1*0x64,_0x132397["geometry"]["dispose"](),_0x132397["geometry"]=new _0x528dd2((_0x22af04,_0x25b303,_0x323056)=>{let _0x1402bc=_0x25b303*_0x233b1a,_0x1927b1=_0x22af04*Math['PI']*0x2,_0x1b854f=Math["sqrt"](0x1-(0x1-Math["min"](0x1,_0x1402bc/0.12))**0x2),_0x4dee98=(0x1+(_0x2cba03-0x1)*_0x56bdb6(1.15,1.95,_0x1402bc))*(0x1+(_0x2dc2a1-0x1)*_0x56bdb6(0.55,1.4,_0x1402bc)*(0x1-_0x56bdb6(1.6,2.25,_0x1402bc)))*(0x1+0.34*_0x56bdb6(1.72,2.2,_0x1402bc)),_0x310252=0x1+(_0x4dee98/(0x1+0.34*_0x56bdb6(1.72,2.2,_0x1402bc))-0x1)*0.3,_0x567f2f=0x1-0.8*_0x56bdb6(2.17,2.46,_0x1402bc);_0x323056["set"](Math["cos"](_0x1927b1)*_0x105cdd(_0x1402bc)*_0x4dee98*_0x1b854f*_0x567f2f,_0x1402bc,_0x9ae49(_0x1402bc)+0.1*(0x1-_0x567f2f)+Math['sin'](_0x1927b1)*_0x396bb1(_0x1402bc)*_0x310252*_0x1b854f*_0x567f2f);},0x38,0x2c),typeof _smoothBodyRim!=="undefined"&&_smoothBodyRim&&(_smoothBodyRim.geometry=_0x132397["geometry"]));}let _0x1c62fe=_0x1dc943(_0x12f55f,_0x21b5cf(0x1,_0x4da99e["patch"],0.3,0.5,0.16),0x0,1.22,0.4),
  _collarMat=_0x120bcf("#9b6bff"),
  _tagMat=_0x120bcf("#c6ff4d"),
  _moonMat=_0x120bcf("#0d0b14"),
  _collarMedal=new _0x270b47(),
  _collarGroup=(()=>{
    const g=new _0x270b47();
    const pts=[];
    for(let i=0;i<24;i++){
      const a=(i/24)*Math.PI*2;
      pts.push(_0x9bedc7(Math.cos(a)*0.58,1.52-Math.sin(a)*0.08,-0.02+Math.sin(a)*0.56));
    }
    const curve=new _0x5da906(pts,true);
    const band=new _0x142f32(new _0x2b8795(curve,36,0.048,10,true),_collarMat);
    band.renderOrder=4;
    g.add(band);
    _collarMedal.position.set(0,1.32,0.57);
    _collarMedal.rotation.x=0.22;
    const disc=_0x21b5cf(1,_tagMat,0.12,0.12,0.035);
    disc.renderOrder=5;
    _collarMedal.add(disc);
    const crescent=_0x21b5cf(1,_moonMat,0.075,0.08,0.04);
    crescent.position.set(0.028,0.01,0.012);
    crescent.renderOrder=6;
    _collarMedal.add(crescent);
    g.add(_collarMedal);
    g.visible=false;
    _0x12f55f.add(g);
    return g;
  })(),
  _voidState={active:false,accent:"#9b6bff",tagColor:"#c6ff4d",baseOutline:false,character:"cat",privacy:false,glassesBlend:0,tailMouseBlend:0,smX:null,smZ:null,lagX:null,lagZ:null,smClick:0,lastClickAt:-1e9,wasMouseDown:false,voiceLevel:0,voiceSm:0,voiceMouthScale:1.0,voiceHeadBob:true},
  _gpState={active:false,blend:0,wantKb:true,wantMouse:true,lx:0,ly:0,rx:0,ry:0,lt:0,rt:0,a:false,b:false,x:false,y:false,lb:false,rb:false,dUp:false,dDown:false,dLeft:false,dRight:false,start:false,back:false,l3:false,r3:false,smLx:0,smLy:0,smRx:0,smRy:0,smLt:0,smRt:0,recoil:0,prevBtns:0,colors:{body:"#23262f",grip:"#16181f",stick:"#111319",btnA:"#2ecc71",btnB:"#e74c3c",btnX:"#3498db",btnY:"#f1c40f",accent:"#c6ff4d"}},
  _isGChar=()=>_voidState&&(_voidState.character==="ganutria"||_voidState.character==="ganutria-lowpoly"),
  _isLPChar=()=>_voidState&&(_voidState.character==="lowpoly"||_voidState.character==="ganutria-lowpoly"),
  _isLPGChar=()=>_voidState&&_voidState.character==="ganutria-lowpoly",
  _sunglassesGroup=(()=>{
    const g=new _0x270b47();
    g.visible=false;
    const frameMat=_0x120bcf("#181b22");
    const rimMat=_0x120bcf("#464e60");
    const lensMat=_0x120bcf("#050608");
    const glintMat=_0x120bcf("#f0f7ff");
    const makePlate=(w,h,r,d,mat)=>{
      const geom=_0xfd953b(w,h,r,d);
      geom.rotateX(Math.PI/2);
      const m=new _0x142f32(geom,mat);
      m.renderOrder=10;
      return m;
    };
    // Aviator shape: flat/squared top edge + curved teardrop bottom
    const makeAviator=(s,sc,d,mat)=>{
      const sh=new _0x4440f0();
      const ix=-s*0.26*sc; // inner nasal X
      const ox=s*0.29*sc;  // outer temple X
      const ty=0.165*sc;   // flat squared top Y
      const by=-0.225*sc;  // curved bottom Y
      // Start along the flat squared top edge
      sh.moveTo(-s*0.22*sc, ty);
      sh.lineTo(s*0.25*sc, ty);
      // Squared top-outer corner
      sh.quadraticCurveTo(ox, ty, ox, 0.125*sc);
      // Outer straight upper drop into deep curved aviator teardrop bottom
      sh.lineTo(s*0.28*sc, 0.01*sc);
      sh.bezierCurveTo(s*0.27*sc, -0.155*sc, s*0.15*sc, by, s*0.02*sc, by);
      // Curved bottom sweeping up the inner nasal side
      sh.bezierCurveTo(-s*0.14*sc, by, -s*0.25*sc, -0.12*sc, ix, 0.03*sc);
      sh.lineTo(ix, 0.125*sc);
      // Squared top-inner corner
      sh.quadraticCurveTo(ix, ty, -s*0.22*sc, ty);
      const geom=new _0x2841ed(sh,{depth:d,bevelEnabled:false,curveSegments:16});
      const m=new _0x142f32(geom,mat);
      m.renderOrder=10;
      return m;
    };

    // Aviator Double Bridge: continuous top brow bar + lower nose bridge bar overlapping directly into both frames
    const topBrowBar=makePlate(0.56,0.036,0.012,0.054,rimMat);
    topBrowBar.position.set(0,0.148,0.044);
    g.add(topBrowBar);

    const lowerBridge=makePlate(0.36,0.042,0.015,0.054,frameMat);
    lowerBridge.position.set(0,0.058,0.046);
    g.add(lowerBridge);

    for(const s of [-1,1]){
      const sideG=new _0x270b47();
      sideG.position.set(s*0.365,0,0.018);
      sideG.rotation.y=-s*0.24;
      sideG.rotation.z=-s*0.025;

      // Aviator outer metallic rim, dark frame, and deep black teardrop lens
      const outerRim=makeAviator(s,1.06,0.048,rimMat);
      outerRim.position.z=-0.004;
      sideG.add(outerRim);

      const frame=makeAviator(s,1.00,0.052,frameMat);
      sideG.add(frame);

      const lens=makeAviator(s,0.86,0.058,lensMat);
      lens.position.z=0.004;
      lens.renderOrder=11;
      sideG.add(lens);

      // Crisp diagonal reflective sunglass glints on the aviator lens
      const glint1=makePlate(0.044,0.20,0.016,0.064,glintMat);
      glint1.position.set(-0.08,0.00,0.008);
      glint1.rotation.z=-0.52;
      glint1.renderOrder=12;
      sideG.add(glint1);

      const glint2=makePlate(0.020,0.145,0.008,0.064,glintMat);
      glint2.position.set(-0.018,-0.025,0.008);
      glint2.rotation.z=-0.52;
      glint2.renderOrder=12;
      sideG.add(glint2);

      // Connected 3D hinge lug on the outer squared top corner of the frame
      const hinge=makePlate(0.075,0.055,0.015,0.056,rimMat);
      hinge.position.set(s*0.285,0.115,0.022);
      sideG.add(hinge);

      // Continuous 3D curved temple arm (patilla) rooted directly inside the hinge & outer frame so there is ZERO gap
      const armCurve=new _0x5da906([
        _0x9bedc7(s*0.255, 0.115, 0.028),
        _0x9bedc7(s*0.305, 0.115, -0.05),
        _0x9bedc7(s*0.345, 0.108, -0.22),
        _0x9bedc7(s*0.355, 0.085, -0.38),
        _0x9bedc7(s*0.335, 0.030, -0.48)
      ]);
      const temple=new _0x142f32(new _0x2b8795(armCurve,16,0.024,8,false),frameMat);
      temple.renderOrder=10;
      sideG.add(temple);

      g.add(sideG);
    }
    return g;
  })(),
  _gBeanMat=_0x333447("#F2A7B0",2),
  _gBellyMat=_0x120bcf("#E2D0C6"),
  _gFurMat=_0x120bcf("#B4968C"),
  _gPawMat=_0x120bcf("#A4867B"),
  _gHindFeet=[],
  _ganutriaGroup=(()=>{
    const g=new _0x270b47();
    g.visible=false;
    // Two static oval hind feet at the base of Ganutria's body (behind the keyboard) with 5 separated pink paw pads
    for(const s of [-1,1]){
      const fGroup=new _0x270b47();
      fGroup.position.set(s*0.58,0.34,0.48);
      fGroup.rotation.set(-0.08,s*0.08,-s*0.24);
      const fRim=_0x1dc943(fGroup,_0x21b5cf(1,_0x4da99e["line"],0.33,0.39,0.18),0,0,-0.015);
      fRim.renderOrder=2;
      const fCore=_0x1dc943(fGroup,_0x21b5cf(1,_gPawMat,0.295,0.355,0.16),0,0,0);
      fCore.renderOrder=3;
      const mainPad=_0x1dc943(fGroup,_0x21b5cf(1,_gBeanMat,0.095,0.082,0.055),0,-0.080,0.145);
      mainPad.renderOrder=5;
      const angles=[-0.84,-0.28,0.28,0.84];
      for(const a of angles){
        const bx=Math.sin(a)*0.165;
        const by=-0.040+Math.cos(a)*0.168;
        const bean=_0x1dc943(fGroup,_0x21b5cf(1,_gBeanMat,0.030,0.045,0.045),bx,by,0.145);
        bean.rotation.z=-a*0.6;
        bean.renderOrder=5;
      }
      g.add(fGroup);
      _gHindFeet.push({s,group:fGroup});
    }
    _0x52cd6d.add(g);
    return g;
  })(),
  _makeLPMat=(hex,shadeStr=1.0,mapTex=null)=>new _0x177763({
    uniforms:{
      uColor:{value:new _0x5b5420(hex)},
      uShade:{value:shadeStr},
      uMap:{value:mapTex},
      uHasMap:{value:mapTex?1.0:0.0}
    },
    vertexShader:`varying vec3 vN;
      varying vec2 vUv;
      void main(){
        vN=normalize(normalMatrix*normal);
        vUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,
    fragmentShader:`uniform vec3 uColor;
      uniform float uShade;
      uniform sampler2D uMap;
      uniform float uHasMap;
      varying vec3 vN;
      varying vec2 vUv;
      void main(){
        vec3 n=normalize(vN);
        vec3 base=uColor;
        if(uHasMap>0.5){
          vec2 uv2=vec2(fract(vUv.x),clamp(vUv.y,0.002,0.998));
          base=texture2D(uMap,uv2).rgb*uColor;
        }
        float k1=max(dot(n,normalize(vec3(0.32,0.72,0.62))),0.0);
        float k2=max(dot(n,normalize(vec3(-0.58,0.22,0.45))),0.0);
        float under=clamp(-n.y,0.0,1.0);
        float rimSide=1.0-abs(n.z);
        float raw=0.90+0.13*k1+0.05*k2-0.065*under-0.02*rimSide;
        float shade=mix(1.0,raw,uShade);
        vec3 warm=mix(vec3(0.98,0.94,0.90),vec3(1.02,1.01,1.00),clamp((raw-0.78)/0.28,0.0,1.0));
        gl_FragColor=vec4(base*mix(vec3(1.0),warm,uShade)*shade,1.0);
      }`,
    side:2
  }),
  _toFlatLP=(geom)=>{
    const g=geom.index?geom.toNonIndexed():geom;
    g.computeVertexNormals();
    if(!g.attributes.uv){
      const cnt=g.attributes.position.count;
      g.setAttribute("uv",new _0x757fab(new Float32Array(cnt*2),2));
    }
    return g;
  },
  _buildLatheLP=(rings,radialSegs,angleOff=0,capTop=true,capBot=true)=>{
    const pos=[], uvs=[];
    const yMin=rings[0].y-(rings[0].capDrop||0);
    const yMax=rings[rings.length-1].y+(rings[rings.length-1].capLift||0);
    const ySpan=Math.max(1e-4,yMax-yMin);
    const pushTri=(a,b,c,ua,ub,uc)=>{
      pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
      uvs.push(ua[0],ua[1],ub[0],ub[1],uc[0],uc[1]);
    };
    const ringPts=rings.map(rg=>{
      const pts=[];
      const v=(rg.y-yMin)/ySpan;
      for(let s=0;s<radialSegs;s++){
        const ang=(s/radialSegs)*Math.PI*2+angleOff;
        let x=Math.cos(ang)*rg.rx;
        let z=Math.sin(ang)*rg.rz+(rg.zOff||0);
        if(rg.frontFlat && z>0) z*=rg.frontFlat;
        if(rg.backFlat && z<0) z*=rg.backFlat;
        pts.push([x,rg.y,z,v]);
      }
      return pts;
    });
    for(let r=0;r<ringPts.length-1;r++){
      const A=ringPts[r], B=ringPts[r+1];
      for(let s=0;s<radialSegs;s++){
        const sn=(s+1)%radialSegs;
        // Map +Z (ang=PI/2) to u=0.25 matching the smooth Cat's exact canvas UV layout!
        const u0=0.5-(s/radialSegs+angleOff/(Math.PI*2));
        const u1=0.5-((s+1)/radialSegs+angleOff/(Math.PI*2));
        const ua0=[u0,A[s][3]], ua1=[u1,A[sn][3]];
        const ub0=[u0,B[s][3]], ub1=[u1,B[sn][3]];
        const midX=(A[s][0]+A[sn][0]+B[s][0]+B[sn][0])*0.25;
        if(midX>=0){
          pushTri(A[s],B[sn],A[sn],ua0,ub1,ua1);
          pushTri(A[s],B[s],B[sn],ua0,ub0,ub1);
        } else {
          pushTri(A[s],B[s],A[sn],ua0,ub0,ua1);
          pushTri(A[sn],B[s],B[sn],ua1,ub0,ub1);
        }
      }
    }
    if(capBot){
      const B0=ringPts[0];
      const cy=[0,yMin,rings[0].zOff||0];
      for(let s=0;s<radialSegs;s++){
        const u0=0.5-(s/radialSegs+angleOff/(Math.PI*2));
        const u1=0.5-((s+1)/radialSegs+angleOff/(Math.PI*2));
        pushTri(B0[s],B0[(s+1)%radialSegs],cy,[u0,B0[s][3]],[u1,B0[s][3]],[(u0+u1)*0.5,0]);
      }
    }
    if(capTop){
      const T0=ringPts[ringPts.length-1];
      const ty=[0,yMax,rings[rings.length-1].zOff||0];
      for(let s=0;s<radialSegs;s++){
        const u0=0.5-(s/radialSegs+angleOff/(Math.PI*2));
        const u1=0.5-((s+1)/radialSegs+angleOff/(Math.PI*2));
        pushTri(T0[(s+1)%radialSegs],T0[s],ty,[u1,T0[s][3]],[u0,T0[s][3]],[(u0+u1)*0.5,1]);
      }
    }
    const g=new _0x18ca9d();
    g.setAttribute("position",new _0x757fab(new Float32Array(pos),3));
    g.setAttribute("uv",new _0x757fab(new Float32Array(uvs),2));
    g.computeVertexNormals();
    return g;
  },
  _lpMats={
    fur:_makeLPMat("#F1D7B9",1.0),
    head:_makeLPMat("#ffffff",1.0),
    body:_makeLPMat("#ffffff",1.0),
    arm:_makeLPMat("#F1D7B9",1.0),
    pawTop:_makeLPMat("#FAF5E9",0.62),
    belly:_makeLPMat("#FAF5E9",0.58),
    sole:_makeLPMat("#9E8B78",0.72),
    ear:_makeLPMat("#EED2B2",1.0),
    inner:_makeLPMat("#F29CA7",0.30),
    eye:_makeLPMat("#C67B39",0.20),
    eye2:_makeLPMat("#C67B39",0.20),
    pupil:_makeLPMat("#161210",0.10),
    pupil2:_makeLPMat("#161210",0.10),
    whisker:_makeLPMat("#B39A82",0.35),
    shut:_makeLPMat("#7D5C46",0.30),
    blush:_makeLPMat("#F495A6",0.15),
    tail:_makeLPMat("#E8C8A5",1.0),
    bean:_makeLPMat("#F2A7B0",0.22),
    kbBase:_makeLPMat("#DFD1BF",1.0),
    mouseBody:_makeLPMat("#F7F1E5",1.0),
    mouseAccent:_makeLPMat("#C67B39",0.65),
    mouseSeam:_makeLPMat("#8B7B6B",0.55)
  },
  _makeLPBevelBox=(bw,bd,tw,td,h,ch=0.02)=>{
    const ring=(w,d,y,c)=>{
      const hw=w*0.5, hd=d*0.5, cc=Math.min(c,hw*0.42,hd*0.42);
      if(cc<=1e-4) return [[-hw,y,-hd],[hw,y,-hd],[hw,y,hd],[-hw,y,hd]];
      return [
        [-hw+cc,y,-hd],[hw-cc,y,-hd],[hw,y,-hd+cc],[hw,y,hd-cc],
        [hw-cc,y,hd],[-hw+cc,y,hd],[-hw,y,hd-cc],[-hw,y,-hd+cc]
      ];
    };
    const B=ring(bw,bd,0,ch), T=ring(tw,td,h,ch*0.85);
    const n=B.length, pos=[], uvs=[];
    const tri=(a,b,c)=>{ pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]); uvs.push(0.5,0.5,0.5,0.5,0.5,0.5); };
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      tri(B[i],T[j],B[j]);
      tri(B[i],T[i],T[j]);
    }
    const cTop=[0,h,0], cBot=[0,0,0];
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      tri(T[j],T[i],cTop);
      tri(B[i],B[j],cBot);
    }
    const g=new _0x18ca9d();
    g.setAttribute("position",new _0x757fab(new Float32Array(pos),3));
    g.setAttribute("uv",new _0x757fab(new Float32Array(uvs),2));
    g.computeVertexNormals();
    return g;
  },
  _lpKbBase=(()=>{
    const w=15*_0x1c0a90["unit"]+0.24, d=5*_0x1c0a90["unit"]+0.24;
    const geom=_makeLPBevelBox(w,d,w-0.11,d-0.11,0.105,0.12);
    const m=new _0x142f32(geom,_lpMats.kbBase);
    m.position.set(_0x403f83,0,_0x1c0a90["z0"]+2.5*_0x1c0a90["unit"]);
    m.visible=false;
    _0xe464d0.add(m);
    // Pre-build sculpted low-poly frustum keycaps for every key in _0x1dca4a!
    _0x1dca4a.forEach(k=>{
      k.smoothGeom=k.mesh.geometry;
      k.smoothMat=k.mesh.material;
      const kw=k.w||(_0x1c0a90["unit"]-0.03);
      const kd=k.d||(_0x1c0a90["unit"]-0.03);
      const kg=_makeLPBevelBox(kw,kd,Math.max(0.06,kw-0.056),Math.max(0.06,kd-0.056),0.095,0.018);
      kg.translate(0,-0.045,0);
      k.lpGeom=kg;
      k.lpMat=_makeLPMat("#fbfbf3",0.88);
    });
    return m;
  })(),
  _mxMats={
    bodySmooth:_makeLPMat("#2d3138",0.78),
    bodyLP:_makeLPMat("#2d3138",1.05),
    wingSmooth:_makeLPMat("#23272e",0.82),
    wingLP:_makeLPMat("#23272e",1.08),
    darkWell:_makeLPMat("#14171d",0.58),
    metalBright:_makeLPMat("#e4e9f2",0.92),
    metalGroove:_makeLPMat("#586170",0.85),
    led:_makeLPMat("#30f26b",0.14),
    accent:_makeLPMat("#c6ff4d",0.48),
    rimSmooth:_0x285649("#16181e")
  },
  _buildMXMouse=(isLP)=>{
    const g=new _0x270b47();
    g.visible=false;
    const bodyMat=isLP?_mxMats.bodyLP:_mxMats.bodySmooth;
    const wingMat=isLP?_mxMats.wingLP:_mxMats.wingSmooth;

    // 1) Parametric sculpted MX Master 3S ergonomic shell (smooth curved loft vs crisp faceted Low-Poly!)
    const zStops=isLP
      ?[0.00,0.14,0.34,0.54,0.72,0.88,1.00]
      :Array.from({length:17},(_,i)=>i/16);
    const archSegs=isLP?7:16;
    const buildShellGeom=(inflate=1.0)=>{
      const slices=zStops.map(u=>{
        const z=(-0.39+0.78*u)*inflate;
        const env=Math.max(0.015,Math.sin(Math.pow(Math.max(0.001,Math.min(0.999,u)),0.82)*Math.PI));
        const wOuter=(0.215*Math.pow(env,0.62))*inflate;
        // Subtle inward thumb cove on +X mid-front so the side thumb wheel & buttons nestle cleanly
        const cove=Math.exp(-Math.pow((u-0.56)/0.22,2))*0.036;
        const wInner=(0.205*Math.pow(env,0.64)-cove*0.45)*inflate;
        // Classic MX Master high arched ergonomic palm hump peaking around u=0.38 (z=-0.09)
        const hEnv=Math.max(0.01,Math.sin(Math.pow(Math.max(0.001,Math.min(0.999,u)),0.70)*Math.PI));
        const hPeak=(0.246*Math.pow(hEnv,0.68))*inflate;
        const asym=0.022*Math.sin(u*Math.PI)*inflate;
        const pts=[];
        for(let j=0;j<=archSegs;j++){
          const th=(j/archSegs)*Math.PI; // 0 = -X outer pinky edge, PI/2 = top crown, PI = +X inner thumb edge
          const c=-Math.cos(th); // -1 .. +1
          const s=Math.sin(th);  //  0 .. 1 .. 0
          let x=c<0?(c*wOuter):(c*wInner);
          // Concave thumb indentation on mid-upper +X flank
          if(c>0.45 && s>0.25 && s<0.85){
            x-=cove*Math.sin(((s-0.25)/0.60)*Math.PI)*Math.min(1,(c-0.45)/0.45);
          }
          const y=0.010+Math.max(0,hPeak*Math.pow(s,0.82)+asym*c*s);
          pts.push([x,y,z]);
        }
        return pts;
      });
      const pos=[], uvs=[];
      const tri=(a,b,c)=>{
        pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
        uvs.push(0.5,0.5,0.5,0.5,0.5,0.5);
      };
      for(let i=0;i<slices.length-1;i++){
        const A=slices[i], B=slices[i+1];
        for(let j=0;j<archSegs;j++){
          tri(A[j],B[j],B[j+1]);
          tri(A[j],B[j+1],A[j+1]);
        }
        // Flat desk underside closing the slice strip
        tri(A[archSegs],B[archSegs],B[0]);
        tri(A[archSegs],B[0],A[0]);
      }
      // Rear & Front caps
      const rS=slices[0], rC=[0,0.018,-0.39*inflate];
      for(let j=0;j<archSegs;j++) tri(rS[j+1],rS[j],rC);
      const fS=slices[slices.length-1], fC=[0,0.018,0.39*inflate];
      for(let j=0;j<archSegs;j++) tri(fS[j],fS[j+1],fC);
      const geom=new _0x18ca9d();
      geom.setAttribute("position",new _0x757fab(new Float32Array(pos),3));
      geom.setAttribute("uv",new _0x757fab(new Float32Array(uvs),2));
      geom.computeVertexNormals();
      return geom;
    };

    const bodyMesh=new _0x142f32(buildShellGeom(1.0),bodyMat);
    bodyMesh.renderOrder=2;
    g.add(bodyMesh);

    let rimMesh=null;
    if(!isLP){
      rimMesh=new _0x142f32(buildShellGeom(1.045),_mxMats.rimSmooth);
      rimMesh.position.y=-0.004;
      rimMesh.renderOrder=1;
      g.add(rimMesh);
    }

    // 2) Iconic sweeping MX Master ergonomic thumb rest wing flaring smoothly out on +X!
    const wStops=isLP?[0.0,0.22,0.48,0.74,1.0]:Array.from({length:11},(_,i)=>i/10);
    const wingPos=[], wingUvs=[];
    const wTri=(a,b,c)=>{
      wingPos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
      wingUvs.push(0.5,0.5,0.5,0.5,0.5,0.5);
    };
    const wStrips=wStops.map(u=>{
      const z=-0.27+0.44*u; // -0.27 .. +0.17
      const flare=Math.sin(Math.pow(Math.max(0.001,Math.min(0.999,u)),0.78)*Math.PI);
      const innerX=0.145;
      const midX=0.225+0.068*flare;
      const outerX=0.185+0.155*Math.pow(flare,0.85);
      const hIn=0.072+0.022*flare;
      const hMid=0.044+0.012*flare;
      const hOut=0.018+0.008*flare;
      return [
        [innerX,0.010,z],[outerX,0.010,z],
        [outerX,hOut,z],[midX,hMid,z],[innerX,hIn,z]
      ];
    });
    for(let i=0;i<wStrips.length-1;i++){
      const A=wStrips[i], B=wStrips[i+1];
      const n=A.length;
      for(let j=0;j<n;j++){
        const jn=(j+1)%n;
        wTri(A[j],B[j],B[jn]);
        wTri(A[j],B[jn],A[jn]);
      }
    }
    const wingGeom=new _0x18ca9d();
    wingGeom.setAttribute("position",new _0x757fab(new Float32Array(wingPos),3));
    wingGeom.setAttribute("uv",new _0x757fab(new Float32Array(wingUvs),2));
    wingGeom.computeVertexNormals();
    const wingMesh=new _0x142f32(wingGeom,wingMat);
    wingMesh.renderOrder=2;
    g.add(wingMesh);

    // 3) Recessed dark scroll wheel well, front click divider seam, and mode-shift button
    const wellMesh=new _0x142f32(_makeLPBevelBox(0.088,0.148,0.078,0.136,0.020,0.010),_mxMats.darkWell);
    wellMesh.position.set(0,0.168,0.192);
    wellMesh.rotation.x=0.30;
    wellMesh.renderOrder=3;
    g.add(wellMesh);

    const seamMesh=new _0x142f32(_makeLPBevelBox(0.015,0.155,0.010,0.148,0.018,0.003),_mxMats.darkWell);
    seamMesh.position.set(0,0.125,0.304);
    seamMesh.rotation.x=0.46;
    seamMesh.renderOrder=3;
    g.add(seamMesh);

    // Small rectangular MagSpeed mode-shift button right behind the top scroll wheel
    const modeBtn=new _0x142f32(_makeLPBevelBox(0.032,0.052,0.024,0.044,0.018,0.006),_mxMats.darkWell);
    modeBtn.position.set(0,0.212,0.070);
    modeBtn.rotation.x=0.14;
    modeBtn.renderOrder=3;
    g.add(modeBtn);

    // 4) Clean Metallic Top Scroll Wheel (spins live on scroll!)
    const wheelTop=new _0x270b47();
    wheelTop.position.set(0,0.190,0.196);
    const wSegs=isLP?8:16;
    const whCoreG=_buildLatheLP([
      {y:-0.023,rx:0.045,rz:0.045},
      {y: 0.023,rx:0.045,rz:0.045}
    ],wSegs,0,true,true);
    whCoreG.rotateZ(Math.PI/2);
    const whCore=new _0x142f32(whCoreG,_mxMats.metalBright);
    whCore.renderOrder=4;
    wheelTop.add(whCore);
    const whHubG=_buildLatheLP([
      {y:-0.025,rx:0.030,rz:0.030},
      {y: 0.025,rx:0.030,rz:0.030}
    ],wSegs,0,true,true);
    whHubG.rotateZ(Math.PI/2);
    const whHub=new _0x142f32(whHubG,_mxMats.metalGroove);
    whHub.renderOrder=4;
    wheelTop.add(whHub);
    g.add(wheelTop);

    // 5) Sculpted Left (+X) & Right (-X) interactive click highlight paddles
    const makeClickBtn=(side)=>{
      const bg=_makeLPBevelBox(0.118,0.225,0.092,0.198,0.020,0.016);
      const bm=new _0x142f32(bg,_mxMats.accent);
      bm.position.set(side*0.080,0.148,0.238);
      bm.rotation.set(0.38,side*0.05,-side*0.20);
      bm.visible=false;
      bm.renderOrder=4;
      g.add(bm);
      return bm;
    };
    const btnL=makeClickBtn( 1);
    const btnR=makeClickBtn(-1);

    _0x2a5098.add(g);
    return {group:g,rimMesh,wheelTop,btnL,btnR};
  },
  _mxSmooth=_buildMXMouse(false),
  _mxLP=_buildMXMouse(true),
  _lpMouseGroup=_mxLP.group,
  _lpMouseWheel=_mxLP.wheelTop,
  _lpMouseBtnL=_mxLP.btnL,
  _lpMouseBtnR=_mxLP.btnR,
  _gpMats={
    body:_makeLPMat("#23262f",0.42),
    grip:_makeLPMat("#16181f",0.45),
    stick:_makeLPMat("#111319",0.50),
    btnA:_makeLPMat("#2ecc71",0.35),
    btnB:_makeLPMat("#e74c3c",0.35),
    btnX:_makeLPMat("#3498db",0.35),
    btnY:_makeLPMat("#f1c40f",0.35),
    btnLB:_makeLPMat("#16181f",0.45),
    btnRB:_makeLPMat("#16181f",0.45),
    btnLT:_makeLPMat("#16181f",0.45),
    btnRT:_makeLPMat("#16181f",0.45),
    dpad:_makeLPMat("#111319",0.45),
    guide:_makeLPMat("#c6ff4d",0.18),
    micro:_makeLPMat("#16181f",0.35)
  },
  _gpParts={},
  _gpTmp=_0x9bedc7(0,0,0),
  _gpGroup=(()=>{
    const g=new _0x270b47();
    g.visible=false;
    g.rotation.order="YXZ";
    g.position.set(0,0.42,1.18);
    g.rotation.set(-1.62,Math.PI,0);

    // Iconic ergonomic Xbox controller silhouette (rounded shoulders, curved top bridge, angled handles!)
    const mkShellShape=(sc=1)=>{
      const s=new _0x4440f0();
      s.moveTo(-0.36*sc, 0.42*sc);
      s.quadraticCurveTo(0, 0.46*sc, 0.36*sc, 0.42*sc);
      s.bezierCurveTo(0.62*sc, 0.40*sc, 0.78*sc, 0.22*sc, 0.80*sc, -0.04*sc);
      s.bezierCurveTo(0.83*sc, -0.28*sc, 0.78*sc, -0.50*sc, 0.62*sc, -0.56*sc);
      s.bezierCurveTo(0.47*sc, -0.60*sc, 0.38*sc, -0.44*sc, 0.30*sc, -0.26*sc);
      s.quadraticCurveTo(0.24*sc, -0.18*sc, 0.14*sc, -0.18*sc);
      s.lineTo(-0.14*sc, -0.18*sc);
      s.quadraticCurveTo(-0.24*sc, -0.18*sc, -0.30*sc, -0.26*sc);
      s.bezierCurveTo(-0.38*sc, -0.44*sc, -0.47*sc, -0.60*sc, -0.62*sc, -0.56*sc);
      s.bezierCurveTo(-0.78*sc, -0.50*sc, -0.83*sc, -0.28*sc, -0.80*sc, -0.04*sc);
      s.bezierCurveTo(-0.78*sc, 0.22*sc, -0.62*sc, 0.40*sc, -0.36*sc, 0.42*sc);
      return s;
    };

    const bodyGeomSmooth=_toFlatLP(new _0x2841ed(mkShellShape(1),{depth:0.15,bevelEnabled:true,bevelThickness:0.036,bevelSize:0.032,bevelSegments:3,curveSegments:14}));
    const bodyGeomLP=_toFlatLP(new _0x2841ed(mkShellShape(1),{depth:0.15,bevelEnabled:true,bevelThickness:0.036,bevelSize:0.032,bevelSegments:1,curveSegments:4}));
    bodyGeomSmooth.translate(0,0,-0.075);
    bodyGeomLP.translate(0,0,-0.075);
    const bodyMesh=new _0x142f32(bodyGeomSmooth,_gpMats.body);
    bodyMesh.renderOrder=2;
    g.add(bodyMesh);
    _gpParts.bodyMesh=bodyMesh;
    _gpParts.bodyGeomSmooth=bodyGeomSmooth;
    _gpParts.bodyGeomLP=bodyGeomLP;

    // Cohesive 2D cartoon outline rim (shown in 2D Chibi modes, hidden in Low-Poly modes!)
    const rimGeom=new _0x2841ed(mkShellShape(1.042),{depth:0.14,bevelEnabled:true,bevelThickness:0.038,bevelSize:0.038,bevelSegments:2,curveSegments:12});
    rimGeom.translate(0,0,-0.105);
    const rimMesh=new _0x142f32(rimGeom,_0x4da99e["line"]);
    rimMesh.renderOrder=1;
    g.add(rimMesh);
    _gpParts.rimMesh=rimMesh;

    // Side ergonomic grip panels on left & right handles
    for(const side of [-1,1]){
      const gs=new _0x4440f0();
      gs.moveTo(side*0.44,-0.08);
      gs.quadraticCurveTo(side*0.72,-0.06,side*0.74,-0.28);
      gs.quadraticCurveTo(side*0.72,-0.48,side*0.56,-0.49);
      gs.quadraticCurveTo(side*0.44,-0.44,side*0.40,-0.22);
      gs.closePath();
      const gg=_toFlatLP(new _0x2841ed(gs,{depth:0.03,bevelEnabled:false,curveSegments:8}));
      const gm=new _0x142f32(gg,_gpMats.grip);
      gm.position.z=0.095;
      gm.renderOrder=3;
      g.add(gm);
    }

    // LB / RB Shoulder Bumpers & LT / RT Triggers along the top shoulders
    const mkShoulder=(side,mat,w,h,d,y,z)=>{
      const bg=_makeLPBevelBox(w,d,w*0.88,d*0.88,h,0.025);
      bg.rotateX(Math.PI/2);
      const bm=new _0x142f32(bg,mat);
      bm.position.set(side*0.46,y,z);
      bm.rotation.z=-side*0.14;
      bm.renderOrder=2;
      g.add(bm);
      return bm;
    };
    _gpParts.lb=mkShoulder(-1,_gpMats.btnLB,0.34,0.11,0.09,0.44,0.03);
    _gpParts.rb=mkShoulder( 1,_gpMats.btnRB,0.34,0.11,0.09,0.44,0.03);
    _gpParts.lt=mkShoulder(-1,_gpMats.btnLT,0.24,0.12,0.10,0.47,-0.07);
    _gpParts.rt=mkShoulder( 1,_gpMats.btnRT,0.24,0.12,0.10,0.47,-0.07);

    // Analog Thumbsticks (iconic Xbox offset layout: Left Stick upper-left, Right Stick lower-right!)
    const mkStick=(px,py)=>{
      const baseRing=_buildLatheLP([
        {y:0,rx:0.155,rz:0.155},{y:0.028,rx:0.145,rz:0.145}
      ],10,0,true,true);
      baseRing.rotateX(Math.PI/2);
      const well=new _0x142f32(baseRing,_gpMats.grip);
      well.position.set(px,py,0.098);
      well.renderOrder=3;
      g.add(well);

      const piv=new _0x270b47();
      piv.position.set(px,py,0.115);
      const stalkG=_buildLatheLP([
        {y:0,rx:0.056,rz:0.056},{y:0.085,rx:0.050,rz:0.050}
      ],8,0,true,true);
      stalkG.rotateX(Math.PI/2);
      const stalk=new _0x142f32(stalkG,_gpMats.stick);
      stalk.renderOrder=4;
      piv.add(stalk);

      const capG=_buildLatheLP([
        {y:0.075,rx:0.118,rz:0.118},{y:0.115,rx:0.132,rz:0.132},{y:0.128,rx:0.092,rz:0.092}
      ],10,0,true,true);
      capG.rotateX(Math.PI/2);
      const cap=new _0x142f32(capG,_gpMats.stick);
      cap.renderOrder=5;
      piv.add(cap);
      const capTop=new _0x270b47();
      capTop.position.set(0,0,0.145);
      piv.add(capTop);
      g.add(piv);
      return {piv,capTop};
    };
    const _sL=mkStick(-0.42, 0.14);
    const _sR=mkStick( 0.24,-0.07);
    _gpParts.stickL=_sL.piv;
    _gpParts.ancStickL=_sL.capTop;
    _gpParts.stickR=_sR.piv;
    _gpParts.ancStickR=_sR.capTop;

    const mkAnc=(ax,ay,az)=>{ const a=new _0x270b47(); a.position.set(ax,ay,az); g.add(a); return a; };
    _gpParts.ancDpad=mkAnc(-0.22,-0.08,0.165);
    _gpParts.ancFace=mkAnc( 0.45, 0.14,0.165);
    _gpParts.ancBtnA=mkAnc( 0.45, 0.025,0.155);
    _gpParts.ancBtnB=mkAnc( 0.565,0.14,0.155);
    _gpParts.ancBtnX=mkAnc( 0.335,0.14,0.155);
    _gpParts.ancBtnY=mkAnc( 0.45, 0.255,0.155);
    _gpParts.ancLB=mkAnc(-0.46,0.34,0.13);
    _gpParts.ancRB=mkAnc( 0.46,0.34,0.13);

    // Iconic 8-way Xbox D-Pad (lower-left)
    const dpadPiv=new _0x270b47();
    dpadPiv.position.set(-0.22,-0.08,0.118);
    const dpH=_makeLPBevelBox(0.24,0.082,0.22,0.068,0.042,0.012);
    dpH.rotateX(Math.PI/2);
    const dpV=_makeLPBevelBox(0.082,0.24,0.068,0.22,0.042,0.012);
    dpV.rotateX(Math.PI/2);
    const dpM1=new _0x142f32(dpH,_gpMats.dpad);
    const dpM2=new _0x142f32(dpV,_gpMats.dpad);
    dpM1.renderOrder=4; dpM2.renderOrder=4;
    dpadPiv.add(dpM1,dpM2);
    g.add(dpadPiv);
    _gpParts.dpad=dpadPiv;

    // 4 Iconic Colored Face Buttons A, B, X, Y (upper-right diamond!)
    const mkFaceBtn=(ox,oy,mat)=>{
      const bg=_buildLatheLP([
        {y:0,rx:0.062,rz:0.062},{y:0.046,rx:0.056,rz:0.056,capLift:0.008}
      ],10,0,true,true);
      bg.rotateX(Math.PI/2);
      const bm=new _0x142f32(bg,mat);
      bm.position.set(0.45+ox,0.14+oy,0.105);
      bm.renderOrder=5;
      g.add(bm);
      return bm;
    };
    _gpParts.btnY=mkFaceBtn( 0.00, 0.115,_gpMats.btnY);
    _gpParts.btnB=mkFaceBtn( 0.115, 0.00,_gpMats.btnB);
    _gpParts.btnA=mkFaceBtn( 0.00,-0.115,_gpMats.btnA);
    _gpParts.btnX=mkFaceBtn(-0.115, 0.00,_gpMats.btnX);

    // Glowing Xbox Guide Button (top-center) + View / Menu micro-buttons
    const guideG=_buildLatheLP([
      {y:0,rx:0.088,rz:0.088},{y:0.026,rx:0.082,rz:0.082,capLift:0.006}
    ],12,0,true,true);
    guideG.rotateX(Math.PI/2);
    const guideMesh=new _0x142f32(guideG,_gpMats.guide);
    guideMesh.position.set(0,0.26,0.108);
    guideMesh.renderOrder=5;
    g.add(guideMesh);
    _gpParts.guide=guideMesh;

    for(const [mx,key] of [[-0.145,'back'],[0.145,'start']]){
      const mg=_buildLatheLP([{y:0,rx:0.036,rz:0.036},{y:0.026,rx:0.032,rz:0.032}],8,0,true,true);
      mg.rotateX(Math.PI/2);
      const mm=new _0x142f32(mg,_gpMats.micro);
      mm.position.set(mx,0.12,0.105);
      mm.renderOrder=4;
      g.add(mm);
      _gpParts[key]=mm;
    }

    _0x8245a5.add(g);
    return g;
  })(),
  _makeLPPawGroup=(sx=1,sy=1,sz=1)=>{
    const g=new _0x270b47();
    // Chunky chibi faceted mitten upper cushion
    const topGeom=_buildLatheLP([
      {y:-0.010,rx:0.222*sx,rz:0.248*sz,zOff:0.02*sz,frontFlat:0.94},
      {y:0.080*sy,rx:0.232*sx,rz:0.258*sz,zOff:0.025*sz,frontFlat:0.92},
      {y:0.175*sy,rx:0.145*sx,rz:0.165*sz,zOff:0.01*sz,capLift:0.02*sy}
    ],6,Math.PI/6,true,false);
    const topMesh=new _0x142f32(topGeom,_lpMats.pawTop);
    topMesh.renderOrder=3;
    g.add(topMesh);
    // Crisp warm underside sole bevel
    const soleGeom=_buildLatheLP([
      {y:-0.056*sy,rx:0.150*sx,rz:0.178*sz,zOff:0.02*sz,capDrop:0.004},
      {y:-0.008,rx:0.224*sx,rz:0.250*sz,zOff:0.02*sz,frontFlat:0.94}
    ],6,Math.PI/6,false,true);
    const soleMesh=new _0x142f32(soleGeom,_lpMats.sole);
    soleMesh.renderOrder=3;
    g.add(soleMesh);
    return g;
  },
  _lpBellyMesh=null,
  _lpBodyGroup=(()=>{
    const g=new _0x270b47();
    g.visible=false;
    // Shorter, plumper, cuter chibi pear-shaped low-poly torso mapped with the full Cat body canvas texture!
    const torsoGeom=_buildLatheLP([
      {y:0.06,rx:0.60,rz:0.50,zOff:0.02,capDrop:0.01},
      {y:0.36,rx:0.94,rz:0.74,zOff:0.04,frontFlat:0.92},
      {y:0.82,rx:0.88,rz:0.70,zOff:0.05,frontFlat:0.90},
      {y:1.28,rx:0.75,rz:0.62,zOff:0.05,frontFlat:0.90},
      {y:1.66,rx:0.58,rz:0.50,zOff:0.04,frontFlat:0.92},
      {y:1.88,rx:0.42,rz:0.38,zOff:0.03,capLift:0.02}
    ],10,0,true,true);
    const torsoMesh=new _0x142f32(torsoGeom,_lpMats.body);
    torsoMesh.renderOrder=1;
    g.add(torsoMesh);

    // Crisp faceted ivory hourglass/pear belly shell (used on lowpoly-peach for exact razor-sharp reference look!)
    const bRows=[
      {y:0.20,hw:0.46,cz:0.66,sz:0.55},
      {y:0.46,hw:0.60,cz:0.75,sz:0.62},
      {y:0.86,hw:0.50,cz:0.71,sz:0.59},
      {y:1.20,hw:0.38,cz:0.64,sz:0.55},
      {y:1.54,hw:0.42,cz:0.56,sz:0.48},
      {y:1.74,hw:0.28,cz:0.48,sz:0.42}
    ];
    const bPos=[], bUvs=[];
    const bTri=(a,b,c)=>{
      bPos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
      bUvs.push(0.5,0.5,0.5,0.5,0.5,0.5);
    };
    const bGrid=bRows.map(r=>[
      [-r.hw,r.y,r.sz],
      [-r.hw*0.42,r.y,r.cz],
      [ r.hw*0.42,r.y,r.cz],
      [ r.hw,r.y,r.sz]
    ]);
    for(let r=0;r<bGrid.length-1;r++){
      for(let c=0;c<3;c++){
        const bl=bGrid[r][c], br=bGrid[r][c+1], tl=bGrid[r+1][c], tr=bGrid[r+1][c+1];
        if(c===0){
          bTri(bl,br,tl); bTri(br,tr,tl);
        } else if(c===2){
          bTri(bl,br,tr); bTri(bl,tr,tl);
        } else {
          bTri(bl,br,tr); bTri(bl,tr,tl);
        }
      }
    }
    const bellyGeom=new _0x18ca9d();
    bellyGeom.setAttribute("position",new _0x757fab(new Float32Array(bPos),3));
    bellyGeom.setAttribute("uv",new _0x757fab(new Float32Array(bUvs),2));
    bellyGeom.computeVertexNormals();
    _lpBellyMesh=new _0x142f32(bellyGeom,_lpMats.belly);
    _lpBellyMesh.renderOrder=2;
    g.add(_lpBellyMesh);

    _0x12f55f.add(g);
    return g;
  })(),
  _lpHindFeet=[],
  _lpHindFeetGroup=(()=>{
    const g=new _0x270b47();
    g.visible=false;
    for(const s of [-1,1]){
      const fGroup=_makeLPPawGroup(1.16,0.94,1.12);
      fGroup.position.set(s*0.52,0.13,0.44);
      fGroup.rotation.set(0.05,s*0.16,0);
      g.add(fGroup);
      _lpHindFeet.push({s,group:fGroup});
    }
    _0x52cd6d.add(g);
    return g;
  })(),
  _lpgHindFeet=[],
  _lpgHindFeetGroup=(()=>{
    const g=new _0x270b47();
    g.visible=false;
    const makeGem=(rx,ry,rz,segs,mat)=>{
      const gm=_buildLatheLP([
        {y:-ry*0.72,rx:rx*0.64,rz:rz*0.64,capDrop:ry*0.28},
        {y:0,rx:rx,rz:rz},
        {y:ry*0.72,rx:rx*0.64,rz:rz*0.64,capLift:ry*0.28}
      ],segs,0,true,true);
      const m=new _0x142f32(gm,mat);
      m.renderOrder=5;
      return m;
    };
    for(const s of [-1,1]){
      const fGroup=new _0x270b47();
      fGroup.position.set(s*0.58,0.32,0.58);
      fGroup.rotation.set(-0.08,s*0.08,-s*0.24);
      // Chunky 8-sided faceted otter hind paw facing forward
      const pawGeom=_buildLatheLP([
        {y:-0.34,rx:0.17,rz:0.10,capDrop:0.04},
        {y:-0.16,rx:0.295,rz:0.16,frontFlat:0.92},
        {y: 0.14,rx:0.285,rz:0.16,frontFlat:0.92},
        {y: 0.34,rx:0.16,rz:0.10,capLift:0.04}
      ],8,Math.PI/8,true,true);
      const pawMesh=new _0x142f32(pawGeom,_lpMats.pawTop);
      pawMesh.renderOrder=3;
      fGroup.add(pawMesh);
      // 5 faceted low-poly pink toe beans (1 main palm cushion + 4 fanned toes!)
      const mainPad=makeGem(0.098,0.084,0.046,6,_lpMats.bean);
      mainPad.position.set(0,-0.078,0.150);
      fGroup.add(mainPad);
      const angles=[-0.84,-0.28,0.28,0.84];
      for(const a of angles){
        const bx=Math.sin(a)*0.162;
        const by=-0.036+Math.cos(a)*0.166;
        const bean=makeGem(0.034,0.049,0.040,6,_lpMats.bean);
        bean.position.set(bx,by,0.150);
        bean.rotation.z=-a*0.6;
        fGroup.add(bean);
      }
      g.add(fGroup);
      _lpgHindFeet.push({s,group:fGroup});
    }
    _0x52cd6d.add(g);
    return g;
  })(),
  _makeLPTubeMesh=(rings,sides,mat,capEnd=false)=>{
    const triCount=(rings-1)*sides*2+(capEnd?sides:0);
    const geom=new _0x18ca9d();
    geom.setAttribute("position",new _0x757fab(new Float32Array(triCount*9),3));
    geom.setAttribute("normal",new _0x757fab(new Float32Array(triCount*9),3));
    const uvs=new Float32Array(triCount*6);
    let ui=0;
    for(let r=0;r<rings-1;r++){
      const v0=1-r/(rings-1), v1=1-(r+1)/(rings-1);
      for(let s=0;s<sides;s++){
        const u0=0.25-0.22*Math.cos((s/sides)*Math.PI*2);
        const u1=0.25-0.22*Math.cos(((s+1)/sides)*Math.PI*2);
        uvs[ui++]=u0; uvs[ui++]=v0; uvs[ui++]=u1; uvs[ui++]=v0; uvs[ui++]=u1; uvs[ui++]=v1;
        uvs[ui++]=u0; uvs[ui++]=v0; uvs[ui++]=u1; uvs[ui++]=v1; uvs[ui++]=u0; uvs[ui++]=v1;
      }
    }
    while(ui<uvs.length){ uvs[ui++]=0.25; uvs[ui++]=0.0; }
    geom.setAttribute("uv",new _0x757fab(uvs,2));
    const mesh=new _0x142f32(geom,mat);
    mesh.frustumCulled=false;
    mesh.renderOrder=2;
    return mesh;
  },
  _lpV0=_0x9bedc7(0,0,0),_lpV1=_0x9bedc7(0,0,0),_lpV2=_0x9bedc7(0,0,0),_lpV3=_0x9bedc7(0,0,0),
  _lpE1=_0x9bedc7(0,0,0),_lpE2=_0x9bedc7(0,0,0),_lpFN=_0x9bedc7(0,0,0),
  _updateLPTubeFlat=(mesh,curve,rings,sides,rFn,upVec,capEnd=false)=>{
    const pos=mesh.geometry.attributes.position.array;
    const nrm=mesh.geometry.attributes.normal.array;
    const ringPts=[];
    for(let r=0;r<rings;r++){
      const t=r/(rings-1);
      curve.getPoint(t,_lpV0);
      curve.getTangent(t,_lpV1);
      const rad=rFn(t);
      _lpV2.copy(upVec).addScaledVector(_lpV1,-upVec.dot(_lpV1));
      if(_lpV2.lengthSq()<1e-5) _lpV2.set(0,1,0);
      _lpV2.normalize();
      _lpV3.crossVectors(_lpV1,_lpV2).normalize();
      const pts=[];
      for(let s=0;s<sides;s++){
        const a=(s/sides)*Math.PI*2+Math.PI/sides;
        const ca=Math.cos(a)*rad, sa=Math.sin(a)*rad;
        pts.push([
          _lpV0.x+_lpV2.x*ca+_lpV3.x*sa,
          _lpV0.y+_lpV2.y*ca+_lpV3.y*sa,
          _lpV0.z+_lpV2.z*ca+_lpV3.z*sa
        ]);
      }
      ringPts.push(pts);
    }
    let pi=0;
    const writeTri=(a,b,c)=>{
      pos[pi]=a[0]; pos[pi+1]=a[1]; pos[pi+2]=a[2];
      pos[pi+3]=b[0]; pos[pi+4]=b[1]; pos[pi+5]=b[2];
      pos[pi+6]=c[0]; pos[pi+7]=c[1]; pos[pi+8]=c[2];
      _lpE1.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
      _lpE2.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]);
      _lpFN.crossVectors(_lpE1,_lpE2).normalize();
      for(let k=0;k<3;k++){
        nrm[pi+k*3]=_lpFN.x; nrm[pi+k*3+1]=_lpFN.y; nrm[pi+k*3+2]=_lpFN.z;
      }
      pi+=9;
    };
    for(let r=0;r<rings-1;r++){
      const A=ringPts[r], B=ringPts[r+1];
      for(let s=0;s<sides;s++){
        const sn=(s+1)%sides;
        writeTri(A[s],A[sn],B[sn]);
        writeTri(A[s],B[sn],B[s]);
      }
    }
    if(capEnd){
      curve.getPoint(1,_lpV0);
      curve.getTangent(1,_lpV1);
      const tip=[_lpV0.x+_lpV1.x*0.04,_lpV0.y+_lpV1.y*0.04,_lpV0.z+_lpV1.z*0.04];
      const L=ringPts[rings-1];
      for(let s=0;s<sides;s++) writeTri(L[s],L[(s+1)%sides],tip);
    }
    mesh.geometry.attributes.position.needsUpdate=true;
    mesh.geometry.attributes.normal.needsUpdate=true;
    mesh.geometry.computeBoundingSphere();
  },
  _lpTailMesh=(()=>{
    const m=_makeLPTubeMesh(8,5,_lpMats.tail,true);
    m.visible=false;
    _0x52cd6d.add(m);
    return m;
  })(),
  _lpArms={},
  _lpPaws={},
  _lpEars=[],
  _lpgEars=[],
  _lpNose=null,
  _lpEyes=[],
  _lpHeadGroup=null,
  _smoothHeadMesh=null,
  _smoothHeadRim=null,
  _smoothNoseGroup=null,
  _smoothEarRims=[],
  _make2DRimMat=(thick=0.044,flipN=1.0)=>new _0x177763({
    uniforms:{
      uColor:{value:new _0x5b5420("#8B7B6B")},
      uThick:{value:thick},
      uFlip:{value:flipN}
    },
    vertexShader:`uniform float uThick;
      uniform float uFlip;
      void main(){
        vec4 mvPos=modelViewMatrix*vec4(position,1.0);
        vec3 mvN=normalize(normalMatrix*normal)*uFlip;
        mvPos.xyz+=mvN*uThick;
        gl_Position=projectionMatrix*mvPos;
      }`,
    fragmentShader:`uniform vec3 uColor;
      void main(){ gl_FragColor=vec4(uColor,1.0); }`,
    side:flipN>0.0?1:0
  }),
  _smoothRimMatHead=_make2DRimMat(0.042,1.0),
  _smoothRimMatBody=_make2DRimMat(0.042,-1.0),
  _smoothRimMatEar=_make2DRimMat(0.040,1.0),
  _smoothBodyRim=(()=>{
    const m=new _0x142f32(_0x132397.geometry,_smoothRimMatBody);
    m.renderOrder=0;
    _0x12f55f.add(m);
    return m;
  })(),
  _syncLPCoat=(c)=>{
    if(!c || !_lpMats) return;
    const pat=c.pattern||"";
    const isG=_isGChar()||pat.includes("ganutria");
    const isCosmic=(c.id==="void"||c.id==="ganutria-cosmic"||pat.includes("cosmic"));
    const isPeach=(c.id==="lowpoly-peach"&&!isG);
    const furCol=c.fur||"#F1D7B9";
    const patchCol=c.patch||"#FAF5E9";

    // Bind live head & body procedural canvas textures directly onto the Low-Poly flat-shaded head & torso!
    _lpMats.head.uniforms.uMap.value=_0x11ef41["t"];
    _lpMats.head.uniforms.uHasMap.value=1.0;
    _lpMats.head.uniforms.uColor.value.set("#ffffff");

    _lpMats.body.uniforms.uMap.value=_0x3f8911["t"];
    _lpMats.body.uniforms.uHasMap.value=1.0;
    _lpMats.body.uniforms.uColor.value.set("#ffffff");

    // Show crisp sculptural ivory belly shell on lowpoly-peach Cat; for Ganutria & patterned coats show their live canvas texture!
    if(_lpBellyMesh) _lpBellyMesh.visible=isPeach;

    // Arms & paws: animated cosmic stars when Cosmic, solid otter-brown paws on Ganutria, crisp white mittens on peach/bicolor/tuxedo/ragdoll, or matching coat fur!
    if(isCosmic){
      _lpMats.arm.uniforms.uMap.value=_pawTex["t"];
      _lpMats.arm.uniforms.uHasMap.value=1.0;
      _lpMats.arm.uniforms.uColor.value.set("#ffffff");
      _lpMats.pawTop.uniforms.uMap.value=_pawTex["t"];
      _lpMats.pawTop.uniforms.uHasMap.value=1.0;
      _lpMats.pawTop.uniforms.uColor.value.set("#ffffff");
      _lpMats.sole.uniforms.uColor.value.set("#0b0816");
    } else if(isG){
      _lpMats.arm.uniforms.uHasMap.value=0.0;
      _lpMats.arm.uniforms.uColor.value.set(furCol);
      _lpMats.pawTop.uniforms.uHasMap.value=0.0;
      const gPawHex=c.stripe||furCol;
      _lpMats.pawTop.uniforms.uColor.value.set(gPawHex);
      const sc=new _0x5b5420(gPawHex).multiplyScalar(0.68);
      _lpMats.sole.uniforms.uColor.value.copy(sc);
    } else {
      _lpMats.arm.uniforms.uHasMap.value=0.0;
      _lpMats.arm.uniforms.uColor.value.set(c.legTop||furCol);
      _lpMats.pawTop.uniforms.uHasMap.value=0.0;
      const hasWhiteMittens=isPeach||pat.includes("bicolor")||pat.includes("tuxedo")||pat.includes("ragdoll")||pat.includes("soft-cream")||pat.includes("chinchilla");
      const pawHex=hasWhiteMittens?patchCol:(c.leg||furCol);
      _lpMats.pawTop.uniforms.uColor.value.set(pawHex);
      if(c.sole){
        _lpMats.sole.uniforms.uColor.value.set(c.sole);
      } else {
        const sc=new _0x5b5420(pawHex).multiplyScalar(0.64);
        _lpMats.sole.uniforms.uColor.value.copy(sc);
      }
    }

    _lpMats.fur.uniforms.uColor.value.set(furCol);
    _lpMats.belly.uniforms.uColor.value.set(patchCol);
    _lpMats.ear.uniforms.uColor.value.set(c.ear||furCol);
    _lpMats.inner.uniforms.uColor.value.set(c.inner||"#F29CA7");
    if(_lpMats.bean) _lpMats.bean.uniforms.uColor.value.set(c.bean||"#F2A7B0");

    // Full eye & heterochromia sync (respects custom eye override for MirrorCat Cosmic + eye/eye2 + pupil/pupil2!)
    const eye1Hex=(c.id==="void"&&_0x4da99e["eye"])?("#"+_0x4da99e["eye"].color.getHexString()):(c.eye||"#C67B39");
    const eye2Hex=(c.id==="void"&&_0x4da99e["eye2"])?("#"+_0x4da99e["eye2"].color.getHexString()):(c.eye2||eye1Hex);
    _lpMats.eye.uniforms.uColor.value.set(eye1Hex);
    _lpMats.eye2.uniforms.uColor.value.set(eye2Hex);
    _lpMats.pupil.uniforms.uColor.value.set(c.pupil||"#161210");
    _lpMats.pupil2.uniforms.uColor.value.set(c.pupil2||c.pupil||"#161210");

    _lpMats.whisker.uniforms.uColor.value.set(isG?(c.whiskerOut||c.whisker||"#8C7066"):(isPeach?"#B39A82":(c.whisker||"#B39A82")));
    _lpMats.shut.uniforms.uColor.value.set(c.shut||c.line||"#7D5C46");
    _lpMats.tail.uniforms.uColor.value.set(c.tail||c.stripe||furCol);
    // Sync cohesive 2D chibi contour outline color across head, body, and ears
    if(_0x4da99e["line"]){
      _smoothRimMatHead.uniforms.uColor.value.copy(_0x4da99e["line"].color);
      _smoothRimMatBody.uniforms.uColor.value.copy(_0x4da99e["line"].color);
      _smoothRimMatEar.uniforms.uColor.value.copy(_0x4da99e["line"].color);
    }
  },_0xf20c22=[-0x1,0x1]["map"](_0x31bf91=>{let _0x4c1776=new _0x270b47();_0x4c1776["position"]["set"](_0x31bf91*0.6,0.1,0.25),_0x52cd6d["add"](_0x4c1776);let _0x4936c7=_0x1dc943(_0x4c1776,_0x21b5cf(0x1,_0x4da99e["line"],0.216,0.118,0.325),0x0,-0.012,0.022),_0x2251b3=_0x1dc943(_0x4c1776,_0x21b5cf(0x1,_0x4da99e["patch"],0.2,0.11,0.31),0x0,0x0,0x0);return _0x2251b3["renderOrder"]=0x1,_0x4936c7["renderOrder"]=0x0,_0x4c1776;}),_0x3b417=[0.86,0.66,0.7];_0x567095["matrixAutoUpdate"]=!0x1;let _0x3237ef=new _0x270b47();_0x3237ef["matrixAutoUpdate"]=!0x1,_0x567095["add"](_0x3237ef);let _0x352e95=new _0x270b47();_0x352e95['position']["set"](0x0,2.3,0.1),_0x3237ef["add"](_0x352e95);let _0x407c6c=()=>{let _0x1437aa=document["createElement"]("canvas");return _0x1437aa["width"]=_0x1437aa["height"]=0x200,{'g':_0x1437aa["getContext"]('2d'),'t':new _0x1347cf(_0x1437aa)};},_0x3f8911=_0x407c6c(),_0x11ef41=_0x407c6c(),_pawTex=_0x407c6c();_0x4da99e["body"]['map']=_0x3f8911['t'],_0x4da99e['head']=new _0x1861ae({'map':_0x11ef41['t']}),_0x4da99e["tail"]=new _0x1861ae({color:"#ffffff",vertexColors:true});let _0x314db4=(_0x5d97c2,_0x26dcb6,_0x44ef26,_0x4914e8,_0x1f1997,_0x5dc366,_0x3f80b9=0x0)=>{_0x5d97c2["fillStyle"]=_0x5dc366;for(let _0xac9a52 of[-0x1,0x0,0x1])_0x5d97c2["beginPath"](),_0x5d97c2["ellipse"]((_0x26dcb6+_0xac9a52)*0x100,(0x1-_0x44ef26)*0x100,_0x4914e8*0x100,_0x1f1997*0x100,_0x3f80b9,0x0,0x7),_0x5d97c2["fill"]();};function _0x2f8892(_0x474429){
  const _0x5f2516=_0x3f8911["g"], _0x579614=_0x11ef41["g"];
  const _0x180754=_0x474429["pattern"]||"";
  const _isG=_0x180754.includes("ganutria")||_isGChar();
  const _isCosmic=(_0x474429.id==="void"||_0x474429.id==="ganutria-cosmic"||_0x180754.includes("cosmic"));
  const _fur=_0x474429["fur"]||"#8090a0";
  const _patch=_0x474429["patch"]||"#f8f6ef";
  const _stripe=_0x474429["stripe"]||"#2a1f16";
  const _rgb=(hex,a=1)=>{
    const c=new _0x5b5420(hex||"#808080");
    return "rgba("+Math.round(c.r*255)+","+Math.round(c.g*255)+","+Math.round(c.b*255)+","+a+")";
  };

  for(const _ctx of [_0x5f2516,_0x579614]){
    _ctx.setTransform(2,0,0,2,0,0);
    _ctx.fillStyle=_fur;
    _ctx.fillRect(0,0,256,256);
  }

  // Helper to render twinkling stars & shooting stars across dark fur (Head, Body, and Hands/Paws) for both Cosmic Cat and Cosmic Ganutria!
  const _renderCosmicStars=()=>{
    const _pCtx=_pawTex["g"];
    _pCtx.setTransform(2,0,0,2,0,0);
    _pCtx.fillStyle=_0x474429["stripe"]&&_isG?_0x474429["stripe"]:_fur;
    _pCtx.fillRect(0,0,256,256);

    if(_0x4da99e["patch"].map!==_pawTex["t"]){
      _0x4da99e["patch"].map=_pawTex["t"];
      _0x4da99e["patch"].needsUpdate=true;
    }
    _0x4da99e["patch"].color.set("#ffffff");
    if(_0x4da99e["leg"].map!==_pawTex["t"]){
      _0x4da99e["leg"].map=_pawTex["t"];
      _0x4da99e["leg"].needsUpdate=true;
    }
    if(_isG && _gPawMat){
      if(_gPawMat.map!==_pawTex["t"]){
        _gPawMat.map=_pawTex["t"];
        _gPawMat.needsUpdate=true;
      }
      _gPawMat.color.set("#ffffff");
    }

    const _now=performance.now();
    if(!_voidState.shootingStars){
      _voidState.shootingStars={
        lastSpawn:0,
        lastHeadSpawn:0,
        lastPawSpawn:0,
        list:[],
        twinklesB:[[14,68],[114,64],[10,132],[118,126],[18,198],[110,194],[154,84],[216,118],[176,178],[232,162]],
        twinklesH:[[22,46],[106,46],[40,30],[88,30],[64,24],[30,68],[98,68],[16,102],[112,102],[158,78],[220,112]],
        twinklesP:[[42,74],[86,78],[54,116],[76,124],[34,148],[92,144],[64,96],[50,176],[80,182],[64,62],[46,198],[82,198]]
      };
    }
    const _ss=_voidState.shootingStars;

    // 1) Spawn shooting stars on the hands, arms, and Ganutria's paws ("P")
    if(_now-(_ss.lastPawSpawn||0)>280 && _ss.list.filter(s=>s.target==="P").length<4){
      _ss.lastPawSpawn=_now;
      const _dir=Math.random()<0.5?1:-1;
      const _x0=_dir>0?(22+Math.random()*42):(62+Math.random()*42);
      const _y0=36+Math.random()*135;
      const _dx=_dir*(26+Math.random()*18);
      const _dy=22+Math.random()*22;
      const _len=22+Math.random()*10;
      const _dur=560+Math.random()*360;
      _ss.list.push({target:"P",x0:_x0,y0:_y0,dx:_dx,dy:_dy,len:_len,born:_now,dur:_dur});
    }

    // 2) Dedicated spawner for the dark upper head & forehead ("H") so shooting stars are always visible on top of the head!
    if(_now-(_ss.lastHeadSpawn||0)>340 && _ss.list.filter(s=>s.target==="H").length<3){
      _ss.lastHeadSpawn=_now;
      const _dir=Math.random()<0.5?1:-1;
      let _x0,_y0;
      if(_isG || Math.random()<0.72){
        // Upper dark forehead / crown area (clearly visible on both Cat and Ganutria!)
        _x0=_dir>0?(22+Math.random()*42):(64+Math.random()*42);
        _y0=18+Math.random()*(_isG?56:36);
      } else {
        // Outer dark cheek / temple
        _x0=_dir>0?(8+Math.random()*22):(98+Math.random()*22);
        _y0=52+Math.random()*85;
      }
      const _dx=_dir*(22+Math.random()*16);
      const _dy=13+Math.random()*15;
      const _len=13+Math.random()*7;
      const _dur=620+Math.random()*380;
      _ss.list.push({target:"H",x0:_x0,y0:_y0,dx:_dx,dy:_dy,len:_len,born:_now,dur:_dur});
    }

    // 3) Spawn shooting stars on the dark torso flanks/shoulders ("B")
    if(_now-_ss.lastSpawn>340 && _ss.list.filter(s=>s.target==="B").length<4){
      _ss.lastSpawn=_now;
      const _dir=Math.random()<0.5?1:-1;
      const _zone=Math.random();
      let _x0,_y0;
      if(_zone<0.75){
        _x0=(Math.random()<0.5)?(4+Math.random()*24):(100+Math.random()*24);
        _y0=42+Math.random()*155;
      } else {
        _x0=142+Math.random()*95;
        _y0=45+Math.random()*155;
      }
      const _dx=_dir*(22+Math.random()*16);
      const _dy=18+Math.random()*20;
      const _len=15+Math.random()*9;
      const _dur=700+Math.random()*450;
      _ss.list.push({target:"B",x0:_x0,y0:_y0,dx:_dx,dy:_dy,len:_len,born:_now,dur:_dur});
    }

    // Twinkling micro-stars in dark zones
    for(const [tx,ty] of _ss.twinklesB){
      const _tw=0.16+0.26*(0.5+0.5*Math.sin(_now/420+tx*0.17+ty*0.11));
      _0x5f2516.fillStyle="rgba(213,191,255,"+_tw.toFixed(3)+")";
      _0x5f2516.beginPath();
      _0x5f2516.arc(tx,ty,0.9,0,Math.PI*2);
      _0x5f2516.fill();
    }
    for(const [tx,ty] of _ss.twinklesH){
      const _tw=0.18+0.28*(0.5+0.5*Math.sin(_now/380+tx*0.19+ty*0.13));
      _0x579614.fillStyle="rgba(213,191,255,"+_tw.toFixed(3)+")";
      _0x579614.beginPath();
      _0x579614.arc(tx,ty,0.85,0,Math.PI*2);
      _0x579614.fill();
    }
    for(const [tx,ty] of (_ss.twinklesP||[])){
      const _tw=0.24+0.38*(0.5+0.5*Math.sin(_now/330+tx*0.21+ty*0.15));
      _pCtx.fillStyle="rgba(225,205,255,"+_tw.toFixed(3)+")";
      _pCtx.beginPath();
      _pCtx.arc(tx,ty,1.6,0,Math.PI*2);
      _pCtx.fill();
    }

    const _eyeYCanvas=_isG?119:88;
    _ss.list=_ss.list.filter(st=>{
      const _p=(_now-st.born)/st.dur;
      if(_p>=1) return false;
      const _isPaw=st.target==="P";
      const _isHead=st.target==="H"||st.head===true;
      const _ctx=_isPaw?_pCtx:(_isHead?_0x579614:_0x5f2516);
      const _hx=st.x0+st.dx*_p;
      const _hy=st.y0+st.dy*_p;
      let _darkMask=1;
      if(!_isPaw && !_isHead){
        const _dChest=Math.hypot((_hx-64)*1.15,(_hy-136)*0.85);
        _darkMask=_0x56bdb6(24,50,_dChest);
      } else if(_isHead){
        const _dEyeL=Math.hypot(_hx-47,_hy-_eyeYCanvas);
        const _dEyeR=Math.hypot(_hx-81,_hy-_eyeYCanvas);
        _darkMask=Math.min(_0x56bdb6(13,24,_dEyeL),_0x56bdb6(13,24,_dEyeR));
      }
      const _alpha=Math.sin(_p*Math.PI)*_darkMask;
      if(_alpha<=0.02) return true;

      const _dist=Math.hypot(st.dx,st.dy)||1;
      const _ux=st.dx/_dist, _uy=st.dy/_dist;
      const _tLen=st.len*Math.min(1,_p*2.6);
      const _tx=_hx-_ux*_tLen;
      const _ty=_hy-_uy*_tLen;
      const _sc=_isPaw?1.8:1.05;

      _ctx.save();
      for(const _w of [-1,0,1]){
        const _ox=_w*256;
        const _grad=_ctx.createLinearGradient(_tx+_ox,_ty,_hx+_ox,_hy);
        _grad.addColorStop(0,"rgba(155,107,255,0)");
        _grad.addColorStop(0.55,"rgba(180,140,255,"+(0.55*_alpha).toFixed(3)+")");
        _grad.addColorStop(0.88,"rgba(235,225,255,"+(0.90*_alpha).toFixed(3)+")");
        _grad.addColorStop(1,"rgba(255,255,255,"+(0.99*_alpha).toFixed(3)+")");

        _ctx.strokeStyle=_grad;
        _ctx.lineWidth=1.5*_sc;
        _ctx.lineCap="round";
        _ctx.beginPath();
        _ctx.moveTo(_tx+_ox,_ty);
        _ctx.lineTo(_hx+_ox,_hy);
        _ctx.stroke();

        _ctx.fillStyle="rgba(255,255,255,"+(0.96*_alpha).toFixed(3)+")";
        _ctx.beginPath();
        _ctx.arc(_hx+_ox,_hy,1.18*_sc,0,Math.PI*2);
        _ctx.fill();

        _ctx.strokeStyle="rgba(220,200,255,"+(0.78*_alpha).toFixed(3)+")";
        _ctx.lineWidth=0.78*_sc;
        _ctx.beginPath();
        _ctx.moveTo(_hx+_ox-2.4*_sc,_hy);
        _ctx.lineTo(_hx+_ox+2.4*_sc,_hy);
        _ctx.moveTo(_hx+_ox,_hy-2.4*_sc);
        _ctx.lineTo(_hx+_ox,_hy+2.4*_sc);
        _ctx.stroke();
      }
      _ctx.restore();
      return true;
    });
    _pawTex["t"]["needsUpdate"]=true;
  };

  if(_isG){
    if(_isCosmic) _renderCosmicStars();
    const _pCol=_patch!==_fur?_patch:"#E2D0C6";
    for(const _ctx of [_0x5f2516,_0x579614]){
      _ctx.save();
      _ctx.shadowColor=_pCol;
      _ctx.shadowBlur=3;
      _ctx.fillStyle=_pCol;
    }
    _0x5f2516.beginPath();
    _0x5f2516.moveTo(32,0);
    _0x5f2516.bezierCurveTo(28,70,22,150,24,205);
    _0x5f2516.quadraticCurveTo(26,238,64,238);
    _0x5f2516.quadraticCurveTo(102,238,104,205);
    _0x5f2516.bezierCurveTo(106,150,100,70,96,0);
    _0x5f2516.closePath();
    _0x5f2516.fill();
    _0x579614.beginPath();
    _0x579614.moveTo(30,256);
    _0x579614.bezierCurveTo(14,222,6,184,8,152);
    _0x579614.bezierCurveTo(10,136,28,138,42,132);
    _0x579614.quadraticCurveTo(64,108,86,132);
    _0x579614.bezierCurveTo(100,138,118,136,120,152);
    _0x579614.bezierCurveTo(122,184,114,222,98,256);
    _0x579614.closePath();
    _0x579614.fill();
    for(const _ctx of [_0x5f2516,_0x579614]) _ctx.restore();
    if(_gFurMat) _gFurMat.color.set(_fur);
    if(_gPawMat && !_isCosmic){
      if(_gPawMat.map){
        _gPawMat.map=null;
        _gPawMat.needsUpdate=true;
      }
      _gPawMat.color.set(_0x474429["stripe"]||_fur||"#A4867B");
    }
    if(_gBellyMat) _gBellyMat.color.set(_pCol);
    if(_gBeanMat) _gBeanMat.color.set(_0x474429["bean"]||"#F2A7B0");
  } else {
    // Keep forehead 3D pill meshes hidden; all markings are clean minimalist canvas shapes
    if(_0x225c39) _0x225c39.forEach(s=>{s.mesh.visible=false;});

    // Helper: clean rounded pill/stripe wrapped across [-1, 0, 1]
    const _cleanBand=(_ctx,u0,v0,u1,v1,uc,vc,thick,col,alpha=1)=>{
      _ctx.save();
      _ctx.fillStyle=_rgb(col,alpha);
      for(const _w of [-1,0,1]){
        const x0=(u0+_w)*256, y0=(1-v0)*256;
        const x1=(u1+_w)*256, y1=(1-v1)*256;
        const xc=(uc+_w)*256, yc=(1-vc)*256;
        const dx=x1-x0, dy=y1-y0, d=Math.hypot(dx,dy)||1;
        const nx=-dy/d*thick*256, ny=dx/d*thick*256;
        _ctx.beginPath();
        _ctx.moveTo(x0,y0);
        _ctx.quadraticCurveTo(xc+nx,yc+ny,x1,y1);
        _ctx.quadraticCurveTo(xc-nx,yc-ny,x0,y0);
        _ctx.fill();
      }
      _ctx.restore();
    };

    // Helper: clean minimalist soft-edged oval patch
    const _cleanOval=(_ctx,u,v,rx,ry,col,rot=0,blur=2)=>{
      _ctx.save();
      if(blur>0){
        _ctx.shadowColor=col;
        _ctx.shadowBlur=blur;
      }
      _ctx.fillStyle=col;
      for(const _w of [-1,0,1]){
        _ctx.beginPath();
        _ctx.ellipse((u+_w)*256,(1-v)*256,rx*256,ry*256,rot,0,Math.PI*2);
        _ctx.fill();
      }
      _ctx.restore();
    };

    // Helper: clean rounded belly & lower-muzzle cushion (minimalist, cohesive with Ganutria/MirrorCat style)
    const _drawSoftBellyAndChin=(_col,withChin=true,bellyW=34)=>{
      for(const _ctx of [_0x5f2516,_0x579614]){
        _ctx.save();
        _ctx.shadowColor=_col;
        _ctx.shadowBlur=3;
        _ctx.fillStyle=_col;
      }
      for(const _w of [-1,0,1]){
        const cx=(0.25+_w)*256;
        // Clean rounded oval chest/belly patch
        _0x5f2516.beginPath();
        _0x5f2516.ellipse(cx,142,bellyW,86,0,0,Math.PI*2);
        _0x5f2516.fill();
        if(withChin){
          // Clean low rounded chin/muzzle arch below the eyes
          _0x579614.beginPath();
          _0x579614.ellipse(cx,198,38,54,0,0,Math.PI*2);
          _0x579614.fill();
        }
      }
      for(const _ctx of [_0x5f2516,_0x579614]) _ctx.restore();
    };

    if(_0x180754==="lowpoly" && !_isLPChar()){
      _drawSoftBellyAndChin(_patch,false,36);
    }
    // 1. CHINCHILLA / SOFT-CREAM / SMOKE / COSMIC (Minimalist soft tonal shading without busy lines)
    if(_0x180754.includes("chinchilla")||_0x180754.includes("soft-cream")){
      // Soft crown & dorsal veil in stripe/ear tone + clean bright chest & lower face
      const _veil=_0x474429.stripe||"#8C96A0";
      const _hg=_0x579614.createLinearGradient(0,0,0,150);
      _hg.addColorStop(0,_rgb(_veil,0.45));
      _hg.addColorStop(1,_rgb(_veil,0));
      _0x579614.fillStyle=_hg;
      _0x579614.fillRect(0,0,256,256);

      const _bg=_0x5f2516.createLinearGradient(0,0,0,256);
      _bg.addColorStop(0,_rgb(_veil,0.32));
      _bg.addColorStop(0.6,_rgb(_veil,0.12));
      _bg.addColorStop(1,_rgb(_veil,0));
      _0x5f2516.fillStyle=_bg;
      _0x5f2516.fillRect(0,0,256,256);

      _drawSoftBellyAndChin(_patch,true,36);
    } else if(_0x180754.includes("smoke")||_0x180754.includes("cosmic")){
      for(const _w of [-1,0,1]){
        const cx=(0.25+_w)*256;
        const _rg=_0x5f2516.createRadialGradient(cx,136,10,cx,136,72);
        _rg.addColorStop(0,_rgb(_patch,0.55));
        _rg.addColorStop(1,_rgb(_patch,0));
        _0x5f2516.fillStyle=_rg;
        _0x5f2516.fillRect(0,0,256,256);
      }
      if(_isCosmic) _renderCosmicStars();
    }

    // 2. TABBY (Minimalist: clean soft belly oval, 3 cute rounded brow capsules, 1 small cheek mark per side, 3 clean side stripes)
    if(_0x180754.includes("tabby")){
      if(_patch && _patch!==_fur){
        _drawSoftBellyAndChin(_patch, _0x180754.includes("soft-bib"), 33);
      }
      // 3 clean minimalist rounded vertical brow marks high on the forehead
      _cleanBand(_0x579614, 0.250,0.73, 0.250,0.88, 0.250,0.805, 0.015, _stripe);
      _cleanBand(_0x579614, 0.205,0.72, 0.188,0.86, 0.195,0.790, 0.014, _stripe);
      _cleanBand(_0x579614, 0.295,0.72, 0.312,0.86, 0.305,0.790, 0.014, _stripe);

      // Single clean curved cheek accent on each outer cheek
      _cleanBand(_0x579614, 0.115,0.48, 0.045,0.43, 0.080,0.450, 0.015, _stripe);
      _cleanBand(_0x579614, 0.385,0.48, 0.455,0.43, 0.420,0.450, 0.015, _stripe);

      // 3 clean minimalist tiger stripes on the flanks & back
      for(const [v0,v1] of [[0.66,0.58],[0.48,0.40],[0.30,0.22]]){
        _cleanBand(_0x5f2516, 0.88,v0, 0.09,v1, 0.98,(v0+v1)*0.5, 0.024, _stripe);
        _cleanBand(_0x5f2516, 0.62,v0, 0.41,v1, 0.52,(v0+v1)*0.5, 0.024, _stripe);
      }
      _cleanBand(_0x5f2516, 0.75,0.16, 0.75,0.78, 0.75,0.47, 0.022, _stripe);
    }

    // 3. BENGAL (Minimalist Rosetted: clean cream belly, 3 brow marks, and 4 clean two-tone rounded rosettes per side)
    if(_0x180754.includes("bengal")){
      _drawSoftBellyAndChin(_patch,true,33);
      // 3 minimalist brow capsules & 1 outer cheek mark per side
      _cleanBand(_0x579614, 0.250,0.73, 0.250,0.88, 0.250,0.805, 0.015, _stripe);
      _cleanBand(_0x579614, 0.205,0.72, 0.188,0.86, 0.195,0.790, 0.014, _stripe);
      _cleanBand(_0x579614, 0.295,0.72, 0.312,0.86, 0.305,0.790, 0.014, _stripe);
      _cleanBand(_0x579614, 0.115,0.48, 0.045,0.43, 0.080,0.450, 0.015, _stripe);
      _cleanBand(_0x579614, 0.385,0.48, 0.455,0.43, 0.420,0.450, 0.015, _stripe);

      // Minimalist two-tone rounded rosettes (dark outer oval + warm cinnamon inner oval)
      const _rIn=_0x474429.patchA||"#C86422";
      const _spots=[
        [0.08,0.62,0.052,0.044,0.2],[0.42,0.62,0.052,0.044,-0.2],
        [0.05,0.40,0.056,0.046,0.15],[0.45,0.40,0.056,0.046,-0.15],
        [0.10,0.22,0.046,0.038,0.1],[0.40,0.22,0.046,0.038,-0.1],
        [0.90,0.52,0.060,0.048,0],[0.60,0.52,0.060,0.048,0],
        [0.75,0.66,0.055,0.045,0],[0.75,0.36,0.058,0.046,0]
      ];
      for(const [u,v,rx,ry,rot] of _spots){
        _cleanOval(_0x5f2516,u,v,rx,ry,_stripe,rot,0);
        _cleanOval(_0x5f2516,u+(u<0.25?0.008:-0.008),v-0.006,rx*0.62,ry*0.62,_rIn,rot,0);
      }
    }

    // 4. CALICO & TORTIE (Minimalist clean rounded patches — zero noisy lines!)
    if(_0x180754.includes("calico")){
      const _cA=_0x474429.patchA||"#EB8934";
      const _cB=_0x474429.patchB||"#292522";
      // Head: two clean ear/temple caps (apricot on one side, charcoal on the other), keeping the face center clean white
      _cleanOval(_0x579614, 0.10,0.74, 0.13,0.22, _cA, 0.25, 2);
      _cleanOval(_0x579614, 0.41,0.75, 0.12,0.21, _cB, -0.25, 2);
      _cleanOval(_0x579614, 0.76,0.56, 0.19,0.26, _cB, 0, 2);
      // Body: clean asymmetric rounded flank patches, leaving the front chest clean white
      _cleanOval(_0x5f2516, 0.04,0.54, 0.14,0.20, _cA, 0.1, 2);
      _cleanOval(_0x5f2516, 0.46,0.36, 0.14,0.19, _cB, -0.1, 2);
      _cleanOval(_0x5f2516, 0.78,0.56, 0.18,0.24, _cA, 0, 2);
      _cleanOval(_0x5f2516, 0.60,0.24, 0.13,0.15, _cB, 0, 2);
    } else if(_0x180754.includes("tortie")){
      const _cA=_0x474429.patchA||"#E07A30";
      const _cB=_0x474429.patchB||"#F0B24C";
      // Clean minimalist tortoiseshell: dark espresso coat with smooth, soft-edged amber & honey patches
      _cleanOval(_0x579614, 0.37,0.72, 0.12,0.20, _cA, -0.2, 4);
      _cleanOval(_0x579614, 0.11,0.44, 0.09,0.14, _cB, 0.2, 4);
      _cleanOval(_0x579614, 0.74,0.58, 0.17,0.24, _cA, 0, 4);

      _cleanOval(_0x5f2516, 0.16,0.62, 0.10,0.15, _cA, 0.15, 4);
      _cleanOval(_0x5f2516, 0.38,0.36, 0.11,0.16, _cB, -0.15, 4);
      _cleanOval(_0x5f2516, 0.04,0.32, 0.11,0.15, _cA, 0, 4);
      _cleanOval(_0x5f2516, 0.76,0.52, 0.18,0.24, _cA, 0, 4);
      _cleanOval(_0x5f2516, 0.62,0.28, 0.12,0.16, _cB, 0, 4);
    }

    // 5. CAP-BICOLOR (Naranja y Blanco · Solar: clean white face & chest with warm ginger hood/cap & back saddle!)
    if(_0x180754.includes("cap-bicolor")){
      const _cap=_0x474429.patchA||"#EE9238";
      // Warm ginger hood covering the crown & ears (u=0..1, v=0.68..1.0) with a cute rounded V dip between the ears
      _0x579614.save();
      _0x579614.fillStyle=_cap;
      _0x579614.shadowColor=_cap;
      _0x579614.shadowBlur=3;
      for(const _w of [-1,0,1]){
        const cx=(0.25+_w)*256;
        _0x579614.beginPath();
        _0x579614.moveTo(cx-68,0);
        _0x579614.lineTo(cx+68,0);
        _0x579614.lineTo(cx+68,96);
        _0x579614.quadraticCurveTo(cx+32,102,cx+14,72);
        _0x579614.quadraticCurveTo(cx,56,cx-14,72);
        _0x579614.quadraticCurveTo(cx-32,102,cx-68,96);
        _0x579614.closePath();
        _0x579614.fill();
      }
      _0x579614.restore();
      // Matching warm ginger saddle on the back & upper hip
      _cleanOval(_0x5f2516, 0.75,0.56, 0.24,0.34, _cap, 0, 3);
      _cleanOval(_0x5f2516, 0.03,0.48, 0.11,0.18, _cap, 0, 3);
      _cleanOval(_0x5f2516, 0.47,0.48, 0.11,0.18, _cap, 0, 3);
    }

    // 6. POINTS & RAGDOLL (Siamés Seal Point & Ragdoll Bicolor)
    if(_0x180754.includes("points")){
      const _mCol=_0x474429.mask||"#2C201B";
      for(const _w of [-1,0,1]){
        _0x579614.save();
        _0x579614.translate((0.25+_w)*256,132);
        _0x579614.scale(50,58);
        const _rg=_0x579614.createRadialGradient(0,0,0,0,0,1);
        _rg.addColorStop(0,_rgb(_mCol,0.96));
        _rg.addColorStop(0.60,_rgb(_mCol,0.90));
        _rg.addColorStop(1,_rgb(_mCol,0));
        _0x579614.fillStyle=_rg;
        _0x579614.beginPath();
        _0x579614.arc(0,0,1,0,Math.PI*2);
        _0x579614.fill();
        _0x579614.restore();
      }
    }

    // 7. TUXEDO, BICOLOR & RAGDOLL BLAZE
    if(_0x180754.includes("tuxedo")){
      _drawSoftBellyAndChin(_patch,true,30);
    } else if((_0x180754.includes("bicolor")&&!_0x180754.includes("cap-bicolor"))||_0x180754.includes("ragdoll")){
      for(const _ctx of [_0x5f2516,_0x579614]){
        _ctx.save();
        _ctx.shadowColor=_patch;
        _ctx.shadowBlur=5;
        _ctx.fillStyle=_patch;
      }
      for(const _w of [-1,0,1]){
        const cx=(0.25+_w)*256;
        _0x5f2516.beginPath();
        _0x5f2516.ellipse(cx,148,38,94,0,0,Math.PI*2);
        _0x5f2516.fill();

        _0x579614.beginPath();
        _0x579614.moveTo(cx,76);
        _0x579614.bezierCurveTo(cx-14,96,cx-30,136,cx-48,250);
        _0x579614.lineTo(cx+48,250);
        _0x579614.bezierCurveTo(cx+30,136,cx+14,96,cx,76);
        _0x579614.closePath();
        _0x579614.fill();
      }
      for(const _ctx of [_0x5f2516,_0x579614]) _ctx.restore();
    }
  }
  _0x3f8911["t"]["needsUpdate"]=_0x11ef41["t"]["needsUpdate"]=true;
  if(typeof _syncLPCoat==="function") _syncLPCoat(_0x474429);
  if(!_isCosmic && _0x4da99e["patch"] && _0x4da99e["patch"].map){
    _0x4da99e["patch"].map=null;
    _0x4da99e["patch"].color.set(_0x474429["patch"]||_0x474429["fur"]);
    _0x4da99e["patch"].needsUpdate=true;
    _0x4da99e["leg"].map=null;
    _0x4da99e["leg"].needsUpdate=true;
  }
}_smoothHeadMesh=_0x1dc943(_0x352e95,_0x21b5cf(0x1,_0x4da99e["head"],_0x3b417[0x0],_0x3b417[0x1],_0x3b417[0x2]),0x0,0x0,0x0);
_smoothHeadMesh.renderOrder=2;
_smoothHeadRim=_0x1dc943(_0x352e95,_0x21b5cf(0x1,_smoothRimMatHead,_0x3b417[0x0],_0x3b417[0x1],_0x3b417[0x2]),0x0,0x0,0x0);
_smoothHeadRim.renderOrder=1;
_smoothNoseGroup=(()=>{
  const ng=new _0x270b47();
  ng.position.set(0,-0.225,0.688);
  ng.rotation.x=0.14;
  // Cute tiny rounded chibi pink nose + crisp thin matching outline (only shown on 2D Chibi Cat)
  const mkNose=(sc,mat,zOff,ro)=>{
    const sh=new _0x4440f0();
    sh.moveTo(-0.046*sc,0.024*sc);
    sh.quadraticCurveTo(0,0.040*sc,0.046*sc,0.024*sc);
    sh.quadraticCurveTo(0.056*sc,0.014*sc,0.012*sc,-0.036*sc);
    sh.quadraticCurveTo(0,-0.048*sc,-0.012*sc,-0.036*sc);
    sh.quadraticCurveTo(-0.056*sc,0.014*sc,-0.046*sc,0.024*sc);
    const gm=new _0x2841ed(sh,{depth:0.024,bevelEnabled:false,curveSegments:12});
    const mm=new _0x142f32(gm,mat);
    mm.position.z=zOff;
    mm.renderOrder=ro;
    return mm;
  };
  ng.add(mkNose(1.30,_0x4da99e["line"],-0.006,6));
  ng.add(mkNose(1.00,_0x4da99e["inner"],0.0,7));
  _0x352e95.add(ng);
  return ng;
})();
_lpHeadGroup=(()=>{
  const g=new _0x270b47();
  g.visible=false;
  // Cuter, plumper, fuller Chibi 10-sided low-poly head mapped with the live Cat head texture!
  const hGeom=_buildLatheLP([
    {y:-0.56,rx:0.58,rz:0.50,zOff:0.02,capDrop:0.01},
    {y:-0.36,rx:0.84,rz:0.66,zOff:0.03,frontFlat:0.93},
    {y:-0.08,rx:1.02,rz:0.76,zOff:0.03,frontFlat:0.90},
    {y: 0.28,rx:0.89,rz:0.70,zOff:0.02,frontFlat:0.91},
    {y: 0.52,rx:0.68,rz:0.58,zOff:0.01},
    {y: 0.59,rx:0.36,rz:0.30,zOff:0.0,capLift:0.015}
  ],10,0,true,true);
  const hMesh=new _0x142f32(hGeom,_lpMats.head);
  hMesh.renderOrder=2;
  g.add(hMesh);

  // Cute tiny inverted pink triangular low-poly nose right between lower inner corners of the big chibi eyes
  const nSh=new _0x4440f0();
  nSh.moveTo(-0.064,0.038);
  nSh.lineTo(0.064,0.038);
  nSh.lineTo(0,-0.044);
  nSh.closePath();
  const nGeom=_toFlatLP(new _0x2841ed(nSh,{depth:0.042,bevelEnabled:false}));
  const nose=new _0x142f32(nGeom,_lpMats.inner);
  nose.position.set(0,-0.205,0.665);
  nose.rotation.x=0.14;
  nose.renderOrder=6;
  _lpNose=nose;
  g.add(nose);

  // 2 cute, slightly thicker, shorter chibi whiskers per cheek (exact match to chibi reference image!)
  for(const s of [-1,1]){
    for(let i=0;i<2;i++){
      const wLen=i===0?0.36:0.38;
      const wGeom=_buildLatheLP([
        {y:0,rx:0.022,rz:0.018},
        {y:wLen,rx:0.015,rz:0.012}
      ],4,Math.PI/4,true,true);
      const wMesh=new _0x142f32(wGeom,_lpMats.whisker);
      const wp=new _0x270b47();
      wp.position.set(s*(0.49+i*0.015),-0.285-i*0.072,0.555-i*0.010);
      wp.rotation.set(0.05,-s*0.16,-s*(Math.PI/2 + 0.14 + i*0.24));
      wMesh.renderOrder=5;
      wp.add(wMesh);
      g.add(wp);
    }
  }

  // Big, round, cute Chibi Low-Poly Eyes (supports left/right heterochromia from ALL Cat coats!)
  const makePolyDisc=(rx,ry,depth,segs,mat)=>{
    const pts=[], uvs=[];
    const push=(a,b,c)=>{
      pts.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
      uvs.push(0.5,0.5,0.5,0.5,0.5,0.5);
    };
    const ring=[];
    for(let i=0;i<segs;i++){
      const a=(i/segs)*Math.PI*2;
      ring.push([Math.cos(a)*rx,Math.sin(a)*ry,0]);
    }
    const apex=[0,0,depth];
    for(let i=0;i<segs;i++) push(ring[i],ring[(i+1)%segs],apex);
    const dg=new _0x18ca9d();
    dg.setAttribute("position",new _0x757fab(new Float32Array(pts),3));
    dg.setAttribute("uv",new _0x757fab(new Float32Array(uvs),2));
    dg.computeVertexNormals();
    const dm=new _0x142f32(dg,mat);
    dm.renderOrder=6;
    return dm;
  };
  for(const s of [-1,1]){
    const eyePivot=new _0x270b47();
    eyePivot.position.set(s*0.365,-0.045,0.674);
    eyePivot.rotation.set(-0.04,s*0.24,-s*0.06);
    const iris=makePolyDisc(0.285,0.228,0.036,10,s<0?_lpMats.eye:_lpMats.eye2);
    iris.renderOrder=6;
    const pupil=makePolyDisc(0.122,0.152,0.022,8,s<0?_lpMats.pupil:_lpMats.pupil2);
    pupil.position.set(-s*0.025,-0.014,0.030);
    pupil.renderOrder=7;
    // Closed/happy eyelid chevron made of two crisp angled bars
    const shutG=new _0x270b47();
    shutG.visible=false;
    shutG.position.set(0,0,0.044);
    const makeBar=(ox,ang)=>{
      const bg=_buildLatheLP([{y:-0.024,rx:0.12,rz:0.018},{y:0.024,rx:0.12,rz:0.018}],4,Math.PI/4,true,true);
      const bm=new _0x142f32(bg,_lpMats.shut);
      bm.position.set(ox,0,0);
      bm.rotation.z=ang;
      bm.renderOrder=8;
      return bm;
    };
    const barL=makeBar(-0.085,0.22);
    const barR=makeBar(0.085,-0.22);
    shutG.add(barL,barR);
    // Soft blush facet below eye when petted
    const blush=makePolyDisc(0.11,0.06,0.012,6,_lpMats.blush);
    blush.position.set(s*0.06,-0.22,0.018);
    blush.visible=false;
    blush.renderOrder=5;
    eyePivot.add(iris,pupil,shutG,blush);
    g.add(eyePivot);
    _lpEyes.push({s,pivot:eyePivot,iris,pupil,shut:shutG,barL,barR,blush});
  }

  _0x352e95.add(g);
  return g;
})();let _0x395b26=_0x1dc943(_0x352e95,_0x21b5cf(0x1,new _0x1861ae({'color':"#f08a98"}),0.06,0.085,0.04),0.02,-0.36,0.6);_0x395b26["visible"]=!0x1;let _0x3bded5=_0x1dc943(_0x352e95,_0x21b5cf(0x1,_0x4da99e['patch'],0.13,0.08,0.1),0x0,-0.4,0.5);for(let _0x2ecfab of['eye',"pupil","stripe","inner"])_0x4da99e[_0x2ecfab]["side"]=0x2;let _0x445b7d=_0x207282([[0x0,0.3],[0.12,0.285],[0.32,0.22],[0.48,0.13],[0.56,0.062],[0.588,0x0]]),_0x44bbcb=0.588,_0x245912=0.5,_0x175d1c=new _0xd31ecd(Array["from"]({'length':0x1d},(_0x1fb58e,_0x4181cb)=>new _0x20bd8f(Math["max"](0x0,_0x445b7d(_0x4181cb/0x1c*_0x44bbcb)),_0x4181cb/0x1c*_0x44bbcb)),0x20),_0x594f92=new _0x528dd2((_0x2c40ab,_0x2e39f4,_0x4d4374)=>{let _0x130844=_0x31ccb0(0.1,0.47,_0x2e39f4),_0xb8526a=_0x445b7d(_0x130844),_0x55ded3=(_0x2c40ab-0.5)*0x2*0.72*Math["sqrt"](Math['max'](0x0,0x1-_0x2e39f4**0x5))*(0.72+0.28*Math['min'](0x1,_0x2e39f4*0x6));_0x4d4374["set"](_0xb8526a*Math["sin"](_0x55ded3),_0x130844,_0xb8526a*Math["cos"](_0x55ded3)*_0x245912+0.007);},0x14,0x1c),_0x147ba5=[-0x1,0x1]['map'](_0x53a865=>{let _0x10c470=new _0x270b47();_0x10c470["position"]["set"](_0x53a865*0.46,0.3,-0.04),_0x10c470["rotation"]['z']=-_0x53a865*0.24,_0x352e95["add"](_0x10c470),_0x4da99e["ear"]=_0x4da99e['ear']||new _0x1861ae({'color':0x101010,'side':0x2});let _0x264b28=new _0x142f32(_0x175d1c,_0x4da99e["ear"]);_0x264b28["scale"]['z']=_0x245912,_0x10c470["add"](_0x264b28);let _0x3e73fd=new _0x142f32(_0x594f92,_0x4da99e["inner"]);return _0x3e73fd["renderOrder"]=0x3,_0x10c470["add"](_0x3e73fd),(()=>{
  const eRim=new _0x142f32(_0x175d1c,_smoothRimMatEar);
  eRim.scale.z=_0x245912;
  eRim.renderOrder=0;
  _0x10c470.add(eRim);
  _smoothEarRims.push(eRim);

  const eg=new _0x270b47();
  eg.visible=false;
  // Crisp wide chibi triangular low-poly ear pyramid
  const ePts=[], eUvs=[];
  const et=(a,b,c)=>{ ePts.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]); eUvs.push(0.5,0.5,0.5,0.5,0.5,0.5); };
  const vFL=[-0.38,-0.08,0.15], vFR=[0.38,-0.08,0.15], vBK=[0.0,-0.06,-0.28], vTIP=[0.0,0.66,0.02];
  et(vFL,vFR,vTIP); // front
  et(vFR,vBK,vTIP); // right-back
  et(vBK,vFL,vTIP); // left-back
  et(vFR,vFL,vBK);  // base
  const eGeom=new _0x18ca9d();
  eGeom.setAttribute("position",new _0x757fab(new Float32Array(ePts),3));
  eGeom.setAttribute("uv",new _0x757fab(new Float32Array(eUvs),2));
  eGeom.computeVertexNormals();
  const outerEar=new _0x142f32(eGeom,_lpMats.ear);
  outerEar.renderOrder=2;
  eg.add(outerEar);
  // Crisp flat pastel-pink inner ear triangle inset cleanly inside the front face
  const iPts=[], iUvs=[];
  const it=(a,b,c)=>{ iPts.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]); iUvs.push(0.5,0.5,0.5,0.5,0.5,0.5); };
  it([-0.255,0.045,0.148],[0.255,0.045,0.148],[0.0,0.515,0.060]);
  const iGeom=new _0x18ca9d();
  iGeom.setAttribute("position",new _0x757fab(new Float32Array(iPts),3));
  iGeom.setAttribute("uv",new _0x757fab(new Float32Array(iUvs),2));
  iGeom.computeVertexNormals();
  const innerEar=new _0x142f32(iGeom,_lpMats.inner);
  innerEar.renderOrder=4;
  eg.add(innerEar);
  _0x10c470.add(eg);
  _lpEars.push(eg);

  // Cute shorter, rounder faceted Low-Poly Otter Ear for Ganutria Low-Poly!
  const og=new _0x270b47();
  og.visible=false;
  const oOuterGeom=_buildLatheLP([
    {y:-0.08,rx:0.32,rz:0.15,capDrop:0.02},
    {y: 0.15,rx:0.36,rz:0.17,frontFlat:0.86},
    {y: 0.36,rx:0.30,rz:0.15,frontFlat:0.86},
    {y: 0.48,rx:0.18,rz:0.10,capLift:0.04}
  ],8,Math.PI/8,true,true);
  const oOuter=new _0x142f32(oOuterGeom,_lpMats.ear);
  oOuter.renderOrder=2;
  og.add(oOuter);
  const oiPts=[], oiUvs=[];
  const oit=(a,b,c)=>{ oiPts.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]); oiUvs.push(0.5,0.5,0.5,0.5,0.5,0.5); };
  const oiRing=[];
  for(let k=0;k<6;k++){
    const ang=(k/6)*Math.PI*2;
    oiRing.push([Math.cos(ang)*0.22,0.25+Math.sin(ang)*0.16,0.150]);
  }
  const oiApex=[0,0.25,0.172];
  for(let k=0;k<6;k++) oit(oiRing[k],oiRing[(k+1)%6],oiApex);
  const oInnerGeom=new _0x18ca9d();
  oInnerGeom.setAttribute("position",new _0x757fab(new Float32Array(oiPts),3));
  oInnerGeom.setAttribute("uv",new _0x757fab(new Float32Array(oiUvs),2));
  oInnerGeom.computeVertexNormals();
  const oInner=new _0x142f32(oInnerGeom,_lpMats.inner);
  oInner.renderOrder=4;
  og.add(oInner);
  _0x10c470.add(og);
  _lpgEars.push(og);
})(),_0x10c470;});function _0x4c8a6c(_0x29c955,_0x4c8e9a){let _0x16f657=new _0x18ca9d(),_0x5ac72d=[];_0x16f657["setAttribute"]("position",new _0x757fab(new Float32Array(0x243),0x3));for(let _0x2125f3=0x0;_0x2125f3<0x20;_0x2125f3++)_0x5ac72d["push"](0x0,0x1+_0x2125f3,0x1+(_0x2125f3+0x1)%0x20);for(let _0x17a397=0x0;_0x17a397<0x5;_0x17a397++)for(let _0x4b1018=0x0;_0x4b1018<0x20;_0x4b1018++){let _0x4957e2=0x1+_0x17a397*0x20+_0x4b1018,_0x47bbc5=0x1+_0x17a397*0x20+(_0x4b1018+0x1)%0x20,_0x3d82de=_0x4957e2+0x20,_0x43f103=_0x47bbc5+0x20;_0x5ac72d["push"](_0x4957e2,_0x3d82de,_0x47bbc5,_0x47bbc5,_0x3d82de,_0x43f103);}_0x16f657["setIndex"](_0x5ac72d);let _0x4d8e29=new _0x142f32(_0x16f657,_0x29c955);return _0x4d8e29["renderOrder"]=_0x4c8e9a,_0x4d8e29["frustumCulled"]=!0x1,_0x352e95['add'](_0x4d8e29),_0x4d8e29;}let _0x552340=(_0x51cc8c,_0x460590,_0x1821d1,_0x5568de,_0xb9fd43,_0x438a8f)=>{let _0x4b24bc=0x1/Math['sqrt']((_0x51cc8c/_0x3b417[0x0])**0x2+(_0x460590/_0x3b417[0x1])**0x2+(_0x1821d1/_0x3b417[0x2])**0x2);_0x51cc8c*=_0x4b24bc,_0x460590*=_0x4b24bc,_0x1821d1*=_0x4b24bc;let _0xd64637=_0x51cc8c/_0x3b417[0x0]**0x2,_0x23293d=_0x460590/_0x3b417[0x1]**0x2,_0x42dc88=_0x1821d1/_0x3b417[0x2]**0x2,_0x24c09a=Math["hypot"](_0xd64637,_0x23293d,_0x42dc88);_0xb9fd43['setXYZ'](_0x438a8f,_0x51cc8c+_0xd64637/_0x24c09a*_0x5568de,_0x460590+_0x23293d/_0x24c09a*_0x5568de,_0x1821d1+_0x42dc88/_0x24c09a*_0x5568de);};function _0x5c154c(_0x8f0450,_0x150c37,_0x296d0d,_0x2f248f,_0x41e329,_0x399865,_0x2b0388){_0x150c37=_0x3e624c(_0x150c37,-0.78,0.78),_0x296d0d=_0x3e624c(_0x296d0d,-0.58,0.58);let _0x2f9524=_0x8f0450["geometry"]["attributes"]['position'],_0x36dc7b=Math["max"](0.03,0x1-(_0x150c37/_0x3b417[0x0])**0x2-(_0x296d0d/_0x3b417[0x1])**0x2),_0x1864e6=_0x3b417[0x2]*Math["sqrt"](_0x36dc7b),_0x171678=0x1,_0x2f0c1a=-(_0x150c37/_0x3b417[0x0]**0x2)/(_0x1864e6/_0x3b417[0x2]**0x2),_0x59d218=Math["hypot"](_0x171678,_0x2f0c1a);_0x171678/=_0x59d218,_0x2f0c1a/=_0x59d218;let _0x34bb89=0x1,_0x521568=-(_0x296d0d/_0x3b417[0x1]**0x2)/(_0x1864e6/_0x3b417[0x2]**0x2),_0x45889c=Math["hypot"](_0x34bb89,_0x521568);_0x34bb89/=_0x45889c,_0x521568/=_0x45889c;let _0x138ea4=Math["cos"](_0x399865),_0x113505=Math["sin"](_0x399865);_0x552340(_0x150c37,_0x296d0d,_0x1864e6,_0x2b0388,_0x2f9524,0x0);for(let _0xa54463=0x1;_0xa54463<=0x6;_0xa54463++)for(let _0x287d57=0x0;_0x287d57<0x20;_0x287d57++){let _0x566fcc=_0x287d57/0x20*Math['PI']*0x2,_0x3579a9=Math["cos"](_0x566fcc)*_0x2f248f*_0xa54463/0x6,_0x110b22=Math["sin"](_0x566fcc)*_0x41e329*_0xa54463/0x6,_0x21a78e=_0x3579a9*_0x138ea4-_0x110b22*_0x113505,_0x57e982=_0x3579a9*_0x113505+_0x110b22*_0x138ea4;_0x552340(_0x150c37+_0x171678*_0x21a78e,_0x296d0d+_0x34bb89*_0x57e982,_0x1864e6+_0x2f0c1a*_0x21a78e+_0x521568*_0x57e982,_0x2b0388,_0x2f9524,0x1+(_0xa54463-0x1)*0x20+_0x287d57);}_0x2f9524["needsUpdate"]=!0x0;}_0x4da99e["mouth"]=_0x333447("#d8667c",0x2);let _0x2ce600=_0x4c8a6c(_0x4da99e["mouth"],0x4);_0x2ce600['visible']=!0x1,_0x4da99e["eye2"]=_0x4da99e["eye"]["clone"](),_0x4da99e['pupil2']=_0x4da99e["pupil"]["clone"]();let _0x5d207c=[-0x1,0x1]["map"](_0x1a5fdc=>({'s':_0x1a5fdc,'iris':_0x4c8a6c(_0x1a5fdc<0x0?_0x4da99e['eye']:_0x4da99e["eye2"],0x3),'pupil':_0x4c8a6c(_0x1a5fdc<0x0?_0x4da99e["pupil"]:_0x4da99e["pupil2"],0x4),'lid':_0x4c8a6c(_0x4da99e["lid"],0x5),'blush':_0x4c8a6c(_0x4da99e["blush"],0x2)})),_0x225c39=[-0.2,0x0,0.2]["map"](_0x190cd1=>({'x':_0x190cd1,'mesh':_0x4c8a6c(_0x4da99e["stripe"],0x2)})),_0x57fbfb=[];for(let _0x1f5177 of[-0x1,0x1])for(let _0x5b8e9a=0x0;_0x5b8e9a<0x3;_0x5b8e9a++){let _0x5dcbab=new _0x270b47();_0x352e95["add"](_0x5dcbab);let _0x5d9b83=new _0x30df1e(_0x9bedc7(0x0,0x0,0x0),_0x9bedc7(_0x1f5177*0.24,0.005,0x0),_0x9bedc7(_0x1f5177*0.44,-0.075,0x0))["getPoints"](0xe);_0x5dcbab["add"](new _0x142f32(new _0x2b8795(new _0x5da906(_0x5d9b83['slice'](0x0,0x7)),0x8,0.008,0x5),_0x4da99e["whisker"])),_0x5dcbab["add"](new _0x142f32(new _0x2b8795(new _0x5da906(_0x5d9b83['slice'](0x6)),0xa,0.008,0x5),_0x4da99e["whiskerOut"])),_0x57fbfb["push"]({'s':_0x1f5177,'i':_0x5b8e9a,'pivot':_0x5dcbab});}function _0x4a3711(_0xf86ff7,_0x823f4c){let _0x100ce2=new _0x18ca9d(),_0x212126=[];_0x100ce2['setAttribute']("position",new _0x757fab(new Float32Array(0x8dc),0x3));{const _uvs=new Float32Array(0x36*0xe*2);let _ui=0;for(let _r=0;_r<0x36;_r++){const _v=1-_r/0x35;for(let _s=0;_s<0xe;_s++){const _u=0.25-0.22*Math.cos((_s/0xe)*Math.PI*2);_uvs[_ui++]=_u;_uvs[_ui++]=_v;}}_0x100ce2.setAttribute("uv",new _0x757fab(_uvs,2));}for(let _0x31680e=0x0;_0x31680e<0x35;_0x31680e++)for(let _0x78257c=0x0;_0x78257c<0xe;_0x78257c++){let _0x1e8232=_0x31680e*0xe+_0x78257c,_0x5df16b=_0x31680e*0xe+(_0x78257c+0x1)%0xe,_0xd6dbb9=_0x1e8232+0xe,_0x4d1eb6=_0x5df16b+0xe;_0x212126["push"](_0x1e8232,_0x5df16b,_0xd6dbb9,_0x5df16b,_0x4d1eb6,_0xd6dbb9);}_0x100ce2["setIndex"](_0x212126);let _0x11852e=new _0x142f32(_0x100ce2,_0xf86ff7);return _0x11852e["frustumCulled"]=!0x1,_0x11852e["renderOrder"]=_0x823f4c,_0x11852e;}let _0x495439=_0x9bedc7(0x0,0x0,0x0),_0x258543=_0x9bedc7(0x0,0x0,0x0),_0x5c558e=_0x9bedc7(0x0,0x0,0x0),_0x3ec68e=_0x9bedc7(0x0,0x0,0x0);function _0x5ad553(_0x31a90b,_0x1e14d0,_0x19ed6a,_0x126168){let _0xa7f2e1=_0x31a90b["geometry"]["attributes"]["position"],_0x30f46c=0x0,_0x2d1254=0x0;for(let _0x1af950=0x0;_0x1af950<0x36;_0x1af950++){let _0x5d4242;if(_0x1af950<=0x30){let _0x22a02b=_0x1af950/0x30;_0x1e14d0["getPoint"](_0x22a02b,_0x495439),_0x1e14d0["getTangent"](_0x22a02b,_0x258543),_0x5d4242=_0x19ed6a(_0x22a02b),_0x1af950===0x30&&(_0x2d1254=_0x5d4242);}else{let _0x8eab14=(_0x1af950-0x30)/0x5*Math['PI']/0x2;_0x1e14d0["getPoint"](0x1,_0x495439),_0x1e14d0["getTangent"](0x1,_0x258543),_0x495439["addScaledVector"](_0x258543,_0x2d1254*Math['sin'](_0x8eab14)),_0x5d4242=_0x2d1254*Math["cos"](_0x8eab14);}_0x5c558e["copy"](_0x126168)["addScaledVector"](_0x258543,-_0x126168["dot"](_0x258543))['normalize'](),_0x3ec68e['crossVectors'](_0x258543,_0x5c558e);for(let _0x3270f0=0x0;_0x3270f0<0xe;_0x3270f0++){let _0xa39813=_0x3270f0/0xe*Math['PI']*0x2,_0x358c31=Math["cos"](_0xa39813)*_0x5d4242,_0x3a114c=Math["sin"](_0xa39813)*_0x5d4242;_0xa7f2e1["setXYZ"](_0x30f46c++,_0x495439['x']+_0x5c558e['x']*_0x358c31+_0x3ec68e['x']*_0x3a114c,_0x495439['y']+_0x5c558e['y']*_0x358c31+_0x3ec68e['y']*_0x3a114c,_0x495439['z']+_0x5c558e['z']*_0x358c31+_0x3ec68e['z']*_0x3a114c);}}_0xa7f2e1['needsUpdate']=!0x0;}let _0x56bdb6=(_0x49af17,_0xd55897,_0x17bf1b)=>{let _0x58c2d8=_0x3e624c((_0x17bf1b-_0x49af17)/(_0xd55897-_0x49af17),0x0,0x1);return _0x58c2d8*_0x58c2d8*(0x3-0x2*_0x58c2d8);},_0x5bfd17=_0x9bedc7(0x1,0x0,0x0),_0x219e20=_0x9bedc7(0x0,0x0,0x1),_0x16ed54=new _0x5da906([_0x9bedc7(0.3,0.36,-0.75),_0x9bedc7(0.82,0.2,-0.64),_0x9bedc7(1.16,0.3,-0.5),_0x9bedc7(1.3,0.58,-0.42),_0x9bedc7(1.46,0.8,-0.37),_0x9bedc7(1.66,0.87,-0.35)],!0x1,'catmullrom',0.5),_0x3f2bbb=_0x4a3711(_0x4da99e["tail"],0x1);_0x3f2bbb.geometry.setAttribute("color",new _0x757fab(new Float32Array(0x8dc),3));_0x52cd6d['add'](_0x3f2bbb);let _0x14a553=0x1,_tailRim=_0x4a3711(_0x4da99e["line"],0),
_tailUpG=_0x9bedc7(0,0.88,0.47),
_0x299c9f=_0x808cfb=>{
  _0x14a553=_0x808cfb;
  const _isG=_isGChar();
  const _isLP=_isLPChar();
  const _upVec=_isG?_tailUpG:_0x219e20;
  // Constant full radius through the outer half (t=0.28..1.0) so the hemispherical cap is 100% rounded (never pointed!)
  const _rFn=_0x5e5e04=>_isG
    ? 0.195*_0x14a553*(0.82+0.18*_0x56bdb6(0.0,0.28,_0x5e5e04))
    : 0.175*_0x14a553*(0.88+0.16*_0x56bdb6(0.0,0.35,_0x5e5e04));
  if(_isLP){
    _0x3f2bbb.visible=false;
    if(_tailRim) _tailRim.visible=false;
    if(_lpTailMesh){
      _lpTailMesh.visible=true;
      const _lpRFn=_isG
        ? (_t=>0.195*_0x14a553*(0.84+0.16*_0x56bdb6(0.0,0.28,_t)))
        : (_t=>0.195*_0x14a553*(0.92+0.14*_t));
      _updateLPTubeFlat(_lpTailMesh,_0x16ed54,8,5,_lpRFn,_upVec,true);
    }
  } else {
    _0x3f2bbb.visible=true;
    if(_lpTailMesh) _lpTailMesh.visible=false;
    _0x5ad553(_0x3f2bbb,_0x16ed54,_rFn,_upVec);
    if(_tailRim){
      _tailRim.visible=true;
      _0x5ad553(_tailRim,_0x16ed54,_t=>_rFn(_t)+0.028,_upVec);
    }
  }
};_0x52cd6d.add(_tailRim);_0x299c9f(0x1);let _0x1dd94c=_0x16ed54['points']["map"](_0x14ab7c=>_0x14ab7c['clone']()),_0xf2a2a3=[_0x9bedc7(0.3,0.36,-0.75),_0x9bedc7(0.84,0.15,-0.62),_0x9bedc7(1.22,0.12,-0.42),_0x9bedc7(1.44,0.12,-0.1),_0x9bedc7(1.46,0.12,0.26),_0x9bedc7(1.3,0.12,0.52)],_0x3d1076=0x0,_0x3f89e4=0x0,_0x214126=(_0x45bb29,_0x31e31e=0x0)=>{if(Math["abs"](_0x45bb29-_0x3d1076)<0.002&&Math['abs'](_0x31e31e-_0x3f89e4)<0.002)return;_0x3d1076=_0x45bb29,_0x3f89e4=_0x31e31e;let _0x325986=_0x45bb29*_0x45bb29*(0x3-0x2*_0x45bb29),_0xc15000=_0x16ed54['points']["length"];_0x16ed54['points']["forEach"]((_0x449413,_0x411ab7)=>{_0x449413["lerpVectors"](_0x1dd94c[_0x411ab7],_0xf2a2a3[_0x411ab7],_0x325986);let _0x1e0238=Math['max'](0x0,(_0x411ab7-(_0xc15000-0x3))/0x2);_0x449413['x']+=_0x31e31e*0.22*_0x1e0238*_0x1e0238,_0x449413['y']+=Math["abs"](_0x31e31e)*0.05*_0x1e0238;}),_0x299c9f(_0x14a553);},_0x1baa59={'L':_0x9bedc7(-0.25,1.5,0.19),'R':_0x9bedc7(0.25,1.5,0.19)},_0x1a69d5=0.16,_0x197275=0x1,_0x175e50={'L':_0x9bedc7(-0.23,0.11,0.76),'R':_0x9bedc7(0.23,0.11,0.76)},_0x43f46d={'L':_0x9bedc7(-0.46,1.1,0.9),'R':_0x9bedc7(0.46,1.1,0.9)};_0x4da99e['leg']=new _0x1861ae({'color':"#ffffff",'vertexColors':!0x0}),_0x4da99e["legTop"]=_0x4da99e["fur"]["clone"]();let _0x543c3a={};for(let _0x3ce210 of['L','R']){let _0x527eef=_0x4a3711(_0x4da99e["line"],0x1),_0xd4abac=_0x4a3711(_0x4da99e["leg"],0x2);_0x8245a5['add'](_0x527eef,_0xd4abac);let _0x256471=_0x21b5cf(0x1,_0x4da99e["legTop"]);_0x8245a5["add"](_0x256471);let _0x5130eb=new _0x270b47();_0x8245a5["add"](_0x5130eb);let _0x156162=_0x1dc943(_0x5130eb,_0x21b5cf(0x1,_0x4da99e["line"],0.216,0.118,0.325),0x0,-0.012,0.022),_0x26e955=_0x1dc943(_0x5130eb,_0x21b5cf(0x1,_0x4da99e["patch"],0.2,0.11,0.31),0x0,0x0,0x0);_0x156162["renderOrder"]=0x2,_0x26e955['renderOrder']=0x3,_0x543c3a[_0x3ce210]={'side':_0x3ce210,'rim':_0x527eef,'core':_0xd4abac,'foot':_0x5130eb,'root':_0x256471,'pos':_0x175e50[_0x3ce210]["clone"](),'to':_0x175e50[_0x3ce210]["clone"](),'from':_0x9bedc7(0x0,0x0,0x0),'tapAt':-0x3b9aca00,'landed':!0x0,'landedAt':-0x3b9aca00,'pending':null,'held':0x0,'mode':"rest"};
  const _lpa=_makeLPTubeMesh(6,6,_lpMats.arm,false);
  _lpa.visible=false;
  _0x8245a5.add(_lpa);
  _lpArms[_0x3ce210]=_lpa;
  const _lpp=_makeLPPawGroup(1.08,0.96,1.08);
  _lpp.visible=false;
  _0x5130eb.add(_lpp);
  _lpPaws[_0x3ce210]=_lpp;
}for(let _0x3130c0 of['L','R'])_0x543c3a[_0x3130c0]["core"]["geometry"]['setAttribute']("color",new _0x757fab(new Float32Array(0x8dc),0x3));let _0x607ce0=new _0x5b5420(),_0x5998e0=new _0x5b5420(),_0x3bb066=new _0x5b5420();function _0x366c4d(_0x3d37d0){
  const _pat=_0x3d37d0["pattern"]||"";
  const _isG=_pat.includes("ganutria")||_isGChar();
  const _furC=new _0x5b5420(_0x3d37d0["fur"]||"#8090a0");
  const _patchC=new _0x5b5420(_0x3d37d0["patch"]||_0x3d37d0["fur"]||"#f8f6ef");
  const _stripeC=new _0x5b5420(_0x3d37d0["stripe"]||_0x3d37d0["fur"]||"#2a1f16");
  const _tailBaseC=new _0x5b5420(_0x3d37d0["tail"]||_0x3d37d0["fur"]||"#8090a0");

  _0x607ce0.set(_0x3d37d0["legTop"]||_0x3d37d0["fur"]);
  _0x5998e0.set(_0x3d37d0["leg"]||_0x3d37d0["fur"]);
  const [_0x32ac3b,_0x4e5c1f]=_0x3d37d0["legFade"]||[0.5,0.5];
  _0x4da99e["legTop"]["color"].copy(_0x607ce0);

  for(const _0x139736 of ["L","R"]){
    const _0x5d086b=_0x543c3a[_0x139736]["core"]["geometry"]["attributes"]["color"];
    let _0x6280ff=0;
    for(let _0x5bd363=0;_0x5bd363<0x36;_0x5bd363++){
      const _t=_0x5bd363<=0x30?_0x5bd363/0x30:1;
      const _fade=_0x32ac3b===_0x4e5c1f?(_t<_0x32ac3b?0:1):_0x56bdb6(_0x32ac3b,_0x4e5c1f,_t);
      _0x3bb066.copy(_0x607ce0).lerp(_0x5998e0,_fade);
      if(_0x3d37d0.id==="void"||_0x3d37d0.id==="ganutria-cosmic"){
        // Set arm vertex colors to white so the dark cosmic texture & bright white shooting stars render at full brightness on both Cosmic Cat and Cosmic Ganutria!
        _0x3bb066.set("#ffffff");
      } else if(_isG){
        _0x3bb066.copy(_furC).lerp(_stripeC,_0x56bdb6(0.25,0.95,_t)*0.75);
      } else {
        // Minimalist white mittens on Bicolor, Tuxedo, and Ragdoll cats (clean legs without busy zebra bracelets!)
        if(_pat.includes("bicolor")||_pat.includes("tuxedo")||_pat.includes("ragdoll")){
          const _sock=_0x56bdb6(0.70,0.84,_t);
          _0x3bb066.lerp(_patchC,_sock);
        }
      }
      for(let _0xcc9a30=0;_0xcc9a30<0xe;_0xcc9a30++){
        _0x5d086b.setXYZ(_0x6280ff++,_0x3bb066.r,_0x3bb066.g,_0x3bb066.b);
      }
    }
    _0x5d086b.needsUpdate=true;
  }

  // Minimalist tail shading: soft tip or 2 gentle rings near the tip instead of busy stripes
  if(_0x3f2bbb && _0x3f2bbb.geometry && _0x3f2bbb.geometry.attributes.color){
    const _tAttr=_0x3f2bbb.geometry.attributes.color;
    let _ti=0;
    for(let _r=0;_r<0x36;_r++){
      const _t=_r<=0x30?_r/0x30:1;
      _0x3bb066.copy(_tailBaseC);
      if(_isG){
        _0x3bb066.copy(_furC).lerp(_tailBaseC,_0x56bdb6(0.0,0.5,_t)).lerp(_stripeC,_0x56bdb6(0.6,1.0,_t)*0.35);
      } else if(_pat.includes("tabby")||_pat.includes("bengal")){
        // Just 2 soft minimalist bands near the outer half + soft darker tail tip
        const _ring=Math.max(0,Math.sin((_t-0.35)*Math.PI*5))**2 * _0x56bdb6(0.35,0.48,_t) * (1-_0x56bdb6(0.75,0.85,_t));
        const _tip=_0x56bdb6(0.78,0.92,_t);
        _0x3bb066.lerp(_stripeC,Math.min(1,_ring*0.65+_tip*0.85));
      } else if(_pat.includes("points")||_pat.includes("chinchilla")||_pat.includes("soft-cream")){
        const _pt=_0x56bdb6(0.20,0.78,_t);
        _0x3bb066.copy(_furC).lerp(_tailBaseC,_pt);
      } else if(_pat.includes("tuxedo")){
        const _whiteTip=_0x56bdb6(0.82,0.92,_t);
        _0x3bb066.lerp(_patchC,_whiteTip*0.9);
      } else {
        const _tipShade=_0x56bdb6(0.65,0.98,_t);
        _0x3bb066.copy(_tailBaseC).lerp(_stripeC,_tipShade*0.35);
      }
      for(let _v=0;_v<0xe;_v++){
        _tAttr.setXYZ(_ti++,_0x3bb066.r,_0x3bb066.g,_0x3bb066.b);
      }
    }
    _tAttr.needsUpdate=true;
  }
}let _0x3f8121=_0x9bedc7(0x0,0x0,0x0),_0x4213c2=new _0x30df1e(_0x9bedc7(0x0,0x0,0x0),_0x9bedc7(0x0,0x0,0x0),_0x9bedc7(0x0,0x0,0x0)),_0x3ac277=_0x20873f=>_0x1a69d5*_0x31ccb0(1.6,0.8,_0x56bdb6(0x0,0.8,_0x20873f)),_0x27b112=_0x3cd704=>_0x3ac277(_0x3cd704)+_0x2c6aa1*_0x56bdb6(0.3,0.6,_0x3cd704),_0x2c6aa1=0.03;function _0xbcf8ca(_0x135329,_0x28ae6d){let _0x367bb2=_0x135329["side"]==='L'?-0x1:0x1,_0x31ca34=_0x3f8121["copy"](_0x135329["pos"]);_0x135329['foot']["position"]["copy"](_0x135329["pos"]),_0x31ca34['y']+=0.05*_0x197275,_0x31ca34['z']-=0.1*_0x197275;let _0x399243=_0x31ca34['x']-_0x28ae6d['x'],_0x39da21=_0x31ca34['z']-_0x28ae6d['z'],_0x10e8c6=_0x28ae6d['y']-_0x31ca34['y'],_0x45db7a=_0x3e624c(0x1-_0x10e8c6/1.25,0x0,0x1),_0x184d26=Math["hypot"](_0x399243,_0x39da21);_0x4213c2['v0']['copy'](_0x28ae6d),_0x4213c2['v2']["copy"](_0x31ca34),_0x4213c2['v1']["set"](_0x28ae6d['x']+_0x399243*0.5+_0x367bb2*(0.1*_0x45db7a+0.04*_0x184d26),_0x31ca34['y']+_0x10e8c6*(0.5-0.35*_0x45db7a)+0.16*_0x184d26,_0x28ae6d['z']+_0x39da21*0.5+0.08+0.45*_0x45db7a+0.1*_0x184d26);let _0x2ff913=_0x56bdb6(0.6,0x1,_0x184d26),_0x4ee7d2=0;{let _0x18b8af=_0x135329['foot']['children'][0x0];_0x18b8af["position"]["set"](0x0,-0.012-0.024*_0x4ee7d2,0.022*(0x1-_0x4ee7d2)),_0x18b8af["scale"]['set'](0.216-0.01*_0x4ee7d2,0.118,0.325-0.01*_0x4ee7d2);}_0x4213c2['v1']['z']=_0x31ccb0(Math["max"](_0x4213c2['v1']['z'],_0x31ca34['z']+0.32),_0x4213c2['v1']['z'],Math["max"](_0x2ff913,_0x4ee7d2)),_0x2c6aa1=_0x31ccb0(0.03,0.013,Math["max"](_0x2ff913,_0x4ee7d2));if(_isLPChar()){
    _0x135329["core"].visible=false;
    _0x135329["rim"].visible=false;
    _0x135329["root"].visible=false;
    if(_0x135329["foot"].children[0]) _0x135329["foot"].children[0].visible=false;
    if(_0x135329["foot"].children[1]) _0x135329["foot"].children[1].visible=false;
    const _la=_lpArms[_0x135329["side"]];
    const _lp=_lpPaws[_0x135329["side"]];
    const _isLPG=_isLPGChar();
    if(_la){
      _la.visible=true;
      const _armBase=_isLPG?0.128:0.175;
      _updateLPTubeFlat(_la,_0x4213c2,6,6,_t=>_armBase*_0x48e8dd["legThick"]*(1.08-0.16*_t),_0x5bfd17,false);
    }
    if(_lp){
      _lp.visible=true;
      const _sgn=_0x135329["side"]==="L"?-1:1;
      const _isRest=_0x135329["mode"]==="rest"&&_0x135329["pos"].y>0.42;
      _lp.rotation.set(_isRest?(_isLPG?0.22:0.28):0.08,_sgn*(_isRest?(_isLPG?-0.14:-0.22):0.05),_sgn*(_isRest?0.10:0));
    }
  } else {
    _0x135329["core"].visible=true;
    _0x135329["rim"].visible=true;
    _0x135329["root"].visible=true;
    if(_0x135329["foot"].children[0]) _0x135329["foot"].children[0].visible=true;
    if(_0x135329["foot"].children[1]) _0x135329["foot"].children[1].visible=true;
    if(_lpArms[_0x135329["side"]]) _lpArms[_0x135329["side"]].visible=false;
    if(_lpPaws[_0x135329["side"]]) _lpPaws[_0x135329["side"]].visible=false;
    _0x5ad553(_0x135329["core"],_0x4213c2,_0x3ac277,_0x5bfd17),_0x5ad553(_0x135329["rim"],_0x4213c2,_0x27b112,_0x5bfd17),_0x135329["root"]["position"]["copy"](_0x28ae6d),_0x135329["root"]["scale"]["setScalar"](_0x3ac277(0x0)*1.02);
  }}let _0x485335=[
  {id:"void",name:"MirrorCat · Cósmico",pattern:"cosmic",dark:true,fur:"#0d0b14",patch:"#1c1433",line:"#9b6bff",eye:"#c6ff4d",whisker:"#d5bfff",whiskerOut:"#9b6bff",stripe:"#271b47",inner:"#6f42c1",ear:"#151024",tail:"#151024"},
  {id:"ganutria",name:"Ganutria · Original",pattern:"ganutria",fur:"#B4968C",patch:"#E2D0C6",line:"#3E2A23",eye:"#181214",shut:"#3E2A23",whisker:"#D8C3B8",whiskerOut:"#8C7066",stripe:"#9E8076",inner:"#ECA2A8",ear:"#D4B4A7",tail:"#A68A7F",bean:"#F2A7B0"},
  {id:"ganutria-river",name:"Ganutria · Nutria de Río",pattern:"ganutria",fur:"#6E5246",patch:"#EFE3D4",line:"#2B1C16",eye:"#181214",shut:"#2B1C16",whisker:"#E6D5C6",whiskerOut:"#5C4238",stripe:"#5C4238",inner:"#E2959C",ear:"#826458",tail:"#5E4439",bean:"#E898A0"},
  {id:"ganutria-arctic",name:"Ganutria · Nutria Ártica",pattern:"ganutria",pale:true,fur:"#E8EEF4",patch:"#FFFFFF",line:"#5C6878",eye:"#3B8CE2",shut:"#5C6878",whisker:"#FFFFFF",whiskerOut:"#8C9AA8",stripe:"#CFD8E3",inner:"#F4B4C2",ear:"#DCE4EC",tail:"#CFD8E3",bean:"#F4ADC0"},
  {id:"ganutria-sakura",name:"Ganutria · Sakura Pastel",pattern:"ganutria",pale:true,fur:"#E2ACB6",patch:"#FDF0F3",line:"#5E3840",eye:"#2C181E",shut:"#5E3840",whisker:"#FFF5F7",whiskerOut:"#B87E8A",stripe:"#CE94A0",inner:"#F48CA0",ear:"#EABAC3",tail:"#CE94A0",bean:"#F27E96"},
  {id:"ganutria-golden",name:"Ganutria · Miel Dorada",pattern:"ganutria",fur:"#D89E5E",patch:"#FDF2DF",line:"#4E3018",eye:"#24160C",shut:"#4E3018",whisker:"#FFF8EC",whiskerOut:"#A87238",stripe:"#C28848",inner:"#F29E96",ear:"#E2AC70",tail:"#C28848",bean:"#F49C94"},
  {id:"ganutria-midnight",name:"Ganutria · Medianoche Lunar",pattern:"ganutria",dark:true,fur:"#1A2030",patch:"#DCE4F2",line:"#4E6288",eye:"#70C8FF",shut:"#4E6288",whisker:"#E8F0FC",whiskerOut:"#5A6E94",stripe:"#121724",inner:"#9682C4",ear:"#222A3E",tail:"#141926",bean:"#82CEFF"},
  {id:"ganutria-custom",name:"Ganutria · Personalizada",pattern:"ganutria",fur:"#B4968C",patch:"#E2D0C6",line:"#3E2A23",eye:"#181214",shut:"#3E2A23",whisker:"#D8C3B8",whiskerOut:"#8C7066",stripe:"#9E8076",inner:"#ECA2A8",ear:"#D4B4A7",tail:"#A68A7F",bean:"#F2A7B0"},
  {id:"lowpoly-peach",name:"Low-Poly · Durazno Original",pattern:"lowpoly",pale:true,fur:"#F1D7B9",patch:"#FAF5E9",sole:"#9E8B78",line:"#8B7B6B",eye:"#C67B39",pupil:"#161210",shut:"#7D5C46",whisker:"#8B7B6B",whiskerOut:"#8B7B6B",stripe:"#E0C19E",inner:"#F29CA7",ear:"#EED2B2",tail:"#E8C8A5"},
  {id:"lowpoly-cosmic",name:"✦ Low-Poly · MirrorCat Cósmico",pattern:"lowpoly",dark:true,fur:"#1B162B",patch:"#DDD3F6",sole:"#0F0C18",line:"#9B6BFF",eye:"#C6FF4D",pupil:"#0D0B14",shut:"#9B6BFF",whisker:"#C7B4F5",whiskerOut:"#9B6BFF",stripe:"#2C224A",inner:"#8A5AE0",ear:"#1B162B",tail:"#161224"},
  {id:"lowpoly-tuxedo",name:"Low-Poly · Esmoquin",pattern:"lowpoly",dark:true,fur:"#262A34",patch:"#F8F7F2",sole:"#7A7D85",line:"#6E737D",eye:"#E6AE32",pupil:"#101114",shut:"#B0B4BE",whisker:"#E6E4DC",whiskerOut:"#B8B6AE",stripe:"#1A1D24",inner:"#E69BA6",ear:"#23262F",tail:"#23262F"},
  {id:"lowpoly-orange",name:"Low-Poly · Naranja",pattern:"lowpoly",fur:"#EE9F54",patch:"#FFF4E2",sole:"#A6754B",line:"#8F5A2E",eye:"#529A44",pupil:"#161210",shut:"#804A1E",whisker:"#9C7B5C",whiskerOut:"#9C7B5C",stripe:"#D68238",inner:"#F2A3A0",ear:"#E69346",tail:"#E69346"},
  {id:"lowpoly-siamese",name:"Low-Poly · Siamés",pattern:"lowpoly",pale:true,fur:"#EFE5D5",patch:"#FAF6EE",sole:"#4A382E",line:"#6B5546",eye:"#5AA6E8",pupil:"#141110",shut:"#4A382E",whisker:"#8A7668",whiskerOut:"#8A7668",stripe:"#4B382D",inner:"#7A5B50",ear:"#433229",tail:"#433229"},
  {id:"lowpoly-arctic",name:"Low-Poly · Blanco Nieve",pattern:"lowpoly",pale:true,fur:"#F4F6FA",patch:"#FFFFFF",sole:"#B5BFC9",line:"#8A96A4",eye:"#58ACEC",pupil:"#141820",shut:"#7C8999",whisker:"#9CA6B2",whiskerOut:"#9CA6B2",stripe:"#DCE3EC",inner:"#F4B0BC",ear:"#ECEFF5",tail:"#E6EBF2"},
  {id:"lowpoly-custom",name:"Low-Poly · Personalizado",pattern:"lowpoly",pale:true,fur:"#F1D7B9",patch:"#FAF5E9",sole:"#9E8B78",line:"#8B7B6B",eye:"#C67B39",pupil:"#161210",shut:"#7D5C46",whisker:"#8B7B6B",whiskerOut:"#8B7B6B",stripe:"#E0C19E",inner:"#F29CA7",ear:"#EED2B2",tail:"#E8C8A5"},
  {id:"nebula",name:"Nebulosa · Astral",pattern:"bicolor",dark:true,fur:"#141026",patch:"#ece3ff",line:"#7c5cff",eye:"#6fe7ff",eye2:"#ff5fa2",whisker:"#f3ecff",whiskerOut:"#7c5cff",stripe:"#251d47",inner:"#c87aff"},
  {id:"eclipse",name:"Eclipse Solar",pattern:"points",mask:"#07050a",lid:"#07050a",shut:"#ffb52e",leg:"#07050a",legFade:[0.35,0.65],fur:"#282030",patch:"#07050a",line:"#ff7a3d",eye:"#ffb52e",whisker:"#ffe0b5",whiskerOut:"#ff7a3d",stripe:"#140e1a",inner:"#a83e24",ear:"#07050a",tail:"#07050a"},
  {id:"bengal",name:"Bengalí · Rosetado",pattern:"bengal",fur:"#E8A355",patch:"#FBF0DC",patchA:"#C86422",patchB:"#4A2612",stripe:"#4A2612",line:"#6E3B1B",eye:"#4FA648",whisker:"#FFF9F0",whiskerOut:"#6E3B1B",inner:"#ECA69E",ear:"#5C3016",tail:"#D4883C"},
  {id:"ragdoll",name:"Ragdoll · Bicolor Azul",pattern:"points ragdoll",pale:true,mask:"#5D6878",lid:"#5D6878",shut:"#3E4754",leg:"#F8F7F4",legTop:"#DCD4C8",legFade:[0.35,0.68],fur:"#F4EFE6",patch:"#FFFFFF",line:"#727A87",eye:"#569EE8",whisker:"#FFFFFF",whiskerOut:"#929AA6",stripe:"#5D6878",inner:"#F0B4BC",ear:"#5D6878",tail:"#5D6878"},
  {id:"tuxedo",name:"Esmoquin · Imperial",pattern:"tuxedo",dark:true,fur:"#15171C",patch:"#F9F8F4",line:"#7E848C",eye:"#E6AE32",whisker:"#F9F8F4",whiskerOut:"#D0CEC6",stripe:"#252930",inner:"#D8969E",ear:"#15171C",tail:"#15171C"},
  {id:"orange",name:"Naranja · Marmalade",pattern:"tabby",fur:"#F09B46",patch:"#FFF3DE",line:"#804616",eye:"#529A44",whisker:"#FFFAF0",stripe:"#C6621C",inner:"#F2A89C",ear:"#DF822C",tail:"#F09B46"},
  {id:"tabby",name:"Maine Coon · Atigrado",pattern:"tabby soft-bib",fur:"#967E66",patch:"#F4ECE1",line:"#3F3124",eye:"#98B844",whisker:"#F7F3EB",stripe:"#4A3828",inner:"#DDA49C",ear:"#4A3828",tail:"#826B54"},
  {id:"calico",name:"Calicó · Mi-ke Japonés",pattern:"calico",pale:true,fur:"#FAF8F2",patch:"#FAF8F2",patchA:"#EB8934",patchB:"#292522",tail:"#292522",line:"#827D70",eye:"#D49B2A",whisker:"#B5B0A2",whiskerOut:"#948F82",stripe:"#EB8934",inner:"#F2B4BA",ear:"#EB8934"},
  {id:"siamese",name:"Siamés · Seal Point",pattern:"points",mask:"#2C201B",lid:"#2C201B",shut:"#17100D",leg:"#2C201B",legFade:[0.34,0.64],fur:"#ECE2D0",patch:"#2C201B",line:"#4D3C30",eye:"#5AA6E8",whisker:"#F2EADC",whiskerOut:"#7A6858",stripe:"#2C201B",inner:"#4A372E",ear:"#261B17",tail:"#261B17"},
  {id:"silver",name:"Chinchilla · Plateado",pattern:"chinchilla",pale:true,fur:"#E6EBEF",patch:"#FFFFFF",line:"#6E7780",eye:"#3EA86E",whisker:"#A4ADB5",whiskerOut:"#828B94",stripe:"#8C96A0",inner:"#EAB4BA",ear:"#949EA8",tail:"#C5CED6"},
  {id:"blue",name:"Azul Ruso · Felpa",pattern:"smoke",fur:"#68788C",patch:"#8293A8",line:"#394452",eye:"#46A862",whisker:"#EEF2F6",whiskerOut:"#98A6B5",stripe:"#4D5A6B",inner:"#C498A0",ear:"#5C6B7E",tail:"#5C6B7E"},
  {id:"tortie",name:"Carey · Ámbar y Obsidiana",pattern:"tortie",dark:true,fur:"#241E1B",patch:"#241E1B",patchA:"#E07A30",patchB:"#F0B24C",tail:"#241E1B",line:"#88827A",eye:"#E6A832",whisker:"#ECE6DC",whiskerOut:"#4A3C34",stripe:"#E07A30",inner:"#C68E86",ear:"#241E1B"},
  {id:"white",name:"Angora · Blanco Heterocromía",pattern:"solid",pale:true,fur:"#FBFAF6",patch:"#FFFFFF",line:"#8A8679",eye:"#56A6E8",eye2:"#E2A632",whisker:"#B8B3A6",whiskerOut:"#9E998C",stripe:"#ECE8DE",inner:"#F4B4BC",ear:"#FBFAF6",tail:"#F5F2EA"},
  {id:"gray-white",name:"Británico · Azul y Blanco",pattern:"bicolor",fur:"#6E7A8A",patch:"#F8F7F3",line:"#3B4552",eye:"#E0942E",whisker:"#F8F7F3",stripe:"#566170",inner:"#D1A2A8",ear:"#6E7A8A",tail:"#5E6978"},
  {id:"orange-white",name:"Naranja y Blanco · Solar",pattern:"cap-bicolor",pale:true,fur:"#FAF7F0",patch:"#FAF7F0",patchA:"#EE9238",stripe:"#D4721E",line:"#824818",eye:"#66A642",whisker:"#FFFAF0",whiskerOut:"#C48C60",inner:"#F2A8AC",ear:"#EE9238",tail:"#EE9238"},
  {id:"cream",name:"Persa · Crema Durazno",pattern:"soft-cream",pale:true,fur:"#F5E0BC",patch:"#FFF9EE",line:"#9A7B54",eye:"#C4702B",whisker:"#B8A78A",whiskerOut:"#9E8C6E",stripe:"#D8AC74",inner:"#F2AEA8",ear:"#E4BC88",tail:"#E4BC88"},
  {id:"black-green",name:"Bombay · Ojos Jade",pattern:"smoke",dark:true,fur:"#121317",patch:"#1F2229",line:"#828890",eye:"#6AC454",whisker:"#A8ADB5",whiskerOut:"#252830",stripe:"#090A0C",inner:"#4A3D42",ear:"#121317",tail:"#0E0F12"},
  {id:"black-blue",name:"Pantera · Ojos Zafiro",pattern:"smoke",dark:true,fur:"#11131A",patch:"#1E2330",line:"#7E8896",eye:"#58ACEC",whisker:"#A6B0BE",whiskerOut:"#222836",stripe:"#08090D",inner:"#453E4D",ear:"#11131A",tail:"#0C0E14"},
  {id:"black-gold",name:"Bombay · Ojos Cobre",pattern:"smoke",dark:true,fur:"#151210",patch:"#26201C",line:"#8C857D",eye:"#EBA82E",whisker:"#B0A89E",whiskerOut:"#29231E",stripe:"#0A0807",inner:"#523E3A",ear:"#151210",tail:"#100D0C"},
  {id:"custom",name:"Personalizado",pattern:"bicolor",fur:"#151515",patch:"#F8F6EF",line:"#8B8F86",eye:"#E2B93B",whisker:"#F4F4EE",stripe:"#151515",inner:"#E6A6A0"}
],_0x51ad1f=[['浅色桌面',"transparent",'#e9ebb6'],["深色桌面","#1f2226","#454c57"],["蓝色桌面","#2f5d8a","#454c57"],['照片桌面',"linear-gradient(135deg,#3b2f4a,#b8693f 55%,#e9c46a)","#454c57"]];_0x4da99e["shut2"]=_0x4da99e["shut"]["clone"]();function _0x1a7058(_0xcdabee){let _0x4528b5=_0x485335[_0xcdabee];for(let _0x2ed62a of["fur",'patch',"line",'eye','whisker',"stripe","inner"])_0x4da99e[_0x2ed62a]["color"]['set'](_0x4528b5[_0x2ed62a]);_0x4da99e["body"]["color"]["set"]("#ffffff"),_0x4da99e["ear"]["color"]['set'](_0x4528b5["ear"]||_0x4528b5['fur']),_0x4da99e['eye2']["color"]["set"](_0x4528b5['eye2']||_0x4528b5["eye"]),_0x4da99e["pupil"]["color"]["set"](_0x4528b5["pupil"]||"#0b0b0b"),_0x4da99e["pupil2"]["color"]['set'](_0x4528b5['pupil2']||_0x4528b5["pupil"]||"#0b0b0b"),_0x2f8892(_0x4528b5),_0x4da99e["lid"]["color"]['set'](_0x4528b5["lid"]||_0x4528b5["fur"]),_0x366c4d(_0x4528b5),_0x57fbfb["forEach"](_0x341508=>_0x341508["pivot"]["scale"]['setScalar'](0.78));{let _0x7e22f7=!!_0x4528b5["pale"]||_0x4528b5["fur"]==="#f8f6ef",_0x4885b9=_0x7e22f7?"#b5b1a2":'#f1eee2',_0x3bb95c=_0x7e22f7?0.7:0x1;_0x5a6c6b["uniforms"]["rim"]["value"]["set"](_voidState.active?_voidState.accent:_0x4885b9),_0x439e0b=_voidState.active?1.65:_0x3bb95c;}_0x4da99e['shut']['color']["set"](_0x4528b5["shut"]||_0x4528b5["eye"]),_0x4da99e['shut2']["color"]['set'](_0x4528b5['shut']||_0x4528b5['eye2']||_0x4528b5["eye"]),_0x4da99e["whiskerOut"]['color']['set'](_0x4528b5["whiskerOut"]||_0x4528b5["line"]),_0x3bded5["visible"]=!0x1,_0x1c62fe["visible"]=!0x1,_0x1bffe0["set"](_0x4528b5["eye"]),[..._0x522b6c["querySelectorAll"]("#coats button")]["forEach"]((_0x1e9eab,_0x39f052)=>_0x1e9eab['setAttribute']('aria-pressed',_0x39f052===_0xcdabee));}function _0x50369c(_0x163609){_0x522b6c["style"]["background"]=_0x51ad1f[_0x163609][0x1],_0x3518e3["color"]["set"](_0x51ad1f[_0x163609][0x2]),[..._0x522b6c["querySelectorAll"]("#walls button")]['forEach']((_0xc6f064,_0x977e23)=>_0xc6f064["setAttribute"]("aria-pressed",_0x977e23===_0x163609));}_0x485335["forEach"]((_0xdc0156,_0x599f1a)=>{let _0x4c838e=document['createElement']("button");_0x4c838e["type"]="button",_0x4c838e["innerHTML"]="<span class=\"sw\" style=\"background:"+_0xdc0156['fur']+"\"></span>"+_0xdc0156["name"],_0x4c838e["onclick"]=()=>_0x1a7058(_0x599f1a),_0x2a742e("coats")["appendChild"](_0x4c838e);}),_0x51ad1f["forEach"]((_0x4886b1,_0x5df958)=>{let _0x1772d6=document['createElement']('button');_0x1772d6['type']="button",_0x1772d6["innerHTML"]='<span\x20class=\x22sw\x22\x20style=\x22background:'+_0x4886b1[0x1]+"\"></span>"+_0x4886b1[0x0],_0x1772d6["onclick"]=()=>_0x50369c(_0x5df958),_0x2a742e("walls")['appendChild'](_0x1772d6);});let _0x55c214=[["headSize",'头的大小',0.75,1.5,0.86],["headW","头的宽度",0.8,1.35,0.94],["headH","头的高度",0.75,1.25,1.01],["neck","头的高低",-0.3,0.3,0.02],["neckW",'脖子宽度',0.8,2.2,1.31],["earSize","耳朵大小",0.5,1.6,1.05],["earSpread","耳朵间距",0.6,1.4,0.95],['eyeSize',"眼睛大小",0.6,1.8,1.2],["eyeSpread","眼睛间距",0.6,1.5,0.9],["eyeY","眼睛高低",-0.25,0.4,0.31],["eyeTilt",'眼睛角度',-0.7,0.7,-0.08],['bodyW',"身体宽度",0.7,1.5,0.86],["bodyH","身体高度",0.8,1.3,0.98],["legThick","腿的粗细",0.5,1.7,0.97],["legGap","两腿间距",0.5,1.8,0x1],["footSize","脚的大小",0.6,1.7,0.89],["tailThick","尾巴粗细",0.4,1.7,0.73],["shoulderW",'脖子下方宽度',0.8,1.6,1.15],["whiskY","胡子高低",-0.15,0.25,0.08]],_0x48e8dd={};_0x55c214['forEach'](([_0x1abc16,,,,_0x5cc181])=>_0x48e8dd[_0x1abc16]=_0x5cc181);function _0x5b5b4c(){_0x352e95["scale"]["set"](_0x48e8dd["headSize"]*_0x48e8dd["headW"]*(_isGChar()?1.14:(_isLPChar()?1:1.05)),_0x48e8dd["headSize"]*_0x48e8dd["headH"]*(_isGChar()?0.88:1),_0x48e8dd["headSize"]),_0x147ba5['forEach']((_0x5212dc,_0x571d43)=>{let _0x2af924=_0x571d43?0x1:-0x1;_0x5212dc['position']['x']=_0x2af924*0.46*_0x48e8dd["earSpread"],(_voidState.character==="ganutria"?_0x5212dc['scale']["set"](_0x48e8dd['earSize']*1.16,_0x48e8dd['earSize']*0.76,_0x48e8dd['earSize']):_0x5212dc['scale']["setScalar"](_0x48e8dd['earSize']));}),_0x2cba03=_0x48e8dd["neckW"],_0x2dc2a1=_0x48e8dd["shoulderW"],_0x4f4f3b(),_0x225c39["forEach"](_0x3dfb28=>_0x5c154c(_0x3dfb28['mesh'],_0x3dfb28['x']*0.8,_0x3e624c(_0x48e8dd["eyeY"]+0.3,0.34,0.5)-Math["abs"](_0x3dfb28['x'])*0.25,0.04,0.09,0x0,0.006)),_0x57fbfb["forEach"](_0x3d7554=>{let _0x5600dd=_0x3d7554['s']*0.4,_0x4ebb71=_0x48e8dd["eyeY"]*0.35-0.2+_0x48e8dd["whiskY"]-_0x3d7554['i']*0.085,_0x15e0d5=_0x3b417[0x2]*Math["sqrt"](Math["max"](0.03,0x1-(_0x5600dd/_0x3b417[0x0])**0x2-(_0x4ebb71/_0x3b417[0x1])**0x2));if(_voidState.character==="ganutria"){const _gy=-0.06-_0x3d7554["i"]*0.09,_gx=_0x3d7554["s"]*0.54,_gz=_0x3b417[2]*Math.sqrt(Math.max(0.03,1-(_gx/_0x3b417[0])**2-(_gy/_0x3b417[1])**2));_0x3d7554["pivot"]["position"]["set"](_gx,_gy,_gz+0.01);_0x3d7554["pivot"]["rotation"]["set"](0,-_0x3d7554["s"]*0.10,_0x3d7554["s"]*(0.05-_0x3d7554["i"]*0.13));}else{_0x3d7554["pivot"]["position"]["set"](_0x5600dd,_0x4ebb71-0.06,_0x15e0d5+0.014),_0x3d7554["pivot"]["rotation"]["set"](0x0,-_0x3d7554['s']*0.42,_0x3d7554['s']*(0.14-_0x3d7554['i']*0.20));}}),_0xf20c22["forEach"]((_0x40a504,_0x5894b1)=>{_0x40a504["position"]['x']=(_0x5894b1?0x1:-0x1)*0.6*_0x48e8dd["bodyW"],_0x40a504["scale"]["setScalar"](_0x48e8dd["footSize"]);}),_0x1a69d5=(_isGChar()?0.112:0.155)*_0x48e8dd["legThick"],_0x197275=_0x48e8dd["footSize"]*(_isGChar()?0.78:1.02);for(let _0x3da579 of['L','R']){if(_isGChar()){_0x543c3a[_0x3da579]["foot"]["scale"]["set"](_0x48e8dd["footSize"]*0.72,_0x48e8dd["footSize"]*0.82,_0x48e8dd["footSize"]*0.82);}else if(!_isLPChar()){_0x543c3a[_0x3da579]["foot"]["scale"]["set"](_0x48e8dd["footSize"]*1.08,_0x48e8dd["footSize"]*1.16,_0x48e8dd["footSize"]*0.98);}else{_0x543c3a[_0x3da579]["foot"]["scale"]['setScalar'](_0x48e8dd["footSize"]);}}for(let _0xd2425d of['L','R']){let _0x418f49=_0xd2425d==='L'?-0x1:0x1;{const _isG=_isGChar(),_isLP=_isLPChar(),_isLPG=_isLPGChar();const _gOffX=_isG?0.12*_0x33d11f:0;_0x1baa59[_0xd2425d]['x']=_isG?(_gOffX+_0x418f49*(_isLPG?0.46:0.36)*_0x48e8dd["bodyW"]):(_isLP?_0x418f49*0.56*_0x48e8dd["bodyW"]:_0x418f49*0.44*_0x48e8dd["bodyW"]);_0x1baa59[_0xd2425d]['y']=(_isLPG?1.24:(_isG?1.08:(_isLP?1.24:1.08)))*_0x48e8dd["bodyH"];_0x1baa59[_0xd2425d]['z']=_isG?(_isLPG?0.26:0.42):(_isLP?0.36:0.32);_0x175e50[_0xd2425d]['x']=_isG?(_gOffX+_0x418f49*(_isLPG?0.36:0.28)*_0x48e8dd["bodyW"]):(_isLP?_0x418f49*0.50*_0x48e8dd["bodyW"]:_0x418f49*0.38*_0x48e8dd["bodyW"]);_0x175e50[_0xd2425d]['y']=_isLPG?0.80:(_isG?0.68:(_isLP?0.72:0.64));_0x175e50[_0xd2425d]['z']=_isG?0.66:(_isLP?0.70:0.66);_0x43f46d[_0xd2425d]['x']=_isG?(_gOffX+_0x418f49*0.30*_0x48e8dd["bodyW"]):_0x418f49*0.46*_0x48e8dd["legGap"];_0x43f46d[_0xd2425d]['y']=(_isG?0.62:0.86)*_0x48e8dd['bodyH'];if(_0xf20c22){_0xf20c22.forEach((f,fi)=>{const _fs=fi===0?-1:1;f.position.set(_fs*0.50*_0x48e8dd["bodyW"],0.12,0.36);f.scale.setScalar(_0x48e8dd["footSize"]*1.10);});}if(_gHindFeet){_gHindFeet.forEach(hf=>{hf.group.position.x=hf.s*0.56*_0x48e8dd["bodyW"];hf.group.position.y=0.26*(_0x48e8dd["footSize"]/0.78);hf.group.position.z=0.52;hf.group.scale.setScalar(_0x48e8dd["footSize"]*0.84);});}if(_lpgHindFeet){_lpgHindFeet.forEach(hf=>{hf.group.position.x=hf.s*0.58*_0x48e8dd["bodyW"];hf.group.position.y=0.29*(_0x48e8dd["footSize"]/0.78);hf.group.position.z=0.58;hf.group.scale.setScalar(_0x48e8dd["footSize"]*0.84);});}if(_lpHindFeet){_lpHindFeet.forEach(hf=>{hf.group.position.x=hf.s*0.52*_0x48e8dd["bodyW"];hf.group.position.y=0.13*(_0x48e8dd["footSize"]/0.92);hf.group.scale.setScalar(_0x48e8dd["footSize"]*0.98);});}}}_0x299c9f(_0x48e8dd['tailThick']),_0x2a742e("shapeOut")["value"]=_0x55c214["filter"](([_0x40d19c,,,,_0x462c30])=>_0x48e8dd[_0x40d19c]!==_0x462c30)["map"](([_0x3c088e])=>_0x3c088e+'='+_0x48e8dd[_0x3c088e])['join']('\x20')||'默认';}_0x55c214['forEach'](([_0x194b61,_0x370486,_0x50d268,_0x5191b8,_0x36cb5e])=>{let _0x4ebf74=document['createElement']("label");_0x4ebf74['style']['cssText']='display:flex;flex-direction:column;font-size:13px;color:var(--muted)',_0x4ebf74["textContent"]=_0x370486;let _0x4e60f9=document["createElement"]("input");_0x4e60f9["type"]='range',_0x4e60f9['id']="sh-"+_0x194b61,_0x4e60f9['min']=_0x50d268,_0x4e60f9["max"]=_0x5191b8,_0x4e60f9["step"]=0.01,_0x4e60f9['value']=_0x36cb5e,_0x4e60f9["oninput"]=()=>{_0x48e8dd[_0x194b61]=+_0x4e60f9["value"],_0x5b5b4c();},_0x4ebf74["appendChild"](_0x4e60f9),_0x2a742e("sliders")["appendChild"](_0x4ebf74);}),_0x2a742e("btnResetShape")["onclick"]=()=>{_0x55c214["forEach"](([_0x5294a9,,,,_0x136fd0])=>{_0x48e8dd[_0x5294a9]=_0x136fd0,_0x2a742e('sh-'+_0x5294a9)["value"]=_0x136fd0;}),_0x5b5b4c();},_0x2a742e("btnCopy")['onclick']=()=>{let _0x66a201=_0x2a742e('shapeOut'),_0x52a0bb=_0x2a742e("copied");_0x66a201['select'](),(navigator["clipboard"]?navigator['clipboard']["writeText"](_0x66a201['value']):Promise["reject"]())["then"](()=>_0x52a0bb["textContent"]="已复制，发给我就行",()=>_0x52a0bb['textContent']="请手动复制下面这行");};let _0x4ef56d={'last':performance["now"](),'lastKey':-0x3b9aca00,'lastMouse':-0x3b9aca00,'lastInput':performance["now"](),'sleepAt':0x0,'down':new Map(),'thump':0x0,'thumpSide':0x0,'jolt':-0x3b9aca00,'rate':0x0,'turn':0x0,'nod':0x0,'tilt':0x0,'lid':0x0,'blinkAt':performance["now"]()+0x9c4,'blinkUntil':0x0,'happyUntil':0x0,'bounceAt':-0x3b9aca00,'act':null,'actUntil':0x0,'nextAct':performance["now"]()+0x1770,'gazeX':0x0,'gazeY':0x0,'pointer':null,'phase':0x0,'lastSide':'L','alt':'L','spin':0x0,'spinning':!0x1,'mouseDown':!0x1,'wigX':0x0,'wigZ':0x0,'lidDir':0x1,'mouseLean':0x0,'sx':0x0,'fwd':0x0,'fwdGoal':0x0,'demoMouse':0x0,'chips':[],'lastWheel':-0x3b9aca00,'wheelAt':-0x3b9aca00,'wheelDir':0x1,'pupil':0x1},_0x38ed11=_0x4f4cca=>_0x4ef56d['sleepAt']&&_0x4f4cca>_0x4ef56d["sleepAt"];_0x1bfb35["get"]("eyes")==="shut"&&(_0x4ef56d['blinkUntil']=0x9184e72a000,_0x4ef56d["blinkAt"]=0x5af3107a4000),_0x1bfb35["get"]("eyes")==="happy"&&(_0x4ef56d["happyUntil"]=0x9184e72a000),_0x1bfb35["get"]("coat")&&setTimeout(()=>_0x1a7058(+_0x1bfb35["get"]("coat")),0x0),_0x1bfb35['get']("wall")&&setTimeout(()=>_0x50369c(+_0x1bfb35["get"]("wall")),0x0);let _0x7c2c9b=()=>{_0x4662fc&&!_0x266b8c&&!_0x3cda38&&(clearTimeout(_0x4662fc),_0x4662fc=0x0,_0x3e6943=-0x3b9aca00,_0x4a0c85=requestAnimationFrame(_0x276516));},_0x2b1758=_0x1bfb35['get']("sleep")?_0x1bfb35["get"]("sleep")*0x3e8:(_0x575f4a["sleepMinutes"]||0x5)*0xea60,_0x1af592=document["createElement"]("div");_0x1af592["className"]="zzz",_0x1af592["innerHTML"]="<span>Z</span><span>Z</span><span>Z</span>",_0x522b6c['appendChild'](_0x1af592);let _0x9c7272=_0x2603b4=>{_0x7c2c9b(),_0x4ef56d["sleepAt"]&&(_0x4ef56d["sleepAt"]=0x0,_0x4ef56d['blinkUntil']=_0x2603b4+0x140,_0x4ef56d["blinkAt"]=_0x2603b4+0x26c,_0x4ef56d["wokeAt"]=_0x2603b4,_0x4ef56d['bounceAt']=_0x2603b4+0x96),_0x4ef56d["lastInput"]=_0x2603b4;};function _0x5422bf(_0x20e53a,_0x600044){_0x20e53a["landed"]=!0x0,_0x20e53a["landedAt"]=_0x600044,_0x4ef56d["thump"]=0x1,_0x4ef56d["thumpSide"]=_0x20e53a["side"]==='L'?-0x1:0x1,_0x4ef56d['jolt']=_0x600044;let _0x23d63e=_0x20e53a["pending"];if(_0x20e53a['pending']=null,_0x23d63e&&(_0x23d63e["glow"]=0x1,_0x23d63e["down"]=_0x4ef56d["down"]['has'](_0x23d63e['code']),_0x1c3e4e(_0x23d63e),!_0x23d63e['down'])){let _0x42e530=_0x4ef56d["chips"][_0x4ef56d["chips"]["length"]-0x1];setTimeout(()=>_0x42e530['gone']=performance["now"](),0xa0);}}function _0x3ff091(_0x5e39c9,_0x5c50c5,_0x1f29c1,_0x58ce95,_0x114b8c){let _0x2eecad=_0x543c3a[_0x5e39c9];_0x2eecad['landed']||_0x5422bf(_0x2eecad,_0x58ce95),_0x2eecad['mode']==='up'&&_0x2eecad['pos']["copy"](_0x43f46d[_0x5e39c9]),_0x2eecad["from"]["copy"](_0x2eecad["pos"]),_0x2eecad['to']["set"](_0x5c50c5,0.29000000000000004,_0x1f29c1),_0x2eecad["tapAt"]=_0x2eecad["mode"]==='up'?_0x58ce95-0x1e:_0x58ce95,_0x2eecad["landed"]=!0x1,_0x2eecad['pending']=_0x114b8c||null,_0x2eecad["mode"]="key",_0x4ef56d['lastKey']=_0x58ce95,_0x2ded77=_0x58ce95,_0x4ef56d["rate"]=Math["min"](0xc,_0x4ef56d["rate"]+0x1),_0x4ef56d["lastSide"]=_0x5e39c9;}function _0x10a516(_0x11109d,_0x2a9b70=performance["now"]()){if(_0x4ef56d["down"]["has"](_0x11109d))return;_0x9c7272(_0x2a9b70);let _0x207fee=_0x1dca4a["get"](_0x11109d),_0x10dee2,_0x2fc9ec,_0x319682;_0x10dee2=(!_isGChar()&&_0x11109d==="Space"&&_0x2a9b70-_0x4ef56d["lastMouse"]<0x640)?(_0x43a647==='L'?'R':'L'):_0x4f8ddc(_0x11109d),_0x207fee?(_0x2fc9ec=_0x207fee['x'],_0x319682=_0x207fee['z'],_0x11109d==='Space'&&(_0x2fc9ec+=(_0x10dee2==='L'?-0x1:0x1)*0.3)):(_0x2fc9ec=(_0x10dee2==='L'?-0x1:0x1)*0.8,_0x319682=_0x1c0a90['z0']+0.55),_0x4ef56d["down"]["set"](_0x11109d,_0x10dee2),_0x3ff091(_0x10dee2,_0x2fc9ec,_0x319682,_0x2a9b70,_0x207fee),_0x543c3a[_0x10dee2]['held']=0x1;}function _0x2e342e(_0x94afa6){let _0x47a7f8=_0x4ef56d["down"]["get"](_0x94afa6);if(!_0x47a7f8)return;_0x4ef56d['down']["delete"](_0x94afa6);let _0x5552d9=_0x1dca4a['get'](_0x94afa6);_0x5552d9&&(_0x5552d9["down"]=!0x1),[..._0x4ef56d["down"]["values"]()]['includes'](_0x47a7f8)||(_0x543c3a[_0x47a7f8]['held']=0x0);let _0x790994=performance['now']();_0x4ef56d["chips"]["forEach"](_0x31054e=>{_0x31054e['code']===_0x94afa6&&!_0x31054e["gone"]&&(_0x31054e["gone"]=_0x790994);});}let _0x494ebf=_0x575f4a["keyLabels"]!==!0x1;function _0x1c3e4e(_0x3761ed){let _0x4355ee=document['createElement']("div");_0x4355ee['className']="chip",_0x494ebf||(_0x4355ee["style"]['display']="none"),_0x4355ee["style"]["opacity"]="0";let _cw=_0x522b6c["clientWidth"]||320,_ch=_0x522b6c["clientHeight"]||290;_0x6c8938["set"](_0x3761ed['x'],0.75,_0x3761ed['z'])["project"](_0x794f87),_0x4355ee["style"]["left"]=(_0x6c8938['x']+1)/2*_cw+"px",_0x4355ee["style"]["top"]=(1-_0x6c8938['y'])/2*_ch+"px",_0x4355ee["textContent"]=_0x3761ed['label'],_0x522b6c["appendChild"](_0x4355ee),_0x4ef56d["chips"]["push"]({'el':_0x4355ee,'k':_0x3761ed,'code':_0x3761ed["code"],'born':performance["now"](),'gone':0x0});}let _0x46d43e=!0x1,_0x1e0f3d=()=>{_0x46d43e&&(_0x46d43e=!0x1,_0x2a742e("btnDemo")['textContent']="播放演示",_0x2388b5["textContent"]='正在跟随你的键盘',[..._0x4ef56d["down"]['keys']()]["forEach"](_0x2e342e));},_0x33dd0b=null;_0x11cc8f('pointermove',_0x43f2dd=>{let _0x19de08=_0x522b6c["getBoundingClientRect"]();if(_0x4ef56d["pointer"]={'x':(_0x43f2dd["clientX"]-_0x19de08['left'])/_0x19de08['width']*0x2-0x1,'y':(_0x43f2dd["clientY"]-_0x19de08["top"])/_0x19de08["height"]*0x2-0x1},_0x43f2dd["pointerType"]!=="touch"){if(_0x33dd0b){let _0x56231f=_0x43f2dd["clientX"]-_0x33dd0b['x'],_0x1efa91=_0x43f2dd["clientY"]-_0x33dd0b['y'];if(Math["abs"](_0x56231f)+Math["abs"](_0x1efa91)>0x2){let _0xddd4e7=performance["now"]();if(_0xddd4e7<(_0x4ef56d.forcedActUntil||0))return;_0x9c7272(_0xddd4e7),_0x4ef56d["lastMouse"]=_0xddd4e7,_0x4ef56d['wigX']=_0x3e624c(_0x4ef56d['wigX']+_0x56231f*0.004,-0.16,0.16),_0x4ef56d["wigZ"]=_0x3e624c(_0x4ef56d['wigZ']+_0x1efa91*0.004,-0.12,0.12);}}_0x33dd0b={'x':_0x43f2dd["clientX"],'y':_0x43f2dd["clientY"]};}});let _0x1715a9=new _0x508e74(),_0x2a2999=new _0x20bd8f(),_0x1ecda9=_0x16e2d0=>{if(!_0x522b6c["contains"](_0x16e2d0["target"])||_0x16e2d0['target']["closest"]&&_0x16e2d0['target']['closest']('button,\x20input,\x20a'))return 0x0;let _0x5e72cd=_0x4dafe6['domElement']["getBoundingClientRect"]();return _0x2a2999["set"]((_0x16e2d0["clientX"]-_0x5e72cd['left'])/_0x5e72cd["width"]*0x2-0x1,-((_0x16e2d0['clientY']-_0x5e72cd["top"])/_0x5e72cd["height"]*0x2-0x1)),_0x1715a9['setFromCamera'](_0x2a2999,_0x794f87),(_0x8245a5.updateMatrixWorld(true),_0x1715a9['intersectObject'](_0x567095,!0x0)["some"](_h=>{for(let _o=_h.object;_o;_o=_o.parent)if(!_o.visible)return false;return true;}))?(_0x6c8938['setFromMatrixPosition'](_0x352e95["matrixWorld"])['project'](_0x794f87),_0x2a2999['x']>_0x6c8938['x']?-0x1:0x1):0x0;};_0x11cc8f("pointerdown",_0x25ee96=>{if(_0x25ee96.button!==0)return;let _0x26a539=performance['now'](),_0x5617c0=_0x1ecda9(_0x25ee96);_0x5617c0&&(_0x9c7272(_0x26a539),_0x4ef56d["pet"]=!0x0,_0x4ef56d["petSide"]=_0x5617c0,_0x4ef56d["happyUntil"]=0x38d7ea4c68000);}),_0x11cc8f('pointerout',_0x1ce7ca=>{!_0x1ce7ca["relatedTarget"]&&!_0x51e139&&(_0x4ef56d['pointer']=null);});let _0x23e961=()=>{_0x4ef56d["pet"]&&(_0x4ef56d["pet"]=!0x1,_0x4ef56d["happyUntil"]=performance['now']()+0x384);},_0x1732a0=(_0x47b40d,_0x1d72ac=performance["now"]())=>{_0x9c7272(_0x1d72ac),_0x4ef56d["lastMouse"]=_0x1d72ac,_0x4ef56d['lastWheel']=_0x1d72ac,(_0x1d72ac-_0x4ef56d["wheelAt"]>0xaa||_0x47b40d!==_0x4ef56d["wheelDir"])&&(_0x4ef56d['wheelAt']=_0x1d72ac,_0x4ef56d["wheelDir"]=_0x47b40d);};_0x11cc8f("wheel",_0x2e381b=>{_0x2e381b["deltaY"]&&_0x1732a0(Math["sign"](_0x2e381b["deltaY"]));},{'passive':!0x0}),_0x11cc8f('pointerup',_0x23e961),_0x11cc8f('pointercancel',_0x23e961),_0x11cc8f("blur",_0x23e961),_0x11cc8f("pointermove",_0x49798f=>{_0x4ef56d["pet"]&&_0x49798f["buttons"]===0x0&&_0x23e961();}),_0x2a742e("btnDemo")["onclick"]=()=>{_0x46d43e?_0x1e0f3d():(_0x46d43e=!0x0,_0x1e121a=0x0,_0x1925c5=performance["now"]()+0x12c,_0x2a742e('btnDemo')["textContent"]="停止演示",_0x2388b5["textContent"]="演示中，敲任意键接管");},_0x2a742e("btnSleep")['onclick']=()=>{_0x1e0f3d(),_startPreSleep(performance["now"]());},_0x2a742e('btnSpin')["onclick"]=()=>{_0x4ef56d["spinning"]=!0x0,_0x4ef56d["spin"]=0x0;};let _0x1e121a=0x0,_0x1925c5=performance['now']()+0x384,_0x578443=null,_0x259bd9=!0x1;function _0x5256a3(_0x14a3df){if(!_0x46d43e||_0x14a3df<_0x1925c5)return;if(_0x578443){_0x2e342e(_0x578443),_0x578443=null,_0x1925c5=_0x14a3df+_0x421df4(0x46,0xaa),_0x259bd9&&(_0x259bd9=!0x1,_0x1925c5=_0x14a3df+0x1838,_0x4ef56d['demoMouse']=_0x14a3df+0x11f8,_0x4ef56d["lastMouse"]=_0x14a3df);return;}let _0x1fe55b='hello\x20xiaozhi\x20'[_0x1e121a++],_0x34fdaf=_0x1fe55b==='\x20'?"Space":"Key"+_0x1fe55b['toUpperCase']();_0x10a516(_0x34fdaf,_0x14a3df),_0x578443=_0x34fdaf,_0x1925c5=_0x14a3df+_0x421df4(0x50,0x82),_0x1e121a>=0xe&&(_0x1e121a=0x0,_0x259bd9=!0x0);}let _0x1a910b=_0x9bedc7(0x0,0x0,0x0),_0x6c8938=_0x9bedc7(0x0,0x0,0x0),_0x32166c=_0x9bedc7(0x0,0x0,0x0);function _0x276516(){let _0x1b8b94=performance["now"](),_0x9379f9=Math["min"](0x1,(_0x1b8b94-_0x4ef56d["last"])/0x3e8),_0x3adccb=Math["min"](0.05,_0x9379f9);_0x4ef56d["last"]=_0x1b8b94;let _0x447f90=_0x3eb340=>0x1-Math["exp"](-_0x3adccb*_0x3eb340);_0x5256a3(_0x1b8b94),!_0x4ef56d["sleepAt"]&&!_0x46d43e&&_0x1b8b94-_0x4ef56d['lastInput']>_0x2b1758&&_startPreSleep(_0x1b8b94),_0x1bfb35["get"]("pose")&&(_0x4ef56d["act"]=_0x1bfb35["get"]('pose'),_0x4ef56d["actUntil"]=_0x1b8b94+(+_0x1bfb35["get"]("left")||0x384));let _0x540b93=_0x1b8b94-_0x4ef56d["lastKey"]<0xbb8,_0x1e1062=_0x1bfb35['has']("hover")||_0x1b8b94-_0x4ef56d["lastKey"]<0x384,_0x22bd8e=_0x38ed11(_0x1b8b94);_0x46d43e&&_0x1b8b94<_0x4ef56d["demoMouse"]&&(_0x4ef56d["lastMouse"]=_0x1b8b94,_0x4ef56d['wigX']=Math['sin'](_0x1b8b94/0xaa)*0.12,_0x4ef56d['wigZ']=Math["cos"](_0x1b8b94/0xe6)*0.08,_0x4ef56d['mouseDown']=_0x4ef56d["demoMouse"]-_0x1b8b94<0x384&&_0x4ef56d["demoMouse"]-_0x1b8b94>0x28a);let _inForcedAct=_0x1b8b94<(_0x4ef56d.forcedActUntil||0),_0x175e70=!_inForcedAct&&_0x2a5098["visible"]&&_0x1b8b94-_0x4ef56d["lastMouse"]<0x640&&!_0x22bd8e,_0x5583e1=!_inForcedAct&&_0x2a5098['visible']&&_0x1b8b94-_0x4ef56d["lastMouse"]<0x898&&_0x4ef56d["lastMouse"]>_0x4ef56d["lastKey"]&&!_0x22bd8e;if(_0x1b8b94-_0x5042d7['at']<0x7d0){_0x1b8b94-_0x5042d7['at']>0x5a&&(_0x5042d7['vx']*=Math['exp'](-_0x3adccb*0xa),_0x5042d7['vz']*=Math["exp"](-_0x3adccb*0xa));let _0x24cc82=0x1-Math["exp"](-_0x3adccb*12),_isGM=_isGChar(),_ptrX=(_isGM&&_0x4ef56d.pointer)?_0x3e624c(_0x4ef56d.pointer.x*0.075,-0.16,0.12):0,_ptrZ=(_isGM&&_0x4ef56d.pointer)?_0x3e624c(_0x4ef56d.pointer.y*0.065,-0.13,0.13):0,_0x8cffc6=_0x3e624c(_0x5042d7['vx']*(_isGM?0.11:0.05)+_ptrX,_isGM?-0.26:-0.16,_isGM?0.14:0.16),_0x23ecd9=_0x3e624c(_0x5042d7['vz']*(_isGM?0.10:0.05)+_ptrZ,_isGM?-0.18:-0.12,_isGM?0.20:0.12);_0x4ef56d["wigX"]+=(_0x8cffc6-_0x4ef56d['wigX'])*_0x24cc82,_0x4ef56d["wigZ"]+=(_0x23ecd9-_0x4ef56d["wigZ"])*_0x24cc82;}else _0x4ef56d["wigX"]*=Math["exp"](-_0x3adccb*0x5),_0x4ef56d["wigZ"]*=Math["exp"](-_0x3adccb*0x5);_0x4ef56d["mouseLean"]+=(+!!_0x5583e1-_0x4ef56d["mouseLean"])*_0x447f90(0x6);{let _0x3bbb9f=_0x1b8b94-_0x4ef56d['lastWheel']<0x104;_0x3149a8['scale']["set"](0x1,_0x3bbb9f?1.4:0x1,0x1),_0x3149a8['rotation']['x']=_0x3bbb9f?Math["sin"](_0x3e624c((_0x1b8b94-_0x4ef56d["wheelAt"])/0xaa,0x0,0x1)*Math['PI'])*0.4*_0x4ef56d["wheelDir"]:0x0;}if((_0x2a5098["position"]["set"](_0x4d90b3['x']+(_0x33d11f>0x0?Math["min"](_0x4ef56d['wigX'],_isGChar()?0.12:0.05):Math["max"](_0x4ef56d["wigX"],_isGChar()?-0.12:-0.05)),_0x4d90b3['y'],_0x4d90b3['z']+_0x4ef56d["wigZ"]),_0x2a5098["rotation"]["y"]=(_isGChar()&&_0x175e70)?-_0x4ef56d["wigX"]*0.75:0),_0x1d8140["material"]["color"]["copy"](_0x4e9cb3)["lerp"](_0x3149a8["material"]["color"],_0x4ef56d["mouseDown"]&&_0x175e70&&(_0x4ef56d["btnM"]||!_0x4ef56d["btnL"]&&!_0x4ef56d["btnR"])?0x1:0x0),(()=>{const _isLP=_isLPChar();const _bL=!!_0x4ef56d["btnL"]&&_0x4ef56d["mouseDown"]&&_0x175e70;const _bR=!!_0x4ef56d["btnR"]&&_0x4ef56d["mouseDown"]&&_0x175e70;_0x5e1c0e["visible"]=false;_0x6d73b7["visible"]=false;if(_0x1d8140)_0x1d8140.visible=false;if(_0x51ec3c)_0x51ec3c.visible=false;if(_0x73be1e)_0x73be1e.visible=false;if(_0x3149a8)_0x3149a8.visible=false;const _mSide=_0x33d11f<0?-1:1;if(_mxSmooth){_mxSmooth.group.visible=!_isLP;_mxSmooth.group.scale.x=_mSide;}if(_mxLP){_mxLP.group.visible=_isLP;_mxLP.group.scale.x=_mSide;}if(_mxMats&&_mxMats.rimSmooth)_mxMats.rimSmooth.side=_mSide<0?0:1;if(_mxMats){const _midF=_0x4ef56d["mouseDown"]&&_0x175e70&&(_0x4ef56d["btnM"]||(!_0x4ef56d["btnL"]&&!_0x4ef56d["btnR"]))?0.85:0;_mxMats.bodySmooth.uniforms.uColor.value.copy(_0x4e9cb3).lerp(_0x3149a8.material.color,_midF);_mxMats.bodyLP.uniforms.uColor.value.copy(_mxMats.bodySmooth.uniforms.uColor.value);_mxMats.wingSmooth.uniforms.uColor.value.copy(_0x4e9cb3).multiplyScalar(0.84);_mxMats.wingLP.uniforms.uColor.value.copy(_mxMats.wingSmooth.uniforms.uColor.value);_mxMats.accent.uniforms.uColor.value.copy(_0x3149a8.material.color);}const _actMx=_isLP?_mxLP:_mxSmooth;if(_actMx){_actMx.btnL.visible=_bL;_actMx.btnL.position.y=_bL?0.140:0.148;_actMx.btnR.visible=_bR;_actMx.btnR.position.y=_bR?0.140:0.148;if(_0x1b8b94-_0x4ef56d["lastWheel"]<420){const _ws=(_0x4ef56d["wheelDir"]||1)*_0x3adccb*15;_actMx.wheelTop.rotation.x+=_ws;}}if(_isLP){if(_lpMats&&_lpMats.kbBase&&_0x456bcf)_lpMats.kbBase.uniforms.uColor.value.copy(_0x456bcf.material.color);if(_lpKbBase&&_0x456bcf)_lpKbBase.position.x=_0x456bcf.position.x;}})(),_0x4ef56d['rate']*=Math["exp"](-_0x3adccb*1.2),_0x4ef56d["thump"]*=Math["exp"](-_0x3adccb*0xd),_0x266b8c||_0x3cda38){_0x4a0c85=0x0;return;}{let _0x375821=performance['now'](),_0x5d41f5=(_0x375821-Math["max"](_0x4ef56d['lastKey'],_0x4ef56d["lastMouse"],_0x4ef56d["wokeAt"]||0x0,_0x4f62a6,_0x4ef56d.forcedActUntil||0)>0x1f40&&!_0x4ef56d["pet"]&&!_gpState.active&&(_voidState.voiceLevel||0)<=0.03&&_0x375821>=_0x4ef56d["happyUntil"]?((_0x485335[_0x429273]&&(_0x485335[_0x429273].id==="void"||_0x485335[_0x429273].id==="ganutria-cosmic"))?0x20:_0x38ed11(_0x375821)?0x7d:0x42):0x10)-(_0x375821-_0x3e6943);if(_0x5d41f5>0x4){_0x4a0c85=0x0,_0x4662fc=setTimeout(()=>{_0x4662fc=0x0,_0x266b8c||(_0x4a0c85=requestAnimationFrame(_0x276516));},_0x5d41f5-0x2);return;}_0x3e6943=_0x375821;}let _0x2d13c4=_0x522b6c["clientWidth"],_0x55ce42=_0x522b6c["clientHeight"];if(!_0x2d13c4||!_0x55ce42){_0x4a0c85=requestAnimationFrame(_0x276516);return;}_0x1af592["style"]["fontSize"]=_0x2d13c4*0.063+'px',(_0x4dafe6['domElement']["width"]!==Math["round"](_0x2d13c4*_0x4dafe6['getPixelRatio']())||_0x4dafe6["domElement"]['height']!==Math["round"](_0x55ce42*_0x4dafe6["getPixelRatio"]()))&&(_0x4dafe6['setSize'](_0x2d13c4,_0x55ce42,!0x1),_0x794f87['aspect']=_0x2d13c4/_0x55ce42,_0x794f87["fov"]=_0x2d13c4/_0x55ce42<0x1?0x26:0x1f,_0x794f87["updateProjectionMatrix"]()),_0x1bfb35["has"]('a')&&(_0x4ef56d["spin"]=+_0x1bfb35['get']('a')),_0x4ef56d["spinning"]&&(_0x4ef56d["spin"]+=_0x3adccb*2.4,_0x4ef56d["spin"]>=Math['PI']*0x2&&(_0x4ef56d['spin']=0x0,_0x4ef56d['spinning']=!0x1)),_0x794f87['position']['set'](Math["sin"](_0x4ef56d['spin'])*_0x356ee9['z'],_0x356ee9['y'],Math["cos"](_0x4ef56d['spin'])*_0x356ee9['z']+(0x1-Math["cos"](_0x4ef56d["spin"]))*_0xef7c19['z']),_0x794f87["lookAt"](_0xef7c19);let _0x6ec1ff=0.03*Math["exp"](-(_0x1b8b94-_0x4ef56d["jolt"])/0x37);_0xe464d0['position']['y']=-_0x6ec1ff,_0x1dca4a["forEach"](_0x17257e=>{!_0x17257e['down']&&_0x17257e["glow"]>0x0&&(_0x17257e["glow"]=Math['max'](0x0,_0x17257e["glow"]-_0x3adccb*0x5)),_0x17257e["mesh"]['position']['y']=0.145-(_0x17257e["down"]?0.045:0x0),(_0x17257e["mesh"]["material"].uniforms?_0x17257e["mesh"]["material"].uniforms.uColor.value:_0x17257e["mesh"]['material']["color"])["copy"](_0x17257e["base"])["lerp"](_0x1bffe0,_0x17257e["glow"]);}),_0x4ef56d["phase"]+=_0x3adccb*(_0x22bd8e?0.9:1.7+Math['min'](1.4,_0x4ef56d["rate"]*0.14));let _0x198c6c=_0x44a35b?0x0:Math["sin"](_0x4ef56d['phase']),_0x3e5bae=(_0x1b8b94-_0x4ef56d["bounceAt"])/0x1a4,_0x202a07=_0x3e5bae<0x1?Math["sin"](Math['PI']*_0x3e5bae):0x0,_0x38f75c=(_0x543c3a['L']["pos"]['z']>0.86?_0x543c3a['L']["pos"]['x']-_0x175e50['L']['x']:0x0)+(_0x543c3a['R']["pos"]['z']>0.86?_0x543c3a['R']["pos"]['x']-_0x175e50['R']['x']:0x0),_0x395ee0=_0x4ef56d["act"],_0xa0f33f=_0x395ee0==="stretch",_0x18b5b3=_0x395ee0==="lick",_0x3d8d61=_0x395ee0==='yawn',_0x56cc82=_0x395ee0==="tail",_0x456c66=_0x395ee0==="pounce",_0x496c37=_0x4ef56d["actUntil"]-_0x1b8b94,_0x13d31c=_0x3d8d61?Math["sin"](_0x3e624c(0x1-_0x496c37/0x76c,0x0,0x1)*Math['PI'])**0.7:0x0,_0x7842f2=_0x456c66&&_0x496c37>0x208,_0x3b7eae=_0x456c66&&_0x496c37<=0x208&&_0x496c37>0x78;_0x456c66&&_0x496c37<=0x208&&!_0x4ef56d['pounced']&&(_0x4ef56d["pounced"]=!0x0,_0x4ef56d['bounceAt']=_0x1b8b94),_0x456c66||(_0x4ef56d['pounced']=!0x1),_0x4ef56d["loaf"]=0x0,_0x4ef56d['low']=(_0x4ef56d['low']||0x0)+((_0xa0f33f?0x1:_0x7842f2?0.55:0x0)-(_0x4ef56d["low"]||0x0))*_0x447f90(_0x7842f2?0x9:0x5);let _0xb6155b=_0x4ef56d['loaf'],_0x351e4f=0x1-0.4*_0xb6155b-0.16*_0x4ef56d["low"];_0x12f55f["scale"]["set"](_0x48e8dd['bodyW']*(0x1+0.14*_0xb6155b+_0x198c6c*(0.012+0.012*_0xb6155b)-_0x202a07*0.03),_0x48e8dd["bodyH"]*(_isLPChar()?(_isLPGChar()?0.97:1):(_isGChar()?0.83:0.84))*_0x351e4f*(0x1+_0x198c6c*0.012+_0x202a07*0.05-_0x4ef56d["thump"]*0.012),0x1+0.1*_0xb6155b+_0x198c6c*0.02);let _0xd8fa61=0x0;for(let _0x4c6f7c of['L','R']){let _0x2e5be3=_0x543c3a[_0x4c6f7c];(_0x2e5be3['held']||_0x1b8b94-_0x2e5be3['tapAt']<0x104)&&(_0xd8fa61=Math['max'](_0xd8fa61,_0x2e5be3['to']['z']));}_0xd8fa61&&(_0x4ef56d["fwdGoal"]=_0x3e624c((_isGChar()?0.28:0.14)+(_0xd8fa61-_0x1c0a90['z0'])*(_isGChar()?0.42:0.32),0.14,_isGChar()?0.58:0.42)),_0x4ef56d['fwd']+=((_0x22bd8e?0x0:_0x5583e1?0.2:_0x1e1062?_0x4ef56d["fwdGoal"]:0x0)-_0x4ef56d["fwd"])*_0x447f90(0x7),_0x4ef56d['sx']+=(_0x3e624c(_0x38f75c*0.13,-0.2,0.2)-_0x33d11f*_0x4ef56d['mouseLean']*(_isGChar()?0.04:0.24)+(_gpState.blend>0.05?_gpState.smLx*0.14*_gpState.blend:0)-_0x4ef56d['sx'])*_0x447f90(0x9);let _0x56172b=_0x4ef56d['sx']+_0x4ef56d['thump']*_0x4ef56d["thumpSide"]*0.012+(_0x7842f2?Math["sin"](_0x1b8b94/0x37)*0.02:0x0),_0x6a9fb3=_0x4ef56d["fwd"];_0x567095["matrix"]["set"](0x1,_0x56172b,0x0,0x0,0x0,0x1-_0x6a9fb3*_0x6a9fb3*0.35,0x0,0x0,0x0,_0x6a9fb3,0x1,0x0,0x0,0x0,0x0,0x1),_0x4ef56d["tailDown"]=(_0x4ef56d["tailDown"]||0x0)+(+!!_0x22bd8e-(_0x4ef56d['tailDown']||0x0))*_0x447f90(2.6),(()=>{
  const _isG=_isGChar();
  const _isLP=_isLPChar();
  const _td=_0x4ef56d["tailDown"]<0.003?0:_0x4ef56d["tailDown"]>0.997?1:_0x4ef56d["tailDown"];
  const _awake=1-_td;
  const _ts=_isG?-_0x33d11f:1;
  const _idleWag=(_isG?0.30:0.18)*Math.sin(_0x1b8b94/540)*_awake*_ts;
  const _gpWag=(_gpState&&_gpState.active)?Math.sin(_0x1b8b94/210)*(0.18+0.26*Math.min(1,Math.hypot(_gpState.smLx,_gpState.smLy,_gpState.smRx,_gpState.smRy)+(_gpState.a||_gpState.b||_gpState.x||_gpState.y?0.7:0)))*_awake*_ts:0;
  const _typeWag=_0x540b93?Math.sin(_0x1b8b94/190)*(_isG?0.26:0.22)*_awake*_ts:_gpWag;
  const _frenzyWag=_voidState.active?(Math.sin(_0x1b8b94/210)*0.32+Math.sin(_0x1b8b94/135+1.1)*0.14)*_awake*_ts:0;
  const _actWag=_0x56cc82?Math.sin(_0x1b8b94/0x55)*Math.sin(_0x3e624c(1-_0x496c37/0x578,0,1)*Math.PI)*_ts:_0x7842f2?Math.sin(_0x1b8b94/0x3c)*0.5*_ts:0;

  // Detect mouse click edges so even brief clicks trigger a clear 170ms tail-click tap animation
  if(_0x4ef56d.mouseDown && !_voidState.wasMouseDown){
    _voidState.lastClickAt=_0x1b8b94;
    _voidState.lastBtnL=!!_0x4ef56d.btnL;
    _voidState.lastBtnR=!!_0x4ef56d.btnR;
    _voidState.lastBtnM=!!_0x4ef56d.btnM;
  }
  _voidState.wasMouseDown=!!_0x4ef56d.mouseDown;
  const _clickElapsed=_0x1b8b94-(_voidState.lastClickAt||-1e9);
  const _clickPulse=_clickElapsed<170?Math.sin((_clickElapsed/170)*Math.PI):0;
  const _clickTarget=_0x4ef56d.mouseDown?1:_clickPulse;
  _voidState.smClick+=(_clickTarget-(_voidState.smClick||0))*_0x447f90(_clickTarget>(_voidState.smClick||0)?28:16);

  // Keep mouse button highlights visible during the entire click tap pulse (MX Master smooth or low-poly!)
  if(_isG && _clickElapsed<170 && _0x175e70){
    const _tapL=!!(_0x4ef56d.btnL||_voidState.lastBtnL);
    const _tapR=!!(_0x4ef56d.btnR||_voidState.lastBtnR);
    _0x5e1c0e.visible=false;
    _0x6d73b7.visible=false;
    const _actMx=_isLP?_mxLP:_mxSmooth;
    if(_actMx){
      _actMx.btnL.visible=_tapL; _actMx.btnL.position.y=_tapL?0.140:0.148;
      _actMx.btnR.visible=_tapR; _actMx.btnR.position.y=_tapR?0.140:0.148;
    }
  }

  const _wantTailMouse=_isG&&_0x175e70?1:0;
  _voidState.tailMouseBlend+=(_wantTailMouse-(_voidState.tailMouseBlend||0))*_0x447f90(_wantTailMouse?12:7);
  const _tmb=_isG?_voidState.tailMouseBlend:0;
  if(_tmb>0.002 || _voidState.active) _0x3d1076=-1;
  _0x214126(_td,(_actWag||(_idleWag+_typeWag+_frenzyWag))*(1-_tmb));

  // Dynamic traveling S-wave along the tail during Frenzy mode (when not holding the mouse)
  if(_voidState.active && _awake>0.1 && _tmb<0.95){
    const _fw=(1-_tmb)*_awake;
    _0x16ed54.points.forEach((pt,idx)=>{
      if(idx===0) return;
      const _k=idx/5;
      const _wave=Math.sin(_0x1b8b94/185-idx*0.62);
      const _wave2=Math.cos(_0x1b8b94/240-idx*0.48);
      pt.y+=_wave*0.09*_k*_fw;
      pt.z+=_wave2*0.07*_k*_fw;
    });
    if(_tmb<=0.002) _0x299c9f(_0x14a553);
  }

  if(_tmb>0.002){
    const _rawMx=_0x2a5098.position.x-_0x52cd6d.position.x;
    const _rawMz=_0x2a5098.position.z-_0x52cd6d.position.z;
    const _my=_0x2a5098.position.y-_0x52cd6d.position.y;
    if(_voidState.smX===null || _tmb<0.05){
      _voidState.smX=_rawMx;
      _voidState.smZ=_rawMz;
      _voidState.lagX=_rawMx;
      _voidState.lagZ=_rawMz;
    } else {
      _voidState.smX+=(_rawMx-_voidState.smX)*_0x447f90(18);
      _voidState.smZ+=(_rawMz-_voidState.smZ)*_0x447f90(18);
      _voidState.lagX+=(_voidState.smX-_voidState.lagX)*_0x447f90(5.5);
      _voidState.lagZ+=(_voidState.smZ-_voidState.lagZ)*_0x447f90(5.5);
    }
    const _mx=_voidState.smX;
    const _mz=_voidState.smZ;
    const _vx=_mx-_voidState.lagX;
    const _vz=_mz-_voidState.lagZ;
    const _speed=Math.min(1,Math.hypot(_vx,_vz)*8);
    const _dx=_mx-_ts*1.14;
    const _dz=_mz-0.48;
    const _cp=_voidState.smClick||0;

    // Continuous organic breathing & whip-follow-through wave so the tail never looks stiff or static
    const _sway1=Math.sin(_0x1b8b94/280)*(0.032+0.045*_speed);
    const _sway2=Math.cos(_0x1b8b94/220)*(0.038+0.055*_speed);
    const _yaw=_0x2a5098.rotation.y||0;
    const _cosY=Math.cos(_yaw), _sinY=Math.sin(_yaw);
    const _rot=(rx,rz)=>[_mx+rx*_cosY+rz*_sinY, _mz-rx*_sinY+rz*_cosY];

    let _wOffY=0;
    let _wOffZ=0;
    if(_0x1b8b94-_0x4ef56d.lastWheel<0x1a4){
      const _wp=_0x3e624c((_0x1b8b94-_0x4ef56d.wheelAt)/0xaa,0,1);
      _wOffY=0.035*Math.sin(Math.PI*_wp);
      _wOffZ=_0x4ef56d.wheelDir*_0x31ccb0(0.05,-0.05,_wp);
    }

    // Articulated prehensile grip: p1 & p2 flex dynamically with follow-through lag and living wave,
    // while p3..p5 cradle and steer the rotating mouse!
    const _p2Rot=_rot(_ts*0.10, -0.36);
    const _p3Rot=_rot(_ts*(0.24-_cp*0.025), -0.06);
    const _p4Rot=_rot(_ts*0.13, 0.13+_wOffZ*0.6);
    const _p5Rot=_rot(-_ts*0.04, 0.17+_wOffZ);

    const _mPts=[
      [_ts*0.30, 0.24, -0.38],
      [_ts*0.64+_dx*0.28-_vx*0.65+_sway1*_ts, 0.23+_sway2*0.4+Math.abs(_vx)*0.18, -0.18+_dz*0.25-_vz*0.55],
      [_p2Rot[0]-_vx*1.1+_sway2*_ts, _my+0.28+Math.abs(_vx)*0.28+_sway1*0.6-_vz*0.35, _p2Rot[1]-_vz*0.85],
      [_p3Rot[0]-_vx*0.35, _my+0.27+Math.abs(_vx)*0.12+_sway2*0.25, _p3Rot[1]],
      [_p4Rot[0], _my+0.35-_cp*0.048+_wOffY, _p4Rot[1]],
      [_p5Rot[0], _my+0.335-_cp*0.068+_wOffY, _p5Rot[1]]
    ];
    _0x16ed54.points.forEach((pt,idx)=>{
      pt.x+=((_mPts[idx][0])-pt.x)*_tmb;
      pt.y+=((_mPts[idx][1])-pt.y)*_tmb;
      pt.z+=((_mPts[idx][2])-pt.z)*_tmb;
    });
    _0x299c9f(_0x14a553);
  }
})(),_0x3f2bbb["rotation"]['z']=(Math["sin"](_0x1b8b94/0x384)*0.05*(0x1-_0x4ef56d["tailDown"])+(_0x540b93?Math["sin"](_0x1b8b94/0xa0)*0.02:0x0)+(_voidState.active?Math.sin(_0x1b8b94/190)*0.07*(1-_0x4ef56d["tailDown"]):0))*(1-(_isGChar()?(_voidState.tailMouseBlend||0):0));
  if(_tailRim) _tailRim.rotation.z = _0x3f2bbb.rotation.z;
  if(_lpTailMesh) _lpTailMesh.rotation.z = _0x3f2bbb.rotation.z;
  if(_collarMedal) _collarMedal.rotation.z = Math.sin(_0x1b8b94/(_voidState.active?65:420))*(_voidState.active?0.22:0.05);
  if(_sunglassesGroup){
    if(_sunglassesGroup.parent!==_0x352e95) _0x352e95.add(_sunglassesGroup);
    const _wantGlasses=(_voidState.privacy||_0xaa6984)?1:0;
    _voidState.glassesBlend+=(_wantGlasses-(_voidState.glassesBlend||0))*_0x447f90(16);
    const _gb=_voidState.glassesBlend||0;
    _sunglassesGroup.visible=_gb>0.01;
    if(_sunglassesGroup.visible){
      const _isGG=_isGChar();
      const _isLP=_isLPChar();
      const _isLPG=_isLPGChar();
      const _ey=_isLPG?-0.11:(_isGG?(_0x48e8dd["eyeY"]-0.21):(_isLP?-0.01:(_0x48e8dd["eyeY"]-0.08)));
      // Place completely outside the head surface and tilt with the face slope so the frames never clip into the cheeks!
      const _ez=_isGG?0.725:(_isLP?0.715:0.685);
      const _baseTiltX=_isGG?-0.08:(_isLP?-0.06:-0.32);
      const _sc=(0.88+0.12*_0x48e8dd["eyeSize"])*(_isGG?0.95:(_isLP?1.08:1.05));
      _sunglassesGroup.position.set(0,_ey+(1-_gb)*0.34,_ez);
      _sunglassesGroup.rotation.x=_baseTiltX-(1-_gb)*0.35;
      _sunglassesGroup.scale.set(_sc*(_0x48e8dd["eyeSpread"]/0.9),_sc*(_isGG?0.92:1.02),_sc);
    }
  }
  if(_0x485335[_0x429273] && (_0x485335[_0x429273].id==="void" || _0x485335[_0x429273].id==="ganutria-cosmic") && _0x1b8b94-(_voidState.lastCosmicTexAt||0)>28){
    _voidState.lastCosmicTexAt=_0x1b8b94;
    _0x2f8892(_0x485335[_0x429273]);
  }
  if(_gpGroup && _gpState){
    const _gpTgt=_gpState.active?1:0;
    _gpState.blend+=(_gpTgt-_gpState.blend)*_0x447f90(_gpTgt?16:34);
    if(_gpState.blend<0.01 && !_gpState.active) _gpState.blend=0;
    const _gb=_gpState.blend;
    const _hideKb=_gpState.active&&_gb>0.28;
    if(_0xe464d0) _0xe464d0.visible=!_hideKb&&_gpState.wantKb;
    if(_0x2a5098) _0x2a5098.visible=!_hideKb&&_gpState.wantMouse;
    _gpGroup.visible=_gb>0.01;
    if(_gpGroup.visible){
      const _isLP=_isLPChar();
      if(_gpParts.bodyMesh){
        const _wantG=_isLP?_gpParts.bodyGeomLP:_gpParts.bodyGeomSmooth;
        if(_gpParts.bodyMesh.geometry!==_wantG) _gpParts.bodyMesh.geometry=_wantG;
      }
      if(_gpParts.rimMesh) _gpParts.rimMesh.visible=!_isLP;
      _gpMats.body.uniforms.uShade.value=_isLP?0.95:0.35;
      _gpMats.grip.uniforms.uShade.value=_isLP?0.90:0.40;
      const _sp=_0x447f90(24);
      _gpState.smLx+=(_gpState.lx-_gpState.smLx)*_sp;
      _gpState.smLy+=(_gpState.ly-_gpState.smLy)*_sp;
      _gpState.smRx+=(_gpState.rx-_gpState.smRx)*_sp;
      _gpState.smRy+=(_gpState.ry-_gpState.smRy)*_sp;
      _gpState.smLt+=(_gpState.lt-_gpState.smLt)*_sp;
      _gpState.smRt+=(_gpState.rt-_gpState.smRt)*_sp;
      const _bMask=(_gpState.a?1:0)|(_gpState.b?2:0)|(_gpState.x?4:0)|(_gpState.y?8:0)|(_gpState.lb?16:0)|(_gpState.rb?32:0)|(_gpState.lt>0.3?64:0)|(_gpState.rt>0.3?128:0);
      if(_bMask & ~(_gpState.prevBtns||0)) _gpState.recoil=1;
      _gpState.prevBtns=_bMask;
      _gpState.recoil*=Math.exp(-_0x3adccb*18);
      const _ease=1-(1-_gb)**3;
      const _gX=_isGChar()?0.12*_0x33d11f:0;
      // Controller oriented TOWARD the character: handles point back (-Z) into the model's paws, LB/RB/LT/RT face forward (+Z)!
      _gpGroup.scale.setScalar(0.01+0.99*_ease);
      _gpGroup.position.set(_gX-_gpState.smLx*0.08,0.18+0.20*_ease+_gpState.recoil*0.028,1.22-(1-_ease)*0.30);
      _gpGroup.rotation.set(-1.62-_gpState.smLy*0.10+(_gpState.smLt+_gpState.smRt)*0.07,Math.PI-_gpState.smLx*0.08,_gpState.smLx*0.15+(_gpState.rb?0.055:0)-(_gpState.lb?0.055:0));
      if(_gpParts.stickL){
        _gpParts.stickL.rotation.set(-_gpState.smLy*0.48,_gpState.smLx*0.48,0);
        _gpParts.stickL.position.z=_gpState.l3?0.092:0.115;
      }
      if(_gpParts.stickR){
        _gpParts.stickR.rotation.set(-_gpState.smRy*0.48,_gpState.smRx*0.48,0);
        _gpParts.stickR.position.z=_gpState.r3?0.092:0.115;
      }
      if(_gpParts.dpad){
        _gpParts.dpad.rotation.set((_gpState.dDown?0.22:0)-(_gpState.dUp?0.22:0),(_gpState.dRight?0.22:0)-(_gpState.dLeft?0.22:0),0);
      }
      _gpGroup.updateMatrixWorld(true);
      const _ac=new _0x5b5420(_gpState.colors.accent||"#c6ff4d");
      const _wh=new _0x5b5420("#ffffff");
      const _setBtn=(mesh,mat,baseHex,pressed,baseZ=0.105)=>{
        if(!mesh||!mat) return;
        mesh.position.z=pressed?(baseZ-0.028):baseZ;
        mat.uniforms.uColor.value.set(baseHex).lerp(_wh,pressed?0.45:0);
      };
      _setBtn(_gpParts.btnA,_gpMats.btnA,_gpState.colors.btnA,_gpState.a);
      _setBtn(_gpParts.btnB,_gpMats.btnB,_gpState.colors.btnB,_gpState.b);
      _setBtn(_gpParts.btnX,_gpMats.btnX,_gpState.colors.btnX,_gpState.x);
      _setBtn(_gpParts.btnY,_gpMats.btnY,_gpState.colors.btnY,_gpState.y);
      const _setSh=(mesh,mat,baseHex,amt,baseY)=>{
        if(!mesh||!mat) return;
        mesh.position.y=baseY-amt*0.036;
        mat.uniforms.uColor.value.set(baseHex).lerp(_ac,Math.min(1,amt*0.85));
      };
      _setSh(_gpParts.lb,_gpMats.btnLB,_gpState.colors.grip,_gpState.lb?1:0,0.44);
      _setSh(_gpParts.rb,_gpMats.btnRB,_gpState.colors.grip,_gpState.rb?1:0,0.44);
      _setSh(_gpParts.lt,_gpMats.btnLT,_gpState.colors.grip,_gpState.smLt,0.47);
      _setSh(_gpParts.rt,_gpMats.btnRT,_gpState.colors.grip,_gpState.smRt,0.47);
      if(_gpParts.guide){
        const _pulse=0.15+0.25*Math.sin(_0x1b8b94/340)+(_bMask?0.35:0);
        _gpMats.guide.uniforms.uColor.value.copy(_ac).lerp(_wh,Math.min(0.65,_pulse));
      }
    }
  }let _0x1d1242=_0x1b8b94<_0x4ef56d["happyUntil"],_0x514a07=!_0x540b93&&!_0x22bd8e&&!_0x1d1242&&!_0x5583e1;if(_0x4ef56d["wantStretch"]&&(_0x4ef56d["wantStretch"]=!0x1,_0x514a07&&!_0x44a35b&&(_0x4ef56d['act']="stretch",_0x4ef56d["actUntil"]=_0x1b8b94+0x6a4,_0x4ef56d["nextAct"]=_0x1b8b94+_0x421df4(0x1770,0x2ee0))),_0x514a07&&!_inForcedAct&&!_0x44a35b&&_0x1b8b94>_0x4ef56d["nextAct"]){let _0x54a39e=["lookL","lookR","tilt","ear",'ear','lick',"lick","stare","stare"];_0x4ef56d['act']=_0x54a39e[Math["floor"](Math["random"]()*_0x54a39e["length"])],_0x4ef56d["actUntil"]=_0x1b8b94+({'ear':0x1a4,'lick':0xc80,'stare':0x1068}[_0x4ef56d["act"]]||0x6a4),_0x4ef56d["nextAct"]=_0x1b8b94+_0x421df4(0x1770,0x36b0);}_0x4ef56d["act"]&&(_0x1b8b94>_0x4ef56d["actUntil"]||(!_0x514a07&&!_inForcedAct))&&(_0x4ef56d["act"]=null);let _0x5ed821=_0x540b93&&_0x1b8b94-_0x4ef56d["lastKey"]<0x3e8,_0x45d143=_0x5583e1&&_0x4ef56d["pointer"]&&!(_0x46d43e&&_0x1b8b94<_0x4ef56d["demoMouse"]),_0x68d298=0x0,_0x3b16ae=0x0;_0x45d143&&(_0x6c8938["setFromMatrixPosition"](_0x352e95['matrixWorld'])["project"](_0x794f87),_0x68d298=_0x4ef56d["pointer"]['x']-_0x6c8938['x'],_0x3b16ae=_0x4ef56d['pointer']['y']+_0x6c8938['y']);let _0x436e96=(_0x112abf,_0x509625,_0x1b3ba0)=>{let _0x468c2b=Math['hypot'](_0x112abf,_0x509625);if(_0x468c2b<=_0x1b3ba0)return[_0x112abf,_0x509625];let _0x1bee65=(_0x1b3ba0+(0x1-_0x1b3ba0)*(0x1-Math["exp"](-(_0x468c2b-_0x1b3ba0)/0x4)))/_0x468c2b;return[_0x112abf*_0x1bee65,_0x509625*_0x1bee65];},_0x25df25=_0x45d143?_0x436e96(_0x68d298*2.2,_0x3b16ae*2.2,0.8):_0x4ef56d['pointer']?_0x436e96(_0x4ef56d["pointer"]['x']*1.2,_0x4ef56d["pointer"]['y']*1.3,0.8):[0x0,0x0],_0x28d3f7=0x0;_0x4ef56d['pointer']&&!_0x22bd8e&&(_0x45d143||_0x6c8938["setFromMatrixPosition"](_0x352e95["matrixWorld"])['project'](_0x794f87),_0x28d3f7=0x1-_0x56bdb6(0.25,1.6,Math["hypot"](_0x4ef56d["pointer"]['x']-_0x6c8938['x'],_0x4ef56d["pointer"]['y']+_0x6c8938['y'])));let _0x4db11d=!_0x22bd8e&&!_0x540b93&&!_0x1d1242&&!_0x4ef56d["pet"]&&!_0x5583e1&&(_0x4ef56d["act"]==="stare"||_0x1b8b94-Math["max"](_0x4ef56d["lastMouse"],_0x4ef56d["lastKey"],_0x4f62a6||0x0)>0x2328);_0x4ef56d['pupil']+=((_0x22bd8e?0x1:_0x4db11d?1.5:0.85+0.6*_0x28d3f7)-_0x4ef56d["pupil"])*_0x447f90(0x4);let _0x52e60e=_0x22bd8e||_0x4db11d?0x0:_0x45d143?_0x25df25[0x0]*0.4:_0x5583e1?-0.36*_0x33d11f:_0x5ed821?_0x4ef56d["lastSide"]==='L'?-0.3:0.3:_0x4ef56d["act"]==="lookL"?-0.45:_0x4ef56d["act"]==='lookR'?0.45:_0x4ef56d["pointer"]&&!_0x540b93?_0x25df25[0x0]*0.22:0x0,_0xf87576=_0x22bd8e?0.5:_0x4db11d?-0.03:_0x3d8d61?-0.3*_0x13d31c:_0x7842f2?0.16:_0x1d1242?-0.12:_0x18b5b3?0.34+Math["sin"](_0x1b8b94/0x8c)*0.09:_0xa0f33f?-0.18:_0x5ed821?0.3:_0x45d143?_0x3e624c(_0x25df25[0x1]*0.4,-0.28,0.4):_0x5583e1?0.22:_0x4ef56d["pointer"]&&!_0x540b93?_0x3e624c(_0x25df25[0x1]*0.2,-0.16,0.2):0x0,_0x6facfa=_0x22bd8e?0.16:_0x18b5b3?-0.12:_0x4ef56d['act']==="tilt"?0.2:_0x1d1242?(_0x4ef56d["petSide"]||-0x1)*0.1+Math['sin'](_0x1b8b94/0x14a)*0.06:0x0;_0x4ef56d["turn"]+=(_0x52e60e-_0x4ef56d["turn"])*_0x447f90(0x7),_0x4ef56d["nod"]+=(_0xf87576-_0x4ef56d["nod"])*_0x447f90(0x6),_0x4ef56d["tilt"]+=(_0x6facfa-_0x4ef56d['tilt'])*_0x447f90(0x5);{let _0x37623b=(_0x1b8b94-(_0x4ef56d['wokeAt']||-0x3b9aca00))/0x2ee;_0x4ef56d["shake"]=_0x37623b>0.15&&_0x37623b<0x1?Math['sin'](_0x37623b*0x1a)*0.16*(0x1-_0x37623b):0x0;}_0x352e95["rotation"]["set"](_0x4ef56d['nod']+_0x4ef56d["thump"]*0.05+((_voidState.voiceHeadBob&&(_voidState.voiceSm||0)>0.04)?-0.055*_voidState.voiceSm*Math.sin(_0x1b8b94/92):0)+(_gpState.blend>0.1?0.06*_gpState.blend:0),_0x4ef56d["turn"]+_0x4ef56d["shake"]+(_gpState.blend>0.1?_gpState.smLx*0.10*_gpState.blend:0),_0x4ef56d["tilt"]+(_gpState.blend>0.1?-_gpState.smLx*0.08*_gpState.blend:0)),_0x352e95["position"]['z']=0.1-_0x6a9fb3*0.5+0.3*_0xb6155b,_0x352e95['position']['y']=((_isLPGChar()?2.02:(_isLPChar()?2.05:(_isGChar()?1.86:1.88)))*_0x48e8dd['bodyH']+_0x48e8dd["neck"])*(0x1-0.43*_0xb6155b-0.16*_0x4ef56d['low'])+_0x198c6c*0.018+_0x202a07*0.09-(_0x22bd8e?0.14:0x0)-_0x4ef56d["thump"]*0.02+((_voidState.voiceHeadBob&&(_voidState.voiceSm||0)>0.04)?0.028*_voidState.voiceSm*(0.5+0.5*Math.sin(_0x1b8b94/85)):0);{let _0x20ad3f=_0x352e95["position"]['y'];_0x3237ef["matrix"]['set'](0x1,-_0x56172b,0x0,_0x56172b*_0x20ad3f,0x0,0x1,0x0,0x0,0x0,-_0x6a9fb3,0x1,_0x6a9fb3*_0x20ad3f,0x0,0x0,0x0,0x1);}/* hover ear twitch disabled: only react on click */let _0x48c9de=_0x4ef56d['act']==="ear"?Math["sin"]((_0x4ef56d["actUntil"]-_0x1b8b94)/0x1a4*Math['PI']*0x2)*0.28:_0x1b8b94<(_0x4ef56d["earTw"]||0x0)?Math["sin"]((_0x4ef56d["earTw"]-_0x1b8b94)/0x1a4*Math['PI']*0x2)*0.28:0x0;{let _0x32a757=_0x4ef56d["lidDir"]<0x0?0.2*_0x56bdb6(0.5,0x1,_0x4ef56d["lid"]):0x0;_0x147ba5[0x0]["rotation"]['z']=0.24+_0x32a757+_0x48c9de,_0x147ba5[0x1]['rotation']['z']=-0.24-_0x32a757-_0x48c9de*0.5,_0x147ba5[0x0]['rotation']['x']=_0x147ba5[0x1]["rotation"]['x']=-0x0;}_0x9379f9>0.4&&(_0x4ef56d["blinkUntil"]=0x0,_0x4ef56d["blinkAt"]=_0x1b8b94+_0x421df4(0x5dc,0xbb8),_0x22bd8e||_0x1d1242||_0x18b5b3||_0xa0f33f||(_0x4ef56d['lid']=0x0)),_0x1b8b94>_0x4ef56d['blinkAt']&&(_0x4ef56d["blinkUntil"]=_0x1b8b94+0x82,_0x4ef56d['blinkAt']=_0x1b8b94+_0x421df4(0xa28,0x15e0)),_0x4ef56d["lidDir"]=0x1;let _0x3de351=_0x22bd8e||_0xaa6984||_0x1b8b94<_0x4ef56d["blinkUntil"]||_0x1d1242||_0x18b5b3||_0xa0f33f||_0x13d31c>0.25?0x1:0x0;_0x4ef56d['lid']+=(_0x3de351-_0x4ef56d["lid"])*(0x1-Math['exp'](-_0x9379f9*(_0x3de351>_0x4ef56d["lid"]?0x22:0x10)));let _0x37babe=_0x4db11d?0x0:_0x45d143?_0x25df25[0x0]:_0x5583e1?-0.8*_0x33d11f:_0x5ed821?_0x4ef56d["lastSide"]==='L'?-0.5:0.5:_0x4ef56d['pointer']?_0x25df25[0x0]:0x0,_0x3eb2c2=_0x4db11d?0x0:_0x45d143?_0x25df25[0x1]:_0x5ed821||_0x5583e1?0x1:_0x4ef56d["pointer"]?_0x25df25[0x1]:0x0;_0x4ef56d['gazeX']+=(_0x37babe-_0x4ef56d['gazeX'])*_0x447f90(0x9),_0x4ef56d["gazeY"]+=(_0x3eb2c2-_0x4ef56d["gazeY"])*_0x447f90(0x9);let _0x12790f=(_0x5ed821?1.25:_0x456c66?1.9:0x1)*0x1,_0x1fbc2c=0.37*_0x48e8dd["eyeSpread"],_0x329259=_voidState.character==="ganutria"?(_0x48e8dd["eyeY"]-0.22):(_0x48e8dd["eyeY"]-0.08),_0x138938=(_voidState.character==="ganutria"?0.128:0.218)*_0x48e8dd["eyeSize"],_0x1eb3bf=_0x138938*(_voidState.character==="ganutria"?0.98:0.80),_0x1b9335=_0x4ef56d["lid"],_0x57ad7a=_0x4ef56d["lidDir"]||0x1;for(let _0x1ae890 of _0x5d207c){let _0x7cc12a=_0x57ad7a<0x0,_0x26eaba=_0x1b9335>0.7,_0x132720=_0x1eb3bf*_0x31ccb0(0x1,_0x7cc12a?0.7:0.3,_0x56bdb6(0x0,0.8,_0x1b9335)),_0x1dd48f=_0x329259+(_0x57ad7a*_0x132720*(_0x7cc12a?0.84:0.7)-_0x1eb3bf)*_0x56bdb6(0.35,0.7,_0x1b9335);_0x1ae890["iris"]["material"]=_0x26eaba?_0x1ae890['s']<0x0?_0x4da99e["shut"]:_0x4da99e['shut2']:_0x1ae890['s']<0x0?_0x4da99e['eye']:_0x4da99e["eye2"],_0x5c154c(_0x1ae890["iris"],_0x1ae890['s']*_0x1fbc2c,_0x1dd48f,_0x138938*(_0x26eaba?_0x7cc12a?0.8:0.92:0x1),_0x132720,_0x1ae890['s']*_0x48e8dd["eyeTilt"],0.008);let _0x3654da=_0x138938*(_voidState.character==="ganutria"?0.42:0.36)*_0x12790f*_0x4ef56d["pupil"],_0x56d9df=_0x3e624c(_0x4ef56d["gazeX"]*_0x138938*0.42,-(_0x138938*0.9-_0x3654da),_0x138938*0.9-_0x3654da),_0x1f473d=_0x132720*Math["sqrt"](Math['max'](0x0,0x1-((Math["abs"](_0x56d9df)+_0x3654da*0.7)/_0x138938)**0x2)),_0xcdfa58=Math['min'](_0x138938*0.62,_0x1f473d*0.68),_0x56506e=_0x3e624c(-_0x4ef56d["gazeY"]*_0x1eb3bf*0.34,-(_0x1f473d-_0xcdfa58),_0x1f473d-_0xcdfa58);_0x5c154c(_0x1ae890["pupil"],_0x1ae890['s']*_0x1fbc2c+_0x56d9df,_0x1dd48f+_0x56506e,_0x3654da,_0xcdfa58,_0x1ae890['s']*_0x48e8dd["eyeTilt"]*0.5,0.013),_0x1ae890['pupil']["visible"]=_0x1b9335<0.45,_0x1ae890["lid"]["visible"]=_0x26eaba,_0x26eaba&&_0x5c154c(_0x1ae890['lid'],_0x1ae890['s']*_0x1fbc2c,_0x1dd48f+_0x57ad7a*_0x132720*(_0x7cc12a?0.32:0.6),_0x138938*(_0x7cc12a?0.8:1.08),_0x132720,_0x1ae890['s']*_0x48e8dd["eyeTilt"],0.018);let _0x35519b=_0x7cc12a?_0x56bdb6(0.5,0x1,_0x1b9335):0x0;_0x1ae890["blush"]["visible"]=_0x35519b>0.02,_0x1ae890["blush"]['visible']&&_0x5c154c(_0x1ae890["blush"],_0x1ae890['s']*_0x1fbc2c*1.42,_0x329259-_0x138938*1.3,_0x138938*0.46*_0x35519b,_0x138938*0.25*_0x35519b,0x0,0.007);
  if(_isLPChar()){
    _0x1ae890["iris"].visible=false;
    _0x1ae890["pupil"].visible=false;
    _0x1ae890["lid"].visible=false;
    _0x1ae890["blush"].visible=false;
  } else {
    _0x1ae890["iris"].visible=true;
  }
}
if(_isLPChar()&&_lpEyes.length===2){
  if(_0x4da99e["eye"]) _lpMats.eye.uniforms.uColor.value.copy(_0x4da99e["eye"].color);
  if(_0x4da99e["eye2"]) _lpMats.eye2.uniforms.uColor.value.copy(_0x4da99e["eye2"].color);
  if(_0x4da99e["pupil"]) _lpMats.pupil.uniforms.uColor.value.copy(_0x4da99e["pupil"].color);
  if(_0x4da99e["pupil2"]) _lpMats.pupil2.uniforms.uColor.value.copy(_0x4da99e["pupil2"].color);
  const _isLPG=_isLPGChar();
  const _lpHappy=_0x57ad7a<0;
  const _lpClosed=_0x1b9335>0.48;
  const _lpSquash=_0x31ccb0(1,0.18,_0x56bdb6(0,0.55,_0x1b9335));
  const _lpBlush=_lpHappy?_0x56bdb6(0.45,1,_0x1b9335):0;
  const _lpESc=Math.max(0.55,Math.min(1.5,_0x48e8dd["eyeSize"]*(_isLPG?0.86:0.92)));
  const _lpSpread=(_isLPG?0.335:0.355)*(_0x48e8dd["eyeSpread"]/0.9);
  const _lpEY=(_isLPG?-0.135:-0.045)+(_0x48e8dd["eyeY"]-0.02)*0.45;
  const _lpEZ=_isLPG?0.688:0.674;
  for(const _le of _lpEyes){
    _le.pivot.position.set(_le.s*_lpSpread,_lpEY,_lpEZ);
    _le.pivot.rotation.z=-_le.s*((_isLPG?0.02:0.06)+_0x48e8dd["eyeTilt"]*0.35);
    _le.iris.visible=!_lpClosed;
    _le.iris.scale.set(_lpESc*(_isLPG?0.60:1),_lpESc*(_isLPG?0.74:1)*_lpSquash,1);
    _le.pupil.visible=!_lpClosed;
    const _px=_0x3e624c(_0x4ef56d["gazeX"]*(_isLPG?0.06:0.10)*_lpESc,-0.095*_lpESc,0.095*_lpESc)-_le.s*(_isLPG?0.008:0.025)*_lpESc;
    const _py=_0x3e624c(-_0x4ef56d["gazeY"]*(_isLPG?0.035:0.055)*_lpESc,-0.05*_lpESc,0.05*_lpESc)-(_isLPG?0.004:0.014)*_lpESc;
    const _pSc=_0x3e624c(_0x12790f*_0x4ef56d["pupil"],0.78,1.05)*_lpESc;
    _le.pupil.position.set(_px,_py,0.030);
    _le.pupil.scale.set(_pSc*(_isLPG?0.72:1),_pSc*(_isLPG?0.62:1)*_lpSquash,1);
    _le.shut.visible=_lpClosed;
    if(_lpClosed){
      const _ang=_lpHappy?0.36:0.06;
      _le.barL.rotation.z=_ang;
      _le.barR.rotation.z=-_ang;
      _le.barL.position.y=_lpHappy?0.025:-0.015;
      _le.barR.position.y=_lpHappy?0.025:-0.015;
      _le.shut.scale.setScalar(_lpESc*(_isLPG?0.74:1));
    }
    _le.blush.visible=_lpBlush>0.03;
    if(_le.blush.visible) _le.blush.scale.set(_lpBlush*_lpESc,_lpBlush*_lpESc,1);
  }
}for(let _0x11ce55 of['L','R']){let _0x876ee3=_0x543c3a[_0x11ce55],_0x39d05e=_0x1b8b94-_0x876ee3["tapAt"];if(_0x39d05e<0x4c){let _0x4f1900=0x1-(0x1-Math["min"](0x1,_0x39d05e/0x3c))**0x3;_0x876ee3["pos"]["lerpVectors"](_0x876ee3["from"],_0x876ee3['to'],_0x4f1900),_0x876ee3['pos']['y']=_0x39d05e<0x1e?_0x31ccb0(_0x876ee3['from']['y'],Math["max"](_0x876ee3['from']['y'],_0x876ee3['to']['y']+0.7),_0x39d05e/0x1e):_0x31ccb0(Math["max"](_0x876ee3['from']['y'],_0x876ee3['to']['y']+0.7),_0x876ee3['to']['y']-0.03,((_0x39d05e-0x1e)/0x2e)**0x2);}else{if(_0x876ee3["landed"]||_0x5422bf(_0x876ee3,_0x1b8b94),_0x876ee3["held"])_0x876ee3["pos"]['x']+=(_0x876ee3['to']['x']-_0x876ee3["pos"]['x'])*_0x447f90(0x1e),_0x876ee3["pos"]['z']+=(_0x876ee3['to']['z']-_0x876ee3['pos']['z'])*_0x447f90(0x1e),_0x876ee3["pos"]['y']+=(_0x876ee3['to']['y']-0.04-_0x876ee3["pos"]['y'])*_0x447f90(0x1e);else{if(!_isGChar()&&_0x11ce55===_0x43a647&&_0x175e70&&_0x39d05e>0xba){if(_0x876ee3["mode"]="mouse",_0x32166c['copy'](_0x2a5098['position']),_0x32166c['y']=_0x2a5098['position']['y']+0.3-(_0x4ef56d["mouseDown"]?0.05:0x0),_0x32166c['z']+=0.02,_0x1b8b94-_0x4ef56d["lastWheel"]<0x1a4){let _0x52e626=_0x3e624c((_0x1b8b94-_0x4ef56d['wheelAt'])/0xaa,0x0,0x1);_0x32166c['y']=_0x2a5098['position']['y']+0.34-0.045*Math["sin"](Math['PI']*_0x52e626),_0x32166c['z']+=0.04+_0x4ef56d["wheelDir"]*_0x31ccb0(0.015,-0.015,_0x52e626),_0x876ee3['pos']['lerp'](_0x32166c,_0x447f90(0x1e));}else _0x876ee3["pos"]["lerp"](_0x32166c,_0x447f90(0x10));}else{if(_0x18b5b3&&_0x11ce55==='R'&&_0x39d05e>0xba)_0x876ee3['mode']='lick',_0x352e95['getWorldPosition'](_0x32166c),_0x32166c['x']+=0.06,_0x32166c['y']+=-0.5*_0x48e8dd['headSize']-Math["sin"](_0x1b8b94/0x8c)*0.06,_0x32166c['z']+=0.66*_0x48e8dd["headSize"],_0x876ee3["pos"]["lerp"](_0x32166c,_0x447f90(0xc));else{if(_0x3b7eae&&_0x11ce55===(_0x4ef56d["pointer"]&&_0x4ef56d['pointer']['x']>0x0?'R':'L')&&_0x39d05e>0xba)_0x876ee3["mode"]="swat",_0x32166c["set"]((_0x11ce55==='L'?-0x1:0x1)*0.62,1.25,1.05),_0x876ee3["pos"]["lerp"](_0x32166c,_0x447f90(0x1a));else{if((_0xa0f33f||_0xb6155b>0.05)&&_0x39d05e>0xba)_0x876ee3["mode"]="rest",_0x32166c["copy"](_0x175e50[_0x11ce55]),_0x32166c['z']+=_0xa0f33f?0.85:0.2*_0xb6155b,_0x32166c['y']=_0xa0f33f?0.52:_0x32166c['y'],_0x876ee3["pos"]["lerp"](_0x32166c,_0x447f90(0x8));else{if(_0x39d05e>0xba){_0x876ee3["mode"]=_0x1e1062?'up':"rest";let _0x147ee3=_0x32166c['copy'](_0x1e1062?_0x43f46d[_0x11ce55]:_0x175e50[_0x11ce55]);if(!_0x1e1062){_0x147ee3['x']+=_0x56172b*_0x147ee3['y'];_0x147ee3['z']+=_0x6a9fb3*_0x147ee3['y'];}_0x1e1062&&(_0x147ee3['z']+=_0x6a9fb3*0.6),_0x876ee3["pos"]["lerp"](_0x147ee3,_0x447f90(_0x1e1062?0x14:0x9)),_0x1e1062&&(_0x876ee3["pos"]['y']+=Math["sin"](_0x1b8b94/0xf0+(_0x11ce55==='L'?0x0:1.8))*0.004);}}}}}}}if(_gpState&&_gpState.active&&_gpState.blend>0.04&&!_inForcedAct&&!_0x22bd8e&&_gpParts.ancStickL){const _gb=_gpState.blend;const _isCatLeftPaw=_0x11ce55==="R";const _clr=(_isLPChar()?0.095:0.145)*(_0x48e8dd["footSize"]||1);let _anc;let _zPull=-0.13;if(_isCatLeftPaw){const _dp=_gpState.dUp||_gpState.dDown||_gpState.dLeft||_gpState.dRight;if(_gpState.lb||_gpState.smLt>0.25){_anc=_gpParts.ancLB;_zPull=-0.06;}else if(_dp){_anc=_gpParts.ancDpad;_zPull=-0.10;}else{_anc=_gpParts.ancStickL;_zPull=-0.13;}}else{if(_gpState.a){_anc=_gpParts.ancBtnA;_zPull=-0.10;}else if(_gpState.b){_anc=_gpParts.ancBtnB;_zPull=-0.10;}else if(_gpState.x){_anc=_gpParts.ancBtnX;_zPull=-0.10;}else if(_gpState.y){_anc=_gpParts.ancBtnY;_zPull=-0.10;}else if(_gpState.rb||_gpState.smRt>0.25){_anc=_gpParts.ancRB;_zPull=-0.06;}else if(Math.hypot(_gpState.smRx,_gpState.smRy)>0.12){_anc=_gpParts.ancStickR;_zPull=-0.12;}else{_anc=_gpParts.ancFace;_zPull=-0.14;}}_anc.getWorldPosition(_gpTmp);_0x32166c.set(_gpTmp.x,_gpTmp.y+_clr,_gpTmp.z+_zPull);_0x876ee3["mode"]="rest";_0x876ee3["pos"].lerp(_0x32166c,_0x447f90(26)*_gb);}else if(_0x876ee3["mode"]==="rest"&&_0x876ee3["pos"]["z"]>0.77){const _kbClear=_0x56bdb6(0.77,0.88,_0x876ee3["pos"]["z"]);_0x876ee3["pos"]["y"]=Math.max(_0x876ee3["pos"]["y"],0.11+0.39*_kbClear);}_0x1a910b["copy"](_0x1baa59[_0x11ce55]),_0x1a910b['x']+=_0x56172b*_0x1a910b['y'],_0x1a910b['z']+=_0x6a9fb3*_0x1a910b['y'],_0x1a910b['y']=_0x1a910b['y']*(0x1-_0x6a9fb3*_0x6a9fb3*0.35-(_isGChar()?_0x6a9fb3*0.28:0))*_0x351e4f+_0x198c6c*0.02+_0x202a07*0.06-(_isGChar()&&_0x876ee3["pos"]["y"]<0.65?(0.65-_0x876ee3["pos"]["y"])*0.48:0),_0xbcf8ca(_0x876ee3,_0x1a910b);}if(_0x199580(),_0x395b26["visible"]=_0x18b5b3&&_0x543c3a['R']["mode"]==="lick",_0x395b26["visible"]){let _0x34c1bf=Math['sin'](_0x1b8b94/0x8c);_0x395b26["position"]['y']=-0.36-0.05*_0x34c1bf,_0x395b26["position"]['z']=_isLPChar()?0.66:0.60,_0x395b26['scale']["set"](0.06,0.085+0.03*_0x34c1bf,0.04);}(()=>{const _vl=_voidState.voiceLevel||0;_voidState.voiceSm+=(_vl-(_voidState.voiceSm||0))*_0x447f90(_vl>(_voidState.voiceSm||0)?28:14);const _vs=_voidState.voiceSm||0;const _syl=_vs>0.03?(0.78+0.22*Math.sin(_0x1b8b94/52)*Math.cos(_0x1b8b94/87)):0;const _talk=Math.min(1.18,_vs*_syl*(_voidState.voiceMouthScale||1));const _mAmt=Math.max(_0x13d31c,_talk);_0x2ce600["visible"]=_mAmt>0.04;if(_0x2ce600["visible"]){const _zOff=_isLPChar()?0.068:0.014;if(_0x13d31c>=_talk){_0x5c154c(_0x2ce600,0x0,-0.31-0.05*_0x13d31c,0.03+0.085*_0x13d31c,0.01+0.14*_0x13d31c,0x0,_zOff);}else{const _vm=Math.sin(_0x1b8b94/66);const _my=(_isGChar()?-0.30:-0.335)-0.03*_talk;const _rx=(0.042+0.078*_talk)*(1+0.16*_vm);const _ry=(0.016+0.115*_talk)*(1-0.12*_vm);_0x5c154c(_0x2ce600,0x0,_my,_rx,_ry,0x0,_zOff);}}})(),_0x1af592["style"]["display"]=_0x22bd8e?"block":"none",_0x22bd8e&&(_0x352e95["getWorldPosition"](_0x6c8938),_0x6c8938['x']+=0.5,_0x6c8938['y']+=0.5,_0x6c8938['project'](_0x794f87),_0x1af592['style']['left']=(_0x6c8938['x']+0x1)/0x2*_0x2d13c4+'px',_0x1af592["style"]["top"]=(0x1-_0x6c8938['y'])/0x2*_0x55ce42+'px'),_0x4ef56d["chips"]=_0x4ef56d["chips"]["filter"](_0x31530f=>{!_0x31530f["gone"]&&!_0x4ef56d["down"]['has'](_0x31530f["code"])&&_0x1b8b94-_0x31530f['born']>0x12c&&(_0x31530f['gone']=_0x1b8b94);let _0x496608=_0x31530f["gone"]?(_0x1b8b94-_0x31530f["gone"])/0xf0:0x0;return _0x496608>=0x1?(_0x31530f['el']['remove'](),!0x1):(_0x6c8938["set"](_0x31530f['k']['x'],0.75,_0x31530f['k']['z'])["project"](_0x794f87),_0x31530f['el']['style']["left"]=(_0x6c8938['x']+0x1)/0x2*_0x2d13c4+'px',_0x31530f['el']["style"]["top"]=(0x1-_0x6c8938['y'])/0x2*_0x55ce42-_0x496608*0x8+'px',_0x31530f['el']["style"]["opacity"]=String(Math["min"](0x1,(_0x1b8b94-_0x31530f["born"])/0x50)*(0x1-_0x496608)),!0x0);}),_0x4a0c85=requestAnimationFrame(_0x276516);}let _0x5c5188=_0x4e562c=>Math["max"](0x0,_0x485335["findIndex"](_0x4f531d=>_0x4f531d['id']===_0x4e562c));_0x429273=_0x5c5188(_0x575f4a["coat"]),_0x1a7058(_0x429273),_0x5b5b4c(),_0x4a0c85=requestAnimationFrame(_0x276516);let _0x2a3c4b=()=>{_0x4f8e96&&(_0x4da99e["eye"]["color"]["set"](_0x4f8e96),_0x4da99e["eye2"]["color"]["set"](_0x4f8e96),_0x4da99e["shut"]['color']["set"](_0x4f8e96),_0x4da99e["shut2"]["color"]["set"](_0x4f8e96),_0x1bffe0['set'](_0x4f8e96)),_0x25e534&&_0x1bffe0["set"](_0x25e534);},_0x4861f7=(_0x19ceb6,_0x348f26)=>'#'+new _0x5b5420(_0x19ceb6)["multiplyScalar"](_0x348f26)["getHexString"](),_0x2359eb=_0x18c4b2=>{let _0x1ad02d=new _0x5b5420(_0x18c4b2);return 0.2126*_0x1ad02d['r']+0.7152*_0x1ad02d['g']+0.0722*_0x1ad02d['b'];},_0x260426=_0x19603b=>{let _0x4dd19a=(_0x3d841a,_0x2a1f84)=>/^#[0-9a-fA-F]{6}$/["test"](_0x3d841a||'')?_0x3d841a:_0x2a1f84,_0x4fac6a=_0x4dd19a(_0x19603b["fur"],"#a08a6c"),_0x5db920=_0x19603b["pattern"]||'solid',_0x5cecf6=_0x2359eb(_0x4fac6a),_0xa65e07=_0x5cecf6<0.08,_0x4eae80=_0x5cecf6>0.7,_0x532ac8=["bicolor","tabbyWhite","tuxedo","ragdoll","bengal"].includes(_0x5db920)?_0x4dd19a(_0x19603b["white"],"#f8f6ef"):_0x4fac6a;return{'id':"custom",'name':'自定义','pattern':_0x5db920==="tabbyWhite"?"tabby soft-bib":_0x5db920==="ragdoll"?"points ragdoll":_0x5db920,'mask':_0x4dd19a(_0x19603b.ear,_0x4fac6a),'leg':(_0x5db920==="points")?_0x4dd19a(_0x19603b.ear,_0x4fac6a):(_0x5db920==="ragdoll"?_0x4dd19a(_0x19603b.white,"#ffffff"):void 0),'legTop':_0x5db920==="ragdoll"?_0x4dd19a(_0x19603b.ear,_0x4fac6a):void 0,'legFade':(_0x5db920==="points"||_0x5db920==="ragdoll")?[0.35,0.65]:void 0,'dark':_0xa65e07,'pale':_0x4eae80,'fur':_0x4fac6a,'patch':_0x532ac8,'stripe':(_0x5db920["startsWith"]('tabby')||_0x5db920==="bengal")?_0x4dd19a(_0x19603b["stripe"],_0x4861f7(_0x4fac6a,0.55)):_0x4fac6a,'patchA':_0x4dd19a(_0x19603b['spotA'],"#e9973f"),'patchB':_0x4dd19a(_0x19603b["spotB"],"#1d1c1a"),'ear':_0x4dd19a(_0x19603b["ear"],_0x4fac6a),'tail':_0x4dd19a(_0x19603b["tail"],_0x4fac6a),'inner':_0x4dd19a(_0x19603b['inner'],'#e6a6a0'),'eye':_0x4dd19a(_0x19603b["eyeLeft"],"#e2b93b"),'eye2':_0x4dd19a(_0x19603b['eyeRight'],_0x4dd19a(_0x19603b['eyeLeft'],"#e2b93b")),'pupil':_0x4dd19a(_0x19603b["pupilLeft"],"#0b0b0b"),'pupil2':_0x4dd19a(_0x19603b["pupilRight"],_0x4dd19a(_0x19603b["pupilLeft"],"#0b0b0b")),'line':_0x4eae80?'#8a8676':_0xa65e07?"#8b8f86":_0x4861f7(_0x4fac6a,0.4),'whisker':_0x4eae80?"#b5b1a2":'#f4f4ee','whiskerOut':_0x4eae80?"#b5b1a2":_0xa65e07?_0x4fac6a:void 0x0};},_0x147de3=_0x3c19af=>{let _0x3a0991=performance['now'](),_0xe44949=_0x3c19af==='Left'?'R':'L';_0x9c7272(_0x3a0991),_0x3ff091(_0xe44949,(_0xe44949==='L'?-0x1:0x1)*_0x421df4(0.45,0x1),_0x1c0a90['z0']+_0x421df4(0.35,0.7),_0x3a0991,null);},_0x41856f=new Set(),_0x593b52=0x0,_0x51bc08=0x0,_0x25f2fd=0xea60,_0x1f6008=new Map(),_0x2de95f=_0x575f4a['holdKeys']!==!0x1,_0x9fbedd=_0x2e0b0c=>/^(Meta|Control|Alt)(Left|Right)$/["test"](_0x2e0b0c),_0x2b56da=_0x26e9a1=>[..._0x26e9a1]['some'](_0x9fbedd),_0x227deb=setInterval(()=>{let _0x44db47=performance["now"]();for(let [_0x4859a1,_0x3b8fb6]of _0x1f6008)_0x44db47-_0x3b8fb6['at']>(_0x4859a1==="CapsLock"?0x12c:_0x3b8fb6["command"]||!_0x2de95f?0x578:_0x25f2fd)&&(_0x2e342e(_0x4859a1),_0x1f6008["delete"](_0x4859a1));_0x4ef56d["mouseDown"]&&_0x51bc08&&_0x44db47-_0x51bc08>_0x25f2fd&&(_0x4ef56d["mouseDown"]=!0x1);},0xc8);let _startPreSleep=(_now=performance.now())=>{
  const _preActs=["stretch","yawn","ear"];
  const _chosen=_preActs[Math.floor(Math.random()*_preActs.length)];
  const _dur=_chosen==="yawn"?2200:_chosen==="stretch"?2000:1100;
  _0x4ef56d.lastMouse=-1e9;
  _0x4ef56d.lastKey=-1e9;
  _0x4ef56d.mouseDown=false;
  _0x4ef56d.btnL=_0x4ef56d.btnR=_0x4ef56d.btnM=false;
  _0x5042d7.at=-1e9;
  _0x5042d7.vx=0;
  _0x5042d7.vz=0;
  _0x4ef56d.wigX=0;
  _0x4ef56d.wigZ=0;
  _0x4ef56d.happyUntil=0;
  _0x4ef56d.pet=false;
  _0x4ef56d.act=_chosen;
  _0x4ef56d.actUntil=_now+_dur;
  _0x4ef56d.forcedActUntil=_now+_dur+350;
  _0x4ef56d.nextAct=_now+_dur+3000;
  _0x4ef56d.sleepAt=_now+_dur;
  _0x7c2c9b();
};
return{
  getShape:()=>({..._0x48e8dd}),
  isPetting:()=>!!(_0x4ef56d.pet || performance.now() < _0x4ef56d.happyUntil),
  cancelPet:()=>{_0x4ef56d.pet=false;_0x4ef56d.happyUntil=0;},
  setVoiceLevel:(level,wakeOnTalk=true)=>{
    const v=Math.max(0,Math.min(1,Number(level)||0));
    _voidState.voiceLevel=v;
    if(v>0.14 && wakeOnTalk && _0x4ef56d.sleepAt){
      _0x9c7272(performance.now());
    }
  },
  setGamepadState:(gp={})=>{
    if(!gp || typeof gp!=="object") return;
    if("active" in gp) _gpState.active=!!gp.active;
    if("lx" in gp) _gpState.lx=Number(gp.lx)||0;
    if("ly" in gp) _gpState.ly=Number(gp.ly)||0;
    if("rx" in gp) _gpState.rx=Number(gp.rx)||0;
    if("ry" in gp) _gpState.ry=Number(gp.ry)||0;
    if("lt" in gp) _gpState.lt=Number(gp.lt)||0;
    if("rt" in gp) _gpState.rt=Number(gp.rt)||0;
    for(const k of ["a","b","x","y","lb","rb","dUp","dDown","dLeft","dRight","start","back","l3","r3"]){
      if(k in gp) _gpState[k]=!!gp[k];
    }
    if(gp.hasMotion){
      _0x9c7272(performance.now());
    }
  },
  triggerAction:(act)=>{
    const now=performance.now();
    // Soltar inmediatamente el mouse y teclado para que el gato pueda ejecutar el truco
    _0x4ef56d.lastMouse=-1e9;
    _0x4ef56d.lastKey=-1e9;
    _0x4ef56d.mouseDown=false;
    _0x4ef56d.btnL=_0x4ef56d.btnR=_0x4ef56d.btnM=false;
    _0x5042d7.at=-1e9;
    _0x5042d7.vx=0;
    _0x5042d7.vz=0;
    _0x4ef56d.wigX=0;
    _0x4ef56d.wigZ=0;
    if(act==="sleep"){
      _startPreSleep(now);
      return;
    }
    _0x9c7272(now);
    if(act==="spin"){
      _0x4ef56d.forcedActUntil=now+2800;
      _0x4ef56d.spinning=true;
      _0x4ef56d.spin=0;
      return;
    }
    if(act==="happy"){
      _0x4ef56d.forcedActUntil=now+2600;
      _0x4ef56d.happyUntil=now+2600;
      return;
    }
    const durs={ear:900,lick:3200,stare:4200,stretch:2000,yawn:2200,tail:1900,pounce:1500,tilt:1900};
    const dur=durs[act]||2000;
    _0x4ef56d.forcedActUntil=now+dur;
    _0x4ef56d.act=act;
    _0x4ef56d.actUntil=now+dur;
  },
  setVoidExtras:(opts={})=>{
    if("ganutriaCustomCoat" in opts && opts.ganutriaCustomCoat && typeof opts.ganutriaCustomCoat === "object"){
      const gc = opts.ganutriaCustomCoat;
      const gIdx = _0x5c5188("ganutria-custom");
      if(gIdx >= 0 && _0x485335[gIdx]){
        const fur = gc.fur || "#B4968C";
        const stripe = gc.stripe || fur;
        _0x485335[gIdx] = {
          ..._0x485335[gIdx],
          fur,
          patch: gc.patch || "#E2D0C6",
          bean: gc.bean || "#F2A7B0",
          stripe,
          tail: stripe,
          ear: fur,
          inner: gc.inner || "#ECA2A8",
          eye: gc.eye || "#181214",
          shut: "#3E2A23"
        };
        if(_0x485335[_0x429273] && _0x485335[_0x429273].id === "ganutria-custom"){
          _0x1a7058(_0x429273);
          _0x2a3c4b();
        }
      }
    }
    if("lowpolyCustomCoat" in opts && opts.lowpolyCustomCoat && typeof opts.lowpolyCustomCoat === "object"){
      const lc = opts.lowpolyCustomCoat;
      const lIdx = _0x5c5188("lowpoly-custom");
      if(lIdx >= 0 && _0x485335[lIdx]){
        const fur = lc.fur || "#F1D7B9";
        _0x485335[lIdx] = {
          ..._0x485335[lIdx],
          fur,
          patch: lc.patch || "#FAF5E9",
          sole: lc.sole || "#9E8B78",
          ear: lc.ear || fur,
          tail: lc.tail || lc.ear || fur,
          inner: lc.inner || "#F29CA7",
          eye: lc.eye || "#C67B39",
          pupil: lc.pupil || "#161210",
          whisker: lc.whisker || "#8B7B6B",
          shut: lc.shut || "#7D5C46"
        };
        if(_0x485335[_0x429273] && _0x485335[_0x429273].id === "lowpoly-custom"){
          _syncLPCoat(_0x485335[lIdx]);
          _0x1a7058(_0x429273);
          _0x2a3c4b();
        }
      }
    }
    if("character" in opts && opts.character){
      const nextChar = (opts.character === "ganutria" || opts.character === "lowpoly" || opts.character === "ganutria-lowpoly") ? opts.character : "cat";
      const isG = nextChar === "ganutria" || nextChar === "ganutria-lowpoly";
      const isLP = nextChar === "lowpoly" || nextChar === "ganutria-lowpoly";
      const isLPG = nextChar === "ganutria-lowpoly";
      const isSmoothG = nextChar === "ganutria";
      const isLPCat = nextChar === "lowpoly";
      const changedChar = _voidState.character !== nextChar;
      _voidState.character = nextChar;
      if(_ganutriaGroup) _ganutriaGroup.visible = isSmoothG;
      if(_lpBodyGroup) _lpBodyGroup.visible = isLP;
      if(_lpHeadGroup) _lpHeadGroup.visible = isLP;
      if(_lpNose) _lpNose.visible = isLPCat;
      if(_lpHindFeetGroup) _lpHindFeetGroup.visible = isLPCat;
      if(_lpgHindFeetGroup) _lpgHindFeetGroup.visible = isLPG;
      if(_lpTailMesh) _lpTailMesh.visible = isLP;
      if(_0x132397) _0x132397.visible = !isLP;
      if(_smoothBodyRim) _smoothBodyRim.visible = !isLP;
      if(_0x1c62fe) _0x1c62fe.visible = false;
      if(_smoothHeadMesh) _smoothHeadMesh.visible = !isLP;
      if(_smoothHeadRim) _smoothHeadRim.visible = !isLP;
      if(_smoothNoseGroup) _smoothNoseGroup.visible = (nextChar === "cat");
      if(_0x3bded5) _0x3bded5.visible = false;
      // Swap Keyboard & Mouse between smooth versions and faceted Low-Poly versions!
      if(_0x456bcf) _0x456bcf.visible = !isLP;
      if(_lpKbBase){
        _lpKbBase.visible = isLP;
        if(_0x456bcf) _lpKbBase.position.x = _0x456bcf.position.x;
      }
      _0x1dca4a.forEach(k => {
        if(k.lpGeom && k.smoothGeom){
          k.mesh.geometry = isLP ? k.lpGeom : k.smoothGeom;
          k.mesh.material = isLP ? k.lpMat : k.smoothMat;
          if(k.mesh.children[0]) k.mesh.children[0].position.y = isLP ? 0.052 : 0.047;
        }
      });
      if(_0x1d8140) _0x1d8140.visible = false;
      if(_0x51ec3c) _0x51ec3c.visible = false;
      if(_0x73be1e) _0x73be1e.visible = false;
      if(_0x3149a8) _0x3149a8.visible = false;
      if(_mxSmooth) _mxSmooth.group.visible = !isLP;
      if(_mxLP) _mxLP.group.visible = isLP;
      _0x147ba5.forEach((earPivot, idx) => {
        if(earPivot.children[0]) earPivot.children[0].visible = !isLP;
        if(earPivot.children[1]) earPivot.children[1].visible = !isLP;
        if(_smoothEarRims[idx]) _smoothEarRims[idx].visible = !isLP;
        if(_lpEars[idx]) _lpEars[idx].visible = isLPCat;
        if(_lpgEars[idx]) _lpgEars[idx].visible = isLPG;
      });
      // Hide small cat hind-paw nubs in Ganutria & Low-Poly modes, and hide old 3D forehead pill stripes
      _0xf20c22.forEach(f => { f.visible = !isG && !isLP; });
      _0x225c39.forEach(s => { s.mesh.visible = false; });
      // Ganutria front paws are solid otter-brown (no white socks)
      for(const side of ["L","R"]){
        if(_0x543c3a[side] && _0x543c3a[side].foot && _0x543c3a[side].foot.children[1]){
          _0x543c3a[side].foot.children[1].material = isG ? _gPawMat : _0x4da99e["patch"];
        }
      }
      // Smooth whiskers: hidden in Low-Poly (uses crisp low-poly whiskers), 2 whiskers per cheek in Ganutria
      _0x57fbfb.forEach(w => { w.pivot.visible = isLP ? false : !(isG && w.i === 2); });
      if(isG){
        // Sit Ganutria's entire body and hind feet behind the keyboard, keep the mouse right next to its paw,
        // and place the tail on the mouse's side (Ganutria's right side) so the tail controls the mouse!
        const _ts = -_0x33d11f;
        _0x52cd6d.position.set(0.12*_0x33d11f, 0.04, 0.04);
        _0x4d90b3.set(-1.02*_0x33d11f, 0.22, 0.52);
        _0x356ee9.set(0, 4.0, 8.25);
        _0xef7c19.set(0, 1.20, 0.48);
        const gTailPts=[[_ts*0.32,0.24,-0.48],[_ts*0.76,0.16,-0.40],[_ts*1.16,0.24,-0.32],[_ts*1.50,0.44,-0.26],[_ts*1.78,0.66,-0.22],[_ts*2.00,0.82,-0.20]];
        const gSleepPts=[[_ts*0.30,0.36,-0.75],[_ts*0.84,0.15,-0.62],[_ts*1.22,0.12,-0.42],[_ts*1.44,0.12,-0.10],[_ts*1.46,0.12,0.26],[_ts*1.30,0.12,0.52]];
        _0x1dd94c.forEach((p,idx)=>p.set(...gTailPts[idx]));
        _0xf2a2a3.forEach((p,idx)=>p.set(...gSleepPts[idx]));
      } else if(isLP){
        _0x52cd6d.position.set(0, 0.02, 0.05);
        _0x4d90b3.set(-1.5125*_0x33d11f, 0, 1.08);
        _0x356ee9.set(0, 4.05, 8.20);
        _0xef7c19.set(0, 1.24, 0.48);
        // Chunky angular low-poly tail matching the exact right-upward sweep of the reference image
        const lpTailPts=[[0.36,0.34,-0.38],[0.86,0.30,-0.36],[1.22,0.44,-0.30],[1.42,0.74,-0.24],[1.66,0.92,-0.20],[1.92,0.98,-0.18]];
        const lpSleepPts=[[0.34,0.32,-0.55],[0.86,0.16,-0.48],[1.22,0.14,-0.28],[1.42,0.14,0.02],[1.42,0.14,0.32],[1.22,0.14,0.54]];
        _0x1dd94c.forEach((p,idx)=>p.set(...lpTailPts[idx]));
        _0xf2a2a3.forEach((p,idx)=>p.set(...lpSleepPts[idx]));
      } else {
        _0x52cd6d.position.set(0, 0.02, 0.06);
        _0x4d90b3.set(-1.5125*_0x33d11f, 0, 1.08);
        _0x356ee9.set(0, 4.05, 8.15);
        _0xef7c19.set(0, 1.20, 0.48);
        const cTailPts=[[0.34,0.34,-0.40],[0.84,0.28,-0.36],[1.20,0.44,-0.30],[1.42,0.72,-0.24],[1.66,0.88,-0.20],[1.88,0.92,-0.18]];
        const cSleepPts=[[0.32,0.34,-0.55],[0.84,0.15,-0.48],[1.22,0.12,-0.28],[1.44,0.12,0.02],[1.46,0.12,0.32],[1.26,0.12,0.52]];
        _0x1dd94c.forEach((p,idx)=>p.set(...cTailPts[idx]));
        _0xf2a2a3.forEach((p,idx)=>p.set(...cSleepPts[idx]));
      }
      if(changedChar || !_voidState._charInit){
        _voidState._charInit = true;
        _0x3d1076 = -1;
        _0x214126(_0x4ef56d.tailDown||0, 0);
        _0x1a7058(_0x429273);
        _0x2a3c4b();
        _0x5b5b4c();
        for(const side of ["L","R"]){
          _0x543c3a[side].pos.copy(_0x175e50[side]);
          _0x543c3a[side].to.copy(_0x175e50[side]);
        }
      }
    }
    if("privacyMode" in opts){
      _voidState.privacy = !!opts.privacyMode;
    }
    if("voiceMouthScale" in opts && Number.isFinite(Number(opts.voiceMouthScale))){
      _voidState.voiceMouthScale = Math.max(0.5, Math.min(1.8, Number(opts.voiceMouthScale)));
    }
    if("voiceHeadBob" in opts){
      _voidState.voiceHeadBob = opts.voiceHeadBob !== false;
    }
    if("gamepadActive" in opts){
      _gpState.active = !!opts.gamepadActive;
    }
    if("gamepadColors" in opts && opts.gamepadColors && typeof opts.gamepadColors === "object"){
      const gc = opts.gamepadColors;
      for(const k of ["body","grip","stick","btnA","btnB","btnX","btnY","accent"]){
        if(gc[k]) _gpState.colors[k] = gc[k];
      }
      _gpMats.body.uniforms.uColor.value.set(_gpState.colors.body);
      _gpMats.grip.uniforms.uColor.value.set(_gpState.colors.grip);
      _gpMats.stick.uniforms.uColor.value.set(_gpState.colors.stick);
      _gpMats.dpad.uniforms.uColor.value.set(_gpState.colors.stick);
      _gpMats.micro.uniforms.uColor.value.set(_gpState.colors.grip);
      _gpMats.btnA.uniforms.uColor.value.set(_gpState.colors.btnA);
      _gpMats.btnB.uniforms.uColor.value.set(_gpState.colors.btnB);
      _gpMats.btnX.uniforms.uColor.value.set(_gpState.colors.btnX);
      _gpMats.btnY.uniforms.uColor.value.set(_gpState.colors.btnY);
      _gpMats.guide.uniforms.uColor.value.set(_gpState.colors.accent);
    }
    if("showCollar" in opts && _collarGroup) _collarGroup.visible = false;
    if("accent" in opts && opts.accent){
      _voidState.accent = opts.accent;
      _collarMat.color.set(opts.accent);
      if(_voidState.active) _0x5a6c6b.uniforms.rim.value.set(opts.accent);
    }
    if("tagColor" in opts && opts.tagColor){
      _voidState.tagColor = opts.tagColor;
      _tagMat.color.set(opts.tagColor);
    }
    if("outline" in opts){
      _voidState.baseOutline = !!opts.outline;
      if(!_voidState.active) _0x29a8ee = _voidState.baseOutline;
    }
    if("voidMode" in opts){
      _voidState.active = !!opts.voidMode;
      if(_voidState.active){
        _0x29a8ee = true;
        _0x5a6c6b.uniforms.rim.value.set(_voidState.accent);
        _0x439e0b = 1.65;
      } else {
        _0x29a8ee = !!_voidState.baseOutline;
        const c = _0x485335[_0x429273] || _0x485335[0];
        const pale = !!c.pale || c.fur === "#f8f6ef";
        _0x5a6c6b.uniforms.rim.value.set(pale ? "#b5b1a2" : "#f1eee2");
        _0x439e0b = pale ? 0.7 : 1;
      }
    }
    if("shape" in opts && opts.shape && typeof opts.shape === "object"){
      let changed = false;
      for(const [k, v] of Object.entries(opts.shape)){
        if(k in _0x48e8dd && typeof v === "number" && Number.isFinite(v)){
          _0x48e8dd[k] = v;
          changed = true;
        }
      }
      if(changed) _0x5b5b4c();
    }
  },
  'coats':_0x485335["map"](_0x1144e6=>_0x1144e6['id']),'setInput'(_0x221126,_0x43109b){for(let _0x45d7b0 of _0x41856f)_0x221126['has'](_0x45d7b0)||(_0x2e342e(_0x45d7b0),_0x1f6008['delete'](_0x45d7b0));let _0x8044be=_0x2b56da(_0x221126);for(let _0x295c64 of _0x221126)_0x41856f["has"](_0x295c64)?_0x8044be&&_0x1f6008["has"](_0x295c64)&&!_0x9fbedd(_0x295c64)&&(_0x1f6008["get"](_0x295c64)["command"]=!0x0):(_0x10a516(_0x295c64),_0x1f6008["set"](_0x295c64,{'at':performance['now'](),'command':_0x8044be&&!_0x9fbedd(_0x295c64)}));_0x41856f=new Set(_0x221126);let _0xee6532=performance["now"](),_0xc982ce=_0x43109b["size"];_0xc982ce!==_0x593b52&&(_0xee6532>=(_0x4ef56d.forcedActUntil||0)&&(_0x9c7272(_0xee6532),_0x4ef56d['lastMouse']=_0xee6532),_0x4ef56d['mouseDown']=_0xc982ce>0x0&&_0xee6532>=(_0x4ef56d.forcedActUntil||0),_0x593b52=_0xc982ce,_0x51bc08=_0xc982ce>0x0?_0xee6532:0x0),_0x4ef56d["btnL"]=_0x43109b["has"]("left"),_0x4ef56d["btnR"]=_0x43109b["has"]('right'),_0x4ef56d["btnM"]=_0x43109b["has"]("middle");},'tap'(_0x30c6ff){if(!_0x36ff05){_0x147de3(_0x30c6ff);return;}let _0xfa8662=performance['now']();setTimeout(()=>{!_0x266b8c&&_0x2ded77<_0xfa8662&&!_0x4ef56d["down"]["size"]&&!_0x41856f["size"]&&_0x147de3(_0x30c6ff);},0x2d);},'setOptions'(_0xd6daae){'showKeyboard'in _0xd6daae&&(_gpState.wantKb=!!_0xd6daae["showKeyboard"],_0xe464d0['visible']=_gpState.wantKb&&_gpState.blend<=0.35),"showMouse"in _0xd6daae&&(_gpState.wantMouse=!!_0xd6daae["showMouse"],_0x2a5098["visible"]=_gpState.wantMouse&&_gpState.blend<=0.35),"followKeys"in _0xd6daae&&(_0x36ff05=!!_0xd6daae["followKeys"],_0x36ff05||([..._0x4ef56d["down"]["keys"]()]['forEach'](_0x2e342e),_0x41856f=new Set(),_0x1f6008["clear"]())),"leftMouse"in _0xd6daae&&_0x114eb3(!!_0xd6daae['leftMouse']),'customCoat'in _0xd6daae&&_0xd6daae['customCoat']&&(_0x485335[_0x5c5188("custom")]=_0x260426(_0xd6daae["customCoat"]),!("coat"in _0xd6daae)&&_0x485335[_0x429273]['id']==="custom"&&(_0x1a7058(_0x429273),_0x2a3c4b())),"coat"in _0xd6daae&&(_0x429273=_0x5c5188(_0xd6daae["coat"]),_0x1a7058(_0x429273),_0x2a3c4b()),"eyeColor"in _0xd6daae&&(_0x4f8e96=_0xd6daae["eyeColor"]||'',_0x1a7058(_0x429273),_0x2a3c4b()),"keyColor"in _0xd6daae&&(_0x25e534=_0xd6daae["keyColor"]||'',_0x1a7058(_0x429273),_0x2a3c4b()),"mouseColor"in _0xd6daae&&_0x3149a8["material"]['color']["set"](_0xd6daae["mouseColor"]||"#f2b25c"),"capLetters"in _0xd6daae&&_0x153cce["forEach"](_0x2a9a58=>{_0x2a9a58["visible"]=_0xd6daae["capLetters"]===!0x0;}),"boardColor"in _0xd6daae&&_0x456bcf["material"]['color']["set"](_0xd6daae['boardColor']||'#22231f'),"mouseBodyColor"in _0xd6daae&&_0x4e9cb3['set'](_0xd6daae['mouseBodyColor']||"#fbfbf3"),'sleepMinutes'in _0xd6daae&&!_0x1bfb35["get"]('sleep')&&(_0x2b1758=_0x3e624c(+_0xd6daae["sleepMinutes"]||0x5,0x1,0x78)*0xea60),'outline'in _0xd6daae&&(_0x29a8ee=_0xd6daae["outline"]===!0x0),'holdKeys'in _0xd6daae&&(_0x2de95f=_0xd6daae["holdKeys"]!==!0x1),"keyLabels"in _0xd6daae&&(_0x494ebf=_0xd6daae["keyLabels"]!==!0x1,_0x4ef56d["chips"]["forEach"](_0x263f25=>_0x263f25['el']["style"]['display']=_0x494ebf?'':'none')),'everywhere'in _0xd6daae&&(_0x51e139=!!_0xd6daae['everywhere'],_0x51e139||(_0x4ef56d["pointer"]=null));},'lookAt'(_0x54b243,_0x41d11b){_0x51e139&&Number['isFinite'](_0x54b243)&&Number["isFinite"](_0x41d11b)&&(_0x4ef56d["pointer"]={'x':_0x3e624c(_0x54b243,-0x28,0x28),'y':_0x3e624c(_0x41d11b,-0x28,0x28)},_0x4f62a6=performance["now"]());},'pause'(_0x3b28dc){_0x3cda38=!!_0x3b28dc,_0x3cda38||_0x4a0c85||_0x4662fc||_0x266b8c||(_0x4a0c85=requestAnimationFrame(_0x276516));},'setSecure'(_0x368886){let _0x141139=_0xaa6984;_0xaa6984=!!_0x368886,_0xaa6984&&!_0x141139&&([..._0x4ef56d["down"]['keys']()]["forEach"](_0x2e342e),_0x41856f=new Set(),_0x1f6008["clear"](),_0x9c7272(performance["now"]()));},'releasePet'(){_0x23e961();},'overPet'(_0x1b738e,_0xb2ef15){if(!Number['isFinite'](_0x1b738e)||!Number["isFinite"](_0xb2ef15)||Math["abs"](_0x1b738e)>1.05||Math["abs"](_0xb2ef15)>1.05)return!0x1;let _0x55fe8c=_0x4fa5f0=>{for(let _0x344e5d=_0x4fa5f0;_0x344e5d;_0x344e5d=_0x344e5d["parent"])if(!_0x344e5d['visible'])return!0x1;return!0x0;};_0x8245a5.updateMatrixWorld(true);for(let [_0x202a3e,_0x39a1f3]of[[0x0,0x0],[0.055,0x0],[-0.055,0x0],[0x0,0.055],[0x0,-0.055]])if(_0x2a2999["set"](_0x1b738e+_0x202a3e,-(_0xb2ef15+_0x39a1f3)),_0x1715a9["setFromCamera"](_0x2a2999,_0x794f87),_0x1715a9["intersectObjects"](_0x8245a5["children"],!0x0)['some'](_0x1b3eb8=>_0x1b3eb8["object"]!==_0x154f85&&_0x1b3eb8["object"]!==_0x28ced7&&_0x55fe8c(_0x1b3eb8["object"])))return!0x0;return!0x1;},'overHead'(_0x98dd82,_0x3468c0){return!Number["isFinite"](_0x98dd82)||!Number["isFinite"](_0x3468c0)||Math["abs"](_0x98dd82)>0x1||Math['abs'](_0x3468c0)>0x1?!0x1:(_0x2a2999["set"](_0x98dd82,-_0x3468c0),_0x1715a9["setFromCamera"](_0x2a2999,_0x794f87),_0x1715a9["intersectObject"](_0x352e95,!0x0)["length"]>0x0);},'wheel'(_0x11626f){_0x1732a0(_0x11626f<0x0?-0x1:0x1);},'mouseMoved'(){let _0x475e60=performance["now"]();if(_0x475e60<(_0x4ef56d.forcedActUntil||0))return;_0x9c7272(_0x475e60),_0x4ef56d["lastMouse"]=_0x475e60,_0x475e60-_0x5042d7['at']>0x7d0&&(_0x4ef56d['wigX']=_0x3e624c(_0x4ef56d["wigX"]+_0x421df4(-0.07,0.07),-0.16,0.16),_0x4ef56d["wigZ"]=_0x3e624c(_0x4ef56d["wigZ"]+_0x421df4(-0.06,0.06),-0.12,0.12));},'pointerMoved'(_0x3bc094,_0x125daf){if(!Number['isFinite'](_0x3bc094)||!Number['isFinite'](_0x125daf))return;let _0x21f31b=performance['now'](),_0x5e130c=(_0x522b6c["clientWidth"]||0x12c)/0x2da;if(_0x5042d7['px']!==null&&_0x21f31b-_0x5042d7['at']<0x12c){let _0x4b7583=Math['max'](0.016,(_0x21f31b-_0x5042d7['at'])/0x3e8),_0x2c7a96=(_0x3bc094-_0x5042d7['px'])*_0x5e130c/_0x4b7583,_0x1d341b=(_0x125daf-_0x5042d7['pz'])*_0x5e130c/_0x4b7583;_0x5042d7['vx']+=(_0x2c7a96-_0x5042d7['vx'])*0.5,_0x5042d7['vz']+=(_0x1d341b-_0x5042d7['vz'])*0.5;}_0x5042d7['px']=_0x3bc094,_0x5042d7['pz']=_0x125daf,_0x5042d7['at']=_0x21f31b;},'clear'(){[..._0x4ef56d["down"]["keys"]()]["forEach"](_0x2e342e),_0x41856f=new Set(),_0x1f6008["clear"](),_0x593b52=0x0,_0x51bc08=0x0,_0x4ef56d['mouseDown']=!0x1,_0x4ef56d["btnL"]=_0x4ef56d["btnR"]=_0x4ef56d["btnM"]=!0x1;},'state'(){let _0x241b58=performance["now"]();return _0x38ed11(_0x241b58)?"sleeping":_0x4ef56d["pet"]||_0x241b58<_0x4ef56d['happyUntil']?"petting":_0x241b58-_0x4ef56d['lastKey']<0xbb8?"typing":_0x2a5098['visible']&&_0x241b58-_0x4ef56d["lastMouse"]<0x898?"mouse":"idle";},'stare'(){_0x4ef56d["act"]="stare",_0x4ef56d['actUntil']=performance['now']()+0x1068;},'fastForwardToSleep'(){_0x4ef56d["sleepAt"]=performance["now"](),_0x4ef56d["lastKey"]=_0x4ef56d["lastMouse"]=-0x3b9aca00;},'destroy'(){_0x266b8c=!0x0,clearInterval(_0x227deb),cancelAnimationFrame(_0x4a0c85),clearTimeout(_0x4662fc),_0x55c455['forEach'](_0x24c30c=>_0x24c30c()),_0x4ef56d['chips']["forEach"](_0x2cb291=>_0x2cb291['el']["remove"]()),_0x1af592["remove"](),_0x4dafe6['domElement']["remove"](),_0x350f2b["dispose"](),_0x5a6c6b["dispose"](),_0x4dafe6["dispose"]();}};}