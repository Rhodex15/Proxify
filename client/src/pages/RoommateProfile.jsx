import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Icon from "../components/ui/Icon";
import InfoPill from "../components/ui/InfoPill";

// Placeholder — swap for GET /api/users/:id plus the compatibility.service.js
// score once POST /api/matching/score is wired to the real AI scoring call.
const roommate = {
  id: "david-balogun",
  name: "David Balogun",
  age: 26,
  role: "Lead Product Designer at FinTech Co.",
  location: "Looking in Lekki Phase 1, VI & Yaba",
  photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80",
  matchScore: 94,
  subScores: [
    { label: "Lifestyle", value: 98 },
    { label: "Sleep Cycles", value: 92 },
    { label: "Cleanliness", value: 95 },
  ],
  trustDossier: [
    { icon: "badge", label: "Govt. ID Verification (NIN)", status: "Verified" },
    { icon: "shield_person", label: "Employment & Income Check", status: "Approved" },
    { icon: "hub", label: "Mutual Community Links", status: "2 Connections" },
  ],
  about:
    "Hey there! I'm David, a 26-year-old product designer and creative technologist working remotely for a fintech platform based in Victoria Island. I keep common areas uncluttered and calm, and I'm looking for a considerate, communicative roommate to share a clean, high-ceiling 2-bedroom flat.",
  highlights: ["Tech Professional", "Morning Person", "Home Cook", "Peaceful Evenings"],
  habitComparison: [
    { label: "Daily Rhythm & Sleep Cycle", them: "11:00 PM – 6:30 AM (Early)", you: "11:30 PM – 7:00 AM (Early)", verdict: "Identical Rhythm" },
    { label: "Cleanliness Standard", them: "Cleans as he cooks / Daily", you: "Cleans daily & split deep cleans", verdict: "Harmonious Habits" },
    { label: "Social & Hosting Preferences", them: "Chill downtime, weekend dinner", you: "Low-key hosting, notify first", verdict: "Great Match" },
  ],
  budget: { range: "₦500k – ₦800k", period: "Per year, per person" },
  targetAreas: "Lekki 1, VI, Yaba",
  moveHorizon: "Within 30 Days",
  mustHaves: ["24/7 Power / Inverter", "Fibre Optic Ready", "Gated Security Estate", "Treated Running Water"],
};

export default function RoommateProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showChatBox, setShowChatBox] = useState(false);
  const [intro, setIntro] = useState("");

  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8">
      <nav className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant mb-6">
        <button onClick={() => navigate("/roommates")} className="hover:text-primary transition-colors flex items-center gap-1">
          <Icon name="group" size={16} />
          Find a Roommate
        </button>
        <Icon name="chevron_right" size={14} />
        <span className="text-primary font-semibold">{roommate.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: identity + actions */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden">
            <div className="relative w-full h-[320px]">
              <img src={roommate.photo} alt={roommate.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-black/10" />
              <div className="absolute top-4 left-4 right-4 flex justify-between">
                <InfoPill icon="verified" label="Verified Resident" tone="verified" />
                <button aria-label="Save" className="w-10 h-10 rounded-full bg-surface-container-lowest/90 flex items-center justify-center text-on-surface-variant hover:text-secondary">
                  <Icon name="bookmark" size={20} />
                </button>
              </div>
              <div className="absolute bottom-4 left-5 right-5 text-on-primary">
                <h1 className="font-headline-lg text-headline-lg text-on-primary">
                  {roommate.name}, {roommate.age}
                </h1>
                <p className="font-body-sm text-body-sm text-on-primary-container flex items-center gap-1.5 mt-1">
                  <Icon name="work" size={16} />
                  {roommate.role}
                </p>
                <p className="font-body-sm text-body-sm text-primary-fixed flex items-center gap-1.5 mt-1">
                  <Icon name="location_on" size={16} />
                  {roommate.location}
                </p>
              </div>
            </div>

            <div className="p-6 bg-secondary/5">
              <div className="flex items-center justify-between pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center font-headline-sm text-headline-sm font-bold">
                    {roommate.matchScore}%
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-primary">Compatibility Match</h2>
                    <p className="font-label-sm text-label-sm text-secondary font-semibold">Exceptional match with your profile</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {roommate.subScores.map((s) => (
                  <div key={s.label} className="bg-surface-container-lowest p-2.5 rounded-lg text-center">
                    <div className="font-label-sm text-label-sm text-on-surface-variant">{s.label}</div>
                    <div className="font-headline-sm text-headline-sm text-primary font-bold">{s.value}%</div>
                    <div className="w-full bg-surface-container-high h-1 rounded-full mt-1.5 overflow-hidden">
                      <div className="bg-primary h-full rounded-full" style={{ width: `${s.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 flex flex-col gap-3">
              <button
                onClick={() => setShowChatBox(true)}
                className="w-full h-12 rounded-lg bg-secondary text-on-secondary font-label-lg text-label-lg hover:bg-sunset-orange transition-colors flex items-center justify-center gap-2"
              >
                <Icon name="chat" size={20} />
                Send Message & Chat
              </button>
              <button className="w-full h-12 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-lg text-label-lg transition-colors flex items-center justify-center gap-2">
                <Icon name="share" size={20} />
                Share Match Profile
              </button>
            </div>

            <div className="px-6 py-5 bg-surface-container-low flex flex-col gap-3">
              <span className="font-label-sm text-label-sm font-semibold uppercase text-outline">Verified Trust Dossier</span>
              {roommate.trustDossier.map((item) => (
                <div key={item.label} className="flex items-center justify-between text-on-surface font-body-sm text-body-sm">
                  <span className="flex items-center gap-2">
                    <Icon name={item.icon} size={18} filled className="text-verified-green" />
                    {item.label}
                  </span>
                  <span className="text-verified-green font-label-sm text-label-sm font-semibold">{item.status}</span>
                </div>
              ))}
            </div>
          </div>

          {showChatBox && (
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-sm text-headline-sm text-primary">Message {roommate.name.split(" ")[0]}</h3>
                <button onClick={() => setShowChatBox(false)} className="text-on-surface-variant hover:text-primary">
                  <Icon name="close" size={20} />
                </button>
              </div>
              <textarea
                value={intro}
                onChange={(e) => setIntro(e.target.value)}
                rows={4}
                placeholder={`Hi ${roommate.name.split(" ")[0]}! I noticed our compatibility score is ${roommate.matchScore}% — would love to connect...`}
                className="w-full p-3 rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
              <button
                onClick={() => navigate(`/messages/${roommate.id}`)}
                className="self-end px-6 py-2.5 rounded-lg bg-secondary hover:bg-sunset-orange text-on-secondary font-label-lg text-label-lg flex items-center gap-2"
              >
                <Icon name="send" size={18} />
                Send Introduction
              </button>
            </div>
          )}

          <div className="p-4 rounded-xl bg-primary/5 flex items-start gap-3">
            <Icon name="lock" size={24} className="text-primary" />
            <div>
              <span className="font-label-lg text-label-lg text-primary block">PadPair Secure Shield</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Phone numbers and exact addresses remain confidential until a mutual lease agreement is signed.
              </span>
            </div>
          </div>
        </div>

        {/* Right: dossier */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <Card>
            <SectionHeader icon="person_outline" title={`About ${roommate.name.split(" ")[0]}`} />
            <p className="font-body-md text-body-md text-on-surface leading-relaxed">{roommate.about}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {roommate.highlights.map((h) => (
                <span key={h} className="px-3 py-1.5 rounded-lg bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                  {h}
                </span>
              ))}
            </div>
          </Card>

          <Card>
            <SectionHeader icon="join" title="Habit Alignment Comparison" />
            <div className="flex flex-col gap-4">
              {roommate.habitComparison.map((row) => (
                <div key={row.label} className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-label-lg text-label-lg text-primary">{row.label}</span>
                    <span className="font-label-sm text-label-sm text-verified-green font-bold flex items-center gap-1">
                      <Icon name="check_circle" size={14} />
                      {row.verdict}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-body-sm">
                    <div className="bg-surface-container-lowest p-3 rounded-lg flex justify-between">
                      <span className="text-on-surface-variant">{roommate.name.split(" ")[0]}</span>
                      <span className="text-primary font-semibold">{row.them}</span>
                    </div>
                    <div className="bg-surface-container-lowest p-3 rounded-lg flex justify-between">
                      <span className="text-on-surface-variant">You</span>
                      <span className="text-secondary font-semibold">{row.you}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionHeader icon="search_insights" title="Housing & Budget Criteria" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-secondary/5 flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-secondary font-bold uppercase">Budget</span>
                <span className="font-headline-sm text-headline-sm text-primary font-bold">{roommate.budget.range}</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">{roommate.budget.period}</span>
              </div>
              <div className="p-5 rounded-xl bg-primary/5 flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-primary font-bold uppercase">Target Areas</span>
                <span className="font-headline-sm text-headline-sm text-primary font-bold">{roommate.targetAreas}</span>
              </div>
              <div className="p-5 rounded-xl bg-verified-green/5 flex flex-col gap-1">
                <span className="font-label-sm text-label-sm text-verified-green font-bold uppercase">Move Horizon</span>
                <span className="font-headline-sm text-headline-sm text-primary font-bold">{roommate.moveHorizon}</span>
              </div>
            </div>
            <div className="pt-2">
              <span className="font-label-sm text-label-sm font-semibold uppercase text-outline mb-3 block">Must-Have Property Features</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {roommate.mustHaves.map((f) => (
                  <div key={f} className="px-3 py-2.5 rounded-lg bg-surface-container flex items-center gap-2 text-on-surface font-label-sm text-label-sm">
                    <Icon name="bolt" size={18} className="text-verified-green" />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <div className="p-6 rounded-xl bg-surface-container-low flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Icon name="flag" size={24} className="text-outline" />
              <div>
                <p className="font-label-lg text-label-lg text-on-surface font-semibold">Notice something inaccurate or suspicious?</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Our trust team investigates every report within 2 business hours.</p>
              </div>
            </div>
            <button className="font-label-sm text-label-sm text-error hover:underline font-semibold whitespace-nowrap">Report this profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ children }) {
  return <div className="p-8 rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-5">{children}</div>;
}

function SectionHeader({ icon, title }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
        <Icon name={icon} size={22} />
      </div>
      <h2 className="font-headline-md text-headline-md text-primary">{title}</h2>
    </div>
  );
}
