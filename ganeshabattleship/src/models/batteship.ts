export interface ShipStatus {
  name: string;
  size: number;
  hits: number;
  sunk: boolean;
  positions?: { row: number; col: number }[];
  horizontal?: boolean;
}

export interface Ship {
  name: string;
  size: number;
  positions?: { row: number; col: number }[];
  hits?: number;
  sunk?: boolean;
  horizontal?: boolean;
}
