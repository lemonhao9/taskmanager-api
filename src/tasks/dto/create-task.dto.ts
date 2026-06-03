export class CreateTaskDto {
  title: string | undefined;
  status?: 'todo' | 'in-progress' | 'done';
  dueDate?: string;
}
