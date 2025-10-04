# TypeScript Tasks

## Задача 1: Ambient Declarations vs Regular Declarations

### Описание
Изучить разницу между ambient declarations и обычными TypeScript declarations, создать практический пример использования.

### Что реализовано

#### Файлы:
- `ambient-declarations-example.ts` - основные примеры ambient и regular declarations
- `external-library.js` - реальная JavaScript библиотека для демонстрации
- `demo.ts` - демонстрационный файл для запуска примеров

**Ambient Declarations (declare keyword):**
- Ambient variable declaration - `declare const GLOBAL_CONFIG`
- Ambient function declaration - `declare function externalLibraryFunction`
- Ambient module declaration - `declare module './external-library'`
- Ambient namespace declaration - `declare namespace MyGlobalLibrary`

**Regular TypeScript Declarations:**
- Regular interface declaration - `interface UserProfile`
- Regular class declaration - `class UserService`
- Regular function declaration - `function calculateTotal`

**Реальная библиотека (`external-library.js`):**
- Класс `ExternalLibrary` с методами инициализации и обработки данных
- Глобальная функция `externalLibraryFunction`
- Глобальная конфигурация `GLOBAL_CONFIG`
- Глобальный namespace `MyGlobalLibrary` с методами работы с пользователями

### Ключевые различия

1. **Ambient Declarations (declare):**
   - Описывают существующий JavaScript код/библиотеки
   - Не содержат реализации
   - Используются только для проверки типов
   - Не генерируют JavaScript код
   - Используются с ключевым словом `declare`

2. **Regular Declarations:**
   - Определяют новый TypeScript/JavaScript код
   - Содержат реализацию
   - Генерируют JavaScript код
   - Используются для проверки типов и выполнения в runtime
   - Не требуют специального ключевого слова

### Практические примеры использования

- Использование ambient declarations для работы с внешними библиотеками
- Создание типизированных сервисов с regular declarations
- Демонстрация разницы в компиляции и использовании

### Как запустить

```bash
# Установка зависимостей
npm install

# Запуск демо (рекомендуется)
npm run demo

# Или напрямую с ts-node
ts-node demo.ts

# Компиляция и запуск
npm run build
npm start

# Проверка типов
npm run type-check
```

### Что происходит в демо

1. **Ambient Declarations**: Использует реальную JavaScript библиотеку через ambient declarations
2. **Regular Declarations**: Использует обычные TypeScript классы и функции
3. Показывает разницу в использовании и компиляции

### Следующие задачи

1. Module resolution - изучение теории и практическое применение
2. Создание примеров использования различных стратегий разрешения модулей
