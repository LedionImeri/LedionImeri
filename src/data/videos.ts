import type { Video } from "@/types";

/**
 * Videos from youtube.com/@codewithledion.
 * To add one: copy the ID from the video URL (watch?v=ID), put a 16:9 thumbnail in
 * public/videos/ and add an entry here.
 */
export const videos: Video[] = [
  {
    id: "g6h9lZ5PdzI",
    title: "PunaKosova",
    description: "The job platform from my diploma: searching and applying, the employer dashboard, the admin panel and the PunaBot assistant.",
    duration: "6:01",
    published: "October 2026",
    thumbnail: "/videos/punakosova.webp",
    projectSlug: "punakosova",
  },
  {
    id: "G5rnm29UN2Y",
    title: "LemboHookline",
    description: "A webhook delivery platform: send an event once, and every subscribed endpoint receives its own signed request with retries.",
    duration: "6:01",
    published: "November 2026",
    thumbnail: "/videos/lembohookline.webp",
  },
  {
    id: "asTGAX2X0wU",
    title: "LemboShop",
    description: "An online store built from scratch in PHP and MySQL, with a cart, an admin dashboard and an AI shopping assistant.",
    duration: "5:32",
    published: "October 2026",
    thumbnail: "/videos/lemboshop.webp",
  },
  {
    id: "ESiqwGO6Ahg",
    title: "LemboEvents",
    description: "Discovering an event, booking a ticket and managing it all from the organizer’s side.",
    duration: "5:31",
    published: "October 2026",
    thumbnail: "/videos/lemboevents.webp",
    projectSlug: "lemboevents",
  },
  {
    id: "D4UHsaU9anE",
    title: "LemboFix",
    description: "Booking a local professional with a live calendar, then following the job through the provider and admin dashboards.",
    duration: "5:57",
    published: "October 2026",
    thumbnail: "/videos/lembofix.webp",
    projectSlug: "lembofix",
  },
];
