import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-12 px-6">
      <div className="max-w-3xl mx-auto glass p-8 md:p-12 rounded-3xl border border-slate-800">
        <Link href="/" className="inline-flex items-center text-sm text-violet-400 hover:text-violet-300 mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Home
        </Link>
        <h1 className="text-3xl font-bold text-white mb-6">Privacy Policy</h1>
        <p className="mb-4">Last Updated: June 2026</p>
        
        <div className="space-y-6 prose prose-invert prose-slate max-w-none">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h2>
            <p>We collect information you provide directly to us when you create an account, update your profile, and submit code to our platform. This includes your email, profile data, and source code submissions.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. How We Use Information</h2>
            <p>We use your information to operate and improve the Platform, execute your code, provide AI mentorship, calculate leaderboards, and communicate with you about your account.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Data Security</h2>
            <p>We implement appropriate technical safeguards to protect your personal information. However, no internet transmission is 100% secure. You use the service at your own risk.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Cookies and Tracking</h2>
            <p>We use essential cookies to maintain your login session. During the Beta, we also collect anonymized usage analytics to help us improve the platform.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
