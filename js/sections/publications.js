const publicationData = [
  {title: "Data Analytics & Business Intelligence", description: "An insightful and practical reference on Data Analytics and Business Intelligence, highlighting essential analytical concepts, modern tools, and industry-relevant techniques. Covering Excel, SQL, Python, Power BI, Tableau, statistical analysis, data cleaning, and visualization, the book demonstrates how to transform complex data into meaningful insights and support informed, data driven business decisions.", publicationType: "Authored Book", author: "Yugeshwarar B", publisher: "KPR College of Arts Science and Research", isbn: "978-81-17685-30-3 ", date: "Jan 2027", verifyLink: "https://isbn.gov.in/Home/IsbnSearch", bookLink: "assets/Book Preview.pdf"}
];

export const publications = () => `<section class="section-card publications-card" id="publications">
  <h2 class="section-heading"> Publications </h2>
  <div class="publication-list">
    ${publicationData.map(item => `
      <article class="publication-item">

        <!-- PUBLICATION HEADER -->
        <div class="publication-header"> <h4>${item.title}</h4> <span class="duration">${item.date}</span> </div>

        <!-- DESCRIPTION -->
        <p class="description"> ${item.description} </p>

        <!-- PUBLICATION DETAILS -->
        <div class="publication-details">
          <p> Publisher : ${item.publisher} </p>
          <p> Publication Type : ${item.publicationType} </p>
          <p> Author : ${item.author} </p>
          <p> ISBN : ${item.isbn} </p>
        </div>

        <!-- PUBLICATION LINKS -->
        <div class="publication-actions">
          ${item.verifyLink ? `
            <a href="${item.verifyLink}" class="publication-link" target="_blank" rel="noopener noreferrer"> Verify ISBN </a> ` : ""}

          ${item.bookLink ? `
            <a href="${item.bookLink}" class="publication-link" target="_blank" rel="noopener noreferrer"> Book Preview </a>` : ""}
        </div>
        </div>
      </article>
    `).join("")}
  </div>
</section>`;