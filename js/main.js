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
      var data = {
        name: f.name.value.trim(),
        company: f.company.value.trim(),
        email: f.email.value.trim(),
        country: f.country.value.trim(),
        product: f.product.value,
        quantity: f.qty.value.trim(),
        details: f.msg.value.trim(),
        _subject: "Quote request: " + f.product.value + " (" + f.company.value.trim() + ")",
        _replyto: f.email.value.trim(),
        _template: "table"
      };
      var btnEl = form.querySelector("button[type=submit]");
      btnEl.disabled = true;
      btnEl.textContent = "Sending…";
      note.classList.remove("error");

      fetch("https://formsubmit.co/ajax/" + EMAIL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (String(res.success) !== "true") throw new Error(res.message || "failed");
          form.reset();
          btnEl.textContent = "Inquiry sent";
          note.textContent = "Thank you. Your inquiry has been received and a merchandiser will reply within 48 business hours.";
        })
        .catch(function () {
          btnEl.disabled = false;
          btnEl.textContent = "Send inquiry";
          note.classList.add("error");
          note.innerHTML = "";
          note.appendChild(document.createTextNode("Sorry, that didn't go through. Please email "));
          var a = document.createElement("a");
          a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(data._subject) +
            "&body=" + encodeURIComponent(
              "Name: " + data.name + "\nCompany: " + data.company + "\nEmail: " + data.email +
              "\nCountry: " + data.country + "\nProduct: " + data.product + "\nQuantity: " + data.quantity + "\n\n" + data.details);
          a.textContent = EMAIL;
          note.appendChild(a);
          note.appendChild(document.createTextNode(" or message us on WhatsApp."));
        });
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
