function mediaGallery(lead, blocks) {
    const leadHtml = `<p class="project-lead">${lead}</p>`;
    const body = blocks.map((block) => {
        if (block.kind === 'images') {
            const imgs = block.items.map((item) => `<img src="${encodeURI(item.src)}" alt="${item.alt}">`).join('');
            const single = block.items.length === 1 ? ' render-grid-single' : '';
            return `<section class="gallery-block"><h3 class="gallery-kicker">${block.title}</h3><div class="render-grid${single}">${imgs}</div></section>`;
        }
        if (block.kind === 'videos') {
            const cards = block.items.map((item) => `
                <figure class="video-card">
                    <video controls playsinline preload="metadata" poster="${encodeURI(item.poster)}">
                        <source src="${encodeURI(item.src)}" type="video/mp4">
                    </video>
                    <figcaption><strong>${item.title}</strong><span>${item.note}</span></figcaption>
                </figure>`).join('');
            return `<section class="gallery-block"><h3 class="gallery-kicker">${block.title}</h3><div class="video-grid">${cards}</div></section>`;
        }
        const docs = block.items.map((item) => `
            <a class="doc-card" href="${encodeURI(item.href)}" target="_blank">
                <span class="doc-mark">PDF</span>
                <span class="doc-body"><strong>${item.title}</strong><span>${item.note}</span></span>
                <span class="doc-go">לצפייה</span>
            </a>`).join('');
        return `<section class="gallery-block"><h3 class="gallery-kicker">${block.title}</h3><div class="doc-grid">${docs}</div></section>`;
    }).join('');
    return leadHtml + body;
}

function openGallery(type) {
    const overlay = document.getElementById('galleryOverlay');
    const imagesDiv = document.getElementById('galleryImages');
    const title = document.getElementById('galleryTitle');
    imagesDiv.querySelectorAll('video').forEach((video) => video.pause());
    imagesDiv.innerHTML = '';

    if(type === 'flower') {
        title.innerText = 'חנות פרחים במילאנו';
        imagesDiv.innerHTML += `
            <div style="grid-column: 1 / -1; text-align: center; margin-bottom: 30px;">
                <a href="flowerShop/flower.pdf" target="_blank" style="display:inline-block; padding:15px 30px; background:#1a1a1a; color:white; text-decoration:none;">צפייה בתיק מוצר מלא (PDF)</a>
            </div>`;
        for(let i=1; i<=3; i++) imagesDiv.innerHTML += `<img src="flowerShop/p${i}.png" alt="flower ${i}">`;
    } else if(type === 'kinder') {
        title.innerText = 'מוסדות חינוך';
        imagesDiv.innerHTML += `
            <div style="grid-column: 1 / -1; text-align: center; margin-bottom: 30px;">
                <a href="kindergarten/kinder.pdf" target="_blank" style="display:inline-block; padding:15px 30px; background:#1a1a1a; color:white; text-decoration:none;">צפייה בתיק מוצר מלא (PDF)</a>
            </div>`;
        for(let i=1; i<=3; i++) imagesDiv.innerHTML += `<img src="kindergarten/p${i}.png" alt="kinder ${i}">`;
    } else if(type === 'kitchen') {
        title.innerText = 'מטבחים וחללי פנים';
        imagesDiv.innerHTML += `
            <div style="grid-column: 1 / -1; text-align: center; margin-bottom: 30px;">
                <a href="kitchen/kit.pdf" target="_blank" style="display:inline-block; padding:15px 30px; background:#1a1a1a; color:white; text-decoration:none;">צפייה בתיק מוצר מלא (PDF)</a>
            </div>`;
        for(let i=1; i<=15; i++) imagesDiv.innerHTML += `<img src="kitchen/p (${i}).png" alt="kitchen ${i}">`;
    } else if(type === 'final') {
        title.innerText = 'פרויקט גמר | פנימייה';
        for(let i=1; i<=5; i++) imagesDiv.innerHTML += `<img src="FinalProject/p (${i}).png" alt="final ${i}">`;
    } else if(type === 'office') {
        title.innerText = 'בניין משרדים';
        for(let i=1; i<=4; i++) imagesDiv.innerHTML += `<img src="officeBuilding/p${i}.png" alt="office ${i}">`;
    } else if(type === 'kitchen2') {
        title.innerText = 'הדמיית מטבח';
        for(let i=1; i<=6; i++) imagesDiv.innerHTML += `<img src="kitchen2/p (${i}).png" alt="kitchen2 ${i}">`;
    } else if(type === 'villa') {
        title.innerText = 'וילה';
        for(let i=1; i<=4; i++) imagesDiv.innerHTML += `<img src="villa/p${i}.png" alt="villa ${i}">`;
    } else if(type === 'room') {
        title.innerText = 'חדר ילדים למשפחת עוזרי';
        imagesDiv.innerHTML = mediaGallery('הדמיות, סרטוני סיור ומסמכי התכנון', [
            {
                kind: 'images',
                title: 'הדמיות',
                items: [
                    { src: 'room/renders/01.jpg', alt: 'הדמיית חדר ילדים למשפחת עוזרי' },
                    { src: 'room/renders/02.jpg', alt: 'מבט אל שולחן העבודה והמיטה' },
                    { src: 'room/renders/03.jpg', alt: 'מבט-על של חדר הילדים' },
                    { src: 'room/renders/04.jpg', alt: 'מבט עילי לחדר הילדים' }
                ]
            },
            {
                kind: 'videos',
                title: 'סרטונים',
                items: [
                    {
                        src: 'room/חדר ילדים עוזרי.mp4',
                        poster: 'room/renders/01.jpg',
                        title: 'סיור בחדר הילדים',
                        note: 'הדמיה של החלל המתוכנן'
                    },
                    {
                        src: 'room/הדמייה לא מרונדרת חדר ילדים.mp4',
                        poster: 'room/poster-sketch.jpg',
                        title: 'הדמייה לא מרונדרת',
                        note: 'מבט על הנפח והריהוט לפני רינדור'
                    }
                ]
            },
            {
                kind: 'docs',
                title: 'מסמכים',
                items: [
                    {
                        href: 'room/עוזרי הדמיות.pdf',
                        title: 'תיק הדמיות',
                        note: 'הדמיות החדר המלאות'
                    },
                    {
                        href: 'room/עוזרי חדר ילדים סקיצה ראשונית.pdf',
                        title: 'סקיצה ראשונית',
                        note: 'הקונספט והשלב הראשון של התכנון'
                    },
                    {
                        href: 'room/חלוקת ארונות סכמתי-עוזרי.pdf',
                        title: 'חלוקת ארונות סכמטית',
                        note: 'פריסות ומידות הארונות'
                    }
                ]
            }
        ]);
    } else if(type === 'apartment') {
        title.innerText = 'דירה משפחת פנסחי';
        imagesDiv.innerHTML = mediaGallery('הדמיית חדר שינה, סרטון הסלון ותכנון הנמכות הגבס', [
            {
                kind: 'images',
                title: 'הדמיות',
                items: [
                    { src: 'apartment/Gemini_Generated_Image_fbsy8nfbsy8nfbsy.jpg', alt: 'הדמיית חדר שינה, דירה משפחת פנסחי' },
                    { src: 'apartment/משפחת פנחסי (1).png', alt: 'דלפק ישיבה עם שלושה כיסאות' },
                    { src: 'apartment/משפחת פנחסי (2).png', alt: 'פינת אוכל, מדרגות וספרייה' },
                    { src: 'apartment/משפחת פנחסי (3).png', alt: 'פינת אוכל וספה' }
                ]
            },
            {
                kind: 'videos',
                title: 'סרטונים',
                items: [
                    {
                        src: 'apartment/salon.mp4',
                        poster: 'apartment/poster-salon.jpg',
                        title: 'הדמייה סכמתית של הסלון',
                        note: 'מבט על פינת האוכל, הישיבה והמטבח'
                    }
                ]
            },
            {
                kind: 'docs',
                title: 'מסמכים',
                items: [
                    {
                        href: 'apartment/הנמכות גבס.pdf',
                        title: 'הנמכות גבס',
                        note: 'תכנון הנמכות והתקרות'
                    }
                ]
            }
        ]);
    }

    overlay.style.display = 'block';
    overlay.scrollTop = 0;
    document.body.style.overflow = 'hidden';
}

function closeGallery() {
    closeLightbox();
    const overlay = document.getElementById('galleryOverlay');
    overlay.querySelectorAll('video').forEach((video) => video.pause());
    overlay.style.display = 'none';
    document.body.style.overflow = 'auto';
}

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
let lightboxItems = [];
let lightboxIndex = 0;

function openLightbox(index) {
    const images = [...document.querySelectorAll('#galleryImages img')];
    lightboxItems = images.map((img) => ({ src: img.currentSrc || img.src, alt: img.alt || '' }));
    if (!lightboxItems.length) return;
    lightboxIndex = index;
    lightbox.classList.toggle('is-single', lightboxItems.length < 2);
    showLightboxImage();
    lightbox.classList.add('is-open');
}

function showLightboxImage() {
    const item = lightboxItems[lightboxIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    const count = `${lightboxIndex + 1} / ${lightboxItems.length}`;
    lightboxCaption.textContent = item.alt ? `${item.alt} · ${count}` : count;
}

function stepLightbox(delta) {
    if (!lightbox.classList.contains('is-open') || lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    showLightboxImage();
}

function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightboxImage.removeAttribute('src');
}

document.getElementById('galleryImages').addEventListener('click', (event) => {
    const image = event.target.closest('img');
    if (!image) return;
    const images = [...document.querySelectorAll('#galleryImages img')];
    openLightbox(images.indexOf(image));
});

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => stepLightbox(-1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => stepLightbox(1));
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
    const lightboxOpen = lightbox.classList.contains('is-open');
    if (event.key === 'Escape') {
        if (lightboxOpen) closeLightbox();
        else closeGallery();
        return;
    }
    if (!lightboxOpen) return;
    if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(1);
    } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(-1);
    }
});

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
if(slides.length > 0) {
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000);
}