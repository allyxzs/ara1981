# ara1981 · Salt and Seasoning Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Tipos de sal, momento de sazonar y la pizca final, medidos.**

## Qué hace

Convierte plato, peso, tipo de sal y momento en un plan de sazón: gramos y cucharadas de sal (las densidades varían mucho entre sal fina, kosher y en escamas), cómo repartirlo entre sazón inicial y pizca final, y cuántas pizcas son — con avisos por escamas desperdiciadas o momento arriesgado.

## Demo (determinista, sin conexión)

```bash
./bin/ara1981 demo
./bin/ara1981 salt exemplo/salt.json
```

```json
{
  "dish": "pasta_water",
  "salt_type": "fine_table",
  "pct_used": 1,
  "salt_g": 40,
  "teaspoons": 6.7,
  "tablespoons": 2.22,
  "early_g": 32,
  "finishing_g": 8,
  "pinches": 100,
  "warnings": []
}
```

![Captura de la interfaz](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1981 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1981 serve        # http://127.0.0.1:19810
./bin/ara1981 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1981","porta":19810}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/salt` | cálculo principal, cuerpo JSON como `exemplo/salt.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos del núcleo, la validación, el determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Ayuda culinaria de sazón solamente — sin consejo de salud: no dice cuánto sodio debe comer nadie. Los porcentajes son puntos de partida de cocina; prueba sobre la marcha y sigue orientación médica profesional para temas de dieta.

## Licencia

MIT © 2026 allyxzs
