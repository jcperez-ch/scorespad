import{W as S,a0 as A,a as l,j as e,P as E,B as x,H as p}from"./chunk-4ZMWKKQ3-CAma8F-5.js";import{N as h}from"./NameField-OqWVWh5U.js";import{D as N,a as j}from"./DialogBody-DG_dlxZk.js";import{A as T,L as B,P as D}from"./ProfileAvatar-D-lom0pG.js";import{P as F}from"./ProfilesContext-CaQ4GsnG.js";import{c as L}from"./ProfileActions-C6UakniL.js";import{u as I}from"./validation-67VDpyPx.js";import{u as $}from"./useTranslation-CmR_a_Co.js";import{L as z}from"./ListItem-B8WpCy3v.js";import{L as H}from"./ListItemText-CzZ8Cwk_.js";import{D as M}from"./DialogActions-B5thz7t6.js";import"./TextField-CPV_2oEP.js";import"./useSlot-DWVXIbGH.js";import"./mergeSlotProps-DUTDut7F.js";import"./App-CDKXVD4h.js";import"./index-CtHUO9Ls.js";import"./getReactElementRef-u7DMmOMu.js";import"./Modal-4KDO8PWo.js";import"./Portal-B_GopJ_0.js";import"./contains-Ce5y8VGC.js";import"./debounce-Be36O1Ab.js";import"./SelectFocusSourceContext-DJ9HjrX2.js";import"./index-B1A-cPoi.js";import"./useSlotProps-CyKDY5O_.js";import"./Grow-DQvj1Jbc.js";import"./List-CggBxR5h.js";import"./ListContext-0GGRodQI.js";import"./useControlled-BsA4rP1H.js";import"./Close-D09QoRAa.js";import"./DialogAriaLabelContext-NKldZyb1.js";import"./IconButton-Od6b4_Tt.js";import"./useMediaQuery-I1xyRS-2.js";import"./DialogContent-Bn1IJZ8K.js";import"./listItemTextClasses-BnXXxkFN.js";const R=[{id:"man-light",label:"👨🏻"},{id:"man-medium",label:"👨🏽"},{id:"man-dark",label:"👨🏿"},{id:"man-blonde",label:"👱‍♂️"},{id:"woman-light",label:"👩🏻"},{id:"woman-medium",label:"👩🏽"},{id:"woman-dark",label:"👩🏿"},{id:"woman-blonde",label:"👱‍♀️"},{id:"dog",label:"🐶"},{id:"cat",label:"🐱"},{id:"elephant",label:"🐘"},{id:"butterfly",label:"🦋"},{id:"raccoon",label:"🦝"},{id:"mouse",label:"🐭"},{id:"koala",label:"🐨"},{id:"fox",label:"🦊"},{id:"pig",label:"🐷"},{id:"hamster",label:"🐹"},{id:"bear",label:"🐻"},{id:"clown",label:"🤡"},{id:"monkey-see-no-evil",label:"🙈"},{id:"monkey-hear-no-evil",label:"🙉"},{id:"monkey-speak-no-evil",label:"🙊"}],q=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: calc(var(--mui-spacing) * 1.5);
  padding: var(--mui-spacing) 0;
`,K=p.button`
  background: ${({selected:o})=>o?"var(--button-active-background-color)":"transparent"};
  border: 2px solid
    ${({selected:o})=>o?"var(--text-field-active-border-color)":"var(--text-field-default-border-color)"};
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.8rem;
  height: 52px;
  width: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
`,O=p.button`
  background: transparent;
  border: 2px solid
    ${({selected:o})=>o?"var(--text-field-active-border-color)":"var(--text-field-default-border-color)"};
  border-radius: 50%;
  cursor: pointer;
  padding: 0;
  height: 52px;
  width: 52px;
  display: flex;
  align-items: center;
  justify-content: center;

  .MuiAvatar-root {
    width: 46px;
    height: 46px;
    font-size: 1.2rem;
  }
`;function we(){const[o]=$(),c=S(),{profileKey:n}=A(),[v,g]=l.useContext(F),r=n?v[n]:void 0,u=!!r,[t,y]=l.useState(r?.name??""),[s,k]=l.useState(r?.footline??""),[i,b]=l.useState(r?.avatarType??"emoji"),[m,P]=l.useState(r?.emoji??"man-medium"),f=()=>c("/profiles"),{error:w,onSubmit:d}=I({name:t,onSubmit:()=>{const a=n??Date.now().toString(36);g(L(a,t,s,i,i==="emoji"?m:void 0)),c("/profiles")},errorMessage:"errors.requiredTeamName"});return e.jsxs(e.Fragment,{children:[e.jsxs(N,{title:o(u?"title.editProfile":"title.createProfile"),onClose:f,children:[e.jsx(h,{label:o("placeholder.profileName"),value:t,onChange:y,onEnter:d,error:w}),e.jsx(h,{label:o("placeholder.profileFootline"),value:s,onChange:k,onEnter:d,sx:{mt:2}}),e.jsx(j,{children:o("text.profileAvatarType")}),e.jsxs(q,{children:[R.map(({id:a,label:C})=>e.jsx(K,{type:"button",selected:i==="emoji"&&m===a,onClick:()=>{b("emoji"),P(a)},children:C},a)),e.jsx(O,{type:"button",selected:i==="initials",onClick:()=>b("initials"),children:e.jsx(T,{children:t?t.charAt(0).toUpperCase():"?"})})]}),e.jsx(j,{children:o("text.preview")}),e.jsx(E,{variant:"outlined",children:e.jsxs(z,{children:[e.jsx(B,{children:e.jsx(D,{avatarType:i,emoji:i==="emoji"?m:void 0,name:t||"?"})}),e.jsx(H,{primary:t||o("placeholder.profileName"),secondary:s||o("placeholder.profileFootline")})]})})]}),e.jsxs(M,{children:[e.jsx(x,{onClick:f,children:o("button.cancel")}),e.jsx(x,{variant:"contained",color:"primary",onClick:d,children:o(u?"button.saveProfile":"button.createProfile")})]})]})}export{we as default};
