<div align="center">

# Assignment 1: Server-Side Programming Fundamentals with Node.js
### WEB Technologies 2 (Back End)

**Name:** Sergeyev Zhansir  
**Group:** SE-2512

</div>

---

## Objective

The objective of this assignment is to learn the fundamentals of server-side web development using **Node.js** and the **Express** framework. The goal is to build a BMI (Body Mass Index) Calculator web service capable of handling HTTP GET and POST requests, parsing form submissions via middleware, validating user inputs on the server side, and returning a dynamically styled result page.

---

## Description of Each Step

### Step 1: Downloading and Installing Visual Studio Code

![Step 1: VS Code Setup](screenshots/step1.png)

### Step 2: Downloading and Installing Node.js

![Step 2: Node.js Installation](screenshots/step2.png)

### Step 3: Creating a GitHub Repository and Initializing the Project

![Step 3: GitHub Repository and Terminal Commands](screenshots/step3.png)

* `node -v` — verifies that Node.js is properly installed on the machine and displays its current version.
* `npm -v` — checks that Node Package Manager (`npm`) is installed and ready to install packages.
* `npm init -y` — initializes a new Node.js project and generates a default `package.json` file to store project metadata and dependencies.
* `npm install express` — downloads and installs the **Express** framework into `node_modules` and records it in `package.json`, allowing me to easily set up routing and HTTP request handling.

### Step 4: Creating Frontend Files

![Step 4: Project Files Structure](screenshots/step4.png)

### Step 5: Running the Server in the Terminal and Testing

![Step 5: Running Server and Browser Output](screenshots/step5.1.png)
![Step 5.2: Browser Output](screenshots/step5.2.png)

Finally, I launched the server from the terminal using the command `node server.js` and opened `http://localhost:3000` in the browser.

---

## Summary

Through completing this assignment, I gained practical experience in building a full client-server web application with Node.js and Express. I learned how the browser communicates with a server through GET and POST requests, how middleware processes incoming form data, and why server-side validation is essential for reliability.