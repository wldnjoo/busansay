function renderSiteInclude(markup) {
  const source = document.currentScript;
  const template = document.createElement("template");
  template.innerHTML = markup;
  for (const element of template.content.querySelectorAll("[href], [src]")) {
    for (const name of ["href", "src"]) {
      const value = element.getAttribute(name);
      if (value && !value.startsWith("#"))
        element.setAttribute(name, new URL(value, source.src).href);
    }
  }
  source.replaceWith(template.content);
}
