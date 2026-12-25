const KEY_GIAO_DIEN = "khoi_dev_giao_dien";

const duLieuDuAn = {
  portfolio: {
    nhom: "Website",
    tieuDe: "Portfolio Website",
    anh: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    baiToan: "Cần một trang web cá nhân gọn gàng, tốc độ nhanh để giới thiệu bản thân, kỹ năng và các dự án học tập.",
    tinhNang: [
      "Thanh aside bên trái cố định, chuyển đổi được giữa chế độ đầy đủ và mini icon.",
      "Hỗ trợ Dark/Light Mode lưu lựa chọn bằng localStorage và hiển thị tốt trên cả máy tính lẫn điện thoại.",
      "Lọc dự án theo danh mục, xem chi tiết bằng hộp thoại và kiểm tra form liên hệ."
    ],
    dongGop: "Tự lên ý tưởng bố cục, viết HTML ngữ nghĩa, CSS thuần và xử lý tương tác bằng JavaScript.",
    khoKhan: "Tối ưu bố cục khi thu gọn sidebar và giữ cho các nút không bị rớt dòng trên màn hình laptop nhỏ.",
    baiHoc: "Hiểu rõ hơn cách tổ chức biến CSS, Flexbox/Grid và tối ưu trải nghiệm người dùng.",
    github: "https://github.com/khoihoangton"
  },
  "class-fund": {
    nhom: "Application",
    tieuDe: "Quản Lý Quỹ Lớp",
    anh: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    baiToan: "Theo dõi các khoản thu – chi của lớp thủ công dễ bị sót hoặc nhầm lẫn giữa các thành viên.",
    tinhNang: [
      "Thống kê danh sách thành viên đã đóng / chưa đóng quỹ theo đợt.",
      "Tổng hợp số dư minh bạch theo thời gian thực từ Google Sheets.",
      "Tự động soạn nội dung thông báo lịch họp định kỳ cho lớp."
    ],
    dongGop: "Xây dựng luồng nhập liệu, giao diện hiển thị và tự động hóa thông báo.",
    khoKhan: "Chuẩn hóa dữ liệu khi nhiều người cập nhật cùng lúc.",
    baiHoc: "Biết cách tách biệt dữ liệu và giao diện, kiểm tra đầu vào chặt chẽ.",
    github: "https://github.com/khoihoangton"
  },
  "smart-menu": {
    nhom: "UI Design",
    tieuDe: "Smart Menu Quán Ăn",
    anh: "https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&w=800&q=80",
    baiToan: "Thực đơn giấy khó cập nhật giá và không hỗ trợ ghi chú nhanh yêu cầu riêng của khách.",
    tinhNang: [
      "Giao diện ưu tiên di động (mobile-first) dễ thao tác bằng một tay.",
      "Phân nhóm món ăn rõ ràng, hiển thị giá và ghi chú món nhanh.",
      "Hỗ trợ xem trạng thái bàn ăn và giỏ món tạm tính."
    ],
    dongGop: "Thiết kế wireframe trên Figma và dựng prototype bằng HTML/CSS Grid.",
    khoKhan: "Cân đối khoảng trắng và kích thước nút bấm để không bị rối trên màn hình nhỏ.",
    baiHoc: "Nắm vững nguyên tắc tương phản, phân cấp thị giác và thiết kế cho cảm ứng.",
    github: "https://github.com/khoihoangton"
  }
};

const aside = document.getElementById("aside");
const lopPhu = document.getElementById("lop_phu");
const nutMenuDt = document.getElementById("nut_menu_dt");
const nutFull = document.getElementById("nut_full");
const nutMini = document.getElementById("nut_mini");
const nutDoiGiaoDien = document.getElementById("nut_doi_giao_dien");
const nutGiaoDienDt = document.getElementById("nut_giao_dien_dt");
const nutGiaoDienTren = document.getElementById("nut_giao_dien_tren");
const iconGiaoDien = document.getElementById("icon_giao_dien");
const nutLenDau = document.getElementById("nut_len_dau_trang");
const nutSdt = document.getElementById("nut_sdt_noi");
const thongBaoNoi = document.getElementById("thong_bao_noi");
const hopThoai = document.getElementById("hop_thoai_du_an");
const nutDong = document.getElementById("nut_dong_hop_thoai");
const form = document.getElementById("bieu_mau_lien_he");

const navTren = document.getElementById("nav_tren");
const chiBaoTren = navTren ? navTren.querySelector(".nav_chi_bao") : null;

function capNhatChiBao(target) {
  if (!navTren || !chiBaoTren || !target) return;
  chiBaoTren.style.width = `${target.offsetWidth}px`;
  chiBaoTren.style.transform = `translateX(${target.offsetLeft - 4}px)`;
}

function capNhatIconGiaoDien(laToi) {
  const cls = laToi ? "fa-solid fa-sun" : "fa-solid fa-moon";
  if (iconGiaoDien) iconGiaoDien.className = cls;
  const iconDt = nutGiaoDienDt?.querySelector("i");
  if (iconDt) iconDt.className = cls;
  const iconTren = nutGiaoDienTren?.querySelector("i");
  if (iconTren) iconTren.className = cls;
}

function khoiTaoGiaoDien() {
  const daLuuToi = localStorage.getItem(KEY_GIAO_DIEN) === "toi";
  document.body.classList.toggle("toi", daLuuToi);
  capNhatIconGiaoDien(daLuuToi);

  function doiGiaoDien() {
    const laToi = document.body.classList.toggle("toi");
    localStorage.setItem(KEY_GIAO_DIEN, laToi ? "toi" : "sang");
    capNhatIconGiaoDien(laToi);
  }

  nutDoiGiaoDien?.addEventListener("click", doiGiaoDien);
  nutGiaoDienDt?.addEventListener("click", doiGiaoDien);
  nutGiaoDienTren?.addEventListener("click", doiGiaoDien);
}

function dongDrawer() {
  aside?.classList.remove("mo");
  lopPhu?.classList.remove("mo");
}

function khoiTaoAside() {
  function datCheDoAside(laMini) {
    document.body.classList.toggle("mini", laMini);
    nutFull?.classList.toggle("active", !laMini);
    nutMini?.classList.toggle("active", laMini);
    setTimeout(() => {
      const activeTren = navTren?.querySelector("a.active") || navTren?.querySelector("a");
      capNhatChiBao(activeTren);
    }, 260);
  }

  nutFull?.addEventListener("click", () => datCheDoAside(false));
  nutMini?.addEventListener("click", () => datCheDoAside(true));

  nutMenuDt?.addEventListener("click", () => {
    const mo = aside.classList.toggle("mo");
    lopPhu.classList.toggle("mo", mo);
  });
  lopPhu?.addEventListener("click", dongDrawer);
}

function khoiTaoMenu() {
  const linksMenu = document.querySelectorAll(".nav a, .nav_tren a");
  const linksTren = navTren ? [...navTren.querySelectorAll("a")] : [];
  const cacSection = document.querySelectorAll("section[id]");

  function chonMenu(id) {
    linksMenu.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
    const activeTren = linksTren.find((a) => a.getAttribute("href") === "#" + id);
    capNhatChiBao(activeTren || linksTren[0]);
  }

  linksMenu.forEach((a) => {
    a.addEventListener("click", () => {
      chonMenu(a.getAttribute("href").slice(1));
      if (window.innerWidth <= 900) dongDrawer();
    });
  });

  window.addEventListener("resize", () => {
    const activeTren = navTren?.querySelector("a.active") || linksTren[0];
    capNhatChiBao(activeTren);
  });

  const theoDoi = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) chonMenu(entry.target.id);
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  cacSection.forEach((sec) => theoDoi.observe(sec));

  capNhatChiBao(navTren?.querySelector("a.active") || linksTren[0]);
}

function khoiTaoLocDuAn() {
  const cacNutLoc = document.querySelectorAll(".dau_du_an button");
  const cacCard = document.querySelectorAll(".project");

  cacNutLoc.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nhom = btn.dataset.nhom;
      cacNutLoc.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      cacCard.forEach((card) => {
        card.hidden = nhom !== "all" && card.dataset.nhom !== nhom;
      });
    });
  });
}

function dongHopThoai() {
  hopThoai.hidden = true;
}

function moHopThoai(ma) {
  const d = duLieuDuAn[ma];
  if (!d) return;

  document.getElementById("anh_hop_thoai").src = d.anh;
  document.getElementById("anh_hop_thoai").alt = d.tieuDe;
  document.getElementById("nhom_hop_thoai").textContent = d.nhom;
  document.getElementById("tieu_de_hop_thoai").textContent = d.tieuDe;
  document.getElementById("bai_toan_hop_thoai").textContent = d.baiToan;
  document.getElementById("tinh_nang_hop_thoai").innerHTML = d.tinhNang.map((t) => `<li>${t}</li>`).join("");
  document.getElementById("dong_gop_hop_thoai").textContent = d.dongGop;
  document.getElementById("kho_khan_hop_thoai").textContent = d.khoKhan;
  document.getElementById("bai_hoc_hop_thoai").textContent = d.baiHoc;
  document.getElementById("ma_nguon_hop_thoai").href = d.github;
  hopThoai.hidden = false;
}

function khoiTaoHopThoai() {
  document.querySelectorAll("[data-ma]").forEach((btn) => {
    btn.addEventListener("click", () => moHopThoai(btn.dataset.ma));
  });

  nutDong?.addEventListener("click", dongHopThoai);
  hopThoai?.addEventListener("click", (e) => {
    if (e.target === hopThoai) dongHopThoai();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !hopThoai.hidden) {
      dongHopThoai();
    }
  });
}

function kiemTraEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function khoiTaoForm() {
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const hoTen = form.ho_ten.value.trim();
    const email = form.email.value.trim();
    const chuDe = form.chu_de.value.trim();
    const noiDung = form.noi_dung.value.trim();

    const loiHoTen = hoTen ? "" : "Vui lòng nhập họ tên.";
    const loiEmail = kiemTraEmail(email) ? "" : "Email chưa đúng định dạng.";
    const loiChuDe = chuDe.length >= 5 ? "" : "Chủ đề cần ít nhất 5 ký tự.";
    const loiNoiDung = noiDung.length >= 20 ? "" : "Nội dung cần ít nhất 20 ký tự.";

    document.getElementById("loi_ho_ten").textContent = loiHoTen;
    document.getElementById("loi_email").textContent = loiEmail;
    document.getElementById("loi_chu_de").textContent = loiChuDe;
    document.getElementById("loi_noi_dung").textContent = loiNoiDung;

    const trangThai = document.getElementById("trang_thai_form");
    if (!loiHoTen && !loiEmail && !loiChuDe && !loiNoiDung) {
      trangThai.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
      form.reset();
    } else {
      trangThai.textContent = "";
    }
  });
}

function khoiTaoTienIch() {
  nutLenDau?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  let timerTb;
  nutSdt?.addEventListener("click", () => {
    const sdt = nutSdt.closest(".mang_xh").dataset.sdt;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(sdt).catch(() => {});
    } else {
      const oTam = document.createElement("textarea");
      oTam.value = sdt;
      document.body.appendChild(oTam);
      oTam.select();
      document.execCommand("copy");
      document.body.removeChild(oTam);
    }
    thongBaoNoi.textContent = "Đã chép: " + sdt;
    clearTimeout(timerTb);
    timerTb = setTimeout(() => (thongBaoNoi.textContent = ""), 2500);
  });
}

khoiTaoGiaoDien();
khoiTaoAside();
khoiTaoMenu();
khoiTaoLocDuAn();
khoiTaoHopThoai();
khoiTaoForm();
khoiTaoTienIch();
