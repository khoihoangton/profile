const du_an_chi_tiet = {
  portfolio: {
    category: "Website",
    title: "Portfolio Website",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    problem: "Cần một trang web cá nhân gọn nhẹ để giới thiệu bản thân, năng lực chuyên môn và các sản phẩm học tập mà không phụ thuộc vào thư viện ngoài.",
    features: [
      "Thanh điều hướng cố định có menu thu gọn trên điện thoại.",
      "Bộ lọc dự án theo từng nhóm và hộp thoại xem chi tiết.",
      "Đồng bộ trạng thái menu theo vị trí cuộn trang.",
      "Chuyển đổi giao diện sáng/tối lưu bằng localStorage.",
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

function khoi_tao_theme() {
  const nut = document.getElementById("nut_doi_giao_dien");
  const icon = document.getElementById("icon_giao_dien");
  const goc = document.documentElement;
  if (!nut || !icon) return;

  const da_luu = localStorage.getItem("theme_portfolio") || "sang";

  function ap_dung(che_do) {
    if (che_do === "toi") {
      goc.setAttribute("theme", "toi");
      icon.className = "fa-solid fa-sun";
    } else {
      goc.removeAttribute("theme");
      icon.className = "fa-solid fa-moon";
    }
    localStorage.setItem("theme_portfolio", che_do);
  }

  ap_dung(da_luu);
  nut.addEventListener("click", () => {
    ap_dung(goc.getAttribute("theme") === "toi" ? "sang" : "toi");
  });
}

function khoi_tao_menu() {
  const nut = document.getElementById("nut_menu_dt");
  const icon = document.getElementById("icon_menu_dt");
  const menu = document.getElementById("menu");
  if (!nut || !icon || !menu) return;

  function dat_mo(mo) {
    menu.classList.toggle("mo", mo);
    nut.setAttribute("aria-expanded", String(mo));
    icon.className = mo ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }

  nut.addEventListener("click", () => dat_mo(!menu.classList.contains("mo")));
  menu.querySelectorAll("a.nav_link").forEach((link) => {
    link.addEventListener("click", () => dat_mo(false));
  });
}

function khoi_tao_cuon_menu() {
  const links = Array.from(document.querySelectorAll(".menu_header a.nav_link"));
  const mucs = links
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);
  if (!mucs.length) return;

  let khoa = 0;

  function chon(id_chon) {
    mucs.forEach(({ id, link }) => {
      const dung = id === id_chon;
      link.classList.toggle("hoat_dong", dung);
      if (dung) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href")?.replace("#", "");
      if (id) {
        chon(id);
        khoa = Date.now() + 700;
      }
    });
  });

  const header = document.getElementById("Header");
  const lech = header ? header.offsetHeight + 24 : 98;

  const observer = new IntersectionObserver(
    (entries) => {
      if (Date.now() < khoa) return;
      const hien = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (hien.length) chon(hien[0].target.id);
    },
    { rootMargin: `-${lech}px 0px -55% 0px`, threshold: 0.05 }
  );

  mucs.forEach(({ el }) => observer.observe(el));

  window.addEventListener(
    "scroll",
    () => {
      if (Date.now() < khoa) return;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        chon(mucs[mucs.length - 1].id);
      }
    },
    { passive: true }
  );
}

function khoi_tao_loc() {
  const nut_loc = document.querySelectorAll(".nut_loc");
  const the_du_an = document.querySelectorAll("#luoi_du_an .the_du_an");

  nut_loc.forEach((nut) => {
    nut.addEventListener("click", () => {
      const nhom = nut.dataset.nhom;
      nut_loc.forEach((b) => b.classList.remove("hoat_dong"));
      nut.classList.add("hoat_dong");
      the_du_an.forEach((the) => {
        the.classList.toggle("an", nhom !== "all" && the.dataset.nhom !== nhom);
      });
    });
  });
}

function khoi_tao_modal() {
  const modal = document.getElementById("hop_thoai_du_an");
  const nut_dong = document.getElementById("nut_dong_hop_thoai");
  if (!modal || !nut_dong) return;

  let nut_cuoi = null;

  function mo(ma, nut) {
    const d = du_an_chi_tiet[ma];
    if (!d) return;
    nut_cuoi = nut || null;

    const anh = document.getElementById("anh_hop_thoai");
    anh.src = d.image;
    anh.alt = `Hình minh họa dự án ${d.title}`;

    document.getElementById("nhom_hop_thoai").textContent = d.category;
    document.getElementById("tieu_de_hop_thoai").textContent = d.title;
    document.getElementById("bai_toan_hop_thoai").textContent = d.problem;
    document.getElementById("dong_gop_hop_thoai").textContent = d.contribution;
    document.getElementById("kho_khan_hop_thoai").textContent = d.challenges;
    document.getElementById("bai_hoc_hop_thoai").textContent = d.lesson;
    document.getElementById("ma_nguon_hop_thoai").href = d.repo;

    const ds = document.getElementById("tinh_nang_hop_thoai");
    ds.innerHTML = "";
    d.features.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ds.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    nut_dong.focus();
  }

  function dong() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (nut_cuoi) {
      nut_cuoi.focus();
      nut_cuoi = null;
    }
  }

  document.querySelectorAll(".nut_mo_hop_thoai").forEach((nut) => {
    nut.addEventListener("click", () => mo(nut.dataset.maDuAn, nut));
  });

  nut_dong.addEventListener("click", dong);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) dong();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) dong();
  });
}

function khoi_tao_form() {
  const form = document.getElementById("bieu_mau_lien_he");
  if (!form) return;

  const mau_email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function loi(id_o, id_loi, msg) {
    const o = document.getElementById(id_o);
    const el = document.getElementById(id_loi);
    if (el) el.textContent = msg;
    if (o) o.classList.toggle("sai", Boolean(msg));
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let hop_le = true;
    const status = document.getElementById("trang_thai_form");
    status.textContent = "";
    status.className = "trang_thai_form";

    const ten = document.getElementById("o_ho_ten").value.trim();
    const email = document.getElementById("o_email").value.trim();
    const chu_de = document.getElementById("o_chu_de").value.trim();
    const noi_dung = document.getElementById("o_noi_dung").value.trim();

    if (!ten) {
      loi("o_ho_ten", "loi_ho_ten", "Vui lòng nhập họ tên.");
      hop_le = false;
    } else loi("o_ho_ten", "loi_ho_ten", "");

    if (!email) {
      loi("o_email", "loi_email", "Vui lòng nhập email.");
      hop_le = false;
    } else if (!mau_email.test(email)) {
      loi("o_email", "loi_email", "Email chưa đúng định dạng cơ bản.");
      hop_le = false;
    } else loi("o_email", "loi_email", "");

    if (chu_de.length < 5) {
      loi("o_chu_de", "loi_chu_de", "Chủ đề phải có ít nhất 5 ký tự.");
      hop_le = false;
    } else loi("o_chu_de", "loi_chu_de", "");

    if (noi_dung.length < 20) {
      loi("o_noi_dung", "loi_noi_dung", "Nội dung phải có ít nhất 20 ký tự.");
      hop_le = false;
    } else loi("o_noi_dung", "loi_noi_dung", "");

    if (hop_le) {
      status.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
      status.classList.add("ok");
      form.reset();
    }
  });
}

function khoi_tao_nut_noi() {
  const nut_len_dau = document.getElementById("nut_len_dau_trang");
  if (nut_len_dau) {
    nut_len_dau.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "auto" }));
  }

  const khung = document.getElementById("lien_he_noi");
  const nut_sdt = document.getElementById("nut_sdt_noi");
  const toast = document.getElementById("thong_bao_noi");
  if (!khung || !nut_sdt) return;

  const sdt = khung.dataset.sdt || "0900000000";
  let timer = null;

  function hien_toast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("hien");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("hien"), 2200);
  }

  nut_sdt.addEventListener("click", async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(sdt);
        hien_toast(`Đã sao chép SĐT: ${sdt}`);
      } else {
        hien_toast(`SĐT: ${sdt}`);
      }
    } catch {
      window.location.href = `tel:${sdt}`;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  khoi_tao_theme();
  khoi_tao_menu();
  khoi_tao_cuon_menu();
  khoi_tao_loc();
  khoi_tao_modal();
  khoi_tao_form();
  khoi_tao_nut_noi();
});
