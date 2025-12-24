Here is **everything fully written as a single `README.md` file**. You can copy-paste this directly into `README.md` 👇

````md
# City Resource Management API

A simple CRUD REST API for managing city resources built with **Express.js** and **TypeScript**.  
This project uses an **in-memory array** for data storage (no database persistence).

---

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/EbisaGirma21/city-resource-management.git
cd city-resource-management
```
````

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm run dev
```

The server will run on:
**[http://localhost:3000](http://localhost:3000)**

---

## API Endpoints

| Method | Endpoint          | Description     | Body Example                                                                |
| ------ | ----------------- | --------------- | --------------------------------------------------------------------------- |
| GET    | `/api/cities`     | Get all cities  | -                                                                           |
| GET    | `/api/cities/:id` | Get city by ID  | -                                                                           |
| POST   | `/api/cities`     | Create new city | `{ "name": "Addis Ababa", "country": "Ethiopia", "population": 110000000 }` |
| PUT    | `/api/cities/:id` | Update city     | `{ "name": "Addis Ababa", "population": 2200000 }`                          |
| DELETE | `/api/cities/:id` | Delete city     | -                                                                           |

---

## Example City Object

```json
{
  "id": 1,
  "name": "Addis Ababa",
  "country": "Ethiopia",
  "population": 110000000
}
```

---

## Project Notes

- Data is stored in an **in-memory array**, so all data will be lost when the server restarts.
- Built for learning, technical assessments, and interview demonstrations.
- No database or authentication included.

---

## Tech Stack

- Node.js
- Express.js
- TypeScript

```

If you want, I can also:
- Add **project folder structure**
- Add **TypeScript configuration**
- Improve it for **job submission / coding assessment**

Just say the word 👍
```
