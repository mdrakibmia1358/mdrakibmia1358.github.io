"use strict";
function $(id){return document.getElementById(id)}
const root=document.documentElement,themeToggle=$("themeToggle"),themeColor=$("themeColor");
function applyTheme(theme,save=false){
 root.dataset.theme=theme;const dark=theme==="dark";
 themeToggle.querySelector(".theme-glyph").textContent=dark?"☀":"☾";
 themeToggle.querySelector(".theme-label").textContent=dark?"Light":"Dark";
 themeToggle.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
 themeColor.content=dark?"#0b1722":"#f8fbfa";
 if(save)try{localStorage.setItem("rakib-portfolio-theme",theme)}catch(e){}
}
applyTheme(root.dataset.theme==="light"?"light":"dark");
themeToggle.addEventListener("click",()=>applyTheme(root.dataset.theme==="dark"?"light":"dark",true));
const menu=$("menuToggle"),nav=$("nav");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.innerHTML='Menu <span aria-hidden="true">☰</span>'}
menu.addEventListener("click",()=>{if(menu.getAttribute("aria-expanded")==="true")closeMenu();else{nav.classList.add("open");menu.setAttribute("aria-expanded","true");menu.innerHTML='Close <span aria-hidden="true">×</span>'}});
nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){closeMenu();menu.focus()}});
const sections=[...document.querySelectorAll("main section[id]")],navLinks=[...nav.querySelectorAll("a")];
let scrollQueued=false;
function updateScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;const p=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
 $("readingProgress").style.transform="scaleX("+p+")";
 let active="home";const threshold=Math.min(190,innerHeight*.27);
 for(const section of sections){if(section.getBoundingClientRect().top<=threshold)active=section.id}
 if(max>0&&scrollY>=max-3)active=sections[sections.length-1].id;
 navLinks.forEach(link=>{const matches=link.getAttribute("href")==="#"+active;link.classList.toggle("active",matches);if(matches)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")});
 scrollQueued=false;
}
function queueScroll(){if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}}
addEventListener("scroll",queueScroll,{passive:true});addEventListener("resize",queueScroll);updateScroll();
if("IntersectionObserver" in window){
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}})},{threshold:.08});
  document.querySelectorAll(".reveal").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight+25){el.classList.add("will-reveal");revealObserver.observe(el)}});
 }
}
const images=[
 {src:"assets/skillproof-home.webp",title:"Homepage",caption:"Homepage — platform overview and trust profile preview.",alt:"SkillProof homepage screenshot"},
 {src:"assets/skillproof-registration.webp",title:"Registration",caption:"Registration — developer account creation and verification form.",alt:"SkillProof registration form screenshot"},
 {src:"assets/skillproof-skills.webp",title:"Skill analysis",caption:"Skill analysis — project evidence and skill summary interface.",alt:"SkillProof skill analysis screenshot"}
];
const galleryTabs=[...document.querySelectorAll(".gallery-tab")],lightbox=$("lightbox");let currentImage=0,lastTrigger=null;
function selectImage(index){currentImage=(index+images.length)%images.length;const image=images[currentImage];$("galleryImage").src=image.src;$("galleryImage").alt=image.alt;$("galleryPreview").setAttribute("aria-label","Enlarge "+image.alt);$("galleryCaption").textContent=image.caption;$("galleryCount").textContent=(currentImage+1)+" / "+images.length;galleryTabs.forEach((b,i)=>{b.classList.toggle("selected",i===currentImage);b.setAttribute("aria-pressed",String(i===currentImage))});if(lightbox.open)updateLightbox()}
function updateLightbox(){const image=images[currentImage];$("lightboxImage").src=image.src;$("lightboxImage").alt=image.alt;$("lightboxTitle").textContent="SkillProof — "+image.title;$("lightboxCaption").textContent=image.caption;$("lightboxCount").textContent=(currentImage+1)+" / "+images.length}
function openLightbox(e){lastTrigger=e.currentTarget;updateLightbox();if(typeof lightbox.showModal==="function"){lightbox.showModal();$("closeLightbox").focus()}else window.open(images[currentImage].src,"_blank","noopener,noreferrer")}
galleryTabs.forEach(b=>b.addEventListener("click",()=>selectImage(Number(b.dataset.gallery))));
$("prevImage").addEventListener("click",()=>selectImage(currentImage-1));$("nextImage").addEventListener("click",()=>selectImage(currentImage+1));
$("galleryPreview").addEventListener("click",openLightbox);$("expandImage").addEventListener("click",openLightbox);
$("closeLightbox").addEventListener("click",()=>lightbox.close());$("lightboxPrev").addEventListener("click",()=>selectImage(currentImage-1));$("lightboxNext").addEventListener("click",()=>selectImage(currentImage+1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.close()});lightbox.addEventListener("close",()=>lastTrigger&&lastTrigger.focus());lightbox.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();selectImage(currentImage+1)}else if(e.key==="ArrowLeft"){e.preventDefault();selectImage(currentImage-1)}});
const detailTabs=[...document.querySelectorAll(".detail-tabs button")];
function selectDetail(index,focus=false){detailTabs.forEach((tab,i)=>{const active=index===i;tab.setAttribute("aria-selected",String(active));tab.tabIndex=active?0:-1;$(tab.getAttribute("aria-controls")).hidden=!active});if(focus)detailTabs[index].focus()}
detailTabs.forEach((tab,i)=>{tab.addEventListener("click",()=>selectDetail(i));tab.addEventListener("keydown",e=>{let next=null;if(e.key==="ArrowRight")next=(i+1)%detailTabs.length;else if(e.key==="ArrowLeft")next=(i-1+detailTabs.length)%detailTabs.length;else if(e.key==="Home")next=0;else if(e.key==="End")next=detailTabs.length-1;if(next!==null){e.preventDefault();selectDetail(next,true)}})});
const filters=[...document.querySelectorAll(".filter")],skills=[...document.querySelectorAll(".skill-card")];
filters.forEach(b=>b.addEventListener("click",()=>{const category=b.dataset.filter;filters.forEach(f=>{const selected=f===b;f.classList.toggle("selected",selected);f.setAttribute("aria-pressed",String(selected))});let count=0;skills.forEach(s=>{const visible=category==="all"||s.dataset.category.split(" ").includes(category);s.hidden=!visible;count+=Number(visible)});$("skillCount").textContent="Showing "+count+" skill categories."}));
// Switch disclosures synchronously, preserving stable panel geometry.
const researchWorkflow=document.querySelector(".research-workflow");
const workflow=[...researchWorkflow.querySelectorAll("details")];
workflow.forEach(d=>d.querySelector("summary").addEventListener("click",e=>{
 e.preventDefault();const next=!d.open;
 workflow.forEach(other=>{other.open=other===d&&next});
}));
let measuredWorkflowWidth=0;
function reserveResearchHeight(){
 const width=researchWorkflow.getBoundingClientRect().width;
 if(!width||Math.abs(width-measuredWorkflowWidth)<.5)return;
 measuredWorkflowWidth=width;
 // Measure an invisible, identical copy. The actual accordion never changes during measurement.
 const probe=researchWorkflow.cloneNode(true);
 probe.setAttribute("aria-hidden","true");probe.inert=true;
 Object.assign(probe.style,{position:"fixed",top:"0",left:"0",width:width+"px",minHeight:"0",height:"auto",visibility:"hidden",pointerEvents:"none"});
 researchWorkflow.parentElement.append(probe);
 const items=[...probe.querySelectorAll("details")];
 items.forEach(item=>item.open=false);
 let maxHeight=probe.getBoundingClientRect().height;
 items.forEach(item=>{item.open=true;maxHeight=Math.max(maxHeight,probe.getBoundingClientRect().height);item.open=false});
 probe.remove();
 researchWorkflow.style.minHeight=Math.ceil(maxHeight)+"px";
}
reserveResearchHeight();
if("ResizeObserver" in window){new ResizeObserver(reserveResearchHeight).observe(researchWorkflow)}
else addEventListener("resize",reserveResearchHeight);
const contactDialog=$("contactDialog"),conversationButton=$("startConversation"),contactForm=$("contactForm");
conversationButton.addEventListener("click",()=>{
 $("composerStatus").textContent="";
 if(typeof contactDialog.showModal==="function"){contactDialog.showModal();$("contactSubject").focus({preventScroll:true})}
 else contactDialog.setAttribute("open","");
});
function closeConversation(){if(typeof contactDialog.close==="function")contactDialog.close();else{contactDialog.removeAttribute("open");conversationButton.focus()}}
$("closeContact").addEventListener("click",closeConversation);
contactDialog.addEventListener("click",e=>{if(e.target===contactDialog){const box=contactDialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)closeConversation()}});
contactDialog.addEventListener("close",()=>conversationButton.focus({preventScroll:true}));
contactForm.addEventListener("submit",()=>{$("composerStatus").textContent="Gmail opens in a new tab. Review your draft there before sending."});
$("useMailApp").addEventListener("click",()=>{
 if(!contactForm.reportValidity())return;
 const subject=$("contactSubject").value,message=$("contactMessage").value;
 $("composerStatus").textContent="If your email app does not open, try Open Gmail draft instead.";
 window.location.href="mailto:tgbrakib04@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(message);
});
$("copyEmail").addEventListener("click",async()=>{const value="tgbrakib04@gmail.com";let copied=false;try{await navigator.clipboard.writeText(value);copied=true}catch(e){const input=document.createElement("textarea");input.value=value;input.setAttribute("readonly","");input.style.position="fixed";input.style.opacity="0";document.body.append(input);input.select();try{copied=document.execCommand("copy")}catch(err){}input.remove()}$("copyEmail").textContent=copied?"Copied!":"Copy failed";$("copyStatus").textContent=copied?"Email copied to clipboard.":"Could not copy automatically. Select the email address to copy it.";setTimeout(()=>$("copyEmail").textContent="Copy",1700)});
$("year").textContent=new Date().getFullYear();
