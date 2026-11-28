const projectItems = [
  {icon: "fa-solid fa-cart-shopping", title: "E-Commerce Sales & Revenue Dashboard", tools: "Python | Tableau", overview: "Analyzed e-commerce sales data using Python and Tableau to evaluate overall business performance, revenue growth, product sales, and customer purchasing patterns. Performed data cleaning, exploratory data analysis, and visualization to identify sales trends, high-performing products, and revenue opportunities. Developed an interactive dashboard to present meaningful business insights and support data-driven decision-making.", features: ["Revenue Analysis", "Sales Trends"], link: "https://github.com/yugeshicon/E-Commerce-Sales-and-Revenue-Analytics-Dashboard"},
  {icon: "fa-solid fa-tractor", title: "Agricultural Production & Yield Dashboard", tools: "Microsoft Power BI", overview: "Analyzed agricultural production and crop yield data across different Indian states using Power BI. Performed data transformation, cleaning, and analysis to examine state-wise crop production, cultivation patterns, and yield performance. Developed an interactive dashboard using Power Query and DAX to highlight agricultural trends, compare regional performance, and provide insights into crop production.", features: ["State-wise Analysis", "Crop Yield Trends"], link: "https://github.com/yugeshicon/Agricultural-Production-Yield-Analytics-Dashboard"},
  {icon: "fa-solid fa-stethoscope", title: "Healthcare Insurance Analytics Dashboard", tools: "Microsoft Excel", overview: "Analyzed healthcare insurance data using Microsoft Excel to understand customer demographics, insurance charges, medical expenses, and cost-related patterns. Performed data cleaning, statistical analysis, and data visualization to examine relationships between customer characteristics and insurance costs. Created an interactive dashboard to summarize key findings, identify cost patterns, and support better understanding of insurance data.", features: ["Insurance Charges", "Cost Analysis"], link: "https://github.com/yugeshicon/Healthcare-Insurance-Analytics-Dashboard"}
];

export const projects = () => `<section class="section-card projects-section" id="projects">
  <div class="projects-top"> <h2 class="section-heading"> Projects </h2>  </div>
  <div class="projects-grid">
    ${projectItems.map(p => `
      <article class="project-card">
        <div class="project-info">
          <!-- Project Title -->
          <h3> <i class="${p.icon}" aria-hidden="true"></i> ${p.title}</h3>

          <!-- Project Overview -->
          <div class="project-overview">
            <p>${p.overview}</p>
            <p>Key Features : ${p.features.map(feature => `${feature}`).join(", ")}
            <p>Tools : ${p.tools.split("|").map(tool => `<span>${tool.trim()}</span>`).join(" | ")}</p>
          </div>

          <!-- Project Link -->
          <div class="project-bottom">
            <a class="pill-button" href="${p.link}" target="_blank" rel="noopener noreferrer"> GitHub </a>
          </div>
        </div>
      </article>
    `).join("")}
  </div>
</section>`;