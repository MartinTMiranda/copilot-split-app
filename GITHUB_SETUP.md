# 📋 Guía: Subir proyecto Split-Wise a GitHub Personal

## 🔧 Configuración inicial completada ✅

Ya configuramos:
- ✅ Git con tu cuenta personal (MartinTMiranda / mtm.programmer2455@gmail.com)
- ✅ Repositorio inicializado
- ✅ Primer commit realizado

## 📂 Crear repositorio en GitHub

### Opción 1: Crear desde la web (Recomendado)

1. **Ir a GitHub**: https://github.com
2. **Login** con tu cuenta personal
3. **Click en "+"** (esquina superior derecha) → **"New repository"**
4. **Configurar repositorio**:
   - **Repository name**: `split-wise-app`
   - **Description**: `React expense sharing application for splitting bills between friends`
   - **Visibility**: ✅ Public (o Private si prefieres)
   - **NO marcar**: "Add a README file" (ya tenemos uno)
   - **NO marcar**: "Add .gitignore" (ya tenemos uno)
   - **NO marcar**: "Choose a license"

5. **Click "Create repository"**

### Opción 2: Crear desde línea de comandos (GitHub CLI)

Si tienes GitHub CLI instalado:

```bash
# Instalar GitHub CLI (si no lo tienes)
wsl curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
wsl echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
wsl sudo apt update
wsl sudo apt install gh

# Autenticarse
wsl gh auth login

# Crear repositorio
wsl gh repo create split-wise-app --public --source=. --remote=origin --push
```

## 🚀 Conectar y subir al repositorio

Una vez creado el repositorio en GitHub, ejecuta estos comandos:

### Paso 1: Agregar remote
```bash
wsl git remote add origin https://github.com/MartinTMiranda/split-wise-app.git
```

### Paso 2: Verificar configuración
```bash
wsl git remote -v
```

### Paso 3: Subir al repositorio
```bash
# Primera vez (crear branch main y subir)
wsl git branch -M main
wsl git push -u origin main
```

## 🔐 Autenticación (Si pide credenciales)

### Opción 1: Personal Access Token (Recomendado)

1. **Ir a GitHub Settings**: https://github.com/settings/tokens
2. **Click "Generate new token (classic)"**
3. **Configurar token**:
   - **Note**: "Split-Wise App Development"
   - **Expiration**: 90 days (o lo que prefieras)
   - **Scopes**: ✅ repo (full control)
4. **Generate token** y copiarlo
5. **Usar token como contraseña** cuando Git pida credenciales

### Opción 2: SSH Keys

```bash
# Generar clave SSH
wsl ssh-keygen -t ed25519 -C "mtm.programmer2455@gmail.com"

# Agregar al ssh-agent
wsl eval "$(ssh-agent -s)"
wsl ssh-add ~/.ssh/id_ed25519

# Mostrar clave pública para copiar
wsl cat ~/.ssh/id_ed25519.pub
```

Luego agregar la clave en: https://github.com/settings/ssh/new

## 📝 Comandos útiles después del setup

```bash
# Ver status
wsl git status

# Hacer cambios y commit
wsl git add .
wsl git commit -m "Descripción del cambio"
wsl git push

# Crear nueva rama
wsl git checkout -b nueva-funcionalidad
wsl git push -u origin nueva-funcionalidad

# Ver historial
wsl git log --oneline
```

## 🛡️ Separar cuentas corporativa y personal

### Para proyectos específicos (Recomendado para este caso):

```bash
# Solo para este repositorio
wsl git config user.name "MartinTMiranda"
wsl git config user.email "mtm.programmer2455@gmail.com"
```

### Para separación completa con SSH:

```bash
# Crear config SSH (~/.ssh/config)
wsl echo "
# Cuenta personal
Host github-personal
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_personal

# Cuenta corporativa  
Host github-corporate
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_corporate
" >> ~/.ssh/config

# Usar URL específica para este repo
wsl git remote set-url origin git@github-personal:MartinTMiranda/split-wise-app.git
```

## ✅ Checklist final

- [ ] Repositorio creado en GitHub
- [ ] Remote agregado localmente
- [ ] Push inicial exitoso
- [ ] README.md visible en GitHub
- [ ] Aplicación documentada
- [ ] .gitignore funcionando (node_modules excluido)

## 🎯 URL final esperada

Tu repositorio estará disponible en:
**https://github.com/MartinTMiranda/split-wise-app**

## 🚨 Notas importantes

1. **Usar WSL para todos los comandos Git** (como ya vienes haciendo)
2. **Tu configuración personal solo aplica a este proyecto**
3. **El token de acceso es más seguro que contraseñas**
4. **Mantén el token guardado en lugar seguro**
5. **No subir archivos sensibles** (.env, keys, etc.)

---

*Guía creada el 26 de agosto de 2025*
