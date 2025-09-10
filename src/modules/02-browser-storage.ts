/**
 * MÓDULO 2: Browser Storage
 * 
 * Este módulo explica el almacenamiento en el navegador:
 * - localStorage vs sessionStorage
 * - IndexedDB para datos complejos
 * - Cookies y sus limitaciones
 * - Web Storage API
 * - Persistencia en el cliente
 */

export class BrowserStorageDemo {
  
    /**
     * Demuestra el uso de localStorage
     */
    static async demonstrateLocalStorage() {
      console.log('🔍 Demostrando localStorage...\n');
      
      // Simular localStorage (en Node.js usamos un objeto)
      const localStorage = new Map<string, string>();
      
      // Guardar datos
      const userData = {
        name: 'Juan Pérez',
        email: 'juan@ejemplo.com',
        preferences: {
          theme: 'dark',
          language: 'es',
          notifications: true
        }
      };
      
      localStorage.set('user', JSON.stringify(userData));
      localStorage.set('lastLogin', new Date().toISOString());
      localStorage.set('sessionCount', '42');
      
      console.log('✅ Datos guardados en localStorage:');
      console.log(`   - Usuario: ${localStorage.get('user')}`);
      console.log(`   - Último login: ${localStorage.get('lastLogin')}`);
      console.log(`   - Sesiones: ${localStorage.get('sessionCount')}`);
      
      // Características de localStorage
      console.log('\n📋 Características de localStorage:');
      console.log('   - Persiste entre sesiones del navegador');
      console.log('   - Límite típico: 5-10MB por dominio');
      console.log('   - Solo almacena strings');
      console.log('   - Síncrono (bloquea el hilo principal)');
      console.log('   - Compartido entre pestañas del mismo dominio');
    }
    
    /**
     * Demuestra el uso de sessionStorage
     */
    static async demonstrateSessionStorage() {
      console.log('\n🔍 Demostrando sessionStorage...\n');
      
      // Simular sessionStorage
      const sessionStorage = new Map<string, string>();
      
      // Datos de sesión
      sessionStorage.set('sessionId', 'sess_123456789');
      sessionStorage.set('currentPage', '/dashboard');
      sessionStorage.set('tempData', JSON.stringify({
        formData: { name: '', email: '' },
        filters: { category: 'all', sort: 'date' }
      }));
      
      console.log('✅ Datos guardados en sessionStorage:');
      console.log(`   - Session ID: ${sessionStorage.get('sessionId')}`);
      console.log(`   - Página actual: ${sessionStorage.get('currentPage')}`);
      console.log(`   - Datos temporales: ${sessionStorage.get('tempData')}`);
      
      console.log('\n📋 Características de sessionStorage:');
      console.log('   - Se elimina al cerrar la pestaña');
      console.log('   - Límite típico: 5-10MB por pestaña');
      console.log('   - Solo almacena strings');
      console.log('   - Síncrono (bloquea el hilo principal)');
      console.log('   - Aislado por pestaña');
    }
    
    /**
     * Demuestra el uso de IndexedDB (simulado)
     */
    static async demonstrateIndexedDB() {
      console.log('\n🔍 Demostrando IndexedDB (conceptos)...\n');
      
      // Simular estructura de IndexedDB
      const indexedDBStructure = {
        name: 'MiBaseDeDatos',
        version: 1,
        stores: [
          {
            name: 'usuarios',
            keyPath: 'id',
            indexes: ['email', 'fechaRegistro']
          },
          {
            name: 'productos',
            keyPath: 'id',
            indexes: ['categoria', 'precio', 'disponible']
          }
        ]
      };
      
      console.log('✅ Estructura de IndexedDB:');
      console.log(`   - Base de datos: ${indexedDBStructure.name}`);
      console.log(`   - Versión: ${indexedDBStructure.version}`);
      console.log('   - Stores (tablas):');
      indexedDBStructure.stores.forEach(store => {
        console.log(`     * ${store.name} (clave: ${store.keyPath})`);
        console.log(`       - Índices: ${store.indexes.join(', ')}`);
      });
      
      // Simular operaciones CRUD
      const usuarios = new Map();
      
      // Crear
      const usuario1 = { id: 1, nombre: 'Ana', email: 'ana@ejemplo.com', fechaRegistro: new Date() };
      const usuario2 = { id: 2, nombre: 'Carlos', email: 'carlos@ejemplo.com', fechaRegistro: new Date() };
      
      usuarios.set(usuario1.id, usuario1);
      usuarios.set(usuario2.id, usuario2);
      
      console.log('\n📝 Operaciones CRUD:');
      console.log('   - Usuarios creados:', usuarios.size);
      
      // Leer
      const usuarioEncontrado = usuarios.get(1);
      console.log('   - Usuario encontrado:', usuarioEncontrado?.nombre);
      
      // Actualizar
      usuarioEncontrado.nombre = 'Ana García';
      usuarios.set(1, usuarioEncontrado);
      console.log('   - Usuario actualizado:', usuarios.get(1)?.nombre);
      
      // Eliminar
      usuarios.delete(2);
      console.log('   - Usuarios restantes:', usuarios.size);
      
      console.log('\n📋 Características de IndexedDB:');
      console.log('   - Base de datos NoSQL en el navegador');
      console.log('   - Límite típico: 50% del espacio libre del disco');
      console.log('   - Almacena objetos JavaScript complejos');
      console.log('   - Asíncrono (no bloquea el hilo principal)');
      console.log('   - Soporte para transacciones');
      console.log('   - Índices para consultas rápidas');
    }
    
    /**
     * Demuestra el uso de Cookies
     */
    static async demonstrateCookies() {
      console.log('\n🔍 Demostrando Cookies...\n');
      
      // Simular cookies
      const cookies = new Map<string, string>();
      
      // Configurar cookies
      const cookieConfigs = [
        { name: 'sessionId', value: 'sess_abc123', options: 'HttpOnly; Secure; SameSite=Strict' },
        { name: 'preferences', value: 'theme=dark;lang=es', options: 'Max-Age=2592000' }, // 30 días
        { name: 'analytics', value: 'enabled', options: 'Max-Age=31536000' } // 1 año
      ];
      
      console.log('✅ Cookies configuradas:');
      cookieConfigs.forEach(cookie => {
        cookies.set(cookie.name, `${cookie.value}; ${cookie.options}`);
        console.log(`   - ${cookie.name}: ${cookie.value}`);
        console.log(`     Opciones: ${cookie.options}`);
      });
      
      console.log('\n📋 Características de Cookies:');
      console.log('   - Se envían automáticamente en cada request');
      console.log('   - Límite: 4KB por cookie, ~20 cookies por dominio');
      console.log('   - Persisten según Max-Age o Expires');
      console.log('   - Pueden ser HttpOnly (no accesibles desde JS)');
      console.log('   - Pueden ser Secure (solo HTTPS)');
      console.log('   - Pueden tener SameSite (protección CSRF)');
    }
    
    /**
     * Demuestra estrategias de persistencia
     */
    static async demonstratePersistenceStrategies() {
      console.log('\n🔍 Demostrando estrategias de persistencia...\n');
      
      const strategies = [
        {
          name: 'localStorage',
          useCase: 'Configuraciones del usuario, preferencias',
          pros: ['Simple', 'Síncrono', 'Persistente'],
          cons: ['Solo strings', 'Límite de tamaño', 'Bloquea UI']
        },
        {
          name: 'sessionStorage',
          useCase: 'Datos temporales de sesión, formularios',
          pros: ['Aislado por pestaña', 'Se limpia automáticamente'],
          cons: ['Solo strings', 'No persiste entre sesiones']
        },
        {
          name: 'IndexedDB',
          useCase: 'Datos complejos, archivos, cache offline',
          pros: ['Objetos complejos', 'Asíncrono', 'Gran capacidad'],
          cons: ['API compleja', 'Curva de aprendizaje']
        },
        {
          name: 'Cookies',
          useCase: 'Autenticación, tracking, configuraciones básicas',
          pros: ['Se envían automáticamente', 'Configuración granular'],
          cons: ['Límite de tamaño', 'Se envían en cada request']
        }
      ];
      
      console.log('📊 Comparación de estrategias:');
      strategies.forEach(strategy => {
        console.log(`\n   ${strategy.name.toUpperCase()}:`);
        console.log(`   - Uso: ${strategy.useCase}`);
        console.log(`   - Ventajas: ${strategy.pros.join(', ')}`);
        console.log(`   - Desventajas: ${strategy.cons.join(', ')}`);
      });
    }
    
    /**
     * Demuestra mejores prácticas
     */
    static async demonstrateBestPractices() {
      console.log('\n🔍 Demostrando mejores prácticas...\n');
      
      console.log('✅ Mejores prácticas para storage en el navegador:');
      console.log('\n   1. Validación de datos:');
      console.log('      - Siempre validar datos antes de guardar');
      console.log('      - Usar try-catch para operaciones de storage');
      console.log('      - Verificar disponibilidad de APIs');
      
      console.log('\n   2. Manejo de errores:');
      console.log('      - QuotaExceededError para límites de espacio');
      console.log('      - Fallback a otras estrategias de storage');
      console.log('      - Limpiar datos antiguos cuando sea necesario');
      
      console.log('\n   3. Seguridad:');
      console.log('      - Nunca guardar datos sensibles en localStorage');
      console.log('      - Usar HttpOnly cookies para tokens');
      console.log('      - Validar y sanitizar datos del usuario');
      
      console.log('\n   4. Rendimiento:');
      console.log('      - Usar IndexedDB para datos grandes');
      console.log('      - Implementar paginación para listas grandes');
      console.log('      - Usar Web Workers para operaciones pesadas');
      
      console.log('\n   5. Experiencia del usuario:');
      console.log('      - Mostrar indicadores de progreso');
      console.log('      - Implementar cache offline');
      console.log('      - Sincronizar datos cuando sea posible');
    }
    
    /**
     * Ejecuta todas las demostraciones del módulo
     */
    static async run() {
      await this.demonstrateLocalStorage();
      await this.demonstrateSessionStorage();
      await this.demonstrateIndexedDB();
      await this.demonstrateCookies();
      await this.demonstratePersistenceStrategies();
      await this.demonstrateBestPractices();
    }
  }