import fs from 'fs';
import path from 'path';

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

console.log(`${colors.cyan}=== Node.js Callbacks ===${colors.reset}\n`);

// Пример 1: Простые колбэки
function processData(data, callback) {
    console.log(`${colors.blue}[CALLBACK]${colors.reset} Обработка данных: ${data}`);
    
    setTimeout(() => {
        const result = data.toUpperCase();
        console.log(`${colors.green}[CALLBACK]${colors.reset} Результат: ${result}`);
        callback(null, result);
    }, 1000);
}

// Пример 2: Колбэк с ошибкой
function validateInput(input, callback) {
    console.log(`${colors.yellow}[VALIDATION]${colors.reset} Проверка: ${input}`);
    
    setTimeout(() => {
        if (typeof input !== 'string') {
            const error = new Error('Input must be a string');
            console.log(`${colors.red}[ERROR]${colors.reset} ${error.message}`);
            return callback(error);
        }
        
        console.log(`${colors.green}[VALIDATION]${colors.reset} Валидация пройдена`);
        callback(null, input);
    }, 500);
}

// Пример 3: Цепочка колбэков (Callback Hell)
function step1(data, callback) {
    console.log(`${colors.magenta}[STEP 1]${colors.reset} Начало обработки`);
    setTimeout(() => {
        callback(null, data + ' -> Step1');
    }, 300);
}

function step2(data, callback) {
    console.log(`${colors.magenta}[STEP 2]${colors.reset} Промежуточная обработка`);
    setTimeout(() => {
        callback(null, data + ' -> Step2');
    }, 200);
}

function step3(data, callback) {
    console.log(`${colors.magenta}[STEP 3]${colors.reset} Финальная обработка`);
    setTimeout(() => {
        callback(null, data + ' -> Step3');
    }, 400);
}

// Демонстрация
console.log(`${colors.bright}1. Простой колбэк:${colors.reset}`);
processData('hello world', (err, result) => {
    if (err) {
        console.error(`${colors.red}Ошибка:${colors.reset}`, err.message);
        return;
    }
    console.log(`${colors.green}Финальный результат:${colors.reset} ${result}\n`);
});

setTimeout(() => {
    console.log(`${colors.bright}2. Колбэк с валидацией:${colors.reset}`);
    validateInput(123, (err, result) => {
        if (err) {
            console.error(`${colors.red}Ошибка валидации:${colors.reset}`, err.message);
            return;
        }
        console.log(`${colors.green}Валидация успешна:${colors.reset} ${result}\n`);
    });
}, 1500);

setTimeout(() => {
    console.log(`${colors.bright}3. Цепочка колбэков (Callback Hell):${colors.reset}`);
    step1('Initial', (err, result1) => {
        if (err) return console.error(err);
        
        step2(result1, (err, result2) => {
            if (err) return console.error(err);
            
            step3(result2, (err, result3) => {
                if (err) return console.error(err);
                console.log(`${colors.green}Цепочка завершена:${colors.reset} ${result3}\n`);
            });
        });
    });
}, 3000);
