import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "../data/blog";
import { keyServices } from "../data/company";
import { servicePath } from "../data/schema";
import { serviceContent } from "../data/serviceContent";
import { Reveal } from "./site/Reveal";
import { SectionHeading } from "./site/SectionHeading";

/** Lists only material that can be read in full on this site. */
export function ResourceList() {
  const groups = [
    {
      title: "Guides",
      items: blogPosts.map((post) => ({ href: `/blog/${post.slug}`, title: post.title, text: post.description })),
    },
    {
      title: "Service explainers",
      items: keyServices.map((service) => ({
        href: servicePath(service.id),
        title: serviceContent[service.id].question,
        text: serviceContent[service.id].metaDescription,
      })),
    },
  ];

  return (
    <div className="space-y-20">
      {groups.map((group) => (
        <div key={group.title}>
          <SectionHeading title={group.title} />
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {group.items.map((item, i) => (
              <Reveal key={item.href} delay={(i % 3) * 90}>
                <Link
                  href={item.href}
                  className="home-card home-card-lift group flex flex-col p-7 sm:p-8 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary"
                >
                  <h3 className="text-xl font-semibold leading-snug tracking-tight text-foreground">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">{item.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-7 text-base font-semibold text-primary">
                    Read in full
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
