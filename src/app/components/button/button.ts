import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  styleUrl: './button.css',
  templateUrl: './button.html',
})
export class Button implements OnInit {
  @Input() text!: string;
  @Input() color!: string;
  @Output() btnClick = new EventEmitter();

  ngOnInit(): void {}
  onClick(): void {
    // console.log('Button clicked');
    this.btnClick.emit();
  }
}
