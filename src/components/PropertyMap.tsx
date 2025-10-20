import { Property } from '@/types/property';
import { MapPin } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface PropertyMapProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

export default function PropertyMap({ properties, onPropertyClick }: PropertyMapProps) {
  return (
    <Card className="w-full h-[600px] bg-gradient-to-br from-blue-50 to-green-50 relative overflow-hidden">
      {/* Simplified map visualization */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center space-y-4">
          <MapPin className="w-16 h-16 mx-auto text-primary" />
          <div>
            <h3 className="text-xl font-semibold mb-2">Interactive Map View</h3>
            <p className="text-muted-foreground max-w-md">
              Map integration would display property locations here. Click on property cards below to view details.
            </p>
          </div>
        </div>
      </div>

      {/* Property markers overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {properties.slice(0, 6).map((property, index) => (
          <div
            key={property.id}
            className="absolute pointer-events-auto"
            style={{
              left: `${20 + (index % 3) * 30}%`,
              top: `${20 + Math.floor(index / 3) * 40}%`,
            }}
          >
            <button
              onClick={() => onPropertyClick(property)}
              className="bg-white rounded-full px-4 py-2 shadow-lg hover:shadow-xl transition-all hover:scale-110 font-semibold text-sm border-2 border-primary"
            >
              ${property.price}
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}
