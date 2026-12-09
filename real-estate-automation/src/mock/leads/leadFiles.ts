export interface LeadFile {
  id: string;
  leadId: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
  uploadedBy: string;
}

export const mockLeadFiles: Record<string, LeadFile[]> = {
  "L-2023-001": [
    {
      id: "F-1",
      leadId: "L-2023-001",
      name: "NexusTech_Requirements.pdf",
      size: "2.4 MB",
      type: "application/pdf",
      uploadedAt: "2023-10-22T09:15:00Z",
      uploadedBy: "Michael Chang"
    },
    {
      id: "F-2",
      leadId: "L-2023-001",
      name: "Downtown_Floorplans_Draft.pdf",
      size: "15.1 MB",
      type: "application/pdf",
      uploadedAt: "2023-10-24T11:00:00Z",
      uploadedBy: "Sarah Jenkins"
    }
  ]
};
