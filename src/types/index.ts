export interface Table {
  id: string
  name: string
  capacity: number
}

export interface Family {
  id: string
  name: string
  size: number
  kidAges: number[]
}

export interface Assignment {
  familyId: string
  tableId: string
}

export interface TableWithFamilies extends Table {
  families: Family[]
  usedSeats: number
}
