import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import os from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

if (!isMainThread) {
    console.log(`Воркер запущен: ${workerData.number}`);
    
    function calculateSum(n) {
        let sum = 0;
        for (let i = 1; i <= n; i++) {
            sum += i;
        }
        return sum;
    }
    
    const result = calculateSum(workerData.number);
    parentPort.postMessage({ action: 'result', number: workerData.number, result: result });
    parentPort.on('message', (message) => {
        console.log(`Воркер получил: ${message}`);
        
        if (message === 'hello') {
            parentPort.postMessage({ action: 'hello', message: `Привет от воркера ${process.pid}`, workerId: process.pid });
        }
        
        if (message === 'exit') {
            process.exit(0);
        }
    });
}
else{
console.log('=== Worker Threads ===\n');

const cpus = os.cpus().length;
const workers = [];

for (let i = 0; i < cpus; i++) {
    const worker = new Worker(__filename, { workerData: { number: 1000000 * (i + 1) } });
    workers.push(worker);
    
    worker.on('message', (message) => {

        if(message.action === 'hello'){
            console.log(`Воркер ${i + 1} - PID ${message.workerId}: ${message.message}`);
        } else if(message.action === 'result'){
            console.log(`Воркер ${i + 1}: Сумма от 1 до ${message.number} = ${message.result}`);
        }
        
        setTimeout(() => {
            console.log(`Отправка "hello" воркеру ${i + 1}...`);
            worker.postMessage('hello');
        }, 1000 + (i * 500));
        
        setTimeout(() => {
            console.log(`Отправка "exit" воркеру ${i + 1}...`);
            worker.postMessage('exit');
        }, 3000 + (i * 500));
    });
    
    worker.on('error', (error) => {
        console.error(`Ошибка воркера ${i + 1}:`, error);
    });
    
    worker.on('exit', (code) => {
        console.log(`Воркер ${i + 1} завершился с кодом: ${code}`);
    });
}

console.log('Основной поток продолжает работу...');
}