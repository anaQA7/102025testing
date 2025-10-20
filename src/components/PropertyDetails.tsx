import { Property } from '@/types/property';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, MapPin, Users, Bed, Bath, Wifi, Car, Waves, UtensilsCrossed, Wind, Home } from 'lucide-react';
import { mockReviews } from '@/data/mockData';
import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';

interface PropertyDetailsProps {
  property: Property | null;
  open: boolean;
  onClose: () => void;
}

const amenityIcons: Record<string, any> = {
  'WiFi': Wifi,
  'Parking': Car,
  'Pool': Waves,
  'Kitchen': UtensilsCrossed,
  'Air Conditioning': Wind,
  'Beach Access': Waves,
};

export default function PropertyDetails({ property, open, onClose }: PropertyDetailsProps) {
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(1);

  if (!property) return null;

  const propertyReviews = mockReviews.filter(r => r.propertyId === property.id);
  const nights = checkIn && checkOut ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)) : 0;
  const totalPrice = nights * property.price;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{property.title}</DialogTitle>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-black" />
              <span className="font-semibold">{property.rating}</span>
              <span className="text-muted-foreground">({property.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{property.location.city}, {property.location.country}</span>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Image Gallery */}
          <Carousel className="w-full">
            <CarouselContent>
              {property.images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-[16/9] overflow-hidden rounded-lg">
                    <img
                      src={image}
                      alt={`${property.title} - ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-6">
              {/* Host Info */}
              <div className="flex items-center justify-between pb-6 border-b">
                <div>
                  <h3 className="text-xl font-semibold mb-1">
                    Hosted by {property.host.name}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {property.maxGuests} guests
                    </span>
                    <span className="flex items-center gap-1">
                      <Home className="w-4 h-4" />
                      {property.bedrooms} bedrooms
                    </span>
                    <span className="flex items-center gap-1">
                      <Bed className="w-4 h-4" />
                      {property.beds} beds
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-4 h-4" />
                      {property.bathrooms} baths
                    </span>
                  </div>
                </div>
                <Avatar className="h-16 w-16">
                  <AvatarImage src={property.host.avatar} />
                  <AvatarFallback>{property.host.name[0]}</AvatarFallback>
                </Avatar>
              </div>

              {/* Description */}
              <div className="pb-6 border-b">
                <h3 className="text-lg font-semibold mb-3">About this place</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {property.description}
                </p>
              </div>

              {/* Amenities */}
              <div className="pb-6 border-b">
                <h3 className="text-lg font-semibold mb-4">What this place offers</h3>
                <div className="grid grid-cols-2 gap-4">
                  {property.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity] || Wifi;
                    return (
                      <div key={amenity} className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-muted-foreground" />
                        <span>{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reviews */}
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  <Star className="w-5 h-5 inline fill-black mr-2" />
                  {property.rating} · {property.reviewCount} reviews
                </h3>
                <div className="space-y-4">
                  {propertyReviews.map((review) => (
                    <div key={review.id} className="pb-4 border-b last:border-0">
                      <div className="flex items-start gap-3">
                        <Avatar>
                          <AvatarImage src={review.userAvatar} />
                          <AvatarFallback>{review.userName[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold">{review.userName}</span>
                            <span className="text-sm text-muted-foreground">
                              {new Date(review.date).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mb-2">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-black" />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Card */}
            <div className="md:col-span-1">
              <div className="sticky top-6 border rounded-xl p-6 shadow-lg bg-white">
                <div className="mb-4">
                  <span className="text-2xl font-bold">${property.price}</span>
                  <span className="text-muted-foreground"> / night</span>
                </div>

                <div className="space-y-4">
                  <div className="border rounded-lg overflow-hidden">
                    <div className="grid grid-cols-2 border-b">
                      <div className="p-3 border-r">
                        <label className="text-xs font-semibold block mb-1">CHECK-IN</label>
                        <Calendar
                          mode="single"
                          selected={checkIn}
                          onSelect={setCheckIn}
                          className="p-0"
                        />
                      </div>
                      <div className="p-3">
                        <label className="text-xs font-semibold block mb-1">CHECK-OUT</label>
                        <Calendar
                          mode="single"
                          selected={checkOut}
                          onSelect={setCheckOut}
                          className="p-0"
                        />
                      </div>
                    </div>
                    <div className="p-3">
                      <label className="text-xs font-semibold block mb-2">GUESTS</label>
                      <div className="flex items-center justify-between">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                        >
                          -
                        </Button>
                        <span>{guests} {guests === 1 ? 'guest' : 'guests'}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setGuests(Math.min(property.maxGuests, guests + 1))}
                        >
                          +
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full" size="lg">
                    Reserve
                  </Button>

                  {nights > 0 && (
                    <div className="space-y-2 pt-4 border-t">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          ${property.price} x {nights} nights
                        </span>
                        <span>${property.price * nights}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Service fee</span>
                        <span>${Math.round(totalPrice * 0.1)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>${totalPrice + Math.round(totalPrice * 0.1)}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
