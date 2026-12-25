import { useNavigate } from "react-router-dom";
import MatchCard from "../features/matching/components/MatchCard";

// Placeholder — swap for the compatibility.service.js output once the
// AI scoring endpoint (POST /api/matching/score) is wired up.
const matches = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80",
    name: "Sarah J.",
    age: 26,
    matchScore: 98,
    verified: true,
    bio: "Graphic designer looking for a quiet, clean space. I love houseplants and occasional weekend baking.",
    traits: ["Night Owl", "Neat", "Quiet"],
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80",
    name: "David M.",
    age: 24,
    matchScore: 92,
    bio: "Grad student spending most time on campus. Very laid back but appreciate common areas kept tidy.",
    traits: ["Early Bird", "Average", "Reserved"],
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80",
    name: "Elena R.",
    age: 28,
    matchScore: 88,
    verified: true,
    bio: "Social butterfly, working in tech. I enjoy hosting occasional dinner parties and trying new recipes.",
    traits: ["Flexible", "Neat", "Social"],
  },
];

const filterGroups = [
  { title: "Cleanliness", type: "radio", options: ["Neat Freak", "Average", "Relaxed"] },
  { title: "Sleep Schedule", type: "checkbox", options: ["Early Bird", "Night Owl"] },
  { title: "Social Vibe", type: "checkbox", options: ["Quiet & Reserved", "Host Dinners/Friends", "Party Oriented"] },
];

export default function RoommateMatching() {
  const navigate = useNavigate();

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 grid grid-cols-1 md:grid-cols-12 gap-gutter">
      <aside className="hidden md:block md:col-span-3">
        <div className="sticky top-24 bg-surface-container-low rounded-xl p-6 flex flex-col gap-8">
          <div>
            <h2 className="font-headline-sm text-headline-sm text-primary mb-2">Filters</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Adjust to find your perfect match.</p>
          </div>
          {filterGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="font-label-lg text-label-lg text-on-surface">{group.title}</h3>
              <div className="flex flex-col gap-2">
                {group.options.map((option) => (
                  <label key={option} className="flex items-center gap-3 cursor-pointer group">
                    <input type={group.type} name={group.title} className="text-primary focus:ring-primary border-outline-variant" />
                    <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-primary transition-colors">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <section className="col-span-1 md:col-span-9">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="font-display text-display-lg text-on-surface mb-2">Recommended Matches</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Based on your compatibility quiz.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              {...match}
              onViewProfile={() => navigate(`/roommates/${match.id}`)}
              onStartChat={() => navigate(`/messages/${match.id}`)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
