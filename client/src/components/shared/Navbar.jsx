import { NavLink } from "react-router-dom";
import Icon from "../ui/Icon";

const navLinks = [
  { to: "/discover", label: "Find a Room" },
  { to: "/roommates", label: "Find a Roommate" },
  { to: "/create-listing", label: "List a Property" },
];

export default function Navbar() {
  return (
    <header className="bg-surface/70 border-b border-outline-variant/30 backdrop-blur-lg shadow-sm fixed top-0 w-full z-50">
      <div className="flex justify-between items-center h-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <NavLink to="/" className="text-headline-md font-display font-bold text-primary">
          PadPair
        </NavLink>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cnLink(isActive)
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button aria-label="Search" className="text-on-surface hover:text-primary transition-colors sm:hidden">
            <Icon name="search" />
          </button>
          <button aria-label="Notifications" className="text-on-surface hover:text-primary transition-colors">
            <Icon name="notifications" />
          </button>
          <NavLink to="/profile" aria-label="Profile" className="text-on-surface hover:text-primary transition-colors">
            <Icon name="account_circle" />
          </NavLink>
        </div>
      </div>
    </header>
  );
}

function cnLink(isActive) {
  return [
    "font-label-lg text-label-lg pb-1 transition-colors duration-200",
    isActive
      ? "text-primary font-bold border-b-2 border-primary"
      : "text-on-surface-variant hover:text-primary-container",
  ].join(" ");
}
