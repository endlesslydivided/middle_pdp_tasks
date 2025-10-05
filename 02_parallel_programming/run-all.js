/**
 * Простой запуск всех примеров параллельного программирования
 */

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('=== Запуск примеров параллельного программирования ===\n');

// Список примеров для запуска
const examples = [
    {
        name: 'Worker Threads',
        file: 'simple-worker-threads.js',
        description: 'Демонстрация вычислений в отдельном потоке'
    },
    {
        name: 'Child Processes', 
        file: 'simple-child-processes.js',
        description: 'Демонстрация выполнения внешних команд'
    },
    {
        name: 'Cluster',
        file: 'simple-cluster.js', 
        description: 'Демонстрация многопроцессного сервера'
    }
];

// Функция для запуска примера
function runExample(example, index) {
    return new Promise((resolve) => {
        console.log(`\n${index + 1}. Запуск примера: ${example.name}`);
        console.log(`   Описание: ${example.description}`);
        console.log(`   Файл: ${example.file}`);
        console.log('   ' + '='.repeat(50));
        
        const child = spawn('node', [join(__dirname, example.file)], {
            stdio: 'inherit',
            shell: true
        });
        
        child.on('close', (code) => {
            console.log(`\n   Пример "${example.name}" завершен с кодом: ${code}`);
            console.log('   ' + '='.repeat(50));
            resolve();
        });
        
        child.on('error', (error) => {
            console.error(`   Ошибка при запуске "${example.name}":`, error.message);
            resolve();
        });
    });
}

// Запускаем все примеры последовательно
async function runAllExamples() {
    for (let i = 0; i < examples.length; i++) {
        await runExample(examples[i], i);
        
        // Небольшая пауза между примерами
        if (i < examples.length - 1) {
            console.log('\n   Пауза 2 секунды перед следующим примером...');
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
    
    console.log('\n=== Все примеры завершены ===');
    console.log('Для запуска отдельных примеров используйте:');
    examples.forEach((example, index) => {
        console.log(`   ${index + 1}. node simple-examples/${example.file}`);
    });
}

// Запускаем все примеры
runAllExamples().catch(console.error);
