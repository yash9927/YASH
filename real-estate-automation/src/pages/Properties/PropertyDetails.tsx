import { ArrowLeft, MapPin, BedDouble, Bath, Maximize, Share2, Heart, Edit2, Calendar } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePropertyDetails } from './hooks/usePropertyDetails';
import { Button } from '../../components/ui/button';
import { PropertyGallery } from './components/PropertyGallery';
import { PropertyTimeline } from './components/PropertyTimeline';
import { PropertyDocuments } from './components/PropertyDocuments';
import dayjs from 'dayjs';

export function PropertyDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { property, loading, images, documents, timeline } = usePropertyDetails(id);

  if (loading) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-bg">
        <div className="w-8 h-8 border-4 border-brand-purple border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-bg gap-4">
        <h2 className="text-2xl font-display font-bold text-text-primary">Property Not Found</h2>
        <Button onClick={() => navigate('/app/properties')}>Back to Properties</Button>
      </div>
    );
  }

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  const statusColors = {
    'Available': 'bg-blue-500 text-white',
    'Reserved': 'bg-amber-500 text-white',
    'Sold': 'bg-success text-white',
    'Rented': 'bg-brand-purple text-white',
    'Pending': 'bg-indigo-500 text-white',
    'Inactive': 'bg-text-secondary text-white',
    'Under Construction': 'bg-orange-500 text-white',
  };

  return (
    <div className="h-full overflow-y-auto bg-bg">
      {/* Header Bar */}
      <div className="sticky top-0 z-40 bg-bg/80 backdrop-blur-xl border-b border-border/50 px-4 md:px-8 xl:px-12 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/app/properties')}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface border border-border/50 text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-xl md:text-2xl font-display font-bold text-text-primary">{property.title}</h1>
              <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-sm ${statusColors[property.status]}`}>
                {property.status}
              </span>
            </div>
            <p className="text-sm text-text-secondary flex items-center gap-1.5">
              <MapPin className="w-4 h-4 shrink-0" /> {property.address}, {property.city}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-surface border border-border/50 rounded-xl p-1 shadow-sm">
            <button className="w-10 h-10 rounded-lg flex items-center justify-center text-text-secondary hover:text-brand-purple hover:bg-brand-purple/5 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-lg flex items-center justify-center text-text-secondary hover:text-brand-purple hover:bg-brand-purple/5 transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-lg flex items-center justify-center text-text-secondary hover:text-brand-purple hover:bg-brand-purple/5 transition-colors">
              <Edit2 className="w-5 h-5" />
            </button>
          </div>
          <Button className="h-12 px-6 rounded-xl bg-brand-purple text-white shadow-md hover:bg-brand-purple/90 font-bold text-base">
            {formatCurrency(property.price)}
          </Button>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto px-4 md:px-8 xl:px-12 py-8 grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Main Content (Left 2 columns) */}
        <div className="xl:col-span-2 space-y-8">
          
          <PropertyGallery images={images} />
          
          {/* Key Features */}
          <div className="bg-surface border border-border/50 rounded-[24px] p-6 flex flex-wrap gap-8 items-center justify-around shadow-sm">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple">
                <BedDouble className="w-6 h-6" />
              </div>
              <span className="text-lg font-bold text-text-primary">{property.features.bedrooms}</span>
              <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Bedrooms</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Bath className="w-6 h-6" />
              </div>
              <span className="text-lg font-bold text-text-primary">{property.features.bathrooms}</span>
              <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Bathrooms</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Maximize className="w-6 h-6" />
              </div>
              <span className="text-lg font-bold text-text-primary">{property.features.area}</span>
              <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Square Feet</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-display font-bold text-text-primary mb-4">Property Description</h2>
            <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-sm">
              <p className="text-text-secondary leading-relaxed whitespace-pre-wrap">{property.description}</p>
            </div>
          </div>

          {/* Amenities Grid */}
          <div>
            <h2 className="text-lg font-display font-bold text-text-primary mb-4">Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(property.features).map(([key, value]) => {
                if (typeof value !== 'boolean' || !value) return null;
                const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                return (
                  <div key={key} className="bg-surface border border-border/50 rounded-xl p-4 flex items-center gap-3 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-brand-purple shrink-0" />
                    <span className="text-sm font-semibold text-text-primary">{formattedKey}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Documents */}
          <div>
            <h2 className="text-lg font-display font-bold text-text-primary mb-4">Documents & Floor Plans</h2>
            <PropertyDocuments documents={documents} />
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          
          {/* Agent Info */}
          <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-sm">
            <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4">Assigned Agent</h3>
            <div className="flex items-center gap-4 mb-6">
              <img src={`https://i.pravatar.cc/150?u=${property.assignedAgent}`} alt={property.assignedAgent} className="w-14 h-14 rounded-full border-2 border-border/50" />
              <div>
                <p className="text-base font-bold text-text-primary">{property.assignedAgent}</p>
                <p className="text-sm text-brand-purple font-medium">Lead Agent</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button className="flex-1 rounded-xl bg-brand-purple text-white hover:bg-brand-purple/90 shadow-sm font-semibold">Message</Button>
              <Button variant="outline" className="flex-1 rounded-xl border-border/50 shadow-sm font-semibold text-text-primary">Call</Button>
            </div>
          </div>

          {/* Meta Data */}
          <div className="bg-surface border border-border/50 rounded-[24px] p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">MLS ID</span>
              <span className="text-sm font-semibold text-text-primary">{property.mlsId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Property Type</span>
              <span className="text-sm font-semibold text-text-primary">{property.type}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Date Added</span>
              <span className="text-sm font-semibold text-text-primary flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-brand-purple" />
                {dayjs(property.dateAdded).format('MMM D, YYYY')}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Total Views</span>
              <span className="text-sm font-semibold text-text-primary">{property.views.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">Interested Leads</span>
              <span className="text-sm font-semibold text-text-primary">{property.leadCount}</span>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-4 ml-2">Activity Timeline</h3>
            <PropertyTimeline events={timeline} />
          </div>

        </div>
      </div>
    </div>
  );
}
