# Desafio CRUD Pessoa — Monorepo

API REST para gerenciamento de pessoas e seus respectivos endereços, desenvolvida como projeto prático de engenharia de software, com foco em Clean Architecture, princípios SOLID, Clean Code e boas práticas de programação orientada a objetos.

O repositório está organizado para receber uma aplicação full stack. Atualmente, o backend está disponível e o frontend React está previsto como evolução futura.

## Tecnologias utilizadas

![Java](https://img.shields.io/badge/Java_21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Kafka](https://img.shields.io/badge/Apache_Kafka-231F20?style=for-the-badge&logo=apachekafka&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white)

- Java 21 e Spring Boot
- Spring Data JPA e Spring Data MongoDB
- PostgreSQL e MongoDB
- Apache Kafka (infraestrutura disponível; integração ainda não validada)
- Docker e Docker Compose
- Maven Wrapper, MapStruct e Lombok
- JUnit e Mockito
- Swagger / OpenAPI

## Arquitetura

O backend adota uma organização baseada em Clean Architecture, buscando separar as regras de negócio dos detalhes de infraestrutura e da interface HTTP.

| Camada | Responsabilidade |
|---|---|
| Core / Domain | Entidades, regras de domínio e exceções |
| Core / Application | Casos de uso e contratos de gateways |
| Infrastructure | Implementações de gateways, persistência e mapeamentos |
| Web | Controllers, DTOs, facades e tratamento de exceções |
| Configuration | Configuração e composição das dependências |

## Estrutura do monorepo

```text
Desafio-crud-pessoa/
├── backend/
│   ├── .mvn/
│   ├── src/
│   │   ├── main/
│   │   └── test/
│   ├── Dockerfile
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── .env.example
├── .gitattributes
├── .gitignore
├── docker-compose.yml
├── LICENSE
└── README.md
```

A pasta `frontend/` será adicionada em uma etapa futura. O arquivo `.env` é criado localmente e não deve ser versionado.

## Pré-requisitos

- Git
- Docker com Docker Compose
- Java 21 (para execução local do backend)
- IntelliJ IDEA ou outra IDE Java (opcional)

Não é necessário instalar o Maven globalmente: o projeto fornece o Maven Wrapper.

## Configuração do ambiente

Clone o repositório:

```bash
git clone https://github.com/SauloHrodrigues/Desafio-crud-pessoa.git
cd Desafio-crud-pessoa
```

Na raiz do projeto, utilizando Git Bash ou terminal compatível:

```bash
cp .env.example .env
```

Preencha o arquivo `.env` com os valores do seu ambiente:

| Variável | Finalidade |
|---|---|
| POSTGRES_DB | Nome do banco PostgreSQL |
| POSTGRES_USER | Usuário PostgreSQL |
| POSTGRES_PASSWORD | Senha PostgreSQL |
| MONGO_USERNAME | Usuário MongoDB |
| MONGO_PASSWORD | Senha MongoDB |
| MONGO_PORT | Porta publicada do MongoDB |
| MONGO_DATABASE | Banco MongoDB |

Não compartilhe nem versione credenciais reais.

## Execução com Docker Compose

Na raiz do monorepo, após configurar o `.env`:

```bash
docker compose up -d --build
```

Verifique os serviços:

```bash
docker compose ps
```

Acompanhe os logs do backend:

```bash
docker compose logs -f app
```

Para encerrar os serviços sem remover os volumes:

```bash
docker compose down
```

## Execução local do backend

Para executar o backend fora do Docker, mantenha os serviços de infraestrutura ativos e pare o container da aplicação:

```bash
docker compose up -d postgres mongodb kafka zookeeper
docker compose stop app
cd backend
```

No Windows, utilizando Git Bash:

```bash
./mvnw.cmd spring-boot:run
```

No Linux ou macOS:

```bash
./mvnw spring-boot:run
```

No IntelliJ IDEA, abra a pasta `backend`, configure o SDK Java 21 e execute a classe `Pessoa02Application`. Utilize a pasta `backend` como diretório de trabalho e o perfil padrão para execução local.

O backend lê o `.env` localizado na raiz do monorepo. O perfil Docker utiliza os nomes dos serviços da rede interna do Compose.

## Documentação da API

- URL base: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui/index.html

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/api/pessoas` | Cadastrar uma pessoa |
| GET | `/api/pessoas` | Listar pessoas |
| GET | `/api/pessoas/{id}/mostrar_idade` | Consultar a idade de uma pessoa |
| PUT | `/api/pessoas/{id}` | Atualizar uma pessoa |
| DELETE | `/api/pessoas/{id}` | Excluir uma pessoa |
| GET | `/api/pessoas/logs` | Consultar logs |

Consulte o Swagger para verificar os parâmetros, os esquemas de requisição e resposta e os códigos HTTP de cada operação.

## Persistência e mensageria

- **PostgreSQL:** persistência relacional dos dados de pessoas e endereços.
- **MongoDB:** armazenamento dos registros de logs da aplicação.
- **Apache Kafka:** infraestrutura de mensageria disponível no Docker Compose. A publicação e o consumo de eventos pela aplicação ainda precisam ser validados.

## Testes automatizados

O projeto contém fontes de testes e utiliza JUnit e Mockito. Para executar os testes descobertos pelo Maven, mantenha a infraestrutura disponível e execute a partir da pasta `backend`:

```bash
# Windows / Git Bash
./mvnw.cmd clean test

# Linux / macOS
./mvnw clean test
```

Na validação da migração para monorepo, a compilação e o teste de inicialização do contexto Spring foram concluídos com sucesso. Apenas um teste foi executado nessa validação. A descoberta dos demais testes e o isolamento do banco de testes ainda precisam ser revisados. Utilize bancos de desenvolvimento ou teste, nunca dados de produção.

## Evoluções futuras

- Desenvolvimento do frontend com React.
- Integração do frontend com a API REST.
- Validação da publicação e do consumo de eventos com Kafka.
- Revisão e ampliação dos testes automatizados.
- Isolamento do ambiente de testes.

## Licença

Consulte o arquivo [LICENSE](LICENSE).

## Autor

**Saulo Henrique Rodrigues**

- [GitHub — Desafio CRUD Pessoa](https://github.com/SauloHrodrigues/Desafio-crud-pessoa)
- [LinkedIn](https://www.linkedin.com/in/saulohenriquerodrigues/)
