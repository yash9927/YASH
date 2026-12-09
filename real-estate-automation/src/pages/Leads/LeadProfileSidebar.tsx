import { Mail, Phone, Globe, MapPin, Edit, PhoneCall, Calendar, Copy, CheckCircle2 } from "lucide-react";
import { type Lead } from "../../mock/leads/leads";

import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { useState } from "react";

export function LeadProfileSidebar({ lead }: { lead: Lead }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(lead.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-surface border border-border/50 rounded-2xl p-5 shadow-sm space-y-6">
      {/* Header Info */}
      <div className="flex flex-col items-center text-center">
        <Avatar className="w-24 h-24 rounded-full border-4 border-bg shadow-sm bg-surface-hover flex items-center justify-center mb-4">
          <AvatarImage src={lead.avatar} />
          <AvatarFallback className="text-2xl font-semibold text-text-secondary">
            {lead.fullName.split(' ').map(n=>n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <h2 className="text-xl font-display font-bold text-text-primary mb-1">{lead.fullName}</h2>
        <p className="text-sm text-text-secondary font-medium">{lead.jobTitle} at {lead.company}</p>
        
        <div className="flex items-center gap-2 mt-4">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold border bg-brand-purple/10 text-brand-purple border-brand-purple/20">
            {lead.status}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold border bg-surface-hover text-text-secondary border-border/50">
            Score: {lead.leadScore}
          </span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-2">
        <button className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-surface-hover text-text-secondary hover:text-brand-purple transition-colors">
          <Edit className="w-4 h-4" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Edit</span>
        </button>
        <button className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-surface-hover text-text-secondary hover:text-brand-purple transition-colors">
          <PhoneCall className="w-4 h-4" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Call</span>
        </button>
        <button className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-surface-hover text-text-secondary hover:text-brand-purple transition-colors">
          <Mail className="w-4 h-4" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Email</span>
        </button>
        <button className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-surface-hover text-text-secondary hover:text-brand-purple transition-colors">
          <Calendar className="w-4 h-4" />
          <span className="text-[10px] font-semibold uppercase tracking-wider">Meet</span>
        </button>
      </div>

      <div className="h-px bg-border/50 w-full" />

      {/* Contact Info */}
      <div className="space-y-4">
        <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Contact Information</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3 group">
            <Mail className="w-4 h-4 text-text-secondary mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{lead.email}</p>
              <p className="text-[11px] text-text-secondary">Work Email</p>
            </div>
            <button onClick={copyEmail} className="opacity-0 group-hover:opacity-100 p-1 text-text-secondary hover:text-brand-purple transition-all">
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-text-secondary mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{lead.phone}</p>
              <p className="text-[11px] text-text-secondary">Mobile</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Globe className="w-4 h-4 text-text-secondary mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-purple hover:underline cursor-pointer truncate">
                {lead.company.toLowerCase().replace(/\s+/g, '')}.com
              </p>
              <p className="text-[11px] text-text-secondary">Website</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-text-secondary mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{lead.city}, {lead.country}</p>
              <p className="text-[11px] text-text-secondary">Location</p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-px bg-border/50 w-full" />

      {/* Tags */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {lead.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-surface-hover text-text-secondary text-xs font-medium rounded-lg border border-border/50">
              {tag}
            </span>
          ))}
          <button className="px-2 py-1 bg-bg text-brand-purple text-xs font-medium rounded-lg border border-border/50 border-dashed hover:border-brand-purple hover:bg-brand-purple/5 transition-colors">
            + Add Tag
          </button>
        </div>
      </div>
    </div>
  );
}
