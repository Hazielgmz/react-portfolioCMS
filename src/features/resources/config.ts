import { DIPLOMAS_BUCKET, ICONS_BUCKET, PROJECTS_BUCKET } from '../../lib/storage'
import type { Resource } from './types'

export const resources: Resource[] = [
  {
    table: 'projects', title: 'Proyectos', singular: 'proyecto', orderBy: 'created_at',
    pivot: { table: 'project_tool', fk: 'project_id' },
    fields: [
      { key: 'title', label: 'Título', type: 'text', required: true, list: true },
      { key: 'description', label: 'Descripción', type: 'textarea', required: true },
      { key: 'codeLink', label: 'Link del código', type: 'url' },
      { key: 'PreviewLink', label: 'Link de preview', type: 'url' },
      { key: 'image', label: 'Imagen', type: 'image', bucket: PROJECTS_BUCKET },
    ],
  },
  {
    table: 'certificates', title: 'Certificados', singular: 'certificado', orderBy: 'date',
    pivot: { table: 'certificate_tool', fk: 'certificate_id' },
    fields: [
      { key: 'title', label: 'Título', type: 'text', required: true, list: true },
      { key: 'issuer', label: 'Emisor', type: 'text', required: true, list: true },
      { key: 'type', label: 'Tipo', type: 'select', options: ['Certificación', 'Diploma'] },
      { key: 'date', label: 'Fecha', type: 'date', list: true },
      { key: 'certificate_url', label: 'Certificado (PDF)', type: 'pdf', bucket: DIPLOMAS_BUCKET },
    ],
  },
  {
    table: 'tools', title: 'Herramientas', singular: 'herramienta', orderBy: 'name', ascending: true,
    fields: [
      { key: 'name', label: 'Nombre', type: 'text', required: true, list: true },
      { key: 'type', label: 'Tipo', type: 'select', options: ['Frontend', 'Backend', 'Database', 'Frameworks'], list: true },
      { key: 'icon', label: 'Icono (SVG)', type: 'svg', bucket: ICONS_BUCKET },
    ],
  },
  {
    table: 'careers', title: 'Experiencia', singular: 'experiencia', orderBy: 'created_at',
    fields: [
      { key: 'position', label: 'Puesto', type: 'text', required: true, list: true },
      { key: 'company', label: 'Empresa', type: 'text', required: true, list: true },
      { key: 'period', label: 'Periodo', type: 'text', required: true, list: true },
      { key: 'description', label: 'Descripción', type: 'textarea', required: true },
      { key: 'contact', label: 'Contacto', type: 'text' },
    ],
  },
]
