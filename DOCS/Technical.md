# prueba-service-stack — Technical Documentation

## Overview
Test/example service for experimentation

## Tech Stack
NestJS + TypeScript, AWS Lambda, Serverless Framework

## Project Structure
<!-- Document the key directories and files -->
```
prueba-service-stack/
├── src/                  # Source code
├── terraform/            # Infrastructure as Code (if applicable)
├── DOCS/                 # Documentation
└── CLAUDE.md             # Local Claude Code config (gitignored)
```

## Key Modules
<!-- List and describe the main modules/components -->
- TODO: Document key modules after codebase review

## API Surface
<!-- Document endpoints, resolvers, or interfaces -->
- TODO: Document API surface after codebase review

## Dependencies
<!-- Key external dependencies -->
- TODO: Document critical dependencies

## Development
```bash
# Install dependencies
npm install  # or pip install / composer install as applicable

# Run locally
npm run start:dev

# Run tests
npm run test

# Build
npm run build
```

## Configuration
- Environment variables loaded from AWS Secrets Manager
- Terraform workspace determines the deployment environment
