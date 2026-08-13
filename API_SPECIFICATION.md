# API Design Plan - Todo Application

## What I Learned About the API

Looking at the React app, I found that tasks need:
- A unique identifier
- A task description (called "todo")
- A completion status (true/false)

## The Endpoints I'm Planning

### 1. Create a New Task
- **Method**: POST
- **Path**: `/api/todos`
- **What goes in the request**:
  ```
  {
    "todo": "the task description",
    "completed": false
  }
  ```
- **What we get back**:
  ```
  {
    "id": "unique-id-here",
    "todo": "the task description",
    "completed": false
  }
  ```

### 2. Get All Tasks
- **Method**: GET
- **Path**: `/api/todos`
- **Returns**: An array of all tasks

### 3. Update a Task
- **Method**: PUT
- **Path**: `/api/todos/{id}`
- **Request body**: Can update `todo` or `completed` or both

### 4. Delete a Task
- **Method**: DELETE
- **Path**: `/api/todos/{id}`
- **Returns**: The deleted task

## How I'll Generate Unique IDs

Looking at the code, tasks are created by using `Date.now()` which gives the current time in milliseconds. 

The problem with just `Date.now()` is that if someone creates two tasks at the exact same millisecond, they'd have the same ID.

Better approach:
```
Date.now() + a random string
```

This way each ID is unique even if tasks are created simultaneously.

## Data Structure

Each task needs:
- `id` - unique identifier (generated on server)
- `todo` - the task text
- `completed` - boolean (true if done, false if not)

