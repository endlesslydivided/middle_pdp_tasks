/**
 * Cluster Demo
 * 
 * Демонстрация использования Cluster для создания
 * многопроцессного сервера с балансировкой нагрузки
 */

import cluster from 'cluster';
import os from 'os';
import express from 'express';

const numCPUs = os.cpus().length;

// ==========================================
// WORKER PROCESS
// ==========================================

if (cluster.isWorker) {
    console.log(`Worker ${process.pid} started`);
    
    // Создаем Express сервер в каждом воркере
    const app = express();
    
    // Middleware для логирования
    app.use((req, res, next) => {
        console.log(`Worker ${process.pid} handling ${req.method} ${req.path}`);
        next();
    });
    
    // Простые маршруты для демонстрации
    app.get('/', (req, res) => {
        res.json({
            message: 'Hello from Cluster!',
            worker: process.pid,
            timestamp: new Date().toISOString()
        });
    });
    
    app.get('/cpu-intensive', (req, res) => {
        // Имитируем CPU-intensive задачу
        const start = Date.now();
        let result = 0;
        for (let i = 0; i < 10000000; i++) {
            result += Math.sqrt(i);
        }
        const duration = Date.now() - start;
        
        res.json({
            result: result,
            duration: `${duration}ms`,
            worker: process.pid
        });
    });
    
    app.get('/memory-intensive', (req, res) => {
        // Имитируем Memory-intensive задачу
        const array = new Array(1000000).fill(0).map((_, i) => ({
            id: i,
            data: Math.random(),
            timestamp: Date.now()
        }));
        
        res.json({
            arrayLength: array.length,
            worker: process.pid,
            memoryUsage: process.memoryUsage()
        });
    });
    
    app.get('/slow-io', async (req, res) => {
        // Имитируем медленную I/O операцию
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        res.json({
            message: 'Slow I/O operation completed',
            worker: process.pid,
            duration: '2000ms'
        });
    });
    
    // Обработка ошибок
    app.use((err, req, res, next) => {
        console.error(`Worker ${process.pid} error:`, err);
        res.status(500).json({
            error: 'Internal Server Error',
            worker: process.pid
        });
    });
    
    // Запускаем сервер на случайном порту
    const server = app.listen(0, () => {
        const port = server.address().port;
        console.log(`Worker ${process.pid} listening on port ${port}`);
        
        // Сообщаем мастеру о готовности
        process.send({ 
            type: 'ready', 
            pid: process.pid, 
            port: port 
        });
    });
    
    // Обработка завершения
    process.on('SIGTERM', () => {
        console.log(`Worker ${process.pid} received SIGTERM`);
        server.close(() => {
            process.exit(0);
        });
    });
    
    // Выходим из функции, чтобы не выполнять код мастера
} else {
    // ==========================================
    // MASTER PROCESS
    // ==========================================

    console.log('=== CLUSTER DEMO ===');
console.log(`Master process ${process.pid} starting...`);
console.log(`Number of CPUs: ${numCPUs}`);
console.log('Creating worker processes...\n');

const workers = [];
const ports = [];

// Создаем воркеров
for (let i = 0; i < numCPUs; i++) {
    const worker = cluster.fork();
    workers.push(worker);
    
    worker.on('message', (message) => {
        if (message.type === 'ready') {
            console.log(`Worker ${message.pid} is ready on port ${message.port}`);
            ports.push(message.port);
            
            // Если все воркеры готовы, запускаем тесты
            if (ports.length === numCPUs) {
                setTimeout(() => runLoadTests(ports), 2000);
            }
        }
    });
    
    worker.on('exit', (code, signal) => {
        console.log(`Worker ${worker.process.pid} died with code ${code} and signal ${signal}`);
        
        // Перезапускаем воркер
        if (!worker.exitedAfterDisconnect) {
            console.log('Restarting worker...');
            const newWorker = cluster.fork();
            workers.push(newWorker);
        }
    });
}

// Обработка завершения
process.on('SIGTERM', () => {
    console.log('Master received SIGTERM, shutting down workers...');
    workers.forEach(worker => worker.kill('SIGTERM'));
});

process.on('SIGINT', () => {
    console.log('Master received SIGINT, shutting down workers...');
    workers.forEach(worker => worker.kill('SIGTERM'));
    process.exit(0);
});

// ==========================================
// LOAD TESTING
// ==========================================

async function runLoadTests(ports) {
    console.log('\n=== LOAD TESTING ===');
    console.log('Testing cluster performance...\n');
    
    // Тест 1: Простые запросы
    await testSimpleRequests(ports);
    
    // Тест 2: CPU-intensive задачи
    await testCPUIntensive(ports);
    
    // Тест 3: Memory-intensive задачи
    await testMemoryIntensive(ports);
    
    // Тест 4: I/O задачи
    await testIOIntensive(ports);
    
    console.log('\n=== LOAD TESTING COMPLETED ===');
    console.log('Cluster is ready for production use!');
}

async function testSimpleRequests(ports) {
    console.log('1. Testing simple requests...');
    
    const requests = [];
    for (let i = 0; i < 20; i++) {
        const port = ports[i % ports.length];
        requests.push(makeRequest(`http://localhost:${port}/`));
    }
    
    const start = Date.now();
    const results = await Promise.all(requests);
    const duration = Date.now() - start;
    
    console.log(`   Completed ${results.length} requests in ${duration}ms`);
    console.log(`   Average: ${(duration / results.length).toFixed(2)}ms per request\n`);
}

async function testCPUIntensive(ports) {
    console.log('2. Testing CPU-intensive tasks...');
    
    const requests = [];
    for (let i = 0; i < 5; i++) {
        const port = ports[i % ports.length];
        requests.push(makeRequest(`http://localhost:${port}/cpu-intensive`));
    }
    
    const start = Date.now();
    const results = await Promise.all(requests);
    const duration = Date.now() - start;
    
    console.log(`   Completed ${results.length} CPU tasks in ${duration}ms`);
    console.log(`   Workers used: ${[...new Set(results.map(r => r.worker))].join(', ')}\n`);
}

async function testMemoryIntensive(ports) {
    console.log('3. Testing memory-intensive tasks...');
    
    const requests = [];
    for (let i = 0; i < 3; i++) {
        const port = ports[i % ports.length];
        requests.push(makeRequest(`http://localhost:${port}/memory-intensive`));
    }
    
    const start = Date.now();
    const results = await Promise.all(requests);
    const duration = Date.now() - start;
    
    console.log(`   Completed ${results.length} memory tasks in ${duration}ms`);
    console.log(`   Workers used: ${[...new Set(results.map(r => r.worker))].join(', ')}\n`);
}

async function testIOIntensive(ports) {
    console.log('4. Testing I/O-intensive tasks...');
    
    const requests = [];
    for (let i = 0; i < 3; i++) {
        const port = ports[i % ports.length];
        requests.push(makeRequest(`http://localhost:${port}/slow-io`));
    }
    
    const start = Date.now();
    const results = await Promise.all(requests);
    const duration = Date.now() - start;
    
    console.log(`   Completed ${results.length} I/O tasks in ${duration}ms`);
    console.log(`   Workers used: ${[...new Set(results.map(r => r.worker))].join(', ')}\n`);
}

async function makeRequest(url) {
    try {
        const response = await fetch(url);
        return await response.json();
    } catch (error) {
        console.error(`Request to ${url} failed:`, error.message);
        return { error: error.message };
    }
}
}
