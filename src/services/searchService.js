// =====================================================
// searchService.js - API Mock de Búsqueda
// EcoManagerPro - Simula GET /api/search
// =====================================================
import { SEARCH_DATASET } from './searchData'

/**
 * Normaliza texto: minúsculas, sin acentos, sin espacios extra
 */
function normalize(text) {
  if (!text) return ''
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

/**
 * Calcula score de relevancia para un ítem dado un query
 * - Coincidencia en title     → +3 puntos
 * - Coincidencia en description → +2 puntos
 * - Coincidencia en tags      → +2 puntos
 * - Coincidencia en zone      → +1 punto
 * - Coincidencia en category  → +1 punto
 */
function calculateScore(item, queryTerms) {
  if (!queryTerms.length) return 1  // Sin query, todos tienen score base

  let score = 0
  const titleNorm    = normalize(item.title)
  const descNorm     = normalize(item.description)
  const tagsNorm     = item.tags.map(normalize).join(' ')
  const zoneNorm     = normalize(item.zone)
  const categoryNorm = normalize(item.category)

  for (const term of queryTerms) {
    if (titleNorm.includes(term))    score += 3
    if (descNorm.includes(term))     score += 2
    if (tagsNorm.includes(term))     score += 2
    if (zoneNorm.includes(term))     score += 1
    if (categoryNorm.includes(term)) score += 1
  }

  return score
}

/**
 * Función principal de búsqueda — simula GET /api/search
 *
 * Parámetros:
 * @param {string}   q        - Palabras clave
 * @param {string}   type     - 'empresa' | 'sensor' | 'reporte' | 'contaminante' | ''
 * @param {string}   category - Categoría exacta (opcional)
 * @param {string}   status   - 'BUENO'|'MODERADO'|'ALTO'|'CRITICO' (opcional)
 * @param {string}   zone     - Zona/colonia (opcional)
 * @param {string}   tags     - Comma-separated tags (opcional)
 * @param {string}   dateFrom - Fecha desde YYYY-MM-DD (opcional)
 * @param {string}   dateTo   - Fecha hasta YYYY-MM-DD (opcional)
 * @param {string}   sort     - 'relevance'|'newest'|'oldest'|'status_asc'|'status_desc'
 * @param {number}   page     - Página actual (default 1)
 * @param {number}   limit    - Resultados por página (default 10)
 *
 * @returns {object} { query, filters, total, page, limit, totalPages, items, took }
 */
export function searchAPI({
  q        = '',
  type     = '',
  category = '',
  status   = '',
  zone     = '',
  tags     = '',
  dateFrom = '',
  dateTo   = '',
  sort     = 'relevance',
  page     = 1,
  limit    = 10,
} = {}) {

  const startTime = performance.now()

  // ── 1. NORMALIZAR QUERY ──────────────────────────
  const queryNorm  = normalize(q)
  const queryTerms = queryNorm.split(/\s+/).filter(Boolean)

  // ── 2. FILTRAR ───────────────────────────────────
  let results = SEARCH_DATASET.filter(item => {

    // Filtro por type
    if (type && item.type !== type) return false

    // Filtro por category
    if (category && normalize(item.category) !== normalize(category)) return false

    // Filtro por status
    if (status && item.status !== status) return false

    // Filtro por zone (coincidencia parcial)
    if (zone && !normalize(item.zone).includes(normalize(zone))) return false

    // Filtro por tags (debe coincidir al menos uno)
    if (tags) {
      const filterTags = tags.split(',').map(normalize)
      const itemTags   = item.tags.map(normalize)
      const hasTag     = filterTags.some(ft => itemTags.some(it => it.includes(ft)))
      if (!hasTag) return false
    }

    // Filtro por fecha desde
    if (dateFrom && item.date < dateFrom) return false

    // Filtro por fecha hasta
    if (dateTo && item.date > dateTo) return false

    // Filtro por query (búsqueda de texto)
    if (queryTerms.length > 0) {
      const score = calculateScore(item, queryTerms)
      return score > 0
    }

    return true
  })

  // ── 3. CALCULAR SCORES Y HACER SNIPPETS ─────────
  results = results.map(item => {
    const score = calculateScore(item, queryTerms)

    // Generar snippet: resaltar términos en descripción
    let snippet = item.description.substring(0, 160)
    if (snippet.length === 160) snippet += '...'

    return { ...item, score, snippet }
  })

  // ── 4. ORDENAR ───────────────────────────────────
  const statusOrder = { CRITICO: 4, ALTO: 3, MODERADO: 2, BUENO: 1 }

  results.sort((a, b) => {
    switch (sort) {
      case 'relevance':
        return b.score - a.score
      case 'newest':
        return new Date(b.date) - new Date(a.date)
      case 'oldest':
        return new Date(a.date) - new Date(b.date)
      case 'status_desc':
        return (statusOrder[b.status] || 0) - (statusOrder[a.status] || 0)
      case 'status_asc':
        return (statusOrder[a.status] || 0) - (statusOrder[b.status] || 0)
      default:
        return b.score - a.score
    }
  })

  // ── 5. PAGINACIÓN ────────────────────────────────
  const total      = results.length
  const totalPages = Math.ceil(total / limit)
  const start      = (page - 1) * limit
  const items      = results.slice(start, start + limit)

  const took = Math.round(performance.now() - startTime)

  // ── 6. RESPUESTA (contrato de API) ───────────────
  return {
    query: q || null,
    filters: { type, category, status, zone, tags, dateFrom, dateTo, sort },
    total,
    page: Number(page),
    limit: Number(limit),
    totalPages,
    items,
    took,  // milisegundos
  }
}

/**
 * Obtener todas las categorías únicas del dataset (para el filtro)
 */
export function getCategories() {
  const cats = [...new Set(SEARCH_DATASET.map(i => i.category))]
  return cats.sort()
}

/**
 * Obtener todas las zonas únicas del dataset (para el filtro)
 */
export function getZones() {
  const zones = [...new Set(SEARCH_DATASET.map(i => i.zone))]
  return zones.sort()
}

/**
 * Obtener todos los tags únicos del dataset
 */
export function getAllTags() {
  const tags = [...new Set(SEARCH_DATASET.flatMap(i => i.tags))]
  return tags.sort()
}