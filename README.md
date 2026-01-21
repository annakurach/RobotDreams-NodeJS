# Project setup

```bash
yarn install
```

# Compile and run the project

```bash
# development
$ yarn start

# watch mode
$ yarn start:dev

# production mode
$ yarn build && yarn start:prod
```

# System Architecture Description
This project is built on the principles of modularity, following the SOLID and loose coupling principles,
which provides opportunities for more convenient system scaling.

## Project Structure and Justification
The source code is located in the src directory and is divided into three logical levels:

### 1. `config/` — Configuration management
**Purpose:** a centralized place for all settings (environment variables, database configurations, third-party APIs).

### 2. `core/` — System core (Infrastructure Layer)
**Purpose:** contains global components that do not belong to any specific business domain but ensure the life of the entire application.

**Current state:** contains the `app/` directory, which, in turn, contains the `AppModule` module, which contains the root of the dependency graph.

As the system develops, implementations for:
* readiness/liveness tests 
* swagger documentation 
* observability metrics collection 
* HTTP calls to other third-party services (e.g., vault)
* exceptions format  
* logger configuration

**Rationale:** this allows you to keep general settings separate from business tasks.

### 3. `modules/` — Business logic (Domain Layer)
**Purpose:** implementation of specific business logic of the application. 
Each submodule (e.g., `users`) is an autonomous unit and encapsulates its own logic.

Over time, each subdirectory can potentially contain (in addition to the module itself):

* controller
* repository for working with the database
* interfaces describing data structures
* DTOs for requests and responses
* custom specific validators of input parameters
* etc

**Rationale**: the modular approach facilitates testing, and in the future, any module can be moved to a separate microservice with minimal effort.

## System development
In the future, it is planned to create a `src/common` (shared layer) folder for elements that are used in different modules,
but are not the "core" of the system:
* **Decorators:** custom decorators.
* **Constants:** global constants and enums.
* **Utils:** functions working with dates, strings, etc.
* **Guards:** authorization mechanisms, etc.

`tests` folder will also be added, where unit tests will be implemented

## Why this particular structure?

1. **Separation of Concerns:** each file and folder has a clear role.
2. **Scalability:** the structure is ready for the growth of the number of modules without complicating understanding and cluttering the project structure.
3. **Testability:** thanks to clear module boundaries, we can easily isolate components for writing tests.

# Features

## Endpoints for readiness and liveness probes

Readiness and Liveness probe endpoints are used to monitor the health of a service in Kubernetes and similar environments: 
Liveness checks confirm that the application process is running and not stuck (so the container can be restarted if it fails), 
while Readiness checks ensure the application is fully initialized and ready to handle traffic 
(for example, required dependencies like databases or caches are available).

This service uses the @nestjs/terminus package, which is recommended in the Nest.js documentation https://docs.nestjs.com/recipes/terminus

## Swagger documentation

You can find Swagger UI on http://127.0.0.1:3000/api/v1/docs
