import { Injectable } from '@angular/core';

export interface DnaAnalysisResult {
  isMutant: boolean;
  sequences: SequenceMatch[];
  grid: CellState[][];
}

export interface SequenceMatch {
  cells: { row: number; col: number }[];
  direction: 'horizontal' | 'vertical' | 'diagonal-down' | 'diagonal-up';
  letter: string;
}

export type CellState = {
  letter: string;
  highlighted: boolean;
  sequenceIndex: number | null;
};

@Injectable({ providedIn: 'root' })
export class DnaService {

  private readonly SEQUENCE_LENGTH = 4;
  private readonly VALID_LETTERS = /^[ATCG]+$/i;

  validate(dna: string[]): string | null {
    if (!dna || dna.length === 0) return 'La secuencia de ADN no puede estar vacía.';
    const n = dna.length;
    for (let i = 0; i < n; i++) {
      const row = dna[i].toUpperCase();
      if (row.length !== n) return `Fila ${i + 1} debe tener ${n} caracteres (matriz NxN).`;
      if (!this.VALID_LETTERS.test(row)) return `Fila ${i + 1} contiene letras inválidas. Solo A, T, C, G.`;
    }
    return null;
  }

  analyze(dna: string[]): DnaAnalysisResult {
    const matrix = dna.map(row => row.toUpperCase().split(''));
    const n = matrix.length;
    const sequences: SequenceMatch[] = [];

    this.searchHorizontal(matrix, n, sequences);
    this.searchVertical(matrix, n, sequences);
    this.searchDiagonalDown(matrix, n, sequences);
    this.searchDiagonalUp(matrix, n, sequences);

    const grid = this.buildGrid(matrix, n, sequences);

    return {
      isMutant: sequences.length > 1,
      sequences,
      grid,
    };
  }

  isMutant(dna: string[]): boolean {
    return this.analyze(dna).isMutant;
  }

  private searchHorizontal(matrix: string[][], n: number, found: SequenceMatch[]): void {
    for (let r = 0; r < n; r++) {
      for (let c = 0; c <= n - this.SEQUENCE_LENGTH; c++) {
        const letter = matrix[r][c];
        if (matrix[r][c + 1] === letter && matrix[r][c + 2] === letter && matrix[r][c + 3] === letter) {
          found.push({
            letter,
            direction: 'horizontal',
            cells: [{ row: r, col: c }, { row: r, col: c + 1 }, { row: r, col: c + 2 }, { row: r, col: c + 3 }],
          });
          c += this.SEQUENCE_LENGTH - 1; // skip ahead to avoid overlapping sequences
        }
      }
    }
  }

  private searchVertical(matrix: string[][], n: number, found: SequenceMatch[]): void {
    for (let c = 0; c < n; c++) {
      for (let r = 0; r <= n - this.SEQUENCE_LENGTH; r++) {
        const letter = matrix[r][c];
        if (matrix[r + 1][c] === letter && matrix[r + 2][c] === letter && matrix[r + 3][c] === letter) {
          found.push({
            letter,
            direction: 'vertical',
            cells: [{ row: r, col: c }, { row: r + 1, col: c }, { row: r + 2, col: c }, { row: r + 3, col: c }],
          });
          r += this.SEQUENCE_LENGTH - 1;
        }
      }
    }
  }

  private searchDiagonalDown(matrix: string[][], n: number, found: SequenceMatch[]): void {
    for (let r = 0; r <= n - this.SEQUENCE_LENGTH; r++) {
      for (let c = 0; c <= n - this.SEQUENCE_LENGTH; c++) {
        const letter = matrix[r][c];
        if (matrix[r + 1][c + 1] === letter && matrix[r + 2][c + 2] === letter && matrix[r + 3][c + 3] === letter) {
          found.push({
            letter,
            direction: 'diagonal-down',
            cells: [{ row: r, col: c }, { row: r + 1, col: c + 1 }, { row: r + 2, col: c + 2 }, { row: r + 3, col: c + 3 }],
          });
        }
      }
    }
  }

  private searchDiagonalUp(matrix: string[][], n: number, found: SequenceMatch[]): void {
    for (let r = this.SEQUENCE_LENGTH - 1; r < n; r++) {
      for (let c = 0; c <= n - this.SEQUENCE_LENGTH; c++) {
        const letter = matrix[r][c];
        if (matrix[r - 1][c + 1] === letter && matrix[r - 2][c + 2] === letter && matrix[r - 3][c + 3] === letter) {
          found.push({
            letter,
            direction: 'diagonal-up',
            cells: [{ row: r, col: c }, { row: r - 1, col: c + 1 }, { row: r - 2, col: c + 2 }, { row: r - 3, col: c + 3 }],
          });
        }
      }
    }
  }

  private buildGrid(matrix: string[][], n: number, sequences: SequenceMatch[]): CellState[][] {
    const grid: CellState[][] = Array.from({ length: n }, (_, r) =>
      Array.from({ length: n }, (_, c) => ({
        letter: matrix[r][c],
        highlighted: false,
        sequenceIndex: null,
      }))
    );

    sequences.forEach((seq, idx) => {
      seq.cells.forEach(({ row, col }) => {
        grid[row][col].highlighted = true;
        grid[row][col].sequenceIndex = idx;
      });
    });

    return grid;
  }
}
