import { Property, Review } from '@/types/property';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Luxury Beachfront Villa',
    type: 'entire-place',
    location: {
      city: 'Malibu',
      country: 'United States',
      coordinates: { lat: 34.0259, lng: -118.7798 }
    },
    price: 450,
    rating: 4.9,
    reviewCount: 127,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ],
    host: {
      name: 'Sarah Johnson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      joinedDate: '2019-03-15'
    },
    amenities: ['WiFi', 'Pool', 'Beach Access', 'Kitchen', 'Parking', 'Air Conditioning'],
    description: 'Experience luxury living in this stunning beachfront villa with panoramic ocean views.',
    maxGuests: 8,
    bedrooms: 4,
    beds: 5,
    bathrooms: 3
  },
  {
    id: '2',
    title: 'Modern Downtown Loft',
    type: 'entire-place',
    location: {
      city: 'New York',
      country: 'United States',
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    price: 220,
    rating: 4.7,
    reviewCount: 89,
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    ],
    host: {
      name: 'Michael Chen',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
      joinedDate: '2020-01-10'
    },
    amenities: ['WiFi', 'Kitchen', 'Workspace', 'Gym', 'Elevator'],
    description: 'Stylish loft in the heart of downtown with easy access to restaurants and attractions.',
    maxGuests: 4,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2
  },
  {
    id: '3',
    title: 'Cozy Mountain Cabin',
    type: 'entire-place',
    location: {
      city: 'Aspen',
      country: 'United States',
      coordinates: { lat: 39.1911, lng: -106.8175 }
    },
    price: 180,
    rating: 4.8,
    reviewCount: 64,
    images: [
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80',
    ],
    host: {
      name: 'Emma Wilson',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
      joinedDate: '2018-11-22'
    },
    amenities: ['WiFi', 'Fireplace', 'Mountain View', 'Kitchen', 'Parking', 'Hot Tub'],
    description: 'Escape to this charming cabin surrounded by nature and mountain views.',
    maxGuests: 6,
    bedrooms: 3,
    beds: 4,
    bathrooms: 2
  },
  {
    id: '4',
    title: 'Elegant City Apartment',
    type: 'entire-place',
    location: {
      city: 'Paris',
      country: 'France',
      coordinates: { lat: 48.8566, lng: 2.3522 }
    },
    price: 195,
    rating: 4.6,
    reviewCount: 112,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&q=80',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    ],
    host: {
      name: 'Pierre Dubois',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pierre',
      joinedDate: '2017-05-08'
    },
    amenities: ['WiFi', 'Kitchen', 'Balcony', 'Elevator', 'City View'],
    description: 'Beautiful Parisian apartment with classic architecture and modern amenities.',
    maxGuests: 3,
    bedrooms: 1,
    beds: 2,
    bathrooms: 1
  },
  {
    id: '5',
    title: 'Tropical Paradise Bungalow',
    type: 'entire-place',
    location: {
      city: 'Bali',
      country: 'Indonesia',
      coordinates: { lat: -8.3405, lng: 115.0920 }
    },
    price: 120,
    rating: 4.9,
    reviewCount: 203,
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    ],
    host: {
      name: 'Wayan Putra',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wayan',
      joinedDate: '2016-08-19'
    },
    amenities: ['WiFi', 'Pool', 'Garden', 'Kitchen', 'Outdoor Shower', 'Yoga Space'],
    description: 'Immerse yourself in tropical luxury with this stunning bungalow surrounded by lush gardens.',
    maxGuests: 4,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2
  },
  {
    id: '6',
    title: 'Historic Townhouse',
    type: 'entire-place',
    location: {
      city: 'London',
      country: 'United Kingdom',
      coordinates: { lat: 51.5074, lng: -0.1278 }
    },
    price: 280,
    rating: 4.7,
    reviewCount: 78,
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    ],
    host: {
      name: 'Oliver Smith',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver',
      joinedDate: '2019-02-14'
    },
    amenities: ['WiFi', 'Kitchen', 'Fireplace', 'Garden', 'Parking'],
    description: 'Charming Victorian townhouse in a prime London location with period features.',
    maxGuests: 5,
    bedrooms: 3,
    beds: 3,
    bathrooms: 2
  }
];

export const mockReviews: Review[] = [
  {
    id: 'r1',
    propertyId: '1',
    userName: 'David Martinez',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    rating: 5,
    comment: 'Absolutely stunning property! The ocean views were breathtaking and the host was incredibly accommodating.',
    date: '2024-01-15'
  },
  {
    id: 'r2',
    propertyId: '1',
    userName: 'Lisa Anderson',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    rating: 5,
    comment: 'Perfect getaway spot. The villa exceeded all expectations. Will definitely return!',
    date: '2024-01-08'
  },
  {
    id: 'r3',
    propertyId: '1',
    userName: 'James Wilson',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    rating: 4,
    comment: 'Great location and beautiful property. Only minor issue was the WiFi speed.',
    date: '2023-12-20'
  }
];
