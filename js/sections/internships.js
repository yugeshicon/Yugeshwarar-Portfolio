const internshipItems = [
  {role: "Power BI Intern &nbsp|&nbsp Cognifyz IT Solutions", company: "Cognifyz IT Solutions Pvt. Ltd.", duration: "Jul 2026", tools: ["Power BI", "Excel"], link: "https://github.com/yugeshicon/Cognifyz-Internship-Power-BI", description: "Analyzed investment data using Power BI to identify key trends and patterns. Performed data cleaning, transformation, and visualization to ensure accurate analysis. Developed interactive dashboards to present insights and support data-driven decision-making."},
  {role: "Data Analytics Intern &nbsp|&nbsp Thiranex", duration: "May 2026", tools: ["Python", "Excel"], link: "https://github.com/yugeshicon/Thiranex-Internship-Data-Analytics", description: "Worked on data analytics projects involving sales analysis, customer segmentation, and predictive modeling. Analyzed data and automated reports to improve efficiency. Identified key insights to support better business decisions."}
];

export const internships = () => `<section class="section-card internship-card" id="internships">
  <h2 class="section-heading"> Internships </h2>
  <div class="internship-list">
    ${internshipItems.map(item => `
      <article class="internship-item">
        <div class="internship-header"> <h4>${item.role}</h4> <span class="duration">${item.duration}</span> </div>
        <p class="description">${item.description}</p>
        <div class="internship-tools">
          Tools : ${item.tools.map(tool => `<span class="tool-tag">${tool}</span>`).join(" | ")}
        </div>
        <a href="${item.link}" class="company-link" target="_blank" rel="noopener noreferrer"> GitHub </a>
      </article>
    `).join("")}
  </div>
</section>`;