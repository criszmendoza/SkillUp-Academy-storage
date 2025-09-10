/**
 * Curso de Storage en JavaScript/TypeScript
 * 
 * Este es el punto de entrada principal del curso.
 * Aquí se ejecutan todos los ejemplos y demostraciones.
 */

import { MemoryStorageDemo } from './modules/01-memory-storage';
import { BrowserStorageDemo } from './modules/02-browser-storage';
import { FileSystemDemo } from './modules/03-filesystem-storage';
import { DatabaseDemo } from './modules/04-database-storage';
import { AdvancedPatternsDemo } from './modules/05-advanced-patterns';

async function runCourse() {
  console.log('🚀 Iniciando Curso de Storage en JavaScript/TypeScript\n');
  
  try {
    // Módulo 1: Memory Storage
    console.log('📚 MÓDULO 1: Memory Storage');
    console.log('================================');
    await MemoryStorageDemo.run();
    
    console.log('\n📚 MÓDULO 2: Browser Storage');
    console.log('================================');
    await BrowserStorageDemo.run();
    
    console.log('\n📚 MÓDULO 3: File System Storage');
    console.log('================================');
    await FileSystemDemo.run();
    
    console.log('\n📚 MÓDULO 4: Database Storage');
    console.log('================================');
    await DatabaseDemo.run();
    
    console.log('\n📚 MÓDULO 5: Advanced Patterns');
    console.log('================================');
    await AdvancedPatternsDemo.run();
    
    console.log('\n✅ Curso completado exitosamente!');
    
  } catch (error) {
    console.error('❌ Error durante la ejecución del curso:', error);
  }
}

// Ejecutar el curso
if (require.main === module) {
  runCourse();
}

export { runCourse };