# InvertU — Frontend (Angular 22)

App web de finanzas personales para estudiantes universitarios. Este repositorio es **solo el frontend**; el backend (Spring Boot) está en `invertu-backend`.

[![Demo en vivo](https://img.shields.io/badge/Demo-en%20vivo-13985c?style=for-the-badge)](https://invertu-frontend.vercel.app)
![Angular](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-Java%2021-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

</div>

---

## 📌 Sobre el proyecto

InvertU nace de un problema real: los universitarios manejan **ingresos irregulares** (propinas, prácticas, trabajos part-time) y **gastos que se acumulan sin darse cuenta** (pasajes, menús, suscripciones). Sin un registro claro, llegan a fin de mes sin saber en qué se fue su dinero.

InvertU reúne en un solo lugar:

- 💸 **Ingresos y gastos**, con el resumen e indicadores del mes.
- 🎯 **Metas de ahorro**, con su progreso y aportes.
- 🔔 **Suscripciones**, con recordatorios de cobro y alertas de saldo.
- ⭐ **Plan Premium**: registro de gastos con IA desde una foto del comprobante, chatbot financiero, calendario de cobros y más.

> 👥 **Proyecto en equipo** desarrollado por el **Equipo Kipu** para el curso *Arquitectura de Aplicaciones Web* de la **Universidad Peruana de Ciencias Aplicadas (UPC)**, siguiendo **Scrum en 4 sprints**.

---

## Estructura

```
src/
├── app/
│   ├── componentes/     → una carpeta por sección
│   │   ├── compartidos/    menú lateral, cabecera, ventana de confirmación
│   │   ├── autenticacion/  iniciar-sesion, registro, recuperar y restablecer contraseña
│   │   ├── inicio/         inicio (dashboard)
│   │   ├── chatbot/        chatbot-flotante (dentro de Inicio)
│   │   ├── movimientos/    movimientos (historial + paneles laterales)
│   │   ├── categorias/     selector-categorias, categoria-nueva-dialogo
│   │   ├── metas/          metas-listar, meta-registrar, meta-detalle
│   │   ├── suscripciones/  suscripciones
│   │   ├── calendario/     calendario
│   │   ├── perfil/         perfil
│   │   └── premium/        pasar-premium, aviso-premium-dialogo
│   ├── modelo/          → interfaces con los mismos campos que los DTOs del backend
│   ├── servicios/       → un servicio por controller del backend
│   └── app.routes.ts    → rutas de la app
├── styles.css           → estilos y colores generales
└── custom-theme.scss    → tema de Angular Material
public/i18n/<seccion>/   → textos en español (es.json) e inglés (en.json)
```
## 🗓️ Desarrollo en 4 sprints

| Sprint | Enfoque | Resultado |
|---|---|---|
| **Sprint 1** | Backend: base del proyecto | Arquitectura en capas, entidades, autenticación y primeros endpoints |
| **Sprint 2** | Backend: funcionalidades | Movimientos, metas, suscripciones, calendario, IA y pruebas |
| **Sprint 3** | Frontend: interfaces | Pantallas en Angular según los mockups, responsive y en español/inglés |
| **Sprint 4** | Integración, seguridad y despliegue | Frontend conectado a la API, JWT, roles Free/Premium y despliegue en AWS |

**Resultados del equipo:** 48 endpoints REST documentados con Swagger · 89 pruebas automatizadas (JUnit / Spring Test) · 397 validaciones en Postman, sin fallos.

---

## 🙋‍♀️ Mi aporte (Luz Cahuana)

- **Módulo de Suscripciones** (US-26 a US-32): listado, registro con validaciones, detalle con historial de pagos, edición, cancelación y reactivación, recordatorios de cobro (límite del plan Free), alerta de saldo (Premium) y registro de pagos con aviso de cobros pendientes y de pagos repetidos.
- **Chatbot financiero** (US-09): interfaz del asistente flotante, aviso para el plan Free y conexión con la API de IA, con manejo de errores.
- **Pasar a Premium**: integración con la API (renovación del token JWT con el nuevo rol) y **formulario de pago simulado** con validación de tarjeta, sin guardar ni enviar datos.
- **Integración frontend–backend** de mis módulos y navegación desde el calendario al detalle de cada suscripción.
- **Landing page** (US-41): animaciones y textos en español e inglés.
- **Pruebas de punta a punta**, revisión cruzada y corrección de errores de integración antes de la entrega.

---

## 🛠️ Tecnologías utilizadas por el equipo

| Capa | Tecnologías |
|---|---|
| **Frontend** | Angular 22 (componentes standalone y signals), TypeScript, Angular Material, ngx-translate (ES/EN), RxJS, Material Symbols, tipografía Nunito |
| **Backend** | Java 21, Spring Boot (Web, Data JPA, Security, Validation, Mail), JWT (HS512), BCrypt, ModelMapper, Lombok, Swagger / OpenAPI |
| **Base de datos** | PostgreSQL 16 |
| **Inteligencia artificial** | DeepSeek (chatbot financiero) · Claude Haiku de Anthropic (lectura de comprobantes) |
| **Pruebas** | JUnit, Spring Security Test, Postman |
| **Infraestructura (entrega del curso)** | AWS: EC2, S3, IP elástica, IAM, CloudWatch y SNS · Docker y Docker Compose · Nginx + Let's Encrypt · DuckDNS |
| **Gestión** | Git y GitHub (ramas por tarea y Pull Requests), Jira |

---

## 🔐 Seguridad

- **Contraseñas cifradas con BCrypt** y política de contraseña segura.
- **Autenticación con JWT** (API stateless): el token viaja en cada petición en el header `Authorization`.
- **Roles Free / Premium** validados en el backend con `@PreAuthorize`: el frontend solo muestra u oculta, el backend decide.
- **Bloqueo por fuerza bruta**: 5 intentos fallidos bloquean el correo durante 15 minutos.
- **CORS** limitado a la URL del frontend y **secretos en variables de entorno**, nunca en el código.
- Cada estudiante **solo accede a sus propios datos**: el id se obtiene del token, no de la URL.

---

## ☁️ Despliegue

### Entrega del curso: AWS
Para la sustentación, el equipo desplegó InvertU en **AWS Academy (Learner Lab)**: frontend y landing en **S3**, API y PostgreSQL en **EC2 con Docker Compose**, HTTPS con **Nginx + Let's Encrypt**, firewall con **Security Group** y monitoreo con **CloudWatch**.

El Learner Lab **apaga el servidor cada 4 horas**, por lo que esa versión no queda disponible de forma permanente.

### Versión de portafolio: gratuita y siempre disponible
Para que la aplicación pueda usarse en cualquier momento, la desplegué en servicios con **plan gratuito**:

```
Usuario ──▶ Vercel (frontend Angular) ──▶ Render (API Spring Boot) ──▶ Neon (PostgreSQL)
```

| Parte | Servicio | ¿Por qué esta herramienta? |
|---|---|---|
| **Base de datos** | **[Neon](https://neon.tech)** | Es **PostgreSQL** administrado, el mismo motor que usa el proyecto, así que no hubo que cambiar el código. Su plan gratuito **no vence** y la base **se suspende sola cuando no se usa** y se reactiva al recibir una consulta. Las conexiones van **cifradas con SSL**. |
| **Backend** | **[Render](https://render.com)** | Despliega directamente desde GitHub **usando el mismo `Dockerfile` del proyecto** (build en dos etapas con Maven y Java 21). Los secretos (base de datos, clave JWT) se guardan como **variables de entorno**, da **HTTPS automático** y se vuelve a desplegar con cada push. |
| **Frontend** | **[Vercel](https://vercel.com)** | Ideal para aplicaciones estáticas como Angular: compila el proyecto, lo publica en una **CDN global** con **HTTPS**, se actualiza automáticamente con cada push y permite configurar las rutas de Angular con `vercel.json`. |

**Ventajas frente a la versión del curso:** no depende de las sesiones de 4 horas del Learner Lab, no tiene costo y cada parte se despliega sola al subir cambios a GitHub.

**Limitaciones del plan gratuito (a tener en cuenta):**
- Render **suspende el backend tras un periodo sin uso**: la primera petición puede tardar alrededor de un minuto en responder.
- Los archivos subidos (comprobantes) se guardan en el disco del servidor y **no persisten** entre despliegues.
- Las funciones de IA y el envío de correos requieren configurar sus claves como variables de entorno.

---

## 🚀 Ejecutar en local

**Requisitos:** Node.js 24 (o 22.22.3+), Angular CLI 22 y el [backend de InvertU](https://github.com/Luz-CL/invertu-backend) en ejecución.

```bash
git clone https://github.com/Luz-CL/invertu-frontend.git
cd invertu-frontend
npm install
npx ng serve
```

Abre `http://localhost:4200`. Para apuntar a un backend local, edita `src/environments/environment.development.ts`:

```ts
apiUrl: 'http://localhost:8080/api/v1'
```

---

## 📂 Repositorios

| Repositorio | Contenido |
|---|---|
| [`invertu-frontend`](https://github.com/Luz-CL/invertu-frontend) | Aplicación web en Angular (este repositorio) |
| [`invertu-backend`](https://github.com/Luz-CL/invertu-backend) | API REST en Spring Boot |
| [`kipu-team`](https://github.com/kipu-team) | Repositorios originales del equipo |

---

## 👥 Equipo Kipu

| Integrante |
|---|
| Luz Margarita Cahuana López |
| Bruno Misael Eustaquio Romani |
| María Fernanda Hallasi Yucra |
| Matías Saldaña Melgar |
| Milene Vásquez Quispe |

<div align="center">

Ingeniería de Sistemas de Información · UPC · 2026

</div>

