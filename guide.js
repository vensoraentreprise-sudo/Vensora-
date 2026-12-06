/* VENSORA — guide (personnage officiel). Une intervention par pose, jamais répétée après fermeture. */
(function(){
  var MAP={"/":"accueil","/assistance/":"assistance","/espace-client/":"explication"};
  var TXT={accueil:["Bienvenue sur VENSORA. Explorez les six divisions ou ouvrez la boutique quand vous voulez.","Voir les divisions","/divisions/"],
    assistance:["Une question ? Écrivez-nous par WhatsApp ou par e-mail.","Nous contacter","#"],
    explication:["Ici, vous réglez l'apparence du site. Les choix restent sur cet appareil.","Compris",null]};
  var K="vensora-guide";
  function seen(){try{return JSON.parse(localStorage.getItem(K)||"{}");}catch(e){return {};}}
  function mark(p){try{var s=seen();s[p]=1;localStorage.setItem(K,JSON.stringify(s));}catch(e){}}
  var path=location.pathname.replace(/index\.html$/,""), pose=MAP[path];
  if(!pose||seen()[pose])return;
  fetch("/assets/perso/poses.json").then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
    var P=d.poses&&d.poses[pose]; if(!P||P.statut!=="disponible"||!P.fichier)return;
    setTimeout(function(){
      var t=TXT[pose], box=document.createElement("aside"); box.className="guide"; box.setAttribute("aria-label","Guide VENSORA");
      var im=document.createElement("img"); im.src="/assets/perso/"+P.fichier; im.alt="Guide VENSORA"; im.width=60; im.height=104; box.appendChild(im);
      var c=document.createElement("div"), p=document.createElement("p"); p.textContent=t[0]; c.appendChild(p);
      var b=document.createElement("div"); b.className="gb";
      if(t[2]){var a=document.createElement("a"); a.href=t[2]; a.textContent=t[1]; a.addEventListener("click",function(){mark(pose);}); b.appendChild(a);}
      var x=document.createElement("button"); x.type="button"; x.textContent=t[2]?"Fermer":t[1];
      function close(){mark(pose); box.remove(); document.removeEventListener("keydown",esc);}
      function esc(e){if(e.key==="Escape")close();}
      x.addEventListener("click",close); document.addEventListener("keydown",esc); b.appendChild(x); c.appendChild(b); box.appendChild(c);
      document.body.appendChild(box);
    },1200);
  }).catch(function(){});
})();
