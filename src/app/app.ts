import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Tasks } from './components/tasks/tasks';

@Component({
  imports: [Header, Tasks],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
