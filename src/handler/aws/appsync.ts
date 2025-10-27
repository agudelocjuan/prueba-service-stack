import { HttpStatus } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from '../../app.module';
import { HealthResolver } from '../../modules';

const StrategyModule: Record<string, any> = {
  'health/check': HealthResolver,
};

const validateField = (field: string) => {
  if (!Object.keys(StrategyModule).includes(field)) {
    return {
      body: {
        code: 'field/invalid-field',
        message: 'The field received is invalid, please check it.',
      },
      statusCode: HttpStatus.BAD_REQUEST,
    };
  } else {
    return undefined;
  }
};

export const AppSyncHandler = async (event: any) => {
  const validateResult = validateField(event.field);

  if (validateResult !== undefined) {
    return validateResult;
  }

  const appContext = await NestFactory.createApplicationContext(AppModule);

  return StrategyModule[event.field](event, appContext);
};
