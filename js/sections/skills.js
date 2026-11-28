const skillItems = [
  { label: "Python", icon: "fa-brands fa-python", color: "#3776AB" },
  { label: "SQL", icon: "fa-solid fa-database", color: "#0874C9" },
  { label: "Power BI", icon: "fa-solid fa-chart-column", color: "#E6B800" },
  { label: "Tableau", icon: "fa-solid fa-chart-pie", color: "#E97627" },
  { label: "Excel", icon: "fa-solid fa-file-excel", color: "#217346" },
  { label: "Statistics", icon: "fa-solid fa-chart-line", color: "#2878C8" },
  { label: "ML", icon: "fa-solid fa-brain", color: "#8055C5" }
];

export const skills = () => `<section class="section-card skills-card" id="skills">
  <h2 class="section-heading">Skills</h2>
  <div class="skills-list">
    ${skillItems.map(skill => `
      <div class="skill">
        <div class="symbol"> <i class="${skill.icon}" style="color: ${skill.color};"></i> </div>
        <span class="skill-name">${skill.label}</span>
      </div>
    `).join("")}
  </div>
</section>`;
