# Comparativa de modelos Claude: Fable, Opus y Sonnet (para programación)

_Fecha de la investigación: 28 de noviembre de 2026_

> Las cifras de benchmarks las publica Anthropic salvo que se indique otra cosa, y algunas fuentes no coinciden en los detalles. Las listas de precios oficiales están enlazadas al final.

## Resumen rápido

| | **Fable 5.2** | **Opus 5.5** | **Sonnet 5.5** |
|---|---|---|---|
| ID del modelo | `claude-fable-5-2` | `claude-opus-5-5` | `claude-sonnet-5-5` |
| Posicionamiento | El más capaz de los disponibles para todo público | Gama alta, modelo por defecto | Equilibrio entre velocidad y capacidad |
| Contexto | 1M tokens | 1M tokens | 1M tokens |
| Salida máxima | 128K tokens | 128K tokens | 128K tokens |
| Entrada ($/1M tokens) | **$8** | **$4** | **$2** |
| Salida ($/1M tokens) | **$40** | **$20** | **$10** |
| Lectura de caché ($/1M) | $0.20 | $0.20 | $0.10 |
| Modo rápido ($/1M entrada / salida) | $16 / $80 | $8 / $40 | — |
| Batch API | 50 % de descuento | 50 % de descuento | 50 % de descuento |

## Benchmarks de programación (Opus 5.5 frente a Sonnet 5.5)

| Benchmark | Opus 5.5 | Sonnet 5.5 |
|---|---|---|
| SWE-bench Pro | **89.9 %** | 81.3 % |
| SWE-bench Multilingual | **93.9 %** | 90.3 % |
| CursorBench 4.0 | **57.8 %** | 55.5 % |
| FrontierCode 1.1 (Main) | **54.4 %** | 52.1 % (xhigh) / 46.2 % (max) |
| Terminal-Bench 4.0 | 66.4 % (xhigh) | **70.6 %** |

No encontré benchmarks de programación publicados para **Fable 5.2**. Según VentureBeat, Opus 5.5 supera a **Fable 5.1** (la versión anterior) en varios benchmarks agénticos clave, y cuesta un 60 % menos.

---

## Claude Fable 5.2

**Características**
- Es el modelo más capaz que Anthropic ofrece al público general. Está pensado para el razonamiento más exigente y para tareas agénticas largas.
- El razonamiento (thinking) está siempre activo. La profundidad se ajusta con `effort` (de `low` a `max`).
- Tiene 1M de contexto y hasta 128K tokens de salida.
- Sucede a Fable 5.1, que costaba $10 / $50.

**Ventajas**
- Tiene el techo de capacidad más alto para problemas muy difíciles, como arquitectura compleja, depuración profunda o agentes autónomos de larga duración.
- Tiene modo rápido en la API.

**Desventajas**
- Es el más caro: el doble que Opus 5.5 y el cuádruple que Sonnet 5.5.
- Las respuestas pueden tardar varios minutos en tareas difíciles, así que va más lento.
- Exige una retención de datos de 30 días y no está disponible con Zero Data Retention.
- No admite Priority Tier ni `tool_choice` forzado. Además, los prompts escritos para modelos anteriores pueden quedarle demasiado prescriptivos.
- En los benchmarks agénticos publicados, Opus 5.5 ya supera a su predecesor (Fable 5.1) por mucho menos dinero.

## Claude Opus 5.5

**Características**
- Es el Opus actual y el modelo por defecto que recomienda Anthropic.
- Tiene 1M de contexto y 128K tokens de salida.
- El thinking no se puede desactivar. El `effort` por defecto es `medium`, así que conviene subirlo a `high` o `xhigh` para programar.
- Cuesta un 20 % menos que Opus 5.

**Ventajas**
- Lidera los benchmarks de programación: SWE-bench Pro, SWE-bench Multilingual, CursorBench y FrontierCode.
- Tiene la mejor relación entre calidad y precio en programación seria.
- Tiene modo rápido (hasta 2.5 veces más velocidad de salida), disponible en la API.

**Desventajas**
- Cuesta el doble que Sonnet 5.5.
- En Terminal-Bench (tareas de terminal) queda por detrás de Sonnet 5.5.
- No admite Priority Tier ni `tool_choice` forzado.

## Claude Sonnet 5.5

**Características**
- Es el Sonnet actual, orientado a la velocidad y la capacidad en programación diaria, agentes y trabajo empresarial.
- Tiene 1M de contexto y 128K tokens de salida.
- El thinking se puede dejar solo entre llamadas a herramientas (`between_tools`).

**Ventajas**
- Es el más barato de los tres ($2 / $10) y su caché también es la más barata.
- Es más rápido.
- Gana en Terminal-Bench 4.0 y se queda cerca de Opus en el resto. Según una fuente, alcanza el 95 % o más de la puntuación de Opus 5.5 en dos de tres suites, a mitad de precio.
- Es ideal para volumen alto, subagentes, autocompletado y tareas rutinarias.

**Desventajas**
- Rinde menos en problemas complejos: hay unos 8.6 puntos de diferencia en SWE-bench Pro.
- Sus niveles de `effort` cambiaron de calibración respecto a Sonnet 5, así que hay que reajustarlos.
- No admite Priority Tier ni `tool_choice` forzado.

---

## ¿Cuál es mejor para programación?

**Recomendación: Claude Opus 5.5.**

- Lidera casi todos los benchmarks de programación (SWE-bench Pro, Multilingual, CursorBench y FrontierCode).
- Cuesta la mitad que Fable 5.2, y su predecesor ya superaba a Fable 5.1 en benchmarks agénticos.
- Úsalo con `effort` en `high` o `xhigh` para tareas de código.

**Cuándo elegir otro:**
- **Sonnet 5.5** conviene si el costo o la velocidad importan mucho: muchas peticiones, subagentes, tareas sencillas o medianas, o trabajo intensivo en terminal. Rinde muy cerca de Opus a mitad de precio.
- **Fable 5.2** conviene solo para los problemas más difíciles y largos, donde la capacidad máxima importa más que el costo y el tiempo.

---

## Fuentes

- [Pricing - Claude Platform Docs](https://platform.claude.com/docs/en/about-claude/pricing)
- [Models overview - Claude Platform Docs](https://platform.claude.com/docs/en/models/overview)
- [Plans & pricing - Claude](https://claude.com/pricing)
- [Claude Opus - Anthropic](https://www.anthropic.com/claude/opus)
- [VentureBeat: Opus 5.5 supera a Fable 5.1 a un precio 60 % menor](https://venturebeat.com/technology/anthropic-releases-claude-opus-5-5-beating-fable-5-1-on-key-agentic-benchmarks-at-60-cheaper-api-price)
- [The New Stack: lanzamiento de Claude Sonnet 5.5](https://thenewstack.io/claude-sonnet-55-launch/)
- [DataCamp: Claude Sonnet 5.5](https://www.datacamp.com/blog/claude-sonnet-5-5)
- [Apidog: Sonnet 5.5 vs Opus 5.5](https://apidog.com/id/blog/claude-sonnet-5-5-vs-opus-5-5)
- [Codersera: guía de Claude Opus 5.5](https://codersera.com/blog/claude-opus-5-5-complete-guide-2026/amp/)
- [Codersera: guía de Claude Sonnet 5.5](https://codersera.com/blog/claude-sonnet-5-5-complete-guide-2026/amp/)
- [Tech Insider: Opus vs Sonnet vs Haiku 5.5](https://tech-insider.org/claude-opus-vs-sonnet-vs-haiku-5-5-2026/)
- [DevX: precios y benchmarks de Opus 5.5](https://www.devx.com/artificial-intelligence-ai/claude-opus-5-5-pricing-benchmarks/)
