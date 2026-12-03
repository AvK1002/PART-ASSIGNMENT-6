# Part Assignment 6 – API Testing, CI/CD & AI-Assisted Automation

## Assignment Overview

This assignment covers Playwright API testing, Git and GitHub, CI/CD, API fundamentals, authentication, network interception, and AI-assisted automation.

## Q1 – Practical API Automation

The practical POST `/booking` API automation task is implemented separately in **`bookingapi.spec.js`**. It uses Faker to generate dynamic names and a random price, Luxon to generate booking dates, and Playwright's request fixture to send the POST request and validate the response.

### Run the API test

Install the project dependencies if they are not already installed:

```bash
npm install
```

Run the test:

```bash
npx playwright test bookingapi.spec.js
```

The test validates the response status and checks that the returned booking details match the submitted request data.

---

# Part B – Short Answer Questions

## Q2. What is the purpose of a Version Control System (VCS)?

A Version Control System tracks changes made to files over time. It helps developers maintain version history, collaborate, and restore earlier versions when needed.

## Q3. Which Git command is used to save staged changes into the local repository?

```bash
git commit -m "Your commit message"
```

## Q4. What is the purpose of a remote repository in GitHub?

A remote repository stores the project online. It allows developers to share code, collaborate with others, and access the project from different systems.

## Q5. Which Git command is used to upload local commits to a remote repository?

```bash
git push
```

## Q6. What is Jenkins used for in automation testing?

Jenkins is an automation server used to run build and test jobs automatically. It can execute automated tests whenever code changes are made or when a pipeline is triggered.

## Q7. What is the purpose of a webhook in a CI/CD pipeline?

A webhook sends an automatic notification when an event occurs, such as a code push to GitHub. It can trigger a Jenkins job or CI/CD pipeline.

## Q8. Differentiate between Git and GitHub.

- **Git:** A distributed version control system used to track changes in source code.
- **GitHub:** An online platform that hosts Git repositories and supports collaboration.

## Q9. Explain the purpose of `git push` and `git pull`.

- **`git push`:** Uploads local commits to a remote repository.
- **`git pull`:** Downloads changes from a remote repository and integrates them into the current local branch.

## Q10. What is a GET request?

A GET request is an HTTP method used to retrieve data from a server without creating or modifying the requested resource.

## Q11. What is a POST request?

A POST request is an HTTP method used to send data to a server, commonly to create a new resource.

## Q12. What is the purpose of a Bearer Token in API authentication?

A Bearer Token is an access token sent with an API request, usually in the `Authorization` header. It is used to authenticate access to protected resources.

## Q13. What is the purpose of `page.route()` in Playwright?

`page.route()` intercepts network requests made by a page. It can be used to modify, block, or mock requests and responses during testing.

## Q14. What is Prompt Engineering?

Prompt Engineering is the process of creating clear and specific instructions for an AI tool to get relevant and useful responses.

## Q15. Why should AI-generated test code be reviewed before using it in automation?

AI-generated code may contain errors, incorrect locators, or incomplete test validations. Reviewing it helps ensure that the code is correct, reliable, and suitable for the application.

## Q16. What is the purpose of GitHub Copilot in software development or test automation?

GitHub Copilot is an AI coding assistant that suggests and generates code. It can help developers write code, create test scripts, and understand programming concepts more efficiently.

## Q17. What is MCP (Model Context Protocol), and how does it help AI tools interact with external tools or systems?

MCP (Model Context Protocol) is a standard protocol that allows AI applications to connect with external tools, data sources, and systems. It helps AI tools access information and use supported external capabilities.

---

## Additional GitHub Actions Notes

The assignment's evaluation rubric also refers to GitHub Actions workflow files:

- **Workflow folder:** `.github/workflows/` is the folder where GitHub Actions workflow files are stored.
- **Workflow file:** A YAML file inside this folder defines the automated workflow, including the events that trigger it and the jobs and steps to execute.

## Additional HTTP Status Code Note

HTTP **201 Created** indicates that a request was successful and a new resource was created. This is commonly returned after a successful POST request that creates a resource.
