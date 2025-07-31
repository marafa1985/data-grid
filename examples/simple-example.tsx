"use client"

import DataGrid from "@/components/data-grid"

// Simple product data
const productData = [
  { id: 1, name: "Laptop Pro", category: "Electronics", price: 1299.99, stock: 15, rating: 4.5 },
  { id: 2, name: "Wireless Mouse", category: "Electronics", price: 29.99, stock: 50, rating: 4.2 },
  { id: 3, name: "Office Chair", category: "Furniture", price: 199.99, stock: 8, rating: 4.0 },
  { id: 4, name: "Standing Desk", category: "Furniture", price: 399.99, stock: 3, rating: 4.8 },
  { id: 5, name: "Coffee Maker", category: "Appliances", price: 89.99, stock: 12, rating: 4.3 },
  { id: 6, name: "Bluetooth Speaker", category: "Electronics", price: 79.99, stock: 25, rating: 4.1 },
]

// Simple column configuration
const productColumns = [
  {
    key: "id",
    title: "ID",
    type: "number" as const,
    width: 80,
    sortable: true,
  },
  {
    key: "name",
    title: "Product Name",
    type: "text" as const,
    sortable: true,
    filterable: true,
    width: 200,
  },
  {
    key: "category",
    title: "Category",
    type: "text" as const,
    filterable: true,
    filterType: "multiSelect" as const,
    filterOptions: ["Electronics", "Furniture", "Appliances"],
    width: 120,
  },
  {
    key: "price",
    title: "Price",
    type: "currency" as const,
    sortable: true,
    filterable: true,
    filterType: "numberRange" as const,
    width: 100,
  },
  {
    key: "stock",
    title: "Stock",
    type: "number" as const,
    sortable: true,
    filterable: true,
    filterType: "numberRange" as const,
    width: 80,
  },
  {
    key: "rating",
    title: "Rating",
    type: "number" as const,
    sortable: true,
    width: 80,
    render: (row: any) => (
      <div className="flex items-center gap-1">
        <span>{row.rating}</span>
        <span className="text-yellow-500">★</span>
      </div>
    ),
  },
]

export default function SimpleExample() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold mb-2">Simple Product Catalog</h2>
        <p className="text-muted-foreground">A basic example showing essential data grid features with product data.</p>
      </div>

      <DataGrid
        data={productData}
        columns={productColumns}
        pageSize={10}
        allowSelection={true}
        allowExport={true}
        allowColumnResize={true}
        allowColumnReorder={true}
      />

      <div className="text-sm text-muted-foreground space-y-2">
        <h3 className="font-semibold">Features demonstrated:</h3>
        <ul className="list-disc list-inside space-y-1">
          <li>Basic column types (text, number, currency)</li>
          <li>Sorting and filtering</li>
          <li>Multi-select filter for categories</li>
          <li>Number range filters for price and stock</li>
          <li>Custom renderer for rating with star icon</li>
          <li>Row selection and export functionality</li>
          <li>Column resizing and reordering</li>
        </ul>
      </div>
    </div>
  )
}
