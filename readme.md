# first installation

1. install requirements 
- caddy
- nss (certutil)
- nvm
- pnpm
- orbstack (or docker desktop)
- [biome vscode/cursor extension](https://marketplace.cursorapi.com/items/?itemName=biomejs.biome)

2. run `sudo caddy run`, enter your password & accept any certificate trust. once you've done that, you can stop the server (ctrl + c should quit it)

# general setup

there are a few services that have different setup scripts. this will describe them:

- postgres database. in local development, you can use the docker-compose in packages/database
    - the command to get this up and running is `cd packages/database && pnpm up` (this is run automatically by the `dev` script)
    - if you need to reset the database, you can run `cd packages/database && pnpm reset` (this wipes the database and starts it fresh)
    - this database has 3 schemas: public, auth, and bkrd
        - public is managed by packages/orm
        - auth is managed by packages/auth
        - bkrd is managed by packages/bkrd
    - the schemas are created by migrations in the `packages/database` package.
- caddy server. this is used to serve the controlplane and theater apps with ssl, without ports (meaning you can directly access them at https://dev.olive.work and https://api.dev.olive.work). this is to have as close to a production environment as possible for local development
    - cookies can be a pain to work with when they differ between domains/ssl environments. this is to avoid that.
- env (dotenvx & t3-oss/env-core)
    - dotenvx is used to encrypt the environment variables (notice .env.keys + .env.dev/.env.staging/.env.prod in root)
    - t3-oss/env-core is used to type and validate the environment variables before they are used in the code.
    - $cenv is for client side environment variables (uses import.meta.env) and needs to be prefixed with `PUBLIC_`
    - $senv is for server side environment variables (uses process.env)
    - there is loader function that loads the environment variables from the .env files and the .env.keys file. it also validates the environment variables. this is done automatically for server side variables, but not for client side variables (see `vite.config.ts` & `server.ts` for example)
    - to encrypt/decrypt the environment variables, you can run `pnpm encrypt`/`pnpm decrypt` in root (this will encrypt/decrypt the .env.dev file)
- auth (better-auth)
    - better auth handles users, organizations, sessions, etc. 
    - the `auth.ts` file is where the configuration for better auth is set up. there is a client that interacts with the api
    - our current setup for this is to have the main backend (apps/controlplane) serve the auth api from /api/auth and then the frontend (apps/theater) uses that api with the hooks in the `client.ts` file.
    - there is a cli to manage migrations for better auth. this is because all the auth data lives in the `auth` schema (its an interactive cli that will prompt you for the changes you want to make)
        - `cd packages/auth && pnpm migration:create` will create a new migration file based on any changes in `auth.ts` and the state of the database
        - `cd packages/auth && pnpm migration:up` will run all pending migrationn
- contracts (orpc)
    - need to have strict typing for the api. this is where the contracts are defined. super easy integration into apps/controlplane (server) and apps/theater (client: react query)
- mailer (unemail + react email + resend)
    - unemail is a library that handles the email sending. it lets you switch providers very easily and has a unified interface for sending emails.
    - react email is a library that handles the email templates. you can define components in react and use them to render the email. support tailwind and typescript out of the box.
    - resend is the email provider we use to actually send the emails.
    - this package exposes apis that can be used to send emails from the other services.
- orm (mikro-orm)
    - uses the public schema for all entities.
    - is the main way to interact with customer data within the app
    - built in migration cli
        - to create a new migration, run `cd packages/orm && pnpm migration:create` (this will infer from all the entity classes defined in `mikro-orm.config.ts`/`entities/index.ts` + the state of the database (snapshot file or database itself) to create the migration file)
        - to run a migration, run `cd packages/orm && pnpm migration:up` (this will run all pending migrations) (this runs any pending migrations against the database. the database has a table that tracks which migrations have been run so it can skip them if they've already been run)
        - it's advised not to edit the migration files directly. mikro-orm will auto generate the migration files based on the entity changes. if you made a mistake on a pending migration, just edit the entity class and create a new migration.
        - if you need to reset the database, you can run `cd packages/orm && pnpm migration:fresh` (this will drop all tables and run all migrations)
- bkrd (graphile-worker)
    - bkrd is a job runner that is used to run background jobs.
    - it's data lives on the `bkrd` schema. the migrations are managed by graphile-worker, but orchestrated with `packages/bkrd`'s `migration:up` script.

all the migrations will be ran in order if you do `pnpm migration:up` in root.