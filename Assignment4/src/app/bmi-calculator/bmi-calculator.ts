import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bmi-calculator',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bmi-calculator.html',
  styleUrl: './bmi-calculator.css',
})

export class BmiCalculator {
  weight = 0
  feet = 0
  inches = 0

  bmi = 0

  calculate(){
    let totalInches = this.feet*12.0 + this.inches 
    let t = (this.weight*703.0) / (totalInches*totalInches)
    this.bmi = (Math.trunc(t*10))/10.0
  }
}
