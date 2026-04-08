

# Project Title: Deploying Serverless Static Web Application on  AWS

## 1. Project Overview
This project is a fully functional, serverless web application that allows users to create and retrieve student records. It demonstrates modern cloud architecture by completely separating the frontend client from the backend API, utilizing a highly scalable and secure AWS serverless infrastructure. 

## 2. Technologies Used
* **Frontend:** HTML5, Tailwind CSS (via CDN), Vanilla JavaScript (ES6+ Fetch API)
* **Backend:** Node.js 18.x (using the modern `@aws-sdk/client-dynamodb` v3)
* **Data Format:** JSON
* **Version Control:** Git / GitHub (Recommended)

## 3. AWS Services & Their Purpose
This project relies on six core AWS services, configured with enterprise-grade security practices (Principle of Least Privilege and Origin Access Control).

1. **Amazon S3 (Simple Storage Service):**
   * **Purpose:** Acts as the web server for the frontend. It stores the static assets (`index.html` and `scripts.js`) in a bucket named `studentdata-mohan-bucket`.
2. **Amazon CloudFront:**
   * **Purpose:** A Content Delivery Network (CDN) that provides a secure HTTPS URL for the application. It acts as a protective shield in front of S3. Using Origin Access Control (OAC), it ensures that users can only access the frontend through CloudFront, preventing direct, unencrypted access to the S3 bucket.
3. **Amazon API Gateway:**
   * **Purpose:** Acts as the "front door" for the backend. It receives HTTP requests (GET/POST) from the browser, handles CORS (Cross-Origin Resource Sharing) preflight checks, and securely routes the requests to the correct Lambda functions.
4. **AWS Lambda:**
   * **Purpose:** Provides serverless backend computing. It runs the Node.js code only when triggered, meaning there are no servers to maintain or pay for when idle. 
   * **Functions:** * `insertStudentData`: Handles incoming POST requests and formats data for the database.
     * `getStudents`: Handles GET requests and retrieves all records from the database.
5. **Amazon DynamoDB:**
   * **Purpose:** A highly scalable NoSQL database. It contains the `student_data` table, which securely stores the student records (Student ID, Name, Class, Age) using key-value pairings.
6. **AWS IAM (Identity and Access Management):**
   * **Purpose:** The security backbone of the project. Custom JSON policies were written to grant the Lambda functions exact, limited permissions (`dynamodb:PutItem` and `dynamodb:Scan`) to interact with DynamoDB, preventing unauthorized data manipulation.

---

## 4. Application Data Flow

To understand how the pieces connect, here is the step-by-step journey of data through the application.

### Phase 1: Loading the Website
1. The user navigates to the **CloudFront URL** in their browser.
2. CloudFront securely fetches the `index.html` and `scripts.js` files from the **S3 Bucket**.
3. The frontend interface renders on the user's screen.

### Phase 2: Saving a Student (Write Operation)
1. **User Action:** The user fills out the HTML form and clicks "Save Student Data".
2. **Frontend:** The JavaScript `fetch()` API packages the form data into a JSON object and sends an HTTP `POST` request.
3. **API Gateway:** Receives the POST request, validates CORS, and triggers the `insertStudentData` Lambda function, passing the JSON payload to it.
4. **Backend (Lambda):** The Node.js code processes the event payload and constructs a DynamoDB `PutCommand`.
5. **Database (DynamoDB):** Authenticates the Lambda function's IAM role, accepts the `PutItem` command, and saves the new record into the `student_data` table.
6. **Response:** Lambda returns a `200 OK` status back through the API Gateway to the frontend, displaying a success message to the user.

### Phase 3: Viewing All Students (Read Operation)
1. **User Action:** The user clicks the "View all Students" button.
2. **Frontend:** JavaScript sends an HTTP `GET` request to the API Gateway.
3. **API Gateway:** Receives the GET request and triggers the `getStudents` Lambda function.
4. **Backend (Lambda):** The Node.js code executes a `ScanCommand` to read the database.
5. **Database (DynamoDB):** Authenticates the IAM role, scans the `student_data` table, and returns an array of all student records.
6. **Response:** Lambda formats the array into a JSON response and sends it back through API Gateway.
7. **Frontend:** JavaScript parses the JSON array, dynamically creates HTML table rows (`<tr>`), and injects the data into the DOM for the user to see. 

---
