import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="shell flex min-h-svh flex-col items-start justify-center pt-18">
      <h1 className="display text-[clamp(2.6rem,8vw,7rem)]">Nothing here</h1>
      <p className="mt-6 max-w-md text-lg">This address doesn’t lead anywhere. The projects are a good place to pick up again.</p>
      <ButtonLink href="/#work" className="mt-9">
        See the projects
      </ButtonLink>
    </section>
  );
}
