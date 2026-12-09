// Deno questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What principle defines Deno's default permission model?",
    "options": [
      "Code runs with full host access unless permissions are removed",
      "Permissions are only checked in production mode",
      "Code runs with no permissions by default and must be explicitly granted access to the filesystem, network, environment, subprocesses, and similar capabilities",
      "Scripts inherit all permissions from npm packages they import"
    ],
    "correctIndex": 2,
    "explanation": "By default Deno is secure-by-default: powerful operations are denied until matching permission flags are passed on the command line or granted at runtime.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "In Deno, what must a relative import specifier for a sibling TypeScript file look like?",
    "options": [
      "It omits the extension like Node's default resolution, for example './greet' always works",
      "It includes the file extension, for example `import { greet } from './greet.ts'`",
      "It must use the .js extension even for .ts files",
      "Relative imports are not supported; only URLs are allowed"
    ],
    "correctIndex": 1,
    "explanation": "Deno resolves specifiers as URLs, so relative imports need the real extension of the file on disk.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What is deno.json in a Deno project?",
    "options": [
      "A lockfile recording exact npm versions only",
      "A file Deno creates to store emitted JavaScript output",
      "A required replacement for all source files",
      "The central configuration file: tasks, compiler options, import maps, lint/fmt settings, and publish config"
    ],
    "correctIndex": 3,
    "explanation": "deno.json (or deno.jsonc with comments) configures the runtime, tooling, and dependencies for a project or workspace member.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "How can a Deno program import an npm package without package.json?",
    "options": [
      "With an npm: specifier, for example `import express from 'npm:express@4'`",
      "It cannot; Deno never supports npm code",
      "Only through node_modules installed by npm CLI",
      "Only in CommonJS files"
    ],
    "correctIndex": 0,
    "explanation": "Deno resolves npm: specifiers directly, downloading and caching the package without requiring npm or node_modules.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "What is Deno.serve used for?",
    "options": [
      "Parsing command-line flags",
      "Serving only static files from disk",
      "Starting an HTTP server with a fetch-style request handler: `Deno.serve((req) => new Response(...))`",
      "Connecting to databases as a client"
    ],
    "correctIndex": 2,
    "explanation": "Deno.serve(handler, options) creates a web-standard HTTP server whose handler receives Request objects and returns Response objects.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "In Deno, which permission does a client fetch() to an HTTPS URL require?",
    "options": [
      "--allow-read because responses are files",
      "--allow-net, because outbound network requests are permission-gated",
      "--allow-env",
      "No permission; fetch is always allowed"
    ],
    "correctIndex": 1,
    "explanation": "Client fetch is a network operation in the permission model, so it needs --allow-net (optionally host-scoped).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Which Deno APIs read files asynchronously with web-friendly promises?",
    "options": [
      "Only synchronous Node fs is available",
      "Files can only be read via fetch('file://...')",
      "Deno has no filesystem APIs",
      "Deno.readTextFile / Deno.readFile (and promise-based node:fs equivalents) under --allow-read"
    ],
    "correctIndex": 3,
    "explanation": "Deno provides async readFile/readTextFile returning Uint8Array/string, plus streaming variants for large files.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Which web-standard globals does Deno provide out of the box?",
    "options": [
      "fetch, URL, URLSearchParams, TextEncoder/TextDecoder, AbortController, Crypto, EventTarget, streams, WebSocket, Worker, timers, and more",
      "Only DOM APIs such as document.querySelector",
      "Only Node APIs, no web standards",
      "Web APIs require a browser environment flag"
    ],
    "correctIndex": 0,
    "explanation": "Deno ships a large web-platform surface, which is why Deno code often runs unchanged in browsers (minus Deno.* APIs and permissions).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "How do you run tests in Deno?",
    "options": [
      "Only via an external Jest/Vitest install",
      "Tests require a separate test framework package always",
      "With the built-in test runner: `deno test` discovers *_test.* and *.test.* files and runs Deno.test cases",
      "deno test only works for JavaScript, not TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Deno ships a test runner and Deno.test registration; std asserts from JSR (@std/assert) provide assertions.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What does `deno lint` do?",
    "options": [
      "Formats files and rewrites them",
      "Lints TypeScript/JavaScript (and other supported files) with built-in rules, reporting diagnostics without modifying files by itself",
      "Type-checks and emits JavaScript",
      "Runs the test suite"
    ],
    "correctIndex": 1,
    "explanation": "deno lint checks code quality rules; use --fix-style options where rules support autofixes, and deno fmt for formatting.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "testing"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "What is `deno task`?",
    "options": [
      "A scheduler for cron jobs in production",
      "A TypeScript compiler task",
      "A replacement for deno run's entry point only",
      "A built-in task runner that executes named shell commands defined in deno.json (or package.json scripts)"
    ],
    "correctIndex": 3,
    "explanation": "Tasks give projects npm-script-like commands without extra tooling.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "What is a Deno Web Worker?",
    "options": [
      "Code running on a separate OS thread with its own event loop, communicating with the main thread via postMessage",
      "A background fetch that runs after main() returns",
      "A separate Deno process always",
      "A node:cluster fork"
    ],
    "correctIndex": 0,
    "explanation": "Workers give true parallelism for CPU-heavy work without blocking the main thread.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "How does Deno code read environment variables?",
    "options": [
      "Via process.env as the primary Deno API",
      "Via import.meta.env by default",
      "Via Deno.env.get('NAME') (subprocess of --allow-env), with get/set/delete/has/toObject APIs",
      "Environment variables need no permission"
    ],
    "correctIndex": 2,
    "explanation": "Deno.env is permission-gated by --allow-env (optionally scoped to specific names).",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Does a Deno project need a separate TypeScript compiler install or build step to run .ts files?",
    "options": [
      "Yes; tsc must emit .js first",
      "No; Deno strips types and runs TypeScript directly with its built-in tooling",
      "Only via ts-node/tsx packages",
      "TypeScript runs only through the editor"
    ],
    "correctIndex": 1,
    "explanation": "deno run executes .ts by stripping types in-process; deno check type-checks on demand.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What is JSR?",
    "options": [
      "An npm mirror only for Deno itself",
      "A cloud hosting service besides Deploy",
      "A replacement for GitHub",
      "Deno's package registry for TypeScript/JavaScript packages, imported with jsr: specifiers"
    ],
    "correctIndex": 3,
    "explanation": "JSR hosts versioned, typed packages (@std/* and community scopes) that Deno imports via jsr: specifiers.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "modules-and-imports"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "How do you debug a Deno program with Chrome DevTools?",
    "options": [
      "Run with --inspect / --inspect-brk and connect via chrome://inspect or VS Code's Deno debugger",
      "Only console.log is supported",
      "Debugging requires deploying to Deno Deploy",
      "--inspect only works for tests"
    ],
    "correctIndex": 0,
    "explanation": "Deno integrates with the V8 inspector protocol, so breakpoints and stepping work like in browsers/Node.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What is the Deno namespace?",
    "options": [
      "A package imported from npm",
      "The name of the CLI binary's config file",
      "The global object holding Deno-specific APIs (Deno.readFile, Deno.env, Deno.serve, Deno.Command, Deno.exit, ...) that are not web standards",
      "Only available with --unstable-deno"
    ],
    "correctIndex": 2,
    "explanation": "Platform-standard APIs are globals; Deno-only capabilities gather under Deno.*.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Which subcommands form Deno's core CLI workflow?",
    "options": [
      "Only run and test exist",
      "run, check, test, bench, lint, fmt, task, init, add, install, cache, info, publish, compile, coverage, eval, repl",
      "build emits JS like tsc as the main subcommand",
      "serve is the primary server subcommand in Deno 2 style code"
    ],
    "correctIndex": 1,
    "explanation": "The deno binary bundles the whole toolchain: runtime, checker, tester, linter, formatter, task runner, and publishing.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "How are dependencies declared in a Deno-first project?",
    "options": [
      "Only in package.json, deno.json cannot hold deps",
      "As loose URLs copied into source only",
      "In a requirements.txt",
      "In deno.json (imports/dependencies with jsr:/npm:/https: specifiers), pinned by deno.lock"
    ],
    "correctIndex": 3,
    "explanation": "Deno-first projects declare specifier dependencies in deno.json; the lockfile pins exact resolutions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "What is a Deno workspace?",
    "options": [
      "A root deno.json declaring member packages (members globs) that share config, lockfile, and tooling",
      "Multiple unrelated repos opened in one editor window",
      "A node_modules hoisting feature only",
      "A Deno Deploy project concept"
    ],
    "correctIndex": 0,
    "explanation": "Workspaces organize monorepos: one lockfile/config root with member packages.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Which flag grants a script such as main.ts permission to read and write files?",
    "options": [
      "--allow-all is required for any file access",
      "Permissions are declared only inside deno.json",
      "--allow-read and --allow-write when running it, for example `deno run --allow-read --allow-write main.ts`",
      "No flags are needed because Deno always allows file access"
    ],
    "correctIndex": 2,
    "explanation": "Read and write access are separate permissions in Deno, so file-reading code needs --allow-read and file-writing code also needs --allow-write.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Which specifiers can Deno import besides relative paths?",
    "options": [
      "Only files on the local disk",
      "URL specifiers (https:), jsr: packages, npm: packages, node: built-ins, and data: URLs",
      "Only npm packages via package.json",
      "Only CommonJS require() calls"
    ],
    "correctIndex": 1,
    "explanation": "Deno's module system supports web-standard imports plus jsr:, npm:, and node: specifiers out of the box.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Which purpose does the 'tasks' field of deno.json serve?",
    "options": [
      "It schedules cron jobs in production",
      "It lists TypeScript files to type-check",
      "It declares which files may be read",
      "It defines named shell commands runnable with `deno task <name>`"
    ],
    "correctIndex": 3,
    "explanation": "Tasks in deno.json provide project scripts similar to npm scripts, run via `deno task`.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "What does the node: scheme import in Deno?",
    "options": [
      "Node.js built-in modules such as node:fs, node:path, and node:http, implemented by Deno's Node compatibility layer",
      "Files inside a local node_modules folder",
      "Modules from deno.land",
      "Browser-only APIs"
    ],
    "correctIndex": 0,
    "explanation": "node: specifiers give access to implemented Node built-ins, which is key for porting Node code and libraries.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "What does a Deno.serve handler receive and return?",
    "options": [
      "It receives a Node http request and writes to a socket",
      "It receives command-line arguments",
      "It receives a standard Request and must return a Response (or a Promise of one)",
      "It returns void and mutates a shared response object"
    ],
    "correctIndex": 2,
    "explanation": "The handler follows the Fetch API: Request in, Response out, which makes handlers portable and testable.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "What does the global fetch() in Deno return?",
    "options": [
      "A rejection for every non-2xx status",
      "A Promise resolving to a standard Response object, even for HTTP error statuses like 404",
      "A string of the response body",
      "A Node-style callback with (err, body)"
    ],
    "correctIndex": 1,
    "explanation": "fetch resolves with a Response for any HTTP response; you check res.ok or res.status rather than relying on rejection for 404s.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What permissions do writing and creating directories need?",
    "options": [
      "--allow-read alone covers writing",
      "--allow-run",
      "Directory creation needs no permission",
      "--allow-write in addition to any read permission"
    ],
    "correctIndex": 3,
    "explanation": "Mutating the filesystem is gated by write permission, distinct from read.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What parent object holds Deno-specific APIs that are not web standards?",
    "options": [
      "The Deno namespace (Deno.readFile, Deno.env, Deno.serve, Deno.Command, ...)",
      "globalThis.process",
      "window.deno",
      "The deno executable package"
    ],
    "correctIndex": 0,
    "explanation": "Non-standard runtime capabilities live under the Deno global, while standard web APIs are top-level globals.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Which function registers a test case in Deno's built-in runner?",
    "options": [
      "test() must be imported from 'deno:test'",
      "Only describe/it globals exist",
      "Deno.test(name, fn) (also object form with options such as ignore/only/sanitizeOps)",
      "Tests are registered by exporting from main.ts"
    ],
    "correctIndex": 2,
    "explanation": "Deno.test defines named (optionally async) test cases discovered by `deno test`.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What does `deno fmt` do?",
    "options": [
      "Only prints diffs and never writes by default when given files",
      "Formats code in place according to built-in formatting (and deno.json fmt settings), akin to Prettier for supported languages",
      "Compiles TypeScript to JavaScript",
      "Checks types like deno check"
    ],
    "correctIndex": 1,
    "explanation": "deno fmt rewrites supported files (TS/JS/JSON/Markdown/YAML etc.) to the project's canonical style.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Where are deno tasks defined?",
    "options": [
      "Only in a Makefile",
      "In every source file as comments",
      "In deno.lock",
      "Under the 'tasks' object in deno.jsonc/deno.json; package.json scripts are also honored"
    ],
    "correctIndex": 3,
    "explanation": "deno.json tasks are the Deno-native home; package.json scripts work for migrated projects.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Which worker type does Deno support?",
    "options": [
      "Module workers (type: 'module' is required when creating a Worker)",
      "Classic workers without type option",
      "SharedWorkers across origins",
      "Service Workers as the only option"
    ],
    "correctIndex": 0,
    "explanation": "Deno requires module workers, so pass { type: 'module' } with the worker script specifier.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What does --allow-env=NAME scope?",
    "options": [
      "All variables if the value is empty",
      "Only writing variables, reading is free",
      "Only the named environment variable(s) may be accessed",
      "The Deno version string"
    ],
    "correctIndex": 2,
    "explanation": "Scoped env permission follows least privilege, e.g. --allow-env=PORT.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What is the difference between `deno run main.ts` and `deno check main.ts`?",
    "options": [
      "check executes faster than run",
      "run executes (stripping types, no full type check by default); check only type-checks and exits non-zero on errors",
      "run always type-checks fully before executing",
      "check emits JavaScript files to disk"
    ],
    "correctIndex": 1,
    "explanation": "Separating execution from checking keeps the edit-run loop fast; check is for CI/editor-parity validation.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "How is a JSR package scoped?",
    "options": [
      "By filesystem folder names only",
      "Only version numbers identify packages",
      "Scopes are optional display labels",
      "By scope and name, e.g. @std/assert or @luca/cases, optionally with versions and subpaths"
    ],
    "correctIndex": 3,
    "explanation": "Scoped names (jsr:@std/assert@1) namespace packages and allow versioned subpath imports.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "What is the difference between --inspect and --inspect-brk?",
    "options": [
      "--inspect pauses listening for a debugger connection at startup; --inspect-brk also breaks on the first line before user code runs",
      "They are identical aliases",
      "--inspect-brk runs without a debugger",
      "Neither affects startup"
    ],
    "correctIndex": 0,
    "explanation": "Use --inspect-brk when you need to set breakpoints before any code executes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "How does Deno execute JavaScript?",
    "options": [
      "On SpiderMonkey always",
      "By transpiling to Python",
      "On V8 (like Chrome/Node) with Rust/tokio-based runtime event loop and ops",
      "In a JVM worker"
    ],
    "correctIndex": 2,
    "explanation": "Deno pairs V8 execution with a Rust host providing fs/net/process ops behind permissions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What does `deno init` do?",
    "options": [
      "Initializes a git repository",
      "Scaffolds a project (deno.json, main.ts / entrypoint, test stub) in the target directory",
      "Installs Node.js",
      "Generates a lockfile only"
    ],
    "correctIndex": 1,
    "explanation": "deno init bootstraps a ready-to-run Deno project layout.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "What does `deno add` do?",
    "options": [
      "Installs globally to DENO_DIR/bin",
      "Adds a git submodule",
      "Edits deno.lock by hand",
      "Adds a package (jsr:, npm:, or https:) to deno.json/package.json and updates the lockfile"
    ],
    "correctIndex": 3,
    "explanation": "deno add is the managed way to introduce dependencies with correct specifiers and locking.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling",
      "jsr-publishing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "How are workspace members declared?",
    "options": [
      "In the root deno.json 'workspace': { 'members': ['./packages/*'] } (glob/file patterns)",
      "Each member needs a package.json only",
      "Members are auto-discovered from any subfolder",
      "Root must be named workspace.json"
    ],
    "correctIndex": 0,
    "explanation": "Member globs in the root config define the workspace graph.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "What does --allow-net by itself do?",
    "options": [
      "It only allows listening on localhost port 8000",
      "It grants read access to remote URLs as files",
      "It allows network access required for outgoing connections and fetching remote resources, subject to any host restrictions given",
      "It disables the TLS certificate check for all requests"
    ],
    "correctIndex": 2,
    "explanation": "--allow-net controls network operations such as fetch and connections; it can be scoped with host entries such as --allow-net=example.com.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "What does deno.json's imports field provide?",
    "options": [
      "A list of npm scripts to run",
      "An import map that maps bare specifiers such as '@std/assert' to concrete URLs or paths",
      "TypeScript compiler output files",
      "A replacement for file permissions"
    ],
    "correctIndex": 1,
    "explanation": "Import maps in deno.json (or import_map.json) let bare specifiers resolve to specific modules, enabling short dependency names.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Where do Deno-first projects put TypeScript compilerOptions?",
    "options": [
      "Only in a mandatory tsconfig.json",
      "Inside each .ts file as comments",
      "In package.json under 'deno' only",
      "Under 'compilerOptions' in deno.json, such as strict-related flags and lib settings"
    ],
    "correctIndex": 3,
    "explanation": "Deno reads compilerOptions from deno.json and also auto-detects an existing tsconfig.json; Deno-first projects keep them in deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "How does Deno run existing Node.js programs and npm packages?",
    "options": [
      "Through its Node compatibility layer: npm: imports, node: built-ins, package.json support, and a node_modules option",
      "By shelling out to the installed Node binary for every module",
      "Only if the code is rewritten in Deno style",
      "By converting CommonJS automatically into TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Deno implements much of the Node API surface natively so many Node programs and packages run unchanged.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Which permission does a Deno.serve server need to listen on a port?",
    "options": [
      "--allow-read for the port number",
      "--allow-env",
      "--allow-net (network permission) for binding and accepting connections",
      "No permission; servers are exempt"
    ],
    "correctIndex": 2,
    "explanation": "Listening sockets are network operations, so servers run with --allow-net, optionally scoped to addresses.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "How are request bodies typically supplied to fetch() for POSTing JSON?",
    "options": [
      "fetch(url, data) as the second argument object",
      "fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })",
      "By writing to a Deno.Conn manually",
      "fetch only supports GET requests"
    ],
    "correctIndex": 1,
    "explanation": "POST/PUT requests pass an init object with method, headers, and a serialized body.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What does Deno.readDir(path) return?",
    "options": [
      "A plain array sorted alphabetically",
      "The concatenated contents of all files",
      "A single string of file names",
      "An async iterable of directory entries (name, kind, isFile/isDirectory flags)"
    ],
    "correctIndex": 3,
    "explanation": "readDir yields DirEntry objects asynchronously, letting you process large directories incrementally.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "How do setTimeout and setInterval behave in Deno?",
    "options": [
      "They are standard web timers returning ids usable with clearTimeout/clearInterval",
      "They only exist with --unstable-timers",
      "They block the event loop like sleep()",
      "They require node:timers imports"
    ],
    "correctIndex": 0,
    "explanation": "Deno implements platform timers as normal web globals; long timers keep the process alive unless cleared/unref-style handling applies.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Where do assertions commonly come from in Deno tests?",
    "options": [
      "A built-in global assertEquals with no import",
      "Only node:assert is allowed",
      "From @std/assert on JSR, e.g. assertEquals, assertThrows, assertExists",
      "Assertions are generated by deno fmt"
    ],
    "correctIndex": 2,
    "explanation": "The standard library (@std/assert via jsr:) provides the usual assertion helpers.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "jsr-publishing"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Where are project lint/fmt rules and exclusions configured?",
    "options": [
      "Only via CLI flags every run",
      "In deno.json under 'lint' and 'fmt' (e.g. rules.tags, options, exclude)",
      "In a separate .eslintrc.json that Deno requires",
      "Inside each source file only"
    ],
    "correctIndex": 1,
    "explanation": "deno.json lint/fmt sections make style consistent across editors, developers, and CI.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "A script runs as `deno run main.ts` and calls `await Deno.readTextFile('./log.txt')`. What is the outcome?",
    "options": [
      "It prints the file contents because reads are always allowed",
      "It prompts and then allows without any flag in non-interactive shells",
      "It creates an empty log.txt automatically",
      "It throws PermissionDenied because --allow-read was not granted"
    ],
    "correctIndex": 3,
    "explanation": "File reads need --allow-read. Without it the call fails, typically with a message suggesting the flag to add.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Given `import { add } from './math.js'` in a project where the file on disk is math.ts and no import map exists, what happens?",
    "options": [
      "Resolution fails because './math.js' names a non-existent file; Deno expects './math.ts'",
      "It automatically rewrites .js to .ts in all cases",
      "It loads math.ts because Deno guesses extensions",
      "It loads a package named math.js from npm"
    ],
    "correctIndex": 0,
    "explanation": "Deno uses real file extensions in relative specifiers; './math.js' only works if that file (or a mapped target) exists.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Given deno.json `{ \"tasks\": { \"dev\": \"deno run --watch main.ts\" } }`, how is the dev task started?",
    "options": [
      "deno run dev",
      "npm run dev",
      "deno task dev",
      "deno dev main.ts"
    ],
    "correctIndex": 2,
    "explanation": "`deno task <name>` runs the command defined under tasks in deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "`import { readFileSync } from 'node:fs/promises'` under `deno run --allow-read main.ts` reads a file. Why does it work?",
    "options": [
      "Because Deno secretly runs Node.js underneath",
      "Deno's Node layer implements node:fs/promises, subject to the same --allow-read permission",
      "Because node: imports bypass permissions",
      "Because fs/promises has a built-in Deno fallback file"
    ],
    "correctIndex": 1,
    "explanation": "node: built-ins are Deno implementations of the Node APIs and remain permission-checked.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "`Deno.serve({ port: 8000 }, () => new Response('ok'))` — what does a GET to localhost:8000 return?",
    "options": [
      "HTTP 404 because no routes are defined",
      "A redirect to deno.json",
      "An error unless --allow-all is passed",
      "HTTP 200 with body 'ok'"
    ],
    "correctIndex": 3,
    "explanation": "The handler returns a Response('ok') for every request, and Response defaults to status 200.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "`const res = await fetch('https://example.com'); console.log(res.status);` on a healthy network prints what (for example.com)?",
    "options": [
      "200",
      "404 if the URL exists",
      "It prints nothing until res.text() is awaited",
      "It throws synchronously"
    ],
    "correctIndex": 0,
    "explanation": "fetch resolves as soon as headers arrive; status is available before reading the body.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "`const text = await Deno.readTextFile('./hello.txt');` where hello.txt contains `hi` (run with --allow-read) — text is what?",
    "options": [
      "A Uint8Array of the bytes",
      "A Promise that never resolves",
      "The string 'hi'",
      "An object with a .text property"
    ],
    "correctIndex": 2,
    "explanation": "readTextFile decodes UTF-8 bytes to a string; readFile would return Uint8Array instead.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "`setTimeout(() => console.log('later'), 0); console.log('now');` prints in which order?",
    "options": [
      "later, then now",
      "now, then later",
      "later only; synchronous logs are deferred",
      "It throws because 0 is invalid"
    ],
    "correctIndex": 1,
    "explanation": "Timer callbacks run after the current synchronous execution completes, on a later macrotask.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Given `Deno.test('adds', () => { assertEquals(1+1, 2); });` the runner reports…",
    "options": [
      "It always fails because Deno.test needs async",
      "It prints the assertion value only",
      "It requires a main() call",
      "The 'adds' test passes if assertEquals does not throw"
    ],
    "correctIndex": 3,
    "explanation": "assertEquals throws on mismatch; no throw means the test passes.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "`deno fmt --check file.ts` on an unformatted file exits with what?",
    "options": [
      "Non-zero status reporting the file would be formatted/differs",
      "Zero and rewrites the file anyway",
      "It deletes the file",
      "It runs lint instead"
    ],
    "correctIndex": 0,
    "explanation": "--check verifies formatting without modifying files, ideal for CI.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "deno.json has `\"tasks\": { \"test\": \"deno test --allow-read\" }`. `deno task test` does what?",
    "options": [
      "Runs npm test",
      "Compiles main.ts",
      "Runs `deno test --allow-read` in a shell",
      "Lists tasks named test"
    ],
    "correctIndex": 2,
    "explanation": "The task name maps to its configured shell command.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "testing"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Main: `worker.postMessage(41)`; worker: `self.onmessage = e => self.postMessage(e.data + 1)`. Main's onmessage receives…",
    "options": [
      "41 unchanged",
      "42",
      "An ErrorEvent",
      "Nothing until worker.terminate()"
    ],
    "correctIndex": 1,
    "explanation": "The worker adds one and posts back, arriving as evt.data === 42 on the main thread.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "`Deno.env.get('PORT')` under `deno run --allow-env main.ts` with PORT=3000 in the shell prints…",
    "options": [
      "3000 as a number",
      "undefined because strings need conversion first",
      "It throws without --allow-read",
      "'3000'"
    ],
    "correctIndex": 3,
    "explanation": "Env values are strings; convert with Number() when arithmetic is needed.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "main.ts has `const x: string = 42;` and runs with plain `deno run main.ts`. What happens?",
    "options": [
      "The code runs (types stripped) and prints/acts on 42, because run does not type-check by default",
      "It fails before running with a type error always",
      "It prompts to fix the type",
      "It strips the annotation and also fixes the value to a string"
    ],
    "correctIndex": 0,
    "explanation": "Type errors don't stop plain deno run; use deno check (or deno test, which checks) to catch them.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Importing `jsr:@std/assert@1` — the '@1' part means…",
    "options": [
      "Subpath named '1'",
      "Scope named 1",
      "Version range/major pin: version 1.x of @std/assert",
      "A retry count"
    ],
    "correctIndex": 2,
    "explanation": "jsr: specifiers carry semver ranges; subpaths follow the package name/version.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "`deno run --inspect-brk --allow-read main.ts` — what happens at startup?",
    "options": [
      "It runs normally and opens DevTools automatically",
      "The process pauses before executing main code, waiting for a debugger to attach",
      "It ignores the flag for TS files",
      "It attaches only after the first error"
    ],
    "correctIndex": 1,
    "explanation": "--inspect-brk breaks immediately so breakpoints can be set before logic runs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "`console.log(Deno.args)` run as `deno run main.ts a b` prints…",
    "options": [
      "['run', 'main.ts', 'a', 'b']",
      "['--allow-read']",
      "An object with named flags",
      "['a', 'b']"
    ],
    "correctIndex": 3,
    "explanation": "Positional args after the script land in Deno.args.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "`deno run --allow-net server.ts --port 9000` — the program reads 9000 from…",
    "options": [
      "Deno.args[0] as the string '9000' (args after the script)",
      "A permission flag parsing layer",
      "process.argv[2] Node-style only",
      "deno.json automatically"
    ],
    "correctIndex": 0,
    "explanation": "Post-script args are application args, not Deno CLI flags.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "`deno add jsr:@std/fs` in a fresh project updates…",
    "options": [
      "package.json only",
      "A global install under ~/.deno",
      "deno.json (imports entry like 'jsr:@std/fs@^1') and deno.lock",
      "Only the shell history"
    ],
    "correctIndex": 2,
    "explanation": "Add edits project config and locking, not global state.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Root deno.json: `{ \"workspace\": { \"members\": [\"./packages/*\"] } }` with packages/a and packages/b each having deno.json. `deno info` at root sees…",
    "options": [
      "Only the root package",
      "A workspace with members a and b sharing resolution/locking",
      "An error for nested deno.json files",
      "Two independent lockfiles"
    ],
    "correctIndex": 1,
    "explanation": "Glob members are discovered and unified under the root.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Given `deno run --allow-read=./data main.ts`, what happens on `Deno.readTextFile('./secret.txt')`?",
    "options": [
      "It succeeds because any read flag allows every path",
      "It succeeds but returns only the first line",
      "It prompts the user and grants access automatically in all cases",
      "It is denied because ./secret.txt is outside the granted ./data path"
    ],
    "correctIndex": 3,
    "explanation": "Scoped read permission covers only ./data; paths outside it raise PermissionDenied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "`import { delay } from 'jsr:@std/async/delay'` — what scheme and package does this import?",
    "options": [
      "The jsr: scheme, importing the delay module from the @std/async package on JSR",
      "An npm package named jsr:@std/async",
      "A file in a local folder named jsr:@std",
      "A Node built-in module"
    ],
    "correctIndex": 0,
    "explanation": "jsr: is Deno's native registry scheme; jsr:@std/async@1/delay (version optional when a lockfile pins it) resolves from JSR.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "jsr-publishing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "A deno.json contains `{ \"compilerOptions\": { \"strict\": true } }` plus an invalid key spelling 'strictt'. What happens on `deno check`?",
    "options": [
      "The typo key is treated as strict and everything passes",
      "Deno refuses to read any config with unknown keys",
      "Type checking reports errors and the config may warn about the unknown option; the typo does not silently enable strictness",
      "Strict mode is impossible in Deno"
    ],
    "correctIndex": 2,
    "explanation": "Unknown compilerOptions are not magic: a misspelled key simply does not take effect (Deno warns about unrecognized emit-related options).",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "`const chalk = (await import('npm:chalk@5')).default;` — what is loaded?",
    "options": [
      "A local file named chalk@5",
      "The npm package chalk version 5 via the npm: specifier, downloaded and cached by Deno",
      "The Node built-in chalk module",
      "Nothing; dynamic import of npm: is unsupported"
    ],
    "correctIndex": 1,
    "explanation": "npm: specifiers work with both static and dynamic imports, including version pins.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "`(req) => new Response(req.method === 'POST' ? 'posted' : 'nope', { status: req.method === 'POST' ? 201 : 405 })` receives a GET. What is returned?",
    "options": [
      "Status 201 with body 'posted'",
      "Status 200 with body 'ok'",
      "The handler throws because methods need --allow-net per-method",
      "Status 405 with body 'nope'"
    ],
    "correctIndex": 3,
    "explanation": "The ternary picks the GET branch: status 405 and body 'nope'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "After `const res = await fetch(url); await res.text();` a second `await res.text()` does what?",
    "options": [
      "Rejects with a TypeError because the body has already been consumed",
      "The full body again from the cache",
      "The status code as text",
      "A PermissionDenied error"
    ],
    "correctIndex": 0,
    "explanation": "Response bodies are single-consume streams; clone() before reading twice if you need both text and json.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./out.txt', 'hello');` under only --allow-read does what?",
    "options": [
      "Writes the file because read implies write",
      "Prints 'hello' to stdout",
      "Throws PermissionDenied; --allow-write is required",
      "Creates out.txt as a directory"
    ],
    "correctIndex": 2,
    "explanation": "Write operations need --allow-write.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "`console.log(new TextEncoder().encode('A')[0])` prints what?",
    "options": [
      "'A'",
      "65",
      "0",
      "233"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder UTF-8 encodes 'A' to byte 65.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "`assertEquals([1,2],[2,1])` from @std/assert does what?",
    "options": [
      "Passes because sets ignore order",
      "Returns false instead of throwing",
      "Sorts both arrays first",
      "Throws an assertion error because array order matters"
    ],
    "correctIndex": 3,
    "explanation": "assertEquals performs deep equality including order for arrays, and throws on mismatch.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "`export const unused = 1;` plus a lint run with no-unused-vars recommended rules — an unused local `const x = 1;` in a function triggers…",
    "options": [
      "A lint diagnostic for the unused variable",
      "A type error from deno check always",
      "Automatic deletion by deno lint",
      "Nothing; lint ignores variables"
    ],
    "correctIndex": 0,
    "explanation": "deno lint's recommended rules include no-unused-vars style diagnostics.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "typescript"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "A task is `\"dev\": \"deno run --watch --allow-net main.ts\"`. Starting it watches files and restarts on change because…",
    "options": [
      "deno task always watches by default",
      "Watch mode is a task-runner feature separate from run",
      "--watch is passed to deno run inside the task command",
      "The dev name enables watch automatically"
    ],
    "correctIndex": 2,
    "explanation": "Watch behaviour comes from deno run flags embedded in the task string.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Creating `new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })` under `deno run main.ts` with no flags does what on instantiation?",
    "options": [
      "Succeeds because workers inherit nothing",
      "Throws PermissionDenied for read access to w.ts; --allow-read is needed",
      "Succeeds and prints hello",
      "Starts a network server"
    ],
    "correctIndex": 1,
    "explanation": "Instantiating a local worker is like a dynamic import and needs read permission.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Code `Deno.env.get('SECRET')` run with `--allow-env=PORT` only (SECRET unset) does what?",
    "options": [
      "Returns undefined silently",
      "Returns the value because reading is free",
      "Prompts the user in all shells",
      "Throws PermissionDenied because SECRET is not in the allowed env set"
    ],
    "correctIndex": 3,
    "explanation": "Scoped env permission denies names outside the list.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Same type error, executed with `deno run --check main.ts`. Result?",
    "options": [
      "Type checking runs first and the program exits non-zero with the error before executing",
      "It runs and prints a warning only",
      "It runs after prompting",
      "It emits main.js next to the source"
    ],
    "correctIndex": 0,
    "explanation": "--check (or --check=all) gates execution on type correctness.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "deno.json for a package lacks 'exports'. Publishing with deno publish will…",
    "options": [
      "Publish all .ts files automatically",
      "Default to main.ts silently in all cases",
      "Fail/warn because entrypoints must be declared for JSR consumers",
      "Use package.json main instead"
    ],
    "correctIndex": 2,
    "explanation": "Explicit exports are required so JSR knows the public entrypoints.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "To get coverage for tests you run which pair of commands?",
    "options": [
      "deno coverage main.ts (no test run)",
      "deno test --coverage=./cov then deno coverage ./cov",
      "--inspect with a coverage flag",
      "deno lint --coverage"
    ],
    "correctIndex": 1,
    "explanation": "Coverage data is produced during test execution and reported afterwards.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Script: `console.log('hi'); Deno.exit(3); console.log('bye')`. Output and exit code?",
    "options": [
      "Prints both, exits 0",
      "Prints 'bye' then exits 3",
      "Exit code is ignored",
      "Prints 'hi', exits with code 3, never prints 'bye'"
    ],
    "correctIndex": 3,
    "explanation": "Deno.exit terminates immediately with the supplied code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "`deno eval \"1+2\"` prints…",
    "options": [
      "3",
      "'1+2' as a string",
      "It errors without an entry file",
      "The deno.json contents"
    ],
    "correctIndex": 0,
    "explanation": "eval evaluates the expression and prints its value.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Two files import '@std/assert' via import map jsr:@std/assert@1, lockfile pins 1.0.5. On a fresh clone + deno run, resolved version is…",
    "options": [
      "Latest 1.x from JSR ignoring lock",
      "An error demanding manual install",
      "1.0.5 from the lockfile",
      "Whatever is in the local cache regardless"
    ],
    "correctIndex": 2,
    "explanation": "The lockfile makes fresh clones reproducible.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Member packages/foo imports 'jsr:@scope/bar@'* where bar is sibling member packages/bar (workspace). Resolution…",
    "options": [
      "Downloads bar from JSR before checking workspace",
      "Resolves locally to the workspace member bar",
      "Fails; cross-package imports need publish",
      "Uses node_modules hoisting"
    ],
    "correctIndex": 1,
    "explanation": "Workspace specifiers link members locally during development.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "In code, `await Deno.permissions.query({ name: 'read', path: './a.txt' })` returns `{ state: 'granted' }`. What does that mean?",
    "options": [
      "The script should now call revoke() to use it",
      "Permission will be granted on the next run only",
      "The file definitely exists on disk",
      "The current process already has read permission for that path"
    ],
    "correctIndex": 3,
    "explanation": "permissions.query reports the current state ('granted', 'denied', or 'prompt') without requesting anything.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "With deno.json `{ \"imports\": { \"@std/assert\": \"jsr:@std/assert@1\" } }`, what does `import { assertEquals } from '@std/assert'` load?",
    "options": [
      "The module mapped by the import map: @std/assert version 1 from JSR",
      "An npm package named @std/assert",
      "Nothing; bare specifiers are invalid in Deno",
      "The Node built-in assert module"
    ],
    "correctIndex": 0,
    "explanation": "The imports field is an import map; the bare specifier '@std/assert' is rewritten to the configured jsr: URL.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "deno.json sets `\"imports\": { \"#utils\": \"./src/utils.ts\" }`. What does `import { helper } from '#utils'` load?",
    "options": [
      "An npm package named #utils",
      "A built-in Node module",
      "./src/utils.ts resolved relative to the config/project root",
      "Nothing; #-specifiers are invalid"
    ],
    "correctIndex": 2,
    "explanation": "Import maps can map #-prefixed specifiers to local files, a common pattern for project-internal aliases.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "modules-and-imports"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "A TypeScript file does `import _ from 'npm:lodash'` with no types shipped by lodash and no @ts-types. What does `deno check` assume?",
    "options": [
      "It errors with 'cannot find module lodash' always",
      "The import is effectively any-typed, so calls on it are not meaningfully type-checked",
      "It downloads @types/lodash automatically",
      "It infers full types from the JavaScript implementation"
    ],
    "correctIndex": 1,
    "explanation": "Untyped npm imports default to any for type checking until @ts-types or an @types dependency supplies declarations.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "typescript"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "How do you read a JSON request body inside a Deno.serve handler?",
    "options": [
      "data = req.body.json without await",
      "JSON.parse(req) synchronously",
      "req.readJson() from node:http",
      "const data = await req.json();"
    ],
    "correctIndex": 3,
    "explanation": "Fetch Request bodies are single-use streams; await req.json() parses the body as JSON.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "`await fetch('https://api.example.com/x', { method: 'POST', body: JSON.stringify({a:1}) })` without a content-type header sends the body as what?",
    "options": [
      "A string body with fetch's default text/plain-ish handling; the server may not parse it as JSON without the header",
      "Automatically application/json because the body looks like JSON",
      "No body at all; POST bodies require FormData",
      "application/x-www-form-urlencoded always"
    ],
    "correctIndex": 0,
    "explanation": "fetch does not sniff JSON string bodies; set content-type: application/json explicitly for APIs that require it.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "`for await (const e of Deno.readDir('.')) console.log(e.name)` — entries are visited in what defined order?",
    "options": [
      "Strict alphabetical order always",
      "Reverse alphabetical always",
      "Filesystem order, not guaranteed alphabetical; sort names yourself if order matters",
      "Only files, directories are skipped"
    ],
    "correctIndex": 2,
    "explanation": "readDir follows OS directory enumeration order unless you sort.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "`const c = new AbortController(); c.abort(); await fetch('https://example.com', { signal: c.signal }).catch(e => console.log(e.name))` logs what?",
    "options": [
      "TypeError",
      "AbortError",
      "PermissionDenied",
      "Nothing; fetch still completes"
    ],
    "correctIndex": 1,
    "explanation": "An aborted signal rejects fetch immediately with an error named AbortError.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "fetch-and-networking"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "A test registers a setInterval and never clears it. With default sanitizers, `deno test` typically…",
    "options": [
      "Passes silently always",
      "Automatically clears all timers between tests",
      "Hangs forever with no diagnostic",
      "Fails/reports a sanitizer error about a leaked timer/op"
    ],
    "correctIndex": 3,
    "explanation": "Timer sanitizers flag leaked intervals so tests clean up after themselves.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "After editing code, `deno fmt` runs and rewrites a .ts file's indentation/quotes. Source behaviour changes?",
    "options": [
      "No semantic change; only layout is normalized",
      "Yes, fmt optimizes runtime performance by rewriting logic",
      "Fmt removes comments always",
      "Fmt transpiles TS types away"
    ],
    "correctIndex": 0,
    "explanation": "Formatting is semantics-preserving pretty-printing.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "typescript"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "How are task commands executed on a shell?",
    "options": [
      "Directly as argv with no shell features",
      "Only as a single deno subcommand per task",
      "Through the system shell (sh/cmd semantics per platform), so pipes and && work like shell commands",
      "Via node/npm underneath"
    ],
    "correctIndex": 2,
    "explanation": "Task values are shell command strings, enabling chaining, pipes, and env assignments.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "How do workers and the main thread communicate?",
    "options": [
      "Via shared global variables",
      "Via structured-clone messages: worker.postMessage / self.postMessage and onmessage handlers",
      "Via files on disk only",
      "Via HTTP requests to localhost"
    ],
    "correctIndex": 1,
    "explanation": "Message passing clones values between threads; functions and DOM nodes cannot be cloned.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "How can a Deno project load variables from a .env file?",
    "options": [
      ".env files are never read by Deno",
      "Only Node projects read .env",
      "dotenv requires a build step",
      "Deno automatically loads .env for `deno run`/`deno test` etc. (and deno task), or you can load explicitly with std dotenv helpers"
    ],
    "correctIndex": 3,
    "explanation": "Deno loads .env automatically for run/test/task style commands unless disabled (--no-env / env flags).",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "What strictness does Deno's type checker use by default?",
    "options": [
      "Strict mode by default (like tsc strict), with Deno's defaults for lib and target",
      "Loose mode where everything is any",
      "No checking of any kind by default in the editor",
      "Strict only inside Deno Deploy"
    ],
    "correctIndex": 0,
    "explanation": "Deno enables strict TypeScript checking out of the box; mis-typed code surfaces in editor and deno check.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "What must a deno.json for publishing to JSR contain?",
    "options": [
      "Only a main.ts file; metadata is read from GitHub",
      "A package.json with publishConfig",
      "name and version fields (e.g. \"name\": \"@myscope/pkg\", \"version\": \"1.0.0\") and exports mapping entry points",
      "Private=true to publish publicly"
    ],
    "correctIndex": 2,
    "explanation": "JSR publishing relies on deno.json name/version/exports; deno publish validates the package.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What does `deno coverage` report?",
    "options": [
      "CPU profiles",
      "Line/function coverage collected from `deno test --coverage` runs (lcov/text output)",
      "Type error counts",
      "Bundle sizes"
    ],
    "correctIndex": 1,
    "explanation": "Coverage tooling measures which lines tests executed, guiding test improvements.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "What does Deno.exit(code) do?",
    "options": [
      "Gracefully drains servers and promises first",
      "Only exits the current worker",
      "Returns a promise you must await",
      "Terminates the process immediately with the given exit code (default semantics per docs)"
    ],
    "correctIndex": 3,
    "explanation": "exit is abrupt process termination; prefer letting the event loop drain for graceful shutdown.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "workers"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What does `deno cache` do?",
    "options": [
      "Downloads/caches dependencies for given entrypoints without running them",
      "Clears the cache (that's deno cache --reload semantics elsewhere)",
      "Compiles to a binary",
      "Runs tests with coverage"
    ],
    "correctIndex": 0,
    "explanation": "Pre-caching speeds cold starts and CI image builds.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "What does deno.lock guarantee?",
    "options": [
      "That code is virus-scanned",
      "Exact byte content of remote files forever",
      "Reproducible resolution: the same graph versions on every install/run (verify with --frozen-style workflows in CI)",
      "Type correctness"
    ],
    "correctIndex": 2,
    "explanation": "Locking pins versions/hashes so builds are reproducible and tamper-evident.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Do workspace members share a lockfile?",
    "options": [
      "Each member has an independent lockfile",
      "Yes, the root deno.lock pins the whole workspace's dependencies",
      "Members cannot share dependencies",
      "Lockfiles are per-file"
    ],
    "correctIndex": 1,
    "explanation": "A single root lockfile keeps monorepo builds reproducible.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "How can file permissions be scoped to only part of the filesystem?",
    "options": [
      "Permissions cannot be scoped, they are all-or-nothing",
      "Use --allow-read=all-files",
      "Scoping is done only through Deno.permissions.request()",
      "Pass paths with the flags, for example --allow-read=./data or --allow-read=/tmp/demo.txt"
    ],
    "correctIndex": 3,
    "explanation": "Granular permission flags accept paths or hosts, so `--allow-read=./data` permits reads under that directory and denies others.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "How does import.meta.url behave in a Deno module?",
    "options": [
      "It is the URL of the current module file, useful for resolving nearby files and workers",
      "It is always the URL of deno.json",
      "It contains the CLI flags the process was started with",
      "It is only defined in browsers"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.url follows the web standard: each module knows its own URL, and new URL('./x', import.meta.url) resolves relative to it.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "workers"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What does the 'imports' field in deno.json do?",
    "options": [
      "It lists files to import before main.ts runs",
      "It declares npm packages to install globally",
      "It is an import map mapping bare specifiers to URLs or paths",
      "It restricts which modules may be imported at all"
    ],
    "correctIndex": 2,
    "explanation": "The imports import-map lets projects use short names like '@std/assert' that resolve to concrete jsr:, npm:, or https: specifiers.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "modules-and-imports"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Why might a Node library need --allow-* permissions when run under Deno?",
    "options": [
      "Node libraries ignore permissions entirely",
      "Because Deno's permission model still gates capabilities such as fs, net, env, and subprocesses used by the library",
      "Permissions are only for TypeScript files",
      "npm packages always run with --allow-all"
    ],
    "correctIndex": 1,
    "explanation": "Compatibility does not remove the sandbox: Node-style fs or net calls are still checked against granted permissions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "What does Deno.serve return?",
    "options": [
      "The port number as a plain number only",
      "A Promise that resolves when the server stops",
      "Nothing; it blocks forever with no handle",
      "A server object (Deno.HttpServer / Server-like) with properties such as addr and a shutdown() method"
    ],
    "correctIndex": 3,
    "explanation": "serve returns a handle exposing the bound address and shutdown(), enabling graceful termination in tests and embedding.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Why might a fetch() call reject in Deno even to a valid URL?",
    "options": [
      "Network errors such as DNS failure, refused connection, or TLS problems reject the promise",
      "Because HTTP 404 responses reject fetch",
      "Because fetch requires --allow-read for HTTPS",
      "Because fetch is synchronous in Deno"
    ],
    "correctIndex": 0,
    "explanation": "fetch rejects only on network-level failures; HTTP statuses resolve normally with res.status set.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Why prefer streaming (Deno.open/read,iter over chunks) for very large files?",
    "options": [
      "Streaming is always faster for tiny files",
      "readTextFile cannot read files over 1 KB",
      "It bounds memory use by processing chunks instead of loading the whole file at once",
      "Streams are required for .txt files"
    ],
    "correctIndex": 2,
    "explanation": "Chunked reads avoid holding entire files in memory, which matters for large inputs.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What does AbortController provide?",
    "options": [
      "Force-killing the whole process",
      "An AbortSignal that can cancel fetch requests, timers helpers, and other async operations cooperatively",
      "A replacement for try/catch around all code",
      "Permission granting"
    ],
    "correctIndex": 1,
    "explanation": "Passing signal to fetch (or std async helpers) lets callers cancel work; aborted operations reject with AbortError.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "fetch-and-networking"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "What filename patterns does `deno test` discover by default?",
    "options": [
      "Only files literally named test.ts",
      "Every .ts file in the project",
      "Only files under a tests/ folder",
      "Files ending in _test.ts/_test.js and *.test.ts/*.test.js (plus testdata rules etc.)"
    ],
    "correctIndex": 3,
    "explanation": "Discovery follows *_test.* / *.test.* conventions so plain `deno test` finds your suites.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "deno-json"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Can deno lint use custom lint rules?",
    "options": [
      "Yes, via lint plugins (unstable lint plugin support) and recommended/repo rule sets",
      "No custom rules are possible in any form",
      "Custom rules require replacing deno lint with ESLint",
      "Plugins run as part of deno fmt"
    ],
    "correctIndex": 0,
    "explanation": "Deno supports lint plugins for project-specific rules alongside built-in rules.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "What does `deno task` with no arguments do?",
    "options": [
      "Runs the first task automatically",
      "Errors because a task name is required",
      "Lists the available tasks defined for the project",
      "Starts the dev server"
    ],
    "correctIndex": 2,
    "explanation": "Bare `deno task` prints available task names, handy for discovery.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Do workers share memory/global state with the main thread?",
    "options": [
      "Yes; globals are shared automatically",
      "No; each worker has its own global scope and event loop",
      "Only `var` globals are shared",
      "SharedArrayBuffer is the default sharing mechanism"
    ],
    "correctIndex": 1,
    "explanation": "Isolation is the point: state must be sent through messages (or explicit shared buffers).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "What is DENO_DIR used for?",
    "options": [
      "It sets the working directory",
      "It is a permission flag",
      "It names the main entry file",
      "It overrides the directory where Deno stores its cache (modules, npm cache, etc.)"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR relocates the global cache, useful in CI and sandboxed environments.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "How are declaration files handled for untyped JS modules in Deno?",
    "options": [
      "Via @ts-self-types in the JS file or @ts-types at the import site pointing to a .d.ts",
      "Deno auto-picks sibling .d.ts files like tsc does",
      "Types are never assignable to JS imports",
      "Only JSR packages may ship types"
    ],
    "correctIndex": 0,
    "explanation": "Unlike tsc, Deno does not guess sibling .d.ts files; you say where types live.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "What does `deno publish` do?",
    "options": [
      "Deploys to Deno Deploy production",
      "Bundles everything into one JS file for npm",
      "Type-checks, lints, dry-runs, and publishes the package described by deno.json to JSR (with --dry-run to preview)",
      "Pushes code to GitHub"
    ],
    "correctIndex": 2,
    "explanation": "deno publish prepares and uploads the package to JSR, running checks first.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "cli-tooling"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "How is coverage collected in Deno?",
    "options": [
      "Coverage is always on with no flags",
      "deno test --coverage runs tests instrumented, then `deno coverage <dir>` prints reports (optionally lcov)",
      "Only manual counters in code work",
      "Coverage requires an external Istanbul setup"
    ],
    "correctIndex": 1,
    "explanation": "Built-in coverage integrates with the test runner and emits standard reports.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "When does a Deno process exit naturally?",
    "options": [
      "Immediately after main script's synchronous code",
      "Only when Deno.exit is called",
      "When the first promise resolves",
      "When the event loop has no pending work (timers, servers, ops) keeping it alive"
    ],
    "correctIndex": 3,
    "explanation": "Pending servers/timers keep processes alive, which is why test sanitizers flag leaks.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "What does `deno eval` do?",
    "options": [
      "Evaluates a JavaScript/TypeScript expression/string passed on the command line and prints the result",
      "Evaluates performance benchmarks",
      "Runs the project's test suite",
      "Compiles deno.json"
    ],
    "correctIndex": 0,
    "explanation": "deno eval is handy for quick one-off expressions (with permissions as needed).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "What is vendoring in Deno (`deno vendor`)?",
    "options": [
      "Uploading deps to JSR",
      "Installing npm globally",
      "Copying dependency source into a local vendor/ directory so runs need no network/cache",
      "Deleting the cache"
    ],
    "correctIndex": 2,
    "explanation": "Vendoring suits offline/air-gapped builds; deno.json points at vendor mappings.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "How can workspace members depend on each other as packages?",
    "options": [
      "Only via relative file imports across packages",
      "Via jsr: workspace specifiers / workspace package names resolved locally (plan/link semantics)",
      "Through npm link manually",
      "They cannot depend on each other"
    ],
    "correctIndex": 1,
    "explanation": "Workspace member specifiers resolve to sibling packages without publishing first.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing",
      "modules-and-imports"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "What happens when code without the needed permission tries a protected operation and no prompt can grant it?",
    "options": [
      "It silently runs with reduced functionality",
      "It automatically restarts with --allow-all",
      "It returns undefined without any error",
      "It throws a PermissionDenied error (a DOMException named NotAllowedError in newer APIs)"
    ],
    "correctIndex": 3,
    "explanation": "Denied permission operations fail loudly with a permission error, which the program can catch but which does not secretly succeed.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What is a bare specifier such as 'lodash' or '@std/assert' in Deno?",
    "options": [
      "A specifier with no scheme or path prefix that must be resolved via an import map, jsr:/npm: shorthand handling, or a package.json dependency",
      "A file in the current directory with that exact name",
      "A URL that Deno fetches from example.com",
      "An invalid import that always throws"
    ],
    "correctIndex": 0,
    "explanation": "Bare specifiers are resolved through import maps and dependency configuration rather than as relative paths.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "How does Deno locate configuration for a file in a nested folder?",
    "options": [
      "It only reads deno.json from the current directory",
      "Configuration must be passed with a flag every run",
      "It searches upward from the file (or working directory) for the nearest deno.json / deno.jsonc / package.json",
      "It merges every deno.json on the whole disk"
    ],
    "correctIndex": 2,
    "explanation": "Deno discovers config by walking up directories, so nested projects can have their own deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What is the role of package.json in a Deno project?",
    "options": [
      "It is ignored and causes an error",
      "It can declare npm dependencies and scripts that Deno reads and honors",
      "It replaces main.ts as the entry point",
      "It stores Deno permission flags"
    ],
    "correctIndex": 1,
    "explanation": "Deno reads package.json for dependencies and scripts, so hybrid Node/Deno projects work.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "deno-json"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "How are request bodies and responses modeled in Deno.serve?",
    "options": [
      "Only with callback-style chunk writes like Node's res.write",
      "Only JSON strings are allowed as bodies",
      "Responses must be written to files first",
      "With standard web streams and BodyInit values: strings, Uint8Array, Blob, URLSearchParams, FormData, and ReadableStream"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve speaks Fetch standards, so response bodies can be any BodyInit including streams.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What is Deno.connect used for versus fetch?",
    "options": [
      "Raw TCP/UDP connections (and TLS via connectTls), while fetch speaks HTTP",
      "Serving HTTP requests",
      "Reading files over the network",
      "Resolving jsr: specifiers"
    ],
    "correctIndex": 0,
    "explanation": "Deno.connect gives low-level socket access; application HTTP normally uses fetch on the client and Deno.serve on the server.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "What is the standard web Streams model in Deno?",
    "options": [
      "Callback chunk events only, like old Node streams",
      "Streams exist only for HTTP",
      "ReadableStream/WritableStream/TransformStream with readers and writers, compatible with Fetch bodies",
      "Deno replaces streams with synchronous reads"
    ],
    "correctIndex": 2,
    "explanation": "Deno implements the WHATWG streams APIs used by fetch and Deno.serve, plus async iteration.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Which APIs convert between strings and UTF-8 bytes in Deno?",
    "options": [
      "Buffer.from is required for all conversions",
      "TextEncoder (string to Uint8Array) and TextDecoder (bytes to string)",
      "JSON.stringify handles bytes",
      "Only node:util TextEncoder exists, globals do not"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder/TextDecoder are the standard web way to move between text and bytes.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Can Deno tests be async?",
    "options": [
      "No; test functions must be synchronous",
      "Async tests need a special flag",
      "Async steps require node:test sync API",
      "Yes; Deno.test callbacks may return a Promise and the runner awaits them"
    ],
    "correctIndex": 3,
    "explanation": "Async test functions are awaited by the runner, enabling fetch, fs, and server tests.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "What is the difference between deno lint's recommended rules and formatting?",
    "options": [
      "Lint catches correctness/style smells (e.g. no-unused-vars); fmt only normalizes layout",
      "Lint also rewrites whitespace by default in all cases",
      "Fmt reports unused variables",
      "There is no overlap concern; they are independent concepts with distinct jobs"
    ],
    "correctIndex": 0,
    "explanation": "Lint is semantic/style diagnostics; fmt is deterministic pretty-printing — teams run both.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Can one task depend on another?",
    "options": [
      "Only via a dependsOn field in deno.json",
      "Tasks cannot call other tasks",
      "Yes, by invoking `deno task <other>` inside a task command (composition via shell)",
      "Dependencies require a separate make-like tool"
    ],
    "correctIndex": 2,
    "explanation": "Composition is done by shelling out to deno task from within a task string.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "What permissions does a worker have by default in Deno?",
    "options": [
      "Workers always get --allow-all",
      "It inherits the main thread's permissions unless restricted via the deno.permissions worker option",
      "Workers have no permissions ever",
      "Permissions are set in the worker file only"
    ],
    "correctIndex": 1,
    "explanation": "Inheritance with optional restriction (including 'none' or granular lists) is the model.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "How should secrets be supplied to a Deno program?",
    "options": [
      "Hard-coded in deno.json tasks",
      "As string literals in main.ts",
      "In comments in the README",
      "Via environment variables (from the host/CI/.env locally), never hard-coded in source that gets committed"
    ],
    "correctIndex": 3,
    "explanation": "Env vars keep secrets out of version control; .env files themselves should not be committed.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "deno-json"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Which TypeScript features that need code generation does Deno support when running?",
    "options": [
      "Runtime-affecting features such as enums and namespaces work because Deno transpiles rather than only erasing types",
      "Only erasable syntax is supported, enums fail",
      "Enums require --unstable-ts flag",
      "Namespaces are banned in Deno"
    ],
    "correctIndex": 0,
    "explanation": "Deno runs full TypeScript semantics, unlike Node's type-stripping-only mode for some features.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Why does JSR require TypeScript types for packages?",
    "options": [
      "For documentation generation only",
      "Types are optional decoration on JSR",
      "JSR packages are TypeScript-first: published modules must type-check and ship declarations so consumers get types",
      "JSR converts JS to TS automatically"
    ],
    "correctIndex": 2,
    "explanation": "Requiring types keeps the ecosystem typed end-to-end, checked at publish time.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Can workers be debugged in Deno?",
    "options": [
      "Workers cannot be debugged at all",
      "Yes; workers appear as separate inspect targets/threads when debugging flags are used",
      "Only by adding console.log postMessage tracing",
      "Workers run in the debugger of the parent automatically merged"
    ],
    "correctIndex": 1,
    "explanation": "Modern Deno exposes each worker as its own debug target/thread.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "workers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "What are unstable features in Deno?",
    "options": [
      "Features only in Deno Deploy",
      "Anything not in browsers",
      "Stable APIs with extra docs",
      "Preview APIs gated behind --unstable-* flags (or deno.json unstable lists) that may change without notice"
    ],
    "correctIndex": 3,
    "explanation": "Unstable flags opt into not-yet-stable surface; production code should treat them as moving targets.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "What does `deno compile` produce?",
    "options": [
      "A standalone executable binary bundling the script and runtime",
      "A dist folder of .js files",
      "An npm tarball",
      "A Docker image"
    ],
    "correctIndex": 0,
    "explanation": "Compiled binaries run without a Deno install, respecting the same permission defaults you bake/grant at runtime.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "How does Deno cache differ from node_modules by default?",
    "options": [
      "Deno always creates node_modules identical to npm",
      "There is no cache; downloads every run",
      "Modules/npm packages live in a global cache (DENO_DIR); node_modules appears with package.json or nodeModulesDir settings",
      "Cache is inside the project by default"
    ],
    "correctIndex": 2,
    "explanation": "Global-cache mode keeps projects clean while still supporting node_modules interop when needed.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "npm-and-node-compat",
      "environment"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "What config can be shared from the workspace root?",
    "options": [
      "Only the root README",
      "Tasks, compiler options, lint/fmt settings, and import maps defined at the root apply per discovery/merge rules",
      "Nothing; members are fully isolated configs",
      "Permissions for deno run (those stay CLI flags)"
    ],
    "correctIndex": 1,
    "explanation": "Root configuration reduces duplication across members while nearest-config discovery still applies.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Task command `deno lint && deno fmt --check` fails lint. What happens to the fmt part?",
    "options": [
      "Both always run regardless",
      "Fmt runs first automatically",
      "The task retries lint three times",
      "It does not run because && short-circuits on non-zero exit"
    ],
    "correctIndex": 3,
    "explanation": "Shell && semantics apply: a failing command stops the chain (exit code propagates).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "A worker created with deno: { permissions: 'none' } tries Deno.readTextFile. Result?",
    "options": [
      "PermissionDenied inside the worker",
      "It inherits read from the parent anyway",
      "It reads via the main thread proxy",
      "The worker is never created"
    ],
    "correctIndex": 0,
    "explanation": "permissions: 'none' removes all capabilities from that worker.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "A .env file in the project root contains `PORT=8080`, and main.ts does Deno.env.get('PORT') run via deno run --allow-env. Result?",
    "options": [
      "undefined; .env is only for Node",
      "Error: .env not allowed",
      "'8080', because Deno auto-loads .env (unless disabled)",
      "'PORT=8080' including the key"
    ],
    "correctIndex": 2,
    "explanation": "Auto-loaded .env values populate the environment for the process.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "`deno check` on a clean project exits with which code?",
    "options": [
      "1",
      "0",
      "2",
      "It prints all files and exits 124"
    ],
    "correctIndex": 1,
    "explanation": "Success is exit 0; failures are non-zero, suitable for CI gating.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "`deno publish --dry-run` does what?",
    "options": [
      "Deploys a dry server",
      "Deletes the local package",
      "Publishes to npm instead of JSR",
      "Runs publish checks and shows what would be published without uploading"
    ],
    "correctIndex": 3,
    "explanation": "Dry-run validates and previews a publish safely before committing to it.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "cli-tooling"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "A failing test's stack shows util.ts line 12 but the bug is in main.ts line 3 calling it. The trace indicates…",
    "options": [
      "The throw originated at util.ts:12, called from main.ts:3",
      "Only main.ts matters",
      "Line numbers are stripped-JS offsets",
      "TypeScript traces are fabricated"
    ],
    "correctIndex": 0,
    "explanation": "Follow the stack from innermost frame outward to find the call site.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "A script sets a 60s setInterval and reaches the end of top-level code. Process behaviour?",
    "options": [
      "It exits immediately after top-level code",
      "It exits after 1s by default",
      "It stays alive firing the interval until killed/cleared, because a pending timer keeps the loop busy",
      "Node-style unref is automatic"
    ],
    "correctIndex": 2,
    "explanation": "Live timers/sockets are pending work that prevents natural exit.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "`deno check main.ts` exits 1 due to a type error. `deno run main.ts` (same file) would…",
    "options": [
      "Also exit 1 before running",
      "Still run the program, since plain run strips types without full checking",
      "Never run .ts without check passing",
      "Prompt to fix types"
    ],
    "correctIndex": 1,
    "explanation": "Run/check separation: check is the gate, run is execution.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "typescript"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Network is unavailable but deps were cached. `deno run main.ts`…",
    "options": [
      "Always fails offline",
      "Re-downloads only headers",
      "Requires --allow-net exemptions",
      "Works from cache for already-downloaded modules"
    ],
    "correctIndex": 3,
    "explanation": "Cached graphs run offline; new uncached specifiers would fail.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Running `deno test` at the workspace root discovers…",
    "options": [
      "Tests across workspace members (subject to config/exclusions)",
      "Only root-level *_test.ts files",
      "Tests only in the first member",
      "Nothing; workspaces disable discovery"
    ],
    "correctIndex": 0,
    "explanation": "Root invocations cover the workspace graph, members can also be run individually.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "testing"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "A program runs with `--allow-net=api.example.com` and fetches `https://other.example.com/data`. What happens?",
    "options": [
      "The fetch succeeds because --allow-net with any value allows all hosts",
      "The host list only affects servers, not fetch",
      "The fetch fails with a permission error because that host is not allowed",
      "The request is redirected automatically to api.example.com"
    ],
    "correctIndex": 2,
    "explanation": "Host-scoped net permission allows only listed hosts; other hosts are denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "`const mod = await import('./lazy.ts'); console.log(typeof mod.default);` — when is lazy.ts loaded?",
    "options": [
      "At parse time before any top-level code runs",
      "When the dynamic import() call executes, not when the file first starts",
      "Only if --allow-net is passed",
      "Never, dynamic imports are unsupported in Deno"
    ],
    "correctIndex": 1,
    "explanation": "Dynamic import() loads the module on demand, which enables code-splitting and lazy loading.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "In a workspace, a member folder has its own deno.json with tasks and the root has deno.json too. Running `deno task build` inside the member folder uses which tasks?",
    "options": [
      "Always the root deno.json tasks, member tasks are ignored",
      "Both task sets merged with root winning conflicts",
      "An error because two deno.json files cannot coexist",
      "The nearest deno.json's tasks (the member's), with workspace config applying per Deno's discovery rules"
    ],
    "correctIndex": 3,
    "explanation": "Config discovery uses the nearest deno.json, and workspaces layer member configuration intentionally.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "A project has package.json with `\"scripts\": { \"test\": \"echo hi\" }\"`. Running `deno task test` does what?",
    "options": [
      "It runs the package.json script's command",
      "It errors because tasks only come from deno.json",
      "It runs deno test on *_test.ts files",
      "It first converts the project to deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Deno task also honors package.json scripts, easing migration from Node projects.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "A handler does `return new Response(null, { status: 204 })`. What does the client receive?",
    "options": [
      "A 200 with body 'null'",
      "An automatic JSON error payload",
      "204 No Content with an empty body",
      "A redirect to /"
    ],
    "correctIndex": 2,
    "explanation": "Status 204 means no content; a null body produces exactly that.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "A fetch to a host not in --allow-net=example.com throws what kind of error?",
    "options": [
      "An HTTP 403 response from the host",
      "A permission error (NotAllowedError/PermissionDenied) before any request is sent",
      "A DNS TypeError only",
      "It silently uses a proxy"
    ],
    "correctIndex": 1,
    "explanation": "Permission checks happen locally first: disallowed hosts never reach the network.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "`const bytes = await Deno.readFile('./img.png'); console.log(bytes instanceof Uint8Array)` prints what?",
    "options": [
      "false; it returns a string",
      "false; it returns a Blob",
      "It prints the decoded image text",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "readFile returns raw bytes as Uint8Array; readTextFile is the string variant.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "`new URLSearchParams('a=1&b=two').get('b')` returns what?",
    "options": [
      "'two'",
      "'b=two'",
      "null",
      "['two']"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams parses query strings into key/value access.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "How do you run only tests matching a name pattern?",
    "options": [
      "deno test --only-name adds",
      "grep in the test file",
      "deno test --filter 'adds' (name substring/regex filter)",
      "Setting an env var DENO_FILTER only"
    ],
    "correctIndex": 2,
    "explanation": "--filter selects tests by name, speeding up focused runs.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "A file has badly spaced code and `deno lint file.ts` is run (no fix flags). The file on disk afterwards is…",
    "options": [
      "Reformatted automatically",
      "Unchanged; lint reports diagnostics only",
      "Deleted if lint fails",
      "Converted to .js"
    ],
    "correctIndex": 1,
    "explanation": "Lint does not rewrite formatting; that's deno fmt's job.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "`deno task` (no args) in a project with tasks dev/build/test prints what?",
    "options": [
      "Runs dev immediately",
      "An error listing missing deno.json",
      "The contents of deno.lock",
      "A list of the defined task names"
    ],
    "correctIndex": 3,
    "explanation": "No-arg deno task is a discovery/listing command.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "`worker.terminate()` while the worker is computing does what?",
    "options": [
      "Immediately stops the worker thread",
      "Queues a graceful finish message",
      "Restarts the worker",
      "Closes the main thread"
    ],
    "correctIndex": 0,
    "explanation": "terminate() is abrupt: the worker stops at once without finishing current work.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "`Deno.env.has('MISSING')` when MISSING is not set returns…",
    "options": [
      "undefined",
      "It throws NotFound",
      "false",
      "Empty string"
    ],
    "correctIndex": 2,
    "explanation": "has() is the boolean presence check; get() returns undefined for missing.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "JS file add.js has `// @ts-check` and reassigns a string var to a number. `deno check add.js` does what?",
    "options": [
      "Ignores .js files always",
      "Reports a type error for that file",
      "Errors because @ts-check is Node-only",
      "Runs add.js"
    ],
    "correctIndex": 1,
    "explanation": "The @ts-check pragma opts a JS file into checking.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Adding a dependency with `deno add jsr:@std/async` updates what?",
    "options": [
      "package.json dependencies only",
      "A global npm install",
      "node_modules/.bin",
      "deno.json imports/dependencies and the lockfile with the resolved jsr: specifier"
    ],
    "correctIndex": 3,
    "explanation": "deno add manages deno.json (or package.json in npm projects) and locking automatically.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Module import fails with 'Cannot find module https://...' offline after a cache clear. First diagnostic command?",
    "options": [
      "deno info main.ts to inspect resolution and cache state",
      "deno fmt main.ts",
      "deno publish --dry-run",
      "Adding --allow-all"
    ],
    "correctIndex": 0,
    "explanation": "Info reveals what Deno resolved and where it looked, separating network vs specifier problems.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "modules-and-imports"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "`const out = await new Deno.Command('echo', { args: ['hi'] }).output(); console.log(new TextDecoder().decode(out.stdout).trim())` under --allow-run prints…",
    "options": [
      "It throws because Command is removed in Deno 2",
      "It prints the exit code 0",
      "hi",
      "It needs --allow-all"
    ],
    "correctIndex": 2,
    "explanation": "Deno.Command is the current subprocess API; output() resolves with status/stdout/stderr.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "`deno cache main.ts` before deploying does what?",
    "options": [
      "Executes main.ts top-level code",
      "Pre-downloads main.ts's dependency graph into the cache",
      "Type-checks only",
      "Starts the server briefly"
    ],
    "correctIndex": 1,
    "explanation": "Cache priming avoids first-run downloads in restricted/offline deploys.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "`deno vendor` then running with --offline-style vendored config makes the app rely on…",
    "options": [
      "The global cache still",
      "npm registry at runtime",
      "JSR servers",
      "The vendor/ directory copies instead of network/cache"
    ],
    "correctIndex": 3,
    "explanation": "Vendoring relocates dependency source into the repo for hermetic builds.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "A member's deno.json overrides fmt lineWidth differently from root. Running deno fmt inside the member uses…",
    "options": [
      "The member's (nearest) fmt settings",
      "Always root settings",
      "Merges by taking the larger width",
      "An error on conflicting config"
    ],
    "correctIndex": 0,
    "explanation": "Nearest config wins for the file's project context.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "`Deno.permissions.request({ name: 'env' })` is called in a terminal with no --allow-env flag. What can happen?",
    "options": [
      "It always resolves to granted",
      "It always throws TypeError",
      "It prompts the user, and resolves to granted only if the user approves",
      "It edits deno.json to add the permission permanently"
    ],
    "correctIndex": 2,
    "explanation": "request() may prompt in an interactive session; the answer depends on the user, and in non-interactive runs it may resolve to denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "`console.log(import.meta.resolve('./worker.ts'))` in /home/app/main.ts prints what kind of value?",
    "options": [
      "The relative string './worker.ts' unchanged",
      "An absolute file URL string such as 'file:///home/app/worker.ts'",
      "A Blob object containing the file",
      "The contents of worker.ts"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.resolve returns the fully resolved absolute URL for a specifier relative to the current module.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "`deno fmt` formats a .ts file, but a file stays unformatted. A likely deno.json cause is what?",
    "options": [
      "deno.json cannot affect formatting",
      "Fmt only formats files listed under tasks",
      "The file needs --allow-read to be formatted by the CLI itself",
      "The file path is excluded via fmt.exclude or a .gitignore/.denoignore-style exclusion"
    ],
    "correctIndex": 3,
    "explanation": "Exclude settings in deno.json (fmt.exclude) and ignore files control which files deno fmt touches.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Code requires a CommonJS npm package that uses require() internally. Under Deno it generally works because…",
    "options": [
      "Deno's npm layer supports loading CJS packages (including their require calls) through its compatibility implementation",
      "Deno rewrites require to import at the source level",
      "CJS packages can never run in Deno",
      "The user must add --allow-all for CJS to load"
    ],
    "correctIndex": 0,
    "explanation": "Deno's npm compatibility handles CommonJS packages, though permissions for whatever the package does still apply.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "`const server = Deno.serve(...); console.log(server.addr.port); await server.shutdown();` — what does shutdown do?",
    "options": [
      "It deletes the handler function",
      "It closes only the current request",
      "It gracefully stops the server so the process can exit (after draining handled requests per its semantics)",
      "It restarts the server on a new port"
    ],
    "correctIndex": 2,
    "explanation": "shutdown() closes the listening server, which tests commonly use to clean up before exiting.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "testing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "How do you read a fetch response as JSON?",
    "options": [
      "const data = (await fetch(url)).body.json synchronous",
      "const data = await (await fetch(url)).json();",
      "JSON.parse(await fetch(url))",
      "res.json is a property, no call needed"
    ],
    "correctIndex": 1,
    "explanation": "json() is an async method on Response that consumes and parses the body.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Piping a file stream to stdout with `await file.readable.pipeTo(Deno.stdout.writable)` under --allow-read does what?",
    "options": [
      "Prints the filename only",
      "Requires --allow-write for stdout",
      "Throws because Deno.stdout has no writable stream",
      "Copies the file contents to stdout chunk by chunk"
    ],
    "correctIndex": 3,
    "explanation": "Deno.stdout.writable is a WritableStream, so web-stream piping works directly.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "`console.log(typeof crypto.randomUUID())` in Deno prints what?",
    "options": [
      "string",
      "undefined; Web Crypto needs an unstable flag",
      "function",
      "object needing permissions"
    ],
    "correctIndex": 0,
    "explanation": "crypto.randomUUID is a standard global returning a string.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "environment"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "In a test, `assertThrows(() => { throw new Error('x'); })` passes when…",
    "options": [
      "The callback returns normally",
      "The error is printed to console",
      "The callback throws (any error by default), and it fails if nothing is thrown",
      "assertThrows only checks return values"
    ],
    "correctIndex": 2,
    "explanation": "assertThrows verifies throwing behaviour; no throw is a failure.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "jsr-publishing"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "deno.json sets fmt options lineWidth 100. Running `deno fmt` then…",
    "options": [
      "Ignores the setting; width is fixed at 80",
      "Wraps long lines according to the configured width where the formatter applies it",
      "Sets the HTTP server port",
      "Changes test timeouts"
    ],
    "correctIndex": 1,
    "explanation": "fmt options in deno.json (lineWidth, indentWidth, quotes, semiColons) drive the formatter.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "A build task needs two steps: `deno build ...` then echo. A correct composition is…",
    "options": [
      "A special multi-command array field",
      "Only one command is ever allowed per task",
      "Tasks must be .ts files",
      "\"build\": \"deno run build.ts && echo done\" (shell chaining in one command string)"
    ],
    "correctIndex": 3,
    "explanation": "Task strings are shell scripts; chain commands with && or ;.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Inside a worker, `self.close()` does what?",
    "options": [
      "Ends the worker's own scope/execution (the worker thread finishes)",
      "Closes the main process",
      "Closes the parent's listeners",
      "Terminates all workers"
    ],
    "correctIndex": 0,
    "explanation": "self.close() shuts down that worker from within, similar to exiting its script.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "`Deno.env.set('X','1'); Deno.env.get('X')` under --allow-env prints…",
    "options": [
      "undefined; set does not affect get",
      "It throws because env is read-only",
      "'1'",
      "'X'"
    ],
    "correctIndex": 2,
    "explanation": "set mutates the process environment and get observes it.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Importing untyped.js from TS with `// @ts-types='./add.d.ts'` above the import makes the checker…",
    "options": [
      "Automatically strip types from add.js",
      "Use add.d.ts declarations for that import",
      "Download types from npm always",
      "Require --allow-read at check time in all cases"
    ],
    "correctIndex": 1,
    "explanation": "@ts-types points the checker at declarations for an untyped module.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "A published module uses a relative import without extension './util' (no .ts). Publish/check outcome?",
    "options": [
      "Publish rewrites it to ./util.ts automatically",
      "JSR fills in extensions at serve time",
      "Only consumers' editors warn",
      "It fails type-check/publish validation because Deno specifiers need real extensions"
    ],
    "correctIndex": 3,
    "explanation": "Extensionless relative imports break Deno module resolution and publish checks catch them.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Coverage report shows a branch at 0% with lines never executed. Best next step?",
    "options": [
      "Add a test exercising that branch (or delete dead code if truly unreachable)",
      "Add --allow-all so lines run",
      "Run deno fmt to execute lines",
      "Ignorable; coverage affects runtime speed"
    ],
    "correctIndex": 0,
    "explanation": "Uncovered lines indicate missing tests or dead code worth addressing.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Code uses an API requiring --unstable-kv without the flag. Typical result?",
    "options": [
      "Silently works because unstable flags are cosmetic",
      "Automatically enables itself in deno.json",
      "A runtime/type error indicating the unstable feature is not enabled",
      "Falls back to localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Unstable surfaces are gated; enable via flag or deno.json unstable array per feature.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "`deno init my-app` creates my-app containing typically…",
    "options": [
      "Only a README",
      "deno.json, a main entrypoint (main.ts), and a test stub such as main_test.ts",
      "node_modules and package-lock.json",
      "A compiled binary"
    ],
    "correctIndex": 1,
    "explanation": "Init scaffolds the standard starter layout for immediate deno run/test.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "A dependency URL returns different content under the same specifier with no lockfile change. Deno detects this how?",
    "options": [
      "Silently swaps content",
      "Compares timestamps only",
      "Only in --frozen mode does it matter",
      "Integrity hashes in the lockfile mismatch and Deno errors/refuses until updated"
    ],
    "correctIndex": 3,
    "explanation": "Lockfile hashes guard against silent upstream changes to pinned specifiers.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Root lockfile exists but a member adds a new jsr: dep via deno add inside the member. The lock update lands in…",
    "options": [
      "The workspace root deno.lock",
      "A new packages/<member>/deno.lock",
      "package-lock.json",
      "Nowhere until publish"
    ],
    "correctIndex": 0,
    "explanation": "Workspace locking is centralized at the root.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What is the purpose of --allow-env, --allow-run, and --allow-sys?",
    "options": [
      "They control only the Deno version printed by --version",
      "They enable TypeScript strict checking",
      "They grant access to environment variables, spawning subprocesses, and system information respectively",
      "They are required before any JavaScript can run"
    ],
    "correctIndex": 2,
    "explanation": "Each capability is separate: --allow-env for Deno.env, --allow-run for Deno.Command and child processes, and --allow-sys for system details such as uid and hostname.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "When does Deno download and cache remote modules?",
    "options": [
      "Only during `deno publish`",
      "On demand when they are first imported (or via deno cache), storing them in the local module cache",
      "Never; every run re-downloads from scratch with no cache",
      "Only if the module is listed in package.json"
    ],
    "correctIndex": 1,
    "explanation": "Deno caches downloaded modules so later runs are fast and can even work offline for cached code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "What is deno.lock for, and how is it normally maintained?",
    "options": [
      "It is hand-edited to change versions",
      "It stores compiled JavaScript output",
      "It replaces deno.json entirely",
      "It pins resolved dependency versions; Deno creates and updates it automatically rather than by hand"
    ],
    "correctIndex": 3,
    "explanation": "The lockfile records exact resolutions for reproducible installs; let Deno manage it instead of editing it manually.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "How are @types packages used in Deno for untyped npm packages?",
    "options": [
      "Via @ts-types annotations or by adding the @types package as a dependency when node_modules is used",
      "@types packages are forbidden in Deno",
      "Types come only from JSR",
      "Deno generates types automatically for every npm package"
    ],
    "correctIndex": 0,
    "explanation": "For npm packages without shipped types, annotating with @ts-types=\"npm:@types/<pkg>\" or adding @types as a dependency provides typings.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "typescript"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "What is Deno's built-in `deno serve`-era guidance for standalone servers versus Deno.serve?",
    "options": [
      "deno serve is the only way to run a server",
      "Deno.serve is deprecated in favour of node:http only",
      "Modern Deno prefers writing explicit Deno.serve handlers in code; the runtime provides the server API rather than a separate server command for app logic",
      "Servers must be written in a framework such as Fresh"
    ],
    "correctIndex": 2,
    "explanation": "Deno.serve is the first-class way to build HTTP servers in Deno 2, with frameworks building on top of it.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "cli-tooling"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "How does Deno handle WebSocket connections on the client?",
    "options": [
      "Only through node:ws packages",
      "With the standard global WebSocket API, gated by --allow-net",
      "WebSockets are server-only in Deno",
      "They require --allow-run"
    ],
    "correctIndex": 1,
    "explanation": "WebSocket is a web-platform API in Deno and, like fetch, needs network permission.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "How do you check whether a path exists without reading it in Deno?",
    "options": [
      "Deno.exists(path) synchronous boolean API is the main way",
      "stat always returns false for missing files without throwing",
      "Checking existence needs --allow-run",
      "Try Deno.stat(path) and catch NotFound, or use async access helpers where available"
    ],
    "correctIndex": 3,
    "explanation": "stat throws NotFound for missing paths; the exists-via-stat pattern handles it. Note Deno.existsSync exists but async style is preferred.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What does crypto.randomUUID() return in Deno?",
    "options": [
      "A random RFC 4122 version-4 UUID string from the Web Crypto API",
      "A sequential integer id",
      "A hash of the current timestamp only",
      "A value requiring --allow-env"
    ],
    "correctIndex": 0,
    "explanation": "Web Crypto is available without permissions and provides randomUUID and subtle cryptography.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "environment"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What do Deno.test sanitizers check by default?",
    "options": [
      "Only memory usage",
      "Network traffic content",
      "Leaked ops, timers, and resources after a test, reporting them as errors unless sanitized options opt out",
      "Type errors"
    ],
    "correctIndex": 2,
    "explanation": "Resource/op/timer sanitizers catch leaked handles (intervals, open files, pending ops) that would hang or corrupt later tests.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "runtime-core"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "How do deno lint and deno fmt handle files excluded in deno.json?",
    "options": [
      "Excluded files cause an error",
      "Excluded paths are skipped by the respective command",
      "Exclusions only affect deno check",
      "deno fmt formats excluded files anyway"
    ],
    "correctIndex": 1,
    "explanation": "fmt.exclude / lint.exclude (and ignore files) keep generated or vendored code untouched.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What environment do deno tasks run with?",
    "options": [
      "Automatic --allow-all for deno run inside tasks",
      "Env vars from .env are only loaded by tasks, never by run",
      "Tasks run permission-free",
      "The current shell environment plus project context; flags/permissions for deno commands must be in the task command itself"
    ],
    "correctIndex": 3,
    "explanation": "A task like \"deno run --allow-read main.ts\" must spell out its own flags; tasks don't magically grant permissions.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "permissions",
      "environment"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "When is a worker appropriate in Deno?",
    "options": [
      "For CPU-intensive computation that would block the main thread's event loop",
      "For simple HTTP fetching (async already)",
      "For reading one small file",
      "Whenever code is long, regardless of blocking"
    ],
    "correctIndex": 0,
    "explanation": "Async I/O doesn't block the loop; workers earn their overhead on heavy synchronous compute.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Does Deno.env.get throw or return undefined for a missing variable?",
    "options": [
      "It throws NotFound always",
      "It returns empty string always",
      "It returns undefined for missing names (get returns string | undefined)",
      "It returns 'null'"
    ],
    "correctIndex": 2,
    "explanation": "Missing variables are undefined via get(); has() distinguishes presence.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Where does Deno put emitted JavaScript for a .ts file it runs?",
    "options": [
      "Next to the source as .js",
      "In its internal cache (see deno info), not beside the source; outDir-style output is not produced",
      "In dist/ by default",
      "Nowhere; V8 runs TS directly"
    ],
    "correctIndex": 1,
    "explanation": "No emit-to-disk means no dist folder to manage for plain deno run workflows.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "What is the exports field in a publishable deno.json?",
    "options": [
      "Files excluded from publishing",
      "The npm binary names",
      "Permission declarations",
      "A map from subpaths to entrypoint files that consumers may import from the package"
    ],
    "correctIndex": 3,
    "explanation": "Exports define the public API surface; unexported files are not part of the package contract.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "What is `deno info` useful for when debugging module issues?",
    "options": [
      "It shows resolved dependencies, cache locations, and the module graph for a file/script",
      "It prints CPU profiles",
      "It runs type checking",
      "It lists environment variables values (including secrets)"
    ],
    "correctIndex": 0,
    "explanation": "deno info diagnoses resolution/caching problems that often cause 'module not found' confusion.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling",
      "modules-and-imports"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "What is Deno.version / build info useful for?",
    "options": [
      "Substituting for permission checks",
      "Reading environment variables",
      "Runtime feature detection and bug reports: deno, v8, and typescript version strings",
      "Parsing URLs"
    ],
    "correctIndex": 2,
    "explanation": "Version introspection helps adapt to runtime differences across releases.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "environment"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What does `deno bench` do?",
    "options": [
      "Profiles CPU only",
      "Runs benchmark functions registered with Deno.bench, with type-checking by default",
      "Runs unit tests faster",
      "Formats benchmark files"
    ],
    "correctIndex": 1,
    "explanation": "Benchmarks in *_test/bench files are historical/Timed via deno bench.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "testing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Can versions be pinned in jsr:/npm: specifiers?",
    "options": [
      "Versions are ignored; always latest",
      "Pinning requires package.json only",
      "Only major versions may appear",
      "Yes, e.g. jsr:@std/assert@1 or npm:express@4; lockfile then pins exact patch resolutions"
    ],
    "correctIndex": 3,
    "explanation": "Specifier ranges give intent; the lockfile freezes exact builds.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "jsr-publishing"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "How does `deno task` behave inside a workspace member folder?",
    "options": [
      "It finds the nearest deno.json (member or root) and runs that context's tasks",
      "Always the root tasks regardless of cwd",
      "Errors inside members",
      "Runs every member's tasks"
    ],
    "correctIndex": 0,
    "explanation": "Nearest-config discovery makes per-package workflows natural.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Why is using --allow-all discouraged for normal applications?",
    "options": [
      "It is slower than scoped flags",
      "It prevents TypeScript files from running",
      "It grants every permission, removing Deno's security boundary and the principle of least privilege",
      "It is only available on Windows"
    ],
    "correctIndex": 2,
    "explanation": "--allow-all (alias -A) opts out of the permission model entirely, so a bug or malicious dependency gets unrestricted host access.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What does `export` in a Deno module control?",
    "options": [
      "Whether the file may use TypeScript",
      "Which names importing modules can access; non-exported bindings stay private to the module",
      "Whether the module needs --allow-read",
      "The order modules are executed in"
    ],
    "correctIndex": 1,
    "explanation": "ES modules encapsulate code: only exported bindings are visible to importers, which keeps modules composable.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "jsr-publishing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "What do 'lint' and 'fmt' fields in deno.json configure?",
    "options": [
      "Runtime permission flags",
      "HTTP server ports",
      "Test coverage thresholds",
      "Rules, exclusions, and formatting options for `deno lint` and `deno fmt`"
    ],
    "correctIndex": 3,
    "explanation": "Project-wide lint and format settings live in deno.json so every contributor and CI run uses the same style.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "What are Deno's limits regarding Node compatibility?",
    "options": [
      "Large but not complete: some obscure built-ins, native addons, and edge behaviours may be missing or unstable",
      "Porting is guaranteed',' every Node program runs unchanged",
      "Only the node:fs module is supported",
      "Compatibility requires transpiling all code first"
    ],
    "correctIndex": 0,
    "explanation": "Deno covers most Node APIs and many npm packages, but full 100% compatibility is not promised for every edge case.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "runtime-core"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "What happens to other requests if a Deno.serve handler never returns its Response promise?",
    "options": [
      "The whole server freezes for all requests",
      "Deno kills the process after one second",
      "That request stays pending; other requests can still be handled concurrently",
      "The handler is automatically retried"
    ],
    "correctIndex": 2,
    "explanation": "Handlers are async per request: a pending handler holds only its own request, not the server.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Can fetch() follow redirects automatically?",
    "options": [
      "Never; redirects always throw",
      "Yes by default (redirect: 'follow'), subject to the permission already granted for the origin",
      "Only with --allow-all",
      "Only for same-host redirects in Deno"
    ],
    "correctIndex": 1,
    "explanation": "fetch follows redirects by default; each hop still falls under the net permission.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "What does Deno.makeTempDir / makeTempFile do?",
    "options": [
      "Creates files in the project root always",
      "Guarantees a fixed filename for sharing",
      "Bypasses write permission",
      "Creates a temporary directory/file with a random name, typically under the OS temp dir"
    ],
    "correctIndex": 3,
    "explanation": "Temporary-file helpers give collision-free scratch paths for tests and processing, still under write permission rules.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "testing"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "How does Deno.URL differ from string path handling?",
    "options": [
      "URL is the standard WHATWG URL parser; new URL('./x', import.meta.url) resolves relative specifiers",
      "URL strings are treated as filesystem paths always",
      "URL is only available in browsers",
      "Relative URLs cannot be resolved in Deno"
    ],
    "correctIndex": 0,
    "explanation": "URL resolution underpins modules, workers, routing, and fetch in Deno.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "modules-and-imports"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "How does `deno test` handle permissions for test code?",
    "options": [
      "Tests always run with --allow-all",
      "Permissions are granted per test automatically",
      "With the same permission flags passed to deno test, e.g. deno test --allow-read --allow-net",
      "Test files cannot use fs/net at all"
    ],
    "correctIndex": 2,
    "explanation": "Tests are ordinary Deno programs for permissions; pass the flags your tests need.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "permissions"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Why run `deno lint` and `deno fmt --check` in CI?",
    "options": [
      "CI runs them only for documentation",
      "To enforce style and catch problems before merge, failing the build on violations",
      "Formatting is purely cosmetic so CI never checks it",
      "Lint fixes type errors automatically"
    ],
    "correctIndex": 1,
    "explanation": "CI enforcement keeps the codebase consistent; --check in fmt mode fails instead of rewriting.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "How do tasks differ from `deno run`?",
    "options": [
      "They are identical commands",
      "deno task compiles TypeScript to JS",
      "deno run only runs tasks",
      "Tasks are named project commands (build/test/dev wrappers) defined in config; deno run executes a script/module directly"
    ],
    "correctIndex": 3,
    "explanation": "Use tasks for repeatable multi-step project workflows; use run for one-off script execution.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "How is a worker file usually referenced portably in Deno?",
    "options": [
      "new Worker(new URL('./worker.ts', import.meta.url).href, { type: 'module' }) or import.meta.resolve(...)",
      "new Worker('./worker.ts') relative to the worker in all cases",
      "A bare specifier resolved from deno.json imports only",
      "Only https URLs can be workers"
    ],
    "correctIndex": 0,
    "explanation": "URL-based resolution relative to the current module is the reliable pattern.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Which env vars affect Deno behaviour broadly?",
    "options": [
      "Only PATH matters",
      "Env vars cannot affect the CLI",
      "Examples: DENO_DIR (cache), NO_COLOR, DENO_NO_PACKAGE_JSON, CI-related flags, and unstable-feature env toggles",
      "All DENO_* vars are read by user code only"
    ],
    "correctIndex": 2,
    "explanation": "The CLI itself consults several DENO_* variables for cache, output, and feature behaviour.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "How does Deno treat an existing tsconfig.json?",
    "options": [
      "tsconfig.json causes an error in Deno",
      "It auto-detects and uses it for type checking/LSP unless deno.json compilerOptions take precedence",
      "It must be deleted to run anything",
      "Tsconfig is only read by editors, never the CLI"
    ],
    "correctIndex": 1,
    "explanation": "Existing tsconfigs ease migration; emit-only options are ignored with warnings.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Can JSR packages depend on npm and other JSR packages?",
    "options": [
      "JSR packages must be dependency-free",
      "Only @std packages may be dependencies",
      "npm deps are inlined at publish",
      "Yes; deno.json dependencies can include jsr: and npm: specifiers resolved through the lockfile/import map"
    ],
    "correctIndex": 3,
    "explanation": "Packages compose: JSR packages can depend on other JSR and npm packages.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "How do stack traces in Deno point for TypeScript?",
    "options": [
      "They map back to .ts source locations (file and line) rather than stripped JS",
      "They point into the internal cache JS always",
      "Stack traces are disabled for TS",
      "Only line numbers without filenames appear"
    ],
    "correctIndex": 0,
    "explanation": "Source mapping is built in, so errors reference your TypeScript lines directly.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "How are subprocesses run in modern Deno?",
    "options": [
      "Only via node:child_process and never Deno APIs",
      "Subprocesses require --allow-all",
      "With Deno.Command (async spawn/output), replacing the older Deno.run API",
      "Deno.Command is synchronous only"
    ],
    "correctIndex": 2,
    "explanation": "Deno.Command runs programs under --allow-run, capturing status/stdout/stderr.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions",
      "environment"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "How do global CLI flags like --allow-read apply in `deno run --allow-read main.ts`?",
    "options": [
      "All --flags anywhere are Deno's own",
      "Flags before the script name configure that invocation; arguments after the script are the program's args",
      "Flags after the script are still runtime permissions",
      "Permission flags must go in deno.json"
    ],
    "correctIndex": 1,
    "explanation": "Ordering matters: deno's flags precede the entrypoint; the rest belong to your program (Deno.args).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "What happens on `deno cache --reload` (or --reload specific)?",
    "options": [
      "Deletes source files",
      "Clears only test results",
      "Updates Deno itself",
      "Forces re-download/re-resolution of modules instead of using cached copies"
    ],
    "correctIndex": 3,
    "explanation": "Reload is the remedy for stale/corrupt caches or when upstream changed unexpectedly.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "When is a workspace overkill versus a single deno.json?",
    "options": [
      "For single-package projects a plain deno.json suffices; workspaces pay off with multiple interdependent packages",
      "Always use a workspace, even for one file",
      "Workspaces are only for npm projects",
      "Single projects cannot publish from workspaces"
    ],
    "correctIndex": 0,
    "explanation": "Choose structure by package count: one package, one config; many packages, a workspace.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "How do permissions behave for imported remote modules?",
    "options": [
      "Each remote module automatically receives --allow-all",
      "Remote modules can never use permissions",
      "They run with the permissions granted to the main program on the command line, not a separate full set per module",
      "Permissions must be re-granted inside every module file"
    ],
    "correctIndex": 2,
    "explanation": "Deno permissions are a property of the process invocation; dependencies share the granted set, which is why least-privilege flags matter.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Can deno.jsonc be used instead of deno.json?",
    "options": [
      "No, comments in config are always an error",
      "Yes; the .jsonc variant allows comments and trailing commas",
      "Only for publish configuration",
      "Only when the project has no tasks"
    ],
    "correctIndex": 1,
    "explanation": "Deno accepts deno.jsonc for JSON-with-comments configuration, which many teams prefer for readability.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "How can a handler return JSON with the correct content type in Deno.serve?",
    "options": [
      "Response.json(obj) is the only possible way",
      "By setting Deno.serve to JSON mode",
      "Content type is always text/html in Deno",
      "new Response(JSON.stringify(obj), { headers: { 'content-type': 'application/json' } })"
    ],
    "correctIndex": 3,
    "explanation": "Construct a Response with a JSON string body and an application/json content-type header (Response.json() is a convenience helper where available).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "How does Deno handle file paths that are directories when readTextFile is called on one?",
    "options": [
      "It rejects/throws an error because a directory is not a readable file",
      "It returns an empty string",
      "It returns the directory listing as text",
      "It reads the first file inside it"
    ],
    "correctIndex": 0,
    "explanation": "Type mismatches (directory vs file) surface as errors rather than silent guesses.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Does `deno test` type-check by default?",
    "options": [
      "No, type checking is never done in tests",
      "Only with --check=test flag",
      "Yes, it type-checks test files (use --no-check to skip)",
      "Type errors are ignored in tests always"
    ],
    "correctIndex": 2,
    "explanation": "deno test runs the checker unless --no-check is given, like deno bench.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Are deno tasks available in package.json-only projects?",
    "options": [
      "No; deno.json is mandatory for tasks",
      "Yes; `deno task <script>` runs package.json scripts",
      "Only after converting scripts to deno.json",
      "Tasks from package.json need npm installed"
    ],
    "correctIndex": 1,
    "explanation": "Deno task reads both deno.json tasks and package.json scripts.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Can Deno code set environment variables for itself with Deno.env.set?",
    "options": [
      "Never; env is read-only in Deno",
      "Only child processes can see set values",
      "Setting requires --allow-write",
      "Yes when --allow-env permits it, affecting the current process environment"
    ],
    "correctIndex": 3,
    "explanation": "Deno.env.set/delete mutate the process env under the same permission.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "What is a JSR package's slow types / docs consideration at publish?",
    "options": [
      "Publish checks that types are fast/explicit enough and generates docs from JSR conventions",
      "JSR forbids JSDoc",
      "Documentation is generated only in the editor",
      "Publish fails if any file lacks a README section"
    ],
    "correctIndex": 0,
    "explanation": "deno publish lint/docs checks (including slow types) help consumers get fast, well-typed packages.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript",
      "lint-and-format"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "What does Deno.args contain?",
    "options": [
      "CLI flags for deno itself (--allow-read etc.)",
      "Environment variable names",
      "The command-line arguments after the script name passed to deno run",
      "Config file contents"
    ],
    "correctIndex": 2,
    "explanation": "Args after the entrypoint are application arguments; Deno's own flags come before the script.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "How do import maps interact with the lockfile?",
    "options": [
      "Import maps replace locking",
      "Import maps choose specifiers; the lockfile records what those specifiers resolved to",
      "Locked versions override import maps silently",
      "Both must contain identical version strings"
    ],
    "correctIndex": 1,
    "explanation": "Maps and lockfiles cooperate: intent in config, exactness in the lock.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Which command correctly runs a server script that must read a config file, listen on the network, and read one environment variable — and nothing more?",
    "options": [
      "deno run -A main.ts is the only correct minimal form",
      "deno run --allow-all main.ts",
      "deno run --allow-read --allow-write --allow-run main.ts",
      "deno run --allow-read=config.json --allow-net --allow-env=PORT main.ts"
    ],
    "correctIndex": 3,
    "explanation": "Least-privilege: scope read to the config, allow net for listening, and allow only the PORT environment variable.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "environment",
      "http-server"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Importing the same module via './a.ts' and via an absolute file URL to the same file results in how many module instances?",
    "options": [
      "One instance, because Deno caches modules by their resolved URL",
      "Two instances, one per spelling",
      "Zero instances until the module is used",
      "One per import statement regardless of URL"
    ],
    "correctIndex": 0,
    "explanation": "Module identity is keyed by resolved URL, so equivalent specifiers share a single module instance and its state.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "A project has package.json but no deno.json. Where can Deno still find tasks and dependencies?",
    "options": [
      "Nowhere; Deno requires deno.json to run anything",
      "Only from a generated node_modules folder",
      "From package.json scripts and dependencies, which Deno reads as a Node-compatible project",
      "From tsconfig.json tasks"
    ],
    "correctIndex": 2,
    "explanation": "Deno interoperates with package.json projects: it reads scripts and npm dependencies from it.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "`import path from 'node:path'; path.join('a','b')` on POSIX prints what?",
    "options": [
      "a\\b on every platform",
      "a/b (the platform path separator logic of the Node-compatible implementation)",
      "An error because node:path is unsupported",
      "The string 'a'"
    ],
    "correctIndex": 1,
    "explanation": "node:path follows Node semantics, using the host platform's separator rules.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "A handler returns `new Response('x', { headers: { 'x-custom': '1' } })`. A client fetch checks res.headers.get('x-custom').",
    "options": [
      "Resolves to null; custom headers are stripped",
      "Throws because headers need --allow-env",
      "Resolves to 'x'",
      "Resolves to '1'"
    ],
    "correctIndex": 3,
    "explanation": "Headers set on the Response are sent to the client and readable via the Headers API.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "`fetch(url, { signal })` where signal comes from an AbortController on which abort() was already called — what happens?",
    "options": [
      "The fetch rejects with an AbortError and no request completes",
      "The request is sent anyway",
      "It resolves with a 0 status Response",
      "It prompts for --allow-net"
    ],
    "correctIndex": 0,
    "explanation": "An already-aborted signal makes fetch reject immediately with AbortError.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "`await Deno.remove('./tmp.txt')` on a non-existent path, without force options, does what?",
    "options": [
      "Silently succeeds",
      "Creates an empty file",
      "Rejects with NotFound",
      "Deletes the containing directory"
    ],
    "correctIndex": 2,
    "explanation": "remove throws for missing paths unless options such as recursive/force semantics apply where relevant.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Code: `const id = setInterval(() => console.log('tick'), 1000); clearInterval(id);` — how many ticks print?",
    "options": [
      "One tick immediately",
      "Zero, because the interval is cleared before it can fire",
      "Ticks forever until process exit",
      "It throws because clearInterval needs a timeout id"
    ],
    "correctIndex": 1,
    "explanation": "Clearing before the delay elapses prevents any callback.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "A test file is named sum.ts (no _test suffix) containing Deno.test calls. Plain `deno test` does what with it?",
    "options": [
      "It runs every exported test function",
      "It renames the file automatically",
      "It errors unless --allow-all",
      "It does not discover/run it by default because the filename does not match test patterns"
    ],
    "correctIndex": 3,
    "explanation": "Rename to sum_test.ts or pass the file explicitly: `deno test sum.ts`.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "`deno lint --rules` (or equivalent listing) is used to…",
    "options": [
      "See available/enabled lint rules and tags",
      "Run all rules as fixes",
      "Format with lint rules",
      "List npm packages"
    ],
    "correctIndex": 0,
    "explanation": "Inspecting rules helps configure lint.tags/exclude in deno.json.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Passing extra args: deno.json task `\"greet\": \"deno run greet.ts\"`, run as `deno task greet -- world`. Greet receives…",
    "options": [
      "Nothing; extra args are ignored with an error",
      "Args are appended to the task name",
      "The forwarded args after the task command (world as an argument)",
      "--world becomes a permission flag"
    ],
    "correctIndex": 2,
    "explanation": "deno task forwards trailing arguments to the underlying command.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Registering self.onmessage AFTER a top-level await delay in a worker can cause…",
    "options": [
      "Nothing; messages are queued forever",
      "Messages posted during the delay to be missed, because no handler was registered yet",
      "The worker to gain --allow-all",
      "Duplicate delivery"
    ],
    "correctIndex": 1,
    "explanation": "Register handlers before the first await in worker modules; messages can be lost otherwise.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Spawning a child with Deno.Command that should receive a variable: the usual way is…",
    "options": [
      "Child always shares Deno.env object by reference",
      "Env vars never reach subprocesses",
      "Only PATH is inherited ever",
      "Pass env options in the Command (env/envClear) — child processes do not automatically inherit every Deno mutation beyond normal inheritance"
    ],
    "correctIndex": 3,
    "explanation": "Deno.Command accepts env maps and inherits the process environment by default per its options.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "A function parameter property `class P { constructor(private x: number) {} }` runs under deno run. Outcome?",
    "options": [
      "It works, because Deno transpiles runtime-affecting TS features",
      "It fails: only erasable syntax is allowed",
      "It requires tsx in Deno",
      "It is silently ignored with x undefined"
    ],
    "correctIndex": 0,
    "explanation": "Parameter properties generate constructor code, which Deno's transpiler handles.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Package code contains top-level `await Deno.readTextFile('./data.txt')` reading a repo-relative file. As a JSR consumer import, what is the problem?",
    "options": [
      "JSR packages cannot use top-level await",
      "Reading files is banned in JSR packages",
      "The relative path resolves against the consumer's module location, not files bundled in the package",
      "The file is fetched from JSR automatically"
    ],
    "correctIndex": 2,
    "explanation": "Published packages should use import.meta.url-relative bundled assets or caller-provided paths, not assumptions about the consumer's cwd.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Two workers spawn while debugging with --inspect. In chrome://inspect you expect…",
    "options": [
      "One merged target only",
      "Separate inspectable targets for main and each worker",
      "Workers hidden until they message",
      "An error because workers can't be inspected"
    ],
    "correctIndex": 1,
    "explanation": "Each worker thread is an independent V8 debug target.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "workers"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "`console.log(Deno.version.deno)` prints something like…",
    "options": [
      "A boolean true",
      "The V8 version only",
      "An object needing await",
      "The Deno runtime version string, e.g. '2.x.x'"
    ],
    "correctIndex": 3,
    "explanation": "Deno.version exposes deno/v8/typescript version strings.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "`deno compile --output app main.ts` then running ./app on a machine without Deno…",
    "options": [
      "Runs the program as a standalone binary",
      "Fails with 'deno not found'",
      "Requires npm to run",
      "Only works on the build OS guaranteed portably"
    ],
    "correctIndex": 0,
    "explanation": "Compile embeds the runtime; binaries are platform-specific artifacts.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Import map maps 'react' to npm:react@18. A bare `import React from 'react'` loads…",
    "options": [
      "A local folder named react",
      "JSR's react package under the bare name",
      "npm:react@18 through the map",
      "Nothing; bare names need jsr:/npm: prefix in source"
    ],
    "correctIndex": 2,
    "explanation": "Import maps exist precisely to rewrite bare specifiers to concrete schemes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Single app with main.ts and no packages/* folders: simplest correct project shape is…",
    "options": [
      "A workspace with empty members",
      "One deno.json at the root (no workspace field needed)",
      "package.json plus workspace.json",
      "Split into two members by default"
    ],
    "correctIndex": 1,
    "explanation": "Avoid workspace ceremony for single-package projects.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Calling `Deno.writeTextFile('./out.txt','hi')` under only `--allow-read` produces what?",
    "options": [
      "The file is written because read implies write",
      "The text is printed to stdout instead",
      "A new directory named out.txt is always created",
      "A PermissionDenied error because write permission is separate from read"
    ],
    "correctIndex": 3,
    "explanation": "Write operations require --allow-write in addition to any read permission.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "`import 'https://deno.land/std@0.224.0/fs/mod.ts'` at the top of a remote script — what must also be true for it to load on first run?",
    "options": [
      "Network access to fetch it (and caching afterwards); on a later offline run the cached copy may be used",
      "It needs --allow-read because it is a remote file",
      "It only works if listed in package.json dependencies",
      "It is bundled into the script automatically"
    ],
    "correctIndex": 0,
    "explanation": "Remote URL imports are fetched over the network on first use and then served from Deno's cache.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "fetch-and-networking"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "After adding `\"nodeModulesDir\": \"auto\"` to deno.json, what changes for npm dependencies?",
    "options": [
      "Typescript files are emitted into node_modules",
      "package.json is deleted automatically",
      "Deno maintains a local node_modules directory for them instead of only its global cache",
      "npm: imports stop working"
    ],
    "correctIndex": 2,
    "explanation": "nodeModulesDir 'auto' makes Deno create and populate local node_modules, improving tooling interop for npm packages.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Adding `\"dependencies\": { \"express\": \"^4\" }` to package.json and running the file with Deno (no npm install) — what happens on import of 'express'?",
    "options": [
      "It fails until the developer runs npm install manually in all cases",
      "Deno resolves the bare specifier from package.json dependencies and fetches it into its cache/node_modules handling",
      "Express is loaded from a global npm installation",
      "Deno refuses to run projects with package.json"
    ],
    "correctIndex": 1,
    "explanation": "Deno manages package.json dependencies itself, caching npm packages without requiring a separate npm install step in normal workflows.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Running a server with `deno run main.ts` (no flags) where main.ts calls Deno.serve — what happens at startup?",
    "options": [
      "It listens on port 8000 silently",
      "It prompts to install npm packages",
      "It serves files from the current directory automatically",
      "It fails with a permission error suggesting --allow-net"
    ],
    "correctIndex": 3,
    "explanation": "Binding a listening socket requires --allow-net; without it startup is denied.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "In a Deno.serve handler, `new URL(req.url).pathname` for a request to https://localhost:8000/users/42 gives what?",
    "options": [
      "'/users/42'",
      "'https://localhost:8000/users/42'",
      "'users/42' without leading slash",
      "42 as a number"
    ],
    "correctIndex": 0,
    "explanation": "URL parsing separates the pathname from origin and query string, which is the basis of simple routing.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Reading lines from a large file memory-efficiently is typically done by…",
    "options": [
      "readTextFile and split('\\n') on the whole content",
      "node:fs readFileSync of the entire file",
      "Iterating chunks/lines via a stream reader or async iteration, processing each piece",
      "fetch('file://...') then .text()"
    ],
    "correctIndex": 2,
    "explanation": "Streaming/line iteration avoids loading the full file into memory for 1 GB inputs.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "`await new Promise(r => setTimeout(r, 10)); console.log('done')` — when does 'done' print?",
    "options": [
      "Immediately, timers are ignored by await",
      "After roughly 10 ms, once the timer fires and the promise resolves",
      "Never, setTimeout returns no promise",
      "Only with --allow-env"
    ],
    "correctIndex": 1,
    "explanation": "Wrapping setTimeout in a Promise is the standard sleep pattern (std's delay does this).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "`Deno.test({ name: 'slow', ignore: true }, fn)` — what happens to that test?",
    "options": [
      "Fn runs but failures are hidden",
      "The whole suite errors",
      "The test runs only in CI",
      "It is listed as ignored/skipped and fn is not run"
    ],
    "correctIndex": 3,
    "explanation": "ignore: true marks the case ignored, useful for temporarily disabled specs.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "A generated .ts file keeps being reformatted undesirably. The deno.json fix is to…",
    "options": [
      "Add its path/glob to fmt.exclude (and lint.exclude if needed)",
      "Add --allow-write to deno fmt (the CLI formats regardless of script permissions)",
      "Rename it to .js",
      "Delete deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Exclusions protect generated/vendored files from formatting churn.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "package.json-only project, script \"start\": \"deno run main.ts\". `deno task start`…",
    "options": [
      "Fails demanding deno.json",
      "Runs npm start instead",
      "Runs that package.json script command",
      "Converts start to a task in deno.json automatically"
    ],
    "correctIndex": 2,
    "explanation": "Package.json scripts are first-class for deno task.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Main sends an object `{ n: 1 }` with postMessage; worker mutates evt.data.n = 99. Main's original object afterwards is…",
    "options": [
      "Mutated to 99 because objects are shared",
      "Unchanged ({ n: 1 }), because messages are structured-cloned",
      "Deleted",
      "Frozen by the runtime"
    ],
    "correctIndex": 1,
    "explanation": "postMessage clones data, so mutations don't leak across threads (transferables are the exception).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "CI should use a different cache location. Setting DENO_DIR=/tmp/ci-cache before `deno cache` makes Deno…",
    "options": [
      "Change the project root",
      "Skip the lockfile",
      "Grant --allow-all",
      "Store its module/npm cache under /tmp/ci-cache"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR relocates cache storage, which CI uses for caching strategies.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "deno.json compilerOptions.lib includes 'dom' for shared browser/Deno code. Effect on deno check?",
    "options": [
      "Browser globals like document become typed alongside Deno types per the selected libs",
      "Dom lib makes Deno.* unavailable always",
      "It enables --allow-net automatically",
      "Lib settings only affect emit output files"
    ],
    "correctIndex": 0,
    "explanation": "The lib option selects which global type libraries apply (e.g. dom + deno.ns).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json",
      "web-apis"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Importing two versions: `jsr:@std/assert@0` and `jsr:@std/assert@1` in one program loads…",
    "options": [
      "Always one merged instance",
      "An error prohibiting mixed majors",
      "Potentially two distinct module instances (different resolved URLs), so instanceof/state separation can occur",
      "Only the newest version silently"
    ],
    "correctIndex": 2,
    "explanation": "Versioned URLs are distinct modules; pinning via lockfile/import map avoids accidental duplication.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "`console.log` debugging in a server handler: a request handler logs nothing because…",
    "options": [
      "console.log is disabled in Deno.serve",
      "The handler may not be running (wrong route/port) or logs go to the server's stdout which you aren't viewing",
      "Handlers must return logs as Response body",
      "Deno buffers logs indefinitely"
    ],
    "correctIndex": 1,
    "explanation": "Check routing and that you're watching the server process output.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "http-server"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Two top-level awaits finish, but a Deno.serve server is listening. Script termination?",
    "options": [
      "It exits because awaits finished",
      "It exits after serving one request",
      "Deno kills idle servers after 5s",
      "It keeps running as a server until shutdown/interrupt"
    ],
    "correctIndex": 3,
    "explanation": "Listening servers are long-lived pending work by design.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "http-server"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "`deno test --no-check` skips…",
    "options": [
      "Type checking of test files, running them directly",
      "Permission checks",
      "The test discovery",
      "Coverage collection"
    ],
    "correctIndex": 0,
    "explanation": "--no-check trades safety for speed in test runs.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "testing",
      "typescript"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "After hand-editing deno.lock to a bogus hash, next deno run typically…",
    "options": [
      "Silently repairs it in all cases",
      "Ignores the lockfile",
      "Errors about lockfile integrity/resolution mismatch",
      "Deletes deno.json"
    ],
    "correctIndex": 2,
    "explanation": "Never hand-edit the lockfile; regenerate it via deno commands.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "`deno publish` inside a workspace member publishes…",
    "options": [
      "The entire workspace as one package",
      "That member package (using its own name/version/exports in its deno.json)",
      "Nothing; publish only at root",
      "All members at once with one version"
    ],
    "correctIndex": 1,
    "explanation": "Each member publishes independently under its own identity.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "A module exports `export const x = 1` and also declares `const y = 2` without export. An importer does `import * as m from './m.ts'`. What is m.y?",
    "options": [
      "2, because * imports everything",
      "An error at import time in all cases",
      "The string 'y'",
      "undefined, because y was not exported"
    ],
    "correctIndex": 3,
    "explanation": "Namespace imports only expose exported bindings; unexported declarations remain private.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "A native Node addon (.node binary) is imported by an npm package. What is the safest expectation in Deno?",
    "options": [
      "It may fail or need enabling, because native addons are a known compatibility boundary",
      "It always works identically to Node",
      "It is automatically recompiled for Deno",
      "It only works with --unstable-ffi and nothing else"
    ],
    "correctIndex": 0,
    "explanation": "Native addons are one of the areas where Node compatibility can be incomplete, so verify before relying on them.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "runtime-core"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "`const text = await (await fetch('https://example.com/missing')).text();` for a 404 — does the await reject?",
    "options": [
      "Yes, fetch rejects on 404",
      "It resolves to null",
      "No; it resolves to the 404 body text, and res.ok would be false",
      "It throws TypeError for missing resources"
    ],
    "correctIndex": 2,
    "explanation": "HTTP error statuses are successful fetches at the network level; inspect status/ok.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "EventTarget example: dispatching `new Event('ready')` on a target with addEventListener('ready', ...) — what runs?",
    "options": [
      "Listeners only run on the next tick always",
      "The registered 'ready' listener synchronously during dispatchEvent",
      "Nothing; EventTarget is browser-only",
      "The listener is registered as a permission prompt"
    ],
    "correctIndex": 1,
    "explanation": "dispatchEvent synchronously invokes listeners for that event type.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "workers"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "`deno fmt` on a markdown file with code blocks does what to fenced TS blocks?",
    "options": [
      "It strips code blocks",
      "It executes the code blocks as tests",
      "Markdown is never touched by fmt",
      "It can format embedded code blocks in supported markdown files"
    ],
    "correctIndex": 3,
    "explanation": "deno fmt formats markdown and can format fenced code blocks inside it.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "testing"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "A CPU loop runs on the main thread for 5 seconds of synchronous math. During that time, timers and fetch callbacks…",
    "options": [
      "Do not run until the loop yields/returns, because the event loop is blocked",
      "Run concurrently on other threads automatically",
      "Are queued in the worker",
      "Fire anyway with slight delay"
    ],
    "correctIndex": 0,
    "explanation": "Synchronous CPU work blocks the single main-thread event loop — the case workers solve.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "`// @ts-expect-error` above a line with NO actual error does what on deno check?",
    "options": [
      "It is silently ignored",
      "It suppresses the next line totally",
      "It errors with 'unused @ts-expect-error directive', failing the check",
      "It runs the line twice"
    ],
    "correctIndex": 2,
    "explanation": "Unused expect-error directives are themselves type errors, preventing stale suppressions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Breakpoint in a Deno.test callback under the VS Code Deno debugger stops when…",
    "options": [
      "Breakpoints never work in tests",
      "The test executes that line during the debug test run",
      "Tests must be non-async for breakpoints",
      "Only --inspect-brk works for tests"
    ],
    "correctIndex": 1,
    "explanation": "Debugger-attached test runs hit breakpoints like normal executions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "`deno --version` prints versions for…",
    "options": [
      "Only the CLI help",
      "Node and npm versions",
      "Lockfile format only",
      "deno, v8, and typescript"
    ],
    "correctIndex": 3,
    "explanation": "The version banner lists all three embedded engine versions.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Adding a new folder packages/newpkg with deno.json matching the root glob: available as a member after…",
    "options": [
      "It's picked up by the glob on next resolution (may need a cache/lock refresh via a deno command)",
      "Restarting the editor only",
      "Manual entry in every other member's config",
      "Publishing it first to JSR"
    ],
    "correctIndex": 0,
    "explanation": "Glob-declared members are discovered dynamically by Deno tooling.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  }
];
