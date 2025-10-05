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

console.log(`${colors.cyan}=== Node.js Fibers (Generators) ===${colors.reset}\n`);

// Пример 1: Простой генератор (аналог Fiber)
function* simpleFiber(data) {
    console.log(`${colors.blue}[FIBER]${colors.reset} Начало обработки: ${data}`);
    
    yield new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`${colors.green}[FIBER]${colors.reset} Промежуточный результат`);
    
    yield new Promise(resolve => setTimeout(resolve, 500));
    const result = data.toUpperCase();
    console.log(`${colors.green}[FIBER]${colors.reset} Результат: ${result}`);
    
    return result;
}

// Пример 2: Генератор с обработкой ошибок
function* fiberWithError(input) {
    console.log(`${colors.yellow}[ERROR FIBER]${colors.reset} Проверка: ${input}`);
    
    yield new Promise(resolve => setTimeout(resolve, 300));
    
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }
    
    console.log(`${colors.green}[ERROR FIBER]${colors.reset} Валидация пройдена`);
    return input;
}

// Пример 3: Цепочка генераторов
function* step1(data) {
    console.log(`${colors.magenta}[STEP 1]${colors.reset} Начало обработки`);
    yield new Promise(resolve => setTimeout(resolve, 300));
    return data + ' -> Step1';
}

function* step2(data) {
    console.log(`${colors.magenta}[STEP 2]${colors.reset} Промежуточная обработка`);
    yield new Promise(resolve => setTimeout(resolve, 200));
    return data + ' -> Step2';
}

function* step3(data) {
    console.log(`${colors.magenta}[STEP 3]${colors.reset} Финальная обработка`);
    yield new Promise(resolve => setTimeout(resolve, 400));
    return data + ' -> Step3';
}

// Пример 4: Кооперативная многозадачность
function* cooperativeTask1() {
    for (let i = 1; i <= 3; i++) {
        console.log(`${colors.cyan}[TASK 1]${colors.reset} Итерация ${i}`);
        yield new Promise(resolve => setTimeout(resolve, 200));
    }
    return 'Task 1 completed';
}

function* cooperativeTask2() {
    for (let i = 1; i <= 3; i++) {
        console.log(`${colors.yellow}[TASK 2]${colors.reset} Итерация ${i}`);
        yield new Promise(resolve => setTimeout(resolve, 150));
    }
    return 'Task 2 completed';
}

// Функция для выполнения генератора
async function runGenerator(generator) {
    let result = generator.next();
    
    while (!result.done) {
        if (result.value instanceof Promise) {
            await result.value;
        }
        result = generator.next();
    }
    
    return result.value;
}

// Функция для кооперативной многозадачности
async function cooperativeScheduling() {
    console.log(`${colors.bright}Кооперативная многозадачность:${colors.reset}`);
    
    const task1 = cooperativeTask1();
    const task2 = cooperativeTask2();
    
    let task1Result = task1.next();
    let task2Result = task2.next();
    
    while (!task1Result.done || !task2Result.done) {
        if (!task1Result.done) {
            if (task1Result.value instanceof Promise) {
                await task1Result.value;
            }
            task1Result = task1.next();
        }
        
        if (!task2Result.done) {
            if (task2Result.value instanceof Promise) {
                await task2Result.value;
            }
            task2Result = task2.next();
        }
    }
    
    console.log(`${colors.green}Результаты:${colors.reset} ${task1Result.value}, ${task2Result.value}`);
}

// Демонстрация
async function demonstrateFibers() {
    try {
        console.log(`${colors.bright}1. Простой генератор (Fiber):${colors.reset}`);
        const result1 = await runGenerator(simpleFiber('hello world'));
        console.log(`${colors.green}Финальный результат:${colors.reset} ${result1}\n`);
        
        console.log(`${colors.bright}2. Генератор с обработкой ошибок:${colors.reset}`);
        try {
            await runGenerator(fiberWithError('test string'));
            console.log(`${colors.green}Валидация успешна${colors.reset}\n`);
        } catch (error) {
            console.error(`${colors.red}Ошибка валидации:${colors.reset}`, error.message);
        }
        
        console.log(`${colors.bright}3. Цепочка генераторов:${colors.reset}`);
        const result2 = await runGenerator(step1('Initial'));
        const result3 = await runGenerator(step2(result2));
        const result4 = await runGenerator(step3(result3));
        console.log(`${colors.green}Цепочка завершена:${colors.reset} ${result4}\n`);
        
        console.log(`${colors.bright}4. Кооперативная многозадачность:${colors.reset}`);
        await cooperativeScheduling();
        
    } catch (error) {
        console.error(`${colors.red}Общая ошибка:${colors.reset}`, error.message);
    }
}

// Запуск демонстрации
demonstrateFibers();
