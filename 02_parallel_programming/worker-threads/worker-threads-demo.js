/**
 * Worker Threads Demo
 * 
 * Демонстрация использования Worker Threads для параллельных вычислений
 * с взаимодействием между главным потоком и воркерами
 */

import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ==========================================
// WORKER THREAD LOGIC
// ==========================================

if (!isMainThread) {
    // Код выполняется в воркере
    console.log(`Worker ${workerData.id} started`);
    
    // Получаем данные от главного потока
    const { task, data } = workerData;
    
    // Обрабатываем задачу
    let result;
    switch (task) {
        case 'fibonacci':
            result = calculateFibonacci(data.number);
            break;
        case 'prime':
            result = findPrimes(data.limit);
            break;
        case 'matrix':
            result = multiplyMatrices(data.matrix1, data.matrix2);
            break;
        default:
            result = { error: 'Unknown task' };
    }
    
    // Отправляем результат обратно в главный поток
    parentPort.postMessage({
        workerId: workerData.id,
        task: task,
        result: result,
        duration: Date.now() - workerData.startTime
    });
    
    // Завершаем воркер
    process.exit(0);
}

// ==========================================
// MAIN THREAD LOGIC
// ==========================================

if (isMainThread) {
    console.log('=== WORKER THREADS DEMO ===');
    console.log('Демонстрация параллельных вычислений с Worker Threads\n');
    
    // Запускаем демонстрации
    await runFibonacciDemo();
    await runPrimeDemo();
    await runMatrixDemo();
    await runConcurrentWorkersDemo();
}

// ==========================================
// DEMO FUNCTIONS
// ==========================================

async function runFibonacciDemo() {
    console.log('1. Fibonacci Demo (CPU-intensive task)');
    console.log('-'.repeat(40));
    
    const numbers = [35, 36, 37, 38];
    const startTime = Date.now();
    
    // Создаем воркеров для параллельного вычисления
    const workers = numbers.map((num, index) => {
        return new Promise((resolve, reject) => {
            const worker = new Worker(__filename, {
                workerData: {
                    id: `fib-worker-${index}`,
                    task: 'fibonacci',
                    data: { number: num },
                    startTime: Date.now()
                }
            });
            
            worker.on('message', (result) => {
                console.log(`Fibonacci(${num}) = ${result.result} (${result.duration}ms)`);
                resolve(result);
            });
            
            worker.on('error', reject);
            worker.on('exit', (code) => {
                if (code !== 0) reject(new Error(`Worker stopped with exit code ${code}`));
            });
        });
    });
    
    const results = await Promise.all(workers);
    const totalTime = Date.now() - startTime;
    console.log(`Total time: ${totalTime}ms\n`);
}

async function runPrimeDemo() {
    console.log('2. Prime Numbers Demo (I/O simulation)');
    console.log('-'.repeat(40));
    
    const limits = [10000, 15000, 20000, 25000];
    const startTime = Date.now();
    
    const workers = limits.map((limit, index) => {
        return new Promise((resolve, reject) => {
            const worker = new Worker(__filename, {
                workerData: {
                    id: `prime-worker-${index}`,
                    task: 'prime',
                    data: { limit: limit },
                    startTime: Date.now()
                }
            });
            
            worker.on('message', (result) => {
                console.log(`Primes up to ${limit}: ${result.result.count} found (${result.duration}ms)`);
                resolve(result);
            });
            
            worker.on('error', reject);
            worker.on('exit', (code) => {
                if (code !== 0) reject(new Error(`Worker stopped with exit code ${code}`));
            });
        });
    });
    
    const results = await Promise.all(workers);
    const totalTime = Date.now() - startTime;
    console.log(`Total time: ${totalTime}ms\n`);
}

async function runMatrixDemo() {
    console.log('3. Matrix Multiplication Demo (Memory-intensive)');
    console.log('-'.repeat(40));
    
    // Создаем матрицы для умножения
    const matrix1 = createMatrix(100, 100);
    const matrix2 = createMatrix(100, 100);
    
    const startTime = Date.now();
    
    const worker = new Worker(__filename, {
        workerData: {
            id: 'matrix-worker',
            task: 'matrix',
            data: { matrix1, matrix2 },
            startTime: Date.now()
        }
    });
    
    worker.on('message', (result) => {
        console.log(`Matrix multiplication completed: ${result.result.rows}x${result.result.cols} (${result.duration}ms)`);
    });
    
    worker.on('error', (error) => {
        console.error('Matrix worker error:', error);
    });
    
    worker.on('exit', (code) => {
        if (code !== 0) {
            console.error(`Matrix worker stopped with exit code ${code}`);
        }
    });
    
    // Ждем завершения
    await new Promise((resolve) => {
        worker.on('exit', resolve);
    });
    
    console.log(`Total time: ${Date.now() - startTime}ms\n`);
}

async function runConcurrentWorkersDemo() {
    console.log('4. Concurrent Workers with Communication');
    console.log('-'.repeat(40));
    
    const workerCount = 4;
    const workers = [];
    
    // Создаем несколько воркеров для демонстрации взаимодействия
    for (let i = 0; i < workerCount; i++) {
        const worker = new Worker(__filename, {
            workerData: {
                id: `concurrent-worker-${i}`,
                task: 'fibonacci',
                data: { number: 30 + i },
                startTime: Date.now()
            }
        });
        
        worker.on('message', (result) => {
            console.log(`Worker ${result.workerId}: Fibonacci(${30 + i}) = ${result.result} (${result.duration}ms)`);
        });
        
        workers.push(worker);
    }
    
    // Ждем завершения всех воркеров
    await Promise.all(workers.map(worker => 
        new Promise((resolve) => {
            worker.on('exit', resolve);
        })
    ));
    
    console.log('All concurrent workers completed!\n');
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function calculateFibonacci(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        const temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

function findPrimes(limit) {
    const primes = [];
    for (let i = 2; i <= limit; i++) {
        if (isPrime(i)) {
            primes.push(i);
        }
    }
    return { count: primes.length, primes: primes.slice(0, 10) }; // Возвращаем первые 10 для краткости
}

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

function multiplyMatrices(matrix1, matrix2) {
    const rows = matrix1.length;
    const cols = matrix2[0].length;
    const result = Array(rows).fill().map(() => Array(cols).fill(0));
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            for (let k = 0; k < matrix1[0].length; k++) {
                result[i][j] += matrix1[i][k] * matrix2[k][j];
            }
        }
    }
    
    return { rows, cols, result };
}

function createMatrix(rows, cols) {
    return Array(rows).fill().map(() => 
        Array(cols).fill().map(() => Math.floor(Math.random() * 10))
    );
}
