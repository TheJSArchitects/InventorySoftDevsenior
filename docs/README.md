# 📸 Directorio de Imágenes de Documentación

Este directorio contiene las imágenes utilizadas en la documentación del proyecto.

## 🖼️ Imágenes Requeridas

### 1. `login-preview.png`
**Descripción**: Captura de pantalla de la página de login  
**Resolución recomendada**: 1280×720px o mayor  
**Cómo obtenerla**:
1. Ejecuta `npm start`
2. Abre http://localhost:4200/login en tu navegador
3. Toma una captura de pantalla (tecla `Print Screen` o `Win + Shift + S`)
4. Guárdala como `docs/login-preview.png`

**Qué debe mostrar**:
- Logo de calabaza centrado
- Título "Software de Inventarios"
- Formulario con campos Username y Password
- Botón "Ingresar" en color naranja
- Enlace "¿No tienes una cuenta? Regístrate aquí"
- Fondo oscuro con patrón topográfico

---

### 2. `angular-architecture.png`
**Descripción**: Diagrama de la arquitectura del proyecto Angular  
**Resolución recomendada**: 800×1000px o mayor  
**Cómo obtenerla**:
- Usa la imagen de referencia que compartiste mostrando la estructura de carpetas de Angular 20
- O crea un diagrama usando herramientas como:
  - Excalidraw (https://excalidraw.com/)
  - Draw.io (https://app.diagrams.net/)
  - Figma (https://figma.com/)

**Qué debe mostrar**:
- Estructura de carpetas del proyecto
- Carpetas: src/, app/, core/, features/, layouts/, assets/
- Archivos principales: app.routes.ts, app.config.ts, angular.json
- Jerarquía clara y anotaciones

---

## 📝 Formato de Imágenes

- **Formato**: PNG (preferido) o JPG
- **Tamaño máximo**: 2MB por imagen
- **Nomenclatura**: kebab-case (ej: `login-preview.png`)
- **Optimización**: Usa herramientas como TinyPNG para reducir tamaño sin perder calidad

---

## 🔗 Referencias en Markdown

Las imágenes se referencian en `GUIA_IMPLEMENTACION_AUTH.md` de la siguiente manera:

```markdown
![Login Preview](./docs/login-preview.png)
![Arquitectura Angular 20](./docs/angular-architecture.png)
```

---

## ✅ Checklist

- [ ] `login-preview.png` - Captura de pantalla del login
- [ ] `angular-architecture.png` - Diagrama de arquitectura del proyecto

---

*Última actualización: 27 de octubre de 2025*
