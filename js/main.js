import { projects } from "../data/projects.js";
import { skills, supportAreas } from "../data/skills.js";
import { initTheme } from "./theme.js";
import { initNavigation } from "./navigation.js";
import { initProjectFilters, renderProjects, renderFeaturedTeasers } from "./projects.js";
import { initContactForm } from "./contact.js";
import { initAnimations } from "./animations.js";
import { initLightbox } from "./lightbox.js";

document.querySelector("#skills-grid").innerHTML=skills.map((item,index)=>`<article class="skill-row"><span class="skill-index">0${index+1}</span><h2 class="skill-title">${item.title}</h2><span class="skill-detail">${item.items}</span><span class="skill-symbol">↗</span></article>`).join("");
document.querySelector("#support-grid").innerHTML=supportAreas.map((area,index)=>`<article class="support-item"><div class="support-heading"><span class="support-index">0${index+1}</span><h2>${area.title}</h2></div><ul>${area.items.map(item=>`<li>${item}</li>`).join("")}</ul></article>`).join("");
renderProjects(projects);renderFeaturedTeasers(projects);initProjectFilters(projects);initTheme();initNavigation();initContactForm();initAnimations();
initLightbox();
document.querySelectorAll(".portrait-image,.about-profile img").forEach(image=>{const parent=image.parentElement;const markReady=()=>parent.classList.add("photo-ready");if(image.complete&&image.naturalWidth>0)markReady();else image.addEventListener("load",markReady,{once:true})});
document.querySelector("#year").textContent=new Date().getFullYear();
