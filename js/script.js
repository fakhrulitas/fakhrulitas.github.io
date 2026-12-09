/* Dark / Light Mode */
function toggleDarkMode() {
  const body = document.body;
  const isLight = body.classList.toggle("light-mode");
  body.classList.toggle("dark-mode", !isLight);

  const darkIcon = document.getElementById("darkIcon");
  const themeIcon = document.getElementById("themeIcon");

  if (isLight) {
    localStorage.setItem("theme", "light");
    if (darkIcon) darkIcon.src = "image/dark.png";
    if (themeIcon) {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    }
  } else {
    localStorage.setItem("theme", "dark");
    if (darkIcon) darkIcon.src = "image/light.png";
    if (themeIcon) {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    }
  }
}

// Cek preferensi tema saat halaman dimuat
window.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const savedTheme = localStorage.getItem("theme");
  const darkIcon = document.getElementById("darkIcon");
  const themeIcon = document.getElementById("themeIcon");

  if (savedTheme === "light") {
    body.classList.add("light-mode");
    body.classList.remove("dark-mode");
    if (darkIcon) darkIcon.src = "image/dark.png";
    if (themeIcon) {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    }
  } else {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    if (darkIcon) darkIcon.src = "image/light.png";
    if (themeIcon) {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    }
  }
});

/* Jam Footer */
function updateClock() {
  const waktuEl = document.getElementById("waktu");
  if (!waktuEl) return;

  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  waktuEl.textContent = now.toLocaleDateString("id", options);
}

setInterval(updateClock, 1000);
updateClock();

// Toggle navbar responsive
function navFunction(event) {
  if (event) event.preventDefault();

  const nav = document.querySelector("nav");
  if (nav) {
    nav.classList.toggle("responsive");
  }

  const navLinks = document.getElementById("navLinks");
  if (navLinks) {
    navLinks.classList.toggle("active");
  }
}

// Toggle Dropdown Social Media
function toggleDropdown() {
  const dropdown = document.getElementById("sosmedDropdown");
  if (dropdown) {
    dropdown.classList.toggle("open");
  }
}

document.addEventListener("click", function (e) {
  const dropdown = document.getElementById("sosmedDropdown");
  if (dropdown && !dropdown.contains(e.target)) {
    dropdown.classList.remove("open");
  }
});

// Tutup menu mobile setelah klik link section
document.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", () => {
    const navLinks = document.getElementById("navLinks");
    if (navLinks) {
      navLinks.classList.remove("active");
    }
  });
});

// Highlight menu aktif saat scroll
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active");
    }
  });
});

// Kirim Email via EmailJS (ID asli sesuai script.js lama)
function sendMail(event) {
  event.preventDefault();

  const btn = document.getElementById("submitBtn");
  const status = document.getElementById("formStatus");

  let parm = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mengirim...';
  }

  emailjs
    .send("service_9gq507b", "template_jrzj0jd", parm)
    .then(() => {
      if (status) {
        status.style.display = "block";
        status.style.color = "#10b981";
        status.innerHTML = '<i class="fa-solid fa-circle-check"></i> Terima kasih, pesan Anda telah terkirim!';
      } else {
        alert("Terima kasih, pesan Anda telah terkirim!");
      }
      document.getElementById("emailForm").reset();
    })
    .catch((err) => {
      console.error("Gagal mengirim:", err);
      if (status) {
        status.style.display = "block";
        status.style.color = "#ef4444";
        status.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Gagal mengirim pesan.';
      } else {
        alert("Gagal mengirim pesan.");
      }
    })
    .finally(() => {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Kirim Email';
      }
    });
}
