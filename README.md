# Calendario de adviento

Del 11 al 24 de diciembre. Cada casilla se abre a las 00:00 de su día (hora del móvil).

## Cómo rellenarlo

Edita **solo `contenido.js`**. Todo lo que va entre `[corchetes]` es para cambiar:
nombre, carta, razones, pistas, línea del tiempo, canciones, preguntas del quiz y mensaje final.

El código del 24 está en `codigo: ["1", "4", "0", "2"]`. Cada cifra sale un día:

| Día | Cifra |
|-----|-------|
| 12 | 1.ª |
| 18 | 2.ª — solo se ve una vez (después desaparece) |
| 21 | 3.ª |
| 23 | 4.ª — al acertar todo el quiz |

## Probarlo

- Abre `index.html` en el navegador.
- Añade `?elias` a la dirección para verlo todo abierto (vista previa: no guarda nada).
- Lo abierto se guarda en el navegador de ella (`localStorage`).
