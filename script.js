const projectDetails = {
  portfolio: {
    category: "Website",
    title: "Portfolio Website",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    problem: "Cần một trang web cá nhân gọn nhẹ để giới thiệu bản thân, năng lực chuyên môn và các sản phẩm học tập mà không phụ thuộc vào thư viện ngoài.",
    features: [
      "Thanh điều hướng cố định có menu thu gọn trên điện thoại.",
      "Bộ lọc dự án theo từng nhóm và hộp thoại xem chi tiết.",
      "Chuyển đổi giao diện sáng/tối lưu trạng thái bằng localStorage.",
      "Kiểm tra dữ liệu biểu mẫu liên hệ bằng JavaScript thuần."
    ],
    contribution: "Tự lên bố cục, viết toàn bộ HTML5 ngữ nghĩa, CSS3 (Flexbox & Grid) và xử lý logic bằng JavaScript thuần.",
    challenges: "Đảm bảo thanh điều hướng cố định không che tiêu đề khi cuộn trang và tối ưu hiển thị ở các kích thước 390px, 768px, 1280px. Đã xử lý bằng scroll-margin-top và media queries rõ ràng.",
    lesson: "Hiểu sâu hơn về cách tổ chức mã CSS theo biến màu, cách gắn sự kiện chuẩn với addEventListener và tối ưu khả năng tiếp cận khi dùng hộp thoại.",
    repo: "https://github.com/khoihoangton"
  },
  "class-fund": {
    category: "Application",
    title: "Quản Lý Quỹ Lớp",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    problem: "Việc ghi chép thu chi và nhắc đóng quỹ lớp thủ công dễ sai sót, tốn thời gian tổng hợp mỗi cuối tháng.",
    features: [
      "Theo dõi danh sách thành viên và trạng thái đóng quỹ.",
      "Ghi nhận các khoản thu chi kèm lý do và thời gian.",
      "Hỗ trợ gửi thông báo lịch họp và nhắc quỹ tự động."
    ],
    contribution: "Xây dựng cấu trúc dữ liệu bảng tính, thiết kế luồng thông báo và kiểm thử cùng các thành viên Ban cán sự lớp.",
    challenges: "Xử lý đồng bộ dữ liệu khi có nhiều bạn cập nhật cùng lúc. Đã giải quyết bằng việc chuẩn hóa biểu mẫu nhập liệu và phân tách rõ từng cột thông tin.",
    lesson: "Rèn luyện kỹ năng phân tích bài toán thực tế và tối giản thao tác cho người dùng cuối.",
    repo: "https://github.com/khoihoangton"
  },
  "smart-menu": {
    category: "UI Design",
    title: "Smart Menu Quán Ăn",
    image: "https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&w=900&q=80",
    problem: "Khách hàng và nhân viên cần một giao diện thực đơn dễ nhìn trên điện thoại, hiển thị rõ ghi chú riêng cho từng món ăn.",
    features: [
      "Phân nhóm món ăn trực quan theo thẻ lưới.",
      "Hiển thị ghi chú tùy chỉnh và trạng thái đơn theo bàn hoặc mang về.",
      "Tối ưu kích thước nút bấm để thao tác nhanh bằng một tay."
    ],
    contribution: "Thiết kế toàn bộ hệ thống màu sắc, bố cục thẻ món ăn và luồng trải nghiệm trên màn hình nhỏ.",
    challenges: "Giữ cho giao diện sạch sẽ khi số lượng món và ghi chú tăng lên. Đã xử lý bằng khoảng trắng hợp lý và phân cấp chữ rõ ràng.",
    lesson: "Nắm vững nguyên tắc thiết kế mobile-first và tầm quan trọng của độ tương phản chữ khi sử dụng ngoài trời.",
    repo: "https://github.com/khoihoangton"
  }
};

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      themeIcon.className = "fa-solid fa-sun";
    } else {
      root.removeAttribute("data-theme");
      themeIcon.className = "fa-solid fa-moon";
    }
    localStorage.setItem("portfolio-theme", theme);
  }

  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const menuIcon = document.getElementById("menu-icon");
  const nav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function setMenuState(isOpen) {
    nav.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }

  menuBtn.addEventListener("click", () => {
    setMenuState(!nav.classList.contains("open"));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      setMenuState(false);
    });
  });
}

function initProjectFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterBtns.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const shouldShow = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const openBtns = document.querySelectorAll(".open-modal-btn");

  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalProblem = document.getElementById("modal-problem");
  const modalFeatures = document.getElementById("modal-features");
  const modalContribution = document.getElementById("modal-contribution");
  const modalChallenges = document.getElementById("modal-challenges");
  const modalLesson = document.getElementById("modal-lesson");
  const modalRepo = document.getElementById("modal-repo");

  function openModal(projectId) {
    const data = projectDetails[projectId];
    if (!data) return;

    modalImage.src = data.image;
    modalImage.alt = `Hình minh họa dự án ${data.title}`;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalProblem.textContent = data.problem;
    modalContribution.textContent = data.contribution;
    modalChallenges.textContent = data.challenges;
    modalLesson.textContent = data.lesson;
    modalRepo.href = data.repo;

    modalFeatures.innerHTML = "";
    data.features.forEach((feature) => {
      const li = document.createElement("li");
      li.textContent = feature;
      modalFeatures.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  openBtns.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.projectId));
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const fullNameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const statusEl = document.getElementById("form-status");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    errorEl.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;
    statusEl.textContent = "";
    statusEl.className = "form-status";

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    if (!fullName) {
      setError(fullNameInput, "error-full-name", "Vui lòng nhập họ tên.");
      isValid = false;
    } else {
      setError(fullNameInput, "error-full-name", "");
    }

    if (!email) {
      setError(emailInput, "error-email", "Vui lòng nhập email.");
      isValid = false;
    } else if (!emailRegex.test(email)) {
      setError(emailInput, "error-email", "Email chưa đúng định dạng cơ bản.");
      isValid = false;
    } else {
      setError(emailInput, "error-email", "");
    }

    if (subject.length < 5) {
      setError(subjectInput, "error-subject", "Chủ đề phải có ít nhất 5 ký tự.");
      isValid = false;
    } else {
      setError(subjectInput, "error-subject", "");
    }

    if (message.length < 20) {
      setError(messageInput, "error-message", "Nội dung phải có ít nhất 20 ký tự.");
      isValid = false;
    } else {
      setError(messageInput, "error-message", "");
    }

    if (isValid) {
      statusEl.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
      statusEl.classList.add("success");
      form.reset();
    }
  });
}

function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initProjectFilter();
  initProjectModal();
  initContactForm();
  initBackToTop();
});