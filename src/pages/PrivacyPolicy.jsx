import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background px-6 sm:px-10 lg:px-16 py-16 max-w-3xl mx-auto font-body text-ink">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary-dark mb-10 lift-on-hover">
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-6">Privacy Policy</h1>
      <div className="space-y-5 text-muted leading-relaxed text-[15px]">
        <p>Apex Solution ("we", "us") respects your privacy. This page explains what happens when you use this website.</p>
        <p><strong className="text-ink">What we collect:</strong> if you submit the enquiry form, we collect the name, contact details and message you choose to enter, solely to respond to your enquiry. We do not sell or share this data with third parties for marketing.</p>
        <p><strong className="text-ink">Cookies/analytics:</strong> this site does not run third-party tracking scripts.</p>
        <p><strong className="text-ink">Contact:</strong> for any privacy question, reach us by phone at the number listed in the footer.</p>
        <p className="text-xs text-muted/70 mt-10">Last updated 2026.</p>
      </div>
    </div>
  )
}
