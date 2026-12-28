import { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/app/data/blog";
import { ClosingCta } from "@/app/Components/site/ClosingCta";
import { PageHero } from "@/app/Components/site/PageHero";
import { PageSection } from "@/app/Components/site/PageSection";
import { PageShell } from "@/app/Components/site/PageShell";
import { VERIFIED_ACCURACY } from "@/app/data/company";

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
      type: "article",
      publishedTime: post.date,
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

  const date = new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

  return (
    <PageShell>
      <PageHero
        width="narrow"
        back={{ href: "/blog", label: "Back to Insights" }}
        eyebrow={post.category}
        title={post.title}
        subtitle={`${date} · By ${post.author}`}
      />
      <PageSection width="narrow" beforeRise>
        <article className="article-body" dangerouslySetInnerHTML={{ __html: post.content }} />
      </PageSection>
      <ClosingCta
        title="Discuss Your Operational Roadmap"
        text={`Explore how Velantrio can help your team optimize back-office workflows, reduce SLA latency, and achieve ${VERIFIED_ACCURACY.toLowerCase()} accuracy, measured per batch and reported daily.`}
        label="Speak with an Operations Specialist"
      />
    </PageShell>
  );
}
