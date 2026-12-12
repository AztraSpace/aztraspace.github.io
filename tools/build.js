#!/usr/bin/env node
/* ===========================================================================
   Aztra Space — سكربت البناء (Node.js بدون أي مكتبات)
   ---------------------------------------------------------------------------
   يقرأ apps/<slug>/app.js لكل تطبيق ثم يولّد تلقائياً:
     - apps/index.js                  (سجل التطبيقات للصفحة الرئيسية)
     - apps/<slug>/index.html         (صفحة التطبيق: عنوان/وصف/Open Graph)
     - apps/<slug>/privacy/index.html (صفحة الخصوصية مع نسخة ثابتة)
     - index.html, terms/index.html, 404.html
     - sitemap.xml, robots.txt
   الاستعمال:  node tools/build.js
   شغّله بعد إضافة تطبيق أو تعديل نصوصه. (الموقع يعمل بدونه، لكن الوسوم والـsitemap تحتاجه.)
   =========================================================================== */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), s); console.log("ok:", f); };

/* ---- تحميل البيانات ---- */
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(read("assets/js/data.js"), ctx);
const A = ctx.window.AZTRA, site = A.site, URL_ = site.url.replace(/\/$/, "");
const slugs = fs.readdirSync(path.join(root, "apps"), { withFileTypes: true })
  .filter(d => d.isDirectory() && fs.existsSync(path.join(root, "apps", d.name, "app.js"))).map(d => d.name);
const apps = [];
for (const s of slugs) {
  const c2 = { window: ctx.window, L: ctx.L, AZTRA_APP: o => apps.push(o) }; vm.createContext(c2);
  c2.window.AZTRA_APP = c2.AZTRA_APP;
  try { vm.runInContext(read(`apps/${s}/app.js`), c2); } catch (e) { console.error("خطأ في apps/" + s + "/app.js:", e.message); process.exit(1); }
}
apps.sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.slug.localeCompare(b.slug));
for (const a of apps) if (!slugs.includes(a.slug)) { console.error(`slug "${a.slug}" لا يطابق اسم مجلده`); process.exit(1); }

/* ---- أدوات ---- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const en = v => (v && !Array.isArray(v) && typeof v === "object" && "en" in v ? v.en : v);
const date = iso => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
const secs = list => list.map(s => {
  const p = en(s.p) || [], ul = en(s.ul) || [], p2 = en(s.p2) || [];
  return `<h2>${esc(en(s.h))}</h2>${p.map(x => `<p>${rich(x)}</p>`).join("")}${ul.length ? `<ul>${ul.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}${p2.map(x => `<p>${rich(x)}</p>`).join("")}`;
}).join("");

const EARLY = `<script>(function(){var d=document.documentElement,q,l,t;try{q=new URLSearchParams(location.search).get('lang');l=(q==='ar'||q==='en')?q:localStorage.getItem('az-lang');t=localStorage.getItem('az-theme')}catch(e){}if(l!=='ar'&&l!=='en')l=/^ar/i.test(navigator.language||'')?'ar':'en';d.lang=l;d.dir=l==='ar'?'rtl':'ltr';if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=t;d.classList.add('js');if(l==='ar')d.classList.add('i18n-wait')})();</script>`;
const NOJS = `<noscript><style>.rv{opacity:1!important;transform:none!important}html.i18n-wait body{opacity:1!important}.js .pre{display:block!important}</style></noscript>\n`;

function page({ root: r, kind, title, desc, urlPath, og, extra = "", attrs = "", body }) {
  return `<!doctype html>
<html lang="en" dir="ltr" data-root="${r}" data-page="${kind}"${attrs}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#FFFFFF">
${site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">\n` : ""}
<link rel="canonical" href="${URL_}${urlPath}">
<link rel="icon" type="image/svg+xml" href="${r}favicon.svg">
<link rel="icon" href="${r}favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="64x64" href="${r}assets/img/favicon-64.png">
<link rel="apple-touch-icon" href="${r}assets/img/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Aztra Space">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${URL_}${urlPath}">
<meta property="og:image" content="${URL_}${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="ar_AR">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${URL_}${og}">
${EARLY}
<link rel="stylesheet" href="${r}assets/css/style.css">
<script src="${r}assets/js/data.js" defer></script>
<script src="${r}assets/js/main.js" defer></script>
${extra}</head>
${NOJS}<body id="top">
${body}
</body>
</html>
`;
}

/* ---- apps/index.js ---- */
write("apps/index.js", `/* يُولَّد تلقائياً بواسطة tools/build.js — لا تعدّله يدوياً (أو أضف slug هنا إن لم تستخدم Node) */\nwindow.AZTRA_APP_LIST = ${JSON.stringify(apps.map(a => a.slug))};\n`);

/* ---- الصفحة الرئيسية ---- */
const ldOrg = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", "@id": URL_ + "/#org", name: "Aztra Space", url: URL_ + "/", logo: URL_ + "/assets/img/aztra-icon-512.png", email: site.email, sameAs: [site.github, site.instagram] }, { "@type": "WebSite", name: "Aztra Space", url: URL_ + "/", inLanguage: ["en", "ar"], publisher: { "@id": URL_ + "/#org" } }] })}</script>\n`;
const metaLine = a => [en(a.category), en(a.platform), en(a.price)].filter(Boolean).map(esc).join(" · ");
const cardStatic = (a, i) => `
    <a class="app-card tilt rv" style="--i:${i}" href="apps/${a.slug}/">
      <div class="cover"><img src="apps/${a.slug}/cover.webp" alt="" width="1024" height="500" loading="lazy" decoding="async"><span class="status${a.playUrl ? " live" : ""}">${esc(A.ui.en[a.playUrl ? "status.live" : "status.soon"])}</span></div>
      <div class="body">
        <div class="app-top"><img src="apps/${a.slug}/icon-192.webp" alt="" width="68" height="68" loading="lazy" decoding="async"><h3>${esc(a.name)}</h3></div>
        <p class="meta">${metaLine(a)}</p>
        <p class="tag">${esc(en(a.tagline))}</p>
        <p class="desc">${esc(en(a.short))}</p>
        <span class="more">${esc(A.ui.en["apps.view"])} <svg class="ico flip" aria-hidden="true"><use href="#i-arrow"/></svg></span>
      </div></a>`;
const gridCls = apps.length === 1 ? "n1" : apps.length === 2 ? "n2" : "many";
const svgI = n => `<svg class="ico" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const homeBody = `<main id="main">

<section class="hero">
  <div class="bg-deco" aria-hidden="true"><div class="grid-lines"></div><div class="blob a"></div><div class="blob b"></div><div class="stars"></div></div>
  <div class="wrap">
    <div class="copy">
      <span class="eyebrow rv" data-i18n="hero.eyebrow">${esc(A.ui.en["hero.eyebrow"])}</span>
      <h1 class="rv" style="--i:1" data-i18n-html="hero.title">${A.ui.en["hero.title"]}</h1>
      <p class="lead rv" style="--i:2" data-i18n="hero.sub">${esc(A.ui.en["hero.sub"])}</p>
      <div class="cta rv" style="--i:3">
        <a class="btn btn-primary" href="#apps"><span data-i18n="hero.cta">${esc(A.ui.en["hero.cta"])}</span>${svgI("arrow").replace('class="ico"', 'class="ico flip"')}</a>
      </div>
    </div>
    <div class="hero-art">
      <div class="art-layer" data-depth="18" aria-hidden="true"><div class="orbit o2"><i class="sat"></i></div><div class="orbit o3"><i class="sat"></i></div></div>
      <div class="art-layer" data-depth="-10" aria-hidden="true"><div class="pulse"></div><div class="core"><img src="assets/img/aztra-icon.svg" alt="" width="512" height="512"></div></div>
      <div class="art-layer" data-depth="30" aria-hidden="true">
        <div class="shape" style="inset-block-start:6%;inset-inline-start:10%;width:34px;height:34px;--d:7s"><svg viewBox="0 0 24 24"><path d="M12 3 22 20H2z"/></svg></div>
        <div class="shape" style="inset-block-start:14%;inset-inline-end:6%;width:28px;height:28px;--d:5.5s;--dl:-2s"><svg viewBox="0 0 24 24"><path d="M12 2 21 7v10l-9 5-9-5V7z"/></svg></div>
        <div class="shape fill" style="inset-block-end:10%;inset-inline-start:4%;width:16px;height:16px;--d:6s;--dl:-1s"><svg viewBox="0 0 24 24"><path d="M12 1 23 12 12 23 1 12z"/></svg></div>
        <div class="shape" style="inset-block-end:4%;inset-inline-end:18%;width:30px;height:30px;--d:8s;--dl:-3s"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg></div>
        <div class="shape" style="inset-block-start:46%;inset-inline-end:0%;width:20px;height:20px;--d:6.5s"><svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/></svg></div>
      </div>
      <div class="art-layer top" data-depth="10"><div class="orbit o1" id="hero-orbit"><i class="sat"></i></div></div>
    </div>
  </div>
</section>

<section class="sec" id="apps">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h2 rv" data-i18n="apps.title">${esc(A.ui.en["apps.title"])}</h2>
      <p class="lead rv" data-i18n="apps.sub">${esc(A.ui.en["apps.sub"])}</p>
    </div>
    <div class="apps-grid ${gridCls}" id="apps-grid">${apps.map(cardStatic).join("")}
    </div>
  </div>
</section>

<section class="sec alt" id="about">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="h2 rv" data-i18n="about.title">${esc(A.ui.en["about.title"])}</h2>
      <p class="lead rv" data-i18n="about.text">${esc(A.ui.en["about.text"])}</p>
      <p class="lead rv" data-i18n="about.text2">${esc(A.ui.en["about.text2"])}</p>
    </div>
    <h3 class="sub-h rv" data-i18n="phil.title">${esc(A.ui.en["phil.title"])}</h3>
    <div class="about-grid">
${[["layout", "ab1"], ["shield", "ab2"], ["user", "ab3"]].map(([ic, k], i) => `      <div class="card tilt rv"${i ? ` style="--i:${i}"` : ""}><div class="ico-box">${svgI(ic)}</div><h3 data-i18n="${k}.t">${esc(A.ui.en[k + ".t"])}</h3><p data-i18n="${k}.p">${esc(A.ui.en[k + ".p"])}</p></div>`).join("\n")}
    </div>
  </div>
</section>

<section class="sec" id="contact">
  <div class="wrap">
    <div class="contact-card rv">
      <div>
        <h2 class="h2" data-i18n="contact.title">${esc(A.ui.en["contact.title"])}</h2>
        <p class="lead" data-i18n="contact.text">${esc(A.ui.en["contact.text"])}</p>
      </div>
      <div style="display:grid;gap:20px">
        <div class="email-big" data-email>${esc(site.email)}</div>
        <div class="cta">
          <a class="btn btn-primary" data-mail href="mailto:${esc(site.email)}">${svgI("mail")}<span data-i18n="contact.send">${esc(A.ui.en["contact.send"])}</span></a>
          <button type="button" class="btn btn-ghost" data-act="copy">${svgI("copy")}<span data-i18n="contact.copy">${esc(A.ui.en["contact.copy"])}</span></button>
        </div>
      </div>
    </div>
  </div>
</section>

</main>`;
write("index.html", page({ root: "./", kind: "home", title: A.ui.en["home.title"], desc: A.ui.en["home.desc"], urlPath: "/", og: "/assets/img/og-home.jpg", extra: ldOrg, body: homeBody }));

/* ---- صفحات التطبيقات ---- */
for (const a of apps) {
  const og = fs.existsSync(path.join(root, "apps", a.slug, "og.jpg")) ? `/apps/${a.slug}/og.jpg` : "/assets/img/og-home.jpg";
  const title = `${a.name} — ${en(a.tagline)}`, desc = en(a.short);
  const ld = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: a.name, url: `${URL_}/apps/${a.slug}/`, operatingSystem: en(a.platform) || "Android", applicationCategory: a.schemaCategory || "LifestyleApplication", description: desc, image: `${URL_}/apps/${a.slug}/icon.webp`, ...(en(a.version) ? { softwareVersion: en(a.version) } : {}), ...(a.playUrl ? { downloadUrl: a.playUrl } : {}), author: { "@type": "Organization", name: "Aztra Space", url: URL_ + "/" }, publisher: { "@type": "Organization", name: "Aztra Space", url: URL_ + "/" } })}</script>\n`;
  const pre = `<div class="pre"><section class="doc"><div class="wrap"><h1>${esc(a.name)}</h1><p class="meta">${esc(en(a.tagline))}</p><p class="intro">${esc(desc)}</p>
${(a.sections || []).map(s => `<h2>${esc(en(s.t))}</h2><p>${esc(en(s.p))}</p>`).join("")}
${(a.faq || []).length ? `<h2>FAQ</h2>${a.faq.map(q => `<p><strong>${esc(en(q.q))}</strong><br>${esc(en(q.a))}</p>`).join("")}` : ""}
<p><a href="privacy/">Privacy policy</a> · <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p></div></section></div>`;
  write(`apps/${a.slug}/index.html`, page({ root: "../../", kind: "app", title, desc, urlPath: `/apps/${a.slug}/`, og, extra: ld, attrs: ` data-app="${a.slug}"`, body: `<main id="main">${pre}</main>` }));
  const pv = a.privacy;
  write(`apps/${a.slug}/privacy/index.html`, page({ root: "../../../", kind: "privacy", title: en(pv.title), desc: en(pv.desc), urlPath: `/apps/${a.slug}/privacy/`, og, attrs: ` data-app="${a.slug}"`,
    body: `<main id="main"><section class="doc"><div class="wrap"><a class="crumb" href="../">${esc(a.name)}</a><h1>${esc(en(pv.title))}</h1><p class="meta">Last updated: ${date(a.privacyUpdated || A.terms.updated)}</p><p class="intro">${rich(en(pv.intro))}</p>${secs(pv.sections)}</div></section></main>` }));
}

/* ---- الشروط و404 ---- */
write("terms/index.html", page({ root: "../", kind: "terms", title: A.ui.en["terms.title"], desc: A.ui.en["terms.desc"], urlPath: "/terms/", og: "/assets/img/og-home.jpg",
  body: `<main id="main"><section class="doc"><div class="wrap"><h1>${esc(A.ui.en["terms.h1"])}</h1><p class="meta">Last updated: ${date(A.terms.updated)}</p>${secs(A.terms.en)}</div></section></main>` }));
write("404.html", page({ root: "/", kind: "nf", title: A.ui.en["nf.title"], desc: A.ui.en["nf.p"], urlPath: "/404.html", og: "/assets/img/og-home.jpg", extra: '<meta name="robots" content="noindex">\n',
  body: `<main id="main"><section class="nf"><div class="bg-deco" aria-hidden="true"><div class="grid-lines"></div><div class="blob a"></div><div class="stars"></div></div>
<div class="in"><img class="logo" src="/assets/img/aztra-icon-192.png" alt="" width="84" height="84"><div class="big">404</div><h1 data-i18n="nf.h">${esc(A.ui.en["nf.h"])}</h1><p class="lead" data-i18n="nf.p">${esc(A.ui.en["nf.p"])}</p>
<a class="btn btn-primary" href="/" data-i18n="nf.home">${esc(A.ui.en["nf.home"])}</a></div></section></main>` }));

/* ---- sitemap و robots ---- */
const today = new Date().toISOString().slice(0, 10);
const urls = ["/", ...apps.flatMap(a => [`/apps/${a.slug}/`, `/apps/${a.slug}/privacy/`]), "/terms/"];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${URL_}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${URL_}/sitemap.xml\n`);
console.log(`\nتم بناء الموقع: ${apps.length} تطبيق (${apps.map(a => a.slug).join(", ")})`);
