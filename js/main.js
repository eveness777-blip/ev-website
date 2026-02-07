// ===== 轮播图 =====
window.addEventListener("load", () => {
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".carousel-dots .dot");
  const caption = document.querySelector(".carousel-caption");
  let currentIndex = 0;
  const intervalTime = 4000;

  // 初始化第一张图片
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      dots[i].classList.remove("active");
      if (i === index) {
        slide.classList.add("active");
        dots[i].classList.add("active");
      }
    });

    // 更新标题
    const title = slides[index].dataset.title;
    caption.textContent = title;
  }

  // 自动轮播
  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  // 点击指示点切换
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentIndex = index;
      showSlide(currentIndex);
    });
  });

  // 初始化显示第一张
  showSlide(0);

  // 启动自动轮播
  setInterval(nextSlide, intervalTime);
});

// 企业订阅弹窗
const subscribeBtn = document.querySelector(".subscribe-box button");
const subscribeModal = document.getElementById("subscribeModal");

subscribeBtn.addEventListener("click", () => {
  subscribeModal.style.display = "flex";
});

function closeSubscribe() {
  subscribeModal.style.display = "none";
}

// 国家页面侧边导航高亮
const sidebarLinks = document.querySelectorAll(".country-sidebar-link");

function highlightSidebar() {
  const sections = document.querySelectorAll("#intro, #market, #policy, #risks, #timeline");
  const scrollPos = window.scrollY + 150;

  sections.forEach((section, index) => {
    if (section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
      sidebarLinks.forEach(link => link.classList.remove("active"));
      sidebarLinks[index].classList.add("active");
    }
  });
}

if (sidebarLinks.length > 0) {
  window.addEventListener("scroll", highlightSidebar);
  highlightSidebar();
}

