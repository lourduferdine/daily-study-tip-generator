# Daily Study Tip Generator

## 1. Project Introduction

The Daily Study Tip Generator is a serverless application developed using Cloudflare Workers.

It generates a random study tip whenever a user accesses the application through a web browser.

The project helps students receive simple and useful study suggestions.

## 2. Technologies Used

- Cloudflare Workers
- JavaScript
- JSON
- HTTP Request and Response
- GitHub

## 3. How the Serverless Function Works

1. The user opens the Cloudflare Worker URL.
2. The HTTP request triggers the serverless function.
3. The function selects a random study tip from a predefined list.
4. It generates a JSON response.
5. The browser displays the study tip.

## 4. Environment Variable Configuration

Environment Variable Name: `APP_NAME`

Value: `Daily Study Tip Generator`

The application name is stored as an environment variable instead of being directly written into the code.

## 5. Sample JSON Response

```json
{
  "app": "Daily Study Tip Generator",
  "message": "Your daily study tip",
  "tip": "Practice coding every day."
}
```

## 6. Deployed Cloudflare URL
https://daily-study-tip.lourduferdine.workers.dev/

## 7. Project Files

- `worker.js` – Contains the serverless function code.
- `README.md` – Contains project documentation.
- `screenshot.png` – Shows the successful JSON output.

## 8. Conclusion

This project demonstrates how to create and deploy a serverless function using Cloudflare Workers. It also demonstrates HTTP triggers, environment variables, and JSON responses.
