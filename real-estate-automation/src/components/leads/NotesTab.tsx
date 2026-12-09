import { useState } from "react";
import { mockLeadNotes } from "../../mock/leads/leadNotes";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

export function NotesTab({ leadId }: { leadId: string }) {
  const [notes, setNotes] = useState(mockLeadNotes[leadId] || []);
  const [newNote, setNewNote] = useState("");

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const note = {
      id: Date.now().toString(),
      leadId,
      author: { name: "Current User" },
      content: newNote,
      createdAt: new Date().toISOString(),
    };
    setNotes([note, ...notes]);
    setNewNote("");
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="bg-surface border border-border/50 rounded-xl p-4 shadow-sm focus-within:border-brand-purple/50 focus-within:ring-1 focus-within:ring-brand-purple/50 transition-all">
        <textarea
          className="w-full bg-transparent resize-none outline-none text-sm text-text-primary placeholder:text-text-secondary"
          rows={3}
          placeholder="Write a note about this lead..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <div className="flex justify-end mt-2">
          <Button size="sm" className="rounded-lg shadow-sm" onClick={handleAddNote}>Add Note</Button>
        </div>
      </div>

      <div className="space-y-4">
        {notes.length === 0 ? (
          <div className="text-center py-8 text-text-secondary text-sm">No notes yet.</div>
        ) : (
          notes.map(note => (
            <div key={note.id} className="flex gap-4 p-4 bg-bg border border-border/50 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <Avatar className="w-10 h-10 rounded-full overflow-hidden bg-surface-hover shrink-0 flex items-center justify-center border border-border/50">
                {note.author.avatar ? (
                  <AvatarImage src={note.author.avatar} className="w-full h-full object-cover" />
                ) : (
                  <AvatarFallback className="text-xs font-medium text-text-secondary">{note.author.name.charAt(0)}</AvatarFallback>
                )}
              </Avatar>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-semibold text-text-primary">{note.author.name}</span>
                  <span className="text-xs text-text-secondary">{new Date(note.createdAt).toLocaleString()}</span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-wrap">{note.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
