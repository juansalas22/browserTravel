# OutletRentalCars - Prueba Técnica

Sistema de búsqueda y reserva de vehículos con Next.js, TypeScript y Redux.

```bash
npm install
npm run dev
# Abrir http://localhost:3000
```

## Estructura del Proyecto

```
/app          → Páginas (Next.js App Router)
/components   → Componentes UI reutilizables
/features     → Features por dominio (search, results, summary)
/store        → Redux (state management)
/services     → Capa de datos / API mock
/lib          → Utils y providers
/types        → TypeScript types
```

La arquitectura separa UI, lógica de negocio y datos para mantener el código organizado y escalable.

## Decisiones Técnicas

**Next.js con App Router**
- SSR en la página de resultados para cargar los vehículos en el servidor
- Client Components solo donde se necesita interactividad

**Redux Toolkit**
- Elegí Redux sobre Context API porque es mejor para estado compartido entre páginas
- Los thunks manejan las llamadas asíncronas
- Redux DevTools facilita el debugging

**TypeScript**
- Interfaces para todos los tipos (Vehicle, SearchParams, etc)
- Hooks tipados para Redux

**Tailwind CSS**
- Desarrollo más rápido con utility classes
- Responsive por defecto

**Componentes Reutilizables**
- Button, Input y Card con diferentes variantes
- Separación de UI components de features
- Principios SOLID básicos aplicados

## Flujo de la Aplicación

1. **Búsqueda (/)** - Usuario ingresa ubicación y fechas
2. **Resultados (/results)** - SSR carga los vehículos disponibles (mock de 3 vehículos)
3. **Selección** - Click en "Seleccionar" guarda el vehículo en Redux
4. **Resumen (/summary)** - Muestra el vehículo seleccionado y el total calculado
5. **Checkout (/checkout)** - Formulario de pago (simulado)
6. **Éxito (/success)** - Confirmación de compra con número de reserva

## Integración con Pasarela de Pago

Para integrar Stripe en producción:

**1. Setup inicial**
```bash
npm install @stripe/stripe-js stripe
```

**2. API Route para crear el PaymentIntent**
```typescript
// /app/api/create-payment-intent/route.ts
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request: Request) {
  const { amount } = await request.json();

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100,
    currency: 'usd',
  });

  return Response.json({ clientSecret: paymentIntent.client_secret });
}
```

**3. Cliente con Stripe Elements**
```typescript
import { Elements, PaymentElement } from '@stripe/react-stripe-js';

export function CheckoutForm({ totalPrice }) {
  // Crear PaymentIntent
  // Mostrar formulario de pago con PaymentElement
  // Confirmar pago
}
```

**4. Webhook para confirmar**
- Endpoint `/api/webhooks/stripe` que recibe eventos de Stripe
- Verificar firma del webhook
- Actualizar estado de la reserva en BD

**Consideraciones de seguridad:**
- Secret keys solo en el servidor
- Validar montos server-side
- Usar HTTPS en producción
- Verificar firma de webhooks

## Posibles Mejoras

- Autenticación de usuarios
- Filtros por precio, tipo, transmisión
- Testing (Jest + React Testing Library)
- Imágenes reales de vehículos
- Base de datos real
- Deploy en Vercel
