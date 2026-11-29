# Manual del panel administrativo

> **Proyecto:** Sitio web de S.E. AGROFOT – Soluciones y Energías
> **Dirigido a:** personas de la empresa que administran el contenido (no se necesita saber programar)
> **Fecha:** 29 de noviembre de 2026
> **Panel:** https://project-solaris-rho.vercel.app/admin

---

## 1. ¿Qué es el panel administrativo?

Es la parte privada del sitio web, protegida con usuario y contraseña, desde donde se administra:

| Sección     | Qué contiene                                                                                               |
| ----------- | ---------------------------------------------------------------------------------------------------------- |
| **Users**   | Las personas que pueden entrar al panel.                                                                   |
| **Media**   | La biblioteca de imágenes (logo, fotos de instalaciones, proyectos, equipo).                               |
| **Empresa** | Los datos de la empresa: identidad, contacto y textos institucionales. Está en el grupo **Configuración**. |

> ⚠️ **Estado actual (importante):** el panel ya guarda la información, pero **las páginas públicas todavía no la leen**. Hoy los textos, kits, teléfonos y precios que se ven en el sitio están en el código (`src/content/empresa.ts`) y se cambian con ayuda del desarrollador. Conectar el sitio al panel es el siguiente paso del proyecto. Mientras tanto, se recomienda **llenar la sección Empresa** para que el contenido esté listo cuando se haga esa conexión.

---

## 2. Entrar al panel

1. Abre **https://project-solaris-rho.vercel.app/admin** en el navegador (computador o celular).
2. Escribe tu **correo electrónico** y tu **contraseña**.
3. Pulsa **Iniciar sesión**.

Si el panel tarda uno o dos segundos en responder la primera vez, es normal: la base de datos (plan gratuito) se "despierta" después de un rato sin uso.

### Cerrar sesión

En el menú lateral, abajo, está el icono de **cerrar sesión**. Ciérrala siempre en computadores compartidos.

### Olvidé mi contraseña

Por ahora el panel **no envía correos**, así que la opción "¿Olvidaste tu contraseña?" no llega a tu bandeja. Si olvidas la contraseña:

- Pide a otro administrador que entre a **Users**, abra tu usuario y te asigne una contraseña nueva (ver sección 5), o
- Contacta al desarrollador.

Por eso se recomienda que existan **al menos dos administradores**.

---

## 3. Cómo se ve el panel

- **Menú lateral (izquierda):** las secciones _Users_, _Media_ y, en el grupo _Configuración_, _Empresa_. En celular se abre con el icono ☰.
- **Panel de inicio:** tarjetas con acceso directo a cada sección.
- **Tu cuenta:** el icono de usuario (arriba o abajo del menú) lleva a tu perfil, donde puedes cambiar tu contraseña y el idioma o el tema (claro/oscuro) del panel.

Botones que verás en casi todas las pantallas:

| Botón                | Qué hace                                                  |
| -------------------- | --------------------------------------------------------- |
| **Crear nuevo**      | Agrega un registro (una imagen, un usuario).              |
| **Guardar**          | Guarda los cambios. **Si sales sin guardar, se pierden.** |
| **⋮ (más opciones)** | Duplicar o eliminar el registro.                          |

Los campos marcados con **\*** son obligatorios.

---

## 4. Datos de la empresa (Configuración → Empresa)

Es una sola ficha con la información general de la empresa. Está dividida en tres pestañas. Al terminar, pulsa **Guardar**.

### 4.1 Pestaña Identidad

| Campo                  | Qué escribir                                                    | Ejemplo                                                         |
| ---------------------- | --------------------------------------------------------------- | --------------------------------------------------------------- |
| **Nombre** \*          | Nombre comercial.                                               | S.E. AGROFOT                                                    |
| **Razón social**       | Nombre legal tal como aparece en el RUT.                        | —                                                               |
| **NIT**                | Número de identificación tributaria con dígito de verificación. | 900.123.456-7                                                   |
| **Lema**               | Frase corta de la marca.                                        | Ingeniería, energía y productividad al servicio del territorio. |
| **Propuesta de valor** | Una o dos frases sobre lo que hace diferente a la empresa.      | Integramos diagnóstico, diseño, suministro, instalación…        |
| **Logo**               | Imagen del logo. Elige una de la biblioteca o súbela ahí mismo. | Logo en PNG o SVG con fondo transparente                        |

### 4.2 Pestaña Contacto

| Campo                 | Qué escribir                                                                                          | Ejemplo                                  |
| --------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| **Teléfonos**         | Lista de números. Pulsa **Agregar** por cada uno.                                                     | 322 536 6717                             |
| **WhatsApp**          | Número **con indicativo de país, sin espacios ni signo +**. Es el que usarán los botones de WhatsApp. | 573225366717                             |
| **Correo**            | Correo de contacto.                                                                                   | seagrofot@gmail.com                      |
| **Dirección**         | Dirección de la sede u oficina.                                                                       | —                                        |
| **Horario**           | Horario de atención.                                                                                  | Lunes a sábado, 7:00 a. m. – 6:00 p. m.  |
| **Zona de cobertura** | Departamentos o municipios donde trabajan.                                                            | Valle del Cauca y departamentos aledaños |
| **Redes**             | Lista de redes sociales: elige la red e ingresa la dirección completa.                                | Instagram → https://instagram.com/…      |

### 4.3 Pestaña Institucional

| Campo                   | Qué escribir                                                   |
| ----------------------- | -------------------------------------------------------------- |
| **Quiénes somos**       | El texto de presentación de la empresa.                        |
| **Misión**              | Texto de la misión.                                            |
| **Visión**              | Texto de la visión (2031).                                     |
| **Valores**             | Lista: pulsa **Agregar** por cada valor (Seguridad, Calidad…). |
| **Representante legal** | Nombre y cargo.                                                |

**Listas (teléfonos, redes, valores):**

- **Agregar:** botón al final de la lista.
- **Reordenar:** arrastra el elemento desde el icono ⠿.
- **Eliminar o duplicar:** menú **⋮** del elemento.

---

## 5. Imágenes (Media)

Aquí se guardan todas las imágenes del sitio. Se almacenan en la nube (Vercel Blob), no en un computador.

### Subir una imagen

1. Entra a **Media** y pulsa **Crear nuevo**.
2. Arrastra la imagen al recuadro o pulsa para elegirla desde tu equipo.
3. Llena **Alt** \* (texto alternativo): una descripción corta de lo que muestra la imagen. Lo leen los lectores de pantalla para personas con discapacidad visual y ayuda a aparecer en Google.
   - ✅ Bien: _"Paneles solares instalados en el techo de una finca en el Valle del Cauca"_
   - ❌ Mal: _"foto1"_, _"IMG_2045"_
4. Pulsa **Guardar**.

### Recomendaciones para las imágenes

| Recomendación          | Detalle                                                                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Formato**            | JPG o WebP para fotos; PNG o SVG para el logo.                                                                                                  |
| **Tamaño**             | Máximo unos 2.000 px de ancho y menos de 1 MB. Las fotos de celular se pueden reducir con [squoosh.app](https://squoosh.app) antes de subirlas. |
| **Nombre del archivo** | Descriptivo y sin espacios: `bombeo-solar-finca-palmira.jpg`.                                                                                   |
| **Permisos**           | Solo fotos propias o con permiso del cliente.                                                                                                   |
| **Privacidad**         | ⚠️ Las imágenes son **públicas**: cualquiera con el enlace puede verlas. **No subas** facturas, cédulas, contratos ni documentos de clientes.   |

### Reemplazar o eliminar una imagen

- **Reemplazar:** abre la imagen, sube el archivo nuevo en el mismo registro y pulsa **Guardar**. Así se actualiza en todos los lugares donde se use.
- **Eliminar:** abre la imagen → **⋮** → **Eliminar**. Antes de borrarla, confirma que no se esté usando (por ejemplo, como logo en _Empresa_). **No se puede deshacer.**

El plan gratuito incluye **1 GB** para imágenes: suficiente para cientos de fotos optimizadas.

---

## 6. Usuarios (Users)

Cualquier persona con usuario en el panel puede **ver y editar todo**, incluso crear o eliminar otros usuarios. Hoy no hay roles distintos (por ejemplo, "solo lectura").

### Crear un usuario

1. Entra a **Users** y pulsa **Crear nuevo**.
2. Escribe el **correo** de la persona y una **contraseña** con su confirmación.
3. Pulsa **Guardar** y comparte la contraseña con la persona **por un medio privado** (en persona o llamada; no por un grupo de WhatsApp).
4. Pídele que la cambie al entrar por primera vez (ver abajo).

### Cambiar tu contraseña

1. Abre tu cuenta (icono de usuario).
2. Pulsa **Cambiar contraseña**, escribe la nueva y confírmala.
3. Pulsa **Guardar**.

### Asignar una contraseña nueva a otra persona

Abre el usuario en **Users** → **Cambiar contraseña** → **Guardar**.

### Quitar el acceso a alguien

Abre el usuario en **Users** → **⋮** → **Eliminar**. Hazlo de inmediato cuando alguien deje de trabajar con la empresa.

### Buenas prácticas de seguridad

- Una cuenta **por persona**; no compartan usuarios.
- Contraseñas de al menos 12 caracteres, distintas a las de otros servicios. Un gestor de contraseñas ayuda.
- Cierra sesión en equipos compartidos.
- Mantén siempre **al menos dos administradores** activos.

---

## 7. Preguntas frecuentes

**Cambié un dato en el panel y no se ve en el sitio. ¿Por qué?**
Las páginas públicas todavía no están conectadas al panel (ver sección 1). Para cambiar hoy teléfonos, kits, precios o textos visibles, pide el cambio al desarrollador; se publica en unos dos minutos.

**¿Cómo cambio el precio de un kit?**
Por ahora, con el desarrollador. Cuando se cree la sección **Kits** en el panel, se podrá editar desde aquí.

**¿Puedo usar el panel desde el celular?**
Sí. Funciona en el navegador del celular; para subir muchas imágenes es más cómodo un computador.

**¿Se hacen copias de seguridad?**
Neon (la base de datos) guarda un historial que permite restaurar datos de las últimas horas en el plan gratuito. Si borras algo por error, avisa al desarrollador lo antes posible.

**¿Cuánto cuesta el panel?**
Nada adicional: Payload es gratuito y los servicios están en planes gratuitos. Ver [06 · Tecnologías y planes](06-tecnologias-y-planes.md).

---

## 8. Lo que vendrá al panel

Según el [mapa del sitio](03-mapa-del-sitio.md), estas secciones se irán agregando:

| Sección                                | Para qué                                                                                                     |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Kits**                               | Crear, editar precios y capacidades de los kits solares.                                                     |
| **Proyectos**                          | Publicar casos de éxito con fotos, ubicación y resultados.                                                   |
| **Leads**                              | Ver las solicitudes de diagnóstico y cotización, y su estado (nuevo, contactado, cotizado, ganado, perdido). |
| **Preguntas frecuentes y testimonios** | Editar estas secciones del sitio.                                                                            |
| **Productos y tienda**                 | Catálogo, pedidos y pagos (fase 5).                                                                          |

Este manual se actualizará cuando se agregue cada una.
