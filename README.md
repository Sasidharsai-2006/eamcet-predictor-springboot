# AP EAMCET College Predictor

A modern, high-performance, full-stack college predictor application for AP EAMCET candidates. It allows candidates to enter their rank, reserved category, gender, and preferences to predict eligible engineering college branches based on historical closing cutoff ranks.

---

## 🛠️ Technology Stack

### Backend
* **Language & Framework**: Java 21 & Spring Boot 3
* **Database Access**: Spring Data JPA & Hibernate ORM
* **Database**: MySQL Server
* **Build Tool**: Maven
* **Documentation**: Springdoc OpenAPI / Swagger UI
* **Validation**: Spring Boot Validation

### Frontend
* **Core & Build Tool**: React.js 18 + Vite + TypeScript
* **Styling**: Tailwind CSS v3 (Custom color palette, gradients, glassmorphism, responsive)
* **Icons & Charts**: Lucide React & Recharts
* **Routing & HTTP**: React Router DOM & Axios
* **State Management**: React Context API

---

## 💾 Database Configuration

The application connects to a MySQL database named `eamcetdb` containing the counselling cutoff data in table `apeamsetdata`.

Columns in `apeamsetdata`:
* `SNO` (Unique primary identifier)
* `INSTCODE` (College shortcode, e.g., ACEE)
* `NAME OF THE INSTITUTION` (Full college name)
* `TYPE` (College type: PVT, SF, UNIV, SS, PU)
* `INST_REG` (Institution region)
* `DIST` (District code, e.g., GTR, VSP)
* `PLACE` (Town/City location)
* `COED` (Coeducation status)
* `AFFL.` (Affiliated University, e.g., JNTUK, AU)
* `ESTD` (Establishment Year)
* `branch_code` (Engineering branch, e.g., CSE, ECE)
* `COLLFEE` (Annual Tuition Fee)
* Cutoff Ranks: `OC_BOYS`, `OC_GIRLS`, `SC_BOYS`, `SC_GIRLS`, `ST_BOYS`, `ST_GIRLS`, `BCA_BOYS`, `BCA_GIRLS`, `BCB_BOYS`, `BCB_GIRLS`, `BCC_BOYS`, `BCC_GIRLS`, `BCD_BOYS`, `BCD_GIRLS`, `BCE_BOYS`, `BCE_GIRLS`, `OC_EWS_BOYS`, `OC_EWS_GIRLS`

---

## 🚀 Running the Application

### 1. Prerequisites
Make sure you have the following installed:
* Java Development Kit (JDK 21 or higher)
* Node.js (v18 or higher) and npm
* MySQL Server (running on localhost:3306 with database `eamcetdb` and user `root` with password `sasidharsai`)

---

### 2. Run the Spring Boot Backend

1. Navigate to the backend directory:
   ```bash
   cd firstspringproject
   ```

2. Run the Maven Spring Boot plugin to launch the server:
   ```bash
   # On Windows (PowerShell)
   $env:JAVA_HOME="C:\Program Files\Java\jdk-23" # Set path to your JDK if needed
   .\mvnw.cmd spring-boot:run
   
   # On Linux/macOS
   ./mvnw spring-boot:run
   ```

3. The server will start on port `8081`. You can access the API documentation (Swagger UI) at:
   [http://localhost:8081/swagger-ui/index.html](http://localhost:8081/swagger-ui/index.html)

---

### 3. Run the React Frontend

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   [http://localhost:5173/](http://localhost:5173/)

---

## 📡 REST API Endpoints

The backend controller exposes the following REST interfaces under the `/api` prefix:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/api/predict` | Predicts eligible college branches based on Rank, Category, Gender, and options |
| **GET** | `/api/colleges` | Paginated search and directory browse (supports search, sort, and filter) |
| **GET** | `/api/colleges/{id}` | Fetches full profile details and all branch cutoffs for a single college |
| **GET** | `/api/districts` | Fetches a sorted list of unique districts for drop-downs |
| **GET** | `/api/branches` | Fetches a sorted list of unique branches for drop-downs |
| **GET** | `/api/stats` | Fetches counts and distribution mappings for the Analytics Dashboard |
| **POST** | `/api/admin/refresh` | Force-refreshes the in-memory cache from the MySQL database |

---

## 💡 Architecture & Key Features

### 1. In-Memory Streaming & Caching
Because the dataset is small (1,312 rows) and contains mixed string/number formats (due to spaces `" "` imported from the source CSV for empty cutoffs), the backend loads all records once on startup into an in-memory list cache. Predictions, dynamic searching, sorting, and pagination are executed instantly (<1ms) using **Java Streams**, completely bypassing database load and complex vendor-specific SQL casting functions.

### 2. Gender Cutoff Matching Logic
* **Boys / Male**: Evaluated against the corresponding `<CATEGORY>_BOYS` cutoff limit.
* **Girls / Female**: Eligible for both general/boys seats and girls-exclusive seats. Automatically evaluated as `rank <= BOYS_cutoff` OR `rank <= GIRLS_cutoff` to maximize matching opportunities.

### 3. Analytics Dashboard
Uses **Recharts** to draw area and bar distributions representing:
* District-wise college concentration.
* Specialization branch-wise seat/stream counts.

### 4. Saved Favorites & Comparisons
* Shortlisted options are stored in the browser's `localStorage` for persistent retrieval.
* Compare up to 3 colleges side-by-side inside a structured comparative table detailing fees, types, and locations.
