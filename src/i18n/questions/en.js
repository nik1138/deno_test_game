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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "What does the shorthand flag -A do when passed to `deno run`?",
    "options": [
      "It is shorthand for --allow-all, granting every permission category (read, write, net, env, run, sys and ffi) at once",
      "It only allows reading files under the current directory",
      "It starts the program in the background as a daemon",
      "It disables the permission prompt only for network calls"
    ],
    "correctIndex": 0,
    "explanation": "-A is only a compact spelling of --allow-all, so it enables every permission category in one flag.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Why are --allow-read and --allow-write separate grants rather than one file flag?",
    "options": [
      "Because reads happen on disk while writes happen in memory",
      "Writing is a more destructive capability, so a program can legitimately need to read a tree without being allowed to modify it (and vice versa)",
      "Because Deno merges them only when --allow-all is used",
      "Because one flag is for local files and the other is for remote files"
    ],
    "correctIndex": 1,
    "explanation": "Reading and writing are split because modification is destructive; granting one must never silently grant the other.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "What does a permission query state of 'prompt' mean for an operation?",
    "options": [
      "The operation is permanently forbidden",
      "The operation was already granted by a command-line flag",
      "The operation has not been granted or denied and Deno would ask the user at runtime if a prompt is available",
      "The operation is allowed only in --allow-all mode"
    ],
    "correctIndex": 2,
    "explanation": "'prompt' is the undecided state: Deno would ask the user, which is why it is distinct from both granted and denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "What extra capability does the --allow-ffi permission gate?",
    "options": [
      "Fetching remote modules over HTTPS",
      "Running shell commands as subprocesses",
      "Reading environment variables",
      "Loading and calling into native shared libraries (.so, .dylib, .dll) via the FFI API"
    ],
    "correctIndex": 3,
    "explanation": "Native library loading executes machine code outside the sandbox, so Deno gates it behind its own --allow-ffi permission.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Where are permissions for a Deno process actually decided?",
    "options": [
      "By flags on the launching command (and runtime grant/revoke calls), not by declarations inside individual imported modules",
      "By a permissions block in each source module",
      "By settings in the imported module's own deno.json only",
      "By the entry file's first comment pragma"
    ],
    "correctIndex": 0,
    "explanation": "Permissions belong to the process launch, not to modules, because every importer shares the same host process and flags.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "What happens to flags placed after the entry script name, as in `deno run main.ts --allow-read`?",
    "options": [
      "They are still parsed as Deno flags because position does not matter",
      "They are passed to the program as arguments (Deno.args), not interpreted as Deno permission flags",
      "Deno errors out telling you to move them before the script",
      "They are silently ignored entirely"
    ],
    "correctIndex": 1,
    "explanation": "Only tokens before the entry point are CLI flags; after it, Deno treats the rest as the program's own arguments.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "What does scoping --allow-run to specific commands, such as --allow-run=git, restrict?",
    "options": [
      "Which files spawned commands may read",
      "Only the arguments passed to any command, not the command itself",
      "Which executables Deno.Command (and similar APIs) may spawn; other commands are denied",
      "HTTP requests made by spawned commands"
    ],
    "correctIndex": 2,
    "explanation": "A command-scoped run grant whitelists spawnable executables, so other programs stay denied even though run access exists.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "What does bare --allow-sys grant that scoped forms such as --allow-sys=hostname refine?",
    "options": [
      "Permission to write system files under /etc",
      "All network syscalls",
      "The ability to kill other processes",
      "Access to system-information APIs in general, while a scoped grant limits it to the named kind of system info (hostname, uid, osRelease and similar)"
    ],
    "correctIndex": 3,
    "explanation": "Bare --allow-sys opens all system-info queries, whereas a scoped form narrows syscalls to the named information kind.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Which statement about runtime permission grants is correct?",
    "options": [
      "A successful Deno.permissions.request() grants that permission for the rest of the process, and revoke() can take it away again",
      "Once granted at runtime it persists to disk for the next run",
      "Requesting a permission rewrites the command line for the next launch",
      "A runtime grant applies only to the single next API call and then expires"
    ],
    "correctIndex": 0,
    "explanation": "Runtime grants live in process memory until revoked, which is why they neither persist to disk nor rewrite the command line.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Why does Deno check permissions before the protected side effect happens?",
    "options": [
      "Because permission checks are asynchronous and must race the operation",
      "So a denied write, fetch or spawn never partially executes; the call fails with PermissionDenied instead of acting first and apologising later",
      "Because Deno cannot undo network requests, but files are rolled back",
      "Only to produce a nicer error message"
    ],
    "correctIndex": 1,
    "explanation": "Checking first means a denied operation performs no partial write, request or spawn before failing.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "What must a Deno import specifier for a local TypeScript module include that Node-style resolution usually omits?",
    "options": [
      "A package name from package.json dependencies",
      "The exact file extension (and the real .js/.ts name on disk), because specifiers are resolved as URLs",
      "A query string pin-pointing the export",
      "The file's MIME type in the specifier"
    ],
    "correctIndex": 1,
    "explanation": "Specifiers are URLs, so the extension is part of the address and cannot be guessed from sibling-file convenience rules.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "What does `import.meta.url` contain in a Deno module?",
    "options": [
      "The HTTP Referer header of the first request",
      "The command-line argument that launched the process",
      "The URL the module was loaded from, usable as a base for relative resolution with `new URL('./x', import.meta.url)`",
      "Only an opaque module id with no path information"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.url is the module's own loaded-from URL, making it the correct base for relative URL resolution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "When does Deno normally download a remote module it encounters?",
    "options": [
      "Only when the module is first executed at runtime midway through a run, never earlier",
      "Only in interactive mode, never in CI",
      "Only if the module has no extension",
      "When the module graph is being built for a run/check/cache, after which it is stored in the local cache"
    ],
    "correctIndex": 3,
    "explanation": "Deno resolves and caches the graph up front, so remote modules are downloaded during graph building, then reused.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "What does `export` on a declaration in a Deno module control?",
    "options": [
      "Whether importers can reach that binding through the module namespace; non-exported declarations stay private to the module",
      "Whether the file is included in the module graph at all",
      "Whether the module may use top-level await",
      "Whether the module is fetched over the network"
    ],
    "correctIndex": 0,
    "explanation": "Exports define the module's public surface; everything else stays private inside the module instance.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Why can `await import(someVariable)` be risky in Deno?",
    "options": [
      "Dynamic imports bypass the cache and always fail offline",
      "The variable's value becomes a specifier resolved like any other import, so attacker-controlled values can pull in unexpected local or remote code",
      "Dynamic imports cannot load TypeScript modules",
      "Dynamic imports ignore deno.json import maps"
    ],
    "correctIndex": 1,
    "explanation": "A computed specifier is resolved at runtime, so untrusted values can steer loading just like a literal import could.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "What is a bare specifier (no `./`, `../`, URL or scheme) in Deno?",
    "options": [
      "Always a package from a global registry Deno searches automatically",
      "Always relative to the current working directory",
      "A name resolved through the import map (and workspace/package configuration), failing if nothing maps it",
      "A synonym for a file in the same folder as the importer"
    ],
    "correctIndex": 2,
    "explanation": "Bare names have no inherent location and only gain meaning through the configured import map or workspace.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "What does a circular import between two Deno modules typically do on first load?",
    "options": [
      "It always throws a fatal cycle error before any code runs",
      "It duplicates each module once per cycle forever",
      "It is silently rewritten to remove the cycle",
      "It loads with hoisted bindings/live bindings possibly still uninitialised in the cycle, rather than necessarily throwing"
    ],
    "correctIndex": 3,
    "explanation": "Cycles still load with live bindings that may be uninitialised mid-cycle, rather than being rejected outright.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "What does Deno's JSON module import require that older Node-style imports did not?",
    "options": [
      "An import attribute such as `with { type: 'json' }` declaring the JSON module type",
      "A --allow-json permission flag",
      "Conversion of the JSON to a .ts wrapper first",
      "The JSON file to live under a folder named json"
    ],
    "correctIndex": 0,
    "explanation": "JSON modules need an explicit type attribute so Deno knows to parse the file as a JSON module, not code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "How does Deno treat importing the same URL twice in one program?",
    "options": [
      "Each importer gets a private copy with independent top-level state",
      "Both importers share one module instance (module state is a singleton per resolved URL)",
      "The second import throws a duplicate-module error",
      "One copy is created per import statement syntax used"
    ],
    "correctIndex": 1,
    "explanation": "One resolved URL means one evaluated module instance, and all importers share its top-level state.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "What does `new URL('./worker.ts', import.meta.url)` give a Deno program that a plain './worker.ts' string does not?",
    "options": [
      "A promise that loads the module immediately",
      "Permission to read the file without --allow-read",
      "An absolute file URL anchored at the importing module, independent of the process working directory",
      "A bare specifier registered in the import map"
    ],
    "correctIndex": 2,
    "explanation": "Anchoring to import.meta.url yields an absolute file URL that works no matter where the process was launched from.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "What is the difference between deno.json and deno.jsonc?",
    "options": [
      "deno.jsonc can only hold compilerOptions, while deno.json holds everything",
      "deno.json is for publishing and deno.jsonc is for running",
      "deno.jsonc additionally permits comments (and trailing commas) in the file; both are the same configuration document",
      "They are unrelated files for different tools"
    ],
    "correctIndex": 2,
    "explanation": "deno.jsonc is the comment-tolerant spelling of the same config file, not a different configuration system.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "What does the top-level 'imports' field in deno.json NOT do?",
    "options": [
      "It does not affect bare specifiers at all",
      "It cannot map to jsr: or npm: specifiers",
      "It cannot map a prefix to a folder",
      "It does not download or install anything by itself; it only maps specifiers to targets Deno then resolves"
    ],
    "correctIndex": 3,
    "explanation": "The imports map is pure specifier rewriting; fetching and locking happen later during resolution.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "What does the 'lock' field in deno.json configure?",
    "options": [
      "Which lockfile Deno uses (or whether locking is disabled), overriding auto-discovery",
      "Whether source files are locked read-only during a run",
      "The format of deno task output",
      "An optional password for encrypted modules"
    ],
    "correctIndex": 0,
    "explanation": "The lock setting selects or disables lockfile behaviour, separate from what the specifiers themselves say.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "What does the 'unstable' array in deno.json do?",
    "options": [
      "Marks entire folders as unstable and skips them in fmt",
      "Enables unstable Deno features (such as kv or webgpu) for the project without passing CLI flags each run",
      "Pins the Deno binary version for CI",
      "Disables type checking for listed files"
    ],
    "correctIndex": 1,
    "explanation": "unstable entries switch on gated runtime features for the project instead of repeating CLI flags per run.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Which files does a deno.json 'fmt' or 'lint' configuration apply to when Deno runs inside a nested subfolder with its own deno.json?",
    "options": [
      "The root config always wins over nested configs for all files",
      "Both configs are merged key-by-key with lint rules unioned",
      "The nearest enclosing configuration governs that folder's files; nested configs shadow the parent for their subtree",
      "Configuration is only ever read from the current working directory"
    ],
    "correctIndex": 2,
    "explanation": "Configuration is discovered from the file upward, so the nearest deno.json governs its own subtree.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "What does the deno.json fmt option `singleQuote` do when set to true?",
    "options": [
      "It restricts the whole project to one quoted file at a time",
      "It makes the JSON config itself use single quotes",
      "It disables both quote styles in generated code",
      "It makes `deno fmt` emit single quotes for string literals instead of its default double quotes"
    ],
    "correctIndex": 3,
    "explanation": "It is a fmt output option, so it changes the quotes fmt writes, not the meaning of strings or the config file syntax.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "What happens when deno.lock is deleted from a project?",
    "options": [
      "Deno recreates it on the next run/cache that resolves dependencies, re-resolving versions within the specifiers' ranges",
      "The project can no longer run until npm install recreates it",
      "All cached modules are deleted",
      "deno.json is regenerated from scratch"
    ],
    "correctIndex": 0,
    "explanation": "A missing lockfile is regenerated by re-resolving within the declared ranges on the next graph build.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "What does the 'nodeModulesDir' setting in deno.json control?",
    "options": [
      "The name of the folder Deno uses for its module cache",
      "Whether (and how) Deno materialises a node_modules folder for npm/node_specifier dependencies instead of its isolated cache layout",
      "Whether package.json is required at all",
      "Which Node version is emulated"
    ],
    "correctIndex": 1,
    "explanation": "nodeModulesDir controls materialising real node_modules trees for npm compatibility instead of cache-only layout.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Why does Deno look for configuration relative to the file being processed, not only the shell's folder?",
    "options": [
      "Because the current directory is ignored entirely by Deno",
      "To avoid reading deno.json in subfolders",
      "So tools like deno fmt and deno check apply the right project config to each file even when invoked from elsewhere",
      "Only for publishing, not for running"
    ],
    "correctIndex": 2,
    "explanation": "Per-file config discovery lets one CLI invocation format or check files belonging to different nested projects correctly.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "What is the role of deno.lock alongside deno.json?",
    "options": [
      "deno.lock replaces deno.json as the only config file",
      "deno.lock stores compiler output for incremental builds",
      "deno.lock lists task definitions for deno task",
      "deno.json records intended specifiers and config; deno.lock pins the exact resolved versions and integrity hashes Deno must reproduce"
    ],
    "correctIndex": 3,
    "explanation": "deno.json states intent in ranges and mappings, while deno.lock records the exact pinned outcome to reproduce.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "What does importing with the node: scheme in Deno give you that a bare 'fs' import may not?",
    "options": [
      "A package downloaded from the npm registry named 'fs'",
      "Only TypeScript type definitions, no runtime code",
      "A guarantee the module ignores permission checks",
      "An explicit, unambiguous reference to Deno's built-in Node compatibility module, resolved without any package.json lookup"
    ],
    "correctIndex": 3,
    "explanation": "The node: scheme unambiguously selects Deno's built-in Node layer instead of any look-alike package name.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "What is the role of package.json in a Deno-first project?",
    "options": [
      "It may carry npm dependencies/scripts for interoperability, but Deno projects do not need it to run Deno-native code with jsr:/npm: specifiers",
      "It is mandatory before any Deno program can run",
      "It replaces deno.json entirely when present",
      "It stores Deno's module cache"
    ],
    "correctIndex": 0,
    "explanation": "package.json is optional interoperability baggage in Deno-first projects because jsr: and npm: specifiers resolve directly.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Why can a Node library need --allow-* flags when it runs under Deno even though it needed none under Node?",
    "options": [
      "Node libraries always request all permissions explicitly",
      "Deno still enforces its permission model on the underlying capabilities (files, network, env) the library uses",
      "Deno disables its Node layer unless flags are passed",
      "Libraries must opt into Deno's sandbox per import"
    ],
    "correctIndex": 1,
    "explanation": "Deno's permissions still guard the capabilities underneath Node APIs, so libraries need the matching --allow flags.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "How are @types packages used for untyped npm packages in Deno?",
    "options": [
      "Deno auto-installs @types for every npm import with no configuration",
      "@types packages execute at runtime to add missing functions",
      "They can be referenced (for example via a types declaration or compilerOptions types) so the checker sees declarations for the JS",
      "They only work if the package is also in package.json"
    ],
    "correctIndex": 2,
    "explanation": "@types declarations only inform the checker; they add no runtime behaviour to the untyped JavaScript.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "What is Deno's expected behaviour for an npm package containing a native .node addon?",
    "options": [
      "Native addons load exactly as under Node, guaranteed",
      "Deno recompiles the addon from source automatically",
      "The addon is fetched from a Deno CDN instead",
      "It is risky/unsupported territory: native addons are generally not expected to load, so prefer pure-JS alternatives"
    ],
    "correctIndex": 3,
    "explanation": "Native addons are platform binaries outside Deno's supported surface, so loading one is expected to fail.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "What fundamentally differs between `import 'node:fs'` and `import 'npm:some-package'`?",
    "options": [
      "The first is a built-in Node API provided by Deno itself; the second downloads an external npm package and adapts it",
      "Both download from npm, one is just cached",
      "node: imports need package.json; npm: imports do not",
      "node: is types-only while npm: is runtime-only"
    ],
    "correctIndex": 0,
    "explanation": "node: names a built-in API Deno implements, while npm: names an external package Deno downloads and adapts.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "What does the --node-modules-dir flag (and its deno.json setting) change about npm dependency layout?",
    "options": [
      "It changes where Deno's own binary is installed",
      "It controls whether Deno creates a real node_modules directory mirroring dependencies, instead of only using its isolated cache",
      "It is required for any npm: import to resolve",
      "It deletes node_modules after each run"
    ],
    "correctIndex": 1,
    "explanation": "nodeModulesDir settings decide whether npm packages appear as a real node_modules tree or stay cache-managed.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "How does a CommonJS npm package's export typically surface when imported from ESM under Deno?",
    "options": [
      "As many named exports with no default, exactly like its source files",
      "It cannot be imported from ESM at all",
      "As the module's default export (module.exports), so `import pkg from 'npm:pkg'` is the usual pattern",
      "Only via require() calls, never import"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS packages publish a single exports object, which ESM surfaces as the default export.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "What happens to `process.env` style code from Node libraries under Deno?",
    "options": [
      "It always throws because Deno has no process object at all",
      "It reads deno.json instead of environment variables",
      "It requires --allow-all to exist",
      "Deno provides a process compatibility global (backed by the env permission model), so such code can work subject to --allow-env"
    ],
    "correctIndex": 3,
    "explanation": "Deno emulates Node globals like process on top of its own env permission model for library compatibility.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "What is __dirname in Deno Node-compat code?",
    "options": [
      "Deno supplies Node-style globals such as __dirname/__filename derived from the module location for compatibility code",
      "__dirname is always the package.json folder",
      "Accessing it throws in ESM under Node rules with no shim",
      "It returns the current working directory always"
    ],
    "correctIndex": 0,
    "explanation": "__dirname is provided as a compatibility global derived from the current module's location.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "What does Deno.serve return to its caller?",
    "options": [
      "A server handle (with the bound address and a shutdown method) separate from the per-request handler",
      "The first Response produced by the handler",
      "Only the listening port number as a string",
      "Nothing; Deno.serve is fire-and-forget with no handle"
    ],
    "correctIndex": 0,
    "explanation": "Deno.serve hands back a server object so callers can inspect the bound address and shut the server down.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "What is the second argument a Deno.serve handler receives besides the Request?",
    "options": [
      "A writable response stream to write directly",
      "Connection info (such as the remote address), describing who the request came from",
      "The deno.json configuration object",
      "Only the HTTP version string"
    ],
    "correctIndex": 1,
    "explanation": "The handler's second parameter carries connection metadata such as the client's remote address.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Why must a Response with status 204 or 304 have a null body?",
    "options": [
      "Because Deno.serve strips bodies silently and would corrupt the response",
      "Because browsers ignore bodies on 204 anyway so Deno forbids them stylistically",
      "Those statuses forbid a message body, and constructing a Response with a body and such a status throws",
      "Only for HEAD requests, not for explicit 204/304 constructions"
    ],
    "correctIndex": 2,
    "explanation": "204/304 responses must have no body, and the Response constructor enforces that instead of sending an illegal body.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "How can a Deno.serve handler tell GET /users/42 from GET /users/43 without a router?",
    "options": [
      "Deno.serve automatically calls different handlers per path segment",
      "Only by registering routes with Deno.serve options",
      "By inspecting the Host header, which encodes the path",
      "By parsing req.url (for example new URL(req.url).pathname) and branching on the path/method in the handler"
    ],
    "correctIndex": 3,
    "explanation": "Handlers receive the full Request, so routing is simply parsing req.url and branching on path and method.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "How does Deno.serve support WebSocket upgrades in a handler, at a high level?",
    "options": [
      "The handler can upgrade the connection (e.g. via the web-standard upgrade helpers) and then communicate over the socket",
      "You must abandon Deno.serve and use raw TCP listeners for any upgrade",
      "WebSockets require a separate Deno.serve call per connection",
      "Upgrade requests are handled by a built-in echo service automatically"
    ],
    "correctIndex": 0,
    "explanation": "Upgrade handling happens inside the handler via web-standard upgrade helpers before messaging over the socket.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "What does Response.json(data) do beyond JSON.stringify?",
    "options": [
      "It minifies the JSON with a faster native encoder only",
      "It serialises the value and sets the application/json content type for you",
      "It also sets the status to 201 automatically",
      "It streams the value without holding it in memory"
    ],
    "correctIndex": 1,
    "explanation": "Response.json both serialises and labels the payload application/json, saving a manual header.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "How can a handler set a cookie on a Deno.serve response?",
    "options": [
      "Only through a frameworks-only helper; raw Responses cannot set cookies",
      "By returning a special cookie object instead of a Response",
      "By setting a Set-Cookie header on the returned Response (Headers, including append for multiple cookies)",
      "Cookies must be set by the client via fetch options"
    ],
    "correctIndex": 2,
    "explanation": "Cookies travel in Set-Cookie headers, which any Response can carry through its Headers object.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "What signals the end of a Deno.serve handler's work to the framework?",
    "options": [
      "Calling res.close() on the Request object",
      "Sending a null body",
      "Exiting the function via return with no value counts as a 200 empty response automatically",
      "Returning (or resolving with) a Response; until then that request remains in flight"
    ],
    "correctIndex": 3,
    "explanation": "A request stays in flight until its Response promise settles; returning it is how handlers finish work.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "What does the onListen option of Deno.serve receive?",
    "options": [
      "The bound listening address (hostname/port) once the server is actually listening",
      "Every incoming request before the handler runs",
      "Only an error if binding fails",
      "The deno.json tasks that were started"
    ],
    "correctIndex": 0,
    "explanation": "onListen reports the actually bound hostname/port once listening succeeds, including OS-assigned ports.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Which permission and port constraints apply when Deno.serve binds a privileged port such as 80 as a non-root user?",
    "options": [
      "Deno automatically escalates to root for port 80",
      "It still needs --allow-net, and the OS may refuse privileged ports for unprivileged users independently of Deno",
      "Port 80 never needs --allow-net because it is the default",
      "Binding port 0 avoids the net permission entirely"
    ],
    "correctIndex": 1,
    "explanation": "Privileged ports are an OS restriction layered under Deno's net permission, so both must allow binding.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "What does fetch() resolve with when the server replies 404?",
    "options": [
      "A rejection with an HttpError the caller must catch",
      "A Response with status 404 — HTTP error statuses are not rejections; only network-level failures reject",
      "undefined, because 404 responses have no body",
      "An automatic retry until a 2xx arrives"
    ],
    "correctIndex": 1,
    "explanation": "Fetch rejects only on network-level failure; HTTP statuses such as 404 resolve normally for the caller to inspect.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "How do you streamsend a large or generated body with fetch() instead of buffering a string?",
    "options": [
      "Fetch only accepts strings and Uint8Array bodies",
      "By setting method to 'STREAM' and body to the generator",
      "By passing a ReadableStream (with duplex mode where required) as the request body",
      "Large bodies must be split into many GET requests"
    ],
    "correctIndex": 2,
    "explanation": "A ReadableStream body lets fetch send generated data incrementally instead of buffering it all first.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "What does the redirect: 'manual' option of fetch() change?",
    "options": [
      "fetch refuses to send the request if a redirect might occur",
      "fetch follows redirects but rewrites POST to GET without telling you",
      "fetch exposes the redirect chain in an error object",
      "fetch returns the 3xx response itself instead of following the Location header"
    ],
    "correctIndex": 3,
    "explanation": "Manual redirect mode hands the 3xx response to the caller rather than transparently following Location.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Why might fetch() reject in Deno even when the URL is well-formed and the host exists?",
    "options": [
      "Network-level causes (DNS, TLS, connection refused) or a missing --allow-net grant reject the promise",
      "Any non-2xx status rejects it",
      "Fetch rejects unless a body is supplied for GET",
      "Fetch rejects when the response is not JSON"
    ],
    "correctIndex": 0,
    "explanation": "DNS, TLS, connection and permission failures all reject fetch before any HTTP status exists to report.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "What does url.searchParams do when mutated on a URL object?",
    "options": [
      "It returns a copy and leaves the original URL untouched",
      "It updates the URL's query string in place, so url.href reflects the change",
      "It only affects the next fetch call, not url.href",
      "It encodes the existing path as well"
    ],
    "correctIndex": 1,
    "explanation": "searchParams is a live view of the URL, so mutating it rewrites href's query string in place.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "How does Deno handle WebSocket client connections relative to fetch()?",
    "options": [
      "WebSocket is an upgrade performed by calling fetch with a protocol header only",
      "WebSockets are opened by Deno.connect with HTTP verbs",
      "WebSocket is a separate web-standard API (still net-permission gated), not a fetch option",
      "WebSocket requires the http-server topic's Deno.serve on the client"
    ],
    "correctIndex": 2,
    "explanation": "WebSocket is its own permission-gated web API for sockets, separate from fetch's request/response model.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "When fetch() follows a redirect from a POST to a 302 response, what happens to the method and body?",
    "options": [
      "The POST and its body are resent verbatim to every redirect target",
      "Fetch refuses to follow 302 redirects for POST requests entirely",
      "The method stays POST but the body is converted to a query string",
      "The follow-up becomes a GET and the original body is dropped, per standard redirect method rewriting"
    ],
    "correctIndex": 3,
    "explanation": "Redirect handling rewrites non-GET/HEAD methods to GET for 301/302/303 (with body dropped) before fetch follows Location.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "How is multipart/form-data typically sent with fetch() in Deno?",
    "options": [
      "By passing a FormData body; fetch generates the boundary and content type automatically",
      "By manually concatenating strings with a fixed boundary you invent",
      "Only via Deno.connect raw sockets; fetch cannot send multipart",
      "By base64-encoding the whole body as JSON"
    ],
    "correctIndex": 0,
    "explanation": "A FormData body makes fetch generate the multipart boundary and content type automatically.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "What does fetch() do with a relative URL like fetch('/api') in a server-side Deno script?",
    "options": [
      "It resolves against localhost:8000 on port 8000 automatically",
      "It has no base URL to resolve against (unlike a browser page), so it fails unless you supply an absolute URL",
      "It resolves against the entry file's directory on disk",
      "It resolves against the last URL passed to Deno.serve"
    ],
    "correctIndex": 1,
    "explanation": "Server-side fetch has no page base URL, so a leading-slash relative URL cannot be resolved absolutely.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "What extra property does Deno's fetch-style APIs rely on for cancelling an in-flight request?",
    "options": [
      "Cancelling by calling fetch again with the same URL",
      "Setting a timeout header the server must honour",
      "An AbortSignal passed in options, typically from an AbortController the caller can abort",
      "Dropping all references and letting GC cancel it reliably"
    ],
    "correctIndex": 2,
    "explanation": "Cancellation flows through an AbortSignal in fetch options, typically supplied by an AbortController.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Why prefer streaming a very large file (open/read chunks or readable stream) over Deno.readFile?",
    "options": [
      "Streaming is faster because the OS compresses chunks on the fly",
      "readFile refuses files above a fixed size limit",
      "Streaming processes the file in chunks with bounded memory instead of loading the whole file into one Uint8Array",
      "Streaming skips permission checks for open files"
    ],
    "correctIndex": 2,
    "explanation": "Chunked streaming bounds memory use, whereas readFile materialises the entire file in one buffer.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "What does Deno.truncate do to an open file?",
    "options": [
      "It deletes the file and recreates it empty with the same name",
      "It copies the first bytes of a file into memory as a preview",
      "It changes only the file's access timestamps",
      "It resizes the file to the given number of bytes, discarding data past that point when shrinking"
    ],
    "correctIndex": 3,
    "explanation": "truncate(pathOrRid, len) sets the file length directly, which is handy for cutting a log or preallocating space.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "How do you check whether a path exists without reading its contents in Deno?",
    "options": [
      "Call Deno.stat (or lstat for symlink semantics) and handle NotFound, typically via a small helper",
      "readTextFile it and treat an empty string as missing",
      "Use Deno.readDir on the file path",
      "There is no supported way; existence checks are banned"
    ],
    "correctIndex": 0,
    "explanation": "stat answers existence and metadata without the cost or side effects of reading file contents.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "What do Deno.makeTempDir and makeTempFile create?",
    "options": [
      "Empty files named exactly 'tmp' in the cwd",
      "Uniquely-named temporary directories/files (with generated names) intended for scratch work",
      "Copies of the largest file in the project",
      "Directories that are automatically deleted when the process exits, guaranteed"
    ],
    "correctIndex": 1,
    "explanation": "Temp APIs generate collision-free scratch paths, unlike fixed 'tmp' names that concurrent runs would clash on.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "What does Deno.link(existingPath, newPath) create?",
    "options": [
      "A symbolic link that stores the target path as text",
      "A compressed copy of the file under the new name",
      "A hard link: another directory name pointing at the same underlying file/inode",
      "A shortcut file containing only the original path string"
    ],
    "correctIndex": 2,
    "explanation": "Hard links share one inode, so both names see the same contents and metadata changes; symlink() is the path-storing alternative.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "What does Deno.realPath(path) return for a path containing symlinks?",
    "options": [
      "The stored symlink target exactly as written, unresolved",
      "Only the final file name component of the path",
      "A file URL string suitable for import()",
      "The canonical absolute path with symlinks resolved (and . / .. segments collapsed)"
    ],
    "correctIndex": 3,
    "explanation": "realPath follows the whole link chain to the canonical location, unlike readLink which reports a single stored target.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "What does stat on an open Deno.FsFile tell you that Deno.stat(path) by name might not?",
    "options": [
      "Metadata (size, times, kind) for that open handle, without re-resolving the path name",
      "Only the file's contents, like read",
      "Nothing extra; the two are identical in every case",
      "The number of other processes holding the file"
    ],
    "correctIndex": 0,
    "explanation": "Stat through an open handle describes that file object itself, avoiding any path re-resolution race.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "What does Deno.remove(path, { recursive: true }) do that the plain form does not?",
    "options": [
      "It also deletes the parent directories up to the root",
      "It deletes a non-empty directory tree under the path instead of failing on non-empty directories",
      "It moves the path to a trash folder instead of unlinking",
      "It requires no write permission"
    ],
    "correctIndex": 1,
    "explanation": "Recursive remove opts into deleting non-empty directory trees that the plain form refuses to touch.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Which permission does Deno.chmod(path, 0o755) need, and what does it change?",
    "options": [
      "--allow-read, and it changes ownership to the caller",
      "--allow-net, and it changes the file's URL permissions",
      "--allow-write, and it changes the file's permission bits (mode)",
      "--allow-sys, and it changes the process uid"
    ],
    "correctIndex": 2,
    "explanation": "chmod changes mode bits and is classified as a write operation, hence the write permission.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "What does Deno.stat report for a symlink itself (versus Deno.lstat)?",
    "options": [
      "Both always describe the target; there is no distinction",
      "Both always describe the link itself",
      "stat returns the link target string while lstat follows it",
      "lstat describes the link itself; stat follows the link and describes the target — the pair exists to make that choice explicit"
    ],
    "correctIndex": 3,
    "explanation": "stat follows links to their target while lstat describes the link itself, making the choice explicit.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "What value does dispatchEvent return for a cancelable event on which preventDefault() was called?",
    "options": [
      "true always, because return value reports listener count instead",
      "The number of listeners that ran for that dispatch",
      "undefined, because dispatchEvent has no return value in the web model",
      "false, signalling the event was cancelled; otherwise dispatchEvent returns true"
    ],
    "correctIndex": 3,
    "explanation": "The web model makes dispatchEvent's boolean the cancellation signal for cancelable events.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "What does AbortController provide to web-platform APIs in Deno?",
    "options": [
      "A signal that lets the caller cancel async operations such as fetch, and listeners to react to cancellation",
      "A way to restart a finished fetch automatically",
      "A timeout that is enforced even if nobody listens to the signal",
      "Only a type for TypeScript; it has no runtime behaviour"
    ],
    "correctIndex": 0,
    "explanation": "AbortController's signal is the cancellation channel that fetch and other async APIs honour when aborted.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "How do setTimeout and setInterval behave in Deno compared with browsers?",
    "options": [
      "They run synchronously before the current call stack finishes",
      "They are the standard web timer globals: callbacks run on later event-loop turns and are kept alive (and keep the process alive) until cleared",
      "They are unavailable; Deno requires Deno.sleep instead",
      "Timers pause automatically while fetch is in flight"
    ],
    "correctIndex": 1,
    "explanation": "Timers are ordinary web globals whose pending callbacks also keep the Deno process alive until cleared.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "What does structuredClone(value) give you that JSON.parse(JSON.stringify(value)) does not?",
    "options": [
      "A shallow copy that shares nested objects with the original",
      "Only a faster way to serialise values to strings",
      "A deep clone preserving Dates, Maps, Sets, typed arrays and undefined-valued structure that JSON round-tripping drops or stringifies",
      "A clone that also copies functions by serialising their source"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone preserves rich object types and undefined slots that a JSON round-trip would destroy.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "What does the global CustomEvent add over a plain Event in Deno?",
    "options": [
      "Automatic dispatch to all EventTargets in the process",
      "A guarantee the event bubbles to the main thread from workers",
      "The ability to cancel default behaviour after dispatch",
      "A detail payload carried on the event object for listeners to read"
    ],
    "correctIndex": 3,
    "explanation": "CustomEvent simply adds a detail payload to a normal event for listeners to consume.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "What does adding an event listener with { once: true } change on an EventTarget?",
    "options": [
      "The listener is removed automatically after its first invocation",
      "The listener can only be added once ever, even before firing",
      "It defers the listener to a microtask",
      "It makes dispatchEvent return the listener count"
    ],
    "correctIndex": 0,
    "explanation": "once:true auto-removes the listener after firing, so later dispatches no longer invoke it.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "What does performance.now() give you that Date.now() does not?",
    "options": [
      "Wall-clock time as a locale-formatted string",
      "A monotonic high-resolution timestamp (milliseconds with sub-ms precision) for measuring durations",
      "The process start time",
      "Randomised timestamps safe for seeding crypto"
    ],
    "correctIndex": 1,
    "explanation": "performance.now() is monotonic and high-resolution, unlike wall-clock Date.now() which can jump.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "In what order do synchronous code, a resolved promise's .then callback, queueMicrotask, and a setTimeout(..., 0) callback run?",
    "options": [
      "Timers first, then promise callbacks, then sync code",
      "All four are queued in registration order regardless of kind",
      "Sync code first, then microtasks (promise callbacks and queueMicrotask), then timer callbacks on a later turn",
      "setTimeout(0) behaves as a microtask in Deno"
    ],
    "correctIndex": 2,
    "explanation": "Microtasks (promises and queueMicrotask) always drain before the next timer/macrotask turn.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "What does TextDecoder do with invalid UTF-8 bytes when fatal is not enabled?",
    "options": [
      "It throws a TypeError on the first invalid byte",
      "It silently drops invalid bytes and keeps the rest perfectly aligned",
      "It reinterprets the bytes as Latin-1 to preserve every byte value",
      "It substitutes the Unicode replacement character U+FFFD for each invalid sequence instead of throwing"
    ],
    "correctIndex": 3,
    "explanation": "Non-fatal decoding follows the Encoding standard's replacement behaviour, while { fatal: true } opts into throwing.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "What limit does crypto.getRandomValues impose on the output buffer size?",
    "options": [
      "It throws if the requested array is larger than 65536 bytes, so callers must fill big buffers in chunks",
      "It accepts buffers of any size with no limit",
      "It silently truncates output at 1024 bytes without telling the caller",
      "It limits buffers to exactly 32 bytes for security"
    ],
    "correctIndex": 0,
    "explanation": "The 65536-byte cap blocks accidental huge allocations from one call; generate large random data in multiple calls.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "What happens when a nonstandard-named file is passed explicitly, as in `deno test sum.ts`?",
    "options": [
      "It runs that explicitly named file's tests even though plain `deno test` discovery would skip its filename",
      "It still refuses because only *_test files may ever run",
      "It runs the file but reports zero tests because Deno.test is ignored outside patterns",
      "It renames the file to sum_test.ts before running it"
    ],
    "correctIndex": 0,
    "explanation": "Explicit file arguments bypass filename discovery patterns, whereas bare `deno test` only discovers conventional test names.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Can Deno tests be async, and how does the runner treat a returned promise?",
    "options": [
      "No: async functions are fire-and-forget and the test always passes immediately",
      "Yes: an async test function is awaited, and a rejection fails the test",
      "Async tests need a --allow-async flag",
      "Async tests run only under deno bench"
    ],
    "correctIndex": 1,
    "explanation": "The runner awaits async test functions, so a rejected promise fails the test instead of racing past it.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "What do Deno.test's default sanitizers check when a test finishes?",
    "options": [
      "Only that assertions were called at least once",
      "The test file's formatting with deno fmt rules",
      "Leaked async ops, open resources and timers that the test left behind, failing the test if any remain",
      "That no console.log output was produced"
    ],
    "correctIndex": 2,
    "explanation": "Sanitizers fail tests that leak operations or resources, catching missing cleanup that would flake later runs.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "What is a test step (t.step) in Deno's runner?",
    "options": [
      "A whole separate test file run in its own process",
      "A benchmark measurement inside a test",
      "A retry mechanism for flaky tests",
      "A named sub-step inside a test whose pass/fail is reported separately from the parent test"
    ],
    "correctIndex": 3,
    "explanation": "A step is a named sub-unit inside one test, reported nested under its parent test.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "How do you turn off one specific sanitizer for one Deno test?",
    "options": [
      "Pass the matching option (sanitizeOps / sanitizeResources / sanitizeExit) in the Deno.test options object",
      "Edit deno.json test.sanitize to a false value project-wide only",
      "Add a comment pragma above the test that disables all checks",
      "Sanitizers cannot be changed per test"
    ],
    "correctIndex": 0,
    "explanation": "Per-test options such as sanitizeOps:false scope the exception to that one test's checks.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Does `deno test` type-check test files by default?",
    "options": [
      "No: tests are transpiled only, like a bundler",
      "Yes: tests are type-checked like other Deno code unless --no-check is passed",
      "Only with --allow-all",
      "Only when the file also passes deno lint"
    ],
    "correctIndex": 1,
    "explanation": "Tests type-check by default for the same reason runs do; --no-check is the explicit opt-out.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "What does `deno test --filter <pattern>` match against?",
    "options": [
      "Assertion messages inside tests",
      "File paths on disk only",
      "Test (and step) names: only tests whose names match the pattern run",
      "Environment variable values"
    ],
    "correctIndex": 2,
    "explanation": "--filter matches against test and step names, selecting which registered tests execute.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "What does `deno bench` measure that `deno test` does not?",
    "options": [
      "Whether tests type-check",
      "Coverage of each line of code",
      "Memory leaks from leaked timers only",
      "How long/ how fast benchmark functions run, reporting timings rather than pass/fail correctness"
    ],
    "correctIndex": 3,
    "explanation": "Bench measures execution speed with repeated timings, whereas test asserts correctness pass/fail.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Which assertions package is the conventional source in Deno tests via JSR?",
    "options": [
      "@std/assert from JSR (jsr:@std/assert), imported like other Deno dependencies",
      "A Node assert module always, with no Deno alternative",
      "Assertions built into deno.json tasks",
      "The lint engine's rule assertions"
    ],
    "correctIndex": 0,
    "explanation": "@std/assert on JSR is the standard assertion library Deno tests import.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "What does `deno test --doc` do?",
    "options": [
      "It generates HTML documentation for every exported symbol",
      "It type-checks (and can run) code blocks embedded in JSDoc/documentation examples",
      "It documents test names into a README file automatically",
      "It runs tests with documentation comments treated as steps"
    ],
    "correctIndex": 1,
    "explanation": "--doc treats fenced code in doc comments as checkable snippets, keeping examples honest.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Can deno lint use custom lint rules beyond the built-ins?",
    "options": [
      "No: only the built-in recommended set can ever run",
      "Yes: projects can add custom lint rules via lint plugins/configuration in deno.json",
      "Custom rules run only in editors, never from the CLI",
      "Custom rules require forking Deno itself"
    ],
    "correctIndex": 1,
    "explanation": "Custom lint rules can be contributed through lint plugin configuration, extending the built-in rule set.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "How do `deno-lint-ignore` comments suppress a diagnostic?",
    "options": [
      "They are ordinary comments lint always ignores, with no suppressive effect",
      "Only deno fmt understands them, to skip formatting the next line",
      "A `// deno-lint-ignore <rule>` comment above a line suppresses that rule there, and a file-level form at the top suppresses it file-wide",
      "They must be placed after the offending code to take effect"
    ],
    "correctIndex": 2,
    "explanation": "Lint suppression comments are scoped by placement: next-line for the specific form, whole-file for the file form at the top.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Which non-TypeScript files does `deno fmt` also format in a Deno project?",
    "options": [
      "Only .ts and .tsx files; every other extension errors",
      "Binary files, which it rewrites to text form",
      "deno.lock, which it regenerates with canonical formatting",
      "Supported data/prose files such as JSON, JSONC, YAML and Markdown, alongside JS/TS"
    ],
    "correctIndex": 3,
    "explanation": "fmt is a multi-language formatter: it walks recognised text formats in the project, not just TypeScript sources.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "What does the fmt `proseWrap` option control for Markdown files?",
    "options": [
      "Whether long prose lines in Markdown are rewrapped to lineWidth ('always'), left as authored ('preserve'), or never wrapped ('never')",
      "The indentation of code blocks inside Markdown",
      "Whether Markdown files are formatted at all",
      "The wrapping of TypeScript function signatures"
    ],
    "correctIndex": 0,
    "explanation": "proseWrap governs Markdown paragraph reflowing at fmt time, separate from code line wrapping.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "What does `deno lint --fix` do that plain `deno lint` does not?",
    "options": [
      "It formats the files after linting",
      "It applies automatic fixes for fixable rule violations directly to the files",
      "It deletes files containing violations",
      "It runs the test suite after linting"
    ],
    "correctIndex": 1,
    "explanation": "--fix applies the auto-fixable subset of lint diagnostics directly, beyond plain lint's reporting.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "What indentation does `deno fmt` use by default, and which option changes it?",
    "options": [
      "Tabs by default, changed only by editing files manually",
      "Four spaces by default, fixed with no option to change it",
      "Two spaces by default, changed with the indentWidth fmt option (or --indent-width flag)",
      "Indentation follows the editorconfig in each file automatically"
    ],
    "correctIndex": 2,
    "explanation": "Canonical output indents with two spaces unless indentWidth says otherwise for that run or project.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "How do deno.json lint.rules include/exclude differ from lint's top-level exclude paths?",
    "options": [
      "They are the same setting spelled two ways",
      "rules settings select files, while top-level exclude selects rules",
      "Both only affect deno fmt, not lint",
      "rules include/exclude/tags select which rule diagnostics apply, while exclude paths skip whole files from linting"
    ],
    "correctIndex": 3,
    "explanation": "Rules settings pick diagnostics by tag/name, while top-level excludes skip whole files from the tool.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "What does excluding a rule tag such as 'recommended' in deno.json lint config achieve?",
    "options": [
      "It turns off the whole group of rules carrying that tag instead of listing each rule",
      "It excludes every file from linting",
      "It makes lint treat those rules as formatting rules",
      "It deletes the rules from the Deno binary"
    ],
    "correctIndex": 0,
    "explanation": "Excluding the recommended tag disables that entire group of rules at once instead of rule-by-rule.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Why might `deno fmt` produce output that surprises someone expecting a fixed personal style?",
    "options": [
      "fmt randomises layout to discourage style debates",
      "fmt applies Deno's canonical formatting choices (wrapping, quotes and spacing rules) consistently, not a configurable house style beyond its options",
      "fmt delegates to the editor's settings, which vary per machine",
      "fmt only formats files it has never seen before"
    ],
    "correctIndex": 1,
    "explanation": "fmt enforces Deno's canonical layout choices, which can differ from any given team's manual style.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "What is the effect of lint exclude paths that overlap fmt exclude paths in deno.json?",
    "options": [
      "An overlap is a config error that fails both tools",
      "Lint excludes automatically become fmt excludes even if listed separately",
      "Each tool honours its own exclude list; overlapping entries simply skip the same files in both tools",
      "Fmt excludes are ignored for files lint also excludes"
    ],
    "correctIndex": 2,
    "explanation": "Excludes are per-tool lists, so an overlap simply means both tools skip the same generated files.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "How are deno task commands executed with respect to the shell?",
    "options": [
      "Directly execve-style with no shell parsing of operators",
      "Through Deno's own JavaScript evaluator, not a shell",
      "Through the system shell (sh/cmd semantics), so shell operators such as && and pipes in the command work as written",
      "Only the first word is run; the rest becomes arguments to it"
    ],
    "correctIndex": 2,
    "explanation": "Task commands are shell lines, so operators like &&, pipes and redirects behave exactly as the shell dictates.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "When a deno task's command exits non-zero, what does `deno task` itself do?",
    "options": [
      "It retries the command once and then reports success",
      "It exits 0 because task failures are only warnings",
      "It rewrites the command to remove the failing step automatically",
      "It propagates the failure: deno task exits non-zero and reports the task failed rather than pretending success"
    ],
    "correctIndex": 3,
    "explanation": "Task exit status mirrors the underlying shell command so CI and scripts can rely on deno task's code.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Can one deno task depend on another task?",
    "options": [
      "Yes: a task can declare dependencies on other tasks that run before its command",
      "No: tasks are always flat single commands with no composition",
      "Only via editing package.json scripts",
      "Dependencies run after the dependent task completes"
    ],
    "correctIndex": 0,
    "explanation": "Task dependency declarations run named prerequisite tasks to completion before the dependent command starts.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Do environment variables exported inside one deno task dependency leak into the next dependency or the main task command?",
    "options": [
      "Yes: all dependencies share one persistent shell session and its exports",
      "No: each dependency/command runs as its own shell process, so exports do not persist between them",
      "Only variables starting with DENO_ leak between task steps",
      "Exports leak into the parent terminal after deno task finishes"
    ],
    "correctIndex": 1,
    "explanation": "Separate shell invocations per step mean state such as exported variables lasts only for that command.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "What extra fields can a deno task object form carry besides its command?",
    "options": [
      "Only a command string; object form accepts no other fields",
      "A cron schedule for unattended runs",
      "A description shown in task listings and a dependencies list of prerequisite tasks",
      "A list of files to delete before running"
    ],
    "correctIndex": 2,
    "explanation": "Object tasks ({ command, description, dependencies }) enrich plain string tasks with docs and prerequisites.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "When deno.json tasks and package.json scripts define the same task name, which wins for `deno task`?",
    "options": [
      "The package.json script always wins over deno.json",
      "deno task errors on the ambiguity and runs neither",
      "Both run, deno.json first and then package.json",
      "The deno.json task takes precedence; the same-named package.json script is shadowed"
    ],
    "correctIndex": 3,
    "explanation": "deno.json is the Deno-first config source, so its task definition shadows a package.json script of the same name.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "How can one deno task depend on another task in deno.json task-object form?",
    "options": [
      "By listing it in the task's dependencies array; dependencies complete before the task's own command runs",
      "By prefixing the command with the other task's name in brackets",
      "Tasks cannot depend; you must duplicate the command",
      "By naming the task file after the dependency"
    ],
    "correctIndex": 0,
    "explanation": "A dependencies array on a task object names tasks executed in order before its own command.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "When a deno task declares dependencies, in what order do they run relative to the task's command?",
    "options": [
      "The task command runs first, then dependencies clean up after it",
      "Dependencies run first (in declared order), then the task's own command",
      "All dependencies and the command run concurrently",
      "Dependencies run only if the command fails"
    ],
    "correctIndex": 1,
    "explanation": "Dependencies are prerequisites, hence they complete first and the task's command runs afterwards.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "How are extra arguments after the task name passed when running deno task?",
    "options": [
      "They are discarded unless the task opts in",
      "They become new task names to run afterwards",
      "They are appended to the task's command (after its configured command line), reaching the program as its arguments",
      "They are passed as environment variables instead"
    ],
    "correctIndex": 2,
    "explanation": "Trailing arguments are appended to the configured command line and arrive as the program's own args.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Where do deno tasks get their working directory?",
    "options": [
      "Always the workspace root, regardless of invocation folder",
      "Always the folder containing deno.json, even in nested members",
      "The user's home directory",
      "The directory from which deno task was invoked (project root discovery does not silently cd for the command)"
    ],
    "correctIndex": 3,
    "explanation": "Task commands inherit the caller's cwd because the runner simply spawns them there.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "What does the `name` option in `new Worker(url, { name: 'parser' })` do?",
    "options": [
      "It registers the worker as a deno task named 'parser'",
      "It names the file the worker is allowed to read",
      "It sets the main thread's title bar text",
      "It sets the worker's self.name inside the worker script to that label"
    ],
    "correctIndex": 3,
    "explanation": "The name option is a debugging/identity label exposed to the worker as self.name.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "How can main create a private message channel to a worker using MessageChannel?",
    "options": [
      "Create a MessageChannel, postMessage one port to the worker with transfer, then both sides use their port ends",
      "Workers cannot receive ports; only whole-worker postMessage exists",
      "MessageChannel only works between two browser tabs, never workers",
      "The channel is created by calling postMessage with the string 'channel'"
    ],
    "correctIndex": 0,
    "explanation": "Transferring a MessagePort lets main and worker talk over that dedicated port instead of the worker's default one.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Does a worker share evaluated module instances (top-level state) with the main thread for the same imported URL?",
    "options": [
      "Yes: module singletons are shared process-wide across all threads",
      "No: the worker evaluates its own copy of imported modules, so top-level state is independent per thread",
      "Only for https modules, not local file modules",
      "Only if both use type: 'module' explicitly"
    ],
    "correctIndex": 1,
    "explanation": "Each thread has its own module graph evaluation, which is why counters in workers do not affect main's copies.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "What globals does a Deno worker's global scope expose for messaging and lifecycle?",
    "options": [
      "The full DOM window including document and location.reload",
      "Only fetch, with no messaging globals at all",
      "Worker-scope APIs on self such as postMessage, onmessage, close and name, rather than window/document",
      "A Deno global identical to main including Deno.args of the parent"
    ],
    "correctIndex": 2,
    "explanation": "Workers run in DedicatedWorkerGlobalScope, which provides messaging/lifecycle hooks but no DOM window.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Which capability is absent inside a Deno web worker compared with browser pages?",
    "options": [
      "Timers and fetch are unavailable inside workers",
      "Workers cannot use TextEncoder or crypto",
      "Workers cannot import modules from URLs",
      "DOM APIs such as document/window manipulation are unavailable in the worker global scope"
    ],
    "correctIndex": 3,
    "explanation": "Worker scope trades DOM access for thread isolation; UI work stays on the main thread.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "How is a worker script usually referenced portably in Deno?",
    "options": [
      "With a URL built from import.meta.url, e.g. new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })",
      "By bare filename resolved against the cwd always",
      "Only by absolute OS paths",
      "By deno.json task name"
    ],
    "correctIndex": 0,
    "explanation": "Building the URL from import.meta.url anchors resolution to the importing module, not process cwd.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "What happens to messages already queued for a worker when main calls terminate()?",
    "options": [
      "They are delivered first, then the worker stops cleanly",
      "Undelivered queued messages are lost because the worker is stopped abruptly and never processes them",
      "They are replayed to a newly created worker with the same URL",
      "Main receives an acknowledgement listing dropped messages automatically"
    ],
    "correctIndex": 1,
    "explanation": "terminate() is immediate, so anything not yet handled in the worker simply never runs.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "What do SharedArrayBuffer and Atomics add beyond postMessage?",
    "options": [
      "Faster structured cloning of arbitrary objects",
      "Automatic sharing of globals between threads",
      "True shared memory for numeric buffers that threads can read/write synchronously with atomic operations",
      "A replacement that makes postMessage unnecessary in all cases"
    ],
    "correctIndex": 2,
    "explanation": "SharedArrayBuffer plus Atomics permit true shared numeric memory and synchronised access across threads.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Can a Deno worker itself create another Worker?",
    "options": [
      "No, only the main thread may ever construct Workers",
      "Only classic workers can nest; module workers cannot",
      "Nested workers share the parent worker's global object directly",
      "Yes, a worker can spawn a nested worker, subject to the permissions governing the nested script"
    ],
    "correctIndex": 3,
    "explanation": "Worker construction is available in worker scope too, enabling worker trees when permissions allow the script.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "How can main hand a worker a direct MessagePort to bypass the worker's own onmessage?",
    "options": [
      "Post a MessageChannel port with transfer in an initial message; the worker then communicates over that port",
      "By assigning worker.port = port on the Worker object",
      "Ports can only be created inside the worker that uses them",
      "By sharing the same BroadcastChannel name implicitly"
    ],
    "correctIndex": 0,
    "explanation": "Transferred ports give two contexts a dedicated bidirectional channel independent of the worker's main message handler.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "What does Deno.env.get return for a variable that is set but empty?",
    "options": [
      "The empty string '', and Deno.env.has reports true for it",
      "undefined, identical to a missing variable",
      "It throws because empty values are treated as unset",
      "The string 'undefined' as a sentinel"
    ],
    "correctIndex": 0,
    "explanation": "Set-but-empty is a present variable with value '', distinct from absence, which is why has() exists alongside get().",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "What does scoping --allow-env=PORT permit?",
    "options": [
      "Only printing PORT, never setting it",
      "Reading/setting the named variable PORT (and querying it), rather than the whole environment",
      "All variables whose names start with PORT",
      "The variable only if it is also in a .env file"
    ],
    "correctIndex": 1,
    "explanation": "A scoped grant names exactly which variables may be touched, leaving the rest denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "When a variable is already set in the real shell environment and also appears in a --env-file, which value wins in Deno?",
    "options": [
      "The env-file value always overrides the shell, because files load last",
      "Deno merges them by concatenating shell value and file value",
      "The real environment value already present is kept; the file does not overwrite existing variables",
      "The variable is removed entirely on conflict"
    ],
    "correctIndex": 2,
    "explanation": "dotenv-style loading fills gaps without clobbering variables the operator already exported.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "How does bare --allow-env differ from passing --env-file?",
    "options": [
      "--env-file alone grants permission, so --allow-env is unnecessary with it",
      "Bare --allow-env loads a .env file from the cwd automatically",
      "--env-file restricts access to only the variables in that file",
      "Bare --allow-env grants access to the process's current environment; --env-file additionally loads file values into that environment"
    ],
    "correctIndex": 3,
    "explanation": "Permission and loading are separate axes: flags permit reads, --env-file populates values to read.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "What does setting NODE_ENV=production do inside plain Deno itself?",
    "options": [
      "Nothing built-in: Deno does not special-case NODE_ENV, though applications/frameworks may read it themselves",
      "It switches Deno into production mode and disables permissions prompts",
      "It forces --allow-all for the process automatically",
      "It makes deno run skip type checking"
    ],
    "correctIndex": 0,
    "explanation": "NODE_ENV is an ecosystem convention Deno leaves to user code and frameworks rather than enforcing itself.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Does a variable changed with Deno.env.set inside a Deno process affect the parent shell after exit?",
    "options": [
      "Yes: Deno.env.set writes back into the invoking terminal session permanently",
      "No: the change is local to the Deno process (and children it spawns) and vanishes when it exits",
      "It persists if the variable was originally exported by the shell",
      "It is saved into deno.json tasks for the next run"
    ],
    "correctIndex": 1,
    "explanation": "Each process owns its environment copy, so child mutations never propagate upward to the shell.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "What does Deno.env.delete(name) do?",
    "options": [
      "It deletes the variable from every .env file in the project",
      "It deletes the entry from deno.lock",
      "It removes that variable from the current process environment under the env permission",
      "It permanently unsets the variable in the parent shell too"
    ],
    "correctIndex": 2,
    "explanation": "delete() mutates only the running process's environment view, like set() but removing the key.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "What type must the value passed to Deno.env.set be?",
    "options": [
      "Any value, automatically serialised with JSON.stringify",
      "A number is required and converted to a string",
      "Only values already present in the shell may be set",
      "A string, matching how environment variables are represented to the process"
    ],
    "correctIndex": 3,
    "explanation": "Environment entries are name/string pairs, so set() takes a string value and get() returns strings.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "How should secrets be supplied to a Deno program in production?",
    "options": [
      "Through the real environment (CI/host secrets, --env-file locally) read via Deno.env — never hard-coded in source",
      "Hard-coded in deno.json tasks where hashing protects them",
      "Committed in a .env file in the repo",
      "Printed to logs so operators can rotate them"
    ],
    "correctIndex": 0,
    "explanation": "Secrets belong in the operator-controlled environment, never committed into source or config files.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "What does Deno.env.set do about a variable already exported by the shell?",
    "options": [
      "It throws because exported variables are immutable",
      "It overrides the value within the Deno process (subject to env permission), without editing the parent shell",
      "It writes back to the parent shell automatically",
      "It is ignored if the shell already set the name"
    ],
    "correctIndex": 1,
    "explanation": "set() overrides the inherited value inside the Deno process without touching the parent shell.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "What does deno.json compilerOptions `jsx` control for .tsx/.jsx files under Deno?",
    "options": [
      "Whether .tsx files are run at all by Deno",
      "How JSX is transformed (for example classic React.createElement versus automatic runtime), as part of Deno's TS pipeline",
      "Only the syntax highlighting colours in editors",
      "Enabling JSX exclusively in browsers, never in Deno"
    ],
    "correctIndex": 1,
    "explanation": "jsx compiler options steer Deno's built-in transpiler for JSX-bearing modules it runs and checks.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "What specifically changes if deno.json sets compilerOptions.strict to false?",
    "options": [
      "Only the `strict` keyword in source code stops working",
      "Deno run stops type-checking entirely in all modes",
      "Strict family checks such as strictNullChecks are turned off, so null/undefined become more freely assignable",
      "Lint recommended rules are disabled as a side effect"
    ],
    "correctIndex": 2,
    "explanation": "strict is a bundle of checker flags; disabling it loosens null and related checks without removing checking.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "How does Deno find types exported via an npm package's package.json `types` condition?",
    "options": [
      "By ignoring types conditions and always treating npm packages as any",
      "By downloading matching @types from a registry automatically",
      "Only when the package is imported with a .d.ts extension appended",
      "Through normal package specifier resolution where the package's exports/types metadata points at declarations Deno loads for checking"
    ],
    "correctIndex": 3,
    "explanation": "Package metadata (exports/types) is part of npm resolution in Deno's compat layer, not a separate install step.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "What runtime value does a TypeScript enum have in Deno after transpilation?",
    "options": [
      "A real object mapping names and values (including reverse mappings for numeric enums) in the emitted JavaScript",
      "Purely a compile-time label erased to nothing at runtime",
      "A string union type with no runtime object",
      "Only its member names as an array"
    ],
    "correctIndex": 0,
    "explanation": "Non-erasable TS features like enums emit runtime code, which Deno's transpiler produces when running.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Where does Deno cache transpiled module output for TypeScript files?",
    "options": [
      "In a dist/ folder created next to every main.ts automatically",
      "In its cache directory (under DENO_DIR), keyed to the source, rather than beside the .ts files",
      "Only in memory, never persisted between runs",
      "Inside deno.lock as base64 JavaScript blobs"
    ],
    "correctIndex": 1,
    "explanation": "Transpiled output lives in the shared cache, keeping project folders free of generated .js siblings.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "How does Deno treat an existing tsconfig.json in a Deno-first project?",
    "options": [
      "tsconfig.json always overrides deno.json completely",
      "Deno refuses to run in folders containing tsconfig.json",
      "deno.json compilerOptions is the primary configuration; an existing tsconfig may be tolerated/used in compat contexts but is not the Deno-first source of truth",
      "tsconfig.json is rewritten into deno.json automatically"
    ],
    "correctIndex": 2,
    "explanation": "deno.json compilerOptions is Deno-first configuration; tsconfig.json is not the primary source here.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "What is the practical trade-off of running with --no-check?",
    "options": [
      "You gain stricter runtime checks in exchange for checking",
      "Type errors become runtime exceptions with fuller stack traces automatically",
      "The program only runs if every type is any",
      "You skip pre-run type errors for faster startup, accepting that mistyped code executes unchecked"
    ],
    "correctIndex": 3,
    "explanation": "--no-check trades Deno's default fail-fast type safety for start-up speed when types are checked elsewhere.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "What type does a const assertion (as const) give a literal object?",
    "options": [
      "A deeply readonly type with literal values, instead of widened mutable property types",
      "The same mutable type with a comment noting const-ness",
      "A string union of the object's keys",
      "undefined at the type level, forcing any"
    ],
    "correctIndex": 0,
    "explanation": "const assertions produce readonly literal types instead of widened mutable property types.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "What is the practical difference between type-only imports and regular imports in Deno?",
    "options": [
      "Type-only imports load faster because they fetch .d.ts over the network at runtime",
      "import type is erased at runtime (no module load for the types), while a regular import loads the module",
      "Regular imports of types are an error in Deno",
      "There is no difference; both load the module"
    ],
    "correctIndex": 1,
    "explanation": "Type-only imports vanish at runtime, while value imports actually load their modules.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "What does setting compilerOptions.allowJs do in a Deno project?",
    "options": [
      "It permits JavaScript files to be executed without any permissions",
      "It converts all .js files to .ts source permanently",
      "It lets the checker include JavaScript files in type checking under project settings instead of ignoring their types",
      "It disables lint rules for JavaScript files"
    ],
    "correctIndex": 2,
    "explanation": "allowJs widens the checker's view to JS sources in the project graph, rather than changing runtime permissions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "What kinds of packages can be published to JSR?",
    "options": [
      "Any npm package mirrored byte-for-byte, binaries included",
      "Only packages that compile to a single JavaScript bundle first",
      "Open source TypeScript/JavaScript packages distributed as source with types, not binary-only or private packages",
      "Private company packages visible only to an organization by default"
    ],
    "correctIndex": 2,
    "explanation": "JSR's model is public source packages with first-class types, which shapes what publish accepts and serves.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "What must exist before you can publish @yourscope/pkg to JSR?",
    "options": [
      "Only a local folder named yourscope in the project",
      "An npm organization with the same name verified",
      "A deno task named publish in deno.json",
      "A JSR scope named yourscope that you own (created/claimed on JSR), under which the package lives"
    ],
    "correctIndex": 3,
    "explanation": "Scoped names are namespaced by owned scopes on the registry, so the scope has to exist and be yours first.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Can a JSR package be published as private (visible only to your team)?",
    "options": [
      "No, JSR packages are public; there is no private-package visibility mode on JSR",
      "Yes, with visibility: 'private' in deno.json publish config",
      "Yes, scopes with a paid plan become private automatically",
      "Private packages are the default and publishing makes them public"
    ],
    "correctIndex": 0,
    "explanation": "JSR is a public registry, so treat everything published there as open source.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "What publish-related metadata besides name/version/exports does deno.json support for JSR packages?",
    "options": [
      "A private npm-style publishConfig registry URL",
      "Fields such as a license (SPDX identifier) describing the package's open-source terms for the registry page",
      "A bin field mapping CLI commands, required for all packages",
      "Only tasks; no other metadata fields exist"
    ],
    "correctIndex": 1,
    "explanation": "Beyond identity and entry points, license metadata informs consumers about reuse terms on the package page.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "What role does the package README play in `deno publish` / the JSR page?",
    "options": [
      "It is uploaded as an executable script consumers run on import",
      "Publish fails unless README contains a task list",
      "The root README.md becomes the package landing/documentation text shown for the package on JSR",
      "It replaces the exports field documentation entirely"
    ],
    "correctIndex": 2,
    "explanation": "JSR renders the repo README as the package front page, separate from per-symbol JSDoc docs.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Which dependency specifier kinds may a published JSR package use for its dependencies?",
    "options": [
      "Any https: URL, which JSR rewrites to registry packages at publish",
      "Only relative file paths inside the repo",
      "Only other packages from the same scope",
      "Registry specifiers such as jsr: and npm:, which publish validates, rather than loose https: URLs"
    ],
    "correctIndex": 3,
    "explanation": "Publishable packages must depend through registries (jsr:/npm:) so consumers can resolve a reproducible graph.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Can a published JSR version be unpublished and its version number reused for a corrected release?",
    "options": [
      "No: published versions are immutable on JSR, so a fix needs a new version number",
      "Yes, yanking a version frees its number for reuse immediately",
      "Reuse is allowed within 24 hours of publishing only",
      "Version reuse is allowed if the package has no downloads yet"
    ],
    "correctIndex": 0,
    "explanation": "Immutable versions protect consumers' lockfiles, which is why corrections ship as new releases.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Why does JSR documentation for a package emphasise JSDoc comments on exported symbols?",
    "options": [
      "Because deno publish strips JSDoc unless it appears on exports",
      "JSR renders docs from those comments, so examples and explanations become the published API documentation",
      "JSDoc is executed as tests by JSR's servers at install time",
      "Only the first exported symbol's comment is used"
    ],
    "correctIndex": 1,
    "explanation": "Rendered docs come from JSDoc on exports, so those comments become the package's documentation.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "What is a JSR package's 'slow types' problem at publish time?",
    "options": [
      "Packages whose files are large and download slowly",
      "Dependencies that resolve slowly on a cold cache",
      "Exports whose inferred types are complex/unwieldy (not explicitly annotatable) — publish warns/errors because consumers would get poor, slow-to-check types",
      "Packages missing a README, slowing discovery"
    ],
    "correctIndex": 2,
    "explanation": "Slow types are exports whose inferred types consumers cannot easily name or check, so publish gates on them.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Can a deno.json exports entry use conditional exports such as types/default?",
    "options": [
      "No, exports values must always be a single plain string path",
      "Conditional exports are only for npm packages, never JSR",
      "Export conditions become deno task names at publish time",
      "Yes, an export can map conditions (for example a types entry for declarations and a default runtime entry) validated at publish"
    ],
    "correctIndex": 3,
    "explanation": "Conditional export objects let one subpath point types and runtime consumers at their respective files.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Which loopback endpoint does Deno print for DevTools after --inspect?",
    "options": [
      "A Unix socket path under /tmp that Chrome cannot use",
      "Only a distro-specific port stored in deno.json",
      "No endpoint; DevTools must scan the network for Deno processes",
      "An inspector URL on 127.0.0.1 (default port 9229) with a websocket path DevTools connects to"
    ],
    "correctIndex": 3,
    "explanation": "Chrome DevTools attaches over that loopback websocket endpoint, which is why the startup banner prints it.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "What does the --inspect-wait flag change compared with --inspect?",
    "options": [
      "Deno waits for a debugger to attach before executing user code, instead of running on and attaching late",
      "It only waits when breakpoints are set in the file",
      "It disables the inspector until the first request arrives",
      "It is a coverage flag that delays reporting until tests finish"
    ],
    "correctIndex": 0,
    "explanation": "inspect-wait holds execution at startup until DevTools connects, avoiding missed early breakpoints.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Can you use conditional breakpoints/logpoints in Chrome DevTools while debugging Deno?",
    "options": [
      "No, the Deno inspector only supports unconditional breakpoints",
      "Yes, DevTools breakpoint conditions and logpoints work against the Deno inspector session like any V8 target",
      "Only in VS Code, never in Chrome DevTools",
      "Conditional breakpoints require --inspect-brk to be enabled"
    ],
    "correctIndex": 1,
    "explanation": "Once attached, the session is a standard V8 inspector target, so DevTools' breakpoint features apply.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "What should you change when the default inspector port 9229 is already in use?",
    "options": [
      "Kill every Node process on the machine, since Deno requires 9229 exclusively",
      "Set the port in deno.json tasks permanently for all projects",
      "Choose another loopback port with --inspect=127.0.0.1:<port> for this Deno process",
      "Deno automatically falls back to port 80 for inspectors"
    ],
    "correctIndex": 2,
    "explanation": "The inspector address is a per-run flag, so picking a free loopback port resolves the clash.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "What does console.trace() print in Deno?",
    "options": [
      "It pauses execution until a debugger attaches",
      "It writes a coverage report for the current function",
      "It prints only the current function name, never caller frames",
      "A stack trace of the call site to stdout, without throwing or pausing execution"
    ],
    "correctIndex": 3,
    "explanation": "console.trace is a lightweight way to capture where code ran while stdout logging is already flowing.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "What form does the DevTools websocket endpoint printed by --inspect take?",
    "options": [
      "ws://127.0.0.1:<port>/<session-id> pointing at that process's inspector target",
      "https://deno.com/inspect/<random> hosted remotely by Deno",
      "A file path to a FIFO Chrome reads breakpoints from",
      "Only a numeric port with no protocol or session path"
    ],
    "correctIndex": 0,
    "explanation": "DevTools connects through the ws:// loopback URL, whose session id identifies this process's target.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Which coverage output option is aimed at CI services expecting Cobertura-style reports?",
    "options": [
      "--inspect with a cobertura target",
      "deno coverage --cobertura (producing cobertura XML those services ingest)",
      "deno bench --cobertura",
      "Coverage only outputs lcov; Cobertura needs a third-party tool always"
    ],
    "correctIndex": 1,
    "explanation": "--cobertura emits the XML format CI coverage services expect, alongside text and lcov options.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "How can cache location information from deno info help diagnose stale dependency behaviour?",
    "options": [
      "It deletes stale cache entries automatically when versions differ",
      "It proves lockfile hashes match remote content without network access",
      "It reveals the DENO_DIR cache path in effect, so you can verify which cached modules a run reuses or clear the right cache",
      "It lists only global installs, never module cache locations"
    ],
    "correctIndex": 2,
    "explanation": "Knowing the effective cache directory separates 'wrong cache/path config' from 'wrong specifier' when debugging resolution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "How does an inspector breakpoint in a top-level await module behave?",
    "options": [
      "Breakpoints cannot be set in modules using top-level await",
      "The inspector skips top-level code and only pauses in functions",
      "Top-level await modules are debugged only via console.log",
      "Execution pauses at the breakpoint including while evaluating top-level awaited code, inspectable in the DevTools session"
    ],
    "correctIndex": 3,
    "explanation": "Inspector pauses also apply while top-level awaited module code evaluates, not only inside functions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "What does the difference between --inspect and --inspect-brk lie in?",
    "options": [
      "--inspect pauses only when you open DevTools/breakpoint hits, while --inspect-brk pauses at startup before user code runs",
      "--inspect-brk attaches to workers while --inspect cannot",
      "--inspect requires --allow-all; --inspect-brk does not",
      "They are identical flags kept for compatibility only"
    ],
    "correctIndex": 0,
    "explanation": "--inspect-brk additionally pauses before the first line of user code, excluding later breakpoints in DevTools.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "How should shared browser/Deno code refer to the Deno global safely?",
    "options": [
      "Guard it (for example typeof Deno !== 'undefined') because browsers have no Deno global",
      "Assume Deno always exists, since all JS runtimes define it",
      "Import it from 'deno' like a normal module in browsers too",
      "Define globalThis.Deno = {} unconditionally in shared code"
    ],
    "correctIndex": 0,
    "explanation": "Isomorphic code must feature-detect Deno because only the Deno runtime provides that global.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Which modern module feature do Deno modules support at the top level?",
    "options": [
      "Top-level return statements that exit the module early",
      "Top-level await in modules, such as awaiting a read or fetch before later statements run",
      "Synchronous import of remote modules with no promise involved",
      "Class fields only in legacy (classic script) modules"
    ],
    "correctIndex": 1,
    "explanation": "Deno modules are evaluated with top-level await support, so graph loading awaits those expressions in order.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "What is the practical difference between throwing an uncaught error and calling Deno.exit(1) at a CLI top level?",
    "options": [
      "Throwing exits 0 because errors are caught by the runtime shell",
      "Deno.exit(1) prints the same stack trace as an uncaught throw",
      "A throw prints a stack trace and exits non-zero via the runtime, while exit(1) terminates immediately and silently at that point",
      "Only Deno.exit can produce a non-zero exit code"
    ],
    "correctIndex": 2,
    "explanation": "Both fail the process, but the uncaught throw carries diagnostics while exit is an abrupt deliberate stop.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Which pending operation keeps a Deno process alive after top-level code finishes?",
    "options": [
      "Merely having declared variables that top-level code created",
      "Commented-out code paths in the entry file",
      "The mere presence of imported modules in the graph",
      "Pending work such as a live timer, a listening server, or an in-flight operation registered with the event loop"
    ],
    "correctIndex": 3,
    "explanation": "Natural exit waits for the event loop to drain; registered pending ops are what keep it non-empty.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "What does the bare --unstable flag enable in Deno 2?",
    "options": [
      "All unstable features at once, instead of picking individual --unstable-<feature> flags",
      "Only the single next unstable API the program touches",
      "Unstable features for one import only, then they expire",
      "A warning mode that disables stable APIs until startup completes"
    ],
    "correctIndex": 0,
    "explanation": "Bare --unstable is the blanket opt-in, while per-feature flags enable individual gated APIs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "What does Deno.version / build info useful for?",
    "options": [
      "Only for printing a banner at startup",
      "Reporting the exact runtime/TS/V8 versions, e.g. for diagnostics, feature checks and bug reports",
      "Storing the project's semantic version",
      "Enumerating installed npm packages"
    ],
    "correctIndex": 1,
    "explanation": "Version details identify the exact runtime/compiler/engine trio for diagnostics and feature detection.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "What does Deno.Command.spawn() return that output() does not emphasise?",
    "options": [
      "Only an exit code, with no way to interact afterwards",
      "A promise that resolves before the real process starts",
      "A running child process handle with pid and status/output methods, for streaming or killing the child",
      "A shell string the caller must execute manually"
    ],
    "correctIndex": 2,
    "explanation": "spawn() exposes the live child (stdin/stdout/stderr, kill, status); output() is the buffer-everything convenience.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "What does Deno.ppid() return, and under which permission?",
    "options": [
      "The pid of the last spawned child process",
      "A random session identifier chosen by Deno",
      "Only available with --allow-all in every case",
      "The parent process id, accessed as sys information under the sys permission"
    ],
    "correctIndex": 3,
    "explanation": "ppid complements pid for process-tree diagnostics and is gated with the other sys queries.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "What is the main difference between Deno.serve defaults and manually calling Deno.listen plus serveHttp-style loops?",
    "options": [
      "Deno.serve gives a fetch-handler server with sensible defaults; manual listen loops own connection handling and HTTP parsing themselves",
      "Manual loops are faster always, with no tradeoffs",
      "Deno.serve cannot handle HTTP/2 while manual loops can",
      "Deno.listen is deprecated and removed in Deno 2"
    ],
    "correctIndex": 0,
    "explanation": "Deno.serve provides a ready fetch-handler server, while manual listening owns HTTP parsing and connections.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "What do import.meta.dirname and import.meta.filename provide in modern Deno modules?",
    "options": [
      "The working directory and entry script name of the whole process",
      "The directory and file path of the current module derived from its URL, as a convenience over parsing import.meta.url",
      "Only values available in CommonJS files, never ESM",
      "Remote URLs rewritten to local cache paths of dependencies"
    ],
    "correctIndex": 1,
    "explanation": "These convenience properties spare manual new URL(...) parsing when a module needs its own location as paths.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Can `deno eval` take permission flags like `deno run` does?",
    "options": [
      "No: eval always runs with --allow-all regardless of flags",
      "Yes: flags such as --allow-net placed before the expression apply to the evaluated code's permissions",
      "Permission flags after the expression change the printed result type instead",
      "Eval ignores permissions because it never performs I/O"
    ],
    "correctIndex": 1,
    "explanation": "eval shares the run permission model, so the flags you pass govern what the snippet may do.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Where do --check/--no-check style flags apply besides deno check?",
    "options": [
      "Only deno check accepts them; other subcommands error on --no-check",
      "They only affect deno lint output verbosity",
      "They also apply to commands that build module graphs such as deno run, deno test and deno cache",
      "--no-check on run is illegal and always exits with an error"
    ],
    "correctIndex": 2,
    "explanation": "Graph-building subcommands share the check toggle, letting each skip or force pre-run type checking.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "What does a frozen lockfile mode (such as --frozen where supported) guarantee in CI runs?",
    "options": [
      "Dependencies are downloaded faster because versions are ignored",
      "The lockfile is deleted before running to force fresh resolution",
      "All versions are upgraded to latest majors automatically",
      "Resolution must succeed exactly against the existing deno.lock; if the lock would need changes the run fails instead of updating it"
    ],
    "correctIndex": 3,
    "explanation": "Frozen mode turns lock drift into a loud CI failure instead of a silently rewritten lockfile.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Can `deno eval` evaluate an expression using top-level await?",
    "options": [
      "Yes, await expressions can be evaluated directly, e.g. awaiting a resolved promise",
      "Await is a syntax error in eval because it is not a module",
      "Top-level await in eval requires wrapping code in an async function first",
      "Awaited eval results are never printed by the CLI"
    ],
    "correctIndex": 0,
    "explanation": "eval evaluates module-style code, so top-level await is available and its value is printed.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "What does `deno compile --target` select?",
    "options": [
      "Only the CPU speed used during compilation",
      "The target platform triple (OS/arch) the standalone binary is built for, enabling cross-compilation targets",
      "Which JavaScript target version (ES2020 etc.) to emit",
      "The folder name for compiled output inside dist"
    ],
    "correctIndex": 1,
    "explanation": "--target picks the executable's platform triple, separate from the script being compiled.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Which shells does `deno completions` support generating scripts for?",
    "options": [
      "Only Windows PowerShell, with no POSIX shell support",
      "Any shell name typed arbitrarily is accepted and generated",
      "Common shells such as bash, zsh and fish, via a shell argument to the subcommand",
      "Completions work only inside VS Code terminals"
    ],
    "correctIndex": 2,
    "explanation": "The completions subcommand takes a shell name and prints that shell's completion script to install.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "What does `deno install --global -n <name> <script>` do?",
    "options": [
      "Adds a dependency to deno.json imports",
      "Installs Deno itself globally via a package manager",
      "Creates a global task in deno.json",
      "Installs a script as a named executable available on PATH, runnable by that name"
    ],
    "correctIndex": 3,
    "explanation": "install --global registers a script as a named executable callable from PATH by that name.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "What does `deno info <file-or-url>` scope its output to?",
    "options": [
      "The module graph and details for that specific entry, rather than the whole current project",
      "Only global CLI configuration, ignoring the argument entirely",
      "Just the lockfile hashes for that entry's dependencies",
      "An error saying info never accepts arguments"
    ],
    "correctIndex": 0,
    "explanation": "Passing an entry scopes info to that graph, which helps when diagnosing one module's resolution.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Which command verifies types and the module graph without executing the program?",
    "options": [
      "deno cache --run",
      "deno check, which type-checks entry files and their graphs and exits non-zero on errors",
      "deno lint --types",
      "deno info always type-checks fully"
    ],
    "correctIndex": 1,
    "explanation": "deno check verifies types and graph resolution while executing no program code.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "What does `deno upgrade` do?",
    "options": [
      "Upgrades every dependency in deno.lock to latest",
      "Migrates deno.json to package.json projects",
      "Updates the installed Deno binary in place to the requested (or latest stable) version",
      "Reinstalls node_modules from the lockfile"
    ],
    "correctIndex": 2,
    "explanation": "deno upgrade replaces the installed binary in place with the chosen newer release.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "When a bare specifier exists in both the import map and package.json dependencies, which resolution wins in Deno?",
    "options": [
      "package.json always wins because npm compatibility outranks deno.json",
      "Deno errors on the ambiguity until one entry is removed",
      "The import map mapping takes precedence for that bare specifier during resolution",
      "Both are downloaded and merged into one hybrid module"
    ],
    "correctIndex": 2,
    "explanation": "Import maps are Deno-first specifier rewriting, so they shadow package.json for the same bare name.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "What does plain `deno add npm:express@4` write into a Deno project by default?",
    "options": [
      "A node_modules/express folder copied in by npm itself",
      "A package.json engines field pinning Node 20",
      "Only a deno task that imports express on demand",
      "An import-map entry mapping a bare name to the npm: specifier (or code specifier), with resolution recorded in the lock"
    ],
    "correctIndex": 3,
    "explanation": "deno add records specifier intent in Deno config (imports) rather than npm's install artefacts.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "What happens when deno.json imports is edited to a new major that the existing deno.lock pin does not satisfy?",
    "options": [
      "The next resolution updates the lock to a version inside the new range instead of silently using the old pin",
      "Deno keeps the locked old major forever because locks always win",
      "The run fails until deno.lock is deleted by hand in all cases",
      "deno.json is rewritten back to the old major automatically"
    ],
    "correctIndex": 0,
    "explanation": "Lock pins constrain resolution within declared ranges; changing the range legitimately re-resolves the pin.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "What is one practical benefit of committing a `deno vendor` output directory to git?",
    "options": [
      "Vendored code is minified and executes faster in browsers",
      "Builds/runs in restricted or offline environments can use the committed dependency sources without fetching or a populated cache",
      "It replaces deno.lock, which can then be deleted safely",
      "Consumers of a JSR package download dependencies from your vendor folder"
    ],
    "correctIndex": 1,
    "explanation": "Vendoring makes dependency source part of the repo, trading repository size for reproducible offline runs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "What survives deleting a project's folder: its cached dependencies in the shared DENO_DIR cache?",
    "options": [
      "No, caches are stored inside each project folder and deleted with it",
      "Only lockfile entries survive, never module contents",
      "Yes, the per-user cache persists independently of any one project folder until evicted or cleared",
      "Cache survives only while deno.lock exists in the cwd"
    ],
    "correctIndex": 2,
    "explanation": "The default cache is per-user storage shared across projects, which is why deleting a clone does not purge downloads.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "What happens on `deno cache --reload` (or --reload for a specifier)?",
    "options": [
      "The project is re-initialised from deno init templates",
      "All tasks are re-run once",
      "node_modules is deleted and recreated empty",
      "Named/all remote modules are re-fetched, bypassing/refreshing cached copies (and updating lock integrity as needed)"
    ],
    "correctIndex": 3,
    "explanation": "Reloading bypasses cached copies for the named specifiers and re-fetches their current content.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "What typically happens to lockfile entries for a dependency removed from deno.json imports?",
    "options": [
      "They become orphaned and are pruned when the lockfile is next updated by a resolution",
      "They stay forever and continue to be downloaded on every run",
      "The whole lockfile is deleted as a consequence",
      "Removing imports rewrites the lock version field automatically"
    ],
    "correctIndex": 0,
    "explanation": "Lock maintenance prunes entries no specifier reaches, keeping deno.lock in sync with the declared graph.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "What does `deno remove <package>` do to a Deno project's configuration?",
    "options": [
      "Deletes the cached package from DENO_DIR globally",
      "Removes the package's entry from the import map/dependencies (and refreshes resolution), leaving code imports to fail until fixed",
      "Uninstalls a global deno install binary",
      "Rewrites deno.lock hashes for remaining packages"
    ],
    "correctIndex": 1,
    "explanation": "remove deletes the package's config entry so imports of it then fail until code is updated.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "What do deno.lock integrity entries store for JSR and npm tarballs?",
    "options": [
      "Only the package's README hash for documentation checks",
      "Passwords or tokens for registry authentication",
      "Checksums of the fetched package contents used to verify downloads match what was locked",
      "The compile timestamps of each dependency file"
    ],
    "correctIndex": 2,
    "explanation": "Content checksums let Deno detect changed or tampered registry payloads against the locked record.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "How do semver range styles such as @^1, @~1.2 and @1 differ in what they allow?",
    "options": [
      "All three mean the exact same exact version with no updates allowed",
      "@~ allows new majors while @^ forbids minor updates",
      "Ranges only affect npm packages, never jsr: specifiers",
      "@^1 allows compatible minor/patch updates within major 1, @~1.2 pins near the 1.2 line, and @1 tracks the latest 1.x like major-only pinning"
    ],
    "correctIndex": 3,
    "explanation": "Caret, tilde and major-only ranges express different update policies Deno honours when resolving specifiers.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Does a Deno workspace require a package.json at its root?",
    "options": [
      "Yes, members are discovered through package.json workspaces only",
      "Only if a member itself uses npm dependencies",
      "Root package.json replaces the workspace field in deno.json",
      "No: a workspace can be Deno-only, coordinated by the root deno.json workspace declaration"
    ],
    "correctIndex": 3,
    "explanation": "Deno workspaces are declared in deno.json, so mixed or pure-Deno member sets share the same mechanism.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "How does Deno decide which folders a workspace.members glob actually includes?",
    "options": [
      "Folders matching the patterns that are workspace members (carrying member config), rather than arbitrary matched paths",
      "Every file path the glob touches, including loose source files",
      "Only folders already containing node_modules",
      "Alphabetically the first folder per glob pattern"
    ],
    "correctIndex": 0,
    "explanation": "Member matching operates on package folders with their own config, which is what makes a folder a member.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "What happens to a member's pre-existing private deno.lock when it joins a workspace with a root lockfile?",
    "options": [
      "Both lockfiles are consulted and must agree entry-by-entry",
      "Workspace resolution uses the single root lockfile; the member's old private lock is no longer the operative one",
      "The member keeps its lock and the root lock is ignored for it",
      "Deno merges the two lockfiles into the member folder"
    ],
    "correctIndex": 1,
    "explanation": "One shared root lock is the workspace invariant, superseding per-member locks from before the move.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Can a workspace member import a sibling by relative path instead of its package name?",
    "options": [
      "No, cross-member relative imports are banned in workspaces",
      "Relative imports between members automatically publish sibling source into the package",
      "Locally yes by path, but publishing that member requires the sibling reference to be a proper package specifier",
      "Path imports ignore the sibling's exports field at runtime and publish time alike"
    ],
    "correctIndex": 2,
    "explanation": "Relative cross-member imports work in-repo, while published packages must reference siblings through registry resolution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Which configuration does a member inherit from the workspace root when it does not define its own?",
    "options": [
      "Nothing is inherited; members must duplicate every setting",
      "Only the root's tasks, never imports or tool options",
      "Inheritance flows upward from members to the root instead",
      "Shared root settings such as imports, lint/fmt/compiler options apply unless the member overrides them"
    ],
    "correctIndex": 3,
    "explanation": "Root-to-member inheritance supplies defaults that member config can override for its own subtree.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "When does a Deno workspace pay off versus a single package?",
    "options": [
      "When multiple packages share tooling, a lockfile and coordinated publishing/versions across sibling packages",
      "Whenever a project has more than one source file",
      "Only for projects deploying to Deno Deploy",
      "Only when no package in the set is ever published"
    ],
    "correctIndex": 0,
    "explanation": "Shared resolution and config are the payoff; a lone package gains none of that coordination value.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Must a workspace root deno.json itself be a publishable package with name and exports?",
    "options": [
      "Yes, every root must publish as a package or the workspace is invalid",
      "No: a root can exist purely to declare members and shared config, without being a publishable package itself",
      "Only roots with a single member need name/version",
      "Roots need exports but never a name"
    ],
    "correctIndex": 1,
    "explanation": "Virtual roots coordinate members without acting as packages, unlike member configs that describe publishable units.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "How does Deno find the workspace root when a command runs inside a deeply nested member file?",
    "options": [
      "It only checks the current working directory and fails in subfolders",
      "It searches DENO_DIR for the most recent workspace",
      "It walks upward from the file/command location to the config declaring the workspace members",
      "Workspace discovery requires deno init to have registered absolute paths"
    ],
    "correctIndex": 2,
    "explanation": "Upward config discovery is what lets commands run from member folders still resolve the shared workspace.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "What is the role of a workspace field listing explicit member paths instead of a glob?",
    "options": [
      "Explicit lists are only documentation; globs do the real matching",
      "It disables lockfile sharing for listed members",
      "Paths in the list are publish targets, not members",
      "It enumerates exactly the intended members instead of pattern-matching folders, avoiding accidental inclusion"
    ],
    "correctIndex": 3,
    "explanation": "Explicit member paths enumerate exactly the intended packages rather than pattern-matching folders.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "What does a workspace member's own exports field control when other members import it by package name?",
    "options": [
      "Which entry points/subpaths are exposed to importers (including siblings), instead of arbitrary file access",
      "Whether the member appears in deno task lists",
      "Only npm publishing, with local imports bypassing it",
      "The member's version number"
    ],
    "correctIndex": 0,
    "explanation": "A member's exports declare which entry points and subpaths importers (siblings included) may load.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```ts\nawait Deno.readTextFile('./config.json');\nconsole.log('read');\n```\nRun as `deno run --allow-write=./config.json main.ts`, what happens?",
    "options": [
      "It prints 'read' because write access implies read access to the same path",
      "It prints 'read' because the file was already used as the entry point",
      "It throws PermissionDenied: a write grant does not include reading, and read is a separate permission",
      "It prompts to upgrade the write grant into a read grant"
    ],
    "correctIndex": 2,
    "explanation": "The grant named a write path only; reading is a separate permission, so the read is denied before any file access.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.args);\n```\nRun as `deno run main.ts --allow-read`, what prints?",
    "options": [
      "`[]` because Deno consumes it as a flag wherever it appears",
      "An error saying flags must precede the script name",
      "`[ 'main.ts' ]`",
      "`[ '--allow-read' ]` — after the script name it is an ordinary program argument, not a flag"
    ],
    "correctIndex": 3,
    "explanation": "Position decides meaning: after main.ts the token is just Deno.args[0], never a retroactive permission flag.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```ts\nconst cmd = new Deno.Command('curl', { args: ['-s', 'https://example.com'] });\nawait cmd.output();\n```\nRun with only `--allow-run=echo`, what is the outcome?",
    "options": [
      "PermissionDenied when spawning curl, because the grant names echo and not curl",
      "It runs curl because any subprocess is allowed once --allow-run is present in any form",
      "It runs curl but blocks its network access afterwards",
      "It falls back to running echo instead"
    ],
    "correctIndex": 0,
    "explanation": "Spawn permission is matched against the actual executable name, and curl is not the granted echo command.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```ts\ntry {\n  const lib = Deno.dlopen('./native.so', {});\n  console.log('loaded');\n} catch (e) { console.log(e.name); }\n```\nRun without --allow-ffi (native.so present), what prints?",
    "options": [
      "'loaded' because dlopen only needs --allow-read",
      "PermissionDenied — dynamically loading native code is gated by --allow-ffi",
      "A TypeError about the empty symbol table only",
      "'loaded' after Deno prompts on the terminal"
    ],
    "correctIndex": 1,
    "explanation": "dlopen loads native code, which is exactly what --allow-ffi controls; a missing flag fails it by name.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```ts\nconst state = await Deno.permissions.query({ name: 'env' });\nconsole.log(state.state);\n```\nRun interactively with no env flag and no prior request, what state is reported?",
    "options": [
      "'granted', because env reads are always allowed",
      "'denied', because unflagged permissions are permanently denied",
      "'prompt', meaning it is neither granted nor denied and would be asked about at runtime",
      "'granted' unless --deny-env was passed"
    ],
    "correctIndex": 2,
    "explanation": "With neither grant nor denial recorded, query reports the undecided 'prompt' state rather than inventing a decision.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.hostname());\n```\nRun with `--allow-sys=hostname`, what happens?",
    "options": [
      "PermissionDenied, because --allow-sys must be bare to work at all",
      "It prints the uid instead of the hostname",
      "It prints an empty string because scoping hides the value",
      "It prints the machine hostname, because sys access is scoped to exactly that query"
    ],
    "correctIndex": 3,
    "explanation": "Sys permission can be narrowed to hostname queries, and this call needs precisely that scoped kind.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('http://api.example.com/data');\nconsole.log(res.status);\n```\nRun with `--allow-net=api.example.com:443`, what happens?",
    "options": [
      "PermissionDenied: the grant covers port 443 (the https default) but this request targets port 80",
      "Status 200, because a host grant covers every port",
      "Status 200, because ports only matter for listening servers",
      "A redirect to port 443 is performed automatically"
    ],
    "correctIndex": 0,
    "explanation": "Host-plus-port scoping pins the grant to port 443 traffic, so the default HTTP port 80 is outside it.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```ts\nawait Deno.permissions.request({ name: 'read', path: './a.txt' });\nawait Deno.permissions.revoke({ name: 'read', path: './a.txt' });\nconsole.log((await Deno.permissions.query({ name: 'read', path: './a.txt' })).state);\n```\nIn a terminal where the user confirms the request, what prints last?",
    "options": [
      "'granted' — revoke only affects the next process",
      "'denied' — revoke() withdraws a previously granted permission at runtime",
      "'prompt' — revoke forgets the grant so it can be asked again",
      "It throws because granted permissions cannot be revoked"
    ],
    "correctIndex": 1,
    "explanation": "revoke() removes a granted permission for the rest of the process, after which queries report denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```ts\nconst r = await fetch('https://sub.example.com/x');\nconsole.log(r.status);\n```\nRun with `--allow-net=*.example.com` on a healthy network, what happens for the subdomain?",
    "options": [
      "PermissionDenied, because wildcards are not supported in host scoping",
      "PermissionDenied, because subdomains need a separate exact grant for the apex only",
      "The request is allowed (subject to the server replying), because the wildcard host pattern matches sub.example.com",
      "It is redirected to example.com first"
    ],
    "correctIndex": 2,
    "explanation": "Wildcard host patterns match subdomains, so sub.example.com falls inside *.example.com when the network allows it.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```ts\nawait Deno.writeTextFile('./only-write.txt', 'data');\ntry { console.log(await Deno.readTextFile('./only-write.txt')); } catch (e) { console.log(e.name); }\n```\nRun with `--allow-write=./only-write.txt` only, what prints?",
    "options": [
      "'data' — a successful write implies reads of that path",
      "PermissionDenied from the write itself, before any content lands",
      "An empty string, because the read is silently filtered",
      "PermissionDenied — writing succeeded, but reading the file back needs --allow-read"
    ],
    "correctIndex": 3,
    "explanation": "A completed write does not widen into read access to the same path; each capability is checked on its own.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```ts\nimport { greet } from './greet';\n```\nOnly greet.ts exists on disk and there is no import-map remapping. What happens?",
    "options": [
      "It loads greet.ts by trying known extensions automatically",
      "It loads greet.js if present, else greet.ts",
      "It searches node_modules for a 'greet' package",
      "Module resolution fails because './greet' does not name the file greet.ts in Deno's URL-based resolution"
    ],
    "correctIndex": 3,
    "explanation": "'./greet' names a non-existent URL because greet.ts is the real file and no mapping bridges the two.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```ts\nconst mod = await import('./lazy.ts');\nconsole.log('loaded', typeof mod);\n```\nmain.ts imports nothing else. When is lazy.ts fetched and evaluated?",
    "options": [
      "At the await expression, after the preceding code has run — dynamic import defers loading until executed",
      "During initial module-graph building, before any top-level code runs",
      "Only when `mod` is first used in a property access",
      "Never, unless lazy.ts is also the entry point"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic import loads when that expression executes, which is what makes lazy loading lazy.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```ts\nimport * as m from './m.ts';\nconsole.log('y' in m);\n```\nwhere m.ts is `export const x = 1; const y = 2;`. What prints?",
    "options": [
      "true — all top-level declarations appear on the namespace",
      "false — y was never exported, so it is not a property of the module namespace",
      "true, but its value is undefined",
      "It throws a SyntaxError at import time"
    ],
    "correctIndex": 1,
    "explanation": "Module namespaces expose only exported bindings, so private declarations such as y are absent from m.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```ts\nimport data from './cfg.json' with { type: 'json' };\nconsole.log(data.port);\n```\nwhere cfg.json is `{\"port\": 9000}` and the run has --allow-read. What prints?",
    "options": [
      "'9000' as a string including the quotes",
      "undefined, because JSON imports are not readable at runtime",
      "9000",
      "An error demanding a --allow-json flag"
    ],
    "correctIndex": 2,
    "explanation": "The JSON type attribute enables JSON module loading, and data.port reads the parsed number 9000.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```ts\nconsole.log(import.meta.resolve('./sibling.ts'));\n```\ninside /app/src/main.ts. What kind of value prints?",
    "options": [
      "The text contents of sibling.ts",
      "undefined until the module is imported",
      "A relative './sibling.ts' unchanged",
      "An absolute resolved specifier (a file: URL for /app/src/sibling.ts) — a string, not module contents"
    ],
    "correctIndex": 3,
    "explanation": "import.meta.resolve returns the absolute resolved specifier string without fetching or evaluating the module.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```ts\nimport './side-effect.ts';\nimport { value } from './side-effect.ts';\nconsole.log(value);\n```\nside-effect.ts logs 'evaluated' at top level and exports value = 7. How many times does 'evaluated' print?",
    "options": [
      "Once — both statements resolve to the same module instance",
      "Twice, once per import statement",
      "Zero, because the bare side-effect import is hoisted away",
      "Once per importing file in the graph"
    ],
    "correctIndex": 0,
    "explanation": "Both statements resolve to one URL and therefore one instance, so its top-level log runs exactly once.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```ts\nconst name = './' + 'dyn' + '.ts';\nconst m = await import(name);\nconsole.log(typeof m);\n```\nwith dyn.ts present. What happens?",
    "options": [
      "It throws because dynamic imports need a string literal",
      "It resolves the computed specifier at runtime and loads dyn.ts like any dynamic import",
      "It loads './dyn.ts' only if it was statically imported elsewhere",
      "It treats the expression as a bare specifier"
    ],
    "correctIndex": 1,
    "explanation": "The specifier is computed at runtime and then resolved like any other, loading dyn.ts on that await.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```ts\nimport { inc, get } from './counter.ts';\ninc();\nimport { get as get2 } from './counter.ts';\nconsole.log(get() === get2());\n```\nWhat prints?",
    "options": [
      "false — each import statement gets its own copy of the state",
      "It throws a duplicate export error",
      "true — both imports share the same counter module state",
      "false — the second import is ignored entirely"
    ],
    "correctIndex": 2,
    "explanation": "Repeated imports of one URL share one module instance, so get() and get2() read the same counter closure.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```ts\nconst url = new URL('../shared/util.ts', import.meta.url);\nconsole.log(url.protocol);\n```\nWhat prints?",
    "options": [
      "'./' — the relative prefix is preserved",
      "'deno:' — local modules get a deno: scheme",
      "An empty string because URL needs an http base",
      "'file:' — relative resolution against import.meta.url yields an absolute file URL"
    ],
    "correctIndex": 3,
    "explanation": "URL resolution against import.meta.url produces a file: protocol, as local module URLs are file URLs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```ts\n// a.ts\nimport './b.ts';\nconsole.log('a');\n// b.ts\nimport './a.ts';\nconsole.log('b');\n```\nEntry imports a.ts first. What is the console order?",
    "options": [
      "'b' then 'a' — b evaluates after its (already-loading) dependency on a is skipped, then a finishes",
      "'a' then 'b'",
      "It throws a circular-dependency error before either prints",
      "'a', 'b', 'a', 'b' repeating"
    ],
    "correctIndex": 0,
    "explanation": "Depth-first evaluation runs linked dependencies first; b finishes while a is still loading, then a logs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```json\n{ \"imports\": { \"@std/assert\": \"jsr:@std/assert@1\", \"react\": \"npm:react@18\" } }\n```\nWhat does this deno.json fragment set up?",
    "options": [
      "A specifier-to-target mapping Deno uses for those bare names, without installing anything yet",
      "An installed node_modules tree for assert and react",
      "Two tasks named '@std/assert' and 'react'",
      "Version pins written into deno.lock immediately"
    ],
    "correctIndex": 0,
    "explanation": "The fragment only declares how bare names map; packages are fetched when code actually imports them.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```json\n{ \"compilerOptions\": { \"strict\": true, \"strictt\": true } }\n```\nWhat happens on `deno check`?",
    "options": [
      "It is ignored silently and strict checking proceeds",
      "Deno warns/errors about the unknown 'strictt' key rather than silently enabling a misspelled option",
      "Type checking is disabled because one key is unknown",
      "deno.json is auto-corrected on disk"
    ],
    "correctIndex": 1,
    "explanation": "Unknown compilerOption keys are surfaced precisely so a typo cannot silently disable intended strictness.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```json\n{ \"unstable\": [\"kv\"] }\n```\nand code calls `await Deno.openKv()` under plain `deno run main.ts`. What happens?",
    "options": [
      "It throws, because unstable features always require a CLI flag",
      "It throws a type error because kv needs @types/kv",
      "It works: the config enables the kv unstable feature for this run",
      "It runs but Deno.openKv returns undefined"
    ],
    "correctIndex": 2,
    "explanation": "Listing kv under unstable in config has the same effect as its CLI flag: the feature is enabled for the run.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```json\n{ \"lock\": false }\n```\nat a workspace root, then a member runs `deno cache`. What happens to deno.lock?",
    "options": [
      "A lockfile is created anyway in the member folder",
      "deno cache refuses to run without a lockfile",
      "The root deno.json gains full pinned versions",
      "No lockfile is written/updated at the root; locking is disabled for the workspace"
    ],
    "correctIndex": 3,
    "explanation": "lock:false at the root turns locking off for the workspace, so cache operations write no root lockfile.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```json\n{ \"fmt\": { \"lineWidth\": 100, \"exclude\": [\"gen/**\"] }, \"lint\": { \"exclude\": [\"gen/**\"] } }\n```\n`deno fmt` and `deno lint` run over gen/out.ts containing a style error. What happens?",
    "options": [
      "Both tools skip the generated file because it is excluded in each tool's own config",
      "fmt skips it but lint still reports, since excludes only apply to fmt",
      "Both rewrite/report the file, because excludes need a CLI flag",
      "Both fail with a config error because the globs overlap"
    ],
    "correctIndex": 0,
    "explanation": "Each tool consults its own exclude list, and gen/** is excluded from both, so neither tool touches the file.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```json\n{ \"nodeModulesDir\": \"auto\" }\n```\nWhat changes once a file imports an npm: package and Deno runs?",
    "options": [
      "Deno switches its entire cache into node_modules and deletes ~/.cache/deno",
      "Deno materialises a node_modules directory for dependencies that need real files on disk (auto creation)",
      "package.json is generated with all dependencies listed",
      "npm: imports stop working"
    ],
    "correctIndex": 1,
    "explanation": "auto materialisation creates node_modules entries for packages that need real on-disk files, on demand.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```bash\ndeno fmt ./src\n```\nwhere ./src/a.ts lives under a folder whose deno.json sets fmt lineWidth 100, while the shell's folder deno.json sets 80. Which width applies to a.ts?",
    "options": [
      "80 — the shell's current-directory config always wins",
      "Neither; formatting refuses files outside the cwd config",
      "100 — the nearest config to the file governs it",
      "Both widths are applied in two passes"
    ],
    "correctIndex": 2,
    "explanation": "The config nearest the file wins because Deno resolves configuration per file location, not per shell directory.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"build\": \"deno check .\" } }\n```\n`deno task build` is run from a subfolder that has its own deno.json with no tasks. What happens?",
    "options": [
      "It runs the subfolder's (absent) build task and errors unknown-task",
      "It executes 'deno check .' from a built-in default",
      "It prompts to create tasks in the subfolder config",
      "Deno discovers the parent project's config/tasks (or reports none found in that member), depending on workspace layout — it does not invent tasks from the subfolder's empty config"
    ],
    "correctIndex": 3,
    "explanation": "Discovery walks upward from the subfolder, so parent project configuration is found rather than an empty local one.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```json\n{ \"imports\": { \"#/\": \"./src/\" } }\n```\nand code does `import { x } from '#/util.ts'`. What loads?",
    "options": [
      "./src/util.ts via the prefix mapping in the import map",
      "A package named '#/' from the registry",
      "An error, because imports keys cannot end in '/'",
      "It loads ./util.ts relative to the importer"
    ],
    "correctIndex": 0,
    "explanation": "A trailing-slash key is a prefix mapping, so '#/' is replaced by './src/' yielding ./src/util.ts.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```bash\nrm deno.lock\ndeno run main.ts\n```\nwhere main.ts imports jsr:@std/assert@1. What happens?",
    "options": [
      "The run fails because a lockfile is mandatory",
      "Deno re-resolves within @1, downloads as needed, and writes a fresh deno.lock pinning exact versions",
      "Deno runs an unpinned latest version and writes nothing",
      "npm install is invoked to recreate the lock"
    ],
    "correctIndex": 1,
    "explanation": "Deleting the lockfile triggers fresh resolution inside the @1 range and a newly written deno.lock pinning it.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```ts\nimport { readFileSync } from 'node:fs';\nconsole.log(readFileSync('./a.txt', 'utf8'));\n```\nRun with `deno run --allow-read main.ts`. What happens?",
    "options": [
      "PermissionDenied because node: specifiers bypass permissions entirely in the other direction",
      "It prints the file text — node:fs is Deno's built-in compatibility layer, gated by the same read permission",
      "TypeError: node: modules are types-only in Deno",
      "It tries to download a package named 'fs' from npm"
    ],
    "correctIndex": 1,
    "explanation": "node:fs works because it is Deno's Node layer, and --allow-read is exactly the permission that layer still enforces.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```ts\nconst path = (await import('node:path')).default;\nconsole.log(path.join('a', '..', 'b'));\n```\nOn POSIX, what prints?",
    "options": [
      "'a/../b' un-normalised",
      "'a/b' because '..' is treated as a literal folder",
      "'b' — the segments normalise away a/.. (node:path semantics)",
      "It throws because node:path join rejects '..'"
    ],
    "correctIndex": 2,
    "explanation": "path.join normalises segments, so 'a', '..', 'b' collapses to 'b' under standard Node path semantics.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "```ts\nimport express from 'npm:express@4';\nconsole.log(typeof express);\n```\nWhat prints?",
    "options": [
      "'object' with a default key to unwrap",
      "'undefined' until package.json lists express",
      "It throws asking for npm install first",
      "'function' — Express's CommonJS export is exposed as the default export"
    ],
    "correctIndex": 3,
    "explanation": "Express is a CommonJS function export, exposed to ESM as the default binding.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```json\n{ \"dependencies\": { \"chalk\": \"^5\" } }\n```\nin package.json, and code does `import chalk from 'chalk'` under Deno (no npm install run). What happens?",
    "options": [
      "Deno resolves the bare 'chalk' via its package.json handling — installing/caching it itself (subject to node_modules settings), no separate npm install needed",
      "It fails until you run npm install by hand",
      "It loads a globally installed chalk from the OS",
      "It ignores package.json and errors on the bare specifier always"
    ],
    "correctIndex": 0,
    "explanation": "Deno reads package.json itself and resolves the declared dependency without a separate npm install step.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```ts\nimport _ from 'npm:lodash';\nconsole.log(_.camelCase('hello world'));\n```\nwith lodash shipping no types and no @ts-types annotation. What does `deno check` do?",
    "options": [
      "It fails check with 'module has no types' as a hard error always",
      "It typically treats the import as any/untyped (with the associated strictness caveats) rather than inventing precise types",
      "It downloads lodash types automatically from a registry",
      "It refuses to check any file importing npm: specifiers"
    ],
    "correctIndex": 1,
    "explanation": "Untyped npm code checks as implicitly any-ish rather than failing, because Deno cannot invent precise types for it.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```ts\nimport { join } from 'node:path';\nconsole.log(join('/root', 'child'));\n```\nWhat prints on POSIX?",
    "options": [
      "'root/child' with the leading slash dropped",
      "'child' because absolute roots are discarded",
      "'/root/child'",
      "It throws on absolute segments"
    ],
    "correctIndex": 2,
    "explanation": "join keeps a leading root segment, producing the absolute POSIX path /root/child.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```ts\nconst fs = await import('node:fs/promises');\nconst t = await fs.readFile('./x.txt', 'utf8');\nconsole.log(t);\n```\nRun under `--allow-net` only. What happens?",
    "options": [
      "It reads fine — node:fs/promises bypasses Deno permissions",
      "It reads fine because promises APIs are exempt",
      "TypeError: fs/promises has no readFile in Deno",
      "PermissionDenied — the network grant does not cover file reads, whatever the module scheme"
    ],
    "correctIndex": 3,
    "explanation": "The promises fs API is still a file read underneath, so a net-only grant denies it.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```ts\nimport pkg from 'npm:some-cjs-package';\nconsole.log(Object.keys(pkg).slice(0, 1));\n```\nFor a typical CJS package, what does the imported default binding hold?",
    "options": [
      "The package's module.exports object/function — the thing require() would return",
      "A namespace object whose keys are file names from the tarball",
      "undefined unless __esModule interop flags are set",
      "Only the package's version string"
    ],
    "correctIndex": 0,
    "explanation": "Importing a CJS package binds its module.exports (object or function) as the default export.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof process !== 'undefined' ? typeof process.exit : 'no-process');\n```\nWhat prints under Deno?",
    "options": [
      "'no-process' always; process is never defined in Deno",
      "'function' — Deno provides a Node process compatibility object including exit",
      "'undefined' printed as the literal word because process is null",
      "It throws a ReferenceError instead of printing"
    ],
    "correctIndex": 1,
    "explanation": "Deno supplies a process compatibility object, including exit, for Node-flavoured code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```ts\nimport { createRequire } from 'node:module';\nconst req = createRequire(import.meta.url);\nconsole.log(typeof req);\n```\nWhat prints?",
    "options": [
      "'object' — createRequire returns a module namespace",
      "It throws because require is banned in Deno ESM",
      "'function' — createRequire yields a working require anchored at this module",
      "'undefined' unless the file is .cts"
    ],
    "correctIndex": 2,
    "explanation": "createRequire(import.meta.url) builds a require function anchored to this module, hence typeof function.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```ts\nDeno.serve({ port: 8000 }, () => Response.json({ ok: true }));\n```\nA client GETs localhost:8000. What Content-Type does it see?",
    "options": [
      "text/plain, because all Responses default to text",
      "application/octet-stream until a router sets JSON",
      "application/json, set by Response.json",
      "No content type header at all"
    ],
    "correctIndex": 2,
    "explanation": "Response.json sets application/json itself, so clients need no router or extra header code to see it.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```ts\nDeno.serve((req) => new Response(req.method === 'POST' ? 'posted' : 'nope', { status: req.method === 'POST' ? 201 : 405 }));\n```\nA GET arrives. What is returned?",
    "options": [
      "Status 200 with body 'nope'",
      "Status 201 because POST is the success path in the code",
      "An automatic 404 from Deno.serve because no route matched",
      "Status 405 with body 'nope' — the handler branches on req.method"
    ],
    "correctIndex": 3,
    "explanation": "The ternary picks the 405 branch for GET, and Deno.serve sends exactly what the handler returns.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```ts\nDeno.serve(async (req) => {\n  const body = await req.json();\n  return new Response('got ' + body.n);\n});\n```\nA POST with JSON `{\"n\": 7}` and --allow-net arrives. What does the client receive?",
    "options": [
      "'got 7' — req.json() parses the request body",
      "'got undefined' because bodies must be read with Deno.readTextFile",
      "A 415 because Deno.serve cannot read JSON bodies",
      "It hangs because the handler must return a stream"
    ],
    "correctIndex": 0,
    "explanation": "req.json() consumes and parses the body, giving the handler n=7 to echo back.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```ts\nconst server = Deno.serve({ port: 0 }, () => new Response('ok'));\nconsole.log(server.addr.port > 0);\n```\nWhat prints?",
    "options": [
      "false — port 0 stays 0 in server.addr",
      "true — port 0 asks the OS for a free port, and server.addr reports the actual bound port",
      "It throws because port 0 is invalid for Deno.serve",
      "'0' as a string from the options echo"
    ],
    "correctIndex": 1,
    "explanation": "Port 0 delegates choice to the OS, and server.addr then reveals the concrete free port that was bound.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```ts\nDeno.serve(() => { throw new Error('boom'); });\n```\nA request arrives. What does the client receive?",
    "options": [
      "The process exits with 'boom'",
      "An empty 200 response with no body",
      "A 500 Internal Server Error — the framework catches the throw instead of crashing the process",
      "The literal text 'boom' with status 200"
    ],
    "correctIndex": 2,
    "explanation": "Handler throws are converted by the framework into a 500 response rather than a process crash.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```ts\nDeno.serve((req, info) => new Response(info.remoteAddr.hostname));\n```\nA request from 127.0.0.1 arrives. What is the body?",
    "options": [
      "'localhost:8000' — the server's own listen address",
      "The Host header value sent by the client",
      "'undefined' because connection info is server-only",
      "'127.0.0.1' — remoteAddr identifies the client connection"
    ],
    "correctIndex": 3,
    "explanation": "remoteAddr in the second handler argument describes the client connection, here loopback 127.0.0.1.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```ts\nconst r = new Response('x', { status: 204 });\nconsole.log('ok');\n```\nWhat prints?",
    "options": [
      "It throws when constructing the Response — a 204 must not carry a body",
      "'ok' — Deno silently discards the body",
      "'ok' but r.status quietly becomes 200",
      "It throws only when the response is actually sent, not at construction"
    ],
    "correctIndex": 0,
    "explanation": "Constructing a bodied 204 violates the invariant, so the Response constructor throws immediately.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```ts\nDeno.serve({ port: 9000, onListen({ port }) { console.log('port', port); } }, () => new Response('ok'));\n```\nAt startup (with --allow-net) what prints?",
    "options": [
      "'port 0' because onListen fires before binding",
      "'port 9000' via onListen once bound",
      "Nothing — onListen only fires on error",
      "The full request URL of the first hit"
    ],
    "correctIndex": 1,
    "explanation": "onListen fires after a successful bind, reporting the configured port 9000 to the log.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```ts\nconst h = new Headers();\nh.append('set-cookie', 'a=1');\nh.append('set-cookie', 'b=2');\nconsole.log(h.getSetCookie().join(','));\n```\nWhat prints?",
    "options": [
      "'b=2' — append replaces the previous cookie",
      "It throws because set-cookie cannot be appended",
      "'a=1,b=2' — both cookies are preserved as separate Set-Cookie values",
      "'a=1; b=2' merged into a single cookie string"
    ],
    "correctIndex": 2,
    "explanation": "append() accumulates multiple Set-Cookie values and getSetCookie() returns both of them.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```ts\nDeno.serve(async (req) => {\n  const path = new URL(req.url).pathname;\n  return new Response(path === '/ping' ? 'pong' : 'other');\n});\n```\nA GET to /ping arrives. What is the body?",
    "options": [
      "'other' because Deno.serve has no concept of paths",
      "A 404 because /ping was never registered as a route",
      "'ping' echoed from the RequestURI automatically",
      "'pong' — the handler routes by parsing the request URL itself"
    ],
    "correctIndex": 3,
    "explanation": "The handler parses pathname itself and answers 'pong' only for the /ping branch it matches.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('https://example.com/missing');\nconsole.log(res.ok, res.status);\n```\nOn a healthy network where example.com returns 404 for /missing, what prints?",
    "options": [
      "It throws instead of printing",
      "true 200 because fetch normalises errors",
      "true 404 because ok means 'request completed'",
      "false 404 — fetch resolves; ok/status describe the HTTP result"
    ],
    "correctIndex": 3,
    "explanation": "404 is a resolved response: ok is false and status carries the real HTTP result.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```ts\nconst u = new URL('https://x.dev/search?q=deno');\nu.searchParams.set('page', '2');\nconsole.log(u.href);\n```\nWhat prints?",
    "options": [
      "'https://x.dev/search?q=deno&page=2'",
      "'https://x.dev/search?page=2' — set replaces the whole query",
      "'https://x.dev/search?q=deno' unchanged until fetched",
      "It throws because searchParams is read-only"
    ],
    "correctIndex": 0,
    "explanation": "set() mutates the existing query in place, appending page=2 alongside the untouched q parameter.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```ts\nconst body = new FormData();\nbody.append('name', 'deno');\nconst r = await fetch(url, { method: 'POST', body });\nconsole.log(r.headers.get('content-type'));\n```\nWhat kind of content type does the request use (as seen by the server)?",
    "options": [
      "application/json because FormData serialises to JSON",
      "multipart/form-data with a generated boundary parameter",
      "application/x-www-form-urlencoded always",
      "text/plain because no content type is set for FormData"
    ],
    "correctIndex": 1,
    "explanation": "FormData bodies are sent as multipart/form-data, with fetch inventing the boundary parameter for you.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```ts\nconst ac = new AbortController();\nac.abort();\ntry { await fetch('https://example.com', { signal: ac.signal }); } catch (e) { console.log(e.name); }\n```\nWhat prints?",
    "options": [
      "'ok' because abort only affects later requests",
      "TypeError about the signal type",
      "AbortError — an already-aborted signal rejects immediately",
      "Nothing; the fetch hangs until timeout"
    ],
    "correctIndex": 2,
    "explanation": "An already-aborted signal makes fetch reject immediately with AbortError before sending.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```ts\nconst r = await fetch('https://example.com/redirect', { redirect: 'manual' });\nconsole.log(r.status);\n```\nwhere the endpoint replies 301. What prints?",
    "options": [
      "200 after following to the target",
      "It throws a redirect error",
      "302 because manual downgrades 301 to 302",
      "301 — manual mode surfaces the redirect response itself"
    ],
    "correctIndex": 3,
    "explanation": "Manual mode surfaces the redirect itself, whose status here is the endpoint's 301.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```ts\nawait fetch('https://api.example.com/x', { method: 'POST', body: JSON.stringify({ a: 1 }) });\n```\nwith no explicit content-type header. What content type does the server receive for a string body?",
    "options": [
      "text/plain;charset=UTF-8 (the default for string bodies), not application/json",
      "application/json inferred from the payload looking like JSON",
      "No content type header is sent for string bodies",
      "application/octet-stream for all fetch bodies"
    ],
    "correctIndex": 0,
    "explanation": "String bodies default to text/plain;charset=UTF-8; fetch never guesses JSON from the payload's shape.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```ts\nconst q = new URLSearchParams({ q: 'a b&c' });\nconsole.log(q.toString());\n```\nWhat prints?",
    "options": [
      "'q=a b&c' verbatim, unencoded",
      "'q=a+b%26c' — spaces and ampersands are form-encoded",
      "It throws because & is illegal in values",
      "'q=a%20b%26c' with %20 for spaces in this API"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams form-encodes values, turning space into + and & into %26 in its serialisation.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "```ts\nconsole.log(new URL('https://EXAMPLE.com:443/Path').hostname);\n```\nWhat prints?",
    "options": [
      "'EXAMPLE.com' preserving case",
      "'example.com:443' including the default port",
      "'example.com' — hostnames normalise to lowercase",
      "It throws because uppercase hosts are invalid"
    ],
    "correctIndex": 2,
    "explanation": "URL parsing normalises hostnames to lowercase, regardless of the case typed in the literal.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```ts\nconst u = new URL('./sibling.ts', 'https://example.com/app/main.ts');\nconsole.log(u.href);\n```\nWhat prints?",
    "options": [
      "'https://example.com/sibling.ts' resolving from the root",
      "'./sibling.ts' unchanged because the protocol differs",
      "It throws without a server base",
      "'https://example.com/app/sibling.ts'"
    ],
    "correctIndex": 3,
    "explanation": "Relative resolution replaces the last path segment of the base, yielding /app/sibling.ts.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('https://missing.example.invalid');\nconsole.log('after');\n```\nwith --allow-net but no DNS entry for the host. What happens?",
    "options": [
      "The await rejects (network/DNS failure) and 'after' does not print on that path",
      "It resolves with status 404 and prints 'after'",
      "It resolves with an empty body and status 0",
      "It retries forever until DNS appears"
    ],
    "correctIndex": 0,
    "explanation": "DNS failure is a network-level rejection, so execution never reaches the following log line.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```ts\nconst text = await Deno.readTextFile('./hello.txt');\nconsole.log(text);\n```\nhello.txt contains `hi` (run with --allow-read). What prints?",
    "options": [
      "hi",
      "'hi' including literal quotes",
      "It prints the file's byte length instead of its contents",
      "It throws because readTextFile adds a trailing newline"
    ],
    "correctIndex": 0,
    "explanation": "readTextFile returns the file's decoded text verbatim, here the two characters hi.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```ts\nawait Deno.writeTextFile('./out.txt', 'hello');\nconsole.log('wrote');\n```\nRun with only --allow-read. What happens?",
    "options": [
      "'wrote' prints, then the file is secretly discarded",
      "PermissionDenied on the write and 'wrote' never prints — write needs --allow-write",
      "It prompts and creates out.txt with empty content",
      "It writes to stdout instead of disk"
    ],
    "correctIndex": 1,
    "explanation": "The write is denied before any bytes land because only read access was granted to this process.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "```ts\nawait Deno.remove('./tmp.txt');\nconsole.log('removed');\n```\nwhere tmp.txt does not exist and no force/recursive option is given. What happens?",
    "options": [
      "'removed' prints and a placeholder is deleted silently",
      "It creates then deletes tmp.txt so the call succeeds",
      "It throws NotFound — removing a missing path without force is an error",
      "PermissionDenied because remove is a write and only read was granted by default"
    ],
    "correctIndex": 2,
    "explanation": "Removing an absent path without force is a NotFound error by design, not a silent success.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```ts\nawait Deno.mkdir('./a/b/c', { recursive: true });\nawait Deno.mkdir('./a/b/c', { recursive: true });\nconsole.log('made');\n```\nunder --allow-write. What prints?",
    "options": [
      "It throws AlreadyExists on the second call",
      "It throws on the first call because parents are missing",
      "It deletes ./a/b/c between the two calls",
      "'made' — recursive mkdir tolerates the already-existing directory on the second call"
    ],
    "correctIndex": 3,
    "explanation": "Recursive mkdir is idempotent for existing directories, so the second identical call also succeeds.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```ts\nawait Deno.symlink('./real.txt', './link.txt');\nconsole.log(await Deno.readLink('./link.txt'));\n```\nwith both files permitted. What prints?",
    "options": [
      "'./real.txt' — readLink returns the stored target",
      "'real.txt' contents, i.e. the target file's text",
      "An absolute canonical path with the project prefix",
      "It throws because symlinks are read-only objects"
    ],
    "correctIndex": 0,
    "explanation": "readLink echoes the stored symlink target string './real.txt' rather than file contents or a canonical path.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```ts\nconst fd = await Deno.open('./out.bin', { create: true, write: true });\nawait fd.write(new TextEncoder().encode('ABC'));\nconsole.log((await fd.stat()).size);\n```\nWhat prints?",
    "options": [
      "0 — stat is cached from before the write",
      "3 — stat on the open file reports the three bytes written",
      "1 — stat counts bytes incorrectly by one",
      "It throws because fd.stat needs a fresh open"
    ],
    "correctIndex": 1,
    "explanation": "fd.stat() reflects the three bytes just written through that same open handle.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```ts\ntry { await Deno.readTextFile('./missing.txt'); } catch (e) { console.log(e.name); }\n```\nwith --allow-read. What prints?",
    "options": [
      "PermissionDenied because missing files are treated as forbidden",
      "IsADirectory because missing paths resolve to the cwd",
      "NotFound",
      "TypeError from readTextFile's argument checking"
    ],
    "correctIndex": 2,
    "explanation": "A missing file under a read grant fails with NotFound, distinct from a permission denial.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```ts\nconsole.log((await Deno.stat('./some-dir')).isDirectory);\n```\nfor an existing directory. What prints?",
    "options": [
      "false — stat never reports directories, only files",
      "undefined — isDirectory is a getter that must be called as a method",
      "It throws because stat only works on files",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "stat reports isDirectory true for a directory path, as the entry kind is part of the metadata.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```ts\nconst dir = await Deno.makeTempFile({ suffix: '.log' });\nconsole.log(dir.endsWith('.log'));\n```\nWhat prints?",
    "options": [
      "true — the generated temp path keeps the requested suffix",
      "false — suffix is ignored for temp files",
      "It throws because makeTempFile has no suffix option",
      "The path is exactly '.log' in the cwd"
    ],
    "correctIndex": 0,
    "explanation": "makeTempFile honours the requested suffix while generating the unique stem of the path.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```ts\nawait Deno.chmod('./script.sh', 0o755);\nconsole.log('chmod ok');\n```\nRun with --allow-read only. What happens?",
    "options": [
      "'chmod ok' prints and the mode changes because read implies metadata control",
      "PermissionDenied — chmod is gated by --allow-write, not read",
      "It succeeds but only in memory; the mode reverts on exit",
      "TypeError because 0o755 is not a valid mode number"
    ],
    "correctIndex": 1,
    "explanation": "Mode changes are writes, so a read-only grant denies chmod with PermissionDenied.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```ts\nsetTimeout(() => console.log('later'), 0);\nconsole.log('now');\n```\nWhat is the print order?",
    "options": [
      "'later' then 'now' because 0ms timers fire immediately",
      "'now' then 'later' — the timer callback runs on a later turn",
      "Only 'now' — zero-delay timers are dropped",
      "Only 'later' — sync code is deferred behind timers"
    ],
    "correctIndex": 1,
    "explanation": "Synchronous code runs first; the zero-delay timer callback is deferred to a later turn.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```ts\nconsole.log(new TextEncoder().encode('A')[0]);\n```\nWhat prints?",
    "options": [
      "'A' — encode returns the original string",
      "0 — encode returns an empty array for single chars",
      "65 — the UTF-8 byte for 'A'",
      "It throws because numbers cannot be indexed"
    ],
    "correctIndex": 2,
    "explanation": "Encoding 'A' yields its single UTF-8 byte value, 65, at index zero.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```ts\nqueueMicrotask(() => console.log('micro'));\nPromise.resolve().then(() => console.log('promise'));\nconsole.log('sync');\nsetTimeout(() => console.log('timer'), 0);\n```\nWhat is the print order?",
    "options": [
      "micro, promise, sync, timer",
      "sync, timer, micro, promise",
      "timer, sync, promise, micro",
      "sync, micro, promise, timer"
    ],
    "correctIndex": 3,
    "explanation": "Sync logs first, then microtasks in registration order, and only then the timer callback.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "```ts\nconst id = setInterval(() => console.log('tick'), 1000);\nclearInterval(id);\nconsole.log('done');\n```\nWhat prints?",
    "options": [
      "Only 'done' — the interval was cleared before any tick could fire",
      "'tick' once, then 'done'",
      "It hangs forever because a cleared interval still runs once",
      "It throws because clearInterval needs the callback, not the id"
    ],
    "correctIndex": 0,
    "explanation": "Clearing before any firing means the interval never runs, leaving only the final log.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```ts\nconst o = { when: new Date(0), missing: undefined };\nconst c = structuredClone(o);\nconsole.log(c.when instanceof Date, 'missing' in c);\n```\nWhat prints?",
    "options": [
      "false false — it falls back to JSON semantics",
      "true true — structuredClone preserves Date instances and undefined properties",
      "true false — Dates survive but undefined keys are dropped like JSON",
      "It throws because Date is not cloneable"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone keeps Date instances and even undefined-valued keys that JSON would drop.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```ts\nconst t = new EventTarget();\nlet n = 0;\nt.addEventListener('ping', () => n++, { once: true });\nt.dispatchEvent(new Event('ping'));\nt.dispatchEvent(new Event('ping'));\nconsole.log(n);\n```\nWhat prints?",
    "options": [
      "2 — once only deduplicates registration",
      "0 — dispatchEvent is async and both happen later",
      "1 — the once listener removed itself after the first dispatch",
      "It throws on the second dispatch"
    ],
    "correctIndex": 2,
    "explanation": "After the first dispatch the once listener is gone, so the counter stays at one.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "```ts\nconsole.log(new CustomEvent('ready', { detail: { n: 7 } }).detail.n);\n```\nWhat prints?",
    "options": [
      "undefined — detail is only settable via the constructor's second dispatch",
      "'ready' — detail holds the type instead",
      "It throws because CustomEvent needs a target",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "The constructor stores detail on the event, and reading .detail.n gives back 7.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```ts\nconst m = new Map();\nm.set('x', { nested: true });\nconst copy = structuredClone(m);\ncopy.get('x').nested = false;\nconsole.log(m.get('x').nested);\n```\nWhat prints?",
    "options": [
      "true — the clone is deep, so mutating it does not touch the original",
      "false — structuredClone shares nested objects like a shallow copy",
      "undefined — Map values are not cloned at all",
      "It throws because Map is not structured-cloneable"
    ],
    "correctIndex": 0,
    "explanation": "Deep cloning means mutating the cloned nested object cannot reach the original Map's value.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```ts\nconst c = new AbortController();\nconsole.log(c.signal.aborted);\nc.abort();\nconsole.log(c.signal.aborted);\n```\nWhat prints?",
    "options": [
      "true then true because signals start aborted",
      "false then true",
      "undefined then false",
      "It throws on abort() without listeners"
    ],
    "correctIndex": 1,
    "explanation": "signal.aborted flips from false to true exactly when abort() is called.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```ts\nconst t0 = performance.now();\nawait new Promise((r) => setTimeout(r, 5));\nconsole.log(performance.now() - t0 >= 5);\n```\nWhat prints (approximately, with timer slack)?",
    "options": [
      "false — performance.now only changes when manually advanced",
      "undefined — now() differences are not numbers",
      "true — at least roughly 5ms elapsed on the monotonic clock",
      "It throws because performance is browser-only"
    ],
    "correctIndex": 2,
    "explanation": "Five-plus milliseconds pass on the monotonic clock while waiting out the timer.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```ts\nDeno.test('adds', () => { assertEquals(1 + 1, 2); });\n```\nWhat does the runner report for this test?",
    "options": [
      "It fails because assertEquals needs an async context",
      "It is ignored because the name has no _test suffix",
      "It passes (assertEquals holds) rather than silently skipping the file",
      "It passes only if the file also exports the test"
    ],
    "correctIndex": 2,
    "explanation": "1+1 equals 2, so the assertion holds and the test reports a pass.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```ts\nassertEquals([1, 2], [2, 1]);\n```\nfrom @std/assert. What happens inside a test?",
    "options": [
      "It passes because arrays compare by reference length only",
      "It sorts both arrays before comparing by default",
      "It logs a warning but the test still passes",
      "The assertion throws/fails the test: deep equality does not hold for differently-ordered arrays"
    ],
    "correctIndex": 3,
    "explanation": "Order-sensitive deep equality fails for [1,2] versus [2,1], failing the test.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```ts\nDeno.test({ name: 'slow', ignore: true }, () => { throw new Error('no'); });\n```\nWhat happens to that test?",
    "options": [
      "It is skipped/ignored and reported as ignored, not failed",
      "It runs and fails the whole suite",
      "It runs but its error is downgraded to a warning",
      "The ignore flag only applies with --filter"
    ],
    "correctIndex": 0,
    "explanation": "ignore:true registers the test as skipped, so its throwing body never runs or fails.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "```ts\n// sum.ts (no _test suffix)\nDeno.test('adds', () => {});\n```\nPlain `deno test` (no explicit file argument) does what with sum.ts?",
    "options": [
      "It runs it because any file containing Deno.test is discovered",
      "It does not discover/run it by default because the filename is not a test pattern",
      "It errors telling you to rename the file",
      "It runs it but reports zero tests as an error"
    ],
    "correctIndex": 1,
    "explanation": "Plain deno test only discovers conventional test filenames, so sum.ts is not picked up.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "```ts\nDeno.test({ name: 'leaky', sanitizeOps: false }, async () => {\n  setInterval(() => {}, 1000);\n});\n```\nWith a leaked interval but sanitizeOps disabled, what happens?",
    "options": [
      "It always fails regardless of sanitizeOps because timers are resources",
      "The interval is auto-cleared by the runner before reporting",
      "The test can pass while the leaked op is tolerated for this test (the resource/timer may still be caught by other checks or keep the process busy)",
      "sanitizeOps: false converts the interval into a test step"
    ],
    "correctIndex": 2,
    "explanation": "Disabling sanitizeOps for that test tolerates its leaked interval instead of failing on it.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```ts\nDeno.test('async ok', async () => {\n  await new Promise((r) => setTimeout(r, 1));\n  assertEquals(2, 2);\n});\n```\nWhat does the runner report?",
    "options": [
      "Fails because async tests require a done callback",
      "Passes instantly before the timeout part runs, ignoring later assertions",
      "Skipped because Deno.test is synchronous-only",
      "Passes after awaiting the async function"
    ],
    "correctIndex": 3,
    "explanation": "The runner awaits the async function, so the later assertion is included before reporting pass.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```bash\ndeno test --filter adds\n```\nwith tests named 'adds numbers' and 'subtracts'. What runs?",
    "options": [
      "Only 'adds numbers' (substring/pattern match on the name)",
      "Both tests, because filter applies to files not names",
      "Neither, because --filter needs a regex with anchors",
      "All tests, with non-matching ones merely hidden in output"
    ],
    "correctIndex": 0,
    "explanation": "Name matching selects 'adds numbers' only, leaving 'subtracts' unrun under this filter.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```ts\nDeno.bench('parse', () => { JSON.parse('{\"a\":1}'); });\n```\nrun via `deno bench`. What does it report?",
    "options": [
      "A test failure because bench functions contain no assertions",
      "Timing/throughput measurements for the benchmark function, not a pass/fail verdict",
      "A coverage percentage for the parse function",
      "Nothing unless --allow-all is passed"
    ],
    "correctIndex": 1,
    "explanation": "Deno.bench reports timing measurements for the measured function, not assertions at all.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```ts\nDeno.test('steps', async (t) => {\n  await t.step('inner', () => { assertEquals(1, 2); });\n});\n```\nWhat does the runner report?",
    "options": [
      "The parent passes because step failures are isolated warnings",
      "It throws at registration time before running anything",
      "The inner step fails (and thus the parent test fails), with the step named in the report",
      "Nothing; steps only report under deno bench"
    ],
    "correctIndex": 2,
    "explanation": "A failed assert inside a step fails that step and therefore its parent test in the report.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```bash\ndeno test --coverage ./cov\n```\nfollowed by nothing else. What is ./cov used for next?",
    "options": [
      "It is a finished HTML report ready to open",
      "It is the test file that will be executed next run",
      "It fails because coverage output must be a file, not a directory",
      "It holds collected coverage data that `deno coverage ./cov` turns into a report (text/lcov/cobertura)"
    ],
    "correctIndex": 3,
    "explanation": "Raw coverage data lands in ./cov, ready for deno coverage to format into a report.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```bash\ndeno fmt --check file.ts\n```\non an unformatted file. What is the exit behaviour?",
    "options": [
      "Zero exit because --check silently formats it",
      "It formats the file and exits zero",
      "It deletes the file because it is unformatted",
      "Non-zero exit reporting the file would be reformatted, without modifying it"
    ],
    "correctIndex": 3,
    "explanation": "--check compares without writing and exits non-zero when a file would be reformatted.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```ts\nfunction f() {\n  const unused = 1;\n  return 2;\n}\n```\n`deno lint` with the recommended no-unused-vars rule. What happens?",
    "options": [
      "It reports the unused variable diagnostic (without rewriting the file by itself)",
      "It deletes the unused variable automatically",
      "It reports nothing because unused vars are a type error, not lint",
      "It throws until --fix is passed"
    ],
    "correctIndex": 0,
    "explanation": "An unused local variable is exactly what the recommended unused-vars rule diagnoses, without rewriting code.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "```bash\ndeno lint file.ts\n```\non a badly spaced file with no fix flags. Afterwards the file on disk is…",
    "options": [
      "Reformatted to canonical style as a side effect",
      "Unchanged — lint reports diagnostics and does not reformat by itself",
      "Deleted because it failed lint",
      "Partially fixed only for spacing rules"
    ],
    "correctIndex": 1,
    "explanation": "Plain lint never modifies files; reformatting is deno fmt's job, not a lint side effect.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```json\n{ \"fmt\": { \"lineWidth\": 100 } }\n```\nthen `deno fmt` runs over a long line. What happens?",
    "options": [
      "The setting is ignored because fmt width is fixed at 80",
      "deno fmt errors because lineWidth must be set per file",
      "Lines are wrapped according to the configured 100-column width, overriding the default 80",
      "The file is split into multiple files at 100 columns"
    ],
    "correctIndex": 2,
    "explanation": "The configured lineWidth of 100 governs wrapping instead of fmt's usual default width.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```bash\ndeno lint --fix bad.ts\n```\nwhere a fixable rule matches. Afterwards bad.ts is what?",
    "options": [
      "Unchanged, with fixes only listed in the output",
      "Formatted and type-checked as well",
      "Renamed to bad.ts.fixed",
      "Modified in place with the rule's automatic fix applied"
    ],
    "correctIndex": 3,
    "explanation": "Fixable diagnostics are applied in place by --fix, changing bad.ts on disk.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "```json\n{ \"lint\": { \"exclude\": [\"gen/**\"] } }\n```\nand `deno lint` runs on gen/out.ts containing a lint error. What happens to that error?",
    "options": [
      "It is not reported — the file is excluded from linting",
      "It is reported with higher severity because it is generated",
      "deno lint fails with a config error about the glob",
      "Only the first error in the file is reported"
    ],
    "correctIndex": 0,
    "explanation": "Excluded generated files produce no lint diagnostics at all, including their would-be errors.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```bash\ndeno fmt --check\n```\non a perfectly formatted project. What is the exit code?",
    "options": [
      "1, because --check always reports something",
      "0, with no files reported as unformatted",
      "2, reserved for formatting success in Deno",
      "It rewrites every file and exits 0"
    ],
    "correctIndex": 1,
    "explanation": "A clean tree passes --check with exit code 0 and no reported files.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "A markdown file contains a fenced ts block whose code is `const  x=1;` with irregular spacing. `deno fmt` on this markdown file does what to that fenced TS block?",
    "options": [
      "It leaves markdown untouched and only formats .ts files",
      "It removes the fence and emits raw TS",
      "It formats the TS code block (canonical spacing) inside the markdown fence",
      "It errors because markdown cannot contain code blocks"
    ],
    "correctIndex": 2,
    "explanation": "fmt formats recognised code blocks inside markdown, normalising the TS snippet's spacing.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```ts\nconst x = 1;   \n```\nwith trailing spaces, then `deno fmt` runs. What happens to the trailing spaces?",
    "options": [
      "Trailing spaces are preserved because fmt only touches indentation",
      "The file gains a trailing comment explaining the removal",
      "It throws because trailing whitespace is a syntax error",
      "They are removed by formatting; semantics are unchanged"
    ],
    "correctIndex": 3,
    "explanation": "Formatting strips trailing whitespace as part of canonical layout, without changing semantics.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```bash\ndeno fmt --line-width 40 file.ts\n```\nwhere deno.json sets lineWidth 100. Which width governs this run?",
    "options": [
      "40 — the CLI flag overrides config for this invocation",
      "100 — config always wins over the CLI",
      "Both settings are averaged to 70",
      "It errors because the two settings conflict"
    ],
    "correctIndex": 0,
    "explanation": "An explicit --line-width flag beats deno.json's 100 for this single run.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"test\": \"deno test --allow-read\" } }\n```\n`deno task test` does what?",
    "options": [
      "Runs the shell command `deno test --allow-read` through the task runner",
      "Type-checks the project without running tests",
      "Creates a test file scaffold",
      "Runs tests with --allow-all regardless of the command text"
    ],
    "correctIndex": 0,
    "explanation": "The task runner executes the configured shell command verbatim, flags included.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"check\": \"deno lint && deno fmt --check\" } }\n```\nLint fails. What happens to the fmt part of `deno task check`?",
    "options": [
      "fmt --check still runs and mitigates the failure",
      "Because of && shell semantics, fmt --check is not run after lint fails (the task fails at lint)",
      "Both commands run in parallel and either result fails the task identically",
      "deno task retries lint until fmt passes"
    ],
    "correctIndex": 1,
    "explanation": "Shell && short-circuits: a failing lint exits non-zero, so fmt --check never runs.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```bash\ndeno task\n```\nin a project with tasks dev/build/test. What prints?",
    "options": [
      "It runs the dev task by default",
      "It runs all three tasks in order",
      "A list of the available task names (and their commands) rather than running one",
      "An error demanding a task argument"
    ],
    "correctIndex": 2,
    "explanation": "No task name means list mode, printing the project's available tasks for selection.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"greet\": \"deno run greet.ts\" } }\n```\nrun as `deno task greet -- world`, greet.ts logs Deno.args[0]. What prints?",
    "options": [
      "'--' literally, with 'world' dropped",
      "Nothing, because task args are consumed by deno task itself",
      "'greet' — the task name becomes the first argument",
      "'world' — extra args after -- are appended to the command and reach the program"
    ],
    "correctIndex": 3,
    "explanation": "Args after -- are forwarded onto the command, so greet.ts sees world as Deno.args[0].",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }, \"clean\": \"echo clean\" } }\n```\n`deno task build` output order is what?",
    "options": [
      "'clean' from the dependency runs before the build command's own output",
      "The check output first, then 'clean' as cleanup",
      "Both commands race; order is nondeterministic by design",
      "Only 'clean' runs; dependencies replace the main command"
    ],
    "correctIndex": 0,
    "explanation": "Declared dependencies complete before the main command, so clean's echo comes first.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```bash\ndeno task\n```\nin a folder whose nearest deno.json has no tasks field. What happens?",
    "options": [
      "It invents a default test task",
      "It reports that no tasks are defined (for that config) instead of running anything",
      "It runs deno run on the entry file automatically",
      "It exits 0 having run every script in package.json"
    ],
    "correctIndex": 1,
    "explanation": "An empty task set is reported as such rather than inventing a runnable default.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"dev\": \"deno run --watch --allow-net main.ts\" } }\n```\nStarting it watches files and restarts on change because…",
    "options": [
      "deno task watches by default for every task",
      "The task name 'dev' triggers watch mode specially",
      "--watch is part of the task's command and restarts the program on relevant file changes",
      "deno.json tasks always run under a file watcher"
    ],
    "correctIndex": 2,
    "explanation": "Watching comes from the task's own --watch flag restarting the server on file changes.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"start\": \"deno run main.ts\" } }\n```\nin package.json only, then `deno task start`. What happens?",
    "options": [
      "It errors unknown task because deno.json is required",
      "It runs npm start instead of the script text",
      "It prompts to migrate the script into deno.json first",
      "The package.json script is surfaced as a task and runs `deno run main.ts`"
    ],
    "correctIndex": 3,
    "explanation": "Deno task reads package.json scripts as tasks, running the script text directly.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"two\": \"deno eval \\\"console.log(1)\\\" && deno eval \\\"console.log(2)\\\"\" } }\n```\n`deno task two` prints in which order?",
    "options": [
      "1 then 2 — && runs the second command only after the first succeeds, sequentially",
      "2 then 1 because the shell evaluates right-to-left",
      "Both at once, interleaved nondeterministically by the runner",
      "Only 2, because later commands override earlier ones"
    ],
    "correctIndex": 0,
    "explanation": "Sequential shell commands joined by && run and print in written order, 1 before 2.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.cwd());\n```\ninvoked via a task while the shell stands in project/sub. What does the task's program see as cwd?",
    "options": [
      "Always the folder containing deno.json",
      "project/sub — the invocation directory, inherited by the task command",
      "Always the user's home directory",
      "The workspace root even for member tasks"
    ],
    "correctIndex": 1,
    "explanation": "The spawned task process inherits the shell's current directory, here project/sub.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```ts\n// main\nworker.postMessage(41);\n// worker\nself.onmessage = (e) => self.postMessage(e.data + 1);\n```\nMain's onmessage receives what?",
    "options": [
      "41 echoed back unchanged",
      "42 — the worker replied with the incremented value",
      "undefined because numbers cannot be posted",
      "It throws because postMessage needs objects"
    ],
    "correctIndex": 1,
    "explanation": "The worker adds one to the cloned number it received and posts 42 back to main.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```ts\nconst w = new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' });\n```\nrun under plain `deno run main.ts` (no flags). What happens on instantiation?",
    "options": [
      "It throws immediately because workers always need --allow-all",
      "It inherits every flag including --allow-all automatically in all cases",
      "The worker starts with default/inherited restrictions and its attempt at privileged ops depends on its permission options; creating it is not itself a --allow-all grant",
      "It runs w.ts on the main thread synchronously"
    ],
    "correctIndex": 2,
    "explanation": "Instantiation itself is ordinary; privilege inside follows the worker's configured permissions option.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "```ts\n// worker\nself.onmessage = (e) => { e.data.n = 99; };\n```\nMain sends { n: 1 } via postMessage. Afterwards main's original object is what?",
    "options": [
      "{ n: 99 } — objects are shared by reference across threads",
      "Frozen/sealed by the post",
      "Emptied because sending transfers ownership",
      "Still { n: 1 } — the message was structured-cloned, so worker mutation cannot reach main's copy"
    ],
    "correctIndex": 3,
    "explanation": "Messages are cloned across the thread boundary, so the worker's mutation cannot touch main's object.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```ts\nw.terminate();\nconsole.log('after');\n```\nwhile the worker is mid-computation in a tight loop. What happens?",
    "options": [
      "The worker is stopped abruptly and 'after' prints on the main thread; the worker gets no chance to clean up",
      "The worker finishes its loop, replies, then stops",
      "It throws because busy workers cannot be terminated",
      "Main blocks until the worker next yields"
    ],
    "correctIndex": 0,
    "explanation": "terminate() stops the busy worker immediately, and main's next line runs regardless.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```ts\n// worker after some awaited delay\nself.onmessage = () => {};\n```\nMain posts a message before that registration executes. What can happen?",
    "options": [
      "Deno queues it forever until a handler appears, guaranteed",
      "The message can be missed/dropped because no listener was registered yet — register handlers before signalling readiness",
      "Main's postMessage throws synchronously in that case",
      "The worker replays all messages once registered"
    ],
    "correctIndex": 1,
    "explanation": "Registering onmessage late races incoming messages, which can be lost before any listener exists.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```ts\nconst ch = new BroadcastChannel('room');\nch.postMessage('hi');\n```\nin a worker, main thread also listening on 'room'. What does main receive?",
    "options": [
      "Nothing — channels only work between two workers",
      "Its own message echoed back by the worker that sent it",
      "'hi' — BroadcastChannel delivers to other contexts subscribed to the same channel name",
      "It throws because BroadcastChannel is browser-only"
    ],
    "correctIndex": 2,
    "explanation": "BroadcastChannel delivers 'hi' to main because both contexts subscribed to 'room'.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```ts\nconst s = new SharedArrayBuffer(4);\nnew Int32Array(s)[0] = 7;\nconsole.log(new Int32Array(s)[0]);\n```\nin one worker. What prints?",
    "options": [
      "0 — SharedArrayBuffer views are copies",
      "It throws because SAB needs a special flag in Deno always",
      "undefined because Int32Array cannot view SAB",
      "7 — the shared buffer holds the value other threads can also see"
    ],
    "correctIndex": 3,
    "explanation": "A SharedArrayBuffer is genuinely shared, so the written 7 reads back through a fresh view.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```ts\n// worker\nself.close();\nconsole.log('unreachable?');\n```\nWhat does self.close() do?",
    "options": [
      "It terminates the worker script itself; code after it in that worker does not run as normal flow",
      "It closes the main thread's handle to this worker",
      "It is a no-op placeholder in Deno workers",
      "It flushes and closes all open files first"
    ],
    "correctIndex": 0,
    "explanation": "self.close() ends the worker's own script execution, so following statements do not run.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```ts\nworker.onerror = (e) => console.log('main caught', e.message);\n```\nThe worker throws new Error('boom'). What prints in main?",
    "options": [
      "Nothing, because worker errors only appear in the worker's own console",
      "'main caught boom' (message from the error event) — onerror on the Worker object is the main-thread channel",
      "The main process crashes before the handler runs",
      "'boom' printed by Deno itself to stderr only"
    ],
    "correctIndex": 1,
    "explanation": "The Worker object's onerror in main receives the uncaught error's message 'boom'.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```ts\nconst buf = new Uint8Array([1, 2]);\nworker.postMessage({ buffer: buf }, [buf.buffer]);\nconsole.log(buf[0]);\n```\nAfter transfer, what does main's buf[0] read?",
    "options": [
      "1 — transfer copies the buffer and leaves the original intact",
      "It throws at postMessage time",
      "undefined — the underlying buffer was transferred (neutered) to the worker, detaching main's view",
      "0 because transferred buffers are zero-filled in place"
    ],
    "correctIndex": 2,
    "explanation": "Transferring a buffer detaches it in the sender, leaving buf[0] as undefined in main.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.get('PORT'));\n```\nrun with `deno run --allow-env main.ts` and PORT=3000 in the shell. What prints?",
    "options": [
      "3000 as a number, parsed automatically",
      "undefined because env values need --env-file",
      "'3000' — a string from the environment",
      "PermissionDenied because --allow-env needs a scope list"
    ],
    "correctIndex": 2,
    "explanation": "Environment values are strings, so PORT reads back as '3000' under the env grant.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.get('SECRET') ?? 'unset');\n```\nrun with `--allow-env=PORT` only, SECRET unset in the shell. What happens?",
    "options": [
      "'unset' prints because missing variables bypass permission scoping",
      "It prints the shell's SECRET anyway because scoping is advisory",
      "It prints 'PORT' as the fallback name",
      "PermissionDenied for reading SECRET — the scope covers PORT only, so the ?? default never applies"
    ],
    "correctIndex": 3,
    "explanation": "Scoping to PORT only means SECRET reads are denied before the ?? fallback can apply.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.has('MISSING'));\n```\nwith --allow-env and MISSING not set. What prints?",
    "options": [
      "false",
      "undefined, because has() mirrors get()'s missing sentinel",
      "It throws NotFound for absent names",
      "'' empty string"
    ],
    "correctIndex": 0,
    "explanation": "has() answers presence directly, returning false for an unset name.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```ts\nDeno.env.set('X', '1');\nconsole.log(Deno.env.get('X'));\n```\nunder --allow-env. What prints?",
    "options": [
      "undefined — set only affects child processes",
      "'1' — set then get within the process",
      "It throws because env is read-only after startup",
      "'X' — set stores the name, not the value"
    ],
    "correctIndex": 1,
    "explanation": "set() writes the process environment, so the immediate get() returns '1'.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof (Deno.env.get('PORT') ?? '8000'));\n```\nwith PORT unset and --allow-env. What prints?",
    "options": [
      "'undefined' because ?? yields undefined when get fails",
      "'number' because deno parses numeric defaults",
      "'string' — the fallback default is a string too",
      "It throws NotFound before typeof can run"
    ],
    "correctIndex": 2,
    "explanation": "Both the lookup fallback and missing values stay strings/undefined, hence typeof is 'string'.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```bash\nPORT=8080 deno run --allow-env main.ts\n```\nwhere main.ts logs Deno.env.get('PORT'). What prints?",
    "options": [
      "undefined — inline assignments need a .env file",
      "It prints only in POSIX shells; Deno ignores inline env",
      "PermissionDenied because inline vars bypass --allow-env",
      "'8080' — the inline shell assignment feeds the Deno process environment"
    ],
    "correctIndex": 3,
    "explanation": "Inline shell assignments precede the program and land in its environment for Deno.env to read.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.toObject().CI);\n```\nunder `--allow-env=CI` with CI=true in the shell. What prints?",
    "options": [
      "'true' — toObject() reflects the scoped variable under that grant (unscoped vars may be absent per grant)",
      "undefined — toObject ignores scoped grants entirely",
      "PermissionDenied at the toObject() call itself",
      "'CI' — keys are returned instead of values"
    ],
    "correctIndex": 0,
    "explanation": "toObject() reflects only variables the env grant exposes, including CI under this scope.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```bash\ndeno run --env-file=.staging --allow-env main.ts\n```\nwhere .staging sets MODE=staging and main logs Deno.env.get('MODE'). What prints?",
    "options": [
      "undefined — --env-file only affects deno task, not deno run",
      "'staging' — the env file's values are loaded into the process environment",
      "It throws because .staging lacks a .env suffix",
      "'MODE' because files load keys only"
    ],
    "correctIndex": 1,
    "explanation": "--env-file=.staging loads that file's entries, so MODE reads as 'staging'.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```ts\nDeno.env.set('MODE', 'prod');\nconsole.log(Deno.env.get('MODE'));\n```\nunder `--allow-env=MODE`, MODE=dev in the shell. What prints?",
    "options": [
      "'dev' — inherited shell values win over set()",
      "It throws because MODE was scoped read-only",
      "'prod' — set overrides the inherited shell value inside the process",
      "Both values concatenated as 'devprod'"
    ],
    "correctIndex": 2,
    "explanation": "set() wins inside the process over the inherited shell value dev.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```bash\nDENO_DIR=/tmp/ci-cache deno cache main.ts\n```\nWhat does this change?",
    "options": [
      "It changes the working directory to /tmp/ci-cache automatically",
      "It disables caching so deps re-download every run",
      "It is ignored unless deno.json sets a dir field",
      "Deno stores/uses its module cache under /tmp/ci-cache for this and subsequent runs with that env"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR redirects where Deno keeps its cache, here /tmp/ci-cache for this run's operations.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```ts\nconst x: string = 42;\nconsole.log(x);\n```\nrun with plain `deno run main.ts`. What happens?",
    "options": [
      "It prints 42 because types are erased without checking",
      "It prints '42' as a string via runtime coercion",
      "It prints undefined because x is erased with its type",
      "Type-checking fails before execution (default check on run); the program does not print 42"
    ],
    "correctIndex": 3,
    "explanation": "Default checking on run fails the build before the mistyped value can execute or print.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```ts\nconst s: string = 42;\nconsole.log(s);\n```\nrun with `deno run --no-check main.ts`. What prints?",
    "options": [
      "42 — checking is skipped and the value runs as-is",
      "A type error, because --no-check only affects deno check",
      "'42' stringified by the checker",
      "It throws because --no-check forbids console.log of mistyped vars"
    ],
    "correctIndex": 0,
    "explanation": "Skipping the check lets the JavaScript value 42 run and print despite its annotation.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "```ts\n// @ts-check\nlet v: string = 'a';\nv = 42;\n```\nin add.js, then `deno check add.js`. What happens?",
    "options": [
      "Nothing: JS files are never checked, even with @ts-check",
      "It reports a type error on the reassignment — @ts-check opts the JS file into checking",
      "It rewrites the file removing @ts-check",
      "It fails only if --allow-all is also passed"
    ],
    "correctIndex": 1,
    "explanation": "@ts-check opts a JS file into checking, so the invalid reassignment is reported.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```ts\n// @ts-expect-error\nconst x: string = 42;\nconsole.log('ran');\n```\nWhat does `deno check` do with this file?",
    "options": [
      "It fails with 'unused @ts-expect-error directive' regardless",
      "It fails because @ts-expect-error is banned in Deno",
      "It passes (no error) because the directive expects and suppresses that specific error",
      "It suppresses all errors in the whole file"
    ],
    "correctIndex": 2,
    "explanation": "The expected error exists, so the directive legitimately suppresses it and check passes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```ts\n// @ts-expect-error\nconst x: string = 'fine';\nconsole.log(x);\n```\nthen `deno check`. What happens?",
    "options": [
      "It passes silently, like @ts-ignore would",
      "It errors only at runtime, not on check",
      "Nothing prints because the line is removed",
      "It errors: the directive is unused because there is no error to suppress"
    ],
    "correctIndex": 3,
    "explanation": "An unused @ts-expect-error is itself an error because there was nothing to suppress.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```ts\nimport type { User } from './types.ts';\nconst u: User = { id: 1 };\nconsole.log(u.id);\n```\nWhat loads at runtime for types.ts?",
    "options": [
      "Nothing for the type import — it is erased; only the value code runs",
      "types.ts is executed for its side effects like a normal import",
      "types.ts must exist at runtime or the program fails to load",
      "It fetches types.ts over the network as declarations"
    ],
    "correctIndex": 0,
    "explanation": "import type is erased entirely, so types.ts contributes no runtime load or side effects.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```ts\nclass C { #secret = 42; reveal() { return this.#secret; } }\nconsole.log(new C().reveal());\n```\nin a .ts file under deno run. What prints?",
    "options": [
      "It throws because private fields need --unstable flags",
      "42 — #private fields are standard JS/TS and run normally",
      "undefined because #secret is type-only syntax",
      "A type error during check on every run"
    ],
    "correctIndex": 1,
    "explanation": "#private fields are ordinary JS/TS features that run normally under deno run.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```ts\nexport const cfg = { port: 8000 } as const;\ntype P = typeof cfg.port;\nconst p: P = 8000;\nconsole.log(p);\n```\nunder deno check. How is p treated?",
    "options": [
      "Rejected: P widens to number and literal 8000 is not assignable to it",
      "Rejected because as const makes port readonly and unreadable",
      "Accepted: P is the literal type 8000, thanks to the const assertion",
      "Accepted only with --no-check"
    ],
    "correctIndex": 2,
    "explanation": "The const assertion fixes the literal type 8000, which the assignment therefore satisfies.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "```ts\nclass P { constructor(private x: number) {} get() { return this.x; } }\nconsole.log(new P(3).get());\n```\nunder deno run. What prints?",
    "options": [
      "It throws because parameter properties are erasable-syntax violations",
      "undefined because private parameters are types-only",
      "A check error demanding explicit fields always",
      "3 — parameter properties are transpiled/emitted by Deno's TS pipeline"
    ],
    "correctIndex": 3,
    "explanation": "Parameter properties are transpiled into explicit fields plus assignment, so get() returns 3.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```bash\ndeno check main.ts\n```\nwhere main.ts is valid but imports './missing.ts'. Exit behaviour?",
    "options": [
      "Non-zero: check fails resolving the missing module, without executing the program",
      "Zero, because check ignores imports",
      "It runs main.ts to see if the import is actually needed",
      "Zero with a warning, since missing imports are runtime-only concerns"
    ],
    "correctIndex": 0,
    "explanation": "A missing import fails graph resolution during check, exiting non-zero without executing code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```ts\nimport { assertEquals } from 'jsr:@std/assert@1';\n```\nWhat does the '@1' configure?",
    "options": [
      "A major-version range: the latest 1.x of @std/assert satisfying that major",
      "An exact pin to version 1.0.0 with no patches allowed",
      "The first subpath export of the package",
      "A build number ignored by the resolver"
    ],
    "correctIndex": 0,
    "explanation": "@1 selects the latest compatible release within major version 1, not one exact patch release.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```bash\ndeno publish --dry-run\n```\nWhat does it do?",
    "options": [
      "Uploads a test version that auto-expires in an hour",
      "Runs publish checks (type/lint/metadata/dry validation) without uploading anything",
      "Deletes the package version from local config",
      "Prints the npm registry page for the package"
    ],
    "correctIndex": 1,
    "explanation": "--dry-run performs publish validation locally without uploading any version.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```json\n{ \"name\": \"@scope/pkg\", \"version\": \"0.1.0\" }\n```\nwith no exports field, then `deno publish`. What happens?",
    "options": [
      "It publishes with main.ts guessed as the entry automatically",
      "It publishes everything in the folder as exports",
      "Publish fails validation because a publishable package must declare its exports",
      "It errors only when consumers import it, not at publish"
    ],
    "correctIndex": 2,
    "explanation": "Missing exports fail validation because consumers would have no declared entry point to import.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "```ts\nimport { x } from './util';\n```\ninside a package being prepared for JSR (only util.ts on disk). Publish/check outcome?",
    "options": [
      "Publish rewrites it to './util.ts' automatically",
      "JSR consumers resolve it at install time from their cwd",
      "It publishes fine because JSR adds extensions server-side",
      "It fails resolution: relative specifiers need the explicit extension, and JSR publishing enforces graph validity"
    ],
    "correctIndex": 3,
    "explanation": "A bare extensionless relative specifier does not resolve, and publish enforces a valid closed graph.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "```bash\ndeno add jsr:@std/async\n```\nWhat updates in a fresh Deno project?",
    "options": [
      "deno.json's imports (or chosen specifier location) gains the jsr:@std/async mapping, and resolution/lock updates follow",
      "A package.json dependencies entry is created",
      "node_modules/@std/async is copied in by npm",
      "Only the shell history records the command"
    ],
    "correctIndex": 0,
    "explanation": "deno add records the jsr: specifier in project configuration for the resolver to use.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```ts\nimport { a } from 'jsr:@std/assert@0';\nimport { b } from 'jsr:@std/assert@1';\n```\nWhat loads?",
    "options": [
      "One shared instance, because package name wins over version",
      "Two major versions as separate module instances: major-range specifiers for 0.x and 1.x resolve independently",
      "An error: two versions of one package are banned",
      "Only the first import loads; the second is de-duplicated to it"
    ],
    "correctIndex": 1,
    "explanation": "Different major ranges resolve as separate versions and module instances in one program.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "```bash\ndeno publish\n```\non a package whose exports have slow/inferred complex types. What happens?",
    "options": [
      "It publishes faster because inferred types upload sooner",
      "It converts the types to any automatically",
      "Publish fails/warns on the slow-types errors, requiring explicit type annotations on exports",
      "JSR stores the package but strips its types for consumers"
    ],
    "correctIndex": 2,
    "explanation": "Slow-type exports fail publish checks until explicit annotations make their types fast and nameable.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "```ts\nconst data = await Deno.readTextFile('./data.txt');\n```\nat a published package's top level, reading a repo-relative file. As a JSR consumer import, what is the problem?",
    "options": [
      "JSR embeds data.txt in the consumer's cache automatically",
      "It works because JSR rewrites relative paths to package URLs",
      "Top-level awaits are banned in published packages entirely",
      "Top-level code runs in the consumer's context/cwd and permissions, so repo-relative reads break or are denied for consumers"
    ],
    "correctIndex": 3,
    "explanation": "A repo-relative read at import time runs in the consumer's cwd/permissions, so it breaks as a library.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```json\n{ \"name\": \"@scope/pkg\", \"version\": \"1.0.0\", \"exports\": { \".\": \"./mod.ts\" } }\n```\nA consumer does `import { x } from 'jsr:@scope/pkg'`. What loads?",
    "options": [
      "mod.ts via the package's '.' export — the declared public entry point",
      "package.json's main field from the repo",
      "The largest .ts file in the package root",
      "Any file the consumer names after the slash-less specifier"
    ],
    "correctIndex": 0,
    "explanation": "The '.' export names mod.ts as the package entry, which the bare scoped import loads.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "```bash\ndeno publish --dry-run\n```\nin a package missing the exports field. What is the output behaviour?",
    "options": [
      "It succeeds and prints a preview URL for the would-be package",
      "It reports the missing/invalid exports problem during validation without uploading",
      "It silently adds a default exports field for the dry run",
      "It uploads anyway because dry-run skips validation"
    ],
    "correctIndex": 1,
    "explanation": "Validation reports the missing exports problem in dry-run too, while uploading nothing.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```bash\ndeno run --inspect-brk --allow-read main.ts\n```\nWhat happens at startup?",
    "options": [
      "The program runs normally and DevTools may attach later",
      "Execution pauses before user code runs until a debugger attaches (the inspector endpoint is printed for DevTools)",
      "It fails because --inspect-brk cannot combine with --allow-read",
      "It prints coverage and exits without running main.ts"
    ],
    "correctIndex": 1,
    "explanation": "--inspect-brk halts at startup until a debugger attaches, before main.ts executes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```bash\ndeno test --coverage\n```\nthen `deno coverage`. What is the second command for?",
    "options": [
      "To run the tests again with coverage thresholds",
      "To delete the raw coverage data files",
      "To render the coverage collected by the test run into a human/CI report",
      "To upload coverage to a hosted service automatically"
    ],
    "correctIndex": 2,
    "explanation": "deno coverage renders the collected raw data into the report following the test run.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "```ts\n// failing assertion inside util.ts:12, called from main.ts:3\n```\nThe stack trace points at util.ts line 12. What does that tell you?",
    "options": [
      "The bug is necessarily in main.ts because traces always blame callers",
      "util.ts line 12 is transpiled JS with no relation to the source on disk",
      "Traces in Deno never include caller frames",
      "The throwing code lives in util.ts; main.ts:3 is the caller frame — both appear in a full trace"
    ],
    "correctIndex": 3,
    "explanation": "The top frame locates the throw in util.ts, while main.ts:3 is preserved as its caller.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```bash\ndeno cache --reload=false main.ts\n```\nafter clearing the cache while offline, with a remote import. What diagnostic helps first?",
    "options": [
      "deno info (module graph/cache state) to confirm what is missing and then restore network/cache before expecting a load",
      "deno publish to re-upload the dependency",
      "deno fmt to repair the import specifier",
      "Re-running with --allow-all to bypass network restrictions"
    ],
    "correctIndex": 0,
    "explanation": "deno info shows what the graph needs and where the cache stands before blaming specifiers.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```bash\ndeno coverage --lcov ./cov.lcov\n```\nafter `deno test --coverage`. The .lcov file is for what?",
    "options": [
      "Deno itself to re-run tests from coverage data",
      "CI/tooling that consumes lcov-format coverage reports (upload fields, badges, gates)",
      "The type checker to skip covered files next run",
      "Browsers to open as an HTML coverage page directly"
    ],
    "correctIndex": 1,
    "explanation": "An lcov report is machine-consumable coverage for CI uploads, gates and dashboards.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```bash\ndeno run --inspect=127.0.0.1:9229 main.ts\n```\nWhat does the flag choose?",
    "options": [
      "Only the debugger port for workers, not the main thread",
      "A coverage output port instead of an inspector",
      "The inspector listen address/port DevTools connects to (loopback 9229 here)",
      "It disables the inspector and prints a fake endpoint"
    ],
    "correctIndex": 2,
    "explanation": "The flag form pins the inspector listener to loopback port 9229 for DevTools to target.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "```ts\nDeno.test('x', () => { /* breakpoint set inside callback */ });\n```\nunder a VS Code Deno debug session. When does the breakpoint stop?",
    "options": [
      "Only after all tests finish, as a post-mortem",
      "Never, because tests cannot be debugged",
      "Only if the test file is also the entry point",
      "When that test callback executes during the test run, pausing the session there"
    ],
    "correctIndex": 3,
    "explanation": "Debugger breakpoints inside test callbacks fire when Deno.test executes that callback during the run.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```bash\ntwo workers spawn while debugging with --inspect\n```\nIn chrome://inspect you expect…",
    "options": [
      "Separate targets/sessions for the workers alongside the main target, so each can be inspected",
      "Only one target total, shared by all threads with no separation",
      "No worker targets unless --inspect-brk was used",
      "Worker targets only after they call postMessage"
    ],
    "correctIndex": 0,
    "explanation": "Each worker gets its own inspect target in chrome://inspect next to the main target.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```bash\ndeno test --coverage=./cov --clean\n```\nWhat does --clean do for the coverage run?",
    "options": [
      "Deletes test files after running them",
      "Clears previous coverage data in the output location before collecting fresh results",
      "Removes the module cache to force re-downloads",
      "Skips tests that passed in the previous run"
    ],
    "correctIndex": 1,
    "explanation": "--clean wipes stale coverage output so the new run's data starts from a blank slate.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```ts\nconsole.log('handler hit');\nreturn new Response('ok');\n```\ninside a Deno.serve handler that logs nothing on a request. Likely cause?",
    "options": [
      "console.log is disabled inside handlers in Deno",
      "Requests bypass handlers when they succeed",
      "That handler code path is not the one serving the request (wrong/missing route branch), or output is buffered elsewhere — the log statement simply does not execute for that request",
      "Logging requires --allow-hrtime in Deno.serve"
    ],
    "correctIndex": 2,
    "explanation": "Nothing logged means that log line never executed for the request, pointing at handler routing.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.args);\n```\nrun as `deno run main.ts a b`. What prints?",
    "options": [
      "`[ 'main.ts', 'a', 'b' ]` including the script name",
      "`[]` because args need a parsing library first",
      "`[ 'a', 'b' ]` — positional args after the script land in Deno.args",
      "It throws because Deno.args requires --allow-env"
    ],
    "correctIndex": 2,
    "explanation": "Arguments after the script name populate Deno.args in order, without the script name itself.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```ts\nconsole.log('hi');\nDeno.exit(3);\nconsole.log('bye');\n```\nOutput and exit code are what?",
    "options": [
      "Prints 'hi' and 'bye', then exits 3 at natural termination",
      "Prints nothing and exits 0 because exit flushes stdout away",
      "It throws an exception instead of exiting",
      "Prints 'hi', exits with code 3, and 'bye' never prints"
    ],
    "correctIndex": 3,
    "explanation": "exit(3) terminates immediately with code 3, so the following log line never runs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```ts\nconst out = await new Deno.Command('echo', { args: ['hi'] }).output();\nconsole.log(new TextDecoder().decode(out.stdout).trim());\n```\nunder --allow-run. What prints?",
    "options": [
      "hi",
      "echo hi including the word echo as the program output",
      "undefined because output() returns only an exit code",
      "It throws because stdout is a stream, not bytes"
    ],
    "correctIndex": 0,
    "explanation": "output() captures echo's stdout bytes, which decode and trim to just 'hi'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```ts\nconsole.log(import.meta.main);\n```\nin the entry file, and the same expression in a helper it imports. What prints?",
    "options": [
      "false in both, because main only applies to workers",
      "true in the entry, false in the helper",
      "true in both, because the whole graph shares entry status",
      "undefined in both unless assigned manually"
    ],
    "correctIndex": 1,
    "explanation": "Only the entry module sees import.meta.main true; imported helpers see false.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "```ts\nsetInterval(() => console.log('tick'), 60000);\nconsole.log('setup done');\n```\nWhat happens after top-level code completes?",
    "options": [
      "The process exits immediately after 'setup done'",
      "It exits with an error about the uncleared interval",
      "'setup done' prints but the process stays alive (the live interval keeps the loop running, logging 'tick' each minute)",
      "The interval is auto-cleared when top-level code ends"
    ],
    "correctIndex": 2,
    "explanation": "A live interval is pending work that keeps the loop (and process) running indefinitely.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.version.deno.split('.')[0]);\n```\non Deno 2.x. What prints?",
    "options": [
      "2 as a number without quotes",
      "'deno' — the first dotted segment of the name",
      "It throws because version.deno is an object",
      "'2' — the major version segment as a string"
    ],
    "correctIndex": 3,
    "explanation": "Splitting the version string at the first dot yields the major version '2'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```ts\nconst cmd = new Deno.Command('echo', { args: ['hi'] });\nconst out = await cmd.output();\nconsole.log(out.code, out.success);\n```\nWhat prints?",
    "options": [
      "`0 true` — exit code zero and success true for a clean echo",
      "`undefined undefined` because output() hides status",
      "`1 false` because echo is not found in Deno",
      "It throws because Command needs node:child_process instead"
    ],
    "correctIndex": 0,
    "explanation": "A successful echo reports code 0 and success true through Command's output object.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```ts\nDeno.serve(() => new Response('ok'));\nconsole.log('serving');\n```\nwith --allow-net. When does this process terminate?",
    "options": [
      "It exits right after printing 'serving' because top-level code ended",
      "It keeps running as a server until killed/shut down; the listening server is pending work that keeps the loop alive",
      "It exits when the first request completes",
      "It exits after one event-loop turn with no requests"
    ],
    "correctIndex": 1,
    "explanation": "The listening server counts as pending work, so the process serves until externally stopped.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof Deno.exit);\n```\nWhat prints?",
    "options": [
      "'object' because Deno.exit is a namespace itself",
      "'undefined' until an unstable flag is passed",
      "'function' — exit is a callable on the Deno namespace",
      "It throws PermissionDenied under default flags"
    ],
    "correctIndex": 2,
    "explanation": "Deno.exit is a plain callable function on the namespace object.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```ts\nconst p = await new Deno.Command('false').output();\nconsole.log(p.code, p.success);\n```\nWhat prints?",
    "options": [
      "It throws because output() rejects on non-zero exits",
      "`0 true` because false is treated as a no-op",
      "`undefined false` because codes are hidden",
      "`1 false` — the failing command's code surfaces without output() throwing"
    ],
    "correctIndex": 3,
    "explanation": "A failing command surfaces code 1 and success false via output() instead of throwing.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```bash\ndeno eval \"1+2\"\n```\nWhat prints?",
    "options": [
      "'1+2' echoed literally without evaluation",
      "An error because eval needs a file argument",
      "Nothing, because eval only runs statements with side effects",
      "3 — the expression is evaluated and its value printed"
    ],
    "correctIndex": 3,
    "explanation": "eval evaluates the expression 1+2 and prints its value, 3.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```bash\ndeno cache main.ts\n```\nbefore deploying. What does it accomplish?",
    "options": [
      "Fetches/type-checks main.ts's graph into the cache so later runs/offline starts reuse it, without executing main.ts",
      "Runs main.ts once and discards its output",
      "Compiles main.ts into a binary named main",
      "Deletes stale cache entries older than a day"
    ],
    "correctIndex": 0,
    "explanation": "Caching pre-fetches and checks the graph so deploys and cold starts need no downloads.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```bash\ndeno run --allow-net server.ts --port 9000\n```\nThe program reads 9000 from…",
    "options": [
      "deno.json's server.port field automatically created by --port",
      "Deno.args (everything after the script name is program arguments, parsed by the program itself)",
      "The --allow-net flag value, which doubles as the port",
      "Environment variable PORT set by deno run from --port"
    ],
    "correctIndex": 1,
    "explanation": "Tokens after server.ts are program arguments, so the app itself parses the port from Deno.args.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```bash\ndeno check main.ts\n```\nexits 1 due to a type error. `deno run main.ts` on the same file would…",
    "options": [
      "Run fine because run never type-checks",
      "Run only the statements before the error line",
      "Also fail its default pre-run type check (unless --no-check is used), so it does not execute the faulty code",
      "Prompt to fix the type error interactively"
    ],
    "correctIndex": 2,
    "explanation": "Run type-checks by default too, so the same type error blocks execution without --no-check.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```bash\ndeno init my-app\n```\ncreates my-app containing typically…",
    "options": [
      "A package-lock.json and node_modules tree",
      "Only an empty folder with a .git directory",
      "A compiled binary ready to ship",
      "A starter entry file (main.ts) and deno.json configuration (scaffold contents may vary by template/version)"
    ],
    "correctIndex": 3,
    "explanation": "init lays down the conventional starter files such as main.ts and deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```bash\ndeno compile --output app main.ts\n```\nthen running ./app on a machine without Deno. What happens?",
    "options": [
      "The standalone executable runs (it embeds the runtime/script), subject to the permissions baked into the compile invocation",
      "It fails asking to install Deno first",
      "It opens main.ts in an editor because source is required",
      "It downloads Deno automatically on first run"
    ],
    "correctIndex": 0,
    "explanation": "A compiled binary embeds Deno, so it runs on machines with no Deno installation.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```bash\ndeno test --no-check\n```\nskips…",
    "options": [
      "Running tests whose names contain 'check'",
      "Type checking of test files, running the transpiled tests directly",
      "Permission prompts during tests",
      "The test discovery patterns for _test files"
    ],
    "correctIndex": 1,
    "explanation": "--no-check skips type checking for the test run, executing transpiled tests directly.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```bash\ndeno --version\n```\nprints versions for…",
    "options": [
      "Only the deno CLI version, one line",
      "Every dependency in deno.lock",
      "deno itself plus the bundled V8 and TypeScript versions",
      "The OS kernel and CPU model"
    ],
    "correctIndex": 2,
    "explanation": "--version reports the deno, V8 and TypeScript versions bundled in this install.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```bash\ndeno install --global -n greet https://example.com/greet.ts\n```\nthen typing `greet hello` in a shell does what?",
    "options": [
      "Runs the repository's greet task from deno.json",
      "Downloads greet.ts into the cwd and executes it once",
      "Errors because global installs require package.json bin fields",
      "Runs the installed greet script as the `greet` command with 'hello' as its argument"
    ],
    "correctIndex": 3,
    "explanation": "The global install registers 'greet' on PATH, so invoking it runs the script with its args.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```bash\ndeno upgrade\n```\nrun by a user whose DENO_DIR is read-only. What is the outcome?",
    "options": [
      "It fails to write the new binary/cache there and reports an IO/permission error instead of silently succeeding",
      "It upgrades anyway by falling back to the cwd",
      "It partially upgrades and marks deno.json broken",
      "It succeeds because upgrades ignore DENO_DIR entirely"
    ],
    "correctIndex": 0,
    "explanation": "Writing the upgraded binary into a read-only DENO_DIR fails with a permission/IO error.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```bash\ndeno add jsr:@std/fs\n```\nin a fresh project. What updates?",
    "options": [
      "deno.json's imports gains an @std/fs mapping to the jsr: specifier (with lock resolution following)",
      "package.json gains a dependencies entry",
      "node_modules/@std/fs is extracted by npm",
      "A vendor/ folder is created immediately"
    ],
    "correctIndex": 0,
    "explanation": "deno add writes the @std/fs jsr: mapping into deno.json imports for subsequent resolution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```ts\nimport { assertEquals } from '@std/assert';\n```\nwith import map `@std/assert -> jsr:@std/assert@1` and lockfile pinning 1.0.5, on a fresh clone. What version resolves?",
    "options": [
      "Whatever @std/assert latest (any major) is today",
      "1.0.5 from the lockfile, within the @1 major range",
      "1.0.0 exactly, ignoring the lockfile",
      "It errors until deno add is re-run on the clone"
    ],
    "correctIndex": 1,
    "explanation": "The lockfile's exact 1.0.5 pin wins inside the import map's @1 major range on a fresh clone.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "```bash\n# network unavailable, deps previously cached\ndeno run main.ts\n```\nWhat happens if the full graph is cached?",
    "options": [
      "It fails because runs always revalidate remote modules",
      "It prompts to run deno vendor as a precondition",
      "It runs from cache without network, provided no reload/refetch is triggered",
      "It silently switches to node_modules copies"
    ],
    "correctIndex": 2,
    "explanation": "A fully cached graph runs offline because no fetch is needed for already-cached modules.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```ts\nimport React from 'react';\n```\nwith import map `'react' -> 'npm:react@18'`. What loads?",
    "options": [
      "A nonexistent registry package literally named react from JSR",
      "Local file ./react.ts in the importer folder",
      "It fails because bare 'react' is banned without package.json",
      "The npm React 18 package via Deno's npm compatibility, cached/materialised per nodeModules settings"
    ],
    "correctIndex": 3,
    "explanation": "The import map rewrites bare 'react' to the npm:react@18 target Deno then loads.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```bash\n# deno.lock hand-edited to a bogus hash\ndeno run main.ts\n```\nWhat typically happens next?",
    "options": [
      "Resolution/integrity verification fails (or the lock is repaired/rejected) rather than trusting the tampered entry silently",
      "Deno executes the cached bytes and rewrites the hash to match them silently",
      "Nothing changes because hashes are never checked",
      "deno.json is regenerated from the lockfile"
    ],
    "correctIndex": 0,
    "explanation": "A bogus hash breaks integrity verification or lock repair instead of being trusted silently.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```bash\ndeno vendor\n```\nthen running with vendored config. What does the app rely on?",
    "options": [
      "Deno's global cache exclusively, as before",
      "The local vendor/ copies of dependencies instead of the remote cache/network for those modules",
      "A running local registry server",
      "package-lock.json resolutions"
    ],
    "correctIndex": 1,
    "explanation": "Vendored runs read dependency source from vendor/ copies rather than the remote cache.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "```ts\nimport { x } from 'jsr:@std/assert@1';\n```\nafter `deno cache --reload=jsr:@std/assert@1`. What was refreshed?",
    "options": [
      "The whole DENO_DIR cache was wiped",
      "deno.json imports were rewritten to a new major",
      "That specifier's cached remote content was re-fetched, updating cache (and lock integrity if content changed)",
      "All JSR packages were upgraded to latest majors"
    ],
    "correctIndex": 2,
    "explanation": "Reloading a specifier re-fetches its content and refreshes the cached copy and integrity record.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```bash\ndeno remove jsr:@std/assert\n```\nin a project whose deno.json imports map '@std/assert' to jsr. What happens to that entry?",
    "options": [
      "It stays, because remove only touches package.json",
      "The entry becomes a comment placeholder in deno.jsonc",
      "deno.lock is deleted entirely as a side effect",
      "The import-map entry for the removed package is deleted (and lock pruned on next resolution)"
    ],
    "correctIndex": 3,
    "explanation": "remove prunes the package from the import map, so its mapping entry disappears.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```ts\nimport { join } from 'jsr:@std/path/join';\nconsole.log(join('a', 'b'));\n```\nWhat prints (with the package available)?",
    "options": [
      "'a/b' on POSIX — the path module joins with the platform separator",
      "'ab' concatenated without a separator",
      "'a\\\\b' forcibly on every platform",
      "It prints the specifier string instead of joining"
    ],
    "correctIndex": 0,
    "explanation": "@std/path join inserts the POSIX separator, producing 'a/b' from 'a' and 'b'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```bash\n# same specifier, remote content changed, lockfile present\ndeno run main.ts\n```\nHow does Deno react to the changed bytes?",
    "options": [
      "It executes the new content and updates hashes quietly",
      "Integrity verification against deno.lock hashes fails rather than executing changed content silently",
      "It falls back to the previous cached copy forever",
      "It deletes deno.lock automatically and re-resolves"
    ],
    "correctIndex": 1,
    "explanation": "Changed bytes fail the lockfile integrity check instead of being executed unnoticed.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```json\n{ \"workspace\": { \"members\": [\"./packages/*\"] } }\n```\nwith packages/a and packages/b each having deno.json. `deno info` at root sees…",
    "options": [
      "Only packages/a, the first glob match",
      "Both packages/a and packages/b as workspace members with their configs",
      "No members until deno init runs inside each",
      "Every .ts file under packages/ as a separate member"
    ],
    "correctIndex": 1,
    "explanation": "The glob matches both member folders and their deno.json files become workspace members at root.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```ts\nimport { b } from 'jsr:@scope/b';\n```\ninside packages/a, where packages/b is a workspace member named @scope/b. Resolution uses…",
    "options": [
      "The published JSR copy of @scope/b fetched from the network",
      "A relative file packages/b.ts guessed from the name",
      "The local workspace member packages/b (via workspace resolution), not a downloaded registry copy",
      "It fails because members cannot import each other"
    ],
    "correctIndex": 2,
    "explanation": "Workspace resolution maps @scope/b to the local member packages/b instead of the registry.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```bash\ndeno test\n```\nat the workspace root discovers…",
    "options": [
      "Only test files physically in the root folder",
      "Only the first member's tests",
      "Nothing, because test must run per member always",
      "Tests across the workspace's members (subject to each member's files), run under the shared root resolution"
    ],
    "correctIndex": 3,
    "explanation": "Root deno test discovers test files across workspace members under shared resolution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```json\n// member deno.json\n{ \"fmt\": { \"lineWidth\": 100 } }\n```\nwhile the root sets 80. `deno fmt` inside the member uses…",
    "options": [
      "100 — the member's nearer config overrides the root for its files",
      "80 — root config always wins inside workspaces",
      "It errors on conflicting widths",
      "Both widths in a merged average"
    ],
    "correctIndex": 0,
    "explanation": "The member's nearer deno.json governs its files, so its lineWidth 100 overrides the root's 80.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```bash\n# inside member packages/foo\ndeno add jsr:@std/fs\n```\nwhere the dependency lands in the shared lockfile. The lock update lands in…",
    "options": [
      "packages/foo/deno.lock, private to that member",
      "The workspace root deno.lock, shared by all members",
      "A new lockfile in DENO_DIR for that member only",
      "deno.json itself, replacing imports"
    ],
    "correctIndex": 1,
    "explanation": "Shared resolution writes lock updates to the single root deno.lock for the whole workspace.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```bash\ndeno task build\n```\ninside a workspace member folder with its own tasks. What runs?",
    "options": [
      "Always the root's build task regardless of cwd",
      "Both tasks sequentially, member then root",
      "That member's build task (nearest member config), rather than a same-named root task",
      "It errors because tasks cannot run inside members"
    ],
    "correctIndex": 2,
    "explanation": "The nearest member config supplies the task, so its own build task runs from inside the member.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```json\n{ \"workspace\": { \"members\": [\"./packages/*\"] } }\n```\nthen a new folder packages/newpkg with deno.json is added. When is it a member?",
    "options": [
      "Only after re-running deno init at the root",
      "Never until the glob is rewritten to name it explicitly",
      "Only after deno publish registers it",
      "Once it matches the glob and has a valid member deno.json, Deno treats it as a member on subsequent runs from the root"
    ],
    "correctIndex": 3,
    "explanation": "A matching folder with a valid member deno.json joins the globbed workspace on later runs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```bash\ndeno publish\n```\ninside a workspace member. What publishes?",
    "options": [
      "That member package (its own name/version/exports), not the whole workspace at once",
      "Every member in the workspace as one release",
      "Only the root package, ignoring the member",
      "It refuses because publish is root-only"
    ],
    "correctIndex": 0,
    "explanation": "Publish acts on the current member package's name, version and exports, not the entire workspace.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```ts\nimport { x } from '@scope/b/sub';\n```\nwhere member @scope/b declares exports { './sub': './src/sub.ts' }. What loads?",
    "options": [
      "Any file literally named sub.ts under packages/b",
      "./src/sub.ts inside packages/b via the member's exports map",
      "The member's root export, because subpaths are ignored locally",
      "It fails because subpath exports only work from JSR"
    ],
    "correctIndex": 1,
    "explanation": "Subpath imports resolve through the member's exports map to its src/sub.ts entry.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```bash\n# single app: main.ts at root, no packages/ folders\ndeno run main.ts\n```\nWhat is the simplest correct project shape?",
    "options": [
      "A workspace root plus a dummy member package",
      "package.json with scripts instead of any deno.json",
      "A single deno.json at the root (no workspace needed) configuring the one app",
      "A member folder wrapping main.ts for no reason"
    ],
    "correctIndex": 2,
    "explanation": "One root deno.json is the simplest correct shape for a single standalone app.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  }
];
