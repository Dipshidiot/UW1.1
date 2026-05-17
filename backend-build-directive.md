UTILITIESWATCH BACKEND BUILD DIRECTIVE (FOUNDATION LAYER)
This directive tells GitHub Copilot exactly how to generate the backend code.
Do NOT modify the structure unless adding new modules.

1. Create the backend folder structure
Generate the following folders under /backend:

Code
backend
├── src
│   ├── config
│   ├── routes
│   ├── controllers
│   ├── services
│   ├── models
│   ├── engines
│   ├── analytics
│   ├── middleware
│   ├── utils
│   └── index.ts
├── package.json
└── tsconfig.json
2. Generate package.json
Create a Node + TypeScript backend with:

express

cors

dotenv

pg

zod

ts-node-dev

Scripts must include:

Code
dev → ts-node-dev --respawn --transpile-only src/index.ts
build → tsc
start → node dist/index.js
3. Generate tsconfig.json
Use:

"target": "ES2020"

"module": "commonjs"

"rootDir": "src"

"outDir": "dist"

strict mode enabled

4. Generate backend entry point
Create src/index.ts with:

express server

CORS

JSON parsing

dotenv

engine initialization

analytics initialization

route registration

port = 5000

5. Generate route loader
Create src/routes/index.ts that:

imports all route modules

registers them with Express

mounts them under /health, /buyer, etc.

6. Generate a health route
Create src/routes/modules/health.routes.ts with:

GET / returning { status: "ok", service: "UtilitiesWatch Backend" }

7. DO NOT generate engines yet
Engines will be generated in the next directive (Chunk‑2 implementation).

8. DO NOT generate analytics yet
Analytics will be generated in the Chunk‑5 directive.

9. DO NOT generate buyer logic yet
Buyer logic will be generated after the engines and analytics layer.

10. After generating all files
Copilot must:

ensure imports resolve

ensure folder structure matches

ensure backend runs with npm run dev

ensure health route responds at /health