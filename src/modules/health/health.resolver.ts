import { HttpStatus, INestApplicationContext } from '@nestjs/common';
import { HealthModule, HealthService } from '../index';

export const HealthResolver = async (
  event: any,
  context: INestApplicationContext,
) => {
  let result: any | undefined;
  const moduleService = context.select(HealthModule).get(HealthService);

  switch (event.field) {
    case 'health/check':
      const createAgencyResult = await moduleService.check();

      result = {
        body: createAgencyResult,
        statusCode: HttpStatus.OK,
      };

      break;
  }

  return result;
};
