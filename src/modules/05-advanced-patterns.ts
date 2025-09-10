/**
 * MÓDULO 5: Advanced Patterns
 * 
 * Este módulo explica patrones avanzados de storage:
 * - Caching y estrategias de cache
 * - Serialización y deserialización
 * - Compresión de datos
 * - Patrones de persistencia
 * - Optimización de rendimiento
 */

import * as fs from 'fs';
import * as path from 'path';
import { gzip, gunzip } from 'zlib';
import { promisify } from 'util';

const gzipAsync = promisify(gzip);
const gunzipAsync = promisify(gunzip);

export class AdvancedPatternsDemo {
  
  /**
   * Demuestra estrategias de caching
   */
  static async demonstrateCachingStrategies() {
    console.log('🔍 Demostrando estrategias de caching...\n');
    
    // Cache en memoria simple
    class SimpleCache<T> {
      private cache = new Map<string, { data: T; timestamp: number; ttl: number }>();
      
      set(key: string, data: T, ttl: number = 60000): void {
        this.cache.set(key, {
          data,
          timestamp: Date.now(),
          ttl
        });
      }
      
      get(key: string): T | null {
        const item = this.cache.get(key);
        if (!item) return null;
        
        if (Date.now() - item.timestamp > item.ttl) {
          this.cache.delete(key);
          return null;
        }
        
        return item.data;
      }
      
      clear(): void {
        this.cache.clear();
      }
      
      size(): number {
        return this.cache.size;
      }
    }
    
    const cache = new SimpleCache<string>();
    
    // Simular operación costosa
    const expensiveOperation = async (key: string): Promise<string> => {
      console.log(`   - Ejecutando operación costosa para: ${key}`);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simular delay
      return `Resultado para ${key} - ${Date.now()}`;
    };
    
    // Función con cache
    const getCachedData = async (key: string): Promise<string> => {
      let result = cache.get(key);
      if (!result) {
        result = await expensiveOperation(key);
        cache.set(key, result, 5000); // TTL de 5 segundos
      } else {
        console.log(`   - Cache hit para: ${key}`);
      }
      return result;
    };
    
    console.log('✅ Probando cache en memoria:');
    
    // Primera llamada (cache miss)
    const start1 = Date.now();
    const result1 = await getCachedData('test-key');
    const time1 = Date.now() - start1;
    console.log(`   - Primera llamada: ${time1}ms - ${result1}`);
    
    // Segunda llamada (cache hit)
    const start2 = Date.now();
    const result2 = await getCachedData('test-key');
    const time2 = Date.now() - start2;
    console.log(`   - Segunda llamada: ${time2}ms - ${result2}`);
    
    // Tercera llamada después de TTL
    console.log('\n   - Esperando TTL...');
    await new Promise(resolve => setTimeout(resolve, 6000));
    
    const start3 = Date.now();
    const result3 = await getCachedData('test-key');
    const time3 = Date.now() - start3;
    console.log(`   - Tercera llamada (después de TTL): ${time3}ms - ${result3}`);
    
    console.log(`\n📊 Estadísticas del cache: ${cache.size()} elementos`);
  }
  
  /**
   * Demuestra serialización y deserialización
   */
  static async demonstrateSerialization() {
    console.log('\n🔍 Demostrando serialización y deserialización...\n');
    
    // Datos complejos para serializar
    const complexData = {
      user: {
        id: 1,
        name: 'Juan Pérez',
        email: 'juan@ejemplo.com',
        preferences: {
          theme: 'dark',
          language: 'es',
          notifications: true
        },
        lastLogin: new Date(),
        tags: ['premium', 'developer', 'admin']
      },
      orders: [
        { id: 1, product: 'Laptop', price: 15000, date: new Date() },
        { id: 2, product: 'Mouse', price: 500, date: new Date() }
      ],
      metadata: {
        version: '1.0.0',
        created: new Date(),
        checksum: 'abc123def456'
      }
    };
    
    console.log('✅ Datos originales:');
    console.log(`   - Usuario: ${complexData.user.name}`);
    console.log(`   - Órdenes: ${complexData.orders.length}`);
    console.log(`   - Versión: ${complexData.metadata.version}`);
    
    // Serialización JSON
    console.log('\n✅ Serialización JSON:');
    const jsonString = JSON.stringify(complexData, null, 2);
    console.log(`   - Tamaño: ${jsonString.length} caracteres`);
    console.log(`   - Primeros 100 caracteres: ${jsonString.substring(0, 100)}...`);
    
    // Deserialización JSON
    const deserializedData = JSON.parse(jsonString);
    console.log(`   - Deserialización exitosa: ${deserializedData.user.name}`);
    
    // Serialización personalizada
    console.log('\n✅ Serialización personalizada:');
    const customSerializer = {
      serialize: (obj: any): string => {
        return JSON.stringify(obj, (key, value) => {
          if (value instanceof Date) {
            return { __type: 'Date', value: value.toISOString() };
          }
          return value;
        });
      },
      
      deserialize: (str: string): any => {
        return JSON.parse(str, (key, value) => {
          if (value && typeof value === 'object' && value.__type === 'Date') {
            return new Date(value.value);
          }
          return value;
        });
      }
    };
    
    const customSerialized = customSerializer.serialize(complexData);
    const customDeserialized = customSerializer.deserialize(customSerialized);
    
    console.log(`   - Serialización personalizada: ${customSerialized.length} caracteres`);
    console.log(`   - Fecha deserializada: ${customDeserialized.user.lastLogin instanceof Date}`);
    
    // Comparación de rendimiento
    console.log('\n📊 Comparación de rendimiento:');
    const iterations = 1000;
    
    const startJSON = Date.now();
    for (let i = 0; i < iterations; i++) {
      JSON.stringify(complexData);
    }
    const timeJSON = Date.now() - startJSON;
    
    const startCustom = Date.now();
    for (let i = 0; i < iterations; i++) {
      customSerializer.serialize(complexData);
    }
    const timeCustom = Date.now() - startCustom;
    
    console.log(`   - JSON: ${timeJSON}ms para ${iterations} iteraciones`);
    console.log(`   - Personalizada: ${timeCustom}ms para ${iterations} iteraciones`);
  }
  
  /**
   * Demuestra compresión de datos
   */
  static async demonstrateCompression() {
    console.log('\n🔍 Demostrando compresión de datos...\n');
    
    // Datos de prueba
    const largeData = {
      logs: Array.from({ length: 1000 }, (_, i) => ({
        id: i,
        timestamp: new Date(Date.now() - i * 1000).toISOString(),
        level: ['INFO', 'WARN', 'ERROR'][i % 3],
        message: `Log message ${i} - This is a sample log entry with some data`,
        metadata: {
          userId: Math.floor(Math.random() * 100),
          sessionId: `sess_${Math.random().toString(36).substr(2, 9)}`,
          requestId: `req_${Math.random().toString(36).substr(2, 9)}`
        }
      })),
      summary: {
        totalLogs: 1000,
        errorCount: 333,
        warningCount: 333,
        infoCount: 334
      }
    };
    
    const jsonString = JSON.stringify(largeData);
    const originalSize = Buffer.byteLength(jsonString, 'utf8');
    
    console.log('✅ Datos originales:');
    console.log(`   - Tamaño: ${originalSize} bytes`);
    console.log(`   - Logs: ${largeData.logs.length}`);
    
    // Compresión GZIP
    console.log('\n✅ Compresión GZIP:');
    const compressed = await gzipAsync(jsonString);
    const compressedSize = compressed.length;
    const compressionRatio = ((originalSize - compressedSize) / originalSize * 100).toFixed(2);
    
    console.log(`   - Tamaño comprimido: ${compressedSize} bytes`);
    console.log(`   - Ratio de compresión: ${compressionRatio}%`);
    console.log(`   - Ahorro: ${originalSize - compressedSize} bytes`);
    
    // Descompresión
    const decompressed = await gunzipAsync(compressed);
    const decompressedString = decompressed.toString('utf8');
    const decompressedData = JSON.parse(decompressedString);
    
    console.log(`   - Descompresión exitosa: ${decompressedData.logs.length} logs`);
    console.log(`   - Datos idénticos: ${jsonString === decompressedString}`);
    
    // Comparación de rendimiento
    console.log('\n📊 Comparación de rendimiento:');
    const iterations = 100;
    
    const startOriginal = Date.now();
    for (let i = 0; i < iterations; i++) {
      JSON.stringify(largeData);
    }
    const timeOriginal = Date.now() - startOriginal;
    
    const startCompressed = Date.now();
    for (let i = 0; i < iterations; i++) {
      await gzipAsync(JSON.stringify(largeData));
    }
    const timeCompressed = Date.now() - startCompressed;
    
    console.log(`   - Sin compresión: ${timeOriginal}ms para ${iterations} iteraciones`);
    console.log(`   - Con compresión: ${timeCompressed}ms para ${iterations} iteraciones`);
    console.log(`   - Overhead: ${((timeCompressed - timeOriginal) / timeOriginal * 100).toFixed(2)}%`);
  }
  
  /**
   * Demuestra patrones de persistencia
   */
  static async demonstratePersistencePatterns() {
    console.log('\n🔍 Demostrando patrones de persistencia...\n');
    
    // Patrón Repository
    interface Repository<T> {
      save(entity: T): Promise<T>;
      findById(id: string): Promise<T | null>;
      findAll(): Promise<T[]>;
      delete(id: string): Promise<boolean>;
    }
    
    class FileRepository<T> implements Repository<T> {
      private filePath: string;
      
      constructor(filePath: string) {
        this.filePath = filePath;
      }
      
      async save(entity: T): Promise<T> {
        const entities = await this.loadEntities();
        entities.push(entity);
        await this.saveEntities(entities);
        return entity;
      }
      
      async findById(id: string): Promise<T | null> {
        const entities = await this.loadEntities();
        return entities.find((entity: any) => entity.id === id) || null;
      }
      
      async findAll(): Promise<T[]> {
        return await this.loadEntities();
      }
      
      async delete(id: string): Promise<boolean> {
        const entities = await this.loadEntities();
        const filtered = entities.filter((entity: any) => entity.id !== id);
        if (filtered.length === entities.length) return false;
        
        await this.saveEntities(filtered);
        return true;
      }
      
      private async loadEntities(): Promise<T[]> {
        try {
          const data = fs.readFileSync(this.filePath, 'utf8');
          return JSON.parse(data);
        } catch (error) {
          return [];
        }
      }
      
      private async saveEntities(entities: T[]): Promise<void> {
        fs.writeFileSync(this.filePath, JSON.stringify(entities, null, 2));
      }
    }
    
    // Patrón Unit of Work
    class UnitOfWork {
      private repositories = new Map<string, Repository<any>>();
      private changes = new Map<string, any[]>();
      
      registerRepository<T>(name: string, repository: Repository<T>): void {
        this.repositories.set(name, repository);
        this.changes.set(name, []);
      }
      
      async saveChanges(): Promise<void> {
        for (const [name, repository] of this.repositories) {
          const changes = this.changes.get(name) || [];
          for (const change of changes) {
            await repository.save(change);
          }
          this.changes.set(name, []);
        }
      }
      
      add<T>(repositoryName: string, entity: T): void {
        const changes = this.changes.get(repositoryName) || [];
        changes.push(entity);
        this.changes.set(repositoryName, changes);
      }
    }
    
    // Demostración
    console.log('✅ Patrón Repository:');
    const userRepo = new FileRepository<any>(path.join(__dirname, '../../data/users.json'));
    
    const user1 = { id: '1', name: 'Ana', email: 'ana@ejemplo.com' };
    const user2 = { id: '2', name: 'Carlos', email: 'carlos@ejemplo.com' };
    
    await userRepo.save(user1);
    await userRepo.save(user2);
    
    const allUsers = await userRepo.findAll();
    console.log(`   - Usuarios guardados: ${allUsers.length}`);
    
    const foundUser = await userRepo.findById('1');
    console.log(`   - Usuario encontrado: ${foundUser?.name}`);
    
    console.log('\n✅ Patrón Unit of Work:');
    const uow = new UnitOfWork();
    uow.registerRepository('users', userRepo);
    
    uow.add('users', { id: '3', name: 'María', email: 'maria@ejemplo.com' });
    uow.add('users', { id: '4', name: 'Pedro', email: 'pedro@ejemplo.com' });
    
    console.log('   - Cambios pendientes en UoW');
    await uow.saveChanges();
    console.log('   - Cambios guardados');
    
    const finalUsers = await userRepo.findAll();
    console.log(`   - Total de usuarios: ${finalUsers.length}`);
    
    // Limpiar archivos de prueba
    const testFiles = ['users.json'];
    for (const file of testFiles) {
      const filePath = path.join(__dirname, '../../data', file);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    console.log('   - Archivos de prueba eliminados');
  }
  
  /**
   * Demuestra optimización de rendimiento
   */
  static async demonstratePerformanceOptimization() {
    console.log('\n🔍 Demostrando optimización de rendimiento...\n');
    
    // Lazy Loading
    class LazyLoader<T> {
      private value: T | null = null;
      private loader: () => Promise<T>;
      
      constructor(loader: () => Promise<T>) {
        this.loader = loader;
      }
      
      async get(): Promise<T> {
        if (this.value === null) {
          console.log('   - Cargando valor perezosamente...');
          this.value = await this.loader();
        }
        return this.value;
      }
    }
    
    const lazyData = new LazyLoader(async () => {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simular carga costosa
      return { data: 'Datos cargados perezosamente', timestamp: Date.now() };
    });
    
    console.log('✅ Lazy Loading:');
    const start1 = Date.now();
    const result1 = await lazyData.get();
    const time1 = Date.now() - start1;
    console.log(`   - Primera carga: ${time1}ms - ${result1.data}`);
    
    const start2 = Date.now();
    const result2 = await lazyData.get();
    const time2 = Date.now() - start2;
    console.log(`   - Segunda carga: ${time2}ms - ${result2.data}`);
    
    // Batching
    class BatchProcessor<T> {
      private batch: T[] = [];
      private batchSize: number;
      private processor: (items: T[]) => Promise<void>;
      private timeout: NodeJS.Timeout | null = null;
      
      constructor(batchSize: number, processor: (items: T[]) => Promise<void>) {
        this.batchSize = batchSize;
        this.processor = processor;
      }
      
      async add(item: T): Promise<void> {
        this.batch.push(item);
        
        if (this.batch.length >= this.batchSize) {
          await this.flush();
        } else if (this.timeout === null) {
          this.timeout = setTimeout(() => this.flush(), 1000); // Flush después de 1 segundo
        }
      }
      
      async flush(): Promise<void> {
        if (this.batch.length === 0) return;
        
        const items = [...this.batch];
        this.batch = [];
        
        if (this.timeout) {
          clearTimeout(this.timeout);
          this.timeout = null;
        }
        
        await this.processor(items);
      }
    }
    
    console.log('\n✅ Batching:');
    const batchProcessor = new BatchProcessor<number>(5, async (items) => {
      console.log(`   - Procesando lote de ${items.length} elementos: ${items.join(', ')}`);
      await new Promise(resolve => setTimeout(resolve, 100)); // Simular procesamiento
    });
    
    // Agregar elementos
    for (let i = 1; i <= 12; i++) {
      await batchProcessor.add(i);
    }
    
    // Flush final
    await batchProcessor.flush();
    
    // Connection Pooling (simulado)
    class ConnectionPool {
      private connections: any[] = [];
      private maxConnections: number;
      private availableConnections: any[] = [];
      
      constructor(maxConnections: number = 5) {
        this.maxConnections = maxConnections;
      }
      
      async getConnection(): Promise<any> {
        if (this.availableConnections.length > 0) {
          return this.availableConnections.pop();
        }
        
        if (this.connections.length < this.maxConnections) {
          const connection = { id: Math.random().toString(36).substr(2, 9) };
          this.connections.push(connection);
          return connection;
        }
        
        // Esperar hasta que haya una conexión disponible
        return new Promise((resolve) => {
          const checkAvailable = () => {
            if (this.availableConnections.length > 0) {
              resolve(this.availableConnections.pop());
            } else {
              setTimeout(checkAvailable, 10);
            }
          };
          checkAvailable();
        });
      }
      
      releaseConnection(connection: any): void {
        this.availableConnections.push(connection);
      }
    }
    
    console.log('\n✅ Connection Pooling:');
    const pool = new ConnectionPool(3);
    
    const connections = [];
    for (let i = 0; i < 5; i++) {
      const conn = await pool.getConnection();
      connections.push(conn);
      console.log(`   - Conexión obtenida: ${conn.id}`);
    }
    
    // Liberar conexiones
    for (const conn of connections) {
      pool.releaseConnection(conn);
      console.log(`   - Conexión liberada: ${conn.id}`);
    }
  }
  
  /**
   * Demuestra mejores prácticas para patrones avanzados
   */
  static async demonstrateBestPractices() {
    console.log('\n🔍 Demostrando mejores prácticas...\n');
    
    console.log('✅ Mejores prácticas para patrones avanzados:');
    console.log('\n   1. Caching:');
    console.log('      - Implementar TTL apropiado');
    console.log('      - Usar estrategias de invalidación');
    console.log('      - Monitorear hit/miss ratios');
    console.log('      - Considerar cache distribuido para aplicaciones escalables');
    
    console.log('\n   2. Serialización:');
    console.log('      - Elegir formato apropiado (JSON, MessagePack, Protocol Buffers)');
    console.log('      - Manejar versiones de esquema');
    console.log('      - Validar datos deserializados');
    console.log('      - Considerar compresión para datos grandes');
    
    console.log('\n   3. Compresión:');
    console.log('      - Evaluar trade-off entre CPU y espacio');
    console.log('      - Usar algoritmos apropiados (GZIP, Brotli, LZ4)');
    console.log('      - Considerar compresión asíncrona para datos grandes');
    console.log('      - Implementar fallback para datos no comprimibles');
    
    console.log('\n   4. Patrones de persistencia:');
    console.log('      - Usar Repository pattern para abstracción');
    console.log('      - Implementar Unit of Work para transacciones');
    console.log('      - Separar lógica de negocio de persistencia');
    console.log('      - Usar interfaces para desacoplar implementaciones');
    
    console.log('\n   5. Optimización de rendimiento:');
    console.log('      - Implementar lazy loading cuando sea apropiado');
    console.log('      - Usar batching para operaciones múltiples');
    console.log('      - Implementar connection pooling');
    console.log('      - Monitorear y medir rendimiento');
    
    console.log('\n   6. Monitoreo y logging:');
    console.log('      - Implementar métricas de rendimiento');
    console.log('      - Logear operaciones críticas');
    console.log('      - Usar herramientas de profiling');
    console.log('      - Implementar alertas para problemas de rendimiento');
  }
  
  /**
   * Ejecuta todas las demostraciones del módulo
   */
  static async run() {
    await this.demonstrateCachingStrategies();
    await this.demonstrateSerialization();
    await this.demonstrateCompression();
    await this.demonstratePersistencePatterns();
    await this.demonstratePerformanceOptimization();
    await this.demonstrateBestPractices();
  }
}