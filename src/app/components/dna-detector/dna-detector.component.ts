import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DnaService, DnaAnalysisResult } from '../../services/dna.service';

@Component({
  selector: 'app-dna-detector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dna-detector.component.html',
  styleUrls: ['./dna-detector.component.scss'],
})
export class DnaDetectorComponent {
  dnaInput = 'ATGCGA\nCAGTGC\nTTATGT\nAGAAGG\nCCCCTA\nTCACTG';
  errorMessage = signal<string | null>(null);
  result = signal<DnaAnalysisResult | null>(null);
  isAnalyzing = signal(false);

  readonly SEQUENCE_COLORS = [
    '#f59e0b', '#10b981', '#3b82f6', '#ec4899',
    '#8b5cf6', '#ef4444', '#06b6d4', '#84cc16',
  ];

  constructor(private dnaService: DnaService) {}

  get parsedDna(): string[] {
    return this.dnaInput
      .split('\n')
      .map(r => r.trim().replace(/\s/g, '').toUpperCase())
      .filter(r => r.length > 0);
  }

  analyze(): void {
    this.errorMessage.set(null);
    this.result.set(null);

    const dna = this.parsedDna;
    const validationError = this.dnaService.validate(dna);
    if (validationError) {
      this.errorMessage.set(validationError);
      return;
    }

    this.isAnalyzing.set(true);
    setTimeout(() => {
      const res = this.dnaService.analyze(dna);
      this.result.set(res);
      this.isAnalyzing.set(false);
    }, 600);
  }

  loadExample(type: 'mutant' | 'human'): void {
    this.result.set(null);
    this.errorMessage.set(null);
    if (type === 'mutant') {
      this.dnaInput = 'ATGCGA\nCAGTGC\nTTATGT\nAGAAGG\nCCCCTA\nTCACTG';
    } else {
      this.dnaInput = 'ATGCGA\nCAGTGC\nTTATTT\nAGACGG\nGCGTCA\nTCACTG';
    }
  }

  getCellColor(seqIndex: number | null): string {
    if (seqIndex === null) return 'transparent';
    return this.SEQUENCE_COLORS[seqIndex % this.SEQUENCE_COLORS.length];
  }

  getDirectionIcon(direction: string): string {
    const map: Record<string, string> = {
      'horizontal': '→',
      'vertical': '↓',
      'diagonal-down': '↘',
      'diagonal-up': '↗',
    };
    return map[direction] ?? '';
  }
}
