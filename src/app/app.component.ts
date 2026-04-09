import { Component } from '@angular/core';
import { DnaDetectorComponent } from './components/dna-detector/dna-detector.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DnaDetectorComponent],
  template: '<app-dna-detector></app-dna-detector>',
  styleUrl: './app.component.scss'
})
export class AppComponent {}
