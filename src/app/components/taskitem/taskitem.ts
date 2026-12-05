import { Component, Input, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { Task } from '../../Task';

@Component({
  imports: [FontAwesomeModule],
  selector: 'app-taskitem',
  styleUrl: './taskitem.css',
  templateUrl: './taskitem.html',
})
export class Taskitem implements OnInit {
  ngOnInit(): void {}
  faTimes = faTimes;
  @Input() task!: Task;
}
