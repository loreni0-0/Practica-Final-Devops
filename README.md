# Practica Final DevOps - CI/CD con GitHub Actions

Aplicacion web **Hola Mundo** en Node.js (Express) con pruebas unitarias (Jest + Supertest), contenedor Docker y pipeline CI/CD en GitHub Actions para probar, publicar la imagen en Docker Hub y desplegar en produccion en Render.

## Estructura del proyecto

- `src/app.js`: Configuracion de rutas de Express (`/` y `/health`).
- `src/server.js`: Punto de entrada del servidor HTTP.
- `tests/app.test.js`: Pruebas unitarias de los endpoints.
- `Dockerfile` y `.dockerignore`: Definicion de imagen Docker.
- `.github/workflows/ci-cd.yml`: Pipeline CI/CD de GitHub Actions.
- `render.yaml`: Configuracion opcional de servicio web en Render.

## Ejecucion local

```bash
npm install
npm test
npm start
```

La aplicacion estara disponible en `http://localhost:3000`.

## Ejecucion con Docker

```bash
docker build -t practica-final-devops .
docker run -p 3000:3000 practica-final-devops
```

## Configuracion de CI/CD en GitHub

En tu repositorio de GitHub ve a **Settings > Secrets and variables > Actions** y agrega los siguientes secretos:

1. `DOCKERHUB_USERNAME`: Tu usuario de Docker Hub.
2. `DOCKERHUB_TOKEN`: Un Access Token de Docker Hub (creado en Docker Hub > Account Settings > Security).
3. `RENDER_DEPLOY_HOOK_URL`: La URL del **Deploy Hook** de tu Web Service en Render.

### Configuracion en Render

1. Crea un **Web Service** en Render conectado a tu imagen de Docker Hub (`<tu-usuario>/practica-final-devops:latest`) o a tu repositorio GitHub usando Docker.
2. Desactiva **Auto-Deploy** en Render para que el despliegue ocurra unicamente cuando GitHub Actions pase las pruebas y suba la imagen.
3. Copia el **Deploy Hook** desde **Settings > Deploy Hook** en Render y guardalo como el secreto `RENDER_DEPLOY_HOOK_URL` en GitHub.
