export type Category = 'badminton' | 'kitchenware' | 'food' | 'anime'

export interface Place {
  id: string
  name: string
  category: Category
  lng: number
  lat: number
}
