import { removeByUrl } from '../../lib/storage'
import { supabase } from '../../lib/supabase'
import { isFileField, type Resource, type Row, type Tool } from './types'

const fail = (e: { message: string } | null) => { if (e) throw new Error(e.message) }

export async function listRows(res: Resource): Promise<Row[]> {
  const select = res.pivot ? `*, ${res.pivot.table}(tool_id)` : '*'
  const { data, error } = await supabase
    .from(res.table).select(select)
    .order(res.orderBy, { ascending: res.ascending ?? false })
  fail(error)
  return (data as unknown as Row[]) ?? []
}

export async function listTools(): Promise<Tool[]> {
  const { data, error } = await supabase.from('tools').select('id,name').order('name')
  fail(error)
  return (data as Tool[]) ?? []
}

export async function saveRow(res: Resource, id: number | undefined, values: Row, toolIds: number[], prevRow?: Row) {
  const payload = { ...values, updated_at: new Date().toISOString() }
  let rowId = id
  if (rowId) {
    const { error } = await supabase.from(res.table).update(payload).eq('id', rowId)
    fail(error)
  } else {
    const { data, error } = await supabase.from(res.table).insert(payload).select('id').single()
    fail(error)
    rowId = data!.id as number
  }
  if (res.pivot) {
    const { table, fk } = res.pivot
    fail((await supabase.from(table).delete().eq(fk, rowId)).error)
    if (toolIds.length) {
      fail((await supabase.from(table).insert(toolIds.map((tool_id) => ({ [fk]: rowId, tool_id })))).error)
    }
  }
  if (prevRow) {
    for (const f of res.fields) {
      if (isFileField(f.type) && f.bucket && prevRow[f.key] && prevRow[f.key] !== values[f.key]) {
        await removeByUrl(f.bucket, prevRow[f.key] as string)
      }
    }
  }
}

export async function deleteRow(res: Resource, row: Row) {
  fail((await supabase.from(res.table).delete().eq('id', row.id)).error)
  for (const f of res.fields) {
    if (isFileField(f.type) && f.bucket && row[f.key]) {
      await removeByUrl(f.bucket, row[f.key] as string)
    }
  }
}

export async function setVisible(res: Resource, id: number, visible: boolean) {
  fail((await supabase.from(res.table).update({ visible }).eq('id', id)).error)
}
