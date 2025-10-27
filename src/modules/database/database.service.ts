import { Injectable } from '@nestjs/common';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { EnvironmentService } from '../environment';

@Injectable()
export class DatabaseService implements TypeOrmOptionsFactory {
  constructor(private environmentService: EnvironmentService) {}

  async createTypeOrmOptions(): Promise<TypeOrmModuleOptions> {
    const { DATABASE_URL, ENVIRONMENT } =
      await this.environmentService.getConfig();
    const isLocal = ENVIRONMENT === 'local';
    console.log(DATABASE_URL)
    return {
      type: 'postgres',
      url: DATABASE_URL,
      autoLoadEntities: true,
      synchronize: isLocal,
      logging: true,
    };
  }
}
