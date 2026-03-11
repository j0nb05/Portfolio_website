import { DemoShell } from "../_components/DemoShell";
import { InventoryDemo } from "./InventoryDemo";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Inventory & Menu Manager Demo",
  description:
    "Interactive demo of an inventory management system with categories, stock tracking, and low-stock alerts.",
  path: "/demos/inventory-manager",
});

export default function InventoryDemoPage() {
  return (
    <DemoShell
      title="Inventory & Menu Manager"
      description="Track stock levels, manage categories, and get alerts before you run out. Works for menus, products, parts — whatever your business sells."
    >
      <InventoryDemo />
    </DemoShell>
  );
}
