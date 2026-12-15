---
type: procedimiento
status: candidato-local
updated: 2026-12-15
tags:
  - fic/despliegue
---

# Despliegue estático en Ubuntu y Nginx

**Aprobado como estrategia.** V3 se sirve desde Ubuntu/Nginx en Impulso Empresarial. Colombia Hosting mantiene WordPress histórico, v1, v2, cPanel, webmail y correo corporativo. Toda ejecución o cambio de producción requiere autorización expresa. Consultar [[wiki/DNS_AND_ROLLBACK|DNS, transición y retorno]].

## Preparar la versión

Desde `Landing/`, con Node.js 24.24.0 LTS y pnpm 11.25.0:

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
pnpm exec playwright install chromium
pnpm test
pnpm audit:mobile
```

La unidad de publicación es el contenido de `apps/web/out/`. Empaquetar solo ese directorio y registrar versión, fecha y SHA-256. Transmitir el artefacto por el canal aprobado. Verificar el SHA-256 antes de extraer y conservar el candidato como versión independiente. En Ubuntu, usar directorios de versión de solo lectura para el usuario de Nginx y apuntar `/var/www/fic/current` a la versión elegida. Mantener la versión anterior disponible para retorno. Puede usarse `ln -s` para preparar el enlace candidato y `mv -T` en el mismo sistema de archivos para sustituir el enlace vigente de forma atómica. Registrar su destino anterior con `readlink`.

## Comprobar con Nginx en el destino autorizado

1. Inventariar los virtual hosts, certificados, roles, DNS y rutas de Colombia Hosting y Ubuntu antes de intervenir. Verificar restauración aislada del WordPress de producción, v1/v2, respaldos existentes y buzones. Preservar archivos, base de datos, configuraciones y evidencias en almacenamiento autorizado.
2. Copiar `Landing/deploy/nginx/legacy-map.conf` y `static.conf` a `/etc/nginx/fic/`. Incluir el mapa una vez en el bloque `http` y `static.conf` en el bloque `server` de V3 con la raíz `/var/www/fic/current`. Usar `fic-staging.conf` como ejemplo de ensayo local en `127.0.0.1:8080`. Mantener el candidato aislado del tráfico público durante el ensayo.
3. Ejecutar `sudo nginx -t` y recargar solo después de una validación correcta. Probar el origen con el nombre de host real y, si el TLS ya está habilitado y autorizado, con una resolución local por IP. Confirmar el certificado y SNI de `www` y el certificado vigente del dominio raíz. Mantener procedimientos de certificados y firewall del responsable de infraestructura.
4. Probar `/`, `/en/`, subrutas de fichas, selector de idioma, imágenes y fuentes, `sitemap.xml`, `robots.txt`, canónicas, e inexistentes con 404 real. Comprobar la cadena 302 → 200 de las rutas mapeadas y la conservación de parámetros, con una sola redirección por ruta desde `www`. El [[wiki/LEGACY_URLS|mapa]] define equivalencias y rutas sin destino.
5. Acordar la fecha de cambio y ejecutar el procedimiento de DNS autorizado. Confirmar accesos a WordPress histórico, v1/v2, panel y correo, incluida recepción y envío mediante cuentas de prueba autorizadas. Revisar registros de Nginx y los errores de ambos orígenes.
6. Mantener 302 hasta verificar todos los flujos, incluidos DNS desde varios resolvers, HTTPS y enlaces heredados. Con autorización para permanencia, cambiar a 301 la regla del raíz y las equivalencias aprobadas de `static.conf`. Volver a ejecutar `nginx -t`, recargar y comprobar la respuesta exacta.

## Regresar a una versión anterior

- Si el problema está en la versión estática, restaurar el enlace `current` a la versión previa validada y repetir el listado de comprobaciones HTTP, HTTPS y rutas. La sustitución del enlace no requiere reiniciar Node.js ni procesos de aplicación.
- Si el problema afecta la migración, restaurar primero el comportamiento del raíz en Colombia Hosting y luego el CNAME anterior de `www`. Restituir la configuración capturada en los orígenes y verificar servicios protegidos considerando TTL y caché de los 301.
- Registrar la causa, hora, versión e indicadores de recuperación. Si el destino es histórico, mantener acceso a copias y servicios administrativos según la línea base.

Ver [[wiki/PENDING_INFORMATION|autorizaciones y verificaciones abiertas]]. [Directivas try_files y error_page de Nginx](https://nginx.org/en/docs/http/ngx_http_core_module.html).
