/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
  ) {}

  async create(taskData: CreateTaskDto) {
    const task = this.taskRepo.create({
      name: taskData.name,
      description: taskData.description,
      completedAt: taskData.completedAt ? new Date(taskData.completedAt) : null,
    });
    return this.taskRepo.save(task);
  }

  async findAll() {
    return this.taskRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number) {
    return this.taskRepo.findOne({
      where: { id },
    });
  }

  async update(id: number, taskData: Partial<CreateTaskDto>) {
    const updateData: any = {};

    if (taskData.name !== undefined) {
      updateData.name = taskData.name;
    }

    if (taskData.description !== undefined) {
      updateData.description = taskData.description;
    }

    if (taskData.completedAt !== undefined) {
      updateData.completedAt = taskData.completedAt
        ? new Date(taskData.completedAt)
        : null;
    }

    await this.taskRepo.update(id, updateData);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.taskRepo.delete(id);
    return { success: true, message: 'Task deleted successfully' };
  }
}
