import { Outlet } from "react-router-dom";
import { PlannerProvider } from "@/components/planner/PlannerProvider";
import { BottomNav } from "@/components/dashboard/BottomNav";
import { useAuth } from "@/hooks/useAuth";
import { genderClassFor } from "@/lib/roles";

/** Shell for signed-in, onboarded pages: page content + floating bottom navigation (a left sidebar on desktop, see desktop.css). The gender class switches the colour theme. */
export default function AppLayout() {
  const { profile } = useAuth();
  return (
    <div className={`app-shell ${genderClassFor(profile?.gender)}`}>
      <PlannerProvider>
        <div className="app-col">
          <Outlet />
        </div>
        <BottomNav />
      </PlannerProvider>
    </div>
  );
}
