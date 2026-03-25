#!/usr/bin/env node

const { Command } = require('commander');
const fs = require('fs');
const path = require('path');
const program = new Command();

// Default data file path
const DATA_DIR = path.join(process.env.HOME || require('os').homedir(), '.task-manager');
const DATA_FILE = path.join(DATA_DIR, 'tasks.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Load tasks from file
let tasks = [];
if (fs.existsSync(DATA_FILE)) {
    try {
        tasks = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    } catch (error) {
        console.error('Error reading tasks file. Starting with empty task list.');
        tasks = [];
    }
}

// Save tasks to file
function saveTasks() {
    fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

program
    .name('task-manager')
    .description('A simple command-line task manager')
    .version('1.0.0');

// Add task
program
    .command('add <description>')
    .description('Add a new task')
    .action((description) => {
        const task = {
            id: Date.now().toString(),
            description: description,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };
        tasks.push(task);
        saveTasks();
        console.log(`✅ Task added: ${description} (ID: ${task.id})`);
    });

// List tasks
program
    .command('list')
    .description('List all tasks')
    .option('-c, --completed', 'Show only completed tasks')
    .option('-p, --pending', 'Show only pending tasks')
    .action((options) => {
        let filteredTasks = tasks;
        
        if (options.completed) {
            filteredTasks = tasks.filter(task => task.completed);
        } else if (options.pending) {
            filteredTasks = tasks.filter(task => !task.completed);
        }
        
        if (filteredTasks.length === 0) {
            console.log('No tasks found.');
            return;
        }
        
        console.log('\\n📋 Your Tasks:\\n');
        filteredTasks.forEach(task => {
            const status = task.completed ? '✅' : '⏳';
            const date = new Date(task.createdAt).toLocaleDateString();
            console.log(`${status} [${task.id}] ${task.description}`);
            console.log(`   Created: ${date}`);
            if (task.completed) {
                console.log(`   Completed: ${new Date(task.completedAt).toLocaleDateString()}`);
            }
            console.log('');
        });
    });

// Complete task
program
    .command('complete <id>')
    .description('Mark a task as completed')
    .action((id) => {
        const task = tasks.find(t => t.id === id);
        if (!task) {
            console.error(`❌ Task with ID ${id} not found.`);
            return;
        }
        
        task.completed = true;
        task.completedAt = new Date().toISOString();
        saveTasks();
        console.log(`✅ Task completed: ${task.description}`);
    });

// Delete task
program
    .command('delete <id>')
    .description('Delete a task')
    .action((id) => {
        const index = tasks.findIndex(t => t.id === id);
        if (index === -1) {
            console.error(`❌ Task with ID ${id} not found.`);
            return;
        }
        
        const deletedTask = tasks.splice(index, 1)[0];
        saveTasks();
        console.log(`🗑️ Task deleted: ${deletedTask.description}`);
    });

// Show statistics
program
    .command('stats')
    .description('Show task statistics')
    .action(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const pending = total - completed;
        
        console.log('\\n📊 Task Statistics:\\n');
        console.log(`Total tasks: ${total}`);
        console.log(`Completed: ${completed}`);
        console.log(`Pending: ${pending}`);
        console.log(`Completion rate: ${total > 0 ? Math.round((completed / total) * 100) : 0}%\\n`);
    });

program.parse();