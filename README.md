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
