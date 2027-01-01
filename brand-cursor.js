(() => {
 const script=document.currentScript,markText=script?.dataset.cursorMark||"W";
 if(!window.matchMedia||!window.matchMedia("(pointer: fine)").matches||!document.body)return;
 const root=document.documentElement,cursor=document.createElement("div"),trail=document.createElement("div");
 cursor.className="brand-cursor";trail.className="brand-cursor-trail";
 cursor.setAttribute("aria-hidden","true");trail.setAttribute("aria-hidden","true");
 const mark=document.createElement("span");mark.className="brand-cursor-mark";mark.textContent=markText;cursor.append(mark);
 document.body.append(trail,cursor);root.classList.add("has-brand-cursor");
 const editable='input,textarea,select,[contenteditable="true"]',hover='a,button,[role="button"],summary,label';
 function update(event){
  if(event.pointerType&&event.pointerType!=="mouse"&&event.pointerType!=="pen")return;
  const target=event.target instanceof Element?event.target:null,editing=Boolean(target&&target.closest(editable));
  cursor.classList.toggle("is-hidden",editing);trail.classList.toggle("is-hidden",editing);
  cursor.classList.add("is-visible");trail.classList.add("is-visible");
  const p='translate3d('+(event.clientX+2)+'px,'+(event.clientY+2)+'px,0)';
  cursor.style.transform=p;trail.style.transform=p;
  cursor.classList.toggle("is-hovering",Boolean(target&&target.closest(hover)));
 }
 document.addEventListener("pointermove",update,{passive:true});
 document.addEventListener("pointerdown",()=>cursor.classList.add("is-pressed"),{passive:true});
 window.addEventListener("pointerup",()=>cursor.classList.remove("is-pressed"),{passive:true});
 document.addEventListener("pointerleave",()=>{cursor.classList.remove("is-visible","is-hovering","is-pressed");trail.classList.remove("is-visible")});
 window.addEventListener("blur",()=>{cursor.classList.remove("is-visible","is-hovering","is-pressed");trail.classList.remove("is-visible")});
})();