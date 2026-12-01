# Canonical user review and release protocol — workspace policy v2.2
CHANGES_REMAIN_UNCOMMITTED_UNTIL_VALIDATED=true
AUTO_PUSH_DEVELOPMENT=false
PROMOTION_PROTOCOL=Local changes -> explicit Toni validation in development -> commit/push development -> Toni Preview review -> PROMOTE=FULL + exact reviewed SHA -> one asynchronous full-chain workflow

Toni validates every change in the development environment before the agent commits or pushes it. After the push, the agent waits for Toni to review Preview. Only Toni's exact PROMOTE=FULL token authorizes the complete ordered staging -> production -> main chain, using the exact SHA reviewed in Preview. The agent dispatches one full-chain workflow per repository, does not wait for or poll CI/deployment/workflow completion, and does not verify individual target branches. That workflow rejects failed source status and branch divergence, permits pending checks, validates all target branches before writing, and updates all three refs sequentially with fast-forward pushes, and stops if development moved after Preview review. Toni reviews the resulting environments.

# Anclora Talent — Production Runtime Manifest

PRODUCTION_RUNTIME_MANIFEST_VERSION=2.0
PROMOTION_REPORT=SINGLE_SUMMARY_AT_END
PROMOTION_PARALLEL_ACROSS_REPOS=true
PROMOTION_MULTI_REPO_SCOPE_ALLOWED=true
PROMOTION_USER_VERIFIES_EACH_BRANCH=true
PROMOTION_AGENT_PER_HOP_VERIFICATION=false
PROMOTION_AGENT_POLLS_CI_OR_DEPLOYMENT=false
PROMOTION_DISPATCH_FULL_CHAIN_ONCE=true
PROMOTION_DISPATCH_IMMEDIATELY=true
PROMOTION_AGENT_WAITS_FOR_SOURCE_CI=false
PROMOTION_WAIT_FOR_WORKFLOW_COMPLETION=false
PROMOTION_STOP_ON_GATE_FAILURE=true
PROMOTION_REQUIRES_PRE_STEP_GATES=true
PROMOTION_AUTHORIZATION_TOKEN=PROMOTE=FULL
PROMOTION_MECHANISM=.github/workflows/promote.yml
PROMOTION_FLOW=development->staging->production->main
PROMOTION_SUPPORTED=true
PROMOTION_REQUIRED_CHECKS=Validate
PROMOTION_AUTHORIZED_CHECK_APPS=github-actions
SECRET_COMMIT_FORBIDDEN=true
SECRET_OUTPUT_FORBIDDEN=true
PROMOTION_FORCE_PUSH_ALLOWED=false
PROMOTION_AUTHORIZATION_CLEAR_ON_UNAUTHORIZED_PROMPT=false
PROMOTION_AUTHORIZATION_CLEAR_ON_NEW_SESSION=true
PROMOTION_AUTHORIZATION_SCOPE=CURRENT_TASK_OR_CONVERSATION
AUTO_PROMOTE=false
TEST_EXECUTION_POLICY=BATCHED
STOP_WHEN_SUFFICIENT_EVIDENCE=true
CAVEMAN_GRANULARITY=TASK
CAVEMAN_MODE_DEFAULT=AUTO
TOKEN_ECONOMY_POLICY=ADAPTIVE
QA_MODE_DEFAULT=AUTO
AUTO_PUSH_WORK_BRANCH=false
AUTO_COMMIT_AFTER_VALIDATION=false
COMMIT_PUSH_REQUIRES_EXPLICIT_USER_VALIDATION=true
DEVELOPMENT_VALIDATION_REQUIRED=true
STOP_AFTER_DEVELOPMENT_PUSH=true
PUSH_TARGET=origin/development
FEATURE_BRANCHES=DISALLOWED
DEFAULT_BRANCH=development
WORKING_BRANCH=development
ANCLORA_FLOW_CONTRACT_VERSION=2.0
ANCLORA_FLOW_VERSION=1
RUNTIME_CONTRACT_AUTHORITY=CANONICAL
STATUS=PRODUCTION_RUNTIME_CONFIRMED
LOCAL_RUNTIME_MODEL=NEON_PREFERRED_DOCKER_FALLBACK
DO_NOT_CREATE_DEVELOPMENT_DATABASE=true

Runtime, environment, database, migration, QA and Git rules declared in this
manifest override generic agent defaults or home-directory agent policies.

<!-- ANCLORA-AOS-RUNTIME:START -->
## 0. Runtime Semantics (generated from declared facts; UNKNOWN = not verifiable)

```text
SOURCE_BRANCH=development
EXECUTION_LOCATION=LOCAL
DEPLOYMENT_PROVIDER=Vercel
PREVIEW_REQUIRED=false
DOCKER_ROLE=FALLBACK
```
<!-- ANCLORA-AOS-RUNTIME:END -->

## 1. Application Identity

APPLICATION_NAME=Anclora Talent
REPOSITORY=anclora-talent
APPLICATION_TYPE=fullstack
FRAMEWORK=Next.js 15 (App Router) + React 19 + Turbopack + Tailwind CSS

## 2. Runtime Topology

FRONTEND_PROVIDER=Vercel
BACKEND_PROVIDER=Vercel Serverless Functions
PRODUCTION_DOMAIN=talent.anclora.com
PRODUCTION_DEPLOYMENT_PROVIDER=Vercel

```text
Browser
   ↓
Vercel Frontend (Next.js App Router)
   ↓
Vercel Serverless Functions (Route Handlers / Server Actions)
   ├── Neon Production Database (neondb)
   ├── Vercel Blob: anclora-talent-container (Public Assets)
   ├── Vercel Blob: anclora-talent-source-documents (Private Source Documents)
   └── Resend API (Transactional Email)
```

## 3. Production Database Contract

DATABASE_PROVIDER=Neon PostgreSQL + local Docker PostgreSQL
DATABASE_RUNTIME_SCOPE=environment-specific

LOCAL DEVELOPMENT + LOCAL E2E -> `npm run dev:docker` forces Docker; `npm run dev` uses Neon if reachable, then Docker
VERCEL development/preview ENV-VAR SCOPES (variable scope, not an execution location) -> Neon environment configured in Vercel; Docker is never inspected or started
PREVIEW/STAGING         -> Neon QA
PRODUCTION              -> Neon production

`npm run dev` probes the configured Neon URL once at startup. On failure it uses
`DATABASE_URL_DOCKER` from `.env.local`, after confirming the URL points
to localhost and the `anclora-talent-postgres` Docker container is available.
It never switches databases after Next.js has started. Vercel deployments use
their configured `DATABASE_URL` and do not run this local fallback.

## 4. Database Migration Contract

DATABASE_SCOPE=environment-specific
LOCAL_DATABASE_SCOPE=local-docker

MIGRATION_SYSTEM=Drizzle ORM / drizzle-kit
MIGRATION_STRATEGY=SCHEMA_PUSH
MIGRATION_DIRECTORY=./src/db/migrations
MIGRATION_GATE_ADOPTED=false
MIGRATION_RUNNER=npm run db:push (dotenv -e .env.local -- drizzle-kit push)

DEVELOPMENT_SCHEMA_COMMAND=npm run db:push (dotenv -e .env.local -- drizzle-kit push)
PRODUCTION_SCHEMA_COMMAND=npm run db:push (dotenv -e .env.local -- drizzle-kit push)
MIGRATION_GENERATION_COMMAND=npm run db:generate (drizzle-kit generate)
MIGRATION_HISTORY_AUTHORITY=src/lib/db/schema.ts + src/db/migrations/meta/_journal.json
RUNNER_DIRECT_MIGRATION_EXECUTION=BLOCKED (scripts/migrate.ts guarded with ALLOW_MIGRATE=true to prevent collision with db:push)

SCHEMA_CHANGES_ALLOWED=true
PRODUCTION_MIGRATIONS_ALLOWED=true
MIGRATION_CONFIRMATION_REQUIRED=false

DATA_MIGRATIONS_ALLOWED=true
BACKFILLS_ALLOWED=true
INDEX_CHANGES_ALLOWED=true
CONSTRAINT_CHANGES_ALLOWED=true
RLS_POLICY_CHANGES_ALLOWED=true

BACKWARD_COMPATIBILITY_PREFERRED=true

DESTRUCTIVE_CHANGES_ALLOWED_WHEN_REQUIRED_BY_IMPLEMENTATION=true

RANDOM_DATABASE_RESET_ALLOWED=false
UNRELATED_PRODUCTION_DATA_DELETION_ALLOWED=false

When an implementation requires schema modifications (such as CREATE TABLE,
ALTER TABLE, ADD/DROP COLUMN, INDEX, FOREIGN KEY, CONSTRAINT, ENUM, VIEW,
FUNCTION, TRIGGER, POLICY, RLS, BACKFILL, or DATA TRANSFORMATION), the agent
is authorized to create the migration, validate it, check Production, apply
it to Production, and continue with QA/E2E without requesting additional
confirmation.

Production database migrations should remain backward-compatible with the
currently deployed application whenever technically reasonable, because the
database migration may be applied before the validated development commit is
promoted to the Production application branch. Prefer expand -> migrate -> contract
patterns when appropriate.

## 5. Storage Contract

### Public Blob
- STORE_NAME=anclora-talent-container
- STORE_ID=store_uHA5hTGHfhPkujHH
- STORE_REGION=cdg1
- ACCESS=public
- PURPOSE=covers, back covers, chapter images, project assets
- ENV_CONTRACT=BLOB_READ_WRITE_TOKEN

### Private Blob
- STORE_NAME=anclora-talent-source-documents
- STORE_ID=store_gN3uHfHAhFNEiJ7R
- STORE_REGION=iad1
- ACCESS=private
- PURPOSE=original source documents / fixed-PDF (fail-closed document storage)
- ENV_CONTRACT=SOURCE_DOCUMENT_READ_WRITE_TOKEN

DO_NOT_MERGE_PUBLIC_AND_PRIVATE_STORES=true

## 6. Authentication Contract

AUTH_MODEL=Cookie session-based authentication (anclora_talent_session HttpOnly)
SESSION_STORAGE=PostgreSQL sessions table (local Docker in development/E2E; Neon in preview/staging/production)
USER_STORAGE=PostgreSQL users table (local Docker in development/E2E; Neon in preview/staging/production)
OAUTH_PROVIDERS=Google OAuth, GitHub OAuth (/api/auth/oauth/*)
PASSWORD_MODEL=bcrypt (12 rounds) via bcryptjs

## 7. Email Contract

EMAIL_PROVIDER=Resend
EMAIL_ENV_CONTRACT=RESEND_API_KEY
EMAIL_FROM_CONTRACT=Anclora Talent <antonio@anclora.com>
EMAIL_USAGE=Transactional email delivery (account verification, password recovery, notifications)

## 8. External Integrations

ACTIVE:
- Resend API (Transactional emails via RESEND_API_KEY)
- Google OAuth (Authentication seam via GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET, GOOGLE_OAUTH_CALLBACK_URL)
- GitHub OAuth (Authentication seam via GITHUB_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_SECRET, GITHUB_OAUTH_CALLBACK_URL)

OPTIONAL:
- OpenAI Cloud Assistance (Feature-flagged; disabled if OPENAI_API_KEY is not provisioned)
- FileStudio Bridge (Feature-flagged; disabled if FILESTUDIO_API_URL is not configured)

DISABLED:
- None

## 9. Local Environment Contract

Environment files:
- `.env.local` (located in repository root, mode 0600, strictly gitignored)

LOCAL_RUNTIME_MODEL=NEON_PREFERRED_DOCKER_FALLBACK

Local development can force the existing Docker PostgreSQL with `npm run dev:docker`.
`npm run dev` uses configured Neon when reachable and falls back to Docker. Vercel
deployments use their configured Neon environment and never inspect or start Docker.
Vercel deployments never inspect, start, or use Docker. Storage, email, and OAuth
resources remain environment-configured.

### Separation of Variables:
- PRODUCTION_RESOURCE_VARIABLES:
  - `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `PGHOST`, `POSTGRES_URL` → environment-specific PostgreSQL target; local startup prefers reachable Neon and falls back to Talent Docker PostgreSQL
  - `BLOB_READ_WRITE_TOKEN` → Production Vercel Blob Store (Public)
  - `SOURCE_DOCUMENT_READ_WRITE_TOKEN` → Production Vercel Blob Store (Private)
  - `RESEND_API_KEY` → Production Resend API
  - `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `GITHUB_OAUTH_CLIENT_ID`, `GITHUB_OAUTH_CLIENT_SECRET` → Production OAuth apps
- LOCAL_ONLY_RUNTIME_VARIABLES:
  - `PORT=3000` → Local HTTP server binding port
  - `DATABASE_URL_DOCKER` → Local-only connection to `anclora-talent-postgres`; required for the local fallback and never configured in Vercel

## 10. Local Runtime Exceptions

- VARIABLE=NEXT_PUBLIC_APP_URL
- CANONICAL_VALUE=https://talent.anclora.com
- TEMPORARY_LOCAL_VALUE=http://localhost:3000
- WHEN_ALLOWED=Only during local development and testing to ensure client browser routing, navigation, and local API calls resolve to localhost without redirecting to production.
- RESTORE_REQUIRED=false

- VARIABLE=AUTH_APP_URL
- CANONICAL_VALUE=https://talent.anclora.com
- TEMPORARY_LOCAL_VALUE=http://localhost:3000
- WHEN_ALLOWED=Only when a local authentication callback or password reset flow technically requires redirection to localhost.
- RESTORE_REQUIRED=true

## QA Contract

QA_POLICY=WORKSPACE_PROPORTIONAL
FAST_TARGETED_TESTING_POLICY=MINIMUM_SUFFICIENT_SET
FAST_FULL_TEST_SUITE_ALLOWED=false
FULL_GATES_AFTER_EVERY_EDIT=false
REPEAT_UNCHANGED_SUCCESSFUL_GATES=false
VISUAL_QA_EXECUTION=BY_QA_MODE

QA_MINIMUM_FOR_DATABASE_MIGRATION=FULL
QA_MINIMUM_FOR_AUTH=FULL
QA_MINIMUM_FOR_RELEASE_PROMOTION=FULL


QA_AUTH_MODEL=DEDICATED_USER
QA_IS_DEDICATED=true
QA_IS_REAL_USER=false
REAL_USER_AS_QA_ALLOWED=false
QA_SCOPE=dedicated-user-owned-projects; local Docker or canonical Neon according to runtime
QA_REUSE=true
QA_CREATE_IF_MISSING=true
QA_DELETE_AFTER_TEST=false
QA_CREATION_CONFIRMATION_REQUIRED=false
QA_PERSISTENT_IDENTITY=e2e.auth@anclora-talent.test
QA_DATABASE_SCOPE=local Docker for `dev:docker`; canonical Neon for the Vercel development/preview environment-variable scopes
QA_DATA_ISOLATION_MODEL=USER_OWNED_PROJECTS
QA_CREDENTIAL_SOURCE=.env.local:E2E_AUTH_PASSWORD
QA_USER_BOOTSTRAP_STATUS=READY_DOCKER_BLOCKED_NEON_QUOTA
QA_DATABASE_TARGET_SAME_FOR_LOCAL_AND_PREVIEW=false
MANUAL_OWNER_TESTING=separate-local-user-account
QA_AND_OWNER_DATA_MUST_BE_SEPARATE=true

### Authenticated browser QA bootstrap

This repository adopts the workspace browser bootstrap invariant:

```text
QA_BROWSER_BOOTSTRAP_REQUIRED=true
QA_SESSION_BOOTSTRAP_REQUIRED=true
QA_MISSING_EXISTING_SESSION_IS_NOT_BLOCKER=true
QA_MISSING_RUNNING_BROWSER_IS_NOT_BLOCKER=true
QA_BROWSER_INSTALL_ALLOWED=true
QA_BROWSER_LAUNCH_ALLOWED=true
QA_DEDICATED_IDENTITY_CREATE_IF_MISSING=true
QA_ENV_FILE_ALLOWED=.env.local
QA_CREDENTIAL_OUTPUT_FORBIDDEN=true
QA_AUTOMATION_FALLBACK_ORDER=agent-browser,playwright-existing-browser,playwright-installed-chromium
```

When authenticated browser QA is required, an absent browser or session is a
normal bootstrap condition. Attempt `agent-browser` first and reuse or create
the deterministic session; then use the repository Playwright runtime and run
`npx playwright install chromium` when the browser binary is missing. Launch
Chromium through `playwright.config.ts` or a focused QA script, start the local
local app with its selected local runtime when targeting localhost, and authenticate through
`/sign-in` with the dedicated identity from `.env.local`.

Do not print credential values or session cookies. Persist reusable state only
under a gitignored QA/temp path. Report `BROWSER_QA_ENVIRONMENT_BLOCKED` only
after the applicable browser, session, dependency, Chromium, app, environment,
identity, and login attempts have failed, with sanitized command-level evidence.

For dedicated human QA: Use designated production test identity. Never use Toni's personal account or operational admins as QA accounts. Never delete test account after testing.

## 12. Git Workflow Contract

WORK_BRANCH=development
CREATE_FEATURE_BRANCH=false
EXPLICIT_PROMOTION_ALLOWED=true
PROMOTION_ORDER=development->staging->production->main
PROMOTION_OLD_AUTHORIZATION_PERSISTS=false

```text
development local
   ↓
implementation
   ↓
migration if needed
   ↓
verification according to canonical QA mode
   ↓
commit
   ↓
push origin/development
   ↓
STOP
```

Agents must NOT create feature/fix/task/agent branches unless Toni explicitly
requests one for the current mission.

Promotion to staging / production / main is not automatic. An explicit current
user request authorizes a separate promotion operation, subject to the
workspace Canonical Promotion Policy and this repository's release gates.
Follow `development -> staging -> production -> main`, preserve the validated
development commit SHA whenever branch topology allows fast-forward promotion,
and verify repository, source branch, source SHA, working tree, ancestry,
conflicts, required checks, and target branch ancestry in the full-chain workflow before any
promotion write. Stop on any failed gate; never force-push, bypass checks, silently
overwrite divergence, or infer permanent authorization from an older task.

## 13. Agent Startup Contract

Before executing tasks, the agent must read and apply in order:
1. Current explicit instructions from Toni
2. Workspace agent policy (`../../ANCLORA_WORKSPACE_AGENT_POLICY.md` when installed, `../../AGENTS.md` interim)
3. Repository agent rules (`../AGENTS.md`)
4. `.anclora/AGENT_PROJECT_CONTEXT.md` (bootstrap, task routing, and authority map)
5. `.anclora/PRODUCTION_RUNTIME.md` (this manifest as operative runtime contract)
6. `.anclora/AOS_ADOPTION.md` (governance, decisions, exceptions)
7. Repository-specific instructions (`CLAUDE.md`, `GEMINI.md`, etc., when present)

## 14. Forbidden Defaults

- Do not create Development DB by default.
- Do not create Preview DB by default.
- Do not create temporary feature branches.
- Do not replace Production env with Development env.
- Do not delete persistent QA user after testing.
- Do not automatically promote after development push; `STOP_AFTER_DEVELOPMENT_PUSH=true` is the default stop rule and does not prohibit a separately requested, gated promotion.
- Do not reset Production DB merely to simplify testing.
- Do not delete unrelated Production data.
- Do not expose secrets.

## 15. Machine-Readable Contract

```text
PRODUCTION_RUNTIME_MANIFEST_VERSION=2.0
RUNTIME_CONTRACT_AUTHORITY=CANONICAL

STATUS=PRODUCTION_RUNTIME_CONFIRMED
LOCAL_RUNTIME_MODEL=NEON_PREFERRED_DOCKER_FALLBACK

DATABASE_SCOPE=environment-specific
LOCAL_DATABASE_SCOPE=local-docker
DO_NOT_CREATE_DEVELOPMENT_DATABASE=true
QA_DATA_ISOLATION_MODEL=USER_OWNED_PROJECTS

Runtime, environment, database, migration, QA and Git rules declared in this
manifest override generic agent defaults or home-directory agent policies.

MIGRATION_SYSTEM=Drizzle ORM / drizzle-kit
MIGRATION_STRATEGY=SCHEMA_PUSH
PRODUCTION_MIGRATIONS_ALLOWED=true
MIGRATION_CONFIRMATION_REQUIRED=false
BACKWARD_COMPATIBILITY_PREFERRED=true

QA_MODEL=PERSISTENT_DEDICATED_USER
QA_REUSE=true
QA_CREATE_IF_MISSING=true
QA_DELETE_AFTER_TEST=false

WORK_BRANCH=development
CREATE_FEATURE_BRANCH=false
EXPLICIT_PROMOTION_ALLOWED=true
PROMOTION_ORDER=development->staging->production->main
PROMOTION_OLD_AUTHORIZATION_PERSISTS=false
```

<!-- ANCLORA-AOS:START -->
ANCLORA_AOS_AUTHORITY=anclora-governance
Canonical rules: [AOS Adoption Standard](../../anclora-governance/standards/AOS_ADOPTION_STANDARD.md). Repository-specific facts remain in this repository's `.anclora/` contracts.
<!-- ANCLORA-AOS:END -->
