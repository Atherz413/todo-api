import { Request, Response } from 'express';

interface Todo {
  id: number;
  title: string;
  done: boolean;
}

// In-memory store
let todos: Todo[] = [];
let nextId = 1;

// GET /todos
export const getAllTodos = (req: Request, res: Response): void => {
  res.status(200).json({ data: todos });
};

// POST /todos
export const createTodo = (req: Request, res: Response): void => {
  const { title } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    res.status(400).json({ error: 'title is required' });
    return;
  }

  const newTodo: Todo = {
    id: nextId++,
    title: title.trim(),
    done: false,
  };

  todos.push(newTodo);
  res.status(201).json({ data: newTodo });
};

// PATCH /todos/:id
export const updateTodo = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id as string);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }

  if (req.body.title !== undefined) {
    todo.title = req.body.title;
  }
  if (req.body.done !== undefined) {
    todo.done = req.body.done;
  }

  res.status(200).json({ data: todo });
};

// DELETE /todos/:id
export const deleteTodo = (req: Request, res: Response): void => {
  const id = parseInt(req.params.id as string);
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    res.status(404).json({ error: 'Todo not found' });
    return;
  }

  todos.splice(index, 1);
  res.status(204).send();
};