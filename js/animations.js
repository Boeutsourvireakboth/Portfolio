export function initAnimations(){
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced||!("IntersectionObserver" in window))return;
 const selector=".overview-copy,.portrait-frame,.intro-note,.overview-work,.view-heading,.about-lead,.about-side,.learning-strip,.skill-row,.project-card,.cpp-group-heading,.experience-intro,.support-item,.certificate-feature,.cv-feature,.contact-details,.contact-form";
 const seen=new WeakSet();
 let observer;try{observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-revealed");observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:"0px 0px -5% 0px"})}catch{return}
 const observe=()=>document.querySelectorAll(selector).forEach((element,index)=>{if(seen.has(element))return;seen.add(element);element.classList.add("reveal-pending");element.style.setProperty("--reveal-delay",`${Math.min(index%6,5)*45}ms`);try{observer.observe(element)}catch{element.classList.add("is-revealed")}});
 observe();document.addEventListener("portfolio:content-updated",observe);
}
