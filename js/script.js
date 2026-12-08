// Fundo estático: mesma grade e opacidade da versão anterior.
const canvas=document.querySelector('#pixels');
const ctx=canvas?.getContext('2d');
function drawPixels(){
 const width=innerWidth,height=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
 canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='rgba(198,255,0,.07)';
 for(let y=8;y<height;y+=16)for(let x=8;x<width;x+=16)ctx.fillRect(x-2,y-2,4,4);
}
if(ctx){drawPixels();addEventListener('resize',drawPixels);}

const lightbox=document.querySelector('#lightbox');if(lightbox){const image=lightbox.querySelector('img');document.querySelectorAll('.zoom').forEach(button=>button.addEventListener('click',()=>{const source=button.querySelector('img');image.src=source.src;image.alt=source.alt;lightbox.showModal();}));lightbox.querySelector('.close-modal').addEventListener('click',()=>lightbox.close());lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});}
const toggle=document.querySelector(".motion-toggle");if(toggle){toggle.addEventListener("click",()=>{const paused=toggle.getAttribute("aria-pressed")!=="true";toggle.setAttribute("aria-pressed",String(paused));toggle.textContent=paused?"Retomar faixa":"Pausar faixa";toggle.closest(".marquee").toggleAttribute("data-paused",paused);});}
