
# `twlpro-lambda-service-stack`

Repositorio base para la creación y despliegue de funciones AWS Lambda utilizando Terraform y TypeORM.


## 🛠️ Requisitos previos

Antes de ejecutar el despliegue, asegúrate de cumplir con los siguientes requisitos:

1. **Tener [Terraform](https://www.terraform.io/downloads) instalado**  
   Verifica la instalación ejecutando:  
   ```bash
   terraform -version
   ```

2. **Tener instalada la AWS CLI**  
   Verifica la instalación ejecutando:  
   ```bash
   aws --version
   ```

2. **Configurar el perfil con SSO**  
   Verifica la instalación ejecutando:  
   ```bash
   aws configure sso
   ```

4. **Tener acceso al túnel SSH con el archivo .pem (si aplica)**  
   Si necesitas acceso a recursos internos (por ejemplo, base de datos privada), ejecuta el túnel antes de desplegar: 
   ```bash
   ssh -i ruta/a/archivo/archivo.pem -N -L 5432:[BD_RDS]:5432 [INSTANCIA_EC2] 
   ```	
   Esto reenviará el puerto local 5432 al servidor remoto, permitiendo la conexión a la base de datos desde tu máquina local.

5. **Una vez instalada la AWS CLI siempre loguearse usando**
	```bash
   aws sso login --profile my-sso-profile 
   ```

## 🗝️ Declara tus variables de entorno

1. **A partir del `.env.example` crea un archivo `.env` y cambia**
	```env
	AWS_SECRET_NAME=secret-twlpro-[nombre_de_tu_lambda]-service-develop
	AWS_REGION=us-east-1
	DATABASE_URL=postgres://[UsuarioBD]:[ContraseñaBD]@localhost:[Puerto]/[NombreBD]?sslmode=no-verify
	LAMBDA_[NOMBRE_DE_TU_LAMBDA]_NAME=twlpro-[nombre_de_tu_lambda]-appsync-develop
   ```

## 🛢️ Crear el schema de BD
1. Debes crear un schema con el nombre de tu servicio, ejemplo:
   ```
   pro_[nombre_de_tu_lambda]_service  
   ```   

## ⚙️ Personalización y configuración

Sigue estos pasos para personalizar el servicio con el nombre de tu Lambda:

1. **`package.json`**  
   Cambia el nombre del paquete:  
   ```json
   "name": "@twlgroup/twlpro-[nombre_de_tu_lambda]-service"
   ```

2. **`modules/environment/environment.interface.ts`**  
   Declara la constante de entorno para tu Lambda:  
   ```ts
   LAMBDA_[NOMBRE_DE_TU_LAMBDA]_NAME : string;
   ```

3. **`modules/environment/resolver/environment.local.ts`**  
   Define la variable para el entorno local:  
   ```ts
   LAMBDA_[NOMBRE_DE_TU_LAMBDA]_NAME
   ```

4. **`modules/environment/resolver/environment.remote.ts`**  
   Define la variable para el entorno remoto:  
   ```ts
   LAMBDA_[NOMBRE_DE_TU_LAMBDA]_NAME,
   ```

5. **`terraform/develop/local-variables.tf`**  
   Modifica el nombre del recurso Lambda:  
   ```hcl
   name = "twlpro-[nombre_de_tu_lambda]-service"
   ```

6. **`terraform/develop/main.tf`**  
   Actualiza las siguientes secciones:
   - Clave de estado:
     ```hcl
     key = "twlpro-[nombre_de_tu_lambda]-service-develop/terraform.tfstate"
     ```
   - Recurso de la Lambda:
     ```hcl
     resource "aws_lambda_function" "twlpro-[nombre_de_tu_lambda]-service-develop" { ... }
     ```
   - Permiso de invocación:
     ```hcl
     resource "aws_lambda_permission" "twlpro-[nombre_de_tu_lambda]-service-appsync-develop-invoke" { ... }
     ```
   - Nombre de la función:
     ```hcl
     function_name = aws_lambda_function.twlpro-[nombre_de_tu_lambda]-service-develop.function_name
     ```

7. **`migration/typeorm.local.ts`**  
   Configura la conexión local a la base de datos:
   ```ts
   postgres://[UsuarioBD]:[ContraseñaBD]@localhost:[Puerto]/[NombreBD]?sslmode=no-verify
   ```

8. **Crear secretos en AWS Secrets Manager**  
   Asegúrate de crear los secretos necesarios con las claves y valores requeridos por la Lambda.
   - LAMBDA_[NOMBRE_DE_TU_LAMBDA]_NAME
   - DATABASE_URL

   ⚠️ Esta es la convención para el nombre del secreto
   - secret-twlpro-[nombre_de_tu_lambda]-service-develop

9. **Instalar dependencias del proyecto**  
   Ejecuta en consola:
   ```bash
   npm install
   ```

10. **Verificar configuración en entorno local**  
   Ejecuta la Lambda en desarrollo:
   ```bash
   npm run start:dev
   ```


## 🚀 Despliegue

1. **Compilar el proyecto:**
   ```bash
   npm run build
   ```

2. **Eliminar dependencias de desarrollo:**
   ```bash
   npm prune --production
   ```

3. **Crear el paquete para desplegar:**
   ```bash
   tar -acf terraform/develop/release-[DiaMesHoraMin].zip dist/* package.json package-lock.json node_modules/
   ```
   Ejemplo de nombre de archivo:  
   `release-05161221.zip`

4. **Ir al entorno correspondiente:**
   ```bash
   cd terraform/[ambiente]
   ```

5. **Inicializar y aplicar Terraform:**
   ```bash
   terraform init
   terraform apply
   ```

6. **Durante `terraform apply`, proporciona:**
   - `awsAccount`
   - `awsRegion`
   - `release-[DiaMesHoraMin].zip`

   ⚠️ Asegurate que sea el archivo que acabas de generar
      ```
      Ejemplo del archivo:  
      release-05161221.zip
   
