(function () {
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  var active = "All";
  var query = "";

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function list(items) {
    var ul = el("ul");
    items.forEach(function (t) { ul.appendChild(el("li", "", t)); });
    return ul;
  }
  function ext(text, url) {
    var a = el("a", "", text + " â†—");
    a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    return a;
  }
  function row(cells) {
    var tr = el("tr");
    cells.forEach(function (c) { tr.appendChild(el("td", "", c)); });
    return tr;
  }

  $("date").textContent = "Reporting date: " + S.reportDate;
  $("srcLink").href = S.source.url;
  $("srcLink").textContent = "Primary source: " + S.source.label;

  // Priorities, ordered by priority number
  S.announcements
    .filter(function (a) { return a.priority > 0; })
    .sort(function (a, b) { return a.priority - b.priority; })
    .forEach(function (a) {
      var tr = row([String(a.priority), "", S.priorityWhy[a.priority]]);
      var link = el("a", "", a.title);
      link.href = "#" + a.id;
      tr.children[1].appendChild(link);
      $("prioBody").appendChild(tr);
    });

  // Priority details: what / why / benefits
  Object.keys(S.priorityDetails).forEach(function (k) {
    var d = S.priorityDetails[k];
    var a = S.announcements.filter(function (x) { return x.priority === Number(k); })[0];
    var box = el("div", "pd");
    box.appendChild(el("h3", "pd-title", k + ". " + a.title));
    var w = el("div", "blk"); w.appendChild(el("h3", "", "What is it?")); w.appendChild(el("p", "", d.what)); box.appendChild(w);
    var y = el("div", "blk"); y.appendChild(el("h3", "", "Why has it been added?")); y.appendChild(el("p", "", d.why));
    if (d.whyNote) y.appendChild(el("p", "callout", d.whyNote));
    box.appendChild(y);
    var b = el("div", "blk"); b.appendChild(el("h3", "", "How can partners benefit?")); b.appendChild(list(d.benefits)); box.appendChild(b);
    $("prioDetails").appendChild(box);
  });
  $("prioDetails").appendChild(el("p", "callout", S.priorityTakeaway));
  // Filters
  var types = ["All"];
  S.announcements.forEach(function (s) {
    s.types.forEach(function (t) { if (types.indexOf(t) < 0) types.push(t); });
  });
  types.forEach(function (t) {
    var b = el("button", "chip" + (t === "All" ? " on" : ""), t);
    b.type = "button";
    b.addEventListener("click", function () {
      active = t;
      Array.prototype.forEach.call($("filters").children, function (c) {
        c.classList.toggle("on", c.textContent === t);
      });
      render();
    });
    $("filters").appendChild(b);
  });
  $("search").addEventListener("input", function (e) {
    query = e.target.value.trim().toLowerCase();
    render();
  });

  function matches(s) {
    if (active !== "All" && s.types.indexOf(active) < 0) return false;
    if (!query) return true;
    var hay = [s.title, s.group, s.status, s.opportunity, s.note || ""]
      .concat(s.launched, s.changed, s.types).join(" ").toLowerCase();
    return hay.indexOf(query) >= 0;
  }

  function block(label, cls, content) {
    var d = el("div", "blk " + cls);
    d.appendChild(el("h3", "", label));
    d.appendChild(content);
    return d;
  }

  function render() {
    var box = $("sections"), toc = $("toc");
    box.innerHTML = ""; toc.innerHTML = "";
    var n = 0, lastGroup = null;
    S.announcements.forEach(function (s, i) {
      if (!matches(s)) return;
      n++;
      var li = el("li"); var a = el("a", "", s.title);
      a.href = "#" + s.id; li.appendChild(a); toc.appendChild(li);

      if (s.group !== lastGroup) {
        box.appendChild(el("h2", "group", s.group));
        lastGroup = s.group;
      }
      var card = el("section", "card"); card.id = s.id;
      var head = el("div", "head");
      head.appendChild(el("span", "num", String(i + 1)));
      var h = el("div"); h.appendChild(el("h2", "", s.title));
      if (s.date) h.appendChild(el("p", "sub", s.date));
      head.appendChild(h);
      head.appendChild(el("span", "tag", s.status));
      card.appendChild(head);

      var cols = el("div", "cols");
      if (s.launched.length) cols.appendChild(block("What AWS launched", "launched", list(s.launched)));
      if (s.changed.length) cols.appendChild(block("What changed", "changed", list(s.changed)));
      card.appendChild(cols);

      if (s.note) card.appendChild(el("p", "callout", s.note));
      var opp = el("p", "", s.opportunity);
      card.appendChild(block("Partner opportunity", "opp", opp));

      var meta = el("div", "meta");
      meta.appendChild(el("span", "lbl", "Relevant for:"));
      s.types.forEach(function (t) { meta.appendChild(el("span", "pill", t)); });
      card.appendChild(meta);

      var links = el("div", "links");
      links.appendChild(el("span", "lbl", "Official sources:"));
      s.links.forEach(function (l) { links.appendChild(ext(l[0], l[1])); });
      card.appendChild(links);
      box.appendChild(card);
    });
    $("empty").hidden = n > 0;
  }

  S.timeline.forEach(function (r) {
    var li = el("li"); li.appendChild(el("strong", "", r[0] + ": "));
    li.appendChild(document.createTextNode(r[1])); $("timeList").appendChild(li);
  });
  $("summaryText").textContent = S.summary;
  S.verification.forEach(function (t) { $("verifList").appendChild(el("li", "", t)); });

  render();
})();




