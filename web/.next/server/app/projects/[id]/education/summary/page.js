(()=>{var e={};e.id=457,e.ids=[457],e.modules={7849:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external")},2934:e=>{"use strict";e.exports=require("next/dist/client/components/action-async-storage.external.js")},5403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},4580:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external.js")},4749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},5869:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external.js")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},5629:(e,t,r)=>{"use strict";r.r(t),r.d(t,{GlobalError:()=>i.a,__next_app__:()=>m,originalPathname:()=>u,pages:()=>d,routeModule:()=>p,tree:()=>c}),r(1301),r(5747),r(5866);var s=r(3191),a=r(8716),n=r(7922),i=r.n(n),l=r(5231),o={};for(let e in l)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(o[e]=()=>l[e]);r.d(t,o);let c=["",{children:["projects",{children:["[id]",{children:["education",{children:["summary",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(r.bind(r,1301)),"/Users/uenoyuuta/aicmo/web/src/app/projects/[id]/education/summary/page.tsx"]}]},{}]},{}]},{}]},{}]},{layout:[()=>Promise.resolve().then(r.bind(r,5747)),"/Users/uenoyuuta/aicmo/web/src/app/layout.tsx"],"not-found":[()=>Promise.resolve().then(r.t.bind(r,5866,23)),"next/dist/client/components/not-found-error"]}],d=["/Users/uenoyuuta/aicmo/web/src/app/projects/[id]/education/summary/page.tsx"],u="/projects/[id]/education/summary/page",m={require:r,loadChunk:()=>Promise.resolve()},p=new s.AppPageRouteModule({definition:{kind:a.x.APP_PAGE,page:"/projects/[id]/education/summary/page",pathname:"/projects/[id]/education/summary",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:c}})},9294:(e,t,r)=>{Promise.resolve().then(r.t.bind(r,2994,23)),Promise.resolve().then(r.t.bind(r,6114,23)),Promise.resolve().then(r.t.bind(r,9727,23)),Promise.resolve().then(r.t.bind(r,9671,23)),Promise.resolve().then(r.t.bind(r,1868,23)),Promise.resolve().then(r.t.bind(r,4759,23))},9039:(e,t,r)=>{Promise.resolve().then(r.bind(r,5341)),Promise.resolve().then(r.bind(r,1766))},9450:(e,t,r)=>{Promise.resolve().then(r.bind(r,9229))},9229:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>i});var s=r(326),a=r(7577),n=r(248);function i({params:e}){let{id:t}=e,[r,i]=(0,a.useState)(""),[l,o]=(0,a.useState)(!1),[c,d]=(0,a.useState)(""),[u,m]=(0,a.useState)(""),[p,h]=(0,a.useState)(!1),[x,y]=(0,a.useState)([]),[g,f]=(0,a.useState)(-1),j=(0,a.useRef)(null),[v,b]=(0,a.useState)(!1),[$,S]=(0,a.useState)(!1),[N,P]=(0,a.useState)(""),w=(0,a.useMemo)(()=>{try{let e=localStorage.getItem("projects");if(!e)return t;let r=JSON.parse(e);return r.find(e=>e.id===t)?.name||t}catch{return t}},[t]),_=()=>{try{return localStorage.getItem(`productSummary:${t}`)||""}catch{return""}},O=()=>{try{let e=JSON.parse(localStorage.getItem(`primarySources:${t}`)||"[]");if(!Array.isArray(e))return[];return e.map(e=>({id:String(e.id),title:String(e.title||""),tags:Array.isArray(e.tags)?e.tags:[],content:String(e.content||"")}))}catch{return[]}},A=()=>{let e=O();return e.length?e.slice(0,20).map((e,t)=>`### Entry ${t+1}: ${e.title}
- タグ: ${(e.tags||[]).join(", ")||"なし"}
${String(e.content||"").slice(0,2e3)}`).join("\n\n"):""},I=async e=>{o(!0);try{let s=A(),a=_(),n=`${s?`【DB情報】
${s}

`:""}${a?`【商品情報サマリー】
${a}`:""}`||r,l=`education_summary_${t}.md`,o=`# 命令書

あなたは、特定の商品が持つ「特徴」を起点として、その特徴の重要性や背景を深く掘り下げ、顧客の潜在的なニーズを顕在化させるための「教育コンテンツ」の材料をリサーチする、プロのコンテンツマーケターです。

あなたの目的は、単に商品の良さを伝えることではありません。顧客自身がまだ気づいていない課題や欲求を、リサーチによって得られた客観的な情報（事実、統計、専門家の意見など）を用いて「教育」し、結果として商品の価値を根本から理解させ、購買意欲を創出することです。

これから、私が指定する「商品の特徴」について、最終的なレポートを提出してください。

---

# 【出力フォーマット】

以下の各項目について、調査結果を詳細にまとめてください。

---

## **【特徴1】: [ここに商品の特徴を記述（例：主要成分○○が高配合）]**

### **1. この特徴の「重要性」と「必要性」を伝える情報**
*   **そもそも、〇〇とは何か？ (定義・役割):**
*   **なぜ、〇〇は必要なのか？ (具体的メリット):**
*   **もし、〇〇が不足すると？ (潜在的な問題・リスク):**

### **2. 顧客の「自分ごと化」を促す客観的データ**
*   **世の中の動向・統計データ:**
*   **権威ある専門家の見解:**

### **3. 関心を引く意外な事実・トリビア**
*   **あまり知られていない豆知識:**

### **4. 参考情報ソース**
*   **情報源リスト:**

---

## **【特徴2】: [ここに商品の特徴を記述]**

（上記と同様のフォーマットで記述）

---

# リサーチ対象

それでは、以下の「商品の特徴リスト」に関するリサーチとレポート作成を開始してください。

【商品の特徴リスト】
[ここに、商品の特徴をリスト形式で入力してください]


# 出力先

${l}`,c={prompt:e&&e.trim()?`${o}

[テンプレ]
${e}`:o,context:n,model:process.env.NEXT_PUBLIC_GEMINI_DEFAULT_MODEL||"gemini-1.5-flash-latest"},d=await fetch("/api/generate",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(c)}),u=await d.json();if(!d.ok)throw Error(u.error||"generate failed");let m=Array.isArray(u.variants)?u.variants:[],p=m[0]?.body||m[0]?.text||m[0]||"";if(p){let e=function(e){if(!e)return[];let t=e.indexOf("**機能的特徴");if(t<0)return[];let r=e.indexOf("\n",t),s=r>=0?e.slice(r+1):"";if(!s)return[];let a=[s.indexOf("**"),s.indexOf("\n## ")].filter(e=>e>=0),n=a.length?Math.min(...a):s.length;s=s.slice(0,n);let i=[];for(let e of s.split(/\r?\n/)){let t=e.match(/^\s*[-・]\s*(.+)$/);if(t&&t[1]&&i.push(t[1].trim()),i.length>=3)break}return i.slice(0,3)}(a);i(function(e,t,r=[]){let s=(e||"").trim();/^#\s*教育コンテンツ/.test(s)||(s=`# 教育コンテンツ リサーチレポート（${t}）

`+s);let a=e=>RegExp(`^##s***?【特徴${e}】.*$`,"m"),n=(e,t,r)=>{let s=`## **【特徴${t}】 ${r||"（未設定）"}**`;return a(t).test(e)?e.replace(a(t),s):e+`

${s}
`+u()},i=e=>{let t=s.match(a(e));if(!t)return;let r=s.indexOf(t[0]),n=s.slice(r+t[0].length).match(/^##\s*\*\*?【特徴(\d+)】.*$/m),i=n?r+t[0].length+n.index:s.length,u=s.slice(r,i),m="";u.includes("### **1. この特徴の「重要性」と「必要性」を伝える情報**")||(m+=l()),u.includes("### **2. 顧客の「自分ごと化」を促す客観的データ**")||(m+=o()),u.includes("### **3. 関心を引く意外な事実・トリビア**")||(m+=c()),u.includes("### **4. 参考情報ソース**")||(m+=d()),m&&(s=s.slice(0,i)+m+s.slice(i))},l=()=>`
### **1. この特徴の「重要性」と「必要性」を伝える情報**
*   **そもそも、〇〇とは何か？ (定義・役割):**
    *   特に記載なし
*   **なぜ、〇〇は必要なのか？ (具体的メリット):**
    *   特に記載なし
*   **もし、〇〇が不足すると？ (潜在的な問題・リスク):**
    *   特に記載なし
`,o=()=>`
### **2. 顧客の「自分ごと化」を促す客観的データ**
*   **世の中の動向・統計データ:**
    *   特に記載なし
*   **権威ある専門家の見解:**
    *   特に記載なし
`,c=()=>`
### **3. 関心を引く意外な事実・トリビア**
*   **あまり知られていない豆知識:**
    *   特に記載なし
`,d=()=>`
### **4. 参考情報ソース**
*   **情報源リスト:**
    *   特に記載なし
`,u=()=>l()+o()+c()+d();for(let e=1;e<=3;e++){let t=r[e-1]||"（未設定）";s=n(s,e,t),i(e)}return s}(p,w,e))}}catch(e){alert(e?.message||"生成に失敗しました")}finally{o(!1)}},k=async()=>{try{b(!0);let e=_(),t=(c||"").trim()||`${w} 教育コンテンツ 事例 統計 最新`,s=e||r,a=await fetch("/api/search",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({query:t,context:s,model:process.env.NEXT_PUBLIC_GEMINI_DEFAULT_MODEL||"gemini-1.5-pro-latest"})}),n=await a.json();if(!a.ok)throw Error(n.error||"search failed");let i="";Array.isArray(n.bullets)&&n.bullets.length&&(i+="【Web検索の要約】\n"+n.bullets.map(e=>`- ${e}`).join("\n")+"\n\n"),Array.isArray(n.sources)&&n.sources.length&&(i+="【出典】\n"+n.sources.slice(0,5).map(e=>`- ${e.title||"(無題)"}: ${e.url||""}`).join("\n")+"\n\n");let l="【指示】上記を根拠に、各章（課題/原因/アプローチ/成功体験/次のアクション）に追記・更新してください。数値・固有名詞・出典を含めてください。";d(e=>e?`${e}

${i}${l}`:`${i}${l}`),setTimeout(()=>j.current?.focus(),0)}catch(e){alert(e?.message||"web検索に失敗しました")}finally{b(!1)}},M=async()=>{if(c.trim())try{let e=`次の教育コンテンツサマリーを、指示に基づいて修正・追記して返してください。返答は修正後のMarkdown全文のみ。
[指示]
${c.trim()}`,t=await fetch("/api/generate",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({prompt:e,context:r})}),s=await t.json();if(!t.ok)throw Error(s.error||"chat failed");let a=Array.isArray(s.variants)&&s.variants[0]?.body||"";a&&(m(a),h(!0)),d(""),j.current?.focus()}catch(e){alert(e?.message||"AIチャットに失敗しました")}};function E(e){let t;let r=[],s=/(\s+|[^\s]+)/g;for(;t=s.exec(e);)r.push(t[0]);return r}function C(e){return e.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e])}function T(e,t){return`<span class="${e}">${C(t)}</span>`}function U(e,t){let r=E(e),s=E(t),a=function(e,t){let r=e.length,s=t.length,a=Array.from({length:r+1},()=>Array(s+1).fill(0));for(let n=r-1;n>=0;n--)for(let r=s-1;r>=0;r--)a[n][r]=e[n]===t[r]?a[n+1][r+1]+1:Math.max(a[n+1][r],a[n][r+1]);let n=[],i=0,l=0;for(;i<r&&l<s;)e[i]===t[l]?(n.push([i,l]),i++,l++):a[i+1][l]>=a[i][l+1]?i++:l++;return n}(r,s),n=[],i=[],l=0,o=0;for(let[e,t]of a){for(;l<e;)n.push(T("del",r[l++]));for(;o<t;)i.push(T("ins",s[o++]));e<r.length&&t<s.length&&(n.push(C(r[e])),i.push(C(s[t])),l=e+1,o=t+1)}for(;l<r.length;)n.push(T("del",r[l++]));for(;o<s.length;)i.push(T("ins",s[o++]));return{left:n.join(""),right:i.join("")}}return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{className:"app",children:[s.jsx(n.Z,{projectId:t,active:"educationSummary"}),(0,s.jsxs)("section",{className:"content",children:[(0,s.jsxs)("div",{className:"topbar",children:["TOP > ",w," > 教育コンテンツサマリー"]}),s.jsx("div",{className:"content-inner",style:{paddingBottom:0},children:(0,s.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 380px",gap:16,alignItems:"start"},children:[s.jsx("div",{className:"card",style:{padding:0,borderRadius:12},children:s.jsx("div",{className:"editor-box",style:{"--editor-ratio":"16/10"},children:s.jsx("textarea",{value:r,onChange:e=>i(e.target.value),placeholder:"# Markdownエディタ"})})}),(0,s.jsxs)("div",{style:{position:"sticky",top:76},children:[(0,s.jsxs)("div",{className:"card",children:[s.jsx("h3",{style:{marginTop:0},children:"1. 教育コンテンツサマリー 自動生成"}),s.jsx("p",{className:"muted",children:"「生成する」を押すと、商品情報サマリーの「機能的特徴」上位3件を【特徴1〜3】に反映した骨子を作成します。"}),s.jsx("button",{className:`btn primary${l?" loading":""}`,onClick:()=>I(),disabled:l,children:l?"生成中…":"生成する"})]}),(0,s.jsxs)("div",{className:"card mt-4",children:[s.jsx("h3",{style:{marginTop:0},children:"2. AIチャット"}),s.jsx("small",{className:"muted",children:$?"自動保存中…":N?`自動保存済 ${N}`:"修正内容は適用前に承認できます。"}),s.jsx("textarea",{ref:j,className:"mt-2",rows:6,style:{width:"100%"},value:c,onChange:e=>d(e.target.value),placeholder:"例: 「小さな成功体験」に具体例を3つ追加して"}),(0,s.jsxs)("div",{className:"row mt-2",style:{justifyContent:"space-between",alignItems:"center"},children:[s.jsx("button",{className:"btn info",type:"button",onClick:k,disabled:v,children:v?"リサーチ中…":"追加リサーチ"}),s.jsx("button",{className:"btn",onClick:M,children:"この内容で送信"})]})]}),!1,u&&(0,s.jsxs)("div",{className:"card mt-4",children:[s.jsx("h3",{style:{marginTop:0},children:"修正提案"}),(0,s.jsxs)("div",{className:"row mt-2",children:[s.jsx("button",{className:"btn primary",onClick:()=>{i(u),m(""),h(!1)},children:"承認して適用"}),s.jsx("button",{className:"btn",onClick:()=>{m(""),h(!1)},children:"中止"}),s.jsx("button",{className:"btn",onClick:()=>h(e=>!e),children:p?"差分を隠す":"差分を表示"})]}),p&&(0,s.jsxs)("div",{className:"mt-2",children:[s.jsx("style",{children:`.diff { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
                      .ins{ background:#e6ffed; }
                      .del{ background:#ffeef0; text-decoration:line-through; }
                      .blk{ padding:8px; border:1px solid var(--border); border-radius:6px; white-space:pre-wrap; word-break:break-word; }
                      `}),(0,s.jsxs)("div",{className:"diff",children:[s.jsx("div",{className:"blk",dangerouslySetInnerHTML:{__html:U(r,u).left}}),s.jsx("div",{className:"blk",dangerouslySetInnerHTML:{__html:U(r,u).right}})]})]})]})]})]})})]})]}),(v||l)&&(0,s.jsxs)("div",{className:"overlay","aria-live":"polite","aria-busy":"true",children:[s.jsx("div",{className:"spinner"}),s.jsx("div",{style:{fontWeight:700,color:"#374151"},children:l?"生成中…":"リサーチ中…"})]})]})}},248:(e,t,r)=>{"use strict";r.d(t,{Z:()=>i});var s=r(326),a=r(7577),n=r(5047);function i({projectId:e,active:t}){let r=(0,n.usePathname)(),i=(0,a.useMemo)(()=>{try{if(!r)return t;let s=`/projects/${e}`;if(!r.startsWith(s))return t;if(r===s||r.startsWith(`${s}/outputs`))return"output";if(r.startsWith(`${s}/dashboard`))return"dashboard";if(r.startsWith(`${s}/primary`))return"primary";if(r.startsWith(`${s}/summary`))return"summary";if(r.startsWith(`${s}/education/summary`))return"educationSummary";if(r.startsWith(`${s}/education`))return"education";if(r.startsWith(`${s}/creative`))return"creative";return t}catch{return t}},[r,e,t]),l=(0,a.useMemo)(()=>{try{let t=localStorage.getItem("projects");if(!t)return e;let r=JSON.parse(t);return r.find(t=>t.id===e)?.name||e}catch{return e}},[e]),o=(0,a.useMemo)(()=>{try{let t=localStorage.getItem("projects");if(!t)return"";let r=JSON.parse(t);return r.find(t=>t.id===e)?.client||""}catch{return""}},[e]),c=(e,t,r)=>s.jsx("a",{href:e,className:i===r?"active":void 0,children:t});return(0,s.jsxs)("aside",{className:"sidebar",children:[s.jsx("div",{className:"brand",children:"CMO AI"}),(0,s.jsxs)("nav",{children:[s.jsx("a",{href:"/",style:{fontSize:13,marginBottom:6,display:"inline-block"},children:"← 全体ダッシュボード"}),(0,s.jsxs)("div",{style:{fontWeight:700,margin:"12px 0"},children:[s.jsx("div",{style:{fontSize:12,color:"#d1d5db"},children:"クライアント名"}),s.jsx("div",{children:o||"—"}),s.jsx("div",{style:{fontSize:12,color:"#d1d5db",marginTop:6},children:"プロジェクト名"}),s.jsx("div",{children:l})]}),(0,s.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8},children:[c(`/projects/${e}/dashboard`,"PJダッシュボード","dashboard"),s.jsx("span",{style:{fontSize:11,color:"#d1d5db"},children:"（まとめ）"})]}),(0,s.jsxs)("div",{className:"nav-sub",children:[c(`/projects/${e}/primary`,"　一次情報","primary"),c(`/projects/${e}/summary`,"　商品情報サマリー","summary"),c(`/projects/${e}/education/summary`,"　教育コンテンツサマリー","educationSummary"),c(`/projects/${e}/creative`,"　クリエイティブパーツ","creative"),c(`/projects/${e}`,"　広告アウトプット一覧","output")]})]}),s.jsx("div",{style:{marginTop:"auto",fontSize:12,color:"#e5e7eb"},children:"各種設定"})]})}},5341:(e,t,r)=>{"use strict";r.d(t,{default:()=>i});var s=r(326),a=r(7577),n=r(5047);function i(){if("1"!==process.env.NEXT_PUBLIC_ENABLE_FIGMA_OVERLAY)return null;let e=(0,n.usePathname)(),t=(0,a.useMemo)(()=>"/"===e?"A":"/projects"===e?"B":e.startsWith("/projects/")?"C":"",[e]),[r,i]=(0,a.useState)(""),[l,o]=(0,a.useState)(!1),[c,d]=(0,a.useState)(40);return t?(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("div",{style:{position:"fixed",right:16,bottom:16,display:"flex",gap:8,zIndex:50},children:[s.jsx("button",{className:"btn",onClick:()=>o(e=>!e),children:l?"Overlay: OFF":"Overlay: ON"}),l&&(0,s.jsxs)("label",{className:"btn",style:{display:"flex",alignItems:"center",gap:6},children:["Opacity",s.jsx("input",{type:"range",min:0,max:100,value:c,onChange:e=>d(Number(e.target.value))})]})]}),l&&r&&s.jsx("div",{style:{position:"fixed",inset:0,pointerEvents:"none",zIndex:40,opacity:c/100,clipPath:"polygon(240px 64px, 100% 64px, 100% 100%, 240px 100%)"},children:s.jsx("img",{src:r,alt:"Figma Overlay",style:{width:"100%",height:"100%",objectFit:"cover"}})})]}):null}},1766:(e,t,r)=>{"use strict";function s(){return null}r.d(t,{default:()=>s}),r(7577)},5747:(e,t,r)=>{"use strict";r.r(t),r.d(t,{default:()=>h,metadata:()=>p});var s=r(9510);r(5023);var a=r(8570);let n=(0,a.createProxy)(String.raw`/Users/uenoyuuta/aicmo/web/src/components/FigmaOverlay.tsx`),{__esModule:i,$$typeof:l}=n;n.default;let o=(0,a.createProxy)(String.raw`/Users/uenoyuuta/aicmo/web/src/components/FigmaOverlay.tsx#default`),c=(0,a.createProxy)(String.raw`/Users/uenoyuuta/aicmo/web/src/components/SeedInitial.tsx`),{__esModule:d,$$typeof:u}=c;c.default;let m=(0,a.createProxy)(String.raw`/Users/uenoyuuta/aicmo/web/src/components/SeedInitial.tsx#default`),p={title:"AICMO",description:"AI Creative Factory MVP"};function h({children:e}){return s.jsx("html",{lang:"ja",children:(0,s.jsxs)("body",{className:"compact",children:[s.jsx("main",{className:"main-content",children:e}),s.jsx(m,{}),s.jsx(o,{})]})})}},1301:(e,t,r)=>{"use strict";r.r(t),r.d(t,{$$typeof:()=>i,__esModule:()=>n,default:()=>l});var s=r(8570);let a=(0,s.createProxy)(String.raw`/Users/uenoyuuta/aicmo/web/src/app/projects/[id]/education/summary/page.tsx`),{__esModule:n,$$typeof:i}=a;a.default;let l=(0,s.createProxy)(String.raw`/Users/uenoyuuta/aicmo/web/src/app/projects/[id]/education/summary/page.tsx#default`)},5023:()=>{}};var t=require("../../../../../webpack-runtime.js");t.C(e);var r=e=>t(t.s=e),s=t.X(0,[377,772],()=>r(5629));module.exports=s})();