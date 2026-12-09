import { useState, useEffect } from "react";
import { type Lead } from "../../../mock/leads/leads";
import { useAppStore } from "../../../store/useAppStore";
// In a real app, you would also import mock notes, tasks, etc. for this specific lead here.

export function useLeadDetail(id: string | undefined) {
  const [lead, setLead] = useState<Lead | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    // Simulate network delay for premium feel
    setTimeout(() => {
      if (!isMounted) return;
      
      if (!id) {
        setError("No Lead ID provided");
        setIsLoading(false);
        return;
      }

      // Use leads from the global store instead of mock file directly
      const foundLead = useAppStore.getState().leads.find(l => l.id === id);
      
      if (foundLead) {
        setLead(foundLead);
        setError(null);
      } else {
        setError("Lead not found");
        setLead(null);
      }
      
      setIsLoading(false);
    }, 600);

    return () => {
      isMounted = false;
    };
  }, [id]);

  return { lead, isLoading, error };
}
