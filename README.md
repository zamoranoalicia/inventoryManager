# inventoryManager

A Vue 3 application for managing inventory products with full CRUD operations.

## Technologies Used

- Vue 3 (Composition API)
- Vite
- PrimeVue (UI components)
- Pinia (state management)
- TanStack Vue Query (data fetching and caching)
- Axios (HTTP client)
- Zod (schema validation)
- TypeScript
- Tailwind CSS

## Installation

```sh
npm install
```

## Running the Application

```sh
npm run dev
```

The application will be available at `http://localhost:5173`.

Ensure the backend API is running on `http://localhost:8080` with CORS enabled for the frontend origin.

## Deploy to Hetzner

Pushes to `main` run `.github/workflows/deploy.yml`. The workflow installs locked
dependencies, runs Vitest, builds the Vue frontend and uploads only the static
files. Nginx serves `/var/www/farmactivabo/releases/current`. The workflow switches
this symlink atomically and restores the previous target if the live HTML,
JavaScript or CSS differs from the build.

### One-time setup for the existing server

1. From the repository root on the Mac with the `hetzner` SSH alias, run
   `bash scripts/setup-hetzner.sh`. Enter the admin sudo password in the terminal.
   This creates a dedicated SSH key and a non-sudo deployment account. It backs
   up the frontend Nginx configuration and keeps the existing release live.
2. Run `pbcopy < ~/.ssh/inventory_actions`. Create the repository Actions secret
   [INVENTORY_DEPLOY_KEY](https://github.com/zamoranoalicia/inventoryManager/settings/secrets/actions/new)
   using the copied private key. Clear the clipboard with `pbcopy < /dev/null`.
   Keep the key out of Git. Create a second Actions secret
   named `INVENTORY_KNOWN_HOST`. Copy the verified Ed25519 entry from your local
   SSH trust store with the following commands. The value must be one line in
   the form `hostname ssh-ed25519 public-key`. If no entry is found, verify the
   host key through the Hetzner console before proceeding.

   ```bash
   host=$(ssh -G hetzner 2>/dev/null | awk '$1=="hostname"{print $2}')
   ssh-keygen -F "$host" | awk -v host="$host" '$2=="ssh-ed25519"{print host,$2,$3; exit}' | pbcopy
   ```

3. Push the workflow, scripts, production configuration and application changes
   to `main`. Check the [Actions run](https://github.com/zamoranoalicia/inventoryManager/actions)
   and open [inventory](https://farmactivabo.com/inventory). To redeploy the
   current main branch, select **Run workflow** on the deployment workflow.

Use the Actions workflow for subsequent releases. The original manual publishing
script targets a fixed web root and should no longer be used after setup.
