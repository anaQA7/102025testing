export interface Property {
  id: string;
  title: string;
  type: 'entire-place' | 'private-room' | 'shared-room';
  location: {
    city: string;
    country: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  price: number;
  rating: number;
  reviewCount: number;
  images: string[];
  host: {
    name: string;
    avatar: string;
    joinedDate: string;
  };
  amenities: string[];
  description: string;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
}

export interface SearchFilters {
  location: string;
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  guests: number;
  propertyType: string;
}

export interface Review {
  id: string;
  propertyId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}
