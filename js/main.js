import { header } from "./sections/header.js";
import { hero } from "./sections/hero.js";
import { about } from "./sections/about.js";
import { skills } from "./sections/skills.js";
import { projects } from "./sections/projects.js";
import { internships } from "./sections/internships.js";
import { education } from "./sections/education.js";
import { publications } from "./sections/publications.js";
import { certifications } from "./sections/certifications.js";
import { contact } from "./sections/contact.js";
import { footer } from "./sections/footer.js";

export const experienceAndEducation = () => `<div class="internship-education-row"> ${internships()} ${education()} </div>`;

export const publicationsAndCertifications = () => `<div class="publications-certifications-row"> ${publications()} ${certifications()} </div>`;

const sections = {"site-header": header, hero, about, skills, projects, internships, education, publications, certifications, contact, "site-footer": footer};

for (const [id, render] of Object.entries(sections)) {document.getElementById(id).innerHTML = render();}

document.querySelector(".menu-toggle")?.addEventListener("click", () => {document.querySelector(".nav-links")?.classList.toggle("open");});

document.querySelectorAll(".nav-links a").forEach(link => {link.addEventListener("click", () => document.querySelector(".nav-links")?.classList.remove("open"));});