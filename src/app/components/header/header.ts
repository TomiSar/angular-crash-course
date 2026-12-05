import { Component, OnInit, signal } from '@angular/core';
import { Button } from '../button/button';

@Component({
  imports: [Button],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements OnInit {
  ngOnInit(): void {}
  protected readonly title = signal('Task Tracker');

  toggleAddTask() {
    // this.uiService.toggleAddTask();
    console.log('ToggleAddTask');
  }
}
