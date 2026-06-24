# 💳 Banking Microservices Portal

A full-stack, enterprise-grade banking portal built with a **Spring Boot microservices architecture** backend and a dynamic **React + Redux Toolkit** frontend. The system manages user registration, account provisioning, loan and credit card processing, money transfers (UPI/IMPS/NEFT), limit configurations, and transaction logs in an event-driven framework using Apache Kafka.

---

## 🏗️ System Architecture

The application is decomposed into multiple microservices registering with **Netflix Eureka** for service discovery, and routed via **Spring Cloud API Gateway**.

```
                           +------------------------+
                           |  React Web App (5173)  |
                           +------------+-----------+
                                        |
                                        v (API Requests)
                           +------------+-----------+
                           |   API Gateway (8080)   |
                           +------------+-----------+
                                        |
                   +--------------------+--------------------+
                   | (Routing & Load Balancing)              |
                   v                                         v
       +-----------+-----------+                 +-----------+-----------+
       | Customer Service(8081)|                 |  Account Service(8082)|
       +-----------+-----------+                 +-----------+-----------+
                   |                                         |
                   |                +------------------------+
                   |                |
                   v                v
       +-----------+-----------+----+------------+
       |         MySQL Database (3306)          | <---+
       +-----------------------+-----------------+     |
                                                       |
                   +-----------+-----------+           |
                   |Transaction Service(8083)| --------+
                   +-----------+-----------+
                               |
                               | (Publish Txn Event)
                               v
                   +-----------+-----------+
                   |  Kafka Broker (9092)  |
                   +-----------+-----------+
                               |
                               | (Consume Txn Event)
                               v
                   +-----------+-----------+
                   | Transaction Logs(8085)| --------+
                   +-----------------------+
```

### Port Allocations
* **Eureka Discovery Server**: `8761`
* **API Gateway**: `8080`
* **Customer Service**: `8081`
* **Account Service**: `8082`
* **Transaction Service**: `8083`
* **Transaction Logs Service**: `8085`
* **React Frontend**: `5173`
* **MySQL Database**: `3306`
* **Apache Kafka**: `9092`
* **ZooKeeper**: `2181`

---

## 🛠️ Quick Start & Setup

### 1. Prerequisites
* **Java 17 or higher** (JDK 22 is supported)
* **Node.js** (v18 or higher)
* **Maven** (v3.8+)
* **Docker Desktop**
* **MySQL** (v8.0+)

### 2. Database Initialization
1. Ensure MySQL is running on `localhost:3306`.
2. Connect to your database server and execute the initialization script to import tables and schemas:
   ```sql
   CREATE DATABASE IF NOT EXISTS new_customer_db;
   USE new_customer_db;
   -- Import the individual dumps inside the db_banking/ directory
   ```

### 3. Messaging Setup (Kafka)
Spin up the Kafka cluster container using Docker Compose:
```bash
cd kafka-docker
docker-compose up -d
```

### 4. Running Backend Microservices
Run the services in this specific order (allowing a few seconds between runs):
```bash
# 1. Start Eureka Server
cd eureka_server-master
mvn spring-boot:run

# 2. Start Gateway
cd ../api_gateway-master
mvn spring-boot:run

# 3. Start Core Services
cd ../customer_service-master
mvn spring-boot:run

cd ../account_service-master
mvn spring-boot:run

cd ../transaction_service-master
mvn spring-boot:run

cd ../transaction_logs-master
mvn spring-boot:run
```

### 5. Running the Frontend
Install frontend dependencies and launch the dev environment:
```bash
cd ReactFistApp-master
npm install
npm run dev
```

---

## 📬 Postman API Collection & Endpoints

A Postman collection named `Banking.postman_collection.json` is located in the root directory. Import this file into Postman to test and interact with the APIs.

### Environment variables
Set the following dynamic bearer tokens in Postman as you register/login:
* `admin_token`
* `john`
* `pooja`
* `akhil`
* `anjali`
* `sneha`

### 🗺️ API Endpoint Routing Table

All endpoints are routed through the Gateway at `http://localhost:8080`.

#### 👤 Customer Management (Customer Service)
| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/public/register` | Public | Customer registration with nominee details |
| **POST** | `/api/auth/login` | Public | Admin login & authenticate token |
| **GET** | `/api/admin/customers` | Admin | Get list of all registered customers |
| **GET** | `/api/admin/customer/{id}` | Admin | Fetch details of a customer by UUID |
| **PUT** | `/api/admin/customers/{id}/kyc` | Admin | Approve or Reject KYC status |
| **PUT** | `/api/admin/{id}/block` | Admin | Suspend customer account (Reason: e.g. FRAUD) |
| **PUT** | `/api/admin/{id}/unblock` | Admin | Unblock suspended customer account |
| **DELETE** | `/api/admin/{id}` | Admin | Delete customer record |

#### 💳 Accounts & Cards (Account Service)
| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/account/login` | Public | Customer authentication (returns profile & JWT) |
| **GET** | `/api/account/dashboard` | Customer | Fetch self-dashboard profile, balance, active cards |
| **GET** | `/api/account/balance` | Customer | Check current account balance |
| **POST** | `/api/account/change-password` | Customer | Change account password |
| **POST** | `/api/account/loans/request` | Customer | Submit a new loan request (e.g. PERSONAL, HOME) |
| **GET** | `/api/account/loans` | Customer | View status of personal loan applications |
| **GET** | `/api/admin/loans/pending` | Admin | Get list of all pending loan applications |
| **POST** | `/api/admin/loans/{id}/approve` | Admin | Approve a loan application |
| **POST** | `/api/admin/loans/{id}/reject` | Admin | Reject a loan application |
| **POST** | `/api/account/credit-cards/apply` | Customer | Apply for a new Credit Card |
| **GET** | `/api/account/credit-cards/status` | Customer | Check credit card application status |
| **GET** | `/api/admin/credit-cards/pending`| Admin | Retrieve pending credit card applications |
| **POST** | `/api/admin/credit-cards/approve/{id}`| Admin | Approve credit card request |
| **POST** | `/api/admin/credit-cards/reject/{id}` | Admin | Reject credit card request |
| **GET** | `/api/account/cards/debit` | Customer | Get debit card details & status |
| **POST** | `/api/admin/cards/debit/{acctId}/block` | Admin | Disable debit card |

#### 💸 Transactions & Transfers (Transaction Service)
| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/customer/transaction/debit` | Customer | Deposit funds / withdraw debit txn |
| **POST** | `/api/customer/transaction/credit` | Customer | Credit funds into account |
| **POST** | `/api/customer/transaction/transfer`| Customer | Transfer money via UPI, NEFT, IMPS |
| **GET** | `/api/customer/transactions` | Customer | Get transaction history (with query pagination) |
| **POST** | `/api/beneficiaries` | Customer | Register a new transfer beneficiary |
| **GET** | `/api/beneficiaries` | Customer | List registered transfer beneficiaries |
| **GET** | `/api/admin/beneficiaries?pendingOnly=true`| Admin | Get all pending beneficiary approvals |
| **POST** | `/api/admin/beneficiaries/{id}/approve`| Admin | Approve beneficiary addition |
| **GET** | `/api/customer/limits` | Customer | Get transaction limits for account |
| **PUT** | `/api/customer/limits` | Customer | Update transaction limits |
| **GET** | `/api/transactions/analytics` | Customer | Get spending analytics (category-wise) by month |
| **POST** | `/api/transactions/scheduled` | Customer | Schedule recurring transaction (DAILY/WEEKLY etc.) |
| **GET** | `/api/transactions/scheduled` | Customer | List user's scheduled transactions |
| **GET** | `/api/customer/transactions/pdf`| Customer | Download PDF transaction statement |

#### 🔌 Internal Microservice Interfaces
These are internal APIs used for inter-service communication (Feign Client, etc.).
* `GET /api/internal/customers/account/{accountNumber}/email` — Fetch customer email mapping.
* `GET /api/internal/accounts/{accountNumber}/owner` — Get Account Owner customer ID.
* `GET /api/internal/accounts/{accountNumber}/balance` — Get balance internally for transfer validation.
