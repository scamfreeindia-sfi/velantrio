import { Check, X } from "lucide-react";
import type { ServiceContent } from "../../data/serviceContent";
import { PageSection } from "./PageSection";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/** When a service suits a buyer, when it does not, and how to judge the results. */
export function ServiceFit({ content, name }: { content: ServiceContent; name: string }) {
  const columns = [
    { title: "A good fit when", items: content.goodFit, Icon: Check, iconClass: "text-primary" },
    { title: "Not the right choice when", items: content.poorFit, Icon: X, iconClass: "text-muted-foreground" },
  ];

  return (
    <PageSection>
      <SectionHeading title={`Is ${name} right for you?`} />
      <div className="mt-12 grid md:grid-cols-2 gap-12 lg:gap-24">
        {columns.map(({ title, items, Icon, iconClass }) => (
          <Reveal key={title}>
            <h3 className="text-xl font-semibold tracking-tight text-foreground">{title}</h3>
            <ul className="mt-5 border-b border-border">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-4 border-t border-border py-5 text-lg text-foreground">
                  <Icon className={`mt-1 h-5 w-5 shrink-0 ${iconClass}`} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="mt-20 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:mt-28 lg:gap-20">
        <SectionHeading layout="stacked" title="How do you measure success?" />
        <dl className="border-b border-border">
          {content.metrics.map((metric) => (
            <div key={metric.name} className="grid gap-1 border-t border-border py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="text-lg font-semibold text-foreground">{metric.name}</dt>
              <dd className="text-base leading-relaxed text-muted-foreground">{metric.meaning}</dd>
            </div>
          ))}
        </dl>
      </div>
    </PageSection>
  );
}
