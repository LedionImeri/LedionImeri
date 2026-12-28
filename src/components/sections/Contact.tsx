import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmail } from "@/components/sections/CopyEmail";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line bg-coal">
      <div className="shell">
        <h2 id="contact-title" className="display text-[clamp(2.6rem,7.6vw,7.25rem)] leading-[0.92]">
          Have something
          <br />
          to build?
        </h2>

        <div className="mt-14 grid gap-x-12 gap-y-14 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-md text-lg">Tell me about the role or the project. A few sentences are enough to start.</p>
            <CopyEmail email={profile.email} />
            <ul className="mt-10 border-t border-line">
              {socials.map((s) => (
                <li key={s.id} className="border-b border-line">
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-4">
                    <BrandIcon name={s.id} className="size-5 text-fog transition-colors group-hover:text-paper" />
                    <span className="font-semibold text-paper">{s.label}</span>
                    <span className="hidden text-fog sm:inline">{s.note}</span>
                    <ArrowUpRight aria-hidden="true" className="ml-auto size-5 text-fog transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt-soft" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
