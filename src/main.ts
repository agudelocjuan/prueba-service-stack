import { handler } from './handler/aws/lambda';

async function bootstrap() {
  const eventInvokePayload = {
    field: 'health/check',
    arguments: {},
  };
  
  console.log(`[Request] JSON -> ${JSON.stringify(eventInvokePayload)}`);
  const result = await handler(eventInvokePayload, {} as any, () => {});
  console.log(`[Response] JSON -> ${JSON.stringify(result)}`);
}

bootstrap();