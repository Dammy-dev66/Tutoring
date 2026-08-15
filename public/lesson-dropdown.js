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

  var overlay = document.getElementById("fbBookModalOverlay");
  var subjectHeading = overlay ? overlay.querySelector("#fbBookModalSubject") : null;
  var closeBtn = overlay ? overlay.querySelector(".fb-book-modal-close") : null;
  var cancelBtn = overlay ? overlay.querySelector(".fb-book-modal-cancel") : null;
  var currentSubject = null;

  function openModal(subject) {
    currentSubject = subject;
    if (subjectHeading) {
      subjectHeading.textContent = subject;
    }
    overlay.classList.add("is-open");
  }

  function closeModal() {
    overlay.classList.remove("is-open");
    currentSubject = null;
  }

  function init() {
    if (!overlay) {
      return;
    }

    document.querySelectorAll(".fb-book-link").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal(btn.getAttribute("data-subject"));
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (cancelBtn) {
      cancelBtn.addEventListener("click", closeModal);
    }

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) {
        closeModal();
      }
    });

    overlay.querySelectorAll(".fb-price-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!currentSubject) {
          return;
        }
        var type = btn.getAttribute("data-type");
        var size = btn.getAttribute("data-size");
        var entry = bookingLinks[currentSubject];
        var url = entry ? entry[type + ":" + size] : null;
        if (url) {
          window.open(url, "_blank", "noopener");
        }
        closeModal();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
