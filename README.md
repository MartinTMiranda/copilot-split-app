# Split-Wise App

Una aplicación React para gestionar gastos compartidos entre amigos.

## Características

- **Autenticación simple**: Login con usuario y contraseña (1234)
- **🆕 Gestión de grupos**: Crear múltiples grupos de amigos para diferentes contextos
- **Gestión de amigos**: Agregar y eliminar amigos del grupo general
- **Registro de gastos**: Agregar gastos con división equitativa o reintegros específicos por grupo
- **Cálculo de balances**: Visualización automática de quién debe dinero a quién en cada grupo
- **Switching de grupos**: Cambiar entre diferentes grupos para ver gastos y balances separados
- **Persistencia local**: Los datos se guardan en localStorage del navegador
- **Resumen por email**: Enviar resumen completo de gastos y liquidaciones por grupo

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
2. **Crear grupo**: Haz clic en "+" en el panel de Grupos para crear tu primer grupo
3. **Agregar amigos**: Usa el botón "+" en el panel de amigos (puedes hacer esto antes o después de crear grupos)
4. **Seleccionar grupo**: Haz clic en un grupo para activarlo (se resalta con borde púrpura)
5. **Registrar gastos**: 
   - Con un grupo seleccionado, haz clic en "+" en el panel de gastos
   - Completa la descripción, monto y quién pagó
   - Selecciona si es división equitativa o reintegro específico
6. **Ver balances**: El panel de balances muestra quién debe dinero a quién en el grupo activo
7. **Cambiar de grupo**: Selecciona diferentes grupos para ver gastos y balances separados
8. **Enviar resumen**: Usa el botón "Email" para generar un resumen completo del grupo activo

## Estructura del proyecto

```
src/
├── App.jsx          # Componente principal
├── App.css          # Estilos CSS (no usado con Tailwind)
├── index.css        # Configuración de Tailwind
└── main.jsx         # Punto de entrada de React
```

## Funcionalidades implementadas

1. **Sistema de Login**: Autenticación básica
2. **🆕 Gestión de Grupos**: Crear y administrar múltiples grupos de amigos
3. **Gestión de Amigos**: Agregar/eliminar participantes globales
4. **Registro de Gastos**: División equitativa y reintegros específicos por grupo
5. **Switching entre Grupos**: Cambiar contexto para ver diferentes grupos
6. **Cálculo de Balances**: Algoritmo de optimización de pagos por grupo
7. **Resumen por Email**: Generación automática de reportes por grupo
8. **Persistencia Local**: Almacenamiento en navegador con grupos

### 🆕 Casos de uso con grupos

- **🏠 Hogar**: Gastos de casa con familia/compañeros de vivienda
- **🏢 Trabajo**: Almuerzos y gastos con colegas
- **✈️ Viajes**: Gastos específicos de viajes con diferentes grupos de amigos
- **🎉 Eventos**: Organización de fiestas, cumpleaños, celebraciones
- **🍕 Actividades**: Salidas ocasionales con diferentes grupos

## Credenciales de acceso

- **Usuario**: Cualquier nombre (requerido)
- **Contraseña**: `1234`

## Notas técnicas

- La aplicación funciona completamente en el frontend
- No requiere servidor backend
- Los datos solo se almacenan localmente en el navegador
- Compatible con navegadores modernos
