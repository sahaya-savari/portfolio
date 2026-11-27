import { useEffect, useMemo, lazy, Suspense } from "react";
import { Link, useOutletContext } from "@/lib/router-compat";
import { ArrowLeft, FileText, Sparkles, MessageSquare } from "lucide-react";
import SEOHead from "../components/SEOHead";
import { SITE_URL, createBreadcrumbSchema } from "../seo";

const ContactSection = lazy(() => import("../sections/ContactSection"));

export default function ContactPage() {
  const context = useOutletContext<{
    setShowCommandPalette?: (show: boolean) => void;
  }>();
  const setShowCommandPalette = context?.setShowCommandPalette || (() => {});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const contactSchema = useMemo(() => {
    const breadcrumb = createBreadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Contact", url: `${SITE_URL}/contact` },
    ]);
    return {
      "@context": "https://schema.org",
      "@graph": [
        breadcrumb,
        {
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact/#webpage`,
          url: `${SITE_URL}/contact`,
          name: "Contact & Connect | Sahaya Savari F",
          description:
            "Get in touch with Sahaya Savari F for AI Engineering, Machine Learning, and Full Stack opportunities. Connect via email, LinkedIn, or schedule a discussion.",
          author: { "@id": `${SITE_URL}/#person` },
        },
      ],
    };
  }, []);

  return (
    <>
      <SEOHead
        title="Contact & Connect | Sahaya Savari F"
        description="Get in touch with Sahaya Savari F for AI Engineering, Machine Learning, and Full Stack opportunities. Connect via email, LinkedIn, or schedule a discussion."
        url={`${SITE_URL}/contact`}
        schema={contactSchema}
      />
      <div className="pt-28 pb-16 px-4 md:px-6 max-w-screen-xl mx-auto min-h-screen">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors font-body text-sm shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              to="/ai"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-xs font-body text-white/80 hover:text-white hover:border-white/40 transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Ask AI
            </Link>
            <Link
              to="/resume"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-xs font-body text-white/80 hover:text-white hover:border-white/40 transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </Link>
            <Link
              to="/recruiter"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-body text-white transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Recruiter Mode
            </Link>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="py-24 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white/50" />
            </div>
          }
        >
          <ContactSection setShowCommandPalette={setShowCommandPalette} />
        </Suspense>

        {/* Quick Route Switcher Footer */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/"
            className="text-white/60 hover:text-white text-sm font-body transition-colors"
          >
            ← Back to Home
          </Link>
          <div className="flex items-center gap-4 text-xs font-mono text-white/50">
            <Link to="/about" className="hover:text-white transition-colors">
              About →
            </Link>
            <Link to="/projects" className="hover:text-white transition-colors">
              Projects →
            </Link>
            <Link to="/experience" className="hover:text-white transition-colors">
              Experience →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
