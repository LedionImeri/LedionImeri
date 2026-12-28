import { BrandIcon } from "@/components/ui/BrandIcon";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { socials } from "@/data/socials";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="display-sm text-2xl text-paper">{site.footerLine}</p>
          <p className="mt-3 text-fog">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
        <ul className="-ml-3 flex gap-1 md:-mr-3 md:ml-0">
          {socials.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.label} (opens in a new tab)`}
                className="grid size-11 place-items-center text-fog transition-colors hover:text-paper"
              >
                <BrandIcon name={s.id} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
