
# Vistula Task Manager Extended

## Student Information

Student ID: 73625

## Application

Vistula Task Manager Extended

Version: 1.0.0

## Technologies

- HTML
- CSS
- JavaScript
- Supabase
- PostgreSQL
- Git
- GitHub Pages

## Application Features

- Create tasks
- Edit tasks
- Delete tasks
- Mark tasks completed
- Create categories
- Assign categories to tasks
- Filter tasks by category
- Filter tasks by completion status
- Display statistics

## Database Structure

### Categories

- id: BIGINT PRIMARY KEY
- name: TEXT NOT NULL

### Tasks

- id: BIGINT PRIMARY KEY
- title: TEXT NOT NULL
- description: TEXT
- completed: BOOLEAN
- category_id: BIGINT FOREIGN KEY

## Database Relationship

One category can contain many tasks.

Each task belongs to one category.

The foreign key is:

tasks.category_id REFERENCES categories.id

## REST API Examples

GET categories:

/rest/v1/categories?select=*

POST categories:

/rest/v1/categories

GET tasks with category names:

/rest/v1/tasks?select=*,categories(name)

GET tasks from category 1:

/rest/v1/tasks?category_id=eq.1

GET incomplete tasks:

/rest/v1/tasks?completed=eq.false

PATCH task:

/rest/v1/tasks?id=eq.1

## Deployment

GitHub Pages URL:

https://USERNAME.github.io/vistula-task-manager-extended/

## Pull Requests

Partner repository Pull Request: https://github.com/73491MUDYIWACARLTON/vistula-task-manager-extended.git

My repository Pull Request: https://github.com/vistula-team-project-73625/PRACTICAL-ASSESMENT.git
