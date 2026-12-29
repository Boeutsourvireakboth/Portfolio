export function initLightbox(scope=document){
 const dialog=scope.querySelector("#project-lightbox");if(!dialog)return;
 const image=dialog.querySelector("img"),caption=dialog.querySelector(".lightbox-caption"),closeButton=dialog.querySelector(".lightbox-close");
 scope.addEventListener("click",event=>{const trigger=event.target.closest("[data-lightbox-src]");if(!trigger)return;image.src=trigger.dataset.lightboxSrc;image.alt=trigger.dataset.lightboxAlt||"Project screenshot";caption.textContent=trigger.dataset.lightboxAlt||"Project screenshot";dialog.showModal();closeButton.focus()});
 closeButton.addEventListener("click",()=>dialog.close());dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});dialog.addEventListener("close",()=>{image.removeAttribute("src");caption.textContent=""});
}
