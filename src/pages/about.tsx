import { Shield, Heart, Target, Award, Users, Building2 } from "lucide-react";
import Layout from "@/components/layout";
import { BUSINESS } from "@/data/mock-data";
import { getWhatsAppGeneralUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function AboutPage() {
  return (
    <Layout>
      <section className="bg-primary/5 py-12 lg:py-16" data-testid="section-about-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground">About {BUSINESS.name}</h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Your trusted partner for premium paying guest accommodation in Pune. We believe everyone deserves a comfortable place to call home, away from home.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16" data-testid="section-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {BUSINESS.name} was founded with a simple vision: to provide working professionals and students with safe, comfortable, and affordable accommodation in Pune's thriving IT corridor.
                </p>
                <p>
                  Located strategically near Hinjawadi Rajiv Gandhi Infotech Park, we understand the needs of young professionals who relocate to Pune for work. Our PG accommodations are designed to feel like a second home, complete with home-cooked meals, modern amenities, and a welcoming community.
                </p>
                <p>
                  Over the years, we have served hundreds of happy tenants and continue to grow with a commitment to quality and service excellence.
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"
                alt="Modern PG accommodation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-muted/50" data-testid="section-mission">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 border border-border">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide world-class PG accommodation that combines comfort, safety, and affordability. We strive to create living spaces where professionals and students can thrive, focus on their careers, and build lasting connections.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 border border-border">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-5">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become Pune's most trusted name in PG accommodation, known for our commitment to quality living standards, genuine hospitality, and creating a home-like environment for every resident.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16" data-testid="section-why-choose">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-foreground text-center mb-10">Why Choose {BUSINESS.name}?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Building2 className="w-6 h-6" />, title: "Prime Location", desc: "Strategically located near Hinjawadi IT Park with excellent connectivity to major tech companies." },
              { icon: <Shield className="w-6 h-6" />, title: "Safety First", desc: "24/7 CCTV surveillance, biometric access, and dedicated security personnel for your peace of mind." },
              { icon: <Award className="w-6 h-6" />, title: "Quality Living", desc: "Well-furnished rooms with modern amenities, maintained to the highest standards of cleanliness." },
              { icon: <Users className="w-6 h-6" />, title: "Community", desc: "A vibrant community of professionals and students from diverse backgrounds, fostering growth and friendship." },
              { icon: <Heart className="w-6 h-6" />, title: "Home-Style Meals", desc: "Nutritious, hygienic home-cooked meals prepared daily. We cater to both veg and non-veg preferences." },
              { icon: <Target className="w-6 h-6" />, title: "Transparent Pricing", desc: "No hidden charges. Our pricing is straightforward and includes all basic amenities and services." },
            ].map((item) => (
              <div key={item.title} className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-muted/50" data-testid="section-stats">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "500+", label: "Happy Tenants" },
              { value: "50+", label: "Rooms Available" },
              { value: "4.7", label: "Average Rating" },
              { value: "5+", label: "Years Experience" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl lg:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-primary text-primary-foreground" data-testid="section-about-cta">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-serif font-bold">Ready to Experience Comfortable Living?</h2>
          <p className="mt-3 opacity-90">Contact us today to schedule a visit or book your room.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/listings">
              <Button size="lg" variant="secondary" data-testid="button-about-browse">Browse Rooms</Button>
            </Link>
            <a href={getWhatsAppGeneralUrl()} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-[#25D366] hover:bg-[#128C7E] text-white" data-testid="button-about-whatsapp">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current mr-2">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
