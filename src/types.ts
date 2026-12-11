export interface IStrapiResponse<T> {
  data: T[]
  meta: IMeta
}

export type Trarity = "common" | "uncommon" | "rare" | "special"

export interface IPeglinOrbs {
  id: number
  documentId: string
  orbsName: string
  description: string
  subCategories: string
  Categories: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  rarity: Trarity
  orbArt: any
}

export interface IMeta {
  pagination: IPagination
}

export interface IPagination {
  page: number
  pageSize: number
  pageCount: number
  total: number
}