locals {
  # variables
  name                          = "twlpro-example-service"
  environment                   = "develop"
  secretName                    = "secret-${local.name}-${local.environment}"
  # definition
  lambdaAppSyncName             = "${local.name}-appsync-${local.environment}"
  lambdaAppSyncHandler          = "dist/handler/aws/lambda.handler"
  # resource
  lambdaRuntime                 = "nodejs18.x"
  lambdaTimeout                 = 60*2
  lambdaMemory                  = 512
  # permissions
  lambdaRoleExec                = "arn:aws:iam::${var.awsAccount}:role/lambda-execution-role-${local.environment}"
  lambdaPermissionAction        = "lambda:InvokeFunction"
  lambdaAppsyncPermissionSource = "appsync.amazonaws.com"
  # network
  networkSubNet                 = ["subnet-0bcdc7aa0a666fe25", "subnet-0d08b7633e706fb9c"]
  networkSecurity               = ["sg-0131cb81b00dbe47f"]
}