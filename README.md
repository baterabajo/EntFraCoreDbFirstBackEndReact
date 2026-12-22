# Frontend: EntFraCoreDbFirstBackEndReact

## React + TypeScript + Vite + ASP.NET Core Web API + SQL Server

Aplicación Full Stack conectada a SQL Server mediante ASP.NET Core Web API (.NET 10) y Entity Framework Core Database-First.

- **Backend:** EntFraCoreDbFirstBackEnd
- **Frontend React:** EntFraCoreDbFirstBackEndReact
- **Base de datos:** CrudApDbFirst
- **Repositorio frontend:** https://github.com/baterabajo/EntFraCoreDbFirstBackEndReact

## 1. Tecnologías utilizadas

### Backend

- C#
- .NET 10
- ASP.NET Core Web API
- SQL Server
- Entity Framework Core
- Database-First
- JWT Authentication
- BCrypt

### Frontend

- React
- TypeScript
- Vite
- React Router
- CSS
- Fetch API

### Herramientas de desarrollo

- Visual Studio 2026
- Visual Studio Code
- Node.js
- NVM for Windows
- Git
- GitHub

---

## 2. Desarrollo del Frontend React

El frontend permite administrar clientes, productos y facturas mediante servicios REST que consumen los endpoints del backend.

### Funcionalidades

- Crear aplicación React con TypeScript.
- Configurar variables de entorno.
- Crear interfaces TypeScript (DTOs).
- Crear servicios para consumir la API.
- Crear componentes reutilizables.
- Separar la lógica de la presentación.
- Configurar navegación con React Router.
- Implementar operaciones CRUD.
- Implementar autenticación JWT.
- Proteger rutas privadas.
- Implementar cierre de sesión.

### Componentes principales

- ClientList
- ClientListView
- ProductList
- InvoiceList
- Login
- MyToolBar

---

## 3. Crear el proyecto React

Se utiliza Vite para crear la aplicación React con TypeScript.

### Comprobar Node.js

```bash
node -v
npm -v
```

### Crear un proyecto nuevo

```bash
npm create vite@latest ReactInvoce -- --template react-ts
```

Entrar en la carpeta:

```bash
cd ReactInvoce
```

Abrir Visual Studio Code:

```bash
code .
```

Instalar dependencias:

```bash
npm install
```

Ejecutar la aplicación:

```bash
npm run dev
```

Dirección local:

```text
http://localhost:5173/
```

### Comandos principales de Vite

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

---

## 4. Instalar y configurar React Router

React Router permite navegar entre las diferentes páginas de la aplicación.

Instalar:

```bash
npm install react-router-dom
```

Ejemplo de rutas:

Archivo: `src/App.tsx`

```tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ClientList from "./components/client-list/ClientList";
import ProductList from "./components/product-list/ProductList";
import InvoiceList from "./components/invoice-list/InvoiceList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/clients" />} />
        <Route path="/clients" element={<ClientList />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/invoices" element={<InvoiceList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

---

## 5. Configurar variables de entorno

Vite utiliza archivos `.env` para configurar valores del proyecto.

Archivo:

`/.env.development`

```env
VITE_API_URL=https://localhost:44359/api
```

En los servicios se accede mediante:

```typescript
import.meta.env.VITE_API_URL;
```

Ejemplo:

```typescript
const endpoint = `${import.meta.env.VITE_API_URL}/Client`;
```

**Importante:** las variables que comienzan por `VITE_` se incorporan al código del frontend y pueden ser visibles en el navegador. No guardar contraseñas, claves JWT ni secretos en ellas.

Para producción se puede utilizar `.env.production` con la dirección de la API correspondiente.

---

## 6. Crear interfaces TypeScript (DTOs)

Las interfaces representan los datos que recibe y envía el frontend a la API.

Carpeta:

`src/interfaces/`

Ejemplo: `client.ts`

```typescript
export interface CreateClientRequest {
  name: string;
}

export interface UpdateClientRequest {
  id: number;
  name: string;
}

export interface GetClientResponse {
  id: number;
  name: string;
}
```

También se crean las interfaces para productos, facturas y autenticación.

Ejemplo: `login.ts`

```typescript
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  name: string;
  email: string;
}
```

# React + TypeScript + Vite

## 1. Crear el proyecto React

Desde PowerShell ejecutamos:

```bash
npm create vite@latest ReactInvoce -- --template react-ts
```

Este comando utiliza `npm` para descargar y ejecutar `create-vite`, la herramienta que permite crear proyectos con Vite.

Seleccionamos la plantilla React + TypeScript.

### ¿Por qué ESLint?

ESLint es una herramienta muy utilizada en proyectos React + TypeScript para detectar errores, advertir sobre posibles problemas y mantener buenas prácticas de código.

## 2. Ejecutar el proyecto

Ingresamos a la carpeta:

```powershell
cd E:\React\ReactInvoce
```

Instalamos las dependencias:

```bash
npm install
```

Instalamos React Router:

```bash
npm install react-router-dom
```

React Router permite manejar la navegación entre diferentes componentes y páginas, por ejemplo:

- `/login`
- `/clients`
- `/products`
- `/invoices`

Ejecutamos el proyecto:

```bash
npm run dev
```

Vite mostrará una dirección similar a esta:

```text
VITE v8.4.2 ready in 969 ms

Local: http://localhost:5173/
Network: use --host to expose
```

Abrimos el navegador en:

http://localhost:5173/

## 3. Estructura inicial del proyecto

```text
ReactInvoce
│
├── public
├── src
│   ├── assets
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Organización que utilizaremos

Dentro de `src` organizaremos nuestro código:

```text
src
│
├── interfaces
├── services
├── components
├── pages
├── routes
└── auth
```

Esta estructura permite separar las responsabilidades de la aplicación.

| Carpeta    | Responsabilidad                     |
| ---------- | ----------------------------------- |
| interfaces | Interfaces TypeScript y DTOs        |
| services   | Comunicación con el backend         |
| components | Componentes reutilizables           |
| pages      | Páginas principales                 |
| routes     | Configuración de navegación         |
| auth       | Autenticación y protección de rutas |

## 4. Equivalencias Angular → React

| Angular                 | React                     |
| ----------------------- | ------------------------- |
| `OnInit`                | `useEffect`               |
| `signal()`              | `useState()`              |
| `MatTableDataSource`    | Tabla React               |
| `MatPaginator`          | Paginación con estado     |
| `MatDialog`             | Modal React               |
| `inject(ClientService)` | Importar servicio         |
| `subscribe()`           | `async/await` o `.then()` |

## 5. Equivalencia de los servicios

En Angular utilizamos:

- `HttpClient`
- `Observable`
- `subscribe()`

En React utilizaremos:

- `fetch()`
- `Promise`
- `async/await`

La finalidad es la misma: comunicarnos con el backend ASP.NET Core Web API.

La diferencia está en la forma de realizar y gestionar las peticiones HTTP.

## 6. Configurar la dirección del backend

Ya tenemos la dirección de nuestro backend ASP.NET Core:

```text
https://localhost:44359/api
```

Vamos a configurar React con Vite.

### Paso 1. Crear el archivo `.env.development`

En la raíz del proyecto `ReactInvoce`, al mismo nivel que `package.json`, creamos:

```text
.env.development
```

Escribimos:

```env
VITE_API_URL=https://localhost:44359/api
```

Esta variable permite utilizar la dirección del backend desde nuestros servicios.

Ejemplo de uso:

```typescript
const endpoint = `${import.meta.env.VITE_API_URL}/Client`;
```

**Importante:** después de modificar un archivo `.env`, debemos reiniciar el servidor de Vite para que cargue los cambios.

## 7. React useState()

`useState` es un Hook de React.

Un Hook es una función especial que permite utilizar características de React dentro de componentes funcionales.

### Comparación directa

| Operación  | Angular Signal         | React useState     |
| ---------- | ---------------------- | ------------------ |
| Crear      | `signal([])`           | `useState([])`     |
| Consultar  | `clientList()`         | `clients`          |
| Actualizar | `clientList.set(data)` | `setClients(data)` |

Ejemplo React:

```typescript
const [clients, setClients] = useState<GetClientResponse[]>([]);
```

- `clients`: contiene el estado actual.
- `setClients`: permite actualizar el estado.
- `useState`: Hook que administra el estado del componente.

## 8. React useEffect()

`useEffect` es un Hook de React que permite ejecutar efectos secundarios, por ejemplo, consultar información del backend cuando se monta un componente.

Ejemplo:

```typescript
useEffect(() => {
  loadClients();
}, []);
```

Entendamos cada parte:

- `useEffect`: Hook de React.
- `() => {}`: función que contiene el código que queremos ejecutar.
- `loadClients()`: método que consulta los clientes.
- `[]`: indica que el efecto se ejecuta al montar el componente, en condiciones normales, una vez.

En modo desarrollo, React Strict Mode puede ejecutar un ciclo adicional de efectos para ayudar a detectar problemas.

### Comparación Angular y React

| Angular                      | React                  |
| ---------------------------- | ---------------------- |
| `ngOnInit()`                 | `useEffect()`          |
| `this.loadClients()`         | `loadClients()`        |
| Ciclo de vida del componente | Efectos del componente |

La diferencia es que Angular utiliza Observable y `subscribe()`, mientras que nuestro servicio React utiliza Promise y `async/await`.

## 9. Entender la consulta de clientes

### Equivalencias

| Angular                 | React                             |
| ----------------------- | --------------------------------- |
| `private loadClients()` | `const loadClients = async () =>` |
| `subscribe()`           | `await`                           |
| `next: (data)`          | `const data =`                    |
| `clientList.set(data)`  | `setClients(data)`                |
| `error:`                | `catch (error)`                   |

Ejemplo simplificado en React:

```typescript
const loadClients = async () => {
  try {
    const data = await clientService.getClients();
    setClients(data);
  } catch (error) {
    console.error("Error al consultar clientes:", error);
  }
};
```

## 10. Mostrar la lista de clientes

En Angular utilizamos `*ngFor`.

En React utilizamos `.map()`.

| Angular             | React           |
| ------------------- | --------------- |
| `*ngFor`            | `.map()`        |
| `clientList()`      | `clients`       |
| `{{ client.name }}` | `{client.name}` |

Ejemplo React:

```tsx
<tbody>
  {clients.map((client) => (
    <tr key={client.id}>
      <td>{client.id}</td>
      <td>{client.name}</td>
    </tr>
  ))}
</tbody>
```

La propiedad `key` permite a React identificar cada elemento de la lista.

## 11. Filtrar clientes

En Angular utilizamos:

```typescript
dataSource.filter;
```

En React utilizaremos:

```typescript
clients.filter();
```

### Equivalencias

| Angular              | React              |
| -------------------- | ------------------ |
| `dataSource.filter`  | `clients.filter()` |
| `(input)`            | `onChange`         |
| `event.target.value` | `e.target.value`   |

Ejemplo React:

```typescript
const filteredClients = clients.filter((client) =>
  client.name.toLowerCase().includes(filter.toLowerCase()),
);
```

El resultado contiene únicamente los clientes cuyo nombre coincide con el texto de búsqueda.

## 12. Inicializar Git y preparar el repositorio

Desde PowerShell ingresamos a la carpeta del proyecto:

```powershell
cd E:\React\ReactInvoce
```

Inicializamos Git:

```bash
git init
```

Establecemos la rama principal:

```bash
git branch -M main
```

Agregamos los archivos:

```bash
git add .
```

Comprobamos el estado:

```bash
git status
```

Con estos comandos dejamos preparado el proyecto para realizar el primer commit y posteriormente conectarlo con GitHub.

---

## 7. Crear servicios para consumir la API

Los servicios separan las peticiones HTTP de los componentes visuales.

Carpeta:

`src/services/`

Servicios principales:

- `clientService.ts`
- `product-service.ts`
- `invoice-service.ts`
- `auth.ts`

Ejemplo de servicio de clientes:

```typescript
import type {
  CreateClientRequest,
  GetClientResponse,
  UpdateClientRequest,
} from "../interfaces/client";

const endpoint = `${import.meta.env.VITE_API_URL}/Client`;

export const clientService = {
  async getClients(): Promise<GetClientResponse[]> {
    const response = await fetch(`${endpoint}/GetTbClientAll`);

    if (!response.ok) {
      throw new Error("Error fetching clients");
    }

    return response.json();
  },

  async createClient(req: CreateClientRequest): Promise<void> {
    const response = await fetch(`${endpoint}/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req),
    });

    if (!response.ok) {
      throw new Error("Error creating client");
    }
  },

  async updateClient(req: UpdateClientRequest): Promise<void> {
    const response = await fetch(`${endpoint}/update/${req.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req),
    });

    if (!response.ok) {
      throw new Error("Error updating client");
    }
  },
};
```

---

## 8. Separar lógica y presentación en React

Una buena práctica es separar la lógica de negocio de la presentación visual.

Ejemplo de estructura:

```text
src/
 └── components/
      └── client-list/
           ├── ClientList.tsx
           ├── ClientListView.tsx
           ├── useClients.ts
           └── ClientList.css
```

### Responsabilidades

| Archivo            | Responsabilidad                |
| ------------------ | ------------------------------ |
| ClientList.tsx     | Conecta la lógica con la vista |
| ClientListView.tsx | Presentación visual            |
| useClients.ts      | Estados y operaciones CRUD     |
| ClientList.css     | Estilos                        |

El hook personalizado `useClients` contiene las operaciones para consultar, crear, modificar, eliminar y buscar clientes.

El componente `ClientListView` recibe los datos y funciones mediante props.

Esta estructura permite modificar el diseño sin alterar la lógica de negocio.

---

## 9. Crear componentes React

Los componentes representan las diferentes pantallas y funcionalidades de la aplicación.

Estructura:

```text
src/
 └── components/
      ├── client-list/
      ├── client-add-edit/
      ├── product-list/
      ├── product-add-edit/
      ├── invoice-list/
      ├── invoice-add-edit/
      └── my-tool-bar/
```

Los componentes se crean mediante archivos `.tsx`.

A diferencia de Angular, React no utiliza Angular CLI ni el comando `ng generate component`.

Se crean los archivos directamente desde Visual Studio Code.

---

# PARTE 2. AUTENTICACIÓN JWT

## 10. ¿Qué es JWT?

JWT (JSON Web Token) es un mecanismo de autenticación que permite identificar a un usuario mediante un token firmado digitalmente.

En este proyecto utilizamos:

- **Backend:** ASP.NET Core Web API .NET 10.
- **Frontend:** React + TypeScript.
- **Base de datos:** SQL Server.
- **ORM:** Entity Framework Core Database-First.
- **Autenticación:** JWT.
- **Contraseñas:** BCrypt.

### Flujo de autenticación

1. El usuario ingresa correo y contraseña en React.
2. React envía las credenciales al backend.
3. ASP.NET Core consulta el usuario en SQL Server.
4. BCrypt verifica la contraseña.
5. ASP.NET Core genera un JWT.
6. La API devuelve el token a React.
7. React almacena el token.
8. Los servicios envían el JWT en las peticiones HTTP protegidas.
9. ASP.NET Core valida el token antes de permitir el acceso a los controladores protegidos.

---

## 11. Crear la tabla de usuarios en SQL Server

Creamos la tabla `Tb_User` para almacenar los usuarios del sistema.

```sql
CREATE TABLE Tb_User
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(150) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(500) NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETDATE()
);
```

### Descripción de los campos

| Campo        | Descripción                            |
| ------------ | -------------------------------------- |
| Id           | Identificador del usuario              |
| Name         | Nombre del usuario                     |
| Email        | Correo electrónico                     |
| PasswordHash | Contraseña almacenada como hash BCrypt |
| IsActive     | Estado del usuario                     |
| CreatedAt    | Fecha de creación                      |

**Importante:** nunca debemos almacenar contraseñas en texto plano.

---

## 12. Configurar Entity Framework Database-First

Después de crear la tabla, actualizamos los modelos de Entity Framework.

Desde la consola Package Manager de Visual Studio:

```powershell
Scaffold-DbContext "Name=ConnectionString" Microsoft.EntityFrameworkCore.SqlServer -OutputDir Data/Model -Context dbFirstContext -contextDir Data -Force
```

Se genera el modelo `TbUser`.

```csharp
public partial class TbUser
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public string Email { get; set; } = null!;
    public string PasswordHash { get; set; } = null!;
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
}
```

---

## 13. Instalar paquetes NuGet del backend

Desde Visual Studio:

```powershell
Install-Package Microsoft.AspNetCore.Authentication.JwtBearer -Version 10.0.1

Install-Package BCrypt.Net-Next
```

- `Microsoft.AspNetCore.Authentication.JwtBearer`: permite validar los tokens JWT.
- `BCrypt.Net-Next`: permite generar y verificar hashes de contraseñas.

---

## 14. Configurar JWT en appsettings.json

En el proyecto backend agregamos la configuración JWT:

```json
"Jwt": {
  "Key": "REEMPLAZAR_POR_UN_SECRETO_ALEATORIO_LARGO",
  "Issuer": "EntFraCoreDbFirst",
  "Audience": "ReactInvoce",
  "DurationInMinutes": 60
}
```

| Propiedad         | Responsabilidad                    |
| ----------------- | ---------------------------------- |
| Key               | Clave secreta para firmar el token |
| Issuer            | Emisor del token                   |
| Audience          | Aplicación destinataria            |
| DurationInMinutes | Tiempo de duración del token       |

La audiencia debe coincidir con la configuración utilizada al generar y validar el JWT en el backend.

**Seguridad:** no publicar la clave JWT en GitHub. En producción debe almacenarse en variables de entorno o en un gestor de secretos.

---

## 15. Configurar JWT en Program.cs

Agregar los espacios de nombres:

```csharp
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
```

Configurar autenticación:

```csharp
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("JWT Key no configurada.");

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,

            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],

            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtKey))
        };
    });

builder.Services.AddAuthorization();
```

### Configurar el middleware

```csharp
app.UseHttpsRedirection();

app.UseCors("myPolicy");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();
```

**Importante:** `UseAuthentication()` debe ejecutarse antes de `UseAuthorization()`.

---

## 16. Crear AuthDto.cs

Creamos los DTO para recibir las credenciales y devolver la respuesta.

```csharp
namespace EntFraCoreDbFirst.DTOs
{
    public class AuthDto
    {
        public record LoginRequest(
            string Email,
            string Password
        );

        public record LoginResponse(
            string Token,
            string Name,
            string Email
        );
    }
}
```

- `LoginRequest`: recibe correo y contraseña.
- `LoginResponse`: devuelve el JWT y los datos básicos del usuario.

---

## 17. Usuario de prueba

Credenciales creadas para realizar las pruebas:

| Campo    | Valor          |
| -------- | -------------- |
| Email    | admin@demo.com |
| Password | Admin123\*     |

Estas credenciales son únicamente para desarrollo y pruebas. No deben utilizarse en producción.

## 18. Probar el Login en Swagger

Ejecutamos el backend desde Visual Studio.

Dirección de Swagger:

```text
https://localhost:44359/swagger/index.html
```

Buscamos el endpoint:

```text
POST /api/Auth/Login
```

Enviamos las credenciales:

```json
{
  "email": "admin@demo.com",
  "password": "Admin123*"
}
```

Si las credenciales son correctas, obtenemos una respuesta similar a esta:

```json
{
  "token": "JWT_GENERADO",
  "name": "Administrador",
  "email": "admin@demo.com"
}
```

La respuesta HTTP será:

```text
200 OK
```

El backend devuelve el JWT que utilizará React para autenticarse ante la API.

---

## 19. Probar el Login desde React

Primero ejecutamos el backend desde Visual Studio.

Después abrimos una terminal en la carpeta del frontend:

```powershell
E:\React\ReactInvoce
```

Ejecutamos React:

```bash
npm run dev
```

Abrimos en el navegador:

```text
http://localhost:5173
```

Ingresamos las credenciales de prueba.

Comprobamos el proceso:

1. React muestra el formulario de Login.
2. El usuario ingresa su correo y contraseña.
3. React envía las credenciales al backend.
4. ASP.NET Core verifica el usuario.
5. BCrypt comprueba la contraseña.
6. ASP.NET Core genera el JWT.
7. React recibe el token.
8. React almacena el token en `sessionStorage`.
9. React redirige al usuario a `/invoices`.

---

## 20. Probar el acceso protegido

Cuando React consulta las facturas, debe enviar el JWT en el encabezado HTTP.

Ejemplo:

```http
GET /api/Invoice/GetTbInvoiceAll
Authorization: Bearer JWT_GENERADO
```

En React, el archivo `api.ts` puede encargarse de agregar automáticamente el token a las peticiones.

Ejemplo:

```typescript
const token = sessionStorage.getItem("token");

const response = await fetch(url, {
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
});
```

ASP.NET Core valida:

- La firma del token.
- El emisor (`Issuer`).
- La audiencia (`Audience`).
- La fecha de expiración.

Si el token es válido, permite el acceso al endpoint protegido.

Si no hay un token válido, responde:

```text
401 Unauthorized
```

---

# PARTE 4. CONCEPTOS IMPORTANTES

## 21. Estructura de un JWT

Un JWT está compuesto por tres partes:

```text
HEADER.PAYLOAD.SIGNATURE
```

| Parte     | Descripción                                       |
| --------- | ------------------------------------------------- |
| Header    | Algoritmo utilizado para firmar el token          |
| Payload   | Claims o información del usuario                  |
| Signature | Firma digital que permite verificar la integridad |

Un JWT firmado no está cifrado por defecto. No debemos incluir contraseñas ni información confidencial en sus claims.

---

## 22. Diferencia entre ProtectedRoute y Authorize

| React                             | ASP.NET Core                        |
| --------------------------------- | ----------------------------------- |
| ProtectedRoute                    | `[Authorize]`                       |
| Controla la navegación            | Protege los endpoints               |
| Se ejecuta en el frontend         | Se ejecuta en el backend            |
| Comprueba si existe un token      | Valida el JWT                       |
| Redirige al Login si no hay token | Responde 401 si no hay autorización |

**Importante:** `ProtectedRoute` no reemplaza a `[Authorize]`.

La seguridad real de la API debe estar implementada en el backend ASP.NET Core.

---

## 23. Resumen de archivos

### Backend ASP.NET Core

| Archivo                | Responsabilidad                               |
| ---------------------- | --------------------------------------------- |
| `appsettings.json`     | Configuración JWT                             |
| `Program.cs`           | Configuración de autenticación y autorización |
| `AuthDto.cs`           | DTO de Login                                  |
| `AuthController.cs`    | Autenticación y generación del token          |
| `InvoiceController.cs` | Controlador protegido                         |
| `TbUser.cs`            | Modelo del usuario                            |

### Frontend React + TypeScript

| Archivo                                    | Responsabilidad                            |
| ------------------------------------------ | ------------------------------------------ |
| `src/interfaces/auth.ts`                   | Interfaces para Login                      |
| `src/services/auth.ts`                     | Comunicación con la API para autenticación |
| `src/components/login/Login.tsx`           | Formulario de Login                        |
| `src/services/api.ts`                      | Envío automático del JWT en las peticiones |
| `src/components/ProtectedRoute.tsx`        | Protección de rutas                        |
| `src/App.tsx`                              | Configuración de rutas                     |
| `src/components/my-tool-bar/MyToolBar.tsx` | Barra de navegación y cierre de sesión     |

---

## 24. Recomendaciones de seguridad

- Utilizar HTTPS.
- No guardar contraseñas en texto plano.
- Utilizar BCrypt para proteger las contraseñas.
- No publicar la clave JWT en GitHub.
- Mantener una duración limitada del token.
- No almacenar información sensible en los claims.
- Validar siempre el JWT en el backend.
- Considerar una estrategia de almacenamiento más segura para producción, como cookies `HttpOnly`, `Secure` y `SameSite`, con protección CSRF adecuada.
- Implementar una estrategia de renovación y revocación de tokens si los requisitos del sistema lo necesitan.

---

## 25. Conclusión

La autenticación JWT permite integrar React con ASP.NET Core Web API de forma segura mediante tokens firmados.

React administra el formulario de acceso, recibe y almacena el token y lo envía en las peticiones HTTP mediante un servicio común.

ASP.NET Core valida el token y autoriza el acceso a los controladores protegidos.

De esta manera, se separan las responsabilidades del frontend y backend, manteniendo la autenticación centralizada en la API.

**Tecnologías utilizadas:**

- React + TypeScript.
- Vite.
- React Router.
- ASP.NET Core Web API .NET 10.
- SQL Server.
- Entity Framework Core Database First.
- JWT.
- BCrypt.

## 🐳 Docker – ReactInvoce

Esta sección explica cómo construir, ejecutar, detener y actualizar el contenedor Docker de la aplicación React.

### 1. Requisitos previos

- Docker Desktop instalado y funcionando.
- Proyecto React ubicado en `E:\React\ReactInvoce`.
- Backend .NET ejecutándose.

### 2. Archivos de configuración

**Dockerfile**

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
```

**.dockerignore**

```text
node_modules
dist
.git
.env
```

**.env.development**

```env
VITE_API_URL=https://localhost:44359/api
```

> Importante: `.env.development` debe incluirse en la imagen para que Vite pueda utilizar la dirección del backend.

### 3. Construir la imagen

Desde la terminal de VS Code, ubicada en la raíz del proyecto:

```powershell
docker build -t react-invoce .
```

Este comando construye la imagen llamada `react-invoce`.

### 4. Crear e iniciar el contenedor

```powershell
docker run -d --name react-invoce-container -p 5173:5173 react-invoce
```

La aplicación estará disponible en:

- Aplicación: http://localhost:5173
- Login: http://localhost:5173/login

### 5. Comprobar el contenedor

Ver todos los contenedores activos:

```powershell
docker ps
```

Ver también los contenedores detenidos:

```powershell
docker ps -a
```

Consultar los registros del contenedor:

```powershell
docker logs react-invoce-container
```

### 6. Detener el contenedor

```powershell
docker stop react-invoce-container
```

### 7. Actualizar la aplicación después de realizar cambios

Cuando se modifique el código React, es necesario reconstruir la imagen y reemplazar el contenedor.

Ejecutar los siguientes comandos en orden:

**Paso 1. Detener el contenedor anterior**

```powershell
docker stop react-invoce-container
```

**Paso 2. Eliminar el contenedor anterior**

```powershell
docker rm react-invoce-container
```

**Paso 3. Construir nuevamente la imagen**

```powershell
docker build -t react-invoce .
```

**Paso 4. Crear el nuevo contenedor**

```powershell
docker run -d --name react-invoce-container -p 5173:5173 react-invoce
```

**Paso 5. Comprobar la aplicación**

Abrir en el navegador:

http://localhost:5173

### 8. Configuración CORS del backend .NET

El backend debe permitir los orígenes desde los cuales se ejecuta React y Angular.

Ejemplo:

```csharp
.WithOrigins(
    "http://localhost:4200", // Angular
    "http://localhost:5173", // React Docker
    "http://localhost:5174"  // React local
)
.AllowAnyHeader()
.AllowAnyMethod();
```

### 9. Comandos útiles

| Comando               | Descripción                     |
| --------------------- | ------------------------------- |
| `docker images`       | Ver imágenes disponibles        |
| `docker ps`           | Ver contenedores activos        |
| `docker ps -a`        | Ver todos los contenedores      |
| `docker stop nombre`  | Detener un contenedor           |
| `docker start nombre` | Iniciar un contenedor existente |
| `docker rm nombre`    | Eliminar un contenedor detenido |
| `docker logs nombre`  | Consultar registros             |

---

**Estado actual del proyecto**

- Imagen: `react-invoce`
- Contenedor: `react-invoce-container`
- Puerto: `5173`
- Backend: ASP.NET Core Web API .NET
