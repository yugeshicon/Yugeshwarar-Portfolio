const certificates = [
  {name: "Python", issuer: "NPTEL", date: "Sep 2026", link: "assets/certificates/Python Certificate.pdf"},
  {name: "SQL", issuer: "Simplilearn", date: "Oct 2026", link: "assets/certificates/SQL Certificate.pdf"},
  {name: "Power BI", issuer: "Microsoft", date: "Apr 2026", link: "assets/certificates/Power BI Certificate.pdf"},
  {name: "Tableau", issuer: "Simplilearn", date: "Aug 2026", link: "assets/certificates/Tableau Certificate.pdf"},
  {name: "Excel", issuer: "Decodet", date: "Nov 2025", link: "assets/certificates/Excel Certificate.pdf"},
  {name: "Statistics", issuer: "Simplilearn", date: "Jun 2026", link: "assets/certificates/Statistics Certificate.pdf"},
  {name: "ML", issuer: "Simplilearn", date: "Nov 2026", link: "assets/certificates/ML Certificate.pdf"},
  {name: "AI", issuer: "Simplilearn", date: "Dec 2026", link: "assets/certificates/AI Certificate.pdf"}
];

export const certifications = () => `
<section class="section-card cert-card" id="certifications"> <h2 class="section-heading"> Certifications </h2>
  <div class="cert-list">
    ${certificates.map(item => `
      <article class="cert-item">
        <h4>${item.name}</h4>
        <p class="cert-details"> Issued by : ${item.issuer} </p>
        <p class="cert-details"> Date : ${item.date} </p>
        <a href="${item.link}" class="cert-link" target="_blank" rel="noopener noreferrer">View Certificate </a>
      </article>
    `).join("")}
  </div>
</section>`;
