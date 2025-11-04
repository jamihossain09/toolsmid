// ----------------- reviews.js -----------------
// Handles review carousel

const reviewSlidesEl = document.getElementById('reviewSlides');
const reviewDots = document.getElementById('reviewDots');
let reviewIndex = 0, reviewTimer;

function populateReviews() {
  reviewSlidesEl.innerHTML = '';
  reviewDots.innerHTML = '';

  reviews.forEach((r, idx) => {
    const div = document.createElement('div');
    div.className = 'review-slide' + (idx === 0 ? ' active' : '');
    div.innerHTML = `
      <div class="bg-gradient-to-b from-[rgba(255,255,255,0.02)] to-transparent p-4 rounded-lg w-full md:w-4/5 mx-auto shadow">
        <div class="flex items-start justify-between gap-4">
          <div>
            <div class="font-semibold text-slate-100">${r.name}</div>
            <div class="text-xs text-slate-400">${r.date} — Rating: ${r.rating}</div>
          </div>
          <div class="text-[12px] stars text-yellow-400">${renderStars(r.rating)}</div>
        </div>
        <p class="mt-3 text-slate-300 italic text-sm">"${r.comment}"</p>
      </div>`;
    reviewSlidesEl.appendChild(div);

    const dot = document.createElement('button');
    dot.className = 'w-3 h-3 rounded-full bg-slate-600';
    dot.title = `Show review ${idx+1}`;
    dot.addEventListener('click', () => { showReview(idx); clearInterval(reviewTimer); });
    reviewDots.appendChild(dot);
  });

  setReviewDots(reviewIndex);
  reviewTimer = setInterval(nextReview, 6000);
  reviewSlidesEl.addEventListener('mouseenter', () => clearInterval(reviewTimer));
  reviewSlidesEl.addEventListener('mouseleave', () => reviewTimer = setInterval(nextReview, 6000));
}

function setReviewDots(i) { Array.from(reviewDots.children).forEach((d, idx) => d.style.background = idx === i ? 'var(--accent)' : ''); }
function showReview(i) { Array.from(reviewSlidesEl.children).forEach((s, idx) => s.classList.toggle('active', idx === i)); reviewIndex = i; setReviewDots(i); }
function nextReview() { if (!reviewSlidesEl.children.length) return; showReview((reviewIndex+1) % reviewSlidesEl.children.length); }
function prevReview() { if (!reviewSlidesEl.children.length) return; showReview((reviewIndex-1 + reviewSlidesEl.children.length) % reviewSlidesEl.children.length); }

document.getElementById('nextReview').addEventListener('click', () => { nextReview(); clearInterval(reviewTimer); });
document.getElementById('prevReview').addEventListener('click', () => { prevReview(); clearInterval(reviewTimer); });
