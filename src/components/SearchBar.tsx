import { useState } from 'react';
import { Search, MapPin, Calendar, Users, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SearchFilters } from '@/types/property';

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(1);
  const [propertyType, setPropertyType] = useState('all');

  const handleSearch = () => {
    onSearch({
      location,
      checkIn,
      checkOut,
      guests,
      propertyType
    });
  };

  return (
    <div className="bg-white rounded-full shadow-lg p-2 flex flex-col md:flex-row gap-2 items-center max-w-5xl mx-auto">
      <div className="flex-1 flex items-center gap-2 px-4 py-2 w-full md:w-auto">
        <MapPin className="w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Where are you going?"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
        />
      </div>

      <div className="h-8 w-px bg-border hidden md:block" />

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" className="flex items-center gap-2 px-4 w-full md:w-auto justify-start">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm">
              {checkIn ? checkIn.toLocaleDateString() : 'Check in'}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <CalendarComponent
            mode="single"
            selected={checkIn}
            onSelect={setCheckIn}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      <div className="h-8 w-px bg-border hidden md:block" />

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" className="flex items-center gap-2 px-4 w-full md:w-auto justify-start">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm">
              {checkOut ? checkOut.toLocaleDateString() : 'Check out'}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <CalendarComponent
            mode="single"
            selected={checkOut}
            onSelect={setCheckOut}
            initialFocus
          />
        </PopoverContent>
      </Popover>

      <div className="h-8 w-px bg-border hidden md:block" />

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" className="flex items-center gap-2 px-4 w-full md:w-auto justify-start">
            <Users className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm">{guests} {guests === 1 ? 'guest' : 'guests'}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64" align="start">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Guests</span>
              <div className="flex items-center gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setGuests(Math.max(1, guests - 1))}
                >
                  -
                </Button>
                <span className="w-8 text-center">{guests}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setGuests(guests + 1)}
                >
                  +
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <div className="h-8 w-px bg-border hidden md:block" />

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64" align="end">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Property Type</label>
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="entire-place">Entire Place</SelectItem>
                  <SelectItem value="private-room">Private Room</SelectItem>
                  <SelectItem value="shared-room">Shared Room</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <Button 
        onClick={handleSearch}
        size="icon"
        className="rounded-full h-12 w-12 bg-primary hover:bg-primary/90"
      >
        <Search className="w-5 h-5" />
      </Button>
    </div>
  );
}
