# Split-Wise App

Una aplicación React para gestionar gastos compartidos entre amigos.

## Características

- **Autenticación simple**: Login con usuario y contraseña (1234)
- **Gestión de amigos**: Agregar y eliminar amigos del grupo
- **Registro de gastos**: Agregar gastos con división equitativa o reintegros específicos
- **Cálculo de balances**: Visualización automática de quién debe dinero a quién
- **Persistencia local**: Los datos se guardan en localStorage del navegador
- **Resumen por email**: Enviar resumen completo de gastos y liquidaciones por correo

## Tecnologías utilizadas

- React 18 con Hooks
- Vite (build tool)
- Tailwind CSS (estilos)
- Lucide React (iconos)
- Local Storage (persistencia de datos)

## Instalación y ejecución

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm

### Pasos para ejecutar localmente

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo**:
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador**:
   - La aplicación estará disponible en `http://localhost:5173`

### Otros comandos útiles

- **Construir para producción**:
  ```bash
  npm run build
  ```

- **Vista previa de la construcción**:
  ```bash
  npm run preview
  ```

## Uso de la aplicación

1. **Login**: Ingresa tu nombre de usuario y la contraseña "1234"
2. **Agregar amigos**: Usa el botón "+" en el panel de amigos
3. **Registrar gastos**: 
   - Haz clic en "+" en el panel de gastos
   - Completa la descripción, monto y quién pagó
   - Selecciona si es división equitativa o reintegro específico
4. **Ver balances**: El panel de balances muestra quién debe dinero a quién
5. **Enviar resumen**: Usa el botón "Email" para generar un resumen completo

## Estructura del proyecto

```
src/
├── App.jsx          # Componente principal
├── App.css          # Estilos CSS (no usado con Tailwind)
├── index.css        # Configuración de Tailwind
└── main.jsx         # Punto de entrada de React
```

## Funcionalidades principales

### División de gastos
- **Equitativa**: El gasto se divide por igual entre todos los participantes
- **Reintegro**: Una persona paga y solicita reintegro específico de otros

### Cálculo de balances
- Algoritmo optimizado para minimizar las transacciones necesarias
- Visualización clara de quién debe dinero a quién

### Persistencia de datos
- Los datos se guardan automáticamente en localStorage
- La información persiste entre sesiones del navegador

## Credenciales de acceso

- **Usuario**: Cualquier nombre (requerido)
- **Contraseña**: `1234`

## Notas técnicas

- La aplicación funciona completamente en el frontend
- No requiere servidor backend
- Los datos solo se almacenan localmente en el navegador
- Compatible con navegadores modernos
