'use strict';

// The About page renders its markdown straight into #trm-content with no card
// wrapper, so the first line slides up under the banner and the typography
// (links, tables, lists) stays unstyled. Detect that page (it is the only one
// whose #trm-content starts directly with an <h1>) and wrap the article in a
// .trm-card > .trm-publication, exactly like a post.
hexo.extend.filter.register('after_render:html', function (data) {
  if (typeof data !== 'string') return data;
  if (!/<div id="trm-content" class="trm-content">\s*<h1/.test(data)) return data;

  data = data.replace(/<body(\s[^>]*)?>/, '<body$1 class="page-about">');

  data = data.replace(
    '<div id="trm-content" class="trm-content">',
    '<div id="trm-content" class="trm-content"><div class="trm-card"><article class="trm-publication" id="article-container">'
  );

  data = data.replace(
    '<div class="trm-divider footer-divider"></div>',
    '</article></div><div class="trm-divider footer-divider"></div>'
  );

  return data;
});
