/* Refox: troca só os logos do TOPO (pequeno e grande de fundo) e o texto "Roblox".
   Os botões das lojas de app (parte de baixo) NÃO são mexidos. */
(function(){
  var LOGO="assets/logo-refox.png";
  var TOP_LIMIT=420; // px a partir do topo da página onde ficam os logos
  function absTop(el){var r=el.getBoundingClientRect();return r.top+(window.pageYOffset||0);}
  function swapLogos(){
    var root=document.getElementById("landing-page-container");
    if(!root) return;
    root.querySelectorAll("img, svg, [class*='logo' i]").forEach(function(el){
      if(el.dataset.refoxDone) return;
      var tag=el.tagName.toLowerCase();
      var cls=(el.getAttribute("class")||"");
      var hint=((el.getAttribute("src")||"")+" "+(el.getAttribute("alt")||"")+" "+cls).toLowerCase();
      if(!/logo|roblox/.test(hint)) return;
      if(/store|badge|download|apple|google|amazon|xbox|microsoft/.test(hint)) return;
      if(el.closest("footer,[class*='store' i],[class*='badge' i],[class*='download' i]")) return;
      var r=el.getBoundingClientRect();
      if(r.width===0&&r.height===0) return;            // ainda não renderizou
      if(tag==="img"||tag==="svg"){
        if(absTop(el)>TOP_LIMIT) return;               // só o logo pequeno do topo
        el.dataset.refoxDone="1";
        if(tag==="img"){el.removeAttribute("srcset");el.src=LOGO;el.alt="Refox";}
        else{var im=document.createElement("img");im.src=LOGO;im.alt="Refox";im.className=cls;
             im.style.cssText="width:"+r.width+"px;height:auto;max-width:100%";el.replaceWith(im);}
      }else{
        var bg=getComputedStyle(el).backgroundImage;
        if(!bg||bg==="none"||bg.indexOf("url")<0) return;
        if(absTop(el)>TOP_LIMIT && r.width<600) return;
        el.dataset.refoxDone="1";
        el.style.setProperty("background-image","url("+LOGO+")","important");
        el.style.setProperty("background-repeat","no-repeat","important");
        el.style.setProperty("background-position","center","important");
        el.style.setProperty("background-size","contain","important");
      }
    });
  }
  function swapText(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var t=n.parentNode&&n.parentNode.nodeName;
      if(t==="SCRIPT"||t==="STYLE"||t==="NOSCRIPT") return NodeFilter.FILTER_REJECT;
      return /roblox/i.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
    var list=[];while(w.nextNode())list.push(w.currentNode);
    list.forEach(function(n){n.nodeValue=n.nodeValue.replace(/ROBLOX/g,"REFOX").replace(/Roblox/g,"Refox").replace(/roblox/g,"refox");});
    document.querySelectorAll("[alt],[title],[aria-label],[placeholder]").forEach(function(el){
      ["alt","title","aria-label","placeholder"].forEach(function(a){
        var v=el.getAttribute(a); if(v&&/roblox/i.test(v)) el.setAttribute(a,v.replace(/ROBLOX/g,"REFOX").replace(/Roblox/g,"Refox").replace(/roblox/g,"refox"));});
    });
  }
  var busy=false;
  function run(){ if(busy) return; busy=true; try{swapLogos();swapText();document.title="Refox";}finally{busy=false;} }
  document.addEventListener("DOMContentLoaded",function(){
    run();
    new MutationObserver(function(){run();}).observe(document.body,{childList:true,subtree:true,characterData:true});
    window.addEventListener("load",run); window.addEventListener("resize",run);
    setInterval(run,1500);
  });
})();

/* --- favicon e link de login --- */
(function(){
  var FAV="assets/favicon.png";
  function setFavicon(){
    var links=document.querySelectorAll("link[rel~='icon'],link[rel='shortcut icon']");
    var ok=false;
    links.forEach(function(l){ if(l.getAttribute("href")!==FAV){ l.parentNode.removeChild(l);} else ok=true; });
    if(!ok){var l=document.createElement("link");l.rel="icon";l.type="image/png";l.href=FAV;document.head.appendChild(l);}
  }
  document.addEventListener("DOMContentLoaded",function(){setFavicon();setInterval(setFavicon,3000);});
  setFavicon();

  var onLogin=/login\.html$/i.test(location.pathname);
  document.addEventListener("click",function(e){
    if(onLogin) return;
    var el=e.target.closest&&e.target.closest("a,button");
    if(!el) return;
    var txt=(el.textContent||"").trim();
    var href=el.getAttribute("href")||"";
    if(/^log\s*in$/i.test(txt)||/^entrar$/i.test(txt)||/login/i.test(href)){
      e.preventDefault();e.stopPropagation();location.href="Login.html";
    }
  },true);
})();
