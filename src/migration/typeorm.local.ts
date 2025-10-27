import { DataSource } from 'typeorm';

export default new DataSource({
  type: 'postgres',
  url: 'postgres://UsuarioBD:ContraseñaBD@localhost:Puerto/NombreBD?sslmode=no-verify',
  synchronize: false,
  logging: true,
  entities: ['dist/**/*.entity{.ts,.js}'],
});



