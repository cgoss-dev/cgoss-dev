/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */
/* SECTION: SETTINGS */
/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */

import { writeFile } from "node:fs/promises";

const feedUrl = "https://medium.com/feed/@chrisiscode";
const mediumProfileUrl = "https://medium.com/@chrisiscode";
const outputPath = "devlog/medium-posts.json";
// Save up to eight posts; the website displays only the newest one.
const maxPosts = 8;
// Total sentences per excerpt, shared across all its paragraphs (not per paragraph).
const excerptSentences = 10;

/* !SECTION */



/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */
/* SECTION: FEED HELPERS */
/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */

function getTagValue(xml, tagName) {
  return cleanText(getRawTagValue(xml, tagName));
}

function getRawTagValue(xml, tagName) {
  const match = xml.match(
    new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "i")
  );

  return match ? match[1] : "";
}

/* !SECTION */



/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */
/* SECTION: CLEANUP */
/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */

function decodeEntities(value) {
  return value
    .replaceAll("<![CDATA[", "")
    .replaceAll("]]>", "")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&apos;", "'");
}

function stripHtml(value) {
  return value
    .replace(/<figure[\s\S]*?<\/figure>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ");
}

function normalizeWhitespace(value) {
  return value.replace(/\s+/g, " ").trim();
}

function cleanText(value) {
  return normalizeWhitespace(stripHtml(decodeEntities(value)));
}

// Mark paragraph boundaries before removing HTML, then spend one shared sentence budget.
function getExcerpt(html) {
  const paragraphs = stripHtml(
    decodeEntities(html).replace(/<\/(?:p|h[1-6]|li|blockquote)>/gi, "\n\n")
  ).split(/\n\s*\n/).map(normalizeWhitespace).filter(Boolean);
  const segmenter = new Intl.Segmenter("en", { granularity: "sentence" });
  const excerpt = [];
  let remaining = excerptSentences;

  for (const paragraph of paragraphs) {
    const sentences = [...segmenter.segment(paragraph)].slice(0, remaining);
    excerpt.push(sentences.map((sentence) => sentence.segment.trim()).join(" "));
    remaining -= sentences.length;
    if (remaining === 0) break;
  }

  return excerpt.join("\n\n");
}

function toIsoDate(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toISOString().slice(0, 10);
}

function cleanUrl(value) {
  try {
    const url = new URL(value);
    const isUserSubdomain = url.hostname === "chrisiscode.medium.com";

    url.search = "";
    url.hash = "";

    if (isUserSubdomain) {
      return `${mediumProfileUrl}${url.pathname}`;
    }

    return url.toString();
  } catch {
    return value;
  }
}

function getFirstImageUrl(html) {
  const match = html.match(/<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i);

  return match ? cleanUrl(match[1]) : "";
}

/* !SECTION */



/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */
/* SECTION: UPDATE */
/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */

async function updateMediumPosts() {
  const response = await fetch(feedUrl, {
    headers: {
      "User-Agent": "cgoss-dev medium feed updater"
    }
  });

  if (!response.ok) {
    throw new Error(
      `Medium feed request failed: ${response.status} ${response.statusText}`
    );
  }

  const xml = await response.text();

  // Separate the RSS feed into individual article records before cleaning them.
  const itemBlocks = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)]
    .map((match) => match[1]);

  const posts = itemBlocks
    .slice(0, maxPosts)
    .map((item) => {
      const title = getTagValue(item, "title");
      const url = cleanUrl(getTagValue(item, "link"));
      const published = toIsoDate(getTagValue(item, "pubDate"));
      const rawContent = decodeEntities(getRawTagValue(item, "content:encoded"));
      const content = getExcerpt(
        rawContent || getRawTagValue(item, "description")
      );
      const imageUrl = getFirstImageUrl(rawContent);

      return {
        title,
        url,
        content,
        imageUrl,
        published
      };
    })
    .filter((post) => post.title && post.url && post.published);

  await writeFile(outputPath, `${JSON.stringify(posts, null, 2)}\n`);
}

updateMediumPosts().catch((error) => {
  console.error(error);
  process.exit(1);
});

/* !SECTION */
