/**
 * Worker Script for Fork Demo
 * Простой скрипт для демонстрации fork
 */

const workerId = process.argv[2];
const delay = parseInt(process.argv[3]) || 1000;

console.log(`Worker ${workerId} started with PID: ${process.pid}`);

// Имитируем работу
setTimeout(() => {
    const result = `Worker ${workerId} completed after ${delay}ms`;
    console.log(result);
    
    // Отправляем результат родительскому процессу
    process.send({
        id: workerId,
        result: result,
        pid: process.pid
    });
    
    process.exit(0);
}, delay);
