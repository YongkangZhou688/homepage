// Opens paper figures in a full-size viewer. Without JavaScript,
// each figure link still opens the image file directly.
(function () {
  var viewer = document.querySelector(".viewer");
  if (!viewer || typeof viewer.showModal !== "function") return;

  var figure = viewer.querySelector(".viewer-figure");
  var closeButton = viewer.querySelector(".viewer-close");

  document.querySelectorAll("a.plate").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();

      var thumb = link.querySelector("img");
      var img = document.createElement("img");
      img.src = link.getAttribute("href");
      img.alt = thumb ? thumb.alt : "";

      var caption = document.createElement("figcaption");
      caption.textContent = link.dataset.caption || "";

      figure.replaceChildren(img, caption);
      viewer.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    viewer.close();
  });

  // Clicking the dimmed backdrop closes the viewer.
  viewer.addEventListener("click", function (event) {
    if (event.target !== viewer) return;
    var r = viewer.getBoundingClientRect();
    var inside = event.clientX >= r.left && event.clientX <= r.right &&
                 event.clientY >= r.top && event.clientY <= r.bottom;
    if (!inside) viewer.close();
  });
})();
