import { useState, useCallback } from "react";
import { useRoute, Link } from "wouter";
import { MapPin, Star, Phone, Mail, ChevronLeft, ChevronRight, ArrowLeft, Users, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/layout";
import { pgListings, BUSINESS } from "@/data/mock-data";
import { getWhatsAppUrlForPg, getWhatsAppBookingUrl } from "@/lib/whatsapp";

export default function PgDetailPage() {
  const [, params] = useRoute("/pg/:id");
  const pgId = params?.id ? parseInt(params.id, 10) : 0;
  const pg = pgListings.find((p) => p.id === pgId);
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = useCallback(() => {
    if (pg) setCurrentImage((prev) => (prev + 1) % pg.images.length);
  }, [pg]);

  const prevImage = useCallback(() => {
    if (pg) setCurrentImage((prev) => (prev - 1 + pg.images.length) % pg.images.length);
  }, [pg]);

  if (!pg) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">PG not found</h1>
          <p className="mt-2 text-muted-foreground">The listing you're looking for doesn't exist.</p>
          <Link href="/listings">
            <Button className="mt-4" data-testid="button-back-listings">Back to Listings</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10" data-testid="section-pg-detail">
        <Link href="/listings">
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer mb-6" data-testid="link-back">
            <ArrowLeft className="w-4 h-4" />
            Back to Listings
          </span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <div className="relative rounded-2xl overflow-hidden bg-muted aspect-[16/10]">
              <img
                src={pg.images[currentImage]}
                alt={`${pg.name} - Image ${currentImage + 1}`}
                className="w-full h-full object-cover"
              />
              {pg.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                    data-testid="button-prev-image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                    data-testid="button-next-image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {pg.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImage(i)}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentImage ? "bg-white" : "bg-white/50"}`}
                        data-testid={`button-dot-${i}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {pg.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${i === currentImage ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"}`}
                  data-testid={`button-thumb-${i}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div>
              <h1 className="text-2xl lg:text-3xl font-serif font-bold text-foreground" data-testid="text-pg-title">{pg.name}</h1>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{pg.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{pg.rating}</span>
                  <span className="text-xs text-muted-foreground">({pg.reviews} reviews)</span>
                </div>
                <Badge>{pg.gender}</Badge>
                <Badge variant="outline">{pg.roomType}</Badge>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-2">About This PG</h2>
              <p className="text-muted-foreground leading-relaxed">{pg.description}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {pg.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-primary" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Room Details</h2>
              <div className="bg-muted/50 rounded-xl p-5 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Room Type</span>
                  <span className="font-medium text-foreground">{pg.roomType} Occupancy</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Gender Preference</span>
                  <span className="font-medium text-foreground">{pg.gender}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Available Rooms</span>
                  <span className="font-medium text-foreground">{pg.availableRooms}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Area</span>
                  <span className="font-medium text-foreground">{pg.area}</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Address</h2>
              <div className="flex items-start gap-2 text-sm text-muted-foreground mb-4">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{BUSINESS.address}</span>
              </div>
              <div className="rounded-xl overflow-hidden border border-border h-64">
                <iframe
                  src={BUSINESS.mapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                <div className="mb-4">
                  <span className="text-3xl font-bold text-foreground">&#8377;{pg.price.toLocaleString("en-IN")}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>

                <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{pg.availableRooms} rooms available</span>
                </div>

                <div className="space-y-3">
                  <Button className="w-full h-11" data-testid="button-book-now">
                    Book Now
                  </Button>

                  <a href={getWhatsAppBookingUrl(pg.name)} target="_blank" rel="noopener noreferrer" className="block">
                    <Button className="w-full h-11 bg-[#25D366] hover:bg-[#128C7E] text-white" data-testid="button-book-whatsapp">
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current mr-2">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Book via WhatsApp
                    </Button>
                  </a>

                  <a href={getWhatsAppUrlForPg(pg.name)} target="_blank" rel="noopener noreferrer" className="block">
                    <Button variant="outline" className="w-full h-11" data-testid="button-contact-whatsapp">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#25D366] mr-2">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Contact on WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                <h3 className="font-semibold text-foreground mb-4">Contact Details</h3>
                <div className="space-y-3">
                  <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-phone-detail">
                    <Phone className="w-4 h-4" />
                    <span>{BUSINESS.phone}</span>
                  </a>
                  <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-email-detail">
                    <Mail className="w-4 h-4" />
                    <span>{BUSINESS.email}</span>
                  </a>
                  <div className="flex items-start gap-3 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                    <span>{BUSINESS.address}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
