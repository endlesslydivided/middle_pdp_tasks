import { EventEmitter } from 'events';

const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
    white: '\x1b[37m'
};

class CargoQueue extends EventEmitter {
    constructor(batchSize = 3, delay = 1000) {
        super();
        this.batchSize = batchSize;
        this.delay = delay;
        this.queue = [];
        this.processing = false;
        this.batchNumber = 0;
        this.timeoutId = null;
    }
    
    add(task) {
        this.queue.push(task);
        console.log(`${colors.blue}[CARGO QUEUE]${colors.reset} ${colors.bright}Добавлена задача${colors.reset}. Очередь: ${colors.cyan}${this.queue.length}${colors.reset}`);
        
        if (this.queue.length >= this.batchSize) {
            if (this.timeoutId) {
                clearTimeout(this.timeoutId);
                this.timeoutId = null;
            }
            this.process();
        } else if (!this.timeoutId) {
            this.timeoutId = setTimeout(() => {
                this.timeoutId = null;
                this.process();
            }, this.delay);
        }
    }
    
    async process() {
        if (this.processing || this.queue.length === 0) return;
        
        this.processing = true;
        this.batchNumber++;
        
        const batch = this.queue.splice(0, this.batchSize);
        console.log(`${colors.magenta}[БАТЧ #${this.batchNumber}]${colors.reset} Обработка ${colors.yellow}${batch.length}${colors.reset} задач ${colors.bright}параллельно${colors.reset}`);
        
        try {
            const results = await Promise.all(batch.map(task => task()));
            console.log(`${colors.green}[✓ БАТЧ #${this.batchNumber}]${colors.reset} Выполнен успешно. Результаты: ${colors.green}${results.length}${colors.reset}`);
            
            this.emit('batchComplete', results);
        } catch (error) {
            console.error(`${colors.red}[✗ БАТЧ #${this.batchNumber}]${colors.reset} Ошибка:`, error);
        }
        
        this.processing = false;
        
        if (this.queue.length > 0) {
            setTimeout(() => this.process(), this.delay);
        }
    }
}

console.log('=== Cargo Queue ===\n');

const cq = new CargoQueue(3, 2000);

cq.on('batchComplete', (results) => {
    console.log(`${colors.green}🎉 Батч завершен успешно!${colors.reset}\n`);
});

for (let i = 1; i <= 8; i++) {
    cq.add(async () => {
        const delay = Math.random() * 1000 + 500;
        await new Promise(resolve => setTimeout(resolve, delay));
        console.log(`${colors.white}  ✓ Задача ${i}${colors.reset} выполнена за ${colors.cyan}${delay.toFixed(0)}мс${colors.reset}`);
        return `Результат задачи ${i}`;
    });
}
