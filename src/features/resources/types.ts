export type FieldType = 'text' | 'textarea' | 'url' | 'date' | 'select' | 'image' | 'pdf' | 'svg'

export const isFileField = (type: FieldType) => type === 'image' || type === 'pdf' || type === 'svg'

export interface Field {
  key: string
  label: string
  type: FieldType
  options?: string[]
  bucket?: string
  required?: boolean
  list?: boolean // se muestra en la tabla
}

export interface Resource {
  table: string
  title: string
  singular: string
  fields: Field[]
  orderBy: string
  ascending?: boolean
  pivot?: { table: string; fk: string } // relación muchos-a-muchos con tools
}

export interface Tool { id: number; name: string }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Row = Record<string, any>
