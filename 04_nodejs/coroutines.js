const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m'
};

console.log(`${colors.cyan}=== Node.js Coroutines (async/await) ===${colors.reset}\n`);

// Пример 1: Простая корутина
async function simpleCoroutine(data) {
    console.log(`${colors.blue}[COROUTINE]${colors.reset} Начало обработки: ${data}`);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`${colors.green}[COROUTINE]${colors.reset} Промежуточный результат`);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    const result = data.toUpperCase();
    console.log(`${colors.green}[COROUTINE]${colors.reset} Результат: ${result}`);
    
    return result;
}

// Пример 2: Корутина с обработкой ошибок
async function coroutineWithError(input) {
    console.log(`${colors.yellow}[ERROR COROUTINE]${colors.reset} Проверка: ${input}`);
    
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }
    
    console.log(`${colors.green}[ERROR COROUTINE]${colors.reset} Валидация пройдена`);
    return input;
}

// Пример 3: Цепочка корутин
async function step1(data) {
    console.log(`${colors.magenta}[STEP 1]${colors.reset} Начало обработки`);
    await new Promise(resolve => setTimeout(resolve, 300));
    return data + ' -> Step1';
}

async function step2(data) {
    console.log(`${colors.magenta}[STEP 2]${colors.reset} Промежуточная обработка`);
    await new Promise(resolve => setTimeout(resolve, 200));
    return data + ' -> Step2';
}

async function step3(data) {
    console.log(`${colors.magenta}[STEP 3]${colors.reset} Финальная обработка`);
    await new Promise(resolve => setTimeout(resolve, 400));
    return data + ' -> Step3';
}

// Пример 4: Параллельные корутины
async function parallelCoroutines() {
    console.log(`${colors.cyan}[PARALLEL]${colors.reset} Запуск параллельных корутин`);
    
    const promises = [
        new Promise(resolve => setTimeout(() => resolve('Task 1'), 1000)),
        new Promise(resolve => setTimeout(() => resolve('Task 2'), 800)),
        new Promise(resolve => setTimeout(() => resolve('Task 3'), 1200))
    ];
    
    const results = await Promise.all(promises);
    console.log(`${colors.green}[PARALLEL]${colors.reset} Все задачи завершены:`, results);
    return results;
}

// Демонстрация
async function demonstrateCoroutines() {
    try {
        console.log(`${colors.bright}1. Простая корутина:${colors.reset}`);
        const result1 = await simpleCoroutine('hello world');
        console.log(`${colors.green}Финальный результат:${colors.reset} ${result1}\n`);
        
        console.log(`${colors.bright}2. Корутина с обработкой ошибок:${colors.reset}`);
        try {
            await coroutineWithError('test string');
            console.log(`${colors.green}Валидация успешна${colors.reset}\n`);
        } catch (error) {
            console.error(`${colors.red}Ошибка валидации:${colors.reset}`, error.message);
        }
        
        console.log(`${colors.bright}3. Цепочка корутин:${colors.reset}`);
        const result2 = await step1('Initial');
        const result3 = await step2(result2);
        const result4 = await step3(result3);
        console.log(`${colors.green}Цепочка завершена:${colors.reset} ${result4}\n`);
        
        console.log(`${colors.bright}4. Параллельные корутины:${colors.reset}`);
        const parallelResults = await parallelCoroutines();
        console.log(`${colors.green}Параллельные результаты:${colors.reset}`, parallelResults);
        
    } catch (error) {
        console.error(`${colors.red}Общая ошибка:${colors.reset}`, error.message);
    }
}

// Запуск демонстрации
demonstrateCoroutines();
