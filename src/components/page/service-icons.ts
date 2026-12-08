import { BarChart3, Store, Tag, Truck, Users, UtensilsCrossed, type LucideIcon } from "lucide-react";

import type { ServiceKey } from "@/content/types";

/** Same icons as the home page service cards. */
export const SERVICE_ICONS: Record<ServiceKey, LucideIcon> = {
  "service-revenue": BarChart3,
  "service-staff": Users,
  "service-competition": Store,
  "service-market-prices": Tag,
  "service-suppliers": Truck,
  "service-food-cost": UtensilsCrossed,
};
