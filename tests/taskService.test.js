const service = require('../src/services/taskService');

describe('Task Service Tests', () => {

  beforeEach(() => {
    service._reset();
  });

  // ✅ Create task
  test('should create a task', () => {
    const task = service.create({ title: 'Test Task' });

    expect(task).toHaveProperty('id');
    expect(task.title).toBe('Test Task');
    expect(task.status).toBe('pending');
  });

  // ✅ Get all tasks
  test('should return all tasks', () => {
    service.create({ title: 'Task 1' });
    service.create({ title: 'Task 2' });

    const tasks = service.getAll();

    expect(tasks.length).toBe(2);
  });

  // ✅ Find by ID
  test('should find task by id', () => {
    const task = service.create({ title: 'Find me' });

    const found = service.findById(task.id);

    expect(found.title).toBe('Find me');
  });

  // ✅ Complete task
  test('should mark task as completed', () => {
    const task = service.create({ title: 'Complete me' });

    const updated = service.completeTask(task.id);

    expect(updated.status).toBe('completed');
    expect(updated.completedAt).not.toBeNull();
  });

  // ✅ Delete task
  test('should delete a task', () => {
    const task = service.create({ title: 'Delete me' });

    const result = service.remove(task.id);

    expect(result).toBe(true);
    expect(service.getAll().length).toBe(0);
  });

  // ⭐ Edge case
  test('should return undefined for invalid task id', () => {
    const result = service.findById('invalid-id');

    expect(result).toBeUndefined();
  });

});