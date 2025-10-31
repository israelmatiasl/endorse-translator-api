# Endorse Translate API

## 🧱 Descripción

**Endorse Translate API** es un microservicio desarrollado con **Node.js**, **TypeScript** y arquitectura **Hexagonal**, que permite recibir información de un endoso (endorsement), procesarla, traducirla o transformarla según la plantilla configurada, y retornar la información procesada.

El objetivo del servicio es mantener un diseño limpio, desacoplado y fácilmente extensible, permitiendo integraciones con otros sistemas internos o externos (por ejemplo, AWS SNS, DynamoDB, etc.).

---

## ⚙️ Estructura del Proyecto

```
endorse-translate-api/
├── package.json
├── tsconfig.json
├── .env
├── README.md
├── src/
│   ├── server.ts
│   ├── app.ts
│   ├── interface/
│   │   ├── routes/
│   │   │   └── endorse.routes.ts
│   │   └── controllers/
│   │       └── endorse.controller.ts
│   ├── application/
│   │   ├── services/
│   │   │   └── endorse.service.ts
│   │   ├── mappers/
│   │   │   └── endorse.mapper.ts
│   │   └── dto/
│   │       └── endorse.dto.ts
│   ├── domain/
│   │   ├── entities/
│   │   │   └── endorse.entity.ts
│   │   ├── interfaces/
│   │   │   └── template-repository.interface.ts
│   │   └── value-objects/
│   │       └── template-config.ts
│   └── infrastructure/
│       ├── models/
│       │   └── template.model.ts
│       ├── repositories/
│       │   └── template.repository.ts
│       ├── integrations/
│       │   └── core.integration.ts
│       └── publishers/
│           └── sns.publisher.ts
├── tests/
│   └── endorse.test.ts
├── Dockerfile
└── README.md
```

---

## 🚀 Instalación y Ejecución Local

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/endorse-translate-api.git
cd endorse-translate-api
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz con el siguiente contenido:

```
PORT=3000
AWS_REGION=us-east-1
SNS_TOPIC_ARN=arn:aws:sns:us-east-1:123456789012:endorse-topic
```

### 4. Ejecutar en desarrollo
```bash
npm run start:dev
```

El servicio estará disponible en:
```
http://localhost:3000/api/v1/endorse/translate
```

---

## 🧩 Endpoint Principal

### POST `/api/v1/endorse/translate`

#### Descripción
Recibe los datos de entrada del endoso y devuelve la información traducida o transformada.

#### Body (JSON)
```json
{
  "endorseId": "E-001",
  "language": "es",
  "templateId": "TPL-001",
  "data": {
    "customerName": "John Doe",
    "policyNumber": "POL-123456",
    "endorseDate": "2025-10-30"
  }
}
```

#### Response (JSON)
```json
{
  "endorseId": "E-001",
  "translatedText": "Endoso traducido exitosamente",
  "templateApplied": "TPL-001",
  "processedAt": "2025-10-30T18:45:00Z"
}
```

#### Códigos de Respuesta
| Código | Descripción |
|--------|--------------|
| 200 | Éxito |
| 400 | Error de validación |
| 500 | Error interno del servidor |

---

## 🧠 Arquitectura Hexagonal

El proyecto sigue el patrón **Hexagonal (Ports and Adapters)** donde:

- **Dominio:** Define las reglas del negocio (`entities`, `models`, `domain-services`).
- **Aplicación:** Orquesta los casos de uso y lógica de aplicación (`use-cases`, `dto`).
- **Infraestructura:** Expone controladores, repositorios, y adaptadores a servicios externos.
- **Shared:** Contiene configuraciones, utilitarios y manejo de errores compartidos.

---

## 🧪 Pruebas

Ejecutar las pruebas unitarias con:

```bash
npm run test
```

---

## 🐳 Despliegue con Docker

### Crear imagen
```bash
docker build -t endorse-translate-api .
```

### Ejecutar contenedor
```bash
docker run -p 3000:3000 endorse-translate-api
```

El servicio se ejecutará en `http://localhost:3000`

---

## Despliegue en AWS

Puedes desplegar la imagen en **AWS ECS**, **Elastic Beanstalk** o **Lambda (Container Image)**.

Ejemplo para subir la imagen a ECR:

```bash
aws ecr create-repository --repository-name endorse-translate-api
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com
docker tag endorse-translate-api:latest <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com/endorse-translate-api:latest
docker push <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com/endorse-translate-api:latest
```

---

## Autor
Desarrollado por **Israel Matías**  
Arquitectura basada en principios **Clean Architecture + Hexagonal**  
AWS Ready · TypeScript · Node.js · Docker
