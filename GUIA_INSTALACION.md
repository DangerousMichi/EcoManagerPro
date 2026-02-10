# 🚀 Guía Rápida de Instalación - EcoManager Pro

## Paso 1: Descomprimir el Proyecto

Extrae el archivo `ecomanager-pro.tar.gz` en tu directorio de trabajo.

```bash
tar -xzf ecomanager-pro.tar.gz
cd ecomanager-pro
```

## Paso 2: Instalar Node.js (si no lo tienes)

Descarga e instala Node.js desde: https://nodejs.org/ (versión LTS recomendada)

Verifica la instalación:
```bash
node --version  # Debe mostrar v18.x.x o superior
npm --version   # Debe mostrar 9.x.x o superior
```

## Paso 3: Instalar Dependencias

```bash
npm install
```

Este proceso tardará 2-3 minutos la primera vez.

## Paso 4: Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

Deberías ver algo como:
```
  VITE v5.1.0  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

## Paso 5: Abrir en el Navegador

Abre tu navegador en: **http://localhost:3000**

¡Listo! La landing page debería estar funcionando.

---

## 🐛 Solución de Problemas Comunes

### Error: "node: command not found"
**Solución:** Instala Node.js desde nodejs.org

### Error: "npm install" falla
**Solución:** 
```bash
# Limpiar caché de npm
npm cache clean --force
# Intentar de nuevo
npm install
```

### El puerto 3000 ya está en uso
**Solución:** Cambia el puerto en `vite.config.js`:
```js
server: {
  port: 3001,  // Cambia a otro puerto
  open: true,
}
```

### Las animaciones no funcionan
**Solución:** Asegúrate de que Framer Motion se instaló correctamente:
```bash
npm install framer-motion
```

---

## 📝 Próximos Pasos Recomendados

1. **Personaliza la landing:**
   - Agrega imágenes reales en las secciones marcadas con placeholders
   - Actualiza textos según tu contexto específico

2. **Prepara para deploy:**
   ```bash
   npm run build
   ```
   Esto genera una carpeta `dist/` lista para subir a cualquier hosting.

3. **Deploy rápido en Vercel (gratis):**
   ```bash
   npm install -g vercel
   vercel
   ```

---

## 🎯 Checklist del Sprint 1

- [ ] Proyecto instalado y corriendo
- [ ] Landing page visualizada correctamente
- [ ] Navegación smooth scroll funciona
- [ ] Responsive en móvil verificado
- [ ] Imágenes placeholders reemplazadas (opcional)
- [ ] Deploy en Vercel/Netlify realizado
- [ ] README actualizado con información del equipo

---

## 💡 Tips para el Equipo

**Frontend:**
- Los componentes están en `src/components/`
- Cada sección es independiente y reutilizable
- Usa los componentes base (Button, Card) para mantener consistencia

**Backend:**
- El proyecto está listo para conectar APIs
- En el Sprint 3 integraremos los servicios
- Por ahora, enfócate en tu desarrollo independiente

**Diseño:**
- Los colores de marca están en `tailwind.config.js`
- Puedes agregar más variantes de componentes en `src/components/`
- Las imágenes van en `public/` o pueden importarse desde `src/assets/`

---

¿Problemas? Revisa el README.md completo o contacta al equipo.
