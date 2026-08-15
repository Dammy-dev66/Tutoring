(function () {
  var bookingLinks = {
    "AP Psychology": {
      "trial:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=95402082",
      "trial:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=95402146",
      "single:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=95401962",
      "single:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=95402102",
      "six:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2253280",
      "six:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2253250",
      "twelve:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2253278",
      "twelve:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2253284"
    },
    "Elegant Essays": {
      "trial:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96953095",
      "trial:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96953108",
      "single:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96953069",
      "single:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96953086",
      "six:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260520",
      "six:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260522",
      "twelve:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260521",
      "twelve:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260523"
    },
    "AP English Language & Composition": {
      "trial:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96938198",
      "trial:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96938230",
      "single:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96938134",
      "single:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96938155",
      "six:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260524",
      "six:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260526",
      "twelve:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260525",
      "twelve:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260528"
    },
    "English Literature": {
      "trial:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96938820",
      "trial:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96938841",
      "single:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96938767",
      "single:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96938789",
      "six:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260529",
      "six:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260532",
      "twelve:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260531",
      "twelve:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260533"
    },
    "Essay Writing & College Apps": {
      "trial:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96952718",
      "trial:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96952729",
      "single:1:1": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96952697",
      "single:1:2": "https://app.acuityscheduling.com/schedule.php?owner=39765601&appointmentType=96952707",
      "six:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260534",
      "six:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260536",
      "twelve:1:1": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260535",
      "twelve:1:2": "https://app.acuityscheduling.com/catalog.php?owner=39765601&action=addCart&clear=1&id=2260537"
    }
  };

  function closeAllDropdowns() {
    document.querySelectorAll(".fb-book-dropdown.is-open").forEach(function (dd) {
      dd.classList.remove("is-open");
    });
  }

  function init() {
    document.querySelectorAll(".fb-book-link").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var wrap = btn.closest(".fb-book-wrap");
        var dropdown = wrap.querySelector(".fb-book-dropdown");
        var willOpen = !dropdown.classList.contains("is-open");
        closeAllDropdowns();
        if (willOpen) {
          dropdown.classList.add("is-open");
        }
      });
    });

    document.querySelectorAll(".fb-price-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var wrap = btn.closest(".fb-book-wrap");
        var subject = wrap.getAttribute("data-subject");
        var type = btn.getAttribute("data-type");
        var size = btn.getAttribute("data-size");
        var entry = bookingLinks[subject];
        var url = entry ? entry[type + ":" + size] : null;
        if (url) {
          window.open(url, "_blank", "noopener");
        }
        wrap.querySelector(".fb-book-dropdown").classList.remove("is-open");
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".fb-book-wrap")) {
        closeAllDropdowns();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
