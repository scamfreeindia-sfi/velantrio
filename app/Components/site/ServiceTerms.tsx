import { serviceTerms } from "../../data/serviceTerms";
import { Feature } from "./Feature";
import { PageSection } from "./PageSection";
import { SectionHeading } from "./SectionHeading";

/** Pricing models, tools and an example SLA for one service. */
export function ServiceTerms({ id }: { id: string }) {
  const terms = serviceTerms[id];

  return (
    <PageSection tone="steel">
      <SectionHeading
        title="How is it priced?"
        subtitle="We quote each project individually. The price depends on volume, skill level, hours of coverage and the amount of quality checking."
      />
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {terms.pricing.map((item) => (
          <Feature key={item.model} title={item.model}>{item.when}</Feature>
        ))}
      </div>

      <div className="mt-20 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:mt-28 lg:gap-20">
        <div>
          <SectionHeading layout="stacked" title="What could the SLA look like?" />
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            This is an example to adapt, not a commitment. Your targets are agreed in the contract, after the pilot shows what is realistic.
          </p>
          <h3 className="mt-10 text-xl font-semibold tracking-tight text-foreground">Which tools do we use?</h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{terms.tools}</p>
        </div>
        <table className="h-fit w-full border-b border-foreground/15 text-left">
          <thead>
            <tr>
              <th scope="col" className="w-1/2 py-4 pr-4 text-base font-semibold text-foreground">Measure</th>
              <th scope="col" className="py-4 text-base font-semibold text-foreground">Example target</th>
            </tr>
          </thead>
          <tbody>
            {terms.sampleSla.map((row) => (
              <tr key={row.measure} className="border-t border-foreground/15 align-top">
                <th scope="row" className="py-5 pr-4 text-base font-medium text-foreground">{row.measure}</th>
                <td className="py-5 text-base text-muted-foreground">{row.target}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageSection>
  );
}
