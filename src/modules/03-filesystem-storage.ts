/**
 * MÓDULO 3: File System Storage
 * 
 * Este módulo explica el almacenamiento en sistema de archivos:
 * - File System API de Node.js
 * - Streams para manejo eficiente de datos
 * - Buffers y manejo de datos binarios
 * - Persistencia en disco
 * - Operaciones asíncronas
 */

import * as fs from 'fs';
import * as path from 'path';
import { Readable, Writable, Transform } from 'stream';

export class FileSystemDemo {
  
  /**
   * Demuestra operaciones básicas de archivos
   */
  static async demonstrateBasicFileOperations() {
    console.log('🔍 Demostrando operaciones básicas de archivos...\n');
    
    const dataDir = path.join(__dirname, '../../data');
    const testFile = path.join(dataDir, 'test.txt');
    
    // Crear directorio si no existe
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
      console.log('✅ Directorio creado:', dataDir);
    }
    
    // Escribir archivo
    const content = `Hola mundo desde File System!
Timestamp: ${new Date().toISOString()}
Este es un archivo de prueba para demostrar operaciones de storage.`;
    
    fs.writeFileSync(testFile, content, 'utf8');
    console.log('✅ Archivo escrito:', testFile);
    
    // Leer archivo
    const readContent = fs.readFileSync(testFile, 'utf8');
    console.log('✅ Contenido leído:');
    console.log('   ', readContent.split('\n')[0]);
    
    // Obtener información del archivo
    const stats = fs.statSync(testFile);
    console.log('\n📊 Información del archivo:');
    console.log(`   - Tamaño: ${stats.size} bytes`);
    console.log(`   - Creado: ${stats.birthtime.toISOString()}`);
    console.log(`   - Modificado: ${stats.mtime.toISOString()}`);
    console.log(`   - Es archivo: ${stats.isFile()}`);
    console.log(`   - Es directorio: ${stats.isDirectory()}`);
    
    // Listar archivos en el directorio
    const files = fs.readdirSync(dataDir);
    console.log('\n📁 Archivos en el directorio:');
    files.forEach(file => {
      const filePath = path.join(dataDir, file);
      const fileStats = fs.statSync(filePath);
      console.log(`   - ${file} (${fileStats.size} bytes)`);
    });
  }
  
  /**
   * Demuestra el uso de streams para archivos grandes
   */
  static async demonstrateStreams() {
    console.log('\n🔍 Demostrando streams para archivos grandes...\n');
    
    const dataDir = path.join(__dirname, '../../data');
    const inputFile = path.join(dataDir, 'large-input.txt');
    const outputFile = path.join(dataDir, 'large-output.txt');
    
    // Crear archivo de entrada grande
    const largeContent = 'Línea de datos de prueba\n'.repeat(10000);
    fs.writeFileSync(inputFile, largeContent, 'utf8');
    console.log('✅ Archivo grande creado:', inputFile);
    
    // Usar streams para procesar el archivo
    const readStream = fs.createReadStream(inputFile, { encoding: 'utf8' });
    const writeStream = fs.createWriteStream(outputFile, { encoding: 'utf8' });
    
    // Transform stream para procesar línea por línea
    const transformStream = new Transform({
      objectMode: false,
      transform(chunk, encoding, callback) {
        const lines = chunk.toString().split('\n');
        const processedLines = lines.map((line: string, index: number) => 
          `Línea ${index + 1}: ${line.trim()}`
        );
        callback(null, processedLines.join('\n') + '\n');
      }
    });
    
    console.log('✅ Procesando archivo con streams...');
    
    // Conectar streams
    readStream
      .pipe(transformStream)
      .pipe(writeStream);
    
    // Esperar a que termine el procesamiento
    await new Promise((resolve: any, reject) => {
      writeStream.on('finish', resolve);
      writeStream.on('error', reject);
    });
    
    console.log('✅ Archivo procesado y guardado:', outputFile);
    
    // Verificar el resultado
    const outputStats = fs.statSync(outputFile);
    console.log(`   - Tamaño del archivo procesado: ${outputStats.size} bytes`);
    
    // Limpiar archivos temporales
    fs.unlinkSync(inputFile);
    fs.unlinkSync(outputFile);
    console.log('✅ Archivos temporales eliminados');
  }
  
  /**
   * Demuestra el manejo de datos binarios
   */
  static async demonstrateBinaryData() {
    console.log('\n🔍 Demostrando manejo de datos binarios...\n');
    
    const dataDir = path.join(__dirname, '../../data');
    const binaryFile = path.join(dataDir, 'binary-data.bin');
    
    // Crear datos binarios
    const buffer = Buffer.alloc(1024);
    
    // Llenar con datos de prueba
    for (let i = 0; i < buffer.length; i++) {
      buffer[i] = i % 256;
    }
    
    // Escribir archivo binario
    fs.writeFileSync(binaryFile, buffer);
    console.log('✅ Archivo binario creado:', binaryFile);
    console.log(`   - Tamaño: ${buffer.length} bytes`);
    console.log(`   - Primeros 10 bytes: ${buffer.slice(0, 10).toString('hex')}`);
    
    // Leer archivo binario
    const readBuffer = fs.readFileSync(binaryFile);
    console.log('\n✅ Archivo binario leído:');
    console.log(`   - Tamaño: ${readBuffer.length} bytes`);
    console.log(`   - Primeros 10 bytes: ${readBuffer.slice(0, 10).toString('hex')}`);
    console.log(`   - ¿Son iguales?: ${buffer.equals(readBuffer)}`);
    
    // Crear un archivo JSON con metadatos
    const metadata = {
      filename: 'binary-data.bin',
      size: buffer.length,
      checksum: buffer.toString('base64').slice(0, 16),
      createdAt: new Date().toISOString(),
      type: 'binary'
    };
    
    const metadataFile = path.join(dataDir, 'metadata.json');
    fs.writeFileSync(metadataFile, JSON.stringify(metadata, null, 2));
    console.log('\n✅ Metadatos guardados:', metadataFile);
    
    // Limpiar archivos temporales
    fs.unlinkSync(binaryFile);
    fs.unlinkSync(metadataFile);
    console.log('✅ Archivos temporales eliminados');
  }
  
  /**
   * Demuestra operaciones asíncronas con promesas
   */
  static async demonstrateAsyncOperations() {
    console.log('\n🔍 Demostrando operaciones asíncronas...\n');
    
    const dataDir = path.join(__dirname, '../../data');
    const asyncFile = path.join(dataDir, 'async-test.txt');
    
    // Función para escribir archivo de forma asíncrona
    const writeFileAsync = (filePath: string, content: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        fs.writeFile(filePath, content, 'utf8', (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    };
    
    // Función para leer archivo de forma asíncrona
    const readFileAsync = (filePath: string): Promise<string> => {
      return new Promise((resolve, reject) => {
        fs.readFile(filePath, 'utf8', (err, data) => {
          if (err) reject(err);
          else resolve(data);
        });
      });
    };
    
    try {
      // Escribir archivo
      console.log('✅ Escribiendo archivo de forma asíncrona...');
      await writeFileAsync(asyncFile, 'Contenido asíncrono\nLínea 2\nLínea 3');
      
      // Leer archivo
      console.log('✅ Leyendo archivo de forma asíncrona...');
      const content = await readFileAsync(asyncFile);
      console.log('   Contenido leído:', content.trim());
      
      // Operaciones concurrentes
      console.log('\n✅ Realizando operaciones concurrentes...');
      const files = ['file1.txt', 'file2.txt', 'file3.txt'];
      const writePromises = files.map((filename, index) => 
        writeFileAsync(
          path.join(dataDir, filename), 
          `Contenido del archivo ${index + 1}`
        )
      );
      
      await Promise.all(writePromises);
      console.log(`   - ${files.length} archivos creados concurrentemente`);
      
      // Leer todos los archivos
      const readPromises = files.map(filename => 
        readFileAsync(path.join(dataDir, filename))
      );
      
      const contents = await Promise.all(readPromises);
      console.log('   - Contenidos leídos:');
      contents.forEach((content, index) => {
        console.log(`     Archivo ${index + 1}: ${content.trim()}`);
      });
      
      // Limpiar archivos
      const deletePromises = files.map(filename => 
        new Promise<void>((resolve, reject) => {
          fs.unlink(path.join(dataDir, filename), (err) => {
            if (err) reject(err);
            else resolve();
          });
        })
      );
      
      await Promise.all(deletePromises);
      console.log('✅ Archivos temporales eliminados');
      
    } catch (error) {
      console.error('❌ Error en operaciones asíncronas:', error);
    }
  }
  
  /**
   * Demuestra el manejo de errores y validaciones
   */
  static async demonstrateErrorHandling() {
    console.log('\n🔍 Demostrando manejo de errores...\n');
    
    const dataDir = path.join(__dirname, '../../data');
    const testFile = path.join(dataDir, 'error-test.txt');
    
    // Crear archivo para pruebas
    fs.writeFileSync(testFile, 'Contenido de prueba', 'utf8');
    
    try {
      // Intentar leer archivo que no existe
      console.log('✅ Intentando leer archivo inexistente...');
      try {
        fs.readFileSync(path.join(dataDir, 'no-existe.txt'), 'utf8');
      } catch (error: any) {
        console.log('   - Error capturado:', error.message);
      }
      
      // Intentar escribir en directorio inexistente
      console.log('\n✅ Intentando escribir en directorio inexistente...');
      try {
        fs.writeFileSync('/ruta/inexistente/archivo.txt', 'contenido', 'utf8');
      } catch (error: any) {
        console.log('   - Error capturado:', error.message);
      }
      
      // Verificar permisos
      console.log('\n✅ Verificando permisos de archivo...');
      try {
        const stats = fs.statSync(testFile);
        console.log('   - Permisos de lectura:', stats.mode & 0o444 ? 'Sí' : 'No');
        console.log('   - Permisos de escritura:', stats.mode & 0o222 ? 'Sí' : 'No');
        console.log('   - Permisos de ejecución:', stats.mode & 0o111 ? 'Sí' : 'No');
      } catch (error: any) {
        console.log('   - Error al verificar permisos:', error.message);
      }
      
      // Validar tamaño de archivo
      console.log('\n✅ Validando tamaño de archivo...');
      const stats = fs.statSync(testFile);
      const maxSize = 1024 * 1024; // 1MB
      
      if (stats.size > maxSize) {
        console.log('   - Archivo demasiado grande:', stats.size, 'bytes');
      } else {
        console.log('   - Tamaño de archivo válido:', stats.size, 'bytes');
      }
      
    } catch (error: any) {
      console.error('❌ Error inesperado:', error);
    } finally {
      // Limpiar archivo de prueba
      if (fs.existsSync(testFile)) {
        fs.unlinkSync(testFile);
        console.log('\n✅ Archivo de prueba eliminado');
      }
    }
  }
  
  /**
   * Demuestra mejores prácticas para File System
   */
  static async demonstrateBestPractices() {
    console.log('\n🔍 Demostrando mejores prácticas...\n');
    
    console.log('✅ Mejores prácticas para File System:');
    console.log('\n   1. Validación de rutas:');
    console.log('      - Usar path.join() para construir rutas');
    console.log('      - Validar rutas antes de usarlas');
    console.log('      - Prevenir path traversal attacks');
    
    console.log('\n   2. Manejo de errores:');
    console.log('      - Usar try-catch para operaciones síncronas');
    console.log('      - Usar callbacks o promesas para operaciones asíncronas');
    console.log('      - Verificar existencia de archivos antes de operaciones');
    
    console.log('\n   3. Rendimiento:');
    console.log('      - Usar streams para archivos grandes');
    console.log('      - Implementar operaciones concurrentes cuando sea posible');
    console.log('      - Usar buffers para operaciones binarias');
    
    console.log('\n   4. Seguridad:');
    console.log('      - Validar permisos de archivos');
    console.log('      - Sanitizar nombres de archivos');
    console.log('      - Usar rutas absolutas cuando sea necesario');
    
    console.log('\n   5. Mantenimiento:');
    console.log('      - Limpiar archivos temporales');
    console.log('      - Implementar logging para operaciones críticas');
    console.log('      - Usar constantes para rutas y configuraciones');
  }
  
  /**
   * Ejecuta todas las demostraciones del módulo
   */
  static async run() {
    await this.demonstrateBasicFileOperations();
    await this.demonstrateStreams();
    await this.demonstrateBinaryData();
    await this.demonstrateAsyncOperations();
    await this.demonstrateErrorHandling();
    await this.demonstrateBestPractices();
  }
}