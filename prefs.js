/* VENSORA — préférences d'apparence, enregistrées sur cet appareil uniquement (localStorage). */
(function(){
  var K="vensora-prefs",D={theme:"clair",accent:"#D9826B"},root=document.documentElement;
  function read(){try{var v=JSON.parse(localStorage.getItem(K)||"null");return v&&typeof v==="object"?v:{};}catch(e){return {};}}
  function write(p){try{localStorage.setItem(K,JSON.stringify(p));return true;}catch(e){return false;}}
  function apply(p){
    if(p.theme==="sombre")root.setAttribute("data-theme","dark");else root.removeAttribute("data-theme");
    if(/^#[0-9a-f]{6}$/i.test(p.accent||"")&&p.accent.toLowerCase()!==D.accent.toLowerCase()){root.style.setProperty("--e",p.accent);root.style.setProperty("--e2",p.accent);}else{root.style.removeProperty("--e");root.style.removeProperty("--e2");}
  }
  var p=read();apply(p);
  document.addEventListener("DOMContentLoaded",function(){
    var box=document.getElementById("prefs");if(!box)return;
    var msg=document.getElementById("prefmsg");
    function sync(){box.querySelectorAll("[data-theme-v]").forEach(function(b){b.setAttribute("aria-pressed",String((p.theme||D.theme)===b.dataset.themeV));});
      box.querySelectorAll("[data-accent]").forEach(function(b){b.setAttribute("aria-pressed",String((p.accent||D.accent).toLowerCase()===b.dataset.accent.toLowerCase()));});}
    function save(){apply(p);sync();msg.textContent=write(p)?"Enregistré sur cet appareil.":"Appliqué, mais non enregistré (stockage bloqué par le navigateur).";}
    box.querySelectorAll("[data-theme-v]").forEach(function(b){b.addEventListener("click",function(){p.theme=b.dataset.themeV;save();});});
    box.querySelectorAll("[data-accent]").forEach(function(b){b.style.background=b.dataset.accent;b.addEventListener("click",function(){p.accent=b.dataset.accent;save();});});
    document.getElementById("prefreset").addEventListener("click",function(){p={};try{localStorage.removeItem(K);}catch(e){}apply(p);sync();msg.textContent="Préférences réinitialisées.";});
    sync();
  });
})();
