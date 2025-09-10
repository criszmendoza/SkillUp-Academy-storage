/**
 * MÓDULO 4: Database Storage
 * 
 * Este módulo explica el almacenamiento en bases de datos:
 * - Conceptos de persistencia
 * - SQLite como base de datos embebida
 * - Operaciones CRUD
 * - Transacciones y consistencia
 * - Índices y rendimiento
 */

import * as sqlite3 from 'sqlite3';
import * as path from 'path';

export class DatabaseDemo {
  private db: sqlite3.Database | null = null;
  
  /**
   * Inicializa la base de datos
   */
  private async initializeDatabase(): Promise<void> {
    return new Promise((resolve, reject) => {
      const dbPath = path.join(__dirname, '../../data/storage-course.db');
      this.db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          reject(err);
        } else {
          console.log('✅ Base de datos SQLite inicializada:', dbPath);
          resolve();
        }
      });
    });
  }
  
  /**
   * Crea las tablas necesarias
   */
  private async createTables(): Promise<void> {
    if (!this.db) throw new Error('Base de datos no inicializada');
    
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    const createProductsTable = `
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        category TEXT NOT NULL,
        stock INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    const createOrdersTable = `
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        total DECIMAL(10,2) NOT NULL,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users (id)
      )
    `;
    
    const createIndexes = `
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
      CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
      CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
    `;
    
    await this.runQuery(createUsersTable);
    await this.runQuery(createProductsTable);
    await this.runQuery(createOrdersTable);
    await this.runQuery(createIndexes);
    
    console.log('✅ Tablas e índices creados');
  }
  
  /**
   * Ejecuta una consulta SQL
   */
  private async runQuery(sql: string, params: any[] = []): Promise<any> {
    if (!this.db) throw new Error('Base de datos no inicializada');
    
    return new Promise((resolve, reject) => {
      this.db!.run(sql, params, function(err) {
        if (err) {
          reject(err);
        } else {
          resolve({ lastID: this.lastID, changes: this.changes });
        }
      });
    });
  }
  
  /**
   * Ejecuta una consulta de selección
   */
  private async selectQuery(sql: string, params: any[] = []): Promise<any[]> {
    if (!this.db) throw new Error('Base de datos no inicializada');
    
    return new Promise((resolve, reject) => {
      this.db!.all(sql, params, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }
  
  /**
   * Demuestra operaciones CRUD básicas
   */
  static async demonstrateCRUDOperations() {
    console.log('🔍 Demostrando operaciones CRUD...\n');
    
    const demo = new DatabaseDemo();
    await demo.initializeDatabase();
    await demo.createTables();
    
    try {
      // CREATE - Insertar usuarios
      console.log('✅ Creando usuarios...');
      const user1 = await demo.runQuery(
        'INSERT INTO users (name, email) VALUES (?, ?)',
        ['Juan Pérez', 'juan@ejemplo.com']
      );
      const user2 = await demo.runQuery(
        'INSERT INTO users (name, email) VALUES (?, ?)',
        ['María García', 'maria@ejemplo.com']
      );
      
      console.log(`   - Usuario 1 creado con ID: ${user1.lastID}`);
      console.log(`   - Usuario 2 creado con ID: ${user2.lastID}`);
      
      // READ - Consultar usuarios
      console.log('\n✅ Consultando usuarios...');
      const users = await demo.selectQuery('SELECT * FROM users');
      console.log('   - Usuarios encontrados:', users.length);
      users.forEach(user => {
        console.log(`     * ${user.name} (${user.email}) - ID: ${user.id}`);
      });
      
      // UPDATE - Actualizar usuario
      console.log('\n✅ Actualizando usuario...');
      const updateResult = await demo.runQuery(
        'UPDATE users SET name = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        ['Juan Carlos Pérez', user1.lastID]
      );
      console.log(`   - Filas actualizadas: ${updateResult.changes}`);
      
      // Verificar actualización
      const updatedUser = await demo.selectQuery(
        'SELECT * FROM users WHERE id = ?',
        [user1.lastID]
      );
      console.log(`   - Usuario actualizado: ${updatedUser[0].name}`);
      
      // DELETE - Eliminar usuario
      console.log('\n✅ Eliminando usuario...');
      const deleteResult = await demo.runQuery(
        'DELETE FROM users WHERE id = ?',
        [user2.lastID]
      );
      console.log(`   - Filas eliminadas: ${deleteResult.changes}`);
      
      // Verificar eliminación
      const remainingUsers = await demo.selectQuery('SELECT * FROM users');
      console.log(`   - Usuarios restantes: ${remainingUsers.length}`);
      
    } catch (error) {
      console.error('❌ Error en operaciones CRUD:', error);
    } finally {
      await demo.closeDatabase();
    }
  }
  
  /**
   * Demuestra el uso de transacciones
   */
  static async demonstrateTransactions() {
    console.log('\n🔍 Demostrando transacciones...\n');
    
    const demo = new DatabaseDemo();
    await demo.initializeDatabase();
    await demo.createTables();
    
    try {
      // Crear usuario y productos para la transacción
      const userId = await demo.runQuery(
        'INSERT INTO users (name, email) VALUES (?, ?)',
        ['Ana López', 'ana@ejemplo.com']
      );
      
      const product1 = await demo.runQuery(
        'INSERT INTO products (name, price, category, stock) VALUES (?, ?, ?, ?)',
        ['Laptop', 15000.00, 'Electrónicos', 5]
      );
      
      const product2 = await demo.runQuery(
        'INSERT INTO products (name, price, category, stock) VALUES (?, ?, ?, ?)',
        ['Mouse', 500.00, 'Accesorios', 20]
      );
      
      console.log('✅ Datos de prueba creados');
      
      // Iniciar transacción
      console.log('\n✅ Iniciando transacción...');
      await demo.runQuery('BEGIN TRANSACTION');
      
      try {
        // Crear orden
        const order = await demo.runQuery(
          'INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)',
          [userId.lastID, 15500.00, 'pending']
        );
        
        console.log(`   - Orden creada con ID: ${order.lastID}`);
        
        // Actualizar stock de productos
        await demo.runQuery(
          'UPDATE products SET stock = stock - 1 WHERE id = ?',
          [product1.lastID]
        );
        
        await demo.runQuery(
          'UPDATE products SET stock = stock - 1 WHERE id = ?',
          [product2.lastID]
        );
        
        console.log('   - Stock de productos actualizado');
        
        // Confirmar transacción
        await demo.runQuery('COMMIT');
        console.log('   - Transacción confirmada');
        
        // Verificar resultados
        const orderDetails = await demo.selectQuery(
          'SELECT o.*, u.name as user_name FROM orders o JOIN users u ON o.user_id = u.id WHERE o.id = ?',
          [order.lastID]
        );
        
        const productStock = await demo.selectQuery(
          'SELECT name, stock FROM products WHERE id IN (?, ?)',
          [product1.lastID, product2.lastID]
        );
        
        console.log('\n📊 Resultados de la transacción:');
        console.log(`   - Orden: ${orderDetails[0].user_name} - Total: $${orderDetails[0].total}`);
        productStock.forEach(product => {
          console.log(`   - ${product.name}: ${product.stock} unidades`);
        });
        
      } catch (error) {
        // Rollback en caso de error
        await demo.runQuery('ROLLBACK');
        console.log('   - Transacción revertida debido a error:', error);
        throw error;
      }
      
    } catch (error) {
      console.error('❌ Error en transacciones:', error);
    } finally {
      await demo.closeDatabase();
    }
  }
  
  /**
   * Demuestra consultas complejas y joins
   */
  static async demonstrateComplexQueries() {
    console.log('\n🔍 Demostrando consultas complejas...\n');
    
    const demo = new DatabaseDemo();
    await demo.initializeDatabase();
    await demo.createTables();
    
    try {
      // Crear datos de prueba
      console.log('✅ Creando datos de prueba...');
      
      const users = [
        ['Carlos Ruiz', 'carlos@ejemplo.com'],
        ['Laura Martínez', 'laura@ejemplo.com'],
        ['Pedro González', 'pedro@ejemplo.com']
      ];
      
      for (const [name, email] of users) {
        await demo.runQuery(
          'INSERT INTO users (name, email) VALUES (?, ?)',
          [name, email]
        );
      }
      
      const products = [
        ['Smartphone', 8000.00, 'Electrónicos', 10],
        ['Auriculares', 1200.00, 'Accesorios', 25],
        ['Tablet', 5000.00, 'Electrónicos', 8],
        ['Teclado', 800.00, 'Accesorios', 15]
      ];
      
      for (const [name, price, category, stock] of products) {
        await demo.runQuery(
          'INSERT INTO products (name, price, category, stock) VALUES (?, ?, ?, ?)',
          [name, price, category, stock]
        );
      }
      
      // Crear órdenes
      const orders = [
        [1, 9200.00, 'completed'],
        [2, 1200.00, 'pending'],
        [1, 5800.00, 'completed'],
        [3, 800.00, 'shipped']
      ];
      
      for (const [userId, total, status] of orders) {
        await demo.runQuery(
          'INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)',
          [userId, total, status]
        );
      }
      
      console.log('   - Datos de prueba creados');
      
      // Consulta 1: Usuarios con sus órdenes
      console.log('\n✅ Consulta 1: Usuarios con sus órdenes');
      const usersWithOrders = await demo.selectQuery(`
        SELECT 
          u.name,
          u.email,
          COUNT(o.id) as total_orders,
          COALESCE(SUM(o.total), 0) as total_spent
        FROM users u
        LEFT JOIN orders o ON u.id = o.user_id
        GROUP BY u.id, u.name, u.email
        ORDER BY total_spent DESC
      `);
      
      usersWithOrders.forEach(user => {
        console.log(`   - ${user.name}: ${user.total_orders} órdenes, $${user.total_spent} gastado`);
      });
      
      // Consulta 2: Productos por categoría
      console.log('\n✅ Consulta 2: Productos por categoría');
      const productsByCategory = await demo.selectQuery(`
        SELECT 
          category,
          COUNT(*) as product_count,
          AVG(price) as avg_price,
          SUM(stock) as total_stock
        FROM products
        GROUP BY category
        ORDER BY product_count DESC
      `);
      
      productsByCategory.forEach(category => {
        console.log(`   - ${category.category}: ${category.product_count} productos, precio promedio $${category.avg_price.toFixed(2)}, stock total ${category.total_stock}`);
      });
      
      // Consulta 3: Órdenes recientes con detalles
      console.log('\n✅ Consulta 3: Órdenes recientes');
      const recentOrders = await demo.selectQuery(`
        SELECT 
          o.id,
          u.name as customer,
          o.total,
          o.status,
          o.created_at
        FROM orders o
        JOIN users u ON o.user_id = u.id
        ORDER BY o.created_at DESC
        LIMIT 5
      `);
      
      recentOrders.forEach(order => {
        console.log(`   - Orden ${order.id}: ${order.customer} - $${order.total} (${order.status})`);
      });
      
    } catch (error) {
      console.error('❌ Error en consultas complejas:', error);
    } finally {
      await demo.closeDatabase();
    }
  }
  
  /**
   * Demuestra el uso de índices y rendimiento
   */
  static async demonstrateIndexesAndPerformance() {
    console.log('\n🔍 Demostrando índices y rendimiento...\n');
    
    const demo = new DatabaseDemo();
    await demo.initializeDatabase();
    await demo.createTables();
    
    try {
      // Crear datos de prueba para rendimiento
      console.log('✅ Creando datos de prueba para rendimiento...');
      
      const startTime = Date.now();
      
      // Insertar muchos usuarios
      for (let i = 1; i <= 1000; i++) {
        await demo.runQuery(
          'INSERT INTO users (name, email) VALUES (?, ?)',
          [`Usuario ${i}`, `usuario${i}@ejemplo.com`]
        );
      }
      
      // Insertar muchos productos
      const categories = ['Electrónicos', 'Accesorios', 'Hogar', 'Deportes', 'Libros'];
      for (let i = 1; i <= 500; i++) {
        const category = categories[i % categories.length];
        const price = Math.random() * 10000 + 100;
        await demo.runQuery(
          'INSERT INTO products (name, price, category, stock) VALUES (?, ?, ?, ?)',
          [`Producto ${i}`, price, category, Math.floor(Math.random() * 100)]
        );
      }
      
      const insertTime = Date.now() - startTime;
      console.log(`   - Datos insertados en ${insertTime}ms`);
      
      // Consulta sin índice (simulada)
      console.log('\n✅ Probando consultas con y sin índices...');
      
      const queryStart = Date.now();
      const usersByEmail = await demo.selectQuery(
        'SELECT * FROM users WHERE email = ?',
        ['usuario500@ejemplo.com']
      );
      const queryTime = Date.now() - queryStart;
      
      console.log(`   - Consulta por email: ${queryTime}ms`);
      console.log(`   - Usuarios encontrados: ${usersByEmail.length}`);
      
      // Consulta por categoría
      const categoryStart = Date.now();
      const productsByCategory = await demo.selectQuery(
        'SELECT * FROM products WHERE category = ?',
        ['Electrónicos']
      );
      const categoryTime = Date.now() - categoryStart;
      
      console.log(`   - Consulta por categoría: ${categoryTime}ms`);
      console.log(`   - Productos encontrados: ${productsByCategory.length}`);
      
      // Mostrar información de índices
      console.log('\n📊 Información de índices:');
      const indexes = await demo.selectQuery(`
        SELECT name, sql FROM sqlite_master 
        WHERE type = 'index' AND name NOT LIKE 'sqlite_%'
      `);
      
      indexes.forEach(index => {
        console.log(`   - ${index.name}: ${index.sql}`);
      });
      
    } catch (error) {
      console.error('❌ Error en pruebas de rendimiento:', error);
    } finally {
      await demo.closeDatabase();
    }
  }
  
  /**
   * Demuestra mejores prácticas para bases de datos
   */
  static async demonstrateBestPractices() {
    console.log('\n🔍 Demostrando mejores prácticas...\n');
    
    console.log('✅ Mejores prácticas para bases de datos:');
    console.log('\n   1. Diseño de esquema:');
    console.log('      - Usar claves primarias apropiadas');
    console.log('      - Definir restricciones de integridad');
    console.log('      - Normalizar datos para evitar redundancia');
    console.log('      - Usar tipos de datos apropiados');
    
    console.log('\n   2. Índices:');
    console.log('      - Crear índices en columnas frecuentemente consultadas');
    console.log('      - Evitar índices innecesarios (afectan rendimiento de escritura)');
    console.log('      - Usar índices compuestos para consultas complejas');
    console.log('      - Monitorear el uso de índices');
    
    console.log('\n   3. Consultas:');
    console.log('      - Usar parámetros preparados para prevenir SQL injection');
    console.log('      - Escribir consultas eficientes');
    console.log('      - Usar LIMIT para consultas grandes');
    console.log('      - Evitar SELECT * cuando sea posible');
    
    console.log('\n   4. Transacciones:');
    console.log('      - Usar transacciones para operaciones relacionadas');
    console.log('      - Mantener transacciones cortas');
    console.log('      - Manejar errores y hacer rollback cuando sea necesario');
    console.log('      - Considerar niveles de aislamiento');
    
    console.log('\n   5. Rendimiento:');
    console.log('      - Monitorear consultas lentas');
    console.log('      - Usar EXPLAIN para analizar planes de consulta');
    console.log('      - Implementar paginación para grandes conjuntos de datos');
    console.log('      - Considerar cache para consultas frecuentes');
    
    console.log('\n   6. Seguridad:');
    console.log('      - Validar y sanitizar entradas del usuario');
    console.log('      - Usar conexiones seguras');
    console.log('      - Implementar autenticación y autorización');
    console.log('      - Hacer respaldos regulares');
  }
  
  /**
   * Cierra la conexión a la base de datos
   */
  private async closeDatabase(): Promise<void> {
    if (this.db) {
      return new Promise((resolve, reject) => {
        this.db!.close((err) => {
          if (err) {
            reject(err);
          } else {
            console.log('✅ Conexión a base de datos cerrada');
            resolve();
          }
        });
      });
    }
  }
  
  /**
   * Ejecuta todas las demostraciones del módulo
   */
  static async run() {
    await this.demonstrateCRUDOperations();
    await this.demonstrateTransactions();
    await this.demonstrateComplexQueries();
    await this.demonstrateIndexesAndPerformance();
    await this.demonstrateBestPractices();
  }
}