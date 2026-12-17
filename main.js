/* =========================================================
   Aronno Travels – main script
   No backend: data lives here, submissions go to localStorage,
   and the email verification code is simulated in the browser.
   ========================================================= */
(() => {
  "use strict";

  const img = (id, w = 700) =>
    `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

  /* ---------------- DATA ---------------- */
  const locations = [
    { name: "Ha Long Bay, Vietnam", places: 12, img: "1528127269322-539801943592" },
    { name: "Santorini, Greece", places: 10, img: "1570077188670-e3a8d69ac5ff" },
    { name: "Rio de Janeiro, Brazil", places: 8, img: "1483729558449-99ef09a8c325" },
    { name: "Maldives", places: 15, img: "1514282401047-d79a71a590e8" },
    { name: "Swiss Alps", places: 9, img: "1506905925346-21bda4d32df4" },
    { name: "Venice, Italy", places: 11, img: "1523906834658-6e24ef2386f9" },
    { name: "Bali, Indonesia", places: 14, img: "1537996194471-e657df975ab4" },
    { name: "Paris, France", places: 18, img: "1502602898657-3e91760cbb34" },
  ];

  const tours = [
    { name: "Eiffel Tower & Montmartre Walk", region: "europe", days: 3, rating: 4.8, reviews: 30, price: 550, img: "1502602898657-3e91760cbb34" },
    { name: "Tokyo Temples & Neon Nights", region: "asia", days: 5, rating: 4.9, reviews: 45, price: 213, img: "1540959733332-eab4deabeeaf" },
    { name: "Christ the Redeemer & Rio Beaches", region: "america", days: 4, rating: 4.7, reviews: 27, price: 364, img: "1483729558449-99ef09a8c325" },
    { name: "Pyramids of Giza Discovery", region: "africa", days: 4, rating: 4.6, reviews: 12, price: 567, img: "1539650116574-8efeb43e2750" },
    { name: "London Bridge & Royal City", region: "europe", days: 3, rating: 4.5, reviews: 36, price: 254, img: "1513635269975-59663e0ac1ad" },
    { name: "Dubai Desert & Skyline", region: "africa", days: 5, rating: 4.8, reviews: 19, price: 456, img: "1512453979798-5ea266f8880c" },
    { name: "Taj Mahal Sunrise Tour", region: "asia", days: 2, rating: 4.9, reviews: 52, price: 189, img: "1524492412937-b28074a5d7da" },
    { name: "Rome Colosseum & Vatican", region: "europe", days: 4, rating: 4.7, reviews: 41, price: 499, img: "1552832230-c0197dd311b5" },
    { name: "Bali Rice Terraces Retreat", region: "asia", days: 6, rating: 4.9, reviews: 64, price: 399, img: "1537996194471-e657df975ab4" },
  ];

  const insta = [
    "1507525428034-b723cf961d3e", "1476514525535-07fb3b4ae5f1", "1513635269975-59663e0ac1ad",
    "1570077188670-e3a8d69ac5ff", "1537996194471-e657df975ab4", "1501785888041-af3ef285b470",
  ];

  /* ---------------- HELPERS ---------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  function toast(message, type = "dark", delay = 5000) {
    const colors = { dark: "text-bg-dark", success: "text-bg-success", danger: "text-bg-danger", brand: "text-bg-warning" };
    const el = document.createElement("div");
    el.className = `toast align-items-center ${colors[type] || colors.dark}`;
    el.setAttribute("role", "alert");
    el.setAttribute("aria-live", "assertive");
    el.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    $("#toastBox").appendChild(el);
    const t = new bootstrap.Toast(el, { delay });
    el.addEventListener("hidden.bs.toast", () => el.remove());
    t.show();
  }

  function store(key, value) {
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      list.push(value);
      localStorage.setItem(key, JSON.stringify(list));
      return list;
    } catch { return []; }
  }
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
  }

  /* ---------------- RENDER: locations ---------------- */
  const locTrack = $("#locTrack");
  locTrack.innerHTML = locations.map(l => `
    <div class="loc-card" tabindex="0">
      <img src="${img(l.img, 600)}" alt="${l.name}" loading="lazy">
      <div class="loc-info">
        <div><h6>${l.name}</h6><small>${l.places} Visited Places</small></div>
        <a href="#booking" data-dest="${l.name}" aria-label="Book ${l.name}"><i class="bi bi-arrow-up-right"></i></a>
      </div>
    </div>`).join("");

  const scrollStep = () => ($(".loc-card", locTrack)?.offsetWidth || 280) + 22;
  $("#locNext").addEventListener("click", () => locTrack.scrollBy({ left: scrollStep() }));
  $("#locPrev").addEventListener("click", () => locTrack.scrollBy({ left: -scrollStep() }));

  /* ---------------- RENDER: tours ---------------- */
  const tourGrid = $("#tourGrid");
  tourGrid.innerHTML = tours.map(t => `
    <div class="col-md-6 col-lg-4 tour-col" data-region="${t.region}">
      <div class="tour-card">
        <div class="tour-img">
          <img src="${img(t.img)}" alt="${t.name}" loading="lazy">
          <span class="days"><i class="bi bi-clock"></i> ${t.days} Days</span>
          <button class="fav" type="button" aria-label="Save ${t.name}"><i class="bi bi-heart"></i></button>
        </div>
        <div class="tour-body">
          <div class="rating"><i class="bi bi-star-fill"></i> ${t.rating} Overall Reviews (${t.reviews} Reviews)</div>
          <h5>${t.name}</h5>
          <div class="tour-foot">
            <div class="price">$${t.price}<small>/Person</small></div>
            <button class="btn-book" type="button" data-dest="${t.name}">Book Now</button>
          </div>
        </div>
      </div>
    </div>`).join("");

  // filter
  $("#tourFilter").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    $$("#tourFilter button").forEach(b => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    $$(".tour-col").forEach(c => c.classList.toggle("hide", f !== "all" && c.dataset.region !== f));
  });

  // favourite toggle
  tourGrid.addEventListener("click", e => {
    const fav = e.target.closest(".fav");
    if (fav) {
      fav.classList.toggle("on");
      toast(fav.classList.contains("on") ? "Added to your wishlist ❤️" : "Removed from wishlist", "dark", 2000);
    }
  });

  /* ---------------- Destination select + "Book" buttons ---------------- */
  const destSelect = $("#destination");
  const allDest = [...new Set([...tours.map(t => t.name), ...locations.map(l => l.name)])];
  destSelect.insertAdjacentHTML("beforeend", allDest.map(d => `<option>${d}</option>`).join(""));

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-dest]");
    if (!b) return;
    e.preventDefault();
    destSelect.value = b.dataset.dest;
    $("#booking").scrollIntoView({ behavior: "smooth" });
    toast(`<b>${b.dataset.dest}</b> selected. Verify your email to continue booking.`, "dark", 3500);
    setTimeout(() => (verified ? destSelect : $("#email")).focus({ preventScroll: true }), 700);
  });

  /* ---------------- RENDER: instagram ---------------- */
  $("#instaGrid").innerHTML = insta.map(id => `<a href="#" aria-label="Instagram post"><img src="${img(id, 200)}" alt="" loading="lazy"></a>`).join("");
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- Navbar / scroll effects ---------------- */
  const nav = $("#mainNav");
  const toTop = $("#toTop");
  const sections = $$("section[id], header[id]");
  const navLinks = $$(".navbar .nav-link");

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 600);
    let current = "home";
    sections.forEach(s => { if (y >= s.offsetTop - 120) current = s.id; });
    navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === `#${current}`));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // close mobile menu after clicking a link
  $$("#navMenu a").forEach(a => a.addEventListener("click", () => {
    const menu = $("#navMenu");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  // reveal on scroll + counters
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("visible");
      $$(".counter", en.target).forEach(runCounter);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach(el => io.observe(el));

  function runCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = 1;
    const target = +el.dataset.target;
    const start = performance.now();
    const dur = 1500;
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // hero emoji feedback
  $("#emojiRow").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("#emojiRow button").forEach(x => x.classList.toggle("active", x === b));
    toast(`Thanks for your feedback ${b.textContent}`, "dark", 2000);
  });

  /* =========================================================
     EMAIL VALIDATION
     ========================================================= */
  const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
  const DISPOSABLE = ["mailinator.com", "10minutemail.com", "tempmail.com", "guerrillamail.com", "yopmail.com", "trashmail.com", "temp-mail.org", "fakeinbox.com", "sharklasers.com", "getnada.com"];
  const COMMON = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "live.com", "aol.com", "protonmail.com", "ymail.com"];

  // Levenshtein distance for "did you mean" suggestions
  function distance(a, b) {
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return dp[a.length][b.length];
  }

  /** returns { ok, error, suggestion } */
  function checkEmail(raw) {
    const email = raw.trim().toLowerCase();
    if (!email) return { ok: false, error: "Email address is required." };
    if (email.length > 254) return { ok: false, error: "Email address is too long." };
    if (!EMAIL_RE.test(email) || email.includes("..")) return { ok: false, error: "Please enter a valid email, like name@example.com." };
    const domain = email.split("@")[1];
    if (DISPOSABLE.includes(domain)) return { ok: false, error: "Disposable email addresses are not allowed." };
    let suggestion = null;
    if (!COMMON.includes(domain)) {
      const best = COMMON.map(d => [d, distance(domain, d)]).sort((a, b) => a[1] - b[1])[0];
      if (best[1] > 0 && best[1] <= 2) suggestion = email.split("@")[0] + "@" + best[0];
    }
    return { ok: true, email, suggestion };
  }

  /* =========================================================
     BOOKING FORM – email verification (simulated OTP)
     ========================================================= */
  const form = $("#bookingForm");
  const emailInput = $("#email");
  const emailFeedback = $("#emailFeedback");
  const emailHint = $("#emailHint");
  const sendBtn = $("#sendCodeBtn");
  const otpWrap = $("#otpWrap");
  const otpBox = $("#otpInputs");
  const otpInputs = $$("input", otpBox);
  const otpMsg = $("#otpMsg");
  const verifyBtn = $("#verifyBtn");
  const resendBtn = $("#resendBtn");
  const tripDetails = $("#tripDetails");

  let otp = null;          // { code, email, expires, attempts }
  let verified = false;
  let cooldownTimer = null;

  const OTP_TTL = 5 * 60 * 1000; // 5 minutes
  const MAX_ATTEMPTS = 3;
  const COOLDOWN = 30;           // seconds

  function showEmailError(msg) {
    emailFeedback.textContent = msg;
    emailInput.classList.add("is-invalid");
    emailInput.classList.remove("is-valid");
  }

  function renderHint(res) {
    emailHint.innerHTML = "";
    if (res && res.ok && res.suggestion) {
      emailHint.innerHTML = `Did you mean <button type="button" id="useSuggestion">${res.suggestion}</button>?`;
      $("#useSuggestion").addEventListener("click", () => {
        emailInput.value = res.suggestion;
        emailHint.innerHTML = "";
        emailInput.classList.remove("is-invalid");
        emailInput.focus();
      });
    }
  }

  emailInput.addEventListener("input", () => {
    emailInput.classList.remove("is-invalid", "is-valid");
    renderHint(null);
    // changing the email after verification resets it
    if (verified || otp) resetVerification();
  });
  emailInput.addEventListener("blur", () => {
    if (!emailInput.value.trim() || verified) return;
    const res = checkEmail(emailInput.value);
    if (!res.ok) showEmailError(res.error);
    renderHint(res);
  });

  function generateCode() {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return String(arr[0] % 1000000).padStart(6, "0");
  }

  function sendCode() {
    const res = checkEmail(emailInput.value);
    if (!res.ok) { showEmailError(res.error); emailInput.focus(); return; }
    renderHint(res);

    otp = { code: generateCode(), email: res.email, expires: Date.now() + OTP_TTL, attempts: 0 };
    emailInput.classList.add("is-valid");
    $("#otpEmail").textContent = res.email;
    otpWrap.classList.remove("d-none");
    otpInputs.forEach(i => (i.value = ""));
    otpBox.classList.remove("error");
    otpMsg.textContent = "Code expires in 5 minutes.";
    otpMsg.className = "text-muted-2";

    sendBtn.disabled = true;
    sendBtn.innerHTML = `<span class="spinner-border spinner-border-sm"></span>`;
    // Simulate a network delay. With a real backend you would POST the email
    // to your server (or a service like EmailJS) which emails the code instead.
    setTimeout(() => {
      sendBtn.textContent = "Code Sent";
      toast(`📧 <b>Demo mode</b> (no backend): your verification code for ${res.email} is <span class="demo-code">${otp.code}</span>`, "dark", 15000);
      otpInputs[0].focus();
      startCooldown();
    }, 900);
  }

  function startCooldown() {
    let left = COOLDOWN;
    resendBtn.disabled = true;
    resendBtn.textContent = `Resend code in ${left}s`;
    clearInterval(cooldownTimer);
    cooldownTimer = setInterval(() => {
      left--;
      if (left <= 0) {
        clearInterval(cooldownTimer);
        resendBtn.disabled = false;
        resendBtn.textContent = "Resend code";
        if (!verified) { sendBtn.disabled = false; sendBtn.textContent = "Resend"; }
      } else {
        resendBtn.textContent = `Resend code in ${left}s`;
      }
    }, 1000);
  }

  function verifyCode() {
    if (!otp) return;
    const entered = otpInputs.map(i => i.value).join("");
    if (entered.length < 6) { otpError("Please enter all 6 digits."); return; }
    if (Date.now() > otp.expires) { otpError("Code expired. Please request a new one."); otp = null; return; }
    if (otp.attempts >= MAX_ATTEMPTS) { otpError("Too many attempts. Please request a new code."); return; }
    if (entered !== otp.code) {
      otp.attempts++;
      const left = MAX_ATTEMPTS - otp.attempts;
      otpError(left > 0 ? `Wrong code. ${left} attempt${left > 1 ? "s" : ""} left.` : "Too many attempts. Please request a new code.");
      return;
    }
    // success
    verified = true;
    otp = null;
    clearInterval(cooldownTimer);
    otpWrap.classList.add("d-none");
    $("#verifiedBadge").classList.remove("d-none");
    emailInput.readOnly = true;
    sendBtn.disabled = false;
    sendBtn.innerHTML = `<i class="bi bi-pencil"></i> Change`;
    tripDetails.disabled = false;
    $('.step[data-step="1"]').classList.replace("active", "done");
    $('.step[data-step="1"] span').innerHTML = '<i class="bi bi-check"></i>';
    $('.step[data-step="2"]').classList.add("active");
    toast("✅ Email verified successfully!", "success", 3000);
    destSelect.focus();
  }

  function otpError(msg) {
    otpMsg.textContent = msg;
    otpMsg.className = "text-danger";
    otpBox.classList.remove("error");
    void otpBox.offsetWidth; // restart shake animation
    otpBox.classList.add("error");
    // clear the boxes so a retry never re-submits leftover digits
    otpInputs.forEach(i => (i.value = ""));
    otpInputs[0].focus();
  }

  function resetVerification() {
    verified = false;
    otp = null;
    clearInterval(cooldownTimer);
    emailInput.readOnly = false;
    sendBtn.disabled = false;
    sendBtn.textContent = "Send Code";
    otpWrap.classList.add("d-none");
    $("#verifiedBadge").classList.add("d-none");
    tripDetails.disabled = true;
    const s1 = $('.step[data-step="1"]');
    s1.classList.remove("done"); s1.classList.add("active");
    $("span", s1).textContent = "1";
    $('.step[data-step="2"]').classList.remove("active");
  }

  sendBtn.addEventListener("click", () => {
    if (verified) { resetVerification(); emailInput.focus(); emailInput.select(); return; }
    sendCode();
  });
  resendBtn.addEventListener("click", sendCode);
  verifyBtn.addEventListener("click", verifyCode);
  emailInput.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); if (!verified) sendCode(); }
  });

  // OTP boxes: digits only, auto-advance, backspace, paste
  otpInputs.forEach((input, idx) => {
    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(-1);
      otpBox.classList.remove("error");
      if (input.value && idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
      if (otpInputs.every(i => i.value)) verifyCode();
    });
    input.addEventListener("keydown", e => {
      if (e.key === "Backspace" && !input.value && idx > 0) otpInputs[idx - 1].focus();
      if (e.key === "ArrowLeft" && idx > 0) otpInputs[idx - 1].focus();
      if (e.key === "ArrowRight" && idx < otpInputs.length - 1) otpInputs[idx + 1].focus();
      if (e.key === "Enter") { e.preventDefault(); verifyCode(); }
    });
    input.addEventListener("paste", e => {
      e.preventDefault();
      const digits = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6);
      digits.split("").forEach((d, i) => { if (otpInputs[i]) otpInputs[i].value = d; });
      otpInputs[Math.min(digits.length, 5)].focus();
      if (digits.length === 6) verifyCode();
    });
  });

  /* ---------------- Booking submit ---------------- */
  const dateInput = $("#travelDate");
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInput.min = today.toISOString().split("T")[0];

  form.addEventListener("submit", e => {
    e.preventDefault();
    e.stopPropagation();

    if (!verified) {
      showEmailError("Please verify your email before booking.");
      emailInput.focus();
      return;
    }

    // custom date rule
    dateInput.setCustomValidity(dateInput.value && dateInput.value < dateInput.min ? "past" : "");

    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      const firstBad = form.querySelector(":invalid:not(fieldset)");
      firstBad?.focus();
      toast("Please fix the highlighted fields.", "danger", 3000);
      return;
    }

    const btn = $("#submitBtn");
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner-border spinner-border-sm"></span> Sending…`;

    const booking = {
      id: "AT-" + Date.now().toString(36).toUpperCase(),
      name: $("#fullName").value.trim(),
      email: emailInput.value.trim().toLowerCase(),
      phone: $("#phone").value.trim(),
      destination: destSelect.value,
      date: dateInput.value,
      travelers: +$("#travelers").value,
      budget: $("#budget").value,
      message: $("#message").value.trim(),
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      store("aronno_bookings", booking);
      const firstName = booking.name.split(" ")[0];
      $("#successText").innerHTML = `Thank you, <b>${escapeHtml(firstName)}</b>! Your request <b>${booking.id}</b> for <b>${escapeHtml(booking.destination)}</b> on ${booking.date} has been received. We'll email <b>${escapeHtml(booking.email)}</b> within 24 hours.`;
      new bootstrap.Modal("#successModal").show();

      form.reset();
      form.classList.remove("was-validated");
      emailInput.classList.remove("is-valid");
      resetVerification();
      btn.disabled = false;
      btn.innerHTML = `Request Booking <i class="bi bi-send"></i>`;
    }, 1200);
  });

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------------- Newsletter ---------------- */
  const newsForm = $("#newsForm");
  const newsEmail = $("#newsEmail");
  const newsMsg = $("#newsMsg");

  newsEmail.addEventListener("input", () => { newsEmail.classList.remove("is-invalid"); newsMsg.textContent = ""; });

  newsForm.addEventListener("submit", e => {
    e.preventDefault();
    const res = checkEmail(newsEmail.value);
    if (!res.ok) {
      newsEmail.classList.add("is-invalid");
      newsMsg.innerHTML = `<span class="text-danger">${res.error}</span>`;
      return;
    }
    if (res.suggestion) {
      newsMsg.innerHTML = `Did you mean <a href="#" id="newsFix"><b>${res.suggestion}</b></a>? Click it to fix, or submit again to keep yours.`;
      $("#newsFix").addEventListener("click", ev => { ev.preventDefault(); newsEmail.value = res.suggestion; newsMsg.textContent = ""; });
      if (newsForm.dataset.lastWarned !== res.email) { newsForm.dataset.lastWarned = res.email; return; }
    }
    if (!$("#newsAgree").checked) {
      newsMsg.innerHTML = `<span class="text-danger">Please agree to the Privacy Policy.</span>`;
      return;
    }
    if (read("aronno_subscribers").includes(res.email)) {
      newsMsg.innerHTML = `<span class="text-warning-emphasis">You're already subscribed with ${escapeHtml(res.email)} 😊</span>`;
      return;
    }
    store("aronno_subscribers", res.email);
    newsMsg.innerHTML = `<span class="text-success"><i class="bi bi-check-circle-fill"></i> Subscribed! Special offers are on their way.</span>`;
    newsForm.reset();
    delete newsForm.dataset.lastWarned;
  });
})();
