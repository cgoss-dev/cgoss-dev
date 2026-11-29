/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */
/* SECTION: DEV LOG */
/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */

// Render the saved feed data. The updater controls excerpt length and paragraph breaks.
function createArticle(post) {
  const article = document.createElement("section");
  article.className = "devlog-article";
  const text = document.createElement("div");
  text.className = "article-text";

  if (post.imageUrl) {
    const image = document.createElement("img");
    image.src = post.imageUrl;
    image.alt = "";
    image.loading = "lazy";
    const media = document.createElement("div");
    media.className = "article-image";
    media.append(image);
    article.append(media);
  }

  const heading = document.createElement("p");
  heading.className = "content-heading";
  const link = document.createElement("a");
  link.href = post.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  const icon = document.createElement("i");
  icon.className = "fa-brands fa-medium";
  icon.setAttribute("aria-hidden", "true");
  link.append(icon, " ", post.title);
  heading.append(link);
  text.append(heading);

  // Blank lines in the saved text become separate paragraphs, not raw HTML.
  for (const content of (post.content || "").split(/\n\s*\n/).filter(Boolean)) {
    const paragraph = document.createElement("p");
    paragraph.className = "article-paragraph";
    paragraph.textContent = content;
    text.append(paragraph);
  }

  const publishedDate = post.published && formatDateTime(post.published);
  if (publishedDate) {
    const date = document.createElement("time");
    date.className = "article-date";
    date.dateTime = post.published;
    date.textContent = publishedDate;
    text.append(date);
  }

  article.append(text);
  return article;
}

async function initializeDevlog() {
  const articles = document.querySelector("#Articles");
  const root = document.body.dataset.root;

  try {
    const postsResponse = await fetch(`${root}/devlog/medium-posts.json`);

    if (!postsResponse.ok) {
      throw new Error("The dev.log posts could not be loaded.");
    }

    const posts = await postsResponse.json();

    // Dates use YYYY-MM-DD, so comparing the strings finds the newest article.
    const newestPost = posts.reduce((newest, post) =>
      !newest || post.published > newest.published ? post : newest,
      null
    );

    articles.textContent = "";
    if (newestPost) {
      articles.append(createArticle(newestPost));
    } else {
      articles.textContent = "No articles available.";
    }

  } catch (error) {
    articles.textContent = "The dev.log is temporarily unavailable.";
  }
}

initializeDevlog();

/* !SECTION */
