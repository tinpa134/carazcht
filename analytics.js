(function () {
  const tagManagerId = document
    .querySelector('meta[name="google-tag-manager-id"]')
    ?.content.trim();
  const googleId = document
    .querySelector('meta[name="google-analytics-id"]')
    ?.content.trim();
  const goatCounterCode = document
    .querySelector('meta[name="goatcounter-code"]')
    ?.content.trim();
  const pendingViews = [];
  const hasTagManager = /^GTM-[A-Z0-9]+$/i.test(tagManagerId || "");
  const hasGoogleAnalytics = /^G-[A-Z0-9]+$/i.test(googleId || "");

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
      const pageLocation = `${window.location.href}#${encodeURIComponent(path)}`;

      if (hasTagManager) {
        window.dataLayer.push({
          event: "storybook_page_view",
          page_title: path,
          page_location: pageLocation
        });
      } else if (hasGoogleAnalytics) {
        window.gtag("event", "page_view", {
          page_title: path,
          page_location: pageLocation
        });
      }

      if (/^[-a-zA-Z0-9]+$/.test(goatCounterCode || "")) {
        trackGoatCounter(path);
      }
    }
  };

  if (hasTagManager) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js"
    });

    const tagManagerScript = document.createElement("script");
    tagManagerScript.async = true;
    tagManagerScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(tagManagerId)}`;
    document.head.appendChild(tagManagerScript);
  } else if (hasGoogleAnalytics) {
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
