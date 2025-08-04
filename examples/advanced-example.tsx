"use client";

import DataGrid from "@/components/data-grid-new";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

// Advanced sales performance data
const salesData = [
  {
    id: 1,
    name: "Alex Johnson",
    avatar: "/placeholder.svg?height=32&width=32&text=AJ",
    region: "North America",
    territory: "West Coast",
    currentQuota: 250000,
    achieved: 285000,
    lastQuarter: 220000,
    deals: 45,
    avgDealSize: 6333,
    winRate: 0.68,
    lastActivity: "2024-01-15",
    status: "Exceeding",
  },
  {
    id: 2,
    name: "Sarah Chen",
    avatar: "/placeholder.svg?height=32&width=32&text=SC",
    region: "Asia Pacific",
    territory: "Southeast Asia",
    currentQuota: 180000,
    achieved: 195000,
    lastQuarter: 165000,
    deals: 32,
    avgDealSize: 6094,
    winRate: 0.72,
    lastActivity: "2024-01-14",
    status: "On Track",
  },
  {
    id: 3,
    name: "Marcus Williams",
    avatar: "/placeholder.svg?height=32&width=32&text=MW",
    region: "Europe",
    territory: "Northern Europe",
    currentQuota: 200000,
    achieved: 175000,
    lastQuarter: 190000,
    deals: 28,
    avgDealSize: 6250,
    winRate: 0.58,
    lastActivity: "2024-01-13",
    status: "Behind",
  },
  {
    id: 4,
    name: "Lisa Rodriguez",
    avatar: "/placeholder.svg?height=32&width=32&text=LR",
    region: "North America",
    territory: "East Coast",
    currentQuota: 220000,
    achieved: 240000,
    lastQuarter: 210000,
    deals: 38,
    avgDealSize: 6316,
    winRate: 0.65,
    lastActivity: "2024-01-15",
    status: "Exceeding",
  },
  {
    id: 5,
    name: "David Kim",
    avatar: "/placeholder.svg?height=32&width=32&text=DK",
    region: "Asia Pacific",
    territory: "East Asia",
    currentQuota: 190000,
    achieved: 188000,
    lastQuarter: 175000,
    deals: 30,
    avgDealSize: 6267,
    winRate: 0.61,
    lastActivity: "2024-01-12",
    status: "On Track",
  },
  {
    id: 6,
    name: "Emma Thompson",
    avatar: "/placeholder.svg?height=32&width=32&text=ET",
    region: "Europe",
    territory: "Western Europe",
    currentQuota: 210000,
    achieved: 225000,
    lastQuarter: 200000,
    deals: 35,
    avgDealSize: 6429,
    winRate: 0.7,
    lastActivity: "2024-01-14",
    status: "Exceeding",
  },
  {
    id: 7,
    name: "James Brown",
    avatar: "/placeholder.svg?height=32&width=32&text=JB",
    region: "North America",
    territory: "Central",
    currentQuota: 160000,
    achieved: 145000,
    lastQuarter: 155000,
    deals: 24,
    avgDealSize: 6042,
    winRate: 0.55,
    lastActivity: "2024-01-11",
    status: "Behind",
  },
  {
    id: 8,
    name: "Maria Garcia",
    avatar: "/placeholder.svg?height=32&width=32&text=MG",
    region: "South America",
    territory: "Brazil",
    currentQuota: 140000,
    achieved: 152000,
    lastQuarter: 135000,
    deals: 26,
    avgDealSize: 5846,
    winRate: 0.63,
    lastActivity: "2024-01-13",
    status: "On Track",
  },
];

// Advanced column configuration with grouped headers
const salesColumns = [
  {
    key: "personal",
    title: "Sales Representative",
    columns: [
      {
        key: "name",
        title: "Name",
        type: "text" as const,
        sortable: true,
        filterable: true,
        width: 200,
        render: (row: any) => (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={row.avatar || "/placeholder.svg"}
                alt={row.name}
              />
              <AvatarFallback>
                {row.name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium">{row.name}</span>
          </div>
        ),
      },
      {
        key: "region",
        title: "Region",
        type: "text" as const,
        filterable: true,
        filterType: "multiSelect" as const,
        filterOptions: [
          "North America",
          "Europe",
          "Asia Pacific",
          "South America",
        ],
        width: 120,
      },
      {
        key: "territory",
        title: "Territory",
        type: "text" as const,
        filterable: true,
        width: 130,
      },
    ],
  },
  {
    key: "performance",
    title: "Performance Metrics",
    columns: [
      {
        key: "currentQuota",
        title: "Quota",
        type: "currency" as const,
        sortable: true,
        filterable: true,
        filterType: "numberRange" as const,
        width: 120,
      },
      {
        key: "achieved",
        title: "Achieved",
        type: "currency" as const,
        sortable: true,
        filterable: true,
        filterType: "numberRange" as const,
        width: 120,
        render: (row: any) => {
          const percentage = (row.achieved / row.currentQuota) * 100;
          const isExceeding = percentage >= 100;
          return (
            <div className="space-y-1">
              <div className="font-medium">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                }).format(row.achieved)}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    isExceeding
                      ? "bg-green-500"
                      : percentage >= 80
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
              <div
                className={`text-xs ${
                  isExceeding
                    ? "text-green-600"
                    : percentage >= 80
                    ? "text-yellow-600"
                    : "text-red-600"
                }`}
              >
                {percentage.toFixed(1)}%
              </div>
            </div>
          );
        },
      },
      {
        key: "trend",
        title: "Trend",
        type: "text" as const,
        width: 80,
        render: (row: any) => {
          const trend = row.achieved - row.lastQuarter;
          const isUp = trend > 0;
          const isFlat = Math.abs(trend) < 1000;

          return (
            <div className="flex items-center justify-center">
              {isFlat ? (
                <Minus className="h-4 w-4 text-gray-500" />
              ) : isUp ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
            </div>
          );
        },
      },
    ],
  },
  {
    key: "activity",
    title: "Activity & Status",
    columns: [
      {
        key: "deals",
        title: "Deals",
        type: "number" as const,
        sortable: true,
        filterable: true,
        filterType: "numberRange" as const,
        width: 80,
      },
      {
        key: "avgDealSize",
        title: "Avg Deal",
        type: "currency" as const,
        sortable: true,
        width: 100,
      },
      {
        key: "winRate",
        title: "Win Rate",
        type: "number" as const,
        sortable: true,
        width: 100,
        render: (row: any) => {
          const percentage = row.winRate * 100;
          return (
            <div className="flex items-center gap-2">
              <div className="w-12 bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    percentage >= 70
                      ? "bg-green-500"
                      : percentage >= 60
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-sm font-medium">
                {percentage.toFixed(0)}%
              </span>
            </div>
          );
        },
      },
      {
        key: "status",
        title: "Status",
        type: "text" as const,
        filterable: true,
        filterType: "multiSelect" as const,
        filterOptions: ["Exceeding", "On Track", "Behind"],
        width: 100,
        render: (row: any) => (
          <Badge
            variant={
              row.status === "Exceeding"
                ? "default"
                : row.status === "On Track"
                ? "secondary"
                : "destructive"
            }
          >
            {row.status}
          </Badge>
        ),
      },
      {
        key: "lastActivity",
        title: "Last Activity",
        type: "date" as const,
        sortable: true,
        filterable: true,
        filterType: "dateRange" as const,
        width: 120,
      },
    ],
  },
];

export default function AdvancedExample() {
  const handleColumnOrderChange = (newOrder: string[]) => {
    console.log("Column order changed:", newOrder);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold mb-2">Sales Performance Dashboard</h2>
        <p className="text-muted-foreground">
          An advanced example with grouped headers, custom renderers, and
          complex data visualization.
        </p>
      </div>

      <DataGrid
        data={salesData}
        columns={salesColumns}
        pageSize={10}
        allowSelection={true}
        allowGrouping={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
        onColumnOrderChange={handleColumnOrderChange}
      />

      <div className="text-sm text-muted-foreground space-y-2">
        <h3 className="font-semibold">Advanced features demonstrated:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Grouped column headers for logical organization</li>
          <li>
            Complex custom renderers with progress bars and trend indicators
          </li>
          <li>Avatar components with fallback initials</li>
          <li>Status badges with conditional styling</li>
          <li>Performance metrics with visual indicators</li>
          <li>Percentage calculations and formatting</li>
          <li>Rich data visualization within table cells</li>
        </ul>

        <h3 className="font-semibold mt-4">Custom renderers include:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <strong>Name column:</strong> Avatar with profile image and name
          </li>
          <li>
            <strong>Achieved column:</strong> Progress bar showing quota
            completion
          </li>
          <li>
            <strong>Trend column:</strong> Icons showing performance direction
          </li>
          <li>
            <strong>Win Rate column:</strong> Mini progress bar with percentage
          </li>
          <li>
            <strong>Status column:</strong> Color-coded badges
          </li>
        </ul>
      </div>
    </div>
  );
}
