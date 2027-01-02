import type { Project, SmallProject } from "@/types";

const GH = "https://github.com/LedionImeri";
const EVENTS = `${GH}/LemboEvents-Event-Management-Platform`;
const FIX = `${GH}/LemboFix-Modern-Service-Management-Platform`;
const FLOW = `${GH}/LemboFlow-Modern-Business-Management-Invoicing-Platform-`;
const PUNA = `${GH}/PunaKosova-Modern-Job-Search-Recruitment-Platform-`;
const KOSOVA = `${GH}/visitkosova`;
const KERKO = `${GH}/Kerkopun`;
const TECH = `${GH}/LemboTech`;
const PASTRIMI = `${GH}/pastrimikaquve`;
const GAME = `${GH}/humantouchgame`;

/**
 * Featured projects, in display order. Each one also gets a page at /work/<slug>.
 * Code excerpts are copied from the linked repositories and trimmed for length.
 */
export const projects: Project[] = [
  {
    slug: "kerkopun",
    name: "KerkoPun",
    kind: "Recruitment platform",
    year: "2026",
    context: "Live product",
    tagline: "Every job is reviewed before anyone sees it.",
    summary:
      "A job search and recruitment platform for Kosovo. Candidates search, apply with one CV and follow every step of an application. Companies publish openings and pick who to interview.",
    features: [
      "Job search and filters by city, category, salary and way of working",
      "Candidate and employer accounts, with every application tracked from sent to interview",
      "Company profiles and job publishing, with listings that expire on their own",
      "KerkoBot, an AI career assistant told to recommend only jobs listed on the site",
      "Albanian and English on the same addresses",
      "A PDF CV drawn from the candidate’s profile",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "Auth.js", "Groq API", "Vercel"],
    links: { live: "https://www.kerkopun.com/", repo: KERKO },
    cover: { src: "/projects/kerkopun-home.webp", alt: "KerkoPun homepage in English, with job search and a tile map of Kosovo’s cities", width: 1800, height: 1125 },
    layout: "wide",
    underside: {
      caption: "People type “puneneprizren” in one go. The search splits it into known words and finds the jobs in Prizren.",
      code: {
        file: "src/lib/search.ts",
        href: `${KERKO}/blob/main/src/lib/search.ts`,
        language: "ts",
        source: String.raw`/** Splits "puneneprizren" into known words. */
const from = (start: number): string[] | null => {
  if (start === word.length) return [];
  if (dead.has(start)) return null;
  for (const part of vocabulary) {
    if (!word.startsWith(part, start)) continue;
    const rest = from(start + part.length);
    if (rest) {
      return places.has(part) ? [places.get(part)!, ...rest] : rest;
    }
  }
  dead.add(start);
  return null;
};`,
      },
      tables: [
        { name: "jobs", columns: ["company_id", "location_id", "title", "salary_min", "status", "expires_at"] },
        { name: "applications", columns: ["job_id", "user_id", "cv_file_id", "status"] },
      ],
    },
    study: {
      problem:
        "A job board is only useful if its listings can be trusted. Old openings, fake ones and applications that disappear without an answer are what people give up on, so KerkoPun treats each of them as something the software has to prevent.",
      decisions: [
        {
          title: "Nothing is public until it is approved",
          body: "A listing moves from draft to review to approved, and its clock starts only on approval. Editing a live listing sends it back to review and keeps the days it had left. Every public query checks the expiry date, so an expired job disappears at once.",
        },
        {
          title: "Read a search the way it was meant",
          body: "“pune ne Peje” and “punë në Pejë” give the same results, and city names work in their usual Albanian forms. Words like “vende pune” mean every job, so they are not searched for as text.",
        },
        {
          title: "Apply once, even with two tabs open",
          body: "The application locks the listing while it is saved, and a unique index on job and candidate stops a second one from being created.",
          code: {
            file: "src/server/services/applications.ts",
            href: `${KERKO}/blob/main/src/server/services/applications.ts`,
            language: "ts",
            source: String.raw`// The lock keeps the listing from closing between this check and the insert.
const [row] = await tx
  .select({ job: jobs, company: companies })
  .from(jobs)
  .innerJoin(companies, eq(companies.id, jobs.companyId))
  .where(eq(jobs.id, jobId))
  .for("share", { of: jobs });
if (!row || !isPublic(row.job, row.company)) {
  throw new AppError("Shpallja nuk pranon më aplikime.");
}`,
          },
        },
        {
          title: "Give the assistant less",
          body: "KerkoBot gets the active jobs and a short profile. The code leaves out the candidate’s name, email, phone number and files, because the assistant doesn’t need them to help.",
        },
      ],
      gallery: [
        { src: "/projects/kerkopun-jobs.webp", alt: "Job search page with filters for category, employment type and way of working", caption: "Job search with filters", width: 1800, height: 1125 },
        { src: "/projects/kerkopun-job.webp", alt: "Job page with description, salary and expiry date", caption: "A job listing, with its salary and expiry date", width: 1800, height: 1125 },
        { src: "/projects/kerkopun-employers.webp", alt: "Page for employers with the headline Fill your opening with the right person", caption: "The page for employers", width: 1800, height: 1125 },
        { src: "/projects/kerkopun-albanian.webp", alt: "KerkoPun homepage in Albanian", caption: "The same homepage in Albanian, the default language", width: 1800, height: 1125 },
      ],
    },
  },
  {
    slug: "volana",
    name: "Volana Ink Spot",
    kind: "Tattoo studio website",
    year: "2026",
    context: "Live for a real studio",
    tagline: "A dark, quiet stage for the studio’s own work.",
    summary:
      "A one-page site for a tattoo studio in Fushë Kosovë and Gostivar. Volana is the moon, so a crescent runs through the whole design, from the logo to the two locations.",
    features: [
      "Gallery of the studio’s real tattoos, with a full-screen viewer",
      "Two locations in two countries, each with its own booking link",
      "Booking form that writes the WhatsApp message for you",
      "Studio identity in heavy capitals, italic serif and bone on black",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Vercel"],
    links: { live: "https://www.volanainkspot.site/" },
    cover: { src: "/projects/volana-home.webp", alt: "Volana Ink Spot homepage with the headline Ink that tells your story", width: 1800, height: 1125 },
    layout: "left",
    study: {
      problem:
        "People choose a tattoo studio by looking at its tattoos. The site had to show that work early, say where the studio is, and make the first message easy to send.",
      decisions: [
        {
          title: "Let the photos lead",
          body: "The palette stays near black and bone, so the only strong colour on the page comes from the tattoos themselves.",
        },
        {
          title: "Book in a chat people already use",
          body: "The form asks for a name, a phone number, a city, an idea and an optional date. Then it opens WhatsApp with the message already written. The visitor reads it and presses send.",
        },
      ],
      gallery: [
        { src: "/projects/volana-gallery.webp", alt: "Gallery section with photos of tattoos", caption: "The gallery", width: 1800, height: 1125 },
        { src: "/projects/volana-about.webp", alt: "About section with the headline More than ink. It’s personal.", caption: "About the studio", width: 1800, height: 1125 },
        { src: "/projects/volana-locations.webp", alt: "Two location cards, Fushë Kosovë and Gostivar", caption: "Two cities, one moon", width: 1800, height: 1125 },
        { src: "/projects/volana-booking.webp", alt: "Booking form next to a WhatsApp button", caption: "Booking a session", width: 1800, height: 1125 },
      ],
    },
  },
  {
    slug: "wearelembo",
    name: "WeAreLembo",
    kind: "Digital agency",
    year: "2026",
    context: "My own brand, live",
    tagline: "The front door of my own digital agency.",
    summary:
      "The agency I build modern websites and digital experiences under. The name comes from the lembus, the swift ship of the ancient Illyrians, and the drawing in the hero follows it.",
    features: [
      "Four services: websites, online stores, custom web applications and UI/UX design",
      "Its own identity: serif headlines, oxblood and brass on near-black",
      "Enquiry form that prepares the email for you, in your own email app",
      "Every project labelled honestly as personal, concept or university work",
      "Services, selected work, process and contact on a single page",
    ],
    stack: ["React", "Tailwind CSS", "Lucide", "Vercel"],
    links: { live: "https://www.wearelembo.online/" },
    cover: { src: "/projects/wearelembo-cover.webp", alt: "WeAreLembo homepage with the headline We build. You grow.", width: 1800, height: 1125 },
    layout: "wide",
    study: {
      problem:
        "A studio site has to show how the studio works before anyone reads a word. This one also had to be honest that the work it shows is personal and concept work, not client projects.",
      decisions: [
        {
          title: "Give it a voice of its own",
          body: "High-contrast serif type, a deep red and a muted brass make it feel closer to a printed page than to a software product.",
        },
        {
          title: "Label the work",
          body: "Each project says what it is: personal, concept, university or portfolio demo. The illustrations are marked as mockups.",
        },
      ],
      gallery: [
        { src: "/projects/wearelembo-services.webp", alt: "Services section on a deep red background", caption: "Services", width: 1800, height: 1125 },
        { src: "/projects/wearelembo-process.webp", alt: "Process section with four steps", caption: "Process", width: 1800, height: 1125 },
      ],
    },
  },
  {
    slug: "pastrimi",
    name: "Pastrimi i Kauçave",
    kind: "Cleaning service website",
    year: "2027",
    context: "Live for a real business",
    tagline: "Before and after, one drag apart.",
    summary:
      "The website of Pastrim i Kauçave Ermali, a sofa and upholstery cleaning service that works across Kosovo. It presents the services, shows the results on real furniture and makes it easy to get in touch. The site is in Albanian.",
    features: [
      "Before and after slider on the business’s own jobs, for mouse, touch and keyboard",
      "Four services: sofas, armchairs, upholstered seats and furniture textiles",
      "Booking by WhatsApp with the message already written, or by phone and Viber",
      "Map of Kosovo for a service that comes to the customer",
      "A “send a photo” link for anyone unsure if their furniture can be cleaned",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide", "Vercel"],
    links: { live: "https://www.pastrimikauqave.com/", repo: PASTRIMI },
    cover: { src: "/projects/pastrimi-home.webp", alt: "Pastrim i Kauçave Ermali homepage, with a slider that compares a brown sofa before and after cleaning", width: 1800, height: 1125 },
    layout: "right",
    underside: {
      caption: "Dragging the line writes its position straight to the page, so React has nothing to render while it moves.",
      code: {
        file: "src/components/Compare.tsx",
        href: `${PASTRIMI}/blob/main/src/components/Compare.tsx`,
        language: "ts",
        // A plain template, because the excerpt contains one of its own.
        source: `const clamp = (value: number) => Math.min(100, Math.max(0, value));

function moveTo(next: number) {
  const value = clamp(next);
  root.current?.setAttribute("data-touched", "");
  root.current?.style.setProperty("--pos", \`\${value}%\`);
  handle.current?.setAttribute("aria-valuenow", String(Math.round(value)));
}

function moveToPointer(event: PointerEvent) {
  const box = root.current?.getBoundingClientRect();
  if (box) moveTo(((event.clientX - box.left) / box.width) * 100);
}`,
      },
      tables: [
        { name: "Work", columns: ["id", "title", "before", "after"] },
        { name: "City", columns: ["name", "x", "y", "label"] },
      ],
    },
    study: {
      problem:
        "Anyone can write that they clean well. What convinces a customer is the same sofa before and after, so the site had to put that comparison first and keep the way to an appointment short.",
      decisions: [
        {
          title: "Show the result before describing it",
          body: "The first thing on the page is a real sofa with a line down the middle. Further down, six pieces of furniture can be compared the same way, and every photo comes from the business’s own work.",
        },
        {
          title: "A slider anyone can use",
          body: "The line follows the mouse and the finger, and it also moves with the arrow keys. On a phone, scrolling down the page doesn’t drag it by accident.",
        },
        {
          title: "No form to fill in",
          body: "Customers of a local service already call and write on WhatsApp. The buttons open a chat with the first message written, a phone call or Viber, and nobody has to register.",
        },
        {
          title: "Claim only what is confirmed",
          body: "The data given to search engines has the name, phone number, services and area. It leaves out prices, ratings and opening hours, because the business hadn’t confirmed any.",
        },
      ],
      gallery: [
        { src: "/projects/pastrimi-gallery.webp", alt: "Gallery with a large before and after comparison of an armchair and six thumbnails", caption: "Six jobs to compare", width: 1800, height: 1125 },
        { src: "/projects/pastrimi-services.webp", alt: "Services section with photos of a sofa and an armchair", caption: "The services", width: 1800, height: 1125 },
        { src: "/projects/pastrimi-why.webp", alt: "Section with reasons to choose the business, next to a photo of cleaning in progress", caption: "Why choose them, with a photo of the work", width: 1800, height: 1125 },
        { src: "/projects/pastrimi-map.webp", alt: "Map of Kosovo with a dashed border and eight cities", caption: "The coverage map, with a border stitched like a seam", width: 1800, height: 1125 },
      ],
    },
  },
  {
    slug: "lembotech",
    name: "LemboTech",
    kind: "Demo online store",
    year: "2026",
    context: "University project",
    notice: "This is a demonstration project. Prices, stock and orders are simulated, and no real payments are processed.",
    tagline: "A full electronics store where nothing is really for sale.",
    summary:
      "One hundred products in ten categories, with a cart, a checkout and an admin dashboard behind them. The interface is in Albanian.",
    features: [
      "Search, sorting and filters by category, brand, price and availability",
      "Product pages with photos, specifications and reviews",
      "A cart that works before you sign in and moves into your account when you do",
      "Simulated checkout, with order status to follow in your account",
      "Admin dashboard for products, orders and customers",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Auth.js", "Vercel"],
    links: { live: "https://lembotech-sandy.vercel.app/", repo: TECH },
    cover: { src: "/projects/lembotech-products.webp", alt: "LemboTech product list with categories, filters and a banner saying the store is a demonstration", width: 1800, height: 1125 },
    layout: "left",
    underside: {
      caption: "Stock and prices are checked again inside the order’s own transaction. If the total changed, nothing is ordered.",
      code: {
        file: "src/server/orders/place-order.ts",
        href: `${TECH}/blob/main/src/server/orders/place-order.ts`,
        language: "ts",
        source: String.raw`const products = await lockProducts(tx, items.map(({ productId }) => productId));
const lines = items.map(({ productId, quantity }) => {
  const product = products.get(productId);
  return {
    productId,
    quantity,
    price: product?.price.toFixed(2) ?? "0",
    limit: product?.isActive ? quantityLimit(product.stock) : 0,
  };
});
if (lines.some(({ quantity, limit }) => quantity > limit)) {
  return { status: "unavailable" };
}
const { subtotal, delivery, total } = cartTotals(lines);
if (total !== expectedTotal) return { status: "changed" };`,
      },
      tables: [
        { name: "products", columns: ["id", "slug UNIQUE", "price", "stock", "soldCount", "isActive"] },
        { name: "orders", columns: ["orderNumber UNIQUE", "userId", "idempotencyKey", "status", "total"] },
      ],
    },
    study: {
      problem:
        "LemboTech was built for a university seminar on e-business. The money is simulated, but the situations are real: two people want the last item, a price changes during checkout, or someone presses the button twice.",
      decisions: [
        {
          title: "Say that it’s a demo, everywhere",
          body: "A banner sits on top of the store, prices and stock are labelled as demo values, and the newsletter form says that it saves nothing. Nobody should mistake it for a shop that will send them a laptop.",
        },
        {
          title: "One checkout, one order",
          body: "Each checkout carries its own key, and the database allows that key once per customer. If the first answer gets lost and the form is sent again, the customer sees the order that already exists.",
        },
        {
          title: "Lock products in the same order",
          body: "An order locks its products sorted by id. Two orders that share products then wait for each other in turn, and never in a circle.",
        },
      ],
      gallery: [
        { src: "/projects/lembotech-home.webp", alt: "LemboTech homepage with the headline Teknologjia, më afër teje", caption: "The homepage", width: 1800, height: 1125 },
        { src: "/projects/lembotech-search.webp", alt: "Search results for Logitech", caption: "Search results for “logitech”", width: 1800, height: 1125 },
        { src: "/projects/lembotech-product.webp", alt: "Product page with a demo price and a quantity selector", caption: "A product page, with its demo price", width: 1800, height: 1125 },
        { src: "/projects/lembotech-cart.webp", alt: "Shopping cart with two products and a summary", caption: "The cart", width: 1800, height: 1125 },
      ],
    },
  },
  {
    slug: "visitkosova",
    name: "VisitKosova",
    kind: "Travel platform",
    year: "2026",
    context: "Personal project, live",
    tagline: "A bilingual travel guide that plans the trip for you.",
    summary:
      "Twenty-five places across Kosovo with a map, a search that ignores accents and a planner that turns your interests into a day-by-day route. Everything runs in English and Albanian.",
    features: [
      "Trip planner that builds a route-ordered itinerary in the browser, with no API",
      "Interactive Leaflet map with filters and Google Maps directions",
      "Accent-insensitive search: “uje” finds “Ujëvarat”",
      "English and Albanian for every label, description and button",
      "Favorites that stay in sync across tabs",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Leaflet", "Vercel"],
    links: { live: "https://www.visitkosova.online/", repo: KOSOVA },
    cover: { src: "/projects/visitkosova-home.webp", alt: "VisitKosova homepage with a photo of Leqinat Lake and the headline Discover the Beauty of Kosovo", width: 1800, height: 1125 },
    layout: "wide",
    underside: {
      caption: "The planner orders your stops by always driving to the nearest one next, starting from Prishtina.",
      code: {
        file: "lib/planner.ts",
        href: `${KOSOVA}/blob/main/lib/planner.ts`,
        language: "ts",
        source: String.raw`/** Order places with a nearest-neighbour route starting from Prishtina. */
function route(list: Place[]) {
  const remaining = [...list];
  const ordered: Place[] = [];
  let current = PRISHTINA;
  while (remaining.length) {
    let best = 0;
    let bestDist = Infinity;
    remaining.forEach((p, i) => {
      const d = distanceKm(current, p.coords);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    const [next] = remaining.splice(best, 1);
    ordered.push(next);
    current = next.coords;
  }
  return ordered;
}`,
      },
      tables: [
        { name: "Place", columns: ["slug", "name { en, sq }", "category", "coords", "halfDays", "interests", "highlights"] },
        { name: "PlannerDay", columns: ["day", "slots", "overnight", "driveKm"] },
      ],
    },
    study: {
      problem:
        "Information about visiting Kosovo is easy to find in pieces and hard to turn into a plan. VisitKosova puts the places, the map and the itinerary in one product, for visitors in English and for locals in Albanian.",
      decisions: [
        {
          title: "Plan the trip without a server",
          body: "The planner scores every place against your interests, fills the half-day slots you have, then orders the stops with a nearest-neighbour route. Straight-line distance is multiplied by 1.35, because mountain roads are rarely straight. It runs in the browser, so there is no API to pay for or wait on.",
        },
        {
          title: "Make a missing translation fail the build",
          body: "The Albanian dictionary is typed against the English one. If a label exists in one language and not the other, TypeScript stops the build before a visitor can see the gap.",
        },
        {
          title: "Generate pages from data",
          body: "Adding a destination means adding one entry to a file. Its page, map marker, search result and planner option all follow from that entry.",
        },
      ],
      gallery: [
        { src: "/projects/visitkosova-destinations.webp", alt: "Destination cards with search and category filters", caption: "Destinations with search and category filters", width: 1800, height: 1125 },
        { src: "/projects/visitkosova-map.webp", alt: "Interactive map of Kosovo with markers and a list of places", caption: "The map, with every place in one view", width: 1800, height: 1125 },
        { src: "/projects/visitkosova-planner.webp", alt: "Generated three day itinerary with driving distances", caption: "A generated three-day itinerary", width: 1800, height: 1125 },
        { src: "/projects/visitkosova-prizren.webp", alt: "Prizren destination page", caption: "A destination page", width: 1800, height: 1125 },
      ],
    },
  },
  {
    slug: "lemboevents",
    name: "LemboEvents",
    kind: "Event ticketing",
    year: "2026",
    context: "Personal project",
    tagline: "Sell a ticket once. Scan it once.",
    summary:
      "Attendees find events and book tickets, organizers sell them and check guests in by camera, and administrators moderate the platform.",
    features: [
      "Digital tickets with signed QR codes, printable and calendar-ready",
      "Camera check-in with a live counter and a clear valid, used or invalid result",
      "Organizer analytics: revenue, sales over time and check-in rate",
      "Search by city, date, price and distance from you",
      "LemboBot, an assistant that searches the real event database",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Groq API"],
    links: { repo: EVENTS, video: "https://www.youtube.com/watch?v=ESiqwGO6Ahg" },
    cover: { src: "/projects/lemboevents-home.webp", alt: "LemboEvents homepage with event search", width: 1280, height: 720 },
    layout: "left",
    underside: {
      caption: "Every QR code carries a signature. The server checks it, then the database allows one check-in per ticket.",
      code: {
        file: "includes/qrcode.php",
        href: `${EVENTS}/blob/main/includes/qrcode.php`,
        language: "php",
        source: String.raw`function ticket_signature(string $code): string
{
    return substr(hash_hmac('sha256', 'ticket:' . $code, APP_SECRET), 0, 10);
}

/** Extracts and verifies a ticket code from a scanned payload. */
function parse_ticket_payload(string $raw): ?array
{
    $raw = strtoupper(trim($raw));
    $raw = preg_replace('/\s+/', '', $raw);
    if (preg_match('/^LEMBO1\.([A-Z0-9]{16})\.([A-F0-9]{10})$/', $raw, $m)) {
        $valid = hash_equals(strtoupper(ticket_signature($m[1])), $m[2]);
        return ['code' => $m[1], 'signed' => true, 'signature_ok' => $valid];
    }`,
      },
      tables: [
        { name: "tickets", columns: ["id", "booking_item_id", "code UNIQUE", "attendee_name", "status"] },
        { name: "check_ins", columns: ["id", "ticket_id UNIQUE", "checked_in_by", "method", "checked_in_at"] },
      ],
    },
    study: {
      problem:
        "Ticketing looks simple until two people buy the last ticket, or one ticket is shown at two doors. I built LemboEvents without a framework so those cases had to be solved in my own code and schema.",
      decisions: [
        {
          title: "Never sell a ticket that isn’t there",
          body: "A booking locks its ticket types with SELECT … FOR UPDATE, then runs a guarded update that only succeeds while stock remains. In testing, twelve parallel buyers competing for the last three tickets produced exactly three bookings.",
          code: {
            file: "includes/booking.php",
            href: `${EVENTS}/blob/main/includes/booking.php`,
            language: "php",
            source: String.raw`$ok = db_exec('UPDATE ticket_types SET quantity_sold = quantity_sold + ?
    WHERE id = ? AND quantity - quantity_sold >= ?',
    [$l['qty'], $l['type']['id'], $l['qty']]);
if ($ok !== 1) {
    throw new BookingException('Sorry — ' . $l['type']['name'] . ' just sold out.');
}`,
          },
        },
        {
          title: "Let the database settle a double scan",
          body: "The check-in table has a unique key on the ticket. If two scanners read the same ticket at the same moment, one insert wins and the other door sees “already used”.",
          code: {
            file: "database schema",
            href: `${EVENTS}/tree/main/database`,
            language: "sql",
            source: String.raw`CREATE TABLE check_ins (
    id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ticket_id       INT UNSIGNED NOT NULL,
    checked_in_by   INT UNSIGNED NULL,
    method          ENUM('qr','manual') NOT NULL DEFAULT 'qr',
    checked_in_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_check_ins_ticket (ticket_id)`,
          },
        },
        {
          title: "Write the QR encoder",
          body: "The codes come from my own PHP encoder that renders SVG, so tickets need no image library and no outside service.",
        },
      ],
      gallery: [
        { src: "/projects/lemboevents-check-in.webp", alt: "QR check-in screen showing a valid ticket", caption: "Check-in by camera", width: 1280, height: 720 },
        { src: "/projects/lemboevents-event.webp", alt: "Event page with ticket types", caption: "An event page with several ticket types", width: 1280, height: 720 },
        { src: "/projects/lemboevents-organizer-dashboard.webp", alt: "Organizer dashboard with revenue chart", caption: "The organizer dashboard, with demo data", width: 1280, height: 720 },
        { src: "/projects/lemboevents-ticket.webp", alt: "Digital tickets with QR codes", caption: "Digital tickets", width: 1280, height: 720 },
      ],
    },
  },
  {
    slug: "lembofix",
    name: "LemboFix",
    kind: "Service marketplace",
    year: "2026",
    context: "Personal project",
    tagline: "Real availability, booked in four steps.",
    summary:
      "Customers compare local professionals and book a real free slot. Providers run their calendar, services and requests from a dashboard of their own.",
    features: [
      "Four-step booking: services, live calendar, address, demo payment",
      "Availability built from working hours, breaks, days off and existing bookings",
      "Dashboards for customers, providers and administrators",
      "Reviews only after a completed job, one per booking",
      "LemboBot turns “my sink is leaking” into matching plumbers",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Groq API"],
    links: { repo: FIX, video: "https://www.youtube.com/watch?v=D4UHsaU9anE" },
    cover: { src: "/projects/lembofix-home.webp", alt: "LemboFix homepage with the headline Find trusted professionals for any job", width: 1440, height: 810 },
    layout: "right",
    underside: {
      caption: "A slot is offered only if the whole job fits before closing time and overlaps nothing.",
      code: {
        file: "includes/availability.php",
        href: `${FIX}/blob/main/includes/availability.php`,
        language: "php",
        source: String.raw`$step = max(15, (int) config('booking.slot_interval'));
$slots = [];
for ($start = $open; $start + $duration <= $close; $start += $step) {
    if ($start < $earliest) {
        continue;
    }
    $end = $start + $duration;
    foreach ($busy as [$bStart, $bEnd]) {
        if ($start < $bEnd && $end > $bStart) {
            continue 2;
        }
    }
    $slots[] = minutes_to_time($start);
}
return $slots;`,
      },
      tables: [
        { name: "availability", columns: ["provider_id", "day_of_week", "is_working", "start_time", "end_time", "break_start", "break_end"] },
        { name: "time_off", columns: ["provider_id", "start_date", "end_date", "type"] },
      ],
    },
    study: {
      problem:
        "Booking a plumber usually means a phone call and a guess. LemboFix shows the hours a professional is really free and lets the customer take one, without letting two customers take the same one.",
      decisions: [
        {
          title: "Work availability out, don’t store it",
          body: "Free slots are calculated from weekly hours, breaks, time off and current bookings each time they’re needed. The customer’s calendar and the provider’s preview use the same functions, so they can’t disagree.",
        },
        {
          title: "Check again before saving",
          body: "Creating a booking locks the provider’s row and re-checks the slot inside the transaction. A second customer who was looking at the same time gets a clear message to pick another one.",
          code: {
            file: "includes/bookings.php",
            href: `${FIX}/blob/main/includes/bookings.php`,
            language: "php",
            source: String.raw`$pdo->beginTransaction();
try {
    db_query('SELECT id FROM provider_profiles WHERE id = ? FOR UPDATE', [$providerId]);

    if (!in_array($time, available_slots($providerId, $date, $duration), true)) {
        $pdo->rollBack();`,
          },
        },
        {
          title: "Keep working when the AI doesn’t",
          body: "LemboBot uses Groq when a key is set. Without one, or when the service is down, it falls back to rules and a database search, and still shows real providers.",
        },
      ],
      gallery: [
        { src: "/projects/lembofix-booking.webp", alt: "Booking wizard with calendar and time slots", caption: "Choosing a time from the live calendar", width: 1440, height: 810 },
        { src: "/projects/lembofix-provider.webp", alt: "Provider profile with services and next free days", caption: "A provider profile", width: 1440, height: 810 },
        { src: "/projects/lembofix-provider-dashboard.webp", alt: "Provider dashboard with booking requests", caption: "The provider dashboard, with demo data", width: 1440, height: 810 },
        { src: "/projects/lembofix-admin.webp", alt: "Admin overview with platform numbers", caption: "The admin overview, with demo data", width: 1440, height: 810 },
      ],
    },
  },
  {
    slug: "punakosova",
    name: "PunaKosova",
    kind: "Job platform",
    year: "2026",
    context: "Diploma project",
    tagline: "The job platform that became my diploma.",
    summary:
      "Candidates build a profile, search openings and apply with a CV. Employers publish jobs and move applicants through review. The interface is in Albanian, with an AI assistant called PunaBot.",
    features: [
      "Separate areas for candidates, employers and administrators",
      "Online applications with a PDF CV and a cover letter",
      "Application status and notifications at every change",
      "Saved jobs and filters by city, category and type",
      "PunaBot answers in Albanian and English through the Groq API",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Groq API"],
    links: {
      repo: PUNA,
      video: "https://www.youtube.com/watch?v=g6h9lZ5PdzI",
    },
    cover: { src: "/projects/punakosova-home.webp", alt: "PunaKosova homepage with job search, in Albanian", width: 1800, height: 908 },
    layout: "wide",
    underside: {
      caption: "One application per candidate per job: checked in PHP, and guaranteed by a unique key.",
      code: {
        file: "punakosova/jobs/apply.php",
        href: `${PUNA}/blob/main/punakosova/jobs/apply.php`,
        language: "php",
        source: String.raw`require_role('candidate');

$id = input_int('id');
$uid = current_user_id();

$stmt = $pdo->prepare('SELECT j.*, c.name AS company_name, c.logo, c.user_id AS employer_id
    FROM jobs j JOIN companies c ON c.id = j.company_id JOIN users u ON u.id = c.user_id
    WHERE j.id = ? AND ' . PUBLIC_JOB_SQL);
$stmt->execute([$id]);
$job = $stmt->fetch();

// A ka aplikuar më parë?
$chk = $pdo->prepare('SELECT id FROM applications WHERE job_id = ? AND candidate_id = ?');
$chk->execute([$id, $uid]);`,
      },
      tables: [
        { name: "jobs", columns: ["id", "company_id", "category_id", "title", "city", "employment_type", "deadline", "status"] },
        { name: "applications", columns: ["job_id", "candidate_id", "cover_letter", "cv_file", "status"] },
      ],
    },
    study: {
      problem:
        "PunaKosova set out to make the connection between candidates and employers in Kosovo simpler and better organized. I designed, built and documented it as the final project of my bachelor’s degree.",
      decisions: [
        {
          title: "Three roles, three workspaces",
          body: "Each workspace page starts by requiring a role. A candidate, an employer and an administrator each get their own navigation and can only reach their own data.",
        },
        {
          title: "Rules live in the schema too",
          body: "A unique key on job and candidate means a double click or a second tab can’t create a second application, whatever the PHP above it does.",
        },
        {
          title: "Keep the AI key on the server",
          body: "The chat widget talks to a PHP endpoint, and only that endpoint talks to Groq. The key never reaches the browser.",
        },
      ],
      gallery: [
        { src: "/projects/punakosova-categories.webp", alt: "Job categories and newest listings", caption: "Categories and the newest jobs", width: 1800, height: 908 },
        { src: "/projects/punakosova-applications.webp", alt: "List of a candidate's applications with status", caption: "A candidate’s applications", width: 468, height: 288 },
        { src: "/projects/punakosova-employer.webp", alt: "Employer dashboard", caption: "The employer dashboard", width: 474, height: 292 },
        { src: "/projects/punakosova-apply.webp", alt: "Application form with CV and cover letter", caption: "Applying with a CV", width: 470, height: 290 },
      ],
    },
  },
  {
    slug: "dissonance",
    name: "DISSONANCE",
    kind: "Horror game",
    year: "2026",
    context: "Team lead and developer, Frost Game Jam",
    tagline: "Two voices say they’re human. One is lying.",
    summary:
      "A first-person psychological horror game my team made in 48 hours. You choose who to trust, and the facility changes with every choice. Almost everything in it is generated by code.",
    features: [
      "A complete run from New Game to two different endings",
      "16 rooms and corridors built from a single editor script",
      "Every sound synthesized at runtime, with no audio files",
      "Power-routing puzzle and a three-layer hacking minigame",
      "Checkpoint saves, settings and full menus",
    ],
    stack: ["Unity", "C#", "URP", "TextMeshPro"],
    links: { repo: GAME },
    cover: null,
    layout: "left",
    underside: {
      caption: "The whole story is a set of flags. Every door, light and character rebuilds itself from them.",
      code: {
        file: "Scripts/Core/GameState.cs",
        href: `${GAME}/blob/main/TheHumanTouch/Assets/HumanTouch/Scripts/Core/GameState.cs`,
        language: "cs",
        source: String.raw`public static void Set(string flag)
{
    if (string.IsNullOrEmpty(flag)) return;
    if (flags.Add(flag)) FlagSet?.Invoke(flag);
}

/// <summary>The impostor wins if a human life was sacrificed.</summary>
public static bool BadPath => Has(Flags.GuardKilled) || Has(Flags.MedbayCut);

public static SaveData ToSave()
{
    var d = new SaveData { objective = Objective, checkpoint = Checkpoint };
    d.flags.AddRange(flags);
    return d;
}`,
      },
      tables: [{ name: "Flags", columns: ["zax_awake", "medbay_cut", "saw_guard", "guard_spared", "guard_killed", "has_keycard", "ending_started"] }],
    },
    study: {
      problem:
        "The jam’s theme was “The Human Touch”, and we had 48 hours. The goal was a complete, stable game from start to either ending, so the scope had to fit the clock.",
      decisions: [
        {
          title: "Generate the content",
          body: "There was no time to model rooms or record sound. One editor script builds the whole facility from primitives, and footsteps, alarms, heart monitors and voices are synthesized while the game runs.",
        },
        {
          title: "Store the story as flags",
          body: "Progress is a set of named flags, and every system rebuilds its state from them. Saving, loading and restarting stay consistent because there is only one thing to save.",
        },
        {
          title: "Make the puzzle the moral choice",
          body: "The generator carries five megawatts. Opening the security door takes three, and the only way to get them is to cut the life support in the medical bay.",
        },
      ],
      team: [
        { name: "Ledion Imeri", role: "Team lead, developer" },
        { name: "Shkodrani Ndrecaj", role: "Creative director" },
        { name: "Ledri Billurdagu", role: "Programmer, developer" },
        { name: "Leke Kryeziu", role: "Creative director, asset designer" },
        { name: "Nart Salihu", role: "Designer" },
      ],
      gallery: [],
    },
  },
  {
    slug: "lemboflow",
    name: "LemboFlow",
    kind: "Invoicing",
    year: "2026",
    context: "Personal project",
    tagline: "Invoices that always add up.",
    summary:
      "Invoicing, partial payments and revenue tracking for small businesses, with branded PDF export and an assistant that answers from your own data.",
    features: [
      "Live totals that match the saved invoice to the cent",
      "Branded PDF invoices with paid, overdue and draft marks",
      "Full and partial payments with automatic status updates",
      "Overdue detection without a scheduled job",
      "A private demo account for every visitor, deleted automatically",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Dompdf", "Groq API"],
    links: { repo: FLOW },
    cover: { src: "/projects/lemboflow-invoice.webp", alt: "Sample PDF invoice exported from LemboFlow", width: 1547, height: 2188 },
    layout: "wide",
    underside: {
      caption: "Invoice numbers are reserved inside the same transaction as the invoice, so two can never collide.",
      code: {
        file: "src/invoices.php",
        href: `${FLOW}/blob/main/src/invoices.php`,
        language: "php",
        source: String.raw`function next_invoice_number(int $userId, string $prefix, int $year): string
{
    $pdo = db();
    $pdo->prepare(
        'INSERT INTO invoice_sequences (user_id, year, last_number)
         VALUES (?, ?, LAST_INSERT_ID(1))
         ON DUPLICATE KEY UPDATE last_number = LAST_INSERT_ID(last_number + 1)'
    )->execute([$userId, $year]);

    $number = (int) $pdo->query('SELECT LAST_INSERT_ID()')->fetchColumn();

    return sprintf('%s-%d-%04d', $prefix, $year, $number);
}`,
      },
      tables: [{ name: "invoice_sequences", columns: ["user_id", "year", "last_number"] }],
    },
    study: {
      problem:
        "An invoice that is one cent off, or shares a number with another one, is worse than no invoice. LemboFlow treats both as problems to rule out in the design.",
      decisions: [
        {
          title: "Money is never a float",
          body: "Amounts are converted to whole cents and calculated with half-up rounding, using integers in PHP and BigInt in JavaScript. The live preview and the saved invoice always agree.",
        },
        {
          title: "Numbers can’t collide",
          body: "The next number comes from an atomic upsert in the invoice’s own transaction. If the invoice fails to save, the number is released.",
        },
        {
          title: "An issued invoice doesn’t change",
          body: "Product names, prices and tax are copied onto each line. Editing a product later never rewrites an invoice that was already sent.",
        },
      ],
      gallery: [],
    },
  },
];

/** Projects shown large on the homepage. The rest of `projects` appear in the index below them. */
export const featuredSlugs = ["kerkopun", "volana", "wearelembo", "pastrimi", "lembotech", "visitkosova", "lemboevents", "lembofix", "punakosova", "dissonance"];

/** Compact list under the featured projects. */
export const moreProjects: SmallProject[] = [
  { name: "LemboShop", description: "Online store with a cart, admin dashboard and an AI shopping assistant.", stack: ["PHP", "MySQL", "Groq API"], links: { repo: `${GH}/LemboShop-Modern-E-Commerce-Platform`, video: "https://www.youtube.com/watch?v=asTGAX2X0wU" } },
  { name: "LemboHookline", description: "Webhook delivery with signed requests, retries and a dead-letter queue.", stack: ["Go", "PostgreSQL", "React", "TypeScript"], links: { video: "https://www.youtube.com/watch?v=G5rnm29UN2Y" } },
  { name: "StockWise AI", description: "Warehouse and inventory management with an unchangeable movement ledger. University project.", stack: ["PHP", "MySQL", "xAI API"], links: { repo: `${GH}/StockWiseAI-` } },
  { name: "Planora AI", description: "Task and calendar planning with conflict detection and AI scheduling. University project.", stack: ["PHP", "MySQL", "xAI API"], links: { repo: `${GH}/PlanoraAI` } },
  { name: "Orbit Quiz", description: "Ten questions about space in one HTML file with no dependencies.", stack: ["HTML", "CSS", "JavaScript"], links: { live: "https://ledionimeri.github.io/space-quiz/", repo: `${GH}/space-quiz` } },
  { name: "Portfolio, first version", description: "The site this one replaces.", stack: ["React", "Vite"], links: { live: "https://www.ledionimeri.com/", repo: `${GH}/modern-portfolio-react` } },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = featuredSlugs.map((s) => getProject(s)).filter((p): p is Project => Boolean(p));
export const indexedProjects = projects.filter((p) => !featuredSlugs.includes(p.slug));
