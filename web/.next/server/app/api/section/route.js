"use strict";(()=>{var e={};e.id=682,e.ids=[682],e.modules={399:e=>{e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},517:e=>{e.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},212:(e,t,n)=>{n.r(t),n.d(t,{originalPathname:()=>d,patchFetch:()=>y,requestAsyncStorage:()=>c,routeModule:()=>l,serverHooks:()=>g,staticGenerationAsyncStorage:()=>m});var r={};n.r(r),n.d(r,{POST:()=>u});var s=n(9303),o=n(8716),i=n(670),a=n(7070),p=n(9293);async function u(e){try{let{label:n,current:r,database:s,instruction:o,model:i}=await e.json();if("string"!=typeof n||!n.trim())return a.NextResponse.json({error:"label is required"},{status:400});let u=process.env.GOOGLE_API_KEY,l=process.env.GEMINI_MODEL||"gemini-1.5-flash-latest",c="string"==typeof i&&/^(gemini)/i.test(i)?i:l;if(!u)return a.NextResponse.json({error:"GOOGLE_API_KEY is not set"},{status:500});if("1"===process.env.GEMINI_MOCK){let e=`**${n}:**
- 特に記載なし`;return a.NextResponse.json({text:e})}let m=`あなたは厳密な編集支援エンジンです。指定されたサブ見出し（例: 物理的特徴）のブロックのみをJSONで返してください。

出力は必ず JSON で、以下のスキーマに一致させます。
{ "heading": string, "bullets": string[] }
制約:
- heading は必ず指定ラベルと一致させる（例: "物理的特徴"）。
- bullets は一次情報（データベース）に根拠がある事実のみ。推測禁止。
- 事実が無い場合は bullets=["特に記載なし"]（1件だけ）。
- 箇条書きは1行=1事実。可能な限り具体名/数値/単位を含める。`,g=`【編集対象のサブ見出し】
${n}

【現在の内容】
${r||""}

【データベース】
${s||""}

【依頼内容】
${o||""}`,d={systemInstruction:{role:"system",parts:[{text:m}]},contents:[{role:"user",parts:[{text:g}]}],generationConfig:{temperature:.1,topP:.9}};async function t(e){let t=e?{...d,generationConfig:{...d.generationConfig,responseMimeType:"application/json",responseSchema:{type:"OBJECT",properties:{heading:{type:"STRING"},bullets:{type:"ARRAY",items:{type:"STRING"},minItems:1,maxItems:8}},required:["heading","bullets"]}}}:{...d,systemInstruction:{role:"system",parts:[{text:m+'\n\n（注）出力は必ず {"heading": string, "bullets": string[]} のJSONのみ。'}]},generationConfig:{...d.generationConfig,responseMimeType:"application/json"}};return(0,p.k)(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(c)}:generateContent?key=`+u,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t),timeoutMs:2e4})}let y=await (0,p.X)(()=>t(!0),2,300);if(!y.ok){let e=await y.text();if(!(400===y.status&&/schema|states|INVALID_ARGUMENT/i.test(e)))return a.NextResponse.json({error:`Gemini API error: ${y.status} ${e}`},{status:500});y=await (0,p.X)(()=>t(!1),1,200)}let f=await y.json(),h=(f?.candidates?.[0]?.content?.parts?.map(e=>e.text).join("\n")||"").trim(),x=null;try{x=JSON.parse(h)}catch{}if(!x||"object"!=typeof x){let e=`**${n}:**
- 特に記載なし`;return a.NextResponse.json({text:e})}let j=String(x.heading||n),N=Array.isArray(x.bullets)?x.bullets.map(e=>String(e||"").trim()).filter(Boolean):[];0===N.length&&(N=["特に記載なし"]),N.every(e=>e.includes("特に記載なし"))&&(N=["特に記載なし"]);let b=`**${j}:**
${N.map(e=>`- ${e}`).join("\n")}`;return a.NextResponse.json({text:b})}catch(e){return a.NextResponse.json({error:e?.message||"unknown error"},{status:500})}}let l=new s.AppRouteRouteModule({definition:{kind:o.x.APP_ROUTE,page:"/api/section/route",pathname:"/api/section",filename:"route",bundlePath:"app/api/section/route"},resolvedPagePath:"/Users/uenoyuuta/aicmo/web/src/app/api/section/route.ts",nextConfigOutput:"",userland:r}),{requestAsyncStorage:c,staticGenerationAsyncStorage:m,serverHooks:g}=l,d="/api/section/route";function y(){return(0,i.patchFetch)({serverHooks:g,staticGenerationAsyncStorage:m})}},9293:(e,t,n)=>{async function r(e,t={}){let{timeoutMs:n=15e3,...r}=t,s=new AbortController,o=setTimeout(()=>s.abort(),n);try{return await fetch(e,{...r,signal:s.signal})}finally{clearTimeout(o)}}async function s(e,t=2,n=300){let r;for(let s=0;s<t;s++)try{return await e()}catch(e){r=e,s<t-1&&await new Promise(e=>setTimeout(e,n))}throw r}n.d(t,{X:()=>s,k:()=>r})}};var t=require("../../../webpack-runtime.js");t.C(e);var n=e=>t(t.s=e),r=t.X(0,[377,972],()=>n(212));module.exports=r})();