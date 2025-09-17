
## Instalación (por si les falla el cerebro)


```bash
npm install
```

**Configurar variables de entorno**
```bash
cp .env.example .env
```

**Configurar la base de datos** 


```bash
npm start
```


### Variables de Entorno

crean un .env en la raíz

```env
# Base de datos
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=pizzeria_inventario

# Servidor
PORT=3000
NODE_ENV=development
```


El proyecto requiere una base de datos MySQL con las siguientes tablas:

- `ingredientes` - Catálogo de ingredientes
- `stock` - Control de inventario por lotes
- `recetas` - Recetas de pizza
- `receta_ingredientes` - Relación receta-ingrediente
- `movimientos_inventario` - Historial de movimientos


pongan esto en el sql (donde nicole m pregunte q pq puse algo, la funo):

CREATE DATABASE IF NOT EXISTS pizzeria_inventario;
USE pizzeria_inventario;

(aquí va lo q le pasé a Juan P)

CREATE TABLE ingredientes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    unidad_medida VARCHAR(20) NOT NULL,
    costo_unitario DECIMAL(10,2) NOT NULL CHECK (costo_unitario > 0),
    alergenos TEXT,
    vida_util INT NOT NULL COMMENT 'Días de vida útil',
    proveedor VARCHAR(100),
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE stock (
    id INT PRIMARY KEY AUTO_INCREMENT,
    ingrediente_id INT NOT NULL,
    cantidad_disponible DECIMAL(10,3) NOT NULL DEFAULT 0,
    min_threshold DECIMAL(10,3) NOT NULL DEFAULT 0,
    lote VARCHAR(50),
    fecha_vencimiento DATE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ingrediente_id) REFERENCES ingredientes(id),
    UNIQUE KEY unique_ingrediente_lote (ingrediente_id, lote)
);


CREATE TABLE movimientos_inventario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    ingrediente_id INT NOT NULL,
    tipo_movimiento ENUM('ENTRADA', 'SALIDA') NOT NULL,
    motivo VARCHAR(100) NOT NULL,
    cantidad DECIMAL(10,3) NOT NULL CHECK (cantidad > 0),
    referencia VARCHAR(100),
    usuario VARCHAR(50) NOT NULL,
    fecha_movimiento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ingrediente_id) REFERENCES ingredientes(id)
);

CREATE TABLE recetas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    tipo_pizza VARCHAR(50) NOT NULL,
    tamaño ENUM('PEQUEÑA', 'MEDIANA', 'GRANDE', 'FAMILIAR') NOT NULL,
    precio_base DECIMAL(10,2) NOT NULL,
    tolerancia_merma DECIMAL(5,2) DEFAULT 5.00 COMMENT 'Porcentaje de merma aceptable',
    activa BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_receta (tipo_pizza, tamaño)
);

CREATE TABLE receta_ingredientes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    receta_id INT NOT NULL,
    ingrediente_id INT NOT NULL,
    cantidad_requerida DECIMAL(10,3) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (receta_id) REFERENCES recetas(id) ON DELETE CASCADE,
    FOREIGN KEY (ingrediente_id) REFERENCES ingredientes(id),
    UNIQUE KEY unique_receta_ingrediente (receta_id, ingrediente_id)
);

CREATE INDEX idx_stock_ingrediente ON stock(ingrediente_id);
CREATE INDEX idx_movimientos_ingrediente ON movimientos_inventario(ingrediente_id);
CREATE INDEX idx_movimientos_fecha ON movimientos_inventario(fecha_movimiento);
CREATE INDEX idx_recetas_activa ON recetas(activa);
CREATE INDEX idx_stock_threshold ON stock(cantidad_disponible, min_threshold);

(Lo demás se lo inventan)

## API Endpoints

### Ingredientes (esto no es muy importante, es de mi parte del front)
```
GET    /api/ingredientes           # Obtener todos los ingredientes
GET    /api/ingredientes/:id       # Obtener ingrediente por ID
POST   /api/ingredientes           # Crear nuevo ingrediente
PUT    /api/ingredientes/:id       # Actualizar ingrediente
DELETE /api/ingredientes/:id       # Eliminar ingrediente
```

### Stock (esto tampoco)
```
GET    /api/stock                  # Obtener todo el stock
GET    /api/stock/ingrediente/:id  # Obtener stock por ingrediente
GET    /api/stock/bajo-umbral      # Ingredientes con stock bajo
GET    /api/stock/movimientos      # Obtener movimientos con filtros
POST   /api/stock                  # Crear/actualizar stock
POST   /api/stock/entrada          # Registrar entrada de stock
POST   /api/stock/salida           # Registrar salida de stock
```

###  Recetas 
```
GET    /api/recetas                # Obtener todas las recetas
GET    /api/recetas/:id            # Obtener receta por ID
GET    /api/recetas/:id/costo      # Obtener costo de receta
POST   /api/recetas                # Crear nueva receta
PUT    /api/recetas/:id            # Actualizar receta
DELETE /api/recetas/:id            # Eliminar receta
```

### Validaciones (eso es lo q consulta nicole)
```
GET    /api/validaciones/recetas-disponibles    # Listar recetas disponibles


POST   /api/validaciones/stock-suficiente       # Verificar stock suficiente

POST http://localhost:3000/api/validaciones/stock-suficiente
Content-Type: application/json

{
  "receta_id": 1,
  "cantidad": 2
}

POST   /api/validaciones/preparar-receta        # Preparar receta y descontar stock (esto lo hago yo cuando nicole m devuelve q si se va a hacer la orden)


(Esto es lo de Juan P , falta la parte en lo q me lo devuelve)
GET    /api/validaciones/alertas-stock          # Obtener alertas de stock bajo
```


##  Estructura del Proyecto

```
micro_inventario/
├── config/
│   └── database.js          # Configuración de base de datos
├── src/
│   ├── controllers/         # Controladores de la API
│   │   ├── ingredientesController.js
│   │   ├── stockController.js
│   │   ├── recetasController.js
│   │   └── validacionesController.js
│   ├── middleware/          # Middlewares personalizados
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/             # Modelos de datos
│   │   ├── ingredientes.js
│   │   ├── stock.js
│   │   ├── recetas.js
│   │   └── movimientos.js
│   └── routes/             # Definición de rutas
│       ├── ingredientes.js
│       ├── stock.js
│       ├── recetas.js
│       └── validaciones.js
├── index.js                # Punto de entrada de la aplicación
├── package.json            # Dependencias y scripts
└── README.md              # Este archivo
```

## 🗄 Base de Datos

### Esquema Principal

- **ingredientes**: Catálogo de ingredientes disponibles
- **stock**: Control de inventario por lotes con fechas de vencimiento
- **recetas**: Recetas de pizza con precios y tolerancias
- **receta_ingredientes**: Relación muchos a muchos entre recetas e ingredientes
- **movimientos_inventario**: Historial completo de movimientos de stock

### Características de la Base de Datos

- **Soft Delete**: Los registros se marcan como inactivos en lugar de eliminarse
- **Auditoría**: Registro de todos los movimientos con usuario y timestamp
- **Integridad**: Claves foráneas y restricciones de integridad referencial
- **Optimización**: Índices en campos de búsqueda frecuente


