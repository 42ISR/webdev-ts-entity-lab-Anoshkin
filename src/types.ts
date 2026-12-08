export interface Root {
  data: Daum[]
  meta: Meta
}

export interface Daum {
  id: number
  documentId: string
  orbsName: string
  description: string
  subCategories: string
  Categories: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  rarity: string
  orbArt: any
}

export interface Meta {
  pagination: Pagination
}

export interface Pagination {
  page: number
  pageSize: number
  pageCount: number
  total: number
}