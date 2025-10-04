/**
 * Child Processes Demo
 * 
 * Демонстрация использования Child Processes для выполнения
 * внешних команд и скриптов с взаимодействием
 */

import { spawn, fork, exec } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('=== CHILD PROCESSES DEMO ===');
console.log('Демонстрация параллельного выполнения с Child Processes\n');

// ==========================================
// DEMO FUNCTIONS
// ==========================================

async function runSpawnDemo() {
    console.log('1. Spawn Demo (External Commands)');
    console.log('-'.repeat(40));
    
    // Запускаем несколько команд параллельно
    const commands = [
        { cmd: 'node', args: ['-e', 'console.log("Process 1:", process.pid); setTimeout(() => console.log("Process 1 done"), 1000)'] },
        { cmd: 'node', args: ['-e', 'console.log("Process 2:", process.pid); setTimeout(() => console.log("Process 2 done"), 1500)'] },
        { cmd: 'node', args: ['-e', 'console.log("Process 3:", process.pid); setTimeout(() => console.log("Process 3 done"), 2000)'] }
    ];
    
    const processes = commands.map((command, index) => {
        return new Promise((resolve, reject) => {
            console.log(`Starting process ${index + 1}...`);
            
            const child = spawn(command.cmd, command.args, {
                stdio: 'pipe'
            });
            
            child.stdout.on('data', (data) => {
                console.log(`Process ${index + 1} output:`, data.toString().trim());
            });
            
            child.stderr.on('data', (data) => {
                console.error(`Process ${index + 1} error:`, data.toString().trim());
            });
            
            child.on('close', (code) => {
                console.log(`Process ${index + 1} finished with code ${code}`);
                resolve({ index: index + 1, code });
            });
            
            child.on('error', (error) => {
                console.error(`Process ${index + 1} error:`, error);
                reject(error);
            });
        });
    });
    
    const results = await Promise.all(processes);
    console.log('All spawn processes completed:', results);
    console.log();
}

async function runForkDemo() {
    console.log('2. Fork Demo (Node.js Scripts)');
    console.log('-'.repeat(40));
    
    // Создаем простой скрипт для форка
    const scriptPath = join(__dirname, 'worker-script.js');
    
    const processes = [];
    for (let i = 0; i < 3; i++) {
        const child = fork(scriptPath, [`worker-${i}`, `${1000 + i * 500}`]);
        
        const result = new Promise((resolve, reject) => {
            child.on('message', (message) => {
                console.log(`Forked process ${message.id}: ${message.result}`);
            });
            
            child.on('close', (code) => {
                console.log(`Forked process ${i} finished with code ${code}`);
                resolve({ id: i, code });
            });
            
            child.on('error', (error) => {
                console.error(`Forked process ${i} error:`, error);
                reject(error);
            });
        });
        
        processes.push(result);
    }
    
    const results = await Promise.all(processes);
    console.log('All fork processes completed:', results);
    console.log();
}

async function runExecDemo() {
    console.log('3. Exec Demo (Shell Commands)');
    console.log('-'.repeat(40));
    
    const commands = [
        'echo "Hello from exec 1"',
        'echo "Hello from exec 2"',
        'echo "Hello from exec 3"'
    ];
    
    const processes = commands.map((command, index) => {
        return new Promise((resolve, reject) => {
            exec(command, (error, stdout, stderr) => {
                if (error) {
                    console.error(`Exec ${index + 1} error:`, error);
                    reject(error);
                } else {
                    console.log(`Exec ${index + 1} output:`, stdout.trim());
                    resolve({ index: index + 1, output: stdout.trim() });
                }
            });
        });
    });
    
    const results = await Promise.all(processes);
    console.log('All exec processes completed:', results);
    console.log();
}

async function runCommunicationDemo() {
    console.log('4. Inter-Process Communication Demo');
    console.log('-'.repeat(40));
    
    const scriptPath = join(__dirname, 'communication-script.js');
    
    // Создаем родительский процесс
    const parent = fork(scriptPath, ['parent']);
    
    // Создаем дочерние процессы
    const children = [];
    for (let i = 0; i < 3; i++) {
        const child = fork(scriptPath, [`child-${i}`]);
        children.push(child);
        
        // Настраиваем связь между родителем и дочерним процессом
        child.on('message', (message) => {
            console.log(`Parent received from ${message.from}:`, message.data);
            
        // Пересылаем сообщение другим дочерним процессам
        children.forEach((otherChild, index) => {
            if (index !== i && !otherChild.killed) {
                try {
                    otherChild.send({
                        from: 'parent',
                        to: `child-${index}`,
                        data: `Forwarded from ${message.from}: ${message.data}`
                    });
                } catch (error) {
                    // Игнорируем ошибки отправки (процесс может быть завершен)
                }
            }
        });
        });
    }
    
    // Отправляем начальное сообщение
    setTimeout(() => {
        children[0].send({
            from: 'parent',
            to: 'child-0',
            data: 'Hello from parent!'
        });
    }, 1000);
    
    // Завершаем через 5 секунд
    setTimeout(() => {
        console.log('Communication demo completed');
        children.forEach(child => child.kill());
        parent.kill();
    }, 5000);
}

// ==========================================
// MAIN EXECUTION
// ==========================================

async function main() {
    try {
        await runSpawnDemo();
        await runForkDemo();
        await runExecDemo();
        await runCommunicationDemo();
        
        console.log('=== ALL CHILD PROCESSES DEMOS COMPLETED ===');
    } catch (error) {
        console.error('Demo error:', error);
    }
}

main();
