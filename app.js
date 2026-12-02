// app.js — builds the project cards and the detail dialog from projects.js.
// You should not need to edit this file to change content: edit projects.js.

(function () {
  function imageHtml(p) {
    if (p.image.indexOf("diagram:") === 0) { return DIAGRAMS[p.image.slice(8)]; }
    var src = p.image.indexOf("img:") === 0 ? IMAGES[p.image.slice(4)] : p.image;
    var fit = p.fit === "contain" ? "object-fit:contain;background:#f4f7f9" : "object-fit:cover";
    return '<img src="' + src + '" alt="' + p.imageAlt + '" loading="lazy" style="width:100%;height:100%;' + fit + ';display:block">';
  }
  function chipHtml(skills) {
    return '<span class="chips">' + skills.map(function (s) {
      return '<span class="chip' + (s.ds ? " ds" : "") + '">' + s.text + "</span>";
    }).join("") + "</span>";
  }
  function cardHtml(p, featured) {
    return '<button class="proj' + (featured ? " featured" : "") + '" data-p="' + p.id + '" type="button">'
      + '<span class="thumb">' + imageHtml(p) + "</span>"
      + '<span class="body">'
      + (featured ? '<span class="feat-star">Featured</span>' : "")
      + '<span class="year">' + p.years + "</span>"
      + "<h3>" + p.title + "</h3>"
      + '<p class="sum">' + p.summary + "</p>"
      + chipHtml(p.skills)
      + '<span class="more">More info &rarr;</span></span></button>';
  }

  // Publication thumbnails: any <img data-pubimg="key"> in the static
  // Publications section gets its picture from images.js.
  document.querySelectorAll("img[data-pubimg]").forEach(function (img) {
    var src = IMAGES[img.dataset.pubimg];
    if (src) { img.src = src; }
  });

  // Featured projects, in the order they appear in PROJECTS.
  document.getElementById("featured-grid").innerHTML =
    PROJECTS.filter(function (p) { return p.featured; })
      .map(function (p) { return cardHtml(p, true); }).join("");

  // Work in progress.
  document.getElementById("wip-list").innerHTML =
    WORK_IN_PROGRESS.map(function (w) {
      var link = w.link ? '<p><a href="' + w.link.href + '">' + w.link.text + "</a></p>" : "";
      return '<div class="card"><h3>' + w.title + ' <span class="pill type">' + w.status + "</span></h3><p>" + w.text + "</p>" + link + "</div>";
    }).join("");

  // All projects, in chronological order, grouped under their era headings.
  var eras = [];
  PROJECTS.forEach(function (p) { if (eras.indexOf(p.era) < 0) { eras.push(p.era); } });
  document.getElementById("project-list").innerHTML = eras.map(function (era) {
    var cards = PROJECTS.filter(function (p) { return p.era === era; })
      .map(function (p) { return cardHtml(p, false); }).join("");
    return '<div class="yearhead">' + era + '</div><div class="proj-grid">' + cards + "</div>";
  }).join("");

  // Detail dialog.
  var dlg = document.getElementById("detail");
  var dTitle = document.getElementById("d-title");
  var dBody = document.getElementById("d-body");
  document.querySelectorAll(".proj").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var p = PROJECTS.filter(function (x) { return x.id === btn.dataset.p; })[0];
      if (!p) { return; }
      var thumb = btn.querySelector(".thumb");
      var isSvg = thumb && thumb.innerHTML.indexOf("<svg") !== -1;
      dTitle.textContent = p.title;
      var html = "";
      if (thumb) {
        var thumbHtml = thumb.innerHTML.replace(/height:100%/g, "height:auto;max-height:320px");
        html += isSvg ? '<div class="hero-svg">' + thumbHtml + "</div>"
                      : "<div>" + thumbHtml + "</div>";
        html += isSvg ? '<p class="meta">Diagram drawn for this page, not data.</p>' : "";
      }
      html += '<p class="meta">' + p.years + " &middot; " + p.kind + "</p>";
      html += chipHtml(p.skills);
      if (p.imageCaption) { html += '<p class="meta">Image: ' + p.imageCaption + "</p>"; }
      html += p.body;
      if (p.code) {
        html += '<p class="snippet-label">Code</p><pre>'
          + p.code.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</pre>";
      }
      dBody.innerHTML = html;
      dlg.showModal();
    });
  });
  document.getElementById("d-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) { dlg.close(); } });
})();
