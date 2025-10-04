
/// <reference path="./ambient-declarations.d.ts" />

// Import the global variables script to make them available
import '../library/global-vars';

// Import regular TypeScript declarations
import { UserService, UserProfile, calculateTotal } from './regular-declarations';

// ==========================================
// USAGE EXAMPLES
// ==========================================

// Using ambient declarations (with global variables that CANNOT be imported)
function useAmbientDeclarations(): void {
    console.log('=== AMBIENT DECLARATIONS DEMO ===');
    console.log('(These variables CANNOT be imported - they require ambient declarations)');
    
    // 1. Using ambient global variables (CANNOT be imported)
    console.log('App Version:', APP_VERSION);
    console.log('Is Development:', IS_DEVELOPMENT);
    console.log('API Endpoints:', API_ENDPOINTS);
    
    // 2. Using ambient global functions (CANNOT be imported)
    const legacyResult = legacyGlobalFunction('Hello from ambient!');
    console.log('Legacy function result:', legacyResult);
    
    // 3. Using ambient jQuery-like function (CANNOT be imported)
    $('#myDiv').hide();
    $('#myDiv').show();
    $('#myDiv').text('New text content');
    const currentText = $('#myDiv').text();
    console.log('Current text:', currentText);
    
    // 4. Using ambient helper function (CANNOT be imported)
    const data = [{ id: 1, name: 'Test' }, { id: 2, name: 'Test2' }];
    const processedData = legacyHelperFunction(data);
    console.log('Processed data:', processedData);
}

// Using regular TypeScript declarations
function useRegularDeclarations(): void {
    const userService = new UserService('https://api.example.com');
    
    const items = [
        { price: 10.99, quantity: 2 },
        { price: 5.50, quantity: 1 }
    ];
    
    const total = calculateTotal(items);
    console.log('Total:', total);
    
    userService.createUser({
        username: 'john_doe',
        preferences: {
            theme: 'dark',
            language: 'en'
        }
    }).then(user => {
        console.log('Created user:', user);
    });
}

// ==========================================
// KEY DIFFERENCES DEMONSTRATION
// ==========================================

/**
 * КЛЮЧЕВЫЕ РАЗЛИЧИЯ:
 * 
 * 1. AMBIENT DECLARATIONS (declare) - ТОЛЬКО для глобальных переменных:
 *    - Описывают глобальные переменные/функции, которые НЕЛЬЗЯ импортировать
 *    - Используются для: window.$, global переменные, legacy библиотеки
 *    - НЕ содержат реализацию (только описания типов)
 *    - Используются ТОЛЬКО для проверки типов
 *    - НЕ генерируют JavaScript код
 *    - Используются с ключевым словом 'declare'
 *    - НУЖНЫ ТОЛЬКО когда нельзя что-то импортировать
 * 
 * 2. REGULAR DECLARATIONS - для всего остального:
 *    - Определяют новый TypeScript/JavaScript код
 *    - Можно импортировать/экспортировать нормально
 *    - Содержат реализацию
 *    - Генерируют JavaScript код
 *    - Используются для проверки типов И выполнения
 *    - Не требуют специального ключевого слова
 * 
 * 3. КОГДА ИСПОЛЬЗОВАТЬ AMBIENT DECLARATIONS:
 *    - Глобальные переменные (window.APP_VERSION, global.API_URL)
 *    - Legacy библиотеки загруженные через <script> теги
 *    - Сторонние библиотеки без поддержки TypeScript
 *    - Browser APIs (window, document, etc.)
 *    - Node.js глобалы (process, Buffer, etc.)
 * 
 * ВАЖНО: Если можно импортировать - НЕ используйте ambient declarations!
 */

// Export for potential use in other modules
export {
    UserService,
    UserProfile,
    calculateTotal,
    useAmbientDeclarations,
    useRegularDeclarations
};
