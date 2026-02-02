# CORS para el backend (inventory-api) – Laravel

El frontend corre en **http://localhost:5173**. Si el backend no devuelve las cabeceras CORS correctas, el navegador bloquea la respuesta y el frontend muestra "error al conectarse" aunque el backend sí reciba la petición.

## 1. Archivo `config/cors.php` (Laravel)

Abre o crea **`config/cors.php`** en tu proyecto **inventory-api** y deja algo así:

```php
<?php

return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
    ],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

Importante:
- **allowed_origins**: incluir `http://localhost:5173` y `http://127.0.0.1:5173`.
- **supports_credentials**: `true` (el frontend envía cookies/Authorization).

## 2. Middleware CORS en el orden correcto

En **`app/Http/Kernel.php`** (Laravel 10 o anterior), en `$middleware` o en el grupo `api`, asegúrate de que **CORS** se ejecute al principio. Debe estar antes que otros middlewares:

```php
// En el array $middleware o en el grupo 'api'
\Fruitcake\Cors\HandleCors::class,  // Laravel con fruitcake/laravel-cors
// o
\Illuminate\Http\Middleware\HandleCors::class,  // Laravel 9+
```

En Laravel 11 se usa `bootstrap/app.php`; si usas CORS, el middleware `HandleCors` suele estar ya en la pila. Solo verifica que no esté deshabilitado.

## 3. Reiniciar el backend

Después de tocar `config/cors.php` o el Kernel:

```bash
# En la carpeta inventory-api
php artisan config:clear
php artisan serve --port=8000
```

Luego prueba de nuevo el login desde el frontend (http://localhost:5173).

## 4. Comprobar en el navegador

1. Abre el frontend, intenta iniciar sesión.
2. F12 → pestaña **Red** (Network).
3. Click en la petición **login**.
4. En **Headers** → **Response Headers** deberías ver algo como:
   - `Access-Control-Allow-Origin: http://localhost:5173`
   - `Access-Control-Allow-Credentials: true`

Si no aparecen, el backend sigue sin enviar CORS correcto; revisa de nuevo `config/cors.php` y el middleware.
