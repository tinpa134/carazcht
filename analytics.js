(function () {
  const googleId = document
    .querySelector('meta[name="google-analytics-id"]')
    ?.content.trim();
  const goatCounterCode = document
    .querySelector('meta[name="goatcounter-code"]')
    ?.content.trim();
  const pendingViews = [];

  function trackGoatCounter(path) {
    if (!/^[-a-zA-Z0-9]+$/.test(goatCounterCode)) {
      return;
    }

    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      window.goatcounter.count({
        path: path,
        title: document.title
      });
      return;
    }

    pendingViews.push(path);
  }

  window.siteAnalytics = {
    trackPage(path) {
      if (/^G-[A-Z0-9]+$/i.test(googleId || "")) {
        window.gtag("event", "page_view", {
          page_title: document.title,
          page_location: `${window.location.href}#${encodeURIComponent(path)}`
        });
      }

      if (/^[-a-zA-Z0-9]+$/.test(goatCounterCode || "")) {
        trackGoatCounter(path);
      }
    }
  };

  if (/^G-[A-Z0-9]+$/i.test(googleId || "")) {
    const measurementScript = document.createElement("script");
    measurementScript.async = true;
    measurementScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleId)}`;
    document.head.appendChild(measurementScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", googleId, {
      send_page_view: false
    });
  }

  if (/^[-a-zA-Z0-9]+$/.test(goatCounterCode || "")) {
    const goatCounterScript = document.createElement("script");
    goatCounterScript.async = true;
    goatCounterScript.setAttribute("data-goatcounter", `https://${goatCounterCode}.goatcounter.com/count`);
    goatCounterScript.src = "https://gc.zgo.at/count.js";
    goatCounterScript.onload = function () {
      while (pendingViews.length > 0) {
        window.goatcounter.count({
          path: pendingViews.shift(),
          title: document.title
        });
      }
    };
    document.head.appendChild(goatCounterScript);
  }
})();
