# Примеры параллельного программирования

Простые примеры для изучения концепций параллельного программирования в Node.js.

## Файлы

- `simple-worker-threads.js` - Демонстрация Worker Threads
- `simple-child-processes.js` - Демонстрация дочерних процессов  
- `simple-cluster.js` - Демонстрация кластера
- `run-all.js` - Запуск всех примеров

## Использование

```bash
# Отдельные примеры
node simple-worker-threads.js
node simple-child-processes.js
node simple-cluster.js

# Все примеры
node run-all.js
```

## Что делает каждый пример

**Worker Threads**: Вычисляет сумму от 1 до 1,000,000 в отдельном потоке
**Child Processes**: Выполняет команды `dir` и `echo`
**Cluster**: Создает HTTP сервер с несколькими процессами

## Ключевые концепции

- Worker Threads: CPU-интенсивные задачи в отдельных потоках
- Child Processes: Выполнение внешних команд
- Cluster: Многопроцессный сервер с использованием всех ядер CPU
