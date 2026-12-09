import { useState } from 'react';
import { ArrowRight, Trash2, Plus, GripVertical } from 'lucide-react';
import type { DataMapping as DataMappingType } from '../../../mock/integrations/types';
import { mockDataMappings } from '../../../mock/integrations/integrations';

export function DataMapping() {
  const [mappings, setMappings] = useState<DataMappingType[]>(mockDataMappings);

  const handleAdd = () => {
    setMappings([...mappings, { id: `dm_${Date.now()}`, integrationId: 'int_hubspot', crmField: '', externalField: '' }]);
  };

  const handleRemove = (id: string) => {
    setMappings(mappings.filter(m => m.id !== id));
  };

  return (
    <div className="bg-surface border border-border/50 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6 border-b border-border/50 pb-4">
        <div>
          <h3 className="text-base font-bold text-text-primary">Data Mapping</h3>
          <p className="text-xs text-text-secondary mt-1">Map CRM fields to external service fields.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-3 py-1.5 bg-surface-hover border border-border rounded-lg text-xs font-medium hover:bg-surface-hover/80 transition-colors"
        >
          <Plus className="w-3 h-3" />
          Add Mapping
        </button>
      </div>

      <div className="space-y-3">
        {/* Header Row */}
        <div className="flex items-center gap-4 px-8 text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2 hidden md:flex">
          <div className="flex-1">CRM Field</div>
          <div className="w-8"></div>
          <div className="flex-1">External Field</div>
          <div className="w-10"></div>
        </div>

        {mappings.map(mapping => (
          <div key={mapping.id} className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 p-3 bg-bg border border-border/50 rounded-lg group">
            <GripVertical className="w-4 h-4 text-border cursor-grab hidden md:block" />
            
            <div className="flex-1 w-full">
              <input 
                type="text" 
                defaultValue={mapping.crmField}
                placeholder="e.g. First Name"
                className="w-full bg-surface border border-border rounded-md px-3 py-1.5 text-sm text-text-primary outline-none focus:border-primary"
              />
            </div>
            
            <div className="px-2 hidden md:block">
              <ArrowRight className="w-4 h-4 text-text-secondary" />
            </div>

            <div className="flex-1 w-full">
              <input 
                type="text" 
                defaultValue={mapping.externalField}
                placeholder="e.g. firstname"
                className="w-full bg-surface border border-border rounded-md px-3 py-1.5 text-sm text-text-primary outline-none focus:border-primary"
              />
            </div>

            <button 
              onClick={() => handleRemove(mapping.id)}
              className="p-2 text-text-secondary hover:text-danger hover:bg-danger/10 rounded-md transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100"
              title="Remove Mapping"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
