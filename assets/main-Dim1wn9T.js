(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function r(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(t){if(t.ep)return;t.ep=!0;const a=r(t);fetch(t.href,a)}})();const p=`<div class="top-contact-bar">
  <div class="top-contact-inner">
    <div class="top-contact-primary">
      <p class="top-contact-address">
        <span class="contact-icon" aria-hidden="true">📍</span>
        <span><strong>Địa chỉ:</strong> Hành Thuận, Nghĩa Hành, Quảng Ngãi</span>
      </p>
    </div>
    <a class="hotline-pill top-hotline-pill" href="tel:0974309025">Phòng Kỹ Thuật 0974 309 025</a>
  </div>
</div>

<header class="topbar">
  <a class="brand brand-link" href="/" aria-label="Về trang chủ Dịch vụ Băng Tải Quảng Ngãi">
    <img class="brand-mark" src="/logo.png" alt="Logo Dịch vụ Băng Tải Quảng Ngãi" />
    <div class="brand-meta">
      <h1>Dịch vụ Băng Tải Quảng Ngãi</h1>
      <p class="brand-kicker">Bền từ mối dán – mạnh cả dây chuyền</p>
    </div>
  </a>

  <nav class="main-nav" data-nav>
    <a href="/" data-page-link="home">Trang chủ</a>
    <a href="/pages/gioi-thieu.html" data-page-link="about">Giới thiệu</a>
    <div class="nav-dropdown">
      <a href="/pages/san-pham.html" class="nav-dropdown__toggle" data-page-link="products">Sản phẩm</a>
      <div class="nav-dropdown__menu">
        <a href="/pages/bang-tai-cao-su.html">Băng Tải Cao su</a>
        <a href="/pages/sua-chua-cuu-ho-bang-tai.html">Sửa chữa - cứu hộ băng tải</a>
        <a href="/pages/keo-dan-bang-tai.html">Keo dán băng tải</a>
      </div>
    </div>
    <a href="/pages/dich-vu.html" data-page-link="services">Dịch vụ</a>
    <a href="/pages/blog.html" data-page-link="blog">Tin tức</a>
    <a href="/pages/lien-he.html" data-page-link="contact">Liên hệ</a>
  </nav>

  <div class="header-actions">
    <button class="menu-toggle" type="button" data-menu-toggle aria-label="Bật tắt điều hướng">Menu</button>
  </div>
</header>
`,h=`<footer class="site-footer reveal-up">
  <div class="footer-company">
    <p class="section-kicker">Thông tin liên hệ</p>
    <h3>Dịch vụ Băng Tải Quảng Ngãi</h3>
    <p class="footer-slogan">Bền từ mối dán – mạnh cả dây chuyền</p>
    <ul class="company-info-list">
      <li><strong>Website:</strong> <a href="https://dichvubangtaiquangngai.com" target="_blank" rel="noreferrer">dichvubangtaiquangngai.com</a></li>
      <li><strong>Phòng Kỹ Thuật:</strong> <a href="tel:0974309025">0974.309.025</a></li>
      <li><strong>Phòng K.Doanh:</strong> <a href="tel:0337429887">0337.429.887</a></li>
      <li><strong>Email:</strong> <a href="mailto:xuanthanh58510@gmail.com">xuanthanh58510@gmail.com</a></li>
      <li><strong>Địa chỉ:</strong> Hành Thuận, Nghĩa Hành, Quảng Ngãi</li>
      <li>
        <strong>Google Maps:</strong>
        <a
          href="https://www.google.com/maps/place/Hi%E1%BB%87u+gi%C3%A0y+Xu%C3%A2n+Di%E1%BB%87u/@15.0806685,108.7800232,67m/data=!3m1!1e3!4m14!1m7!3m6!1s0x3169ad00531d83b7:0xde8950127f180b95!2zSGnhu4d1IGdpw6B5IFh1w6JuIERp4buHdQ!8m2!3d15.0806935!4d108.7803987!16s%2Fg%2F11w7m2k93f!3m5!1s0x3169ad00531d83b7:0xde8950127f180b95!8m2!3d15.0806935!4d108.7803987!16s%2Fg%2F11w7m2k93f?entry=ttu&g_ep=EgoyMDI2MDQxNS4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noreferrer"
        >
          Xem vị trí trên bản đồ
        </a>
      </li>
    </ul>
  </div>

  <div class="footer-map-card">
    <p class="section-kicker">Vị trí cửa hàng</p>
    <div class="map-frame-wrap">
      <iframe
        title="Bản đồ Dịch vụ Băng Tải Quảng Ngãi"
        src="https://www.google.com/maps?q=15.0806935,108.7803987&z=17&output=embed"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  </div>
</footer>

<div class="support-left" data-support-widget>
  <div class="support-left__dock">
    <button class="support-left__trigger" type="button" data-support-toggle aria-expanded="false" aria-controls="support-widget-panel">
      <img src="/assets/images/lienhevoichungtoi.png" alt="Liên hệ với chúng tôi" />
    </button>

    <div class="support-action-box" aria-label="Messenger">
      <a class="support-fab support-fab--messenger" href="https://www.facebook.com/jacky.tran.777701" target="_blank" rel="noreferrer" aria-label="Liên hệ qua Messenger">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.15 2 11.27c0 2.92 1.46 5.52 3.75 7.22V22l3.19-1.75c.97.27 1.99.42 3.06.42 5.52 0 10-4.15 10-9.27S17.52 2 12 2Zm1.02 12.38-2.54-2.71-4.9 2.71 5.39-5.72 2.61 2.71 4.82-2.71-5.38 5.72Z" fill="currentColor"/>
        </svg>
      </a>
    </div>
    <div class="support-action-box" aria-label="Zalo">
      <a class="support-fab support-fab--zalo" href="https://zalo.me/0974309025" target="_blank" rel="noreferrer" aria-label="Liên hệ qua Zalo">
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <rect x="5" y="9" width="54" height="46" rx="16" fill="#ffffff"/>
          <path d="M23 55 27.8 49.8h18.7c6.8 0 12.5-5.2 12.5-11.9V23.8C59 17.2 53.3 12 46.5 12h-29C10.7 12 5 17.2 5 23.8v14.1c0 6.3 5 11.2 11.2 11.8L23 55Z" fill="#ffffff"/>
          <text x="32" y="38" text-anchor="middle" font-size="17" font-weight="700" font-family="Arial, Helvetica, sans-serif" fill="#1677ff">Zalo</text>
        </svg>
      </a>
    </div>
    <div class="support-action-box" aria-label="Điện thoại">
      <a class="support-fab support-fab--phone" href="tel:0974309025" aria-label="Gọi điện ngay">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.2 11.2 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C11.3 21 3 12.7 3 2.5a1 1 0 0 1 1-1H7.5a1 1 0 0 1 1 1 11.2 11.2 0 0 0 .56 3.5 1 1 0 0 1-.24 1.02l-2.2 2.27Z" fill="currentColor"/>
        </svg>
      </a>
    </div>
    <div class="support-action-box" aria-label="Lên đầu trang">
      <button class="support-fab support-fab--top" type="button" data-back-to-top aria-label="Lên đầu trang">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5.5 5.5 12l1.41 1.41L11 9.33V20h2V9.33l4.09 4.08L18.5 12 12 5.5Z" fill="currentColor"/>
        </svg>
      </button>
    </div>
  </div>

  <div class="content-support-left" id="support-widget-panel" data-support-content hidden>
    <div class="support-left__panel">
      <div class="support-left__contacts">
        <article class="support-card">
          <h4>Phòng Kỹ Thuật</h4>
          <a href="tel:0974309025" class="support-card__phone">Phone: 0974.309.025</a>
        </article>

        <article class="support-card">
          <h4>Phòng K.Doanh</h4>
          <a href="tel:0337429887" class="support-card__phone">Phone: 0337.429.887</a>
        </article>

        <article class="support-card support-card--wide">
          <h4>Email</h4>
          <a href="mailto:xuanthanh58510@gmail.com" class="support-card__phone">xuanthanh58510@gmail.com</a>
        </article>
      </div>
    </div>
  </div>
</div>
`;function g(){document.querySelectorAll('[data-component="header"]').forEach(n=>{n.innerHTML=p}),document.querySelectorAll('[data-component="footer"]').forEach(n=>{n.innerHTML=h})}function f(){const n=document.querySelector("[data-menu-toggle]"),e=document.querySelector("[data-nav]");n&&e&&n.addEventListener("click",()=>{e.classList.toggle("is-open")})}function m(){const n=document.querySelector("[data-support-widget]"),e=document.querySelector("[data-support-toggle]"),r=document.querySelector("[data-support-content]");if(!n||!e||!r)return;const i=o=>{e.setAttribute("aria-expanded",String(o)),r.hidden=!o,n.classList.toggle("is-open",o),r.classList.toggle("is-open",o)};i(!1);const t=()=>i(!0),a=()=>i(!1);e.addEventListener("mouseenter",t),e.addEventListener("focus",t),r.addEventListener("focusin",t),n.addEventListener("mouseleave",()=>{a()}),document.addEventListener("pointermove",o=>{n.classList.contains("is-open")&&(n.contains(o.target)||a())}),document.addEventListener("click",o=>{n.classList.contains("is-open")&&(n.contains(o.target)||a())}),document.addEventListener("keydown",o=>{o.key==="Escape"&&a()})}function v(){const n=document.querySelector("[data-back-to-top]");n&&n.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"})})}function b(){const n=document.body.dataset.page;if(!n)return;const e=document.querySelector(`[data-page-link="${n}"]`);e&&e.classList.add("is-active")}function y(n){return n?n.includes("/ajax/")?n:n.replace("https://formsubmit.co/","https://formsubmit.co/ajax/"):""}function s(n,e,r){n&&(n.hidden=r!=="success"),e&&(e.hidden=r!=="error")}function w(){const n=document.querySelectorAll("[data-contact-form]");n.length&&n.forEach(e=>{var o,c;const r=(o=e.parentElement)==null?void 0:o.querySelector("[data-form-success]"),i=(c=e.parentElement)==null?void 0:c.querySelector("[data-form-error]"),t=e.querySelector("[data-submit-button]"),a=y(e.action);e.addEventListener("submit",async u=>{u.preventDefault(),s(r,i,"idle"),t&&(t.disabled=!0,t.textContent="Đang gửi...");try{const l=new FormData(e),d=await fetch(a,{method:"POST",body:l,headers:{Accept:"application/json"}});if(!d.ok)throw new Error("Submit failed");await d.json(),e.reset(),s(r,i,"success"),r==null||r.scrollIntoView({behavior:"smooth",block:"nearest"})}catch{s(r,i,"error"),i==null||i.scrollIntoView({behavior:"smooth",block:"nearest"})}finally{t&&(t.disabled=!1,t.textContent="Gửi liên hệ")}})})}g();f();m();v();b();w();
