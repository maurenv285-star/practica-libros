API LIBROS LEÍDOS

1. DESCRIPCIÓN DEL PROYECTO
La API Libros Leídos es un servicio REST desarrollado con NestJS que permite gestionar el registro de libros leídos mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar). La aplicación utiliza PostgreSQL como base de datos, TypeORM para la persistencia de datos, Swagger para la documentación interactiva de la API y Jest para la ejecución de pruebas unitarias y el análisis de cobertura.

2. INSTRUCCIONES DE INSTALACIÓN

Paso 1: Clonar el repositorio
git clone https://github.com/TU_USUARIO/practica-libros.git
cd practica-libros

Paso 2: Instalar las dependencias
npm install

Paso 3: Configurar la base de datos PostgreSQL
Asegúrate de tener PostgreSQL instalado y en ejecución. Luego, crea una base de datos llamada "librosdb".

Paso 4: Configurar las credenciales de la base de datos en el archivo src/app.module.ts
TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'admin',
  database: 'librosdb',
  entities: [Libro],
  synchronize: true
});

3. CÓMO EJECUTAR LA APLICACIÓN

Ejecuta el siguiente comando en la raíz del proyecto:
npm run start:dev

Una vez iniciada, la API estará disponible en:
http://localhost:3000

4. CÓMO EJECUTAR LAS PRUEBAS

Pruebas unitarias:
npm run test

Cobertura de pruebas:
npm run test:cov

El reporte de cobertura se genera automáticamente en la carpeta "coverage/" del proyecto.

5. URI DE DOCUMENTACIÓN SWAGGER

Una vez que la aplicación esté en ejecución, la documentación interactiva de la API estará disponible en la siguiente dirección:
http://localhost:3000/api

6. COBERTURA DE PRUEBAS

La cobertura de pruebas se obtiene ejecutando el comando:
npm run test:cov

Ejemplo de resultado:

Test Suites: 3 passed, 3 total
Tests:       6 passed, 6 total

-----------------------|---------|----------|---------|---------|
File                   | % Stmts | % Branch | % Funcs | % Lines |
-----------------------|---------|----------|---------|---------|
All files              |   58.58 |    68.75 |   37.50 |   56.47 |

Estos valores pueden variar dependiendo de futuras mejoras en las pruebas.

7. ESTRUCTURA DEL PROYECTO

practica-libros/
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   └── libros/
│       ├── libro.entity.ts
│       ├── libros.controller.ts
│       ├── libros.service.ts
│       ├── libros.module.ts
│       └── dto/
│           ├── create-libro.dto.ts
│           └── update-libro.dto.ts
├── test/
├── coverage/
├── package.json
└── README.md

8. AUTOR

Nombre: Mauren Fernanda Villca Salas
Carrera: Ingeniería Informática
Materia: INF-780 – Verificación y Validación de Software
Universidad: Universidad Autónoma Tomás Frías