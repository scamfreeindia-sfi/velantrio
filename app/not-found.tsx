import type { Metadata } from "next";
import { ButtonLink } from "./Components/site/ButtonLink";
import { PageHero } from "./Components/site/PageHero";
import { PageShell } from "./Components/site/PageShell";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <PageShell>
      <PageHero title="We can't find that page" subtitle="The link may be old, or the address may have a typo.">
        <ButtonLink href="/">Go to Homepage</ButtonLink>
        <ButtonLink href="/services" variant="outline">View Our Services</ButtonLink>
      </PageHero>
    </PageShell>
  );
}
