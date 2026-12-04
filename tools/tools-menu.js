(function () {
  "use strict";

  const script = document.currentScript;
  if (!script) return;

  const registryURL = new URL("tools-registry.json", script.src);
  const siteRoot = new URL("../", registryURL);

  // Both the English and Chinese pages use the same registry.
  const menu = document.querySelector(
    ".nav-tools-menu, .tools-dropdown"
  );
  if (!menu) return;

  const isChinese =
    document.documentElement.lang.toLowerCase().startsWith("zh") ||
    /(?:^|\/)index-zh\.html$/i.test(location.pathname) ||
    /-zh\.html$/i.test(location.pathname);

  async function renderToolsMenu() {
    try {
      const response = await fetch(registryURL.href, {
        cache: "no-cache"
      });
      if (!response.ok) {
        throw new Error("Registry request failed: HTTP " + response.status);
      }

      const registry = await response.json();
      if (!registry || !Array.isArray(registry.tools)) {
        throw new Error("Invalid tools registry.");
      }

      const ids = new Set();
      const tools = registry.tools
        .filter(tool => {
          if (
            !tool ||
            typeof tool.id !== "string" ||
            typeof tool.title !== "string" ||
            typeof tool.path !== "string" ||
            tool.enabled !== true ||
            ids.has(tool.id)
          ) return false;

          // Only allow paths inside the tools directory.
          const path = isChinese && tool.pathZh
            ? tool.pathZh
            : tool.path;

          if (
            typeof path !== "string" ||
            !path.startsWith("tools/") ||
            path.includes("..") ||
            path.startsWith("/")
          ) return false;

          ids.add(tool.id);
          return true;
        })
        .sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999));

      const fragment = document.createDocumentFragment();

      tools.forEach(tool => {
        const path = isChinese && tool.pathZh
          ? tool.pathZh
          : tool.path;
        const link = document.createElement("a");
        link.setAttribute("role", "menuitem");
        link.href = new URL(path, siteRoot).href;
        link.textContent = isChinese && tool.titleZh
          ? tool.titleZh
          : tool.title;
        fragment.appendChild(link);
      });

      // Keep the existing dropdown element, classes and CSS untouched.
      menu.replaceChildren(fragment);
    } catch (error) {
      // The original static links remain available as a fallback.
      console.error("Tools menu could not be updated:", error);
    }
  }

  renderToolsMenu();
})();
