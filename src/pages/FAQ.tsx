import React from 'react';
import { HelpCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';

export default function FAQ() {
  return (
    <div className="space-y-12">
      <PageHeader 
        videoSrc="https://assets.mixkit.co/videos/preview/mixkit-network-connection-points-and-lines-on-dark-background-27209-large.mp4"
        titleTop="Frequently Asked"
        titleBottom="Questions"
        description="Find answers about how to use the CityFix platform, what to expect after reporting, and how our system works."
        icon={<HelpCircle className="text-fuchsia-500 drop-shadow-[0_0_15px_rgba(192,38,211,0.8)]" size={64} />}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-fuchsia-500/50 transition-colors shadow-lg group hover:shadow-[0_0_30px_rgba(192,38,211,0.15)]">
          <h3 className="text-white font-bold mb-3 uppercase tracking-wide group-hover:text-fuchsia-400 transition-colors font-display">How do I report an issue?</h3>
          <p className="text-sm text-zinc-400 leading-relaxed font-medium">
            Log in to your account, click on "Report Issue" in the navigation bar, and fill out the details including the location, type of issue, and an optional photo.
          </p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-violet-500/50 transition-colors shadow-lg group hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]">
          <h3 className="text-white font-bold mb-3 uppercase tracking-wide group-hover:text-violet-400 transition-colors font-display">Will my information be public?</h3>
          <p className="text-sm text-zinc-400 leading-relaxed font-medium">
            No. While the issue details (location, type, status) are displayed on the public live feed, your personal information and identity strictly remain confidential.
          </p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-cyan-500/50 transition-colors shadow-lg group hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]">
          <h3 className="text-white font-bold mb-3 uppercase tracking-wide group-hover:text-cyan-400 transition-colors font-display">What happens after I submit a report?</h3>
          <p className="text-sm text-zinc-400 leading-relaxed font-medium">
            Your report is instantly categorized and routed to the corresponding municipal department. You can track its progress directly on the Live Feed.
          </p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-emerald-500/50 transition-colors shadow-lg group hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]">
          <h3 className="text-white font-bold mb-3 uppercase tracking-wide group-hover:text-emerald-400 transition-colors font-display">How long does a fix take?</h3>
          <p className="text-sm text-zinc-400 leading-relaxed font-medium">
            Resolution times vary based on severity and department workload. Critical issues like burst pipes are typically addressed within 24-48 hours.
          </p>
        </div>
      </div>
    </div>
  );
}
