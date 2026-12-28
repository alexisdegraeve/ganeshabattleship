import { TestBed } from '@angular/core/testing';
import { GameService } from './game';

describe('GameService', () => {
  let service: GameService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create a 10x10 empty grid', () => {
    const grid = service.createEmptyGrid();
    expect(grid.length).toBe(10);
    expect(grid.every(row => row.length === 10)).toBe(true);
    expect(grid.every(row => row.every(cell => cell === 0))).toBe(true);
  });

  it('should place all 5 computer ships without overlap', () => {
    const { grid, ships } = service.generateComputerGrid();
    expect(ships.length).toBe(5);
    const shipCells = grid.flat().filter(cell => cell === 1).length;
    expect(shipCells).toBe(17);
  });
});
