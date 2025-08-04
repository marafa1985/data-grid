import React from "react";
import { PageSizeSelector } from "../molecules/page-size-selector";
import { DataGridPagination } from "./data-grid-pagination";

type DataGridFooterProps = {
  pageSize: number;
  setPageSize: (value: number) => void;
  currentPage: number;
  setCurrentPage: (value: number) => void;
  filteredData: any[];
  totalPages: number;
};

export const DataGridFooter = ({
  pageSize,
  setPageSize,
  currentPage,
  setCurrentPage,
  filteredData,
  totalPages,
}: DataGridFooterProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-2 items-start sm:justify-between">
      <PageSizeSelector
        value={pageSize}
        onChange={(value) => {
          setPageSize(value);
        }}
      />

      {/* Pagination */}
      <DataGridPagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        filteredDataLength={filteredData.length}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};
