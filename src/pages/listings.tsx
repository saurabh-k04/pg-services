import { useState, useMemo } from "react";
import { useSearch } from "wouter";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import PgCard from "@/components/pg-card";
import Layout from "@/components/layout";
import { pgListings } from "@/data/mock-data";

const roomTypes = ["All", "Single", "Double", "Triple", "Sharing"];
const genderOptions = ["All", "Male", "Female", "Unisex"];
const amenityOptions = ["WiFi", "AC", "Meals", "Laundry", "Parking", "Power Backup", "Gym", "CCTV"];

export default function ListingsPage() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const initialQuery = params.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [roomType, setRoomType] = useState("All");
  const [gender, setGender] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const filteredPgs = useMemo(() => {
    let results = [...pgListings];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (pg) =>
          pg.name.toLowerCase().includes(q) ||
          pg.location.toLowerCase().includes(q) ||
          pg.area.toLowerCase().includes(q) ||
          pg.roomType.toLowerCase().includes(q)
      );
    }

    if (roomType !== "All") {
      results = results.filter((pg) => pg.roomType === roomType);
    }

    if (gender !== "All") {
      results = results.filter((pg) => pg.gender === gender);
    }

    results = results.filter((pg) => pg.price >= priceRange[0] && pg.price <= priceRange[1]);

    if (selectedAmenities.length > 0) {
      results = results.filter((pg) =>
        selectedAmenities.every((a) => pg.amenities.includes(a))
      );
    }

    switch (sortBy) {
      case "price-low":
        results.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        results.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        results.sort((a, b) => b.rating - a.rating);
        break;
      case "featured":
      default:
        results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return results;
  }, [searchQuery, roomType, gender, priceRange, selectedAmenities, sortBy]);

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setRoomType("All");
    setGender("All");
    setPriceRange([0, 20000]);
    setSelectedAmenities([]);
    setSortBy("featured");
  };

  return (
    <Layout>
      <div className="bg-primary/5 py-8 lg:py-12" data-testid="section-listings-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">PG Accommodations in Pune</h1>
          <p className="mt-2 text-muted-foreground">Find the perfect paying guest accommodation for your needs</p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name, location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11"
                data-testid="input-search-listings"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-48 h-11" data-testid="select-sort">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              className="lg:hidden h-11"
              onClick={() => setShowFilters(!showFilters)}
              data-testid="button-toggle-filters"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <aside className={`${showFilters ? "fixed inset-0 z-50 bg-background p-6 overflow-auto lg:static lg:p-0" : "hidden"} lg:block lg:w-64 shrink-0`}>
            <div className="flex items-center justify-between lg:hidden mb-6">
              <h2 className="text-lg font-semibold">Filters</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-sm text-foreground mb-3">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  min={0}
                  max={20000}
                  step={500}
                  className="mb-2"
                  data-testid="slider-price"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>&#8377;{priceRange[0].toLocaleString("en-IN")}</span>
                  <span>&#8377;{priceRange[1].toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div>
                <h3 className="font-medium text-sm text-foreground mb-3">Room Type</h3>
                <div className="flex flex-wrap gap-2">
                  {roomTypes.map((type) => (
                    <Button
                      key={type}
                      variant={roomType === type ? "default" : "outline"}
                      size="sm"
                      onClick={() => setRoomType(type)}
                      data-testid={`button-room-${type.toLowerCase()}`}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-sm text-foreground mb-3">Gender</h3>
                <div className="flex flex-wrap gap-2">
                  {genderOptions.map((g) => (
                    <Button
                      key={g}
                      variant={gender === g ? "default" : "outline"}
                      size="sm"
                      onClick={() => setGender(g)}
                      data-testid={`button-gender-${g.toLowerCase()}`}
                    >
                      {g}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-sm text-foreground mb-3">Amenities</h3>
                <div className="space-y-2.5">
                  {amenityOptions.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <Checkbox
                        id={`amenity-${amenity}`}
                        checked={selectedAmenities.includes(amenity)}
                        onCheckedChange={() => toggleAmenity(amenity)}
                        data-testid={`checkbox-amenity-${amenity.toLowerCase()}`}
                      />
                      <Label htmlFor={`amenity-${amenity}`} className="text-sm cursor-pointer">
                        {amenity}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button variant="ghost" size="sm" onClick={clearFilters} className="w-full" data-testid="button-clear-filters">
                Clear All Filters
              </Button>

              <div className="lg:hidden">
                <Button className="w-full" onClick={() => setShowFilters(false)} data-testid="button-apply-filters">
                  Show {filteredPgs.length} Results
                </Button>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-4" data-testid="text-results-count">
              {filteredPgs.length} PG{filteredPgs.length !== 1 ? "s" : ""} found
            </p>

            {filteredPgs.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">No PG accommodations match your filters.</p>
                <Button variant="outline" className="mt-4" onClick={clearFilters} data-testid="button-clear-no-results">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPgs.map((pg) => (
                  <PgCard key={pg.id} pg={pg} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
