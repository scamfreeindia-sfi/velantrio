import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/app/data/blog";
import { ButtonLink } from "@/app/Components/site/ButtonLink";
import { EmptyState } from "@/app/Components/site/EmptyState";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { Reveal } from "@/app/Components/site/Reveal";

export const metadata: Metadata = {
  title: "Insights & Articles",
  description: "Expert advice on BPO, KPO, and data validation from the Velantrio team.",
  alternates: {
    canonical: "/blog/",
  },
};

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Knowledge Base"
        title="Industry Insights & Analysis"
        subtitle="Explore our latest strategic articles on optimizing back-office operations, QA calibration, and global scale."
      />
      <PageSection tone="steel">
        {blogPosts.length === 0 && (
          <EmptyState title="No articles yet" text="New articles are on the way. Until then, see how we can help your team.">
            <ButtonLink href="/services">View Our Services</ButtonLink>
          </EmptyState>
        )}
        <div className="grid md:grid-cols-2 gap-6">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 2) * 90}>
              <Link
                href={`/blog/${post.slug}`}
                className="home-card home-card-lift group flex flex-col p-7 sm:p-10 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
              >
                <p className="text-sm font-medium text-muted-foreground">
                  <span className="font-semibold text-primary">{post.category}</span> ·{" "}
                  {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                </p>
                <h2 className="font-display-wide mt-4 text-[1.625rem] font-semibold leading-snug tracking-[-0.02em] text-foreground text-balance">
                  {post.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">{post.description}</p>
                <div className="mt-auto pt-8 flex flex-wrap items-center justify-between gap-3 text-base">
                  <span className="text-muted-foreground">By {post.author}</span>
                  <span className="inline-flex items-center gap-2 font-semibold text-primary">
                    Read full article
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
