# Project Structure

The project is built on a modular principle, organizing code into logical directories corresponding to their functional responsibilities:

```
.env
combined.log
config.js
error.log
package-lock.json
package.json
server.js
src/
    api/
        controllers/
            - bypassController.js: Handles API requests related to bypassing protections.
            - mintingController.js: Handles API requests related to minting.
            - walletController.js: Handles API requests related to wallets.
        routes/
            - bypassRoutes.js: Defines API routes for bypassing protections.
            - mintingRoutes.js: Defines API routes for minting.
            - walletRoutes.js: Defines API routes for wallets.
    app.js: Main Express application setup, middleware, and route connection.
    config.js: Centralized application configuration.
    managers/
        - connectionManager.js: Manages connections to blockchain networks.
        - notificationManager.js: Sends notifications (e-mail, Telegram, push).
        - positionManager.js: Manages user positions/assets.
        - walletManager.js: Manages wallets (creation, balance, transactions).
    security/
        - encryption.js: Tools for data encryption.
        - hashing.js: Tools for data hashing.
    services/
        blockchain/
            - bitcoinService.js: Interacts with the Bitcoin blockchain.
            - ethereumService.js: Interacts with the Ethereum blockchain.
            - solanaService.js: Interacts with the Solana blockchain.
        bypass/
            - browserEmulator.js: Browser emulation for bypassing protections.
            - captchaSolver.js: Integration with captcha solving services.
            - cloudflareBypass.js: Cloudflare bypass logic.
        minting/
            - idl.json: Smart contract interface description.
            - mintingManager.js: Manages the minting process.
            - mintingService.js: Core logic for minting contract interactions.
    utils/
        - apiClient.js: Utility for making external API requests.
        - errorHandler.js: Centralized error handling.
        - helpers.js: General-purpose helper functions.
        - logger.js: Configuration and logging of events and errors.
```

## File Descriptions

-   `.env`: Environment variables for storing sensitive information and settings.
-   `combined.log`: Log file with the full application journal.
-   `config.js`: Global configuration (port, environment, RPC-URL, etc.).
-   `error.log`: Log file for errors only.
-   `package-lock.json`: Fixes dependencies (exact versions).
-   `package.json`: Project description and list of dependencies.
-   `server.js`: Entry point for the Node.js application.
-   `src/app.js`: Express application setup, middleware (security, JSON parsing), routes, and health check.
-   `src/api/controllers/`: Business logic for handling API requests. Each controller is responsible for its area: bypass, minting, wallets.
-   `src/api/routes/`: Defines REST API endpoints and their connection to controllers.
-   `src/managers/`: Modules for managing key aspects: connections, notifications, positions, wallets.
-   `src/security/`: Security functions: encryption and hashing.
-   `src/services/blockchain/`: Interfaces for interacting with blockchains (Bitcoin, Ethereum, Solana).
-   `src/services/bypass/`: Services for bypassing protections: captcha, Cloudflare, and browser emulation.
-   `src/services/minting/`: Services and logic for minting operations, interaction with contracts.
-   `src/utils/`: Auxiliary modules: logging, error handling, utilities, HTTP client.

## ⚙️ How the Application Works

The application is built on Node.js using Express.js. The architecture is modular and easily scalable.

-   **Configuration**: `config.js` loads environment variables and provides global settings.
-   **Initialization**: `src/app.js` sets up the Express application: security (helmet, cors), request parsing, logging.
-   **Routing**: Files from `src/api/routes/` direct incoming HTTP requests to the corresponding controllers.
-   **Business Logic**: Controllers use managers (`src/managers/`) and services (`src/services/`) to perform complex operations.
-   **Utilities**: Modules in `src/utils/` provide general auxiliary behavior (logging, error handling, etc.).
-   **Error Handling**: `errorHandler.js` ensures consistent error handling and responses.
-   **Logging**: `logger.js` provides structured logging of events and errors.

## 🚀 How to Run the Application

To run the application, follow these steps:

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Configure environment variables:**
    Create a `.env` file in the project's root directory and add the necessary variables, for example:
    ```
    PORT=3000
    NODE_ENV=development
    # Add other necessary variables, such as API keys, database URLs, etc.
    ```

3.  **Start the application:**
    ```bash
    npm start
    ```

The application will be available at `http://localhost:PORT`, where `PORT` is the port specified in your `.env` file (default is 3000).
