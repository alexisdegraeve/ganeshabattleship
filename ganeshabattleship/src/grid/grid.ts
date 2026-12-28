import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { Cell, GameService } from '../services/game';
import { CommonModule } from '@angular/common';
import { ShipStatus } from '../models/batteship';

@Component({
  selector: 'app-grid',
  imports: [CommonModule],
  templateUrl: './grid.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './grid.scss',
})
export class GridComponent {
  @Input() grid: Cell[][] = [];
  @Input() hits: boolean[][] = [];
  @Output() cellClicked = new EventEmitter<{ row: number, col: number }>();
  @Input() clickable = false;
  @Input() ships: ShipStatus[] = [];
  @Input() revealShips = false;

    constructor(private gameService: GameService) { }

  handleClick(row: number, col: number) {
    if (!this.clickable) return;
    if (this.hits[row]?.[col]) return;
    this.cellClicked.emit({ row, col });
  }

  private getShip(row: number, col: number) {
    return this.gameService.findShipByPosition(this.ships, row, col);
  }

  isShipStart(row: number, col: number) {
    const ship = this.getShip(row, col);
    if (!ship?.positions?.length) return false;
    return ship.positions[0].row === row && ship.positions[0].col === col;
  }

  isShipEnd(row: number, col: number) {
    const ship = this.getShip(row, col);
    if (!ship?.positions?.length) return false;
    const last = ship.positions[ship.positions.length - 1];
    return last.row === row && last.col === col;
  }

  isShipMiddle(row: number, col: number) {
    const ship = this.getShip(row, col);
    if (!ship?.positions || ship.positions.length < 3) return false;
    return ship.positions.some(
      (p, i) => i > 0 && i < ship.positions!.length - 1 && p.row === row && p.col === col
    );
  }

  isShipHorizontal(row: number, col: number) {
    const ship = this.getShip(row, col);
    if (!ship?.positions || ship.positions.length < 2) return false;
    return ship.positions[0].row === ship.positions[1].row;
  }

  isShipVertical(row: number, col: number) {
    const ship = this.getShip(row, col);
    if (!ship?.positions || ship.positions.length < 2) return false;
    return ship.positions[0].col === ship.positions[1].col;
  }

  getShipSizeAt(row: number, col: number): number {
    const ship = this.getShip(row, col);
    return ship?.positions?.length || ship?.size || 1;
  }

  isShipSunkAt(row: number, col: number): boolean {
    const ship = this.getShip(row, col);
    return !!ship?.sunk;
  }


}
