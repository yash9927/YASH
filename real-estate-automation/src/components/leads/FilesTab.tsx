import { mockLeadFiles } from "../../mock/leads/leadFiles";
import { FileText, Download, Trash2, UploadCloud } from "lucide-react";
import { Button } from "../ui/button";

export function FilesTab({ leadId }: { leadId: string }) {
  const files = mockLeadFiles[leadId] || [];

  return (
    <div className="pt-4">
      <div className="border-2 border-dashed border-border/50 rounded-2xl p-8 mb-6 bg-bg/50 hover:bg-surface-hover transition-colors flex flex-col items-center justify-center text-center cursor-pointer group">
        <div className="w-12 h-12 rounded-full bg-brand-purple/10 text-brand-purple flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
          <UploadCloud className="w-6 h-6" />
        </div>
        <p className="text-sm font-medium text-text-primary mb-1">Click to upload or drag and drop</p>
        <p className="text-xs text-text-secondary">PDF, DOCX, JPG or PNG (max. 10MB)</p>
      </div>

      <div className="space-y-3">
        {files.length === 0 ? (
          <div className="text-center py-4 text-text-secondary text-sm">No files uploaded yet.</div>
        ) : (
          files.map(file => (
            <div key={file.id} className="flex items-center gap-4 p-3 bg-surface border border-border/50 rounded-xl shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text-primary truncate">{file.name}</p>
                <div className="flex items-center gap-2 text-xs text-text-secondary mt-0.5">
                  <span>{file.size}</span>
                  <span>•</span>
                  <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span className="truncate">{file.uploadedBy}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="outline" size="icon" className="w-8 h-8 rounded-lg">
                  <Download className="w-3.5 h-3.5" />
                </Button>
                <Button variant="outline" size="icon" className="w-8 h-8 rounded-lg text-danger hover:text-danger hover:bg-danger/10 border-transparent">
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
