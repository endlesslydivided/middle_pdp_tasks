import cluster from 'cluster';
import http from 'http';
import os from 'os';

console.log('=== Кластер ===\n');

if (cluster.isPrimary) {
    console.log(`Основной процесс PID: ${process.pid}`);
    
    const numCPUs = os.cpus().length;
    console.log(`Ядра CPU: ${numCPUs}`);
    
    cluster.schedulingPolicy = cluster.SCHED_RR;
    
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }
    
    cluster.on('exit', (worker, code, signal) => {
        console.log(`Воркер ${worker.process.pid} завершился`);
        
        if (!worker.exitedAfterDisconnect) {
            console.log('Запуск нового воркера...');
            cluster.fork();
        }
    });
    
    process.on('SIGTERM', () => {
        console.log('Получен SIGTERM, завершение воркеров...');
        for (const id in cluster.workers) {
            cluster.workers[id].kill();
        }
    });
    
} else {
    console.log(`Воркер запущен PID: ${process.pid}`);
    
    const server = http.createServer(async (req, res) => {
        console.log(`Воркер ${process.pid} обрабатывает запрос`);
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`Привет! Ответ от воркера PID: ${process.pid}\n`);
    });
    
    server.listen(3000, () => {
        console.log(`Воркер ${process.pid} слушает порт 3000`);
    });
    
    process.on('SIGTERM', () => {
        console.log(`Воркер ${process.pid} завершается...`);
        server.close(() => {
            process.exit(0);
        });
    });
}
