# 💾 Curso de Storage en JavaScript/TypeScript

**Parte del Curso: Systems Design Fundamentals**  
**Escuela: SkillUp Academy**  
**Instructor: Cristian Mendoza**

---

## 🎯 Descripción del Proyecto

Este proyecto es una implementación práctica de **conceptos de almacenamiento de datos** usando JavaScript/TypeScript moderno, diseñado como parte del curso "Systems Design Fundamentals" en SkillUp Academy.

El proyecto demuestra los conceptos fundamentales del almacenamiento de información a través de un curso completo y funcional que incluye:

- **Memory Storage** - Gestión de memoria volátil y persistente
- **Browser Storage** - APIs de almacenamiento en el navegador
- **File System Storage** - Operaciones con archivos en Node.js
- **Database Storage** - Bases de datos y operaciones CRUD
- **Advanced Patterns** - Patrones avanzados de optimización

## 📚 ¿Qué Aprenderás?

### Conceptos Teóricos Fundamentales
- **Almacenamiento Volátil**: RAM, memoria que se pierde al reiniciar
- **Almacenamiento Persistente**: Disco, datos que sobreviven a reinicios
- **Bases de Datos**: Programas que registran y consultan datos
- **Protocolos de Storage**: APIs y métodos para acceder a datos
- **Patrones de Optimización**: Caching, compresión, serialización

### Implementación Práctica
- Gestión de memoria con Buffers y ArrayBuffers
- APIs de storage del navegador (localStorage, IndexedDB)
- Operaciones con archivos usando streams
- Bases de datos SQLite con transacciones
- Patrones avanzados de rendimiento y optimización

## 🎓 Contexto del Curso

Este proyecto forma parte del módulo de **Almacenamiento de Datos** dentro del curso "Systems Design Fundamentals" de SkillUp Academy. Los estudiantes aprenderán:

1. **Fundamentos de Storage**: Diferencias entre memoria volátil y persistente
2. **APIs de Almacenamiento**: localStorage, sessionStorage, IndexedDB, File System
3. **Bases de Datos**: Conceptos de persistencia, transacciones y consultas
4. **Patrones de Optimización**: Caching, compresión, serialización
5. **Rendimiento**: Estrategias para optimizar el almacenamiento de datos

## 📚 Estructura del Curso

### Módulo 1: Memory Storage
- **RAM vs Disk**: Diferencias entre almacenamiento volátil y persistente
- **Buffers y ArrayBuffers**: Manejo eficiente de datos binarios
- **Garbage Collection**: Gestión automática de memoria
- **WeakMap y WeakSet**: Referencias débiles para metadatos
- **Rendimiento**: Operaciones de memoria y optimización

### Módulo 2: Browser Storage
- **localStorage**: Almacenamiento persistente en el navegador
- **sessionStorage**: Almacenamiento temporal por sesión
- **IndexedDB**: Base de datos NoSQL en el cliente
- **Cookies**: Datos que se envían automáticamente
- **Estrategias**: Cuándo usar cada tipo de storage

### Módulo 3: File System Storage
- **File System API**: Operaciones con archivos en Node.js
- **Streams**: Manejo eficiente de archivos grandes
- **Buffers**: Procesamiento de datos binarios
- **Operaciones asíncronas**: Promesas y callbacks
- **Manejo de errores**: Validaciones y recuperación

### Módulo 4: Database Storage
- **SQLite**: Base de datos embebida
- **Operaciones CRUD**: Create, Read, Update, Delete
- **Transacciones**: Consistencia y atomicidad
- **Consultas complejas**: JOINs y agregaciones
- **Índices**: Optimización de rendimiento

### Módulo 5: Advanced Patterns
- **Caching**: Estrategias de cache en memoria
- **Serialización**: JSON y formatos personalizados
- **Compresión**: GZIP y optimización de espacio
- **Patrones de persistencia**: Repository y Unit of Work
- **Optimización**: Lazy loading, batching, connection pooling

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 16+ 
- npm o yarn
- Conocimientos básicos de JavaScript/TypeScript

### Instalación

```bash
# Clonar o descargar el proyecto
cd storage-course

# Instalar dependencias
npm install

# Compilar TypeScript
npm run build

# Ejecutar el curso completo
npm start
```

### Desarrollo
```bash
# Modo desarrollo con hot reload
npm run dev

# Ejecutar tests
npm test

# Linting
npm run lint
```

### Acceso
- **Curso Completo**: `npm start` - Ejecuta todos los módulos
- **Módulo Individual**: Importar y ejecutar módulos específicos
- **Modo Desarrollo**: `npm run dev` - Con hot reload

## 📖 Cómo Usar el Curso

### Ejecución Completa
```bash
npm start
```
Ejecuta todos los módulos en secuencia con ejemplos prácticos y explicaciones detalladas.

### Ejecución por Módulo
```typescript
import { MemoryStorageDemo } from './src/modules/01-memory-storage';

// Ejecutar solo el módulo de memoria
await MemoryStorageDemo.run();
```

### Ejemplos Individuales
Cada módulo contiene métodos específicos que puedes ejecutar por separado:

```typescript
import { DatabaseDemo } from './src/modules/04-database-storage';

// Solo operaciones CRUD
await DatabaseDemo.demonstrateCRUDOperations();

// Solo transacciones
await DatabaseDemo.demonstrateTransactions();
```

## 🏗️ Estructura del Proyecto

```
storage-course/
├── src/
│   ├── index.ts                    # Punto de entrada principal
│   └── modules/
│       ├── 01-memory-storage.ts    # Módulo 1: Memory Storage
│       ├── 02-browser-storage.ts   # Módulo 2: Browser Storage
│       ├── 03-filesystem-storage.ts # Módulo 3: File System Storage
│       ├── 04-database-storage.ts  # Módulo 4: Database Storage
│       └── 05-advanced-patterns.ts # Módulo 5: Advanced Patterns
├── data/                           # Directorio para archivos de datos
├── tests/                          # Tests automatizados
├── docs/                           # Documentación adicional
├── package.json                    # Configuración del proyecto
├── tsconfig.json                   # Configuración de TypeScript
└── README.md                       # Este archivo
```

## 📖 Conceptos Explicados

### 1. Almacenamiento Volátil vs Persistente

**Almacenamiento Volátil (RAM)**:
- Se pierde al reiniciar el proceso
- Acceso muy rápido
- Capacidad limitada
- Usado para datos temporales

**Almacenamiento Persistente (Disk)**:
- Sobrevive a reinicios y cortes de energía
- Acceso más lento que RAM
- Capacidad mucho mayor
- Usado para datos permanentes

### 2. Tipos de Storage

**Memory Storage**:
- Buffers y ArrayBuffers para datos binarios
- WeakMap y WeakSet para referencias débiles
- Garbage Collection automático

**Browser Storage**:
- localStorage para datos persistentes
- sessionStorage para datos temporales
- IndexedDB para datos complejos
- Cookies para datos que se envían automáticamente

**File System Storage**:
- Operaciones con archivos
- Streams para archivos grandes
- Manejo de datos binarios
- Operaciones asíncronas

**Database Storage**:
- SQLite como base de datos embebida
- Operaciones CRUD
- Transacciones para consistencia
- Consultas complejas con JOINs

### 3. Patrones de Optimización

**Caching**:
- Reducir operaciones costosas
- TTL (Time To Live) para invalidación
- Estrategias de cache hit/miss

**Compresión**:
- GZIP para minimizar uso de espacio
- Trade-off entre CPU y espacio
- Algoritmos apropiados según el caso

**Batching**:
- Agrupar operaciones múltiples
- Reducir overhead de red
- Mejorar rendimiento general

**Lazy Loading**:
- Cargar datos solo cuando se necesiten
- Reducir uso inicial de memoria
- Mejorar tiempo de inicio

## 🛠️ Tecnologías Utilizadas

- **TypeScript**: Tipado estático y mejores prácticas
- **Node.js**: Runtime de JavaScript
- **SQLite3**: Base de datos embebida
- **Zlib**: Compresión de datos
- **File System API**: Operaciones con archivos

## 🎓 Ejercicios Prácticos del Curso

### Nivel Básico
1. **Explora los Módulos**: Ejecuta cada módulo individualmente y observa los resultados
2. **Modifica los Ejemplos**: Cambia parámetros en los ejemplos y observa las diferencias
3. **Experimenta con Datos**: Usa tus propios datos en lugar de los ejemplos

### Nivel Intermedio
4. **Sistema de Cache**: Implementa un sistema de cache con TTL que pueda:
   - Almacenar datos con tiempo de expiración
   - Invalidar entradas automáticamente
   - Mostrar estadísticas de hit/miss

5. **Compresor de Logs**: Crea una herramienta que:
   - Lea archivos de log grandes
   - Los comprima usando GZIP
   - Almacene metadatos de compresión
   - Permita descomprimir y buscar

6. **Base de Datos de Productos**: Diseña un sistema que:
   - Gestione productos con categorías
   - Implemente búsqueda y filtrado
   - Use transacciones para operaciones complejas
   - Tenga índices para optimizar consultas

### Nivel Avanzado
7. **Sistema de Archivos Distribuido**: Implementa un sistema que:
   - Replique archivos entre múltiples nodos
   - Maneje conflictos de sincronización
   - Implemente estrategias de consistencia

8. **Motor de Cache Inteligente**: Crea un sistema que:
   - Prediga qué datos se necesitarán
   - Implemente estrategias de pre-carga
   - Optimice automáticamente el uso de memoria

9. **Base de Datos de Alto Rendimiento**: Diseña un sistema que:
   - Maneje millones de registros
   - Implemente sharding automático
   - Optimice consultas complejas

## 🎯 Objetivos de Aprendizaje

Al completar este proyecto, los estudiantes de SkillUp Academy habrán:

- ✅ Comprendido los fundamentos del almacenamiento de datos
- ✅ Diferenciado entre memoria volátil y persistente
- ✅ Implementado APIs de storage del navegador
- ✅ Manejado operaciones con archivos usando streams
- ✅ Aplicado conceptos de bases de datos y transacciones
- ✅ Implementado patrones avanzados de optimización
- ✅ Practicado mejores prácticas de desarrollo

## 🔧 Comandos Disponibles

```bash
npm run dev      # Iniciar en modo desarrollo con hot reload
npm start        # Ejecutar el curso completo
npm build        # Compilar TypeScript
npm test         # Ejecutar tests automatizados
npm run lint     # Verificar código con ESLint
npm run clean    # Limpiar archivos compilados
```

## 📈 Métricas y Monitoreo

El curso incluye ejemplos de:
- **Rendimiento**: Tiempo de ejecución de operaciones
- **Uso de memoria**: Estimación de consumo de RAM
- **Tamaño de datos**: Compresión y optimización
- **Estadísticas**: Hit/miss ratios, operaciones por segundo

## 📚 Recursos Adicionales del Curso

- **Documentación de Node.js**: https://nodejs.org/docs/
- **Guía de TypeScript**: https://www.typescriptlang.org/docs/
- **SQLite Documentation**: https://www.sqlite.org/docs.html
- **Web Storage API MDN**: https://developer.mozilla.org/en-US/docs/Web/API/Storage
- **File System API**: https://nodejs.org/api/fs.html

## 🤝 Contribuciones

Este es un proyecto educativo de SkillUp Academy. Las contribuciones son bienvenidas:
- Reporta bugs o problemas
- Sugiere mejoras o nuevas funcionalidades
- Añade más ejemplos o documentación
- Mejora los tests existentes

## 📄 Licencia

MIT License - Ver archivo LICENSE para más detalles.

---

**¡Bienvenido al curso Systems Design Fundamentals de SkillUp Academy!** 🚀  
**Instructor: Cristian Mendoza**
