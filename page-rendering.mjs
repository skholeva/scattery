const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const profileValue = (value) => value === undefined || value === null || value === ""
  ? "Not provided"
  : escapeHtml(String(value));

function dateOfBirthValue(value) {
  if (value === undefined || value === null || value === "") return "Not provided";
  const date = new Date(`${value}T00:00:00.000Z`);
  const formatted = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
  return `<time datetime="${escapeHtml(value)}">${formatted}</time>`;
}

function renderCatCards(cats, basePath = "") {
  return cats.map((cat) => `
        <article class="cat-card">
          <a class="cat-card-link" href="${basePath}/cats/${cat.id}" aria-label="View ${escapeHtml(cat.name)}">
            <div class="cat-image">
              <img src="${basePath}/cats/${cat.id}/images/${encodeURIComponent(cat.activeImage)}"
                alt="${escapeHtml(cat.name)}" width="480" height="360" loading="lazy">
              <span class="availability">${cat.role === "parent" ? "Parent cat" : "Looking for a home"}</span>
            </div>
            <div class="cat-info">
              <div class="cat-title"><h2>${escapeHtml(cat.name)}</h2></div>
              <p>${escapeHtml(cat.description)}</p>
            </div>
            <span class="view-profile">Meet ${escapeHtml(cat.name)} <span aria-hidden="true">&rarr;</span></span>
          </a>
        </article>`).join("");
}

export function renderCats(cats, basePath = "") {
  const kittens = cats.filter((cat) => cat.role === "kitten");
  return renderPage({
    basePath,
    title: "Available Kittens",
    description: "Meet the kittens currently available at SvetlanaLand Cattery.",
    currentPage: "kittens",
    content: `<main class="container listing" id="main">
      <div class="collection-heading">
        <a class="back-link" href="${basePath}/">Back to our home</a>
        <p class="eyebrow">Meet your new best friend</p>
        <h1>Small paws.<br><em>Big personalities.</em></h1>
        <p>Get to know the lovely little characters looking for their forever homes.</p>
      </div>
      <div class="collection-bar">
        <h2>Available Kittens <span>${String(kittens.length).padStart(2, "0")}</span></h2>
        <span>A little love. A lifelong friend.</span>
      </div>
      ${kittens.length
        ? `<div class="cat-grid">${renderCatCards(kittens, basePath)}
      </div>`
        : '<p class="empty-state">No kittens are available right now. Please check back soon.</p>'}
      <p class="listing-note">Sample profiles use illustrative photographs, not confirmed availability listings.</p>
    </main>`,
  });
}

export function renderParents(cats, basePath = "") {
  const parents = cats.filter((cat) => cat.role === "parent");
  return renderPage({
    basePath,
    title: "Meet our Cats (parents)",
    description: "Meet the parent cats who are beloved members of our cattery family.",
    currentPage: "parents",
    content: `<main class="container listing" id="main">
      <div class="collection-heading">
        <a class="back-link" href="${basePath}/">Back to our home</a>
        <p class="eyebrow">Our cattery family</p>
        <h1>Meet our Cats<br><em>(parents)</em></h1>
        <p>Get to know the parent cats who are beloved members of our cattery family.</p>
      </div>
      <div class="collection-bar">
        <h2>Parent Cats <span>${String(parents.length).padStart(2, "0")}</span></h2>
        <span>Beloved members of our cattery family.</span>
      </div>
      ${parents.length
        ? `<div class="cat-grid">${renderCatCards(parents, basePath)}
      </div>`
        : '<p class="empty-state">Parent cat profiles will be added soon.</p>'}
    </main>`,
  });
}

export function renderAbout(basePath = "") {
  return renderPage({
    basePath,
    title: "About",
    description: "Contact SvetlanaLand Cattery with questions about kittens, colors, and adoption.",
    currentPage: "about",
    content: `<main class="container listing about-page" id="main">
      <div class="collection-heading">
        <a class="back-link" href="${basePath}/">Back to our home</a>
        <p class="eyebrow">SvetlanaLand Cattery</p>
        <h1>About our<br><em>cattery.</em></h1>
        <p>Please write or call me with questions about our kittens, their colors, or adoption. I'd be happy to help you find the right kitten for your home.</p>
      </div>
      <section class="about-contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Get in touch</h2>
        <dl class="detail-facts contact-facts">
          <div><dt>Phone</dt><dd><a href="tel:+14255312072">425 531-2072</a></dd></div>
          <div><dt>Email</dt><dd><a href="mailto:skholeva@gmail.com">skholeva@gmail.com</a></dd></div>
        </dl>
      </section>
    </main>`,
  });
}

export function renderCat(cat, basePath = "") {
  const images = cat.images.filter((image) => image !== cat.activeImage);
  const isParent = cat.role === "parent";
  const roleFacts = cat.role === "parent"
    ? `<div><dt>Role</dt><dd>Parent cat</dd></div>
            <div><dt>Status</dt><dd>Beloved member of our cattery family</dd></div>`
    : `<div><dt>Availability</dt><dd>Looking for a home</dd></div>`;
  const gallery = images.map((image, index) => `
        <figure>
          <a href="${basePath}/cats/${cat.id}/images/${encodeURIComponent(image)}"
            aria-label="View full-size photo ${index + 2} of ${escapeHtml(cat.name)}">
            <img src="${basePath}/cats/${cat.id}/images/${encodeURIComponent(image)}"
              alt="${escapeHtml(cat.name)} - photo ${index + 2}" width="480" height="360" loading="lazy">
          </a>
          <figcaption>Photo ${index + 2}</figcaption>
        </figure>`).join("");
  const metadata = Object.entries(cat)
    .filter(([key]) => ![
      "name", "description", "role", "colorCode", "dateOfBirth", "price", "images", "activeImage",
    ].includes(key))
    .map(([key, value]) => `
        <div>
          <dt>${escapeHtml(key)}</dt>
          <dd><pre>${escapeHtml(typeof value === "object" ? JSON.stringify(value, null, 2) : String(value))}</pre></dd>
        </div>`).join("");
  return renderPage({
    basePath,
    title: cat.name,
    description: cat.description,
    currentPage: isParent ? "parents" : "kittens",
    content: `<main class="container cat-profile" id="main">
      <a class="back-link" href="${basePath}/${isParent ? "parents" : "cats"}">Back to ${isParent ? "parent cats" : "Available Kittens"}</a>
      <div class="cat-detail">
        <a class="profile-photo" href="${basePath}/cats/${cat.id}/images/${encodeURIComponent(cat.activeImage)}"
          aria-label="View full-size main photo of ${escapeHtml(cat.name)}">
          <img src="${basePath}/cats/${cat.id}/images/${encodeURIComponent(cat.activeImage)}"
            alt="${escapeHtml(cat.name)} - main photo" width="480" height="550">
        </a>
        <div class="detail-copy">
          <p class="eyebrow">A little love. A lifelong friend.</p>
          <h1>${escapeHtml(cat.name)}</h1>
          <dl class="detail-facts">
            ${roleFacts}
            <div><dt>Color code</dt><dd>${profileValue(cat.colorCode)}</dd></div>
            <div><dt>Date of birth</dt><dd>${dateOfBirthValue(cat.dateOfBirth)}</dd></div>
            <div><dt>Price</dt><dd>${profileValue(cat.price)}</dd></div>
            <div><dt>Photos</dt><dd>${cat.images.length}</dd></div>
          </dl>
          <h2>A little about me</h2>
          <p class="profile-description">${escapeHtml(cat.description)}</p>
          <a class="button" href="${basePath}/about/#contact">Contact me about ${escapeHtml(cat.name)} <span aria-hidden="true">&rarr;</span></a>
          <a class="text-link" href="#metadata-title">More about ${escapeHtml(cat.name)} <span aria-hidden="true">&rarr;</span></a>
        </div>
      </div>
      ${images.length ? `<section class="profile-photos" aria-labelledby="photos-title">
        <h2 id="photos-title">Photos</h2>
        <div class="cat-gallery">${gallery}
        </div>
      </section>` : ""}
      <section class="profile-metadata" aria-labelledby="metadata-title">
        <h2 id="metadata-title">More about ${escapeHtml(cat.name)}</h2>
        <dl>${metadata}
        </dl>
      </section>
    </main>`,
  });
}

function renderPage({ basePath, title, description, content, currentPage }) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="theme-color" content="#23463b">
    <title>${escapeHtml(title)} | SvetlanaLand Cattery</title>
    <link rel="stylesheet" href="${basePath}/site.css">
  </head>
  <body>
    <header class="container">
      <a class="brand" href="${basePath}/" aria-label="SvetlanaLand Cattery home">
        <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 17 7 5l11 8h4l11-8-2 12c3 4 4 8 2 12-2 5-8 7-13 7S9 34 7 29c-2-4-1-8 2-12Z"/><path d="M13 23h1m12 0h1m-9 4h4l-2 3-2-3Zm-14-3 7 2m-7 3 7-1m18-2 7-2m-7 4 7 1"/></svg>
        <span>SvetlanaLand Cattery<small>A LITTLE LOVE. A LIFELONG FRIEND.</small></span>
      </a>
      <nav aria-label="Main navigation">
        <a href="${basePath}/">Our home</a>
        <a href="${basePath}/cats"${currentPage === "kittens" ? ' aria-current="page"' : ""}>Available Kittens <span aria-hidden="true">&#8599;</span></a>
        <a href="${basePath}/parents"${currentPage === "parents" ? ' aria-current="page"' : ""}>Meet our Cats (parents)</a>
        <a href="${basePath}/about"${currentPage === "about" ? ' aria-current="page"' : ""}>About</a>
      </nav>
    </header>
    ${content}
    <footer class="container">
      <a href="${basePath}/">SvetlanaLand Cattery</a>
      <p>Thoughtfully raised. Wholeheartedly loved.</p>
      <span>A sample site, made for the love of cats.</span>
    </footer>
  </body>
</html>`;
}
