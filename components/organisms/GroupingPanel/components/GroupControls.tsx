import { Button } from "@/components/ui/button";
import { GroupConfig } from "../GroupingPanel";

type GroupControlsProps = {
  groupConfigs: GroupConfig[];
  onGroupConfigsChange: (configs: GroupConfig[]) => void;
  setHiddenColumns: React.Dispatch<React.SetStateAction<Set<string>>>;
};

export const GroupControls = ({
  groupConfigs,
  onGroupConfigsChange,
  setHiddenColumns,
}: GroupControlsProps) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            const allExpanded = groupConfigs.every((config) => config.expanded);
            const newConfigs = groupConfigs.map((config) => ({
              ...config,
              expanded: !allExpanded,
            }));
            onGroupConfigsChange(newConfigs);
          }}
          className="text-xs"
        >
          Toggle All
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            onGroupConfigsChange([]);
            setHiddenColumns(new Set());
          }}
          className="text-xs text-destructive hover:text-destructive"
        >
          Clear All
        </Button>
      </div>
    </div>
  );
};
