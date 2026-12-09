import { toast } from 'sonner';
import { useState } from 'react';
import { ArrowLeft, Save, Trash2, GripVertical, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { ContentContainer } from '../../components/layout/ContentContainer';
import type { Dimension, ChartType } from '../../mock/reports/types';

export function ReportBuilder() {
  const navigate = useNavigate();

  const [reportName, setReportName] = useState('Untitled Report');
  const [description, setDescription] = useState('');
  const [dataSource, setDataSource] = useState<Dimension>('Leads');
  const [chartType, setChartType] = useState<ChartType>('Bar');
  
  const [columns, setColumns] = useState(['Date', 'Lead Count', 'Conversion Rate']);

  const handleAddColumn = () => {
    setColumns([...columns, 'New Column']);
  };

  const handleRemoveColumn = (idx: number) => {
    setColumns(columns.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    toast('');
    navigate('/app/reports/saved');
  };

  return (
    <ContentContainer>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/app/reports')}
            className="p-2 bg-surface border border-border rounded-lg hover:bg-surface-hover text-text-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-text-primary">Create Report</h1>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-bg text-sm font-medium rounded-lg hover:bg-primary-hover transition-colors"
        >
          <Save className="w-4 h-4" />
          Save Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        
        {/* Configuration Panel */}
        <div className="lg:col-span-1 bg-surface border border-border/50 rounded-xl shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border/50 bg-bg/50">
            <h3 className="font-bold text-text-primary">Report Setup</h3>
          </div>
          <div className="p-5 overflow-y-auto space-y-6 custom-scrollbar">
            
            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-2">Report Name</label>
              <input 
                type="text" 
                value={reportName}
                onChange={e => setReportName(e.target.value)}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
              />
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-2">Description</label>
              <textarea 
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={3}
                placeholder="What does this report show?"
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-text-secondary mb-2">Data Source</label>
              <select 
                value={dataSource}
                onChange={(e) => setDataSource(e.target.value as Dimension)}
                className="w-full bg-bg border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:border-primary outline-none"
              >
                <option value="Leads">Leads</option>
                <option value="Deals">Deals</option>
                <option value="Revenue">Revenue</option>
                <option value="Properties">Properties</option>
                <option value="Activities">Activities</option>
              </select>
            </div>

            <div className="pt-4 border-t border-border/50">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold text-text-secondary">Columns & Metrics</label>
                <button 
                  onClick={handleAddColumn}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  + Add Column
                </button>
              </div>
              <div className="space-y-2">
                {columns.map((col, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-bg border border-border/50 rounded-lg group">
                    <GripVertical className="w-4 h-4 text-border cursor-grab" />
                    <input 
                      type="text" 
                      value={col}
                      onChange={(e) => {
                        const newCols = [...columns];
                        newCols[idx] = e.target.value;
                        setColumns(newCols);
                      }}
                      className="flex-1 bg-transparent border-none text-sm text-text-primary outline-none"
                    />
                    <button 
                      onClick={() => handleRemoveColumn(idx)}
                      className="p-1 text-text-secondary hover:text-danger rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Live Preview Panel */}
        <div className="lg:col-span-2 bg-surface border border-border/50 rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-text-primary">Live Preview</h3>
            <div className="flex gap-2 p-1 bg-bg border border-border/50 rounded-lg">
              <button 
                onClick={() => setChartType('Table')}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${chartType === 'Table' ? 'bg-surface shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
              >
                Table
              </button>
              <button 
                onClick={() => setChartType('Bar')}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${chartType === 'Bar' ? 'bg-surface shadow-sm text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
              >
                Chart
              </button>
            </div>
          </div>
          
          <div className="flex-1 bg-bg border border-border border-dashed rounded-lg flex items-center justify-center relative overflow-hidden">
             {chartType === 'Table' ? (
                <div className="w-full h-full p-4 overflow-auto">
                  <div className="overflow-x-auto w-full -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar"><table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-border">
                        {columns.map((c, i) => <th key={i} className="py-2 px-4 text-sm font-semibold text-text-secondary uppercase">{c}</th>)}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      <tr>
                        {columns.map((_, i) => <td key={i} className="py-3 px-4 text-sm text-text-primary">Mock Data {i+1}</td>)}
                      </tr>
                      <tr>
                        {columns.map((_, i) => <td key={i} className="py-3 px-4 text-sm text-text-primary">Mock Data {i+1}</td>)}
                      </tr>
                      <tr>
                        {columns.map((_, i) => <td key={i} className="py-3 px-4 text-sm text-text-primary">Mock Data {i+1}</td>)}
                      </tr>
                    </tbody>
                  </table></div>
                </div>
             ) : (
                <div className="text-center text-text-secondary">
                  <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p>Chart preview will render here based on selected columns.</p>
                </div>
             )}
          </div>
        </div>

      </div>
    </ContentContainer>
  );
}
