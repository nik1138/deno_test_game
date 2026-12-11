// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "What does --allow-net=localhost:8000 grant that --allow-net=localhost does not?",
    "options": [
      "It also grants read access to files under localhost",
      "It disables permission prompts for the whole program",
      "It limits network access to that host on port 8000 only, so the same host on another port is still denied",
      "It allows connections only from localhost to this machine, not outbound"
    ],
    "correctIndex": 2,
    "explanation": "A host:port scope narrows the grant to one port; plain host allows any port on that host, and neither form implies file, env, or run rights.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "How do you import a JSON file as a module in Deno 2?",
    "options": [
      "With an import attribute, e.g. import data from './data.json' with { type: 'json' }",
      "By importing it like a .js file with no attribute",
      "JSON imports are done with fetch() only",
      "By naming the file data.json.js beside the real file"
    ],
    "correctIndex": 0,
    "explanation": "JSON modules require the { type: 'json' } import attribute so the loader knows to parse the file as data rather than JavaScript; the other forms fail or misparse.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What does the \"unstable\" array in deno.json do?",
    "options": [
      "It marks failing tests as unstable and retries them",
      "It pins the Deno binary to a prerelease build",
      "It excludes unstable TypeScript syntax from checking",
      "It opts the project into unstable runtime features (for example listed feature names) without passing CLI flags every run"
    ],
    "correctIndex": 3,
    "explanation": "Listing features under \"unstable\" enables them for runs in that project, acting like the matching --unstable-* flags; it does not change test retry or type-check behaviour.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "runtime-core"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "What is the difference between importing 'node:fs' and importing 'npm:some-package' in Deno?",
    "options": [
      "node: loads from npm and npm: loads built-ins",
      "node: loads a Node.js built-in module, while npm: loads a package from the npm registry",
      "Both specifiers always resolve to the same module",
      "npm: is only a fallback used when node: fails"
    ],
    "correctIndex": 1,
    "explanation": "node: specifiers map to Node compatibility built-ins shipped with Deno; npm: specifiers fetch third-party packages from the npm registry.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "In a Deno.serve handler, what is the second argument besides the Request?",
    "options": [
      "The parsed JSON body of the request",
      "The server's TLS certificate",
      "An info object describing the connection, e.g. the remote address of the client",
      "A writable response stream to write chunks into"
    ],
    "correctIndex": 2,
    "explanation": "The handler signature is (req, info), where info carries connection metadata such as remoteAddr; body reading and response writing are separate steps.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What happens when fetch() follows a redirect by default in Deno?",
    "options": [
      "It follows redirects automatically (up to a limit) and resolves with the final response",
      "It rejects on any 3xx response",
      "It returns the 3xx response without following it",
      "It requires an explicit --allow-redirect permission"
    ],
    "correctIndex": 0,
    "explanation": "With redirect: 'follow' (the default) fetchtransparently follows redirects; setting redirect:'manual' exposes the 3xx response instead.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "What does the recursive option of Deno.mkdir do?",
    "options": [
      "It deletes the directory's contents before creating it",
      "It creates the directory inside every subdirectory",
      "It makes the new directory read-only recursively",
      "It creates missing parent directories as needed, and does not error if the final directory already exists"
    ],
    "correctIndex": 3,
    "explanation": "{ recursive: true } creates the whole path chain like mkdir -p and tolerates an existing final directory; the other options are not part of mkdir's contract.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "What order do these run in: synchronous code, a resolved Promise.then callback, queueMicrotask, and a setTimeout(..., 0) callback?",
    "options": [
      "Timer callbacks always run before microtasks",
      "Sync code first, then the microtasks (Promise and queueMicrotask) in queue order, then the timer callback",
      "queueMicrotask callbacks run after the next macrotask",
      "Promises run only after timers fire"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript drains the microtask queue (Promise reactions and queueMicrotask) before the next macrotask such as a timer, so timers never preempt microtasks.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "What is a test step in Deno's test runner?",
    "options": [
      "A single assertion written as a separate Deno.test call",
      "A retry of a failed test up to three times",
      "A named sub-check inside a test, run with t.step(name, fn), that reports its own pass/fail line",
      "A benchmark measured inside a test"
    ],
    "correctIndex": 2,
    "explanation": "t.step() groups assertions into named subtests under the parent test; they are not separate files, retries, or assertions by themselves.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "What does deno lint --fix do?",
    "options": [
      "It applies automatic fixes for rules that provide them, rewriting the offending code in place",
      "It reformats all files to the deno fmt style",
      "It deletes every file that fails lint",
      "It upgrades Deno to the latest lint rules"
    ],
    "correctIndex": 0,
    "explanation": "--fix applies rule-provided autofixes; linting and formatting are separate tools, and --fix never deletes files.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "How can one deno task depend on another task?",
    "options": [
      "By writing the other task's name as a comment in the shell command",
      "Tasks automatically run in alphabetical order when chained",
      "Only by duplicating the command text in every task",
      "By using the object form with a dependencies array, e.g. {\"build\": {\"command\": \"...\", \"dependencies\": [\"clean\"]}}"
    ],
    "correctIndex": 3,
    "explanation": "Deno supports task objects whose dependencies run before the command; plain string tasks have no dependency mechanism.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "A worker script throws an uncaught error. How does the main thread learn about it?",
    "options": [
      "The main thread's process exits with that error automatically",
      "Through the worker's onerror event (or the error event on the Worker object), with the error message",
      "It appears only in the worker's own console and nowhere else",
      "postMessage delivers it as a normal message object"
    ],
    "correctIndex": 1,
    "explanation": "Uncaught worker errors surface as error events on the Worker in the main thread, so the main thread can log, respawn, or fail gracefully.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "What does Deno.env.toObject() return?",
    "options": [
      "Only variables set by the current script",
      "The contents of the .env file on disk as text",
      "A plain object snapshot of all currently visible environment variables",
      "A Map that stays live-linked to the environment"
    ],
    "correctIndex": 2,
    "explanation": "toObject() copies the permitted environment into a plain object; it is a snapshot, not a live view or a raw file read.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What type does a const assertion (as const) give a literal object in TypeScript under Deno?",
    "options": [
      "Deeply readonly literal types, e.g. { readonly x: 1 } instead of { x: number }",
      "A mutable object whose properties widen to string",
      "Any, suppressing all later type checks",
      "An enum generated at runtime"
    ],
    "correctIndex": 0,
    "explanation": "as const narrows literals and makes properties readonly, preventing widening and later mutation without affecting runtime values.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "What does the version specifier jsr:@scope/pkg@1 mean on JSR?",
    "options": [
      "Exactly version 1.0.0 only",
      "The first release ever published under that name",
      "A prerelease canary build of version 1",
      "The latest 1.x.x release of that package (major-version shorthand), resolved and pinned by the lockfile"
    ],
    "correctIndex": 3,
    "explanation": "A bare major like @1 selects the newest matching 1.x.x; the lockfile then pins the exact resolved version for reproducibility.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "How do you tell Deno's inspector to listen on a specific address and port?",
    "options": [
      "By setting an environment variable INSPECT_PORT",
      "With --inspect=127.0.0.1:9229 (host:port form) instead of the bare --inspect flag",
      "Inspector addresses can only be set in deno.json",
      "Only by editing the script to open a socket"
    ],
    "correctIndex": 1,
    "explanation": "The --inspect flag accepts host:port to bind a chosen interface; bare --inspect uses the default loopback address and port.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What does import.meta.main tell you in a Deno module?",
    "options": [
      "Whether the module was imported from JSR",
      "Whether TypeScript checking is enabled",
      "Whether this module is the program's entry point (true only for the initially run module)",
      "The URL of the Deno binary running the code"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.main is true only in the main/entry module, making it a reliable guard for code that should run only when executed directly.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "What does deno completions do?",
    "options": [
      "It prints a shell completion script (bash/zsh/fish) for the deno CLI to source",
      "It completes missing fields in deno.json automatically",
      "It downloads completions for npm dependencies",
      "It finishes interrupted deno compile builds"
    ],
    "correctIndex": 0,
    "explanation": "deno completions <shell> emits completions for deno subcommands and flags so your shell can complete them; it does not touch project dependencies.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "What does deno remove <package> do to a Deno project's configuration?",
    "options": [
      "It deletes the package from the global DENO_DIR cache only",
      "It uninstalls Deno itself",
      "It removes the import statements from every source file while leaving config untouched",
      "It removes the dependency from deno.json/package.json configuration and updates the lockfile"
    ],
    "correctIndex": 3,
    "explanation": "deno remove edits the project's dependency declarations (imports/package.json) and refreshes deno.lock so installs stay consistent.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "In a Deno workspace, where does the shared lockfile live?",
    "options": [
      "One separate lockfile per member, never shared",
      "At the workspace root, shared by all members",
      "Only on the machine of whoever ran deno publish",
      "Inside each member's node_modules folder"
    ],
    "correctIndex": 1,
    "explanation": "Workspaces use a single root deno.lock so every member resolves identical dependency versions; there is no per-member lockfile.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What can Deno.permissions.revoke({ name: 'read' }) do at runtime?",
    "options": [
      "Grant all permissions without flags",
      "List every permission the process holds",
      "Request that a previously granted permission be revoked again",
      "Revoke the Deno binary's ability to start"
    ],
    "correctIndex": 2,
    "explanation": "Permissions API: query checks state, request asks the user, and revoke withdraws a grant so later operations are denied again.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Why does a variable dynamic import like await import(someVar) sometimes fetch unexpected code in Deno?",
    "options": [
      "Because the specifier is resolved at runtime, so the type checker cannot pre-resolve or cache-check it the way static imports are checked",
      "Dynamic imports bypass the module cache entirely",
      "Dynamic imports ignore permission flags",
      "Static imports are the ones resolved at runtime, not dynamic ones"
    ],
    "correctIndex": 0,
    "explanation": "Static imports are analysed during deno check; a computed specifier is only known when executed, so errors surface late and caching differs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What does compilerOptions.types in deno.json control?",
    "options": [
      "The favicon types used when publishing",
      "Whether .ts files are transpiled or type-checked",
      "The file extensions deno fmt formats",
      "Which @types / ambient type packages are automatically included in compilation, restricting the default all-types inclusion"
    ],
    "correctIndex": 3,
    "explanation": "types lists the ambient type packages to include, so unrelated global types from node_modules/@types do not leak into the program.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "What is the difference between the --node-modules-dir CLI flag and deno.json's nodeModulesDir setting?",
    "options": [
      "They are identical and the setting overrides any flag with an error",
      "The flag opts in per run; the setting makes node_modules materialisation the project's default behaviour",
      "The flag is only for deno publish, the setting only for editors",
      "nodeModulesDir in deno.json disables npm support instead"
    ],
    "correctIndex": 1,
    "explanation": "--node-modules-dir enables creating node_modules for a run; deno.json nodeModulesDir sets that as the standing default for the project (and variants like manual/auto adjust when).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "deno-json"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "How can a Deno.serve handler stream events to a client (for example Server-Sent Events)?",
    "options": [
      "By keeping the handler promise unresolved until all events finish",
      "By writing directly to the client's socket from the handler",
      "By returning a Response whose body is a ReadableStream that enqueues encoded chunks as events occur",
      "Streaming responses require a third-party framework"
    ],
    "correctIndex": 2,
    "explanation": "A Response built on a ReadableStream sends chunks incrementally; awaiting everything first would buffer the whole payload instead of streaming.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "How do you send a multipart/form-data body with fetch() in Deno?",
    "options": [
      "Build a FormData object, append fields/files, and pass it as the fetch body without setting Content-Type yourself",
      "Set Content-Type to application/json and pass a FormData",
      "Encode the form as a query string in the URL",
      "Multipart bodies require node: libs that Deno lacks"
    ],
    "correctIndex": 0,
    "explanation": "fetch sets the multipart boundary header automatically from the FormData; setting Content-Type manually would break that boundary.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "What does Deno.readLink(path) return for a symlink?",
    "options": [
      "The contents of the file at the target",
      "A boolean saying whether the link is broken",
      "The write permissions of the link itself",
      "The target path the symlink points to, as a string"
    ],
    "correctIndex": 3,
    "explanation": "readLink reports where the link points; reading through the link with readFile is a separate operation that follows it.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "What can two Deno workers use to broadcast a message to each other and the main thread alike?",
    "options": [
      "Only postMessage to a specific parent worker",
      "A BroadcastChannel with a shared channel name, as in the web platform",
      "A shared file in the working directory",
      "Deno.env variables shared by all threads"
    ],
    "correctIndex": 1,
    "explanation": "BroadcastChannel delivers messages to every other channel holder with the same name across contexts, unlike targeted worker postMessage.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "How do you turn off a specific sanitizer for one Deno test?",
    "options": [
      "Add a comment // no-sanitize above the test",
      "Set an environment variable DENO_NO_SANITIZE=1 globally",
      "Pass it in the test options object, e.g. Deno.test({ name: 'x', sanitizeOps: false }, fn)",
      "Sanitizers can only be disabled for the whole run at once"
    ],
    "correctIndex": 2,
    "explanation": "Sanitizer toggles are per-test options (sanitizeOps, sanitizeResources, sanitizeExit); there is no supported env-var global switch for one test.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "How can CLI options override fmt settings from deno.json for one run?",
    "options": [
      "Flags such as --line-width take precedence over the config file for that invocation",
      "deno.json always wins over CLI flags",
      "You must edit deno.json; fmt has no option flags",
      "Only environment variables can override deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Command-line fmt flags override deno.json values for that run, which is how CI can enforce a width without editing project config.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "When a deno task declares dependencies, in what order do they run?",
    "options": [
      "After the task's command, as cleanup steps",
      "In parallel with the command, racing it",
      "Only if the command fails",
      "Before the task's own command; multiple dependencies run before it (sequencing per the declared list)"
    ],
    "correctIndex": 3,
    "explanation": "Dependencies are prerequisites that run first; they are not post-steps, parallel racers, or failure handlers.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "What do SharedArrayBuffer and Atomics add to Deno workers beyond postMessage?",
    "options": [
      "They replace the need for --allow-read in workers",
      "Genuinely shared memory that worker threads can read/write concurrently (with Atomics for safe coordination)",
      "They share the DOM between worker and main thread",
      "They make postMessage synchronous"
    ],
    "correctIndex": 1,
    "explanation": "postMessage copies data; SharedArrayBuffer shares one buffer, and Atomics provides synchronisation primitives for concurrent access.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What does deno run --env-file=.staging do differently from plain deno run?",
    "options": [
      "It writes the current environment into .staging",
      "It passes the file's path to the script as Deno.args[0]",
      "It loads variables from that .env file into the process environment (under --allow-env rules) before the script runs",
      "It only works from CI, never locally"
    ],
    "correctIndex": 2,
    "explanation": "--env-file preloads a named env file for the run; the script still reads values via Deno.env and still needs the matching permission scope.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What is the practical difference between type-only imports (import type) and regular imports in Deno?",
    "options": [
      "import type is erased at runtime and does not load the target module's code",
      "import type loads the module but skips type checking",
      "Regular imports are erased and type-only imports run code",
      "Both forms execute the imported module identically"
    ],
    "correctIndex": 0,
    "explanation": "Type-only imports exist solely for the checker, so bundlers/transpilers drop them; runtime imports actually evaluate the module.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Why does JSR documentation for a package emphasize JSDoc comments on exported symbols?",
    "options": [
      "JSR executes JSDoc examples as its test suite",
      "Undocumented exports are hidden from consumers entirely",
      "JSDoc determines the package's version number",
      "JSR renders docs from JSDoc on exports, and good JSDoc (examples, params) becomes the published package documentation"
    ],
    "correctIndex": 3,
    "explanation": "JSR surfaces JSDoc as docs.deno.com-style API documentation; missing or poor JSDoc means a bare, confusing package page.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Which coverage output option is aimed at CI services that expect Cobertura-style reports?",
    "options": [
      "--coverage-format=cobertura does not exist; only console text is available",
      "deno coverage --lcov, which emits an lcov-format report",
      "Coverage XML is produced by deno lint --fix",
      "CI coverage requires a third-party plugin"
    ],
    "correctIndex": 1,
    "explanation": "deno coverage --lcov writes lcov output that common CI coverage uploaders consume; plain deno coverage prints a terminal table.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What does --allow-sys=uid grant beyond a bare --allow-sys?",
    "options": [
      "Uid plus unlimited env access",
      "Permission to run subprocesses as that uid",
      "Access to just the uid system query (Deno.uid()), while other sys calls stay denied",
      "Nothing; scoped sys flags are ignored"
    ],
    "correctIndex": 2,
    "explanation": "Scoped sys grants narrow to the named query class, e.g. uid only, so Deno.uid() works but hostname/os queries still throw.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "What does deno install --global -n <name> <script-url> do?",
    "options": [
      "Installs a script as a named executable command runnable from the shell, with its permissions recorded",
      "Installs Deno itself into the name folder",
      "Adds the script as a Set in deno.json tasks",
      "Copies the script into DENO_DIR/bin without an entry point"
    ],
    "correctIndex": 0,
    "explanation": "deno install --global creates a launcher executable for a script (name via -n) so it can be run like a normal CLI tool.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Why does deno.lock store integrity hashes for remote dependencies?",
    "options": [
      "Hashes are only for editor display and never verified",
      "They let Deno skip re-downloading changed modules silently",
      "Hashes replace the need for version specifiers",
      "So Deno can detect if a locked dependency's content changed unexpectedly under the same specifier"
    ],
    "correctIndex": 3,
    "explanation": "The lockfile pins versions plus content hashes; a mismatch warns/fails rather than silently trusting substituted code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "How may a workspace root deno.json differ from a member's deno.json in role?",
    "options": [
      "Members may not have their own deno.json at all",
      "The root declares members and shared settings; members keep their own package config (name, exports, tasks)",
      "The root must contain all source code; members may not",
      "Member config is ignored whenever a root exists"
    ],
    "correctIndex": 1,
    "explanation": "A workspace root enrols members and holds shared config, while each member still carries its own package-level deno.json.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "What happens when permissioned code runs non-interactively (no TTY) and requests a permission that was not granted by flags?",
    "options": [
      "The process hangs waiting for keyboard input forever",
      "It is automatically granted to keep CI green",
      "The request is denied (the permission promise resolves to denied) instead of prompting",
      "It crashes with a TypeScript error"
    ],
    "correctIndex": 2,
    "explanation": "Without a terminal to prompt on, Deno denies ungranted permission requests, which is why CI must pass explicit --allow-* flags.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "cli-tooling"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "What does a circular import between two Deno modules do on first load?",
    "options": [
      "The cycle sees partially initialised bindings (hoisted function declarations work; const values may still be in the TDZ)",
      "It always fails at parse time in Deno",
      "Both modules fully evaluate before either runs any code",
      "Deno forbids cycles and rewrites them automatically"
    ],
    "correctIndex": 0,
    "explanation": "ES module cycles evaluate depth-first, so an importer reached mid-cycle can observe not-yet-initialised const/let exports — a classic undefined/TDZ bug source.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "runtime-core"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "What does the lock field in deno.json configure?",
    "options": [
      "Whether source files are locked read-only in the editor",
      "The publishing lock on a JSR package name",
      "Sorting order for deno.lock entries",
      "Lockfile behaviour and location, e.g. whether a lockfile is used and where (false disables it)"
    ],
    "correctIndex": 3,
    "explanation": "The lock option (boolean or {path}) controls if/where Deno writes deno.lock, instead of the default ./deno.lock.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "When Deno imports a CommonJS npm package from ESM code, how is the default export typically obtained?",
    "options": [
      "Deno converts CJS to ESM named exports only, no default",
      "Via the package's module.exports as the default export (with named exports detected where statically analysable)",
      "Named imports are the only supported form for CJS",
      "The default is always undefined for CJS packages"
    ],
    "correctIndex": 1,
    "explanation": "Node compatibility exposes CommonJS module.exports as the default import, with best-effort named export detection — which is why default-import interop matters.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Why must a Response with status 204 (or 304) have a null body in Deno?",
    "options": [
      "204 responses silently drop any body you pass",
      "A body is allowed but ignored by clients",
      "Those statuses are defined as bodyless; passing a body string throws",
      "Only HEAD responses may have null bodies"
    ],
    "correctIndex": 2,
    "explanation": "204 No Content and 304 Not Modified must not carry a body, and the fetch spec/Deno enforces it by throwing on a non-null body.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "What does url.searchParams.set('page','2') do to a URL object in Deno?",
    "options": [
      "It updates the query string (replacing any existing page value) and url.href reflects the change",
      "It only stores the value internally without changing href",
      "searchParams is read-only after construction",
      "It appends a second page parameter every time"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams is live-linked to the URL: set() replaces the key's value and serialises back into href.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "How does statSync/stat on an open Deno.FsFile differ from Deno.stat(path)?",
    "options": [
      "It is identical except it ignores symlinks always",
      "File stat requires --allow-env",
      "Deno.stat(path) stats contents; file.stat() stats metadata only differing by errors",
      "It stats the already-open file descriptor, so it works even if the path was renamed or unlinked after opening"
    ],
    "correctIndex": 3,
    "explanation": "Fstat-style metadata comes from the open handle, avoiding a fresh path lookup — useful when the pathname changed after open.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "What does structuredClone(value) give you in Deno that JSON.parse(JSON.stringify(value)) does not?",
    "options": [
      "A shallow copy sharing nested objects",
      "A deep clone preserving types such as Date, Map, Set, RegExp, and cycles, per the web platform algorithm",
      "Faster cloning guaranteed for every input",
      "Only clones of JSON-serialisable values, but faster"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone handles rich built-in types and cyclic graphs that JSON round-tripping corrupts or rejects.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What does assertInstanceOf(value, cls) from @std/assert check?",
    "options": [
      "That value strictly equals cls's constructor function",
      "That cls is a subclass of value's prototype",
      "That value is an instance of cls (instanceof), failing otherwise",
      "That value has cls's properties, regardless of prototype"
    ],
    "correctIndex": 2,
    "explanation": "assertInstanceOf tests the prototype chain, distinct from assertEquals deep equality or assertStrictEquals identity.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "How do deno.json lint.rules include/exclude differ from lint's top-level ignore?",
    "options": [
      "rules tags/rules tune which lint rules run; exclude (in lint config) keeps paths out of linting entirely",
      "include makes lint format files, exclude makes it delete them",
      "rules fields control fmt indentation instead",
      "There is no exclude support for lint paths"
    ],
    "correctIndex": 0,
    "explanation": "lint.rules selects rule sets/tags and explicit rules, while path excludes skip files wholesale — two different knobs that are easy to confuse.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "`console.log(JSON.stringify({a: undefined, b: 1}))` in Deno prints what?",
    "options": [
      "{\"a\":null,\"b\":1}",
      "{\"a\":undefined,\"b\":1}",
      "It throws a TypeError",
      "{\"b\":1} — undefined-valued properties are dropped by JSON.stringify"
    ],
    "correctIndex": 3,
    "explanation": "JSON.stringify omits properties whose value is undefined (or a function/symbol); null appears only when the value actually is null.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "`const r = await fetch('https://example.com', { method: 'HEAD' }); console.log(r.status === 200 ? 'ok' : 'bad')` with --allow-net on a healthy example.com prints what?",
    "options": [
      "bad",
      "ok",
      "It throws because HEAD responses have no body to read",
      "Nothing; fetch HEAD never resolves"
    ],
    "correctIndex": 1,
    "explanation": "HEAD behaves like GET without a body; the status check still resolves normally given network permission and a healthy host.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "`await Deno.mkdir('./a/b/c', { recursive: true }); console.log('made')` prints what?",
    "options": [
      "made, but only a/b/c exists, not its parents",
      "An AlreadyExists error on the second run only",
      "made, and a, a/b, and a/b/c all now exist",
      "It throws because a does not exist yet"
    ],
    "correctIndex": 2,
    "explanation": "Recursive mkdir creates parents and tolerates existing directories, so the call succeeds and prints made.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "`import data from './cfg.json' with { type: 'json' }; console.log(data.port)` where cfg.json is {\"port\": 9000} runs with --allow-read prints what?",
    "options": [
      "9000",
      "undefined, because JSON imports return strings",
      "A parse error because attributes are unsupported",
      "9000 only after a JSON.parse(data) call"
    ],
    "correctIndex": 0,
    "explanation": "With the json import attribute the module default export is the parsed object, so .port reads directly.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "`const u = new URL('https://x.dev/search?q=deno'); u.searchParams.set('page','2'); console.log(u.href)` prints what?",
    "options": [
      "https://x.dev/search?q=deno (href unchanged)",
      "https://x.dev/search?page=2 (set replaces whole query)",
      "https://x.dev/search?q=deno&page=2&page=2",
      "https://x.dev/search?q=deno&page=2"
    ],
    "correctIndex": 3,
    "explanation": "searchParams is live: set() adds/replaces the key and href serialises the updated query string.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "`Deno.test({ name: 'steps', sanitizeOps: false }, async (t) => { await t.step('inner', () => {}); })` — what does the runner show?",
    "options": [
      "It fails because sanitizeOps:false is invalid syntax",
      "The steps test passes with a passing inner sub-step and ops sanitisation disabled for it",
      "inner runs as a separate top-level test file",
      "The test is skipped because steps need flags"
    ],
    "correctIndex": 1,
    "explanation": "Step subtests report nested under the parent, and per-test options such as sanitizeOps:false are honoured.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "`const m = new Map(); m.set('k', 1); console.log(structuredClone(m).get('k'))` prints what?",
    "options": [
      "undefined — structuredClone converts Maps to plain objects",
      "It throws because Maps cannot be cloned",
      "1",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone preserves Map (unlike JSON round-tripping, which yields {}), so get('k') is 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "`deno.json` sets `\"unstable\": [\"kv\"]` and code uses `await Deno.openKv()` under plain `deno run main.ts`. What happens?",
    "options": [
      "It works — the kv unstable feature is enabled by project config without a CLI flag",
      "It throws UnstableError because config cannot enable unstable APIs",
      "It prompts to add --unstable-kv then continues",
      "Only deno check sees the unstable setting"
    ],
    "correctIndex": 0,
    "explanation": "The unstable array opts the project into listed features, so runtime APIs gated behind them work on a plain run.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "runtime-core"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "`const ch = new BroadcastChannel('room'); ch.postMessage('hi');` in a worker, with the main thread also listening on 'room' — main receives what?",
    "options": [
      "Nothing — BroadcastChannel only works between two workers",
      "The exact object identity sent, shared by reference",
      "An error because channels need --allow-net",
      "The string 'hi' on its BroadcastChannel message event (the sender itself does not get its own message)"
    ],
    "correctIndex": 3,
    "explanation": "BroadcastChannel is same-origin messaging across contexts (not network I/O), delivered to other holders of the channel, hence no --allow-net.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "`console.log(Deno.env.toObject().CI)` under `--allow-env=CI` with CI=true in the shell prints what?",
    "options": [
      "undefined because toObject excludes CI",
      "true",
      "It throws because toObject needs bare --allow-env",
      "An object listing all variables, not just CI"
    ],
    "correctIndex": 1,
    "explanation": "toObject() returns the permitted slice as a plain object, so the granted CI entry is present and string-valued.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "`export const cfg = { port: 8000 } as const; type P = typeof cfg.port; const p: P = 8000;` under deno check — p is accepted as what?",
    "options": [
      "number (widened), so any number assigns",
      "string, because as const forces string literals",
      "The literal type 8000, so p: 8000 is valid but assigning 9000 to a P would error",
      "any, so every assignment checks"
    ],
    "correctIndex": 2,
    "explanation": "as const gives readonly literal types: cfg.port is type 8000, and variables of that type accept only 8000.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "`await Deno.symlink('./real.txt', './link.txt'); console.log(await Deno.readLink('./link.txt'))` under --allow-read --allow-write prints what?",
    "options": [
      "./real.txt",
      "real.txt (normalised bare name)",
      "The contents of real.txt",
      "It throws because readLink needs --allow-env"
    ],
    "correctIndex": 0,
    "explanation": "readLink returns the stored target string of the symlink, which here is the relative path passed to symlink().",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "A handler: `(req, info) => new Response(info.remoteAddr.hostname)` and a request arrives from 127.0.0.1. Body is what?",
    "options": [
      "The server's hostname, not the client's",
      "info is undefined in handlers, so it throws",
      "The request's Host header value instead",
      "127.0.0.1"
    ],
    "correctIndex": 3,
    "explanation": "The second handler argument carries connection info; remoteAddr.hostname is the client's address, not Host header or server name.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "`const fd = await Deno.open('./out.bin', { create: true, write: true }); await fd.write(new TextEncoder().encode('A')); console.log((await fd.stat()).size)` prints what?",
    "options": [
      "0 until close() is called",
      "1",
      "It throws because stat needs a path argument here",
      "3 (the TextEncoder object size)"
    ],
    "correctIndex": 1,
    "explanation": "After writing one byte the open file's size is 1; file.stat() reads the live descriptor, and close is not required to observe it.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "`deno task build` where deno.json is `\"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }` and clean is `\"clean\": \"echo clean\"` — output order is what?",
    "options": [
      "deno check runs, then clean as cleanup",
      "Both run concurrently and order is a race",
      "clean prints first, then deno check runs",
      "It errors because dependencies only work with --unstable-task"
    ],
    "correctIndex": 2,
    "explanation": "Task dependencies run before the dependent command, in declared order — clean first, then the build command.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "`const s = new SharedArrayBuffer(4); new Int32Array(s)[0] = 7; console.log(new Int32Array(s)[0])` in one worker prints what?",
    "options": [
      "7",
      "0 — copies are made on access",
      "It throws without --allow-all",
      "undefined because typed arrays ignore SABs"
    ],
    "correctIndex": 0,
    "explanation": "A SharedArrayBuffer view writes into the shared buffer itself, so a second view in the same context reads 7; across workers the same backing store is shared.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "`deno run --env-file=.staging main.ts` where .staging sets MODE=staging and main.ts logs Deno.env.get('MODE') (with env permission) prints what?",
    "options": [
      "undefined because --env-file only affects deno task",
      "The literal text MODE=staging",
      "null because env files need dotenv packages",
      "staging"
    ],
    "correctIndex": 3,
    "explanation": "--env-file loads the named file into the environment before execution, so Deno.env.get('MODE') yields staging.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "`import type { User } from './types.ts'; const u: User = { id: 1 }; console.log(u.id)` — what loads at runtime?",
    "options": [
      "types.ts executes and its top-level logs print",
      "Only main.ts's own code; the type-only import is erased and types.ts is not evaluated",
      "It throws because type imports need --allow-read at runtime",
      "User is a runtime value that is undefined"
    ],
    "correctIndex": 1,
    "explanation": "import type is purely a checker construct; nothing from types.ts runs at runtime.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "`await Deno.permissions.revoke({ name: 'net' })` after a granted net permission, then `await fetch('https://example.com')` and then `await fetch('https://example.com')` runs non-interactively (no TTY to prompt on) - fetch does what?",
    "options": [
      "Succeeds because revoke only affects read",
      "Prompts again and succeeds on yes",
      "Rejects with a PermissionDenied error for network access",
      "Throws a TypeError about revoke syntax"
    ],
    "correctIndex": 2,
    "explanation": "Revoking withdraws the grant, so the subsequent fetch is denied by the permission system rather than prompting to success in this flow.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Two modules a.ts (`import './b.ts'; export const a = 1; console.log('a')`) and b.ts (`import './a.ts'; console.log('b')`), main imports a.ts. Console order is what?",
    "options": [
      "b then a",
      "a then b",
      "a, b, a again (each module twice)",
      "It throws a circular import error before running"
    ],
    "correctIndex": 0,
    "explanation": "Depth-first evaluation runs b (its import of a is already in-progress, so skipped) before a's body continues — hence b, then a.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "`deno coverage --lcov ./cov.lcov` after `deno test --coverage` — the .lcov file is for what?",
    "options": [
      "Deno re-importing coverage back into deno.lock",
      "Human-only display that deno fmt then formats",
      "The source maps for debugging breakpoints",
      "Consumption by external CI/coverage tooling that understands lcov format"
    ],
    "correctIndex": 3,
    "explanation": "--lcov emits lcov-format records for CI uploaders; re-importing or formatting it is not a Deno workflow.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "`console.log(new URL('https://EXAMPLE.com:443/Path').hostname)` in Deno prints what?",
    "options": [
      "EXAMPLE.com (case preserved)",
      "example.com",
      "example.com:443",
      "It throws because hostnames must be lowercase input"
    ],
    "correctIndex": 1,
    "explanation": "URL parsing normalises the hostname to lowercase (and drops the default port from host), so hostname is example.com.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "`const body = new FormData(); body.append('name', 'deno'); const r = await fetch(url, { method: 'POST', body });` — the Content-Type Deno sends is what?",
    "options": [
      "application/x-www-form-urlencoded",
      "application/json",
      "multipart/form-data; boundary=<generated boundary>",
      "text/plain; charset=utf-8"
    ],
    "correctIndex": 2,
    "explanation": "Passing FormData makes fetch serialise multipart with a generated boundary in Content-Type; overriding it manually would corrupt the body.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "`deno lint --fix bad.ts` where a fixable rule (e.g. no-extra-boolean-cast style fix) matches — afterwards bad.ts is what?",
    "options": [
      "Rewritten with that rule's automatic fix applied",
      "Unchanged, because --fix only reports",
      "Deleted because it failed lint",
      "Formatted with deno fmt defaults everywhere"
    ],
    "correctIndex": 0,
    "explanation": "--fix applies fixable rules' edits in place; unfixable findings are merely reported, and formatting remains deno fmt's job.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "`console.log(import.meta.main)` in the entry file run via `deno run main.ts`, and in an imported helper module respectively prints what?",
    "options": [
      "false in both, because main is only for Worker scripts",
      "true in both modules of the program",
      "It throws outside a worker scope",
      "true in main.ts; false in the helper"
    ],
    "correctIndex": 3,
    "explanation": "import.meta.main marks only the entry-point module; imported modules see false.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "`queueMicrotask(() => console.log('micro')); Promise.resolve().then(() => console.log('promise')); console.log('sync'); setTimeout(() => console.log('timer'), 0);` prints in which order?",
    "options": [
      "sync, timer, micro, promise",
      "sync, micro, promise, timer",
      "micro, promise, sync, timer",
      "sync, promise, micro, timer"
    ],
    "correctIndex": 1,
    "explanation": "Sync logs first, then queued microtasks in registration order (queueMicrotask before the later Promise reaction), then the timer macrotask.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "`const a = [1,2]; const b = structuredClone(a); b.push(3); console.log(a.length)` prints what?",
    "options": [
      "3 (clone shares the array)",
      "undefined because structuredClone returns a frozen copy",
      "2",
      "It throws because arrays need JSON"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone deep-copies, so mutating the clone leaves the original length 2.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "`try { await Deno.readTextFile('./missing.txt'); } catch (e) { console.log(e.name); }` with --allow-read prints what?",
    "options": [
      "NotFound",
      "PermissionDenied",
      "InvalidData",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "A missing readable path is a NotFound error; permission problems would surface as PermissionDenied instead.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "`const spec = 'jsr:@std/assert@1'; const m = await import(spec); console.log(typeof m.assertEquals)` with network/cache prints what?",
    "options": [
      "undefined because dynamic jsr imports are unsupported",
      "It throws because specifiers must be literals",
      "object (the module namespace itself as a function)",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "A variable specifier still resolves as a JSR module specifier at runtime, and assertEquals is an exported function.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "`deno check` on `const x: string = 42;` with deno.json compilerOptions.types=[\"node\"] and no @types/node present — the error is still what kind?",
    "options": [
      "No error, because types restricts checking to node types",
      "A normal type assignment error (number not assignable to string); types[] only filters ambient inclusions",
      "An error only about the missing types package, masking the assignment",
      "It crashes because types must include dom"
    ],
    "correctIndex": 1,
    "explanation": "compilerOptions.types limits automatically included ambient types; it does not disable ordinary type checking of the file.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "`import express from 'npm:express@4'; console.log(typeof express)` under Deno prints what?",
    "options": [
      "object — CJS packages have no default",
      "undefined until express() is called",
      "function (the CommonJS express factory as the default export)",
      "It throws because npm: cannot load CJS"
    ],
    "correctIndex": 2,
    "explanation": "Node compat loads the CJS package and exposes module.exports (the express function) as the default export.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Handler: `() => { throw new Error('boom'); }` in Deno.serve — what does the client receive?",
    "options": [
      "A 500 Internal Server Error response (Deno logs the handler error) rather than the connection hanging",
      "The literal text boom as a 200 body",
      "A 404 because throwing routes to not-found",
      "The server process exits immediately"
    ],
    "correctIndex": 0,
    "explanation": "An exception escaping a handler is caught by the server runtime, logged, and turned into a 500 for that request.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "`new Response('hello', { status: 204 })` constructed in Deno does what?",
    "options": [
      "Sends hello with status 204 anyway",
      "Silently discards hello and sends empty 204",
      "Changes status to 200 to keep the body",
      "Throws when constructed, because 204 must not have a body"
    ],
    "correctIndex": 3,
    "explanation": "Bodyless statuses (204/304) reject a non-null body at construction per the fetch spec.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "`const r = await fetch('https://example.com/redirect', { redirect: 'manual' }); console.log(r.type, r.status)` for a 301 prints what?",
    "options": [
      "basic 301 — manual mode exposes the raw 3xx response with its status and headers",
      "opaqueredirect 0 — manual mode yields an opaque-redirect filtered response and does not follow",
      "followed 200 — manual still follows, just without a body",
      "error 0 — manual mode rejects the promise"
    ],
    "correctIndex": 1,
    "explanation": "Per the fetch spec, redirect:'manual' resolves with an opaqueredirect filtered response (type 'opaqueredirect', status 0) instead of following or exposing the 3xx details.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./x.txt', 'hi');` run with `--allow-read` only (file absent) — result is what?",
    "options": [
      "Writes hi anyway because read implies write",
      "Prompts and writes on approval in any terminal",
      "Rejects/errors with PermissionDenied; x.txt is not created",
      "Creates the file empty then errors"
    ],
    "correctIndex": 2,
    "explanation": "Writing needs --allow-write (scoped or bare); read permission alone denies the create/write.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "`console.log(Deno.uid())` under `--allow-sys=uid` prints what?",
    "options": [
      "The current user's numeric uid as a number",
      "PermissionDenied because uid needs bare --allow-sys",
      "undefined — uid is a string path",
      "The username string instead of a number"
    ],
    "correctIndex": 0,
    "explanation": "Scoped sys grants expose just the named query; uid returns the numeric user id.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Workspace root has `\"lock\": false` in deno.json and a member runs `deno cache` — deno.lock is what?",
    "options": [
      "Created at root anyway by cache",
      "Created inside the member folder instead",
      "Only created after deno publish",
      "Not created/used for the workspace, per the lock setting"
    ],
    "correctIndex": 3,
    "explanation": "The lock option false disables lockfile usage for that config scope, so cache does not emit a deno.lock.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "`deno remove jsr:@std/assert` in a project whose deno.json imports map '@std/assert' to jsr — the import map entry is what?",
    "options": [
      "Left untouched; only the cache copy is deleted",
      "Removed (or updated) along with the lockfile refreshed by Deno",
      "Replaced with an npm: specifier automatically",
      "Kept because remove only works on package.json"
    ],
    "correctIndex": 1,
    "explanation": "deno remove edits deno.json dependency declarations including import-map entries it manages, then updates the lock.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "`const f = await Deno.open('./data.txt'); console.log((await f.stat()).isFile)` for a regular file prints what?",
    "options": [
      "false — isFile is only on Deno.stat for directories",
      "It throws because stat is path-only",
      "true",
      "undefined because file stat lacks isFile"
    ],
    "correctIndex": 2,
    "explanation": "FileInfo from either path-stat or open-file stat exposes isFile; a regular file yields true.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "`deno run --allow-net main.ts` where main calls `Deno.env.get('PORT')` and PORT is set in the shell — the read does what?",
    "options": [
      "Throws/denied (PermissionDenied) because env was not granted",
      "Returns the PORT value because net implies env",
      "Returns undefined silently for ungranted env reads",
      "Prompts once and then returns PORT"
    ],
    "correctIndex": 0,
    "explanation": "Env access is a separate permission; --allow-net does not include it, so Deno.env.get is denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "`class C { #secret = 42; reveal() { return this.#secret; } } console.log(new C().reveal())` in a .ts file under deno run prints what?",
    "options": [
      "A type error because #private needs --unstable",
      "undefined because private fields are erased",
      "It throws at runtime in Deno's transpiler",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "ECMAScript private fields are ordinary JS supported by Deno's engine; TypeScript private keyword differs but # fields run as written.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "web-apis"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "`deno publish --dry-run` in a package missing the exports field — output is what?",
    "options": [
      "Successful dry-run because exports only matter on real publish",
      "A validation failure about missing exports (dry-run still validates the publishable config)",
      "It publishes to a staging registry called dry-run",
      "The package is uploaded but marked private"
    ],
    "correctIndex": 1,
    "explanation": "Publish validation, including exports, runs even in dry-run mode; a missing exports field fails before any upload.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "`Deno.serve({ onListen({ port }) { console.log('port', port); } }, handler)` with port 9000 — onListen receives what?",
    "options": [
      "The Request for the first connection",
      "undefined because callbacks are not supported",
      "An object whose port is 9000, logged at startup",
      "The number 9000 directly as the argument"
    ],
    "correctIndex": 2,
    "explanation": "onListen receives server info including the bound port, replacing the default 'Listening on...' log when supplied.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "`const u = new URL('./sibling.ts', 'https://example.com/app/main.ts'); console.log(u.href)` prints what?",
    "options": [
      "https://example.com/app/sibling.ts",
      "https://example.com/sibling.ts",
      "./sibling.ts unchanged (relative stays relative)",
      "https://example.com/app/main.ts/sibling.ts"
    ],
    "correctIndex": 0,
    "explanation": "URL resolution replaces the last path segment of the base, yielding the sibling file URL.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "modules-and-imports"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "`await fetch('https://api.example.com', { headers: { 'x-token': 't' } })` under `--allow-net=other.com` only — result is what?",
    "options": [
      "Succeeds because headers grant host access",
      "Succeeds because fetch ignores scope ports/hosts",
      "Redirects the request to other.com automatically",
      "Rejects with a permission error; api.example.com is not in the allow list"
    ],
    "correctIndex": 3,
    "explanation": "Scoped --allow-net is an allowlist of hosts; a non-listed host is denied regardless of headers.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "`t.step('does X', () => { assertEquals(1, 2); })` inside a Deno.test — runner reporting is what?",
    "options": [
      "Only an inner warning; parent still passes",
      "The parent test fails and the failing step is shown nested under it",
      "Two unrelated top-level tests are reported",
      "The step is retried until it passes"
    ],
    "correctIndex": 1,
    "explanation": "A throwing step fails its step and propagates failure to the parent test's report.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "A worker sets `self.onerror = (e) => console.log('caught', e.message)` for its own uncaught throws — is that the main-thread channel?",
    "options": [
      "Yes, self.onerror IS the main-thread notification",
      "Neither exists; worker errors crash the process",
      "No — self.onerror inside the worker handles errors in the worker's global scope; the main thread observes the Worker object's error event",
      "Only postMessage can report errors"
    ],
    "correctIndex": 2,
    "explanation": "Each context has its own error handling; cross-thread notification to the spawner is via the Worker object's onerror/error event in the main thread.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "`deno completions bash > ~/.bash_completion.d/deno` then pressing Tab after typing `deno ru` in bash does what?",
    "options": [
      "Offers deno subcommand completions such as run",
      "Runs deno run immediately",
      "Completes filenames in deno.json",
      "Downloads the deno binary"
    ],
    "correctIndex": 0,
    "explanation": "The generated script teaches bash to complete deno subcommands/flags; it has no execution or download side effect.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Member packages/a imports `jsr:@scope/b@*` where packages/b is a workspace member named @scope/b — resolution uses what?",
    "options": [
      "Always the published JSR registry copy",
      "An error because members cannot import each other",
      "The npm registry as a fallback",
      "The local workspace member (link) rather than fetching a published version"
    ],
    "correctIndex": 3,
    "explanation": "Workspace members resolve jsr: specifiers to sibling members locally, which is the point of monorepo linking.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "modules-and-imports"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "`const o = { when: new Date(0) }; console.log(structuredClone(o).when instanceof Date)` prints what?",
    "options": [
      "false — Dates clone to strings",
      "true",
      "It throws because Date is not cloneable",
      "false — clone yields a plain object"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone preserves Date instances (unlike JSON, which would stringify), so instanceof Date holds.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "What does --allow-write=./out restrict, compared with bare --allow-write?",
    "options": [
      "Reads anywhere plus writes under ./out",
      "Writes only by processes spawned from ./out",
      "Writes (create/truncate/write APIs) only under ./out; other paths are denied",
      "It grants write on ./out and read on the whole disk"
    ],
    "correctIndex": 2,
    "explanation": "Write scopes limit mutating filesystem APIs to the listed path prefixes; reading elsewhere still needs --allow-read.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "What is the role of a \"workspace\" field that lists explicit member paths instead of a glob?",
    "options": [
      "It enumerates members one by one, so only those folders are treated as workspace packages",
      "It excludes the listed folders from every member",
      "Explicit lists disable the shared lockfile",
      "Members in an explicit list cannot depend on each other"
    ],
    "correctIndex": 0,
    "explanation": "A members array may be explicit paths or globs; explicit entries enrol exactly those packages in the workspace.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "How does Deno.serve handle HTTP/2 or WebSocket upgrades in a handler, at a high level?",
    "options": [
      "Only through node:http compatibility servers",
      "Handlers cannot participate; the runtime auto-upgrades everything",
      "WebSocket upgrade requires --allow-run",
      "Via standard web APIs on the Request/Response (e.g. upgrading with Deno.upgradeWebSocket), built on the same handler contract"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve gives you the raw Request and helpers such as upgradeWebSocket to claim the connection for a WebSocket.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "What does fetch() do with a relative URL like fetch('/api') in a Deno server script (no browser base)?",
    "options": [
      "It resolves against http://localhost:8000 automatically",
      "It throws because there is no base URL to resolve '/api' against in a non-browser context",
      "It resolves against the cwd as a file path",
      "Relative fetch is rewritten to https://deno.com"
    ],
    "correctIndex": 1,
    "explanation": "Server-side fetch needs absolute URLs (or an explicit base via new Request(url, base)); there is no page origin to resolve against.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "runtime-core"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "What does Deno.remove(path, { recursive: true }) do that the non-recursive form does not?",
    "options": [
      "It also deletes the parent directory afterwards",
      "It moves the path to a trash/undo folder",
      "It deletes a directory tree; without recursive, removing a non-empty directory errors",
      "Recursive remove ignores permission checks"
    ],
    "correctIndex": 2,
    "explanation": "recursive:true enables deleting populated directories; permission checks still apply in both forms.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What does the global CustomEvent add over plain Event in Deno?",
    "options": [
      "A detail payload property carrying arbitrary data with the event",
      "Automatic dispatch to Deno.env listeners",
      "Persistence of events across restarts",
      "Typed listener registration in the runtime"
    ],
    "correctIndex": 0,
    "explanation": "CustomEvent(event, { detail }) attaches structured data to a dispatched event, the standard web-platform pattern.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "What is the purpose of --coverage when running deno test?",
    "options": [
      "It runs tests against every branch of a git repo",
      "It increases test timeout multipliers",
      "It uploads results to a coverage service automatically",
      "It records which lines/branches tests executed so deno coverage can report on them"
    ],
    "correctIndex": 3,
    "explanation": "--coverage instruments the run and stores data that deno coverage later renders (table or --lcov); nothing is uploaded automatically.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "debugging-and-coverage"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What does excluding a tag in deno.json lint config achieve, e.g. excluding the 'recommended' tag?",
    "options": [
      "It formats files without those tags",
      "It stops the rules in that tag from running, narrowing the lint rule set",
      "It removes the tag from all files' comments",
      "Excluded-tag rules still run but only warn"
    ],
    "correctIndex": 1,
    "explanation": "lint.rules.tags include/exclude select rule sets; excluding a tag removes its rules from the active set entirely.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "How are arguments after a task's own name passed when running deno task?",
    "options": [
      "They are ignored unless the task declares args",
      "They become environment variables for the task",
      "Extra arguments after `deno task <name>` are appended to the task command line",
      "They are only valid before the task name"
    ],
    "correctIndex": 2,
    "explanation": "deno task greet -- world appends world to greet's command, so the script sees it in Deno.args (the -- separator is conventional shell style).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "What is the difference between a module worker and a classic worker in Deno?",
    "options": [
      "A module worker (type:'module') can use import/export; a classic worker runs a single classic script",
      "Classic workers are faster because they skip parsing",
      "Module workers share globals with the main thread",
      "Classic workers support top-level await, module workers do not"
    ],
    "correctIndex": 0,
    "explanation": "type:'module' enables ES module semantics (imports, top-level await) inside the worker; classic workers load one plain script.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "How should a Deno program that needs a secret in production obtain it, rather than hard-coding it?",
    "options": [
      "Baked into deno.json tasks as a literal string",
      "Fetched from a public paste URL at startup",
      "Stored in a comment at the top of main.ts",
      "From the environment (or a secrets store injected as env vars), read with Deno.env under a scoped --allow-env"
    ],
    "correctIndex": 3,
    "explanation": "Env-injected secrets keep credentials out of source and history; Deno.env is the runtime read path, scoped by permission.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "What does `deno types` output?",
    "options": [
      "A list of every type used in the current project",
      "The TypeScript declaration (.d.ts) files bundled with this Deno runtime, for editor/tooling use",
      "The generated types for a JSR package you publish",
      "Type errors from the last deno check run"
    ],
    "correctIndex": 1,
    "explanation": "deno types prints the runtime's own lib .d.ts contents (useful to configure editors); project types come from deno check/info instead.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "What must be true of a JSR package's version numbers?",
    "options": [
      "Any string is accepted as a version",
      "Versions auto-increment with every publish",
      "They follow semantic versioning, and published versions are immutable on JSR",
      "Published versions can be overwritten with a force flag"
    ],
    "correctIndex": 2,
    "explanation": "JSR requires valid semver and forbids replacing a published version, so consumers' lockfiles stay trustworthy.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "How does Deno represent a stack trace line for TypeScript code in --inspect sessions?",
    "options": [
      "Mapped back to the original .ts source lines via source maps, not emitted JS",
      "Shown as raw V8 bytecode positions",
      "Only available with --unstable-debugger",
      "Stack traces always show compiled JavaScript files"
    ],
    "correctIndex": 0,
    "explanation": "Deno serves source maps to the inspector so breakpoints and traces point at the TypeScript you wrote.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "What is Deno.Command's output() result shape?",
    "options": [
      "A single decoded string combining stdout and stderr",
      "A readline stream of child output lines",
      "Just the exit code as a number",
      "An object with code/success and stdout/stderr byte arrays (Uint8Array)"
    ],
    "correctIndex": 3,
    "explanation": "output() collects the child's streams as bytes plus exit info; decoding stdout is your job (e.g. TextDecoder), unlike spawn-style line APIs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "What does deno info --json add over plain deno info?",
    "options": [
      "Extra human-readable colour output",
      "Machine-readable JSON describing modules, dependencies, and cache locations (for tooling)",
      "A JSON copy of deno.lock contents",
      "Publishing metadata for JSR packages"
    ],
    "correctIndex": 1,
    "explanation": "--json switches the same diagnostic data to a structured form scripts can consume, instead of the terminal report.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Why do two specifiers that resolve to the same URL via different strings sometimes still load one module instance?",
    "options": [
      "Deno dedupes by file basename only",
      "Each specifier string always creates a separate instance",
      "Because Deno keys modules by their resolved URL, so aliases of one URL share a single evaluated instance",
      "Aliases load twice but share mutable exports silently"
    ],
    "correctIndex": 2,
    "explanation": "Module identity follows the resolved URL; reaching the same URL by two specifier spellings yields the same instance (different URLs, e.g. differing query strings, are different).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What does the \"imports\" field NOT do in deno.json?",
    "options": [
      "It does not install packages by itself the way npm install edits node_modules; it maps specifiers to resolutions Deno then fetches/caches",
      "Map bare specifiers to URLs or local paths",
      "Redirect a specifier to a different version",
      "Live alongside a lockfile for reproducibility"
    ],
    "correctIndex": 0,
    "explanation": "Imports is a specifier-resolution map; fetching/caching/locking happen through normal module loading, not an install step.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "What compatibility shim must an npm package that requires Node's process.exit holder use under Deno?",
    "options": [
      "A hand-written process polyfill file imported first",
      "--allow-all replaces the need for process",
      "npm packages must be rewritten to use Deno.exit",
      "node:process (global process) provided by the Node compatibility layer"
    ],
    "correctIndex": 3,
    "explanation": "Deno's Node compat supplies node: built-ins including process, so most CJS packages run unmodified.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "What does Response.json(data) do that new Response(JSON.stringify(data)) does not do for you?",
    "options": [
      "It streams the JSON without buffering ever",
      "It sets the application/json content type automatically along with serialising the body",
      "It validates data against a schema",
      "It returns a Response with status 201 by default"
    ],
    "correctIndex": 1,
    "explanation": "Response.json handles serialisation and the JSON content-type header; the status defaults to 200 in both forms.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "How does Deno handle a fetch() to an http:// URL when only an https allowance was intended?",
    "options": [
      "http is silently upgraded to https always",
      "http URLs are always denied in Deno",
      "Permission is per host/URL regardless of scheme wording; --allow-net grants the host, and both schemes to that host are governed by the same grant list",
      "Scheme selects a separate permission flag"
    ],
    "correctIndex": 2,
    "explanation": "Network permission is host-scoped (optionally host:port); there is no separate allow-http flag, so be deliberate about which hosts you grant.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What does Deno.pid return, and which permission does it need?",
    "options": [
      "The current process's numeric pid, requiring --allow-sys (or a scoped sys grant for pid)",
      "The parent shell's pid without any permission",
      "A string hostname of the machine",
      "The pid of the most recently spawned child only"
    ],
    "correctIndex": 0,
    "explanation": "pid is a sys query: Deno.pid() returns this process's numeric id and is gated by --allow-sys scope, unlike the permission-free Deno.version metadata.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Which command verifies that a Deno project's types and module graph are sound without executing the program?",
    "options": [
      "deno run --check-only (no such mode)",
      "deno lint --types",
      "deno publish --dry-run in non-package projects",
      "deno check"
    ],
    "correctIndex": 3,
    "explanation": "deno check type-checks and resolves the graph without running user code; --check-only is not a run mode.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "cli-tooling",
      "typescript"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "What does scoped --allow-env=CI,HOME permit that --allow-env=CI does not?",
    "options": [
      "Setting any variable whose name contains CI",
      "Reading CI and HOME variables; all other variables remain denied",
      "Reading HOME from the .env file automatically",
      "Unlimited env writes but scoped reads"
    ],
    "correctIndex": 1,
    "explanation": "Comma-separated scopes union the named variables under one flag; unlisted names stay denied for both get and set.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Why might `deno fmt` reorder or collapse braces in a way that surprises someone expecting a fixed style?",
    "options": [
      "fmt preserves author style and only fixes indentation",
      "fmt uses the TypeScript compiler's emitter",
      "Because deno fmt applies Deno's canonical formatting choices (via dprint), configurable only through its exposed options",
      "Reordering is caused by deno lint --fix, not fmt"
    ],
    "correctIndex": 2,
    "explanation": "deno fmt is opinionated and config exposes options like lineWidth/indentation; it does not preserve arbitrary author style.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What does Deno.permissions.query({ name: 'run', cmd: 'git' }) check that a plain query does not?",
    "options": [
      "Whether permission to run that specific command is granted, not just run in general",
      "Whether a subprocess named git is currently executing",
      "It starts git with inherited permissions",
      "Query with cmd is read-only informational only for env"
    ],
    "correctIndex": 0,
    "explanation": "Scoped queries mirror scoped flags: name plus scope (cmd/path/host) asks about that narrow grant, e.g. for run.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "What does a workspace member's own \"exports\" field control when other members import it by package name?",
    "options": [
      "The member's test file discovery patterns",
      "Whether the member shares the root lockfile",
      "The member's fmt line width",
      "Which entry points consumers of that member package may import"
    ],
    "correctIndex": 3,
    "explanation": "Exports maps the package's public subpaths for importers — same role as in a standalone publishable package.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "modules-and-imports"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "How can a Deno.serve handler tell a GET request for /users/42 apart from /users/43 without a router?",
    "options": [
      "By reading Deno.args, which receives the path",
      "By inspecting new URL(req.url).pathname segments (or the full URL) in the handler",
      "Handlers receive a req.params object automatically",
      "Only frameworks may inspect the path"
    ],
    "correctIndex": 1,
    "explanation": "Stock Deno.serve hands you the Request; deriving route segments from its URL is the baseline technique routers build on.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "What does fetch() resolve with for a 404 response (before you read the body)?",
    "options": [
      "A rejected promise with the 404 as an exception",
      "undefined, because error statuses have no response object",
      "A Response with status 404 — fetch rejects only on network/permission failures, not HTTP error statuses",
      "A redirect to an error page automatically"
    ],
    "correctIndex": 2,
    "explanation": "fetch follows the web model: HTTP error statuses resolve normally and your code checks res.ok/status; only transport/permission failures reject.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Which API creates a temporary file with a generated unique name in Deno?",
    "options": [
      "await Deno.makeTempFile() (async; optionally with a directory and suffix)",
      "Deno.createTempFileSync() mirrors the async form",
      "Temp files are created only with Deno.writeFileSync(path)",
      "makeTempFileSync() is the documented name"
    ],
    "correctIndex": 0,
    "explanation": "Deno's temp helpers are async (makeTempFile/makeTempDir) and return a path that does not collide with existing files; similarly-named sync guesses do not exist.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "What does adding an event listener with { once: true } change on an EventTarget in Deno?",
    "options": [
      "The event can only be dispatched once globally",
      "once listeners run before all other listeners",
      "It makes dispatchEvent return the listener count",
      "The listener is removed automatically after its first invocation"
    ],
    "correctIndex": 3,
    "explanation": "once is a standard EventTarget option: first call auto-removes the listener, preventing repeated handling.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "What does deno test --filter <pattern> match against?",
    "options": [
      "Only file names on disk",
      "Test names (including step names), running only tests whose names match",
      "Assertion messages inside tests",
      "Git branch names for conditional tests"
    ],
    "correctIndex": 1,
    "explanation": "--filter selects tests by name pattern at runtime, distinct from file discovery patterns.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "How do you stop deno lint from checking a generated file in a project?",
    "options": [
      "Add the file to deno.lock",
      "Rename it to .ts so lint ignores it",
      "Exclude its path in deno.json (lint exclude / fmt exclude as appropriate), so the tool skips it",
      "Lint always checks everything; exclusion is impossible"
    ],
    "correctIndex": 2,
    "explanation": "Path exclusions in deno.json's lint/format config keep generated files out of those tools' scope.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "What environment do deno task commands run with?",
    "options": [
      "The invoking shell's inherited environment (so PATH, CI variables, and exported secrets carry through)",
      "A clean environment containing only PATH",
      "Only variables declared in deno.json tasks",
      "The environment is cleared for reproducibility"
    ],
    "correctIndex": 0,
    "explanation": "Tasks run through the platform shell inheriting your environment — that is how PATH and secrets reach them; a task that needs a specific value should set it in its command.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "environment"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "When is terminating a busy worker with worker.terminate() preferable to posting a stop message?",
    "options": [
      "Always prefer terminate; messages are deprecated",
      "Terminate also terminates the main thread",
      "Messages cannot be posted to workers at all",
      "When the worker is stuck in synchronous computation and cannot process a message"
    ],
    "correctIndex": 3,
    "explanation": "A blocked event loop cannot receive a graceful message, so terminate() is the escape hatch; responsive workers should shut down by message.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "What does Deno.env.set do about variables already exported by the shell?",
    "options": [
      "It writes through to the parent shell's environment",
      "It replaces the value in the process environment view (for this process; it does not export back to the parent shell)",
      "It requires --allow-env with a bare scope only",
      "Setting an existing variable throws"
    ],
    "correctIndex": 1,
    "explanation": "env.set mutates the current process's environment copy; it cannot modify the shell that launched Deno, and is governed by --allow-env scope.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Why does Deno type-check by default on run, unlike transpiler-only runners?",
    "options": [
      "Because V8 requires types to execute",
      "Type checking is performed by the Deno binary's JIT",
      "To catch type errors early with zero-config tooling; --no-check opts out for speed or JS-only workflows",
      "Transpilers cannot emit JavaScript without types"
    ],
    "correctIndex": 2,
    "explanation": "Deno's batteries-included design type-checks .ts on run by default; deno run --no-check (and test --no-check) skip it deliberately.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "What is a JSR package's \"slow types\" problem at publish time?",
    "options": [
      "Exports whose inferred types are too complex/slow for consumers' editors to check quickly, flagged by publish linting",
      "A package that only loads on slow networks",
      "Version 0.x packages are labelled slow types",
      "Types generated in JavaScript instead of TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "deno publish warns/errors on exports needing heavy inference (slow types) because consumers pay that cost in their IDEs.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "How does an inspector breakpoint in a top-level await module behave in Deno?",
    "options": [
      "Top-level await modules cannot be debugged",
      "Breakpoints bind only before first await",
      "It requires wrapping code in a function first",
      "It pauses when execution reaches it after prior awaits resolve, with source-mapped .ts positions"
    ],
    "correctIndex": 3,
    "explanation": "Async module evaluation still flows through the inspector normally; await points simply suspend execution until resumed/completed.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "modules-and-imports"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What is the main difference between Deno.serve defaults and manually calling Deno.listen + serveHttp-style loops?",
    "options": [
      "Manual listen is HTTP-aware and serve is raw TCP",
      "Deno.serve manages the HTTP lifecycle for you; manual listen gives raw connections you must implement HTTP over yourself",
      "Both require writing your own TLS termination identically",
      "Deno.serve is only for frameworks, not app code"
    ],
    "correctIndex": 1,
    "explanation": "Deno.serve is the supported high-level HTTP server; dropping to listen/accept means implementing protocol handling yourself.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "http-server"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "What does deno upgrade do?",
    "options": [
      "Upgrades every npm dependency to latest",
      "Upgrades deno.json schema v1 to v2 in place",
      "Downloads and installs a newer Deno release in place (self-update), when run with permission to do so",
      "It upgrades the project's lockfile format only"
    ],
    "correctIndex": 2,
    "explanation": "deno upgrade is the CLI self-update mechanism; dependency upgrades are deno add/update territory instead.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "What do bare specifiers mean in a Deno file that sits outside any deno.json/package.json project?",
    "options": [
      "They cannot be resolved by import map or package lookup, so loading fails unless made absolute (URL/node:/npm:/jsr:) or given a config",
      "They resolve against DENO_DIR automagically",
      "Bare specifiers fall back to the cwd as a directory import",
      "Any bare name is treated as an https URL to deno.land"
    ],
    "correctIndex": 0,
    "explanation": "Resolution needs a mapping (import map, package.json, or an explicit scheme); an orphan file has none, so bare imports fail.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Why pin a jsr: major like @1 in an import map instead of tracking latest overall?",
    "options": [
      "@1 means exactly version 1.0.0 forever",
      "Latest overall is always safer for production",
      "Import maps cannot use ranges, only exact pins",
      "To constrain breaking-change risk to one major line while still receiving compatible 1.x updates, pinned exactly by the lockfile"
    ],
    "correctIndex": 3,
    "explanation": "Major specifiers balance freshness and stability, and the lockfile records the precise build every machine uses.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What Node-specific global does Deno provide for code expecting __dirname?",
    "options": [
      "A global __dirname injected into every module",
      "Node compat provides fileURLToPath(import.meta.url)-based helpers via node:url; __dirname itself is not a Deno global, so ESM code derives paths from import.meta.url",
      "__filename and __dirname both exist in Deno ESM",
      "Deno sets __dirname to the cwd always"
    ],
    "correctIndex": 1,
    "explanation": "ESM has no __dirname anywhere; use new URL('.', import.meta.url) / fileURLToPath — Node-compat shims handle CJS packages internally.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "How can a handler set a cookie in a Deno.serve response?",
    "options": [
      "Via res.cookie() helper on Response",
      "Cookies require --allow-env=COOKIE",
      "By adding a Set-Cookie header (repeatable) to the Response headers",
      "Only frameworks can set cookies"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers support Set-Cookie; append rather than set when sending multiple cookies.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "What does the second argument to fetch's URLSearchParams-based GET building typically avoid?",
    "options": [
      "Manual string concatenation of query parameters (encoding errors for spaces, &, etc.)",
      "Having to pass --allow-net twice",
      "Encoding the URL host",
      "Following redirects automatically"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams/URL handles percent-encoding correctly, avoiding hand-rolled query bugs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "What does Deno.chmod(path, 0o755) change, and under which permission?",
    "options": [
      "File contents, requiring --allow-read",
      "Ownership of the file, requiring --allow-sys",
      "It only works on files created by this process",
      "A file's permission bits, requiring --allow-write for the path"
    ],
    "correctIndex": 3,
    "explanation": "chmod adjusts mode bits under write permission scope; it is not a content or ownership API.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "What does performance.now() give you in Deno beyond Date.now()?",
    "options": [
      "Wall-clock date and time in UTC",
      "A high-resolution monotonic timestamp (fractional ms) unaffected by system clock changes",
      "A timestamp requiring --allow-sys",
      "Random jitter for benchmarking fairness"
    ],
    "correctIndex": 1,
    "explanation": "performance.now is the web-platform monotonic clock for measuring durations; Date.now is wall-clock and can jump.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "What does deno bench measure that deno test does not?",
    "options": [
      "Whether code passes type checking faster",
      "Memory usage of the Deno binary at install",
      "Execution time of benchmark functions (with iteration reporting), separate from pass/fail test assertions",
      "Network latency to JSR"
    ],
    "correctIndex": 2,
    "explanation": "deno bench runs *bench* files/functions and reports timing statistics; tests assert correctness instead.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "What is the effect of lint 'exclude' paths that overlap fmt excludes in deno.json?",
    "options": [
      "Each tool honours its own exclude list; a path must be excluded for a tool to skip it (they are separate configs)",
      "Excluding from one automatically excludes from the other",
      "Both tools then delete the files",
      "Excludes are global to the workspace root only"
    ],
    "correctIndex": 0,
    "explanation": "lint and fmt keep separate configuration (including excludes), so generated files may need excluding from each tool explicitly.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "`const path = './data/../data/file.txt'; const u = new URL(path, import.meta.url); console.log(u.pathname.endsWith('/data/file.txt'))` prints what?",
    "options": [
      "false — .. is preserved literally in pathname",
      "It throws because relative URL bases are unsupported",
      "true only after Deno.readTextFile fetches it",
      "true — URL resolution normalises the .. segment"
    ],
    "correctIndex": 3,
    "explanation": "new URL resolves dot segments against the base, collapsing data/../data to data, so the pathname ends with /data/file.txt.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "modules-and-imports"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "`console.log(typeof Deno.makeTempFile)` and `await Deno.makeTempFile({ suffix: '.log' })` — the returned path ends with what?",
    "options": [
      "function, and the path ends with .tmp always",
      ".log (suffix honoured), and the value logged first is function",
      "undefined — makeTempFile is not a function",
      "It throws because suffix needs a dir option"
    ],
    "correctIndex": 1,
    "explanation": "makeTempFile is a function returning a generated path; options.suffix is appended to the generated name.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "EventTarget: `const t = new EventTarget(); let n = 0; t.addEventListener('ping', () => n++, { once: true }); t.dispatchEvent(new Event('ping')); t.dispatchEvent(new Event('ping')); console.log(n)` prints what?",
    "options": [
      "2 — once only affects async listeners",
      "0 — dispatchEvent needs a DOM window",
      "1",
      "It throws because EventTarget is browser-only"
    ],
    "correctIndex": 2,
    "explanation": "once:true auto-removes after the first dispatch, so the second ping has no listener and n stays 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "`deno test --filter adds` with tests named 'adds numbers' and 'subtracts' runs what?",
    "options": [
      "Only 'adds numbers' (name matches the filter)",
      "Both, because filter matches files not names",
      "Neither, because --filter needs a regex file",
      " subtracts too, as the default case"
    ],
    "correctIndex": 0,
    "explanation": "--filter selects by (sub)test name pattern; non-matching tests are skipped in that run.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "`deno.json` lint excludes './gen/**' and `deno lint` runs on gen/out.ts with a lint error — the error is what?",
    "options": [
      "Reported, because excludes only apply to fmt",
      "Reported as a warning only",
      "Lint deletes gen/out.ts",
      "Not reported — the excluded path is skipped by lint"
    ],
    "correctIndex": 3,
    "explanation": "Lint path excludes remove files from lint's scope entirely, unlike fmt which has its own exclude list.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "`deno task greet -- Ada` where greet is `deno run greet.ts` and greet.ts logs Deno.args[0] prints what?",
    "options": [
      "-- (the separator is passed through)",
      "Ada",
      "undefined because task args are dropped",
      "Ada only if greet declares args in deno.json"
    ],
    "correctIndex": 1,
    "explanation": "Arguments after the task name (conventionally after --) are appended to the task command, landing in the script's Deno.args.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Worker main: `w.postMessage('stop')`; worker is busy in a synchronous while loop and never reads messages. Main then calls `w.terminate()`. Result?",
    "options": [
      "The stop message is processed first, then it exits cleanly",
      "terminate() queues behind the loop",
      "The worker is killed immediately despite the unread stop message",
      "Both threads exit together"
    ],
    "correctIndex": 2,
    "explanation": "terminate() forcibly stops the worker thread; a blocked event loop cannot honour a queued graceful message first.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "`Deno.env.set('MODE', 'prod'); console.log(Deno.env.get('MODE'))` under `--allow-env=MODE` prints what?",
    "options": [
      "prod",
      "It throws because MODE was not in the shell",
      "The shell's old MODE value",
      "undefined — set only works for unset vars"
    ],
    "correctIndex": 0,
    "explanation": "A scoped env grant covers both reading and writing that named variable within the process.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "`deno run --no-check main.ts` where main.ts has `const s: string = 42; console.log(s)` prints what?",
    "options": [
      "A type error before execution, exit 1",
      "42 only after prompting to skip checks",
      "Nothing — --no-check disables execution too",
      "42 (runs fine; type checking is skipped)"
    ],
    "correctIndex": 3,
    "explanation": "--no-check suppresses the default type-check-on-run, so the (unchecked) program executes and logs 42.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Handler returns `Response.json({ ok: true })` — a client sees Content-Type what?",
    "options": [
      "text/plain; charset=utf-8 (the Response default for strings)",
      "application/json (set by Response.json)",
      "application/x-www-form-urlencoded",
      "No content type is set automatically"
    ],
    "correctIndex": 1,
    "explanation": "Response.json serialises and sets application/json content type for you, unlike a bare string body which defaults to text/plain.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "`const res = await fetch('https://missing.example.invalid');` with --allow-net on a machine with no DNS for that host — outcome?",
    "options": [
      "It resolves with status 404",
      "It resolves with status 0 and empty body",
      "The promise rejects with a network/DNS error",
      "It retries forever until DNS succeeds"
    ],
    "correctIndex": 2,
    "explanation": "Unresolvable hosts are transport failures, so fetch rejects (TypeError-style) rather than resolving an HTTP status.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "`await Deno.remove('./empty-dir', { recursive: true })` on an existing empty directory under --allow-write does what?",
    "options": [
      "Removes the directory successfully",
      "Throws because recursive is only for files",
      "Requires --allow-read in addition to do anything",
      "Leaves the directory but empties it"
    ],
    "correctIndex": 0,
    "explanation": "recursive permits directory removal (empty or not); write permission governs the operation.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "`const t0 = performance.now(); const dt = performance.now() - t0; console.log(typeof dt)` prints what?",
    "options": [
      "string (performance returns formatted text)",
      "bigint always in Deno",
      "undefined on server runtimes",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() returns fractional milliseconds as a number; subtracting two readings yields a number duration.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "`deno bench` on a file with a Deno.bench('parse', ...) benchmark reports what?",
    "options": [
      "A test failure if parse returns false",
      "Timing iterations for 'parse' (throughput/latency stats), not pass/fail",
      "Only a total runtime with no per-benchmark rows",
      "It type-checks benchmarks instead of running them"
    ],
    "correctIndex": 1,
    "explanation": "Deno.bench registers timed functions that deno bench executes repeatedly and summarises — correctness assertions are deno test's job.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "`const h = new Headers(); h.append('set-cookie', 'a=1'); h.append('set-cookie', 'b=2'); console.log(h.getSetCookie().length)` prints what?",
    "options": [
      "1 — append replaces the previous cookie",
      "It throws because Set-Cookie cannot be appended",
      "2",
      "0 — cookies are hidden from Headers"
    ],
    "correctIndex": 2,
    "explanation": "Multiple Set-Cookie values are appended (not merged like other headers), and getSetCookie() exposes them individually.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "`await Deno.chmod('./script.sh', 0o755)` under `--allow-read` only — result is what?",
    "options": [
      "PermissionDenied error; mode bits unchanged",
      "Succeeds because chmod is metadata, not write",
      "Succeeds if the file is readable",
      "Prompts and applies on approval"
    ],
    "correctIndex": 0,
    "explanation": "chmod needs --allow-write scoped to the path; read permission alone denies it.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "`console.log(new CustomEvent('ready', { detail: { n: 7 } }).detail.n)` prints what?",
    "options": [
      "undefined — detail is not stored",
      "It throws because CustomEvent is DOM-only",
      "The string [object Object]",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "CustomEvent stores the detail payload verbatim, so .detail.n reads 7.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "`deno upgrade` run by a user whose DENO_DIR is read-only — outcome is what?",
    "options": [
      "It silently switches to a CDN version at runtime",
      "It fails to install the new binary (permission/filesystem error), leaving the old one in place",
      "It upgrades dependencies instead as a fallback",
      "It prompts to run with --allow-all then proceeds"
    ],
    "correctIndex": 1,
    "explanation": "Self-update writes the new binary into the install location; a read-only DENO_DIR/install path makes that write fail loudly.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "An orphan script /tmp/x.ts does `import { x } from '@std/assert'` with no deno.json anywhere above it — loading does what?",
    "options": [
      "Resolves @std/assert from the global cache automatically",
      "Treats bare specifiers as deno.land URLs",
      "Fails to resolve '@std/assert' — no import map or package config applies",
      "Prompts to create a deno.json then retries"
    ],
    "correctIndex": 2,
    "explanation": "Bare specifiers need configuration (import map/package.json) or an explicit scheme; outside a project there is nothing to resolve them against.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "`import { join } from 'node:path'; console.log(join('a', '..', 'b'))` on POSIX prints what?",
    "options": [
      "b",
      "a/../b (join never normalises)",
      "../b",
      "It throws because node:path is unsupported"
    ],
    "correctIndex": 0,
    "explanation": "node:path.join concatenates and normalises, collapsing a/.. so the result is b.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "`await Deno.serve({ port: 0 }, h)` — reading the bound port from the returned server gives what kind of value?",
    "options": [
      "Always 0, because port 0 means unbound",
      "undefined until the first request arrives",
      "It throws because port 0 is invalid",
      "The actual ephemeral port the OS assigned (a positive number), via server.addr.port"
    ],
    "correctIndex": 3,
    "explanation": "Binding port 0 asks the OS for a free ephemeral port; addr.port reports the chosen one.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "`const q = new URLSearchParams({ q: 'a b&c' }); console.log(q.toString())` prints what?",
    "options": [
      "q=a b&c (raw, unencoded)",
      "q=a+b%26c",
      "q=a%20b%26c is the only correct form",
      "It throws because & is reserved in values"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams percent-encodes reserved characters (space as + in form encoding) so the value survives parsing intact.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "`Deno.test('bench-ish check', { sanitizeResources: false }, () => { /* leaves a temp file */ })` — the file leak that would fail default sanitisation does what here?",
    "options": [
      "Still fails — sanitizeResources:false is ignored",
      "Fails at type-check instead",
      "Passes sanitisation for this test because sanitizeResources is disabled",
      "Is auto-deleted by the runner"
    ],
    "correctIndex": 2,
    "explanation": "Per-test sanitizer options disable that check for the test, so a deliberately leaked resource no longer fails it.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "`const counts = new Map([['a', 1]]); const c2 = structuredClone(counts); c2.set('a', 99); console.log(counts.get('a'))` prints what?",
    "options": [
      "1",
      "99 — clones share Map entries",
      "undefined — clone empties the map",
      "It throws when mutating a clone"
    ],
    "correctIndex": 0,
    "explanation": "structuredClone deep-copies the Map, so mutating the clone leaves the original at 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "`deno publish` on a package with a `slow types` export error (inferred complex type) — publish does what?",
    "options": [
      "Publishes anyway with a warning only",
      "Rewrites the export to use any automatically",
      "Only affects deno doc rendering, not publish",
      "Fails validation for that export until explicit types/full annotations are added"
    ],
    "correctIndex": 3,
    "explanation": "Publish slow-types linting blocks publication of exports whose types consumers cannot check efficiently; annotate them explicitly.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "`try { new Response('x', { status: 304 }); console.log('ok'); } catch { console.log('threw'); }` prints what?",
    "options": [
      "ok — body is silently dropped for 304",
      "threw",
      "ok with status changed to 200",
      "It exits the process with an error"
    ],
    "correctIndex": 1,
    "explanation": "304 (like 204) must have a null body; constructing one with a body throws synchronously.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "`console.log(new URL('https://example.com/a/./b/../c').pathname)` prints what?",
    "options": [
      "/a/./b/../c (pathname keeps dot segments)",
      "/c",
      "/a/c",
      "It throws because dot segments are invalid in URLs"
    ],
    "correctIndex": 2,
    "explanation": "URL parsing normalises dot segments in the path, collapsing to /a/c.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "`const port = Deno.env.get('PORT') ?? '8000'; console.log(typeof port)` with PORT unset and --allow-env prints what?",
    "options": [
      "string",
      "number — env values parse numerically",
      "undefined because ?? does not apply to env",
      "It throws because PORT is unset"
    ],
    "correctIndex": 0,
    "explanation": "Env values are always strings; the ?? fallback supplies the string '8000' when unset, so typeof is string.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "`import data from './d.json' with { type: 'json' }; data.n++` where d.json is {\"n\":1} — another module in the same program importing the same JSON sees n as what?",
    "options": [
      "1 — each import re-parses the file independently",
      "It throws because JSON modules are frozen",
      "undefined — mutation deletes the property",
      "2 — both imports share the one module instance and its parsed object"
    ],
    "correctIndex": 3,
    "explanation": "Modules (including JSON modules) are evaluated once per resolved URL, so importers share the parsed object; the file on disk still contains 1 either way.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./n.txt', String(41 + 1))` then `console.log(await Deno.readTextFile('./n.txt'))` under --allow-read --allow-write prints what?",
    "options": [
      "41 (off by one from number handling)",
      "42",
      "42\\n with a trailing newline added",
      "It throws because writeTextFile needs bytes only"
    ],
    "correctIndex": 1,
    "explanation": "String(42) is written verbatim (no newline added), and readTextFile returns exactly '42'.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "`const u = new URL('https://x.dev'); u.searchParams.append('tag','a'); u.searchParams.append('tag','b'); console.log(u.searchParams.getAll('tag').length)` prints what?",
    "options": [
      "1 — append replaces like set",
      "It throws because keys must be unique",
      "2",
      "0 — getAll is not supported in Deno"
    ],
    "correctIndex": 2,
    "explanation": "append adds repeated keys; getAll returns both values, length 2 (set would collapse to one).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "`deno check main.ts` where main.ts is valid TypeScript but imports './missing.ts' — exit behaviour is what?",
    "options": [
      "Non-zero exit reporting the unresolved module, without running main",
      "Zero exit because check ignores imports",
      "It creates an empty missing.ts stub",
      "It runs main.ts with missing stubbed"
    ],
    "correctIndex": 0,
    "explanation": "deno check resolves the full module graph; a missing import is a check failure regardless of type validity.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "`const cmd = new Deno.Command('echo', { args: ['hi'] }); const out = await cmd.output(); console.log(out.code, out.success)` prints what?",
    "options": [
      "undefined undefined — output has no code",
      "It throws because echo needs --allow-run=echo specifically beyond bare --allow-run",
      "hi true (stdout in code)",
      "0 true"
    ],
    "correctIndex": 3,
    "explanation": "output() reports exit code 0 and success true for a successful echo (given --allow-run permission).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "`worker.postMessage({ buffer: new Uint8Array([1,2]) })` with transfer of the underlying buffer — main's received bytes are what?",
    "options": [
      "The same object by reference (shared, not transferred)",
      "A Uint8Array [1,2] on a transferred buffer; the worker's original is detached",
      "An empty array because typed arrays cannot be posted",
      "It throws without --allow-read in the worker"
    ],
    "correctIndex": 1,
    "explanation": "postMessage structured-clones (and with transfer, moves) the typed array; permission flags for file/network are irrelevant to messaging.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "`console.log(Deno.version.deno.split('.')[0])` in Deno 2.x prints what kind of value?",
    "options": [
      "2 (a number)",
      "undefined — version parts are numeric",
      "'2' (the major version component as a string)",
      "It throws because version has no deno field"
    ],
    "correctIndex": 2,
    "explanation": "Deno.version.deno is a version string like '2.x.x'; splitting on '.' yields the string '2' for the major.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "`deno install --global -n greet https://example.com/greet.ts` then typing `greet hello` in a shell does what?",
    "options": [
      "Runs greet.ts as the greet executable with hello in its args (permissions as installed)",
      "Downloads Deno itself under the name greet",
      "Adds a deno task named greet to deno.json",
      "Fetches the script only into cache, no executable"
    ],
    "correctIndex": 0,
    "explanation": "--global install creates a named launcher for the script with recorded permissions, runnable as a normal command.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "`const m = new Map(); m.set('x', { nested: true }); const copy = structuredClone(m); console.log(copy.get('x').nested)` prints what?",
    "options": [
      "undefined — nested objects are dropped by cloning",
      "false because booleans clone to strings",
      "It throws because Maps containing objects cannot clone",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone deep-clones Map values including nested objects, so nested reads true.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "`await fetch('https://example.com', { method: 'POST', body: 'raw', headers: { 'content-type': 'text/plain' } })` — server receives Content-Type what?",
    "options": [
      "application/json forced by fetch",
      "text/plain (explicit header honoured for a string body)",
      "multipart/form-data for any POST body",
      "No content type because body is a string"
    ],
    "correctIndex": 1,
    "explanation": "A string body defaults to text/plain unless overridden; an explicit content-type header is sent as given.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "`Deno.test('env leak', () => { Deno.env.set('LEAK', '1'); })` under --allow-env with default sanitizers — outcome is what?",
    "options": [
      "Fails because env mutation is a resource leak",
      "Fails because tests may not touch env",
      "Passes env-wise (setting env is not a sanitizer violation); sanitizers target ops/resources/exit, not env vars",
      "It is skipped without --allow-env in test flags"
    ],
    "correctIndex": 2,
    "explanation": "Deno test sanitizers check ops, resources, and exit, not environment variables; env.set under permission is legitimate test behaviour.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "environment"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "`console.log([1,2,3].map(x => x * 2).join('-'))` prints what?",
    "options": [
      "2-4-6",
      "246 (join without separator)",
      "2,4,6 (array toString)",
      "It throws because map is async in Deno"
    ],
    "correctIndex": 0,
    "explanation": "map doubles each element and join('-') interleaves dashes: 2-4-6.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "`const r = new Response('data'); console.log(r.headers.get('content-type'))` prints what?",
    "options": [
      "application/json",
      "null — no default content type exists",
      "text/html;charset=UTF-8",
      "text/plain;charset=UTF-8 (default for string bodies)"
    ],
    "correctIndex": 3,
    "explanation": "String bodies default to text/plain;charset=UTF-8 in the fetch spec; Response.json is the way to get application/json.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "`await Deno.mkdir('./made', { recursive: true })` twice in a row under --allow-write — second call does what?",
    "options": [
      "Throws AlreadyExists on the second call",
      "Succeeds silently because recursive mkdir tolerates existing directories",
      "Deletes and recreates the folder (data loss)",
      "Requires --allow-read to check existence first"
    ],
    "correctIndex": 1,
    "explanation": "recursive:true makes mkdir idempotent for existing final directories, so repeating it is safe.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "`import { join } from 'jsr:@std/path/join'; console.log(join('a', 'b'))` prints what?",
    "options": [
      "ab (concatenation without separator)",
      "a\\b on all platforms",
      "a/b (path joined with the platform separator)",
      "It throws because jsr:@std/path needs node: compat"
    ],
    "correctIndex": 2,
    "explanation": "@std/path join performs proper path joining with separator handling, yielding a/b on POSIX.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "`deno fmt --check` on a perfectly formatted project exits with what code?",
    "options": [
      "0",
      "1 because --check always reports drift",
      "2 for usage error",
      "It reformats anyway despite --check"
    ],
    "correctIndex": 0,
    "explanation": "--check verifies without writing; a clean tree exits 0, an unformatted file exits non-zero.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "`const s = new Set([1,1,2]); console.log(structuredClone(s).has(2))` prints what?",
    "options": [
      "false — Sets clone to arrays",
      "It throws because Set is not cloneable",
      "true only after JSON round-trip",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone preserves Set instances and their members, so has(2) is true.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "`try { await fetch('https://blocked.example.com'); } catch (e) { console.log(e.name); }` under `--allow-net=allowed.com` prints what kind of name?",
    "options": [
      "TypeError from DNS resolution",
      "PermissionDenied - the host is denied before any DNS/network attempt",
      "AbortError from a timeout",
      "It resolves so no name prints"
    ],
    "correctIndex": 1,
    "explanation": "Scoped network denial rejects with a PermissionDenied permission error, distinct from DNS TypeErrors on allowed-but-unresolvable hosts.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "`deno run main.ts` where main.ts is `console.log('import.meta.main:', import.meta.main)` and helper.ts (imported by main) exports a function logging its own import.meta.main — helper prints what when called?",
    "options": [
      "true, because the whole program shares one main flag",
      "undefined in non-entry modules",
      "false (only the entry module is main)",
      "It throws outside the entry file"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.main is per-module: true only for the entry point, false in every imported module.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "`new Headers({ 'x-a': '1' }).get('X-A')` in Deno returns what?",
    "options": [
      "1 (header names are case-insensitive)",
      "null because keys are case-sensitive",
      "undefined — Headers use lowercase only",
      "It throws on uppercase lookup"
    ],
    "correctIndex": 0,
    "explanation": "Fetch Headers normalise names case-insensitively, so X-A finds x-a.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "`deno task` run in a folder whose nearest deno.json has no tasks field — output is what?",
    "options": [
      "It runs the root workspace's first task automatically",
      "It executes every script found in *.ts files",
      "It errors with a TypeError stack trace",
      "A message that no tasks are defined/found for that config (no task runs)"
    ],
    "correctIndex": 3,
    "explanation": "With no tasks in the applicable config, deno task lists/none and runs nothing rather than guessing.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "`const bytes = new TextEncoder().encode('héllo'); console.log(bytes.length)` prints what?",
    "options": [
      "5 — length always equals character count",
      "Variable by UTF-8 bytes — 6 for 'héllo' (é is 2 bytes), not 5 characters",
      "12 (UTF-16 code units doubled)",
      "It throws on non-ASCII input"
    ],
    "correctIndex": 1,
    "explanation": "UTF-8 encoding expands é to two bytes, so the byte length (6) exceeds the character count (5) — exactly why byte APIs exist.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "filesystem-and-streams"
    ]
  }
];
