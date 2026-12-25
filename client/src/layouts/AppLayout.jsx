import { Outlet } from "react-router-dom";
import Navbar from "../components/shared/Navbar";
import BottomNav from "../components/shared/BottomNav";

export default function AppLayout() {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-on-surface">
      <Navbar />
      <main className="flex-1 pt-16 pb-20 md:pb-0">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
