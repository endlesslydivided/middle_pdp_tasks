/**
 * Communication Script for IPC Demo
 * Скрипт для демонстрации межпроцессного взаимодействия
 */

const processType = process.argv[2];

console.log(`${processType} started with PID: ${process.pid}`);

// Настраиваем обработку сообщений
process.on('message', (message) => {
    console.log(`${processType} received:`, message);
    
    // Отвечаем на сообщение
    if (message.to === processType) {
        process.send({
            from: processType,
            to: message.from,
            data: `Response from ${processType}: Message received!`
        });
    }
});

// Если это дочерний процесс, отправляем периодические сообщения
if (processType.startsWith('child-')) {
    setInterval(() => {
        process.send({
            from: processType,
            to: 'parent',
            data: `Periodic message from ${processType} at ${new Date().toISOString()}`
        });
    }, 2000);
}

// Обработка завершения
process.on('SIGTERM', () => {
    console.log(`${processType} received SIGTERM, shutting down gracefully`);
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log(`${processType} received SIGINT, shutting down gracefully`);
    process.exit(0);
});
