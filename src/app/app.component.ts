import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import confetti from 'canvas-confetti';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  questions = [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Machine Learning",
        "Home Tool Markup Language",
        "Hyper Transfer Machine Language"
      ],
      answer: 0
    },
    {
      question: "Which language styles web pages?",
      options: ["HTML", "CSS", "Python", "Java"],
      answer: 1
    },
    {
      question: "Which language makes websites interactive?",
      options: ["C++", "JavaScript", "SQL", "Python"],
      answer: 1
    }
  ];

  currentQuestion = 0;
  selectedOption: number | null = null;
  score = 0;
  timer = 15;
  showResult = false;
  interval:any;

 constructor(private cd: ChangeDetectorRef){
  this.startTimer();
}

  selectOption(i:number){
    this.selectedOption = i;
  }

  nextQuestion(){

  if(this.selectedOption === this.questions[this.currentQuestion].answer){
    this.score++;
  }

  this.selectedOption = null;
  this.currentQuestion++;

  this.timer = 15;   // reset timer

  if(this.currentQuestion >= this.questions.length){
    this.finishQuiz();
  }

}

 startTimer(){

  this.interval = setInterval(()=>{

    this.timer--;

    this.cd.detectChanges();   // 👈 forces Angular to update UI

    if(this.timer === 0){
      this.nextQuestion();
      this.timer = 15;
    }

  },1000)

}

  finishQuiz(){
    clearInterval(this.interval);
    this.showResult = true;

    if(this.score / this.questions.length >= 0.7){
      confetti();
    }
  }

  restartQuiz(){
    location.reload();
  }

  getProgress(){
    return (this.currentQuestion / this.questions.length) * 100;
  }

}