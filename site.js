const siteHeader = document.querySelector(".site-header");

if (siteHeader) {
  const hideAfter = 120;
  const directionThreshold = 8;
  let previousScrollY = window.scrollY;
  let accumulatedScroll = 0;
  let scrollDirection = 0;
  let pointerAtTop = false;
  let pointerOnHeader = false;
  let scrollFrame = 0;

  const showHeader = () => siteHeader.classList.remove("is-hidden");
  const hideHeader = () => siteHeader.classList.add("is-hidden");

  window.addEventListener("scroll", () => {
    if (scrollFrame) return;

    scrollFrame = window.requestAnimationFrame(() => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - previousScrollY;

      if (currentScrollY <= hideAfter) {
        showHeader();
        accumulatedScroll = 0;
      } else if (scrollDifference !== 0) {
        const nextDirection = Math.sign(scrollDifference);

        if (nextDirection !== scrollDirection) {
          accumulatedScroll = 0;
          scrollDirection = nextDirection;
        }

        accumulatedScroll += Math.abs(scrollDifference);
        if (accumulatedScroll >= directionThreshold) {
          if (scrollDirection < 0) {
            showHeader();
          } else if (
            !pointerAtTop
            && !pointerOnHeader
            && !siteHeader.contains(document.activeElement)
          ) {
            hideHeader();
          }
          accumulatedScroll = 0;
        }
      }

      previousScrollY = currentScrollY;
      scrollFrame = 0;
    });
  }, { passive: true });

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    pointerAtTop = event.clientY <= 18;
    pointerOnHeader = siteHeader.contains(event.target);
    if (pointerAtTop) showHeader();
  }, { passive: true });

  siteHeader.addEventListener("focusin", showHeader);
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service_worker.js")
      .catch((error) => {
        console.error("Rainbow Creations : échec de l'enregistrement du service worker.", error);
      });
  }, { once: true });
}

const yearElements = document.querySelectorAll(".current-year");

if (yearElements.length > 0) {
  const maxTimeoutDelay = 2_147_483_647;
  let yearUpdateTimeout;

  const updateYear = () => {
    const currentYear = new Date().getFullYear();
    yearElements.forEach((element) => {
      element.textContent = currentYear;
    });
  };

  const scheduleYearUpdate = () => {
    window.clearTimeout(yearUpdateTimeout);
    const now = new Date();
    const nextYear = new Date(now.getFullYear() + 1, 0, 1);

    yearUpdateTimeout = window.setTimeout(() => {
      updateYear();
      scheduleYearUpdate();
    }, Math.min(nextYear.getTime() - now.getTime(), maxTimeoutDelay));
  };

  updateYear();
  scheduleYearUpdate();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      updateYear();
      scheduleYearUpdate();
    }
  });
}

const ageElement = document.getElementById("age");

if (ageElement) {
  const birthDate = new Date(2007, 10, 5);
  let ageUpdateTimeout;

  const updateAge = () => {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();

    if (
      today.getMonth() < birthDate.getMonth()
      || (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    ageElement.textContent = age;
  };

  const scheduleAgeUpdate = () => {
    window.clearTimeout(ageUpdateTimeout);
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    ageUpdateTimeout = window.setTimeout(() => {
      updateAge();
      scheduleAgeUpdate();
    }, nextMidnight.getTime() - now.getTime());
  };

  updateAge();
  scheduleAgeUpdate();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      updateAge();
      scheduleAgeUpdate();
    }
  });
}