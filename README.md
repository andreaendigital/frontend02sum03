# 💪 WorkoutTracker

Aplicación de seguimiento de entrenamientos construida con **React + Vite**, utilizando **json-server** como API REST mock y **MSW** para interceptar peticiones durante los tests.

---

## 📊 Resultados de pruebas y cobertura

### Tests unitarios (Jest + React Testing Library)

| Métrica | Resultado |
|---|---|
| **Suites ejecutadas** | 7 / 7 ✅ |
| **Tests ejecutados** | 76 / 76 ✅ |
| **Tests fallidos** | 0 ✅ |

### Cobertura de código

| Aspecto | Resultado | Requisito mínimo |
|---|---|---|
| **Statements (sentencias)** | **95.14%** ✅ | ≥ 70% |
| **Branches (ramas)** | **84.78%** ✅ | — |
| **Functions (funciones)** | **96.87%** ✅ | ≥ 70% |
| **Lines (líneas)** | **96.93%** ✅ | ≥ 70% |

### Suites de pruebas unitarias

| Suite | Tests | Estado |
|---|---|---|
| `Header.test.jsx` | 8 | ✅ PASS |
| `WorkoutCard.test.jsx` | 12 | ✅ PASS |
| `WorkoutList.test.jsx` | 12 | ✅ PASS |
| `WorkoutDetail.test.jsx` | 14 | ✅ PASS |
| `App.test.jsx` | 10 | ✅ PASS |
| `restApi.test.js` | 10 | ✅ PASS |
| `graphqlApi.test.js` | 10 | ✅ PASS |

### Pruebas E2E (Cypress)

| Suite | Tests | Descripción |
|---|---|---|
| E2E 1 | 4 | Pantalla principal: header, grilla, 6 tarjetas, filtros |
| E2E 2 | 4 | Filtrar por categoría: cardio, fuerza, flexibilidad |
| E2E 3 | 5 | Ver detalle: título, calorías, ejercicios, equipamiento |
| E2E 4 | 4 | Navegación: volver, botón Inicio, seleccionar otro |

> Para ejecutar los tests: ver sección **[Pruebas unitarias](#-pruebas-unitarias-jest--rtl)** y **[Pruebas E2E](#-pruebas-e2e-cypress)** más abajo.

---

## 🧰 Stack tecnológico

| Herramienta | Uso |
|---|---|
| React 19 + Vite | Frontend |
| json-server | API REST mock (GET `/entrenamientos`, `/detalles`) |
| MSW (Mock Service Worker) | Intercepción de red en tests unitarios |
| Jest + React Testing Library | Pruebas unitarias |
| Cypress | Pruebas End-to-End (E2E) |

---

## 📁 Estructura del proyecto

```
workout-tracker/
├── db.json                  ← Base de datos de json-server
├── cypress.config.js        ← Configuración de Cypress
├── jest.config.cjs          ← Configuración de Jest
├── babel.config.cjs         ← Configuración de Babel para Jest
├── cypress/
│   ├── e2e/
│   │   └── workout_tracker.cy.js   ← 4 suites de pruebas E2E
│   ├── fixtures/
│   │   └── workouts.json
│   └── support/
│       ├── commands.js
│       └── e2e.js
└── src/
    ├── components/
    │   ├── Header.jsx
    │   ├── WorkoutCard.jsx
    │   ├── WorkoutList.jsx      ← Consume GET /entrenamientos
    │   └── WorkoutDetail.jsx    ← Consume GET /detalles?workoutId=:id
    ├── services/
    │   ├── restApi.js           ← fetch → localhost:3001/entrenamientos
    │   └── graphqlApi.js        ← fetch → localhost:3001/detalles
    ├── mocks/
    │   ├── handlers.js          ← Handlers MSW para tests
    │   ├── server.js            ← Servidor MSW (Node / Jest)
    │   └── workoutsData.js      ← Datos estáticos para MSW
    ├── __tests__/               ← Pruebas unitarias (Jest + RTL)
    │   ├── Header.test.jsx
    │   ├── WorkoutCard.test.jsx
    │   ├── WorkoutList.test.jsx
    │   ├── WorkoutDetail.test.jsx
    │   ├── App.test.jsx
    │   ├── restApi.test.js
    │   └── graphqlApi.test.js
    ├── App.jsx
    └── main.jsx
```

---

## 🚀 Orden de ejecución — DOS terminales

> ⚠️ **Importante:** la API debe iniciarse **antes** que la aplicación React.  
> Ambas terminales deben quedar **corriendo al mismo tiempo**.

---

### Terminal 1 — API REST Mock (json-server)

```bash
cd workout-tracker
npm run api
```

**Resultado esperado:**

```
JSON Server started on PORT :3001
Press CTRL-C to quit

Endpoints:
  http://localhost:3001/entrenamientos
  http://localhost:3001/detalles
```

> json-server leerá el archivo `db.json` y expondrá automáticamente:
> - `GET http://localhost:3001/entrenamientos` → lista de 6 entrenamientos
> - `GET http://localhost:3001/entrenamientos/1` → entrenamiento individual
> - `GET http://localhost:3001/detalles?workoutId=1` → detalle con ejercicios y calorías

---

### Terminal 2 — Aplicación React (Vite)

Abre **una segunda terminal** (sin cerrar la primera):

```bash
cd workout-tracker
npm run dev
```

**Resultado esperado:**

```
  VITE v8.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Abre `http://localhost:5173` en tu navegador.

---

## 🧪 Pruebas unitarias (Jest + RTL)

Los tests usan **MSW** internamente, **no necesitan** que json-server esté corriendo.

```bash
# Ejecutar todas las pruebas
npm run test

# Ejecutar con reporte de cobertura
npm run test:coverage
```

Cobertura objetivo: **≥ 70%** en Statements, Functions y Lines.

---

## 🌐 Pruebas E2E (Cypress)

Las pruebas E2E **sí requieren** ambas terminales corriendo.

### Requisito previo
Tener activas las dos terminales mencionadas arriba.

### Modo interactivo (recomendado para desarrollo)

```bash
npm run cy:open
```

Cypress abrirá su interfaz gráfica. Selecciona **E2E Testing** → elige el navegador → haz click en `workout_tracker.cy.js`.

### Modo headless (para CI/CD o revisión rápida)

```bash
npm run cy:run
```

### Suites de pruebas E2E disponibles

| Suite | Descripción |
|---|---|
| E2E 1 | Pantalla principal: header, grilla, 6 tarjetas, filtros |
| E2E 2 | Filtrar por categoría: cardio, fuerza, flexibilidad |
| E2E 3 | Ver detalle: título, calorías, ejercicios, equipamiento |
| E2E 4 | Navegación: volver a la lista, botón Inicio, seleccionar otro |

---

## 📦 Instalar dependencias desde cero

```bash
cd workout-tracker
npm install
```

---

## 🌈 API — Endpoints disponibles con json-server

| Método | URL | Descripción |
|---|---|---|
| GET | `/entrenamientos` | Lista todos los entrenamientos |
| GET | `/entrenamientos/:id` | Obtiene un entrenamiento por ID |
| GET | `/detalles` | Lista todos los detalles |
| GET | `/detalles?workoutId=:id` | Filtra detalles por entrenamiento |
| GET | `/detalles/:id` | Detalle por su propio ID |

---

## 📝 Notas importantes

- El archivo `db.json` es la única "base de datos". Si lo modificas, json-server detectará los cambios automáticamente (flag `--watch`).
- Los tests unitarios **no dependen** de json-server ni de Vite. Usan MSW con datos estáticos definidos en `src/mocks/workoutsData.js`.
- Cypress necesita que **ambas terminales** estén activas porque ejecuta el navegador real contra `http://localhost:5173`, que a su vez hace `fetch` a `http://localhost:3001`.

- ---

## 📝 Evidencias Screenshots

Frontend: 

<img width="1545" height="984" alt="Captura de pantalla 2026-12-14 214626" src="https://github.com/user-attachments/assets/d6d18732-8a09-4062-a96a-2938e001c9b9" />

<img width="920" height="890" alt="Captura de pantalla 2026-12-14 214707" src="https://github.com/user-attachments/assets/1e0975e8-2229-4d0f-a43e-9497a86336f8" />

Test:

<img width="432" height="215" alt="Captura de pantalla 2026-12-14 210624" src="https://github.com/user-attachments/assets/038dcc47-33db-4e2c-b70f-231f350c3765" />

<img width="459" height="181" alt="Captura de pantalla 2026-12-14 195907" src="https://github.com/user-attachments/assets/4669800a-f76e-4867-af54-a6018dadc7a0" />

<img width="485" height="196" alt="Captura de pantalla 2026-12-14 195919" src="https://github.com/user-attachments/assets/a50ae50d-5451-47f4-b25b-e0010fe327e0" />

Api Mock: 

<img width="425" height="790" alt="Captura de pantalla 2026-12-14 210548" src="https://github.com/user-attachments/assets/62fc331e-148e-4dc9-a05b-f1df707d1bcc" />

<img width="853" height="950" alt="Captura de pantalla 2026-12-14 210556" src="https://github.com/user-attachments/assets/d8bcb225-4c83-4d23-b25d-5db93eb7100b" />

<img width="432" height="215" alt="Captura de pantalla 2026-12-14 210624" src="https://github.com/user-attachments/assets/f6464560-2d30-438f-9f74-c9ea7be77033" />






