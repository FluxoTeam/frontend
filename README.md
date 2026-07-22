# 📈 Fluxo - Frontend

> 🔒 **REPOSITORIO PRIVADO:** Este código es propiedad exclusiva de **Fluxo Team**. Su acceso, copia o distribución fuera del equipo de desarrollo está estrictamente prohibido.

**Fluxo** es nuestro Director Financiero Virtual impulsado por agentes de inteligencia artificial, diseñado para ayudar a las microempresas a entender su situación financiera, predecir problemas de flujo de caja, reducir gastos y gestionar cobranzas de manera automática.

Este repositorio contiene la aplicación de cliente (Frontend) construida internamente por el equipo para proveer una interfaz rápida, interactiva y escalable.

---

## 🛠️ Stack Tecnológico

El proyecto está construido bajo una arquitectura de Single Page Application (SPA) utilizando las siguientes tecnologías:

*   **Framework Base:** React (inicializado mediante Vite para máxima velocidad de desarrollo).
*   **Lenguaje:** TypeScript para asegurar un tipado estricto y un código más seguro[cite: 1].
*   **Librería de Componentes (UI):** Material UI, enfocado en un diseño limpio y profesional[cite: 1].
*   **Enrutamiento:** React Router DOM para la navegación interna.

---

## 📂 Módulos Principales de la Aplicación

La arquitectura actual contempla los siguientes módulos o pantallas clave:

*   **Autenticación:** Sistema de acceso mediante correo electrónico y Google[cite: 1].
*   **Onboarding:** Recolección de datos iniciales de la microempresa[cite: 1].
*   **Dashboard:** Panel principal con KPIs, alertas semaforizadas (Riesgo, Ventas, Facturas) y un resumen generado por IA[cite: 1].
*   **Chat AI:** Interfaz conversacional tipo ChatGPT que mantiene el contexto de la empresa para resolver dudas financieras[cite: 1].
*   **Flujo de Caja:** Visualización del saldo actual y pronósticos a 30, 60 y 90 días[cite: 1].
*   **Cobranza:** Listado de cartera vencida con capacidad para previsualizar y enviar recordatorios generados por Gemini[cite: 1].
*   **Gestión de Archivos:** Carga de extractos bancarios o archivos de Excel[cite: 1].

---

## 🚀 Entorno de Desarrollo (Para el Equipo)

Si acabas de clonar el repositorio, sigue estos pasos para levantar tu entorno local:

1. **Instala las dependencias necesarias:**
   ```bash
   npm install