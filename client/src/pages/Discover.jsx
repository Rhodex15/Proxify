import FilterChips from "../components/shared/FilterChips";
import ListingCard from "../features/listings/components/ListingCard";

// Placeholder data — swap for the real API call once GET /api/listings exists.
const listings = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    title: "Spacious En-suite in Lekki",
    location: "Lekki Phase 1, Lagos",
    price: "₦350,000",
    rating: 4.9,
    verified: true,
    tags: ["Private Bath", "Furnished", "Shared Kitchen"],
    posterName: "Jane D.",
    posterAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80",
    title: "Roommate needed for 2 Bed",
    location: "Yaba, Lagos",
    price: "₦200,000",
    tags: ["M/F", "Working Prof.", "Bills Included"],
    posterName: "Michael B.",
    posterAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    title: "Cozy Studio Apartment",
    location: "Ikeja GRA, Lagos",
    price: "₦850,000",
    rating: 5.0,
    verified: true,
    tags: ["Entire Place", "Generator", "Security"],
    posterName: "Property Co.",
  },
];

const filterOptions = ["Rooms", "Roommates", "Lagos", "< ₦500k"];

export default function Discover() {
  return (
    <div>
      <section className="py-4 px-margin-mobile sticky top-16 bg-background z-40 border-b border-surface-container-high/50">
        <FilterChips options={filterOptions} />
      </section>

      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6">
        <div className="mb-6 flex justify-between items-end">
          <div>
            <h1 className="font-display text-display-lg text-on-surface">Discover Rooms</h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              {listings.length} properties found in Lagos
            </p>
          </div>
        </div>

        <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      </div>
    </div>
  );
}
