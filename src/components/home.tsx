import { useState } from 'react';
import { mockProperties } from '@/data/mockData';
import { Property, SearchFilters } from '@/types/property';
import SearchBar from '@/components/SearchBar';
import PropertyCard from '@/components/PropertyCard';
import PropertyDetails from '@/components/PropertyDetails';
import PropertyMap from '@/components/PropertyMap';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutGrid, Map } from 'lucide-react';

export default function Home() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [view, setView] = useState<'grid' | 'map'>('grid');

  const handleSearch = (filters: SearchFilters) => {
    let filtered = mockProperties;

    if (filters.location) {
      filtered = filtered.filter(p =>
        p.location.city.toLowerCase().includes(filters.location.toLowerCase()) ||
        p.location.country.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.guests) {
      filtered = filtered.filter(p => p.maxGuests >= filters.guests);
    }

    if (filters.propertyType && filters.propertyType !== 'all') {
      filtered = filtered.filter(p => p.type === filters.propertyType);
    }

    setProperties(filtered);
  };

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    setDetailsOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
              StayScape
            </h1>
            <div className="flex items-center gap-4">
              <Button variant="ghost">Become a Host</Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Button>
            </div>
          </div>
          <SearchBar onSearch={handleSearch} />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* View Toggle */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-1">
              {properties.length} {properties.length === 1 ? 'stay' : 'stays'} available
            </h2>
            <p className="text-muted-foreground">
              Discover unique places to stay around the world
            </p>
          </div>
          <Tabs value={view} onValueChange={(v) => setView(v as 'grid' | 'map')}>
            <TabsList>
              <TabsTrigger value="grid" className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4" />
                Grid
              </TabsTrigger>
              <TabsTrigger value="map" className="flex items-center gap-2">
                <Map className="w-4 h-4" />
                Map
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Content */}
        {view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onClick={() => handlePropertyClick(property)}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            <PropertyMap
              properties={properties}
              onPropertyClick={handlePropertyClick}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onClick={() => handlePropertyClick(property)}
                />
              ))}
            </div>
          </div>
        )}

        {properties.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold mb-2">No properties found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search filters to find more results
            </p>
          </div>
        )}
      </main>

      {/* Property Details Modal */}
      <PropertyDetails
        property={selectedProperty}
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-gray-50 border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Safety Information</li>
                <li>Cancellation Options</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Blog</li>
                <li>Forum</li>
                <li>Referrals</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Hosting</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Try Hosting</li>
                <li>Resources</li>
                <li>Community Center</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">About</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Company</li>
                <li>Careers</li>
                <li>Press</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 StayScape. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}