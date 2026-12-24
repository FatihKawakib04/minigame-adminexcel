/* PC: baris yang bisa digeser ke samping (tab bab, pita menu, chips) bisa digeser dengan roda mouse atau ditarik */
(function(){const SEL='.btabs,.rtabs,.rbody,.xl-rib,.chips';
addEventListener('wheel',e=>{const el=e.target.closest&&e.target.closest(SEL);if(!el||el.scrollWidth<=el.clientWidth+1||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const ke=e.deltaY>0?el.scrollLeft+el.clientWidth<el.scrollWidth-1:el.scrollLeft>0;if(!ke)return;el.scrollLeft+=e.deltaY;e.preventDefault()},{passive:false});
let d=null;addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;const el=e.target.closest&&e.target.closest(SEL);if(el&&el.scrollWidth>el.clientWidth+1)d={el,x:e.clientX,s:el.scrollLeft,g:0}});
addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x;if(Math.abs(dx)>5)d.g=1;if(d.g)d.el.scrollLeft=d.s-dx});
addEventListener('click',e=>{if(d&&d.g){e.stopPropagation();e.preventDefault()}d=null},true);
addEventListener('pointerup',()=>{if(d&&!d.g)d=null});
const t=document.getElementById('mTabs');if(t)new MutationObserver(()=>{const on=t.querySelector('button.on');if(on&&t.scrollWidth>t.clientWidth)requestAnimationFrame(()=>t.scrollLeft=Math.max(0,on.offsetLeft-t.offsetLeft-t.clientWidth/2+on.offsetWidth/2))}).observe(t,{childList:true});
})();
/* Former inline handlers, moved here so the page can run under a strict script CSP. */
(function(){
addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#toast');if(t)t.classList.add('hide')});
addEventListener('error',function(e){var i=e.target;if(i&&i.tagName==='IMG'&&i.classList.contains('lci')&&i.dataset.e){var s=document.createElement('span');s.className='lci';s.textContent=i.dataset.e;i.replaceWith(s)}},true);
})();
