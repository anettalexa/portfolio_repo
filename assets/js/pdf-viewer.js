/**
 * Interactive PDF.js Slide Deck Viewer
 * Renders case study PDFs inline with Prev/Next controls and keyboard arrows,
 * while gracefully guiding the designer if a PDF has not yet been placed in /decks/.
 */
const PDFJS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs';
const PDFJS_WORKER_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs';

async function initPdfViewer(shell) {
  const pdfUrl = shell.dataset.pdfUrl;
  const pdfFilename = shell.dataset.pdfFilename || pdfUrl.split('/').pop();
  const deckTitle = shell.dataset.deckTitle || 'Presentation';

  const stage = shell.querySelector('[data-pdf-stage]');
  const canvas = shell.querySelector('[data-pdf-canvas]');
  const fallback = shell.querySelector('[data-pdf-fallback]');
  const prevBtn = shell.querySelector('[data-pdf-prev]');
  const nextBtn = shell.querySelector('[data-pdf-next]');
  const pageIndicator = shell.querySelector('[data-pdf-indicator]');

  if (!stage || !canvas || !pdfUrl) return;

  let pdfDoc = null;
  let currentPage = 1;
  let rendering = false;
  let pendingPage = null;

  function showFallback(reasonText) {
    canvas.hidden = true;
    if (fallback) {
      fallback.hidden = false;
      const msg = fallback.querySelector('[data-pdf-fallback-msg]');
      if (msg && reasonText) msg.innerHTML = reasonText;
    }
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
    if (pageIndicator) pageIndicator.textContent = 'PDF ready on upload';
  }

  async function renderPage(num) {
    if (!pdfDoc) return;
    rendering = true;
    try {
      const page = await pdfDoc.getPage(num);
      const containerWidth = Math.max(stage.clientWidth - 48, 280);
      const baseViewport = page.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const fitScale = Math.min(containerWidth / baseViewport.width, 1.5);
      const viewport = page.getViewport({ scale: fitScale * dpr });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      const ctx = canvas.getContext('2d');
      await page.render({ canvasContext: ctx, viewport }).promise;

      if (pageIndicator) {
        pageIndicator.textContent = `Slide ${String(num).padStart(2, '0')} / ${String(pdfDoc.numPages).padStart(2, '0')}`;
      }
      if (prevBtn) prevBtn.disabled = num <= 1;
      if (nextBtn) nextBtn.disabled = num >= pdfDoc.numPages;
    } finally {
      rendering = false;
      if (pendingPage !== null) {
        const nextNum = pendingPage;
        pendingPage = null;
        renderPage(nextNum);
      }
    }
  }

  function queueRender(num) {
    if (rendering) {
      pendingPage = num;
    } else {
      renderPage(num);
    }
  }

  // Verify the PDF exists locally/on server before loading PDF.js
  try {
    const headResp = await fetch(pdfUrl, { method: 'HEAD' });
    if (!headResp.ok) {
      showFallback(
        `Place <code>${pdfFilename}</code> inside your <code>/decks/</code> folder to enable the interactive inline slide viewer and one-click PDF download for <strong>${deckTitle}</strong>.`
      );
      return;
    }
  } catch (_) {
    showFallback(
      `Open this site via a local server or Vercel preview and place <code>${pdfFilename}</code> in <code>/decks/</code> to view all slides interactively.`
    );
    return;
  }

  // Load PDF.js lazily from CDN
  try {
    const pdfjsLib = await import(PDFJS_CDN);
    pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_CDN;

    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    pdfDoc = await loadingTask.promise;

    canvas.hidden = false;
    if (fallback) fallback.hidden = true;
    await renderPage(currentPage);

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentPage <= 1) return;
        currentPage -= 1;
        queueRender(currentPage);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentPage >= pdfDoc.numPages) return;
        currentPage += 1;
        queueRender(currentPage);
      });
    }

    shell.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' && currentPage > 1) {
        currentPage -= 1;
        queueRender(currentPage);
      } else if (event.key === 'ArrowRight' && currentPage < pdfDoc.numPages) {
        currentPage += 1;
        queueRender(currentPage);
      }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => queueRender(currentPage), 180);
    });
  } catch (_) {
    showFallback(
      `Inline preview could not load in this browser environment. Use <strong>Open PDF</strong> or <strong>Download PDF</strong> above to view <code>${pdfFilename}</code>.`
    );
  }
}

document.querySelectorAll('[data-pdf-viewer]').forEach((shell) => {
  initPdfViewer(shell);
});
