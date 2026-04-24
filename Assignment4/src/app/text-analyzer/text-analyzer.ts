import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-analyzer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './text-analyzer.html',
  styleUrl: './text-analyzer.css',
})

export class TextAnalyzer {
  vowels = 0;
  consonants = 0;
  text = ""

  countText(){

    let vCount = 0;
    let cCount = 0;
    for(let i = 0; i < this.text.length; i++){

        if (this.text[i].match(/[aeiou]/gi)){
            vCount++;
        }
        else if( this.text[i].match(/[a-z]/i) ){
            cCount++;
        }
    }

    this.vowels = vCount
    this.consonants = cCount
  }

}
