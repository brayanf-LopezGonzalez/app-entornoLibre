# EntornoLibre (app móvil)

App de reportes de incidencias (Expo + React Native). Proyecto final de móviles, opción A.

## Requisitos
- Node.js LTS
- App **Expo Go** en tu celular (o un emulador)

## Arrancar
```bash
npm install
cp .env.example .env      # y pon la URL de la API de Diego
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
