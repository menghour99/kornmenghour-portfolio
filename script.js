const WORKS = [
  {"slug":"d03","cat":"nat","title":"Coronation Day, 22nd anniversary","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"d01","cat":"nat","title":"Chapei Dang Veng, warm wood","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"d04","cat":"nat","title":"Chapei Dang Veng, blue","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"c19","cat":"nat","title":"Paris Peace Agreement, desert","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"c20","cat":"nat","title":"Paris Peace Agreement, gold","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"b15","cat":"nat","title":"King's birthday, arch portrait","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"a16","cat":"nat","title":"Coronation Day, 21st anniversary","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"a15","cat":"nat","title":"King Father memorial day","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"a17","cat":"nat","title":"Independence Day","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"b06","cat":"nat","title":"Victory over Genocide Day","client":"SN5 Real Estate","w":1000,"h":1250},
  {"slug":"b04","cat":"nat","title":"Salute to the armed forces","client":"SN5 Real Estate","w":1000,"h":1250},
  {"slug":"c04","cat":"nat","title":"Cambodia joins UNESCO","client":"Kravan PVC Curtain","w":1000,"h":1000},
  {"slug":"c05","cat":"nat","title":"UNESCO memorial","client":"Kravan PVC Curtain","w":1000,"h":1000},
  {"slug":"c14","cat":"nat","title":"Koh Ker on the UNESCO list","client":"UNESCO series","w":1000,"h":1000},
  {"slug":"e12","cat":"nat","title":"King's birthday, night blue","client":"Royal series","w":1000,"h":1000},
  {"slug":"e15","cat":"nat","title":"King's birthday, golden curtains","client":"Royal series","w":1000,"h":1000},
  {"slug":"e18","cat":"nat","title":"King's birthday, navy and gold","client":"Royal series","w":1000,"h":1000},
  {"slug":"e22","cat":"nat","title":"Royal Ploughing Ceremony","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"c01","cat":"fest","title":"Chenh Preah Vassa, meadow","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"d02","cat":"fest","title":"Chenh Preah Vassa, golden hall","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"c17","cat":"fest","title":"Pchum Ben room scene","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"c18","cat":"fest","title":"Pchum Ben bamboo tiffin","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"c15","cat":"fest","title":"Pchum Ben, city tiffin","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"c16","cat":"fest","title":"Pchum Ben, wooden tiffin","client":"LGS Real Estate","w":1000,"h":1000},
  {"slug":"e10","cat":"fest","title":"Visak Bochea, banyan","client":"Holiday series","w":1000,"h":1000},
  {"slug":"b14","cat":"fest","title":"Visak Bochea, skyline","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"e07","cat":"fest","title":"Visak Bochea, Buddha statue","client":"Holiday series","w":1000,"h":1000},
  {"slug":"b08","cat":"fest","title":"Meak Bochea","client":"Holiday series","w":1000,"h":1250},
  {"slug":"e23","cat":"fest","title":"Khmer New Year, gold type","client":"Holiday series","w":1000,"h":1000},
  {"slug":"e24","cat":"fest","title":"Khmer New Year, picnic","client":"Holiday series","w":1000,"h":1000},
  {"slug":"e44","cat":"fest","title":"Khmer New Year, water blessing","client":"Holiday series","w":1000,"h":1000},
  {"slug":"e08","cat":"fest","title":"Khmer New Year, star","client":"Holiday series","w":1000,"h":1000},
  {"slug":"b09","cat":"fest","title":"Lunar New Year 2026 notice","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"a05","cat":"fest","title":"Ching Ming festival","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"e06","cat":"fest","title":"Ching Ming festival, tomb","client":"Holiday series","w":1000,"h":1000},
  {"slug":"b16","cat":"brand","title":"Kenor Pink-Pink launch","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"b18","cat":"brand","title":"Kenor 5-in-1 pricing","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"b19","cat":"brand","title":"Three flavors, one price","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"b17","cat":"brand","title":"Old vs new packaging","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"b02","cat":"brand","title":"Kenor 5-in-1, 700 g","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"b03","cat":"brand","title":"Packaging update, yellow","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"a01","cat":"brand","title":"Packaging update, dark","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"a20","cat":"brand","title":"Packaging update, pink","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"a19","cat":"brand","title":"Two flavors, $15","client":"Kenor Body Scrub","w":1000,"h":1000},
  {"slug":"b05","cat":"brand","title":"Cosmetics company cover","client":"OEM Kakada Cosmetic","w":1000,"h":439},
  {"slug":"b13","cat":"prop","title":"Telegram channel launch","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"b10","cat":"prop","title":"Telegram channel, yellow phone","client":"SN5 Real Estate","w":1000,"h":1250},
  {"slug":"b20","cat":"prop","title":"Twin villa listing","client":"CSVT Real Estate","w":1000,"h":1250},
  {"slug":"b11","cat":"prop","title":"Reel cover","client":"SN5 Real Estate","w":787,"h":1400},
  {"slug":"b12","cat":"prop","title":"Russey Keo branch banner","client":"SN5 Real Estate","w":1000,"h":439},
  {"slug":"b01","cat":"prop","title":"Villa listing, special price","client":"SN5 Real Estate","w":1000,"h":1333},
  {"slug":"b07","cat":"prop","title":"Showroom tour cover","client":"SN5 Real Estate","w":787,"h":1400},
  {"slug":"a14","cat":"prop","title":"Team introduction","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"a18","cat":"prop","title":"Follow our Telegram","client":"SN5 Real Estate","w":1000,"h":1000},
  {"slug":"a10","cat":"prop","title":"House deal promotion","client":"Cam Land","w":1000,"h":400},
  {"slug":"e21","cat":"prod","title":"Water Gun X3, green","client":"Jong Ban","w":1000,"h":667},
  {"slug":"e41","cat":"prod","title":"Water Gun X3, red","client":"Jong Ban","w":1000,"h":667},
  {"slug":"a02","cat":"prod","title":"Water Gun Auto","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e38","cat":"prod","title":"Pocket selfie tripod","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e04","cat":"prod","title":"4-head cable charger, gold","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e03","cat":"prod","title":"4-head cable charger, 65W","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e27","cat":"prod","title":"Magnetic 6-in-1 cable","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e20","cat":"prod","title":"360° face-tracking tripod","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e02","cat":"prod","title":"Clip-on selfie light","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e28","cat":"prod","title":"Selfie light, details","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e05","cat":"prod","title":"Wireless mic for phones","client":"Jong Ban","w":1000,"h":1100},
  {"slug":"e32","cat":"prod","title":"Digital lightning cable","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e35","cat":"prod","title":"6-port USB charger","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e36","cat":"prod","title":"2-in-1 selfie stick tripod","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e42","cat":"prod","title":"EDC pocket flashlight","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e34","cat":"prod","title":"Discount promotion","client":"Jong Ban","w":1000,"h":760},
  {"slug":"e19","cat":"prod","title":"Free delivery promotion","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e39","cat":"prod","title":"Shop cover","client":"Jong Ban","w":1000,"h":380},
  {"slug":"c06","cat":"ind","title":"Panel PU explainer","client":"Kravan PVC Curtain","w":1600,"h":800},
  {"slug":"c08","cat":"ind","title":"Rapid door and air curtain","client":"Kravan PVC Curtain","w":1600,"h":800},
  {"slug":"c10","cat":"ind","title":"Which insect killer for the factory?","client":"Kravan PVC Curtain","w":1600,"h":800},
  {"slug":"c12","cat":"ind","title":"Insect killer, torn-paper style","client":"Kravan PVC Curtain","w":1000,"h":1000},
  {"slug":"c13","cat":"ind","title":"Insect killer, glue-board type","client":"Kravan PVC Curtain","w":1000,"h":1000},
  {"slug":"c02","cat":"ind","title":"Insect killer light, EL1S","client":"Kravan PVC Curtain","w":1000,"h":1000},
  {"slug":"c03","cat":"ind","title":"Insect killer light, GL1S","client":"Kravan PVC Curtain","w":1000,"h":1000},
  {"slug":"e14","cat":"intl","title":"Women's Day, 3D pink 8","client":"Holiday series","w":1000,"h":1000},
  {"slug":"a07","cat":"intl","title":"Women's Day, big 8","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e26","cat":"intl","title":"Women's Day, butterflies","client":"Holiday series","w":1000,"h":1000},
  {"slug":"e29","cat":"intl","title":"Women's Day, illustration","client":"Holiday series","w":1000,"h":1000},
  {"slug":"a06","cat":"intl","title":"Mother's Day, rainbow","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"e31","cat":"intl","title":"Mother's Day, spring park","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e37","cat":"intl","title":"Mother's Day, heart","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"a08","cat":"intl","title":"Father's Day, superhero","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"a09","cat":"intl","title":"Father's Day, city walk","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"a03","cat":"intl","title":"Children's Day","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"e30","cat":"intl","title":"Labor Day, 3D numeral","client":"Suor's Media","w":1000,"h":1000},
  {"slug":"a04","cat":"intl","title":"Labor Day, hard hat","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"e43","cat":"soc","title":"The problem","client":"Suor's Media","w":1000,"h":1000},
  {"slug":"e17","cat":"soc","title":"The answer","client":"Suor's Media","w":1000,"h":1000},
  {"slug":"e01","cat":"soc","title":"We can help your business","client":"Suor's Media","w":1000,"h":1000},
  {"slug":"e09","cat":"soc","title":"Services summary","client":"Suor's Media","w":1000,"h":1000},
  {"slug":"e25","cat":"soc","title":"Social media management","client":"Suor's Media","w":1000,"h":1000},
  {"slug":"e13","cat":"soc","title":"Follow on Instagram","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"e16","cat":"soc","title":"Follow on TikTok","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"e11","cat":"soc","title":"Join our Telegram","client":"LJ Furniture","w":1000,"h":1000},
  {"slug":"e33","cat":"soc","title":"Follow on Instagram","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"e45","cat":"soc","title":"Join our Telegram","client":"Jong Ban","w":1000,"h":1000},
  {"slug":"a11","cat":"food","title":"Strawberry soda","client":"Pick Up Coffee Milk Tea","w":1000,"h":1000},
  {"slug":"a12","cat":"food","title":"Discount cover, 40%","client":"Pick Up Coffee Milk Tea","w":1000,"h":529},
  {"slug":"a13","cat":"food","title":"Coffee shop menu","client":"Coffee shop","w":1000,"h":750},
  {"slug":"e40","cat":"food","title":"Iced coffee","client":"Asera Café","w":933,"h":1400}
];

const WALL = ["c01", "b18", "d03", "b13", "e21", "c17", "b16", "d01", "e41", "b20", "c19", "e38"];
const $ = s => document.querySelector(s);

/* poster wall */
(function () {
  const wall = $("#wall");

  for (let r = 0; r < 3; r++) {
    const row = document.createElement("div");
    row.className = "row";
    const order = WALL.map((_, i) => WALL[(i + r * 4) % WALL.length]);

    [...order, ...order].forEach(slug => {
      const image = new Image();
      image.src = "img/t/" + slug + ".jpg";
      image.alt = "";
      image.decoding = "async";
      row.appendChild(image);
    });

    wall.appendChild(row);
  }
})();

/* categories */
const CATS = [
  {k:"nat", t:"National & heritage", d:"Royal ceremonies, independence, peace and UNESCO heritage days."},
  {k:"fest", t:"Festivals & Buddhist days", d:"Khmer New Year, Pchum Ben, Visak Bochea, Chenh Preah Vassa and more."},
  {k:"brand", t:"Brands", d:"Kenor body scrub launches and packaging updates, plus a cosmetics cover."},
  {k:"prop", t:"Real estate", d:"Listings, Telegram channel promos and reel covers."},
  {k:"prod", t:"Product ads", d:"Phone accessories and gadgets for Jong Ban."},
  {k:"ind", t:"Industrial", d:"Kravan PVC Curtain: insect killers, panels and fast doors."},
  {k:"intl", t:"International days", d:"Women's, Mother's, Father's, Children's and Labor Day posters."},
  {k:"soc", t:"Social & agency", d:"Channel promos and service ads for Suor's Media, LJ Furniture and Jong Ban."},
  {k:"food", t:"Food & café", d:"Menus, drinks and promotions."}
];

$("#worksub").textContent = WORKS.length + " pieces, sorted by category. Tap any piece to view it larger.";

const chips = $("#chips");
const cats = $("#cats");

CATS.forEach(category => {
  category.items = WORKS.filter(work => work.cat === category.k);

  const link = document.createElement("a");
  link.className = "chip";
  link.href = "#cat-" + category.k;
  link.dataset.k = category.k;
  link.append(category.t + " ");

  const count = document.createElement("small");
  count.textContent = category.items.length;
  link.append(count);
  chips.appendChild(link);

  const section = document.createElement("div");
  section.className = "cat";
  section.id = "cat-" + category.k;

  const head = document.createElement("div");
  head.className = "cat-head";

  const left = document.createElement("div");
  const title = document.createElement("h3");
  title.className = "cat-title";
  title.textContent = category.t;

  const description = document.createElement("p");
  description.textContent = category.d;
  left.append(title, description);

  const number = document.createElement("span");
  number.className = "cat-n";
  number.textContent = category.items.length + " pieces";
  head.append(left, number);

  const grid = document.createElement("div");
  grid.className = "grid";

  category.items.forEach(work => {
    const index = WORKS.indexOf(work);
    const figure = document.createElement("figure");
    figure.className = "card";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "open";
    button.dataset.i = index;
    button.setAttribute("aria-label", "View " + work.title);

    const image = new Image();
    image.src = "img/" + work.slug + ".jpg";
    image.alt = work.title + " – " + work.client;
    image.width = work.w;
    image.height = work.h;
    image.loading = "lazy";
    image.decoding = "async";
    button.appendChild(image);

    const caption = document.createElement("figcaption");
    const workTitle = document.createElement("b");
    workTitle.textContent = work.title;

    const client = document.createElement("span");
    client.textContent = work.client;
    caption.append(workTitle, client);
    figure.append(button, caption);
    grid.appendChild(figure);
  });

  section.append(head, grid);
  cats.appendChild(section);
});

/* highlight the category being read */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const key = entry.target.id.slice(4);
      chips.querySelectorAll(".chip").forEach(chip => {
        if (chip.dataset.k === key) {
          chip.setAttribute("aria-current", "true");
        } else {
          chip.removeAttribute("aria-current");
        }
      });
    });
  }, {rootMargin: "-30% 0px -60% 0px"});

  document.querySelectorAll(".cat").forEach(section => observer.observe(section));
}

/* lightbox */
const lb = $("#lb");
let list = [];
let pos = 0;
let opener = null;

function show() {
  const work = list[pos];
  $("#lbimg").src = "img/" + work.slug + ".jpg";
  $("#lbimg").alt = work.title + " – " + work.client;
  $("#lbt").textContent = work.title;
  $("#lbc").textContent = work.client;
  $("#lbn").textContent = (pos + 1) + " / " + list.length;
}

function openAt(index, button) {
  const work = WORKS[index];
  list = CATS.find(category => category.k === work.cat).items;
  pos = Math.max(0, list.indexOf(work));
  opener = button;
  show();
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  $("#lbx").focus();
}

function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = "";
  if (opener) opener.focus();
}

function step(direction) {
  pos = (pos + direction + list.length) % list.length;
  show();
}

cats.addEventListener("click", event => {
  const button = event.target.closest(".open");
  if (button) openAt(+button.dataset.i, button);
});

$("#lbx").addEventListener("click", closeLb);
$("#lbp").addEventListener("click", () => step(-1));
$("#lbnx").addEventListener("click", () => step(1));

lb.addEventListener("click", event => {
  if (event.target === lb || event.target.tagName === "FIGURE") closeLb();
});

document.addEventListener("keydown", event => {
  if (lb.hidden) return;

  if (event.key === "Escape") closeLb();
  else if (event.key === "ArrowLeft") step(-1);
  else if (event.key === "ArrowRight") step(1);
  else if (event.key === "Tab") {
    const focusables = [$("#lbx"), $("#lbp"), $("#lbnx")];
    const index = focusables.indexOf(document.activeElement);
    event.preventDefault();
    focusables[(index + (event.shiftKey ? -1 : 1) + focusables.length) % focusables.length].focus();
  }
});

/* copy email */
$("#copy").addEventListener("click", async event => {
  const button = event.currentTarget;
  const oldText = button.textContent;

  try {
    await navigator.clipboard.writeText($("#mail").textContent);
    button.textContent = "Copied";
  } catch (error) {
    const range = document.createRange();
    range.selectNodeContents($("#mail"));
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = "Selected, press copy";
  }

  setTimeout(() => {
    button.textContent = oldText;
  }, 2000);
});

/* drag the category bar left or right */
let chipsDragging = false;
let chipsStartX = 0;
let chipsStartScroll = 0;
let chipsMoved = false;

let chipsWheelTarget = chips.scrollLeft;
let chipsWheelFrame = 0;

function animateChipsWheel() {
  const distance = chipsWheelTarget - chips.scrollLeft;

  if (Math.abs(distance) < 0.6) {
    chips.scrollLeft = chipsWheelTarget;
    chipsWheelFrame = 0;
    return;
  }

  chips.scrollLeft += distance * 0.18;
  chipsWheelFrame = requestAnimationFrame(animateChipsWheel);
}

chips.addEventListener(
  "wheel",
  event => {
    event.preventDefault();

    const delta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

    if (!chipsWheelFrame) {
      chipsWheelTarget = chips.scrollLeft;
    }

    const maxScroll = chips.scrollWidth - chips.clientWidth;
    chipsWheelTarget = Math.max(
      0,
      Math.min(maxScroll, chipsWheelTarget + delta)
    );

    if (!chipsWheelFrame) {
      chipsWheelFrame = requestAnimationFrame(animateChipsWheel);
    }
  },
  { passive: false }
);

window.addEventListener("pointermove", event => {
  if (!chipsDragging) return;

  const distance = event.clientX - chipsStartX;
  if (Math.abs(distance) > 5) chipsMoved = true;
  chips.scrollLeft = chipsStartScroll - distance;
});

window.addEventListener("pointerup", () => {
  chipsDragging = false;

  if (chipsMoved) {
    setTimeout(() => {
      chipsMoved = false;
    }, 0);
  }
});

window.addEventListener("pointercancel", () => {
  chipsDragging = false;
  chipsMoved = false;
});

chips.addEventListener(
  "wheel",
  event => {
    event.preventDefault();

    const scrollAmount =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

    chips.scrollLeft += scrollAmount;
  },
  { passive: false }
);
