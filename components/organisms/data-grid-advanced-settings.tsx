"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FilterPresets } from "@/components/filter-presets";
import { GroupAggregations } from "@/components/group-aggregations";
import { GroupTemplates } from "@/components/group-templates";
import { GroupFiltering } from "@/components/group-filtering";
import { GroupSorting } from "@/components/group-sorting";

interface DataGridAdvancedSettingsProps {
  isOpen: boolean;
  filters: Record<string, any>;
  filterOperator: "AND" | "OR";
  onApplyPreset: (preset: any) => void;
  columns: any[];
  aggregationConfigs: any[];
  onAggregationConfigsChange: (configs: any[]) => void;
  groupTemplates: any[];
  activeTemplateId: string;
  onTemplatesChange: (templates: any[]) => void;
  onActiveTemplateChange: (id: string) => void;
  groupFilters: any[];
  onGroupFiltersChange: (filters: any[]) => void;
  availableGroups: any[];
  groupSortConfigs: any[];
  onSortConfigsChange: (configs: any[]) => void;
}

export const DataGridAdvancedSettings: React.FC<
  DataGridAdvancedSettingsProps
> = ({
  isOpen,
  filters,
  filterOperator,
  onApplyPreset,
  columns,
  aggregationConfigs,
  onAggregationConfigsChange,
  groupTemplates,
  activeTemplateId,
  onTemplatesChange,
  onActiveTemplateChange,
  groupFilters,
  onGroupFiltersChange,
  availableGroups,
  groupSortConfigs,
  onSortConfigsChange,
}) => {
  if (!isOpen) return null;

  return (
    <Tabs defaultValue="presets" className="space-y-4">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="presets">Presets</TabsTrigger>
        <TabsTrigger value="aggregations">Aggregations</TabsTrigger>
        <TabsTrigger value="templates">Templates</TabsTrigger>
        <TabsTrigger value="filtering">Group Filters</TabsTrigger>
        <TabsTrigger value="sorting">Group Sorting</TabsTrigger>
      </TabsList>

      <TabsContent value="presets">
        <FilterPresets
          currentFilters={filters}
          currentFilterOperator={filterOperator}
          onApplyPreset={onApplyPreset}
        />
      </TabsContent>

      <TabsContent value="aggregations">
        <GroupAggregations
          columns={columns}
          aggregationConfigs={aggregationConfigs}
          onAggregationConfigsChange={onAggregationConfigsChange}
        />
      </TabsContent>

      <TabsContent value="templates">
        <GroupTemplates
          templates={groupTemplates}
          activeTemplateId={activeTemplateId}
          onTemplatesChange={onTemplatesChange}
          onActiveTemplateChange={onActiveTemplateChange}
        />
      </TabsContent>

      <TabsContent value="filtering">
        <GroupFiltering
          groupFilters={groupFilters}
          onGroupFiltersChange={onGroupFiltersChange}
          availableGroups={availableGroups}
          columns={columns}
        />
      </TabsContent>

      <TabsContent value="sorting">
        <GroupSorting
          sortConfigs={groupSortConfigs}
          onSortConfigsChange={onSortConfigsChange}
          columns={columns}
        />
      </TabsContent>
    </Tabs>
  );
};
