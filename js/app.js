/* 75ocial community forum - one small file.
   No cookies, no localStorage, no network calls. Everything below is static
   data shipped with the site; user input never leaves the page except when the
   author chooses to open GitHub or their mail app. */
(() => {
  "use strict";

  const BOARD = {
    name: "75ocial",
    repo: "75ocial/75ocial.github.io",
    issueUrl: "https://github.com/75ocial/75ocial.github.io/issues/new",
    email: "75ocial@nevermailme.com",
    sections: [
      { slug: "announcements", name: "Announcements", desc: "What changed on the board, and why." },
      { slug: "research", name: "Research", desc: "Findings, teardowns and sources worth keeping." },
      { slug: "toolbox", name: "Toolbox", desc: "Tools and scripts, with the caveats that matter." },
      { slug: "field-notes", name: "Field notes", desc: "Short observations from real work." },
      { slug: "opsec", name: "OPSEC", desc: "Hygiene, compartmenting and threat models." },
      { slug: "requests", name: "Requests", desc: "Ask for a tool, a dataset or a second pair of eyes." },
      { slug: "meta", name: "Meta", desc: "How this board runs, and what it refuses." },
    ],
    threads: [
      { n: 1, prefix: "Announcement", title: "Welcome to 75ocial: read freely, post with GitHub", section: "announcements", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["welcome", "meta"], access: "free", summary: "This is a public board for developers and hackers. Every thread is a GitHub issue; the site is a read-only rendering of the ones marked published. Reading needs no account. Writing needs GitHub, because GitHub is the identity layer - there is no login to phish and no database to breach." },
      { n: 2, prefix: "Guide", title: "A collection plan that survives contact with the target", section: "research", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["osint", "methodology"], access: "free", summary: "Most OSINT projects fail for a boring reason: nobody wrote down what done means before the first search. A collection plan is that note - one question per line, the source, the artifact, a confidence level and the gap that would change your mind. It doubles as the write-up outline at the end." },
      { n: 3, prefix: "Tool", title: "atlas: 6,768 security resources in one index", section: "toolbox", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["osint", "threat-intel"], access: "free", summary: "A curated index of OSINT, threat-intelligence and privacy resources, deduplicated and reviewed, rendered client-side from one JSON file. No account, no tracking, no external requests. Useful when a case lands in an unfamiliar area and your usual source is down." },
      { n: 4, prefix: "Guide", title: "Reading a phishing kit without getting phished", section: "research", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["phishing", "malware"], access: "free", summary: "A phishing kit is a small web app with a big opinion about who is in danger. Read it in a disposable VM with no shared clipboard, no credentials and no network. Hash the archive, look for mailers and bot tokens, then follow the includes. Publish hashes and defanged IOCs, never working drop addresses or victim data." },
      { n: 5, prefix: "Field notes", title: "What an onion service leaks before you visit it", section: "field-notes", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["tor", "privacy"], access: "free", summary: "An .onion address hides where the server is. It says nothing about you. Browser fingerprint, clock and locale, traffic shape, and your own habits all leak before the page loads. Separate Tor Browser profiles per case, never log in, and archive pages as text with a UTC timestamp." },
      { n: 6, prefix: "OPSEC", title: "Compartmenting research accounts across machines", section: "opsec", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["opsec", "identity"], access: "free", summary: "One laptop with one browser is not compartmentation. One identity per compartment: separate VM or machine, separate browser profile, separate password vault, structurally different email aliases, and never a shared payment method. Name the compartment before each session; boring process beats clever process." },
      { n: 7, prefix: "Tool", title: "tools: five small utilities on one page", section: "toolbox", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["tools", "offline"], access: "free", summary: "Small utilities we kept rewriting: log and JSON massaging, JWT forging for your own auth flow, link cleaning, indicator defanging. One static page, strict CSP, no third-party assets, no network calls. Everything runs in your browser tab." },
      { n: 8, prefix: "Request", title: "Looking for open sandbox comparison notes", section: "requests", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["malware", "sandbox"], access: "free", summary: "Comparing open and free-tier malware sandboxes for a small lab. Care about report quality, API access, retention and whether submission metadata ends up in a public report. Reply with the sandbox, what stood out and one gotcha. Hashes only, no live samples." },
      { n: 9, prefix: "Guide", title: "Writing a thread that actually gets answered", section: "meta", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["writing", "help"], access: "free", summary: "Give a reader everything needed to reproduce your situation: the goal, what you tried with exact errors, expected versus actual, what you ruled out, and the smallest reproduction. Search first, strip secrets, and edit the thread when you learn the answer." },
      { n: 10, prefix: "Release", title: "masklog 0.1: pull indicators out of logs offline", section: "toolbox", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["release", "iocs"], access: "free", summary: "A small offline extractor for URLs, domains, IPs, hashes and emails in raw logs. Deduplicates, optionally defangs, and emits JSON. Single binary, no network code - your log lines stay on your disk. It extracts; it does not judge." },
      { n: 11, prefix: "Field notes", title: "Three DNS habits that make investigations cheaper", section: "field-notes", author: "ovulndeveloper", date: "2026-12-06", replies: 0, tags: ["dns", "osint"], access: "free", summary: "Resolve from more than one place; keep the history, not just today's answer; read the whole zone (MX, TXT, NS, CAA) rather than one record. Record the TTL and timestamp - a TTL that moved overnight is a clue about a migration or a cover-up." },
      { n: 12, prefix: "Supporter", title: "Running a Tor-only research VM: the 2026 build", section: "opsec", author: "ovulndeveloper", date: "2026-12-05", replies: 0, tags: ["supporter", "tor"], access: "paid", summary: "Supporters only. A step-by-step build of the isolated Tor research VM used for this board's onion work, with the resource limits and snapshot discipline that keep cases separate." },
      { n: 13, prefix: "Supporter", title: "Onion search engines: a 2026 field test", section: "research", author: "ovulndeveloper", date: "2026-12-04", replies: 0, tags: ["supporter", "onion"], access: "paid", summary: "Supporters only. Seven onion search engines tested against the same five queries, with freshness, dead-link rate and the observations that do not belong in a public post." },
    ],
    shop: [
      {
        id: "supporter",
        name: "Supporter",
        kind: "Membership",
        price: "$8 / month",
        desc: "Keeps the board, the tools and the writing going. Includes read access to the supporters-only repository, where the paid threads live.",
        includes: ["Supporters-only repository access", "Paid threads and field tests", "Your name on the supporters page, if you want it"],
        checkout: null,
        cta: "Checkout soon",
      },
      {
        id: "field-manual",
        name: "Field Manual",
        kind: "Digital download - PDF",
        price: "$12",
        desc: "The 75ocial field manual: collection plans, compartmenting, the phishing-kit teardown checklist and the DNS/OSINT habits that actually pay off.",
        includes: ["PDF, A5, ~120 pages", "Lifetime updates", "Delivered by the checkout provider"],
        checkout: null,
        cta: "Checkout soon",
      },
      {
        id: "atlas-snapshot",
        name: "atlas snapshot",
        kind: "Dataset - free",
        price: "Free",
        desc: "The full 6,768-entry security resource index as one JSON file, with categories, hosts and descriptions. No account needed.",
        includes: ["JSON export", "CC-style reuse under the repository licence", "Updated when the upstream index is"],
        checkout: "https://apt-6.github.io/atlas/",
        cta: "Open atlas",
      },
    ],
  };

  /* ------------------------------------------------------------- utilities */
  const escape = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
  const sectionName = (slug) => (BOARD.sections.find((s) => s.slug === slug) || { name: slug }).name;
  const initials = (login) => String(login || "anon").slice(0, 2).toUpperCase();
  const shortDate = (iso) => {
    const date = new Date(iso + "T00:00:00Z");
    return isNaN(date) ? iso : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  };
  const prefix = (value) => value ? `<span class="prefix">${escape(value)}</span> ` : "";
  const tags = (list) => (list || []).map((tag) => `<span class="tag">${escape(tag)}</span>`).join("");
  const threadUrl = (thread) => `thread.html?id=${thread.n}`;
  const byNewest = (list) => list.slice().sort((a, b) => b.n - a.n);

  /* ---------------------------------------------------------------- chrome */
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const masthead = toggle.closest(".masthead");
      const open = masthead.dataset.open !== "true";
      masthead.dataset.open = String(open);
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------ topic rows */
  const topicRow = (thread) => `<li class="topic">
  <div class="topic-main">
    <a class="topic-title" href="${threadUrl(thread)}">${prefix(thread.prefix)}${escape(thread.title)}</a>
    <p class="topic-sub">${tags(thread.tags)}<span class="topic-author">by ${escape(thread.author)}</span></p>
  </div>
  <span class="topic-replies">${Number(thread.replies) || 0}<span class="sr"> replies</span></span>
  <span class="topic-last">${escape(shortDate(thread.date))}</span>
</li>`;

  const threadRow = (thread) => `<li class="thread-row">
  <div class="thread-main">
    <a class="thread-title" href="${threadUrl(thread)}">${prefix(thread.prefix)}${escape(thread.title)}</a>
    <p class="thread-meta">by ${escape(thread.author)} <span class="sep">&middot;</span> ${escape(shortDate(thread.date))} <span class="sep">&middot;</span> ${thread.access === "paid" ? "supporters" : "free"}</p>
  </div>
  <span class="thread-replies" title="replies">${Number(thread.replies) || 0}<span class="sr"> replies</span></span>
</li>`;

  /* ------------------------------------------------------------------ home */
  const topicList = document.getElementById("latest-topics");
  if (topicList) {
    const latest = byNewest(BOARD.threads).slice(0, 8);
    topicList.innerHTML = latest.map(topicRow).join("");
    const count = document.getElementById("topic-count");
    if (count) count.textContent = `${BOARD.threads.length} threads`;
    const replies = BOARD.threads.reduce((sum, thread) => sum + thread.replies, 0);
    const set = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = String(value); };
    set("stat-topics", BOARD.threads.length);
    set("stat-replies", replies);
    set("stat-sections", BOARD.sections.length);
    set("stat-tiers", BOARD.shop.length);
  }

  /* ------------------------------------------------------- section listing */
  function sectionBlock(section, limit) {
    const items = byNewest(BOARD.threads.filter((thread) => thread.section === section.slug));
    const shown = items.slice(0, limit || items.length);
    const latest = items[0];
    return `<section class="section">
  <div class="section-head">
    <div>
      <h2 class="section-name"><a href="categories.html#s-${escape(section.slug)}">${escape(section.name)}</a></h2>
      <p class="section-desc">${escape(section.desc)}</p>
    </div>
    <span class="section-count">${items.length}<span class="sr"> threads</span></span>
  </div>
  <p class="section-latest">${latest ? `latest: <a href="${threadUrl(latest)}">${escape(latest.title)}</a> <span class="sep">&middot;</span> ${escape(shortDate(latest.date))}` : "no threads yet"}</p>
  <ul class="thread-list">${shown.map(threadRow).join("") || '<li class="thread-row empty">Nothing published here yet.</li>'}</ul>
  ${items.length > shown.length ? `<a class="section-more" href="categories.html#s-${escape(section.slug)}">All ${escape(section.name.toLowerCase())} threads <span aria-hidden="true">&rarr;</span></a>` : ""}
</section>`;
  }

  const sectionIndex = document.getElementById("section-index");
  if (sectionIndex) sectionIndex.innerHTML = BOARD.sections.map((section) => sectionBlock(section, 2)).join("");

  const categoryIndex = document.getElementById("category-index");
  if (categoryIndex) categoryIndex.innerHTML = BOARD.sections.map((section) => sectionBlock(section)).join("");

  /* ---------------------------------------------------------------- thread */
  const threadView = document.getElementById("thread-view");
  if (threadView) {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const thread = BOARD.threads.find((item) => item.n === id);
    if (!thread) {
      threadView.innerHTML = `<div class="notice"><h1>Thread not found</h1><p>No thread with that number is published here. <a href="index.html">Back to the forum</a>.</p></div>`;
    } else {
      const issue = thread.access === "free" ? `${BOARD.issueUrl.replace("/new", "/" + thread.n)}` : null;
      const related = byNewest(BOARD.threads.filter((item) => item.section === thread.section && item.n !== thread.n && item.access === thread.access)).slice(0, 3);
      threadView.innerHTML = `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Forum</a> <span aria-hidden="true">/</span> <a href="categories.html#s-${escape(thread.section)}">${escape(sectionName(thread.section))}</a> <span aria-hidden="true">/</span> <span>#${thread.n}</span></nav>
<article class="thread">
  <header class="thread-head">
    <p class="kicker">${thread.prefix ? `<span class="prefix">${escape(thread.prefix)}</span>` : ""} thread #${thread.n}</p>
    <h1>${escape(thread.title)}</h1>
    <div class="thread-byline">
      <span class="avatar" aria-hidden="true">${escape(initials(thread.author))}</span>
      <span>${escape(thread.author)}</span>
      <span class="sep">&middot;</span>
      <span>${escape(sectionName(thread.section))}</span>
      <time datetime="${escape(thread.date)}">${escape(shortDate(thread.date))}</time>
    </div>
    <div class="tags thread-tags">${tags(thread.tags)}<span class="badge ${thread.access === "paid" ? "badge-paid" : "badge-free"}">${thread.access === "paid" ? "Supporters" : "Free"}</span></div>
  </header>
  ${thread.access === "paid" ? `<div class="gate">
    <h2>This thread is for supporters.</h2>
    <p>Paid threads live in a private GitHub repository, not on this public site. Payment is handled by an external provider; access is a GitHub invite. Nothing about you is stored here.</p>
    <a class="btn btn-red" href="shop.html">See the support tiers</a>
  </div>` : `<div class="thread-summary"><p>${escape(thread.summary)}</p></div>
  <footer class="thread-foot">
    <a class="btn btn-ghost" href="${issue}" target="_blank" rel="noopener">Permalink on GitHub <span aria-hidden="true">&#8599;</span></a>
    <a class="btn btn-red" href="${issue}#new_comment_field" target="_blank" rel="noopener">Reply on GitHub</a>
  </footer>`}
</article>
${related.length ? `<aside class="related"><h2>More in ${escape(sectionName(thread.section))}</h2><ul class="thread-list">${related.map(threadRow).join("")}</ul></aside>` : ""}`;
      document.title = `${thread.title} - 75ocial`;
    }
  }

  /* ------------------------------------------------------------------ shop */
  const shopGrid = document.getElementById("shop-grid");
  if (shopGrid) {
    shopGrid.innerHTML = BOARD.shop.map((product) => {
      const action = product.checkout
        ? `<a class="btn btn-red btn-sm" href="${escape(product.checkout)}" target="_blank" rel="noopener">${escape(product.cta)} <span aria-hidden="true">&#8599;</span></a>`
        : `<span class="btn btn-sm" aria-disabled="true">${escape(product.cta)}</span>`;
      return `<article class="card${product.checkout ? "" : " is-muted"}" id="p-${escape(product.id)}">
  <div class="card-top"><h2>${escape(product.name)}</h2><span class="card-kind">${escape(product.kind)}</span></div>
  <p>${escape(product.desc)}</p>
  <ul class="tier-list">${product.includes.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>
  <div class="card-actions"><span class="price">${escape(product.price)}</span>${action}</div>
</article>`;
    }).join("");
  }

  /* -------------------------------------------------------------- composer */
  const composeForm = document.getElementById("thread-form");
  if (composeForm) {
    const field = (id) => document.getElementById(id);
    const kind = field("f-kind");
    const title = field("f-title");
    const section = field("f-section");
    const tagInput = field("f-tags");
    const name = field("f-name");
    const body = field("f-body");
    const status = document.getElementById("compose-status");
    const previewTitle = document.getElementById("preview-title");
    const previewMeta = document.getElementById("preview-meta");
    const previewText = document.getElementById("preview-text");

    section.innerHTML = BOARD.sections.map((item) => `<option value="${escape(item.slug)}">${escape(item.name)}</option>`).join("");
    section.value = "research";

    const format = (value) => value
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>');

    const miniMarkdown = (text) => {
      const escaped = escape(text);
      const chunks = escaped.split(/```/);
      return chunks.map((chunk, index) => {
        if (index % 2) return `<pre><code>${chunk.replace(/^\n+|\n+$/g, "")}</code></pre>`;
        return chunk.split(/\n{2,}/).filter((block) => block.trim()).map((block) => {
          const lines = block.split("\n");
          if (lines.length === 1 && /^###\s+/.test(lines[0])) return `<h3>${format(lines[0].replace(/^###\s+/, ""))}</h3>`;
          return `<p>${lines.map((line) => /^###\s+/.test(line) ? `<h3>${format(line.replace(/^###\s+/, ""))}</h3>` : format(line)).join("<br>")}</p>`;
        }).join("");
      }).join("");
    };

    const paint = () => {      if (previewTitle) previewTitle.textContent = title.value.trim() ? `[${kind.value}] ${title.value.trim()}` : "Untitled thread";
      if (previewMeta) previewMeta.textContent = `${sectionName(section.value)} · ${tagInput.value.trim() || "no tags"} · ${name.value.trim() || "your GitHub name"}`;
      if (previewText) previewText.innerHTML = body.value.trim() ? miniMarkdown(body.value) : '<p class="preview-empty">Start typing; the preview appears here.</p>';
    };

    const issueBody = () => `### Section

${sectionName(section.value)}

### Tags

${tagInput.value.trim()}

### Post

${body.value.trim()}

### House rules

- [X] This is my own work, or I have the right to share it. No leaks, credential dumps, piracy or doxxing.
- [X] I understand this is public and that a maintainer will review it before it appears on the site.`;

    const say = (message) => { if (status) status.textContent = message; };

    const valid = () => {
      if (!title.value.trim()) { say("Give the thread a title first."); title.focus(); return false; }
      if (!body.value.trim()) { say("Write the post first - even one paragraph."); body.focus(); return false; }
      return true;
    };

    composeForm.addEventListener("submit", (event) => event.preventDefault());

    document.getElementById("btn-github").addEventListener("click", () => {
      if (!valid()) return;
      const url = `${BOARD.issueUrl}?title=${encodeURIComponent(`[${kind.value}] ${title.value.trim()}`)}&body=${encodeURIComponent(issueBody())}&labels=needs-review`;
      say("Opening GitHub. Your text goes to GitHub, not to this site.");
      window.open(url, "_blank", "noopener");
    });

    document.getElementById("btn-email").addEventListener("click", () => {
      if (!valid()) return;
      const subject = `[75ocial] [${kind.value}] ${title.value.trim()}`;
      const mailBody = `Name: ${name.value.trim() || "(optional)"}\nSection: ${sectionName(section.value)}\nTags: ${tagInput.value.trim() || "-"}\n\n${body.value.trim()}\n\n--\nPosted from the 75ocial composer. Please publish it under the name above or as anonymous.`;
      if (mailBody.length > 1800) say("Long post: some mail apps truncate long drafts. Consider GitHub, or email it directly to " + BOARD.email + ".");
      else say("Opening your mail app. Nothing was sent by this page.");
      window.location.href = `mailto:${BOARD.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
    });

    document.getElementById("btn-clear").addEventListener("click", () => {
      composeForm.reset();
      say("Cleared. Nothing was stored.");
      paint();
    });

    [kind, title, section, tagInput, name, body].forEach((node) => {
      node.addEventListener("input", paint);
      node.addEventListener("change", paint);
    });
    paint();
  }
})();
