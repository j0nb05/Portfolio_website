"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Phone,
  Mail,
  ChevronRight,
  Clock,
  DollarSign,
  Users,
  TrendingUp,
  GripVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useDemoTheme } from "../_components/DemoThemeProvider";

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  service: string;
  value: number;
  stage: string;
  lastContact: string;
  notes: string;
}

const stageColors: Record<number, { color: string; bg: string }> = {
  0: { color: "text-chart-1", bg: "bg-chart-1/10" },
  1: { color: "text-chart-4", bg: "bg-chart-4/10" },
  2: { color: "text-chart-3", bg: "bg-chart-3/10" },
  3: { color: "text-chart-2", bg: "bg-chart-2/10" },
  4: { color: "text-destructive", bg: "bg-destructive/10" },
};

function getStageStyle(stageId: string, stages: { id: string }[]) {
  const idx = stages.findIndex((s) => s.id === stageId);
  return stageColors[idx] ?? stageColors[0];
}

function getStageLabel(stageId: string, stages: { id: string; label: string }[]) {
  return stages.find((s) => s.id === stageId)?.label ?? stageId;
}

function getMockLeads(
  services: { name: string; price: number }[],
  customers: { name: string; email: string; phone: string }[],
  pipelineStages: { id: string; label: string }[],
): Lead[] {
  const s = (i: number) => services[i] ?? services[0] ?? { name: "Service", price: 200 };
  const c = (i: number) => customers[i] ?? customers[0] ?? { name: "Lead", email: "lead@example.com", phone: "(604) 555-0000" };
  const stageId = (i: number) => pipelineStages[i]?.id ?? pipelineStages[0]?.id ?? "new";
  return [
    {
      id: 1,
      name: c(0).name,
      email: c(0).email,
      phone: c(0).phone,
      service: s(0).name,
      value: s(0).price,
      stage: stageId(0),
      lastContact: "Today",
      notes: `Found us on Google. Interested in ${s(0).name}.`,
    },
    {
      id: 2,
      name: c(1).name,
      email: c(1).email,
      phone: c(1).phone,
      service: s(1).name,
      value: s(1).price,
      stage: stageId(1),
      lastContact: "Yesterday",
      notes: `Called back about ${s(1).name}, scheduled consultation for Friday.`,
    },
    {
      id: 3,
      name: c(2).name,
      email: c(2).email,
      phone: c(2).phone,
      service: s(2).name,
      value: s(2).price * 2,
      stage: stageId(2),
      lastContact: "2 days ago",
      notes: `Sent quote #Q-1045 for ${s(2).name}. Following up Monday.`,
    },
    {
      id: 4,
      name: c(3).name,
      email: c(3).email,
      phone: c(3).phone,
      service: s(0).name,
      value: s(0).price * 3,
      stage: stageId(3),
      lastContact: "3 days ago",
      notes: `Signed contract for ${s(0).name}. Project starts next week.`,
    },
    {
      id: 5,
      name: c(4 % customers.length).name,
      email: c(4 % customers.length).email,
      phone: c(4 % customers.length).phone,
      service: s(3).name,
      value: s(3).price,
      stage: stageId(1),
      lastContact: "1 week ago",
      notes: `Interested in ${s(3).name} but comparing with other providers.`,
    },
    {
      id: 6,
      name: c(5 % customers.length).name,
      email: c(5 % customers.length).email,
      phone: c(5 % customers.length).phone,
      service: s(1).name,
      value: s(1).price,
      stage: stageId(4),
      lastContact: "2 weeks ago",
      notes: "Went with a cheaper option. Follow up in 3 months.",
    },
    {
      id: 7,
      name: c(6 % customers.length).name,
      email: c(6 % customers.length).email,
      phone: c(6 % customers.length).phone,
      service: s(4 % services.length).name,
      value: s(4 % services.length).price,
      stage: stageId(0),
      lastContact: "Today",
      notes: `Referred by ${c(3).name}.`,
    },
  ];
}

export function CRMDemo() {
  const { labels } = useDemoTheme();
  const stages = labels.pipelineStages;
  const [leads, setLeads] = useState<Lead[]>(() => getMockLeads(labels.services, labels.recentCustomers, stages));
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [draggedLead, setDraggedLead] = useState<number | null>(null);

  useEffect(() => {
    setLeads(getMockLeads(labels.services, labels.recentCustomers, stages));
    setSelectedLead(null);
  }, [labels, stages]);

  function moveLead(id: number, newStage: string) {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, stage: newStage } : l))
    );
    if (selectedLead?.id === id) {
      setSelectedLead((prev) => (prev ? { ...prev, stage: newStage } : null));
    }
  }

  const filtered = search
    ? leads.filter(
        (l) =>
          l.name.toLowerCase().includes(search.toLowerCase()) ||
          l.service.toLowerCase().includes(search.toLowerCase())
      )
    : leads;

  const wonStageId = stages[3]?.id ?? "won";
  const lostStageId = stages[4]?.id ?? "lost";
  const newStageId = stages[0]?.id ?? "new";
  const totalValue = leads.filter((l) => l.stage === wonStageId).reduce((s, l) => s + l.value, 0);
  const pipelineValue = leads
    .filter((l) => l.stage !== wonStageId && l.stage !== lostStageId)
    .reduce((s, l) => s + l.value, 0);
  const conversionRate =
    leads.length > 0
      ? Math.round(
          (leads.filter((l) => l.stage === wonStageId).length /
            leads.filter((l) => l.stage !== newStageId).length) *
            100
        )
      : 0;

  return (
    <div className="p-6 sm:p-8">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Users className="h-3.5 w-3.5" />
            Total Leads
          </div>
          <p className="text-xl font-bold">{leads.length}</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <DollarSign className="h-3.5 w-3.5" />
            Pipeline Value
          </div>
          <p className="text-xl font-bold">${pipelineValue.toLocaleString()}</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <TrendingUp className="h-3.5 w-3.5" />
            Won Revenue
          </div>
          <p className="text-xl font-bold text-chart-2">${totalValue.toLocaleString()}</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <TrendingUp className="h-3.5 w-3.5" />
            Win Rate
          </div>
          <p className="text-xl font-bold">{conversionRate}%</p>
        </div>
      </div>

      {/* Search + Add */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${labels.customer.toLowerCase()}s...`}
            className="pl-9"
          />
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-1" />
          Add Lead
        </Button>
      </div>

      <div className="overflow-x-auto pb-4 -mx-6 px-6 sm:-mx-8 sm:px-8">
        {/* Pipeline columns */}
        <div className="flex gap-3 min-w-[900px]">
          {stages.map((stage) => {
            const style = getStageStyle(stage.id, stages);
            const stageLeads = filtered.filter((l) => l.stage === stage.id);
            return (
              <div
                key={stage.id}
                className="flex-1 min-w-[180px]"
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedLead !== null) {
                    moveLead(draggedLead, stage.id);
                    setDraggedLead(null);
                  }
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-semibold ${style.color}`}>
                      {stage.label}
                    </span>
                    <Badge variant="secondary" className="text-[10px] h-5 px-1.5">
                      {stageLeads.length}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2 min-h-[120px] p-2 rounded-lg bg-muted/30 border border-dashed border-border/50">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => setDraggedLead(lead.id)}
                      onClick={() => setSelectedLead(lead)}
                      className={`p-3 rounded-lg border bg-card hover:border-primary/30 cursor-pointer transition-all ${
                        selectedLead?.id === lead.id ? "ring-2 ring-primary/30" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <p className="text-sm font-medium leading-tight">
                          {lead.name}
                        </p>
                        <GripVertical className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0 cursor-grab" />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 truncate">
                        {lead.service}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold">
                          ${lead.value.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                          <Clock className="h-2.5 w-2.5" />
                          {lead.lastContact}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lead detail panel */}
      {selectedLead && (
        <>
          <Separator className="my-6" />
          <Card>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{selectedLead.name}</h3>
                  <Badge className={`${getStageStyle(selectedLead.stage, stages).bg} ${getStageStyle(selectedLead.stage, stages).color} border-0 mt-1`}>
                    {getStageLabel(selectedLead.stage, stages)}
                  </Badge>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">
                    ${selectedLead.value.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {selectedLead.service}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  {selectedLead.email}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  {selectedLead.phone}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-muted-foreground font-medium mb-1">
                  Notes
                </p>
                <p className="text-sm">{selectedLead.notes}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground">Move to:</span>
                {stages
                  .filter((s) => s.id !== selectedLead.stage)
                  .map((s) => (
                    <Button
                      key={s.id}
                      variant="outline"
                      size="sm"
                      className="text-xs h-7"
                      onClick={() => moveLead(selectedLead.id, s.id)}
                    >
                      {s.label}
                      <ChevronRight className="h-3 w-3 ml-0.5" />
                    </Button>
                  ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
