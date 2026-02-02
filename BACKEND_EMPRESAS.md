# Error: "The selected company id is invalid"

El frontend envía **company_id** (y **site_id**) al registrar equipos. El backend valida que ese `company_id` exista en su tabla de **empresas/companies**.

## Causa

Las empresas del frontend están definidas en `appData.ts` con IDs **1, 2, 3, 4, 5** (Ecovitta, IBC, QBC, QCMX, QCSAS). Si en la base de datos del backend **no existen** empresas con esos IDs, la validación falla.

## Solución en el backend (inventory-api)

1. **Crear o sembrar empresas** en la tabla que use el backend (por ejemplo `companies` o `empresas`) con al menos los IDs que usa el frontend:
   - **id: 1** (por ejemplo: Ecovitta)
   - **id: 2** (por ejemplo: Industrias Básicas de Caldas)
   - **id: 3** (por ejemplo: Química Básica Colombiana)
   - **id: 4** (por ejemplo: Químicos del Cauca México)
   - **id: 5** (por ejemplo: Químicos del Cauca S.A.S)

2. O bien que el backend **no valide** “exists” para company_id en desarrollo (menos recomendable en producción).

3. Si el backend usa **otro nombre de tabla o de campo** (ej. `empresa_id`), hay que ajustar la validación para que coincida con lo que envía el frontend: **company_id** (número, 1–5).

## Qué envía el frontend

- **company_id**: número (1, 2, 3, 4 o 5 según la empresa seleccionada en el selector del frontend).
- **site_id**: número (por defecto 1).

Una vez existan esas empresas en el backend (con los mismos IDs), el error *"The selected company id is invalid"* debería desaparecer.
