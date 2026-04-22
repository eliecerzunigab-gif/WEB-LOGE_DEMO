# Guía para Publicar la Web de Santo Bucalemu en GitHub

## Paso 1: Crear cuenta en GitHub (si no tienes)
1. Ve a https://github.com
2. Regístrate con tu email (es gratuito)
3. Confirma tu email

## Paso 2: Crear repositorio en GitHub
1. Inicia sesión en GitHub
2. Haz clic en el botón "+" (esquina superior derecha)
3. Selecciona "New repository"
4. Completa los datos:
   - **Repository name**: `santo-bucalemu-web` (recomendado)
   - **Description**: "Sitio web para alojamientos Santo Bucalemu"
   - **Visibility**: Public (✓)
   - **NO marques**: "Initialize this repository with README"
   - **NO agregues**: .gitignore o license
5. Haz clic en "Create repository"

## Paso 3: Conectar tu repositorio local con GitHub
Después de crear el repositorio, GitHub te mostrará comandos. Ejecuta estos comandos en tu terminal (en la carpeta WEB_LOGE):

```bash
# Reemplaza "tu-usuario" con tu nombre de usuario de GitHub
git remote add origin https://github.com/tu-usuario/santo-bucalemu-web.git

# Cambia el nombre de la rama a 'main' (GitHub usa main por defecto)
git branch -M main

# Sube tu código a GitHub
git push -u origin main
```

**Nota**: Si te pide usuario y contraseña, usa:
- Usuario: tu nombre de usuario de GitHub
- Contraseña: tu token de acceso personal (ver Paso 4)

## Paso 4: Configurar autenticación (si es necesario)
GitHub ya no acepta contraseñas normales. Necesitas un token:

1. En GitHub, ve a Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Haz clic en "Generate new token" → "Generate new token (classic)"
3. Configura:
   - **Note**: "Santo Bucalemu Web"
   - **Expiration**: 90 días (recomendado)
   - **Scopes**: Marca "repo" (todos)
4. Haz clic en "Generate token"
5. **COPIA EL TOKEN INMEDIATAMENTE** (no lo volverás a ver)
6. Usa este token como contraseña cuando Git te lo pida

## Paso 5: Configurar GitHub Pages (para hacerla pública)
1. En tu repositorio en GitHub, ve a "Settings"
2. En el menú izquierdo, haz clic en "Pages"
3. En "Source", selecciona:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
4. Haz clic en "Save"
5. Espera 1-2 minutos y refresca la página
6. Verás un enlace como: `https://tu-usuario.github.io/santo-bucalemu-web/`

## Paso 6: Personalizar antes de publicar
Antes de compartir el enlace, actualiza:

1. **En index.html**:
   - Busca y reemplaza `569XXXXXXXXX` con tu número real de WhatsApp
   - Actualiza el email `info@santobucalemu.cl` si es diferente
   - Actualiza el teléfono `+56 9 XXXX XXXX`

2. **Sube los cambios**:
```bash
git add .
git commit -m "Actualizar información de contacto"
git push
```

## Paso 7: Compartir la web
Tu web estará disponible en:
```
https://tu-usuario.github.io/santo-bucalemu-web/
```

Puedes compartir este enlace con quien quieras.

## Solución de problemas comunes

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/tu-usuario/santo-bucalemu-web.git
```

### Error: "failed to push some refs"
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### La web no se ve bien en GitHub Pages
- Verifica que `index.html` esté en la raíz
- Revisa la consola del navegador (F12) para errores
- Asegúrate que las rutas de imágenes sean correctas

## Mantenimiento futuro

### Para hacer cambios:
```bash
# Edita los archivos
git add .
git commit -m "Descripción del cambio"
git push
```

### Para actualizar desde GitHub:
```bash
git pull
```

## Enlaces útiles
- GitHub: https://github.com
- GitHub Pages: https://pages.github.com
- Documentación Git: https://git-scm.com/doc

---

**¡Listo!** Tu web de Santo Bucalemu estará pública y accesible para todos. Recuerda que GitHub Pages es gratuito y perfecto para sitios web estáticos como este.