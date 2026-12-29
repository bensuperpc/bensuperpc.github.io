// Renders ```mermaid code fences (output by Zola as <code data-lang="mermaid">) into diagrams,
// and renders them again when the theme is switched.
// Loaded by templates/base.html, only on the pages that contain such a fence.
(function () {
  var defaultDark = document.currentScript.dataset.defaultTheme !== 'light';

  var diagrams = Array.from(document.querySelectorAll('code[data-lang="mermaid"]'), function (code) {
    var node = document.createElement('div');
    var source = code.textContent;
    node.className = 'mermaid';
    code.closest('pre').replaceWith(node);
    return { node: node, source: source };
  });

  function render() {
    // <html> carries the "switch" class when the theme is not the default one
    var isDark = document.documentElement.classList.contains('switch') !== defaultDark;
    // deterministicIds: the default ids are timestamps, two diagrams can get the same one
    mermaid.initialize({ startOnLoad: false, deterministicIds: true, theme: isDark ? 'dark' : 'default' });
    diagrams.forEach(function (d) {
      d.node.removeAttribute('data-processed');
      d.node.textContent = d.source;
    });
    return mermaid.run({ nodes: diagrams.map(function (d) { return d.node; }) });
  }

  // one render at a time, even if the theme button is clicked again before the end
  var queue = render();
  new MutationObserver(function () {
    queue = queue.catch(function () {}).then(render);
  }).observe(document.documentElement, { attributeFilter: ['class'] });
})();
