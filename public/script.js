/**
 * ============================================================================
 * CẤU HÌNH NHANH — CÔ LOAN DẠY TOÁN (Cô Dương Thị Ánh Loan — THPT Bình Thủy, TP. Cần Thơ)
 * ============================================================================
 * HƯỚNG DẪN CẬP NHẬT TRƯỚC KHI CHẠY QUẢNG CÁO:
 *  1. Thay số Hotline / Zalo thật của Cô Loan vào 3 dòng hotlineDisplay, hotlineRaw, zaloPhone.
 *  2. Khi có video giảng mẫu trên YouTube Shorts/YouTube, dán URL dạng:
 *     "https://www.youtube.com/embed/<VIDEO_ID>?autoplay=1&rel=0" vào demoVideoEmbedUrl.
 *  3. Nếu muốn tự động lưu đơn đăng ký về Google Sheets, dán Web App URL vào googleSheetWebhookUrl.
 */
const SITE_CONFIG = {
  brandName: "CÔ LOAN DẠY TOÁN",
  hotlineDisplay: "0900.000.000",
  hotlineRaw: "0900000000",
  zaloPhone: "0900000000",

  // Dán link YouTube Embed khi Cô Loan có video giảng mẫu (VD: "https://www.youtube.com/embed/<VIDEO_ID>?autoplay=1&rel=0")
  // Khi để trống "", bấm vào khung Demo 9:16 sẽ mở hộp thoại xem trước phương pháp 4 bước HIỂU - LÀM - RÈN - TIẾN BỘ.
  demoVideoEmbedUrl: "",

  // Dán URL Google Apps Script Web App để tự động lưu đơn về Google Sheets
  // Để trống "" sẽ hoạt động ở chế độ lưu tạm LocalStorage + hiện thông báo thành công
  googleSheetWebhookUrl: "",

  // Thời gian đếm ngược giữ suất ưu đãi đăng ký sớm (tính theo giờ)
  countdownHours: 6,
};

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initCurriculumTabs();
  initPricingSelectButtons();
  initFaqAccordion();
  initCountdownTimer();
  initVideoModal();
  initLeadForms();
});

/* 1. Đồng bộ Hotline & Zalo toàn trang từ SITE_CONFIG */
function applySiteConfig() {
  document.querySelectorAll("[data-hotline-text]").forEach((el) => {
    el.textContent = SITE_CONFIG.hotlineDisplay;
  });
  document.querySelectorAll("[data-hotline-link]").forEach((el) => {
    el.setAttribute("href", `tel:${SITE_CONFIG.hotlineRaw}`);
  });
  document.querySelectorAll("[data-zalo-link]").forEach((el) => {
    el.setAttribute("href", `https://zalo.me/${SITE_CONFIG.zaloPhone}`);
  });
}

/* 2. Chuyển tab chương trình học (Quà tặng 0đ + Toán 10, 11, 12 + Chuyên đề Casio) */
function initCurriculumTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".curriculum-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      buttons.forEach((b) => b.classList.remove("is-active"));
      panels.forEach((p) => p.classList.remove("is-active"));

      btn.classList.add("is-active");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("is-active");
    });
  });
}

/* 3. Bấm chọn gói từ Bảng giá / Mục lục -> Tự điền sẵn vào Form & cuộn mượt */
function initPricingSelectButtons() {
  const courseSelects = document.querySelectorAll('select[name="course"]');

  document.querySelectorAll("[data-select-course]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const courseValue = btn.dataset.selectCourse;
      courseSelects.forEach((select) => {
        for (const opt of select.options) {
          if (opt.value === courseValue) {
            select.value = courseValue;
            break;
          }
        }
      });

      const videoModal = document.getElementById("videoModal");
      videoModal?.classList.remove("is-open");

      const targetFormSection = document.getElementById("dang-ky");
      if (targetFormSection) {
        e.preventDefault();
        targetFormSection.scrollIntoView({ behavior: "smooth", block: "start" });
        const nameInput = targetFormSection.querySelector('input[name="name"]');
        setTimeout(() => nameInput && nameInput.focus(), 550);
      }
    });
  });
}

/* 4. FAQ Accordion mượt, không bao giờ đè lên nút bên dưới */
function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* 5. Đồng hồ đếm ngược ưu đãi */
function initCountdownTimer() {
  const STORAGE_KEY = "co_loan_day_toan_promo_deadline_v1";
  let deadline = Number(localStorage.getItem(STORAGE_KEY));
  const now = Date.now();

  if (!deadline || deadline < now) {
    deadline = now + SITE_CONFIG.countdownHours * 3600 * 1000 + 24 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, String(deadline));
  }

  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-minutes");
  const sEl = document.getElementById("cd-seconds");
  if (!hEl || !mEl || !sEl) return;

  const tick = () => {
    const diff = Math.max(0, deadline - Date.now());
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    hEl.textContent = String(hours).padStart(2, "0");
    mEl.textContent = String(mins).padStart(2, "0");
    sEl.textContent = String(secs).padStart(2, "0");
  };

  tick();
  setInterval(tick, 1000);
}

/* 6. Phát Video YouTube Shorts 9:16 (nếu đã gắn link) hoặc mở Demo Preview tương tác */
function initVideoModal() {
  const frame = document.getElementById("shortsDemoFrame");
  const modal = document.getElementById("videoModal");
  const modalContent = document.getElementById("videoModalContent");
  const closeBtn = modal?.querySelector(".modal__close");

  if (!frame) return;

  const closeModal = () => {
    modal?.classList.remove("is-open");
    if (modalContent) modalContent.innerHTML = "";
  };

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  const openDemo = () => {
    if (SITE_CONFIG.demoVideoEmbedUrl) {
      if (frame.classList.contains("is-playing")) return;
      frame.classList.add("is-playing");
      frame.innerHTML = `<iframe src="${SITE_CONFIG.demoVideoEmbedUrl}" title="Video bài giảng mẫu — Cô Loan Dạy Toán" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
      return;
    }

    if (!modal || !modalContent) return;
    modalContent.innerHTML = `
      <div class="demo-preview-box">
        <span class="eyebrow" style="margin-bottom:10px;">Phương pháp giảng dạy 4 bước</span>
        <h3 style="font-size:1.3rem;font-weight:800;color:#122b54;margin-bottom:8px;">
          Lộ trình học Toán THPT: HIỂU → LÀM → RÈN → TIẾN BỘ
        </h3>
        <p style="font-size:0.9rem;color:#4d605d;margin-bottom:16px;">
          Mỗi chuyên đề Toán 10, 11, 12 của <strong>Cô Dương Thị Ánh Loan</strong> (THPT Bình Thủy, TP. Cần Thơ) được thiết kế theo 4 chặng rõ ràng:
        </p>
        <div class="demo-preview-steps">
          <div class="demo-step"><strong>Bước 1 — HIỂU (Nắm bản chất):</strong> Giải thích tường tận kiến thức cốt lõi bằng slide trực quan để học sinh hiểu vì sao một phương pháp đúng.</div>
          <div class="demo-step"><strong>Bước 2 — LÀM (Thực hành có hướng dẫn):</strong> Phân tích dạng bài từng bước, kết hợp giải tự luận và kỹ năng bấm máy Casio đúng lúc.</div>
          <div class="demo-step"><strong>Bước 3 — RÈN (Từ cơ bản đến vận dụng):</strong> Luyện hệ thống câu hỏi Trắc nghiệm, Đúng/Sai, Trả lời ngắn và Toán thực tế theo CTGDPT 2018.</div>
          <div class="demo-step"><strong>Bước 4 — TIẾN BỘ (Tự kiểm tra &amp; sửa lỗi):</strong> Thực hành đề kiểm tra trực tuyến trên Azota, nhận diện lỗ hổng và cải thiện đều đặn từng tuần.</div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;">
          <a href="https://zalo.me/${SITE_CONFIG.zaloPhone}" target="_blank" rel="noopener" class="btn btn--teal">Nhắn Zalo nhận bài mẫu ↗</a>
          <button type="button" class="btn btn--primary" id="demoJumpRegisterBtn">Nhận Sổ Tay PDF Miễn Phí (0đ)</button>
        </div>
      </div>
    `;
    modal.classList.add("is-open");

    const jumpBtn = document.getElementById("demoJumpRegisterBtn");
    jumpBtn?.addEventListener("click", () => {
      closeModal();
      document.getElementById("dang-ky")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  frame.addEventListener("click", openDemo);
  frame.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDemo();
    }
  });
}

/* 7. Xử lý gửi 2 Form đăng ký (Validate SĐT VN + tự lưu UTM Ads + Gửi Google Sheets) */
function getUtmParams() {
  const qs = new URLSearchParams(window.location.search);
  return {
    utm_source: qs.get("utm_source") || "",
    utm_medium: qs.get("utm_medium") || "",
    utm_campaign: qs.get("utm_campaign") || "",
    utm_id: qs.get("utm_id") || "",
    fbclid: qs.get("fbclid") ? "yes" : "",
  };
}

function initLeadForms() {
  const forms = document.querySelectorAll(".js-lead-form");
  const successModal = document.getElementById("successModal");
  const summaryEl = document.getElementById("successSummary");
  const closeBtn = successModal?.querySelector(".modal__close");
  const doneBtn = document.getElementById("closeSuccessBtn");

  const closeSuccess = () => successModal?.classList.remove("is-open");
  closeBtn?.addEventListener("click", closeSuccess);
  doneBtn?.addEventListener("click", closeSuccess);
  successModal?.addEventListener("click", (e) => {
    if (e.target === successModal) closeSuccess();
  });

  const utm = getUtmParams();

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        phone: String(formData.get("phone") || "").replace(/\s+/g, ""),
        course: String(formData.get("course") || ""),
        note: String(formData.get("note") || "").trim(),
        sourceForm: form.id,
        submittedAt: new Date().toLocaleString("vi-VN"),
        ...utm,
      };

      if (!payload.name) {
        alert("Vui lòng nhập họ và tên học sinh hoặc phụ huynh để cô tiện liên hệ nhé!");
        form.querySelector('input[name="name"]')?.focus();
        return;
      }

      if (!/^(0|\+84)\d{8,10}$/.test(payload.phone)) {
        alert("Vui lòng nhập đúng số điện thoại (ví dụ: 0912345678) để cô gửi Sổ tay Công thức Toán PDF qua Zalo nhé!");
        form.querySelector('input[name="phone"]')?.focus();
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Đang gửi đăng ký...";

      try {
        if (SITE_CONFIG.googleSheetWebhookUrl) {
          await fetch(SITE_CONFIG.googleSheetWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } else {
          const saved = JSON.parse(localStorage.getItem("co_loan_day_toan_demo_leads") || "[]");
          saved.push(payload);
          localStorage.setItem("co_loan_day_toan_demo_leads", JSON.stringify(saved));
        }

        if (summaryEl) {
          summaryEl.innerHTML = `
            Cảm ơn <strong>${escapeHtml(payload.name)}</strong>!<br/>
            Cô Loan sẽ nhắn Zalo số <strong>${escapeHtml(payload.phone)}</strong> để gửi tặng <strong>Sổ tay Công thức Toán 10–11–12 (PDF)</strong> và thông tin chi tiết về <strong>${escapeHtml(payload.course)}</strong>.
          `;
        }
        form.reset();
        successModal?.classList.add("is-open");
      } catch (err) {
        alert("Có lỗi kết nối, bạn vui lòng bấm nút Nhắn Zalo hoặc Gọi Hotline nhé!");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  });
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
