import { Link } from "wouter";
import { MapPin, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { PgListing } from "@/data/mock-data";
import { getWhatsAppUrlForPg } from "@/lib/whatsapp";

interface PgCardProps {
  pg: PgListing;
}

export default function PgCard({ pg }: PgCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group" data-testid={`card-pg-${pg.id}`}>
      <Link href={`/pg/${pg.id}`}>
        <div className="relative overflow-hidden aspect-[4/3] cursor-pointer">
          <img
            src={pg.images[0]}
            alt={pg.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {pg.featured && (
            <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">Featured</Badge>
          )}
          <Badge variant="outline" className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm text-foreground border-none">
            {pg.gender}
          </Badge>
        </div>
      </Link>

      <div className="p-4 space-y-3">
        <div>
          <Link href={`/pg/${pg.id}`}>
            <h3 className="font-semibold text-base text-foreground hover:text-primary transition-colors cursor-pointer line-clamp-1" data-testid={`text-pg-name-${pg.id}`}>
              {pg.name}
            </h3>
          </Link>
          <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
            <MapPin className="w-3.5 h-3.5" />
            <span>{pg.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-foreground">&#8377;{pg.price.toLocaleString("en-IN")}</span>
            <span className="text-sm text-muted-foreground">/month</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{pg.rating}</span>
            <span className="text-xs text-muted-foreground">({pg.reviews})</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <Badge variant="outline" className="text-xs">{pg.roomType}</Badge>
          {pg.amenities.slice(0, 3).map((a) => (
            <Badge key={a} variant="secondary" className="text-xs">{a}</Badge>
          ))}
          {pg.amenities.length > 3 && (
            <Badge variant="outline" className="text-xs">+{pg.amenities.length - 3}</Badge>
          )}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <Link href={`/pg/${pg.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-${pg.id}`}>
              View Details
            </Button>
          </Link>
          <a href={getWhatsAppUrlForPg(pg.name)} target="_blank" rel="noopener noreferrer" title="Chat on WhatsApp">
            <Button size="sm" className="bg-[#25D366] hover:bg-[#128C7E] text-white px-3" data-testid={`button-whatsapp-${pg.id}`}>
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </Button>
          </a>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users className="w-3 h-3" />
          <span>{pg.availableRooms} rooms available</span>
        </div>
      </div>
    </div>
  );
}
