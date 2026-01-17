import { Component, EventEmitter, Output } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  @Output() taskAdded = new EventEmitter<void>();

  newTask: TaskItem = {
    title: '',
    description: '',
    isCompleted: false
  };

  constructor(private taskService: TaskService) { }

  onSubmit(): void {
    if (this.newTask.title.trim()) {
      this.taskService.addTask(this.newTask).subscribe(() => {
        this.taskAdded.emit();
        this.newTask = {
          title: '',
          description: '',
          isCompleted: false
        };
      });
    }
  }
}
