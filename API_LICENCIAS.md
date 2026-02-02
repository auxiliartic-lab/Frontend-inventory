# Contrato API: Licencias

Documentación del contrato entre frontend y backend para el módulo de licencias.

## IDs de asignación

- **collaborator_ids**: IDs de la tabla **collaborators** (colaboradores). En el front, el "usuario" al que se asigna la licencia es un **collaborator**; se envía su `id` en `collaborator_ids`.
- **equipment_ids**: IDs de la tabla de equipos.

---

## Actualizar licencia

**PUT/PATCH** `/api/licenses/{id}`

| Campo              | Formato                    | Comportamiento |
|--------------------|----------------------------|----------------|
| `collaborator_ids` | Array de números `[1, 2, 5]` | Si se envía, el backend **sustituye** las asignaciones por esta lista (sync). Si no se envía, no se modifican. Para quitar todos: `[]`. |
| `equipment_ids`    | Array de números `[1, 3]`  | Mismo comportamiento que `collaborator_ids` para equipos. |

**Ejemplo de body (solo asignaciones):**
```json
{
  "collaborator_ids": [1, 2, 5],
  "equipment_ids": [3]
}
```

---

## Crear licencia

**POST** `/api/licenses`

Se pueden enviar asignaciones desde el inicio con los mismos campos:

| Campo              | Formato   |
|--------------------|-----------|
| `collaborator_ids` | `[1, 3]`  |
| `equipment_ids`    | `[1, 3]`  |

**Ejemplo de body:**
```json
{
  "company_id": 1,
  "name": "Office 365",
  "vendor": "Microsoft",
  "start_date": "2024-01-01",
  "expiration_date": "2025-01-01",
  "type": "Suscripción",
  "total_slots": 10,
  "collaborator_ids": [1, 3],
  "equipment_ids": []
}
```

---

## Resumen

| Acción              | Campo              | Formato     |
|---------------------|--------------------|------------|
| Asignar a personas  | `collaborator_ids`  | `[1, 2, 5]` |
| Asignar a equipos    | `equipment_ids`     | `[1, 3]`    |

Los IDs son de la tabla **collaborators** (colaboradores), no de **users**.
