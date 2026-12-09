import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Share, Printer, MoreHorizontal, Download } from "lucide-react";
import { motion } from "framer-motion";
import { ContentContainer } from "../../components/layout/ContentContainer";
import { Button } from "../../components/ui/button";
import { useLeadDetail } from "./hooks/useLeadDetail";
import { LeadProfileSidebar } from "./LeadProfileSidebar";
import { LeadInsightsSidebar } from "./LeadInsightsSidebar";
import { LeadDetailsTabs } from "./LeadDetailsTabs";

export function LeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lead, isLoading, error } = useLeadDetail(id);

  if (isLoading) {
    return (
      <ContentContainer>
        <div className="flex items-center justify-center h-full">
          <div className="w-8 h-8 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" />
        </div>
      </ContentContainer>
    );
  }

  if (error || !lead) {
    return (
      <ContentContainer>
        <div className="flex flex-col items-center justify-center h-full text-center">
          <h2 className="text-xl font-bold text-text-primary mb-2">Lead Not Found</h2>
          <p className="text-sm text-text-secondary mb-6">The lead you are looking for does not exist or has been removed.</p>
          <Button onClick={() => navigate('/app/leads')} variant="outline">Back to Leads</Button>
        </div>
      </ContentContainer>
    );
  }

  return (
    <ContentContainer>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[1600px] mx-auto pb-12 flex flex-col gap-6"
      >
        {/* Top Header Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/app/leads')}
              className="p-2 rounded-xl border border-border/50 text-text-secondary hover:text-text-primary hover:bg-surface transition-colors bg-surface shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="h-6 w-px bg-border/50 mx-1" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-display font-bold text-text-primary tracking-tight">
                  {lead.fullName}
                </h1>
                <button className="text-text-secondary hover:text-amber-500 transition-colors">
                  <Star className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-text-secondary flex items-center gap-2">
                <span>ID: {lead.id}</span>
                <span className="w-1 h-1 rounded-full bg-border/50" />
                <span>Created {new Date(lead.createdDate).toLocaleDateString()}</span>
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:flex rounded-xl shadow-sm gap-2">
              <Share className="w-3.5 h-3.5" /> Share
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:flex rounded-xl shadow-sm gap-2">
              <Download className="w-3.5 h-3.5" /> Export
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:flex rounded-xl shadow-sm gap-2">
              <Printer className="w-3.5 h-3.5" /> Print
            </Button>
            <Button variant="outline" size="sm" className="rounded-xl shadow-sm px-2">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
            <Button size="sm" className="rounded-xl shadow-md gap-2 ml-2 bg-brand-purple text-bg hover:bg-brand-purple/90">
              Convert Lead
            </Button>
          </div>
        </div>

        {/* 3-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Sidebar (Profile) */}
          <div className="lg:col-span-3 lg:sticky lg:top-0 space-y-6">
            <LeadProfileSidebar lead={lead} />
          </div>

          {/* Center Content (Tabs & Modules) */}
          <div className="lg:col-span-6 bg-surface border border-border/50 rounded-2xl shadow-sm overflow-hidden min-h-[600px]">
            <LeadDetailsTabs lead={lead} />
          </div>

          {/* Right Sidebar (AI & Insights) */}
          <div className="lg:col-span-3 lg:sticky lg:top-0 space-y-6">
            <LeadInsightsSidebar lead={lead} />
          </div>
          
        </div>
      </motion.div>
    </ContentContainer>
  );
}
