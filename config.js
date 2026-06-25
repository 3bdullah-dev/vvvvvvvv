// ============ إعدادات الموقع ============
const siteConfig = {
  profile: {
    name: "Abdullah Ahmed",
    nameAr: "عبدالله أحمد",
    tagline: "مونتير فيديوهات ريلز محترف",
    email: "your@email.com",
    phone: "+201000000000",
    whatsapp: "201000000000",
    instagram: "yourusername",
    location: "مصر",
  },

  // المشاريع - أضف thumbnail لكل فيديو لمنع التعليق
  projects: [
    {
      id: 1,
      title: "Reel - Hook قوي مع موشن جرافيك",
      description: "Hook قوي + موشن جرافيك + ترجمات جذابة + موسيقى تريند",
      videoId: "L956zYHjPMs",
      thumbnail: "https://img.youtube.com/vi/L956zYHjPMs/maxresdefault.jpg",
      tags: ["موشن جرافيك", "ترجمات"],
    },
    {
      id: 2,
      title: "Reel - تصحيح ألوان سينمائي",
      description: "تعديل سريع + تصحيح ألوان سينمائي + تأثيرات انتقال سلسة",
      videoId: "aY1pQbV9vnk",
      thumbnail: "https://img.youtube.com/vi/aY1pQbV9vnk/maxresdefault.jpg",
      tags: ["تصحيح ألوان", "تأثيرات"],
    },
    {
      id: 3,
      title: "YouTube Short - Storytelling",
      description: "ستوري تيلينج + نصوص متحركة + إيقاع سريع",
      videoId: "2zZlqrjOe8g",
      thumbnail: "https://img.youtube.com/vi/2zZlqrjOe8g/maxresdefault.jpg",
      tags: ["نصوص متحركة", "ستوري تيلينج"],
    },
    {
      id: 4,
      title: "TikTok - تريند سريع",
      description: "محتوى تريندي بإيقاع سريع ومؤثرات صوتية",
      videoId: "mLpMI7qb9Ec",
      thumbnail: "https://img.youtube.com/vi/mLpMI7qb9Ec/maxresdefault.jpg",
      tags: ["تريند", "مؤثرات"],
    },
    {
      id: 5,
      title: "إعلان تجاري - منتج",
      description: "فيديو إعلاني احترافي مع CTA قوي",
      videoId: "VIDEO_ID_5",
      thumbnail: "", // اتركه فاضي لو مفيش فيديو
      tags: ["إعلان", "CTA"],
    },
    {
      id: 6,
      title: "Reel - موشن متقدم",
      description: "موشن جرافيك احترافي مع انتقالات سلسة",
      videoId: "VIDEO_ID_6",
      thumbnail: "",
      tags: ["موشن", "انتقالات"],
    },
  ],

  stats: {
    videos: 150,
    clients: 50,
    views: 10,
    years: 3,
  },
};

// ============ دالة تحميل المشاريع - محسّنة بالكامل ============
function loadProjects() {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  // فلترة المشاريع اللي عندها videoId حقيقي بس
  const validProjects = siteConfig.projects.filter(
    (p) => p.videoId && !p.videoId.startsWith("VIDEO_ID")
  );

  grid.innerHTML = validProjects
    .map(
      (project) => `
        <div class="video-card" data-aos="fade-up">
          <div class="video-container">
            <div class="video-placeholder" data-video-id="${project.videoId}" role="button" tabindex="0" aria-label="تشغيل ${project.title}">
              ${
                project.thumbnail
                  ? `<img
                      src="${project.thumbnail}"
                      alt="${project.title}"
                      class="video-thumb"
                      loading="lazy"
                      onerror="this.style.display='none'"
                    />`
                  : ""
              }
              <div class="play-btn" aria-hidden="true">
                <i class="fas fa-play"></i>
              </div>
              <div class="video-overlay" aria-hidden="true"></div>
            </div>
          </div>
          <div class="video-info">
            <h3 class="video-title">${project.title}</h3>
            <p class="video-desc">${project.description}</p>
            <div class="video-tags">
              ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>
        </div>
      `
    )
    .join("");

  // حدث النقر + Keyboard للـ accessibility
  // متتبع الـ iframe النشط لمنع تشغيل فيديوين
  let activeIframe = null;

  grid.querySelectorAll(".video-placeholder").forEach((placeholder) => {
    const activate = function () {
      const videoId = this.dataset.videoId;

      // إيقاف الفيديو السابق إذا كان شغال
      if (activeIframe && activeIframe !== this.parentNode) {
        const prevContainer = activeIframe;
        const prevVideoId = prevContainer.dataset ? prevContainer.dataset.videoId : null;
        // استبدال الـ iframe بـ placeholder جديد
        const prevIframe = prevContainer.querySelector("iframe");
        if (prevIframe) {
          prevIframe.src = "";
          prevIframe.remove();
        }
      }

      this.innerHTML = "";
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.title = "فيديو من أعمالي";
      iframe.loading = "lazy";
      const container = this.parentNode;
      container.replaceChild(iframe, this);
      activeIframe = container;
    };

    placeholder.addEventListener("click", activate);
    placeholder.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate.call(this);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadProjects();
});
