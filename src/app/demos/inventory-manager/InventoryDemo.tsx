"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  AlertTriangle,
  Package,
  DollarSign,
  TrendingDown,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { useDemoTheme } from "../_components/DemoThemeProvider";

interface InventoryItem {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  lowStockThreshold: number;
  unit: string;
}

function getIndustryConfig(businessType: string) {
  if (businessType.includes("Restaurant")) {
    return {
      itemLabel: "Menu Item",
      categories: ["Appetizers", "Mains", "Desserts", "Drinks", "Sides"],
      unit: "portions",
    };
  }
  if (businessType.includes("Retail")) {
    return {
      itemLabel: "Product",
      categories: ["Clothing", "Accessories", "Home", "Gifts", "Sale"],
      unit: "units",
    };
  }
  if (businessType.includes("Trades")) {
    return {
      itemLabel: "Part/Supply",
      categories: ["Pipes & Fittings", "Tools", "Fixtures", "Consumables", "Safety"],
      unit: "units",
    };
  }
  if (businessType.includes("Health")) {
    return {
      itemLabel: "Product/Supply",
      categories: ["Supplements", "Equipment", "Consumables", "Retail", "Rentals"],
      unit: "units",
    };
  }
  return {
    itemLabel: "Item",
    categories: ["Office Supplies", "Tech", "Furniture", "Marketing", "Misc"],
    unit: "units",
  };
}

function getMockItems(
  services: { name: string; price: number }[],
  categories: string[],
  unit: string
): InventoryItem[] {
  return [
    { id: 1, name: services[0]?.name || "Item A", category: categories[0], price: services[0]?.price || 50, stock: 24, lowStockThreshold: 10, unit },
    { id: 2, name: services[1]?.name || "Item B", category: categories[1], price: services[1]?.price || 75, stock: 8, lowStockThreshold: 10, unit },
    { id: 3, name: services[2]?.name || "Item C", category: categories[0], price: services[2]?.price || 120, stock: 45, lowStockThreshold: 15, unit },
    { id: 4, name: services[3]?.name || "Item D", category: categories[2], price: services[3]?.price || 30, stock: 3, lowStockThreshold: 5, unit },
    { id: 5, name: services[4]?.name || "Item E", category: categories[1], price: services[4]?.price || 200, stock: 16, lowStockThreshold: 5, unit },
    { id: 6, name: `Premium ${services[0]?.name || "Item F"}`, category: categories[3], price: (services[0]?.price || 50) * 2, stock: 0, lowStockThreshold: 3, unit },
    { id: 7, name: `${services[2]?.name || "Item G"} Deluxe`, category: categories[2], price: (services[2]?.price || 120) * 1.5, stock: 12, lowStockThreshold: 8, unit },
    { id: 8, name: `Mini ${services[1]?.name || "Item H"}`, category: categories[4] || categories[0], price: (services[1]?.price || 75) * 0.5, stock: 52, lowStockThreshold: 20, unit },
  ];
}

export function InventoryDemo() {
  const { labels } = useDemoTheme();
  const config = getIndustryConfig(labels.businessType);
  const [items, setItems] = useState<InventoryItem[]>(() =>
    getMockItems(labels.services, config.categories, config.unit)
  );
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    const c = getIndustryConfig(labels.businessType);
    setItems(getMockItems(labels.services, c.categories, c.unit));
    setFilterCategory(null);
    setEditingId(null);
  }, [labels]);

  function updateStock(id: number, delta: number) {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, stock: Math.max(0, i.stock + delta) } : i
      )
    );
  }

  function deleteItem(id: number) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    if (editingId === id) setEditingId(null);
  }

  const filtered = items.filter((i) => {
    const matchSearch =
      !search ||
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !filterCategory || i.category === filterCategory;
    return matchSearch && matchCategory;
  });

  const totalItems = items.reduce((s, i) => s + i.stock, 0);
  const totalValue = items.reduce((s, i) => s + i.stock * i.price, 0);
  const lowStockCount = items.filter((i) => i.stock <= i.lowStockThreshold && i.stock > 0).length;
  const outOfStock = items.filter((i) => i.stock === 0).length;

  const usedCategories = [...new Set(items.map((i) => i.category))];

  return (
    <div className="p-6 sm:p-8">
      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Package className="h-3.5 w-3.5" />
            Total {config.unit}
          </div>
          <p className="text-xl font-bold">{totalItems.toLocaleString()}</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <DollarSign className="h-3.5 w-3.5" />
            Inventory Value
          </div>
          <p className="text-xl font-bold">${totalValue.toLocaleString()}</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <TrendingDown className="h-3.5 w-3.5" />
            Low Stock
          </div>
          <p className="text-xl font-bold text-chart-4">{lowStockCount}</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <AlertTriangle className="h-3.5 w-3.5" />
            Out of Stock
          </div>
          <p className="text-xl font-bold text-destructive">{outOfStock}</p>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${config.itemLabel.toLowerCase()}s...`}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-1">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <button
            onClick={() => setFilterCategory(null)}
            className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
              !filterCategory
                ? "bg-primary text-primary-foreground"
                : "bg-muted hover:bg-accent text-muted-foreground"
            }`}
          >
            All
          </button>
          {usedCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat === filterCategory ? null : cat)}
              className={`px-2.5 py-1 text-xs rounded-md transition-colors ${
                filterCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-accent text-muted-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items table */}
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <div className="min-w-[640px]">
          <div className="grid grid-cols-12 gap-2 p-3 text-xs text-muted-foreground font-medium border-b">
            <div className="col-span-4">{config.itemLabel}</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-1 text-right">Price</div>
            <div className="col-span-2 text-center">Stock</div>
            <div className="col-span-1 text-center">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No items found.
            </div>
          ) : (
            filtered.map((item) => {
              const isLow =
                item.stock <= item.lowStockThreshold && item.stock > 0;
              const isOut = item.stock === 0;
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-12 gap-2 p-3 items-center border-b last:border-0 hover:bg-muted/30 transition-colors"
                >
                  <div className="col-span-4">
                    <p className="text-sm font-medium">{item.name}</p>
                  </div>
                  <div className="col-span-2">
                    <Badge variant="secondary" className="text-[10px]">
                      {item.category}
                    </Badge>
                  </div>
                  <div className="col-span-1 text-right text-sm">
                    ${item.price.toFixed(0)}
                  </div>
                  <div className="col-span-2 flex items-center justify-center gap-1">
                    <button
                      onClick={() => updateStock(item.id, -1)}
                      className="w-6 h-6 rounded border text-xs hover:bg-muted transition-colors"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium w-8 text-center">
                      {item.stock}
                    </span>
                    <button
                      onClick={() => updateStock(item.id, 1)}
                      className="w-6 h-6 rounded border text-xs hover:bg-muted transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <div className="col-span-1 text-center">
                    {isOut ? (
                      <Badge variant="destructive" className="text-[10px]">
                        Out
                      </Badge>
                    ) : isLow ? (
                      <Badge className="bg-chart-4/10 text-chart-4 border-0 text-[10px]">
                        Low
                      </Badge>
                    ) : (
                      <Badge className="bg-chart-2/10 text-chart-2 border-0 text-[10px]">
                        OK
                      </Badge>
                    )}
                  </div>
                  <div className="col-span-2 flex justify-end gap-1">
                    <button
                      onClick={() => setEditingId(editingId === item.id ? null : item.id)}
                      className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
          </div>
        </CardContent>
      </Card>

      {/* Low stock alerts */}
      {(lowStockCount > 0 || outOfStock > 0) && (
        <div className="mt-4 p-4 rounded-lg border border-chart-4/30 bg-chart-4/5">
          <div className="flex items-center gap-2 text-sm font-medium text-chart-4 mb-2">
            <AlertTriangle className="h-4 w-4" />
            Stock Alerts
          </div>
          <div className="space-y-1">
            {items
              .filter((i) => i.stock <= i.lowStockThreshold)
              .map((i) => (
                <p key={i.id} className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{i.name}</span>
                  {" — "}
                  {i.stock === 0
                    ? "Out of stock! Reorder immediately."
                    : `Only ${i.stock} ${config.unit} left (threshold: ${i.lowStockThreshold})`}
                </p>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
