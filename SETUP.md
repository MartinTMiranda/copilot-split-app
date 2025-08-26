# Guía de Inicialización - Split-Wise App

Esta guía documenta paso a paso cómo se inicializó y configuró la aplicación Split-Wise desde cero.

## 📋 Prerrequisitos del Sistema

- **Sistema Operativo**: Windows con WSL (Windows Subsystem for Linux)
- **Node.js**: v18.19.1 (mínimo)
- **npm**: Incluido con Node.js
- **Git**: Para control de versiones (opcional)

## 🚀 Proceso de Inicialización Completo

### Paso 1: Crear el Directorio del Proyecto

```bash
mkdir split-wise-app
cd split-wise-app
```

### Paso 2: Crear Estructura de Carpetas

```bash
# Crear carpeta principal del proyecto
mkdir copilot
cd copilot

# Crear estructura de directorios para GitHub Copilot
mkdir .github
```

### Paso 3: Crear Archivo de Instrucciones para Copilot

Crear el archivo `.github/copilot-instructions.md` con las instrucciones del proyecto:

```markdown
<!-- Use this file to provide workspace-specific custom instructions to Copilot -->
- [x] Verify that the copilot-instructions.md file in the .github directory is created.
- [x] Clarify Project Requirements (React split-wise expense sharing app)
- [x] Scaffold the Project (Created React project with Vite)
- [x] Customize the Project (Replaced default App.jsx with SplitWise code)
- [x] Install Required Extensions (No additional extensions required)
- [x] Compile the Project (Dependencies installed, compatible versions used)
- [x] Create and Run Task (Development server running via WSL)
- [x] Launch the Project (Application successfully running)
- [x] Ensure Documentation is Complete (README.md and setup docs created)
```

### Paso 4: Inicializar Proyecto React con Vite

```bash
# Crear proyecto React con template básico
npx create-vite@latest . --template react
```

**Resultado esperado:**
```
✔ Select a framework: › React
✔ Select a variant: › JavaScript
```

### Paso 5: Instalar Dependencias Base

```bash
# Instalar dependencias del proyecto
npm install
```

### Paso 6: Resolver Compatibilidad con Node.js 18

Como Vite 7+ requiere Node.js 20+, instalar versiones compatibles:

```bash
# Instalar versiones compatibles con Node.js 18
npm install vite@4.5.3 @vitejs/plugin-react@4.3.1 --save-dev
```

### Paso 7: Instalar Tailwind CSS y Dependencias

```bash
# Instalar Tailwind CSS y dependencias
npm install tailwindcss postcss autoprefixer lucide-react

# Instalar plugin compatible de Tailwind para PostCSS
npm install @tailwindcss/postcss7-compat --save-dev
```

### Paso 8: Configurar Tailwind CSS

#### 8.1 Crear `tailwind.config.cjs`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

#### 8.2 Crear `postcss.config.cjs`:

```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss7-compat': {},
    autoprefixer: {},
  },
}
```

**Nota importante**: Los archivos deben tener extensión `.cjs` porque el proyecto usa módulos ES.

### Paso 9: Configurar CSS Principal

Reemplazar contenido de `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Paso 10: Implementar Componente Principal

Reemplazar `src/App.jsx` con el código completo de la aplicación Split-Wise (componente con funcionalidades de login, gestión de amigos, gastos y balances).

### Paso 11: Actualizar Documentación

#### 11.1 Actualizar `README.md` con información del proyecto

```markdown
# Split-Wise App
Una aplicación React para gestionar gastos compartidos entre amigos.

## Características
- Autenticación simple
- Gestión de amigos
- Registro de gastos
- Cálculo de balances
- Persistencia local
- Resumen por email
```

### Paso 12: Ejecutar la Aplicación

#### 12.1 Iniciar servidor de desarrollo:

```bash
# En sistemas Windows con WSL
wsl npm run dev
```

#### 12.2 Verificar que el servidor esté corriendo:

```
VITE v4.5.3  ready in 2833 ms
➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Paso 13: Verificación Final

1. **Abrir navegador**: Ir a `http://localhost:5173`
2. **Probar login**: Usuario: cualquier nombre, Contraseña: `1234`
3. **Verificar funcionalidades**:
   - Agregar amigos
   - Registrar gastos
   - Ver balances
   - Envío de resumen por email

## 🔧 Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo (Windows con WSL)
wsl npm run dev

# Construir para producción
npm run build

# Vista previa de build
npm run preview

# Auditar dependencias
npm audit
```

## 🏗️ Estructura del Proyecto Final

```
split-wise-app/copilot/
├── .github/
│   └── copilot-instructions.md
├── node_modules/
├── public/
├── src/
│   ├── App.jsx                 # Componente principal
│   ├── index.css              # Configuración Tailwind
│   └── main.jsx               # Punto de entrada
├── index.html
├── package.json
├── postcss.config.cjs         # Configuración PostCSS
├── tailwind.config.cjs        # Configuración Tailwind
├── vite.config.js            # Configuración Vite
├── README.md                 # Documentación principal
└── SETUP.md                  # Esta guía
```

## 🐛 Problemas Resueltos Durante la Configuración

### Problema 1: Versión de Node.js
**Error**: `Vite requires Node.js version 20.19+ or 22.12+`
**Solución**: Instalar versiones compatibles `vite@4.5.3` y `@vitejs/plugin-react@4.3.1`

### Problema 2: Plugin PostCSS de Tailwind
**Error**: `tailwindcss directly as a PostCSS plugin`
**Solución**: Instalar `@tailwindcss/postcss7-compat`

### Problema 3: Conflicto ESM/CommonJS
**Error**: `require() of ES Module not supported`
**Solución**: Renombrar archivos config a `.cjs` y usar sintaxis CommonJS

### Problema 4: npm no disponible en PowerShell
**Error**: `npm no se reconoce como comando`
**Solución**: Usar WSL para ejecutar comandos npm: `wsl npm run dev`

## 📝 Notas Adicionales

- **Persistencia**: Los datos se guardan en localStorage del navegador
- **Compatibilidad**: Funciona en navegadores modernos
- **Responsivo**: Diseño adaptable usando Tailwind CSS
- **Iconos**: Implementados con Lucide React
- **Sin backend**: Aplicación completamente frontend

## 🔐 Credenciales de Acceso

- **Usuario**: Cualquier nombre (requerido)
- **Contraseña**: `1234`

## 📊 Funcionalidades Implementadas

1. **Sistema de Login**: Autenticación básica
2. **Gestión de Amigos**: Agregar/eliminar participantes
3. **Registro de Gastos**: División equitativa y reintegros específicos
4. **Cálculo de Balances**: Algoritmo de optimización de pagos
5. **Resumen por Email**: Generación automática de reportes
6. **Persistencia Local**: Almacenamiento en navegador

---

*Documentación generada el 26 de agosto de 2025*
