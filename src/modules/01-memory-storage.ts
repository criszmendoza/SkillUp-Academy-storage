/**
 * MÓDULO 1: Memory Storage
 * 
 * Este módulo explica los conceptos fundamentales de almacenamiento en memoria:
 * - RAM vs Disk
 * - Volatilidad de datos
 * - Gestión de memoria en JavaScript
 * - Buffers y ArrayBuffers
 * - Garbage Collection
 */

import { performance } from 'perf_hooks';

export class MemoryStorageDemo {
  
  /**
   * Demuestra la diferencia entre memoria volátil y persistente
   */
  static async demonstrateVolatility() {
    console.log('🔍 Demostrando volatilidad de memoria...\n');
    
    // Crear datos en memoria
    const dataInMemory = {
      timestamp: Date.now(),
      data: 'Este dato se perderá cuando el proceso termine',
      largeArray: new Array(1000000).fill('x')
    };
    
    console.log('✅ Datos creados en memoria:');
    console.log(`   - Timestamp: ${dataInMemory.timestamp}`);
    console.log(`   - Tamaño del array: ${dataInMemory.largeArray.length} elementos`);
    console.log(`   - Uso de memoria aproximado: ${this.estimateMemoryUsage(dataInMemory)} MB`);
    
    // Simular pérdida de datos al terminar el proceso
    console.log('\n⚠️  Si el proceso termina ahora, todos estos datos se perderán');
    console.log('   Esto es porque están almacenados en RAM (memoria volátil)');
  }
  
  /**
   * Demuestra el uso de Buffers para manejo eficiente de datos binarios
   */
  static async demonstrateBuffers() {
    console.log('\n🔍 Demostrando Buffers y ArrayBuffers...\n');
    
    // Crear un Buffer (Node.js)
    const buffer = Buffer.alloc(1024); // 1KB
    buffer.write('Hola mundo desde un Buffer!', 'utf8');
    
    console.log('✅ Buffer creado:');
    console.log(`   - Tamaño: ${buffer.length} bytes`);
    console.log(`   - Contenido: ${buffer.toString('utf8', 0, 30)}...`);
    console.log(`   - Primeros 10 bytes (hex): ${buffer.subarray(0, 10).toString('hex')}`);
    
    // Crear un ArrayBuffer (JavaScript estándar)
    const arrayBuffer = new ArrayBuffer(256);
    const uint8Array = new Uint8Array(arrayBuffer);
    
    // Llenar con datos
    for (let i = 0; i < uint8Array.length; i++) {
      uint8Array[i] = i % 256;
    }
    
    console.log('\n✅ ArrayBuffer creado:');
    console.log(`   - Tamaño: ${arrayBuffer.byteLength} bytes`);
    console.log(`   - Primeros 10 valores: ${Array.from(uint8Array.slice(0, 10)).join(', ')}`);
  }
  
  /**
   * Demuestra el rendimiento de diferentes operaciones de memoria
   */
  static async demonstrateMemoryPerformance() {
    console.log('\n🔍 Demostrando rendimiento de memoria...\n');
    
    const sizes = [1000, 10000, 100000, 1000000];
    
    for (const size of sizes) {
      console.log(`📊 Probando con ${size.toLocaleString()} elementos:`);
      
      // Crear array
      const startCreate = performance.now();
      const array = new Array(size).fill(0).map((_, i) => i);
      const endCreate = performance.now();
      
      // Acceso secuencial
      const startSequential = performance.now();
      let sum = 0;
      for (let i = 0; i < array.length; i++) {
        sum += array[i];
      }
      const endSequential = performance.now();
      
      // Acceso aleatorio
      const startRandom = performance.now();
      let randomSum = 0;
      for (let i = 0; i < 1000; i++) {
        randomSum += array[Math.floor(Math.random() * array.length)];
      }
      const endRandom = performance.now();
      
      console.log(`   - Creación: ${(endCreate - startCreate).toFixed(2)}ms`);
      console.log(`   - Acceso secuencial: ${(endSequential - startSequential).toFixed(2)}ms`);
      console.log(`   - Acceso aleatorio (1000 ops): ${(endRandom - startRandom).toFixed(2)}ms`);
      console.log(`   - Uso de memoria: ~${this.estimateMemoryUsage(array)} MB\n`);
    }
  }
  
  /**
   * Demuestra el concepto de Garbage Collection
   */
  static async demonstrateGarbageCollection() {
    console.log('🔍 Demostrando Garbage Collection...\n');
    
    console.log('✅ Creando objetos grandes en memoria...');
    
    // Crear objetos grandes
    const largeObjects = [];
    for (let i = 0; i < 100; i++) {
      largeObjects.push({
        id: i,
        data: new Array(10000).fill(`objeto-${i}`),
        timestamp: Date.now()
      });
    }
    
    console.log(`   - Objetos creados: ${largeObjects.length}`);
    console.log(`   - Uso de memoria estimado: ${this.estimateMemoryUsage(largeObjects)} MB`);
    
    // Liberar referencias
    console.log('\n🗑️  Liberando referencias...');
    largeObjects.length = 0; // Limpiar array
    
    console.log('   - Referencias liberadas');
    console.log('   - Los objetos ahora son elegibles para Garbage Collection');
    console.log('   - La memoria se liberará automáticamente cuando el GC se ejecute');
  }
  
  /**
   * Demuestra el uso de WeakMap y WeakSet para gestión de memoria
   */
  static async demonstrateWeakReferences() {
    console.log('\n🔍 Demostrando referencias débiles (WeakMap/WeakSet)...\n');
    
    // WeakMap - no impide que los objetos sean recolectados
    const weakMap = new WeakMap();
    const weakSet = new WeakSet();
    
    // Crear objetos temporales
    const obj1 = { id: 1, data: 'temporal' };
    const obj2 = { id: 2, data: 'temporal' };
    
    weakMap.set(obj1, 'valor asociado');
    weakSet.add(obj2);
    
    console.log('✅ Objetos agregados a WeakMap y WeakSet');
    console.log('   - WeakMap tiene entrada:', weakMap.has(obj1));
    console.log('   - WeakSet tiene entrada:', weakSet.has(obj2));
    
    // Los objetos pueden ser recolectados aunque estén en WeakMap/WeakSet
    console.log('\n⚠️  Los objetos pueden ser recolectados por GC');
    console.log('   - WeakMap/WeakSet no mantienen referencias fuertes');
    console.log('   - Útil para metadatos sin afectar el ciclo de vida del objeto');
  }
  
  /**
   * Ejecuta todas las demostraciones del módulo
   */
  static async run() {
    await this.demonstrateVolatility();
    await this.demonstrateBuffers();
    await this.demonstrateMemoryPerformance();
    await this.demonstrateGarbageCollection();
    await this.demonstrateWeakReferences();
  }
  
  /**
   * Estima el uso de memoria de un objeto (aproximado)
   */
  private static estimateMemoryUsage(obj: any): number {
    const jsonString = JSON.stringify(obj);
    return Math.round((jsonString.length * 2) / 1024 / 1024 * 100) / 100; // MB
  }
}