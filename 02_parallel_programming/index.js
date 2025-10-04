/**
 * Parallel Programming PDP Tasks
 * 
 * Главный файл для запуска всех демонстраций параллельного программирования
 */

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('=== PARALLEL PROGRAMMING PDP TASKS ===');
console.log('Personal Development Plan - Ковалев Александр');
console.log('Демонстрация Worker Threads, Child Processes и Cluster\n');

// ==========================================
// DEMO RUNNER
// ==========================================

async function runDemo(demoName, scriptPath) {
    console.log(`\n${'='.repeat(50)}`);
    console.log(`Запуск: ${demoName}`);
    console.log(`${'='.repeat(50)}`);
    
    return new Promise((resolve, reject) => {
        const child = spawn('node', [scriptPath], {
            stdio: 'inherit',
            cwd: __dirname
        });
        
        child.on('close', (code) => {
            if (code === 0) {
                console.log(`\n✅ ${demoName} завершен успешно\n`);
                resolve();
            } else {
                console.log(`\n❌ ${demoName} завершен с ошибкой (код: ${code})\n`);
                reject(new Error(`Demo failed with code ${code}`));
            }
        });
        
        child.on('error', (error) => {
            console.error(`\n❌ Ошибка запуска ${demoName}:`, error.message);
            reject(error);
        });
    });
}

// ==========================================
// MAIN EXECUTION
// ==========================================

async function main() {
    const demos = [
        {
            name: 'Worker Threads Demo',
            script: 'worker-threads/worker-threads-demo.js'
        },
        {
            name: 'Child Processes Demo', 
            script: 'child-processes/child-processes-demo.js'
        },
        {
            name: 'Cluster Demo',
            script: 'cluster/cluster-demo.js'
        }
    ];
    
    console.log('Доступные демонстрации:');
    demos.forEach((demo, index) => {
        console.log(`${index + 1}. ${demo.name}`);
    });
    
    console.log('\nВыберите демонстрацию для запуска:');
    console.log('1 - Worker Threads');
    console.log('2 - Child Processes'); 
    console.log('3 - Cluster');
    console.log('4 - Все демонстрации');
    console.log('0 - Выход');
    
    // Для автоматического запуска всех демонстраций
    const runAll = process.argv.includes('--all');
    
    if (runAll) {
        console.log('\n🚀 Запуск всех демонстраций...\n');
        
        for (const demo of demos) {
            try {
                await runDemo(demo.name, demo.script);
                // Небольшая пауза между демонстрациями
                await new Promise(resolve => setTimeout(resolve, 2000));
            } catch (error) {
                console.error(`Ошибка в ${demo.name}:`, error.message);
            }
        }
        
        console.log('\n🎉 Все демонстрации завершены!');
    } else {
        console.log('\n💡 Для запуска всех демонстраций используйте: node index.js --all');
        console.log('💡 Для запуска отдельных демонстраций используйте:');
        console.log('   npm run worker-threads');
        console.log('   npm run child-processes');
        console.log('   npm run cluster');
    }
}

// Обработка сигналов завершения
process.on('SIGINT', () => {
    console.log('\n\n👋 Завершение работы...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n\n👋 Завершение работы...');
    process.exit(0);
});

// Запуск
main().catch(error => {
    console.error('Ошибка выполнения:', error);
    process.exit(1);
});
