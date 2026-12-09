import { useState } from 'react';
import { Search, Filter, MoreHorizontal, ArrowRight } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockLeadSources } from '../../mock/marketing/mockData';
import { useNavigate } from 'react-router-dom';

export function LeadSources() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSources = mockLeadSources.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ContentContainer>
      <PageHeader 
        title="Lead Sources" 
        description="Understand where your leads are coming from and which sources convert best."
      />

      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search sources..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-surface border border-border rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-surface border border-border rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors text-sm">
          <Filter className="w-4 h-4" />
          Filter
        </button>
      </div>

      <div className="bg-surface border border-border/50 rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-hover border-b border-border/50">
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Source</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Category</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Leads</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Converted</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Conv. Rate</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">CPL</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">ROI</th>
                <th className="px-6 py-3 text-xs font-semibold text-text-secondary uppercase">Status</th>
                <th className="px-6 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredSources.map(source => (
                <tr 
                  key={source.id} 
                  className="hover:bg-surface-hover/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/app/marketing/sources/${source.id}`)}
                >
                  <td className="px-6 py-4 text-sm font-bold text-text-primary">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: source.color }} />
                      {source.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{source.category}</td>
                  <td className="px-6 py-4 text-sm text-text-primary">{source.leads}</td>
                  <td className="px-6 py-4 text-sm text-text-primary">{source.converted}</td>
                  <td className="px-6 py-4 text-sm text-text-primary">{source.conversionRate}%</td>
                  <td className="px-6 py-4 text-sm text-text-primary">₹{source.cpl}</td>
                  <td className="px-6 py-4 text-sm text-success font-medium">{source.roi}%</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      source.status === 'Active' ? 'bg-success/10 text-success' : 'bg-bg border border-border text-text-secondary'
                    }`}>
                      {source.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 text-text-secondary">
                      <button onClick={(e) => { e.stopPropagation(); }} className="p-1 hover:text-text-primary transition-colors"><MoreHorizontal className="w-4 h-4" /></button>
                      <button className="p-1 hover:text-primary transition-colors"><ArrowRight className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ContentContainer>
  );
}
