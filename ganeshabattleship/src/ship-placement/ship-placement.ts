import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { Ship } from '../models/batteship';

type Cell = 0 | 1;

@Component({
  selector: 'app-ship-placement',
  imports: [CommonModule],
  templateUrl: './ship-placement.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ship-placement.scss',
})
export class ShipPlacementComponent {
  gridSize = 10;

  grid: Cell[][] = Array.from({ length: this.gridSize }, () => Array(this.gridSize).fill(0));

  ships: Ship[] = [
    { name: 'Aircraft Carrier', size: 5 },
    { name: 'Battleship', size: 4 },
    { name: 'Cruiser', size: 3 },
    { name: 'Submarine', size: 3 },
    { name: 'Destroyer', size: 2 }
  ];

  currentShipIndex = 0;
  horizontal = true;
  message = '';

  constructor(private router: Router) {}

  get currentShip(): Ship | undefined {
    return this.ships[this.currentShipIndex];
  }

  get allPlaced(): boolean {
    return this.currentShipIndex >= this.ships.length;
  }

  toggleOrientation() {
    this.horizontal = !this.horizontal;
  }

  onCellClick(row: number, col: number) {
    if (this.allPlaced) {
      this.message = 'All ships are placed. Click Ready to start.';
      return;
    }

    const ship = this.ships[this.currentShipIndex];
    if (!this.canPlaceShip(row, col, ship.size, this.horizontal)) {
      this.message = 'Invalid placement. Ships cannot overlap or go off the grid.';
      return;
    }

    ship.positions = [];
    for (let k = 0; k < ship.size; k++) {
      if (this.horizontal) {
        this.grid[row][col + k] = 1;
        ship.positions.push({ row, col: col + k });
      } else {
        this.grid[row + k][col] = 1;
        ship.positions.push({ row: row + k, col });
      }
    }
    ship.horizontal = this.horizontal;

    this.currentShipIndex++;
    this.message = this.allPlaced ? 'All ships placed! You are ready for battle.' : '';
  }

  canPlaceShip(row: number, col: number, size: number, horizontal: boolean): boolean {
    if (horizontal) {
      if (col + size > this.gridSize) return false;
      for (let i = 0; i < size; i++) {
        if (this.grid[row][col + i] !== 0) return false;
      }
    } else {
      if (row + size > this.gridSize) return false;
      for (let i = 0; i < size; i++) {
        if (this.grid[row + i][col] !== 0) return false;
      }
    }
    return true;
  }

  startGame() {
    if (!this.allPlaced) {
      this.message = 'Place all ships first!';
      return;
    }
    this.router.navigate(['/game'], {
      state: { playerGrid: this.grid, playerShips: this.ships }
    });
  }

  resetGrid() {
    this.grid = Array.from({ length: this.gridSize }, () => Array(this.gridSize).fill(0));
    this.currentShipIndex = 0;
    this.message = '';
    this.ships = this.ships.map(ship => ({ ...ship, positions: [], horizontal: true }));
  }

  findShipByPosition(row: number, col: number): Ship | undefined {
    return this.ships.find(ship => ship.positions?.some(p => p.row === row && p.col === col));
  }

  isShipStart(row: number, col: number): boolean {
    const ship = this.findShipByPosition(row, col);
    if (!ship?.positions?.length) return false;
    return ship.positions[0].row === row && ship.positions[0].col === col;
  }

  isShipMiddle(row: number, col: number): boolean {
    const ship = this.findShipByPosition(row, col);
    if (!ship?.positions || ship.positions.length < 3) return false;
    return ship.positions.some((p, index) => index > 0 && index < ship.positions!.length - 1 && p.row === row && p.col === col);
  }

  isShipEnd(row: number, col: number): boolean {
    const ship = this.findShipByPosition(row, col);
    if (!ship?.positions?.length) return false;
    const last = ship.positions[ship.positions.length - 1];
    return last.row === row && last.col === col;
  }

  isShipHorizontal(row: number, col: number): boolean {
    const ship = this.findShipByPosition(row, col);
    if (!ship?.positions || ship.positions.length < 2) return false;
    return ship.positions[0].row === ship.positions[1].row;
  }

  isShipVertical(row: number, col: number): boolean {
    const ship = this.findShipByPosition(row, col);
    if (!ship?.positions || ship.positions.length < 2) return false;
    return ship.positions[0].col === ship.positions[1].col;
  }

  getShipSizeAt(row: number, col: number): number {
    const ship = this.findShipByPosition(row, col);
    return ship ? ship.size : 1;
  }
}
