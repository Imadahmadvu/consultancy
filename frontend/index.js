const inquiryForm = document.getElementById("inquiryForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

if (inquiryForm) {
  inquiryForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // Page reload hone se rokne ke liye

    const formData = {
      name: document.getElementById("name")?.value.trim() || "",
      email: document.getElementById("email")?.value.trim() || "",
      phone: document.getElementById("phone")?.value.trim() || "",
      topic: document.getElementById("topic")?.value.trim() || "General Consultancy",
      message: document.getElementById("message")?.value.trim() || ""
    };

    if (submitBtn) submitBtn.disabled = true;
    if (formStatus) formStatus.textContent = "Submitting...";

    try {
      const response = await fetch("api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        if (formStatus) {
          formStatus.textContent = result.message || "Inquiry submitted successfully!";
        }
        inquiryForm.reset();
      } else if (formStatus) {
        formStatus.textContent = result.message || "Please check your inputs.";
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      if (formStatus) {
        formStatus.textContent = "Server se rabta nahi ho saka. Check karein ke backend chal raha ha.";
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function renderAuthNavbar() {
  const authNav = document.getElementById("authNav");
  if (!authNav) return;

  const savedUserRaw = localStorage.getItem("educonsult_user");
  let user = null;

  try {
    user = savedUserRaw ? JSON.parse(savedUserRaw) : null;
  } catch (err) {
    localStorage.removeItem("educonsult_user");
  }

  if (user && (user.fullName || user.email)) {
    const displayName = user.fullName || user.email;
    const initial = displayName.charAt(0).toUpperCase();

    const avatarHtml = user.profilePhoto
      ? `<img src="${user.profilePhoto}" alt="${displayName}" style="width:34px; height:34px; border-radius:50%; object-fit:cover; border:2px solid #2563eb;">`
      : `<span style="width:34px; height:34px; border-radius:50%; background:#2563eb; color:#fff; display:inline-flex; align-items:center; justify-content:center; font-weight:700; font-size:14px;">${initial}</span>`;

    authNav.innerHTML = `
      <a href="profile.html" style="display:inline-flex; align-items:center; gap:8px; text-decoration:none; color:inherit; font-weight:600;">
        ${avatarHtml}
        <span>Hi, ${displayName}</span>
      </a>
      <button type="button" id="logoutBtn" class="login-btn">Logout</button>
    `;

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("educonsult_user");
        window.location.href = "index.html";
      });
    }
  } else {
    authNav.innerHTML = `
      <a href="login.html" class="login-btn">Login</a>
      <a href="Register.html" class="register-btn">Apply Now</a>
    `;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderAuthNavbar);
} else {
  renderAuthNavbar();
}
const loggedInUser = result.user || {};
if (loggedInUser.role === "admin") {
  window.location.href = "admin.html";
} else {
  window.location.href = "dashboard.html";
}