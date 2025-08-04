"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface DataGridKeyboardHelpProps {
  isOpen: boolean;
  onClose: () => void;
  allowExport: boolean;
  allowGrouping: boolean;
}

export const DataGridKeyboardHelp: React.FC<DataGridKeyboardHelpProps> = ({
  isOpen,
  onClose,
  allowExport,
  allowGrouping,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background border rounded-lg shadow-lg max-w-4xl w-full max-h-[80vh] overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Keyboard Shortcuts</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* General Actions */}
            <div>
              <h3 className="font-semibold mb-3 text-primary">General</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Show help</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">?</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Close dialogs/Clear selection</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">Esc</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Focus search</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Ctrl+F
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Clear all filters</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">Del</kbd>
                </div>
              </div>
            </div>

            {/* Selection */}
            <div>
              <h3 className="font-semibold mb-3 text-primary">Selection</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Select/Deselect all</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Ctrl+A
                  </kbd>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-semibold mb-3 text-primary">Navigation</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Next page</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">J</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Previous page</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">K</kbd>
                </div>
                <div className="flex justify-between">
                  <span>First page</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">Home</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Last page</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">End</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Next page (Alt)</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+N
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Previous page (Alt)</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+P
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>First page (Alt)</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+1
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Last page (Alt)</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+0
                  </kbd>
                </div>
              </div>
            </div>

            {/* Panels */}
            <div>
              <h3 className="font-semibold mb-3 text-primary">Panels</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Toggle columns panel</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+C
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Toggle filters panel</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+F
                  </kbd>
                </div>
                {allowExport && (
                  <div className="flex justify-between">
                    <span>Open export dialog</span>
                    <kbd className="px-2 py-1 bg-muted rounded text-xs">
                      Ctrl+E
                    </kbd>
                  </div>
                )}
              </div>
            </div>

            {/* View Options */}
            <div>
              <h3 className="font-semibold mb-3 text-primary">View Options</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Toggle compact mode</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+M
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Toggle row numbers</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+R
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Toggle summary row</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+S
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Toggle all rows</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Alt+H
                  </kbd>
                </div>
                {allowGrouping && (
                  <div className="flex justify-between">
                    <span>Toggle all groups</span>
                    <kbd className="px-2 py-1 bg-muted rounded text-xs">
                      Alt+G
                    </kbd>
                  </div>
                )}
              </div>
            </div>

            {/* History */}
            <div>
              <h3 className="font-semibold mb-3 text-primary">History</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Undo filter changes</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Ctrl+Z
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Redo filter changes</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Ctrl+Y
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>Redo filter changes (Alt)</span>
                  <kbd className="px-2 py-1 bg-muted rounded text-xs">
                    Ctrl+Shift+Z
                  </kbd>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-medium mb-2">Tips:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>
                • Keyboard shortcuts don't work when typing in input fields
              </li>
              <li>
                • Use{" "}
                <kbd className="px-1 py-0.5 bg-background rounded text-xs">
                  Ctrl
                </kbd>{" "}
                (or{" "}
                <kbd className="px-1 py-0.5 bg-background rounded text-xs">
                  Cmd
                </kbd>{" "}
                on Mac) for system-level actions
              </li>
              <li>
                • Use{" "}
                <kbd className="px-1 py-0.5 bg-background rounded text-xs">
                  Alt
                </kbd>{" "}
                for application-specific actions
              </li>
              <li>
                • Press{" "}
                <kbd className="px-1 py-0.5 bg-background rounded text-xs">
                  ?
                </kbd>{" "}
                anytime to show this help
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
