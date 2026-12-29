(function(){
  var still=matchMedia("(prefers-reduced-motion: reduce)").matches;

  // nav
  var bar=document.getElementById("bar"),bt=document.getElementById("burger");
  function closeMenu(){bar.classList.remove("open");bt.setAttribute("aria-expanded","false")}
  bt.addEventListener("click",function(e){e.stopPropagation();var o=bar.classList.toggle("open");bt.setAttribute("aria-expanded",o)});
  document.querySelectorAll(".bar nav a").forEach(function(a){a.addEventListener("click",closeMenu)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu()});
  document.addEventListener("click",function(e){if(!bar.contains(e.target))closeMenu()});

  // particle network
  var cv=document.getElementById("bg"),cx=cv.getContext("2d"),pts=[],W,H;
  var running=true;
  function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=[];var n=Math.min(70,Math.floor(W/16));for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4})}
  function draw(){cx.clearRect(0,0,W,H);
    for(var i=0;i<pts.length;i++){var p=pts[i];
      if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
      cx.fillStyle="rgba(192,132,252,.7)";cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill();
      for(var j=i+1;j<pts.length;j++){var q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<140){cx.strokeStyle="rgba(167,125,255,"+(.28*(1-d/140))+")";cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}}
    if(!still&&running)requestAnimationFrame(draw)}
  addEventListener("resize",function(){size();if(still)draw()});size();draw();
  document.addEventListener("visibilitychange",function(){var r=!document.hidden;if(r&&!running&&!still){running=true;requestAnimationFrame(draw)}else running=r});

  // typewriter
  var roles=["Engineering automation","Engineering software","AI applications","Construction R&D","Web development","AI-assisted design"],ri=0,ci=roles[0].length,del=true,el=document.getElementById("type");
  function tick(){var w=roles[ri];ci+=del?-1:1;el.textContent=w.slice(0,ci);var t=del?40:80;
    if(!del&&ci===w.length){del=true;t=1600}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=300}
    setTimeout(tick,t)}
  if(!still)setTimeout(tick,1800);

  // lightbox
  var lb=document.getElementById("lb"),img=document.getElementById("lb-img"),cap=document.getElementById("lb-cap"),last=null;
  document.querySelectorAll(".shot").forEach(function(b){b.addEventListener("click",function(){
    last=b;img.src=b.getAttribute("data-full");var im=b.querySelector("img");img.alt=im?im.alt:"";cap.textContent=b.getAttribute("data-cap")||"";
    if(lb.showModal)lb.showModal()})});
  document.getElementById("lb-close").addEventListener("click",function(){lb.close()});
  lb.addEventListener("click",function(e){if(e.target===lb)lb.close()});
  lb.addEventListener("close",function(){if(last)last.focus()});

  // copy email
  var cp=document.getElementById("copy"),mail=document.getElementById("mail");
  function sel(){var r=document.createRange();r.selectNodeContents(mail);var s=getSelection();s.removeAllRanges();s.addRange(r);cp.textContent="Selected, press Ctrl+C"}
  cp.addEventListener("click",function(){try{navigator.clipboard.writeText(mail.textContent.trim()).then(function(){cp.textContent="Copied"},sel)}catch(e){sel()}});

  // CV button: shown only once assets/cv/Hajer_Hrairi_CV.pdf is in the repository
  var cvs=document.querySelectorAll("[data-cv]");
  if(cvs.length&&location.protocol.indexOf("http")===0){
    fetch(cvs[0].getAttribute("href"),{method:"HEAD"}).then(function(r){if(r.ok)cvs.forEach(function(a){a.hidden=false})}).catch(function(){});
  }

  var y=document.getElementById("year");if(y)y.textContent=new Date().getFullYear();
})();
