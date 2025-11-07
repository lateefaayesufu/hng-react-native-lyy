import { query, mutation } from "convex/server";
import { v } from "convex/values";

/**
 * Query to list all todos, ordered by creation date (newest first)
 */
export const list = query({
  args: {},
  handler: async ({ db }) => {
    return await db.query("todos").order("desc").collect();
  },
});

/**
 * Mutation to add a new todo
 */
export const add = mutation({
  args: { title: v.string() },
  handler: async ({ db }, { title }) => {
    return await db.insert("todos", {
      title,
      completed: false,
      createdAt: Date.now(),
    });
  },
});

/**
 * Mutation to toggle todo completion status
 */
export const toggle = mutation({
  args: { id: v.id("todos"), completed: v.boolean() },
  handler: async ({ db }, { id, completed }) => {
    await db.patch(id, { completed });
  },
});

/**
 * Mutation to remove a todo by id
 */
export const remove = mutation({
  args: { id: v.id("todos") },
  handler: async ({ db }, { id }) => {
    await db.delete(id);
  },
});

/**
 * Mutation to clear all completed todos
 */
export const clearCompleted = mutation({
  args: {},
  handler: async ({ db }) => {
    const completed = await db
      .query("todos")
      .filter((q) => q.eq(q.field("completed"), true))
      .collect();
    for (const todo of completed) {
      await db.delete(todo._id);
    }
  },
});

