# Catálogo & E-Commerce de Superhéroes

Plataforma web Full Stack desarrollada con **Angular**, **Node.js (Express)** y **PostgreSQL**. Permite explorar un catálogo interactivo de superhéroes, registrar e iniciar sesión con autenticación JWT, administrar héroes mediante operaciones CRUD y gestionar una lista personalizada de favoritos por usuario.

---

## Características Principales

* **Autenticación y Seguridad:** Registro de usuarios e inicio de sesión con contraseñas encriptadas (`bcryptjs`) y protección de rutas mediante tokens (`JWT`).
* **Catálogo Interactivo:** Visualización de superhéroes y sección informativa (*Learn More*) sobre el proyecto.
* **Gestión de Favoritos:** Validación de sesión activa para añadir o eliminar superhéroes de la lista de favoritos de cada usuario.
* **Administración CRUD:** Creación y gestión de nuevos registros de superhéroes en la base de datos.

---

## Tecnologías Utilizadas

### Backend
| Tecnología | Versión | Descripción |
| :--- | :--- | :--- |
| **Node.js** | v18.x | Entorno de ejecución JavaScript |
| **Express.js** | v5.x | Framework web para la API REST |
| **PostgreSQL** | v14+ | Base de datos relacional |
| **Knex.js** | v3.x | Query builder y manejo de esquema SQL |
| **Objection.js** | v3.x | ORM ligero sobre Knex para modelos relacionales |
| **JWT (jsonwebtoken)** | v9.x | Autenticación basada en tokens |
| **bcryptjs** | v3.x | Hashing y verificación de contraseñas |
| **CORS & dotenv** | - | Control de orígenes cruzados y variables de entorno |

### Frontend
| Tecnología | Versión | Descripción |
| :--- | :--- | :--- |
| **Angular** | v21.x | Framework SPA |
| **TypeScript** | v5.x | Tipado estático para JavaScript |
| **SCSS** | - | Estilos modulares |
| **Angular Router / HttpClient / Forms** | - | Navegación, consumo de API REST y formularios reactivos |

---

## Capturas del Funcionamiento

### 1. Página Principal y Sección Informativa
<img width="1366" height="768" alt="Inicio" src="https://github.com/user-attachments/assets/5a223054-329c-4c18-bd80-ac1819e7cd13" />
<img width="1366" height="768" alt="Inicio2" src="https://github.com/user-attachments/assets/f2a014b0-458e-4696-9664-2a27821463ce" />

<details>
<summary>Ver capturas de la sección "Learn More"</summary>
<br>
<img width="1366" height="768" alt="LearnMore1" src="https://github.com/user-attachments/assets/11759ac6-1b38-4dff-8ef5-e7fd17c805a8" />
<img width="1366" height="768" alt="LearnMore2" src="https://github.com/user-attachments/assets/e8845cd9-90c5-4bf1-9c7b-22a98a855eac" />
</details>

### 2. Autenticación y Validación de Sesión
<img width="1366" height="768" alt="FaltaInicioSesion" src="https://github.com/user-attachments/assets/2a5f78a9-596c-407e-bb0e-8333396415bd" />
<img width="1366" height="768" alt="InicioSesionExitoso" src="https://github.com/user-attachments/assets/d6a44499-757e-45b9-8ffe-7bba82d6d653" />

<details>
<summary>Ver flujo completo de Registro e Inicio de Sesión</summary>
<br>
<img width="1366" height="768" alt="Login" src="https://github.com/user-attachments/assets/7915d507-11c1-4573-bc46-4a597d8b0c9f" />
<img width="1366" height="768" alt="InicioSesion" src="https://github.com/user-attachments/assets/f322ecea-ffed-485b-a6c4-f0bc1d4954bb" />
<img width="1366" height="768" alt="CuentaRegistrada" src="https://github.com/user-attachments/assets/74a6e48e-bbd6-486a-b775-7967a0a6547e" />
</details>

### 3. Gestión de Superhéroes (CRUD)
<img width="1366" height="768" alt="NuevoHeroe" src="https://github.com/user-attachments/assets/b087045e-9bde-495d-80fe-adbccebcd66e" />
<img width="1366" height="768" alt="HeroeAgregadoExitoso" src="https://github.com/user-attachments/assets/10e4ac62-2753-4a80-9dc9-7dc4d13beab3" />

<details>
<summary>Ver pasos intermedios al agregar héroe</summary>
<br>
<img width="1366" height="768" alt="Agregandohereo" src="https://github.com/user-attachments/assets/e711a406-2f00-4845-8d37-72a0b61c77cd" />
<img width="1366" height="768" alt="Heroeagregado" src="https://github.com/user-attachments/assets/0e965d8f-10f2-4308-a0d0-8843bf64e9fe" />
</details>

### 4. Lista de Favoritos
<img width="1366" height="768" alt="Añadir favoritos" src="https://github.com/user-attachments/assets/eb243e20-4c86-4e17-a62b-4072d91ffd9a" />
<img width="1366" height="768" alt="Favoritos" src="https://github.com/user-attachments/assets/7d39ab6e-b08c-4181-be67-0cc64149a2ec" />

<details>
<summary>Ver eliminación de favoritos</summary>
<br>
<img width="1366" height="768" alt="Quitarfavoritos" src="https://github.com/user-attachments/assets/29a6a45f-6073-47e6-9e99-88cb82b335e8" />
<img width="1366" height="768" alt="EliminadoFavoritosExitoso" src="https://github.com/user-attachments/assets/1ef771cf-e925-415c-9438-77be0563e781" />
</details>

---

## Instalación y Ejecución Local

### Requisitos previos
* Node.js (v18 o superior)
* PostgreSQL (v14 o superior)
* Angular CLI (`npm install -g @angular/cli`)

### 1. Configurar el Backend
```bash
cd backend
npm install
