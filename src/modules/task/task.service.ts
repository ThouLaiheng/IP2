import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { TaskService } from './task.service';
import { Task } from './task.entity';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get(':id')
  getTask(@Param('id') id: string) {
    return this.taskService.getTask(Number(id)); // Convert id to number
  }

  @Post()
  createTask(@Body() body: Partial<Task>) {
    return this.taskService.createTask(body);
  }

  @Put(':id')
  updateTask(@Param('id') id: string, @Body() body: Partial<Task>) {
    return this.taskService.updateTask(Number(id), body); // Convert id to number
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string) {
    return this.taskService.deleteTask(Number(id)); // Convert id to number
  }

  // Existing methods...
}