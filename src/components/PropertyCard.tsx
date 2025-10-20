import { Property } from '@/types/property';
import { Card } from '@/components/ui/card';
import { Star, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface PropertyCardProps {
  property: Property;
  onClick?: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  return (
    <Card 
      className="overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 group bg-white"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <Badge className="absolute top-3 right-3 bg-white text-black hover:bg-white">
          {property.type.replace('-', ' ')}
        </Badge>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-semibold text-lg line-clamp-1 mb-1">
              {property.title}
            </h3>
            <div className="flex items-center text-sm text-muted-foreground mb-2">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{property.location.city}, {property.location.country}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 ml-2">
            <Star className="w-4 h-4 fill-black" />
            <span className="font-semibold">{property.rating}</span>
            <span className="text-sm text-muted-foreground">({property.reviewCount})</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-3 pt-3 border-t">
          <div className="text-sm text-muted-foreground">
            {property.maxGuests} guests · {property.bedrooms} bedrooms
          </div>
          <div className="text-right">
            <span className="font-bold text-lg">${property.price}</span>
            <span className="text-sm text-muted-foreground"> / night</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
