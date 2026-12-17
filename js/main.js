// MB Global Apparels: mobile menu, quote form, footer year
(function () {
  var EMAIL = "info@mbglobalapparels.com";

  // Mobile menu
  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Quote form: opens the visitor's email app with the inquiry pre-filled
  var form = document.getElementById("quoteForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      ["name", "company", "email"].forEach(function (n) {
        var el = form.elements[n];
        var bad = !el.value.trim() || (n === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
        el.classList.toggle("invalid", bad);
        if (bad) ok = false;
      });
      if (!ok) {
        note.textContent = "Please fill in your name, company and a valid email.";
        note.classList.add("error");
        return;
      }
      var f = form.elements;
      var subject = "Quote request: " + f.product.value + " (" + f.company.value.trim() + ")";
      var body =
        "Name: " + f.name.value.trim() + "\n" +
        "Company: " + f.company.value.trim() + "\n" +
        "Email: " + f.email.value.trim() + "\n" +
        "Country: " + f.country.value.trim() + "\n" +
        "Product: " + f.product.value + "\n" +
        "Quantity: " + f.qty.value.trim() + "\n\n" +
        f.msg.value.trim() + "\n";
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      note.classList.remove("error");
      note.textContent = "Your email app should open now. If it doesn't, write to " + EMAIL + ".";
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
