import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
  return (
    <div className="min-h-screen bg-background px-6 sm:px-10 lg:px-16 py-16 max-w-3xl mx-auto font-body text-ink">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary-dark mb-10 lift-on-hover">
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>
      <h1 className="font-display font-bold text-3xl sm:text-4xl mb-6">Terms of Service</h1>
      <div className="space-y-5 text-muted leading-relaxed text-[15px]">
        <p>These terms govern your use of the Apex Solution website. By browsing this site, you agree to them.</p>
        <p><strong className="text-ink">Pricing & quotes:</strong> prices shown or discussed are indicative and subject to confirmation at the time of order. Final pricing, quantity, and delivery terms are confirmed directly with our sales team before dispatch.</p>
        <p><strong className="text-ink">Products:</strong> we distribute Superon-brand and other welding consumables as an authorized dealer. Product specifications follow the respective manufacturer's datasheet.</p>
        <p><strong className="text-ink">Orders:</strong> submitting an enquiry through this site does not constitute a binding order — it is a request for a quote/callback.</p>
        <p className="text-xs text-muted/70 mt-10">Last updated 2026.</p>
      </div>
    </div>
  )
}
