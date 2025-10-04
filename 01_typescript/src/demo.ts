/**
 * Demo file to demonstrate ambient declarations vs regular declarations
 */

import { useAmbientDeclarations, useRegularDeclarations } from './ambient-declarations-example';

async function runDemo(): Promise<void> {
    console.log('='.repeat(60));
    console.log('TYPESCRIPT AMBIENT DECLARATIONS DEMO');
    console.log('='.repeat(60));
    
    console.log('\n1. Using Ambient Declarations:');
    console.log('-'.repeat(40));
    await useAmbientDeclarations();
    
    console.log('\n2. Using Regular TypeScript Declarations:');
    console.log('-'.repeat(40));
    useRegularDeclarations();
    
    console.log('\n' + '='.repeat(60));
    console.log('DEMO COMPLETED');
    console.log('='.repeat(60));
}

// Run the demo
if (require.main === module) {
    runDemo().catch(console.error);
}

export { runDemo };
