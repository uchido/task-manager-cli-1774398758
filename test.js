#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Test the task manager
console.log('🧪 Testing Task Manager CLI\\n');

// Test 1: Add tasks
console.log('1. Adding tasks...');
try {
    execSync('node index.js add "Complete project documentation"', { stdio: 'inherit' });
    execSync('node index.js add "Review pull requests"', { stdio: 'inherit' });
    execSync('node index.js add "Update dependencies"', { stdio: 'inherit' });
    console.log('✅ Tasks added successfully\\n');
} catch (error) {
    console.error('❌ Error adding tasks:', error.message);
}

// Test 2: List all tasks
console.log('2. Listing all tasks...');
try {
    execSync('node index.js list', { stdio: 'inherit' });
    console.log('✅ Task listing works\\n');
} catch (error) {
    console.error('❌ Error listing tasks:', error.message);
}

// Test 3: Complete a task
console.log('3. Completing a task...');
try {
    // Get tasks and complete the first one
    const output = execSync('node index.js list', { encoding: 'utf8' });
    const match = output.match(/\\[(\\w+)\\]/);
    if (match) {
        const taskId = match[1];
        execSync(`node index.js complete ${taskId}`, { stdio: 'inherit' });
        console.log('✅ Task completed successfully\\n');
    } else {
        console.log('⚠️  No tasks found to complete\\n');
    }
} catch (error) {
    console.error('❌ Error completing task:', error.message);
}

// Test 4: Show statistics
console.log('4. Showing statistics...');
try {
    execSync('node index.js stats', { stdio: 'inherit' });
    console.log('✅ Statistics work\\n');
} catch (error) {
    console.error('❌ Error showing statistics:', error.message);
}

// Test 5: List completed tasks
console.log('5. Listing completed tasks...');
try {
    execSync('node index.js list --completed', { stdio: 'inherit' });
    console.log('✅ Completed task filtering works\\n');
} catch (error) {
    console.error('❌ Error listing completed tasks:', error.message);
}

console.log('🎉 All tests completed!');