import { ContactForm } from "@/components/site/contact-form";
import { PageFrame, PageIntro } from "@/components/site/page-frame";
import { PaperPlaneFlight } from "@/components/site/paper-plane-flight";
import { GlassCard } from "@/components/ui";

export default function ContactPage() { return <PageFrame><div className="page-content contact-page"><PaperPlaneFlight variant="contact" overlay /><PageIntro script="say hello" title="contact" subtitle="replies within 24–48 hours."/><div className="contact-grid"><ContactForm/><GlassCard className="contact-details"><h2>or reach me here</h2><p><a href="mailto:yatinx017@gmail.com">yatinx017@gmail.com</a></p><p>India</p><p><a href="https://github.com/Yatin-x017" target="_blank" rel="noreferrer">github.com/Yatin-x017</a></p></GlassCard></div></div></PageFrame>; }
