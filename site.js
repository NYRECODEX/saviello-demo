(function(){
"use strict";
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
document.documentElement.classList.add("js");
/* Menu */
var M=$("#menu");$(".abre").onclick=function(){M.showModal()};$(".fecha").onclick=function(){M.close()};
M.addEventListener("click",function(e){if(e.target.closest("a"))M.close()});
/* Dúvidas */
$$(".q button").forEach(function(b){b.onclick=function(){var a=b.getAttribute("aria-expanded")==="true";$$(".q button").forEach(function(o){o.setAttribute("aria-expanded","false")});b.setAttribute("aria-expanded",String(!a))}});
/* Abas de procedimentos */
var T=$$("[role=tab]");
function aba(i,f){T.forEach(function(t,k){var s=k===i;t.setAttribute("aria-selected",String(s));t.tabIndex=s?0:-1;$("#"+t.getAttribute("aria-controls")).hidden=!s});if(f)T[i].focus()}
T.forEach(function(t,i){t.onclick=function(){aba(i)};t.onkeydown=function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();aba((i+d+T.length)%T.length,1)}}});
if(T.length)aba(0);
/* Ficha do Google: hoje ou cuidada */
$$(".alt button").forEach(function(b){b.onclick=function(){$$(".alt button").forEach(function(o){o.setAttribute("aria-pressed",String(o===b))});$$(".g-alt .fi").forEach(function(f){f.classList.toggle("on",f.id===b.getAttribute("data-f"))})}});
/* Botão flutuante: some quando já há um botão igual na tela */
var fl=$("#flu"),al=$$("[data-cta]"),v=[];
if("IntersectionObserver" in window){var o=new IntersectionObserver(function(x){x.forEach(function(e){v[al.indexOf(e.target)]=e.isIntersecting});fl.classList.toggle("on",!v.some(Boolean))});al.forEach(function(a){o.observe(a)})}else fl.classList.add("on");
/* Atalho para as aberturas: troca o texto de uma mensagem do WhatsApp */
var I=$$(".sv").map(function(e){return{k:e.dataset.k,n:e.dataset.n,m:+e.dataset.m,p:+e.dataset.p}});
window.NC={itens:I,real:function(v){return "R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:v%1?2:0})},tempo:function(m){return m<60?m+" min":Math.floor(m/60)+"h"+(m%60?String(m%60).padStart(2,"0"):"")},lista:function(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a[a.length-1]},$:$,$$:$$,calmo:matchMedia("(prefers-reduced-motion: reduce)").matches,zap:function(a,t){a.href=a.href.split("?")[0]+"?text="+encodeURIComponent(t)}};
})();

/* Abertura desta barbearia */
(function(){var $=NC.$,P=$("#poste"),f=$(".fai"),I=NC.itens,y=0,vy=0,at=-1,pega=null,raf,Q=188.700,U=150,mexeu=false,ds=NC.$$(".sv .d").map(function(e){return e.textContent});
function idx(v){var n=I.length,k=Math.round(v/U)%n;return(k+n)%n}
function mostra(){var k=idx(-y);f.style.transform="translateY("+(y%Q)+"px)";if(k===at)return;at=k;var s=I[k];$("#nm").textContent=s.n;$("#ds").textContent=ds[k];$("#vl").textContent=NC.real(s.p)+", "+NC.tempo(s.m)+(k>1?" (exemplo)":k===0?" (preço público)":" (tempo de exemplo)");P.setAttribute("aria-valuenow",k+1);P.setAttribute("aria-valuetext",s.n);
NC.zap($("#ir"),k===0?"Olá! Vim pelo site e quero agendar o corte de estudante. A promoção de segunda e terça ainda vale?":"Olá! Vim pelo site e quero agendar: "+s.n.toLowerCase()+". Quais horários vocês têm?")}
function solta(){cancelAnimationFrame(raf);var alvo=Math.round((y+vy*9)/U)*U;vai(alvo)}
var meta=0;function vai(a){meta=a;cancelAnimationFrame(raf);if(NC.calmo){y=a;return mostra()}(function s(){y+=(a-y)*.085;if(Math.abs(a-y)<.4)y=a;mostra();if(y!==a)raf=requestAnimationFrame(s)})()}
function passo(d){mexeu=true;vai((Math.round(meta/U)-d)*U)}
P.addEventListener("pointerdown",function(e){mexeu=true;pega=e.clientY;vy=0;cancelAnimationFrame(raf);P.setPointerCapture(e.pointerId)});P.addEventListener("pointermove",function(e){if(pega===null)return;vy=e.clientY-pega;y+=vy;pega=e.clientY;mostra()});["pointerup","pointercancel"].forEach(function(n){P.addEventListener(n,function(){if(pega!==null){pega=null;solta()}})});
P.addEventListener("keydown",function(e){var d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();passo(d)}});$("#prx").onclick=function(){passo(1)};$("#ant").onclick=function(){passo(-1)};
mostra();if(!NC.calmo){y=U*5;setTimeout(function(){if(!mexeu)vai(0)},400)}})();