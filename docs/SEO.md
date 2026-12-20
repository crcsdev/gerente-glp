# SEO (pt-BR)

O Gerente GLP é só em português (sem seletor de idioma), então o
head é pt-BR completo e sem hreflang falso: meta description,
canonical, Open Graph, Twitter e JSON-LD com `inLanguage: pt-BR`
e Organization crcs.dev, todos apontando para
https://glp.crcs.pro/. O `<noscript>` traz texto real em português.
`sitemap.xml` lista só a home (`/`) e `robots.txt` é arquivo real,
para não caírem no fallback SPA do nginx.

Testes: `node --test tests/seo.test.mjs tests/lang.test.mjs`
