terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket = "twl-develop-terraform-states"
    key    = "twlpro-example-service-develop/terraform.tfstate"
    region = "us-east-1"
  }
}

provider "aws" {
  region = var.awsRegion
  profile = "TwlDevQA-590184109054"
}

resource "aws_lambda_function" "twlpro-example-service-develop" {
  function_name  = local.lambdaAppSyncName
  handler        = local.lambdaAppSyncHandler
  runtime        = local.lambdaRuntime
  role           = local.lambdaRoleExec
  filename       = var.zipFile
  timeout        = local.lambdaTimeout
  memory_size    = local.lambdaMemory

  environment {
    variables = {
      ENVIRONMENT     = local.environment
      AWS_SECRET_NAME = local.secretName
    }
  }

  vpc_config {
    subnet_ids          = local.networkSubNet
    security_group_ids  = local.networkSecurity
  }
}

resource "aws_lambda_permission" "twlpro-example-service-appsync-develop-invoke" {
  statement_id  = "AllowAppsyncInvoke"
  action        = local.lambdaPermissionAction
  function_name = aws_lambda_function.twlpro-example-service-develop.function_name
  principal     = local.lambdaAppsyncPermissionSource
}
