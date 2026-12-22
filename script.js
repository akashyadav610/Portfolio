
"use strict";

/* =====================================
   AKASH YADAV PORTFOLIO
   ADMIN CONTROL SYSTEM
===================================== */

const DEFAULTS = {
  education: [
    {
      title: "10th Class",
      institute: "UP Board",
      result: "78.83%",
      details: ""
    },
    {
      title: "12th Class",
      institute: "UP Board",
      result: "69.9%",
      details: ""
    },
    {
      title: "CCC Certification",
      institute: "NIELIT",
      result: "Grade A",
      details: ""
    },
    {
      title: "B.Tech (CSE)",
      institute: "SVU University",
      result: "CGPA 7.5",
      details: "5th Semester"
    }
  ],

  skills: [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 75 },
    { name: "Java", level: 65 },
    { name: "Advanced Excel", level: 80 },
    { name: "MS Word", level: 85 }
  ],

  projects: [
    {
      title: "Combo Web Developers",
      description:
        "A web development project focused on services, templates and a professional online presence.",
      url: "https://akashyadav610.github.io/combo-web/"
    }
  ],

  profile: {
    name: "Akash Yadav",
    role: "Software Engineer",
    about:
      "I'm Akash Yadav, a software engineer and web developer interested in creating practical websites and applications. I enjoy learning new technologies, solving problems and building projects that deliver a useful experience.",
    email: "akashyadav723003@gmail.com",
    phone: "+91 9719723003"
  }
};

/* =====================================
   ADMIN LOGIN DETAILS
===================================== */

const KEY = "akashYadavPortfolioAdmin_v1";

const ADMIN_ID = "Akash@123";
const ADMIN_PASSWORD = "Akash@123";

let data = loadData();
let isAdmin = false;

/* =====================================
   DATA MANAGEMENT
===================================== */

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));

    return saved
      ? {
          education: Array.isArray(saved.education)
            ? saved.education
            : clone(DEFAULTS.education),

          skills: Array.isArray(saved.skills)
            ? saved.skills
            : clone(DEFAULTS.skills),

          projects: Array.isArray(saved.projects)
            ? saved.projects
            : clone(DEFAULTS.projects),

          profile: {
            ...DEFAULTS.profile,
            ...(saved.profile || {})
          }
        }
      : clone(DEFAULTS);

  } catch (error) {
    console.warn("Portfolio data could not be loaded", error);
    return clone(DEFAULTS);
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));

    const status = document.getElementById("saveStatus");

    if (status) {
      status.textContent = "Saved in this browser ✓";
    }

  } catch (error) {
    alert("Could not save data. Browser storage may be full or disabled.");
  }
}

/* Prevent HTML injection in displayed content */

function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

/* =====================================
   RENDER EDUCATION
===================================== */

function renderEducation() {

  const target = document.getElementById("educationList");

  target.innerHTML = data.education.length
    ? data.education.map((e, i) => `
        <article class="education-card reveal visible">

          <span class="edu-number">
            EDUCATION 0${i + 1}
          </span>

          <h3>${safe(e.title)}</h3>

          <p>
            ${safe(e.institute)}
            ${e.details ? " · " + safe(e.details) : ""}
          </p>

          <p class="edu-result">
            ${safe(e.result)}
          </p>

        </article>
      `).join("")
    : '<p class="section-subtitle">Education details will be added soon.</p>';

  renderEducationRecords();
}

/* =====================================
   RENDER SKILLS
===================================== */

function renderSkills() {

  const target = document.getElementById("skillsList");

  target.innerHTML = data.skills.length
    ? data.skills.map(s => `
        <article class="skill-card reveal visible">

          <div class="skill-top">

            <h3>${safe(s.name)}</h3>

            <span>${Number(s.level)}%</span>

          </div>

          <div class="skill-track">

            <div
              class="skill-fill"
              style="width:${Number(s.level)}%">
            </div>

          </div>

        </article>
      `).join("")
    : '<p class="section-subtitle">Skills will be added soon.</p>';

  renderSkillRecords();
}

/* =====================================
   RENDER PROJECTS
===================================== */

function renderProjects() {

  const target = document.getElementById("combo");

  target.innerHTML = data.projects.length
    ? data.projects.map((p, i) => `
        <article class="project-card">

          <div class="project-number">
            PROJECT ${String(i + 1).padStart(2, "0")}
          </div>

          <h3>${safe(p.title)}</h3>

          <p>${safe(p.description)}</p>

          ${p.url ? `
            <a href="${safe(p.url)}"
               target="_blank"
               rel="noopener">
              Visit Project ↗
            </a>
          ` : ""}

        </article>
      `).join("")
    : '<article class="project-card"><p>No projects added yet.</p></article>';

  renderProjectRecords();
}

/* =====================================
   RENDER PROFILE
===================================== */

function renderProfile() {

  document.querySelector(".hero h1").innerHTML = `
    Hi, I'm
    <span class="gradient-text">
      ${safe(data.profile.name)}
    </span>
    <br>
    <span class="outline-text">
      ${safe(data.profile.role)}
    </span>
  `;

  document.querySelector("#about .about-card h3")
    .textContent = "Turning ideas into digital experiences.";

  document.querySelector("#about .about-card p")
    .textContent = data.profile.about;

  const links = document.querySelectorAll(".contact-details a");

  links[0].textContent = "✉ " + data.profile.email;
  links[0].href = "mailto:" + data.profile.email;

  links[1].textContent = "☎ " + data.profile.phone;
  links[1].href = "tel:" + data.profile.phone.replace(/[^\d+]/g, "");
}

/* =====================================
   RENDER ALL DATA
===================================== */

function renderAll() {

  renderEducation();

  renderSkills();

  renderProjects();

  renderProfile();

}

/* =====================================
   ADMIN MODAL
===================================== */

const modal = document.getElementById("adminModal");

const loginScreen = document.getElementById("loginScreen");

const dashboardScreen = document.getElementById("dashboardScreen");

function openAdmin() {

  modal.classList.add("open");

  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  if (isAdmin) {

    showDashboard();

  } else {

    loginScreen.hidden = false;

    dashboardScreen.hidden = true;

    document.getElementById("adminId").focus();

  }
}

function closeAdmin() {

  modal.classList.remove("open");

  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}

function showDashboard() {

  loginScreen.hidden = true;

  dashboardScreen.hidden = false;

  renderAll();

  fillProfileForm();

}

/* OPEN ADMIN */

document.getElementById("openAdmin")
  .addEventListener("click", openAdmin);

/* CLOSE ADMIN */

document.getElementById("closeAdmin")
  .addEventListener("click", closeAdmin);

modal.addEventListener("click", event => {

  if (event.target === modal) {

    closeAdmin();

  }

});

document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    modal.classList.contains("open")
  ) {

    closeAdmin();

  }

});

/* =====================================
   LOGIN SYSTEM
===================================== */

document.getElementById("loginForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    const id = document.getElementById("adminId").value.trim();

    const password = document.getElementById("adminPassword").value;

    if (
      id === ADMIN_ID &&
      password === ADMIN_PASSWORD
    ) {

      isAdmin = true;

      event.target.reset();

      document.getElementById("loginError").textContent = "";

      showDashboard();

    } else {

      document.getElementById("loginError").textContent =
        "Incorrect Admin ID or password.";

    }

  });

/* LOGOUT */

document.getElementById("logoutBtn")
  .addEventListener("click", () => {

    isAdmin = false;

    closeAdmin();

  });

/* =====================================
   ADMIN TAB SWITCHING
===================================== */

document.querySelectorAll(".admin-tab")
  .forEach(button => {

    button.addEventListener("click", () => {

      document.querySelectorAll(".admin-tab")
        .forEach(tab => {
          tab.classList.toggle("active", tab === button);
        });

      document.querySelectorAll(".admin-panel")
        .forEach(panel => {
          panel.classList.toggle(
            "active",
            panel.id === button.dataset.tab
          );
        });

    });

  });

/* =====================================
   EDUCATION MANAGEMENT
===================================== */

function renderEducationRecords() {

  const element = document.getElementById("educationRecords");

  if (!element) return;

  element.innerHTML = data.education.map((e, i) => `

    <div class="admin-record">

      <div>

        <strong>
          ${safe(e.title)} — ${safe(e.result)}
        </strong>

        <small>
          ${safe(e.institute)}
          ${e.details ? " · " + safe(e.details) : ""}
        </small>

      </div>

      <div class="record-actions">

        <button data-edit-edu="${i}">
          Edit
        </button>

        <button class="delete" data-delete-edu="${i}">
          Delete
        </button>

      </div>

    </div>

  `).join("") || "<small>No education records.</small>";

}

/* CLEAR EDUCATION FORM */

function clearEducationForm() {

  document.getElementById("educationForm").reset();

  document.getElementById("educationIndex").value = "";

  document.getElementById("educationSubmit").textContent =
    "Add Education";

  document.getElementById("educationCancel").hidden = true;

}

/* ADD / UPDATE EDUCATION */

document.getElementById("educationForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    const index =
      document.getElementById("educationIndex").value;

    const item = {

      title: document.getElementById("eduTitle").value.trim(),

      institute:
        document.getElementById("eduInstitute").value.trim(),

      result:
        document.getElementById("eduResult").value.trim(),

      details:
        document.getElementById("eduDetails").value.trim()

    };

    if (index === "") {

      data.education.push(item);

    } else {

      data.education[Number(index)] = item;

    }

    persist();

    renderEducation();

    clearEducationForm();

  });

/* CANCEL EDUCATION EDIT */

document.getElementById("educationCancel")
  .addEventListener("click", clearEducationForm);

/* EDIT / DELETE EDUCATION */

document.getElementById("educationRecords")
  .addEventListener("click", event => {

    const edit = event.target.closest("[data-edit-edu]");

    const del = event.target.closest("[data-delete-edu]");

    if (edit) {

      const i = Number(edit.dataset.editEdu);

      const value = data.education[i];

      document.getElementById("educationIndex").value = i;

      document.getElementById("eduTitle").value = value.title;

      document.getElementById("eduInstitute").value =
        value.institute;

      document.getElementById("eduResult").value =
        value.result;

      document.getElementById("eduDetails").value =
        value.details || "";

      document.getElementById("educationSubmit").textContent =
        "Save Changes";

      document.getElementById("educationCancel").hidden = false;

    }

    if (del) {

      const i = Number(del.dataset.deleteEdu);

      if (confirm("Delete this education record?")) {

        data.education.splice(i, 1);

        persist();

        renderEducation();

      }

    }

  });

/* =====================================
   SKILLS MANAGEMENT
===================================== */

function renderSkillRecords() {

  const element = document.getElementById("skillRecords");

  if (!element) return;

  element.innerHTML = data.skills.map((s, i) => `

    <div class="admin-record">

      <div>

        <strong>
          ${safe(s.name)} — ${Number(s.level)}%
        </strong>

      </div>

      <div class="record-actions">

        <button data-edit-skill="${i}">
          Edit
        </button>

        <button class="delete" data-delete-skill="${i}">
          Delete
        </button>

      </div>

    </div>

  `).join("") || "<small>No skills added.</small>";

}

/* CLEAR SKILL FORM */

function clearSkillForm() {

  document.getElementById("skillForm").reset();

  document.getElementById("skillIndex").value = "";

  document.getElementById("skillSubmit").textContent = "Add Skill";

  document.getElementById("skillCancel").hidden = true;

}

/* ADD / UPDATE SKILL */

document.getElementById("skillForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    const index =
      document.getElementById("skillIndex").value;

    const item = {

      name: document.getElementById("skillName").value.trim(),

      level: Math.max(
        0,
        Math.min(
          100,
          Number(document.getElementById("skillLevel").value)
        )
      )

    };

    if (index === "") {

      data.skills.push(item);

    } else {

      data.skills[Number(index)] = item;

    }

    persist();

    renderSkills();

    clearSkillForm();

  });

/* CANCEL SKILL EDIT */

document.getElementById("skillCancel")
  .addEventListener("click", clearSkillForm);

/* EDIT / DELETE SKILL */

document.getElementById("skillRecords")
  .addEventListener("click", event => {

    const edit = event.target.closest("[data-edit-skill]");

    const del = event.target.closest("[data-delete-skill]");

    if (edit) {

      const i = Number(edit.dataset.editSkill);

      const value = data.skills[i];

      document.getElementById("skillIndex").value = i;

      document.getElementById("skillName").value = value.name;

      document.getElementById("skillLevel").value = value.level;

      document.getElementById("skillSubmit").textContent =
        "Save Changes";

      document.getElementById("skillCancel").hidden = false;

    }

    if (del) {

      const i = Number(del.dataset.deleteSkill);

      if (confirm("Delete this skill?")) {

        data.skills.splice(i, 1);

        persist();

        renderSkills();

      }

    }

  });

/* =====================================
   PROJECT MANAGEMENT
===================================== */

function renderProjectRecords() {

  const element = document.getElementById("projectRecords");

  if (!element) return;

  element.innerHTML = data.projects.map((p, i) => `

    <div class="admin-record">

      <div>

        <strong>${safe(p.title)}</strong>

        <small>${safe(p.description)}</small>

      </div>

      <div class="record-actions">

        <button data-edit-project="${i}">
          Edit
        </button>

        <button class="delete" data-delete-project="${i}">
          Delete
        </button>

      </div>

    </div>

  `).join("") || "<small>No projects added.</small>";

}

/* CLEAR PROJECT FORM */

function clearProjectForm() {

  document.getElementById("projectForm").reset();

  document.getElementById("projectIndex").value = "";

  document.getElementById("projectSubmit").textContent =
    "Add Project";

  document.getElementById("projectCancel").hidden = true;

}

/* ADD / UPDATE PROJECT */

document.getElementById("projectForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    const index =
      document.getElementById("projectIndex").value;

    const item = {

      title: document.getElementById("projectTitle").value.trim(),

      description:
        document.getElementById("projectDescription").value.trim(),

      url:
        document.getElementById("projectUrl").value.trim()

    };

    if (index === "") {

      data.projects.push(item);

    } else {

      data.projects[Number(index)] = item;

    }

    persist();

    renderProjects();

    clearProjectForm();

  });

/* CANCEL PROJECT EDIT */

document.getElementById("projectCancel")
  .addEventListener("click", clearProjectForm);

/* EDIT / DELETE PROJECT */

document.getElementById("projectRecords")
  .addEventListener("click", event => {

    const edit = event.target.closest("[data-edit-project]");

    const del = event.target.closest("[data-delete-project]");

    if (edit) {

      const i = Number(edit.dataset.editProject);

      const value = data.projects[i];

      document.getElementById("projectIndex").value = i;

      document.getElementById("projectTitle").value =
        value.title;

      document.getElementById("projectDescription").value =
        value.description;

      document.getElementById("projectUrl").value =
        value.url || "";

      document.getElementById("projectSubmit").textContent =
        "Save Changes";

      document.getElementById("projectCancel").hidden = false;

    }

    if (del) {

      const i = Number(del.dataset.deleteProject);

      if (confirm("Delete this project?")) {

        data.projects.splice(i, 1);

        persist();

        renderProjects();

      }

    }

  });

/* =====================================
   PROFILE MANAGEMENT
===================================== */

function fillProfileForm() {

  document.getElementById("profileName").value =
    data.profile.name;

  document.getElementById("profileRole").value =
    data.profile.role;

  document.getElementById("profileAbout").value =
    data.profile.about;

  document.getElementById("profileEmail").value =
    data.profile.email;

  document.getElementById("profilePhone").value =
    data.profile.phone;

}

/* UPDATE PROFILE */

document.getElementById("profileForm")
  .addEventListener("submit", event => {

    event.preventDefault();

    data.profile = {

      name:
        document.getElementById("profileName").value.trim(),

      role:
        document.getElementById("profileRole").value.trim(),

      about:
        document.getElementById("profileAbout").value.trim(),

      email:
        document.getElementById("profileEmail").value.trim(),

      phone:
        document.getElementById("profilePhone").value.trim()

    };

    persist();

    renderProfile();

    alert("Profile details updated.");

  });

/* =====================================
   RESTORE DEFAULT DATA
===================================== */

document.getElementById("resetDefaults")
  .addEventListener("click", () => {

    if (
      confirm(
        "Restore all default education, skills, projects and profile details?"
      )
    ) {

      data = clone(DEFAULTS);

      persist();

      renderAll();

      clearEducationForm();

      clearSkillForm();

      clearProjectForm();

      fillProfileForm();

    }

  });

/* =====================================
   PROJECT TAB SWITCHING
===================================== */

document.querySelectorAll(".project-tab")
  .forEach(tab => {

    tab.addEventListener("click", () => {

      document.querySelectorAll(".project-tab")
        .forEach(button => {

          button.classList.toggle("active", button === tab);

        });

      document.querySelectorAll(".project-panel")
        .forEach(panel => {

          panel.classList.toggle(
            "active",
            panel.id === tab.dataset.project
          );

        });

    });

  });

/* =====================================
   MOBILE NAVIGATION
===================================== */

document.getElementById("menuToggle")
  .addEventListener("click", () => {

    document.getElementById("mainNav")
      .classList.toggle("open");

  });

document.querySelectorAll("#mainNav a")
  .forEach(link => {

    link.addEventListener("click", () => {

      document.getElementById("mainNav")
        .classList.remove("open");

    });

  });

/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const observer = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal")
  .forEach(element => {

    observer.observe(element);

  });

/* =====================================
   ACTIVE NAVIGATION
===================================== */

const navLinks = [
  ...document.querySelectorAll("#mainNav a")
];

window.addEventListener("scroll", () => {

  let current = "";

  document.querySelectorAll("main section[id]")
    .forEach(section => {

      if (window.scrollY >= section.offsetTop - 170) {

        current = section.id;

      }

    });

  navLinks.forEach(link => {

    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + current
    );

  });

});

/* =====================================
   CURRENT YEAR
===================================== */

document.getElementById("year").textContent =
  new Date().getFullYear();

/* =====================================
   INITIALIZE WEBSITE
===================================== */

renderAll();
