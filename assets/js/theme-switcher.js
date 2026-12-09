(function () {
  const themes = [
    { id: "theme-1", name: "海軍藍金" },
    { id: "theme-2", name: "翡翠綠金" },
    { id: "theme-3", name: "葡萄紫粉" },
    { id: "theme-4", name: "珍珠米金" },
    { id: "theme-5", name: "石墨灰銀" },
    { id: "theme-6", name: "湖水藍綠" },
    { id: "theme-7", name: "酒紅金" },
    { id: "theme-8", name: "日曬橘金" },
    { id: "theme-9", name: "星空藍紫" }
  ];
  const themeIds = themes.map(function (theme) {
    return theme.id;
  });
  const storageKey = "velcap-theme";
  const body = document.body;
  const host = document.querySelector("header.topbar .wrap") || document.querySelector("header nav");

  if (!host) {
    console.error("Theme switcher could not find a header container.");
    return;
  }

  const label = document.createElement("label");
  label.className = "theme-switcher";
  label.appendChild(document.createTextNode("配色"));

  const swatch = document.createElement("span");
  swatch.className = "theme-swatch";
  swatch.setAttribute("aria-hidden", "true");
  label.appendChild(swatch);

  const select = document.createElement("select");
  select.setAttribute("aria-label", "選擇網站配色");
  themes.forEach(function (theme) {
    const option = document.createElement("option");
    option.value = theme.id;
    option.textContent = theme.name;
    select.appendChild(option);
  });
  label.appendChild(select);
  host.appendChild(label);

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem(storageKey);
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
  }

  const initialTheme = themeIds.includes(savedTheme) ? savedTheme : "theme-4";

  function applyTheme(themeId) {
    if (!themeIds.includes(themeId)) {
      return;
    }

    body.classList.remove.apply(body.classList, themeIds);
    body.classList.add(themeId);
    select.value = themeId;
  }

  applyTheme(initialTheme);

  select.addEventListener("change", function () {
    const themeId = select.value;
    applyTheme(themeId);
    try {
      window.localStorage.setItem(storageKey, themeId);
    } catch (error) {
      console.warn("Could not save the theme preference.", error);
    }
  });
})();
