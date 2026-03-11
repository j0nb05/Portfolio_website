"use client";

import { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useDemoTheme } from "../_components/DemoThemeProvider";

interface Shift {
  employeeId: number;
  day: number; // 0-6 (Mon-Sun)
  start: string;
  end: string;
}

interface Employee {
  id: number;
  name: string;
  role: string;
  color: string;
  availability: number[]; // days available (0-6)
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const colors = [
  "bg-chart-1/20 text-chart-1 border-chart-1/30",
  "bg-chart-2/20 text-chart-2 border-chart-2/30",
  "bg-chart-3/20 text-chart-3 border-chart-3/30",
  "bg-chart-4/20 text-chart-4 border-chart-4/30",
  "bg-chart-5/20 text-chart-5 border-chart-5/30",
  "bg-primary/20 text-primary border-primary/30",
];

function getRoles(businessType: string): string[] {
  if (businessType.includes("Restaurant"))
    return ["Server", "Cook", "Host", "Bartender", "Manager"];
  if (businessType.includes("Retail"))
    return ["Sales Associate", "Cashier", "Stock", "Visual", "Manager"];
  if (businessType.includes("Health"))
    return ["Therapist", "Receptionist", "Instructor", "Aide", "Manager"];
  if (businessType.includes("Trades"))
    return ["Technician", "Apprentice", "Dispatcher", "Driver", "Lead"];
  return ["Associate", "Analyst", "Coordinator", "Specialist", "Manager"];
}

const employeeNames = [
  "Alex M.",
  "Jordan L.",
  "Sam K.",
  "Riley T.",
  "Casey P.",
  "Morgan D.",
];

function buildEmployees(businessType: string): Employee[] {
  const roles = getRoles(businessType);
  return employeeNames.map((name, i) => ({
    id: i + 1,
    name,
    role: roles[i % roles.length],
    color: colors[i],
    availability: i < 4 ? [0, 1, 2, 3, 4, 5, 6] : [0, 1, 2, 3, 4], // last 2 weekdays only
  }));
}

function buildInitialShifts(): Shift[] {
  return [
    { employeeId: 1, day: 0, start: "9:00", end: "17:00" },
    { employeeId: 1, day: 2, start: "9:00", end: "17:00" },
    { employeeId: 1, day: 4, start: "9:00", end: "17:00" },
    { employeeId: 2, day: 1, start: "10:00", end: "18:00" },
    { employeeId: 2, day: 3, start: "10:00", end: "18:00" },
    { employeeId: 2, day: 5, start: "10:00", end: "18:00" },
    { employeeId: 3, day: 0, start: "12:00", end: "20:00" },
    { employeeId: 3, day: 1, start: "12:00", end: "20:00" },
    { employeeId: 3, day: 3, start: "12:00", end: "20:00" },
    { employeeId: 3, day: 5, start: "12:00", end: "20:00" },
    { employeeId: 4, day: 2, start: "8:00", end: "16:00" },
    { employeeId: 4, day: 4, start: "8:00", end: "16:00" },
    { employeeId: 4, day: 6, start: "9:00", end: "15:00" },
    { employeeId: 5, day: 0, start: "9:00", end: "17:00" },
    { employeeId: 5, day: 1, start: "9:00", end: "17:00" },
    { employeeId: 5, day: 3, start: "9:00", end: "17:00" },
    { employeeId: 6, day: 2, start: "10:00", end: "18:00" },
    { employeeId: 6, day: 4, start: "10:00", end: "18:00" },
  ];
}

export function SchedulerDemo() {
  const { labels } = useDemoTheme();
  const [weekOffset, setWeekOffset] = useState(0);
  const [shifts, setShifts] = useState<Shift[]>(buildInitialShifts);

  const employees = useMemo(() => buildEmployees(labels.businessType), [labels.businessType]);

  const weekStart = useMemo(() => {
    const now = new Date();
    const monday = new Date(now);
    monday.setDate(now.getDate() - now.getDay() + 1 + weekOffset * 7);
    return monday;
  }, [weekOffset]);

  const weekDates = useMemo(() => {
    return days.map((_, i) => {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + i);
      return d;
    });
  }, [weekStart]);

  function toggleShift(employeeId: number, day: number) {
    const existing = shifts.find(
      (s) => s.employeeId === employeeId && s.day === day
    );
    if (existing) {
      setShifts((prev) =>
        prev.filter((s) => !(s.employeeId === employeeId && s.day === day))
      );
    } else {
      setShifts((prev) => [
        ...prev,
        { employeeId, day, start: "9:00", end: "17:00" },
      ]);
    }
  }

  // Stats
  const totalShifts = shifts.length;
  const totalHours = shifts.reduce((acc, s) => {
    const [sh, sm] = s.start.split(":").map(Number);
    const [eh, em] = s.end.split(":").map(Number);
    return acc + (eh + em / 60 - (sh + sm / 60));
  }, 0);
  const conflicts = days.reduce((acc, _, dayIdx) => {
    const dayShifts = shifts.filter((s) => s.day === dayIdx);
    // Check if any day has no coverage
    return dayShifts.length === 0 ? acc + 1 : acc;
  }, 0);

  return (
    <div className="p-6 sm:p-8">
      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Users className="h-3.5 w-3.5" />
            Staff
          </div>
          <p className="text-xl font-bold">{employees.length}</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Shifts Scheduled
          </div>
          <p className="text-xl font-bold">{totalShifts}</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Clock className="h-3.5 w-3.5" />
            Total Hours
          </div>
          <p className="text-xl font-bold">{totalHours.toFixed(0)}h</p>
        </div>
        <div className="p-3 rounded-lg border bg-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <AlertCircle className="h-3.5 w-3.5" />
            Uncovered Days
          </div>
          <p className={`text-xl font-bold ${conflicts > 0 ? "text-destructive" : "text-chart-2"}`}>
            {conflicts}
          </p>
        </div>
      </div>

      {/* Week navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button variant="outline" size="sm" onClick={() => setWeekOffset((w) => w - 1)}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="text-sm font-medium">
          Week of{" "}
          {weekStart.toLocaleDateString("en-CA", { month: "short", day: "numeric" })}
          {weekOffset === 0 && (
            <Badge variant="secondary" className="ml-2 text-[10px]">
              Current
            </Badge>
          )}
        </div>
        <Button variant="outline" size="sm" onClick={() => setWeekOffset((w) => w + 1)}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Schedule grid */}
      <Card>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b">
                <th className="p-3 text-left text-xs text-muted-foreground font-medium w-[140px]">
                  Employee
                </th>
                {days.map((day, i) => (
                  <th key={day} className="p-3 text-center text-xs text-muted-foreground font-medium">
                    <div>{day}</div>
                    <div className="font-normal">
                      {weekDates[i].toLocaleDateString("en-CA", { month: "short", day: "numeric" })}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} className="border-b last:border-0">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${emp.color.split(" ")[0]}`} />
                      <div>
                        <p className="text-sm font-medium">{emp.name}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {emp.role}
                        </p>
                      </div>
                    </div>
                  </td>
                  {days.map((_, dayIdx) => {
                    const shift = shifts.find(
                      (s) => s.employeeId === emp.id && s.day === dayIdx
                    );
                    const available = emp.availability.includes(dayIdx);
                    return (
                      <td key={dayIdx} className="p-1.5 text-center">
                        {shift ? (
                          <button
                            onClick={() => toggleShift(emp.id, dayIdx)}
                            className={`w-full px-2 py-2 rounded-md border text-[11px] font-medium transition-colors cursor-pointer ${emp.color}`}
                          >
                            {shift.start}–{shift.end}
                          </button>
                        ) : available ? (
                          <button
                            onClick={() => toggleShift(emp.id, dayIdx)}
                            className="w-full px-2 py-2 rounded-md border border-dashed border-border/50 text-[11px] text-muted-foreground/50 hover:border-primary/30 hover:text-primary/50 transition-colors cursor-pointer"
                          >
                            + Add
                          </button>
                        ) : (
                          <div className="w-full px-2 py-2 rounded-md bg-muted/30 text-[11px] text-muted-foreground/30">
                            Off
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="font-medium">Legend:</span>
        {employees.map((emp) => (
          <span key={emp.id} className="flex items-center gap-1">
            <span className={`w-2.5 h-2.5 rounded-full ${emp.color.split(" ")[0]}`} />
            {emp.name}
          </span>
        ))}
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Click any shift to remove it, or click &quot;+ Add&quot; to assign a shift. Gray cells indicate the employee is unavailable.
      </p>
    </div>
  );
}
