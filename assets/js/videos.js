/* =========================================================
   English Effect — free video classes (free-videos.html + home)
   Prothome shudhu YouTube er chobi dekhay (page druto khule).
   Click korle oi jaygay asol YouTube player chalu hoy.
   ========================================================= */
(function () {
  document.querySelectorAll("[data-yt]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-yt");
      if (!/^[\w-]{11}$/.test(id)) return;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      f.title = btn.getAttribute("aria-label") || "YouTube video";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      f.className = "vframe";
      btn.replaceWith(f);
    });
  });
})();
