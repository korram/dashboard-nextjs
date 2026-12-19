import {
  BarChart3,
  Briefcase,
  Calendar,
  CheckSquare,
  LayoutDashboard,
  MessageSquareText,
  Receipt,
  Settings,
  Users,
} from "lucide-react";
import type { NavItemConfig } from "@/core/config/navigation";

export function NavIcon({
  name,
  className = "w-[18px] h-[18px]",
}: {
  name: NavItemConfig["icon"];
  className?: string;
}) {
  switch (name) {
    case "layout-dashboard":
      return <LayoutDashboard className={className} />;
    case "users":
      return <Users className={className} />;
    case "briefcase":
      return <Briefcase className={className} />;
    case "message-square-text":
      return <MessageSquareText className={className} />;
    case "receipt":
      return <Receipt className={className} />;
    case "check-square":
      return <CheckSquare className={className} />;
    case "calendar":
      return <Calendar className={className} />;
    case "bar-chart-3":
      return <BarChart3 className={className} />;
    case "settings":
      return <Settings className={className} />;
  }
}
