import Icon from "../components/ui/Icon";
import ProgressRing from "../components/ui/ProgressRing";
import InfoPill from "../components/ui/InfoPill";

// Placeholder — swap for GET /api/users/me once auth + user endpoints exist.
const user = {
  name: "Amina Okafor",
  age: 24,
  avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&q=80",
  headline: "Frontend Developer & Remote Worker • Looking in Yaba / Surulere",
  joined: "Feb 2023",
  verifications: ["Govt ID", "Phone", "Work Email"],
  profileHealth: 88,
  about:
    "Hi there! I'm Amina, a 24-year-old software engineer working fully remotely for a pan-African fintech company. I've lived in Lagos for 4 years and I'm seeking a mature, respectful, and communicative flatmate.",
  tags: ["#RemoteWorker", "#NonSmoker", "#FoodieLover"],
  lifestyle: [
    { icon: "cleaning_services", label: "Cleanliness Routine", value: "Very Neat" },
    { icon: "bedtime", label: "Sleep Schedule", value: "Early Bird" },
    { icon: "groups", label: "Social Habits", value: "Low to Moderate" },
    { icon: "pets", label: "Pet Policy", value: "Pet Friendly" },
  ],
  budget: { min: "₦400k", max: "₦700k", moveIn: "Next Month", layout: "En-suite Room" },
  locations: ["Yaba (Sabo, Alagomeji)", "Ebute Metta East & West", "Akoka (Near UNILAG)"],
};

const quickLinks = [
  { icon: "favorite", label: "Saved Listings", badge: "12" },
  { icon: "forum", label: "Roommate Inquiries", badge: "4 New" },
  { icon: "tune", label: "Preferences & Search Alerts" },
  { icon: "shield", label: "Trust & Safety Settings" },
  { icon: "settings", label: "Account Settings" },
];

export default function Profile() {
  return (
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">Member Dashboard</span>
          <h1 className="font-display text-display-lg text-primary">Your Personal Profile</h1>
        </div>
        <InfoPill icon="verified_user" label="Profile Active & Discoverable" tone="verified" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 border border-outline-variant flex flex-col items-center text-center">
            <div className="relative mb-5">
              <img src={user.avatar} alt={user.name} className="w-28 h-28 rounded-full object-cover" />
              <div className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-verified-green text-on-primary flex items-center justify-center ring-4 ring-surface-container-lowest">
                <Icon name="check" size={18} />
              </div>
            </div>
            <h2 className="font-headline-md text-headline-md text-primary font-bold">
              {user.name}, {user.age}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 mb-4">{user.headline}</p>

            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {user.verifications.map((v) => (
                <InfoPill key={v} icon="badge" label={v} tone="verified" />
              ))}
            </div>

            <div className="w-full flex flex-col gap-3">
              <button className="w-full h-12 rounded-lg bg-secondary text-on-secondary font-label-lg text-label-lg hover:bg-sunset-orange transition-colors flex items-center justify-center gap-2">
                <Icon name="edit" size={20} />
                Edit Profile
              </button>
              <button className="w-full h-12 rounded-lg bg-surface-container-high text-primary font-label-lg text-label-lg hover:bg-surface-variant transition-colors flex items-center justify-center gap-2">
                <Icon name="visibility" size={20} />
                Preview Public View
              </button>
            </div>

            <div className="w-full mt-6 pt-6 flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm border-t border-outline-variant/30">
              <span className="flex items-center gap-1">
                <Icon name="calendar_today" size={16} className="text-primary" />
                Joined {user.joined}
              </span>
              <span className="flex items-center gap-1 text-verified-green font-medium">
                <Icon name="electric_bolt" size={16} />
                Fast Responder
              </span>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-5 border border-outline-variant flex flex-col gap-1">
            <span className="font-label-sm text-label-sm text-outline uppercase px-3 py-2">Quick Navigation</span>
            {quickLinks.map((link) => (
              <button key={link.label} className="flex items-center justify-between p-3 rounded-lg hover:bg-surface-container transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon name={link.icon} size={18} />
                  </div>
                  <span className="font-label-lg text-label-lg text-on-surface group-hover:text-primary transition-colors">{link.label}</span>
                </div>
                {link.badge ? (
                  <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">
                    {link.badge}
                  </span>
                ) : (
                  <Icon name="chevron_right" size={18} className="text-outline" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <Section>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <ProgressRing percent={user.profileHealth} size={96} strokeWidth={8} />
                <div>
                  <span className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-primary font-semibold">Profile Health</span>
                  <h3 className="font-headline-sm text-headline-sm text-primary mt-1">You are getting 3.4x more views</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Add 2 roommate reference reviews to reach 100% Top-Tier compatibility status.
                  </p>
                </div>
              </div>
              <button className="px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-variant text-secondary font-label-sm text-label-sm font-semibold flex items-center gap-2 shrink-0">
                <Icon name="add_circle" size={18} />
                Boost to 100%
              </button>
            </div>
          </Section>

          <Section title="About Me" icon="person_pin">
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">{user.about}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {user.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-primary/5 text-secondary font-label-sm text-label-sm font-semibold">
                  {tag}
                </span>
              ))}
            </div>
          </Section>

          <Section title="Lifestyle & Living Preferences" icon="tune">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.lifestyle.map((item) => (
                <div key={item.label} className="p-5 rounded-xl bg-surface-container-low flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-primary font-semibold font-label-lg text-label-lg">
                    <Icon name={item.icon} size={20} className="text-secondary" />
                    {item.label}
                  </div>
                  <p className="font-headline-sm text-headline-sm text-on-surface">{item.value}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Budget & Housing Search" icon="search_insights">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <StatBox label="Target Budget" value={`${user.budget.min} – ${user.budget.max}`} sub="Per year" highlight />
              <StatBox label="Target Move-in" value={user.budget.moveIn} sub="Flexible +/- 2 weeks" />
              <StatBox label="Room Layout" value={user.budget.layout} sub="In 2 or 3 bedroom flat" />
              <StatBox label="Lease Term" value="12 Months" sub="Renewable option" />
            </div>
            <div className="flex flex-col gap-3 pt-2">
              <span className="font-label-lg text-label-lg text-primary font-semibold">Preferred Locations</span>
              <div className="flex flex-wrap gap-2">
                {user.locations.map((loc) => (
                  <div key={loc} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
                    <Icon name="location_on" size={18} className="text-secondary" />
                    {loc}
                  </div>
                ))}
              </div>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 border border-outline-variant flex flex-col gap-6">
      {title && (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary">
            <Icon name={icon} size={22} />
          </div>
          <h3 className="font-headline-md text-headline-md text-primary">{title}</h3>
        </div>
      )}
      {children}
    </div>
  );
}

function StatBox({ label, value, sub, highlight }) {
  return (
    <div className={`p-4 rounded-xl flex flex-col gap-1 ${highlight ? "bg-secondary/5" : "bg-surface-container-low"}`}>
      <span className={`font-label-sm text-label-sm uppercase font-semibold ${highlight ? "text-secondary" : "text-outline"}`}>{label}</span>
      <span className="font-headline-sm text-headline-sm text-primary font-bold">{value}</span>
      <span className="font-label-sm text-label-sm text-on-surface-variant">{sub}</span>
    </div>
  );
}
