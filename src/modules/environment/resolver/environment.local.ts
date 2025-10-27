import {
  type ILambdaService,
  type IDatabase,
  type IEnvConfig,
  type IEnvironment,
  type IEnvironmentDependency,
} from '../environment.interfaces';
import { EnvironmentError } from '../error';

export class EnvironmentLocal implements IEnvironment {
  readonly #env: NodeJS.ProcessEnv = process.env;

  async setup({ ENVIRONMENT }: IEnvironmentDependency): Promise<IEnvConfig> {
    if (ENVIRONMENT === undefined) throw new EnvironmentError('NODE_ENV');

    const serviceDatabase: IDatabase = {
      DATABASE_URL: '',
    };

    serviceDatabase.DATABASE_URL = this.#env.DATABASE_URL ?? '';
    if (serviceDatabase.DATABASE_URL === '')
      throw new EnvironmentError('DATABASE_URL');

    serviceDatabase.DATABASE_SSL = this.#env.DATABASE_SSL;

    const serviceLambda: ILambdaService = {
      LAMBDA_EXAMPLE_NAME: ''
    }

    serviceLambda.LAMBDA_EXAMPLE_NAME = this.#env.LAMBDA_EXAMPLE_NAME ?? '';

    if (serviceLambda.LAMBDA_EXAMPLE_NAME === '') {
      throw new EnvironmentError('LAMBDA_EXAMPLE_NAME')
      
    }

    return {
      ENVIRONMENT,
      ...serviceDatabase,
      ...serviceLambda,
    };
  }
}
