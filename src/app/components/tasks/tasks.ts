import { Component, OnInit } from '@angular/core';
import { Task } from '../../Task';
import { Taskitem } from '../taskitem/taskitem';
import { TaskService } from '../../services/task';

@Component({
  imports: [Taskitem],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks implements OnInit {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}
  ngOnInit(): void {
    this.taskService.getTasks().subscribe((tasks) => {
      this.tasks = tasks;
    });
  }
}
