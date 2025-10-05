import { spawn, exec } from 'child_process';

console.log('=== Дочерние процессы ===\n');

console.log('1. spawn() - команда dir:');
const dirProcess = spawn('dir', ['/b'], { shell: true });

dirProcess.stdout.on('data', (data) => {
    console.log(data.toString());
});

dirProcess.stderr.on('data', (data) => {
    console.error('Ошибка:', data.toString());
});

dirProcess.on('close', (code) => {
    console.log(`dir завершен с кодом: ${code}\n`);
    runExecExample();
});

function runExecExample() {
    console.log('2. exec() - команда echo:');
    
    exec('echo "Привет из дочернего процесса!"', (error, stdout, stderr) => {
        if (error) {
            console.error('Ошибка команды:', error);
            return;
        }
        
        if (stderr) {
            console.error('stderr:', stderr);
            return;
        }
        
        console.log(stdout);
        console.log('=== Готово ===');
    });
}
