https://github.com/ngoziva/rest-api-project.git

# Simple REST API (Node.js + Express + Firebase Realtime DB)

## What
A tiny REST API that stores users, expenses, and income in Firebase Realtime Database.

## Setup (step by step)
1. Install Node.js (LTS).
2. Clone this repo.
3. Copy `.env.example` to `.env` and set:
   - FIREBASE_DB_URL (your real Realtime Database URL)
   - PORT (optional)
4. Download your Firebase service account JSON:
   - Firebase console -> Project settings -> Service accounts -> Generate private key.
   - Save it to `config/serviceAccountKey.json`.
5. Install packages:
   ```bash
   npm install


# Simple REST API - Finance Tracker

This is a **simple REST API** built with **Node.js** and **Express** to manage financial data, including **users, income, and expenses**. This project allows you to **POST, GET, UPDATE, and DELETE** data for personal finance tracking.

---

## Project Structure
simple-rest-api/
├─ index.js # Main server file
├─ package.json # Node.js dependencies
├─ users.json # Sample user data
├─ income-all.json # Sample income data
├─ expenses-all.json # Sample expenses data
├─ README.md # Project documentation


---

## Requirements

- Node.js (v14+ recommended)
- npm (comes with Node.js)
- PowerShell or terminal for running scripts
- Optional: Postman or any REST client for testing API endpoints

---

## Setup

1. **Clone the repository**:

```bash
git clone <your-repo-url>
cd simple-rest-api

npm install express body-parser cors

npm install express body-parser cors

node index.js

By default, the server will run on http://localhost:3000

API Endpoints
| Method | Endpoint    | Description       |
| ------ | ----------- | ----------------- |
| GET    | /users      | Get all users     |
| GET    | /users/\:id | Get user by ID    |
| POST   | /users      | Add a new user    |
| PUT    | /users/\:id | Update user by ID |
| DELETE | /users/\:id | Delete user by ID |

{
  "id": 1,
  "name": "Alice",
  "email": "alice@example.com"
}
| Method | Endpoint     | Description            |
| ------ | ------------ | ---------------------- |
| GET    | /income      | Get all income entries |
| GET    | /income/\:id | Get income entry by ID |
| POST   | /income      | Add new income         |
| PUT    | /income/\:id | Update income entry    |
| DELETE | /income/\:id | Delete income entry    |


{
  "userId": 1,
  "source": "Salary",
  "amount": 5000,
  "date": "2025-08-30"
}

| Method | Endpoint       | Description          |
| ------ | -------------- | -------------------- |
| GET    | /expenses      | Get all expenses     |
| GET    | /expenses/\:id | Get expense by ID    |
| POST   | /expenses      | Add a new expense    |
| PUT    | /expenses/\:id | Update expense by ID |
| DELETE | /expenses/\:id | Delete expense by ID |

{
  "userId": 1,
  "category": "Savings",
  "item": "RRSP",
  "amount": 1000
}

# Path to your JSON file
$expensesFile = "C:\Users\Me\Desktop\WIT\WITech\Rest API\simple-rest-api\expenses-all.json"

# Read JSON file into array of objects
$expenseEntries = Get-Content -Raw $expensesFile | ConvertFrom-Json

foreach ($entry in $expenseEntries) {
    $jsonBody = $entry | ConvertTo-Json -Depth 10
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:3000/expenses" `
                                      -Method POST `
                                      -Body $jsonBody `
                                      -ContentType "application/json"
        Write-Host "Posted:" $entry.category "/" $entry.item "→ Response:" $response.success
    }
    catch {
        Write-Host "Failed to post:" $entry.category "/" $entry.item
        $errorBody = $_.Exception.Response.GetResponseStream() | 
                     %{ (New-Object System.IO.StreamReader($_)).ReadToEnd() }
        Write-Host "API Response:" $errorBody
    }
}

Notes

Make sure the JSON structure matches the expected schema for each endpoint.

All endpoints accept JSON in the request body.

Responses include a success field (true or false) and an optional error message.

You can modify index.js to add additional validation or endpoints.







---


README information -

- Project overview  
- Setup instructions  
- API endpoints for **users, income, expenses**  
- JSON examples  
- PowerShell script usage  
- Notes for users  

---

 


