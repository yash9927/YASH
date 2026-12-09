import { UserX } from "lucide-react";
import { Button } from "../ui/button";

export function TableLoadingSkeleton() {
  return (
    <div className="animate-pulse flex flex-col space-y-4 p-4">
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className="flex items-center gap-4">
          <div className="w-4 h-4 bg-surface-hover rounded" />
          <div className="w-10 h-10 bg-surface-hover rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-surface-hover rounded w-1/3" />
            <div className="h-3 bg-surface-hover rounded w-1/4" />
          </div>
          <div className="w-24 h-6 bg-surface-hover rounded-full" />
          <div className="w-24 h-4 bg-surface-hover rounded" />
        </div>
      ))}
    </div>
  );
}

export function NoResultsState({ clearFilters }: { clearFilters?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-16 h-16 rounded-full bg-surface-hover flex items-center justify-center mb-4 text-text-secondary border border-border/50">
        <UserX className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary mb-2">No leads found</h3>
      <p className="text-sm text-text-secondary max-w-sm mb-6">
        We couldn't find any leads matching your current search or filter criteria. 
        Try adjusting your filters or search terms.
      </p>
      {clearFilters && (
        <Button variant="outline" onClick={clearFilters} className="rounded-xl shadow-sm">
          Clear Filters
        </Button>
      )}
    </div>
  );
}
