(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  var dock = document.querySelector("[data-dock]");
  if (dock) initDock(dock);

  var form = document.querySelector("[data-feedback]");
  if (form) initFeedback(form);
})();

function initDock(dock) {
  var tools = {
    json: {
      name: "JSON",
      blurb: "Format, validate and explore JSON.",
      seeded: true,
      sampleIn: '{"name":"dockdev","offline":true,"tools":19}',
      sampleOut: '{\n  "name": "dockdev",\n  "offline": true,\n  "tools": 19\n}',
      note: "Pretty-printed at the app's default indent of 2. This sample ships with the page."
    },
    formatter: {
      name: "Data Formatter",
      blurb: "Beautify JSON, XML or CSV with colour and indentation.",
      seeded: true,
      note: "The same window colours and indents whichever of those three you give it."
    },
    xml: {
      name: "XML",
      blurb: "Format and validate XML.",
      sampleIn: "<tool name=\"dockdev\"><offline>true</offline></tool>",
      sampleOut: "<tool name=\"dockdev\">\n  <offline>true</offline>\n</tool>",
      note: "A formatted sample. The app refuses DTDs and external entities, and refuses a document nested past 256 levels."
    },
    converter: {
      name: "Data Converter",
      blurb: "Convert between JSON, XML and CSV.",
      note: "JSON, XML and CSV convert through one shared tree, in either direction."
    },
    base64: {
      name: "Base64",
      blurb: "Encode and decode Base64, with image preview.",
      seeded: true,
      sampleIn: "dockdev",
      sampleOut: "ZG9ja2Rldg==",
      note: "The word dockdev, encoded. An image payload previews in the app."
    },
    url: {
      name: "URL & Encoding",
      blurb: "URL, form and HTML encoding, plus a URL parser.",
      sampleIn: "a b&c=1",
      sampleOut: "a%20b%26c%3D1",
      note: "Percent-encoding of the sample. The app also encodes form and HTML, and parses a full URL."
    },
    jwt: {
      name: "JWT Decoder",
      blurb: "Decode a JWT's header and payload. It never verifies the signature.",
      seeded: true,
      sampleIn: "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJzYW1wbGUiLCJ0b29sIjoiand0In0.",
      sampleOut: 'header {"alg":"none","typ":"JWT"}\npayload {"sub":"sample","tool":"jwt"}',
      note: "Decoded on this page from a token that ships with it. The signature is empty, and the app would not check one anyway."
    },
    hash: {
      name: "Hash & HMAC",
      blurb: "MD5, SHA-1/256/384/512, CRC32 and HMAC.",
      sampleIn: "dockdev",
      sampleOut: "1570b29571a4542652b0643f326c1e01bc0554b8a95f2ab2c254ad6c7fa7bdb6",
      note: "SHA-256 of the word dockdev. The app also computes the other hashes and HMAC, on your PC."
    },
    masker: {
      name: "Data Masker",
      blurb: "Find and mask personal data before you share it.",
      seeded: true,
      note: "No sample is run here. The app looks for contact details, payment cards, national IDs, network identifiers, secrets, locations and key-only values, then masks them. It does not log the text or the findings. It does not make a document compliant with any law."
    },
    text: {
      name: "Text Toolkit",
      blurb: "Case conversion, sorting, dedupe and escaping."
    },
    diff: {
      name: "Text Diff",
      blurb: "Compare two texts line by line.",
      seeded: true,
      note: "Both sides stay in the window. Nothing is uploaded."
    },
    regex: {
      name: "Regex Tester",
      blurb: "Test .NET regular expressions with live matches.",
      note: "Patterns run with a match timeout, off the UI thread. A pattern that runs too long is a result, not a hang."
    },
    uuid: {
      name: "UUID Generator",
      blurb: "Generate v4 and v7 UUIDs in bulk."
    },
    password: {
      name: "Password Generator",
      blurb: "Cryptographically random passwords, with an entropy readout.",
      note: "This page will not invent a password and show it to you."
    },
    lorem: {
      name: "Lorem Ipsum",
      blurb: "Generate placeholder words, sentences or paragraphs."
    },
    color: {
      name: "Colour Converter",
      blurb: "Convert between hex, RGB, HSL and HSV, with WCAG contrast.",
      sampleIn: "#0071e3",
      sampleOut: "rgb(0, 113, 227)",
      note: "The blue used for actions on this site, written as RGB. The app also reports WCAG contrast."
    },
    timestamp: {
      name: "Timestamp Converter",
      blurb: "Convert between epoch, ISO 8601 and local time.",
      seeded: true,
      sampleIn: "1700000000",
      sampleOut: "2023-11-14T22:13:20Z",
      note: "Unix seconds, in UTC. The app also shows local time."
    },
    cron: {
      name: "Cron Parser",
      blurb: "Read a cron expression back in English and see its next runs.",
      sampleIn: "0 9 * * 1-5",
      note: "The app explains the expression and lists the next runs. This page does not guess that sentence."
    },
    number: {
      name: "Number Base",
      blurb: "Decimal, hex, binary, octal and bitwise operations.",
      sampleIn: "255",
      sampleOut: "FF",
      note: "255 in hexadecimal. The app also shows binary, octal and bitwise operations."
    }
  };

  var items = Array.prototype.slice.call(dock.querySelectorAll("[data-tool]"));
  var glyphs = Array.prototype.slice.call(dock.querySelectorAll(".dock-item"));
  var catalog = Array.prototype.slice.call(document.querySelectorAll(".catalog button"));
  var nameEl = document.getElementById("tool-name");
  var blurbEl = document.getElementById("tool-blurb");
  var flagEl = document.getElementById("tool-flag");
  var pairEl = document.getElementById("tool-pair");
  var inEl = document.getElementById("sample-in");
  var outEl = document.getElementById("sample-out");
  var noteEl = document.getElementById("sample-note");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var frame = 0;

  function select(id) {
    var tool = tools[id];
    if (!tool) return;
    items.forEach(function (item) {
      item.setAttribute("aria-pressed", item.getAttribute("data-tool") === id ? "true" : "false");
    });
    catalog.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-tool") === id ? "true" : "false");
    });
    nameEl.textContent = tool.name;
    blurbEl.textContent = tool.blurb;
    flagEl.hidden = !tool.seeded;
    if (tool.sampleIn) {
      pairEl.hidden = false;
      inEl.textContent = tool.sampleIn;
      outEl.textContent = tool.sampleOut || "";
      outEl.parentElement.hidden = !tool.sampleOut;
    } else {
      pairEl.hidden = true;
    }
    noteEl.hidden = !tool.note;
    noteEl.textContent = tool.note || "";
  }

  items.forEach(function (item) {
    item.addEventListener("click", function () {
      select(item.getAttribute("data-tool"));
    });
  });

  catalog.forEach(function (button) {
    button.addEventListener("click", function () {
      select(button.getAttribute("data-tool"));
    });
  });

  dock.addEventListener("keydown", function (event) {
    var current = items.findIndex(function (item) {
      return item.getAttribute("aria-pressed") === "true";
    });
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    var next = event.key === "ArrowRight" ? current + 1 : current - 1;
    if (next < 0) next = items.length - 1;
    if (next >= items.length) next = 0;
    items[next].focus();
    select(items[next].getAttribute("data-tool"));
  });

  dock.addEventListener("pointermove", function (event) {
    if (reduce.matches) return;
    cancelAnimationFrame(frame);
    var x = event.clientX;
    frame = requestAnimationFrame(function () {
      glyphs.forEach(function (item) {
        var rect = item.getBoundingClientRect();
        var distance = Math.abs(x - (rect.left + rect.width / 2));
        var influence = Math.max(0, 1 - distance / 110);
        var scale = 1 + influence * 0.55;
        item.style.transform = "scale(" + scale.toFixed(3) + ")";
        item.style.zIndex = String(Math.round(influence * 10));
      });
    });
  });

  dock.addEventListener("pointerleave", function () {
    glyphs.forEach(function (item) {
      item.style.transform = "";
      item.style.zIndex = "";
    });
  });

  var search = document.getElementById("tool-search");
  var empty = document.getElementById("search-empty");
  if (search) {
    search.addEventListener("input", function () {
      var query = search.value.trim().toLowerCase();
      var shown = 0;
      catalog.forEach(function (button) {
        var haystack = (button.textContent + " " + (button.getAttribute("data-alias") || "")).toLowerCase();
        var match = !query || haystack.indexOf(query) !== -1;
        button.parentElement.hidden = !match;
        if (match) shown += 1;
      });
      document.querySelectorAll(".tool-group").forEach(function (group) {
        group.hidden = !group.querySelector(".catalog li:not([hidden])");
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }
}

function initFeedback(form) {
  var status = document.getElementById("form-status");
  var message = document.getElementById("message");
  var composed = document.getElementById("composed");
  var composedBody = document.getElementById("composed-body");
  var copy = document.getElementById("copy-message");

  function read() {
    return {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      type: document.getElementById("type").value,
      message: message.value.trim()
    };
  }

  function letter(fields) {
    var lines = ["Type: " + fields.type, ""];
    if (fields.name) lines.push("Name: " + fields.name);
    if (fields.email) lines.push("Email: " + fields.email);
    lines.push("", fields.message, "", "Sent from the dockdev website feedback page.");
    return lines.join("\n");
  }

  function fail(text) {
    status.textContent = text;
    status.classList.add("is-error");
    message.setAttribute("aria-invalid", "true");
    message.focus();
  }

  function showLetter(text) {
    composed.hidden = false;
    composedBody.value = text;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.classList.remove("is-error");
    var fields = read();
    if (!fields.message) {
      fail("Write a message first. A blank note cannot be sent.");
      return;
    }
    message.removeAttribute("aria-invalid");
    var body = letter(fields);
    var subject = "dockdev " + fields.type.toLowerCase();
    var href = "mailto:dev@framedparadox.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    showLetter(body);
    if (href.length > 1800) {
      status.textContent = "That note is too long for a mail link. Copy it below and send it to dev@framedparadox.com.";
      return;
    }
    status.textContent = "Opening your mail app. If nothing opens, the note is below — copy it and send it to dev@framedparadox.com.";
    window.location.href = href;
  });

  document.getElementById("open-issue").addEventListener("click", function () {
    status.classList.remove("is-error");
    var fields = read();
    if (!fields.message) {
      fail("Write a message first. A GitHub issue needs one.");
      return;
    }
    message.removeAttribute("aria-invalid");
    var body = letter(fields);
    var title = "dockdev " + fields.type.toLowerCase() + ": " + fields.message.slice(0, 72);
    var url = "https://github.com/framedparadox/dockdev/issues/new?title=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
    showLetter(body);
    status.textContent = "Opening a new GitHub issue with this note.";
    window.open(url, "_blank", "noopener");
  });

  copy.addEventListener("click", function () {
    var text = composedBody.value;
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        status.classList.remove("is-error");
        status.textContent = "Copied.";
      }, function () {
        composedBody.focus();
        composedBody.select();
        status.textContent = "Select the note and copy it.";
      });
    } else {
      composedBody.focus();
      composedBody.select();
      status.textContent = "Select the note and copy it.";
    }
  });
}
