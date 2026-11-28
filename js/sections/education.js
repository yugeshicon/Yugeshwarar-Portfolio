const educationItems = [
  {degree: "M.Sc. Data Science", institution: "KPR College of Arts Science and Research", location: "Coimbatore", duration: "Jun 2025 - May 2027", percentage: "89 %"},
  {degree: "B.Sc. Mathematics", institution: "Dr. N.G.P Arts and Science College", location: "Coimbatore", duration: "Jun 2022 - May 2025", percentage: "90 %"}
];

export const education = () => `<section class="section-card education-card" id="education">
  <h2 class="section-heading">Education</h2>
  <div class="education-list">
    ${educationItems.map(item => `
      <article class="education-item">
        <div class="education-header"> 
          <h4>${item.degree}</h4> <span class="duration"> ${item.duration} </span>
        </div>
        <p class="institution"> ${item.institution} </p>
        <p class="location"> ${item.location}${item.percentage ? ` &nbsp|&nbsp Percentage : ${item.percentage}` : ""} </p>
      </article>
    `).join("")}
  </div>
</section>`;
