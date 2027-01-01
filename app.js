
/* =====================================================
   CIN CHECKER
   COMPLETE APPLICATION LOGIC
===================================================== */


/* =====================================================
   1. DATABASE: STATE CODES
===================================================== */

const STATES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  CT: "Chhattisgarh",
  DN: "Dadra and Nagar Haveli and Daman and Diu",
  DD: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OR: "Odisha",
  OD: "Odisha",
  PY: "Puducherry",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TG: "Telangana",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal"
};


/* =====================================================
   2. DATABASE: COMPANY TYPES
===================================================== */

const TYPES = {
  PLC: "Public limited company",
  PTC: "Private limited company",
  OPC: "One person company",
  GOI: "Government company (central)",
  SGC: "Government company (state)",
  NPL: "Not-for-profit company",
  FTC: "Foreign company",
  FLC: "Financial lease company",
  GAP: "General association (public)",
  GAT: "General association (private)",
  ULL: "Public company with unlimited liability",
  ULT: "Private company with unlimited liability"
};


/* =====================================================
   3. CONFIGURATION
===================================================== */

const FREE_LIMIT = 5;
const TRIAL_DAYS = 14;
const MAX_BATCH = 1000;
const MAX_HISTORY = 20;
const MAX_PHOTO_SIZE = 5 * 1024 * 1024;

const $ = id => document.getElementById(id);

let results = [];


/* =====================================================
   4. STORAGE HELPERS
===================================================== */

function load(key, fallback) {

  try {

    const value = localStorage.getItem(key);

    return value === null
      ? fallback
      : JSON.parse(value);

  } catch {

    return fallback;

  }

}


function save(key, value) {

  try {

    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;

  } catch (error) {

    console.error("Storage error:", error);

    return false;

  }

}


/* =====================================================
   5. ACCOUNT STATE
===================================================== */

let user = load("cin_user", null);

let used = load("cin_used", 0);

let trials = load("cin_trials", {});


if (!Number.isFinite(used) || used < 0) {
  used = 0;
}


function historyKey(email = user?.email) {

  return email
    ? "cin_history_" + email
    : null;

}


function trialStart(email = user?.email) {

  return email
    ? trials[email] || null
    : null;

}


function daysLeft(email = user?.email) {

  const start = trialStart(email);

  if (!start) return 0;

  const elapsed = Math.floor(
    (Date.now() - start) / 86400000
  );

  return Math.max(
    0,
    TRIAL_DAYS - elapsed
  );

}


function trialActive() {

  return !!user && daysLeft() > 0;

}


/* =====================================================
   6. HTML ELEMENT HELPERS
===================================================== */

function el(tag, text = "", className = "") {

  const element = document.createElement(tag);

  element.textContent = text;

  if (className) {
    element.className = className;
  }

  return element;

}


function makeButton(text, callback, className = "button button-primary") {

  const element = el(
    "button",
    text,
    className
  );

  element.type = "button";

  element.addEventListener(
    "click",
    callback
  );

  return element;

}


/* =====================================================
   7. CIN / LLPIN VALIDATION
===================================================== */

function validateNumber(raw) {

  const id = raw
    .replace(/\s/g, "")
    .toUpperCase();

  const result = {
    id,
    valid: false,
    errors: [],
    facts: {}
  };


  // LLPIN FORMAT

  if (/^[A-Z]{3}-?\d{4}$/.test(id)) {

    const normalized =
      id.slice(0, 3) + "-" + id.slice(-4);

    result.id = normalized;

    if (normalized.endsWith("0000")) {

      result.errors.push(
        "The numeric portion cannot be 0000."
      );

    } else {

      result.valid = true;

    }

    result.facts = {
      Kind: "LLP",
      Format: "LLPIN",
      Structure: "3 letters + 4 digits",
      Type: "Limited Liability Partnership"
    };

    return result;

  }


  // INCOMPLETE LLPIN

  if (/^[A-Z]{3}-?\d*$/.test(id)) {

    result.errors.push(
      "An LLPIN requires 3 letters followed by 4 digits, for example AAA-1234."
    );

    return result;

  }


  // CIN LENGTH

  if (id.length !== 21) {

    result.errors.push(
      `A CIN must contain exactly 21 characters. Found ${id.length}.`
    );

    return result;

  }


  // CIN SEGMENTS

  const listed = id.slice(0, 1);
  const industry = id.slice(1, 6);
  const state = id.slice(6, 8);
  const year = id.slice(8, 12);
  const type = id.slice(12, 15);
  const registration = id.slice(15, 21);


  if (!/^[LU]$/.test(listed)) {

    result.errors.push(
      "Position 1 must be L (listed) or U (unlisted)."
    );

  }


  if (!/^\d{5}$/.test(industry)) {

    result.errors.push(
      "Positions 2–6 must contain a five-digit industry code."
    );

  }


  if (!/^[A-Z]{2}$/.test(state)) {

    result.errors.push(
      "Positions 7–8 must contain a two-letter state code."
    );

  } else if (!STATES[state]) {

    result.errors.push(
      `Unrecognised state code: ${state}.`
    );

  }


  if (!/^\d{4}$/.test(year)) {

    result.errors.push(
      "Positions 9–12 must contain a four-digit year."
    );

  } else {

    const numericYear = Number(year);

    if (
      numericYear < 1850 ||
      numericYear > new Date().getFullYear()
    ) {

      result.errors.push(
        `The year ${year} is outside the accepted range.`
      );

    }

  }


  if (!/^[A-Z]{3}$/.test(type)) {

    result.errors.push(
      "Positions 13–15 must contain a three-letter company type."
    );

  } else if (!TYPES[type]) {

    result.errors.push(
      `Unrecognised company type: ${type}.`
    );

  }


  if (!/^\d{6}$/.test(registration)) {

    result.errors.push(
      "The last six characters must be numeric."
    );

  } else if (registration === "000000") {

    result.errors.push(
      "The registration number cannot be all zeros."
    );

  }


  // FINAL RESULT

  result.valid = result.errors.length === 0;

  if (result.valid) {

    result.facts = {

      Kind: "Company",

      Listed: listed === "L"
        ? "Listed"
        : "Unlisted",

      "Industry code": industry,

      State: STATES[state],

      "Incorporation year": year,

      "Company type": TYPES[type],

      "Registration number": registration

    };

  }

  return result;

}


/* =====================================================
   8. THEME SYSTEM
===================================================== */

function setTheme(theme) {

  document.documentElement.dataset.theme = theme;

  $("theme").textContent =
    theme === "dark"
      ? "☀ Light mode"
      : "☾ Dark mode";

}


const savedTheme = load(
  "cin_theme",
  window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
);

setTheme(savedTheme);


$("theme").addEventListener("click", () => {

  const next = document.documentElement.dataset.theme === "dark"
    ? "light"
    : "dark";

  setTheme(next);

  save("cin_theme", next);

});


/* =====================================================
   9. PROFILE PICTURE RENDERING
===================================================== */

function renderAvatar(container, avatar) {

  container.replaceChildren();

  if (!avatar) {

    container.textContent = "👤";

    return;

  }

  const img = document.createElement("img");

  img.src = avatar;

  img.alt = "Profile picture";

  img.onerror = () => {

    container.replaceChildren();

    container.textContent = "👤";

  };

  container.append(img);

}


/* =====================================================
   10. PROFILE OVERVIEW
===================================================== */

function refreshProfile() {

  $("choice").hidden = !!user;

  $("account-panel").hidden = !user;

  $("account-panel-signup").hidden = !!user;


  // Navigation

  if (user) {

    $("account-label").textContent =
      user.name.split(" ")[0];

    renderAvatar(
      $("account-avatar"),
      user.avatar
    );

  } else {

    $("account-label").textContent = "Sign in";

    renderAvatar(
      $("account-avatar"),
      ""
    );

  }


  // Overview

  if (user) {

    $("overview-name").textContent = user.name;

    $("overview-email").textContent = user.email;

    renderAvatar(
      $("overview-avatar"),
      user.avatar
    );


    $("created-date").textContent =
      new Date(
        user.createdAt || Date.now()
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });


    $("membership-status").textContent =
      trialActive()
        ? "Free trial"
        : "Free account";


    $("trial-remaining").textContent =
      trialActive()
        ? `${daysLeft()} days`
        : "Expired";


    $("profile-status").textContent =
      trialActive()
        ? "● Active free trial"
        : "Free membership";

  }


  // Usage

  if (trialActive()) {

    $("quota").textContent =
      `Unlimited demo checks · ${daysLeft()} trial days remaining.`;

  } else {

    $("quota").textContent =
      `${Math.max(0, FREE_LIMIT - used)} of ${FREE_LIMIT} free batch checks remaining.`;

  }

  renderHistory();

}


/* =====================================================
   11. ACCOUNT SIGN-UP
===================================================== */

function createAccount() {

  const name = $("profile-name").value.trim();

  const email = $("profile-email")
    .value.trim()
    .toLowerCase();


  if (!name) {

    $("profile-message").textContent =
      "Please enter your full name.";

    return;

  }


  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {

    $("profile-message").textContent =
      "Please enter a valid email address.";

    return;

  }


  user = {

    name,

    email,

    avatar: "",

    createdAt: Date.now()

  };


  // Start trial only once per email

  if (!trials[email]) {

    trials[email] = Date.now();

  }


  if (
    !save("cin_user", user) ||
    !save("cin_trials", trials)
  ) {

    user = null;

    $("profile-message").textContent =
      "Unable to save your account. Check browser storage.";

    return;

  }


  $("profile-name").value = "";

  $("profile-email").value = "";

  $("profile-message").textContent = "";

  refreshProfile();

}


$("profile-submit").addEventListener(
  "click",
  createAccount
);


/* =====================================================
   12. PROFILE EDITOR
===================================================== */

function openProfileEditor() {

  if (!user) return;


  const editor = el(
    "div",
    "",
    "profile-editor"
  );


  // Avatar editor

  const avatarBox = el(
    "div",
    "",
    "avatar-editor"
  );


  const preview = el(
    "div",
    "",
    "avatar-editor-preview"
  );


  let newAvatar = user.avatar || "";

  renderAvatar(preview, newAvatar);


  const avatarActions = el(
    "div",
    "",
    "avatar-actions"
  );


  const upload = document.createElement("input");

  upload.type = "file";

  upload.accept = "image/jpeg,image/png,image/webp";

  upload.className = "file-input";


  const uploadButton = makeButton(
    "Change photo",
    () => upload.click(),
    "button button-secondary"
  );


  const removeButton = makeButton(
    "Remove photo",
    () => {

      newAvatar = "";

      upload.value = "";

      renderAvatar(preview, "");

    },
    "button button-secondary"
  );


  upload.addEventListener("change", () => {

    const file = upload.files?.[0];

    if (!file) return;


    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {

      $("err").textContent =
        "Please choose a JPG, PNG or WebP image.";

      upload.value = "";

      return;

    }


    if (file.size > MAX_PHOTO_SIZE) {

      $("err").textContent =
        "Your image must be smaller than 5 MB.";

      upload.value = "";

      return;

    }


    const reader = new FileReader();


    reader.onload = () => {

      const image = new Image();

      image.onload = () => {

        const max = 256;

        const scale = Math.min(
          1,
          max / Math.max(image.width, image.height)
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.max(
          1,
          Math.round(image.width * scale)
        );

        canvas.height = Math.max(
          1,
          Math.round(image.height * scale)
        );

        const context = canvas.getContext("2d");

        context.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        );

        newAvatar = canvas.toDataURL(
          "image/jpeg",
          0.75
        );

        renderAvatar(preview, newAvatar);

        $("err").textContent = "";

      };


      image.onerror = () => {

        $("err").textContent =
          "Unable to process this image.";

      };


      image.src = reader.result;

    };


    reader.onerror = () => {

      $("err").textContent =
        "Unable to read this file.";

    };


    reader.readAsDataURL(file);

  });


  avatarActions.append(
    uploadButton,
    removeButton,
    upload
  );


  avatarBox.append(
    preview,
    avatarActions
  );


  // Name field

  const nameWrapper = el(
    "div",
    "",
    "editor-field"
  );

  const nameLabel = el(
    "label",
    "Full name"
  );

  const nameInput = document.createElement("input");

  nameInput.type = "text";

  nameInput.id = "edit-name";

  nameInput.value = user.name;

  nameInput.maxLength = 80;

  nameInput.autocomplete = "name";

  nameLabel.htmlFor = "edit-name";

  nameWrapper.append(
    nameLabel,
    nameInput
  );


  // Email field

  const emailWrapper = el(
    "div",
    "",
    "editor-field"
  );

  const emailLabel = el(
    "label",
    "Email address"
  );

  const emailInput = document.createElement("input");

  emailInput.type = "email";

  emailInput.id = "edit-email";

  emailInput.value = user.email;

  emailInput.autocomplete = "email";

  emailLabel.htmlFor = "edit-email";

  emailWrapper.append(
    emailLabel,
    emailInput
  );


  const note = el(
    "p",
    "Profile changes are saved locally in this browser.",
    "editor-note"
  );


  // Actions

  const actions = el(
    "div",
    "",
    "editor-actions"
  );


  const cancel = makeButton(
    "Cancel",
    () => $("dlg").close(),
    "button button-secondary"
  );


  const saveButton = makeButton(
    "Save changes",
    () => {

      const newName = nameInput.value.trim();

      const newEmail = emailInput.value
        .trim()
        .toLowerCase();


      if (!newName) {

        $("err").textContent =
          "Please enter your name.";

        nameInput.focus();

        return;

      }


      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)
      ) {

        $("err").textContent =
          "Please enter a valid email address.";

        emailInput.focus();

        return;

      }


      const oldEmail = user.email;


      // Preserve existing trial information

      if (oldEmail !== newEmail) {

        const oldTrial = trials[oldEmail];

        const newTrial = trials[newEmail];


        if (oldTrial) {

          if (!newTrial) {

            trials[newEmail] = oldTrial;

          } else {

            trials[newEmail] = Math.min(
              oldTrial,
              newTrial
            );

          }

          delete trials[oldEmail];

        }


        // Preserve existing history

        const oldHistory = load(
          historyKey(oldEmail),
          []
        );

        const newHistory = load(
          historyKey(newEmail),
          []
        );


        const mergedHistory = [
          ...oldHistory,
          ...newHistory
        ].slice(0, MAX_HISTORY);


        if (!save(historyKey(newEmail), mergedHistory)) {

          $("err").textContent =
            "Could not save the updated history.";

          return;

        }


        localStorage.removeItem(
          historyKey(oldEmail)
        );

      }


      const updatedUser = {

        ...user,

        name: newName,

        email: newEmail,

        avatar: newAvatar

      };


      // Save before replacing current account

      if (!save("cin_user", updatedUser)) {

        $("err").textContent =
          "Could not save profile. Browser storage may be full.";

        return;

      }


      user = updatedUser;

      save("cin_trials", trials);


      $("dlg").close();

      refreshProfile();

    }
  );


  actions.append(
    cancel,
    saveButton
  );


  editor.append(
    avatarBox,
    nameWrapper,
    emailWrapper,
    note,
    actions
  );


  openDialog(
    "Edit your profile",
    editor
  );

}


/* =====================================================
   13. DIALOG SYSTEM
===================================================== */

function openDialog(title, ...content) {

  $("dt").textContent = title;

  $("db").replaceChildren(...content);

  $("err").textContent = "";

  if (!$("dlg").open) {

    $("dlg").showModal();

  }

}


$("close").addEventListener("click", () => {

  $("dlg").close();

});


$("dlg").addEventListener("click", event => {

  if (event.target === $("dlg")) {

    $("dlg").close();

  }

});


/* =====================================================
   14. SIGN-IN / ACCOUNT ACCESS
===================================================== */

function accountAccess() {

  if (user) {

    $("account-panel").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    return;

  }


  openDialog(
    "Welcome to CIN Checker",

    el(
      "p",
      "Create your free profile using the account form below."
    ),

    makeButton(
      "Go to account creation",
      () => {

        $("dlg").close();

        $("account-panel-signup").scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

        $("profile-name").focus();

      }
    )

  );

}


/* =====================================================
   15. SIGN OUT
===================================================== */

function logout() {

  user = null;

  save("cin_user", null);

  refreshProfile();

  $("summary").textContent =
    "You have signed out successfully.";

}


/* =====================================================
   16. CHECK HISTORY
===================================================== */

function renderHistory() {

  const box = $("history");

  box.hidden = !user;

  box.replaceChildren();

  if (!user) return;


  const history = load(
    historyKey(),
    []
  );


  box.append(
    el("h2", "Recent activity")
  );

  box.append(
    el(
      "p",
      "Your last 20 validation batches.",
      "editor-note"
    )
  );


  if (!history.length) {

    box.append(
      el(
        "p",
        "No checks saved yet. Your activity will appear here."
      )
    );

    return;

  }


  const list = document.createElement("ul");


  history.forEach((item, index) => {

    const li = document.createElement("li");

    const details = el(
      "div",
      "",
      "history-description"
    );

    details.append(
      el("strong", item.result),
      el("p", item.when, "editor-note")
    );


    const openButton = makeButton(
      "View",
      () => {

        $("input").value = item.input;

        $("input").scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

      },
      "button button-secondary"
    );


    li.append(
      details,
      openButton
    );

    list.append(li);

  });


  box.append(list);


  const clearButton = makeButton(
    "Clear history",
    () => {

      if (!confirm("Clear all saved checking history?")) {
        return;
      }

      save(historyKey(), []);

      renderHistory();

    },
    "button button-secondary"
  );


  box.append(clearButton);

}


/* =====================================================
   17. MAIN VALIDATION
===================================================== */

function runValidation() {

  const lines = $("input").value
    .split(/[\n,;]+/)
    .map(value => value.trim())
    .filter(Boolean);


  if (!lines.length) {

    $("summary").textContent =
      "Please enter at least one CIN or LLPIN.";

    return;

  }


  if (lines.length > MAX_BATCH) {

    $("summary").textContent =
      `You can check up to ${MAX_BATCH} numbers per batch.`;

    return;

  }


  // Check free usage

  if (!trialActive()) {

    if (used >= FREE_LIMIT) {

      $("summary").textContent =
        "You have reached your free batch-check limit.";

      if (!user) {

        accountAccess();

      }

      return;

    }

  }


  // Calculate results

  const batch = lines.map(validateNumber);

  const validCount = batch.filter(
    result => result.valid
  ).length;

  const invalidCount = batch.length - validCount;


  // Only consume usage after successful processing

  if (!trialActive()) {

    used++;

    if (!save("cin_used", used)) {

      used--;

      $("summary").textContent =
        "Unable to save usage information. Please check browser storage.";

      return;

    }

  }


  results = batch;


  // Clear old results

  const container = $("results");

  container.replaceChildren();


  // Display each result

  const seen = new Set();


  batch.forEach(result => {

    const repeated = seen.has(result.id);

    seen.add(result.id);


    const card = el(
      "article",
      "",
      `result-card ${result.valid ? "valid" : "invalid"}`
    );


    const heading = el(
      "h3",
      result.id
    );


    const status = el(
      "div",
      result.valid
        ? "✓ Valid format"
        : "✕ Invalid format",
      `status ${result.valid ? "success" : "danger"}`
    );


    card.append(
      heading,
      status
    );


    if (repeated) {

      card.append(
        el(
          "p",
          "This number appears more than once in your batch.",
          "editor-note"
        )
      );

    }


    if (result.valid) {

      const grid = el(
        "dl",
        "",
        "facts-grid"
      );


      Object.entries(result.facts).forEach(
        ([key, value]) => {

          const fact = el(
            "div",
            "",
            "fact"
          );

          fact.append(
            el("dt", key),
            el("dd", value)
          );

          grid.append(fact);

        }
      );


      card.append(grid);

    } else {

      const list = el(
        "ul",
        "",
        "error-list"
      );


      result.errors.forEach(message => {

        list.append(
          el("li", message)
        );

      });


      card.append(list);

    }


    container.append(card);

  });


  $("empty-state").hidden = true;

  $("csv").hidden = false;


  // Summary

  $("summary").textContent =
    `${batch.length} numbers checked · ${validCount} valid · ${invalidCount} invalid.`;


  // Save history

  if (user) {

    const history = load(
      historyKey(),
      []
    );


    history.unshift({

      when: new Date().toLocaleString("en-IN"),

      result:
        `${batch.length} checked · ${validCount} valid · ${invalidCount} invalid`,

      input: lines.join("\n")

    });


    if (!save(
      historyKey(),
      history.slice(0, MAX_HISTORY)
    )) {

      $("summary").textContent +=
        " History could not be saved.";

    }


    renderHistory();

  }


  refreshProfile();

}


/* =====================================================
   18. CSV EXPORT
===================================================== */

function downloadCSV() {

  if (!results.length) return;


  const columns = [
    "Number",
    "Valid",
    "Kind",
    "Listed",
    "Industry code",
    "State",
    "Incorporation year",
    "Company type",
    "Registration number",
    "Errors"
  ];


  function quote(value) {

    let text = String(value ?? "");

    // Protect spreadsheet formula injection

    if (/^[=+\-@]/.test(text)) {

      text = "'" + text;

    }

    return `"${text.replace(/"/g, '""')}"`;

  }


  const rows = results.map(result => {

    return [

      result.id,

      result.valid ? "Yes" : "No",

      result.facts.Kind,

      result.facts.Listed,

      result.facts["Industry code"],

      result.facts.State,

      result.facts["Incorporation year"],

      result.facts["Company type"],

      result.facts["Registration number"],

      result.errors.join("; ")

    ];

  });


  const csv = [

    columns.map(quote).join(","),

    ...rows.map(
      row => row.map(quote).join(",")
    )

  ].join("\r\n");


  const blob = new Blob(
    ["\uFEFF", csv],
    {
      type: "text/csv;charset=utf-8;"
    }
  );


  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "cin-checker-results.csv";

  document.body.append(link);

  link.click();

  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);

}


/* =====================================================
   19. EXAMPLE DATA
===================================================== */

function loadExample() {

  $("input").value = [

    "L17110MH1973PLC019786",

    "AAA-1234",

    "U72200KA2015PTC123456",

    "X72200ZZ2015PTC123456"

  ].join("\n");

  runValidation();

}


/* =====================================================
   20. CLEAR INPUT AND RESULTS
===================================================== */

function clearAll() {

  $("input").value = "";

  $("results").replaceChildren();

  $("summary").textContent = "";

  $("csv").hidden = true;

  $("empty-state").hidden = false;

  results = [];

  $("input").focus();

}


/* =====================================================
   21. CONNECT ALL BUTTONS
===================================================== */

$("account").addEventListener(
  "click",
  accountAccess
);


$("edit-profile").addEventListener(
  "click",
  openProfileEditor
);


$("logout").addEventListener(
  "click",
  logout
);


$("guest").addEventListener(
  "click",
  () => $("input").focus()
);


$("join").addEventListener(
  "click",
  () => {

    $("account-panel-signup").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    $("profile-name").focus();

  }
);


$("check").addEventListener(
  "click",
  runValidation
);


$("example").addEventListener(
  "click",
  loadExample
);


$("clear").addEventListener(
  "click",
  clearAll
);


$("csv").addEventListener(
  "click",
  downloadCSV
);


/* Keyboard shortcut */

$("input").addEventListener(
  "keydown",
  event => {

    if (
      (event.ctrlKey || event.metaKey) &&
      event.key === "Enter"
    ) {

      runValidation();

    }

  }
);


/* =====================================================
   22. INITIALISE
===================================================== */

function initialise() {

  refreshProfile();

  $("empty-state").hidden = false;

  $("csv").hidden = true;

  $("results").replaceChildren();

  $("summary").textContent = "";

  console.log(
    "CIN Checker initialised successfully."
  );

}


initialise();

