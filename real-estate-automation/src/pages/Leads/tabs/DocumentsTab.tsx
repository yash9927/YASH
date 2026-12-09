import { type Lead } from "../../../mock/leads/leads";
import { UploadCloud, FileText, Download, Trash2 } from "lucide-react";
import { Button } from "../../../components/ui/button";

export function DocumentsTab({ lead }: { lead: Lead }) {
  return (
    <div className="space-y-6 flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Upload Placeholder */}
      <div className="w-full border-2 border-dashed border-border/50 hover:border-brand-purple/50 bg-surface hover:bg-brand-purple/5 transition-colors rounded-2xl p-8 flex flex-col items-center justify-center text-center group cursor-pointer">
        <div className="w-12 h-12 bg-surface-hover group-hover:bg-brand-purple/10 rounded-full flex items-center justify-center mb-4 transition-colors">
          <UploadCloud className="w-6 h-6 text-text-secondary group-hover:text-brand-purple transition-colors" />
        </div>
        <h4 className="text-sm font-semibold text-text-primary mb-1">Upload Documents</h4>
        <p className="text-xs text-text-secondary max-w-sm mx-auto mb-4">
          Drag and drop files here or click to browse. Supports PDF, DOCX, XLSX, and images up to 20MB.
        </p>
        <Button size="sm" variant="outline" className="rounded-xl shadow-sm">Select Files</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2].map(i => (
          <div key={i} className="bg-bg border border-border/50 p-4 rounded-xl flex items-start gap-3 group hover:border-brand-purple/30 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h5 className="text-sm font-medium text-text-primary truncate mb-1">
                {i === 1 ? 'Commercial_Floor_Plans_Downtown.pdf' : 'Signed_NDA_October.pdf'}
              </h5>
              <div className="flex items-center gap-2 text-[11px] text-text-secondary">
                <span>{i === 1 ? '2.4 MB' : '450 KB'}</span>
                <span className="w-1 h-1 rounded-full bg-border/50" />
                <span>Oct 20, 2023</span>
              </div>
            </div>
            <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 text-text-secondary hover:text-brand-purple rounded-md hover:bg-surface-hover"><Download className="w-3.5 h-3.5" /></button>
              <button className="p-1.5 text-text-secondary hover:text-danger rounded-md hover:bg-danger/10"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
