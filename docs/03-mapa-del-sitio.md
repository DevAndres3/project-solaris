# Mapa del sitio

> **Proyecto:** Sitio web de S.E. AGROFOT – Soluciones y Energías
> **Estado:** Borrador
> **Fecha:** 24 de noviembre de 2026
> **Fuente:** Portafolio corporativo de la empresa (PDF)
> **Depende de:** [01 · Stack tecnológico](01-stack-tecnologico.md), [02 · Arquitectura](02-arquitectura.md)

---

## 1. Lo que nos dice el portafolio

S.E. AGROFOT **no es solo una empresa de paneles solares**. Es una empresa de **ingeniería eléctrica, energía y automatización con foco en el campo colombiano**. Eso cambia el enfoque del sitio:

| Hallazgo                                                                                                                                       | Impacto en el sitio                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Tiene **4 líneas de servicio**: energía solar fotovoltaica, motores y automatización, tableros eléctricos y servicios eléctricos industriales. | La navegación se organiza por **Servicios**, no solo por productos solares. La energía solar es la línea protagonista, pero no la única. |
| Atiende **3 sectores**: agropecuario y rural; empresas e industrias; comercio y vivienda.                                                      | Una sección **Sectores** permite que cada visitante se identifique rápido ("soy una finca", "soy una planta").                           |
| Su **diferenciador** es integrar en un solo proyecto la generación solar, el bombeo, los motores, los tableros y las instalaciones.            | Es el mensaje central del inicio: **"Una sola solución, no soluciones aisladas"**.                                                       |
| El **bombeo solar** aparece en varias líneas y es prioritario en el sector rural.                                                              | La calculadora tendrá **dos modos**: ahorro en la factura y bombeo solar.                                                                |
| Tiene un **proceso de 6 pasos** (escucha y visita → diagnóstico → propuesta técnica → ejecución → pruebas y entrega → posventa).               | Se muestra en el inicio y en Nosotros para transmitir confianza y transparencia.                                                         |
| La venta es **consultiva**: diagnóstico, visita y propuesta con alcance definido.                                                              | La conversión principal es **"Solicitar diagnóstico"** y WhatsApp. La tienda en línea es complementaria (kits y productos).              |
| Visión 2031: ser referente en Colombia, con presencia en el sector rural.                                                                      | Contenido y SEO locales (Colombia, municipio y región) y un tono cercano al campo.                                                       |

### Identidad para el sitio

- **Nombre:** S.E. AGROFOT – Soluciones y Energías
- **Lema propuesto (del portafolio):** _"Ingeniería, energía y productividad al servicio del territorio."_
- **Mensaje principal:** soluciones fotovoltaicas, eléctricas e industriales para el campo. Diseñamos, instalamos, modernizamos y mantenemos sistemas energéticos para hogares, empresas, industrias, fincas y unidades productivas.
- **Propuesta de valor:** integramos diagnóstico, diseño, suministro, instalación, puesta en marcha y mantenimiento en una sola solución.

---

## 2. Árbol del sitio

```mermaid
flowchart TD
    H[Inicio /]

    H --> S[Servicios /servicios]
    S --> S1[Energía solar fotovoltaica]
    S --> S2[Motores y automatización]
    S --> S3[Tableros eléctricos]
    S --> S4[Servicios eléctricos industriales]

    H --> SE[Sectores /sectores]
    SE --> SE1[Agropecuario y rural]
    SE --> SE2[Empresas e industrias]
    SE --> SE3[Comercio y vivienda]

    H --> C[Calculadora /calculadora]
    C --> C1[Modo ahorro energético]
    C --> C2[Modo bombeo solar]

    H --> P[Productos y kits /productos]
    P --> P1[Kits solares /kits/slug]
    P --> P2[Productos /productos/slug]

    H --> PR[Proyectos /proyectos]
    PR --> PR1[Detalle de proyecto]

    H --> N[Nosotros /nosotros]
    H --> F[Preguntas frecuentes /preguntas-frecuentes]
    H --> B[Blog /blog · fase 4]
    H --> CT[Contacto /contacto]
    CT --> CT1[Solicitar diagnóstico /diagnostico]

    H --> L[Legales]
    L --> L1[Política de privacidad]
    L --> L2[Términos y condiciones]

    H -.-> T[Tienda · fase 5<br/>carrito · checkout · mi cuenta]
```

### Tabla de URLs

| URL                                    | Página                                       | Fase | Renderizado              |
| -------------------------------------- | -------------------------------------------- | ---- | ------------------------ |
| `/`                                    | Inicio                                       | 1    | SSG                      |
| `/servicios`                           | Servicios (índice)                           | 1    | SSG                      |
| `/servicios/energia-solar`             | Energía solar fotovoltaica                   | 1    | SSG                      |
| `/servicios/motores-y-automatizacion`  | Motores y automatización industrial          | 1    | SSG                      |
| `/servicios/tableros-electricos`       | Fabricación y montaje de tableros eléctricos | 1    | SSG                      |
| `/servicios/servicios-electricos`      | Servicios eléctricos industriales            | 1    | SSG                      |
| `/sectores`                            | Sectores (índice)                            | 1    | SSG                      |
| `/sectores/agropecuario-y-rural`       | Sector agropecuario y rural                  | 1    | SSG                      |
| `/sectores/empresas-e-industrias`      | Empresas e industrias                        | 1    | SSG                      |
| `/sectores/comercio-y-vivienda`        | Comercio y vivienda                          | 1    | SSG                      |
| `/nosotros`                            | Quiénes somos                                | 1    | SSG                      |
| `/proyectos` y `/proyectos/[slug]`     | Proyectos realizados                         | 1    | ISR                      |
| `/contacto`                            | Contacto                                     | 1    | SSG + Server Action      |
| `/diagnostico`                         | Solicitar diagnóstico o visita técnica       | 1    | SSG + Server Action      |
| `/preguntas-frecuentes`                | Preguntas frecuentes                         | 1    | SSG                      |
| `/politica-de-privacidad`, `/terminos` | Legales                                      | 1    | SSG                      |
| `/productos` y `/productos/[slug]`     | Catálogo de productos                        | 2    | ISR                      |
| `/kits` y `/kits/[slug]`               | Kits solares                                 | 2    | ISR                      |
| `/calculadora`                         | Calculadora solar (2 modos)                  | 3    | Estática + Server Action |
| `/blog` y `/blog/[slug]`               | Blog                                         | 4    | ISR                      |
| `/carrito`, `/checkout`, `/mi-cuenta`  | Tienda                                       | 5    | SSR                      |

---

## 3. Navegación

### 3.1 Menú principal (header)

```
[Logo S.E. AGROFOT]   Servicios ▾   Sectores ▾   Productos   Calculadora   Proyectos   Nosotros   [ Solicitar diagnóstico ]
```

- **Servicios ▾:** un menú desplegable amplio (mega menú) con las 4 líneas, cada una con icono, una frase y sus 3 o 4 servicios más buscados.
- **Sectores ▾:** los 3 sectores, cada uno con su frase.
- **Botón destacado:** "Solicitar diagnóstico", siempre visible.
- **En móvil:** menú tipo cajón (drawer) y barra inferior fija con **Llamar · WhatsApp · Calculadora**.

### 3.2 Elementos globales

- **Botón flotante de WhatsApp** en todas las páginas, con mensaje prellenado según la página ("Hola, me interesa información sobre bombeo solar…"). En el campo es el canal de contacto principal.
- **Banda de llamado a la acción antes del footer** en todas las páginas de servicio y sector: _"¿Tienes un proyecto? Agenda un diagnóstico"_.

### 3.3 Footer

| Columna   | Contenido                                                                      |
| --------- | ------------------------------------------------------------------------------ |
| Marca     | Logo, lema y frase de la propuesta de valor.                                   |
| Servicios | Las 4 líneas.                                                                  |
| Sectores  | Los 3 sectores.                                                                |
| Empresa   | Nosotros, Proyectos, Preguntas frecuentes, Blog, Contacto.                     |
| Contacto  | Teléfonos: 320 952 4462 · 311 593 4344. Correo, WhatsApp, ubicación y horario. |
| Inferior  | © S.E. AGROFOT · Política de privacidad · Términos · Redes sociales.           |

---

## 4. Contenido por página

### 4.1 Inicio `/`

Orden de las secciones:

1. **Hero:** título _"Energía y control para el campo y la industria"_, subtítulo con el mensaje principal y dos botones: **Calcular mi ahorro** (principal) y **Solicitar diagnóstico** (secundario). Fondo con una foto o video corto de una instalación real en finca y paneles al sol.
2. **Indicadores de confianza:** proyectos realizados, kWp instalados, municipios atendidos y años de experiencia (cifras por confirmar), con contadores animados.
3. **Las 4 líneas de servicio:** tarjetas con icono, nombre, el propósito de cada línea (tomado del portafolio) y un enlace.
   - Energía solar: _"Convertir la radiación solar en ahorro, autonomía y continuidad."_
   - Motores y automatización: _"Mantener los procesos en movimiento con control, eficiencia y protección."_
   - Tableros eléctricos: _"Centralizar el control y la protección eléctrica con soluciones claras, seguras y mantenibles."_
   - Servicios eléctricos: _"Proteger la operación y reducir paradas, pérdidas y riesgos eléctricos."_
4. **Diferenciador: solución integrada.** Un diagrama animado que conecta Sol → Paneles → Tablero → Motor o bomba → Riego o proceso productivo. Mensaje: _"Una sola solución, no soluciones aisladas."_
5. **Sectores:** 3 bloques con foto (finca, planta industrial, hogar o comercio).
6. **Llamado a la calculadora:** vista previa interactiva ("¿Cuánto pagas de luz al mes?") que lleva a `/calculadora` con el valor ya cargado.
7. **Cómo trabajamos:** línea de tiempo con los 6 pasos.
8. **Proyectos destacados:** 3 tarjetas con la potencia, el ahorro y la ubicación de cada uno.
9. **Kits destacados** (fase 2).
10. **¿Por qué elegirnos?:** 5 razones del portafolio.
11. **Testimonios.**
12. **Llamado final:** formulario corto de diagnóstico y WhatsApp.

### 4.2 Servicios `/servicios` y detalle `/servicios/[slug]`

**Índice:** las 4 líneas, con el mensaje de integración y un llamado a la acción.

**Plantilla de detalle** (igual para las 4 líneas, con contenido desde el CMS):

1. Hero con el nombre de la línea y su propósito.
2. Descripción: qué resolvemos.
3. Lista de servicios específicos, en una cuadrícula de tarjetas con icono.
4. Aplicaciones por sector: dónde aplica (finca, industria, hogar).
5. Proceso: los 6 pasos, resumidos.
6. Proyectos relacionados.
7. Productos o kits relacionados (solo en energía solar, desde la fase 2).
8. Preguntas frecuentes de la línea.
9. Llamado a la acción para solicitar un diagnóstico de esa línea, con el formulario precargado.

**Servicios de cada línea (del portafolio):**

| Línea                                   | Servicios                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Energía solar fotovoltaica**          | Diseño e instalación de sistemas solares · sistemas conectados a la red (on-grid) · sistemas aislados para fincas y zonas rurales (off-grid) · sistemas híbridos con baterías y red · bombeo de agua solar · instalación de paneles, inversores, reguladores, protecciones y bancos de baterías · ampliación y mantenimiento de instalaciones existentes · diagnóstico de pérdida de rendimiento · limpieza técnica y revisión de paneles · monitoreo de producción · estudios de consumo y dimensionamiento · asesoría para reducir costos de energía |
| **Motores y automatización industrial** | Instalación y montaje de motores eléctricos · motores alimentados con energía solar · bombas solares para riego, abastecimiento y procesos · mantenimiento preventivo y correctivo de motores · arranque directo, estrella-triángulo y arranque suave · instalación y programación de variadores de frecuencia · control de velocidad y protección · automatización básica industrial y agropecuaria · diagnóstico de fallas eléctricas y electromecánicas · sensores, contactores, relés y protecciones                                               |
| **Tableros eléctricos**                 | Diseño y fabricación · tableros de distribución y control · tableros para bombas y motores · tableros de transferencia · tableros para sistemas solares · centros de control de motores (CCM) · tableros con variadores de frecuencia · tableros de automatización básica · adecuación, reparación y modernización · marcación, organización y diagramas eléctricos · protecciones contra sobrecorriente, cortocircuito y sobretensión                                                                                                                 |
| **Servicios eléctricos industriales**   | Instalaciones residenciales, comerciales e industriales · mantenimiento preventivo, predictivo y correctivo · adecuación de redes · medición de variables eléctricas · revisión de cargas, circuitos y protecciones · diagnóstico de sobrecargas y calentamientos · balanceo de cargas y corrección de fallas · mantenimiento de maquinaria y equipos · montaje de plantas, talleres, bodegas y fincas · planes de mantenimiento · atención de emergencias eléctricas empresariales                                                                    |

> **SEO:** si con el tiempo algún servicio se vuelve clave en búsquedas (por ejemplo, _bombeo solar para riego_ o _variadores de frecuencia_), puede tener su propia página `/servicios/[linea]/[servicio]`. La arquitectura ya lo permite.

### 4.3 Sectores `/sectores/[slug]`

Plantilla por sector:

1. Hero con foto del sector y un mensaje que hable de su problema ("¿Tu finca depende de una red inestable o no tiene red?").
2. Problemas típicos del sector.
3. **Servicios prioritarios** (del portafolio):
   - **Agropecuario y rural** (fincas, cultivos, granjas, asociaciones, viveros, riego, zonas apartadas): bombeo solar, electrificación, motores, tableros, iluminación y mantenimiento.
   - **Empresas e industrias** (plantas, talleres, bodegas, centros de acopio, agroindustrias, pequeñas fábricas): mantenimiento, automatización básica, motores, tableros, redes y eficiencia energética.
   - **Comercio y vivienda** (locales, oficinas, restaurantes, hoteles, propiedades rurales, hogares): sistemas solares, adecuaciones eléctricas, iluminación y respaldo energético.
4. Solución integrada de ejemplo para ese sector (un diagrama).
5. Proyectos del sector.
6. Kits recomendados.
7. Llamado a la acción: calculadora (vivienda y comercio) o bombeo solar y diagnóstico (agro e industria).

### 4.4 Calculadora `/calculadora` (fase 3)

**Dos modos, en pestañas:**

| Modo                  | Entradas                                                                                                                                       | Resultados                                                                                                                             |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Ahorro energético** | Valor de la factura o consumo en kWh/mes, municipio o ubicación en el mapa, estrato o tarifa, tipo de sistema (red, aislado, híbrido)          | kWp, número de paneles, área de techo, generación mensual, ahorro mensual y anual, retorno de la inversión, CO₂ evitado y kit sugerido |
| **Bombeo solar**      | Caudal requerido (m³/día o L/h), altura de bombeo y distancia, fuente de agua (pozo, río, reservorio), uso (riego, consumo, ganado), ubicación | Potencia de bomba estimada, kWp del arreglo solar, horas de bombeo, comparación con ACPM o con la red, y kit o solución sugerida       |

Al final de ambos modos: **"Quiero mi diagnóstico"**, que guarda el lead con todo el cálculo. Las fórmulas se detallarán en `04-calculadora.md`.

### 4.5 Productos y kits `/productos`, `/kits` (fase 2)

- **Kits:** filtros por tipo (on-grid, off-grid, híbrido, bombeo solar), potencia y uso (hogar, finca, comercio). Ficha con componentes, generación estimada, precio o "desde", y los botones "Cotizar" o "Comprar" (fase 5).
- **Productos:** categorías (paneles, inversores, reguladores, baterías, bombas solares, variadores, protecciones, estructuras), ficha técnica, datasheet en PDF y productos relacionados.
- Mientras no exista la tienda, el botón principal es **"Cotizar este kit"**, que envía el kit por WhatsApp o formulario.

### 4.6 Proyectos `/proyectos`

- Filtros por línea de servicio y por sector.
- Ficha: título, ubicación (municipio), sector, línea, el problema del cliente, la solución, los datos técnicos (kWp, bomba, tablero…), los resultados (ahorro, horas de autonomía), una galería de antes y después, y un testimonio.

### 4.7 Nosotros `/nosotros`

1. Quiénes somos: el texto del portafolio.
2. Propuesta de valor.
3. Misión, visión (2031) y valores (seguridad, responsabilidad, calidad, honestidad, cumplimiento, innovación, sostenibilidad).
4. Cómo trabajamos: los 6 pasos en detalle.
5. ¿Por qué elegirnos?
6. **Equipo:** Daniel Francisco Trujillo, representante legal y automatizador industrial, y el resto del equipo técnico.
7. Certificaciones y cumplimiento normativo (por confirmar: RETIE, certificaciones de técnicos).
8. Llamado a la acción.

### 4.8 Contacto `/contacto` y diagnóstico `/diagnostico`

- **Contacto:** teléfonos, WhatsApp, correo, horario, zona de cobertura (mapa) y un formulario corto.
- **Solicitar diagnóstico:** un formulario por pasos:
  1. ¿Qué necesitas? (las 4 líneas, se puede elegir más de una)
  2. ¿Para qué sector?
  3. Ubicación (departamento y municipio, finca o vereda)
  4. Descripción breve y fotos opcionales (del tablero, la factura o el lugar)
  5. Datos de contacto y la preferencia de contacto (llamada o WhatsApp)

  Cada solicitud se guarda como **Lead** con origen `diagnostico`.

### 4.9 Preguntas frecuentes `/preguntas-frecuentes`

Agrupadas por línea. Generan datos estructurados `FAQPage` para SEO. Ejemplos:

- ¿Cuánto cuesta un sistema solar para una finca?
- ¿Qué diferencia hay entre un sistema on-grid, uno off-grid y uno híbrido?
- ¿Puedo bombear agua de un pozo sin red eléctrica?
- ¿Cada cuánto se deben limpiar los paneles?
- ¿Qué es un variador de frecuencia y cuándo lo necesito?
- ¿Hacen visitas en zonas rurales apartadas?
- ¿Existen beneficios tributarios por instalar energía solar en Colombia? (Ley 1715 de 2014)

### 4.10 Blog `/blog` (fase 4)

Categorías: energía solar, bombeo y riego, motores y automatización, mantenimiento, normativa y beneficios tributarios, y casos de éxito.

### 4.11 Legales

- **Política de tratamiento de datos personales** según la **Ley 1581 de 2012** (obligatoria porque se capturan leads).
- Términos y condiciones (y, en la fase 5, términos de venta, garantías y devoluciones).

---

## 5. Conversión: llamados a la acción por página

| Página                     | Acción principal                        | Acción secundaria     |
| -------------------------- | --------------------------------------- | --------------------- |
| Inicio                     | Calcular mi ahorro                      | Solicitar diagnóstico |
| Servicio de energía solar  | Calcular mi ahorro                      | Solicitar diagnóstico |
| Otros servicios            | Solicitar diagnóstico                   | WhatsApp              |
| Sector agropecuario        | Calcular bombeo solar                   | Solicitar diagnóstico |
| Sector industria           | Solicitar diagnóstico                   | WhatsApp              |
| Sector comercio y vivienda | Calcular mi ahorro                      | Ver kits              |
| Kit o producto             | Cotizar este kit (Comprar en la fase 5) | WhatsApp              |
| Proyecto                   | Quiero un proyecto similar              | Ver más proyectos     |

---

## 6. Ajustes a la arquitectura (doc 02)

El portafolio implica estos cambios en el modelo de contenido:

| Cambio                                      | Detalle                                                                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Nueva colección `LineasDeServicio`**      | 4 registros, cada uno con nombre, slug, propósito, descripción, lista de servicios, icono, imágenes y preguntas frecuentes.                      |
| **`Soluciones` pasa a llamarse `Sectores`** | 3 registros: agropecuario y rural, empresas e industrias, comercio y vivienda. Se relacionan con líneas, kits y proyectos.                       |
| **`Proyectos`**                             | Agrega relaciones con línea de servicio y sector.                                                                                                |
| **`Kits`**                                  | Agrega el tipo `bombeo-solar`.                                                                                                                   |
| **`Leads`**                                 | Agrega el origen `diagnostico`, las líneas de interés, el sector, el departamento y municipio, y fotos adjuntas.                                 |
| **Global `Empresa`**                        | Agrega representante legal, zona de cobertura, propuesta de valor, misión, visión, valores, los 6 pasos y los argumentos de "por qué elegirnos". |
| **Calculadora**                             | Agrega el modo bombeo solar y sus parámetros (eficiencia de bomba, horas sol pico por región, precio del ACPM).                                  |
| **Rutas**                                   | `src/app/(site)/servicios/[slug]`, `sectores/[slug]` y `diagnostico/`.                                                                           |

---

## 7. Información pendiente de la empresa

El portafolio no trae estos datos, que el sitio necesita:

- [ ] **Ubicación:** ciudad o municipio de la sede y **zona de cobertura** (departamentos o municipios).
- [ ] **Logo** en vector (SVG o AI) y colores de marca.
- [ ] **Fotos reales** de instalaciones, equipo y proyectos (son clave para la confianza).
- [ ] **Proyectos realizados:** al menos 3 a 6, con datos (ubicación, potencia, resultado) y permiso del cliente.
- [ ] **Cifras:** años de experiencia, proyectos, kWp instalados y municipios atendidos.
- [ ] **Catálogo:** productos y kits que se ofrecen, con marcas, fichas técnicas y precios o rangos.
- [ ] **NIT** y razón social exacta.
- [ ] **Certificaciones:** cumplimiento RETIE, matrículas profesionales y alianzas con marcas.
- [ ] **Correo corporativo:** el portafolio usa correos personales. Se recomienda `contacto@<dominio>`.
- [ ] **Dominio web:** el portafolio muestra una dirección de plantilla (`reallygreatsite.com`) que hay que reemplazar.
- [ ] **Horario de atención** y **número de WhatsApp** principal.
- [ ] **Redes sociales.**
- [ ] **Testimonios** de clientes.
- [ ] **Equipo:** nombres, cargos y fotos de las personas que se mostrarán.
