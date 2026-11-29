/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */
/* SECTION: CERTIFICATE QUEUE */
/* ========== ========== ========== ========== ========== ========== ========== ========== ========== */

// Edit queue.json to change courses and progress; this file draws the cards.
// completedLessons counts finished sections, not the section currently being studied.
function createCertificateProgress(certificate) {
  const { chapters } = certificate;
  const block = document.createElement("section");
  const segments = document.createElement("div");

  segments.className = "progress-segments";

  chapters.forEach((chapter) => {
    const segment = document.createElement("div");
    const progress = document.createElement("progress");
    const count = document.createElement("small");

    segment.className = "progress-chapter";
    // On desktop, chapters with more lessons get wider bars; mobile CSS uses a grid.
    segment.style.flexGrow = chapter.totalLessons;
    progress.value = chapter.completedLessons;
    progress.max = chapter.totalLessons;
    progress.setAttribute(
      "aria-label",
      `Chapter ${chapter.chapter}: ${chapter.completedLessons} of ${chapter.totalLessons} lessons completed`
    );
    progress.textContent = `${chapter.completedLessons} of ${chapter.totalLessons}`;
    count.textContent = `${chapter.completedLessons}/${chapter.totalLessons}`;
    count.setAttribute("aria-hidden", "true");

    segment.append(progress, count);
    segments.append(segment);
  });

  block.append(segments);
  return block;
}

function createCertificateCard(certificate) {
  const section = document.createElement("section");
  section.className = "certificate";
  const heading = document.createElement("a");
  heading.href = certificate.url;
  heading.target = "_blank";
  heading.rel = "noopener noreferrer";
  const icon = document.createElement("i");
  icon.className = certificate.icon || "fa-solid fa-book-open";
  icon.setAttribute("aria-hidden", "true");
  heading.append(icon, " ", certificate.course);

  section.append(
    heading,
    createCertificateProgress(certificate)
  );

  return section;
}

async function initializeCertificateQueue() {
  const queue = document.querySelector("#CertificateQueue");
  const root = document.body.dataset.root;

  try {
    const response = await fetch(`${root}/certifications/queue.json`);

    if (!response.ok) {
      throw new Error("Certificate queue could not be loaded.");
    }

    const data = await response.json();

    queue.textContent = "";

    data.certificates.forEach((certificate) => {
      queue.append(createCertificateCard(certificate));
    });

  } catch (error) {
    queue.textContent = "Certificate queue is temporarily unavailable.";
  }
}

initializeCertificateQueue();

/* !SECTION */
