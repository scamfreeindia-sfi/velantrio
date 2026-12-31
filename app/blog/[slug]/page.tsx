import { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/app/data/blog";
import { ClosingCta } from "@/app/Components/site/ClosingCta";
import { Faq } from "@/app/Components/site/Faq";
import { JsonLd } from "@/app/Components/site/JsonLd";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { SITE_URL } from "@/app/data/company";
import { breadcrumbJsonLd, ORGANIZATION_ID } from "@/app/data/schema";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.title}`,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}/`,
    },
    openGraph: {
      images: ["/og-image.png"],
      title: post.title,
      description: post.description,
      url: `/blog/${slug}/`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const date = post.updated ? `Updated ${formatDate(post.updated)}` : formatDate(post.date);
  const url = `${SITE_URL}/blog/${slug}/`;

  return (
    <PageShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          url,
          mainEntityOfPage: url,
          image: `${SITE_URL}/og-image.png`,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          inLanguage: "en",
          author: { "@id": ORGANIZATION_ID },
          publisher: { "@id": ORGANIZATION_ID },
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", path: "/blog/" }, { name: post.title, path: `/blog/${slug}/` }])} />
      <PageHero
        width="narrow"
        back={{ href: "/blog", label: "Back to Insights" }}
        eyebrow={post.category}
        title={post.title}
        subtitle={`${date} · By ${post.author}`}
      />
      <PageSection width="narrow">
        <div className="mb-12 max-w-[44rem] border-l-4 border-primary pl-6">
          <h2 className="text-lg font-semibold text-foreground">The short answer</h2>
          <p className="mt-2 text-lg leading-relaxed text-foreground">{post.summary}</p>
        </div>
        <article className="article-body" dangerouslySetInnerHTML={{ __html: post.content }} />
      </PageSection>
      <Faq items={post.faqs} title="Related questions" />
      <ClosingCta
        title="Discuss Your Operational Roadmap"
        text="Tell us which process takes up the most time, and we will explain how a pilot could work."
        label="Speak with an Operations Specialist"
      />
    </PageShell>
  );
}
