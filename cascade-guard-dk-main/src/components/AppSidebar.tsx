import {
  LayoutDashboard, Factory, Truck, Package, Store, ShoppingCart,
  GitBranch, Network, MapPin, Gauge, AlertTriangle,
  TrendingUp, BarChart3, FileText, Settings, Shield, Brain, Users
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navSections = [
  {
    label: "MAIN",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutDashboard },
    ],
  },
  {
    label: "TIER MONITORING",
    items: [
      { title: "Tier 1: Manufacturer", url: "/tier1", icon: Factory },
      { title: "Tier 2: Distributor", url: "/tier2", icon: Truck },
      { title: "Tier 3: Logistics", url: "/tier3-logistics", icon: Package },
      { title: "Tier 4: Wholesaler", url: "/tier4", icon: Store },
      { title: "Tier 5: Retailer", url: "/tier5", icon: ShoppingCart },
    ],
  },
  {
    label: "ANALYSIS",
    items: [
      { title: "Cascade Exposure", url: "/cascade", icon: GitBranch },
      { title: "Graph Network", url: "/graph", icon: Network },
      { title: "Logistics Monitor", url: "/logistics", icon: MapPin },
    ],
  },
  {
    label: "RISK ENGINE",
    items: [
      { title: "Risk Scoring", url: "/risk-scoring", icon: Gauge },
      { title: "Alerts & Warnings", url: "/alerts", icon: AlertTriangle },
      { title: "Fraud Forecasting", url: "/forecasting", icon: TrendingUp },
    ],
  },
  {
    label: "AI/ML & REPORTS",
    items: [
      { title: "AI Methodology", url: "/ai-methodology", icon: Brain },
      { title: "End Users", url: "/end-users", icon: Users },
      { title: "Analytics", url: "/analytics", icon: BarChart3 },
      { title: "Audit Trail", url: "/audit", icon: FileText },
    ],
  },
  {
    label: "SETTINGS",
    items: [
      { title: "Configuration", url: "/settings", icon: Settings },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 py-5 border-b border-sidebar-border">
          <Shield className="h-7 w-7 text-sidebar-primary shrink-0" />
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-sidebar-accent-foreground tracking-tight">SCF Guard</span>
              <span className="text-[10px] text-sidebar-foreground">AI Fraud Detection</span>
            </div>
          )}
        </div>

        {navSections.map((section) => (
          <SidebarGroup key={section.label}>
            <SidebarGroupLabel className="text-[10px] tracking-widest text-sidebar-foreground/60">
              {section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const active = item.url === "/" ? location.pathname === "/" : location.pathname.startsWith(item.url);
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={active}>
                        <NavLink
                          to={item.url}
                          end={item.url === "/"}
                          className="hover:bg-sidebar-accent"
                          activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                        >
                          <item.icon className="h-4 w-4 shrink-0" />
                          {!collapsed && <span>{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
