export type EnvironmentType =
  | 'local'
  | 'develop'
  | 'qa'
  | 'beta'
  | 'production';

export interface IEnvConfig extends IDatabase, ILambdaService {
  ENVIRONMENT: EnvironmentType;
}

export interface IDatabase {
  DATABASE_URL: string;
  DATABASE_SSL?: string;
}

export interface ILambdaService{
  LAMBDA_EXAMPLE_NAME: string;
}

export interface IEnvironmentDependency {
  ENVIRONMENT: EnvironmentType;
}

export interface IEnvironment {
  setup: (dependencies: IEnvironmentDependency) => Promise<IEnvConfig>;
}
