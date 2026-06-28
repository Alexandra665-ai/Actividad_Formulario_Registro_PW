# Actividad 3.2 - Formulario de Registro

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (DOM)
- Node.js
- Express
- MySQL
- bcrypt

## Funcionalidades implementadas

- Registro de usuarios.
- Validación en tiempo real utilizando JavaScript y el DOM.
- Validación del nombre de usuario (mínimo 6 caracteres y sin caracteres especiales).
- Validación del correo electrónico mediante expresiones regulares.
- Validación de contraseña (mínimo 8 caracteres, una mayúscula, una minúscula y un número).
- Confirmación de contraseña.
- Verificación de disponibilidad del nombre de usuario.
- Verificación de disponibilidad del correo electrónico.
- Mensajes de retroalimentación para cada campo.
- Cambio de color de los campos según su estado (válido o inválido).
- Botón Registrar habilitado únicamente cuando todos los campos son válidos.
- Registro de la información en una base de datos MySQL.
- Almacenamiento seguro de contraseñas mediante bcrypt.

## Estructura del proyecto

```
Actividad_Formulario_Registro_PW
│
├── public
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── query.txt
│
├── server.js
├── package.json
└── package-lock.json
```

---

## Base de datos

El proyecto utiliza una base de datos llamada:

```
registro_usuarios
```

La tabla utilizada es:

```
usuarios
```

El script para crear la base de datos se encuentra en:

```
public/query.txt
```

---
## Instalación

1. Clonar el repositorio.

2. Instalar las dependencias:

```bash
npm install
```

3. Crear la base de datos ejecutando el script ubicado en:

```
public/query.txt
```

4. Ejecutar el servidor:

```bash
node server.js
```
5. Abrir el navegador e ingresar a:

```
http://localhost:3000
```

---
