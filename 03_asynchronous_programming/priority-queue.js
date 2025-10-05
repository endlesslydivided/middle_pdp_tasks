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

class PriorityQueue extends EventEmitter {
    constructor() {
        super();
        this.queue = [];
        this.processing = false;
    }
    
    add(task, priority = 0) {
        this.queue.push({ task, priority, id: Date.now() });
        this.queue.sort((a, b) => b.priority - a.priority);
        
        const priorityColor = priority >= 8 ? colors.red : priority >= 5 ? colors.yellow : colors.green;
        console.log(`${colors.cyan}[PRIORITY QUEUE]${colors.reset} ${colors.bright}Добавлена задача${colors.reset} с приоритетом ${priorityColor}${priority}${colors.reset}`);
        this.process();
    }
    
    async process() {
        if (this.processing || this.queue.length === 0) return;
        
        this.processing = true;
        
        while (this.queue.length > 0) {
            const { task, priority, id } = this.queue.shift();
            
            const priorityColor = priority >= 8 ? colors.red : priority >= 5 ? colors.yellow : colors.green;
            console.log(`${colors.magenta}[ОБРАБОТКА]${colors.reset} Задача с приоритетом ${priorityColor}${priority}${colors.reset} ${colors.bright}начата${colors.reset}`);
            
            try {
                await task();
                console.log(`${colors.green}[✓]${colors.reset} Задача с приоритетом ${priorityColor}${priority}${colors.reset} ${colors.green}выполнена${colors.reset}`);
            } catch (error) {
                console.error(`${colors.red}[✗]${colors.reset} Ошибка в задаче с приоритетом ${priorityColor}${priority}${colors.reset}:`, error);
            }
        }
        
        this.processing = false;
    }
}

console.log('=== Priority Queue ===\n');

const pq = new PriorityQueue();

pq.add(async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`${colors.green}  → Низкий приоритет - задача 1${colors.reset}`);
}, 1);

pq.add(async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`${colors.red}  → Высокий приоритет - задача 1${colors.reset}`);
}, 10);

pq.add(async () => {
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log(`${colors.yellow}  → Средний приоритет - задача 1${colors.reset}`);
}, 5);

pq.add(async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log(`${colors.red}  → Высокий приоритет - задача 2${colors.reset}`);
}, 10);

pq.add(async () => {
    await new Promise(resolve => setTimeout(resolve, 600));
    console.log(`${colors.green}  → Низкий приоритет - задача 2${colors.reset}`);
}, 1);
