# Mi portafolio

Sitio hecho con Next.js, listo para desplegar en Vercel.

## Qué editar
Todo el contenido (nombre, descripción, proyectos, habilidades, contacto) está en **`data/site.ts`**.
Para agregar tu CV, guarda el PDF en la carpeta `public/` como `cv.pdf` y en `data/site.ts` pon `cv: "/cv.pdf"`.

## Probar en tu computador
Necesitas Node.js 20 o superior (https://nodejs.org).

```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Subir a GitHub
```bash
git init
git add .
git commit -m "Primer commit: portafolio"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/portafolio.git
git push -u origin main
```
(Antes crea el repositorio vacío `portafolio` en https://github.com/new, sin README.)

## Desplegar en Vercel
1. Entra a https://vercel.com y regístrate con **Continue with GitHub**.
2. **Add New… → Project** y elige el repositorio `portafolio` (Import).
3. Vercel detecta Next.js solo. No cambies nada y pulsa **Deploy**.
4. En ~1 minuto tendrás tu URL `portafolio-xxxx.vercel.app`.

Desde ahora, cada `git push` a `main` actualiza el sitio automáticamente.
