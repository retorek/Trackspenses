# API Documentation

This document outlines the API endpoints for managing users and their associated expenses. Below is a list of endpoints, their required inputs, and their expected outputs.

---

## User Management

### 1. **POST http://localhost:8081/api/signup**

- **Description:**
  - Register a new user.

- **Input:**
  - **Body:**
    - `email`: The email of the new user.
    - `password`: The password of the new user.
    - `name`: The name of the new user.

- **Output:**
  - A JSON response with:
    - `message`: `"User already exists"`, `"User added successfully"`, or `"Error on adding user"`.
    - `user`: The newly created user object (if successful).

---

### 2. **POST http://localhost:8081/api/login**

- **Description:**
  - Authenticate a user and generate a token.

- **Input:**
  - **Body:**
    - `email`: The user’s email.
    - `password`: The user’s password.

- **Output:**
  - A JSON response with:
    - `message`: `"Login successful"`, `"User not registered"`, or `"Wrong Password"`.
    - `token`: A JWT token for authenticated requests.
    - `user`: An object containing the user's details (`id`, `name`, `email`, `balance`).

---

### 3. **GET http://localhost:8081/api/users/me**

- **Description:**
  - Return the authenticated user information.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.

- **Output:**
  - A JSON response with:
    - `message`: `"User not found."`, `"Information retrieved successfully"`, or `"Error on retrieving user information."`.
    - `user`: An object containing the user's details.

---

### 4. **PUT http://localhost:8081/api/users/me**

- **Description:**
  - Update the authenticated user information. User can update name, email, or password. He can update one of those informations or any combination between those informations.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.
  - **Body:**
    - `name`: The name to be updated to.
    - `oldEmail`: The old email to be replaced by.
    - `newEmail`: The new email to be updated to.
    - `oldPassword`: The old password to be replaced by.
    - `newPassword`: The new password to be updated to.

- **Output:**
  - A JSON response with:
    - `message`: `"User not found."`, `"Information retrieved successfully"`, or `"Error on retrieving user information."`.
    - `user`: An object containing the user's details.

---

### 5. **DELETE http://localhost:8081/api/user**

- **Description:**
  - Delete the authenticated user's account.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.

- **Output:**
  - A JSON response with:
    - `message`: `"User not found."`, `"User information updated"`, or `"Error on updating user information."`.
    - `user`: The updated user object (if successful).

---

### 6. **PUT http://localhost:8081/api/user/updateBalance**

- **Description:**
  - Update the authenticated user's balance.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.
  - **Body:**
    - `balance`: The new balance to be added to the user.

- **Output:**
  - A JSON response with:
    - `message`: `"Balance updated"`, `"User not found"`, or `"Error on updating balance"`.
    - `user`: The updated user object (if successful).

---

### 7. **POST http://localhost:8081/api/user/request**

- **Description:**
  - Post a resquest to the admin of issues.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.
  - **Body:**
    - `title`: A title for the request.
    - `description`: A description for the request.
  - **Form-data: (Optional)**:
    - `file`: A file to upload with the complaint (optional). Supported file types include: Images(JPEG, PNG), PDFs

- **Output:**
  - A JSON response with:
    - `message`: `"Missing informations."`, `"Request sent successfully."`, or `"Error on sending request."`.
    - `request`: The request object sent (if successful).

---

### 8. **GET http://localhost:8081/api/user/request**

- **Description:**
  - Get the user sent requests.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.

- **Output:**
  - A JSON response with:
    - `message`: `"Requests retrieved successfully."`, `"No requests found."`, or `"Error on retrieving requests."`.
    - `requests`: An array of requests sent (if successful).

---

## Expense Management

### 9. **GET http://localhost:8081/api/expenses**

- **Description:**
  - Retrieve expenses for the authenticated user. The query can be filtered by date.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.
  - **Query Parameters:**
    - `from`: (Optional) The start date for filtering expenses.
    - `to`: (Optional) The end date for filtering expenses.

- **Output:**
  - A JSON response with:
    - `message`: `"Expenses retrieved"`, `"No registered expenses"`, or `"Error extracting expenses"`.
    - `expenses`: An array of expense objects (if found).

---

### 10. **POST http://localhost:8081/api/expenses**

- **Description:**
  - Add a new expense for the authenticated user.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.
  - **Body:**
    - Expense object containing fields like `amount`, `category`, `description`, and `date` (if not added the date of today will be put).

- **Output:**
  - A JSON response with:
    - `message`: `"Expense added successfully"` or `"Error adding the expense"`.
    - `expense`: The added expense object (if successful).

---

### 11. **DELETE http://localhost:8081/api/expenses**

- **Description:**
  - Delete an expense for the authenticated user.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.
  - **Body:**
    - `id`: The ID of the expense to delete.

- **Output:**
  - A JSON response with:
    - `message`: 
        -`"Expense deleted successfully"`, `"Expense not found"`, or `"Error deleting expense"`.
    - `expense`: The deleted expense object (if successful).
--- 

### 12. **GET http://localhost:8081/api/expenses/reports**

- **Description:**
  - Get monthly reports .

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.

- **Output:**
  - A JSON response with:
    - `message`: 
        -`"No monthly reports found."`, `"Monthly reports retrieved successfully."`, or `"Got error on retrieving monthly reports."`.
    - `reports`: An array of monthly reports (if successful).
--- 

### 13. **GET http://localhost:8081/api/expenses/analytics**

- **Description:**
  - Returns 
    - Insights and suggestions based on the actual month spending alone (in case of the absence of last month spending), 
    - Insights and suggestions based on the actual month spending and referencing the previous month (in case of the availability of both actual and previous month spendings) .
    - Insights and suggestions based on the previous month spending alone(in case of the absence of the actual month spendings)

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication.

- **Output:**
  - A JSON response with:
    - `message`: 
        -`"There's no previous monthly report to reference on the behavioral spending."`,
        -`"Analytics and suggestions based on previous month spending, no spending report found for this month."`
        -`"Analytics and suggestions based on this month spending, no spending for the previous month."`.
        -`"Analytics and suggestions based on month-to-month spending."`
        -`"Got error on retrieving suggestions."`
    - `insights`: An array of insights on the spending (if successful).
    - `suggestions`: A text meassge offering suggestions based on the insights (if successful).
--- 

## Admin Management

### 14. **GET http://localhost:8081/api/admin/users**

- **Description:**
  - Retrieve all registered users.

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication and admin authorization.

- **Output:**
  - A JSON response with:
    - `users`: An array of user objects.
---

### 15. **GET http://localhost:8081/api/admin/users/:id**

- **Description:**
  - Retrieve details of a specific user by their ID.

- **Input:**
  - **Params:**
    - `id`: The ID of the user to retrieve.
   - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication and admin authorization.

- **Output:**
  - A JSON response with:
    - `message`: `"User found"`, `"User not found"`, or `"Error on finding the user"`.
    - `user`: The retrieved user object (if found).
---

### 16. **PUT http://localhost:8081/api/admin/users/add/:id**

- **Description:**
  - Change the role of a regular user to admin role.

- **Input:**
  - **Params:**
    - `id`: The ID of the user to change role.
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication and admin authorization.

- **Output:**
  - A JSON response with:
    - `message`: `"This user is already have admin privelage."`, `"Admin added succesfully"`, `"User not found"`, or `"Error on adding admin"`.
    - `user`: The retrieved user object (if added to admin).
---

### 17. **PUT http://localhost:8081/api/admin/users/remove/:id**

- **Description:**
  - Change the role of a admin to user role.

- **Input:**
  - **Params:**
    - `id`: The ID of the user to change role.
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication and admin authorization.

- **Output:**
  - A JSON response with:
    - `message`: `"User is not an admin"`, `"User role updateed"`, `"User not found"`, or `"Error on removing admin"`.
    - `user`: The retrieved user object (if added to admin).
---
### 18. **GET http://localhost:8081/api/admin/requests**

- **Description:**
  - Retrieve all requests sent by users (complaints, bugs, errors ...).

- **Input:**
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication and admin authorization.

- **Output:**
  - A JSON response with:
    - `message`: `"No requests found."`, `"Requests retrieved successfully."`, or `"Error on retrieving requests"`.
    - `requests`: The retrieved requests array of objects (if requests found).
---


### 19. **PUT http://localhost:8081/api/admin/users/:id**

- **Description:**
  - Respond to a request.

- **Input:**
  - **Params:**
    - `id`: The ID of the request to respond to it.
  - **Headers:**
    - `Authorization`: A Bearer token in the format `Bearer <token>` for user authentication and admin authorization.

- **Output:**
  - A JSON response with:
    - `message`: `"Request not found."`, `"Responded to request successfully."`, `"User not found"`, or `"Error on responding to request."`.
    - `user`: The responded request object (if found).
---
