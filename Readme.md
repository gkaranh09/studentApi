Perfect 👌 thanks for sharing your router + controller code. Now I can update the **README.md** to properly document your actual routes and their usage. Here’s a clean and simple version:

---

````markdown
# 🎓 Student API

A simple Node.js + Express REST API connected to MongoDB Atlas for managing student records.

---

## 🚀 Features

- Express server with REST endpoints
- MongoDB Atlas connection via Mongoose
- Dockerized for easy deployment
- Search students by multiple filters

---

## 📦 Installation (Local)

```bash
# Install dependencies
npm install

# Start the server
npm start
```
````

Server will run on [http://localhost:8000](http://localhost:8000).

---

## 🐳 Run with Docker

### Build the image

```bash
docker build -t student-api .
```

### Run the container

```bash
docker run -d --name student-api --env-file .env -p 3000:8000 student-api
```

Now the API is available at [http://localhost:3000](http://localhost:3000).

---

## 🔑 Environment Variables

Create a `.env` file in the project root:

```
MONGODB_URI=your-mongodb-atlas-connection-string
PORT=8000
```

---

## 📚 API Routes

### Base URL

```
http://localhost:3000/Comp
```

### Routes

#### 1. Get All Students

```
GET /Comp/
```

Returns a list of all students.

---

#### 2. Add Student

```
POST /Comp/addData
```

**Body (JSON):**

```json
{
  "fullName": "John Doe",
  "rollNo": "101",
  "division": "A",
  "year": 2,
  "email": "john@example.com"
}
```

---

#### 3. Search Students

```
GET /Comp/searchStudents
```

**Query params (any combination):**

- `name` → partial match on fullName (case-insensitive)
- `rollNo` → exact match
- `division` → exact match
- `year` → exact number
- `email` → partial match

**Example:**

```
GET /Comp/searchStudents?name=john&division=A
```

---

#### 4. API Created By

```
GET /Comp/ApiCreatedBy
```

Fetches a hardcoded student (year=3, division="A", rollNo=54) and shows API author info.

---
