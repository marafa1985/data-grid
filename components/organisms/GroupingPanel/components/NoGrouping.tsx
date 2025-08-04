type NoGroupingProps = {
  isDragOver: boolean;
};

export const NoGrouping = ({ isDragOver }: NoGroupingProps) => {
  return (
    <div className="flex items-center justify-center h-10 text-muted-foreground text-sm">
      {isDragOver ? (
        <div className="flex items-center gap-2 text-primary font-medium">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span>Drop column here to group</span>
        </div>
      ) : (
        <span>Drag a column header here to group by that column</span>
      )}
    </div>
  );
};
