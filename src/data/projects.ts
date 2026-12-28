import type { Project, SmallProject } from "@/types";

const GH = "https://github.com/LedionImeri";
const EVENTS = `${GH}/LemboEvents-Event-Management-Platform`;
const FIX = `${GH}/LemboFix-Modern-Service-Management-Platform`;
const FLOW = `${GH}/LemboFlow-Modern-Business-Management-Invoicing-Platform-`;
const PUNA = `${GH}/PunaKosova-Modern-Job-Search-Recruitment-Platform-`;
const KOSOVA = `${GH}/visitkosova`;
const GAME = `${GH}/humantouchgame`;

/**
 * Featured projects, in display order. Each one also gets a page at /work/<slug>.
 * Code excerpts are copied from the linked repositories and trimmed for length.
 */
export const projects: Project[] = [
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
    slug: "wearelembo",
    name: "WeAreLembo",
    kind: "Studio website",
    year: "2026",
    context: "My studio, live",
    tagline: "The front door of my own web studio.",
    summary:
      "A site for the studio I build websites under. The name comes from the lembus, the swift ship of the ancient Illyrians, and the drawing in the hero follows it.",
    features: [
      "Its own identity: serif headlines, oxblood and brass on near-black",
      "Services, selected work, process and contact on a single page",
      "Every project labelled honestly as personal, concept or university work",
    ],
    stack: ["React", "Tailwind CSS", "Lucide", "Vercel"],
    links: { live: "https://wearelembo-kappa.vercel.app/" },
    cover: { src: "/projects/wearelembo-home.webp", alt: "WeAreLembo homepage with the headline We build. You grow.", width: 1800, height: 1125 },
    layout: "right",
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
export const featuredSlugs = ["visitkosova", "lemboevents", "lembofix", "punakosova", "dissonance", "wearelembo"];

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
