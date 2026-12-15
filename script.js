(function () {
  var D = window.HOME;
  var STATUS = {
    active:  { label: "Active",  color: "var(--active)" },
    paused:  { label: "Paused",  color: "var(--paused)" },
    idea:    { label: "Idea",    color: "var(--idea)" },
    shipped: { label: "Shipped", color: "var(--shipped)" }
  };
  var ORDER = ["active", "paused", "idea", "shipped"];
  var state = { q: "", status: "all" };

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === "text") n.textContent = props[k];
      else if (k === "style") n.style.cssText = props[k];
      else n.setAttribute(k, props[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u) ? u : ""; }
  function link(l) {
    var href = safeUrl(l.url);
    return href ? el("a", { href: href, target: "_blank", rel: "noopener", text: l.label }) : null;
  }

  document.getElementById("owner").textContent = D.owner;
  document.title = D.owner + " — projects and agents";
  document.getElementById("tagline").textContent = D.tagline;
  document.getElementById("foot").textContent = "Edit data.js to update this page.";

  // Status board
  var counts = {};
  ORDER.forEach(function (s) { counts[s] = 0; });
  D.projects.forEach(function (p) { if (counts[p.status] !== undefined) counts[p.status]++; });
  var strip = el("div", { "class": "strip", role: "img",
    "aria-label": ORDER.map(function (s) { return counts[s] + " " + STATUS[s].label.toLowerCase(); }).join(", ") });
  ORDER.forEach(function (s) {
    if (counts[s]) strip.appendChild(el("span", { style: "flex-grow:" + counts[s] + ";background:" + STATUS[s].color }));
  });
  var legend = el("div", { "class": "legend" });
  ORDER.forEach(function (s) {
    legend.appendChild(el("span", {}, [
      el("b", { text: String(counts[s]), style: "color:" + STATUS[s].color }),
      document.createTextNode(" " + STATUS[s].label.toLowerCase())
    ]));
  });
  document.getElementById("board").append(strip, legend);

  // Filters
  var filters = document.getElementById("filters");
  ["all"].concat(ORDER).forEach(function (s) {
    var b = el("button", { type: "button", "aria-pressed": String(s === "all"),
      text: s === "all" ? "All" : STATUS[s].label });
    b.addEventListener("click", function () {
      state.status = s;
      Array.prototype.forEach.call(filters.children, function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      renderProjects();
    });
    filters.appendChild(b);
  });
  document.getElementById("q").addEventListener("input", function (e) {
    state.q = e.target.value.toLowerCase();
    renderProjects();
  });

  function renderProjects() {
    var rows = document.getElementById("rows");
    rows.textContent = "";
    var list = D.projects.filter(function (p) {
      if (state.status !== "all" && p.status !== state.status) return false;
      var hay = [p.name, p.summary, (p.stack || []).join(" "), (p.agents || []).join(" ")].join(" ").toLowerCase();
      return hay.indexOf(state.q) !== -1;
    }).sort(function (a, b) {
      return ORDER.indexOf(a.status) - ORDER.indexOf(b.status) || (b.updated || "").localeCompare(a.updated || "");
    });
    document.getElementById("empty").hidden = list.length > 0;

    list.forEach(function (p) {
      var st = STATUS[p.status] || STATUS.idea;
      var meta = el("div", { "class": "meta" });
      if (p.stack && p.stack.length)
        meta.appendChild(el("span", { "class": "chips" }, p.stack.map(function (s) { return el("span", { "class": "chip", text: s }); })));
      if (p.agents && p.agents.length) meta.appendChild(el("span", { text: "Agents: " + p.agents.join(", ") }));
      if (p.updated) meta.appendChild(el("span", { text: "Updated " + p.updated }));
      (p.links || []).forEach(function (l) { var a = link(l); if (a) meta.appendChild(a); });

      var body = el("div", {}, [
        el("h3", {}, [document.createTextNode(p.name), el("span", { "class": "badge", text: st.label })]),
        el("p", { text: p.summary }),
        meta,
        p.next ? el("p", { "class": "next" }, [el("strong", { text: "Next: " }), document.createTextNode(p.next)]) : null
      ]);
      rows.appendChild(el("li", { style: "--c:" + st.color }, [el("span", { "class": "tick" }), body]));
    });
  }

  function renderAgents() {
    var ul = document.getElementById("roster");
    D.agents.forEach(function (a) {
      var used = D.projects.filter(function (p) { return (p.agents || []).indexOf(a.name) !== -1; })
        .map(function (p) { return p.name; });
      var site = link({ label: "Open " + a.name, url: a.url });
      ul.appendChild(el("li", {}, [
        el("h3", { text: a.name }),
        el("p", { "class": "maker", text: a.maker }),
        el("dl", {}, [
          el("dt", { text: "Role" }), el("dd", { text: a.role }),
          el("dt", { text: "Use it for" }), el("dd", { text: a.useFor })
        ]),
        used.length ? el("p", { "class": "used", text: "Working on: " + used.join(", ") }) : null,
        site ? el("p", {}, [site]) : null
      ]));
    });
  }

  renderProjects();
  renderAgents();
})();
