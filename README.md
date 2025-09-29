
## Setup and Running Locally

This project has no build step and does not use `npm` or `yarn`.

1.  **Clone the repository:**
    ```bash
    git clone [your-repository-url]
    cd [repository-folder]
    ```

2.  **Configure API Key (Crucial Step):**
    The "Nubra Brain" AI feature requires a Google Gemini API key. The code references `process.env.API_KEY`, which will not work in this client-side-only setup. You must manually replace this with your key for local testing.

    **⚠️ WARNING:** Do NOT commit your API key directly into the code. This method is for **local testing only**.

    *Open `services/geminiService.ts` and temporarily modify it:*

    ```typescript
    // In services/geminiService.ts

    // --- FIND AND REPLACE THIS SECTION ---
    if (!process.env.API_KEY) {
      console.warn("API_KEY environment variable not set. AI features will be disabled.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
    // --- END OF SECTION TO REPLACE ---


    // +++ ADD THIS SECTION FOR LOCAL TESTING +++
    const MY_API_KEY = "YOUR_GEMINI_API_KEY_HERE"; // <--- PASTE YOUR KEY HERE
    const ai = new GoogleGenAI({ apiKey: MY_API_KEY });
    // +++ END OF SECTION TO ADD +++
    ```

3.  **Serve the project:**
    You need a simple local server to serve the `index.html` file. If you have Node.js installed, you can use the `serve` package.

    ```bash
    # Run this command in your project's root directory
    npx serve
    ```

4.  **Open in your browser:**
    The server will provide a local URL (e.g., `http://localhost:3000`). Open this URL in your web browser to view the application.

## Deployment

This application is a static site and can be easily deployed to any static hosting provider like **Vercel**, **Netlify**, or **GitHub Pages**.

### 🚨 SECURITY WARNING 🚨

As-is, deploying this application will **expose your Gemini API key to the public**. Anyone can find it in your site's JavaScript files.

For a real-world, secure deployment of the AI feature, you **MUST** implement a backend server to act as a proxy. The backend would securely store the API key and make requests to the Gemini API on behalf of the client, preventing the key from ever being exposed in the browser.

**If you do not wish to set up a backend, you must remove the AI feature (`NubraBrain.tsx` and `geminiService.ts`) before deploying.**

## Author & Credits

This project was developed by:

-   **Name:** Aryan Singh
-   **Registration No:** 22BCE3381
-   **Email:** reachforaryan@gmail.com
-   **Institute:** Vellore Institute of Technology, Vellore
