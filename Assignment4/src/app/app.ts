import { Component, signal } from '@angular/core';
import { TextAnalyzer } from './text-analyzer/text-analyzer';
import { BmiCalculator } from './bmi-calculator/bmi-calculator';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TextAnalyzer, BmiCalculator],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Assignment4');
}