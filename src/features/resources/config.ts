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
      { key: 'image', label: 'URL de imagen', type: 'url' },
    ],
  },
  {
    table: 'certificates', title: 'Certificados', singular: 'certificado', orderBy: 'date',
    pivot: { table: 'certificate_tool', fk: 'certificate_id' },
    fields: [
      { key: 'title', label: 'Título', type: 'text', required: true, list: true },
      { key: 'issuer', label: 'Emisor', type: 'text', required: true, list: true },
      { key: 'type', label: 'Tipo', type: 'text' },
      { key: 'date', label: 'Fecha', type: 'date', list: true },
      { key: 'certificate_url', label: 'URL del certificado', type: 'url' },
    ],
  },
  {
    table: 'tools', title: 'Herramientas', singular: 'herramienta', orderBy: 'name', ascending: true,
    fields: [
      { key: 'name', label: 'Nombre', type: 'text', required: true, list: true },
      { key: 'type', label: 'Tipo (frontend, backend, database…)', type: 'text', list: true },
      { key: 'icon', label: 'URL del icono', type: 'url' },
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
