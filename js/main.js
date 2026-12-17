(function () {
  var D = window.DATA, P = D.personal, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = "en", theme = "dark", filter = "all", wa = "https://wa.me/" + P.whatsapp;
  try { lang = localStorage.getItem("lang") || "en"; theme = localStorage.getItem("theme") || "dark"; } catch (e) {}
  var T = function (k) { return D.t[lang][k]; };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function renderStatic() {
    document.documentElement.lang = lang; document.documentElement.dataset.theme = theme;
    $$("[data-i18n]").forEach(function (e) { e.textContent = T(e.dataset.i18n); });
    $("#lang").textContent = lang === "en" ? "বাংলা" : "EN";
    $$(".cv").forEach(function (a) { if (P.cvUrl) { a.href = P.cvUrl; a.hidden = false; } });
    $$(".social").forEach(function (u) { u.innerHTML = ""; D.social.filter(function (s) { return s.url; }).forEach(function (s) {
      var li = el("li"), a = el("a", "", s.label); a.href = s.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", s.label); li.appendChild(a); u.appendChild(li); }); });
    $("#exp").textContent = $("#exp2").textContent = P.experience; $("#loc").textContent = P.location; $("#loc2").textContent = P.location;
    [["#mailLink", "#mailLink2"], ["#waLink", "#waLink2"]].forEach(function (p, i) { p.forEach(function (s) { var a = $(s); a.textContent = i ? P.whatsappDisplay : P.email; a.href = i ? wa : "mailto:" + P.email; }); });
    $("#wa").href = wa; $("#yr").textContent = new Date().getFullYear();
    var ph = $("#photo"); ph.innerHTML = P.photo ? '<img src="' + P.photo + '" alt="Faiza Islam portrait" fetchpriority="high">' : "<div>" + T("photoPh") + "<br><small>js/data.js</small></div>";
    $("#fnav").innerHTML = $$("#menu a").map(function (a) { return '<li><a href="' + a.getAttribute("href") + '">' + a.textContent + "</a></li>"; }).join("");
  }
  function renderLists() {
    $("#skillList").innerHTML = ""; D.skills.filter(function (s) { return s.items.length; }).forEach(function (s) {
      $("#skillList").appendChild(el("div", "card", "<h3 class='serif'>" + s.cat + "</h3><div class='tags'>" + s.items.map(function (i) { return "<span class='tag'>" + i + "</span>"; }).join("") + "</div>")); });
    $("#serviceList").innerHTML = ""; D.services.forEach(function (s, i) {
      $("#serviceList").appendChild(el("article", "card", "<span class='num'>" + String(i + 1).padStart(2, "0") + "</span><h3 class='serif'>" + (lang === "bn" ? s[1] : s[0]) + "</h3><p>" + s[2] + "</p><a class='gold' href='#contact'>" + T("learnMore") + " →</a>")); });
    var sel = $("#svcSel"), cur = sel.value; sel.innerHTML = D.services.map(function (s) { return "<option>" + s[0] + "</option>"; }).join(""); if (cur) sel.value = cur;
    $("#filters").innerHTML = ""; ["all"].concat(D.categories).forEach(function (c) {
      var b = el("button", "", c === "all" ? T("all") : c); b.setAttribute("aria-pressed", String(filter === c)); b.onclick = function () { filter = c; renderLists(); }; $("#filters").appendChild(b); });
    var list = $("#projectList"); list.innerHTML = ""; var shown = D.projects.filter(function (p) { return filter === "all" || p.category === filter; });
    if (!shown.length) list.appendChild(el("p", "empty mute", T("empty")));
    shown.forEach(function (p) { var b = el("button", "card proj", "<div class='im'><img loading='lazy' alt=''></div><div class='tx'><p class='eyebrow s'></p><h3 class='serif'></h3><p class='small'></p><span class='gold'>" + T("viewProject") + " →</span></div>");
      $("img", b).src = p.image; $("img", b).alt = p.title; $(".eyebrow", b).textContent = p.category.toUpperCase(); $("h3", b).textContent = p.title; $(".small", b).textContent = p.tools.join(" · ");
      b.onclick = function () { var d = $("#dlg"); $("img", d).src = p.image; $("img", d).alt = p.title; $(".eyebrow", d).textContent = p.category.toUpperCase(); $("h3", d).textContent = p.title; $(".mute", d).textContent = p.description; $(".small", d).textContent = p.tools.join(" · "); d.showModal(); }; list.appendChild(b); });
    $("#faqList").innerHTML = D.faq.map(function (f, i) { return "<details" + (i ? "" : " open") + "><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("");
  }
  function render() { renderStatic(); renderLists(); }

  $("#lang").onclick = function () { lang = lang === "en" ? "bn" : "en"; try { localStorage.setItem("lang", lang); } catch (e) {} render(); };
  $("#theme").onclick = function () { theme = theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", theme); } catch (e) {} document.documentElement.dataset.theme = theme; };
  $("#burger").onclick = function () { var o = $("#menu").classList.toggle("open"); this.setAttribute("aria-expanded", o); };
  $$("#menu a").forEach(function (a) { a.onclick = function () { $("#menu").classList.remove("open"); }; });
  $("#dlg .btn").onclick = function () { $("#dlg").close(); };
  $("#dlg").addEventListener("click", function (e) { if (e.target === this) this.close(); });

  function go(kind) {
    var f = $("#form"), d = {}; ["name", "email", "subject", "service", "message"].forEach(function (k) { d[k] = f.elements[k].value.trim(); });
    var er = {}; if (!d.name) er.name = T("req"); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) er.email = T("badEmail"); if (!d.subject) er.subject = T("req"); if (d.message.length < 10) er.message = T("short");
    ["name", "email", "subject", "message"].forEach(function (k) { f.elements[k].nextElementSibling.textContent = er[k] || ""; });
    if (Object.keys(er).length) return;
    var body = "Name: " + d.name + "\nEmail: " + d.email + "\nService: " + d.service + "\n\n" + d.message;
    if (kind === "email") location.href = "mailto:" + P.email + "?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(body);
    else window.open(wa + "?text=" + encodeURIComponent(d.subject + "\n\n" + body), "_blank", "noopener,noreferrer");
    $("#status").textContent = T("ok");
  }
  $("#form").addEventListener("submit", function (e) { e.preventDefault(); go("email"); });
  $("#waBtn").onclick = function () { go("wa"); };

  render();
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .1 });
    $$(".rv").forEach(function (e) { io.observe(e); });
    var so = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) $$("#menu a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); }); }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section").forEach(function (s) { so.observe(s); });
  } else $$(".rv").forEach(function (e) { e.classList.add("in"); });
})();
