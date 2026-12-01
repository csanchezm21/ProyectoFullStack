# ProyectoFullStack | Plataforma de gestión de productos y usuarios

Aplicación web Full Stack desarrollada con **ASP.NET Core Web API (.NET 8), C#, Angular y Microsoft SQL Server**, diseñada para gestionar productos y usuarios mediante una arquitectura desacoplada entre Frontend y Backend.

La solución integra una API REST, persistencia de datos con Entity Framework Core, autenticación basada en JWT y autorización por roles. Su interfaz permite consultar dinámicamente el catálogo de productos, mostrando información comercial mediante una experiencia visual adaptable a diferentes dispositivos.

**Estado:** Desarrollo activo.

---

## Descripción general

ProyectoFullStack es una aplicación web orientada a la gestión de productos y usuarios. Su arquitectura separa la presentación, la lógica de negocio y el acceso a datos, facilitando el mantenimiento, la escalabilidad y la evolución de sus funcionalidades.

La solución está compuesta por:

- **Frontend:** aplicación desarrollada en Angular, responsable de la interfaz y la interacción con el usuario.
- **Backend:** API REST construida con ASP.NET Core Web API, encargada de procesar solicitudes y ejecutar la lógica de negocio.
- **Base de datos:** Microsoft SQL Server, utilizado para la persistencia de la información.

## Tecnologías y herramientas

| Área | Tecnologías |
|---|---|
| Backend | C#, ASP.NET Core Web API, .NET 8 |
| Acceso a datos | Entity Framework Core |
| Mapeo de objetos | AutoMapper |
| Seguridad | JWT, BCrypt, autorización por roles |
| Base de datos | Microsoft SQL Server |
| Frontend | Angular, TypeScript |
| Interfaz | HTML5, CSS3 |
| Comunicación | API REST, HttpClient, RxJS |
| Documentación API | Swagger / OpenAPI |
| Control de versiones | Git y GitHub |
| Entorno de desarrollo | Visual Studio 2022, Visual Studio Code |

---

## Funcionalidades

### Gestión de productos

- Operaciones CRUD implementadas en el Backend.
- Consulta de productos mediante endpoints REST.
- Validación de información mediante DTOs.
- Persistencia de datos con Entity Framework Core.
- Visualización dinámica del catálogo desde Angular.
- Presentación de precios en pesos colombianos (COP).
- Visualización de disponibilidad de inventario.
- Imágenes locales asociadas a los productos.

### Gestión de usuarios y seguridad

- Registro de usuarios.
- Validación de correos electrónicos únicos.
- Inicio de sesión implementado en el Backend.
- Autenticación mediante JSON Web Tokens (JWT).
- Protección de contraseñas mediante BCrypt.
- Autorización basada en roles de Usuario y Administrador.
- Restricción de operaciones según los permisos asignados.

### Interfaz de usuario

- Navegación mediante Angular Router.
- Componentes independientes (Standalone Components).
- Comunicación con el Backend mediante HttpClient.
- Servicio centralizado para el consumo de la API.
- Estados de carga, error y ausencia de productos.
- Tarjetas de productos con imágenes.
- Diseño adaptable a dispositivos móviles.
- Efectos visuales e interacción sobre las tarjetas.

---

## Arquitectura y organización

La aplicación utiliza una arquitectura desacoplada entre Frontend y Backend. El Backend organiza sus responsabilidades mediante capas para separar el procesamiento de solicitudes, la lógica de negocio y el acceso a datos.

### Estructura general

```text
ProyectoFullStack/
│
├── Backend/
│   └── ProyectoFullStack/
│       └── ProyectoFullStack.API/
│           ├── Controllers/
│           ├── Data/
│           ├── DTOs/
│           ├── Interfaces/
│           ├── Models/
│           ├── Services/
│           └── Program.cs
│
├── Frontend/
│   └── frontend/
│       ├── public/
│       │   └── images/
│       └── src/
│           └── app/
│               ├── pages/
│               │   ├── inicio/
│               │   ├── login/
│               │   └── registro/
│               ├── services/
│               ├── app.config.ts
│               └── app.routes.ts
│
├── BaseDatos/
├── Documentacion/
└── README.md
```

### Responsabilidades del Backend

| Capa | Responsabilidad |
|---|---|
| Controllers | Recepción y gestión de solicitudes HTTP. |
| Services | Ejecución de la lógica de negocio. |
| Interfaces | Definición de contratos de servicios. |
| Data | Configuración del contexto de persistencia. |
| Models | Representación de las entidades del dominio. |
| DTOs | Transferencia y validación de información. |

### Flujo de comunicación

```text
┌──────────────────────┐
│       Angular        │
│   Interfaz de usuario│
└──────────┬───────────┘
           │ HTTP / JSON
           ▼
┌──────────────────────┐
│ ASP.NET Core Web API │
│      Controllers     │
└──────────┬───────────┘
           ▼
┌──────────────────────┐
│       Services       │
│    Lógica de negocio │
└──────────┬───────────┘
           ▼
┌──────────────────────┐
│ Entity Framework Core│
│    Acceso a datos    │
└──────────┬───────────┘
           ▼
┌──────────────────────┐
│   Microsoft SQL     │
│       Server         │
└──────────────────────┘
```

---

## Base de datos

La aplicación utiliza Microsoft SQL Server como motor de persistencia.

**Base de datos:** `ProyectoFullStackDB`

El acceso a los datos se realiza mediante Entity Framework Core, utilizando el enfoque Code First y migraciones para administrar los cambios en el esquema de la base de datos.

La cadena de conexión se configura localmente en `appsettings.json`.

---

## Ejecución del proyecto

### Requisitos

- .NET 8 SDK.
- Visual Studio 2022.
- Microsoft SQL Server.
- SQL Server Management Studio.
- Node.js y npm.
- Angular CLI.

### 1. Obtener el código fuente

```bash
git clone https://github.com/csanchezm21/ProyectoFullStack.git

cd ProyectoFullStack
```

### 2. Configurar el Backend

1. Abrir la solución del Backend en Visual Studio 2022.
2. Configurar la cadena de conexión a SQL Server.
3. Verificar la disponibilidad de la base de datos `ProyectoFullStackDB`.
4. Aplicar las migraciones pendientes, si corresponde.
5. Ejecutar el proyecto ASP.NET Core Web API.

**API local:**

```text
https://localhost:7281
```

**Documentación Swagger:**

```text
https://localhost:7281/swagger/index.html
```

### 3. Configurar el Frontend

Desde la raíz del repositorio, ingresar a la carpeta:

```bash
cd Frontend/frontend
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
ng serve
```

Abrir en el navegador:

```text
http://localhost:4200
```

El Backend debe estar activo para permitir la consulta de productos desde Angular.

---

## Configuración y seguridad

Para ejecutar el proyecto correctamente:

- Configurar las cadenas de conexión según el entorno local.
- Mantener las credenciales fuera del control de versiones.
- No publicar claves JWT ni contraseñas.
- Verificar la configuración de CORS entre Angular y el Backend.
- Utilizar HTTPS durante la ejecución local.

---

## Roadmap

Las siguientes funcionalidades hacen parte de la evolución prevista de la solución:

- [ ] Integración del registro de usuarios desde Angular.
- [ ] Integración del inicio de sesión con JWT.
- [ ] Gestión del token y estado de autenticación.
- [ ] Protección de rutas según el rol del usuario.
- [ ] Implementación del CRUD de productos desde Angular.
- [ ] Administración de imágenes desde el Backend.
- [ ] Pruebas funcionales y de integración.
- [ ] Preparación para despliegue en un entorno de producción.

---

## Autor

**César Sánchez**

Desarrollador de software en formación, con enfoque en desarrollo Backend y Full Stack, construcción de API REST, gestión de bases de datos relacionales y desarrollo de aplicaciones web.

**Tecnologías de interés:** C#, .NET, SQL Server, Angular y Java.

- GitHub: [csanchezm21](https://github.com/csanchezm21)
- Repositorio: [ProyectoFullStack](https://github.com/csanchezm21/ProyectoFullStack)

---

*Proyecto en desarrollo activo. La documentación y las funcionalidades se actualizan conforme evoluciona la solución.*