# prueba-service-stack — Cloud Infrastructure

## Cloud Resources
AWS Lambda, AppSync

## Infrastructure as Code
Terraform + Serverless Framework

## Environments
| Environment | Description |
|------------|-------------|
| develop    | Development environment |
| qa         | Quality assurance testing |
| staging    | Pre-production validation |
| production | Live production environment |

## Deployment
<!-- Describe the deployment pipeline -->
- **CI/CD**: GitHub Actions
- **IaC**: Terraform + Serverless Framework
- **Region**: us-east-1

## AWS Resources
<!-- List specific AWS resources this service uses -->
- TODO: Document specific resource ARNs and configurations

## Monitoring & Observability
- CloudWatch Logs
- CloudWatch Metrics
- TODO: Document specific alarms and dashboards

## Security
- AWS Secrets Manager for configuration
- IAM roles with least-privilege policies
- VPC networking where applicable
