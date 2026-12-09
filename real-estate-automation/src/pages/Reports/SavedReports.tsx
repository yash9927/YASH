import { useState } from 'react';
import { Search, Filter, Star, Clock, Folder, MoreHorizontal, FileText } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { ContentContainer } from '../../components/layout/ContentContainer';
import { mockSavedReports } from '../../mock/reports/mockData';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils/utils';

export function SavedReports() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredReports = mockSavedReports.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ContentContainer>
      <PageHeader 
        title="Saved Reports" 
        description="Access and manage your saved analytical reports."
        actions={
          <button 
            onClick={() => navigate('/app/reports/new')}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
          >
            Create Report
          </button>
        }
      />

      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search reports by name or category..." 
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {filteredReports.map(report => (
          <div 
            key={report.id}
            onClick={() => navigate(`/app/reports/${report.id}`)}
            className="bg-surface border border-border/80 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-primary/10 text-primary rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={(e) => e.stopPropagation()}
                  className="text-text-secondary hover:text-warning transition-colors"
                >
                  <Star className={cn("w-4 h-4", report.isFavorite && "fill-warning text-warning")} />
                </button>
                <button 
                  onClick={(e) => e.stopPropagation()}
                  className="text-text-secondary hover:text-text-primary transition-colors opacity-0 group-hover:opacity-100"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <h3 className="text-base font-bold text-text-primary mb-1">{report.name}</h3>
            <p className="text-sm text-text-secondary line-clamp-2 mb-4">{report.description}</p>
            
            <div className="flex items-center gap-3 pt-4 border-t border-border/50 text-xs text-text-secondary">
              <span className="flex items-center gap-1">
                <Folder className="w-3.5 h-3.5" />
                {report.category}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {new Date(report.lastUpdated).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>

    </ContentContainer>
  );
}
