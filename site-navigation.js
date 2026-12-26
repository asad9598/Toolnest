(function(){
  /* Send every legacy GitHub Pages URL to the custom domain. */
  var host = window.location.hostname.toLowerCase();
  var path = window.location.pathname;
  if (host === "asad9598.github.io" && (path === "/Toolnest" || path.indexOf("/Toolnest/") === 0)) {
    var newPath = path.replace(/^\/Toolnest(?=\/|$)/, "") || "/";
    window.location.replace("https://smarttools.art" + newPath + window.location.search + window.location.hash);
    return;
  }

  /* The homepage has its own navigation and footer. */
  if (document.getElementById("tn-new-app")) return;

  if (window.__smartToolsGlobalNavLoaded) return;
  window.__smartToolsGlobalNavLoaded = true;

  const groups = [
    {title:'Image tools', links:[
      ['Image Compressor','image-compressor.html'],
      ['Image Converter','image-converter.html'],
      ['Image Resizer','image-resizer.html'],
      ['Image Color Palette','image-color-palette.html'],
      ['Favicon Generator','favicon-generator.html']
    ]},
    {title:'PDF tools', links:[
      ['PDF Merger','pdf-merger.html'],
      ['PDF Splitter','pdf-splitter.html'],
      ['Edit PDF','edit-pdf.html'],
      ['PDF to Image','pdf-to-image.html'],
      ['PDF to Word','pdf-to-word.html'],
      ['PDF to Excel','pdf-to-excel.html'],
      ['Word to PDF','word-to-pdf.html'],
      ['Excel to PDF','excel-to-pdf.html']
    ]},
    {title:'Text & utilities', links:[
      ['Word Counter','word-counter.html'],
      ['JSON Formatter','json-formatter.html'],
      ['QR Code Generator','qr-code-generator.html']
    ]},
    {title:'Website information', links:[
      ['About SmartTools','about.html'],
      ['Privacy Policy','privacy-policy.html'],
      ['Terms & Conditions','terms-and-conditions.html'],
      ['FAQ','faq.html'],
      ['Contact','contact.html']
    ]}
  ];

  const style = document.createElement('style');
  style.textContent = `
    .st-global-nav{max-width:1120px;margin:14px auto 0;padding:0 18px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
    .st-global-nav a{display:inline-flex;align-items:center;padding:8px 12px;border:1px solid #e1e7f2;border-radius:9px;background:#fff;color:#29436f;text-decoration:none;font:600 13px Arial,sans-serif}
    .st-global-nav a:hover{background:#edf3ff;border-color:#bfd0fa}
    .st-global-footer{background:#10172a;color:#fff;margin-top:42px;padding:34px 20px 20px}
    .st-global-footer-inner{max-width:1120px;margin:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}
    .st-global-footer h2{font:700 21px Arial,sans-serif;margin:0 0 10px;color:#fff}
    .st-global-footer h3{font:700 14px Arial,sans-serif;margin:0 0 12px;color:#fff}
    .st-global-footer p{font:13px/1.7 Arial,sans-serif;color:#c5d0e2;margin:0}
    .st-global-footer ul{list-style:none;padding:0;margin:0;display:grid;gap:8px}
    .st-global-footer a{font:13px/1.5 Arial,sans-serif;color:#c5d0e2;text-decoration:none}
    .st-global-footer a:hover{color:#9bb8ff;text-decoration:underline}
    .st-global-footer-bottom{max-width:1120px;margin:24px auto 0;padding-top:16px;border-top:1px solid #34415b;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;color:#aebbd0;font:12px Arial,sans-serif}
    @media(max-width:760px){.st-global-footer-inner{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}}
    @media(max-width:430px){.st-global-footer-inner{grid-template-columns:1fr 1fr}.st-global-nav{gap:7px}.st-global-nav a{font-size:12px;padding:7px 9px}}
  `;
  document.head.appendChild(style);

  /* Keep standalone tool guides and return navigation consistent with the homepage. */
  style.textContent += `
    body{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}
    .smarttools-editorial-guide{font-family:inherit!important;line-height:1.7!important}
    .smarttools-editorial-guide h2{font-family:inherit!important;font-size:21px!important;font-weight:700!important;line-height:1.35!important;color:#20345f!important}
    .smarttools-editorial-guide h3{font-family:inherit!important;font-size:16px!important;font-weight:700!important;line-height:1.45!important;color:#3155bd!important}
    .smarttools-editorial-guide :is(p,li){font-family:inherit!important;font-size:14px!important;font-weight:400!important;line-height:1.7!important;color:#52627a!important}
    .st-global-nav a{font-family:inherit}
    .st-global-nav .st-return-tools{min-height:44px;padding:10px 16px;background:#eef3ff;color:#3155bd;border-color:#dce6fa;font-size:14px;font-weight:700}
    .st-global-nav .st-return-tools:hover{background:#e0e9ff}
    @media(max-width:600px){.smarttools-editorial-guide h2{font-size:21px!important}.smarttools-editorial-guide h3{font-size:16px!important}.smarttools-editorial-guide :is(p,li){font-size:14px!important}}
  `;

  const nav = document.createElement('nav');
  nav.className = 'st-global-nav';
  nav.setAttribute('aria-label','SmartTools navigation');
  nav.innerHTML = '<a class="st-return-tools" href="/#tools" aria-label="Back to all tools">← Back to all tools</a><a href="/">Home</a><a href="/#tools">All tools</a><a href="/about.html">About</a><a href="/faq.html">FAQ</a><a href="/contact.html">Contact</a><a href="/privacy-policy.html">Privacy</a>';
  /* Existing page-level return links also lead directly to the tool list. */
  document.querySelectorAll('main a[href="/"], main a[href="index.html"]').forEach(link=>{
    if (/^\s*(?:←\s*)?back\s+to\s+(?:smarttools(?:\s+home)?|home)\s*$/i.test(link.textContent)) {
      link.href='/#tools';
      link.textContent='← Back to all tools';
    }
  });
  const header = document.querySelector('header');
  if (header) header.insertAdjacentElement('afterend', nav);
  else document.body.insertBefore(nav, document.body.firstChild);

  document.querySelectorAll('footer').forEach(existing => { if (!existing.classList.contains('st-global-footer')) existing.remove(); });

  const footer = document.createElement('footer');
  footer.className = 'st-global-footer';
  footer.innerHTML = `
    <div class="st-global-footer-inner">
      <section><h2>SmartTools.</h2><p>Free, practical online tools for everyday image, PDF, text and QR tasks. Simple to use on mobile and desktop.</p></section>
      ${groups.map(group => '<section><h3>'+group.title+'</h3><ul>'+group.links.map(link=>'<li><a href="/'+link[1]+'">'+link[0]+'</a></li>').join('')+'</ul></section>').join('')}
    </div>
    <div class="st-global-footer-bottom"><span>© 2026 SmartTools. All rights reserved.</span><a href="/">Back to Home</a></div>
  `;
  document.body.appendChild(footer);
})();