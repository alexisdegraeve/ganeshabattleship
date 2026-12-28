import { Component, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { GridComponent } from "../grid/grid";
import { Cell, GameService } from '../services/game';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Ship, ShipStatus } from '../models/batteship';

@Component({
  selector: 'app-game',
  imports: [GridComponent, CommonModule],
  templateUrl: './game.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './game.scss',
})
export class GameComponent implements OnDestroy {

  playerGrid: Cell[][] = [];
  computerGrid: Cell[][] = [];
  playerHits: boolean[][] = [];
  computerHits: boolean[][] = [];
  computerHitsQueue: { row: number, col: number }[] = [];
  playerShips: ShipStatus[] = [];
  computerShips: ShipStatus[] = [];
  playerWon = false;

  playerTurn = true;
  gameOver = false;
  message = '';
  private destroyed = false;
  private computerTurnTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private gameService: GameService, private router: Router) { }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.computerTurnTimer) clearTimeout(this.computerTurnTimer);
  }

  ngOnInit(): void {
    const state = history.state;

    if (!state?.playerGrid || !state?.playerShips) {
      this.router.navigate(['/ship-placement']);
      return;
    }

    this.playerGrid = state.playerGrid;
    this.playerShips = state.playerShips.map((ship: Ship) => ({
      ...ship,
      hits: 0,
      sunk: false
    }));

    const computerSetup = this.gameService.generateComputerGrid();
    this.computerGrid = computerSetup.grid;
    this.computerShips = computerSetup.ships.map(ship => ({
      name: ship.name,
      size: ship.size,
      hits: 0,
      sunk: false,
      positions: ship.positions,
      horizontal: ship.horizontal
    }));

    this.playerHits = this.playerGrid.map(row => row.map(() => false));
    this.computerHits = this.computerGrid.map(row => row.map(() => false));
    this.message = 'Your turn — fire on the enemy grid!';
  }

  onCellClick(row: number, col: number) {
    if (this.gameOver || !this.playerTurn) return;
    if (this.computerHits[row][col]) return;

    this.computerHits[row][col] = true;
    const coord = `${row + 1}, ${col + 1}`;

    if (this.computerGrid[row][col] === 1) {
      this.computerGrid[row][col] = 2;
      const ship = this.gameService.findShipByPosition(this.computerShips, row, col);
      if (ship) {
        ship.hits++;
        if (ship.hits >= ship.size) {
          ship.sunk = true;
          this.message = `Hit at (${coord}) — You sank the enemy ${ship.name}!`;
        } else {
          this.message = `Hit at (${coord})!`;
        }
      } else {
        this.message = `Hit at (${coord})!`;
      }
    } else {
      this.message = `Miss at (${coord}).`;
    }

    if (this.checkWin(this.computerGrid)) {
      this.playerWon = true;
      this.gameOver = true;
      return;
    }

    this.playerTurn = false;
    this.computerTurnTimer = setTimeout(() => this.computerTurn(), 450);
  }

  computerTurn() {
    if (this.gameOver || this.destroyed) return;

    let row = -1;
    let col = -1;

    // Pick next valid target from queue (skip already-hit cells)
    while (this.computerHitsQueue.length > 0) {
      const next = this.computerHitsQueue.shift()!;
      if (!this.playerHits[next.row][next.col]) {
        row = next.row;
        col = next.col;
        break;
      }
    }

    // Fallback random shot
    if (row === -1) {
      const candidates: { row: number; col: number }[] = [];
      for (let r = 0; r < this.playerGrid.length; r++) {
        for (let c = 0; c < this.playerGrid[r].length; c++) {
          if (!this.playerHits[r][c]) candidates.push({ row: r, col: c });
        }
      }
      if (candidates.length === 0) return;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      row = pick.row;
      col = pick.col;
    }

    this.playerHits[row][col] = true;
    const coord = `${row + 1}, ${col + 1}`;

    if (this.playerGrid[row][col] === 1) {
      this.playerGrid[row][col] = 2;
      const ship = this.gameService.findShipByPosition(this.playerShips, row, col);

      if (ship) {
        ship.hits++;
        if (ship.hits >= ship.size) {
          ship.sunk = true;
          this.computerHitsQueue = []; // reset hunt when a ship is sunk
          this.message = `Computer hits (${coord}) and sinks your ${ship.name}!`;
        } else {
          this.message = `Computer hits at (${coord})!`;
          this.enqueueAdjacent(row, col);
        }
      } else {
        this.message = `Computer hits at (${coord})!`;
        this.enqueueAdjacent(row, col);
      }
    } else {
      this.message = `Computer misses at (${coord}).`;
    }

    // trigger change detection-friendly updates
    this.playerGrid = this.playerGrid.map(r => [...r]);
    this.playerHits = this.playerHits.map(r => [...r]);

    if (this.checkWin(this.playerGrid)) {
      this.playerWon = false;
      this.gameOver = true;
      return;
    }

    this.playerTurn = true;
  }

  private enqueueAdjacent(row: number, col: number) {
    const directions = [
      { row: row - 1, col },
      { row: row + 1, col },
      { row, col: col - 1 },
      { row, col: col + 1 }
    ];

    for (const d of directions) {
      if (
        d.row >= 0 && d.row < this.playerGrid.length &&
        d.col >= 0 && d.col < this.playerGrid[0].length &&
        !this.playerHits[d.row][d.col] &&
        !this.computerHitsQueue.some(q => q.row === d.row && q.col === d.col)
      ) {
        this.computerHitsQueue.push(d);
      }
    }
  }

  checkWin(grid: Cell[][]): boolean {
    return !grid.some(row => row.some(cell => cell === 1));
  }

  restartGame() {
    this.router.navigate(['/ship-placement']);
  }

  quitGame() {
    this.router.navigate(['/welcome']);
  }
}
