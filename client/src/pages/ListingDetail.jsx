import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Icon from "../components/ui/Icon";
import InfoPill from "../components/ui/InfoPill";

// Placeholder — swap for GET /api/listings/:id once the listings API exists.
const listing = {
  id: "lekki-2bed",
  title: "Spacious 2-Bedroom Serviced Apartment with 24/7 Power",
  location: "Lekki Phase 1, Lagos (near Admiralty Way)",
  rating: 4.9,
  reviewCount: 18,
  price: "₦1,800,000",
  priceSplit: "₦900,000 / person / year",
  serviceCharge: "₦35,000 / month",
  moveIn: "1st of next month (Flexible)",
  photos: [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
  ],
  stats: [
    { icon: "bed", value: "2", label: "Bedrooms" },
    { icon: "bathtub", value: "2", label: "Baths (En-suite)" },
    { icon: "chair", value: "Full", label: "Furnished" },
    { icon: "electric_bolt", value: "24/7", label: "Power Backup" },
  ],
  currentFlatmate: {
    name: "Tunde A.",
    age: 28,
    role: "Senior Product Designer • Quiet, Non-smoker, WFH 3x/week",
    matchScore: 96,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  about:
    "Tucked inside a quiet, gated street off Admiralty Way, this contemporary two-bedroom sanctuary offers absolute peace of mind against typical city outages. Equipped with dual dedicated industrial silent generators synchronized with a solar-inverter array, plus an on-site reverse-osmosis borehole water treatment plant.",
  amenities: [
    { icon: "electric_bolt", label: "24/7 Electricity", sub: "Dual 50kVA auto gensets" },
    { icon: "solar_power", label: "Solar Inverter Backup", sub: "Instant uninterrupted power" },
    { icon: "wifi", label: "Fibre Broadband", sub: "150 Mbps unlimited" },
    { icon: "shield", label: "Gated Security", sub: "24/7 guards & CCTV" },
    { icon: "water_drop", label: "Treated Water", sub: "Reverse-osmosis filtration" },
    { icon: "cleaning_services", label: "Serviced Cleaning", sub: "Twice weekly common areas" },
  ],
  reviews: [
    {
      text: "The power guarantee is completely genuine. Never had a drop once while running calls for my UK clients.",
      author: "Chidinma O.",
      meta: "Stayed 14 months • Verified Tenant",
    },
    {
      text: "Clean water, zero Lekki brown water drama. Quiet compound with high-speed fiber that actually delivers.",
      author: "Femi E.",
      meta: "Stayed 6 months • Verified Tenant",
    },
  ],
  landlord: { name: "Adeola O.", role: "Property Manager & Landlord", responseRate: "100%", responseTime: "< 15 mins" },
};

export default function ListingDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6 pb-16">
      <nav className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant mb-4">
        <button onClick={() => navigate("/discover")} className="hover:text-primary transition-colors">
          Home
        </button>
        <span className="opacity-40">/</span>
        <span className="text-on-surface font-semibold truncate">{listing.title}</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <InfoPill icon="verified_user" label="Verified Listing" tone="verified" />
            <InfoPill icon="electric_bolt" label="24/7 Guaranteed Power" tone="secondary" />
          </div>
          <h1 className="font-display text-display-lg text-primary">{listing.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-on-surface-variant font-body-sm text-body-sm">
            <div className="flex items-center gap-1 text-on-surface font-semibold">
              <Icon name="star" filled size={18} className="text-sunset-orange" />
              {listing.rating}
              <span className="text-on-surface-variant font-normal underline cursor-pointer">({listing.reviewCount} reviews)</span>
            </div>
            <span className="opacity-40">•</span>
            <div className="flex items-center gap-1">
              <Icon name="location_on" size={18} className="text-outline" />
              {listing.location}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 self-start md:self-end">
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm">
            <Icon name="share" size={18} />
            Share
          </button>
          <button
            onClick={() => setSaved((s) => !s)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm"
          >
            <Icon name="favorite" filled={saved} size={18} className="text-secondary" />
            {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      {/* Photo gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-2 h-[320px] md:h-[480px] rounded-xl overflow-hidden mb-10">
        <div className="md:col-span-2 md:row-span-2 relative">
          <img src={listing.photos[0]} alt="" className="w-full h-full object-cover" />
        </div>
        {listing.photos.slice(1).map((photo, i) => (
          <div key={i} className="hidden md:block relative">
            <img src={photo} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-10">
          {/* Key stats */}
          <div className="p-6 rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-wrap items-center justify-between gap-4">
            {listing.stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                  <Icon name={stat.icon} size={22} />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">{stat.value}</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Roommate matchmaking highlight */}
          <div className="rounded-xl bg-surface-container-low p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-4">
              <Icon name="group_add" size={24} className="text-secondary" />
              <span className="font-label-sm text-label-sm font-bold uppercase text-secondary">Co-living / Flatshare Opportunity</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-2">Looking for 1 flatmate to share this flat</h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mb-6">
              The master bedroom is claimed by {listing.currentFlatmate.name}. Bedroom 2 is fully en-suite and ready for immediate occupancy.
            </p>
            <div className="bg-surface-container-lowest rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img src={listing.currentFlatmate.avatar} alt="" className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-headline-sm text-headline-sm text-primary font-bold">
                      {listing.currentFlatmate.name}, {listing.currentFlatmate.age}
                    </span>
                    <Icon name="check_circle" filled size={18} className="text-verified-green" />
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{listing.currentFlatmate.role}</p>
                  <span className="text-label-sm font-label-sm text-secondary font-medium">{listing.currentFlatmate.matchScore}% Compatibility Match</span>
                </div>
              </div>
              <button
                onClick={() => navigate(`/roommates/${listing.id}`)}
                className="px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-lg text-label-lg flex items-center gap-2"
              >
                View Roommate Profile
                <Icon name="arrow_forward" size={18} />
              </button>
            </div>
          </div>

          {/* About */}
          <div className="flex flex-col gap-4">
            <h2 className="font-headline-md text-headline-md text-primary font-bold">About this Space</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{listing.about}</p>
          </div>

          {/* Amenities */}
          <div className="flex flex-col gap-6">
            <h2 className="font-headline-md text-headline-md text-primary font-bold">Amenities & Features</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {listing.amenities.map((a) => (
                <div key={a.label} className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2 hover:bg-surface-container transition-colors">
                  <Icon name={a.icon} size={28} className="text-secondary" />
                  <span className="font-label-lg text-label-lg text-on-surface font-semibold">{a.label}</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">{a.sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">Resident Reviews</h2>
              <div className="flex items-center gap-1 text-sunset-orange font-bold text-headline-sm">
                <Icon name="star" filled size={22} />
                <span className="text-on-surface">{listing.rating}</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {listing.reviews.map((r) => (
                <div key={r.author} className="p-5 rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
                  <p className="font-body-sm text-body-sm text-on-surface-variant italic">"{r.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center font-bold text-secondary">
                      {r.author.split(" ").map((w) => w[0]).join("")}
                    </div>
                    <div>
                      <h4 className="font-label-lg text-label-lg text-on-surface font-semibold">{r.author}</h4>
                      <p className="font-label-sm text-label-sm text-on-surface-variant">{r.meta}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky booking card */}
        <div className="lg:col-span-4 w-full">
          <div className="sticky top-24 flex flex-col gap-5 rounded-xl bg-surface-container-lowest p-6 sm:p-7 border border-outline-variant">
            <div>
              <span className="font-display text-display-xl text-primary font-bold">{listing.price}</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant"> / year</span>
              <div className="mt-2">
                <span className="px-2 py-0.5 rounded bg-secondary/10 text-secondary font-label-sm text-label-sm font-semibold">
                  Or split: {listing.priceSplit}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-surface-container-low flex flex-col gap-1">
              <div className="flex items-center justify-between text-on-surface font-label-sm text-label-sm">
                <span className="font-medium">Service Charge</span>
                <span className="font-bold text-primary">{listing.serviceCharge}</span>
              </div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Covers generator diesel, water filtration, security & waste management.</p>
            </div>

            <div className="rounded-lg bg-surface-container p-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Icon name="calendar_today" size={20} className="text-primary" />
                <div>
                  <span className="block font-label-sm text-label-sm font-semibold text-on-surface">Target Move-in</span>
                  <span className="block text-[11px] text-on-surface-variant">{listing.moveIn}</span>
                </div>
              </div>
              <span className="font-label-sm text-label-sm text-verified-green font-semibold">Ready</span>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate(`/messages/${listing.id}`)}
                className="w-full h-12 rounded-lg bg-secondary hover:bg-sunset-orange text-on-secondary font-label-lg text-label-lg flex items-center justify-center gap-2"
              >
                <Icon name="chat" size={20} />
                Contact Landlord / Agent
              </button>
              <button className="w-full h-12 rounded-lg border border-primary text-primary font-label-lg text-label-lg hover:bg-primary/5 flex items-center justify-center gap-2">
                <Icon name="event_available" size={20} />
                Schedule an Inspection
              </button>
            </div>

            <div className="pt-4 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                {listing.landlord.name.split(" ").map((w) => w[0]).join("")}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-label-lg text-label-lg text-on-surface font-bold">{listing.landlord.name}</span>
                  <Icon name="verified" filled size={16} className="text-verified-green" />
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">{listing.landlord.role}</span>
                <span className="text-[11px] text-verified-green font-medium">
                  {listing.landlord.responseRate} response • {listing.landlord.responseTime}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-surface-container-low flex items-start gap-2.5">
              <Icon name="verified_user" size={20} className="text-verified-green shrink-0 mt-0.5" />
              <div>
                <span className="font-label-sm text-label-sm font-bold text-on-surface block">PadPair Scam Protection</span>
                <p className="font-label-sm text-label-sm text-on-surface-variant text-[11px] leading-tight">
                  Never pay rent or fees outside PadPair before a verified inspection. Payments held in escrow until key handover.
                </p>
              </div>
            </div>

            <button className="text-on-surface-variant hover:text-error text-label-sm font-label-sm flex items-center justify-center gap-1">
              <Icon name="flag" size={16} />
              Report this listing if inaccurate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
