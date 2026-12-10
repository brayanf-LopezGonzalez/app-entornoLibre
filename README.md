# EntornoLibre (app móvil)

App de reportes de incidencias (Expo + React Native).

## Entregables del Proyecto
1. **Diseño de Pantallas (UI):** [Ver mockups en Google Stitch](https://stitch.google.com/projects/10398469523665493735)
2. **Repositorio del Backend:** [Ver código fuente y `schema.prisma` en GitHub](https://github.com/DiegoOntiveros/api-entornoLibre)
3. **Repositorio de la App Móvil:** [Ver código fuente en GitHub](https://github.com/brayanf-LopezGonzalez/app-entornoLibre)
4. **Archivo Ejecutable (`.apk`):** [Descargar APK para Android](https://drive.google.com/file/d/1htHojGKWRxTJJD7-MClf6tzua2oRx1xw/view?usp=sharing)
5. **Video Demostrativo (Respaldo):** [Ver grabación de flujo completo (máx. 2 min)](https://drive.google.com/file/d/1-pTC49mbrrUxLpDvfBWXp4LV5GPfDes7/view?usp=sharing)

## Requisitos
- Node.js LTS
- App **Expo Go** en tu celular (o un emulador)

## Arrancar
```bash
npm install
cp .env.example .env 
npx expo start
```
Escanea el QR con Expo Go.

## Estructura
- `app/` pantallas (Expo Router): `(auth)` login/registro, `(tabs)` Inicio/Reportar/Mis reportes, `report/[id]`, `edit/[id]`
- `components/` Button, Input, ReportCard, ReportForm, StatusBadge, ScreenStates
- `services/` axios (`api.js`), `auth.js`, `reports.js`
- `context/AuthContext.js` sesión con JWT guardado en SecureStore
- `constants/theme.js` colores, tipografía y espaciado del diseño de Stitch

## Contrato esperado con la API
- `POST /auth/login`, `POST /auth/register` -> `{ token, user: { id, name, email } }`
- `GET /reports`, `GET /reports/mine`, `GET /reports/:id`
- `POST /reports`, `PUT /reports/:id` (multipart: title, description, category, locationText, image)
- `DELETE /reports/:id`
- Report: `id, title, description, category, status, imageUrl, locationText, createdAt, userId`
- Errores: `{ message: "..." }`

## APK
```bash
npm i -g eas-cli
eas login
eas build -p android --profile preview
```
Define `EXPO_PUBLIC_API_URL` en EAS (`eas env:create`) antes de compilar.

## Git
Trabaja en tu rama y abre Pull Request a `main`. Nunca subas `.env`.
