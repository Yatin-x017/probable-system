import Link from "next/link";
import { PageFrame, PageIntro } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";
import { LazyLiquidCheckout } from "@/components/convert/lazy-checkout";
import { getForcedState } from "@/lib/forced-state";

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ ref: string }>;
  searchParams: Promise<{ state?: string }>;
}) {
  const [{ ref }, state] = await Promise.all([params, getForcedState(searchParams)]);

  if (state === "declined") {
    return (
      <PageFrame>
        <section className="system-page">
          <div className="status-orb night" aria-hidden="true">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5.5" width="18" height="13" rx="3" />
              <path d="M3 10h18" />
            </svg>
          </div>
          <ScriptLine>not this time</ScriptLine>
          <h1>card declined</h1>
          <p className="lead">Your bank said no. Nothing was charged.</p>
          <div className="glass-card status-list" role="alert">
            <div className="status-row"><span>amount</span><b>₹ 25,000 website deposit</b></div>
            <div className="status-row"><span>card</span><b>ending 4242</b></div>
            <div className="status-row"><span>reason</span><b>declined by bank (limit or 3DS check)</b></div>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href={`/checkout/${ref}`}>try again</Link>
            <Link className="button button-secondary" href={`/checkout/${ref}/secure`}>pay with upi</Link>
          </div>
        </section>
      </PageFrame>
    );
  }

  if (state === "timeout") {
    return (
      <PageFrame>
        <section className="system-page">
          <div className="status-orb" aria-hidden="true">
            <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#0C1B3A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7.5V12l3 2" />
            </svg>
          </div>
          <ScriptLine>no reply</ScriptLine>
          <h1>payment timed out</h1>
          <p className="lead">I did not hear back from your bank. Check before you retry.</p>
          <div className="glass-card status-list" role="alert">
            <div className="status-row"><span>1 · check your bank app</span><b>for a pending charge</b></div>
            <div className="status-row"><span>2 · nothing after 10 minutes</span><b>retry the payment</b></div>
            <div className="status-row"><span>3 · still unsure</span><b>email me</b></div>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" href={`/checkout/${ref}`}>retry payment</Link>
            <Link className="button button-secondary" href="/contact">contact me</Link>
          </div>
        </section>
      </PageFrame>
    );
  }

  if (state === "empty") {
    return (
      <PageFrame>
        <section className="system-page">
          <ScriptLine>nothing due</ScriptLine>
          <h1>no invoice selected</h1>
          <p className="lead">Open a quote link from your email, or start a new brief.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/quote/demo">open sample quote</Link>
            <Link className="button button-secondary" href="/start">start a project</Link>
          </div>
        </section>
      </PageFrame>
    );
  }

  return (
    <PageFrame showCookie={false}>
      <div className="page-content" style={{ textAlign: "center" }}>
        <PageIntro script="almost there" title="pay yats" />
        <LazyLiquidCheckout
          refId={ref}
          initialProcessing={state === "processing"}
          initialDuplicate={state === "duplicate"}
        />
      </div>
    </PageFrame>
  );
}
