import Link from "next/link";
import { PageFrame } from "@/components/site/page-frame";
import { ScriptLine } from "@/components/site/brand";
import { PreviewForm } from "@/components/interactive";

export default async function SecureCheckoutPage({
  params,
}: {
  params: Promise<{ ref: string }>;
}) {
  const { ref } = await params;

  return (
    <PageFrame>
      <div className="page-content narrow-page" style={{ textAlign: "center" }}>
        <div className="status-orb blue" aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
        </div>
        <ScriptLine>one more step</ScriptLine>
        <h1 style={{ fontSize: "clamp(42px, 6vw, 72px)", color: "#fff" }}>verify payment</h1>
        <p className="lead" style={{ marginInline: "auto", maxWidth: "560px", marginTop: "12px" }}>
          Your bank asked for 3-D Secure confirmation for ₹ 25,000 (quote {ref}).
        </p>

        <div style={{ maxWidth: "460px", margin: "28px auto 0", textAlign: "left" }}>
          <PreviewForm success="verified — deposit confirmed">
            <label>
              one-time code
              <input required inputMode="numeric" placeholder="6-digit bank OTP" />
            </label>
          </PreviewForm>
        </div>

        <div className="hero-actions actions-center">
          <Link className="button button-primary" href={`/thanks?ref=${encodeURIComponent(ref)}`}>
            complete deposit
          </Link>
          <Link className="button button-secondary" href={`/checkout/${ref}?state=declined`}>
            cancel
          </Link>
        </div>
      </div>
    </PageFrame>
  );
}
