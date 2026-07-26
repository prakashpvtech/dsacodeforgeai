import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-12 px-6">
      <div className="max-w-3xl mx-auto glass p-8 md:p-12 rounded-3xl border border-slate-800">
        <Link href="/" className="inline-flex items-center text-sm text-violet-400 hover:text-violet-300 mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Home
        </Link>
        <h1 className="text-3xl font-bold text-white mb-6">Terms of Service</h1>
        <p className="mb-4">Last Updated: June 2026</p>
        
        <div className="space-y-6 prose prose-invert prose-slate max-w-none">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using CodeForge AI (the &quot;Platform&quot;), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Platform.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Beta Release</h2>
            <p>CodeForge AI is currently in Beta. Features may change, break, or be removed without notice. We are not liable for data loss or service interruptions during the beta period.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. User Conduct</h2>
            <p>You agree not to abuse the judge engine, submit malicious code, attempt to bypass execution sandboxes, or harass other users. Accounts found violating these rules will be permanently banned.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Intellectual Property</h2>
            <p>Your submitted code remains your intellectual property. However, by submitting code, you grant us a license to store, execute, and analyze it to provide the service and improve our AI models.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
