/* Aztra Space — main.js (بدون أي مكتبات)
   يحمّل التطبيقات من apps/<slug>/app.js، يبني الرأس والتذييل، يترجم النصوص،
   يعرض الصفحة الرئيسية وصفحة التطبيق من البيانات، ويشغّل الحركات والتفاعلات. */
(() => {
  "use strict";
  const A = window.AZTRA, D = document, H = D.documentElement;
  const ROOT = H.dataset.root || "./";
  const PAGE = H.dataset.page || "home";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  let lang = H.lang === "ar" ? "ar" : "en";

  const $ = (s, r = D) => r.querySelector(s);
  const $$ = (s, r = D) => Array.from(r.querySelectorAll(s));
  const isL10n = o => o && typeof o === "object" && !Array.isArray(o) && "en" in o;
  const pick = o => (isL10n(o) ? (o[lang] ?? o.en) : o);
  const t = (k, v) => {
    let s = A.ui[lang][k] ?? A.ui.en[k] ?? k;
    if (v) for (const x in v) s = s.replace("{" + x + "}", v[x]);
    return s;
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const appBySlug = s => A.apps.find(a => a.slug === s);
  const appBase = a => `${ROOT}apps/${a.slug}/`;
  /* الشعار: رمز SVG واحد بلون currentColor (يتبدّل مع الوضع فوراً دون تحميل صور) */
  const MARK_VB = "277 240 475 489", MARK_PATH = '<path d="M 285,724 L 282,724 L 281,724 L 282,722 L 283,719 L 284,718 L 284,717 L 285,716 L 285,715 L 286,714 L 286,713 L 289,707 L 290,704 L 291,703 L 292,700 L 294,696 L 294,695 L 295,694 L 295,693 L 296,692 L 296,691 L 297,690 L 297,689 L 300,683 L 301,680 L 302,679 L 302,678 L 305,672 L 305,671 L 307,668 L 307,667 L 309,663 L 309,662 L 310,661 L 310,660 L 311,659 L 311,658 L 312,656 L 313,653 L 314,652 L 314,651 L 317,645 L 317,644 L 318,643 L 318,642 L 320,638 L 320,637 L 321,636 L 321,635 L 324,629 L 325,626 L 326,625 L 326,624 L 328,620 L 328,619 L 329,618 L 329,617 L 330,616 L 331,613 L 332,611 L 332,610 L 333,609 L 334,606 L 335,605 L 336,601 L 337,600 L 337,599 L 338,598 L 338,597 L 339,596 L 340,592 L 341,591 L 341,590 L 342,589 L 342,588 L 343,587 L 343,586 L 345,582 L 346,579 L 348,575 L 348,574 L 349,573 L 349,572 L 351,568 L 351,567 L 352,566 L 352,565 L 353,564 L 353,563 L 355,559 L 355,558 L 356,557 L 356,556 L 357,555 L 357,554 L 358,553 L 359,549 L 360,548 L 361,545 L 364,539 L 364,538 L 365,537 L 366,534 L 368,530 L 369,527 L 370,526 L 371,523 L 373,519 L 374,516 L 377,510 L 377,509 L 378,508 L 378,507 L 379,506 L 379,505 L 380,503 L 381,500 L 382,499 L 382,498 L 384,494 L 385,491 L 386,490 L 388,486 L 388,485 L 388,484 L 389,483 L 389,482 L 390,481 L 390,480 L 392,476 L 392,475 L 393,474 L 393,473 L 394,472 L 394,471 L 396,467 L 396,466 L 397,465 L 398,462 L 400,458 L 401,455 L 404,449 L 404,448 L 405,447 L 405,446 L 408,440 L 408,439 L 409,438 L 409,437 L 412,431 L 413,428 L 414,427 L 415,423 L 416,422 L 417,419 L 419,415 L 420,412 L 422,408 L 423,405 L 424,404 L 424,403 L 427,397 L 427,396 L 428,395 L 428,394 L 429,393 L 429,392 L 431,388 L 431,387 L 432,386 L 432,385 L 435,379 L 435,378 L 436,377 L 436,376 L 437,375 L 438,372 L 439,370 L 439,369 L 440,368 L 440,367 L 441,366 L 441,365 L 443,361 L 443,360 L 444,359 L 445,356 L 447,352 L 447,351 L 448,350 L 448,349 L 449,348 L 449,347 L 451,343 L 452,340 L 455,334 L 455,333 L 456,332 L 456,331 L 459,325 L 459,324 L 460,323 L 460,322 L 461,321 L 463,315 L 464,314 L 465,311 L 467,307 L 467,306 L 468,305 L 468,304 L 469,303 L 469,302 L 471,298 L 471,297 L 472,296 L 472,295 L 473,294 L 473,293 L 475,289 L 475,288 L 476,287 L 476,286 L 478,282 L 478,281 L 479,280 L 479,279 L 480,278 L 480,277 L 483,271 L 483,270 L 484,269 L 484,268 L 485,267 L 485,266 L 486,265 L 489,259 L 490,257 L 493,253 L 498,249 L 506,245 L 509,244 L 511,244 L 520,244 L 522,244 L 525,245 L 531,248 L 534,250 L 538,254 L 541,258 L 542,259 L 542,260 L 543,261 L 543,262 L 544,263 L 545,267 L 546,268 L 547,271 L 549,275 L 550,278 L 550,279 L 552,283 L 553,284 L 553,285 L 554,286 L 555,289 L 557,293 L 558,296 L 561,302 L 561,303 L 562,304 L 562,305 L 563,306 L 565,312 L 566,313 L 566,314 L 567,315 L 569,321 L 570,322 L 570,323 L 571,324 L 571,325 L 573,329 L 574,332 L 575,333 L 575,334 L 577,338 L 577,339 L 578,340 L 578,341 L 581,347 L 581,348 L 583,351 L 583,352 L 585,356 L 586,359 L 589,365 L 589,366 L 591,370 L 592,373 L 593,374 L 594,377 L 596,381 L 597,384 L 598,385 L 598,386 L 600,390 L 601,393 L 602,394 L 602,395 L 604,399 L 605,401 L 609,401 L 613,402 L 616,402 L 624,403 L 628,403 L 635,404 L 651,394 L 656,391 L 660,388 L 662,387 L 663,386 L 665,385 L 670,381 L 672,380 L 676,378 L 680,377 L 682,378 L 684,379 L 687,381 L 688,384 L 689,389 L 688,399 L 688,408 L 687,431 L 688,433 L 690,436 L 694,441 L 695,443 L 700,449 L 708,460 L 713,466 L 718,473 L 719,474 L 719,475 L 720,478 L 719,481 L 718,483 L 717,485 L 715,486 L 712,487 L 672,487 L 670,490 L 668,493 L 668,494 L 667,495 L 667,496 L 660,508 L 657,514 L 656,515 L 656,516 L 654,519 L 650,524 L 649,525 L 647,526 L 644,527 L 640,526 L 639,526 L 638,525 L 634,522 L 623,512 L 620,515 L 607,529 L 601,536 L 599,538 L 572,566 L 562,575 L 551,585 L 526,607 L 525,608 L 516,615 L 514,617 L 511,619 L 505,624 L 502,626 L 501,627 L 491,634 L 479,643 L 477,644 L 476,645 L 474,646 L 473,647 L 468,650 L 467,651 L 460,655 L 459,656 L 452,660 L 451,661 L 447,663 L 446,664 L 442,666 L 441,667 L 440,667 L 429,674 L 428,674 L 425,676 L 424,676 L 421,678 L 420,678 L 403,687 L 397,690 L 396,690 L 393,692 L 392,692 L 388,694 L 385,695 L 384,696 L 383,696 L 379,698 L 378,698 L 377,699 L 373,700 L 372,701 L 371,701 L 369,702 L 368,702 L 364,704 L 363,704 L 361,705 L 360,705 L 356,707 L 355,707 L 353,708 L 352,708 L 350,709 L 349,709 L 347,710 L 346,710 L 344,711 L 343,711 L 341,712 L 340,712 L 338,713 L 336,713 L 334,714 L 333,714 L 331,715 L 329,715 L 327,716 L 326,716 L 323,717 L 322,717 L 315,719 L 313,719 L 311,720 L 309,720 L 306,721 L 303,721 L 300,722 L 298,722 L 293,723 L 291,723 L 287,724 L 285,724 Z M 378,666 L 380,665 L 381,665 L 389,661 L 390,660 L 396,657 L 397,656 L 398,656 L 399,655 L 400,655 L 401,654 L 412,648 L 413,647 L 420,643 L 421,642 L 423,641 L 427,638 L 429,637 L 430,636 L 435,633 L 446,625 L 448,624 L 449,623 L 452,621 L 457,617 L 459,616 L 465,611 L 473,605 L 475,603 L 478,601 L 486,594 L 504,578 L 525,559 L 550,533 L 561,521 L 577,502 L 578,501 L 577,499 L 577,498 L 575,494 L 575,493 L 574,492 L 573,489 L 570,483 L 570,482 L 569,481 L 569,480 L 566,474 L 566,473 L 565,472 L 564,469 L 563,468 L 563,467 L 561,463 L 561,462 L 560,461 L 560,460 L 559,459 L 559,458 L 557,453 L 556,452 L 556,451 L 555,450 L 555,449 L 553,445 L 553,444 L 552,443 L 552,442 L 551,441 L 551,440 L 550,439 L 550,438 L 548,434 L 548,433 L 547,432 L 546,429 L 543,423 L 543,422 L 542,421 L 542,420 L 541,419 L 541,418 L 539,414 L 538,411 L 537,410 L 537,409 L 534,403 L 534,402 L 533,401 L 533,400 L 532,399 L 532,398 L 530,394 L 529,391 L 528,390 L 528,389 L 525,383 L 525,382 L 524,381 L 524,380 L 522,376 L 522,375 L 521,374 L 521,373 L 520,372 L 520,371 L 517,365 L 517,364 L 516,363 L 516,362 L 515,360 L 514,360 L 513,362 L 513,363 L 512,364 L 512,365 L 510,369 L 509,372 L 506,378 L 506,379 L 505,380 L 505,381 L 502,387 L 502,388 L 501,389 L 501,390 L 499,394 L 499,395 L 498,396 L 498,397 L 497,398 L 497,399 L 495,403 L 494,406 L 493,407 L 493,408 L 491,412 L 491,413 L 490,414 L 489,417 L 487,421 L 486,424 L 483,430 L 482,433 L 479,439 L 479,440 L 478,441 L 478,442 L 477,443 L 477,444 L 475,448 L 475,449 L 474,450 L 474,451 L 473,452 L 473,453 L 471,457 L 471,458 L 470,459 L 470,460 L 467,466 L 467,467 L 466,468 L 466,469 L 463,475 L 463,476 L 462,477 L 461,480 L 459,484 L 457,489 L 455,493 L 454,496 L 453,497 L 453,498 L 451,502 L 450,505 L 449,506 L 449,507 L 448,508 L 446,512 L 446,513 L 446,514 L 445,515 L 445,516 L 443,520 L 443,521 L 442,522 L 441,525 L 440,526 L 438,532 L 437,533 L 436,536 L 434,540 L 433,543 L 432,544 L 432,545 L 431,546 L 431,547 L 429,551 L 429,552 L 428,553 L 428,554 L 427,555 L 425,560 L 423,564 L 423,565 L 422,566 L 422,567 L 421,568 L 421,569 L 419,573 L 419,574 L 418,575 L 418,576 L 417,577 L 417,578 L 415,582 L 414,585 L 413,586 L 413,587 L 411,591 L 410,594 L 409,595 L 409,596 L 406,602 L 406,603 L 405,604 L 405,605 L 404,606 L 403,610 L 402,611 L 401,614 L 399,618 L 398,621 L 397,622 L 397,623 L 395,627 L 395,628 L 394,629 L 394,630 L 393,631 L 393,632 L 391,636 L 390,639 L 387,645 L 385,650 L 383,654 L 381,659 L 378,666 L 378,666 Z"/><path d="M 748,723 L 709,724 L 706,723 L 704,723 L 700,722 L 698,722 L 696,721 L 695,721 L 693,720 L 692,720 L 691,719 L 683,715 L 679,712 L 671,704 L 668,700 L 665,696 L 665,695 L 663,692 L 663,691 L 662,690 L 662,689 L 661,687 L 659,682 L 657,678 L 656,675 L 654,671 L 652,666 L 651,664 L 650,661 L 649,660 L 649,659 L 647,655 L 646,652 L 643,646 L 643,645 L 642,644 L 642,643 L 640,639 L 640,638 L 639,637 L 639,636 L 637,632 L 636,629 L 635,628 L 634,624 L 633,623 L 633,622 L 632,621 L 632,620 L 630,616 L 628,611 L 626,607 L 626,606 L 625,605 L 625,604 L 624,603 L 623,599 L 622,598 L 621,595 L 619,591 L 619,590 L 618,589 L 618,588 L 617,587 L 616,583 L 615,582 L 614,579 L 613,577 L 614,576 L 614,576 L 619,575 L 621,575 L 625,574 L 627,574 L 631,573 L 632,573 L 636,572 L 638,572 L 642,571 L 644,571 L 646,570 L 647,570 L 650,569 L 651,569 L 653,568 L 655,568 L 657,567 L 658,567 L 660,566 L 662,566 L 664,565 L 668,564 L 673,562 L 675,561 L 676,562 L 677,565 L 678,566 L 678,567 L 681,573 L 682,576 L 683,577 L 683,578 L 686,584 L 687,587 L 688,588 L 688,589 L 691,595 L 691,596 L 692,597 L 692,598 L 693,599 L 693,600 L 695,605 L 696,606 L 698,611 L 700,616 L 701,617 L 701,618 L 702,619 L 702,620 L 705,626 L 705,627 L 706,628 L 707,631 L 708,632 L 710,637 L 710,638 L 711,639 L 711,640 L 712,641 L 714,647 L 715,648 L 716,651 L 717,652 L 717,653 L 719,657 L 719,658 L 720,659 L 721,662 L 724,668 L 725,671 L 727,675 L 728,678 L 729,679 L 729,680 L 730,681 L 730,682 L 731,683 L 732,686 L 732,687 L 733,688 L 733,689 L 734,690 L 735,693 L 738,699 L 739,702 L 741,706 L 741,707 L 742,708 L 742,709 L 743,710 L 744,713 L 747,719 L 747,720 L 748,721 L 748,722 L 748,723 L 748,723 Z"/>';
  const MARK = `<svg class="mk" viewBox="0 0 475 489" width="31" height="32" aria-hidden="true" focusable="false"><use href="#az-mark" width="475" height="489"/></svg>`;

  /* ------------------------------ الأيقونات ------------------------------ */
  const IC = {
    tick: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "arrow-left": '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    play: '<path d="M6.5 3.8v16.4a.6.6 0 0 0 .9.5l13.4-8.2a.6.6 0 0 0 0-1L7.4 3.3a.6.6 0 0 0-.9.5z"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    layout: '<rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M3.5 9h17M9 9v11"/>',
    doc: '<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"/><path d="M14 3.5V8h4M9 13h6M9 16.5h6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
    chat: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>'
  };
  const ic = (n, c = "") => `<svg class="ico ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const sprite = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><symbol id="az-mark" viewBox="${MARK_VB}"><g fill="currentColor" fill-rule="evenodd">${MARK_PATH}</g></symbol>${Object.entries(IC).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join("")}</defs></svg>`;

  /* ----------------------- تحميل التطبيقات من مجلداتها ----------------------- */
  const loadScript = src => new Promise(res => {
    const s = D.createElement("script"); s.src = src; s.onload = () => res(true); s.onerror = () => res(false); D.head.appendChild(s);
  });
  async function loadApps() {
    await loadScript(ROOT + "apps/index.js");
    const list = window.AZTRA_APP_LIST || [];
    await Promise.all(list.map(s => loadScript(`${ROOT}apps/${s}/app.js`)));
    A.apps.sort((a, b) => list.indexOf(a.slug) - list.indexOf(b.slug));
  }

  /* ---------------------- الرأس والتذييل والترجمة ---------------------- */
  function header() {
    const l = [["apps", "nav.apps"], ["about", "nav.about"], ["contact", "nav.contact"]]
      .map(([id, k]) => `<a href="${ROOT}#${id}">${t(k)}</a>`).join("");
    return `<a class="skip" href="#main">${t("skip")}</a>
    <header class="hdr" id="hdr"><div class="wrap">
      <a class="brand" href="${ROOT}" aria-label="Aztra Space">${MARK}<b>Aztra<span>Space</span></b></a>
      <nav class="nav" aria-label="Main">${l}</nav>
      <button class="pill-btn" data-act="lang" aria-label="${t("lang.label")}" lang="${lang === "ar" ? "en" : "ar"}">${ic("globe")}<span class="l-long">${t("lang.switch")}</span><span class="l-short" aria-hidden="true">${t("lang.short")}</span></button>
      <button class="round-btn theme-ico" data-act="theme" aria-label="${t("theme.label")}">${ic("moon", "moon")}${ic("sun", "sun")}</button>
      <button class="round-btn menu-btn" data-act="menu" aria-label="${t("nav.menu")}" aria-expanded="false">${ic("menu")}${ic("x")}</button>
    </div><nav class="mnav" aria-label="Mobile">${l}</nav></header>`;
  }
  function footer() {
    const apps = A.apps, y = new Date().getFullYear();
    return `<footer class="ftr"><div class="wrap"><div class="ftr-grid">
      <div><a class="brand" href="${ROOT}" aria-label="Aztra Space">${MARK}<b>Aztra<span>Space</span></b></a><p>${t("foot.tag")}</p></div>
      <div><h2 class="fh">${t("foot.apps")}</h2><ul>${apps.map(a => `<li><a href="${appBase(a)}">${esc(a.name)}</a></li>`).join("")}</ul></div>
      <div><h2 class="fh">${t("foot.legal")}</h2><ul>
        ${apps.map(a => `<li><a href="${appBase(a)}privacy/">${t("foot.privacy", { app: esc(a.name) })}</a></li>`).join("")}
        <li><a href="${ROOT}terms/">${t("foot.terms")}</a></li></ul></div>
      <div><h2 class="fh">${t("foot.follow")}</h2><ul>
        <li><a href="${A.site.github}" target="_blank" rel="noopener">${ic("github")}GitHub</a></li>
        <li><a href="${A.site.instagram}" target="_blank" rel="noopener">${ic("instagram")}Instagram</a></li></ul></div></div>
      <div class="ftr-bot"><span>© ${A.site.since}${y > A.site.since ? "–" + y : ""} Aztra Space. ${t("foot.rights")}</span>
      <a class="top-btn" href="#top">${ic("up")}${t("foot.top")}</a></div></div></footer>`;
  }
  function applyI18n() {
    $$("[data-i18n]").forEach(e => (e.textContent = t(e.dataset.i18n)));
    $$("[data-i18n-html]").forEach(e => (e.innerHTML = t(e.dataset.i18nHtml)));
    $$("[data-i18n-label]").forEach(e => e.setAttribute("aria-label", t(e.dataset.i18nLabel)));
  }
  function setMeta(title, desc) {
    if (title) D.title = title;
    const m = $('meta[name="description"]');
    if (m && desc) m.content = desc;
  }
  function shell() {
    if (!$("#az-hdr")) {
      D.body.insertAdjacentHTML("afterbegin", '<div id="az-sprite"></div><div id="az-hdr"></div>');
      D.body.insertAdjacentHTML("beforeend", '<div id="az-ftr"></div><div class="toast" id="toast" role="status" aria-live="polite"></div>');
      $("#az-sprite").innerHTML = sprite();
    }
    $("#az-hdr").innerHTML = header();
    $("#az-ftr").innerHTML = footer();
    updateScroll();
  }

  /* ------------------------------ عرض الصفحات ------------------------------ */
  const metaLine = a => [pick(a.category), pick(a.platform), pick(a.price)].filter(Boolean).map(esc).join(" · ");
  const cardHTML = (a, i) => `
    <a class="app-card tilt rv" style="--i:${i}" href="${appBase(a)}">
      <div class="cover"><img src="${appBase(a)}cover.webp" alt="" width="1024" height="500" loading="lazy" decoding="async"><span class="status${a.playUrl ? " live" : ""}">${t(a.playUrl ? "status.live" : "status.soon")}</span></div>
      <div class="body">
        <div class="app-top"><img src="${appBase(a)}icon-192.webp" alt="" width="68" height="68" loading="lazy" decoding="async"><h3>${esc(a.name)}</h3></div>
        <p class="meta">${metaLine(a)}</p>
        <p class="tag">${esc(pick(a.tagline))}</p>
        <p class="desc">${esc(pick(a.short))}</p>
        <span class="more">${t("apps.view")} ${ic("arrow", "flip")}</span>
      </div></a>`;

  function heroOrbit() {
    const o = $("#hero-orbit"); if (!o) return;
    $$(".slot", o).forEach(e => e.remove());
    const apps = A.apps.slice(0, 3);
    apps.forEach((a, i) => o.insertAdjacentHTML("beforeend",
      `<span class="slot" style="--a:${Math.round(360 / apps.length * i)}deg"><a class="app-sat" href="${appBase(a)}" aria-label="${esc(a.name)}"><img src="${appBase(a)}icon-192.webp" alt="" width="58" height="58"></a></span>`));
  }

  function renderHome() {
    const g = $("#apps-grid");
    if (g) {
      const n = A.apps.length;
      g.className = "apps-grid " + (n === 1 ? "n1" : n === 2 ? "n2" : "many");
      g.innerHTML = A.apps.map(cardHTML).join("");
    }
    heroOrbit();
    $$("[data-mail]").forEach(e => (e.href = "mailto:" + A.site.email));
    $$("[data-email]").forEach(e => (e.textContent = A.site.email));
    setMeta(t("home.title"), t("home.desc"));
  }

  const playButton = a => a.playUrl
    ? `<a class="btn btn-primary btn-play" href="${esc(a.playUrl)}" target="_blank" rel="noopener">${ic("play")}${t("app.play")}</a>`
    : `<button type="button" class="btn btn-play" aria-disabled="true">${ic("play")}${t("app.playSoon")}</button>`;

  let galleryCache = [];
  function renderApp() {
    const a = appBySlug(H.dataset.app), main = $("#main");
    if (!a) { main.innerHTML = `<section class="nf"><div class="in"><h1>${t("app.notfound")}</h1><a class="btn btn-primary" href="${ROOT}">${t("nf.home")}</a></div></section>`; return; }
    const B = appBase(a);
    const deco = '<div class="bg-deco" aria-hidden="true"><div class="grid-lines"></div><div class="blob a"></div><div class="blob b"></div><div class="stars"></div></div>';

    // معرض اللقطات = lightbox: لقطات المعرض + أي لقطة في الأقسام غير موجودة فيه
    const gallery = (a.shots || []).map(s => ({ f: s.f, a: pick(s.a) }));
    (a.sections || []).forEach(s => { if (s.shot && !gallery.some(g => g.f === s.shot)) gallery.push({ f: s.shot, a: pick(s.t) }); });
    galleryCache = gallery;
    const gi = f => gallery.findIndex(g => g.f === f);

    let n = 0; const sec = (cls, id, inner) => `<section class="sec${n++ % 2 ? " alt" : ""} ${cls}" ${id ? `id="${id}"` : ""}><div class="wrap">${inner}</div></section>`;
    const head = (title) => `<div class="sec-head"><h2 class="h2 rv">${esc(title)}</h2></div>`;

    const heroFiles = (a.hero && a.hero.length ? a.hero : (a.shots || []).slice(0, 3).map(s => s.f)).slice(0, 3);
    const cls = heroFiles.length === 3 ? ["l", "c", "r"] : heroFiles.length === 2 ? ["l", "c"] : ["c"];
    const phones = heroFiles.map((f, i) => `<div class="phone ${cls[i]}" data-depth="${cls[i] === "c" ? 16 : 8}"><img src="${B}shots/${f}" alt="" width="720" height="1280" ${cls[i] === "c" ? 'fetchpriority="high"' : ""} decoding="async"></div>`).join("");

    const info = [["info.dev", "Aztra Space"], ["info.cat", pick(a.category)], ["info.plat", pick(a.platform)], ["info.price", pick(a.price)], ["info.ver", pick(a.version)]].filter(x => x[1]);

    const features = (a.sections || []).length ? `<section class="sec" id="features"><div class="wrap">${head(t("app.features"))}<div>${a.sections.map(s => {
      const i = s.shot ? gi(s.shot) : -1;
      return `<article class="fs"><div class="txt rv"><h3>${esc(pick(s.t))}</h3><p>${esc(pick(s.p))}</p></div>${s.shot ? `<button type="button" class="shot tilt rv" data-shot="${i}" aria-label="${esc(gallery[i].a)}"><img src="${B}shots/${s.shot}" alt="${esc(pick(s.t))}" width="720" height="1280" loading="lazy" decoding="async"></button>` : ""}</article>`;
    }).join("")}</div></div></section>` : "";
    n = features ? 1 : 0;

    const shotsSec = (a.shots || []).length ? `<section class="sec${n++ % 2 ? " alt" : ""}" id="shots"><div class="wrap">${head(t("app.shots"))}</div>
      <div class="rail" id="rail" tabindex="0" role="region" aria-label="${t("app.region")}">${a.shots.map((s, i) => `<button type="button" data-shot="${gi(s.f)}" aria-label="${esc(pick(s.a))}"><img src="${B}shots/${s.f}" alt="${esc(pick(s.a))}" width="720" height="1280" loading="lazy" decoding="async"></button>`).join("")}</div>
      <div class="wrap"><div class="rail-ctl"><div class="dots" id="dots" aria-hidden="true">${a.shots.map(() => "<i></i>").join("")}</div>
      <div class="arrows"><button class="round-btn" data-rail="-1" aria-label="${t("app.prev")}">${ic("arrow-left", "flip")}</button><button class="round-btn" data-rail="1" aria-label="${t("app.next")}">${ic("arrow", "flip")}</button></div></div></div></section>` : "";

    const hl = a.highlights ? sec("", "privacy", `<div class="priv rv"><div><h2 class="h2">${esc(pick(a.highlights.title) || t("app.privacyH"))}</h2>${a.highlights.text ? `<p class="lead">${esc(pick(a.highlights.text))}</p>` : ""}</div>
      <div><ul class="checks">${(a.highlights.items || []).map(x => `<li>${ic("shield")}${esc(pick(x))}</li>`).join("")}</ul>
      <p style="margin-block-start:18px"><a class="btn btn-ghost" href="privacy/">${t("app.privacy.link")} ${ic("arrow", "flip")}</a></p></div></div>`) : "";

    const steps = (a.steps || []).length ? sec("", "how", `${head(t("app.steps"))}<div class="steps" id="steps">${a.steps.map((s, i) => `<div class="step rv" style="--i:${i}"><div class="n"><span>${i + 1}</span></div><h3>${esc(pick(s.t))}</h3><p>${esc(pick(s.p))}</p></div>`).join("")}</div>`) : "";

    const langs = (a.languages || []).length ? sec("", "langs", `${head(t("app.langs"))}<div class="langs rv">${a.languages.map(x => `<span>${esc(x)}</span>`).join("")}</div>`) : "";

    const faq = (a.faq || []).length ? sec("", "faq", `${head(t("app.faq"))}<div class="faq">${a.faq.map((q, i) => `<div class="qa rv" style="--i:${Math.min(i, 3)}"><button type="button" aria-expanded="false" aria-controls="ans${i}" id="q${i}"><span>${esc(pick(q.q))}</span><i class="pm" aria-hidden="true"></i></button><div class="ans" id="ans${i}" role="region" aria-labelledby="q${i}"><div><p>${esc(pick(q.a))}</p></div></div></div>`).join("")}</div>`) : "";

    main.innerHTML = `
    <section class="app-hero">${deco}<div class="wrap">
      <div class="copy">
        <a class="crumb rv" href="${ROOT}#apps">${ic("arrow-left", "flip")}${t("app.back")}</a>
        <div class="app-id rv"><img src="${B}icon-192.webp" alt="" width="84" height="84"><span class="pill">${t(a.playUrl ? "status.live" : "status.soon")}</span></div>
        <h1 class="rv">${esc(a.name)}</h1>
        <p class="tagline rv">${esc(pick(a.tagline))}</p>
        <p class="lead rv">${esc(pick(a.short))}</p>
        <div class="cta rv">${playButton(a)}<a class="btn btn-ghost" href="privacy/">${ic("shield")}${t("app.privacy")}</a></div>
      </div>
      <div class="phones" aria-hidden="true">${phones}</div>
    </div></section>

    <section style="padding-block:0 clamp(24px,4vw,40px)"><div class="wrap"><div class="infobar rv"><dl class="n${info.length}">${info.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><div class="cta">${playButton(a)}</div></div></div></section>

    ${features}${shotsSec}${hl}${steps}${langs}${faq}

    <section class="sec" style="padding-block-start:0"><div class="wrap"><div class="cta-band rv">
      <h2 class="h2">${t("app.cta.t", { app: esc(a.name) })}</h2><p class="lead" style="margin-inline:auto">${t("app.cta.p")}</p>
      <div class="cta"><a class="btn btn-primary" href="mailto:${A.site.email}">${ic("mail")}<span dir="ltr">${A.site.email}</span></a></div></div></div></section>

    <dialog class="lb" id="lb" aria-label="${esc(a.name)}"><div class="lb-in" id="lb-in">
      <button class="round-btn x" data-lb="close" aria-label="${t("app.close")}">${ic("x")}</button>
      <button class="round-btn pv" data-lb="-1" aria-label="${t("app.prev")}">${ic("arrow-left", "flip")}</button>
      <img id="lb-img" alt="" width="720" height="1280">
      <button class="round-btn nx" data-lb="1" aria-label="${t("app.next")}">${ic("arrow", "flip")}</button>
      <p class="lb-cap" id="lb-cap"></p></div></dialog>`;
    setMeta(`${a.name} — ${pick(a.tagline)}`, pick(a.short));
    bindApp(a);
  }

  const docShell = inner => `<section class="doc"><div class="wrap">${inner}</div></section>`;
  const fmtDate = iso => new Date(iso + "T00:00:00").toLocaleDateString(lang === "ar" ? "ar-u-nu-latn" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
  function sectionsHTML(secs) {
    return secs.map(s => {
      const get = v => (isL10n(v) ? pick(v) : v);
      const p = get(s.p) || [], ul = get(s.ul) || [], p2 = get(s.p2) || [];
      return `<h2>${esc(get(s.h))}</h2>${p.map(x => `<p>${rich(x)}</p>`).join("")}${ul.length ? `<ul>${ul.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}${p2.map(x => `<p>${rich(x)}</p>`).join("")}`;
    }).join("");
  }
  function renderPrivacy() {
    const a = appBySlug(H.dataset.app), main = $("#main");
    if (!a) return;
    const pv = a.privacy;
    main.innerHTML = docShell(`
      <a class="crumb" href="../">${ic("arrow-left", "flip")}${t("doc.backto", { app: esc(a.name) })}</a>
      <h1>${esc(pick(pv.title))}</h1>
      <p class="meta">${t("doc.updated")}: ${fmtDate(a.privacyUpdated || A.terms.updated)}</p>
      ${lang === "ar" ? `<p class="note">${t("doc.trans")}</p>` : ""}
      <p class="intro">${rich(pick(pv.intro))}</p>${sectionsHTML(pv.sections)}`);
    setMeta(pick(pv.title) + " — Aztra Space", pick(pv.desc));
  }
  function renderTerms() {
    $("#main").innerHTML = docShell(`
      <a class="crumb" href="${ROOT}">${ic("arrow-left", "flip")}Aztra Space</a>
      <h1>${t("terms.h1")}</h1><p class="meta">${t("doc.updated")}: ${fmtDate(A.terms.updated)}</p>
      ${sectionsHTML(A.terms[lang])}`);
    setMeta(t("terms.title"), t("terms.desc"));
  }
  function render404() { setMeta(t("nf.title")); }

  function renderPage() {
    ({ home: renderHome, app: renderApp, privacy: renderPrivacy, terms: renderTerms, nf: render404 }[PAGE] || (() => {}))();
  }

  /* ----------------------------- التفاعلات ----------------------------- */
  let io;
  function observe() {
    if (!io) {
      io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          const el = e.target; el.classList.add("in"); io.unobserve(el);
          if (el.classList.contains("tilt")) setTimeout(() => el.classList.remove("rv", "in"), 1400);
        }
      }), { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    }
    $$(".rv:not(.in)").forEach(e => io.observe(e));
  }
  let pio;
  function pauseOffscreen() {
    if (!("IntersectionObserver" in window)) return;
    if (!pio) pio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("paused", !e.isIntersecting)), { rootMargin: "80px" });
    $$(".hero, .app-hero, .nf").forEach(e => pio.observe(e));
  }
  function stars() {
    const count = fine ? 34 : 16;
    $$(".stars").forEach(s => {
      if (s.childElementCount) return;
      s.innerHTML = Array.from({ length: count }, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;--d:${(3 + Math.random() * 5).toFixed(1)}s;--dl:-${(Math.random() * 8).toFixed(1)}s"></i>`).join("");
    });
  }
  let rafS;
  function updateScroll() {
    cancelAnimationFrame(rafS);
    rafS = requestAnimationFrame(() => {
      const h = $("#hdr"); if (h) h.classList.toggle("scrolled", scrollY > 8);
            const st = $("#steps");
      if (st) {
        const r = st.getBoundingClientRect(), wide = innerWidth >= 860;
        const prog = clamp((innerHeight * 0.75 - r.top) / (wide ? 260 : r.height), 0, 1);
        st.style.setProperty("--p", prog.toFixed(3));
        const items = $$(".step", st);
        items.forEach((s, i) => s.classList.toggle("on", prog > 0 && prog >= i / Math.max(1, items.length - 1) - 0.001));
      }
    });
  }
  function toast(msg) {
    const e = $("#toast"); if (!e) return;
    e.textContent = msg; e.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("show"), 2200);
  }
  function loadArabicFont() {
    if (lang !== "ar" || $("#ar-font")) return;
    const l = D.createElement("link"); l.id = "ar-font"; l.rel = "stylesheet";
    l.href = A.site.arabicFont === "local" ? ROOT + "assets/css/cairo-local.css" : "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap";
    D.head.appendChild(l);
  }
  function viewTransition(fn, cls) {
    if (!D.startViewTransition || reduced) { fn(); return null; }
    if (cls) H.classList.add(cls);
    const tr = D.startViewTransition(fn);
    tr.finished.finally(() => cls && H.classList.remove(cls));
    return tr;
  }
  const themeColor = () => { const m = $('meta[name="theme-color"]'); if (m) m.content = H.dataset.theme === "dark" ? "#001E23" : "#FFFFFF"; };
  let themeWave = null;
  function setTheme(next, x, y) {
    if (themeWave) { themeWave.remove(); themeWave = null; }
    if (H.dataset.theme === next) return;
    // Keep the live DOM and its animation timelines intact on every device.
    H.dataset.theme = next;
    store.set("az-theme", next);
    themeColor();
    if (reduced || matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) return;
    const w = D.documentElement.clientWidth, h = innerHeight;
    const r = $(".theme-ico")?.getBoundingClientRect();
    x = clamp(Number.isFinite(x) ? x : (r ? r.left + r.width / 2 : w / 2), 0, w);
    y = clamp(Number.isFinite(y) ? y : (r ? r.top + r.height / 2 : 0), 0, h);
    const radius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const layer = D.createElement("div"), wave = D.createElement("div");
    layer.className = "theme-wave";
    layer.setAttribute("aria-hidden", "true");
    wave.className = "theme-wave-circle";
    wave.style.cssText = `left:${x}px;top:${y}px;width:${2 * radius}px;height:${2 * radius}px`;
    layer.appendChild(wave);
    D.body.appendChild(layer);
    themeWave = layer;
    const cleanup = () => { layer.remove(); if (themeWave === layer) themeWave = null; };
    try {
      const animation = wave.animate([
        { transform: "translate(-50%,-50%) scale(.015)", opacity: .8 },
        { transform: "translate(-50%,-50%) scale(1.03)", opacity: 0 }
      ], { duration: 600, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" });
      animation.finished.then(cleanup, cleanup);
      setTimeout(cleanup, 750);
    } catch (_) { cleanup(); }
  }
  function setLang(next) {
    const apply = () => {
      lang = next; store.set("az-lang", next);
      H.lang = next; H.dir = next === "ar" ? "rtl" : "ltr";
      renderAll();
    };
    viewTransition(apply, "vt-fade");
  }

  /* --- صفحة التطبيق: المعرض، التكبير، الأسئلة --- */
  function bindApp(a) {
    const rail = $("#rail"), dots = $$("#dots i"), items = rail ? $$("button", rail) : [];
    const dir = () => (H.dir === "rtl" ? -1 : 1);
    let drag = null, moved = 0;
    if (rail) {
      const active = () => {
        const rc = rail.getBoundingClientRect(), mid = rc.left + rc.width / 2;
        let best = 0, bd = 1e9;
        items.forEach((b, i) => { const r = b.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
        dots.forEach((d, i) => d.classList.toggle("on", i === best));
      };
      rail.addEventListener("scroll", () => requestAnimationFrame(active), { passive: true });
      active();
      rail.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; drag = { x: e.clientX, s: rail.scrollLeft }; moved = 0; });
      addEventListener("pointermove", e => {
        if (!drag) return; const dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx));
        if (moved > 5) { rail.classList.add("drag"); rail.scrollLeft = drag.s - dx; }
      });
      addEventListener("pointerup", () => { if (!drag) return; drag = null; setTimeout(() => rail.classList.remove("drag"), 0); });
      $$("[data-rail]").forEach(b => b.addEventListener("click", () => {
        const w = items[0].getBoundingClientRect().width + 18;
        rail.scrollBy({ left: +b.dataset.rail * w * dir() * 1.5, behavior: reduced ? "auto" : "smooth" });
      }));
    }

    const lb = $("#lb"), img = $("#lb-img"), cap = $("#lb-cap"), G = galleryCache; let cur = 0;
    const show = i => {
      cur = (i + G.length) % G.length;
      img.src = `${appBase(a)}shots/${G[cur].f}`; img.alt = G[cur].a; cap.textContent = G[cur].a;
      img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    };
    $$("[data-shot]").forEach(b => b.addEventListener("click", () => { if (moved > 5) { moved = 0; return; } show(+b.dataset.shot); lb.showModal(); }));
    lb.addEventListener("click", e => {
      const b = e.target.closest("[data-lb]");
      if (b) { b.dataset.lb === "close" ? lb.close() : show(cur + +b.dataset.lb); }
      else if (e.target.id === "lb-in" || e.target === lb) lb.close();
    });
    lb.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") show(cur + (dir() === 1 ? 1 : -1));
      if (e.key === "ArrowLeft") show(cur + (dir() === 1 ? -1 : 1));
    });
    let sx = 0;
    lb.addEventListener("touchstart", e => (sx = e.changedTouches[0].clientX), { passive: true });
    lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) show(cur + (dx < 0 ? 1 : -1) * dir()); });

    $$(".qa").forEach(q => $("button", q).addEventListener("click", () => {
      const open = !q.classList.contains("open");
      $$(".qa.open").forEach(o => { o.classList.remove("open"); $("button", o).setAttribute("aria-expanded", "false"); });
      if (open) { q.classList.add("open"); $("button", q).setAttribute("aria-expanded", "true"); }
    }));
    $$('.btn[aria-disabled="true"]').forEach(b => b.addEventListener("click", () => toast(t("status.soon"))));
  }

  function copyEmail() {
    const ok = () => toast(t("contact.copied")), fail = () => toast(t("contact.fail"));
    const legacy = () => {
      const ta = D.createElement("textarea"); ta.value = A.site.email; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0;top:0";
      D.body.appendChild(ta); ta.select(); let r = false;
      try { r = D.execCommand("copy"); } catch (x) {}
      ta.remove(); r ? ok() : fail();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(A.site.email).then(ok, legacy); else legacy();
  }

  function closeMenu() {
    const h = $("#hdr"); if (!h) return;
    h.classList.remove("menu-open");
    const b = $(".menu-btn", h); if (b) b.setAttribute("aria-expanded", "false");
  }

  /* --- أحداث عامة (تُربط مرة واحدة) --- */
  function bindGlobal() {
    D.addEventListener("click", e => {
      const b = e.target.closest("[data-act]");
      if (b) {
        const act = b.dataset.act;
        if (act === "lang") setLang(lang === "ar" ? "en" : "ar");
        if (act === "theme") { const r = b.getBoundingClientRect(); setTheme(H.dataset.theme === "dark" ? "light" : "dark", r.left + r.width / 2, r.top + r.height / 2); }
        if (act === "menu") { const h = $("#hdr"), o = h.classList.toggle("menu-open"); b.setAttribute("aria-expanded", String(o)); }
        if (act === "copy") copyEmail();
      }
      if (e.target.closest(".mnav a")) closeMenu();
      const btn = e.target.closest(".btn");
      if (btn && !reduced) {
        const r = btn.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2, sp = D.createElement("span");
        sp.className = "ripple"; sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
        btn.appendChild(sp); setTimeout(() => sp.remove(), 700);
      }
    });
    D.addEventListener("keydown", e => {
      if (e.key === "Escape" && $("#hdr")?.classList.contains("menu-open")) { closeMenu(); $(".menu-btn")?.focus(); }
    });
    addEventListener("resize", () => { if (innerWidth >= 760) closeMenu(); });
    addEventListener("scroll", updateScroll, { passive: true });
    addEventListener("resize", updateScroll);

    if (fine && !reduced) {
      let raf;
      D.addEventListener("pointermove", e => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const card = e.target.closest && e.target.closest(".tilt:not(.rv)");
          if (card) {
            const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
            card.style.setProperty("--ry", ((px - 0.5) * 5).toFixed(2) + "deg");
            card.style.setProperty("--rx", ((0.5 - py) * 5).toFixed(2) + "deg");
            card.style.setProperty("--mx", (px * 100).toFixed(1) + "%"); card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
          }
          const hero = e.target.closest && e.target.closest(".hero, .app-hero");
          if (hero) {
            const r = hero.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
            $$("[data-depth]", hero).forEach(l => {
              const d = +l.dataset.depth;
              if (l.classList.contains("phone")) { l.style.setProperty("--px", (nx * d).toFixed(1)); l.style.setProperty("--py", (ny * d).toFixed(1)); }
              else { l.style.setProperty("--tx", (nx * d).toFixed(1) + "px"); l.style.setProperty("--ty", (ny * d).toFixed(1) + "px"); }
            });
          }
        });
      });
      D.addEventListener("pointerout", e => {
        const c = e.target.closest && e.target.closest(".tilt");
        if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); }
      });
    }
    matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", e => { if (!store.get("az-theme")) { H.dataset.theme = e.matches ? "dark" : "light"; themeColor(); } });
  }

  function renderAll() {
    loadArabicFont();
    shell();
    applyI18n();
    renderPage();
    stars();
    pauseOffscreen();
    observe();
    updateScroll();
    themeColor();
    H.classList.remove("i18n-wait");
  }
  bindGlobal();
  shell(); applyI18n(); H.classList.remove("i18n-wait"); loadArabicFont();
  loadApps().then(() => {
    renderAll();
    if (location.hash) setTimeout(() => { try { const el = $(location.hash); el && el.scrollIntoView(); } catch (e) {} }, 60);
  });
})();
