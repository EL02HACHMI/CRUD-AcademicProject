import React from "react"
import { Table as ReactTable } from "./Table"
import { Button } from "./Button"
import { Edit, Trash2 } from "lucide-react"

type ActionColumn<T> = {
  key: "actions"
  label: string
  render: (item: T) => React.ReactNode
}

type Column<T> =
  | {
      key: keyof T
      label: string
    }
  | ActionColumn<T>

type GenericTableProps<T> = {
  data: T[] | undefined
  columns: Column<T>[]
  onEdit: (item: T) => void
  onDelete: (id: string) => void
}
export const GenericTable = <T extends { id: string }>({
  data,
  columns,
  onEdit,
  onDelete,
}: GenericTableProps<T>) => {
  if (!data) {
    return <p>Chargement des données...</p>
  }
  return (
    <ReactTable
      data={data}
      columns={columns.map((column) =>
        column.key === "actions"
          ? {
              ...column,
              render: (item: T) => (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(item)}
                  >
                    <Edit />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(item.id)}
                  >
                    <Trash2 />
                  </Button>
                </>
              ),
            }
          : column
      )}
    />
  )
}
