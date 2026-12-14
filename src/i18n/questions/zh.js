// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Deno 的默认权限模型由什么原则定义？",
    "options": [
      "代码默认拥有完整的宿主访问权限，除非移除权限",
      "仅在生产模式下检查权限",
      "代码默认无任何权限，必须显式授予对文件系统、网络、环境、子进程及类似能力的访问权限",
      "脚本继承其导入的 npm 包的全部权限"
    ],
    "correctIndex": 2,
    "explanation": "默认情况下 Deno 是安全优先的：强力操作会被拒绝，直到在命令行传入对应的权限标志或在运行时获得授权。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "在 Deno 中，指向同目录 TypeScript 文件的相对导入说明符必须是什么样子？",
    "options": [
      "它省略扩展名，如 Node 的默认解析那样，例如 './greet' 总是可用",
      "它包含文件扩展名，例如 `import { greet } from './greet.ts'`",
      "即使对 .ts 文件也必须使用 .js 扩展名",
      "不支持相对导入；只允许 URL"
    ],
    "correctIndex": 1,
    "explanation": "Deno 将说明符解析为 URL，因此相对导入需要磁盘上文件的真实扩展名。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Deno 项目中的 deno.json 是什么？",
    "options": [
      "仅记录确切 npm 版本的锁文件",
      "Deno 创建用于保存输出 JavaScript 的文件",
      "取代所有源文件的必需文件",
      "核心配置文件：任务、编译器选项、导入映射、lint/fmt 设置和发布配置"
    ],
    "correctIndex": 3,
    "explanation": "deno.json（或带注释的 deno.jsonc）为项目或工作区成员配置运行时、工具链和依赖。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Deno 程序如何导入 npm 包而无需 package.json？",
    "options": [
      "使用 npm: 说明符，例如 `import express from 'npm:express@4'`",
      "无法导入；Deno 从不支持 npm 代码",
      "只能通过 npm CLI 安装的 node_modules",
      "只能在 CommonJS 文件中使用"
    ],
    "correctIndex": 0,
    "explanation": "Deno 直接解析 npm: 说明符，下载并缓存该包，无需 npm 或 node_modules。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Deno.serve 用途是什么？",
    "options": [
      "解析命令行标志",
      "仅从磁盘提供静态文件",
      "使用 fetch 风格的请求处理器启动 HTTP 服务器：`Deno.serve((req) => new Response(...))`",
      "作为客户端连接数据库"
    ],
    "correctIndex": 2,
    "explanation": "Deno.serve(handler, options) 创建一个遵循 Web 标准的 HTTP 服务器，其处理器接收 Request 对象并返回 Response 对象。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "在 Deno 中，对 HTTPS URL 的客户端 fetch() 需要哪种权限？",
    "options": [
      "--allow-read，因为响应是文件",
      "--allow-net，因为出站网络请求受权限控制",
      "--allow-env",
      "无需任何权限；fetch 总是允许"
    ],
    "correctIndex": 1,
    "explanation": "客户端 fetch 是权限模型中的网络操作，因此需要 --allow-net（可选按主机限定范围）。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "哪些 Deno API 以 Web 友好的 Promise 异步读取文件？",
    "options": [
      "仅提供同步的 Node fs",
      "只能通过 fetch('file://...') 读取文件",
      "Deno 没有文件系统 API",
      "在 --allow-read 下使用 Deno.readTextFile / Deno.readFile（以及基于 Promise 的 node:fs 等价 API）"
    ],
    "correctIndex": 3,
    "explanation": "Deno 提供返回 Uint8Array/字符串的异步 readFile/readTextFile，并为大文件提供流式变体。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Deno 开箱即用地提供哪些 Web 标准全局 API？",
    "options": [
      "fetch、URL、URLSearchParams、TextEncoder/TextDecoder、AbortController、Crypto、EventTarget、流、WebSocket、Worker、定时器等",
      "仅有 document.querySelector 这类 DOM API",
      "仅有 Node API，没有 Web 标准",
      "Web API 需要浏览器环境标志"
    ],
    "correctIndex": 0,
    "explanation": "Deno 提供了大量的 Web 平台功能，这正是 Deno 代码常能不加修改地在浏览器中运行（Deno.* API 和权限除外）的原因。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "在 Deno 中如何运行测试？",
    "options": [
      "只能通过外部安装的 Jest/Vitest",
      "测试总是需要单独的测试框架包",
      "使用内置测试运行器：`deno test` 会发现 *_test.* 和 *.test.* 文件并运行 Deno.test 用例",
      "deno test 只适用于 JavaScript，不适用于 TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Deno 自带测试运行器和 Deno.test 注册机制；JSR 上的 @std/assert 提供断言。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "`deno lint` 的作用是什么？",
    "options": [
      "格式化文件并重写它们",
      "使用内置规则检查 TypeScript/JavaScript（及其他支持的文件），报告诊断但本身不修改文件",
      "类型检查并输出 JavaScript",
      "运行测试套件"
    ],
    "correctIndex": 1,
    "explanation": "deno lint 检查代码质量规则；在规则支持自动修复时可使用 --fix 类选项，格式化则使用 deno fmt。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "testing"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "`deno task` 是什么？",
    "options": [
      "生产环境中调度 cron 作业的工具",
      "TypeScript 编译器任务",
      "仅替代 deno run 入口点的工具",
      "内置任务运行器，执行 deno.json（或 package.json 脚本）中定义的命名 shell 命令"
    ],
    "correctIndex": 3,
    "explanation": "任务让项目无需额外工具即可获得类似 npm 脚本的命令。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "什么是 Deno Web Worker？",
    "options": [
      "运行在独立操作系统线程上、拥有独立事件循环的代码，通过 postMessage 与主线程通信",
      "主函数返回后运行的后台 fetch",
      "始终是独立的 Deno 进程",
      "node:cluster 的 fork"
    ],
    "correctIndex": 0,
    "explanation": "Worker 为 CPU 密集型工作提供真正的并行能力，且不会阻塞主线程。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Deno 代码如何读取环境变量？",
    "options": [
      "通过 process.env 作为主要的 Deno API",
      "默认通过 import.meta.env",
      "通过 Deno.env.get('NAME')（属于 --allow-env），并提供 get/set/delete/has/toObject API",
      "环境变量不需要权限"
    ],
    "correctIndex": 2,
    "explanation": "Deno.env 受 --allow-env 权限控制（可选限定到具体名称）。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Deno 项目运行 .ts 文件需要单独安装 TypeScript 编译器或执行构建步骤吗？",
    "options": [
      "需要；必须先由 tsc 输出 .js",
      "不需要；Deno 使用其内置工具链剥离类型并直接运行 TypeScript",
      "只能通过 ts-node/tsx 包",
      "TypeScript 只能通过编辑器运行"
    ],
    "correctIndex": 1,
    "explanation": "deno run 通过在进程内剥离类型来执行 .ts 文件；deno check 可按需进行类型检查。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "JSR 是什么？",
    "options": [
      "仅供 Deno 使用的 npm 镜像",
      "Deno Deploy 之外的云托管服务",
      "GitHub 的替代品",
      "Deno 的 TypeScript/JavaScript 包注册表，通过 jsr: 说明符导入"
    ],
    "correctIndex": 3,
    "explanation": "JSR 托管带版本的、带类型的包（@std/* 及社区作用域），Deno 通过 jsr: 说明符导入这些包。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "modules-and-imports"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "如何用 Chrome DevTools 调试 Deno 程序？",
    "options": [
      "使用 --inspect / --inspect-brk 运行，并通过 chrome://inspect 或 VS Code 的 Deno 调试器连接",
      "只支持 console.log",
      "调试需要部署到 Deno Deploy",
      "--inspect 只适用于测试"
    ],
    "correctIndex": 0,
    "explanation": "Deno 支持 V8 检查器协议，因此断点和单步调试与浏览器/Node 中一样工作。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Deno 命名空间是什么？",
    "options": [
      "从 npm 导入的包",
      "CLI 二进制的配置文件名",
      "持有 Deno 专属 API（Deno.readFile、Deno.env、Deno.serve、Deno.Command、Deno.exit 等）的全局对象，这些 API 不是 Web 标准",
      "仅在使用 --unstable-deno 时可用"
    ],
    "correctIndex": 2,
    "explanation": "平台标准 API 是全局的；Deno 独有的能力集中在 Deno.* 下。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "哪些子命令构成 Deno 的核心 CLI 工作流？",
    "options": [
      "只有 run 和 test",
      "run、check、test、bench、lint、fmt、task、init、add、install、cache、info、publish、compile、coverage、eval、repl",
      "build 像 tsc 一样输出 JS，是主要子命令",
      "serve 是 Deno 2 风格代码中的主要服务器子命令"
    ],
    "correctIndex": 1,
    "explanation": "deno 二进制打包了整套工具链：运行时、检查器、测试器、linter、格式化器、任务运行器和发布工具。",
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
    "question": "以 Deno 为核心的项目中如何声明依赖？",
    "options": [
      "只能写在 package.json 中，deno.json 不能保存依赖",
      "仅作为松散的 URL 复制到源码中",
      "写在 requirements.txt 中",
      "写在 deno.json 中（imports/dependencies，含 jsr:/npm:/https: 说明符），并由 deno.lock 锁定"
    ],
    "correctIndex": 3,
    "explanation": "以 Deno 为核心的项目在 deno.json 中声明说明符依赖；锁文件固定确切的解析结果。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "什么是 Deno 工作区？",
    "options": [
      "根 deno.json 声明成员包（members 通配符），共享配置、锁文件和工具链",
      "在一个编辑器窗口中打开多个无关仓库",
      "仅是 node_modules 提升功能",
      "Deno Deploy 项目概念"
    ],
    "correctIndex": 0,
    "explanation": "工作区组织单仓库多个包：一个锁文件/配置根目录加多个成员包。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "哪个标志授予 main.ts 这类脚本读写文件的权限？",
    "options": [
      "任何文件访问都需要 --allow-all",
      "权限只能在 deno.json 内声明",
      "运行时使用 --allow-read 和 --allow-write，例如 `deno run --allow-read --allow-write main.ts`",
      "不需要任何标志，因为 Deno 总允许文件访问"
    ],
    "correctIndex": 2,
    "explanation": "在 Deno 中读取和写入是独立的权限，因此读取文件的代码需要 --allow-read，写入文件的代码还需要 --allow-write。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "除相对路径外，Deno 还能导入哪些说明符？",
    "options": [
      "只能导入本地磁盘上的文件",
      "URL 说明符（https:）、jsr: 包、npm: 包、node: 内置模块和 data: URL",
      "只能通过 package.json 导入 npm 包",
      "只能使用 CommonJS 的 require() 调用"
    ],
    "correctIndex": 1,
    "explanation": "Deno 的模块系统开箱支持 Web 标准导入，以及 jsr:、npm: 和 node: 说明符。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "deno.json 的 'tasks' 字段有何用途？",
    "options": [
      "在生产环境调度 cron 作业",
      "列出要类型检查的 TypeScript 文件",
      "声明哪些文件可读",
      "定义可用 `deno task <name>` 运行的命名 shell 命令"
    ],
    "correctIndex": 3,
    "explanation": "deno.json 中的任务提供类似 npm 脚本的项目脚本，通过 `deno task` 运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Deno 中的 node: 方案导入什么？",
    "options": [
      "Node.js 内置模块，如 node:fs、node:path 和 node:http，由 Deno 的 Node 兼容层实现",
      "本地 node_modules 文件夹中的文件",
      "来自 deno.land 的模块",
      "仅浏览器 API"
    ],
    "correctIndex": 0,
    "explanation": "node: 说明符提供已实现的 Node 内置模块访问，这是移植 Node 代码和库的关键。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Deno.serve 处理器接收什么、返回什么？",
    "options": [
      "接收 Node http 请求并向套接字写入",
      "接收命令行参数",
      "接收标准 Request 且必须返回 Response（或其 Promise）",
      "返回 void 并修改共享的响应对象"
    ],
    "correctIndex": 2,
    "explanation": "该处理器遵循 Fetch API：输入 Request、输出 Response，这使处理器可移植且易于测试。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Deno 中的全局 fetch() 返回什么？",
    "options": [
      "对每个非 2xx 状态都拒绝",
      "一个解析为标准 Response 对象的 Promise，即使是 404 这样的 HTTP 错误状态也不例外",
      "响应体组成的字符串",
      "Node 风格的 (err, body) 回调"
    ],
    "correctIndex": 1,
    "explanation": "fetch 对任何 HTTP 响应都会以 Response 解析；你应检查 res.ok 或 res.status，而不是依赖对 404 的拒绝。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "写入和创建目录需要什么权限？",
    "options": [
      "仅 --allow-read 就涵盖写入",
      "--allow-run",
      "创建目录不需要权限",
      "除任何读取权限外，还需要 --allow-write"
    ],
    "correctIndex": 3,
    "explanation": "修改文件系统受写入权限控制，与读取相互独立。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "哪个父对象持有非 Web 标准的 Deno 专属 API？",
    "options": [
      "Deno 命名空间（Deno.readFile、Deno.env、Deno.serve、Deno.Command 等）",
      "globalThis.process",
      "window.deno",
      "deno 可执行文件包"
    ],
    "correctIndex": 0,
    "explanation": "非标准运行时能力位于 Deno 全局对象下，而标准 Web API 是顶层全局。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "哪个函数在 Deno 内置运行器中注册测试用例？",
    "options": [
      "test() 必须从 'deno:test' 导入",
      "只存在 describe/it 全局",
      "Deno.test(name, fn)（也有带 ignore/only/sanitizeOps 等选项的对象形式）",
      "通过从 main.ts 导出注册测试"
    ],
    "correctIndex": 2,
    "explanation": "Deno.test 定义命名的（可选异步）测试用例，由 `deno test` 发现。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "`deno fmt` 的作用是什么？",
    "options": [
      "默认仅打印差异，在给定文件时从不写入",
      "按内置格式化（及 deno.json 的 fmt 设置）就地格式化代码，作用类似支持语言的 Prettier",
      "将 TypeScript 编译为 JavaScript",
      "像 deno check 一样检查类型"
    ],
    "correctIndex": 1,
    "explanation": "deno fmt 将支持的文件（TS/JS/JSON/Markdown/YAML 等）重写为项目的规范风格。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "deno 任务在哪里定义？",
    "options": [
      "只能写在 Makefile 中",
      "写在每个源文件中的注释里",
      "写在 deno.lock 中",
      "写在 deno.jsonc/deno.json 的 'tasks' 对象下；package.json 脚本也会被识别"
    ],
    "correctIndex": 3,
    "explanation": "deno.json 任务是 Deno 原生归属位置；迁移的项目也能使用 package.json 脚本。",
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
    "question": "Deno 支持哪种 Worker 类型？",
    "options": [
      "模块 Worker（创建 Worker 时需要 type: 'module'）",
      "不带 type 选项的经典 Worker",
      "跨源的 SharedWorker",
      "仅支持 Service Worker"
    ],
    "correctIndex": 0,
    "explanation": "Deno 要求模块 Worker，因此传入 Worker 脚本说明符时需带 { type: 'module' }。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "--allow-env=NAME 限定了什么？",
    "options": [
      "若值为空则允许全部变量",
      "仅写入受限，读取免费",
      "仅可访问所命名的环境变量",
      "Deno 版本字符串"
    ],
    "correctIndex": 2,
    "explanation": "限定的环境权限遵循最小权限原则，例如 --allow-env=PORT。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "`deno run main.ts` 与 `deno check main.ts` 有什么区别？",
    "options": [
      "check 比 run 执行更快",
      "run 执行（剥离类型，默认不做完整类型检查）；check 只做类型检查并在出错时以非零码退出",
      "run 执行前总是完整类型检查",
      "check 将 JavaScript 文件输出到磁盘"
    ],
    "correctIndex": 1,
    "explanation": "将执行与检查分离可保持编辑-运行循环快速；check 用于 CI/与编辑器一致的验证。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "JSR 包如何确定作用域？",
    "options": [
      "仅按文件系统文件夹名",
      "仅版本号标识包",
      "作用域只是可选的展示标签",
      "按作用域和名称，例如 @std/assert 或 @luca/cases，可选带版本和子路径"
    ],
    "correctIndex": 3,
    "explanation": "带作用域的名称（jsr:@std/assert@1）为包提供了命名空间，并允许带版本的子路径导入。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "--inspect 与 --inspect-brk 有什么区别？",
    "options": [
      "--inspect 在启动时暂停以等待调试器连接；--inspect-brk 还会在用户代码运行前的第一行停下",
      "它们是相同的别名",
      "--inspect-brk 无调试器也可运行",
      "两者都不影响启动"
    ],
    "correctIndex": 0,
    "explanation": "需要在任何代码执行前设置断点时使用 --inspect-brk。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Deno 如何执行 JavaScript？",
    "options": [
      "总是在 SpiderMonkey 上",
      "通过转译为 Python",
      "在 V8（与 Chrome/Node 相同）上，使用基于 Rust/tokio 的运行时事件循环和操作",
      "在 JVM Worker 中"
    ],
    "correctIndex": 2,
    "explanation": "Deno 将 V8 执行与提供文件/网络/进程操作的 Rust 主机配对，这些操作位于权限之后。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "`deno init` 的作用是什么？",
    "options": [
      "初始化 git 仓库",
      "在目标目录生成项目脚手架（deno.json、main.ts/入口点、测试存根）",
      "安装 Node.js",
      "仅生成锁文件"
    ],
    "correctIndex": 1,
    "explanation": "deno init 引导出一个开箱可运行的 Deno 项目布局。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "`deno add` 的作用是什么？",
    "options": [
      "全局安装到 DENO_DIR/bin",
      "添加 git 子模块",
      "手工编辑 deno.lock",
      "将包（jsr:、npm: 或 https:）添加到 deno.json/package.json 并更新锁文件"
    ],
    "correctIndex": 3,
    "explanation": "deno add 是以正确说明符和锁定方式引入依赖的受管理途径。",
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
    "question": "工作区成员如何声明？",
    "options": [
      "在根 deno.json 的 'workspace': { 'members': ['./packages/*'] } 中（通配符/文件模式）",
      "每个成员只需有 package.json",
      "成员从任意子文件夹自动发现",
      "根文件必须命名为 workspace.json"
    ],
    "correctIndex": 0,
    "explanation": "根配置中的成员通配符定义了工作区图。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "单独的 --allow-net 有何作用？",
    "options": [
      "仅允许监听 localhost 的 8000 端口",
      "授予对远程 URL 如文件的读取访问",
      "允许出站连接和获取远程资源所需的网络访问，受任何给定的主机限制约束",
      "对所有请求禁用 TLS 证书检查"
    ],
    "correctIndex": 2,
    "explanation": "--allow-net 控制 fetch 和连接等网络操作；可用 --allow-net=example.com 这类主机条目限定范围。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "deno.json 的 imports 字段提供什么？",
    "options": [
      "要运行的 npm 脚本列表",
      "导入映射，将 '@std/assert' 这类裸说明符映射到具体 URL 或路径",
      "TypeScript 编译器输出文件",
      "文件权限的替代品"
    ],
    "correctIndex": 1,
    "explanation": "deno.json（或 import_map.json）中的导入映射让裸说明符解析到特定模块，从而启用简短的依赖名。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "以 Deno 为核心的项目把 TypeScript compilerOptions 放在哪里？",
    "options": [
      "只能放在必需的 tsconfig.json 中",
      "放在每个 .ts 文件的注释里",
      "仅放在 package.json 的 'deno' 下",
      "放在 deno.json 的 'compilerOptions' 下，例如 strict 相关标志和 lib 设置"
    ],
    "correctIndex": 3,
    "explanation": "Deno 从 deno.json 读取 compilerOptions，也能自动检测已有的 tsconfig.json；以 Deno 为核心的项目把它们放在 deno.json 中。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Deno 如何运行已有的 Node.js 程序和 npm 包？",
    "options": [
      "通过其 Node 兼容层：npm: 导入、node: 内置模块、package.json 支持和 node_modules 选项",
      "对每个模块调用已安装的 Node 二进制",
      "仅当代码按 Deno 风格重写时",
      "自动将 CommonJS 转为 TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Deno 原生实现了 Node API 表面的大部分，因此许多 Node 程序和包无需改动即可运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Deno.serve 服务器监听端口需要哪种权限？",
    "options": [
      "用于端口号的 --allow-read",
      "--allow-env",
      "用于绑定和接受连接的 --allow-net（网络权限）",
      "无需权限；服务器不受此限制"
    ],
    "correctIndex": 2,
    "explanation": "监听套接字是网络操作，因此服务器以 --allow-net 运行，可选按地址限定范围。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "POST JSON 时通常如何向 fetch() 提供请求体？",
    "options": [
      "fetch(url, data) 作为第二个参数对象",
      "fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })",
      "手工向 Deno.Conn 写入",
      "fetch 仅支持 GET 请求"
    ],
    "correctIndex": 1,
    "explanation": "POST/PUT 请求传入包含 method、headers 和序列化 body 的初始化对象。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Deno.readDir(path) 返回什么？",
    "options": [
      "按字母排序的普通数组",
      "所有文件内容的拼接",
      "单个文件名字符串",
      "目录条目的异步可迭代对象（name、kind、isFile/isDirectory 标志）"
    ],
    "correctIndex": 3,
    "explanation": "readDir 异步产生 DirEntry 对象，让你增量处理大目录。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Deno 中 setTimeout 和 setInterval 如何工作？",
    "options": [
      "它们是标准 Web 定时器，返回可与 clearTimeout/clearInterval 一起使用的 id",
      "仅在使用 --unstable-timers 时存在",
      "它们像 sleep() 一样阻塞事件循环",
      "它们需要导入 node:timers"
    ],
    "correctIndex": 0,
    "explanation": "Deno 将平台定时器实现为普通 Web 全局；长定时器会让进程保持存活，除非被清除或有类似 unref 的处理。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Deno 测试中常用的断言来自哪里？",
    "options": [
      "无需导入的内置全局 assertEquals",
      "只允许 node:assert",
      "来自 JSR 上的 @std/assert，例如 assertEquals、assertThrows、assertExists",
      "断言由 deno fmt 生成"
    ],
    "correctIndex": 2,
    "explanation": "标准库（通过 jsr: 提供的 @std/assert）提供常用的断言辅助函数。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "jsr-publishing"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "项目 lint/fmt 规则和排除项配置在哪里？",
    "options": [
      "只能每次通过 CLI 标志传入",
      "在 deno.json 的 'lint' 和 'fmt' 下（如 rules.tags、options、exclude）",
      "在 Deno 要求的单独 .eslintrc.json 中",
      "仅写在每个源文件内部"
    ],
    "correctIndex": 1,
    "explanation": "deno.json 的 lint/fmt 配置段让编辑器、开发者和 CI 保持风格一致。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "脚本以 `deno run main.ts` 运行并调用 `await Deno.readTextFile('./log.txt')`。结果是什么？",
    "options": [
      "打印文件内容，因为读取总被允许",
      "在非交互式 shell 中无任何标志也会提示并允许",
      "自动创建空的 log.txt",
      "因未授予 --allow-read 而抛出 PermissionDenied"
    ],
    "correctIndex": 3,
    "explanation": "读取文件需要 --allow-read。没有该标志时调用会失败，通常附带建议要添加的标志。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "项目中磁盘上的文件是 math.ts、不存在导入映射时使用 `import { add } from './math.js'`，会发生什么？",
    "options": [
      "解析失败，因为 './math.js' 指向不存在的文件；Deno 期望 './math.ts'",
      "在所有情况下自动将 .js 改写为 .ts",
      "因为 Deno 会猜测扩展名，所以加载 math.ts",
      "从 npm 加载名为 math.js 的包"
    ],
    "correctIndex": 0,
    "explanation": "Deno 在相对说明符中使用真实文件扩展名；只有当 './math.js' 对应文件（或映射目标）存在时它才有效。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "给定 deno.json `{ \"tasks\": { \"dev\": \"deno run --watch main.ts\" } }`，如何启动 dev 任务？",
    "options": [
      "deno run dev",
      "npm run dev",
      "deno task dev",
      "deno dev main.ts"
    ],
    "correctIndex": 2,
    "explanation": "`deno task <name>` 运行 deno.json 的 tasks 中定义的命令。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "`import { readFileSync } from 'node:fs/promises'` 在 `deno run --allow-read main.ts` 下读取文件。为什么有效？",
    "options": [
      "因为 Deno 暗地里在下层运行 Node.js",
      "Deno 的 Node 层实现了 node:fs/promises，并受相同 --allow-read 权限约束",
      "因为 node: 导入绕过权限",
      "因为 fs/promises 有内置的 Deno 后备文件"
    ],
    "correctIndex": 1,
    "explanation": "node: 内置模块是 Deno 对 Node API 的实现，仍然受权限检查。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "`Deno.serve({ port: 8000 }, () => new Response('ok'))`——对 localhost:8000 的 GET 请求返回什么？",
    "options": [
      "HTTP 404，因为未定义路由",
      "重定向到 deno.json",
      "除非传入 --allow-all 否则报错",
      "HTTP 200，响应体为 'ok'"
    ],
    "correctIndex": 3,
    "explanation": "处理器对每个请求都返回 Response('ok')，而 Response 默认状态码为 200。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "健康网络下 `const res = await fetch('https://example.com'); console.log(res.status);` 打印什么（以 example.com 为例）？",
    "options": [
      "200",
      "URL 存在时打印 404",
      "在 await res.text() 之前什么也不打印",
      "同步抛出异常"
    ],
    "correctIndex": 0,
    "explanation": "响应头一到达 fetch 就解析完成；读取响应体前即可获得状态码。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "`const text = await Deno.readTextFile('./hello.txt');` 其中 hello.txt 内容为 `hi`（以 --allow-read 运行）时，text 是什么？",
    "options": [
      "字节组成的 Uint8Array",
      "永不解析的 Promise",
      "字符串 'hi'",
      "带有 .text 属性的对象"
    ],
    "correctIndex": 2,
    "explanation": "readTextFile 将 UTF-8 字节解码为字符串；readFile 则会返回 Uint8Array。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "`setTimeout(() => console.log('later'), 0); console.log('now');` 按什么顺序打印？",
    "options": [
      "later，然后 now",
      "now，然后 later",
      "仅打印 later；同步日志被推迟",
      "因为 0 无效而抛出异常"
    ],
    "correctIndex": 1,
    "explanation": "定时器回调在当前同步执行完成后、于后续宏任务中运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "给定 `Deno.test('adds', () => { assertEquals(1+1, 2); });`，运行器报告……",
    "options": [
      "因为 Deno.test 需要异步而总是失败",
      "仅打印断言值",
      "需要调用 main()",
      "若 assertEquals 不抛错则 'adds' 测试通过"
    ],
    "correctIndex": 3,
    "explanation": "assertEquals 不匹配时抛错；不抛错即表示测试通过。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "对未格式化的文件运行 `deno fmt --check file.ts` 时以什么码退出？",
    "options": [
      "非零状态码，报告该文件将被格式化/与规范不同",
      "状态码为零且照样重写文件",
      "删除该文件",
      "改为运行 lint"
    ],
    "correctIndex": 0,
    "explanation": "--check 在不修改文件的前提下验证格式，非常适合 CI。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "deno.json 含 `\"tasks\": { \"test\": \"deno test --allow-read\" }`。`deno task test` 做什么？",
    "options": [
      "运行 npm test",
      "编译 main.ts",
      "在 shell 中运行 `deno test --allow-read`",
      "列出名为 test 的任务"
    ],
    "correctIndex": 2,
    "explanation": "任务名映射到其配置的 shell 命令。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "testing"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "主线程：`worker.postMessage(41)`；Worker：`self.onmessage = e => self.postMessage(e.data + 1)`。主线程的 onmessage 接收……",
    "options": [
      "不变的 41",
      "42",
      "ErrorEvent",
      "在 worker.terminate() 之前什么也收不到"
    ],
    "correctIndex": 1,
    "explanation": "Worker 加一后回发，送达主线程时 evt.data === 42。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "`Deno.env.get('PORT')` 在 `deno run --allow-env main.ts` 下运行，shell 中 PORT=3000 时会打印……",
    "options": [
      "作为数字的 3000",
      "因字符串需先转换而打印 undefined",
      "没有 --allow-read 时抛错",
      "'3000'"
    ],
    "correctIndex": 3,
    "explanation": "环境变量值是字符串；需要运算时用 Number() 转换。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "main.ts 含 `const x: string = 42;` 并以普通 `deno run main.ts` 运行。会发生什么？",
    "options": [
      "代码运行（剥离类型）并打印/使用 42，因为 run 默认不做类型检查",
      "总是因类型错误在运行前失败",
      "提示修复该类型",
      "剥离标注的同时把值修正为字符串"
    ],
    "correctIndex": 0,
    "explanation": "类型错误不会阻止普通 deno run；用 deno check（或会检查的 deno test）来发现它们。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "导入 `jsr:@std/assert@1` 时，'@1' 部分表示……",
    "options": [
      "名为 '1' 的子路径",
      "名为 1 的作用域",
      "版本范围/主版本固定：@std/assert 的 1.x 版本",
      "重试次数"
    ],
    "correctIndex": 2,
    "explanation": "jsr: 说明符带有语义化版本范围；子路径跟在包名/版本之后。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "`deno run --inspect-brk --allow-read main.ts`——启动时发生什么？",
    "options": [
      "正常运行并自动打开 DevTools",
      "进程在执行主代码前暂停，等待调试器附加",
      "对 TS 文件忽略该标志",
      "仅在第一次出错后才附加"
    ],
    "correctIndex": 1,
    "explanation": "--inspect-brk 立即停下，使断点可在逻辑运行前设置。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "`console.log(Deno.args)` 以 `deno run main.ts a b` 运行时打印……",
    "options": [
      "['run', 'main.ts', 'a', 'b']",
      "['--allow-read']",
      "带命名标志的对象",
      "['a', 'b']"
    ],
    "correctIndex": 3,
    "explanation": "脚本之后的位置参数进入 Deno.args。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "`deno run --allow-net server.ts --port 9000`——程序从哪里读取 9000？",
    "options": [
      "Deno.args[0]，值为字符串 '9000'（脚本之后的参数）",
      "权限标志解析层",
      "仅 Node 风格的 process.argv[2]",
      "自动从 deno.json"
    ],
    "correctIndex": 0,
    "explanation": "脚本之后的参数是应用参数，不是 Deno CLI 标志。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "在全新项目中 `deno add jsr:@std/fs` 更新……",
    "options": [
      "仅 package.json",
      "~/.deno 下的全局安装",
      "deno.json（形如 'jsr:@std/fs@^1' 的 imports 条目）和 deno.lock",
      "仅更新 shell 历史"
    ],
    "correctIndex": 2,
    "explanation": "add 编辑项目配置和锁定，而非全局状态。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "根 deno.json 为 `{ \"workspace\": { \"members\": [\"./packages/*\"] } }`，packages/a 与 packages/b 各有 deno.json。在根目录 `deno info` 看见……",
    "options": [
      "仅根包",
      "成员为 a 和 b、共享解析/锁定的工作区",
      "因嵌套 deno.json 文件报错",
      "两个独立锁文件"
    ],
    "correctIndex": 1,
    "explanation": "通配符成员被发现并统一到根目录之下。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "给定 `deno run --allow-read=./data main.ts`，对 `Deno.readTextFile('./secret.txt')` 会发生什么？",
    "options": [
      "成功，因为任何 read 标志都允许每个路径",
      "成功但仅返回第一行",
      "在所有情况下都提示用户并自动授予访问",
      "被拒绝，因为 ./secret.txt 不在已授予的 ./data 路径内"
    ],
    "correctIndex": 3,
    "explanation": "限定的 read 权限仅涵盖 ./data；范围外的路径会抛出 PermissionDenied。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "`import { delay } from 'jsr:@std/async/delay'`——导入了什么方案和包？",
    "options": [
      "jsr: 方案，从 JSR 的 @std/async 包导入 delay 模块",
      "名为 jsr:@std/async 的 npm 包",
      "本地文件夹 jsr:@std 中的文件",
      "Node 内置模块"
    ],
    "correctIndex": 0,
    "explanation": "jsr: 是 Deno 的原生注册表方案；jsr:@std/async@1/delay（有锁文件固定时版本可选）从 JSR 解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "jsr-publishing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "deno.json 含 `{ \"compilerOptions\": { \"strict\": true } }` 及拼写错误的键 'strictt'。`deno check` 时会发生什么？",
    "options": [
      "拼写错误的键被当作 strict，一切通过",
      "Deno 拒绝读取含未知键的任何配置",
      "类型检查报告错误，配置可能对未知选项发出警告；拼写错误不会悄悄启用严格模式",
      "Deno 不可能开启严格模式"
    ],
    "correctIndex": 2,
    "explanation": "未知的 compilerOptions 没有魔法：拼写错误的键就是不生效（Deno 会对无法识别的与输出相关的选项发出警告）。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "`const chalk = (await import('npm:chalk@5')).default;`——加载了什么？",
    "options": [
      "名为 chalk@5 的本地文件",
      "通过 npm: 说明符加载的 npm 包 chalk 5 版，由 Deno 下载并缓存",
      "Node 内置 chalk 模块",
      "什么都没有；npm: 的动态导入不受支持"
    ],
    "correctIndex": 1,
    "explanation": "npm: 说明符同时适用于静态和动态导入，包括版本固定。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "`(req) => new Response(req.method === 'POST' ? 'posted' : 'nope', { status: req.method === 'POST' ? 201 : 405 })` 收到 GET。返回什么？",
    "options": [
      "状态 201，响应体 'posted'",
      "状态 200，响应体 'ok'",
      "处理器抛错，因为每个方法都需要 --allow-net",
      "状态 405，响应体 'nope'"
    ],
    "correctIndex": 3,
    "explanation": "三元表达式选择 GET 分支：状态 405、响应体 'nope'。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "执行 `const res = await fetch(url); await res.text();` 后，再次 `await res.text()` 会怎样？",
    "options": [
      "以 TypeError 拒绝，因为响应体已被消费",
      "从缓存再次返回完整响应体",
      "以文本形式返回状态码",
      "PermissionDenied 错误"
    ],
    "correctIndex": 0,
    "explanation": "Response 响应体是单次消费的流；若既需要文本又需要 JSON，读取前先调用 clone()。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "仅带 --allow-read 时运行 `await Deno.writeTextFile('./out.txt', 'hello');` 会怎样？",
    "options": [
      "写入文件，因为 read 蕴含 write",
      "向标准输出打印 'hello'",
      "抛出 PermissionDenied；需要 --allow-write",
      "把 out.txt 创建为目录"
    ],
    "correctIndex": 2,
    "explanation": "写入操作需要 --allow-write。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "`console.log(new TextEncoder().encode('A')[0])` 打印什么？",
    "options": [
      "'A'",
      "65",
      "0",
      "233"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder 将 'A' 进行 UTF-8 编码，得到字节 65。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "@std/assert 的 `assertEquals([1,2],[2,1])` 做什么？",
    "options": [
      "通过，因为集合忽略顺序",
      "返回 false 而不抛错",
      "先把两个数组排序",
      "因数组顺序重要而抛出断言错误"
    ],
    "correctIndex": 3,
    "explanation": "assertEquals 对数组做包含顺序的深相等比较，不匹配时抛错。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "`export const unused = 1;` 加上带 no-unused-vars 推荐规则的 lint 运行——函数中未使用的局部变量 `const x = 1;` 会触发……",
    "options": [
      "针对未使用变量的 lint 诊断",
      "deno check 总是给出的类型错误",
      "deno lint 自动删除",
      "什么也不触发；lint 忽略变量"
    ],
    "correctIndex": 0,
    "explanation": "deno lint 的推荐规则包含 no-unused-vars 风格的诊断。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "typescript"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "任务为 `\"dev\": \"deno run --watch --allow-net main.ts\"`。启动它会监视文件变化并重启，因为……",
    "options": [
      "deno task 默认总是监视",
      "监视模式是与 run 分离的任务运行器功能",
      "任务命令中向 deno run 传入了 --watch",
      "dev 这个名称自动启用了监视"
    ],
    "correctIndex": 2,
    "explanation": "监视行为来自任务字符串中嵌入的 deno run 标志。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "创建 `new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })`，在无任何标志的 `deno run main.ts` 下实例化时发生什么？",
    "options": [
      "成功，因为 Worker 不继承任何权限",
      "因缺少对 w.ts 的读取权限抛出 PermissionDenied；需要 --allow-read",
      "成功并打印 hello",
      "启动一个网络服务器"
    ],
    "correctIndex": 1,
    "explanation": "实例化本地 Worker 类似动态导入，需要读取权限。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "代码 `Deno.env.get('SECRET')` 仅带 `--allow-env=PORT` 运行（SECRET 未设置）会怎样？",
    "options": [
      "静默返回 undefined",
      "因读取免费而返回其值",
      "在所有 shell 中都提示用户",
      "因 SECRET 不在允许的环境集合中而抛出 PermissionDenied"
    ],
    "correctIndex": 3,
    "explanation": "限定范围的环境权限会拒绝列表外的名称。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "同一类型错误改用 `deno run --check main.ts` 执行。结果？",
    "options": [
      "先运行类型检查，程序在执行前以该错误非零退出",
      "运行并仅打印警告",
      "提示后运行",
      "在源码旁输出 main.js"
    ],
    "correctIndex": 0,
    "explanation": "--check（或 --check=all）以类型正确性为执行门槛。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "包的 deno.json 缺少 'exports'。用 deno publish 发布将……",
    "options": [
      "自动发布所有 .ts 文件",
      "在所有情况下静默默认 main.ts",
      "失败/警告，因为须为 JSR 消费者声明入口点",
      "改用 package.json 的 main"
    ],
    "correctIndex": 2,
    "explanation": "必须显式声明 exports，JSR 才能知道公开入口点。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "要给测试获得覆盖率，运行哪对命令？",
    "options": [
      "deno coverage main.ts（不运行测试）",
      "deno test --coverage=./cov，然后 deno coverage ./cov",
      "带覆盖率标志的 --inspect",
      "deno lint --coverage"
    ],
    "correctIndex": 1,
    "explanation": "覆盖率数据在测试执行期间产生，之后再报告。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "脚本：`console.log('hi'); Deno.exit(3); console.log('bye')`。输出和退出码是什么？",
    "options": [
      "打印两者，退出码为 0",
      "打印 'bye' 后以 3 退出",
      "退出码被忽略",
      "打印 'hi'，以码 3 退出，永不打印 'bye'"
    ],
    "correctIndex": 3,
    "explanation": "Deno.exit 立即以给定码终止。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "`deno eval \"1+2\"` 打印……",
    "options": [
      "3",
      "作为字符串的 '1+2'",
      "缺少入口文件时报错",
      "deno.json 的内容"
    ],
    "correctIndex": 0,
    "explanation": "eval 求值该表达式并打印其值。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "两个文件经导入映射 jsr:@std/assert@1 导入 '@std/assert'，锁文件固定 1.0.5。在全新克隆上运行 deno run，解析的版本是……",
    "options": [
      "忽略锁文件，从 JSR 取最新 1.x",
      "报错要求手动安装",
      "锁文件中的 1.0.5",
      "无论如何都使用本地缓存中的版本"
    ],
    "correctIndex": 2,
    "explanation": "锁文件使全新克隆可复现。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "成员 packages/foo 导入 'jsr:@scope/bar@'*，而 bar 是同工作区的兄弟成员 packages/bar。解析……",
    "options": [
      "在检查工作区之前先从 JSR 下载 bar",
      "在本地解析到工作区成员 bar",
      "失败；跨包导入需要先发布",
      "使用 node_modules 提升"
    ],
    "correctIndex": 1,
    "explanation": "工作区说明符在开发期间让成员在本地链接。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "代码中 `await Deno.permissions.query({ name: 'read', path: './a.txt' })` 返回 `{ state: 'granted' }`。这意味着什么？",
    "options": [
      "脚本现在应调用 revoke() 才能使用它",
      "权限仅在下次运行时才被授予",
      "文件确定存在于磁盘上",
      "当前进程已对该路径拥有读取权限"
    ],
    "correctIndex": 3,
    "explanation": "permissions.query 报告当前状态（'granted'、'denied' 或 'prompt'），不请求任何权限。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "deno.json 设置 `{ \"imports\": { \"@std/assert\": \"jsr:@std/assert@1\" } }` 时，`import { assertEquals } from '@std/assert'` 加载什么？",
    "options": [
      "导入映射所映射的模块：JSR 上的 @std/assert 第 1 版",
      "名为 @std/assert 的 npm 包",
      "什么都不加载；裸说明符在 Deno 中无效",
      "Node 内置 assert 模块"
    ],
    "correctIndex": 0,
    "explanation": "imports 字段是导入映射；裸说明符 '@std/assert' 被重写为已配置的 jsr: URL。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "deno.json 设置 `\"imports\": { \"#utils\": \"./src/utils.ts\" }`。`import { helper } from '#utils'` 加载什么？",
    "options": [
      "名为 #utils 的 npm 包",
      "Node 内置模块",
      "./src/utils.ts，按配置/项目根目录相对解析",
      "什么都不加载；#- 说明符无效"
    ],
    "correctIndex": 2,
    "explanation": "导入映射可将 #- 前缀说明符映射到本地文件，这是项目内部别名的常见模式。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "modules-and-imports"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "TypeScript 文件执行 `import _ from 'npm:lodash'`，lodash 不带类型且没有 @ts-types。`deno check` 如何假定？",
    "options": [
      "总是以 'cannot find module lodash' 报错",
      "该导入实质上是 any 类型，对其调用不被有意义地类型检查",
      "自动下载 @types/lodash",
      "从 JavaScript 实现推断完整类型"
    ],
    "correctIndex": 1,
    "explanation": "未带类型的 npm 导入在类型检查时默认为 any，直到 @ts-types 或 @types 依赖提供声明。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "typescript"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "在 Deno.serve 处理器中如何读取 JSON 请求体？",
    "options": [
      "不带 await 地用 data = req.body.json",
      "同步地 JSON.parse(req)",
      "来自 node:http 的 req.readJson()",
      "const data = await req.json();"
    ],
    "correctIndex": 3,
    "explanation": "Fetch Request 的请求体是单次使用的流；await req.json() 将请求体解析为 JSON。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "`await fetch('https://api.example.com/x', { method: 'POST', body: JSON.stringify({a:1}) })` 不带 content-type 头时会把请求体作为什么发送？",
    "options": [
      "字符串请求体，采用 fetch 默认近似 text/plain 的处理；服务器没有该头可能不会把它解析为 JSON",
      "因内容像 JSON 而自动设为 application/json",
      "完全不发送请求体；POST 请求体需要 FormData",
      "总是 application/x-www-form-urlencoded"
    ],
    "correctIndex": 0,
    "explanation": "fetch 不会嗅探 JSON 字符串请求体；对要求它的 API 须显式设置 content-type: application/json。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "`for await (const e of Deno.readDir('.')) console.log(e.name)`——条目按什么既定顺序访问？",
    "options": [
      "总是严格字母顺序",
      "总是逆字母顺序",
      "文件系统顺序，不保证字母顺序；若顺序重要请自行排序名称",
      "仅文件，目录被跳过"
    ],
    "correctIndex": 2,
    "explanation": "readDir 遵循操作系统目录枚举顺序，除非你排序。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "`const c = new AbortController(); c.abort(); await fetch('https://example.com', { signal: c.signal }).catch(e => console.log(e.name))` 打印什么？",
    "options": [
      "TypeError",
      "AbortError",
      "PermissionDenied",
      "什么都不打印；fetch 仍会完成"
    ],
    "correctIndex": 1,
    "explanation": "已中止的 signal 会立即以名为 AbortError 的错误拒绝 fetch。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "fetch-and-networking"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "测试注册了 setInterval 却从不清除。在默认 sanitizer 下，`deno test` 通常……",
    "options": [
      "总是静默通过",
      "在测试间自动清除所有定时器",
      "无诊断地无限挂起",
      "因泄漏定时器/操作报告清理器错误而失败"
    ],
    "correctIndex": 3,
    "explanation": "定时器清理器会标出泄漏的 interval，让测试自行清理。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "改代码后运行 `deno fmt`，重写了某个 .ts 文件的缩进/引号。源码行为改变了吗？",
    "options": [
      "无语义变化；仅规范化版式",
      "是，fmt 通过改写逻辑提升运行时性能",
      "fmt 总是删除注释",
      "fmt 将 TS 类型转译掉"
    ],
    "correctIndex": 0,
    "explanation": "格式化是保持语义的美化打印。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "typescript"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "任务命令如何通过 shell 执行？",
    "options": [
      "直接作为 argv，不带任何 shell 特性",
      "每个任务只能是一条 deno 子命令",
      "通过系统 shell（按平台决定 sh/cmd 语义），因此管道和 && 像 shell 命令一样工作",
      "在底下经由 node/npm"
    ],
    "correctIndex": 2,
    "explanation": "任务值是 shell 命令字符串，因此可链式组合、使用管道和环境变量赋值。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Worker 与主线程如何通信？",
    "options": [
      "通过共享全局变量",
      "通过结构化克隆消息：worker.postMessage / self.postMessage 与 onmessage 处理器",
      "仅通过磁盘上的文件",
      "通过对 localhost 的 HTTP 请求"
    ],
    "correctIndex": 1,
    "explanation": "消息传递在线程间克隆值；函数和 DOM 节点无法克隆。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Deno 项目如何从 .env 文件加载变量？",
    "options": [
      "Deno 从不读取 .env 文件",
      "只有 Node 项目读取 .env",
      "dotenv 需要构建步骤",
      "Deno 在 `deno run`/`deno test` 等（及 deno task）时自动加载 .env；也可用 std dotenv 辅助函数显式加载"
    ],
    "correctIndex": 3,
    "explanation": "除非禁用（--no-env / env 标志），Deno 会在 run/test/task 类命令中自动加载 .env。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Deno 类型检查器默认的严格程度是什么？",
    "options": [
      "默认严格模式（类似 tsc strict），并采用 Deno 的 lib 与 target 默认值",
      "宽松模式，一切都是 any",
      "编辑器默认完全不做任何检查",
      "仅在 Deno Deploy 内严格"
    ],
    "correctIndex": 0,
    "explanation": "Deno 开箱启用严格 TypeScript 检查；写错类型的代码会在编辑器和 deno check 中暴露。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "发布到 JSR 的 deno.json 必须包含什么？",
    "options": [
      "仅一个 main.ts 文件；元数据从 GitHub 读取",
      "带 publishConfig 的 package.json",
      "name 与 version 字段（例如 \"name\": \"@myscope/pkg\"、\"version\": \"1.0.0\"）和映射入口点的 exports",
      "为公开发布设置 Private=true"
    ],
    "correctIndex": 2,
    "explanation": "JSR 发布依赖 deno.json 的 name/version/exports；deno publish 会验证该包。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "`deno coverage` 报告什么？",
    "options": [
      "CPU 剖析",
      "从 `deno test --coverage` 运行中收集的行/函数覆盖率（lcov/文本输出）",
      "类型错误计数",
      "打包体积"
    ],
    "correctIndex": 1,
    "explanation": "覆盖率工具衡量测试执行了哪些行，从而指导测试改进。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Deno.exit(code) 做什么？",
    "options": [
      "先优雅排空服务器和 Promise",
      "仅退出当前 Worker",
      "返回必须 await 的 Promise",
      "立即以给定退出码终止进程（见文档的默认语义）"
    ],
    "correctIndex": 3,
    "explanation": "exit 是突兀的进程终止；优雅关闭应让事件循环自然排空。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "workers"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "`deno cache` 做什么？",
    "options": [
      "为给定入口点下载/缓存依赖而不运行它们",
      "清缓存（那是别处的 deno cache --reload 语义）",
      "编译为二进制",
      "带覆盖率运行测试"
    ],
    "correctIndex": 0,
    "explanation": "预缓存可加快冷启动和 CI 镜像构建。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "deno.lock 保证什么？",
    "options": [
      "代码经病毒扫描",
      "远程文件永远逐字节不变",
      "可复现解析：每次安装/运行都用相同的图版本（在 CI 中可用 --frozen 风格工作流验证）",
      "类型正确性"
    ],
    "correctIndex": 2,
    "explanation": "锁定固定版本/哈希，使构建可复现且可防篡改。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "工作区成员共享锁文件吗？",
    "options": [
      "每个成员有独立锁文件",
      "是，根 deno.lock 固定整个工作区的依赖",
      "成员不能共享依赖",
      "锁文件按文件分隔"
    ],
    "correctIndex": 1,
    "explanation": "单个根锁文件让单仓库构建保持可复现。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "文件权限如何限定到文件系统的一部分？",
    "options": [
      "权限无法限定，只能全有全无",
      "用 --allow-read=all-files",
      "限定只能通过 Deno.permissions.request()",
      "在标志中传入路径，例如 --allow-read=./data 或 --allow-read=/tmp/demo.txt"
    ],
    "correctIndex": 3,
    "explanation": "细粒度权限标志接受路径或主机，因此 `--allow-read=./data` 允许读取该目录下并拒绝其他路径。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "import.meta.url 在 Deno 模块中如何表现？",
    "options": [
      "它是当前模块文件的 URL，适合解析附近文件和 Worker",
      "它总是 deno.json 的 URL",
      "它包含进程启动时的 CLI 标志",
      "它仅在浏览器中定义"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.url 遵循 Web 标准：每个模块都知道自己的 URL，new URL('./x', import.meta.url) 以其为基准相对解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "workers"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "deno.json 中的 'imports' 字段做什么？",
    "options": [
      "列出 main.ts 运行前要导入的文件",
      "声明要全局安装的 npm 包",
      "导入映射，把裸说明符映射到 URL 或路径",
      "限制哪些模块根本不能导入"
    ],
    "correctIndex": 2,
    "explanation": "imports 导入映射让项目能用 '@std/assert' 这类短名，它们解析到具体的 jsr:、npm: 或 https: 说明符。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "modules-and-imports"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "为什么 Node 库在 Deno 下运行时可能需要 --allow-* 权限？",
    "options": [
      "Node 库完全忽略权限",
      "因为 Deno 的权限模型仍门控库所使用的文件系统、网络、环境和子进程等能力",
      "权限仅适用于 TypeScript 文件",
      "npm 包总是以 --allow-all 运行"
    ],
    "correctIndex": 1,
    "explanation": "兼容性并不移除沙箱：Node 风格的文件系统或网络调用仍要对照已授予权限检查。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Deno.serve 返回什么？",
    "options": [
      "仅返回纯数字的端口号",
      "服务器停止时解析的 Promise",
      "什么都不返回；无句柄地永久阻塞",
      "服务器对象（Deno.HttpServer / 类 Server），带有 addr 等属性和 shutdown() 方法"
    ],
    "correctIndex": 3,
    "explanation": "serve 返回可暴露绑定地址和 shutdown() 的句柄，便于在测试和嵌入场景中优雅终止。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "为什么 fetch() 即使访问有效 URL 也可能拒绝？",
    "options": [
      "DNS 失败、连接被拒或 TLS 问题等网络错误会拒绝该 Promise",
      "因为 HTTP 404 响应会拒绝 fetch",
      "因为 HTTPS 的 fetch 需要 --allow-read",
      "因为 Deno 中的 fetch 是同步的"
    ],
    "correctIndex": 0,
    "explanation": "fetch 仅在网络层失败时拒绝；HTTP 状态正常解析并设置 res.status。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "为何对特大文件倾向流式处理（Deno.open/read、逐块迭代）？",
    "options": [
      "流式处理对小文件总是更快",
      "readTextFile 无法读取超过 1 KB 的文件",
      "它以逐块处理而非整文件载入来限定内存使用",
      ".txt 文件必须用流"
    ],
    "correctIndex": 2,
    "explanation": "分块读取避免把整个文件保存在内存中，这对大输入很重要。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "AbortController 提供什么？",
    "options": [
      "强行杀死整个进程",
      "AbortSignal，可协作地取消 fetch 请求、定时器辅助函数和其他异步操作",
      "替代所有代码周围的 try/catch",
      "授予权限"
    ],
    "correctIndex": 1,
    "explanation": "把 signal 传给 fetch（或 std 异步辅助函数）即可让调用方取消工作；已中止的操作以 AbortError 拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "fetch-and-networking"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "`deno test` 默认发现哪些文件命名模式？",
    "options": [
      "仅字面名为 test.ts 的文件",
      "项目中每个 .ts 文件",
      "仅 tests/ 文件夹下的文件",
      "以 _test.ts/_test.js 结尾和 *.test.ts/*.test.js 的文件（及 testdata 规则等）"
    ],
    "correctIndex": 3,
    "explanation": "发现遵循 *_test.* / *.test.* 约定，因此普通 `deno test` 就能找到你的套件。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "deno-json"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "deno lint 能使用自定义 lint 规则吗？",
    "options": [
      "能，通过 lint 插件（不稳定的 lint 插件支持）及推荐/仓库规则集",
      "任何形式的自定义规则都不可能",
      "自定义规则需要用 ESLint 替换 deno lint",
      "插件作为 deno fmt 的一部分运行"
    ],
    "correctIndex": 0,
    "explanation": "Deno 支持 lint 插件，在内置规则之外增加项目专属规则。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "不带参数的 `deno task` 做什么？",
    "options": [
      "自动运行第一个任务",
      "因缺少任务名而报错",
      "列出为项目定义的可用任务",
      "启动开发服务器"
    ],
    "correctIndex": 2,
    "explanation": "裸 `deno task` 打印可用任务名，方便发现。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Worker 与主线程共享内存/全局状态吗？",
    "options": [
      "共享；全局自动共享",
      "不共享；每个 Worker 有自己的全局作用域和事件循环",
      "仅 `var` 全局共享",
      "SharedArrayBuffer 是默认共享机制"
    ],
    "correctIndex": 1,
    "explanation": "隔离是重点：状态必须通过消息（或显式共享缓冲区）发送。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "DENO_DIR 用途是什么？",
    "options": [
      "设置工作目录",
      "是权限标志",
      "命名主入口文件",
      "覆盖 Deno 存储缓存（模块、npm 缓存等）的目录"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR 可迁移全局缓存，适合 CI 和沙箱环境。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Deno 中未带类型的 JS 模块如何处理声明文件？",
    "options": [
      "通过 JS 文件中的 @ts-self-types 或导入处的 @ts-types 指向 .d.ts",
      "Deno 像 tsc 那样自动挑选同级 .d.ts 文件",
      "类型永远不能赋给 JS 导入",
      "只有 JSR 包可附带类型"
    ],
    "correctIndex": 0,
    "explanation": "与 tsc 不同，Deno 不猜测同级 .d.ts 文件；需由你指明类型在哪。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "`deno publish` 做什么？",
    "options": [
      "部署到 Deno Deploy 生产环境",
      "把一切打包为单个 JS 文件供 npm 使用",
      "类型检查、lint、试运行，并把 deno.json 描述的包发布到 JSR（用 --dry-run 预览）",
      "把代码推送到 GitHub"
    ],
    "correctIndex": 2,
    "explanation": "deno publish 先运行检查，再准备并上传包到 JSR。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "cli-tooling"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Deno 中如何收集覆盖率？",
    "options": [
      "覆盖率总是开启、没有标志",
      "deno test --coverage 以插桩方式运行测试，然后 `deno coverage <dir>` 打印报告（可选 lcov）",
      "仅代码中手工计数有效",
      "覆盖率需要外部 Istanbul 配置"
    ],
    "correctIndex": 1,
    "explanation": "内置覆盖率与测试运行器集成，并输出标准报告。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Deno 进程何时自然退出？",
    "options": [
      "主脚本同步代码结束后立即退出",
      "仅在调用 Deno.exit 时退出",
      "第一个 Promise 解析时退出",
      "事件循环没有待处理工作（定时器、服务器、操作）保持其存活时退出"
    ],
    "correctIndex": 3,
    "explanation": "待处理的服务器/定时器让进程保持存活，这正是测试 sanitizer 标记泄漏的原因。",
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
    "question": "`deno eval` 做什么？",
    "options": [
      "求值命令行传入的 JavaScript/TypeScript 表达式/字符串并打印结果",
      "求值性能基准",
      "运行项目测试套件",
      "编译 deno.json"
    ],
    "correctIndex": 0,
    "explanation": "deno eval 适合快速的一次性表达式（按需授权限）。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Deno 中的 vendoring（`deno vendor`）是什么？",
    "options": [
      "把依赖上传到 JSR",
      "全局安装 npm",
      "把依赖源码复制到本地 vendor/ 目录，使运行无需网络/缓存",
      "删除缓存"
    ],
    "correctIndex": 2,
    "explanation": "vendoring 适合离线/隔离构建；deno.json 指向 vendor 映射。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "工作区成员如何以包的形式相互依赖？",
    "options": [
      "仅通过跨包相对文件导入",
      "通过 jsr: 工作区说明符/工作区包名在本地解析（计划/链接语义）",
      "手工通过 npm link",
      "它们不能相互依赖"
    ],
    "correctIndex": 1,
    "explanation": "工作区成员说明符在未先发布的情况下解析到兄弟包。",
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
    "question": "缺少所需权限的代码尝试受保护操作、且没有提示能授权时，会发生什么？",
    "options": [
      "静默以简化功能运行",
      "自动以 --allow-all 重启",
      "无错误地返回 undefined",
      "抛出 PermissionDenied 错误（较新 API 中为名为 NotAllowedError 的 DOMException）"
    ],
    "correctIndex": 3,
    "explanation": "被拒绝的权限操作会以权限错误大声失败，程序可捕获它，但并不会偷偷成功。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "'lodash' 或 '@std/assert' 这类裸说明符在 Deno 中是什么？",
    "options": [
      "没有方案或路径前缀的说明符，必须通过导入映射、jsr:/npm: 简写处理或 package.json 依赖解析",
      "当前目录中同名的文件",
      "Deno 从 example.com 获取的 URL",
      "总会抛错的无效导入"
    ],
    "correctIndex": 0,
    "explanation": "裸说明符经导入映射和依赖配置解析，而不是作为相对路径解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Deno 如何为嵌套文件夹中的文件定位配置？",
    "options": [
      "仅读取当前目录的 deno.json",
      "每次都必须用标志传入配置",
      "从文件（或工作目录）向上搜索最近的 deno.json / deno.jsonc / package.json",
      "合并整个磁盘上的每个 deno.json"
    ],
    "correctIndex": 2,
    "explanation": "Deno 通过向上遍历目录发现配置，因此嵌套项目可有自己的 deno.json。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "package.json 在 Deno 项目中的作用是什么？",
    "options": [
      "被忽略并导致错误",
      "它可声明 Deno 读取并遵从的 npm 依赖和脚本",
      "它取代 main.ts 成为入口点",
      "它存储 Deno 权限标志"
    ],
    "correctIndex": 1,
    "explanation": "Deno 读取 package.json 中的依赖和脚本，因此混合 Node/Deno 项目可运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "deno-json"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Deno.serve 中请求体和响应如何建模？",
    "options": [
      "仅用类似 Node res.write 的回调式分块写入",
      "仅允许 JSON 字符串作为请求体",
      "响应必须先写入文件",
      "使用标准 Web 流和 BodyInit 值：字符串、Uint8Array、Blob、URLSearchParams、FormData 和 ReadableStream"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve 说 Fetch 标准，因此响应体可以是任意 BodyInit，包括流。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "相对于 fetch，Deno.connect 用于什么？",
    "options": [
      "原始 TCP/UDP 连接（以及经 connectTls 的 TLS），而 fetch 说 HTTP",
      "提供 HTTP 请求",
      "通过网络读取文件",
      "解析 jsr: 说明符"
    ],
    "correctIndex": 0,
    "explanation": "Deno.connect 提供底层套接字访问；应用级 HTTP 在客户端通常用 fetch、在服务端用 Deno.serve。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Deno 中的标准 Web Streams 模型是什么？",
    "options": [
      "仅回调分块事件，像老式 Node 流",
      "流仅存在于 HTTP",
      "带读取器/写入器的 ReadableStream/WritableStream/TransformStream，与 Fetch 请求体兼容",
      "Deno 用同步读取取代流"
    ],
    "correctIndex": 2,
    "explanation": "Deno 实现了 fetch 和 Deno.serve 使用的 WHATWG 流 API，并支持异步迭代。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Deno 中哪些 API 在字符串与 UTF-8 字节之间转换？",
    "options": [
      "所有转换都需要 Buffer.from",
      "TextEncoder（字符串到 Uint8Array）和 TextDecoder（字节到字符串）",
      "JSON.stringify 处理字节",
      "只有 node:util 的 TextEncoder 存在，无全局版本"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder/TextDecoder 是在文本与字节间转换的标准 Web 方式。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Deno 测试能是异步的吗？",
    "options": [
      "不能；测试函数必须同步",
      "异步测试需要特殊标志",
      "异步步骤需要 node:test 同步 API",
      "能；Deno.test 回调可返回 Promise，运行器会等待它们"
    ],
    "correctIndex": 3,
    "explanation": "运行器会等待异步测试函数，从而支持 fetch、文件系统和服务器测试。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "deno lint 的推荐规则与格式化有何不同？",
    "options": [
      "lint 发现正确性/风格异味（如 no-unused-vars）；fmt 仅规范化版式",
      "lint 默认在所有情况下也改写空白",
      "fmt 报告未使用变量",
      "毫不相干；它们是分工独立的概念"
    ],
    "correctIndex": 0,
    "explanation": "lint 是语义/风格诊断；fmt 是确定性的美化打印——团队两者都运行。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "一个任务能依赖另一个任务吗？",
    "options": [
      "仅通过 deno.json 的 dependsOn 字段",
      "任务不能调用其他任务",
      "能，在任务命令内调用 `deno task <other>`（经 shell 组合）",
      "依赖需要单独的类 make 工具"
    ],
    "correctIndex": 2,
    "explanation": "组合通过在任务字符串内调用 deno task 来完成。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Deno 中 Worker 默认拥有什么权限？",
    "options": [
      "Worker 总是得到 --allow-all",
      "除非通过 deno.permissions 的 Worker 选项加以限制，否则继承主线程权限",
      "Worker 从来没有任何权限",
      "权限仅在 Worker 文件中设置"
    ],
    "correctIndex": 1,
    "explanation": "模型是继承并可选择限制（包括 'none' 或细粒度列表）。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "应如何向 Deno 程序提供机密？",
    "options": [
      "硬编码在 deno.json 任务中",
      "以字符串字面量写在 main.ts 中",
      "写在 README 注释中",
      "通过环境变量（来自宿主/CI/本地 .env），绝不硬编码在被提交的源码中"
    ],
    "correctIndex": 3,
    "explanation": "环境变量让机密远离版本控制；.env 文件本身也不应被提交。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "deno-json"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "运行时 Deno 支持哪些需要代码生成的 TypeScript 特性？",
    "options": [
      "影响运行时的特性如枚举和命名空间可用，因为 Deno 是转译而非仅擦除类型",
      "仅支持可擦除语法，枚举会失败",
      "枚举需要 --unstable-ts 标志",
      "Deno 禁止命名空间"
    ],
    "correctIndex": 0,
    "explanation": "Deno 运行完整的 TypeScript 语义，不像 Node 的某些特性仅剥离类型模式。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "为何 JSR 要求包带 TypeScript 类型？",
    "options": [
      "仅为生成文档",
      "在 JSR 上类型只是可选装饰",
      "JSR 包以 TypeScript 为先：已发布模块必须类型检查并附带声明，使消费者拿到类型",
      "JSR 自动把 JS 转为 TS"
    ],
    "correctIndex": 2,
    "explanation": "要求类型让生态端到端保持带类型，在发布时检查。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Deno 中能调试 Worker 吗？",
    "options": [
      "Worker 完全无法调试",
      "能；使用调试标志时 Worker 作为独立的检查目标/线程出现",
      "只能添加 console.log postMessage 跟踪",
      "Worker 自动合并到父级的调试器中运行"
    ],
    "correctIndex": 1,
    "explanation": "现代 Deno 将每个 Worker 暴露为独立的调试目标/线程。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "workers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Deno 中的不稳定特性是什么？",
    "options": [
      "仅存在于 Deno Deploy 的特性",
      "浏览器中没有的任何东西",
      "带额外文档的稳定 API",
      "位于 --unstable-* 标志（或 deno.json 不稳定列表）之后、可无通知更改的预览 API"
    ],
    "correctIndex": 3,
    "explanation": "不稳定标志选择加入尚未稳定的表面；生产代码应把它们当作移动目标。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "`deno compile` 产出什么？",
    "options": [
      "把脚本和运行时打包起来的独立可执行二进制",
      ".js 文件组成的 dist 文件夹",
      "npm 压缩包",
      "Docker 镜像"
    ],
    "correctIndex": 0,
    "explanation": "编译后的二进制无需安装 Deno 即可运行，并遵守你在运行时烘焙/授予的相同权限默认。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Deno 缓存与默认 node_modules 有何不同？",
    "options": [
      "Deno 总是创建与 npm 相同的 node_modules",
      "根本没有缓存；每次运行都下载",
      "模块/npm 包位于全局缓存（DENO_DIR）；出现 package.json 或 nodeModulesDir 设置时才有 node_modules",
      "缓存默认在项目内"
    ],
    "correctIndex": 2,
    "explanation": "全局缓存模式保持项目干净，同时在需要时支持 node_modules 互操作。",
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
    "question": "工作区根目录可共享什么配置？",
    "options": [
      "仅根 README",
      "根目录定义的任务、编译器选项、lint/fmt 设置和导入映射按发现/合并规则应用",
      "什么都不能；成员配置完全隔离",
      "deno run 的权限（那些仍是 CLI 标志）"
    ],
    "correctIndex": 1,
    "explanation": "根配置减少各成员的重复，而最近配置的发现规则仍适用。",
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
    "question": "任务命令 `deno lint && deno fmt --check` 在 lint 阶段失败。fmt 部分会怎样？",
    "options": [
      "两部分始终都会运行",
      "fmt 会自动先运行",
      "该任务会重试 lint 三次",
      "不会运行，因为 && 在退出码非零时会短路"
    ],
    "correctIndex": 3,
    "explanation": "Shell 的 && 语义在此适用：命令失败会中断后续链条（退出码向上透传）。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "用 deno: { permissions: 'none' } 创建的 Worker 尝试调用 Deno.readTextFile。结果如何？",
    "options": [
      "Worker 内部出现 PermissionDenied",
      "无论如何都会从父线程继承读取权限",
      "它通过主线程代理读取",
      "Worker 根本无法被创建"
    ],
    "correctIndex": 0,
    "explanation": "permissions: 'none' 移除了该 Worker 的全部能力。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "项目根目录的 .env 文件包含 `PORT=8080`，main.ts 通过 deno run --allow-env 运行并调用 Deno.env.get('PORT')。结果如何？",
    "options": [
      "undefined；.env 仅供 Node 使用",
      "错误：不允许使用 .env",
      "'8080'，因为 Deno 会自动加载 .env（除非将其禁用）",
      "'PORT=8080'，包含键名"
    ],
    "correctIndex": 2,
    "explanation": "自动加载的 .env 值会填充进程的环境变量。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "在干净项目上运行 `deno check`，其退出码是多少？",
    "options": [
      "1",
      "0",
      "2",
      "它会打印所有文件并以 124 退出"
    ],
    "correctIndex": 1,
    "explanation": "成功时退出码为 0；失败时为非零，适合用作 CI 门禁。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "`deno publish --dry-run` 的作用是什么？",
    "options": [
      "部署一台演练服务器",
      "删除本地包",
      "发布到 npm 而非 JSR",
      "运行发布检查并展示将要发布的内容，但不上传"
    ],
    "correctIndex": 3,
    "explanation": "演练运行会安全地验证并预览发布内容，然后再正式提交。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "cli-tooling"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "一个失败测试的堆栈显示 util.ts 第 12 行，但错误出在调用它的 main.ts 第 3 行。该堆栈表明……",
    "options": [
      "异常源自 util.ts:12，由 main.ts:3 调用而来",
      "只有 main.ts 重要",
      "行号是剥离类型后的 JS 偏移量",
      "TypeScript 堆栈是伪造的"
    ],
    "correctIndex": 0,
    "explanation": "沿着堆栈从最内层帧向外追踪，即可找到调用点。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "脚本设置了 60 秒的 setInterval，并执行到了顶层代码末尾。进程行为如何？",
    "options": [
      "顶层代码执行完后立即退出",
      "默认 1 秒后退出",
      "只要未被终止或清除，它就会持续存活并触发定时器，因为未完成的定时器会保持事件循环忙碌",
      "会自动使用 Node 风格的 unref"
    ],
    "correctIndex": 2,
    "explanation": "存活的定时器/套接字属于待处理工作，会阻止自然退出。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "`deno check main.ts` 因类型错误以 1 退出。`deno run main.ts`（同一个文件）会……",
    "options": [
      "运行前也会以 1 退出",
      "仍会运行程序，因为普通 run 只是擦除类型而不做完整检查",
      "在 check 通过之前永不运行 .ts 文件",
      "提示修复类型错误"
    ],
    "correctIndex": 1,
    "explanation": "run 与 check 各司其职：check 是门禁，run 是执行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "typescript"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "网络不可用，但依赖已缓存。`deno run main.ts`……",
    "options": [
      "离线时始终失败",
      "只会重新下载响应头",
      "需要 --allow-net 豁免",
      "可利用缓存运行已下载的模块"
    ],
    "correctIndex": 3,
    "explanation": "已缓存的依赖图可离线运行；未缓存的新说明符则会失败。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "在工作区根目录运行 `deno test` 会发现……",
    "options": [
      "各工作区成员中的测试（受配置/排除规则约束）",
      "仅根目录下的 *_test.ts 文件",
      "仅第一个成员中的测试",
      "什么都不发现；工作区禁用了测试发现"
    ],
    "correctIndex": 0,
    "explanation": "从根目录调用会覆盖整个工作区依赖图，成员也可单独运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "testing"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "程序以 `--allow-net=api.example.com` 运行，并请求 `https://other.example.com/data`。会发生什么？",
    "options": [
      "请求成功，因为只要带任意值的 --allow-net 就允许所有主机",
      "主机列表只影响服务器，不影响 fetch",
      "请求因权限错误失败，因为该主机不在允许列表中",
      "请求会自动重定向到 api.example.com"
    ],
    "correctIndex": 2,
    "explanation": "按主机限定的网络权限只允许列出的主机，其他主机被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "`const mod = await import('./lazy.ts'); console.log(typeof mod.default);` —— lazy.ts 何时加载？",
    "options": [
      "在解析阶段、任何顶层代码运行之前",
      "在动态 import() 调用执行时，而不是文件初次启动时",
      "仅当传入 --allow-net 时",
      "永远不会，Deno 不支持动态导入"
    ],
    "correctIndex": 1,
    "explanation": "动态 import() 按需加载模块，从而实现代码拆分与懒加载。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "在工作区中，成员文件夹有自己的 deno.json（含任务），根目录也有一份。在成员文件夹内运行 `deno task build` 会用哪一套任务？",
    "options": [
      "始终使用根目录 deno.json 的任务，成员任务被忽略",
      "两套任务合并，冲突时根目录优先",
      "报错，因为两个 deno.json 不能共存",
      "最近的 deno.json 的任务（即成员的任务），工作区配置按 Deno 的发现规则叠加应用"
    ],
    "correctIndex": 3,
    "explanation": "配置发现使用最近的 deno.json，工作区则有意地叠加成员配置。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "项目有 package.json，其中 `\"scripts\": { \"test\": \"echo hi\" }\"`。运行 `deno task test` 会怎样？",
    "options": [
      "它会运行 package.json 脚本中的命令",
      "它会报错，因为任务只能来自 deno.json",
      "它会对 *_test.ts 文件运行 deno test",
      "它先把项目转换成 deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Deno 的 task 同样支持 package.json 脚本，便于从 Node 项目迁移。",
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
    "question": "处理器执行 `return new Response(null, { status: 204 })`。客户端会收到什么？",
    "options": [
      "状态为 200，响应体为 'null'",
      "自动生成的 JSON 错误载荷",
      "204 No Content，响应体为空",
      "重定向到 /"
    ],
    "correctIndex": 2,
    "explanation": "状态 204 表示无内容；null 响应体正好产生这一结果。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "向不在 --allow-net=example.com 列表中的主机发起 fetch 会抛出什么错误？",
    "options": [
      "主机返回的 HTTP 403 响应",
      "权限错误（NotAllowedError/PermissionDenied），且在发送任何请求之前抛出",
      "仅 DNS TypeError",
      "它会静默使用代理"
    ],
    "correctIndex": 1,
    "explanation": "权限检查先在本地进行：被拒绝的主机根本不会到达网络。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "`const bytes = await Deno.readFile('./img.png'); console.log(bytes instanceof Uint8Array)` 会打印什么？",
    "options": [
      "false；它返回字符串",
      "false；它返回 Blob",
      "它会打印解码后的图片文本",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "readFile 以 Uint8Array 形式返回原始字节；readTextFile 才是字符串版本。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "`new URLSearchParams('a=1&b=two').get('b')` 返回什么？",
    "options": [
      "'two'",
      "'b=two'",
      "null",
      "['two']"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams 把查询字符串解析成键值访问接口。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "如何只运行名称匹配某个模式的测试？",
    "options": [
      "用 deno test --only-name adds",
      "在测试文件里用 grep",
      "用 deno test --filter 'adds'（按名称子串/正则筛选）",
      "仅设置环境变量 DENO_FILTER"
    ],
    "correctIndex": 2,
    "explanation": "--filter 按名称选取测试，能加快聚焦运行的速度。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "文件代码空格格式混乱，现运行 `deno lint file.ts`（不带修复标志）。运行后磁盘上的文件……",
    "options": [
      "会被自动重新格式化",
      "保持不变；lint 只报告诊断信息",
      "若 lint 失败则被删除",
      "会被转换成 .js"
    ],
    "correctIndex": 1,
    "explanation": "Lint 不改写格式；那是 deno fmt 的职责。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "在有 dev/build/test 任务的项目里运行 `deno task`（不带参数），会打印什么？",
    "options": [
      "立即运行 dev",
      "报错并列出缺失的 deno.json",
      "deno.lock 的内容",
      "已定义任务名称的列表"
    ],
    "correctIndex": 3,
    "explanation": "不带参数的 deno task 是用来发现和列出任务的命令。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Worker 正在计算时调用 `worker.terminate()`，会怎样？",
    "options": [
      "立即停止 Worker 线程",
      "排队发送一条优雅收尾消息",
      "重启 Worker",
      "关闭主线程"
    ],
    "correctIndex": 0,
    "explanation": "terminate() 是粗暴终止：Worker 不完成当前工作就立即停下。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "MISSING 未设置时，`Deno.env.has('MISSING')` 返回……",
    "options": [
      "undefined",
      "抛出 NotFound",
      "false",
      "空字符串"
    ],
    "correctIndex": 2,
    "explanation": "has() 是布尔型的存在性检查；get() 对缺失项返回 undefined。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "JS 文件 add.js 带有 `// @ts-check`，并把字符串变量重新赋值为数字。`deno check add.js` 会怎样？",
    "options": [
      "始终忽略 .js 文件",
      "为该文件报告类型错误",
      "报错，因为 @ts-check 仅限 Node",
      "运行 add.js"
    ],
    "correctIndex": 1,
    "explanation": "@ts-check 注释会让 JS 文件 opt-in 类型检查。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "用 `deno add jsr:@std/async` 添加依赖会更新什么？",
    "options": [
      "仅 package.json 的 dependencies",
      "一次全局 npm install",
      "node_modules/.bin",
      "deno.json 的 imports/dependencies 和锁文件，其中记录了解析后的 jsr: 说明符"
    ],
    "correctIndex": 3,
    "explanation": "deno add 会自动管理 deno.json（npm 项目中为 package.json）并生成锁文件。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "清除缓存后离线导入模块失败，报错 'Cannot find module https://...'。首先运行哪个诊断命令？",
    "options": [
      "deno info main.ts，查看解析结果与缓存状态",
      "deno fmt main.ts",
      "deno publish --dry-run",
      "添加 --allow-all"
    ],
    "correctIndex": 0,
    "explanation": "Info 会揭示 Deno 解析了什么、到哪里查找过，从而区分网络问题与说明符问题。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "modules-and-imports"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "在 --allow-run 下运行 `const out = await new Deno.Command('echo', { args: ['hi'] }).output(); console.log(new TextDecoder().decode(out.stdout).trim())`，会打印……",
    "options": [
      "抛出错误，因为 Deno.Command 在 Deno 2 中已被移除",
      "打印退出码 0",
      "hi",
      "需要 --allow-all"
    ],
    "correctIndex": 2,
    "explanation": "Deno.Command 是当前的子进程 API；output() 解析为包含 status/stdout/stderr 的结果。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "部署前运行 `deno cache main.ts` 会做什么？",
    "options": [
      "执行 main.ts 的顶层代码",
      "把 main.ts 的依赖图预下载到缓存",
      "仅做类型检查",
      "短暂启动服务器"
    ],
    "correctIndex": 1,
    "explanation": "预热缓存可避免受限/离线部署时首次运行还要下载。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "`deno vendor` 之后，再用离线风格的已 vendored 配置运行，应用会依赖……",
    "options": [
      "仍然依赖全局缓存",
      "运行时的 npm 注册表",
      "JSR 服务器",
      "vendor/ 目录中的副本，而不是网络/缓存"
    ],
    "correctIndex": 3,
    "explanation": "Vendoring 把依赖源码搬进仓库，保证构建可复现、自给自足。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "某个成员的 deno.json 把 fmt lineWidth 设置为与根目录不同的值。在成员内运行 deno fmt 用的是……",
    "options": [
      "成员的（最近的）fmt 设置",
      "始终使用根目录设置",
      "合并时取更大的宽度",
      "配置冲突时报错"
    ],
    "correctIndex": 0,
    "explanation": "对于某文件所属项目的上下文，最近的配置优先。",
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
    "question": "终端里没有 --allow-env 标志时调用 `Deno.permissions.request({ name: 'env' })`，可能发生什么？",
    "options": [
      "始终解析为 granted",
      "始终抛出 TypeError",
      "提示用户，用户批准时才解析为 granted",
      "编辑 deno.json 永久添加该权限"
    ],
    "correctIndex": 2,
    "explanation": "request() 在交互会话中可能提示用户；结果取决于用户回答，非交互运行时可能解析为 denied。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "在 /home/app/main.ts 里执行 `console.log(import.meta.resolve('./worker.ts'))`，会打印什么类型的值？",
    "options": [
      "原样返回相对字符串 './worker.ts'",
      "绝对 file URL 字符串，例如 'file:///home/app/worker.ts'",
      "包含文件内容的 Blob 对象",
      "worker.ts 的内容"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.resolve 返回相对于当前模块完全解析出的绝对 URL。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "`deno fmt` 格式化 .ts 文件，但某文件始终未被格式化。deno.json 中一个可能的原因是什么？",
    "options": [
      "deno.json 无法影响格式化",
      "Fmt 只格式化 tasks 中列出的文件",
      "该文件需要 --allow-read 才能被 CLI 本身格式化",
      "该文件路径通过 fmt.exclude 或 .gitignore/.denoignore 风格的排除被排除了"
    ],
    "correctIndex": 3,
    "explanation": "deno.json 的排除设置（fmt.exclude）和忽略文件决定 deno fmt 会处理哪些文件。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "代码需要一个内部使用 require() 的 CommonJS npm 包。它在 Deno 下通常能用，是因为……",
    "options": [
      "Deno 的 npm 层通过其兼容实现支持加载 CJS 包（包括其中的 require 调用）",
      "Deno 在源码层面把 require 改写成 import",
      "CJS 包永远不能在 Deno 中运行",
      "CJS 加载必须加 --allow-all 才行"
    ],
    "correctIndex": 0,
    "explanation": "Deno 的 npm 兼容层处理 CommonJS 包，不过包所做的一切仍受权限约束。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "`const server = Deno.serve(...); console.log(server.addr.port); await server.shutdown();` —— shutdown 做什么？",
    "options": [
      "删除处理器函数",
      "只关闭当前请求",
      "优雅地停止服务器，使进程可以退出（按其语义先排空已处理的请求）",
      "在新端口上重启服务器"
    ],
    "correctIndex": 2,
    "explanation": "shutdown() 关闭监听中的服务器，测试常用它在退出前做清理。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "testing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "如何把 fetch 响应读为 JSON？",
    "options": [
      "const data = (await fetch(url)).body.json synchronous",
      "const data = await (await fetch(url)).json();",
      "JSON.parse(await fetch(url))",
      "res.json 是属性，无需调用"
    ],
    "correctIndex": 1,
    "explanation": "json() 是 Response 上的异步方法，用于消费并解析响应体。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "在 --allow-read 下用 `await file.readable.pipeTo(Deno.stdout.writable)` 把文件流管道到 stdout，会怎样？",
    "options": [
      "只打印文件名",
      "stdout 需要 --allow-write",
      "抛出错误，因为 Deno.stdout 没有可写流",
      "把文件内容分块复制到 stdout"
    ],
    "correctIndex": 3,
    "explanation": "Deno.stdout.writable 是 WritableStream，因此可直接使用 Web 流管道。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Deno 中 `console.log(typeof crypto.randomUUID())` 打印什么？",
    "options": [
      "string",
      "undefined；Web Crypto 需要 unstable 标志",
      "function",
      "需要权限的对象"
    ],
    "correctIndex": 0,
    "explanation": "crypto.randomUUID 是标准全局 API，返回字符串。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "environment"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "在测试中，`assertThrows(() => { throw new Error('x'); })` 在什么情况下通过……",
    "options": [
      "回调函数正常返回",
      "错误被打印到控制台",
      "回调函数抛出错误（默认任意错误都可以），若未抛出则失败",
      "assertThrows 只检查返回值"
    ],
    "correctIndex": 2,
    "explanation": "assertThrows 验证抛错行为；不抛错即失败。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "jsr-publishing"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "deno.json 设置 fmt 选项 lineWidth 100。随后运行 `deno fmt`……",
    "options": [
      "忽略该设置；宽度固定为 80",
      "按配置宽度在格式化器适用处折行长行",
      "设置 HTTP 服务器端口",
      "修改测试超时"
    ],
    "correctIndex": 1,
    "explanation": "deno.json 中的 fmt 选项（lineWidth、indentWidth、quotes、semiColons）驱动格式化器。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "构建任务需要两步：先 `deno build ...` 再 echo。正确的组合方式是……",
    "options": [
      "使用特殊的 multi-command 数组字段",
      "每个任务永远只能有一个命令",
      "任务必须是 .ts 文件",
      "\"build\": \"deno run build.ts && echo done\"（单个命令字符串内的 shell 串联）"
    ],
    "correctIndex": 3,
    "explanation": "任务字符串就是 shell 脚本；用 && 或 ; 串联命令。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "在 Worker 内部，`self.close()` 做什么？",
    "options": [
      "结束 Worker 自身的作用域/执行（Worker 线程随之结束）",
      "关闭主进程",
      "关闭父级的监听器",
      "终止所有 Worker"
    ],
    "correctIndex": 0,
    "explanation": "self.close() 从内部关闭该 Worker，类似于退出其脚本。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "在 --allow-env 下执行 `Deno.env.set('X','1'); Deno.env.get('X')` 会打印……",
    "options": [
      "undefined；set 不影响 get",
      "抛出错误，因为 env 只读",
      "'1'",
      "'X'"
    ],
    "correctIndex": 2,
    "explanation": "set 修改进程环境，get 观察到修改后的值。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "在导入上方写 `// @ts-types='./add.d.ts'`，从 TS 导入未标注类型的 untyped.js，会让检查器……",
    "options": [
      "自动剥离 add.js 的类型",
      "对该导入使用 add.d.ts 声明",
      "总是从 npm 下载类型",
      "检查时所有情况都需要 --allow-read"
    ],
    "correctIndex": 1,
    "explanation": "@ts-types 为无类型模块指向其声明文件，让检查器据此工作。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "已发布模块使用了不带扩展名的相对导入 './util'（没有 .ts）。发布/检查结果如何？",
    "options": [
      "Publish 会自动把它改写成 ./util.ts",
      "JSR 在提供服务时补全扩展名",
      "只有使用者的编辑器会报警",
      "类型检查/发布验证会失败，因为 Deno 说明符需要真实扩展名"
    ],
    "correctIndex": 3,
    "explanation": "无扩展名的相对导入会破坏 Deno 模块解析，发布检查会拦截它们。",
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
    "question": "覆盖率报告显示某分支为 0%，其行从未执行。下一步最佳做法是什么？",
    "options": [
      "添加覆盖该分支的测试（或若确实不可达则删除死代码）",
      "添加 --allow-all 让行运行",
      "运行 deno fmt 来执行这些行",
      "可忽略；覆盖率影响运行时速度"
    ],
    "correctIndex": 0,
    "explanation": "未覆盖的行说明缺测试或有死代码，值得处理。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "代码使用了需要 --unstable-kv 的 API 但未带该标志。典型结果是什么？",
    "options": [
      "静默可用，因为 unstable 标志只是摆设",
      "在 deno.json 中自动启用自己",
      "运行时/类型错误，提示该 unstable 功能未启用",
      "回退到 localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Unstable 接口受门禁控制；需按功能通过标志或 deno.json 的 unstable 数组启用。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "`deno init my-app` 创建的 my-app 通常包含……",
    "options": [
      "仅一个 README",
      "deno.json、主入口（如 main.ts）和测试桩（例如 main_test.ts）",
      "node_modules 和 package-lock.json",
      "一个编译好的二进制文件"
    ],
    "correctIndex": 1,
    "explanation": "Init 生成标准起始项目脚手架，可立即进行 deno run/test。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "某个依赖 URL 在同一说明符下、锁文件未变化时返回了不同内容。Deno 如何检测？",
    "options": [
      "静默替换内容",
      "仅比较时间戳",
      "只在 --frozen 模式下才有意义",
      "锁文件中的完整性哈希不匹配，Deno 报错或拒绝，直到更新为止"
    ],
    "correctIndex": 3,
    "explanation": "锁文件哈希守护已固定说明符，防止上游悄然更改。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "根锁文件已存在，某成员在成员内部通过 deno add 新增 jsr: 依赖。锁文件更新落到……",
    "options": [
      "工作区根目录的 deno.lock",
      "新建的 packages/<member>/deno.lock",
      "package-lock.json",
      "发布之前哪儿都不落"
    ],
    "correctIndex": 0,
    "explanation": "工作区锁定集中在根目录管理。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "--allow-env、--allow-run 和 --allow-sys 的作用分别是什么？",
    "options": [
      "它们只控制 --version 打印的 Deno 版本",
      "它们启用 TypeScript 严格检查",
      "它们分别授予访问环境变量、启动子进程和系统信息的权限",
      "任何 JavaScript 运行之前都必须先授予它们"
    ],
    "correctIndex": 2,
    "explanation": "每一项能力彼此独立：--allow-env 对应 Deno.env，--allow-run 对应 Deno.Command 与子进程，--allow-sys 对应 uid、hostname 等系统详情。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Deno 何时下载并缓存远程模块？",
    "options": [
      "仅在 `deno publish` 时",
      "首次被导入时按需下载（或通过 deno cache），存入本地模块缓存",
      "从不；每次运行都从零重新下载，无缓存",
      "仅当模块列在 package.json 中时"
    ],
    "correctIndex": 1,
    "explanation": "Deno 会缓存已下载模块，使后续运行更快，甚至对已缓存代码可离线运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "deno.lock 是干什么的，通常如何维护？",
    "options": [
      "靠手改来变更版本",
      "存储编译出的 JavaScript 输出",
      "完全替代 deno.json",
      "它固定已解析的依赖版本；由 Deno 自动创建和更新，而非手动维护"
    ],
    "correctIndex": 3,
    "explanation": "锁文件记录精确的解析结果以保证安装可复现；应让 Deno 管理它，而不是手动编辑。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "在 Deno 中，无类型的 npm 包如何使用 @types 包？",
    "options": [
      "通过 @ts-types 标注，或在使用 node_modules 时把 @types 包作为依赖添加",
      "@types 包在 Deno 中被禁止",
      "类型只能来自 JSR",
      "Deno 为每个 npm 包自动生成类型"
    ],
    "correctIndex": 0,
    "explanation": "对未自带类型的 npm 包，用 @ts-types=\"npm:@types/<pkg>\" 标注或把 @types 作为依赖添加即可提供类型。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "typescript"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "关于独立服务器与 Deno.serve，Deno 内置的、属于 `deno serve` 时代的指导是什么？",
    "options": [
      "deno serve 是运行服务器的唯一方式",
      "Deno.serve 已弃用，只能用 node:http",
      "现代 Deno 更偏好在代码中编写显式的 Deno.serve 处理器；运行时提供服务器 API，而非单独的服务器命令来写应用逻辑",
      "服务器必须用 Fresh 之类的框架编写"
    ],
    "correctIndex": 2,
    "explanation": "Deno.serve 是 Deno 2 中构建 HTTP 服务器的一等之选，框架则在其之上搭建。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "cli-tooling"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Deno 在客户端如何处理 WebSocket 连接？",
    "options": [
      "仅通过 node:ws 包",
      "使用标准全局 WebSocket API，受 --allow-net 门禁",
      "WebSocket 在 Deno 中仅供服务端",
      "需要 --allow-run"
    ],
    "correctIndex": 1,
    "explanation": "WebSocket 是 Deno 的 Web 平台 API，与 fetch 一样需要网络权限。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "在 Deno 中不读取文件，如何检查某路径是否存在？",
    "options": [
      "同步布尔 API Deno.exists(path) 是主要方式",
      "stat 对缺失文件总是返回 false 而不抛错",
      "检查存在性需要 --allow-run",
      "尝试 Deno.stat(path) 并捕获 NotFound，或在可用时使用异步 access 辅助函数"
    ],
    "correctIndex": 3,
    "explanation": "stat 对缺失路径抛 NotFound；用 stat 探查存在性是常用模式。注意 Deno.existsSync 存在，但更推荐异步风格。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Deno 中 crypto.randomUUID() 返回什么？",
    "options": [
      "来自 Web Crypto API 的随机 RFC 4122 第 4 版 UUID 字符串",
      "递增的整数 id",
      "仅当前时间戳的哈希",
      "需要 --allow-env 的值"
    ],
    "correctIndex": 0,
    "explanation": "Web Crypto 无需权限即可用，并提供 randomUUID 与 subtle 加密功能。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "environment"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Deno.test 的清理器（sanitizer）默认检查什么？",
    "options": [
      "仅内存用量",
      "网络流量内容",
      "测试后泄漏的操作、定时器和资源，除非清理选项选择退出，否则报告为错误",
      "类型错误"
    ],
    "correctIndex": 2,
    "explanation": "资源/操作/定时器清理器捕获泄漏的句柄（间隔定时器、打开的文件、待处理操作），它们会挂起或污染后续测试。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "runtime-core"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "deno lint 和 deno fmt 如何处理在 deno.json 中被排除的文件？",
    "options": [
      "被排除的文件会导致错误",
      "被排除的路径会被对应命令跳过",
      "排除仅影响 deno check",
      "deno fmt 无论如何都会格式化被排除的文件"
    ],
    "correctIndex": 1,
    "explanation": "fmt.exclude / lint.exclude（以及忽略文件）让生成代码或 vendored 代码保持不被触碰。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "deno 任务在什么样的环境中运行？",
    "options": [
      "任务中 deno run 自动带 --allow-all",
      ".env 的环境变量只由任务加载，run 从不加载",
      "任务无权限运行",
      "当前 shell 环境加上项目上下文；deno 命令的标志/权限必须写在任务命令本身里"
    ],
    "correctIndex": 3,
    "explanation": "像 \"deno run --allow-read main.ts\" 这类任务必须自己写明标志；任务不会神奇地授予权限。",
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
    "question": "在 Deno 中什么时候适合用 Worker？",
    "options": [
      "CPU 密集型计算会阻塞主线程事件循环时",
      "简单的 HTTP 请求时（本身已异步）",
      "读取一个小文件时",
      "只要代码长就用，与是否阻塞无关"
    ],
    "correctIndex": 0,
    "explanation": "异步 I/O 不阻塞事件循环；Worker 的开销只花在繁重的同步计算上才划算。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "对缺失变量，Deno.env.get 会抛错还是返回 undefined？",
    "options": [
      "总是抛出 NotFound",
      "总是返回空字符串",
      "对缺失名称返回 undefined（get 返回 string | undefined）",
      "返回 'null'"
    ],
    "correctIndex": 2,
    "explanation": "缺失变量经 get() 得到 undefined；用 has() 区分是否存在。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Deno 运行 .ts 文件时，把生成的 JavaScript 放到哪里？",
    "options": [
      "在源码旁边生成 .js",
      "放进内部缓存（见 deno info），不在源码旁；不会生成 outDir 式输出",
      "默认放进 dist/",
      "哪儿都不放；V8 直接运行 TS"
    ],
    "correctIndex": 1,
    "explanation": "不向磁盘 emit 意味着普通 deno run 工作流里没有需要管理的 dist 文件夹。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "可发布的 deno.json 中的 exports 字段是什么？",
    "options": [
      "从发布中排除的文件",
      "npm 二进制名称",
      "权限声明",
      "从子路径到入口文件的映射，消费者可据此从包中导入"
    ],
    "correctIndex": 3,
    "explanation": "Exports 定义公开 API 面；未导出的文件不属于包契约。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "调试模块问题时，`deno info` 有何用处？",
    "options": [
      "它显示某个文件/脚本已解析的依赖、缓存位置和模块图",
      "它打印 CPU 性能剖析",
      "它运行类型检查",
      "它列出环境变量值（包括机密）"
    ],
    "correctIndex": 0,
    "explanation": "deno info 诊断解析/缓存问题，这些问题常导致 'module not found' 的困惑。",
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
    "question": "Deno.version / 构建信息有何用处？",
    "options": [
      "代替权限检查",
      "读取环境变量",
      "运行时特性检测与缺陷报告：deno、v8 和 typescript 版本字符串",
      "解析 URL"
    ],
    "correctIndex": 2,
    "explanation": "版本自省有助于适应不同发行版间的运行时差异。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "environment"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "`deno bench` 做什么？",
    "options": [
      "仅剖析 CPU",
      "运行用 Deno.bench 注册的基准函数，默认做类型检查",
      "更快地运行单元测试",
      "格式化基准文件"
    ],
    "correctIndex": 1,
    "explanation": "*_test/bench 文件中的基准会通过 deno bench 计时运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "testing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "jsr:/npm: 说明符中可以固定版本吗？",
    "options": [
      "版本被忽略；始终用最新版",
      "固定版本只能靠 package.json",
      "只能出现主版本号",
      "可以，例如 jsr:@std/assert@1 或 npm:express@4；随后锁文件固定确切的补丁解析结果"
    ],
    "correctIndex": 3,
    "explanation": "说明符范围表达意图；锁文件冻结确切构建。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "jsr-publishing"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "`deno task` 在工作区成员文件夹中的行为如何？",
    "options": [
      "它找到最近的 deno.json（成员或根目录）并运行该上下文的任务",
      "无论 cwd 如何总是用根目录任务",
      "在成员目录内报错",
      "运行每个成员的任务"
    ],
    "correctIndex": 0,
    "explanation": "最近配置发现使按包分别工作成为自然用法。",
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
    "question": "为何普通应用不推荐使用 --allow-all？",
    "options": [
      "它比精细标志慢",
      "它阻止 TypeScript 文件运行",
      "它授予每一项权限，移除了 Deno 的安全边界和最小权限原则",
      "它仅在 Windows 上可用"
    ],
    "correctIndex": 2,
    "explanation": "--allow-all（别名 -A）完全退出权限模型，于是缺陷或恶意依赖就能无限制访问宿主机。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Deno 模块中的 `export` 控制什么？",
    "options": [
      "文件是否可使用 TypeScript",
      "导入模块可访问哪些名称；未导出的绑定对模块外部保持私有",
      "模块是否需要 --allow-read",
      "模块的执行顺序"
    ],
    "correctIndex": 1,
    "explanation": "ES 模块封装代码：只有导出绑定对导入者可见，从而保持模块可组合。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "jsr-publishing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "deno.json 中的 'lint' 和 'fmt' 字段配置什么？",
    "options": [
      "运行时权限标志",
      "HTTP 服务器端口",
      "测试覆盖率阈值",
      "`deno lint` 和 `deno fmt` 的规则、排除项与格式化选项"
    ],
    "correctIndex": 3,
    "explanation": "全项目统一的 lint 与 format 设置存放在 deno.json 中，使每位贡献者与每次 CI 使用同一风格。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Deno 的 Node 兼容性限于什么程度？",
    "options": [
      "范围大但不完整：某些罕见内置模块、原生插件和边缘行为可能缺失或不稳定",
      "移植有保证，每个 Node 程序都能原样运行",
      "仅支持 node:fs 模块",
      "兼容性要求先转译所有代码"
    ],
    "correctIndex": 0,
    "explanation": "Deno 覆盖大多数 Node API 和许多 npm 包，但不对每个边缘情况承诺 100% 兼容。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "runtime-core"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "若 Deno.serve 处理器从不返回其 Response promise，其他请求会怎样？",
    "options": [
      "整个服务器对所有请求冻结",
      "Deno 一秒后杀掉进程",
      "该请求保持挂起；其他请求仍可并发处理",
      "处理器会自动重试"
    ],
    "correctIndex": 2,
    "explanation": "处理器按请求异步运行：挂起的处理器只占住自己的请求，不影响服务器。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "fetch() 能自动跟随重定向吗？",
    "options": [
      "不能；重定向总是抛错",
      "默认可以（redirect: 'follow'），但受源站已授予的权限约束",
      "仅在 --allow-all 时可以",
      "Deno 中仅同主机重定向可以"
    ],
    "correctIndex": 1,
    "explanation": "fetch 默认跟随重定向；每一跳仍受网络权限约束。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Deno.makeTempDir / makeTempFile 做什么？",
    "options": [
      "总是把文件创建在项目根目录",
      "保证固定文件名以便共享",
      "绕过写入权限",
      "以随机名称创建临时目录/文件，通常在操作系统临时目录下"
    ],
    "correctIndex": 3,
    "explanation": "临时文件辅助函数为测试与处理提供无冲突的草稿路径，仍受写入权限规则约束。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "testing"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Deno.URL 与字符串路径处理有何不同？",
    "options": [
      "URL 是标准 WHATWG URL 解析器；new URL('./x', import.meta.url) 可解析相对说明符",
      "URL 字符串总是被当作文件系统路径",
      "URL 仅在浏览器中可用",
      "相对 URL 在 Deno 中无法解析"
    ],
    "correctIndex": 0,
    "explanation": "URL 解析是 Deno 中模块、Worker、路由与 fetch 的基础。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "modules-and-imports"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "`deno test` 如何处理测试代码的权限？",
    "options": [
      "测试总是以 --allow-all 运行",
      "权限自动逐个测试授予",
      "与传给 deno test 的相同权限标志，例如 deno test --allow-read --allow-net",
      "测试文件根本不能用 fs/net"
    ],
    "correctIndex": 2,
    "explanation": "测试在权限上就是普通 Deno 程序；请传入测试所需的标志。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "permissions"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "为何在 CI 里运行 `deno lint` 和 `deno fmt --check`？",
    "options": [
      "CI 只为文档而运行它们",
      "在合并前强制统一风格、拦截问题，违规即构建失败",
      "格式化纯属美观，CI 从不检查",
      "Lint 会自动修复类型错误"
    ],
    "correctIndex": 1,
    "explanation": "CI 强制执行让代码库保持一致；fmt 的 --check 模式是失败而非改写。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "任务与 `deno run` 有何区别？",
    "options": [
      "它们是相同的命令",
      "deno task 把 TypeScript 编译为 JS",
      "deno run 只运行任务",
      "任务是配置中定义的具名项目命令（build/test/dev 的封装）；deno run 则直接执行脚本/模块"
    ],
    "correctIndex": 3,
    "explanation": "可重复的多步项目工作流用任务，一次性脚本执行用 run。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "在 Deno 中，Worker 文件通常如何可移植地引用？",
    "options": [
      "new Worker(new URL('./worker.ts', import.meta.url).href, { type: 'module' }) 或 import.meta.resolve(...)",
      "在所有情况下都用相对于 Worker 的 './worker.ts'",
      "仅通过 deno.json imports 解析的裸说明符",
      "只有 https URL 才能作 Worker"
    ],
    "correctIndex": 0,
    "explanation": "相对当前模块用 URL 解析是最可靠的模式。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "哪些环境变量会广泛影响 Deno 行为？",
    "options": [
      "只有 PATH 重要",
      "环境变量无法影响 CLI",
      "例如 DENO_DIR（缓存）、NO_COLOR、DENO_NO_PACKAGE_JSON、CI 相关标志，以及 unstable 功能的环境开关",
      "所有 DENO_* 变量仅供用户代码读取"
    ],
    "correctIndex": 2,
    "explanation": "CLI 本身会查阅若干 DENO_* 变量来决定缓存、输出和功能行为。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Deno 如何处理已存在的 tsconfig.json？",
    "options": [
      "tsconfig.json 会在 Deno 中引发错误",
      "它会自动检测并用于类型检查/LSP，除非 deno.json 的 compilerOptions 优先",
      "必须删除它才能运行任何东西",
      "Tsconfig 只被编辑器读取，CLI 从不读"
    ],
    "correctIndex": 1,
    "explanation": "已有的 tsconfig 便于迁移；与 emit 相关的选项会被忽略并给出警告。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "JSR 包可以依赖 npm 包和其他 JSR 包吗？",
    "options": [
      "JSR 包必须无依赖",
      "只有 @std 包可作依赖",
      "npm 依赖在发布时内联",
      "可以；deno.json 的 dependencies 可包含经锁文件/导入映射解析的 jsr: 与 npm: 说明符"
    ],
    "correctIndex": 3,
    "explanation": "包可以组合：JSR 包可依赖其他 JSR 包与 npm 包。",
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
    "question": "Deno 中 TypeScript 的堆栈跟踪指向哪里？",
    "options": [
      "它们映射回 .ts 源码位置（文件与行号），而非剥离类型后的 JS",
      "它们总是指向内部缓存的 JS",
      "TS 的堆栈跟踪被禁用",
      "只出现行号，没有文件名"
    ],
    "correctIndex": 0,
    "explanation": "内置源码映射使错误的指向直接对应你的 TypeScript 行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "现代 Deno 中如何运行子进程？",
    "options": [
      "仅通过 node:child_process，从不用 Deno API",
      "子进程需要 --allow-all",
      "用 Deno.Command（异步 spawn/output），替代旧的 Deno.run API",
      "Deno.Command 仅同步可用"
    ],
    "correctIndex": 2,
    "explanation": "Deno.Command 在 --allow-run 下运行程序并捕获 status/stdout/stderr。",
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
    "question": "`deno run --allow-read main.ts` 中，全局 CLI 标志（如 --allow-read）如何生效？",
    "options": [
      "任何位置的 --flags 都是 Deno 自己的",
      "脚本名之前的标志配置本次调用；脚本名之后的参数是程序的 args",
      "脚本之后的标志仍是运行时权限",
      "权限标志必须放在 deno.json 中"
    ],
    "correctIndex": 1,
    "explanation": "顺序很重要：Deno 的标志在入口之前，其余属于你的程序（Deno.args）。",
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
    "question": "`deno cache --reload`（或定点 --reload）时会发生什么？",
    "options": [
      "删除源文件",
      "只清除测试结果",
      "更新 Deno 自身",
      "强制重新下载/重新解析模块，而非使用缓存副本"
    ],
    "correctIndex": 3,
    "explanation": "Reload 是缓存陈旧/损坏或上游意外变更时的补救办法。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "何时工作区相对于单个 deno.json 是过度设计？",
    "options": [
      "单包项目一份普通 deno.json 足矣；工作区在多个相互依赖的包时才划算",
      "总是用工作区，哪怕只有一个文件",
      "工作区仅供 npm 项目",
      "单项目不能从工作区发布"
    ],
    "correctIndex": 0,
    "explanation": "按包数量选结构：一个包一个配置；多个包用工作区。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "导入的远程模块的权限如何表现？",
    "options": [
      "每个远程模块自动获得 --allow-all",
      "远程模块永远不能使用权限",
      "它们运行在命令行授予主程序的权限下，而不是每个模块一份独立的完整权限集",
      "必须在每个模块文件内重新授予权限"
    ],
    "correctIndex": 2,
    "explanation": "Deno 权限是进程调用的属性；依赖共享已授予的权限集，这正是最小权限标志重要的原因。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "可以用 deno.jsonc 代替 deno.json 吗？",
    "options": [
      "不能，配置中的注释总是错误",
      "可以；.jsonc 变体允许注释和尾随逗号",
      "仅发布配置可以",
      "仅项目没有任务时可以"
    ],
    "correctIndex": 1,
    "explanation": "Deno 接受带注释的 JSON 配置 deno.jsonc，许多团队为可读性更偏好它。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "在 Deno.serve 中如何返回带正确内容类型的 JSON？",
    "options": [
      "Response.json(obj) 是唯一可能的方式",
      "把 Deno.serve 设置为 JSON 模式",
      "Deno 中内容类型总是 text/html",
      "new Response(JSON.stringify(obj), { headers: { 'content-type': 'application/json' } })"
    ],
    "correctIndex": 3,
    "explanation": "构造带 JSON 字符串响应体和 application/json content-type 头的 Response（有 Response.json() 时可用该便利方法）。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "对目录调用 readTextFile 时，Deno 如何处理以目录形式存在的文件路径？",
    "options": [
      "它拒绝并抛错，因为目录不是可读文件",
      "它返回空字符串",
      "它以文本形式返回目录列表",
      "它读取其中第一个文件"
    ],
    "correctIndex": 0,
    "explanation": "类型不匹配（目录与文件）会表现为错误，而非静默猜测。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "`deno test` 默认做类型检查吗？",
    "options": [
      "不，测试从不做类型检查",
      "仅带 --check=test 标志时",
      "是，它会对测试文件做类型检查（用 --no-check 跳过）",
      "测试中类型错误总是被忽略"
    ],
    "correctIndex": 2,
    "explanation": "deno test 与 deno bench 一样，除非带 --no-check，否则会运行检查器。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "deno 任务在仅有 package.json 的项目中可用吗？",
    "options": [
      "不可用；任务强制要求 deno.json",
      "可用；`deno task <script>` 可运行 package.json 脚本",
      "只有把脚本转换成 deno.json 后才行",
      "package.json 的任务需要安装 npm"
    ],
    "correctIndex": 1,
    "explanation": "Deno 的 task 同时读取 deno.json 任务和 package.json 脚本。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Deno 代码能用 Deno.env.set 为自己设置环境变量吗？",
    "options": [
      "不能；Deno 中 env 只读",
      "只有子进程能看到 set 的值",
      "设置需要 --allow-write",
      "在 --allow-env 允许时可以，会影响当前进程环境"
    ],
    "correctIndex": 3,
    "explanation": "Deno.env.set/delete 在同一权限下修改进程环境。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "发布时，JSR 包的“slow types”/文档考虑是什么？",
    "options": [
      "发布检查类型是否足够快/显式，并按 JSR 约定生成文档",
      "JSR 禁止 JSDoc",
      "文档仅在编辑器中生成",
      "任何文件缺 README 章节则发布失败"
    ],
    "correctIndex": 0,
    "explanation": "deno publish 的 lint/docs 检查（包括 slow types）帮助消费者获得快速、类型完备的包。",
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
    "question": "Deno.args 包含什么？",
    "options": [
      "deno 自身的 CLI 标志（--allow-read 等）",
      "环境变量名称",
      "传给 deno run 时在脚本名之后的命令行参数",
      "配置文件内容"
    ],
    "correctIndex": 2,
    "explanation": "入口之后的 args 是应用参数；Deno 自身的标志在脚本之前。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "导入映射（import maps）与锁文件如何相互作用？",
    "options": [
      "导入映射替代锁定",
      "导入映射选择说明符；锁文件记录这些说明符解析到的结果",
      "锁定版本会静默覆盖导入映射",
      "两者必须包含相同的版本字符串"
    ],
    "correctIndex": 1,
    "explanation": "映射与锁文件配合：配置表达意图，锁文件保证确切。",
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
    "question": "哪个命令正确运行一个必须读取配置文件、监听网络并读取一个环境变量——且不多于此的服务器脚本？",
    "options": [
      "deno run -A main.ts 是唯一正确的最小形式",
      "deno run --allow-all main.ts",
      "deno run --allow-read --allow-write --allow-run main.ts",
      "deno run --allow-read=config.json --allow-net --allow-env=PORT main.ts"
    ],
    "correctIndex": 3,
    "explanation": "最小权限：把读取限定在配置文件，允许网络监听，并只允许 PORT 环境变量。",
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
    "question": "通过 './a.ts' 与通过指向同一文件的绝对 file URL 导入同一模块，会得到几个模块实例？",
    "options": [
      "一个实例，因为 Deno 按解析后的 URL 缓存模块",
      "两个实例，每种写法一个",
      "模块被使用之前为零个实例",
      "每条 import 语句一个实例，与 URL 无关"
    ],
    "correctIndex": 0,
    "explanation": "模块身份以解析后的 URL 为键，所以等价说明符共享单个模块实例及其状态。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "项目有 package.json 但没有 deno.json。Deno 还能从哪里找到任务和依赖？",
    "options": [
      "哪儿都找不到；Deno 运行任何东西都需要 deno.json",
      "只能从自动生成的 node_modules 文件夹",
      "从 package.json 的 scripts 和 dependencies，Deno 将其当作 Node 兼容项目读取",
      "从 tsconfig.json 的 tasks"
    ],
    "correctIndex": 2,
    "explanation": "Deno 可与 package.json 项目互操作：从中读取 scripts 和 npm dependencies。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "`import path from 'node:path'; path.join('a','b')` 在 POSIX 上打印什么？",
    "options": [
      "a\\b，在每个平台上都一样",
      "a/b（Node 兼容实现的平台路径分隔符逻辑）",
      "报错，因为 node:path 不受支持",
      "字符串 'a'"
    ],
    "correctIndex": 1,
    "explanation": "node:path 遵循 Node 语义，使用宿主平台的分隔符规则。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "处理器返回 `new Response('x', { headers: { 'x-custom': '1' } })`。客户端 fetch 用 res.headers.get('x-custom') 检查。",
    "options": [
      "解析为 null；自定义头被剥除",
      "抛错，因为头需要 --allow-env",
      "解析为 'x'",
      "解析为 '1'"
    ],
    "correctIndex": 3,
    "explanation": "Response 上设置的头会发送到客户端，可通过 Headers API 读到。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "`fetch(url, { signal })` 中 signal 来自已调用 abort() 的 AbortController——会发生什么？",
    "options": [
      "fetch 以 AbortError 拒绝，没有请求完成",
      "请求仍会发出",
      "它解析为状态 0 的 Response",
      "它提示需要 --allow-net"
    ],
    "correctIndex": 0,
    "explanation": "已 abort 的 signal 会让 fetch 立即以 AbortError 拒绝。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "在不存在的路径上（无 force 选项）执行 `await Deno.remove('./tmp.txt')` 会怎样？",
    "options": [
      "静默成功",
      "创建空文件",
      "以 NotFound 拒绝",
      "删除包含它的目录"
    ],
    "correctIndex": 2,
    "explanation": "路径缺失时 remove 抛错，除非在相关场景适用 recursive/force 一类选项。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "代码：`const id = setInterval(() => console.log('tick'), 1000); clearInterval(id);` ——会打印多少个 tick？",
    "options": [
      "立即打印一个 tick",
      "零个，因为定时器在触发前就被清除了",
      "一直滴答直到进程退出",
      "抛错，因为 clearInterval 需要 timeout id"
    ],
    "correctIndex": 1,
    "explanation": "在延时到时之前清除即可阻止任何回调。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "测试文件命名为 sum.ts（无 _test 后缀），内含 Deno.test 调用。普通 `deno test` 对它做什么？",
    "options": [
      "它会运行所有导出的测试函数",
      "它会自动重命名该文件",
      "除非 --allow-all，否则报错",
      "默认不会发现/运行它，因为文件名不符合测试文件模式"
    ],
    "correctIndex": 3,
    "explanation": "把它重命名为 sum_test.ts，或显式传入文件：`deno test sum.ts`。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "使用 `deno lint --rules`（或等价的列举方式）是用来……",
    "options": [
      "查看可用/已启用的 lint 规则与标签",
      "把所有规则当作修复来运行",
      "用 lint 规则格式化",
      "列出 npm 包"
    ],
    "correctIndex": 0,
    "explanation": "查看规则有助于在 deno.json 中配置 lint.tags/exclude。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "传递额外参数：deno.json 任务 `\"greet\": \"deno run greet.ts\"`，以 `deno task greet -- world` 运行。Greet 收到……",
    "options": [
      "什么也不收到；额外参数被报错忽略",
      "参数被拼到任务名上",
      "转发到任务命令之后的参数（world 作为一个参数）",
      "--world 变成权限标志"
    ],
    "correctIndex": 2,
    "explanation": "deno task 把尾随参数转发给底层命令。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "在 Worker 中顶层 await 延时之后才注册 self.onmessage，可能导致……",
    "options": [
      "没有任何影响；消息会永久排队",
      "延时期间投递的消息被错过，因为当时还没有注册处理器",
      "Worker 获得 --allow-all",
      "重复投递"
    ],
    "correctIndex": 1,
    "explanation": "在 Worker 模块中应在第一次 await 之前注册处理器；否则消息可能丢失。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "用 Deno.Command 启动要接收某个变量的子进程，常规做法是……",
    "options": [
      "子进程总是按引用共享 Deno.env 对象",
      "环境变量从不进入子进程",
      "只有 PATH 会被继承",
      "在 Command 中传 env 选项（env/envClear）——除正常继承外，子进程并不自动继承 Deno 的每次改动"
    ],
    "correctIndex": 3,
    "explanation": "Deno.Command 接收 env 映射，并按其选项默认继承进程环境。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "函数参数属性 `class P { constructor(private x: number) {} }` 在 deno run 下运行。结果如何？",
    "options": [
      "能工作，因为 Deno 转译会影响运行时的 TS 功能",
      "失败：只允许 erasable 语法",
      "在 Deno 中需要 tsx",
      "被静默忽略，x 为 undefined"
    ],
    "correctIndex": 0,
    "explanation": "参数属性会生成构造函数代码，Deno 的转译器对此作了处理。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "包代码包含顶层的 `await Deno.readTextFile('./data.txt')`，读取仓库相对文件。作为 JSR 消费者导入时，问题是什么？",
    "options": [
      "JSR 包不能用顶层 await",
      "JSR 包禁止读文件",
      "相对路径相对于消费者的模块位置解析，而不是包内打包的文件",
      "该文件会自动从 JSR 获取"
    ],
    "correctIndex": 2,
    "explanation": "已发布包应使用 import.meta.url 相对的打包资产或调用方提供的路径，而非假设消费者的 cwd。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "调试时用 --inspect 启动两个 Worker。在 chrome://inspect 中，你预期看到……",
    "options": [
      "只有一个合并的目标",
      "主线程与每个 Worker 各自独立的可检查目标",
      "Worker 在发消息前不可见",
      "报错，因为 Worker 无法检查"
    ],
    "correctIndex": 1,
    "explanation": "每个 Worker 线程是一个独立的 V8 调试目标。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "workers"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "`console.log(Deno.version.deno)` 打印的像……",
    "options": [
      "布尔值 true",
      "仅 V8 版本",
      "需要 await 的对象",
      "Deno 运行时版本字符串，例如 '2.x.x'"
    ],
    "correctIndex": 3,
    "explanation": "Deno.version 暴露 deno/v8/typescript 版本字符串。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "`deno compile --output app main.ts` 后，在没有 Deno 的机器上运行 ./app……",
    "options": [
      "把程序作为独立二进制运行",
      "失败：提示 'deno not found'",
      "需要 npm 才能运行",
      "仅在构建操作系统上保证可移植运行"
    ],
    "correctIndex": 0,
    "explanation": "Compile 内嵌运行时；二进制是特定平台的构件。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "导入映射把 'react' 映射到 npm:react@18。裸导入 `import React from 'react'` 加载……",
    "options": [
      "名为 react 的本地文件夹",
      "JSR 的 react 包（裸名称下）",
      "经映射的 npm:react@18",
      "什么都不加载；源码里裸名称需要 jsr:/npm: 前缀"
    ],
    "correctIndex": 2,
    "explanation": "导入映射存在的意义正是把裸说明符改写成具体方案。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "单应用有 main.ts、没有 packages/* 文件夹：最简单正确的项目形态是……",
    "options": [
      "带空成员的工作区",
      "根目录一份 deno.json（无需 workspace 字段）",
      "package.json 加 workspace.json",
      "默认拆成两个成员"
    ],
    "correctIndex": 1,
    "explanation": "单包项目应避免工作区的仪式感。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "调用 `Deno.writeTextFile('./out.txt','hi')` 时若仅带 `--allow-read` 会产生什么？",
    "options": [
      "文件被写入，因为读权限蕴含写权限",
      "文本改打印到 stdout",
      "总是创建一个名为 out.txt 的新目录",
      "PermissionDenied 错误，因为写入权限与读取权限彼此独立"
    ],
    "correctIndex": 3,
    "explanation": "写入操作除读取权限外还需 --allow-write。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "远程脚本顶部写 `import 'https://deno.land/std@0.224.0/fs/mod.ts'` ——首次运行能加载还必须满足什么？",
    "options": [
      "可联网获取它（之后走缓存）；后续离线运行可用缓存副本",
      "因为它是远程文件，所以需要 --allow-read",
      "只有列在 package.json dependencies 中才能用",
      "它被自动打包进脚本"
    ],
    "correctIndex": 0,
    "explanation": "远程 URL 导入首次使用时经网络获取，之后从 Deno 缓存提供。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "fetch-and-networking"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "在 deno.json 添加 `\"nodeModulesDir\": \"auto\"` 后，npm 依赖有何变化？",
    "options": [
      "TypeScript 文件被 emit 到 node_modules",
      "package.json 被自动删除",
      "Deno 为它们维护本地 node_modules 目录，而非只用全局缓存",
      "npm: 导入停止工作"
    ],
    "correctIndex": 2,
    "explanation": "nodeModulesDir 'auto' 让 Deno 创建并填充本地 node_modules，改善 npm 包与工具链的互操作。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "在 package.json 添加 `\"dependencies\": { \"express\": \"^4\" }` 并用 Deno（不跑 npm install）运行文件，导入 'express' 时会怎样？",
    "options": [
      "在所有情况下都要等开发者手动运行 npm install 才能成功",
      "Deno 从 package.json 的 dependencies 解析裸说明符，并把它取进缓存/node_modules 处理",
      "Express 从全局 npm 安装加载",
      "Deno 拒绝运行带 package.json 的项目"
    ],
    "correctIndex": 1,
    "explanation": "Deno 自行管理 package.json 依赖，正常工作流中无需额外的 npm install 步骤即可缓存 npm 包。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "用 `deno run main.ts`（不带标志）运行调用了 Deno.serve 的服务器，main.ts 在启动时会……",
    "options": [
      "静默监听 8000 端口",
      "提示安装 npm 包",
      "自动提供当前目录文件",
      "因权限错误失败，提示需要 --allow-net"
    ],
    "correctIndex": 3,
    "explanation": "绑定监听套接字需要 --allow-net；没有它启动被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "在 Deno.serve 处理器中，对 https://localhost:8000/users/42 的请求，`new URL(req.url).pathname` 给出什么？",
    "options": [
      "'/users/42'",
      "'https://localhost:8000/users/42'",
      "没有前导斜杠的 'users/42'",
      "数字 42"
    ],
    "correctIndex": 0,
    "explanation": "URL 解析把 pathname 与来源、查询字符串分开，这是简单路由的基础。",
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
    "question": "内存高效地逐行读取大文件通常通过……",
    "options": [
      "readTextFile 并对整份内容 split('\\n')",
      "node:fs 的 readFileSync 读取整个文件",
      "通过流读取器或异步迭代逐块/逐行迭代，逐个处理",
      "fetch('file://...') 然后 .text()"
    ],
    "correctIndex": 2,
    "explanation": "流式/逐行迭代避免把 1 GB 输入整份载入内存。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "`await new Promise(r => setTimeout(r, 10)); console.log('done')` —— 'done' 何时打印？",
    "options": [
      "立即打印，await 会忽略定时器",
      "约 10 ms 后，定时器触发且 Promise 解析时",
      "永不打印，setTimeout 不返回 Promise",
      "仅在 --allow-env 时"
    ],
    "correctIndex": 1,
    "explanation": "把 setTimeout 包成 Promise 是标准休眠模式（std 的 delay 正是这样做的）。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "`Deno.test({ name: 'slow', ignore: true }, fn)` ——该测试会怎样？",
    "options": [
      "Fn 运行，但失败会被隐藏",
      "整个套件报错",
      "该测试仅在 CI 中运行",
      "它被列为 ignored/skipped，且 fn 不运行"
    ],
    "correctIndex": 3,
    "explanation": "ignore: true 把用例标记为忽略，适合临时禁用的规格。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "某个生成的 .ts 文件总是被不希望地重新格式化。deno.json 中的修法是……",
    "options": [
      "把它的路径/通配符加入 fmt.exclude（如需也加 lint.exclude）",
      "给 deno fmt 加 --allow-write（CLI 格式化不受脚本权限影响）",
      "把它重命名为 .js",
      "删除 deno.json"
    ],
    "correctIndex": 0,
    "explanation": "排除项保护生成/vendored 文件免受格式化 churn。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "仅 package.json 项目，脚本 \"start\": \"deno run main.ts\"。`deno task start`……",
    "options": [
      "失败并要求 deno.json",
      "改为运行 npm start",
      "运行该 package.json 脚本命令",
      "自动把 start 转成 deno.json 中的任务"
    ],
    "correctIndex": 2,
    "explanation": "package.json 脚本对 deno task 是一等公民。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "主线程用 postMessage 发送对象 `{ n: 1 }`，Worker 把 evt.data.n 改为 99。主线程的原始对象事后……",
    "options": [
      "被改为 99，因为对象被共享",
      "不变（{ n: 1 }），因为消息是结构化克隆的",
      "被删除",
      "被运行时冻结"
    ],
    "correctIndex": 1,
    "explanation": "postMessage 克隆数据，故修改不会跨线程泄漏（transferables 是例外）。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "CI 应使用不同的缓存位置。在 `deno cache` 前设置 DENO_DIR=/tmp/ci-cache 会让 Deno……",
    "options": [
      "改动项目根目录",
      "跳过锁文件",
      "授予 --allow-all",
      "把模块/npm 缓存放到 /tmp/ci-cache 下"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR 重定位缓存存储，CI 用它来制定缓存策略。",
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
    "question": "为共享浏览器/Deno 代码，deno.json compilerOptions.lib 包含 'dom'。对 deno check 的影响是什么？",
    "options": [
      "document 等浏览器全局会按所选库与 Deno 类型一同获得类型",
      "Dom 库使 Deno.* 总不可用",
      "它自动启用 --allow-net",
      "Lib 设置只影响 emit 的输出文件"
    ],
    "correctIndex": 0,
    "explanation": "lib 选项选定适用哪些全局类型库（例如 dom + deno.ns）。",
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
    "question": "同一程序导入两个版本：`jsr:@std/assert@0` 和 `jsr:@std/assert@1`，加载的是……",
    "options": [
      "总是一个合并的实例",
      "报错，禁止混合主版本",
      "可能两个不同的模块实例（解析 URL 不同），可能出现 instanceof/状态分离",
      "静默只用最新版本"
    ],
    "correctIndex": 2,
    "explanation": "带版本的 URL 是不同模块；通过锁文件/导入映射固定可避免意外重复。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "在服务器处理器里用 `console.log` 调试：请求处理器什么也没打，是因为……",
    "options": [
      "Deno.serve 中禁用了 console.log",
      "处理器可能根本没跑（路由/端口错了），或日志去了你没在看的服务器 stdout",
      "处理器必须把日志当作 Response 响应体返回",
      "Deno 无限缓冲日志"
    ],
    "correctIndex": 1,
    "explanation": "检查路由，并确认你正在看服务器进程的输出。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "http-server"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "两个顶层 await 都结束了，但 Deno.serve 服务器正在监听。脚本如何终止？",
    "options": [
      "因 await 结束而退出",
      "处理一个请求后退出",
      "Deno 在 5 秒后杀死空闲服务器",
      "作为服务器持续运行，直到 shutdown/中断"
    ],
    "correctIndex": 3,
    "explanation": "监听中的服务器是设计上长期的待处理工作。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "http-server"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "`deno test --no-check` 跳过……",
    "options": [
      "测试文件的类型检查，直接运行",
      "权限检查",
      "测试发现",
      "覆盖率收集"
    ],
    "correctIndex": 0,
    "explanation": "--no-check 用测试运行的安全性换取速度。",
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
    "question": "手改 deno.lock 成错误哈希后，下次 deno run 通常……",
    "options": [
      "在所有情况下静默修复",
      "忽略锁文件",
      "报错提示锁文件完整性/解析不匹配",
      "删除 deno.json"
    ],
    "correctIndex": 2,
    "explanation": "切勿手改锁文件；用 deno 命令重新生成它。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "在工作区成员内运行 `deno publish` 发布的是……",
    "options": [
      "把整个工作区当作一个包发布",
      "该成员包（使用其 deno.json 中自身的名称/版本/exports）",
      "什么都不发布；只能在根目录发布",
      "所有成员用同一版本一次性发布"
    ],
    "correctIndex": 1,
    "explanation": "每个成员按自身身份独立发布。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "某模块导出 `export const x = 1`，并声明未导出的 `const y = 2`。导入者用 `import * as m from './m.ts'`。m.y 是什么？",
    "options": [
      "2，因为 * 导入一切",
      "在所有情况下导入时都会报错",
      "字符串 'y'",
      "undefined，因为 y 未被导出"
    ],
    "correctIndex": 3,
    "explanation": "命名空间导入只暴露已导出的绑定；未导出声明保持私有。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "npm 包导入了原生 Node 插件（.node 二进制）。在 Deno 中最稳妥的预期是什么？",
    "options": [
      "它可能失败或需要启用，因为原生插件是已知兼容性边界",
      "它总能与 Node 中完全一致地工作",
      "它会被自动为 Deno 重新编译",
      "除了 --unstable-ffi 之外它什么都用不了"
    ],
    "correctIndex": 0,
    "explanation": "原生插件是 Node 兼容性可能不完整的领域之一，依赖前应先验证。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "runtime-core"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "`const text = await (await fetch('https://example.com/missing')).text();` 面对 404 时——await 会拒绝吗？",
    "options": [
      "会，fetch 在 404 时拒绝",
      "它解析为 null",
      "不会；它解析为 404 的响应体文本，且 res.ok 为 false",
      "它对缺失资源抛 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "HTTP 错误状态在网络层面仍是成功的 fetch；应检查 status/ok。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "EventTarget 示例：在有 addEventListener('ready', ...) 的目标上分发 `new Event('ready')` ——什么会运行？",
    "options": [
      "监听器总是在下一 tick 才运行",
      "已注册的 'ready' 监听器在 dispatchEvent 时同步运行",
      "什么也不运行；EventTarget 只存在于浏览器",
      "监听器被注册为权限提示"
    ],
    "correctIndex": 1,
    "explanation": "dispatchEvent 会同步调用该事件类型的监听器。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "workers"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "`deno fmt` 对带代码块的 markdown 文件，会如何处理围栏 TS 代码块？",
    "options": [
      "它把代码块剥掉",
      "它把代码块当测试执行",
      "fmt 从不碰 Markdown",
      "它可格式化所支持的 markdown 文件中嵌入的代码块"
    ],
    "correctIndex": 3,
    "explanation": "deno fmt 可处理 markdown，并能格式化其中围栏的代码块。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "testing"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "主线程跑了 5 秒同步数学的 CPU 循环。这期间定时器和 fetch 回调……",
    "options": [
      "在循环放弃/yield 或返回之前不会运行，因为事件循环被阻塞",
      "自动在其他线程并发运行",
      "排队在 Worker 中",
      "只是稍有延迟照样触发"
    ],
    "correctIndex": 0,
    "explanation": "同步计算会阻塞单主线程事件循环——这正是 Worker 要解决的场景。",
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
    "question": "`// @ts-expect-error` 放在一行实际上没有错误的代码上方，在 deno check 时会怎样？",
    "options": [
      "被静默忽略",
      "完全抑制下一行",
      "以 'unused @ts-expect-error directive' 报错，使检查失败",
      "该行运行两次"
    ],
    "correctIndex": 2,
    "explanation": "未使用的 expect-error 指令本身就是类型错误，可防止过时的抑制残留。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "在 VS Code 的 Deno 调试器下对 Deno.test 回调打断点，何时停下？",
    "options": [
      "断点在测试中从不生效",
      "测试在调试运行中执行到该行时",
      "测试必须是非 async 的，断点才能停下",
      "只有 --inspect-brk 才对测试有效"
    ],
    "correctIndex": 1,
    "explanation": "调试器附加的测试运行像正常执行一样命中断点。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "`deno --version` 打印哪些的版本？",
    "options": [
      "仅 CLI 帮助",
      "Node 和 npm 版本",
      "仅锁文件格式",
      "deno、v8 和 typescript"
    ],
    "correctIndex": 3,
    "explanation": "版本横幅列出三个内嵌引擎的版本。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "添加带匹配根目录通配的 deno.json 的新文件夹 packages/newpkg：何时成为成员？",
    "options": [
      "下次解析时会被通配自动拾取（可能需用一条 deno 命令刷新缓存/锁）",
      "只需重启编辑器",
      "在每个其他成员的配置里手动登记",
      "先发布到 JSR"
    ],
    "correctIndex": 0,
    "explanation": "通配声明的成员由 Deno 工具动态发现。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "--allow-net=localhost:8000 授予的权限与 --allow-net=localhost 有何不同？",
    "options": [
      "它还授予对 localhost 下文件的读取访问权限",
      "它为整个程序禁用权限提示",
      "它将网络访问限制为该主机上的 8000 端口，因此同一主机的其他端口仍被拒绝",
      "它只允许从 localhost 连接到本机，而不是向外连接"
    ],
    "correctIndex": 2,
    "explanation": "host:port 形式将授权限定到一个端口；仅主机的形式允许该主机的任意端口，这两种形式都不意味着文件、环境或运行权限。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "在 Deno 2 中如何将 JSON 文件作为模块导入？",
    "options": [
      "使用导入属性，例如 import data from './data.json' with { type: 'json' }",
      "像 .js 文件一样导入，不带任何属性",
      "JSON 导入只能用 fetch() 完成",
      "在真实文件旁命名一个 data.json.js 文件"
    ],
    "correctIndex": 0,
    "explanation": "JSON 模块需要 { type: 'json' } 导入属性，让加载器知道应将文件解析为数据而非 JavaScript；其他形式会失败或解析错误。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "deno.json 中的 \"unstable\" 数组有什么作用？",
    "options": [
      "它将失败的测试标记为不稳定并重试它们",
      "它将 Deno 二进制文件固定到预发布版本",
      "它将不稳定的 TypeScript 语法排除在检查之外",
      "它让项目选用不稳定的运行时功能（例如列出的功能名称），无需每次运行都传 CLI 标志"
    ],
    "correctIndex": 3,
    "explanation": "在 \"unstable\" 下列出功能会为该项目的运行启用它们，作用类似相应的 --unstable-* 标志；它不会改变测试重试或类型检查行为。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "runtime-core"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "在 Deno 中导入 'node:fs' 与导入 'npm:some-package' 有何区别？",
    "options": [
      "node: 从 npm 加载，npm: 加载内置模块",
      "node: 加载 Node.js 内置模块，而 npm: 从 npm 仓库加载包",
      "两种说明符总是解析到同一模块",
      "npm: 仅在 node: 失败时作为备选"
    ],
    "correctIndex": 1,
    "explanation": "node: 说明符映射到 Deno 附带的 Node 兼容内置模块；npm: 说明符从 npm 仓库获取第三方包。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "在 Deno.serve 处理函数中，除 Request 外的第二个参数是什么？",
    "options": [
      "请求已解析的 JSON 请求体",
      "服务器的 TLS 证书",
      "描述连接的信息对象，例如客户端的远程地址",
      "用于写入数据块的可写响应流"
    ],
    "correctIndex": 2,
    "explanation": "处理函数签名为 (req, info)，其中 info 携带 remoteAddr 等连接元数据；读取请求体和写入响应是单独的步骤。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "在 Deno 中 fetch() 默认跟随重定向时会发生什么？",
    "options": [
      "它会自动跟随重定向（直到上限），并以最终响应解析",
      "它在任何 3xx 响应时都会拒绝",
      "它返回 3xx 响应而不跟随",
      "它需要显式的 --allow-redirect 权限"
    ],
    "correctIndex": 0,
    "explanation": "使用 redirect: 'follow'（默认值）时，fetch 会透明地跟随重定向；设置 redirect:'manual' 则会暴露 3xx 响应。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Deno.mkdir 的 recursive 选项有什么作用？",
    "options": [
      "它在创建目录前删除其内容",
      "它在每个子目录中都创建该目录",
      "它递归地使新目录变为只读",
      "它按需创建缺失的父目录，且最终目录已存在时不报错"
    ],
    "correctIndex": 3,
    "explanation": "{ recursive: true } 像 mkdir -p 一样创建整条路径链，并容忍最终目录已存在；其他选项不属于 mkdir 的契约。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "以下各项按什么顺序运行：同步代码、已解析 Promise.then 回调、queueMicrotask 以及 setTimeout(..., 0) 回调？",
    "options": [
      "计时器回调总是先于微任务运行",
      "先同步代码，然后按队列顺序运行微任务（Promise 与 queueMicrotask），最后运行计时器回调",
      "queueMicrotask 回调在下一个宏任务之后运行",
      "Promise 只在计时器触发后运行"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript 会在下一个宏任务（如计时器）之前排空微任务队列（Promise 反应与 queueMicrotask），因此计时器不会抢占微任务。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Deno 测试运行器中的 test step（测试步骤）是什么？",
    "options": [
      "一条单独写成独立 Deno.test 调用的断言",
      "失败测试最多重试三次的重试机制",
      "测试内部用 t.step(name, fn) 运行的命名子检查，会报告自己的一行通过/失败结果",
      "在测试内测量的基准"
    ],
    "correctIndex": 2,
    "explanation": "t.step() 将断言分组为父测试下的命名子测试；它们不是独立文件、重试，也不是断言本身。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "deno lint --fix 会做什么？",
    "options": [
      "它应用提供了自动修复的规则的修复，就地重写违规代码",
      "它将所有文件重新格式化为 deno fmt 样式",
      "它删除每个未通过 lint 的文件",
      "它将 Deno 升级到最新的 lint 规则"
    ],
    "correctIndex": 0,
    "explanation": "--fix 应用规则提供的自动修复；lint 与格式化是单独工具，且 --fix 从不删除文件。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "一个 deno task 如何依赖另一个 task？",
    "options": [
      "在 shell 命令中以注释写出另一个 task 的名称",
      "链式调用时 task 自动按字母顺序运行",
      "只能在每个 task 中复制命令文本",
      "使用带 dependencies 数组的对象形式，例如 {\"build\": {\"command\": \"...\", \"dependencies\": [\"clean\"]}}"
    ],
    "correctIndex": 3,
    "explanation": "Deno 支持 task 对象，其 dependencies 会在命令之前运行；纯字符串 task 没有依赖机制。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "worker 脚本抛出未捕获错误时，主线程如何得知？",
    "options": [
      "主线程进程会自动以该错误退出",
      "通过 worker 的 onerror 事件（或 Worker 对象上的 error 事件），附带错误消息",
      "它只出现在 worker 自己的控制台中，别无他处",
      "postMessage 将其作为普通消息对象传递"
    ],
    "correctIndex": 1,
    "explanation": "未捕获的 worker 错误会以主线程中 Worker 上的错误事件形式呈现，主线程可以记录、重新拉起或优雅失败。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Deno.env.toObject() 返回什么？",
    "options": [
      "仅当前脚本设置过的变量",
      "磁盘上 .env 文件的文本内容",
      "当前所有可见环境变量的普通对象快照",
      "与环境保持实时联动的 Map"
    ],
    "correctIndex": 2,
    "explanation": "toObject() 将允许访问的环境复制为普通对象；它是快照，不是实时视图，也不是原始文件读取。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "在 Deno 的 TypeScript 下，const 断言（as const）让字面量对象获得什么类型？",
    "options": [
      "深度只读字面量类型，例如 { readonly x: 1 } 而不是 { x: number }",
      "属性拓宽为 string 的可变对象",
      "Any，抑制之后所有类型检查",
      "运行时生成的枚举"
    ],
    "correctIndex": 0,
    "explanation": "as const 收窄字面量并使属性只读，防止拓宽和之后的可变操作，且不影响运行时值。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "JSR 上版本说明符 jsr:@scope/pkg@1 是什么意思？",
    "options": [
      "恰好仅版本 1.0.0",
      "该名称下首次发布的版本",
      "版本 1 的预发布 canary 构建",
      "该包最新的 1.x.x 版本（主版本简写），由锁文件解析并固定"
    ],
    "correctIndex": 3,
    "explanation": "如 @1 的裸主版本号会选择最新的匹配 1.x.x；锁文件随后固定确切的解析版本以保证可重现性。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "如何让 Deno 的 inspector 监听特定地址和端口？",
    "options": [
      "设置环境变量 INSPECT_PORT",
      "用 --inspect=127.0.0.1:9229（host:port 形式）代替裸 --inspect 标志",
      "inspector 地址只能在 deno.json 中设置",
      "只能改脚本打开 socket"
    ],
    "correctIndex": 1,
    "explanation": "--inspect 标志接受 host:port 以绑定所选接口；裸 --inspect 使用默认回环地址和端口。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "在 Deno 模块中 import.meta.main 告诉你什么？",
    "options": [
      "模块是否从 JSR 导入",
      "TypeScript 检查是否启用",
      "该模块是否是程序入口点（仅最初运行的模块为 true）",
      "运行代码的 Deno 二进制文件的 URL"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.main 仅在主模块/入口模块中为 true，因此是守卫直接执行时才应运行代码的可靠方式。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "deno completions 做什么？",
    "options": [
      "它打印供 deno CLI 使用的 shell 补全脚本（bash/zsh/fish）以便加载",
      "它自动补齐 deno.json 中缺失的字段",
      "它下载 npm 依赖的补全",
      "它完成中断的 deno compile 构建"
    ],
    "correctIndex": 0,
    "explanation": "deno completions <shell> 输出 deno 子命令和标志的补全，让你的 shell 能补全它们；它不触碰项目依赖。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "deno remove <package> 对 Deno 项目配置做什么？",
    "options": [
      "它仅从全局 DENO_DIR 缓存中删除该包",
      "它卸载 Deno 本身",
      "它从每个源文件中移除 import 语句但不触碰配置",
      "它从 deno.json/package.json 配置中移除该依赖并更新锁文件"
    ],
    "correctIndex": 3,
    "explanation": "deno remove 编辑项目的依赖声明（imports/package.json）并刷新 deno.lock，使安装保持一致。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "在 Deno 工作区中，共享锁文件位于何处？",
    "options": [
      "每个成员一个独立锁文件，从不共享",
      "工作区根目录，由所有成员共享",
      "仅在运行 deno publish 的人的机器上",
      "每个成员的 node_modules 文件夹内部"
    ],
    "correctIndex": 1,
    "explanation": "工作区使用单个根 deno.lock，使每个成员解析到相同的依赖版本；没有按成员拆分的锁文件。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Deno.permissions.revoke({ name: 'read' }) 在运行时能做什么？",
    "options": [
      "无需标志即授予全部权限",
      "列出进程持有的每项权限",
      "要求撤销先前授予的某项权限",
      "撤销 Deno 二进制文件启动的能力"
    ],
    "correctIndex": 2,
    "explanation": "Permissions API：query 检查状态，request 请求用户授权，revoke 收回授权使后续操作再次被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "为什么变量动态导入如 await import(someVar) 有时会在 Deno 中获取意外的代码？",
    "options": [
      "因为说明符在运行时才解析，类型检查器无法像静态导入那样预先解析或检查缓存",
      "动态导入完全绕过模块缓存",
      "动态导入忽略权限标志",
      "静态导入才是在运行时解析的，不是动态导入"
    ],
    "correctIndex": 0,
    "explanation": "静态导入在 deno check 时分析；计算得出的说明符只有执行时才知道，因此错误出现较晚，缓存方式也不同。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "deno.json 中的 compilerOptions.types 控制什么？",
    "options": [
      "发布时使用的 favicon 类型",
      ".ts 文件是转译还是类型检查",
      "deno fmt 格式化的文件扩展名",
      "哪些 @types / 环境类型包被自动纳入编译，从而限制默认包含全部类型的行为"
    ],
    "correctIndex": 3,
    "explanation": "types 列出要包含的环境类型包，避免 node_modules/@types 中无关的全局类型泄漏进程序。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "--node-modules-dir CLI 标志与 deno.json 的 nodeModulesDir 设置有何区别？",
    "options": [
      "两者相同，且设置会以错误覆盖任何标志",
      "该标志逐次启用；设置使 node_modules 物化成为项目的默认行为",
      "该标志仅用于 deno publish，设置仅用于编辑器",
      "deno.json 中的 nodeModulesDir 改为禁用 npm 支持"
    ],
    "correctIndex": 1,
    "explanation": "--node-modules-dir 为一次运行启用创建 node_modules；deno.json 的 nodeModulesDir 将其设为项目长期默认（manual/auto 等变体调整时机）。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "deno-json"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Deno.serve 处理函数如何向客户端流式发送事件（例如 Server-Sent Events）？",
    "options": [
      "让处理函数 Promise 在全部事件完成前保持未解析",
      "从处理函数直接写入客户端 socket",
      "返回一个 Response，其 body 是 ReadableStream，事件发生时入队编码后的数据块",
      "流式响应需要第三方框架"
    ],
    "correctIndex": 2,
    "explanation": "基于 ReadableStream 构建的 Response 会增量发送数据块；先等待全部完成则会缓冲整个载荷而非流式发送。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "在 Deno 中如何用 fetch() 发送 multipart/form-data 请求体？",
    "options": [
      "构建 FormData 对象，追加字段/文件，并将其作为 fetch 请求体传入，不自行设置 Content-Type",
      "将 Content-Type 设为 application/json 并传入 FormData",
      "将表单编码为 URL 中的查询字符串",
      "multipart 请求体需要 Deno 缺失的 node: 库"
    ],
    "correctIndex": 0,
    "explanation": "fetch 会根据 FormData 自动设置 multipart 边界头；手动设置 Content-Type 会破坏该边界。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Deno.readLink(path) 对符号链接返回什么？",
    "options": [
      "目标处文件的内容",
      "链接是否损坏的布尔值",
      "链接本身的写权限",
      "符号链接指向的目标路径（字符串）"
    ],
    "correctIndex": 3,
    "explanation": "readLink 报告链接指向何处；用 readFile 通过链接读取是跟随链接的单独操作。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "两个 Deno worker 能用什么来彼此及与主线程同样地广播消息？",
    "options": [
      "只能向特定的父 worker 用 postMessage",
      "共享通道名称的 BroadcastChannel，如 Web 平台那样",
      "工作目录中的共享文件",
      "所有线程共享的 Deno.env 变量"
    ],
    "correctIndex": 1,
    "explanation": "BroadcastChannel 将消息传递给跨上下文中持有同名通道的其他每个持有者，不同于定向的 worker postMessage。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "如何为某一个 Deno 测试关闭特定的 sanitizer？",
    "options": [
      "在测试上方添加注释 // no-sanitize",
      "全局设置环境变量 DENO_NO_SANITIZE=1",
      "在测试选项对象中传入，例如 Deno.test({ name: 'x', sanitizeOps: false }, fn)",
      "sanitizer 只能为整次运行一次性禁用"
    ],
    "correctIndex": 2,
    "explanation": "sanitizer 开关是按测试的选项（sanitizeOps、sanitizeResources、sanitizeExit）；没有针对单个测试的环境变量全局开关。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "CLI 选项如何为单次运行覆盖 deno.json 中的 fmt 设置？",
    "options": [
      "如 --line-width 等标志对该次调用优先于配置文件",
      "deno.json 总是优先于 CLI 标志",
      "必须编辑 deno.json；fmt 没有选项标志",
      "只有环境变量能覆盖 deno.json"
    ],
    "correctIndex": 0,
    "explanation": "命令行 fmt 标志会为该次运行覆盖 deno.json 的值，CI 可借此在不改项目配置的情况下强制行宽。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "当 deno task 声明 dependencies 时，它们按什么顺序运行？",
    "options": [
      "在 task 命令之后，作为清理步骤",
      "与命令并行，与命令竞争",
      "仅在命令失败时",
      "在 task 自身命令之前；多个 dependencies 在它之前运行（按声明列表排序）"
    ],
    "correctIndex": 3,
    "explanation": "dependencies 是先运行的前置条件；它们不是后置步骤、并行竞争者或失败处理程序。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "SharedArrayBuffer 与 Atomics 在 postMessage 之外为 Deno worker 增加了什么？",
    "options": [
      "它们让 worker 不再需要 --allow-read",
      "worker 线程可并发读写真正共享的内存（Atomics 保障安全协调）",
      "它们在 worker 与主线程间共享 DOM",
      "它们使 postMessage 变为同步"
    ],
    "correctIndex": 1,
    "explanation": "postMessage 复制数据；SharedArrayBuffer 共享一块缓冲区，Atomics 提供并发访问的同步原语。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "deno run --env-file=.staging 与普通 deno run 有何不同？",
    "options": [
      "它将当前环境写入 .staging",
      "它将文件路径作为 Deno.args[0] 传给脚本",
      "它在脚本运行前（按 --allow-env 规则）将该 .env 文件的变量加载到进程环境",
      "它只能在 CI 中运行，本地不行"
    ],
    "correctIndex": 2,
    "explanation": "--env-file 为该次运行预加载命名的 env 文件；脚本仍通过 Deno.env 读取值，仍需要匹配的权限范围。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Deno 中仅类型导入（import type）与常规导入的实际区别是什么？",
    "options": [
      "import type 在运行时被擦除，不加载目标模块的代码",
      "import type 加载模块但跳过类型检查",
      "常规导入被擦除，仅类型导入运行代码",
      "两种形式以完全相同方式执行导入模块"
    ],
    "correctIndex": 0,
    "explanation": "仅类型导入仅供检查器使用，因此打包器/转译器会丢弃它们；运行时导入会真正求值该模块。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "为什么 JSR 的包文档强调导出符号上的 JSDoc 注释？",
    "options": [
      "JSR 将 JSDoc 示例作为测试套件执行",
      "未文档化的导出对使用者完全不可见",
      "JSDoc 决定包的版本号",
      "JSR 从导出上的 JSDoc 渲染文档，优质 JSDoc（示例、参数）即成为发布的包文档"
    ],
    "correctIndex": 3,
    "explanation": "JSR 将 JSDoc 显示为 docs.deno.com 风格的 API 文档；JSDoc 缺失或单薄意味着包页面空白令人困惑。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "哪个覆盖率输出选项是针对期待 Cobertura 风格报告的 CI 服务？",
    "options": [
      "--coverage-format=cobertura 不存在；只有控制台文本可用",
      "deno coverage --lcov，输出 lcov 格式报告",
      "覆盖率 XML 由 deno lint --fix 生成",
      "CI 覆盖率需要第三方插件"
    ],
    "correctIndex": 1,
    "explanation": "deno coverage --lcov 写入常见 CI 覆盖率上传器消费的 lcov 输出；普通 deno coverage 打印终端表格。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "--allow-sys=uid 相比裸 --allow-sys 额外授予什么？",
    "options": [
      "uid 加上无限 env 访问",
      "以该 uid 运行子进程的权限",
      "仅 uid 系统查询（Deno.uid()）的访问，其他 sys 调用仍被拒绝",
      "什么都不多；带范围的 sys 标志被忽略"
    ],
    "correctIndex": 2,
    "explanation": "带范围的 sys 授权收窄到命名的查询类别，如仅 uid，因此 Deno.uid() 可用，但 hostname/os 查询仍会抛错。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "deno install --global -n <name> <script-url> 做什么？",
    "options": [
      "将脚本安装为可从 shell 运行的命名可执行命令，并记录其权限",
      "将 Deno 本身安装到 name 文件夹",
      "将脚本作为 Set 添加到 deno.json 的 tasks 中",
      "将脚本复制到 DENO_DIR/bin 但没有入口点"
    ],
    "correctIndex": 0,
    "explanation": "deno install --global 为脚本创建启动可执行文件（名称由 -n 指定），使其像普通 CLI 工具一样运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "为什么 deno.lock 为远程依赖存储完整性哈希？",
    "options": [
      "哈希仅供编辑器显示，从不校验",
      "它们让 Deno 能静默跳过重新下载已变更模块",
      "哈希取代了版本说明符的需要",
      "使 Deno 能检测同一说明符下锁定的依赖内容是否意外变更"
    ],
    "correctIndex": 3,
    "explanation": "锁文件固定版本加内容哈希；不匹配时发出警告/失败，而不是静默信任被替换的代码。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "工作区根 deno.json 与成员 deno.json 在角色上可以有何不同？",
    "options": [
      "成员根本不能有自己的 deno.json",
      "根声明成员与共享设置；成员保留自身包配置（名称、exports、tasks）",
      "根必须包含全部源代码，成员不能",
      "只要根存在，成员配置就被忽略"
    ],
    "correctIndex": 1,
    "explanation": "工作区根登记成员并保存共享配置，每个成员仍各有其包级 deno.json。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "带权限代码在非交互（无 TTY）下运行并请求未由标志授予的权限时，会发生什么？",
    "options": [
      "进程永久挂起等待键盘输入",
      "自动授予以保持 CI 通过",
      "请求被拒绝（权限 Promise 解析为 denied），而不提示",
      "以 TypeScript 错误崩溃"
    ],
    "correctIndex": 2,
    "explanation": "没有终端可供提示时，Deno 会拒绝未授予的权限请求，这就是 CI 必须传入显式 --allow-* 标志的原因。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "cli-tooling"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "两个 Deno 模块之间的循环导入在首次加载时做什么？",
    "options": [
      "循环中看到部分初始化的绑定（提升的函数声明可用；const 值可能仍在 TDZ 中）",
      "在 Deno 中总在解析时失败",
      "两个模块在任一运行代码前都完全求值",
      "Deno 禁止循环并自动重写它们"
    ],
    "correctIndex": 0,
    "explanation": "ES 模块循环深度优先求值，因此在循环中途到达的导入方可能观察到尚未初始化的 const/let 导出——这是 undefined/TDZ 错误的经典来源。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "runtime-core"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "deno.json 中的 lock 字段配置什么？",
    "options": [
      "源文件在编辑器中是否锁定为只读",
      "JSR 包名称的发布锁定",
      "deno.lock 条目的排序顺序",
      "锁文件行为与位置，例如是否使用锁文件以及放在何处（false 禁用）"
    ],
    "correctIndex": 3,
    "explanation": "lock 选项（布尔值或 {path}）控制 Deno 是否写入 deno.lock 以及写到何处，而非默认 ./deno.lock。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "当 Deno 从 ESM 代码导入 CommonJS npm 包时，默认导出通常如何获得？",
    "options": [
      "Deno 仅将 CJS 转为 ESM 命名导出，没有默认导出",
      "通过包的 module.exports 作为默认导出（命名导出在可静态分析处检测）",
      "命名导入是支持 CJS 的唯一形式",
      "CJS 包默认导出总是 undefined"
    ],
    "correctIndex": 1,
    "explanation": "Node 兼容性将 CommonJS module.exports 暴露为默认导入，并尽力检测命名导出——这就是默认导入互操作性重要的原因。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "为什么 Deno 中状态为 204（或 304）的 Response 必须有 null 请求体？",
    "options": [
      "204 响应静默丢弃传入的任何请求体",
      "允许请求体但客户端会忽略",
      "这些状态被定义为无请求体；传入请求体字符串会抛错",
      "只有 HEAD 响应可以有 null 请求体"
    ],
    "correctIndex": 2,
    "explanation": "204 No Content 与 304 Not Modified 不得携带请求体，fetch 规范/Deno 通过对非 null 请求体抛错来强制执行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "url.searchParams.set('page','2') 对 Deno 中的 URL 对象做什么？",
    "options": [
      "它更新查询字符串（替换已有的任何 page 值），url.href 反映变更",
      "它仅内部存储该值，不改变 href",
      "searchParams 构造后只读",
      "它每次追加第二个 page 参数"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams 与 URL 实时联动：set() 替换该键的值并序列化回 href。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "对已打开 Deno.FsFile 的 statSync/stat 与 Deno.stat(path) 有何不同？",
    "options": [
      "相同，只是总是忽略符号链接",
      "文件 stat 需要 --allow-env",
      "Deno.stat(path) 统计内容；file.stat() 仅统计元数据，差别在于错误",
      "它统计已打开的文件描述符，因此即使打开后路径被重命名或取消链接仍可用"
    ],
    "correctIndex": 3,
    "explanation": "类 fstat 的元数据来自已打开句柄，避免新的路径查找——当打开后路径变更时有用。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "structuredClone(value) 在 Deno 中给了你 JSON.parse(JSON.stringify(value)) 所没有的什么？",
    "options": [
      "共享嵌套对象的浅拷贝",
      "按 Web 平台算法保留 Date、Map、Set、RegExp 及循环等类型的深克隆",
      "保证对每种输入都更快的克隆",
      "仅克隆可 JSON 序列化值，但更快"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone 处理丰富的内置类型和循环图，而 JSON 往返会损坏或拒绝它们。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "@std/assert 的 assertInstanceOf(value, cls) 检查什么？",
    "options": [
      "value 严格等于 cls 的构造函数",
      "cls 是 value 原型的子类",
      "value 是 cls 的实例（instanceof），否则失败",
      "value 具有 cls 的属性，不论原型"
    ],
    "correctIndex": 2,
    "explanation": "assertInstanceOf 测试原型链，不同于 assertEquals 深相等或 assertStrictEquals 同一性。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "deno.json 的 lint.rules include/exclude 与 lint 的顶级 ignore 有何不同？",
    "options": [
      "rules 的 tags/rules 调整运行哪些 lint 规则；exclude（在 lint 配置中）将路径完全排除在 lint 之外",
      "include 使 lint 格式化文件，exclude 使其删除文件",
      "rules 字段改为控制 fmt 缩进",
      "lint 路径没有 exclude 支持"
    ],
    "correctIndex": 0,
    "explanation": "lint.rules 选择规则集/标签和显式规则，而路径排除则整文件跳过——两个易混淆的不同旋钮。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "`console.log(JSON.stringify({a: undefined, b: 1}))` 在 Deno 中打印什么？",
    "options": [
      "{\"a\":null,\"b\":1}",
      "{\"a\":undefined,\"b\":1}",
      "它抛 TypeError",
      "{\"b\":1} — JSON.stringify 丢弃值为 undefined 的属性"
    ],
    "correctIndex": 3,
    "explanation": "JSON.stringify 省略值为 undefined（或函数/符号）的属性；null 仅在值实际为 null 时出现。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "在健康 example.com 上带 --allow-net 运行 `const r = await fetch('https://example.com', { method: 'HEAD' }); console.log(r.status === 200 ? 'ok' : 'bad')` 打印什么？",
    "options": [
      "bad",
      "ok",
      "它抛错，因为 HEAD 响应没有请求体可读",
      "什么都不打印；fetch HEAD 从不解析"
    ],
    "correctIndex": 1,
    "explanation": "HEAD 行为像 GET 但没有请求体；在有网络权限且主机健康时，状态检查仍正常解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "`await Deno.mkdir('./a/b/c', { recursive: true }); console.log('made')` 打印什么？",
    "options": [
      "made，但只有 a/b/c 存在，其父目录不存在",
      "仅第二次运行报 AlreadyExists 错误",
      "made，且 a、a/b、a/b/c 全部现在存在",
      "它抛错，因为 a 尚不存在"
    ],
    "correctIndex": 2,
    "explanation": "递归 mkdir 创建父目录并容忍已存在目录，因此调用成功并打印 made。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "cfg.json 为 {\"port\": 9000} 时，在 --allow-read 下运行 `import data from './cfg.json' with { type: 'json' }; console.log(data.port)` 打印什么？",
    "options": [
      "9000",
      "undefined，因为 JSON 导入返回字符串",
      "因为不支持属性而报解析错误",
      "调用 JSON.parse(data) 后才得到 9000"
    ],
    "correctIndex": 0,
    "explanation": "使用 json 导入属性时，模块默认导出是已解析对象，因此可直接读 .port。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "`const u = new URL('https://x.dev/search?q=deno'); u.searchParams.set('page','2'); console.log(u.href)` 打印什么？",
    "options": [
      "https://x.dev/search?q=deno（href 不变）",
      "https://x.dev/search?page=2（set 替换整个查询）",
      "https://x.dev/search?q=deno&page=2&page=2",
      "https://x.dev/search?q=deno&page=2"
    ],
    "correctIndex": 3,
    "explanation": "searchParams 是实时的：set() 添加/替换该键，href 序列化更新后的查询字符串。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "`Deno.test({ name: 'steps', sanitizeOps: false }, async (t) => { await t.step('inner', () => {}); })` ——运行器显示什么？",
    "options": [
      "它因 sanitizeOps:false 不是合法语法而失败",
      "steps 测试通过，内含通过的子步骤 inner，并为其禁用 ops sanitisation",
      "inner 作为独立的顶层测试文件运行",
      "测试被跳过，因为 steps 需要标志"
    ],
    "correctIndex": 1,
    "explanation": "步骤子测试嵌套报告在父测试下，sanitizeOps:false 等按测试选项会被遵守。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "`const m = new Map(); m.set('k', 1); console.log(structuredClone(m).get('k'))` 打印什么？",
    "options": [
      "undefined — structuredClone 将 Map 转为普通对象",
      "它抛错，因为 Map 不能克隆",
      "1",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone 保留 Map（不同于 JSON 往返产生 {}），因此 get('k') 为 1。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "`deno.json` 设置 `\"unstable\": [\"kv\"]` 且代码使用 `await Deno.openKv()`，在普通 `deno run main.ts` 下运行时会发生什么？",
    "options": [
      "可用——项目配置启用了 kv 不稳定功能，无需 CLI 标志",
      "抛 UnstableError，因为配置不能启用不稳定 API",
      "提示添加 --unstable-kv 后继续",
      "仅 deno check 能看到该不稳定设置"
    ],
    "correctIndex": 0,
    "explanation": "unstable 数组让项目选用所列功能，因此其背后的运行时 API 在普通运行下可用。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "runtime-core"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "worker 中 `const ch = new BroadcastChannel('room'); ch.postMessage('hi');`，主线程也在 'room' 上监听——主线程收到什么？",
    "options": [
      "什么都没有——BroadcastChannel 仅适用于两个 worker 之间",
      "发送的精确对象同一性，按引用共享",
      "报错因为通道需要 --allow-net",
      "其 BroadcastChannel message 事件上的字符串 'hi'（发送方本身不会收到自己的消息）"
    ],
    "correctIndex": 3,
    "explanation": "BroadcastChannel 是跨上下文的同源消息传递（非网络 I/O），传递给通道的其他持有者，因此无需 --allow-net。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "`console.log(Deno.env.toObject().CI)` 在带 `--allow-env=CI` 且 shell 中 CI=true 时打印什么？",
    "options": [
      "undefined，因为 toObject 排除了 CI",
      "true",
      "它抛错，因为 toObject 需要裸 --allow-env",
      "列出全部变量的对象，而不只是 CI"
    ],
    "correctIndex": 1,
    "explanation": "toObject() 以普通对象返回允许的部分，因此已授予的 CI 条目存在且为字符串值。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "在 deno check 下，`export const cfg = { port: 8000 } as const; type P = typeof cfg.port; const p: P = 8000;` —— p 被接受为什么类型？",
    "options": [
      "number（拓宽），因此任意数字都可赋值",
      "string，因为 as const 强制字符串字面量",
      "字面量类型 8000，因此 p: 8000 合法，但向 P 赋值 9000 会报错",
      "any，因此每次赋值都通过"
    ],
    "correctIndex": 2,
    "explanation": "as const 给出只读字面量类型：cfg.port 为类型 8000，该类型的变量只接受 8000。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "在 --allow-read --allow-write 下，`await Deno.symlink('./real.txt', './link.txt'); console.log(await Deno.readLink('./link.txt'))` 打印什么？",
    "options": [
      "./real.txt",
      "real.txt（规范化的裸名称）",
      "real.txt 的内容",
      "它抛错，因为 readLink 需要 --allow-env"
    ],
    "correctIndex": 0,
    "explanation": "readLink 返回符号链接存储的目标字符串，此处即传给 symlink() 的相对路径。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "处理函数 `(req, info) => new Response(info.remoteAddr.hostname)`，请求来自 127.0.0.1 时，请求体是什么？",
    "options": [
      "服务器的主机名，不是客户端的",
      "handlers 中 info 为 undefined，因此抛错",
      "改为请求的 Host 头值",
      "127.0.0.1"
    ],
    "correctIndex": 3,
    "explanation": "处理函数第二个参数携带连接信息；remoteAddr.hostname 是客户端地址，不是 Host 头或服务器名。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "`const fd = await Deno.open('./out.bin', { create: true, write: true }); await fd.write(new TextEncoder().encode('A')); console.log((await fd.stat()).size)` 打印什么？",
    "options": [
      "调用 close() 前为 0",
      "1",
      "它抛错，因为此处 stat 需要路径参数",
      "3（TextEncoder 对象大小）"
    ],
    "correctIndex": 1,
    "explanation": "写入一字节后已打开文件的大小为 1；file.stat() 读取实时描述符，无需 close 即可观察。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "`deno task build`，其中 deno.json 为 `\"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }` 且 clean 为 `\"clean\": \"echo clean\"` ——输出顺序是什么？",
    "options": [
      "先 deno check，再 clean 作为清理",
      "两者并发运行，顺序是竞态",
      "先打印 clean，再运行 deno check",
      "它报错，因为 dependencies 需要 --unstable-task"
    ],
    "correctIndex": 2,
    "explanation": "task dependencies 按声明顺序在所依赖命令之前运行——先 clean，再 build 命令。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "单个 worker 中 `const s = new SharedArrayBuffer(4); new Int32Array(s)[0] = 7; console.log(new Int32Array(s)[0])` 打印什么？",
    "options": [
      "7",
      "0 —— 访问时制作副本",
      "没有 --allow-all 时抛错",
      "undefined，因为类型化数组忽略 SAB"
    ],
    "correctIndex": 0,
    "explanation": "SharedArrayBuffer 视图写入共享缓冲区本身，因此同一上下文的第二个视图读到 7；跨 worker 时共享同一后备存储。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": ".staging 设置 MODE=staging 且 main.ts（带 env 权限）记录 Deno.env.get('MODE') 时，`deno run --env-file=.staging main.ts` 打印什么？",
    "options": [
      "undefined，因为 --env-file 只影响 deno task",
      "字面文本 MODE=staging",
      "null，因为 env 文件需要 dotenv 包",
      "staging"
    ],
    "correctIndex": 3,
    "explanation": "--env-file 在执行前将命名文件加载到环境，因此 Deno.env.get('MODE') 得到 staging。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "`import type { User } from './types.ts'; const u: User = { id: 1 }; console.log(u.id)` ——运行时加载什么？",
    "options": [
      "types.ts 执行，其顶层日志打印",
      "仅 main.ts 自身代码；仅类型导入被擦除，types.ts 不求值",
      "它抛错，因为类型导入运行时需要 --allow-read",
      "User 是值为 undefined 的运行时值"
    ],
    "correctIndex": 1,
    "explanation": "import type 纯粹是检查器构造；types.ts 在运行时什么都不运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "已授予 net 权限后 `await Deno.permissions.revoke({ name: 'net' })`，然后非交互运行（没有可供提示的 TTY）下 `await fetch('https://example.com')`，然后再 `await fetch('https://example.com')`——fetch 做什么？",
    "options": [
      "成功，因为 revoke 只影响 read",
      "再次提示，yes 后成功",
      "以 PermissionDenied 错误拒绝网络访问",
      "抛关于 revoke 语法的 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "撤销收回了授权，因此后续 fetch 被权限系统拒绝，而不是在此流程中提示后成功。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "模块 a.ts（`import './b.ts'; export const a = 1; console.log('a')`）与 b.ts（`import './a.ts'; console.log('b')`），main 导入 a.ts。控制台顺序是什么？",
    "options": [
      "先 b 后 a",
      "先 a 后 b",
      "a、b、a 再次（每模块两次）",
      "运行前抛循环导入错误"
    ],
    "correctIndex": 0,
    "explanation": "深度优先求值先运行 b（其对 a 的导入已在进行中，故跳过），然后 a 的主体继续——因此先 b 后 a。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "`deno coverage --lcov ./cov.lcov` 在 `deno test --coverage` 后运行 ——.lcov 文件用于什么？",
    "options": [
      "Deno 将覆盖率重新导入 deno.lock",
      "仅供人查看、由 deno fmt 格式化显示",
      "调试断点的源映射",
      "供理解 lcov 格式的外部 CI/覆盖率工具使用"
    ],
    "correctIndex": 3,
    "explanation": "--lcov 输出供 CI 上传器使用的 lcov 格式记录；重新导入或格式化它不是 Deno 工作流。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "`console.log(new URL('https://EXAMPLE.com:443/Path').hostname)` 在 Deno 中打印什么？",
    "options": [
      "EXAMPLE.com（保留大小写）",
      "example.com",
      "example.com:443",
      "它抛错，因为主机名输入必须小写"
    ],
    "correctIndex": 1,
    "explanation": "URL 解析将主机名规范化为小写（并从 host 丢弃默认端口），因此 hostname 为 example.com。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "`const body = new FormData(); body.append('name', 'deno'); const r = await fetch(url, { method: 'POST', body });` ——Deno 发送的 Content-Type 是什么？",
    "options": [
      "application/x-www-form-urlencoded",
      "application/json",
      "multipart/form-data; boundary=<generated boundary>",
      "text/plain; charset=utf-8"
    ],
    "correctIndex": 2,
    "explanation": "传入 FormData 使 fetch 以 Content-Type 中生成的边界序列化 multipart；手动覆盖会破坏请求体。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "`deno lint --fix bad.ts` 命中可修复规则（例如 no-extra-boolean-cast 式修复）后，bad.ts 如何变化？",
    "options": [
      "被重写，应用了该规则的自动修复",
      "不变，因为 --fix 只报告",
      "已删除，因为它未通过 lint",
      "以 deno fmt 默认值全面格式化"
    ],
    "correctIndex": 0,
    "explanation": "--fix 就地应用可修复规则的编辑；不可修复的发现仅报告，格式化仍是 deno fmt 的工作。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "`console.log(import.meta.main)` 在通过 `deno run main.ts` 运行的入口文件中，与被导入的辅助模块中分别打印什么？",
    "options": [
      "两者都为 false，因为 main 仅用于 Worker 脚本",
      "程序两个模块都为 true",
      "在 worker 范围外抛错",
      "main.ts 为 true；辅助模块为 false"
    ],
    "correctIndex": 3,
    "explanation": "import.meta.main 只标记入口点模块；被导入模块看到 false。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "`queueMicrotask(() => console.log('micro')); Promise.resolve().then(() => console.log('promise')); console.log('sync'); setTimeout(() => console.log('timer'), 0);` 按何顺序打印？",
    "options": [
      "sync, timer, micro, promise",
      "sync, micro, promise, timer",
      "micro, promise, sync, timer",
      "sync, promise, micro, timer"
    ],
    "correctIndex": 1,
    "explanation": "同步日志先行，然后按注册顺序排空微任务（queueMicrotask 在其后的 Promise 反应之前），最后计时器宏任务。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "`const a = [1,2]; const b = structuredClone(a); b.push(3); console.log(a.length)` 打印什么？",
    "options": [
      "3（克隆共享数组）",
      "undefined，因为 structuredClone 返回冻结副本",
      "2",
      "它抛错，因为数组需要 JSON"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone 深拷贝，改变克隆不会影响原数组长度 2。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "带 --allow-read 时 `try { await Deno.readTextFile('./missing.txt'); } catch (e) { console.log(e.name); }` 打印什么？",
    "options": [
      "NotFound",
      "PermissionDenied",
      "InvalidData",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "缺失的可读路径是 NotFound 错误；权限问题则会显示为 PermissionDenied。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "有网络/缓存时 `const spec = 'jsr:@std/assert@1'; const m = await import(spec); console.log(typeof m.assertEquals)` 打印什么？",
    "options": [
      "undefined，因为动态 jsr 导入不受支持",
      "它抛错，因为说明符必须是字面量",
      "object（模块命名空间本身作为函数）",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "变量说明符在运行时仍解析为 JSR 模块说明符，assertEquals 是导出的函数。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "`deno check` 对 `const x: string = 42;` 运行（deno.json compilerOptions.types=[\"node\"] 且无 @types/node 时）——错误仍是哪一种？",
    "options": [
      "无错误，因为 types 将检查限制为 node 类型",
      "普通类型赋值错误（number 不可赋值给 string）；types[] 仅过滤环境包含",
      "仅关于缺失 types 包的错误，掩盖赋值错误",
      "崩溃，因为 types 必须包含 dom"
    ],
    "correctIndex": 1,
    "explanation": "compilerOptions.types 限制自动包含的环境类型；它不禁用文件自身的普通类型检查。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Deno 下 `import express from 'npm:express@4'; console.log(typeof express)` 打印什么？",
    "options": [
      "object — CJS 包没有默认导出",
      "调用 express() 前为 undefined",
      "function（CommonJS express 工厂作为默认导出）",
      "它抛错，因为 npm: 不能加载 CJS"
    ],
    "correctIndex": 2,
    "explanation": "Node 兼容性加载 CJS 包，并将 module.exports（express 函数）暴露为默认导出。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Deno.serve 中处理函数 `() => { throw new Error('boom'); }` ——客户端收到什么？",
    "options": [
      "500 Internal Server Error 响应（Deno 记录处理函数错误），而不是连接挂起",
      "字面文本 boom 作为 200 请求体",
      "404，因为抛错路由到未找到",
      "服务器进程立即退出"
    ],
    "correctIndex": 0,
    "explanation": "逃出处理函数的异常被服务器运行时捕获、记录，并转为该请求的 500。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Deno 中构造 `new Response('hello', { status: 204 })` 会做什么？",
    "options": [
      "仍以状态 204 发送 hello",
      "静默丢弃 hello 并发送空 204",
      "改为状态 200 以保留请求体",
      "构造时抛错，因为 204 不得有请求体"
    ],
    "correctIndex": 3,
    "explanation": "按 fetch 规范，无请求体状态（204/304）在构造时拒绝非 null 请求体。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "对 301 且使用 { redirect: 'manual' } 时，`const r = await fetch('https://example.com/redirect', { redirect: 'manual' }); console.log(r.type, r.status)` 打印什么？",
    "options": [
      "basic 301 — manual 模式暴露原始 3xx 响应及其状态与头",
      "opaqueredirect 0 — manual 模式产生不透明重定向过滤响应且不跟随",
      "followed 200 — manual 仍跟随，只是没有请求体",
      "error 0 — manual 模式拒绝 Promise"
    ],
    "correctIndex": 1,
    "explanation": "按 fetch 规范，redirect:'manual' 解析为 opaqueredirect 过滤响应（type 'opaqueredirect'，status 0），而不跟随或暴露 3xx 细节。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./x.txt', 'hi');` 仅带 `--allow-read` 运行（文件不存在）——结果是什么？",
    "options": [
      "仍写入 hi，因为 read 意味着 write",
      "在任意终端提示并在批准后写入",
      "以 PermissionDenied 拒绝/报错；x.txt 不被创建",
      "先创建空文件再报错"
    ],
    "correctIndex": 2,
    "explanation": "写入需要 --allow-write（带范围或裸标志）；仅 read 权限会拒绝创建/写入。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "`console.log(Deno.uid())` 在 `--allow-sys=uid` 下打印什么？",
    "options": [
      "当前用户的数字 uid（number）",
      "PermissionDenied，因为 uid 需要裸 --allow-sys",
      "undefined — uid 是字符串路径",
      "用户名字符串而非数字"
    ],
    "correctIndex": 0,
    "explanation": "带范围的 sys 授权只暴露命名的查询；uid 返回数字用户 ID。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "工作区根 deno.json 有 `\"lock\": false` 且某成员运行 `deno cache` ——deno.lock 如何？",
    "options": [
      "cache 仍在根创建",
      "改为在成员文件夹内创建",
      "仅 deno publish 后才创建",
      "按 lock 设置，不为工作区创建/使用"
    ],
    "correctIndex": 3,
    "explanation": "lock 选项 false 禁用该配置范围的锁文件使用，因此 cache 不生成 deno.lock。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "项目 deno.json 的 imports 映射将 '@std/assert' 指向 jsr 时，在其中运行 `deno remove jsr:@std/assert` ——导入映射条目如何？",
    "options": [
      "原样保留；仅删除缓存副本",
      "被移除（或更新），且 Deno 刷新锁文件",
      "自动替换为 npm: 说明符",
      "保留，因为 remove 仅适用于 package.json"
    ],
    "correctIndex": 1,
    "explanation": "deno remove 编辑 deno.json 依赖声明，包括其管理的导入映射条目，然后更新锁。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "普通文件 `const f = await Deno.open('./data.txt'); console.log((await f.stat()).isFile)` 打印什么？",
    "options": [
      "false — isFile 仅在目录的 Deno.stat 上",
      "它抛错，因为 stat 仅用于路径",
      "true",
      "undefined，因为文件 stat 没有 isFile"
    ],
    "correctIndex": 2,
    "explanation": "路径 stat 或打开文件 stat 的 FileInfo 都暴露 isFile；普通文件为 true。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "`deno run --allow-net main.ts` 运行时 main 调用 `Deno.env.get('PORT')`，且 shell 中已设置 PORT——读取有何结果？",
    "options": [
      "抛错/被拒（PermissionDenied），因为未授予 env",
      "返回 PORT 值，因为 net 意味着 env",
      "对未授予的 env 读取静默返回 undefined",
      "提示一次后返回 PORT"
    ],
    "correctIndex": 0,
    "explanation": "环境访问是单独权限；--allow-net 不包含它，因此 Deno.env.get 被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": ".ts 文件中 `class C { #secret = 42; reveal() { return this.#secret; } } console.log(new C().reveal())` 在 deno run 下打印什么？",
    "options": [
      "类型错误，因为 #private 需要 --unstable",
      "undefined，因为私有字段被擦除",
      "在 Deno 转译器中运行时抛错",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "ECMAScript 私有字段是 Deno 引擎支持的普通 JS；TypeScript private 关键字不同，但 # 字段按原样运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "web-apis"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "缺 exports 字段的包运行 `deno publish --dry-run` ——输出是什么？",
    "options": [
      "dry-run 成功，因为 exports 仅在真实发布时重要",
      "验证失败，指出缺少 exports（dry-run 仍校验可发布配置）",
      "发布到名为 dry-run 的预发布仓库",
      "包被上传但标记为私有"
    ],
    "correctIndex": 1,
    "explanation": "发布校验（包括 exports）在 dry-run 模式下仍运行；缺少 exports 字段会在任何上传前失败。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "端口 9000 时 `Deno.serve({ onListen({ port }) { console.log('port', port); } }, handler)` ——onListen 收到什么？",
    "options": [
      "第一次连接的 Request",
      "undefined，因为不支持回调",
      "port 为 9000 的对象，启动时记录",
      "数字 9000 直接作为参数"
    ],
    "correctIndex": 2,
    "explanation": "onListen 收到包含绑定端口的服务器信息；提供它会替代默认的 'Listening on...' 日志。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "`const u = new URL('./sibling.ts', 'https://example.com/app/main.ts'); console.log(u.href)` 打印什么？",
    "options": [
      "https://example.com/app/sibling.ts",
      "https://example.com/sibling.ts",
      "./sibling.ts 不变（相对保持相对）",
      "https://example.com/app/main.ts/sibling.ts"
    ],
    "correctIndex": 0,
    "explanation": "URL 解析替换基址的最后路径段，得到同级文件 URL。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "modules-and-imports"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "`await fetch('https://api.example.com', { headers: { 'x-token': 't' } })` 仅带 `--allow-net=other.com` 时——结果是什么？",
    "options": [
      "成功，因为 headers 授予主机访问",
      "成功，因为 fetch 忽略范围端口/主机",
      "自动将请求重定向到 other.com",
      "以权限错误拒绝；api.example.com 不在允许列表中"
    ],
    "correctIndex": 3,
    "explanation": "带范围的 --allow-net 是主机允许列表；未列出的主机无论 headers 如何都被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Deno.test 内 `t.step('does X', () => { assertEquals(1, 2); })` ——运行器报告如何？",
    "options": [
      "仅内部警告；父测试仍通过",
      "父测试失败，失败步骤嵌套显示在其下",
      "报告两个无关的顶层测试",
      "步骤被重试直到通过"
    ],
    "correctIndex": 1,
    "explanation": "抛错的步骤使该步骤失败，并将失败传播到父测试报告。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "worker 为其自身未捕获抛错设置 `self.onerror = (e) => console.log('caught', e.message)` ——这是主线程通道吗？",
    "options": [
      "是，self.onerror 就是主线程通知",
      "两者都不存在；worker 错误会使进程崩溃",
      "否——worker 内的 self.onerror 处理 worker 全局作用域的错误；主线程观察的是 Worker 对象的 error 事件",
      "只有 postMessage 能报告错误"
    ],
    "correctIndex": 2,
    "explanation": "每个上下文有其自身错误处理；向启动者的跨线程通知通过主线程中 Worker 对象的 onerror/error 事件。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "`deno completions bash > ~/.bash_completion.d/deno` 后在 bash 输入 `deno ru` 按 Tab 做什么？",
    "options": [
      "提供 deno 子命令补全，例如 run",
      "立即运行 deno run",
      "补齐 deno.json 中的文件名",
      "下载 deno 二进制文件"
    ],
    "correctIndex": 0,
    "explanation": "生成的脚本教 bash 补全 deno 子命令/标志；没有执行或下载副作用。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "成员 packages/a 导入 `jsr:@scope/b@*`，而 packages/b 是名为 @scope/b 的工作区成员——解析使用什么？",
    "options": [
      "总是已发布的 JSR 注册表副本",
      "报错，因为成员不能互相导入",
      "以 npm 注册表作为备选",
      "本地工作区成员（链接），而非获取发布版本"
    ],
    "correctIndex": 3,
    "explanation": "工作区成员将 jsr: 说明符解析为本地同级成员，这正是 monorepo 链接的意义。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "modules-and-imports"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "`const o = { when: new Date(0) }; console.log(structuredClone(o).when instanceof Date)` 打印什么？",
    "options": [
      "false — Date 克隆为字符串",
      "true",
      "它抛错，因为 Date 不可克隆",
      "false — 克隆产生普通对象"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone 保留 Date 实例（不同于 JSON 的字符串化），因此 instanceof Date 成立。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "--allow-write=./out 相比裸 --allow-write 限制什么？",
    "options": [
      "任意位置读取加 ./out 下写入",
      "仅 ./out 启动的进程写入",
      "仅 ./out 下写入（创建/截断/写入 API）；其他路径被拒绝",
      "授予 ./out 写和整盘读"
    ],
    "correctIndex": 2,
    "explanation": "写范围将可变文件系统 API 限制在列出的路径前缀；他处读取仍需 --allow-read。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "列出显式成员路径而非 glob 的 \"workspace\" 字段的作用是什么？",
    "options": [
      "逐一枚举成员，因此仅那些文件夹被视为工作区包",
      "将列出的文件夹从每个成员中排除",
      "显式列表禁用共享锁文件",
      "显式列表中的成员不能互相依赖"
    ],
    "correctIndex": 0,
    "explanation": "members 数组可以是显式路径或 glob；显式条目恰好将那些包登记到工作区。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Deno.serve 在处理函数中如何高层处理 HTTP/2 或 WebSocket 升级？",
    "options": [
      "仅通过 node:http 兼容服务器",
      "处理函数不能参与；运行时自动升级一切",
      "WebSocket 升级需要 --allow-run",
      "通过 Request/Response 上的标准 Web API（例如用 Deno.upgradeWebSocket 升级），基于同一处理函数契约"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve 给你原始 Request 及 upgradeWebSocket 等辅助方法，以将连接认领为 WebSocket。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Deno 服务器脚本（无浏览器基址）中 fetch() 对相对 URL 如 fetch('/api') 做什么？",
    "options": [
      "自动对照 http://localhost:8000 解析",
      "抛错，因为非浏览器上下文中没有基址 URL 可供 '/api' 解析",
      "对照 cwd 作为文件路径解析",
      "相对 fetch 被重写为 https://deno.com"
    ],
    "correctIndex": 1,
    "explanation": "服务器端 fetch 需要绝对 URL（或用 new Request(url, base) 提供显式基址）；没有页面源可供解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "runtime-core"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Deno.remove(path, { recursive: true }) 做了非递归形式没有做的什么？",
    "options": [
      "它事后还删除父目录",
      "它将路径移到垃圾桶/撤销文件夹",
      "它删除目录树；不用 recursive 时删除非空目录会报错",
      "递归删除忽略权限检查"
    ],
    "correctIndex": 2,
    "explanation": "recursive:true 允许删除有内容的目录；两种形式都仍适用权限检查。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "全局 CustomEvent 相比普通 Event 在 Deno 中增加了什么？",
    "options": [
      "携带任意数据的 detail 载荷属性，随事件一起传递",
      "自动分发给 Deno.env 监听器",
      "事件跨重启持久化",
      "运行时带类型的监听器注册"
    ],
    "correctIndex": 0,
    "explanation": "CustomEvent(event, { detail }) 将结构化数据附加到分发的事件上，这是标准 Web 平台模式。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "运行 deno test 时 --coverage 的目的是什么？",
    "options": [
      "对照 git 仓库每条分支运行测试",
      "提高测试超时倍数",
      "自动将结果上传到覆盖率服务",
      "记录测试执行了哪些行/分支，以便 deno coverage 报告"
    ],
    "correctIndex": 3,
    "explanation": "--coverage 对运行插桩并存储数据，deno coverage 稍后渲染（表格或 --lcov）；不会自动上传任何内容。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "debugging-and-coverage"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "在 deno.json lint 配置中排除某个标签（例如排除 'recommended' 标签）能达到什么？",
    "options": [
      "格式化没有那些标签的文件",
      "停止运行该标签中的规则，收窄 lint 规则集",
      "从所有文件的注释中移除该标签",
      "被排除标签的规则仍运行但仅警告"
    ],
    "correctIndex": 1,
    "explanation": "lint.rules.tags 的 include/exclude 选择规则集；排除标签会将该标签规则完全从活动集合中移除。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "运行 deno task 时，task 自身名称之后的实参如何传递？",
    "options": [
      "除非 task 声明 args，否则忽略",
      "成为 task 的环境变量",
      "`deno task <name>` 之后的额外实参被追加到 task 命令行",
      "它们仅在 task 名称之前才有效"
    ],
    "correctIndex": 2,
    "explanation": "deno task greet -- world 将 world 追加到 greet 命令，脚本在 Deno.args 中看到它（-- 分隔符是惯例的 shell 样式）。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Deno 中 module worker 与 classic worker 有何区别？",
    "options": [
      "module worker（type:'module'）可用 import/export；classic worker 运行单个经典脚本",
      "classic worker 更快，因为跳过解析",
      "module worker 与主线程共享全局变量",
      "classic worker 支持顶层 await，module worker 不支持"
    ],
    "correctIndex": 0,
    "explanation": "type:'module' 在 worker 内启用 ES 模块语义（导入、顶层 await）；classic worker 加载一个纯脚本。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "生产中需要密钥的 Deno 程序应如何获取，而不是硬编码？",
    "options": [
      "在 deno.json tasks 中烘焙为字面字符串",
      "启动时从公共粘贴 URL 获取",
      "存于 main.ts 顶部的注释中",
      "从环境（或以 env 变量形式注入的密钥存储）获取，在带范围 --allow-env 下用 Deno.env 读取"
    ],
    "correctIndex": 3,
    "explanation": "环境注入的密钥使凭据远离源码与历史；Deno.env 是运行时读取路径，受权限范围约束。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "`deno types` 输出什么？",
    "options": [
      "当前项目用到的每种类型列表",
      "此 Deno 运行时附带的 TypeScript 声明（.d.ts）文件，供编辑器/工具使用",
      "为发布的 JSR 包生成的类型",
      "上次 deno check 运行的类型错误"
    ],
    "correctIndex": 1,
    "explanation": "deno types 打印运行时自身的 lib .d.ts 内容（便于配置编辑器）；项目类型改从 deno check/info 获取。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "JSR 包的版本号必须满足什么？",
    "options": [
      "任意字符串都接受为版本",
      "版本随每次发布自动递增",
      "遵循语义化版本，且已发布版本在 JSR 上不可变",
      "已发布版本可用强制标志覆盖"
    ],
    "correctIndex": 2,
    "explanation": "JSR 要求有效的 semver 且禁止替换已发布版本，使使用者锁文件保持可信。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "在 --inspect 会话中，Deno 如何表示 TypeScript 代码的堆栈跟踪行？",
    "options": [
      "通过源映射映射回原始 .ts 源行，而非输出的 JS",
      "显示为原始 V8 字节码位置",
      "仅 --unstable-debugger 时可用",
      "堆栈跟踪总显示已编译的 JavaScript 文件"
    ],
    "correctIndex": 0,
    "explanation": "Deno 向 inspector 提供源映射，使断点和跟踪指向你编写的 TypeScript。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Deno.Command 的 output() 结果形状是什么？",
    "options": [
      "合并 stdout 与 stderr 的单个解码字符串",
      "子进程输出行的 readline 流",
      "仅数字形式的退出码",
      "含 code/success 及 stdout/stderr 字节数组（Uint8Array）的对象"
    ],
    "correctIndex": 3,
    "explanation": "output() 将子进程流收集为字节加退出信息；解码 stdout 是你的工作（例如 TextDecoder），不同于 spawn 式的行 API。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "deno info --json 相比普通 deno info 增加了什么？",
    "options": [
      "额外的人类可读彩色输出",
      "描述模块、依赖与缓存位置的机器可读 JSON（供工具使用）",
      "deno.lock 内容的一份 JSON 副本",
      "JSR 包的发布元数据"
    ],
    "correctIndex": 1,
    "explanation": "--json 将同一诊断数据切换为脚本可消费的结构化形式，而非终端报告。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "为什么两个不同字符串解析到同一 URL 的说明符有时仍只加载一个模块实例？",
    "options": [
      "Deno 仅按文件名去重",
      "每个说明符字符串总创建单独实例",
      "因为 Deno 以解析后的 URL 为模块键，同一 URL 的别名共享单个已求值实例",
      "别名加载两次但静默共享可变导出"
    ],
    "correctIndex": 2,
    "explanation": "模块身份遵循解析后的 URL；用两种说明符拼写到达同一 URL 得到同一实例（不同 URL，例如查询字符串不同，则不同）。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "deno.json 的 \"imports\" 字段不做什么？",
    "options": [
      "它不像 npm install 编辑 node_modules 那样自行安装包；它映射说明符到 Deno 随后获取/缓存的解析结果",
      "将裸说明符映射到 URL 或本地路径",
      "将说明符重定向到另一个版本",
      "与锁文件并存以保证可重现性"
    ],
    "correctIndex": 0,
    "explanation": "imports 是说明符解析映射；获取/缓存/锁定通过常规模块加载发生，而非安装步骤。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "需要 Node 的 process.exit 持有者的 npm 包在 Deno 下必须用哪种兼容垫片？",
    "options": [
      "手写 process polyfill 文件并优先导入",
      "--allow-all 取代对 process 的需要",
      "npm 包必须重写为用 Deno.exit",
      "Node 兼容层提供的 node:process（全局 process）"
    ],
    "correctIndex": 3,
    "explanation": "Deno 的 Node 兼容层提供包括 process 在内的 node: 内置模块，因此大多数 CJS 包无需修改即可运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Response.json(data) 做了 new Response(JSON.stringify(data)) 不为你做的什么？",
    "options": [
      "永不缓冲地流式输出 JSON",
      "在序列化请求体的同时自动设置 application/json 内容类型",
      "按 schema 校验数据",
      "默认返回状态 201 的 Response"
    ],
    "correctIndex": 1,
    "explanation": "Response.json 处理序列化与 JSON 内容类型头；两种形式状态都默认 200。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "当只打算允许 https 时，Deno 如何处理到 http:// URL 的 fetch()？",
    "options": [
      "http 总被静默升级为 https",
      "Deno 中 http URL 总被拒绝",
      "权限不论 scheme 用词如何都按主机/URL 判定；--allow-net 授予该主机，两种 scheme 到该主机都受同一授权列表管辖",
      "scheme 选择单独的权限标志"
    ],
    "correctIndex": 2,
    "explanation": "网络权限按主机限定（可带 host:port）；没有单独的 allow-http 标志，因此要审慎决定授予哪些主机。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Deno.pid 返回什么，需要哪项权限？",
    "options": [
      "当前进程的数字 pid，需要 --allow-sys（或带范围的 pid sys 授权）",
      "无需任何权限的父 shell pid",
      "机器的字符串主机名",
      "仅最近启动子进程的 pid"
    ],
    "correctIndex": 0,
    "explanation": "pid 是 sys 查询：Deno.pid() 返回本进程数字 ID，受 --allow-sys 范围管辖，不同于免权限的 Deno.version 元数据。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "哪个命令在不执行程序的情况下验证 Deno 项目的类型与模块图是否健全？",
    "options": [
      "deno run --check-only（无此模式）",
      "deno lint --types",
      "非包项目中的 deno publish --dry-run",
      "deno check"
    ],
    "correctIndex": 3,
    "explanation": "deno check 在不运行用户代码的情况下类型检查并解析依赖图；--check-only 不是运行模式。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "cli-tooling",
      "typescript"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "带范围的 --allow-env=CI,HOME 相比 --allow-env=CI 允许什么？",
    "options": [
      "设置任何名称含 CI 的变量",
      "读取 CI 与 HOME 变量；其他全部变量仍被拒",
      "自动从 .env 文件读取 HOME",
      "无限 env 写入但带范围读取"
    ],
    "correctIndex": 1,
    "explanation": "逗号分隔范围在一个标志下并集命名的变量；未列出的名称无论 get 还是 set 都被拒。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "为什么 `deno fmt` 可能以期待固定样式者意外的方式重排或合并大括号？",
    "options": [
      "fmt 保留作者样式，仅修正缩进",
      "fmt 使用 TypeScript 编译器的发射器",
      "因为 deno fmt 应用 Deno 的规范格式化选择（经 dprint），只能通过其暴露的选项配置",
      "重排是由 deno lint --fix 而非 fmt 引起的"
    ],
    "correctIndex": 2,
    "explanation": "deno fmt 有鲜明主张，配置暴露 lineWidth/缩进等选项；它不保留任意作者样式。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Deno.permissions.query({ name: 'run', cmd: 'git' }) 检查了普通 query 没有检查的什么？",
    "options": [
      "是否授予运行该特定命令的权限，而不仅仅是 run 大类",
      "名为 git 的子进程是否当前在执行",
      "用继承权限启动 git",
      "带 cmd 的 query 仅对 env 只读提供信息"
    ],
    "correctIndex": 0,
    "explanation": "带范围查询镜像带范围标志：name 加范围（cmd/path/host）询问该具体授权，例如 run。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "其他成员按包名导入某工作区成员时，该成员自身的 \"exports\" 字段控制什么？",
    "options": [
      "成员的测试文件发现模式",
      "成员是否共享根锁文件",
      "成员的 fmt 行宽",
      "该成员包的使用者可导入哪些入口点"
    ],
    "correctIndex": 3,
    "explanation": "exports 为导入方映射包的公共子路径——与独立可发布包中的角色相同。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "modules-and-imports"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "没有路由器时，Deno.serve 处理函数如何区分 /users/42 与 /users/43 的 GET 请求？",
    "options": [
      "读取 Deno.args，其中接收路径",
      "在处理函数中检查 new URL(req.url).pathname 分段（或完整 URL）",
      "处理函数自动接收 req.params 对象",
      "只有框架能检查路径"
    ],
    "correctIndex": 1,
    "explanation": "原生 Deno.serve 将 Request 交给你；从其 URL 派生路由分段是路由器构建的基础技术。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "fetch() 读取请求体之前，对 404 响应解析为什么？",
    "options": [
      "以 404 作为异常拒绝的 Promise",
      "undefined，因为错误状态没有 Response 对象",
      "状态 404 的 Response——fetch 仅在网络/权限失败时拒绝，不因 HTTP 错误状态拒绝",
      "自动重定向到错误页面"
    ],
    "correctIndex": 2,
    "explanation": "fetch 遵循 Web 模型：HTTP 错误状态正常解析，由你的代码检查 res.ok/status；仅传输/权限失败才拒绝。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "哪种 API 在 Deno 中以生成的唯一名称创建临时文件？",
    "options": [
      "await Deno.makeTempFile()（异步；可带目录与后缀）",
      "Deno.createTempFileSync() 对应异步形式",
      "临时文件只能用 Deno.writeFileSync(path) 创建",
      "makeTempFileSync() 是文档化的名称"
    ],
    "correctIndex": 0,
    "explanation": "Deno 临时文件辅助是异步的（makeTempFile/makeTempDir），返回不与现有文件冲突的路径；同名同步猜测不存在。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "在 EventTarget 上用 { once: true } 添加事件监听器改变了什么？",
    "options": [
      "该事件全局只能分发一次",
      "once 监听器先于所有其他监听器运行",
      "它使 dispatchEvent 返回监听器计数",
      "该监听器在首次调用后自动移除"
    ],
    "correctIndex": 3,
    "explanation": "once 是标准 EventTarget 选项：首次调用自动移除监听器，防止重复处理。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "deno test --filter <pattern> 匹配什么？",
    "options": [
      "仅磁盘上的文件名",
      "测试名称（包括步骤名称），仅运行名称匹配的测试",
      "测试内部的断言消息",
      "条件测试的 Git 分支名称"
    ],
    "correctIndex": 1,
    "explanation": "--filter 在运行时按名称模式选择测试，不同于文件发现模式。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "如何阻止 deno lint 检查项目中的生成文件？",
    "options": [
      "将文件加入 deno.lock",
      "将其重命名为 .ts 使 lint 忽略",
      "在 deno.json 中排除其路径（按情况用 lint exclude / fmt exclude），工具便跳过它",
      "lint 总检查一切；无法排除"
    ],
    "correctIndex": 2,
    "explanation": "deno.json lint/format 配置中的路径排除使生成文件脱离这些工具的范围。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "deno task 命令在什么环境中运行？",
    "options": [
      "调用方 shell 继承的环境（PATH、CI 变量与导出的密钥都会传递）",
      "仅含 PATH 的干净环境",
      "仅 deno.json tasks 中声明的变量",
      "为可重现性清空环境"
    ],
    "correctIndex": 0,
    "explanation": "task 通过平台 shell 运行并继承你的环境——PATH 与密钥正是这样到达的；需要特定值的 task 应在命令里设置它。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "environment"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "何时宁可用 worker.terminate() 终止忙碌的 worker，也不用发送停止消息？",
    "options": [
      "总优先 terminate；消息已弃用",
      "terminate 也会终止主线程",
      "根本不能向 worker 发送消息",
      "worker 卡在同步计算中、无法处理消息时"
    ],
    "correctIndex": 3,
    "explanation": "阻塞的事件循环收不到优雅消息，因此 terminate() 是逃生舱；响应的 worker 应以消息关闭。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Deno.env.set 对 shell 已导出的变量做了什么？",
    "options": [
      "它写入父 shell 的环境",
      "它替换进程环境视图中的值（仅本进程；不导出回父 shell）",
      "它只要求裸范围的 --allow-env",
      "设置已存在变量会抛错"
    ],
    "correctIndex": 1,
    "explanation": "env.set 修改当前进程的环境副本；它不能修改启动 Deno 的 shell，且受 --allow-env 范围管辖。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "为什么 Deno 默认在运行时类型检查，不同于仅转译的运行器？",
    "options": [
      "因为 V8 执行需要类型",
      "类型检查由 Deno 二进制文件的 JIT 执行",
      "以零配置工具尽早捕获类型错误；可用 --no-check 为速度或纯 JS 工作流退出",
      "转译器没有类型就不能输出 JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Deno 一体化设计默认在运行 .ts 时类型检查；deno run --no-check（及 test --no-check）可刻意跳过。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "JSR 包发布时的 “slow types”（慢类型）问题是什么？",
    "options": [
      "导出推断类型过于复杂/缓慢，使用者编辑器快速检查困难，被发布 lint 标记",
      "仅在慢网络上加载的包",
      "版本 0.x 包被标为慢类型",
      "用 JavaScript 而非 TypeScript 生成的类型"
    ],
    "correctIndex": 0,
    "explanation": "deno publish 对需要重型推断的导出警告/报错（慢类型），因为使用者要在 IDE 里付这个成本。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Deno 中顶层 await 模块的 inspector 断点行为如何？",
    "options": [
      "顶层 await 模块无法调试",
      "断点仅在首次 await 前绑定",
      "需要先把代码包进函数",
      "执行在先前的 await 解析后到达时暂停，位置经源映射到 .ts"
    ],
    "correctIndex": 3,
    "explanation": "异步模块求值仍正常流经 inspector；await 点只是使执行挂起直至恢复/完成。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "modules-and-imports"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Deno.serve 默认值与手动调用 Deno.listen + serveHttp 式循环的主要区别是什么？",
    "options": [
      "手动 listen 懂 HTTP，serve 是原始 TCP",
      "Deno.serve 为你管理 HTTP 生命周期；手动 listen 给原始连接，你须自行在其上实现 HTTP",
      "两者都要求以相同方式自写 TLS 终止",
      "Deno.serve 仅供框架，不供应用代码"
    ],
    "correctIndex": 1,
    "explanation": "Deno.serve 是受支持的高层 HTTP 服务器；降至 listen/accept 意味着自行实现协议处理。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "http-server"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "deno upgrade 做什么？",
    "options": [
      "将每个 npm 依赖升级到最新",
      "就地将 deno.json schema v1 升级到 v2",
      "下载并就地安装更新的 Deno 发行版（自更新），在有权限运行时",
      "仅升级项目锁文件格式"
    ],
    "correctIndex": 2,
    "explanation": "deno upgrade 是 CLI 自更新机制；依赖升级则属于 deno add/update。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "位于任何 deno.json/package.json 项目之外的 Deno 文件中，裸说明符意味着什么？",
    "options": [
      "无法用导入映射或包查找解析，因此除非改为绝对形式（URL/node:/npm:/jsr:）或给出配置，加载会失败",
      "它们对照 DENO_DIR 自动解析",
      "裸说明符回退到 cwd 作为目录导入",
      "任意裸名称都被视为到 deno.land 的 https URL"
    ],
    "correctIndex": 0,
    "explanation": "解析需要映射（导入映射、package.json 或显式 scheme）；孤立文件没有映射，因此裸导入失败。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "为什么在导入映射中固定 jsr: 主版本如 @1，而不是追踪整体最新版？",
    "options": [
      "@1 永远恰好是版本 1.0.0",
      "整体最新版在生产中总更安全",
      "导入映射不能用范围，只能精确固定",
      "将破坏性变更风险限制在一个主版本线内，同时仍接收兼容的 1.x 更新，精确版本由锁文件固定"
    ],
    "correctIndex": 3,
    "explanation": "主版本说明符兼顾新鲜与稳定，锁文件记录每台机器使用的精确构建。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "期望 __dirname 的代码，Deno 提供哪种 Node 专属全局？",
    "options": [
      "注入每个模块的全局 __dirname",
      "Node 兼容层通过 node:url 提供基于 fileURLToPath(import.meta.url) 的辅助；__dirname 本身不是 Deno 全局，ESM 代码从 import.meta.url 派生路径",
      "Deno ESM 中 __filename 与 __dirname 都存在",
      "Deno 总将 __dirname 设为 cwd"
    ],
    "correctIndex": 1,
    "explanation": "ESM 处处没有 __dirname；用 new URL('.', import.meta.url) / fileURLToPath——Node 兼容垫片在内部处理 CJS 包。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "处理函数如何在 Deno.serve 响应中设置 cookie？",
    "options": [
      "通过 Response 上的 res.cookie() 辅助方法",
      "cookie 需要 --allow-env=COOKIE",
      "向 Response 头添加 Set-Cookie 头（可重复）",
      "只有框架能设置 cookie"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers 支持 Set-Cookie；发送多个 cookie 时用 append 而非 set。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "基于 URLSearchParams 构建 fetch 的 GET 请求通常避免了什么？",
    "options": [
      "手动拼接查询参数字符串（空格、& 等的编码错误）",
      "不得不传两次 --allow-net",
      "编码 URL 主机",
      "自动跟随重定向"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams/URL 正确处理百分号编码，避免手工查询的 bug。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Deno.chmod(path, 0o755) 改变什么，在哪项权限下？",
    "options": [
      "文件内容，需要 --allow-read",
      "文件所有权，需要 --allow-sys",
      "仅对本进程创建的文件有效",
      "文件的权限位，需要该路径的 --allow-write"
    ],
    "correctIndex": 3,
    "explanation": "chmod 在写权限范围内调整模式位；它不是内容或所有权 API。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Deno 中 performance.now() 相比 Date.now() 给了你什么？",
    "options": [
      "UTC 的墙钟日期时间",
      "高分辨率单调时间戳（小数毫秒），不受系统时钟变更影响",
      "需要 --allow-sys 的时间戳",
      "为基准公平性加入的随机抖动"
    ],
    "correctIndex": 1,
    "explanation": "performance.now 是 Web 平台单调时钟，用于测量持续时间；Date.now 是墙钟，可能跳变。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "deno bench 测得 deno test 没有测的是什么？",
    "options": [
      "代码更快通过类型检查",
      "安装时 Deno 二进制的内存使用",
      "基准函数的执行时间（带迭代报告），与通过/失败测试断言分开",
      "到 JSR 的网络延迟"
    ],
    "correctIndex": 2,
    "explanation": "deno bench 运行 *bench* 文件/函数并报告计时统计；测试则断言正确性。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "deno.json 中与 fmt exclude 重叠的 lint 'exclude' 路径有什么效果？",
    "options": [
      "每个工具遵守自己清单；路径必须对某工具排除才被其跳过（两者配置独立）",
      "从一个排除自动从另一个排除",
      "两个工具随后都删除文件",
      "排除仅对工作区根全局有效"
    ],
    "correctIndex": 0,
    "explanation": "lint 与 fmt 保持独立配置（包括排除），生成文件可能需要分别向每个工具显式排除。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "`const path = './data/../data/file.txt'; const u = new URL(path, import.meta.url); console.log(u.pathname.endsWith('/data/file.txt'))` 打印什么？",
    "options": [
      "false — .. 在 pathname 中字面保留",
      "它抛错，因为不支持相对 URL 基址",
      "Deno.readTextFile 获取后才为 true",
      "true — URL 解析规范化了 .. 段"
    ],
    "correctIndex": 3,
    "explanation": "new URL 按基址解析点段，将 data/../data 合并为 data，因此 pathname 以 /data/file.txt 结尾。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "modules-and-imports"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "`console.log(typeof Deno.makeTempFile)` 与 `await Deno.makeTempFile({ suffix: '.log' })` ——返回路径以什么结尾？",
    "options": [
      "function，且路径总以 .tmp 结尾",
      ".log（后缀被遵守），先记录的值是 function",
      "undefined — makeTempFile 不是函数",
      "它抛错，因为 suffix 需要 dir 选项"
    ],
    "correctIndex": 1,
    "explanation": "makeTempFile 是返回生成路径的函数；options.suffix 追加到生成名称上。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "EventTarget：`const t = new EventTarget(); let n = 0; t.addEventListener('ping', () => n++, { once: true }); t.dispatchEvent(new Event('ping')); t.dispatchEvent(new Event('ping')); console.log(n)` 打印什么？",
    "options": [
      "2 — once 仅影响异步监听器",
      "0 — dispatchEvent 需要 DOM window",
      "1",
      "它抛错，因为 EventTarget 仅限浏览器"
    ],
    "correctIndex": 2,
    "explanation": "once:true 在首次分发后自动移除监听器，第二次 ping 没有监听器，n 保持 1。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "测试名为 'adds numbers' 与 'subtracts' 时，`deno test --filter adds` 运行什么？",
    "options": [
      "仅 'adds numbers'（名称匹配过滤器）",
      "两者都运行，因为 filter 匹配文件而非名称",
      "两者都不运行，因为 --filter 需要正则文件",
      "subtracts 也运行，作为默认情形"
    ],
    "correctIndex": 0,
    "explanation": "--filter 按（子）测试名称模式选择；不匹配的测试在该运行中跳过。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "`deno.json` lint 排除 './gen/**'，且 `deno lint` 在 gen/out.ts（有 lint 错误）上运行——错误如何？",
    "options": [
      "被报告，因为排除仅适用于 fmt",
      "仅作为警告报告",
      "lint 删除 gen/out.ts",
      "不被报告——被排除路径被 lint 跳过"
    ],
    "correctIndex": 3,
    "explanation": "Lint 路径排除将文件完全移出 lint 范围，不同于 fmt 的独立排除列表。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "`deno task greet -- Ada`，其中 greet 为 `deno run greet.ts` 且 greet.ts 记录 Deno.args[0] 时打印什么？",
    "options": [
      "--（分隔符被透传）",
      "Ada",
      "undefined，因为 task 实参被丢弃",
      "仅 greet 在 deno.json 声明 args 时才为 Ada"
    ],
    "correctIndex": 1,
    "explanation": "task 名称之后的实参（通常在 -- 之后）追加到 task 命令，落入脚本的 Deno.args。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Worker 主线程 `w.postMessage('stop')`；worker 忙于同步 while 循环且从不读消息。主线程随后调用 `w.terminate()`。结果？",
    "options": [
      "stop 消息先被处理，然后干净退出",
      "terminate() 排在循环之后",
      "worker 被立即杀死，尽管 stop 消息未读",
      "两个线程一起退出"
    ],
    "correctIndex": 2,
    "explanation": "terminate() 强制停止 worker 线程；阻塞的事件循环无法先遵守排队的优雅消息。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "`Deno.env.set('MODE', 'prod'); console.log(Deno.env.get('MODE'))` 在 `--allow-env=MODE` 下打印什么？",
    "options": [
      "prod",
      "它抛错，因为 MODE 不在 shell 中",
      "shell 的旧 MODE 值",
      "undefined — set 仅对未设置的变量有效"
    ],
    "correctIndex": 0,
    "explanation": "带范围的 env 授权同时覆盖进程内该命名变量的读写。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "`deno run --no-check main.ts`，其中 main.ts 有 `const s: string = 42; console.log(s)` 时打印什么？",
    "options": [
      "执行前类型错误，退出码 1",
      "提示跳过检查后才打印 42",
      "什么都不打印——--no-check 也禁用执行",
      "42（正常运行；跳过类型检查）"
    ],
    "correctIndex": 3,
    "explanation": "--no-check 抑制默认的运行即类型检查，因此未检查的程序运行并记录 42。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "处理函数返回 `Response.json({ ok: true })` ——客户端看到的 Content-Type 是什么？",
    "options": [
      "text/plain; charset=utf-8（字符串的 Response 默认值）",
      "application/json（Response.json 设置）",
      "application/x-www-form-urlencoded",
      "不自动设置内容类型"
    ],
    "correctIndex": 1,
    "explanation": "Response.json 序列化并为你设置 application/json 内容类型，不同于裸字符串请求体默认的 text/plain。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "在无该主机 DNS 的机器上带 --allow-net 运行 `const res = await fetch('https://missing.example.invalid');` ——结果如何？",
    "options": [
      "以状态 404 解析",
      "以状态 0 和空请求体解析",
      "Promise 以网络/DNS 错误拒绝",
      "无限重试直到 DNS 成功"
    ],
    "correctIndex": 2,
    "explanation": "无法解析的主机是传输失败，因此 fetch 拒绝（TypeError 式），而非解析出 HTTP 状态。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "在 --allow-write 下对已存在的空目录 `await Deno.remove('./empty-dir', { recursive: true })` 做什么？",
    "options": [
      "成功移除该目录",
      "抛错，因为 recursive 仅用于文件",
      "还需 --allow-read 才能做任何事",
      "保留目录但清空它"
    ],
    "correctIndex": 0,
    "explanation": "recursive 允许移除目录（空或非空）；操作受写权限管辖。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "`const t0 = performance.now(); const dt = performance.now() - t0; console.log(typeof dt)` 打印什么？",
    "options": [
      "string（performance 返回格式化文本）",
      "Deno 中总为 bigint",
      "服务器运行时为 undefined",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() 以 number 返回小数毫秒；两个读数相减得到数字持续时间。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "对含 Deno.bench('parse', ...) 基准的文件运行 `deno bench` 报告什么？",
    "options": [
      "parse 返回 false 时的测试失败",
      "'parse' 的计时迭代（吞吐/延迟统计），而非通过/失败",
      "仅总运行时，没有逐基准行",
      "它对基准类型检查而非运行它们"
    ],
    "correctIndex": 1,
    "explanation": "Deno.bench 注册计时函数，deno bench 重复执行并汇总——正确性断言是 deno test 的工作。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "`const h = new Headers(); h.append('set-cookie', 'a=1'); h.append('set-cookie', 'b=2'); console.log(h.getSetCookie().length)` 打印什么？",
    "options": [
      "1 — append 替换先前的 cookie",
      "它抛错，因为 Set-Cookie 不能 append",
      "2",
      "0 — cookie 对 Headers 隐藏"
    ],
    "correctIndex": 2,
    "explanation": "多个 Set-Cookie 值被 append（不像其他头那样合并），getSetCookie() 逐个暴露它们。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "`await Deno.chmod('./script.sh', 0o755)` 仅带 `--allow-read` 时——结果是什么？",
    "options": [
      "PermissionDenied 错误；模式位不变",
      "成功，因为 chmod 是元数据而非写入",
      "文件可读时成功",
      "提示并在批准后应用"
    ],
    "correctIndex": 0,
    "explanation": "chmod 需要限定到该路径的 --allow-write；仅 read 权限会拒绝它。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "`console.log(new CustomEvent('ready', { detail: { n: 7 } }).detail.n)` 打印什么？",
    "options": [
      "undefined — detail 未存储",
      "它抛错，因为 CustomEvent 仅限 DOM",
      "字符串 [object Object]",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "CustomEvent 原样存储 detail 载荷，因此 .detail.n 读到 7。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "DENO_DIR 只读的用户运行 `deno upgrade` ——结果如何？",
    "options": [
      "运行时静默切换到 CDN 版本",
      "无法安装新二进制（权限/文件系统错误），旧版保持原样",
      "改为升级依赖作为备选",
      "提示以 --allow-all 运行后继续"
    ],
    "correctIndex": 1,
    "explanation": "自更新将新二进制写入安装位置；只读 DENO_DIR/安装路径会使该写入明确失败。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "孤立脚本 /tmp/x.ts 在其上方无 deno.json 时执行 `import { x } from '@std/assert'` ——加载如何？",
    "options": [
      "从全局缓存自动解析 @std/assert",
      "将裸说明符视为 deno.land URL",
      "无法解析 '@std/assert'——没有适用的导入映射或包配置",
      "提示创建 deno.json 后重试"
    ],
    "correctIndex": 2,
    "explanation": "裸说明符需要配置（导入映射/package.json）或显式 scheme；在项目外无物可供解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "POSIX 上 `import { join } from 'node:path'; console.log(join('a', '..', 'b'))` 打印什么？",
    "options": [
      "b",
      "a/../b（join 从不规范化）",
      "../b",
      "它抛错，因为不支持 node:path"
    ],
    "correctIndex": 0,
    "explanation": "node:path.join 拼接并规范化，合并 a/..，结果为 b。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "`await Deno.serve({ port: 0 }, h)` ——从返回的服务器读取绑定端口得到什么值？",
    "options": [
      "总为 0，因为端口 0 表示未绑定",
      "直到第一次请求到达才为 undefined",
      "它抛错，因为端口 0 无效",
      "OS 分配的实际临时端口（正数），经 server.addr.port"
    ],
    "correctIndex": 3,
    "explanation": "绑定端口 0 是要求 OS 提供空闲临时端口；addr.port 报告选定的端口。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "`const q = new URLSearchParams({ q: 'a b&c' }); console.log(q.toString())` 打印什么？",
    "options": [
      "q=a b&c（原始、未编码）",
      "q=a+b%26c",
      "q=a%20b%26c 是唯一正确形式",
      "它抛错，因为 & 在值中保留"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams 对保留字符百分号编码（表单编码中空格为 +），使值在解析中完整存活。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "`Deno.test('bench-ish check', { sanitizeResources: false }, () => { /* leaves a temp file */ })` ——会使默认 sanitisation 失败的文件泄漏在此如何？",
    "options": [
      "仍失败——sanitizeResources:false 被忽略",
      "改为类型检查失败",
      "此测试通过 sanitisation，因为 sanitizeResources 已禁用",
      "被运行器自动删除"
    ],
    "correctIndex": 2,
    "explanation": "按测试的 sanitizer 选项禁用该测试的该项检查，故刻意泄漏的资源不再使其失败。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "`const counts = new Map([['a', 1]]); const c2 = structuredClone(counts); c2.set('a', 99); console.log(counts.get('a'))` 打印什么？",
    "options": [
      "1",
      "99 — 克隆共享 Map 条目",
      "undefined — 克隆清空了 map",
      "改变克隆时抛错"
    ],
    "correctIndex": 0,
    "explanation": "structuredClone 深拷贝 Map，因此改克隆不会影响原 map 的 1。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "`deno publish` 对有 `slow types` 导出错误（推断的复杂类型）的包做什么？",
    "options": [
      "仅警告地仍发布",
      "自动重写导出为 any",
      "仅影响 deno doc 渲染，不影响发布",
      "该导出验证失败，直到添加显式类型/完整注解"
    ],
    "correctIndex": 3,
    "explanation": "发布慢类型 lint 阻止发布那些使用者无法高效检查类型的导出；请显式注解。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "`try { new Response('x', { status: 304 }); console.log('ok'); } catch { console.log('threw'); }` 打印什么？",
    "options": [
      "ok — 304 时请求体被静默丢弃",
      "threw",
      "ok，状态改为 200",
      "以错误退出进程"
    ],
    "correctIndex": 1,
    "explanation": "304（如 204）必须有 null 请求体；带请求体构造会同步抛错。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "`console.log(new URL('https://example.com/a/./b/../c').pathname)` 打印什么？",
    "options": [
      "/a/./b/../c（pathname 保留点段）",
      "/c",
      "/a/c",
      "它抛错，因为点段在 URL 中无效"
    ],
    "correctIndex": 2,
    "explanation": "URL 解析规范化路径中的点段，合并为 /a/c。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "PORT 未设置且带 --allow-env 时 `const port = Deno.env.get('PORT') ?? '8000'; console.log(typeof port)` 打印什么？",
    "options": [
      "string",
      "number — env 值会按数字解析",
      "undefined，因为 ?? 不适用于 env",
      "它抛错，因为 PORT 未设置"
    ],
    "correctIndex": 0,
    "explanation": "Env 值总为字符串；未设置时 ?? 回退提供字符串 '8000'，因此 typeof 为 string。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "d.json 为 {\"n\":1} 时 `import data from './d.json' with { type: 'json' }; data.n++` ——同一程序中另一模块导入同一 JSON 看到 n 为何？",
    "options": [
      "1 — 每次导入独立重解析文件",
      "它抛错，因为 JSON 模块被冻结",
      "undefined——修改删除了该属性",
      "2 — 两次导入共享那一个模块实例及其解析对象"
    ],
    "correctIndex": 3,
    "explanation": "模块（包括 JSON 模块）每解析 URL 求值一次，导入方共享解析对象；磁盘文件仍含 1。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "在 --allow-read --allow-write 下先 `await Deno.writeTextFile('./n.txt', String(41 + 1))` 再 `console.log(await Deno.readTextFile('./n.txt'))` 打印什么？",
    "options": [
      "41（数字处理差一错误）",
      "42",
      "42\\n 带尾部换行",
      "它抛错，因为 writeTextFile 只需字节"
    ],
    "correctIndex": 1,
    "explanation": "String(42) 原样写入（不加换行），readTextFile 返回恰好 '42'。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "`const u = new URL('https://x.dev'); u.searchParams.append('tag','a'); u.searchParams.append('tag','b'); console.log(u.searchParams.getAll('tag').length)` 打印什么？",
    "options": [
      "1 — append 像 set 一样替换",
      "它抛错，因为键必须唯一",
      "2",
      "0 — Deno 不支持 getAll"
    ],
    "correctIndex": 2,
    "explanation": "append 添加重复键；getAll 返回两个值，长度 2（set 会合并为一个）。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "main.ts 是有效 TypeScript 但导入 './missing.ts' 时 `deno check main.ts` ——退出行为如何？",
    "options": [
      "非零退出，报告未解析模块，不运行 main",
      "零退出，因为 check 忽略导入",
      "它创建空 missing.ts 存根",
      "它以 missing 被存根方式运行 main.ts"
    ],
    "correctIndex": 0,
    "explanation": "deno check 解析完整模块图；缺失导入无论类型是否有效都是检查失败。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "`const cmd = new Deno.Command('echo', { args: ['hi'] }); const out = await cmd.output(); console.log(out.code, out.success)` 打印什么？",
    "options": [
      "undefined undefined —— output 没有 code",
      "它抛错，因为 echo 需要超出裸 --allow-run 的 --allow-run=echo",
      "hi true（stdout 在 code 中）",
      "0 true"
    ],
    "correctIndex": 3,
    "explanation": "output() 对成功的 echo 报告退出码 0 与 success true（给定 --allow-run 权限）。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "在 worker 中 `worker.postMessage({ buffer: new Uint8Array([1,2]) })` 并转移底层缓冲区——主线程收到的字节是什么？",
    "options": [
      "按引用同一对象（共享，非转移）",
      "转移缓冲区上的 Uint8Array [1,2]；worker 原对象被 detach",
      "空数组，因为类型化数组不能发送",
      "没有 worker 中的 --allow-read 时抛错"
    ],
    "correctIndex": 1,
    "explanation": "postMessage 结构化克隆（带 transfer 时移动）类型化数组；文件/网络权限标志与消息传递无关。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "`console.log(Deno.version.deno.split('.')[0])` 在 Deno 2.x 中打印何种值？",
    "options": [
      "2（number）",
      "undefined ——版本部分是数字",
      "'2'（主版本部分为字符串）",
      "它抛错，因为 version 没有 deno 字段"
    ],
    "correctIndex": 2,
    "explanation": "Deno.version.deno 是如 '2.x.x' 的版本字符串；按 '.' 切分得到主版本字符串 '2'。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "先 `deno install --global -n greet https://example.com/greet.ts` 后在 shell 输入 `greet hello` 做什么？",
    "options": [
      "以 greet 可执行文件运行 greet.ts，hello 在其 args 中（权限按安装时）",
      "以名称 greet 下载 Deno 本身",
      "向 deno.json 添加名为 greet 的 deno task",
      "仅将脚本取入缓存，无可执行文件"
    ],
    "correctIndex": 0,
    "explanation": "--global 安装为脚本创建带记录权限的命名启动器，可像普通命令运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "`const m = new Map(); m.set('x', { nested: true }); const copy = structuredClone(m); console.log(copy.get('x').nested)` 打印什么？",
    "options": [
      "undefined ——嵌套对象被克隆丢弃",
      "false，因为布尔克隆为字符串",
      "它抛错，因为含对象的 Map 不能克隆",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone 深克隆 Map 值包括嵌套对象，因此 nested 读到 true。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "`await fetch('https://example.com', { method: 'POST', body: 'raw', headers: { 'content-type': 'text/plain' } })` ——服务器收到的 Content-Type 是什么？",
    "options": [
      "fetch 强制的 application/json",
      "text/plain（显式头对字符串请求体被遵守）",
      "任意 POST 请求体都是 multipart/form-data",
      "因为请求体是字符串所以没有内容类型"
    ],
    "correctIndex": 1,
    "explanation": "字符串请求体默认 text/plain 除非覆盖；显式 content-type 头按给定发送。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "带 --allow-env 与默认 sanitizer 时 `Deno.test('env leak', () => { Deno.env.set('LEAK', '1'); })` ——结果如何？",
    "options": [
      "失败，因为 env 修改是资源泄漏",
      "失败，因为测试不能碰 env",
      "环境方面通过（设置 env 不是 sanitizer 违规）；sanitizer 针对 ops/resources/exit，而非 env 变量",
      "没有 test 标志中的 --allow-env 时跳过"
    ],
    "correctIndex": 2,
    "explanation": "Deno test sanitizer 检查 ops、resources 与 exit，不检查环境变量；在权限下 env.set 是合法测试行为。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "environment"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "`console.log([1,2,3].map(x => x * 2).join('-'))` 打印什么？",
    "options": [
      "2-4-6",
      "246（join 无分隔符）",
      "2,4,6（数组 toString）",
      "它抛错，因为 Deno 中 map 是异步的"
    ],
    "correctIndex": 0,
    "explanation": "map 将每元素翻倍，join('-') 插入连字符：2-4-6。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "`const r = new Response('data'); console.log(r.headers.get('content-type'))` 打印什么？",
    "options": [
      "application/json",
      "null ——不存在默认内容类型",
      "text/html;charset=UTF-8",
      "text/plain;charset=UTF-8（字符串请求体默认）"
    ],
    "correctIndex": 3,
    "explanation": "按 fetch 规范，字符串请求体默认 text/plain;charset=UTF-8；要 application/json 用 Response.json。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "在 --allow-write 下连续两次 `await Deno.mkdir('./made', { recursive: true })` ——第二次调用如何？",
    "options": [
      "第二次抛 AlreadyExists",
      "静默成功，因为递归 mkdir 容忍已存在目录",
      "删除并重建该文件夹（数据丢失）",
      "需先以 --allow-read 检查存在性"
    ],
    "correctIndex": 1,
    "explanation": "recursive:true 使 mkdir 对已存在的最终目录幂等，重复调用安全。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "`import { join } from 'jsr:@std/path/join'; console.log(join('a', 'b'))` 打印什么？",
    "options": [
      "ab（无分隔符拼接）",
      "所有平台都是 a\\b",
      "a/b（按平台分隔符连接路径）",
      "它抛错，因为 jsr:@std/path 需要 node: 兼容"
    ],
    "correctIndex": 2,
    "explanation": "@std/path join 进行正确的路径连接与分隔符处理，POSIX 上为 a/b。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "格式完美的项目上 `deno fmt --check` 以何退出码退出？",
    "options": [
      "0",
      "1，因为 --check 总报告漂移",
      "用法错误为 2",
      "尽管 --check 仍格式化"
    ],
    "correctIndex": 0,
    "explanation": "--check 只校验不起写入；干净树退出 0，未格式化文件非零退出。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "`const s = new Set([1,1,2]); console.log(structuredClone(s).has(2))` 打印什么？",
    "options": [
      "false ——Set 克隆为数组",
      "它抛错，因为 Set 不可克隆",
      "JSON 往返后才为 true",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone 保留 Set 实例及其成员，因此 has(2) 为 true。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "`try { await fetch('https://blocked.example.com'); } catch (e) { console.log(e.name); }` 在 `--allow-net=allowed.com` 下打印何种名称？",
    "options": [
      "DNS 解析的 TypeError",
      "PermissionDenied ——主机在任何 DNS/网络尝试前被拒",
      "超时的 AbortError",
      "它解析成功，故不打印名称"
    ],
    "correctIndex": 1,
    "explanation": "带范围的网络拒绝以 PermissionDenied 权限错误拒绝，不同于被允许但无法解析主机的 DNS TypeError。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "`deno run main.ts`，其中 main.ts 为 `console.log('import.meta.main:', import.meta.main)` 且其导入的 helper.ts 导出函数记录自身 import.meta.main 时，helper 被调用时打印什么？",
    "options": [
      "true，因为整个程序共享一个 main 标志",
      "非入口模块为 undefined",
      "false（仅入口模块是 main）",
      "在入口文件外抛错"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.main 是逐模块的：仅入口点为 true，每个被导入模块为 false。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "`new Headers({ 'x-a': '1' }).get('X-A')` 在 Deno 中返回什么？",
    "options": [
      "1（头名称不区分大小写）",
      "null，因为键区分大小写",
      "undefined ——Headers 只用小写",
      "大写查找时抛错"
    ],
    "correctIndex": 0,
    "explanation": "Fetch Headers 不区分大小写地规范头名称，因此 X-A 找到 x-a。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "在最近的 deno.json 无 tasks 字段的文件夹运行 `deno task` ——输出是什么？",
    "options": [
      "自动运行根工作区第一个 task",
      "执行 *.ts 文件中找到的每脚本",
      "以 TypeError 堆栈报错",
      "提示该配置未定义/找到 task 的消息（不运行任何 task）"
    ],
    "correctIndex": 3,
    "explanation": "适用配置中无 task 时，deno task 列出/无并运行任何内容，而不猜测。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "`const bytes = new TextEncoder().encode('héllo'); console.log(bytes.length)` 打印什么？",
    "options": [
      "5 ——长度总等于字符数",
      "随 UTF-8 字节而变——'héllo' 为 6（é 是 2 字节），不是 5 字符",
      "12（UTF-16 码元翻倍）",
      "非 ASCII 输入时抛错"
    ],
    "correctIndex": 1,
    "explanation": "UTF-8 将 é 扩展为两字节，因此字节长度（6）超过字符数（5）——这正是字节 API 存在的原因。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "将简写标志 -A 传给 `deno run` 时它做什么？",
    "options": [
      "它是 --allow-all 的简写，一次性授予所有权限类别（read、write、net、env、run、sys 和 ffi）",
      "它只允许读取当前目录下的文件",
      "它以守护进程方式在后台启动程序",
      "它只对网络调用禁用权限提示"
    ],
    "correctIndex": 0,
    "explanation": "-A 只是 --allow-all 的紧凑写法，因此一个标志即可启用所有权限类别。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "为什么 --allow-read 与 --allow-write 是分开的授权而不是一个文件标志？",
    "options": [
      "因为读取发生在磁盘上而写入发生在内存中",
      "写入是更具破坏性的能力，所以程序可能合法地需要读取一棵目录树却不允许修改它（反之亦然）",
      "因为 Deno 只在 --allow-all 时合并它们",
      "因为一个标志用于本地文件，另一个用于远程文件"
    ],
    "correctIndex": 1,
    "explanation": "读取与写入分开，因为修改具有破坏性；授予其一绝不能悄然授予另一项。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "权限查询状态 'prompt' 对一项操作意味着什么？",
    "options": [
      "该操作被永久禁止",
      "该操作已由命令行标志授予",
      "该操作尚未被授予或拒绝，若有可用的提示，Deno 会在运行时询问用户",
      "该操作仅在 --allow-all 模式下允许"
    ],
    "correctIndex": 2,
    "explanation": "'prompt' 是未决定的状态：Deno 会询问用户，因此它与已授予和已拒绝都不同。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "--allow-ffi 权限守卫了什么额外能力？",
    "options": [
      "通过 HTTPS 获取远程模块",
      "以子进程方式运行 shell 命令",
      "读取环境变量",
      "通过 FFI API 加载并调用原生共享库（.so、.dylib、.dll）"
    ],
    "correctIndex": 3,
    "explanation": "加载原生库会在沙盒外执行机器代码，因此 Deno 用单独的 --allow-ffi 权限对其设防。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Deno 进程的权限实际在哪里决定？",
    "options": [
      "由启动命令上的标志（以及运行时授予/撤销调用）决定，而不是由单个导入模块内的声明决定",
      "由每个源模块中的 permissions 块决定",
      "只由导入模块自身的 deno.json 中的设置决定",
      "由入口文件的第一行注释标记决定"
    ],
    "correctIndex": 0,
    "explanation": "权限属于进程启动而非模块，因为每个导入者共享同一宿主进程和标志。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "放在入口脚本名之后的标志会怎样，例如 `deno run main.ts --allow-read`？",
    "options": [
      "它们仍被解析为 Deno 标志，因为位置无关紧要",
      "它们作为参数（Deno.args）传给程序，而不是被解释为 Deno 权限标志",
      "Deno 会报错，让你把它们移到脚本之前",
      "它们被完全静默忽略"
    ],
    "correctIndex": 1,
    "explanation": "只有入口点之前的标记才是 CLI 标志；之后，Deno 把其余部分当作程序自身的参数。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "将 --allow-run 限定到特定命令（例如 --allow-run=git）限制了什么？",
    "options": [
      "生成的命令可以读取哪些文件",
      "只限制传给任何命令的参数，而不是命令本身",
      "Deno.Command（及类似 API）可以生成哪些可执行文件；其他命令被拒绝",
      "生成的命令发出的 HTTP 请求"
    ],
    "correctIndex": 2,
    "explanation": "命令限定的 run 授权白名单了可生成的可执行文件，因此即使存在 run 访问，其他程序仍被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "裸 --allow-sys 授予了什么，而 --allow-sys=hostname 之类的限定形式又将其细化为何？",
    "options": [
      "写入 /etc 下系统文件的权限",
      "所有网络系统调用",
      "终止其他进程的能力",
      "一般性的系统信息 API 访问，而限定授权则将其限制到命名的系统信息类型（hostname、uid、osRelease 等）"
    ],
    "correctIndex": 3,
    "explanation": "裸 --allow-sys 开放所有系统信息查询，而限定形式则把系统调用收窄到命名的信息类型。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "关于运行时权限授予，哪项表述正确？",
    "options": [
      "成功的 Deno.permissions.request() 会在进程其余生命周期内授予该权限，而 revoke() 可再次撤回",
      "一旦在运行时授予，它便持久化到磁盘供下次运行使用",
      "请求权限会改写命令行以供下次启动",
      "运行时授予只适用于接下来的一次 API 调用，随后过期"
    ],
    "correctIndex": 0,
    "explanation": "运行时授予存在于进程内存中直到被撤销，因此它们既不持久化到磁盘，也不改写命令行。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "为什么 Deno 在受保护的副作用发生之前检查权限？",
    "options": [
      "因为权限检查是异步的，必须与操作竞争",
      "这样被拒绝的写入、获取或生成绝不部分执行；调用会以 PermissionDenied 失败，而不是先行动后道歉",
      "因为 Deno 无法撤销网络请求，但文件会回滚",
      "只是为了产生更友好的错误信息"
    ],
    "correctIndex": 1,
    "explanation": "先检查意味着被拒绝的操作在失败之前不会部分写入、发出请求或生成进程。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Deno 导入说明符对本地 TypeScript 模块必须包含什么，而 Node 风格的解析通常省略它？",
    "options": [
      "package.json 依赖中的包名",
      "确切的文件扩展名（以及磁盘上的真实 .js/.ts 文件名），因为说明符按 URL 解析",
      "指向导出项的查询字符串",
      "说明符中的文件 MIME 类型"
    ],
    "correctIndex": 1,
    "explanation": "说明符是 URL，因此扩展名是地址的一部分，不能按同目录文件的便利规则猜测。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "`import.meta.url` 在 Deno 模块中包含什么？",
    "options": [
      "第一个请求的 HTTP Referer 标头",
      "启动进程的命令行参数",
      "模块加载所用的 URL，可作为相对解析的基准，用法如 `new URL('./x', import.meta.url)`",
      "只是一个不含路径信息的不透明模块 id"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.url 是模块自身的加载来源 URL，因此它是相对 URL 解析的正确基准。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Deno 通常什么时候下载遇到的远程模块？",
    "options": [
      "只在模块在运行中途首次执行时，绝不提前",
      "只在交互模式下，CI 中从不下载",
      "只在模块没有扩展名时下载",
      "在为运行/检查/缓存构建模块图时，之后存入本地缓存"
    ],
    "correctIndex": 3,
    "explanation": "Deno 预先解析并缓存模块图，因此远程模块在构建模块图时下载，然后复用。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Deno 模块中声明上的 `export` 控制什么？",
    "options": [
      "导入者能否通过模块命名空间访问该绑定；未导出的声明对模块外保持私有",
      "文件是否被包含进模块图",
      "模块是否可以使用顶层 await",
      "模块是否通过网络获取"
    ],
    "correctIndex": 0,
    "explanation": "导出定义模块的公开面；其余一切都保持在模块实例内私有。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "为什么 `await import(someVariable)` 在 Deno 中可能有风险？",
    "options": [
      "动态导入绕过缓存，离线时总是失败",
      "变量的值会成为像其他导入一样解析的说明符，因此攻击者控制的值可引入意料之外的本地或远程代码",
      "动态导入无法加载 TypeScript 模块",
      "动态导入忽略 deno.json 导入映射"
    ],
    "correctIndex": 1,
    "explanation": "计算出的说明符在运行时解析，因此不受信任的值可像字面量导入一样操纵加载。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Deno 中的裸说明符（没有 `./`、`../`、URL 或 scheme）是什么？",
    "options": [
      "总是 Deno 自动搜索的全局注册表中的包",
      "总是相对于当前工作目录",
      "通过导入映射（及工作区/包配置）解析的名称；若无映射则解析失败",
      "与导入者同文件夹中文件的同义词"
    ],
    "correctIndex": 2,
    "explanation": "裸名称本身没有位置，只有通过已配置的导入映射或工作区才获得意义。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "两个 Deno 模块之间的循环导入在首次加载时通常会怎样？",
    "options": [
      "它总是先抛致命的循环错误，然后才运行任何代码",
      "它会让每个模块在每个循环中无限复制",
      "它会被悄然改写以移除循环",
      "它会以提升绑定/实时绑定加载，循环中可能仍未初始化，而不是必然抛错"
    ],
    "correctIndex": 3,
    "explanation": "循环仍会加载，其实时绑定在循环中途可能未初始化，而不是被直接拒绝。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Deno 的 JSON 模块导入要求什么，而旧式 Node 风格导入不需要它？",
    "options": [
      "一个导入属性，例如 `with { type: 'json' }`，声明 JSON 模块类型",
      "一个 --allow-json 权限标志",
      "先把 JSON 转换为 .ts 包装文件",
      "JSON 文件位于名为 json 的文件夹下"
    ],
    "correctIndex": 0,
    "explanation": "JSON 模块需要显式的类型属性，让 Deno 知道把该文件解析为 JSON 模块而非代码。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Deno 如何处理在同一程序中两次导入同一 URL？",
    "options": [
      "每个导入者得到一份私有副本，顶层状态独立",
      "两个导入者共享一个模块实例（模块状态按已解析 URL 单例）",
      "第二次导入抛重复模块错误",
      "每种使用的导入语句语法各创建一份副本"
    ],
    "correctIndex": 1,
    "explanation": "一个已解析 URL 对应一个已求值的模块实例，所有导入者共享其顶层状态。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "`new URL('./worker.ts', import.meta.url)` 给 Deno 程序的什么，是普通 './worker.ts' 字符串给不了的？",
    "options": [
      "一个立即加载模块的 promise",
      "无需 --allow-read 读取文件的权限",
      "锚定在导入模块上的绝对文件 URL，与进程工作目录无关",
      "导入映射中注册的裸说明符"
    ],
    "correctIndex": 2,
    "explanation": "以 import.meta.url 为锚点得到绝对文件 URL，无论进程从何处启动都可用。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "deno.json 与 deno.jsonc 有何区别？",
    "options": [
      "deno.jsonc 只能保存 compilerOptions，而 deno.json 保存一切",
      "deno.json 用于发布，deno.jsonc 用于运行",
      "deno.jsonc 还允许文件中的注释（和尾随逗号）；两者是同一份配置文件",
      "它们是给不同工具用的、无关的两个文件"
    ],
    "correctIndex": 2,
    "explanation": "deno.jsonc 是同一配置文件的容许注释写法，而不是另一套配置系统。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "deno.json 顶层 'imports' 字段不做什么？",
    "options": [
      "它完全不影响裸说明符",
      "它不能映射到 jsr: 或 npm: 说明符",
      "它不能把前缀映射到文件夹",
      "它本身不下载或安装任何东西；它只是把说明符映射到目标，由 Deno 再去解析"
    ],
    "correctIndex": 3,
    "explanation": "imports 映射是纯粹的说明符重写；获取与锁定在解析阶段稍后进行。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "deno.json 中的 'lock' 字段配置什么？",
    "options": [
      "Deno 使用哪个锁文件（或是否禁用锁定），覆盖自动发现",
      "运行期间源文件是否被锁定为只读",
      "deno task 输出的格式",
      "加密模块的可选密码"
    ],
    "correctIndex": 0,
    "explanation": "lock 设置选择或禁用锁文件行为，与说明符本身的含义无关。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "deno.json 中的 'unstable' 数组做什么？",
    "options": [
      "把整个文件夹标记为不稳定并在 fmt 中跳过",
      "为项目启用不稳定的 Deno 功能（例如 kv 或 webgpu），无需每次运行都传 CLI 标志",
      "为 CI 固定 Deno 二进制版本",
      "禁用所列文件的类型检查"
    ],
    "correctIndex": 1,
    "explanation": "unstable 条目为项目开启受门控的运行时功能，而不是每次运行重复 CLI 标志。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "当 Deno 在带有自身 deno.json 的嵌套子文件夹内运行时，deno.json 的 'fmt' 或 'lint' 配置适用于哪些文件？",
    "options": [
      "根配置总是对所有文件胜过嵌套配置",
      "两份配置按键合并，lint 规则取并集",
      "最近的外层配置管辖该文件夹的文件；嵌套配置在其子树内遮蔽父配置",
      "配置只从当前工作目录读取"
    ],
    "correctIndex": 2,
    "explanation": "配置从文件向上发现，因此最近的 deno.json 管辖其自身子树。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "deno.json 的 fmt 选项 `singleQuote` 设为 true 时做什么？",
    "options": [
      "它把整个项目限制为一次一个引号文件",
      "它让 JSON 配置本身使用单引号",
      "它在生成代码中禁用两种引号风格",
      "它让 `deno fmt` 用单引号输出字符串字面量，而不是默认的双引号"
    ],
    "correctIndex": 3,
    "explanation": "它是 fmt 输出选项，因此改变 fmt 写出的引号，而不是字符串含义或配置文件语法。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "从项目中删除 deno.lock 会怎样？",
    "options": [
      "下一次运行/缓存解析依赖时 Deno 会重建它，在说明符的版本范围内重新解析",
      "项目在 npm install 重建它之前无法运行",
      "所有缓存模块都被删除",
      "deno.json 会从头重新生成"
    ],
    "correctIndex": 0,
    "explanation": "缺失的锁文件会在下次构建模块图时通过在已声明范围内重新解析而再生。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "deno.json 中的 'nodeModulesDir' 设置控制什么？",
    "options": [
      "Deno 用于模块缓存的文件夹名称",
      "Deno 是否（以及如何）为 npm/node_specifier 依赖实体化 node_modules 文件夹，而不是使用其隔离缓存布局",
      "是否根本需要 package.json",
      "模拟哪个 Node 版本"
    ],
    "correctIndex": 1,
    "explanation": "nodeModulesDir 控制是否为 npm 兼容性实体化真实的 node_modules 树，而不是仅用缓存布局。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "为什么 Deno 相对正在处理的文件查找配置，而不只是 shell 所在的文件夹？",
    "options": [
      "因为 Deno 完全忽略当前目录",
      "为了避免读取子文件夹中的 deno.json",
      "这样 deno fmt 和 deno check 等工具即使从别处调用，也能对每个文件应用正确的项目配置",
      "只用于发布，不用于运行"
    ],
    "correctIndex": 2,
    "explanation": "逐文件发现配置可让一次 CLI 调用正确格式化或检查属于不同嵌套项目的文件。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "deno.lock 伴随 deno.json 的角色是什么？",
    "options": [
      "deno.lock 取代 deno.json 成为唯一配置文件",
      "deno.lock 保存增量构建的编译器输出",
      "deno.lock 列出 deno task 的任务定义",
      "deno.json 记录预期的说明符与配置；deno.lock 固定 Deno 必须复现的确切已解析版本与完整性哈希"
    ],
    "correctIndex": 3,
    "explanation": "deno.json 以范围和映射表达意图，而 deno.lock 记录要复现的确切固定结果。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "在 Deno 中使用 node: scheme 导入能得到什么，而裸 'fs' 导入可能得不到？",
    "options": [
      "从 npm 注册表下载的名为 'fs' 的包",
      "只有 TypeScript 类型定义，没有运行时代码",
      "保证该模块忽略权限检查",
      "对 Deno 内置 Node 兼容模块的明确、无歧义引用，无需任何 package.json 查找即可解析"
    ],
    "correctIndex": 3,
    "explanation": "node: scheme 明确选择 Deno 的内置 Node 层，而不是任何同名包。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "package.json 在 Deno 优先的项目中起什么作用？",
    "options": [
      "它可携带 npm 依赖/脚本以便互操作，但 Deno 项目用 jsr:/npm: 说明符运行 Deno 原生代码并不需要它",
      "任何 Deno 程序运行前都必须先有它",
      "它出现时完全取代 deno.json",
      "它存储 Deno 的模块缓存"
    ],
    "correctIndex": 0,
    "explanation": "package.json 在 Deno 优先项目中是可选的互操作附带物，因为 jsr: 和 npm: 说明符可直接解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "为什么 Node 库在 Deno 下运行时可能需要 --allow-* 标志，尽管在 Node 下不需要任何标志？",
    "options": [
      "Node 库总是显式请求所有权限",
      "Deno 仍对其底层使用能力（文件、网络、环境）强制其权限模型",
      "除非传入标志，Deno 否则禁用其 Node 层",
      "库必须逐个导入时选择加入 Deno 沙盒"
    ],
    "correctIndex": 1,
    "explanation": "Deno 的权限仍守卫 Node API 底层的能力，因此库需要对应的 --allow 标志。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Deno 中无类型 npm 包的 @types 包如何使用？",
    "options": [
      "Deno 无需配置就为每个 npm 导入自动安装 @types",
      "@types 包在运行时执行以补充缺失函数",
      "可通过 types 声明或 compilerOptions types 等方式引用它们，让检查器看到 JS 的声明",
      "它们只有在包也在 package.json 中时才有效"
    ],
    "correctIndex": 2,
    "explanation": "@types 声明只为检查器提供信息；它们不给无类型 JavaScript 增加任何运行时行为。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "包含原生 .node 插件的 npm 包，在 Deno 中的预期行为是什么？",
    "options": [
      "原生插件保证与 Node 下完全一样加载",
      "Deno 自动从源码重新编译该插件",
      "该插件改从 Deno CDN 获取",
      "这是有风险/不受支持的领域：原生插件一般预期无法加载，因此应优先纯 JS 替代方案"
    ],
    "correctIndex": 3,
    "explanation": "原生插件是平台二进制，不在 Deno 支持面内，因此加载它预期会失败。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "`import 'node:fs'` 与 `import 'npm:some-package'` 有何根本区别？",
    "options": [
      "前者是 Deno 自身提供的内置 Node API；后者下载外部 npm 包并加以适配",
      "两者都从 npm 下载，只是一个被缓存",
      "node: 导入需要 package.json；npm: 导入不需要",
      "node: 只是类型，npm: 只是运行时"
    ],
    "correctIndex": 0,
    "explanation": "node: 命名 Deno 实现的内置 API，而 npm: 命名 Deno 下载并适配的外部包。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "--node-modules-dir 标志（及其 deno.json 设置）改变了 npm 依赖布局的什么？",
    "options": [
      "它改变 Deno 自身二进制的安装位置",
      "它控制 Deno 是否创建镜像依赖的真实 node_modules 目录，而不是只用其隔离缓存",
      "任何 npm: 导入要解析都必须有它",
      "它在每次运行后删除 node_modules"
    ],
    "correctIndex": 1,
    "explanation": "nodeModulesDir 设置决定 npm 包是以真实 node_modules 树出现还是由缓存管理。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "CommonJS npm 包的导出在 Deno 下从 ESM 导入时通常如何呈现？",
    "options": [
      "呈现为许多命名导出且无默认导出，与其源文件完全一样",
      "根本无法从 ESM 导入",
      "呈现为模块的默认导出（module.exports），因此 `import pkg from 'npm:pkg'` 是常用模式",
      "只能通过 require() 调用，绝不能用 import"
    ],
    "correctIndex": 2,
    "explanation": "CommonJS 包发布单个 exports 对象，ESM 将其呈现为默认导出。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Node 库中 `process.env` 风格的代码在 Deno 下会怎样？",
    "options": [
      "它总是抛错，因为 Deno 根本没有 process 对象",
      "它读取 deno.json 而不是环境变量",
      "它需要 --allow-all 才能存在",
      "Deno 提供 process 兼容全局（由 env 权限模型支撑），因此这类代码可在 --allow-env 下工作"
    ],
    "correctIndex": 3,
    "explanation": "Deno 在其自身的 env 权限模型之上模拟 Node 全局（如 process），以兼容库。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Deno Node 兼容代码中的 __dirname 是什么？",
    "options": [
      "Deno 为兼容代码提供由模块位置派生的 __dirname/__filename 等 Node 风格全局",
      "__dirname 总是 package.json 所在文件夹",
      "按 Node 的 ESM 规则访问它会抛错且无垫片",
      "它总是返回当前工作目录"
    ],
    "correctIndex": 0,
    "explanation": "__dirname 作为由当前模块位置派生的兼容全局提供。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Deno.serve 向调用者返回什么？",
    "options": [
      "一个服务器句柄（带绑定地址和 shutdown 方法），独立于逐请求处理器",
      "处理器产生的第一个 Response",
      "仅以字符串形式返回监听端口号",
      "什么都不返回；Deno.serve 是无句柄的即发即忘"
    ],
    "correctIndex": 0,
    "explanation": "Deno.serve 返回一个服务器对象，调用者据此检查绑定地址并关闭服务器。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Deno.serve 处理器除 Request 外收到的第二个参数是什么？",
    "options": [
      "可直接写入的可写响应流",
      "连接信息（例如远程地址），描述请求来自何处",
      "deno.json 配置对象",
      "仅 HTTP 版本字符串"
    ],
    "correctIndex": 1,
    "explanation": "处理器的第二个参数携带连接元数据，例如客户端的远程地址。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "为何状态码 204 或 304 的 Response 必须有 null 主体？",
    "options": [
      "因为 Deno.serve 会悄然剥离主体并损坏响应",
      "因为浏览器无论如何忽略 204 的主体，所以 Deno 只是风格上禁止",
      "这些状态码禁止消息主体，用主体和此类状态构造 Response 会抛错",
      "这只针对 HEAD 请求，不针对显式构造的 204/304"
    ],
    "correctIndex": 2,
    "explanation": "204/304 响应必须无主体，Response 构造器强制这一点，而不是发出非法主体。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "没有路由器的情况下，Deno.serve 处理器如何区分 GET /users/42 与 GET /users/43？",
    "options": [
      "Deno.serve 按路径段自动调用不同处理器",
      "只能通过向 Deno.serve 选项注册路由",
      "通过检查编码路径的 Host 标头",
      "解析 req.url（例如 new URL(req.url).pathname）并在处理器中按路径/方法分支"
    ],
    "correctIndex": 3,
    "explanation": "处理器接收完整 Request，因此路由就是解析 req.url 并按路径和方法分支。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "高层来看，Deno.serve 如何支持处理器中的 WebSocket 升级？",
    "options": [
      "处理器可升级连接（例如通过 Web 标准升级助手），然后通过套接字通信",
      "任何升级都必须放弃 Deno.serve 并使用原始 TCP 监听器",
      "WebSocket 需要每条连接单独调用一次 Deno.serve",
      "升级请求由内置回显服务自动处理"
    ],
    "correctIndex": 0,
    "explanation": "升级处理在处理器内部通过 Web 标准升级助手完成，然后通过套接字收发消息。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Response.json(data) 除 JSON.stringify 外还做什么？",
    "options": [
      "它只用更快的原生编码器压缩 JSON",
      "它序列化值并为你设置 application/json 内容类型",
      "它还自动把状态设为 201",
      "它流式发送值而不驻留内存"
    ],
    "correctIndex": 1,
    "explanation": "Response.json 既序列化又把载荷标记为 application/json，省去手动标头。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "处理器如何为 Deno.serve 响应设置 Cookie？",
    "options": [
      "只能通过框架专用助手；原始 Response 无法设置 Cookie",
      "返回特殊 Cookie 对象而非 Response",
      "在返回的 Response 上设置 Set-Cookie 标头（通过 Headers，含用于多个 Cookie 的 append）",
      "Cookie 必须由客户端通过 fetch 选项设置"
    ],
    "correctIndex": 2,
    "explanation": "Cookie 通过 Set-Cookie 标头传递，任何 Response 都可通过其 Headers 对象携带。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "什么信号向框架表明 Deno.serve 处理器已完成工作？",
    "options": [
      "对 Request 对象调用 res.close()",
      "发送 null 主体",
      "无值返回退出函数会自动计为 200 空响应",
      "返回（或解析为）一个 Response；在那之前该请求一直处于飞行中"
    ],
    "correctIndex": 3,
    "explanation": "在 Response 的 promise 结算之前，请求一直处于飞行中；返回它就是处理器完成工作的方式。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Deno.serve 的 onListen 选项收到什么？",
    "options": [
      "服务器实际监听后绑定的监听地址（主机名/端口）",
      "处理器运行前的每个传入请求",
      "仅在绑定失败时收到错误",
      "已启动的 deno.json 任务"
    ],
    "correctIndex": 0,
    "explanation": "onListen 在监听成功后报告实际绑定的主机名/端口，包括操作系统分配的端口。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "非 root 用户用 Deno.serve 绑定 80 等特权端口时，适用哪些权限与端口限制？",
    "options": [
      "Deno 对端口 80 自动提权到 root",
      "它仍然需要 --allow-net，而操作系统可能独立于 Deno 拒绝非特权用户使用特权端口",
      "端口 80 因为是默认端口而从不需要 --allow-net",
      "绑定端口 0 可完全避开网络权限"
    ],
    "correctIndex": 1,
    "explanation": "特权端口是叠加在 Deno 网络权限之下的操作系统限制，因此两者都必须允许绑定。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "服务器回复 404 时 fetch() 解析为什么？",
    "options": [
      "以需调用者捕获的 HttpError 拒绝",
      "以状态 404 的 Response 解析——HTTP 错误状态不是拒绝；只有网络层失败才拒绝",
      "以 undefined 解析，因为 404 响应没有主体",
      "自动重试直到出现 2xx"
    ],
    "correctIndex": 1,
    "explanation": "fetch 只在网络层失败时拒绝；404 等 HTTP 状态正常解析，供调用者检查。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "如何用 fetch() 流式发送大主体或生成的主体，而不是缓冲字符串？",
    "options": [
      "fetch 只接受字符串和 Uint8Array 主体",
      "把 method 设为 'STREAM' 并把生成器作为 body",
      "把 ReadableStream（必要时用 duplex 模式）作为请求主体传入",
      "大主体必须拆成许多 GET 请求"
    ],
    "correctIndex": 2,
    "explanation": "ReadableStream 主体让 fetch 增量发送生成的数据，而不是先全部缓冲。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "fetch() 的 redirect: 'manual' 选项改变了什么？",
    "options": [
      "若可能发生重定向，fetch 拒绝发送请求",
      "fetch 跟随重定向但把 POST 改写为 GET 而不告知你",
      "fetch 在错误对象中暴露重定向链",
      "fetch 返回 3xx 响应本身，而不是跟随 Location 标头"
    ],
    "correctIndex": 3,
    "explanation": "手动重定向模式把 3xx 响应交给调用者，而不是透明地跟随 Location。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "为何 URL 良构且主机存在时 fetch() 在 Deno 中仍可能拒绝？",
    "options": [
      "网络层原因（DNS、TLS、连接被拒绝）或缺少 --allow-net 授权会拒绝该 promise",
      "任何非 2xx 状态都会拒绝它",
      "fetch 除非 GET 提供了主体否则拒绝",
      "响应不是 JSON 时 fetch 拒绝"
    ],
    "correctIndex": 0,
    "explanation": "DNS、TLS、连接和权限失败都会在有任何 HTTP 状态可报告之前拒绝 fetch。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "对 URL 对象修改 url.searchParams 时会怎样？",
    "options": [
      "它返回副本，原 URL 不变",
      "它就地更新 URL 的查询字符串，因此 url.href 反映该变化",
      "它只影响下一次 fetch 调用，不影响 url.href",
      "它还会编码已有路径"
    ],
    "correctIndex": 1,
    "explanation": "searchParams 是 URL 的实时视图，因此修改它会就地重写 href 的查询字符串。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "相对 fetch()，Deno 如何处理 WebSocket 客户端连接？",
    "options": [
      "WebSocket 是带协议标头的 fetch 调用所执行的升级",
      "WebSocket 由 Deno.connect 用 HTTP 动词打开",
      "WebSocket 是单独的 Web 标准 API（仍受 net 权限门控），不是 fetch 选项",
      "WebSocket 在客户端需要 http-server 主题的 Deno.serve"
    ],
    "correctIndex": 2,
    "explanation": "WebSocket 是自身受权限门控的套接字 Web API，与 fetch 的请求/响应模型分开。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "当 fetch() 跟随 POST 到 302 响应的重定向时，方法和主体会怎样？",
    "options": [
      "POST 及其主体被原样重发到每个重定向目标",
      "fetch 完全拒绝为 POST 请求跟随 302 重定向",
      "方法仍为 POST，但主体被转换为查询字符串",
      "后续请求变为 GET 且原主体被丢弃，按标准重定向方法重写规则"
    ],
    "correctIndex": 3,
    "explanation": "重定向处理在 fetch 跟随 Location 前把 301/302/303 的非 GET/HEAD 方法重写为 GET（并丢弃主体）。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "在 Deno 中通常如何用 fetch() 发送 multipart/form-data？",
    "options": [
      "传入 FormData 主体；fetch 自动生成边界与内容类型",
      "手动拼接字符串并用你自创的固定边界",
      "只能用 Deno.connect 原始套接字；fetch 无法发送 multipart",
      "把整个主体 base64 编码为 JSON"
    ],
    "correctIndex": 0,
    "explanation": "FormData 主体让 fetch 自动生成 multipart 边界与内容类型。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "服务器端 Deno 脚本中 fetch() 对 '/api' 等相对 URL 做什么？",
    "options": [
      "它自动按 localhost:8000 的 8000 端口解析",
      "它没有可供解析的基准 URL（不像浏览器页面），因此除非提供绝对 URL 否则失败",
      "它按入口文件在磁盘上的目录解析",
      "它按传给 Deno.serve 的最后一个 URL 解析"
    ],
    "correctIndex": 1,
    "explanation": "服务器端的 fetch 没有页面基准 URL，因此以斜杠开头的相对 URL 无法被绝对解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Deno 的 fetch 风格 API 依赖什么额外属性来取消进行中的请求？",
    "options": [
      "用相同 URL 再调用一次 fetch 来取消",
      "设置服务器必须遵守的超时标头",
      "选项中传入的 AbortSignal，通常来自调用者可中止的 AbortController",
      "丢弃所有引用并让 GC 可靠地取消它"
    ],
    "correctIndex": 2,
    "explanation": "取消通过 fetch 选项中的 AbortSignal 进行，通常由 AbortController 提供。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "为何对非常大的文件偏好流式读取（open/read 分块或可读流）而非 Deno.readFile？",
    "options": [
      "流式更快，因为操作系统即时压缩分块",
      "readFile 拒绝超过固定大小上限的文件",
      "流式以分块处理文件，内存有界，而不是把整个文件加载到一个 Uint8Array",
      "流式对已打开文件跳过权限检查"
    ],
    "correctIndex": 2,
    "explanation": "分块流式限制内存占用，而 readFile 把整个文件实体化在一个缓冲区中。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Deno.truncate 对已打开的文件做什么？",
    "options": [
      "它删除文件并同名重建为空文件",
      "它把文件开头若干字节复制到内存作预览",
      "它只改变文件的访问时间戳",
      "它把文件调整为给定字节数，缩小时丢弃越过该点的数据"
    ],
    "correctIndex": 3,
    "explanation": "truncate(pathOrRid, len) 直接设定文件长度，适合截断日志或预分配空间。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "在 Deno 中如何不读内容就检查路径是否存在？",
    "options": [
      "调用 Deno.stat（或需要符号链接语义时用 lstat）并处理 NotFound，通常经一个小助手函数",
      "用 readTextFile 读取它，并把空字符串当作缺失",
      "对文件路径使用 Deno.readDir",
      "没有受支持的办法；存在性检查被禁止"
    ],
    "correctIndex": 0,
    "explanation": "stat 回答存在性与元数据，无需读取文件内容的成本或副作用。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Deno.makeTempDir 与 makeTempFile 创建什么？",
    "options": [
      "在当前工作目录中名为 'tmp' 的空文件",
      "唯一命名的临时目录/文件（自动生成名称），用于临时工作",
      "项目中最大文件的副本",
      "保证进程退出时自动删除的目录"
    ],
    "correctIndex": 1,
    "explanation": "临时 API 生成无冲突的临时路径，不像固定的 'tmp' 名称会在并发运行时相撞。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Deno.link(existingPath, newPath) 创建什么？",
    "options": [
      "把目标路径存为文本的符号链接",
      "文件在新名称下的压缩副本",
      "硬链接：另一个指向同一底层文件/inode 的目录名",
      "只包含原路径字符串的快捷方式文件"
    ],
    "correctIndex": 2,
    "explanation": "硬链接共享一个 inode，因此两个名称看到相同内容与元数据变化；symlink() 是存储路径的替代方式。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Deno.realPath(path) 对含符号链接的路径返回什么？",
    "options": [
      "原样返回存储的符号链接目标，未解析",
      "只返回路径的最后一个文件名组件",
      "适合 import() 的文件 URL 字符串",
      "已解析符号链接（并折叠 . / .. 段）的规范绝对路径"
    ],
    "correctIndex": 3,
    "explanation": "realPath 跟随整条链接链到规范位置，不同于 readLink 报告单个存储目标。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "对已打开的 Deno.FsFile 做 stat 能告诉你什么，而按名 Deno.stat(path) 可能告诉不了？",
    "options": [
      "该已打开句柄的元数据（大小、时间、类型），无需重新解析路径名",
      "仅文件内容，如 read",
      "没有任何额外信息；两者在每种情况下都完全相同",
      "持有该文件的其他进程数"
    ],
    "correctIndex": 0,
    "explanation": "通过已打开句柄 stat 描述该文件对象本身，避免任何路径重新解析竞态。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Deno.remove(path, { recursive: true }) 做什么而普通形式不做？",
    "options": [
      "它还删除到根为止的父目录",
      "它删除路径下非空的目录树，而不是对非空目录失败",
      "它把路径移到回收站文件夹而不是取消链接",
      "它不需要写入权限"
    ],
    "correctIndex": 1,
    "explanation": "递归删除选择删除非空目录树，而普通形式拒绝触碰此类目录。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Deno.chmod(path, 0o755) 需要哪种权限，它改变什么？",
    "options": [
      "--allow-read，它把所有权改为调用者",
      "--allow-net，它改变文件的 URL 权限",
      "--allow-write，它改变文件的权限位（模式）",
      "--allow-sys，它改变进程 uid"
    ],
    "correctIndex": 2,
    "explanation": "chmod 改变模式位并归类为写入操作，因此需要写入权限。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Deno.stat 对符号链接本身（对比 Deno.lstat）报告什么？",
    "options": [
      "两者总是描述目标；没有区别",
      "两者总是描述链接本身",
      "stat 返回链接目标字符串，而 lstat 跟随它",
      "lstat 描述链接本身；stat 跟随链接并描述目标——这对的存在就是为了让该选择显式化"
    ],
    "correctIndex": 3,
    "explanation": "stat 跟随链接到其目标，而 lstat 描述链接本身，使该选择显式化。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "对已调用 preventDefault() 的可取消事件，dispatchEvent 返回什么值？",
    "options": [
      "总是 true，因为返回值报告的是监听器数量",
      "该次分发运行的监听器数量",
      "undefined，因为 Web 模型中 dispatchEvent 没有返回值",
      "false，表明事件已被取消；否则 dispatchEvent 返回 true"
    ],
    "correctIndex": 3,
    "explanation": "Web 模型把 dispatchEvent 的布尔返回值作为可取消事件的取消信号。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "AbortController 给 Deno 中的 Web 平台 API 提供什么？",
    "options": [
      "一个信号，让调用者取消 fetch 等异步操作，并有监听器响应取消",
      "一种自动重启已完成 fetch 的方式",
      "一种即使无人监听信号也会强制执行的超时",
      "仅 TypeScript 类型；无运行时行为"
    ],
    "correctIndex": 0,
    "explanation": "AbortController 的信号是取消通道，fetch 等异步 API 在被中止时遵守它。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "与浏览器相比，Deno 中的 setTimeout 与 setInterval 行为如何？",
    "options": [
      "它们在当前调用栈结束前同步运行",
      "它们是标准 Web 定时器全局：回调在后续事件循环轮次运行，并保持存活（且使进程存活）直到被清除",
      "它们不可用；Deno 要求改用 Deno.sleep",
      "fetch 进行中时定时器自动暂停"
    ],
    "correctIndex": 1,
    "explanation": "定时器是普通 Web 全局，其待定回调也让 Deno 进程保持存活直到被清除。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "structuredClone(value) 给你的什么，是 JSON.parse(JSON.stringify(value)) 给不了的？",
    "options": [
      "与原值共享嵌套对象的浅拷贝",
      "仅一种更快地把值序列化为字符串的方式",
      "保留 Date、Map、Set、类型化数组及 undefined 值结构的深克隆，而 JSON 往返会丢弃或字符串化它们",
      "通过序列化源码还复制函数的克隆"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone 保留 JSON 往返会破坏的富对象类型与 undefined 槽位。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "全局 CustomEvent 在 Deno 中比普通 Event 多了什么？",
    "options": [
      "自动分发到进程中所有 EventTarget",
      "保证事件从 Worker 冒泡到主线程",
      "分发后取消默认行为的能力",
      "事件对象上供监听器读取的 detail 载荷"
    ],
    "correctIndex": 3,
    "explanation": "CustomEvent 只是给普通事件加了一个供监听器消费的 detail 载荷。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "在 EventTarget 上用 { once: true } 添加事件监听器改变了什么？",
    "options": [
      "监听器在第一次调用后自动移除",
      "监听器有生之年只能添加一次，即使在触发前",
      "它把监听器延后到微任务",
      "它让 dispatchEvent 返回监听器数量"
    ],
    "correctIndex": 0,
    "explanation": "once:true 在触发后自动移除监听器，因此后续分发不再调用它。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "performance.now() 给你的什么，是 Date.now() 给不了的？",
    "options": [
      "按区域设置格式化的墙钟时间字符串",
      "用于测量持续时间的单调高分辨率时间戳（毫秒，含亚毫秒精度）",
      "进程启动时间",
      "适合用作加密种子随机数的安全随机时间戳"
    ],
    "correctIndex": 1,
    "explanation": "performance.now() 是单调高分辨率的，不同于可能跳变的墙钟 Date.now()。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "同步代码、已解析 promise 的 .then 回调、queueMicrotask 与 setTimeout(..., 0) 回调按什么顺序运行？",
    "options": [
      "先定时器，再 promise 回调，再同步代码",
      "四者无论类型都按注册顺序排队",
      "先同步代码，再微任务（promise 回调与 queueMicrotask），再在后续轮次运行定时器回调",
      "Deno 中 setTimeout(0) 表现为微任务"
    ],
    "correctIndex": 2,
    "explanation": "微任务（promise 与 queueMicrotask）总是在下个定时器/宏任务轮次之前排空。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "未启用 fatal 时，TextDecoder 对无效 UTF-8 字节做什么？",
    "options": [
      "在第一个无效字节处抛 TypeError",
      "悄然丢弃无效字节，其余部分保持完全对齐",
      "把字节重解释为 Latin-1 以保留每个字节值",
      "对每个无效序列用 Unicode 替换字符 U+FFFD 代替，而不是抛错"
    ],
    "correctIndex": 3,
    "explanation": "非致命解码遵循 Encoding 标准的替换行为，而 { fatal: true } 选择抛错。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "crypto.getRandomValues 对输出缓冲区大小有什么限制？",
    "options": [
      "若请求数组大于 65536 字节则抛错，因此调用者必须分块填充大缓冲区",
      "它接受任意大小缓冲区，无限制",
      "它不告诉调用者就悄然在 1024 字节处截断输出",
      "为安全它把缓冲区限制为恰好 32 字节"
    ],
    "correctIndex": 0,
    "explanation": "65536 字节上限阻止一次调用意外分配巨大内存；生成大量随机数据应分多次调用。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "当显式传入非标准命名的文件（如 `deno test sum.ts`）时发生什么？",
    "options": [
      "它运行该显式命名文件的测试，尽管普通 `deno test` 的发现会跳过其文件名",
      "它仍拒绝，因为只有 *_test 文件可运行",
      "它运行该文件，但因 Deno.test 在模式外被忽略而报告零个测试",
      "它先把文件重命名为 sum_test.ts 再运行"
    ],
    "correctIndex": 0,
    "explanation": "显式文件参数绕过文件名发现模式，而裸 `deno test` 只发现常规测试名称。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Deno 测试可以是异步的吗，运行器如何对待返回的 promise？",
    "options": [
      "不能：异步函数即发即忘，测试总是立刻通过",
      "可以：异步测试函数会被 await，拒绝会让测试失败",
      "异步测试需要 --allow-async 标志",
      "异步测试只在 deno bench 下运行"
    ],
    "correctIndex": 1,
    "explanation": "运行器 await 异步测试函数，因此被拒绝的 promise 会让测试失败，而不是与之竞速越过。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "测试结束时 Deno.test 的默认净化器检查什么？",
    "options": [
      "只检查断言至少被调用过一次",
      "用 deno fmt 规则检查测试文件的格式",
      "测试留下的泄漏异步操作、未关闭资源和定时器；若有残留则测试失败",
      "检查没有 console.log 输出"
    ],
    "correctIndex": 2,
    "explanation": "净化器会让泄漏操作或资源的测试失败，捕获缺少的清理——它否则会在后续运行中不稳定。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Deno 运行器中的测试步骤（t.step）是什么？",
    "options": [
      "在自身进程中运行的整个独立测试文件",
      "测试内的基准测量",
      "不稳定测试的重试机制",
      "测试内的命名子步骤，其通过/失败与父测试分开报告"
    ],
    "correctIndex": 3,
    "explanation": "步骤是单个测试内的命名子单元，嵌套在父测试下报告。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "如何为单个 Deno 测试关闭某个特定净化器？",
    "options": [
      "在 Deno.test 选项对象中传入匹配选项（sanitizeOps / sanitizeResources / sanitizeExit）",
      "只能把 deno.json 的 test.sanitize 改为 false 全局关闭",
      "在测试上方加注释标记以禁用所有检查",
      "净化器无法逐测试更改"
    ],
    "correctIndex": 0,
    "explanation": "sanitizeOps:false 等逐测试选项把例外限定到该测试的检查。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "`deno test` 默认对测试文件做类型检查吗？",
    "options": [
      "不：测试只做转译，如打包器一样",
      "是：除非传入 --no-check，否则测试像其他 Deno 代码一样做类型检查",
      "只在 --allow-all 时做",
      "只在文件还通过 deno lint 时做"
    ],
    "correctIndex": 1,
    "explanation": "测试默认做类型检查，原因与运行相同；--no-check 是显式的退出方式。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "`deno test --filter <pattern>` 对什么进行匹配？",
    "options": [
      "测试内的断言消息",
      "仅磁盘上的文件路径",
      "测试（及步骤）名称：只有名称匹配模式的测试才运行",
      "环境变量值"
    ],
    "correctIndex": 2,
    "explanation": "--filter 对测试与步骤名称匹配，选择哪些已注册测试执行。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "`deno bench` 测量什么而 `deno test` 不测量？",
    "options": [
      "测试是否通过类型检查",
      "每行代码的覆盖率",
      "仅泄漏定时器造成的内存泄漏",
      "基准函数运行多久/多快，报告耗时而非通过/失败正确性"
    ],
    "correctIndex": 3,
    "explanation": "bench 以重复计时测量执行速度，而 test 断言通过/失败的正确性。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Deno 测试经 JSR 使用时，常规断言包的来源是哪个？",
    "options": [
      "JSR 的 @std/assert（jsr:@std/assert），像其他 Deno 依赖一样导入",
      "总是 Node assert 模块，没有 Deno 替代品",
      "内置于 deno.json 任务的断言",
      "lint 引擎的规则断言"
    ],
    "correctIndex": 0,
    "explanation": "JSR 上的 @std/assert 是 Deno 测试导入的标准断言库。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "`deno test --doc` 做什么？",
    "options": [
      "为每个导出符号生成 HTML 文档",
      "对 JSDoc/文档示例中嵌入的代码块做类型检查（并可运行）",
      "自动把测试名称写入 README 文件",
      "把文档注释当作步骤运行测试"
    ],
    "correctIndex": 1,
    "explanation": "--doc 把文档注释中的围栏代码当作可检查的片段，让示例保持诚实。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "deno lint 能否使用内置之外的自定义 lint 规则？",
    "options": [
      "不能：只能运行内置的推荐集",
      "能：项目可通过 deno.json 中的 lint 插件/配置添加自定义 lint 规则",
      "自定义规则只在编辑器中运行，CLI 中从不运行",
      "自定义规则需要 fork Deno 本身"
    ],
    "correctIndex": 1,
    "explanation": "可通过 lint 插件配置贡献自定义 lint 规则，扩展内置规则集。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "`deno-lint-ignore` 注释如何抑制诊断？",
    "options": [
      "它们是 lint 总是忽略的普通注释，没有抑制效果",
      "只有 deno fmt 理解它们，以跳过下一行的格式化",
      "`// deno-lint-ignore <rule>` 放在某行上方时在该处抑制该规则，而顶部的全文件形式则全文件抑制",
      "它们必须放在违规代码之后才生效"
    ],
    "correctIndex": 2,
    "explanation": "lint 抑制注释按位置限定范围：特定形式抑制下一行，顶部全文件形式抑制整个文件。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "`deno fmt` 还会格式化 Deno 项目中的哪些非 TypeScript 文件？",
    "options": [
      "只格式化 .ts 与 .tsx 文件；其他扩展名都报错",
      "二进制文件，它把它们重写为文本形式",
      "deno.lock，它以规范格式再生它",
      "支持的数据/散文文件，例如 JSON、JSONC、YAML 与 Markdown，与 JS/TS 一起"
    ],
    "correctIndex": 3,
    "explanation": "fmt 是多语言格式化器：它遍历项目中识别的文本格式，而不只是 TypeScript 源文件。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "fmt 的 `proseWrap` 选项对 Markdown 文件控制什么？",
    "options": [
      "Markdown 中长散文行是重排到 lineWidth（'always'）、保持原样（'preserve'），还是从不换行（'never'）",
      "Markdown 内代码块的缩进",
      "Markdown 文件是否被格式化",
      "TypeScript 函数签名的换行"
    ],
    "correctIndex": 0,
    "explanation": "proseWrap 管 fmt 时的 Markdown 段落重排，与代码行换行无关。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "`deno lint --fix` 做什么而普通 `deno lint` 不做？",
    "options": [
      "它在 lint 后格式化文件",
      "它把可修复规则违规的自动修复直接应用到文件",
      "它删除含违规的文件",
      "它在 lint 后运行测试套件"
    ],
    "correctIndex": 1,
    "explanation": "--fix 直接应用 lint 诊断中可自动修复的子集，超出普通 lint 的报告范围。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "`deno fmt` 默认用什么缩进，哪个选项可改变它？",
    "options": [
      "默认制表符，只能手动编辑文件改变",
      "默认四个空格，固定且无选项可改",
      "默认两个空格，用 indentWidth fmt 选项（或 --indent-width 标志）改变",
      "缩进自动跟随每个文件的 editorconfig"
    ],
    "correctIndex": 2,
    "explanation": "规范输出用两个空格缩进，除非 indentWidth 对该次运行或项目另有说明。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "deno.json 的 lint.rules 包含/排除与 lint 顶层排除路径有何不同？",
    "options": [
      "它们是同一设置的两种拼写",
      "rules 设置选择文件，而顶层 exclude 选择规则",
      "两者只影响 deno fmt，不影响 lint",
      "rules 的包含/排除/标签选择适用哪些规则诊断，而排除路径则让整个文件跳过 lint"
    ],
    "correctIndex": 3,
    "explanation": "规则设置按标签/名称选择诊断，而顶层排除让整个文件跳过该工具。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "在 deno.json lint 配置中排除 'recommended' 之类的规则标签有什么效果？",
    "options": [
      "它关闭带该标签的整组规则，而不是逐个列出每条规则",
      "它把每个文件排除出 lint",
      "它让 lint 把那些规则当作格式规则",
      "它从 Deno 二进制中删除那些规则"
    ],
    "correctIndex": 0,
    "explanation": "排除 recommended 标签一次性禁用整组规则，而不是逐条禁用。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "为何 `deno fmt` 的输出可能让期待固定个人风格的人感到意外？",
    "options": [
      "fmt 随机化布局以避免风格争论",
      "除其选项外无可配置的团队风格，fmt 一致地应用 Deno 的规范格式化选择（换行、引号与间距规则）",
      "fmt 委托给编辑器设置，随机器而异",
      "fmt 只格式化它从未见过的文件"
    ],
    "correctIndex": 1,
    "explanation": "fmt 强制 Deno 的规范布局选择，它可能与任何团队的手动风格不同。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "deno.json 中 lint 排除路径与 fmt 排除路径重叠有什么效果？",
    "options": [
      "重叠是配置错误，会让两个工具都失败",
      "即使分开列出，lint 排除也会自动成为 fmt 排除",
      "每个工具遵守自己的排除列表；重叠条目只是让两个工具都跳过相同文件",
      "对 lint 也排除的文件，fmt 排除被忽略"
    ],
    "correctIndex": 2,
    "explanation": "排除是逐工具的列表，因此重叠意味着两个工具都跳过相同的生成文件。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "deno task 命令如何与 shell 配合执行？",
    "options": [
      "直接以 execve 风格执行，不解析运算符",
      "通过 Deno 自己的 JavaScript 求值器，而不是 shell",
      "通过系统 shell（sh/cmd 语义），因此命令中的 && 与管道等 shell 运算符按原样工作",
      "只运行第一个词；其余成为它的参数"
    ],
    "correctIndex": 2,
    "explanation": "任务命令是 shell 行，因此 &&、管道和重定向等运算符完全按 shell 决定行事。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "deno task 的命令以非零退出时，`deno task` 本身做什么？",
    "options": [
      "它重试一次命令，然后报告成功",
      "它以 0 退出，因为任务失败只是警告",
      "它改写命令，自动移除失败步骤",
      "它传播失败：deno task 以非零退出并报告任务失败，而不是假装成功"
    ],
    "correctIndex": 3,
    "explanation": "任务退出状态镜像底层 shell 命令，因此 CI 与脚本可依赖 deno task 的退出码。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "一个 deno task 可以依赖另一个 task 吗？",
    "options": [
      "可以：任务可声明依赖其他任务，它们在命令之前运行",
      "不能：任务总是扁平的单个命令，没有组合",
      "只能通过编辑 package.json 脚本",
      "依赖在依赖任务完成后运行"
    ],
    "correctIndex": 0,
    "explanation": "任务依赖声明让命名的前置任务在依赖命令开始前完成运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "在某个 deno task 依赖内导出的环境变量会泄漏到下一个依赖或主任务命令吗？",
    "options": [
      "会：所有依赖共享一个持久 shell 会话及其导出",
      "不会：每个依赖/命令都是自身 shell 进程，因此导出不相互持久",
      "只有 DENO_ 开头的变量在任务步骤间泄漏",
      "deno task 结束后导出泄漏到父终端"
    ],
    "correctIndex": 1,
    "explanation": "每步单独的 shell 调用意味着导出变量等状态只在该命令期间存在。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "deno task 对象形式除命令外还可携带哪些额外字段？",
    "options": [
      "只有命令字符串；对象形式不接受其他字段",
      "无人值守运行的 cron 排期",
      "在任务列表中显示的描述，以及前置任务的 dependencies 列表",
      "运行前要删除的文件列表"
    ],
    "correctIndex": 2,
    "explanation": "对象任务（{ command, description, dependencies }）为纯字符串任务增添文档与前置条件。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "当 deno.json tasks 与 package.json scripts 定义同名任务时，对 `deno task` 哪一个胜出？",
    "options": [
      "package.json 脚本总是胜过 deno.json",
      "deno task 因歧义报错，两者都不运行",
      "两者都运行，先 deno.json 再 package.json",
      "deno.json 任务优先；同名的 package.json 脚本被遮蔽"
    ],
    "correctIndex": 3,
    "explanation": "deno.json 是 Deno 优先的配置源，因此其任务定义遮蔽同名的 package.json 脚本。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "在 deno.json 任务对象形式中，一个 deno task 如何依赖另一个 task？",
    "options": [
      "把另一个任务列入该任务的 dependencies 数组；依赖在任务自身命令运行前完成",
      "在命令前加方括号内的另一任务名称作为前缀",
      "任务无法依赖；你必须复制命令",
      "用依赖命名任务文件"
    ],
    "correctIndex": 0,
    "explanation": "任务对象上的 dependencies 数组列出在其自身命令之前按序执行的任务。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "deno task 声明依赖时，依赖相对任务命令按什么顺序运行？",
    "options": [
      "任务命令先运行，然后依赖在它之后清理",
      "依赖先运行（按声明顺序），然后任务自身命令运行",
      "所有依赖与命令并发运行",
      "依赖只在命令失败时运行"
    ],
    "correctIndex": 1,
    "explanation": "依赖是前置条件，因此它们先完成，任务命令随后运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "运行 deno task 时，任务名之后的额外参数如何传递？",
    "options": [
      "除非任务选择加入，否则被丢弃",
      "它们成为随后要运行的新任务名",
      "它们被追加到任务命令（配置的命令行之后），作为程序参数到达程序",
      "它们改作为环境变量传递"
    ],
    "correctIndex": 2,
    "explanation": "尾随参数被追加到已配置的命令行，作为程序自身参数到达。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "deno task 的工作目录在哪里？",
    "options": [
      "总是工作区根，与调用文件夹无关",
      "总是包含 deno.json 的文件夹，即使在嵌套成员中也是如此",
      "用户主目录",
      "调用 deno task 的目录（项目根发现不会为命令悄然 cd）"
    ],
    "correctIndex": 3,
    "explanation": "任务命令继承调用者当前目录，因为运行器只是就在那里生成它们。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "`name` 选项在 `new Worker(url, { name: 'parser' })` 中做什么？",
    "options": [
      "它把 worker 注册为名为 'parser' 的 deno task",
      "它命名 worker 允许读取的文件",
      "它设置主线程的标题栏文本",
      "它把 worker 脚本内 worker 的 self.name 设为该标签"
    ],
    "correctIndex": 3,
    "explanation": "name 选项是调试/身份标签，以 self.name 形式暴露给 worker。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "main 如何用 MessageChannel 创建到 worker 的私有消息通道？",
    "options": [
      "创建 MessageChannel，用 transfer 把一个端口 postMessage 给 worker，然后双方使用各自端口端",
      "Worker 无法接收端口；只有整 worker postMessage",
      "MessageChannel 只在浏览器两个标签间工作，从不在 worker 中",
      "通道通过以字符串 'channel' 调用 postMessage 创建"
    ],
    "correctIndex": 0,
    "explanation": "转移 MessagePort 让主线程和 worker 通过该专用端口通信，而不是 worker 的默认端口。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "对同一导入 URL，worker 是否与主线程共享已求值的模块实例（顶层状态）？",
    "options": [
      "是：模块单例在所有线程间进程范围共享",
      "否：worker 求值导入模块的自身副本，因此顶层状态按线程独立",
      "只对 https 模块共享，本地文件模块不共享",
      "只在两者显式使用 type: 'module' 时共享"
    ],
    "correctIndex": 1,
    "explanation": "每个线程都有自己的模块图求值，因此 worker 中的计数器不影响主线程的副本。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Deno worker 的全局作用域为消息与生命周期暴露哪些全局？",
    "options": [
      "包含 document 与 location.reload 的完整 DOM window",
      "只有 fetch，完全没有消息全局",
      "self 上的 worker 作用域 API，如 postMessage、onmessage、close 与 name，而不是 window/document",
      "与主线程相同的 Deno 全局，包括父进程的 Deno.args"
    ],
    "correctIndex": 2,
    "explanation": "Worker 运行于 DedicatedWorkerGlobalScope，它提供消息/生命周期钩子但无 DOM window。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "与浏览器页面相比，Deno Web Worker 内缺少哪种能力？",
    "options": [
      "Worker 内定时器与 fetch 不可用",
      "Worker 不能使用 TextEncoder 或 crypto",
      "Worker 不能从 URL 导入模块",
      "Worker 全局作用域中不可用 document/window 操作等 DOM API"
    ],
    "correctIndex": 3,
    "explanation": "Worker 作用域以线程隔离换取 DOM 访问；UI 工作留在主线程。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Deno 中 worker 脚本通常如何可移植地引用？",
    "options": [
      "用由 import.meta.url 构建的 URL，例如 new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })",
      "用总是按当前工作目录解析的裸文件名",
      "只能用绝对操作系统路径",
      "用 deno.json 任务名"
    ],
    "correctIndex": 0,
    "explanation": "由 import.meta.url 构建 URL 把解析锚定到导入模块，而不是进程当前目录。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "main 调用 terminate() 时，已排队给 worker 的消息会怎样？",
    "options": [
      "它们先被投递，然后 worker 干净停止",
      "未投递的排队消息丢失，因为 worker 被突兀停止而从不处理它们",
      "它们会被重放给以相同 URL 新建的 worker",
      "Main 自动收到列出被丢弃消息的确认"
    ],
    "correctIndex": 1,
    "explanation": "terminate() 是立即的，因此 worker 中尚未处理的东西根本不会运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "SharedArrayBuffer 与 Atomics 在 postMessage 之外增加了什么？",
    "options": [
      "任意对象更快的结构化克隆",
      "线程间全局的自动共享",
      "线程可同步读写、原子操作访问的数值缓冲区真实共享内存",
      "在所有情况下都使 postMessage 不必要的替代"
    ],
    "correctIndex": 2,
    "explanation": "SharedArrayBuffer 加 Atomics 允许跨线程的真实共享数值内存与同步访问。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Deno worker 自己可以创建另一个 Worker 吗？",
    "options": [
      "不能，只有主线程能构造 Worker",
      "只有经典 worker 能嵌套；模块 worker 不能",
      "嵌套 worker 直接共享父 worker 的全局对象",
      "可以，worker 可生成嵌套 worker，但受管辖嵌套脚本的权限限制"
    ],
    "correctIndex": 3,
    "explanation": "Worker 构造在 worker 作用域中也可用，权限允许脚本时可形成 worker 树。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "main 如何交给 worker 一个直接 MessagePort 以绕过 worker 自身的 onmessage？",
    "options": [
      "在初始消息中用 transfer 发布 MessageChannel 端口；worker 随后通过该端口通信",
      "在 Worker 对象上赋值 worker.port = port",
      "端口只能在用它们的 worker 内部创建",
      "通过隐式共享同名 BroadcastChannel"
    ],
    "correctIndex": 0,
    "explanation": "转移的端口给两个上下文一个独立于 worker 主消息处理器的专用双向通道。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "对已设置但为空的变量，Deno.env.get 返回什么？",
    "options": [
      "空字符串 ''，而 Deno.env.has 对其报告 true",
      "undefined，与缺失变量相同",
      "它抛错，因为空值被视为未设置",
      "字符串 'undefined' 作为哨兵"
    ],
    "correctIndex": 0,
    "explanation": "已设置但为空是值为 '' 的现存变量，不同于缺失，这正是 has() 与 get() 并存的原因。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "限定 --allow-env=PORT 允许什么？",
    "options": [
      "仅打印 PORT，从不设置它",
      "读取/设置命名变量 PORT（并查询它），而不是整个环境",
      "名称以 PORT 开头的所有变量",
      "仅当该变量也在 .env 文件中时才允许"
    ],
    "correctIndex": 1,
    "explanation": "限定授权准确命名可触及哪些变量，其余被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "变量已在真实 shell 环境中设置，又出现在 --env-file 中时，Deno 中哪个值胜出？",
    "options": [
      "--env-file 的值总是覆盖 shell 里的，因为文件最后加载",
      "Deno 通过拼接 shell 值与文件值来合并",
      "保留真实环境中已有的值；文件不覆盖已有变量",
      "冲突时该变量被完全移除"
    ],
    "correctIndex": 2,
    "explanation": "dotenv 风格的加载填补空缺，但不覆盖操作者已导出的变量。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "裸 --allow-env 与传入 --env-file 有何不同？",
    "options": [
      "--env-file 本身就授予权限，因此用了它就不需要 --allow-env",
      "裸 --allow-env 会自动从当前工作目录加载 .env 文件",
      "--env-file 把访问限制为仅文件中的变量",
      "裸 --allow-env 授予访问进程当前环境；--env-file 还把文件值加载进该环境"
    ],
    "correctIndex": 3,
    "explanation": "权限与加载是两个独立维度：标志允许读取，--env-file 填充可读的值。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "在普通 Deno 本身内部设置 NODE_ENV=production 做什么？",
    "options": [
      "无内置作用：Deno 不对 NODE_ENV 做特殊处理，尽管应用/框架可能自己读取它",
      "它让 Deno 切入生产模式并禁用权限提示",
      "它自动为进程强制 --allow-all",
      "它让 deno run 跳过类型检查"
    ],
    "correctIndex": 0,
    "explanation": "NODE_ENV 是生态约定，Deno 把它留给用户代码与框架，而非自身强制。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Deno 进程内用 Deno.env.set 改变的变量在退出后会影响父 shell 吗？",
    "options": [
      "会：Deno.env.set 永久写回调用终端会话",
      "不会：变化仅限于 Deno 进程（及其生成的子进程），退出时消失",
      "若变量原由 shell 导出则会持久",
      "它被保存进 deno.json tasks 供下次运行使用"
    ],
    "correctIndex": 1,
    "explanation": "每个进程有自己的环境副本，因此子进程的变更永不向上传播到 shell。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Deno.env.delete(name) 做什么？",
    "options": [
      "它删除项目中每个 .env 文件里的该变量",
      "它删除 deno.lock 中的条目",
      "在 env 权限下，它把该变量从当前进程环境中移除",
      "它也永久取消父 shell 中的该变量设置"
    ],
    "correctIndex": 2,
    "explanation": "delete() 只修改运行中进程的环境视图，如 set() 但移除该键。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "传给 Deno.env.set 的值必须是何种类型？",
    "options": [
      "任意值，自动以 JSON.stringify 序列化",
      "必须是数字并转成字符串",
      "只能设置 shell 中已存在的变量值",
      "字符串，与向进程呈现环境变量的方式一致"
    ],
    "correctIndex": 3,
    "explanation": "环境条目是名称/字符串对，因此 set() 取字符串值，get() 返回字符串。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "生产环境中密钥应如何供给 Deno 程序？",
    "options": [
      "通过真实环境（CI/宿主秘密，本地用 --env-file）经 Deno.env 读取——绝不硬编码在源码中",
      "硬编码在 deno.json tasks 中，靠哈希保护",
      "提交仓库中的 .env 文件",
      "打印到日志以便操作者轮换"
    ],
    "correctIndex": 0,
    "explanation": "密钥属于操作者控制的环境，绝不提交进源码或配置文件。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Deno.env.set 对已被 shell 导出的变量做什么？",
    "options": [
      "它抛错，因为导出变量不可变",
      "它在 Deno 进程内覆盖该值（受 env 权限约束），不编辑父 shell",
      "它自动写回父 shell",
      "若 shell 已设置该名称则被忽略"
    ],
    "correctIndex": 1,
    "explanation": "set() 在不触碰父 shell 的前提下覆盖 Deno 进程内的继承值。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "deno.json 的 compilerOptions `jsx` 对 Deno 下 .tsx/.jsx 文件控制什么？",
    "options": [
      "Deno 是否根本运行 .tsx 文件",
      "JSX 如何变换（例如经典 React.createElement 与自动运行时），作为 Deno TS 流水线的一部分",
      "仅编辑器中的语法高亮颜色",
      "仅在浏览器中启用 JSX，Deno 中从不启用"
    ],
    "correctIndex": 1,
    "explanation": "jsx 编译器选项指导 Deno 内置转译器处理它运行与检查的含 JSX 模块。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "若 deno.json 把 compilerOptions.strict 设为 false，具体改变什么？",
    "options": [
      "只有源码中的 `strict` 关键字停止工作",
      "Deno run 在所有模式下完全停止类型检查",
      "strict 系列检查（如 strictNullChecks）被关闭，因此 null/undefined 可更自由地赋值",
      "作为副作用禁用 lint 推荐规则"
    ],
    "correctIndex": 2,
    "explanation": "strict 是检查器标志的集合；禁用它放宽 null 及相关检查，而不是移除检查。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Deno 如何找到 npm 包 package.json 的 `types` 条件导出的类型？",
    "options": [
      "忽略 types 条件，总是把 npm 包当作 any",
      "自动从注册表下载匹配的 @types",
      "只有给包追加 .d.ts 扩展名导入时才行",
      "通过正常包说明符解析，其中包的 exports/types 元数据指向 Deno 加载以作检查的声明"
    ],
    "correctIndex": 3,
    "explanation": "包元数据（exports/types）是 Deno 兼容层 npm 解析的一部分，不是单独安装步骤。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "转译后，TypeScript 枚举在 Deno 中有什么运行时值？",
    "options": [
      "输出 JavaScript 中映射名称与值的真实对象（包括数值枚举的反向映射）",
      "纯编译期标签，运行时被擦除为空",
      "没有运行时对象的字符串联合类型",
      "仅其成员名称的数组"
    ],
    "correctIndex": 0,
    "explanation": "枚举等不可擦除的 TS 特性会发出运行时代码，Deno 的转译器在运行时产生它。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Deno 把转译模块输出缓存到哪里（TypeScript 文件）？",
    "options": [
      "在每个 main.ts 旁自动创建的 dist/ 文件夹",
      "在其缓存目录（DENO_DIR 之下），按源码键控，而不是放在 .ts 文件旁",
      "只在内存中，从不在运行间持久化",
      "以 base64 JavaScript 块的形式存入 deno.lock"
    ],
    "correctIndex": 1,
    "explanation": "转译输出存于共享缓存，使项目文件夹不产生生成的 .js 兄弟文件。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Deno 优先的项目中已有的 tsconfig.json，Deno 如何对待？",
    "options": [
      "tsconfig.json 总是完全覆盖 deno.json",
      "Deno 拒绝在含 tsconfig.json 的文件夹中运行",
      "deno.json compilerOptions 是主要配置；已有 tsconfig 在兼容上下文中可能被容忍/使用，但不是 Deno 优先的事实来源",
      "tsconfig.json 被自动重写为 deno.json"
    ],
    "correctIndex": 2,
    "explanation": "deno.json compilerOptions 是 Deno 优先配置；tsconfig.json 不是主要来源。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "使用 --no-check 运行的实际权衡是什么？",
    "options": [
      "以检查换取更严格的运行时检查",
      "类型错误自动变成栈跟踪更完整的运行时异常",
      "程序只有在每个类型都是 any 时才运行",
      "你跳过运行前的类型错误以便更快启动，接受类型错误的代码未检查执行"
    ],
    "correctIndex": 3,
    "explanation": "--no-check 用 Deno 默认的快速失败类型安全换启动速度，适用于别处已检查类型的情况。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "const 断言（as const）给字面量对象什么类型？",
    "options": [
      "深层只读、字面量值的类型，而不是被放宽的可变属性类型",
      "带注释说明 const 性的同一可变类型",
      "对象键的字符串联合",
      "类型层面为 undefined，强制 any"
    ],
    "correctIndex": 0,
    "explanation": "const 断言产生只读字面量类型，而不是放宽的可变属性类型。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Deno 中仅类型导入与普通导入的实际区别是什么？",
    "options": [
      "仅类型导入更快，因为它们在运行时通过网络获取 .d.ts",
      "import type 在运行时被擦除（类型不加载模块），而普通导入加载模块",
      "Deno 中普通地导入类型是错误",
      "没有区别；两者都加载模块"
    ],
    "correctIndex": 1,
    "explanation": "仅类型导入在运行时消失，而值导入真正加载其模块。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "在 Deno 项目中设置 compilerOptions.allowJs 做什么？",
    "options": [
      "它允许没有权限地执行 JavaScript 文件",
      "它把所有 .js 文件永久转换为 .ts 源码",
      "它让检查器按项目设置把 JavaScript 文件纳入类型检查，而不是忽略其类型",
      "它禁用 JavaScript 文件的 lint 规则"
    ],
    "correctIndex": 2,
    "explanation": "allowJs 扩大检查器对项目图中 JS 源码的视野，而不是改变运行时权限。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "哪些包可以发布到 JSR？",
    "options": [
      "任何逐字节镜像的 npm 包，包括二进制",
      "只有先编译为单个 JavaScript 打包文件的包",
      "以源码与类型分发的开源 TypeScript/JavaScript 包，而不是纯二进制或私有包",
      "默认只对组织可见的私有公司包"
    ],
    "correctIndex": 2,
    "explanation": "JSR 模型是带一流类型的公开源码包，这决定了发布接受与提供什么内容。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "发布 @yourscope/pkg 到 JSR 之前必须先存在什么？",
    "options": [
      "项目中名为 yourscope 的本地文件夹",
      "同名已验证的 npm 组织",
      "deno.json 中名为 publish 的 deno task",
      "你拥有的 JSR scope yourscope（在 JSR 上创建/认领），包位于其下"
    ],
    "correctIndex": 3,
    "explanation": "作用域名称由注册表上拥有的 scope 命名空间化，因此 scope 必须先存在且归你所有。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "JSR 包可以发布为私有（仅你的团队可见）吗？",
    "options": [
      "不能，JSR 包是公开的，JSR 上没有私有包可见模式",
      "能，在 deno.json publish 配置中加 visibility: 'private'",
      "能，付费计划的 scope 会自动变为私有",
      "私有是默认，发布会让它们公开"
    ],
    "correctIndex": 0,
    "explanation": "JSR 是公开注册表，因此把在上面发布的任何东西都当作开源对待。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "除 name/version/exports 外，deno.json 对 JSR 包还支持哪些发布相关的元数据？",
    "options": [
      "npm 风格的私有 publishConfig 注册表 URL",
      "描述包开源条款的字段，例如 license（SPDX 标识符），供注册表页面使用",
      "映射 CLI 命令的 bin 字段，所有包都必须有",
      "只有 tasks；没有其他元数据字段"
    ],
    "correctIndex": 1,
    "explanation": "除身份与入口点外，license 元数据告知消费者包页面上的复用条款。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "包 README 在 `deno publish` / JSR 页面中起什么作用？",
    "options": [
      "它作为导入时消费者运行的可执行脚本上传",
      "除非 README 含任务列表否则发布失败",
      "根 README.md 成为 JSR 上展示给该包的着陆/文档文本",
      "它完全取代 exports 字段的文档"
    ],
    "correctIndex": 2,
    "explanation": "JSR 把仓库 README 渲染为包首页，与逐符号 JSDoc 文档分开。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "已发布 JSR 包对其依赖可使用哪些依赖说明符种类？",
    "options": [
      "任何 https: URL，JSR 发布时改写为注册表包",
      "只能用仓库内的相对文件路径",
      "只能用同一 scope 的其他包",
      "注册表说明符，如 jsr: 和 npm:，发布时验证，而不是松散的 https: URL"
    ],
    "correctIndex": 3,
    "explanation": "可发布的包必须通过注册表（jsr:/npm:）依赖，以便消费者解析可复现的图。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "已发布的 JSR 版本可否下架，并把其版本号复用给修正的发布？",
    "options": [
      "不能：JSR 上已发布版本不可变，因此修复需要新版本号",
      "能，撤下某版本即立即释放其号码供复用",
      "只能在发布后 24 小时内复用",
      "若包尚无下载则允许版本号复用"
    ],
    "correctIndex": 0,
    "explanation": "不可变版本保护消费者的锁文件，这就是修正以新发布交付的原因。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "为何 JSR 包文档强调导出符号上的 JSDoc 注释？",
    "options": [
      "因为 deno publish 除非 JSDoc 在导出上否则剥离它",
      "JSR 从这些注释渲染文档，因此示例与说明成为已发布的 API 文档",
      "JSDoc 在安装时由 JSR 服务器作测试执行",
      "只使用第一个导出符号的注释"
    ],
    "correctIndex": 1,
    "explanation": "渲染的文档来自导出上的 JSDoc，因此这些注释成为包的文档。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "JSR 包发布时的 'slow types' 问题是什么？",
    "options": [
      "文件大、下载慢的包",
      "冷缓存下解析慢的依赖",
      "推断类型复杂/庞大（不能显式标注）的导出——发布会警告/报错，因为消费者会得到质量差、检查慢的类型",
      "缺少 README 以致发现慢的包"
    ],
    "correctIndex": 2,
    "explanation": "慢类型是消费者难以命名或检查其推断类型的导出，因此发布对此设门。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "deno.json 的 exports 条目可以使用 types/default 等条件exports吗？",
    "options": [
      "不能，exports 值必须总是单个普通字符串路径",
      "条件exports只用于 npm 包，从不用于 JSR",
      "导出条件在发布时变成 deno task 名称",
      "可以，导出可映射条件（例如类型声明的 types 条目和默认运行时条目），发布时验证"
    ],
    "correctIndex": 3,
    "explanation": "条件导出对象让一个子路径把类型和运行时消费者分别指向各自文件。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "--inspect 后 Deno 为 DevTools 打印哪个回环端点？",
    "options": [
      "/tmp 下 Chrome 无法使用的 Unix 套接字路径",
      "仅存于 deno.json 的发行版特定端口",
      "没有端点；DevTools 必须扫描网络找 Deno 进程",
      "127.0.0.1 上的检查器 URL（默认端口 9229），带 DevTools 连接的 websocket 路径"
    ],
    "correctIndex": 3,
    "explanation": "Chrome DevTools 通过该回环 websocket 端点附加，这就是启动横幅打印它的原因。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "与 --inspect 相比，--inspect-wait 标志改变了什么？",
    "options": [
      "Deno 等待调试器附加后再执行用户代码，而不是运行后迟迟附加",
      "它只有在文件里设置了断点时才等待",
      "它禁用检查器直到第一个请求到来",
      "它是覆盖率标志，延迟到测试结束才报告"
    ],
    "correctIndex": 0,
    "explanation": "inspect-wait 在启动时保持执行直到 DevTools 连接，避免错过早期断点。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "调试 Deno 时可在 Chrome DevTools 中使用条件断点/日志点吗？",
    "options": [
      "不能，Deno 检查器只支持无条件断点",
      "能，DevTools 断点条件与日志点对 Deno 检查器会话的作用如同任何 V8 目标",
      "只能在 VS Code 中，不能在 Chrome DevTools 中",
      "条件断点需要启用 --inspect-brk"
    ],
    "correctIndex": 1,
    "explanation": "附加后会话是标准 V8 检查器目标，因此 DevTools 的断点功能适用。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "默认检查器端口 9229 已被占用时应改变什么？",
    "options": [
      "杀掉机器上每个 Node 进程，因为 Deno 独占 9229",
      "为所有项目在 deno.json tasks 中永久设置该端口",
      "为这个 Deno 进程用 --inspect=127.0.0.1:<port> 选择另一个回环端口",
      "Deno 自动回退到端口 80 作检查器"
    ],
    "correctIndex": 2,
    "explanation": "检查器地址是逐次运行的标志，因此选一个空闲回环端口即可解决冲突。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "console.trace() 在 Deno 中打印什么？",
    "options": [
      "它暂停执行直到调试器附加",
      "它为当前函数写出覆盖率报告",
      "它只打印当前函数名，从不打印调用者帧",
      "把调用点的栈跟踪打印到 stdout，不抛错也不暂停执行"
    ],
    "correctIndex": 3,
    "explanation": "console.trace 是轻量方式，在 stdout 日志流动时捕获代码运行位置。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "--inspect 打印的 DevTools websocket 端点采用何种形式？",
    "options": [
      "ws://127.0.0.1:<port>/<session-id>，指向该进程的检查器目标",
      "由 Deno 远程托管的 https://deno.com/inspect/<random>",
      "Chrome 从中读取断点的 FIFO 文件路径",
      "仅数字端口，无协议或会话路径"
    ],
    "correctIndex": 0,
    "explanation": "DevTools 通过 ws:// 回环 URL 连接，其会话 id 标识该进程的目标。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "哪个覆盖率输出选项面向期待 Cobertura 风格报告的 CI 服务？",
    "options": [
      "--inspect 带 cobertura 目标",
      "deno coverage --cobertura（产生那些服务摄取的 cobertura XML）",
      "deno bench --cobertura",
      "覆盖率只输出 lcov；Cobertura 总需要第三方工具"
    ],
    "correctIndex": 1,
    "explanation": "--cobertura 发出 CI 覆盖率服务期望的 XML 格式，与文本和 lcov 选项并列。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "deno info 的缓存位置信息如何帮助诊断陈旧依赖行为？",
    "options": [
      "版本不同时自动删除陈旧缓存条目",
      "它在无网络时证明锁文件哈希匹配远程内容",
      "它揭示生效的 DENO_DIR 缓存路径，因而可验证一次运行复用哪些缓存模块，或清除正确缓存",
      "它只列全局安装，从不列模块缓存位置"
    ],
    "correctIndex": 2,
    "explanation": "知道生效的缓存目录可把“缓存/路径配置错误”与“说明符错误”在调试解析时区分开。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "顶层 await 模块中的检查器断点行为如何？",
    "options": [
      "使用顶层 await 的模块无法设置断点",
      "检查器跳过顶层代码，只在函数内暂停",
      "顶层 await 模块只能用 console.log 调试",
      "执行在断点处暂停，包括求值顶层 await 代码时，可在 DevTools 会话中检查"
    ],
    "correctIndex": 3,
    "explanation": "检查器暂停也适用于求值顶层 await 模块代码时，而不只是函数内。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "--inspect 与 --inspect-brk 的区别在哪里？",
    "options": [
      "--inspect 只有在打开 DevTools/命中断点时才暂停，而 --inspect-brk 在用户代码运行前于启动时暂停",
      "--inspect-brk 附加到 worker，而 --inspect 不能",
      "--inspect 需要 --allow-all；--inspect-brk 不需要",
      "它们是仅为兼容而保留的相同标志"
    ],
    "correctIndex": 0,
    "explanation": "--inspect-brk 额外在用户代码第一行之前暂停，与 DevTools 中后续断点分开。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "共享浏览器/Deno 代码应如何安全地引用 Deno 全局？",
    "options": [
      "守护它（例如 typeof Deno !== 'undefined'），因为浏览器没有 Deno 全局",
      "假定 Deno 总是存在，因为所有 JS 运行时都定义它",
      "像普通模块那样从 'deno' 导入它，浏览器中也一样",
      "在共享代码中无条件定义 globalThis.Deno = {}"
    ],
    "correctIndex": 0,
    "explanation": "同构代码必须特性检测 Deno，因为只有 Deno 运行时提供该全局。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Deno 模块在顶层支持哪种现代模块特性？",
    "options": [
      "顶层 return 语句提前退出模块",
      "模块中的顶层 await，例如在后续语句运行前 await 一次读取或 fetch",
      "不涉及 promise 地同步导入远程模块",
      "类字段仅在遗留（经典脚本）模块中"
    ],
    "correctIndex": 1,
    "explanation": "Deno 模块以支持顶层 await 求值，因此模块图加载按序 await 这些表达式。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "在 CLI 顶层抛未捕获错误与调用 Deno.exit(1) 的实际区别是什么？",
    "options": [
      "抛错以 0 退出，因为错误由运行时 shell 捕获",
      "Deno.exit(1) 打印与未捕获抛错相同的栈跟踪",
      "抛错打印栈跟踪并经运行时以非零退出，而 exit(1) 在该点立即、静默终止",
      "只有 Deno.exit 能产生非零退出码"
    ],
    "correctIndex": 2,
    "explanation": "两者都让进程失败，但未捕获抛错携带诊断信息，而 exit 是突兀的刻意停止。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "顶层代码结束后，哪种待定操作让 Deno 进程保持存活？",
    "options": [
      "顶层代码创建的已声明变量尚在",
      "入口文件中被注释掉的代码路径",
      "模块图中仅存在导入的模块",
      "待定工作，例如活定时器、监听服务器，或已注册到事件循环的进行中操作"
    ],
    "correctIndex": 3,
    "explanation": "自然退出等待事件循环排空；已注册的待定操作正是让它非空的东西。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Deno 2 中裸 --unstable 标志启用什么？",
    "options": [
      "一次性启用所有不稳定特性，而不是逐个挑选 --unstable-<feature> 标志",
      "只启用程序触及的下一个不稳定 API",
      "只为一次导入启用不稳定特性，然后过期",
      "一种警告模式，启动完成前禁用稳定 API"
    ],
    "correctIndex": 0,
    "explanation": "裸 --unstable 是整体性选择加入，而逐特性标志启用单个受门控 API。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Deno.version / 构建信息有何用？",
    "options": [
      "只用于启动时打印横幅",
      "报告确切的运行时/TS/V8 版本，例如用于诊断、特性检查和错误报告",
      "存储项目的语义版本",
      "枚举已安装的 npm 包"
    ],
    "correctIndex": 1,
    "explanation": "版本明细标识用于诊断与特性检测的确切运行时/编译器/引擎三件套。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Deno.Command.spawn() 返回了什么而 output() 不强调它？",
    "options": [
      "只有退出码，之后无法交互",
      "在真实进程启动前解析的 promise",
      "带 pid 与 status/output 方法的运行中子进程句柄，可流式处理或杀死子进程",
      "调用者必须手动执行的 shell 字符串"
    ],
    "correctIndex": 2,
    "explanation": "spawn() 暴露活子进程（stdin/stdout/stderr、kill、status）；output() 是全缓冲的便利方式。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Deno.ppid() 返回什么，在哪种权限下？",
    "options": [
      "最后一个生成子进程的 pid",
      "Deno 选的随机会话标识符",
      "所有情况下都只能在 --allow-all 下使用",
      "父进程 id，作为 sys 信息在 sys 权限下访问"
    ],
    "correctIndex": 3,
    "explanation": "ppid 补充 pid 以作进程树诊断，并与其他 sys 查询一同受门控。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Deno.serve 默认与手动调用 Deno.listen 再加 serveHttp 风格循环的主要区别是什么？",
    "options": [
      "Deno.serve 给带合理默认的 fetch 处理器服务器；手动 listen 循环自行负责连接处理与 HTTP 解析",
      "手动循环总是更快，没有权衡",
      "Deno.serve 不能处理 HTTP/2 而手动循环能",
      "Deno.listen 在 Deno 2 中已弃用并移除"
    ],
    "correctIndex": 0,
    "explanation": "Deno.serve 提供现成 fetch 处理器服务器，而手动监听自行负责 HTTP 解析与连接。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "现代 Deno 模块中 import.meta.dirname 与 import.meta.filename 提供什么？",
    "options": [
      "整个进程的工作目录和入口脚本名称",
      "由其 URL 派生的当前模块目录和文件路径，作为解析 import.meta.url 的便捷方式",
      "仅在 CommonJS 文件中可用，ESM 中从不可用",
      "改写远程 URL 为依赖的本地缓存路径"
    ],
    "correctIndex": 1,
    "explanation": "这些便捷属性让模块需要自身位置作路径时免去手动 new URL(...) 解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "`deno eval` 能像 `deno run` 一样接受权限标志吗？",
    "options": [
      "不能：无论标志如何，eval 总以 --allow-all 运行",
      "能：放在表达式之前的 --allow-net 等标志适用于被求值代码的权限",
      "表达式之后的权限标志反而改变打印结果的类型",
      "Eval 忽略权限，因为它从不执行 I/O"
    ],
    "correctIndex": 1,
    "explanation": "eval 共享 run 的权限模型，因此你传入的标志决定片段能做什么。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "除 deno check 外，--check/--no-check 风格标志还适用于哪里？",
    "options": [
      "只有 deno check 接受它们；其他子命令对 --no-check 报错",
      "它们只影响 deno lint 输出的详细程度",
      "它们也适用于构建模块图等命令，如 deno run、deno test 与 deno cache",
      "run 上的 --no-check 非法，总是以错误退出"
    ],
    "correctIndex": 2,
    "explanation": "构建图的各子命令共享检查开关，让每个命令可跳过或强制运行前类型检查。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "冻结锁文件模式（如支持处的 --frozen）在 CI 运行中保证什么？",
    "options": [
      "因忽略版本而下载更快",
      "运行前删除锁文件以强制重新解析",
      "所有版本自动升级到最新主版本",
      "解析必须恰好对已有 deno.lock 成功；若锁需变更则运行失败，而不是更新它"
    ],
    "correctIndex": 3,
    "explanation": "冻结模式把锁漂移变成响亮的 CI 失败，而不是被静默改写的锁文件。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "`deno eval` 能求值使用顶层 await 的表达式吗？",
    "options": [
      "能，await 表达式可直接求值，例如 await 一个已解析的 promise",
      "eval 中 await 是语法错误，因为它不是模块",
      "eval 中的顶层 await 需要先把代码包进异步函数",
      "被 await 的 eval 结果从不由 CLI 打印"
    ],
    "correctIndex": 0,
    "explanation": "eval 求值模块风格代码，因此顶层 await 可用且其值被打印。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "`deno compile --target` 选择什么？",
    "options": [
      "仅编译时使用的 CPU 速度",
      "独立二进制构建的目标平台三元组（OS/arch），支持交叉编译目标",
      "输出哪个 JavaScript 目标版本（ES2020 等）",
      "dist 内编译输出的文件夹名"
    ],
    "correctIndex": 1,
    "explanation": "--target 选择可执行文件的平台三元组，与被编译脚本无关。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "`deno completions` 支持为哪些 shell 生成脚本？",
    "options": [
      "仅 Windows PowerShell，不支持 POSIX shell",
      "任意输入的 shell 名称都接受并生成",
      "通过子命令的 shell 参数支持 bash、zsh、fish 等常见 shell",
      "补全只在 VS Code 终端内有效"
    ],
    "correctIndex": 2,
    "explanation": "completions 子命令取 shell 名称并打印该 shell 的补全脚本以供安装。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "`deno install --global -n <name> <script>` 做什么？",
    "options": [
      "把依赖加入 deno.json imports",
      "通过包管理器全局安装 Deno 本身",
      "在 deno.json 中创建全局任务",
      "把脚本安装为 PATH 中可用的命名可执行文件，可按该名称运行"
    ],
    "correctIndex": 3,
    "explanation": "install --global 把脚本注册为可从 PATH 按该名称调用的命名可执行文件。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "`deno info <file-or-url>` 的输出限定到什么？",
    "options": [
      "该特定入口的模块图与明细，而不是当前整个项目",
      "仅全局 CLI 配置，完全忽略参数",
      "只限该入口依赖的锁文件哈希",
      "报错称 info 从不接受参数"
    ],
    "correctIndex": 0,
    "explanation": "传入入口把 info 限定到该图，这在诊断单个模块的解析时很有用。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "哪个命令在不执行程序的情况下验证类型与模块图？",
    "options": [
      "deno cache --run",
      "deno check，它对入口文件及其图做类型检查，有错误时以非零退出",
      "deno lint --types",
      "deno info 总是做完整类型检查"
    ],
    "correctIndex": 1,
    "explanation": "deno check 在不执行任何程序代码的情况下验证类型与图的解析。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "`deno upgrade` 做什么？",
    "options": [
      "把 deno.lock 中每个依赖升级到最新",
      "把 deno.json 项目迁移到 package.json",
      "把已安装的 Deno 二进制就地更新到所请求的（或最新稳定）版本",
      "按锁文件重装 node_modules"
    ],
    "correctIndex": 2,
    "explanation": "deno upgrade 把已安装二进制就地替换为所选较新版本。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "当裸说明符同时存在于导入映射和 package.json 依赖中时，Deno 中哪个解析胜出？",
    "options": [
      "package.json 总是胜出，因为 npm 兼容性高于 deno.json",
      "Deno 因歧义报错，直到移除其中一条目",
      "导入映射的映射在解析时对该裸说明符优先",
      "两者都下载并合并为一个混合模块"
    ],
    "correctIndex": 2,
    "explanation": "导入映射是 Deno 优先的说明符重写，因此它遮蔽同名裸名称的 package.json 条目。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "普通 `deno add npm:express@4` 默认向 Deno 项目写入什么？",
    "options": [
      "npm 自行复制进来的 node_modules/express 文件夹",
      "固定 Node 20 的 package.json engines 字段",
      "仅一个按需导入 express 的 deno task",
      "导入映射条目，把裸名称映射到 npm: 说明符（或代码说明符），解析记录在锁中"
    ],
    "correctIndex": 3,
    "explanation": "deno add 把说明符意图记录在 Deno 配置（imports）中，而不是 npm 的安装产物。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "把 deno.json imports 改为已有 deno.lock 固定不满足的新大版本时发生什么？",
    "options": [
      "下次解析把锁更新到新范围内，而不是静默使用旧固定",
      "Deno 永远保持锁定的旧大版本，因为锁总是胜出",
      "所有情况下运行都失败，直到手动删除 deno.lock",
      "deno.json 被自动改写回旧大版本"
    ],
    "correctIndex": 0,
    "explanation": "锁固定约束已声明范围内的解析；改变范围合法地重新解析固定。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "把 `deno vendor` 输出目录提交到 git 有什么实际好处？",
    "options": [
      "被 vendor 的代码经过压缩，在浏览器中执行更快",
      "受限或离线环境中的构建/运行可使用已提交的依赖源码，无需获取或填充缓存",
      "它取代 deno.lock，后者可安全删除",
      "JSR 包的消费者从你的 vendor 文件夹下载依赖"
    ],
    "correctIndex": 1,
    "explanation": "vendoring 让依赖源码成为仓库一部分，以仓库体积换可复现的离线运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "删除项目文件夹后，共享 DENO_DIR 缓存中的已缓存依赖还存活吗？",
    "options": [
      "不存活，缓存存在每个项目文件夹内，随它一起删除",
      "只有锁文件条目存活，模块内容从不存活",
      "存活，每用户缓存独立于任一项目文件夹，直到被逐出或清除",
      "缓存只在当前目录有 deno.lock 时存活"
    ],
    "correctIndex": 2,
    "explanation": "默认缓存是跨项目共享的每用户存储，因此删除克隆不会清除下载。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "`deno cache --reload`（或某说明符的 --reload）发生什么？",
    "options": [
      "项目从 deno init 模板重新初始化",
      "所有任务重新运行一次",
      "node_modules 被删除并重建为空",
      "指定/全部远程模块被重新获取，绕过/刷新缓存副本（必要时更新锁完整性）"
    ],
    "correctIndex": 3,
    "explanation": "重载绕过指定说明符的缓存副本并重新获取其当前内容。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "依赖从 deno.json imports 移除后，其锁文件条目通常会怎样？",
    "options": [
      "它们成为孤儿，下一次解析更新锁文件时被修剪",
      "它们永久保留，并在每次运行继续下载",
      "整个锁文件因此被删除",
      "移除 imports 自动改写锁文件版本字段"
    ],
    "correctIndex": 0,
    "explanation": "锁维护会修剪没有任何说明符到达的条目，使 deno.lock 与已声明图保持同步。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "`deno remove <package>` 对 Deno 项目配置做什么？",
    "options": [
      "从 DENO_DIR 全局删除该缓存包",
      "从导入映射/依赖移除该包条目（并刷新解析），使代码导入在修复前失败",
      "卸载全局 deno install 二进制",
      "改写其余包在 deno.lock 中的哈希"
    ],
    "correctIndex": 1,
    "explanation": "remove 删除该包的配置条目，因此其导入在代码更新前失败。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "deno.lock 的完整性条目对 JSR 与 npm 压缩包存储什么？",
    "options": [
      "仅包 README 的哈希，供文档检查",
      "注册表认证的密码或令牌",
      "已获取包内容的校验和，用于验证下载与锁定一致",
      "每个依赖文件的编译时间戳"
    ],
    "correctIndex": 2,
    "explanation": "内容校验和让 Deno 能对照锁定记录检测被更改或篡改的注册表载荷。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "@^1、@~1.2 与 @1 等 semver 范围样式允许什么有何不同？",
    "options": [
      "三者都是同一确切版本，不允许任何更新",
      "@~ 允许新大版本而 @^ 禁止小版本更新",
      "范围只影响 npm 包，从不影响 jsr: 说明符",
      "@^1 允许主版本 1 内的兼容小版本/补丁更新，@~1.2 固定在 1.2 一带，@1 则像仅主版本固定一样跟踪最新 1.x"
    ],
    "correctIndex": 3,
    "explanation": "脱字符、波浪符与仅主版本范围表达 Deno 解析说明符时遵循的不同更新策略。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Deno 工作区根目录需要 package.json 吗？",
    "options": [
      "需要，成员只通过 package.json workspaces 发现",
      "只有成员自身使用 npm 依赖时才需要",
      "根 package.json 取代 deno.json 中的 workspace 字段",
      "不需要：工作区可以只有 Deno，由根 deno.json 的 workspace 声明协调"
    ],
    "correctIndex": 3,
    "explanation": "Deno 工作区在 deno.json 中声明，因此混合或纯 Deno 成员集共享同一机制。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Deno 如何决定 workspace.members 通配符实际包含哪些文件夹？",
    "options": [
      "匹配模式且是工作区成员（携带成员配置）的文件夹，而不是任意匹配路径",
      "通配符触及的每个文件路径，包括零散源文件",
      "仅已含 node_modules 的文件夹",
      "每个通配符模式字母序第一个文件夹"
    ],
    "correctIndex": 0,
    "explanation": "成员匹配作用于有自身配置的包文件夹，这正是使文件夹成为成员的东西。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "成员原有的私有 deno.lock 在加入带根锁文件的工作区后会怎样？",
    "options": [
      "两份锁文件都被查阅且必须逐条一致",
      "工作区解析使用单个根锁文件；成员旧的私有锁不再生效",
      "成员保留其锁，根锁对它被忽略",
      "Deno 把两份锁文件合并进成员文件夹"
    ],
    "correctIndex": 1,
    "explanation": "单个共享根锁是工作区不变式，取代搬迁前的逐成员锁。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "工作区成员能否用相对路径而非包名导入兄弟成员？",
    "options": [
      "不能，工作区中禁止跨成员相对导入",
      "成员间的相对导入自动把兄弟源码发布进该包",
      "本地按路径可以，但发布该成员时兄弟引用必须是正式的包说明符",
      "路径导入在运行时和发布时都忽略兄弟的 exports 字段"
    ],
    "correctIndex": 2,
    "explanation": "仓库内跨成员相对导入可用，而已发布的包必须通过注册表解析引用兄弟成员。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "成员未定义自身配置时，从工作区根继承哪些配置？",
    "options": [
      "什么都不继承；成员必须复制每个设置",
      "只继承根的 tasks，从不继承 imports 或工具选项",
      "继承反而从成员向上流到根",
      "共享的根设置（如 imports、lint/fmt/编译器选项）在成员未覆盖时适用"
    ],
    "correctIndex": 3,
    "explanation": "根到成员的继承提供默认，成员配置可为其自身子树覆盖。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "何时 Deno 工作区比单个包划算？",
    "options": [
      "多个包共享工具链、锁文件，以及跨兄弟包协调的发布/版本时",
      "只要项目不止一个源文件",
      "仅部署到 Deno Deploy 的项目",
      "仅当集合中没有任何包会发布时"
    ],
    "correctIndex": 0,
    "explanation": "共享解析与配置就是回报；单个包得不到这种协调价值。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "工作区根 deno.json 本身必须是有 name 与 exports 可发布的包吗？",
    "options": [
      "是，每个根必须以包形式发布，否则工作区无效",
      "不是：根可以纯粹为声明成员和共享配置而存在，本身不是可发布的包",
      "只有单成员的根才需要 name/version",
      "根需要 exports 但从不需要 name"
    ],
    "correctIndex": 1,
    "explanation": "虚拟根协调成员而不自身充当包，不同于描述可发布单元的成员配置。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "命令在深层嵌套的成员文件内运行时，Deno 如何找到工作区根？",
    "options": [
      "它只查当前工作目录，在子文件夹中失败",
      "它在 DENO_DIR 中搜索最近的工作区",
      "它从文件/命令位置向上走到声明工作区成员的配置",
      "工作区发现要求 deno init 注册绝对路径"
    ],
    "correctIndex": 2,
    "explanation": "向上发现配置正是让从成员文件夹运行的命令仍能解析共享工作区的原因。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "列显式成员路径而非通配符的 workspace 字段起什么作用？",
    "options": [
      "显式列表仅为文档；真正匹配靠通配符",
      "它为所列成员禁用锁文件共享",
      "列表中的路径是发布目标，不是成员",
      "它精确枚举预期的成员，而不是模式匹配文件夹，避免意外纳入"
    ],
    "correctIndex": 3,
    "explanation": "显式成员路径精确枚举预期的包，而不是模式匹配文件夹。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "当其他成员按包名导入时，工作区成员自身 exports 字段控制什么？",
    "options": [
      "哪些入口点/子路径对导入者（包括兄弟）开放，而不是任意文件访问",
      "成员是否出现在 deno task 列表中",
      "仅 npm 发布，本地导入绕过它",
      "成员的版本号"
    ],
    "correctIndex": 0,
    "explanation": "成员的 exports 声明导入者（包括兄弟）可加载哪些入口点与子路径。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```ts\nawait Deno.readTextFile('./config.json');\nconsole.log('read');\n```\n以 `deno run --allow-write=./config.json main.ts` 运行，会发生什么？",
    "options": [
      "它打印 'read'，因为写入访问蕴含对同一路径的读取访问",
      "它打印 'read'，因为该文件已用作入口点",
      "它抛 PermissionDenied：写入授权不包括读取，读取是单独的权限",
      "它提示把写入授权升级为读取授权"
    ],
    "correctIndex": 2,
    "explanation": "该授权只命名了写入路径；读取是单独权限，因此读取在任何文件访问前被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.args);\n```\n以 `deno run main.ts --allow-read` 运行，打印什么？",
    "options": [
      "`[]`，因为 Deno 无论它在哪里出现都把它当作标志消费",
      "报错称标志必须位于脚本名之前",
      "`[ 'main.ts' ]`",
      "`[ '--allow-read' ]`——脚本名之后它只是普通程序参数，不是标志"
    ],
    "correctIndex": 3,
    "explanation": "位置决定含义：main.ts 之后该标记只是 Deno.args[0]，绝不是追溯的权限标志。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```ts\nconst cmd = new Deno.Command('curl', { args: ['-s', 'https://example.com'] });\nawait cmd.output();\n```\n仅带 `--allow-run=echo` 运行，结果如何？",
    "options": [
      "生成 curl 时抛 PermissionDenied，因为授权命名的是 echo 而非 curl",
      "它运行 curl，因为只要有 --allow-run 的任何形式就允许任何子进程",
      "它运行 curl 但之后阻断其网络访问",
      "它回退改为运行 echo"
    ],
    "correctIndex": 0,
    "explanation": "生成权限按实际可执行文件名匹配，而 curl 不是已授予的 echo 命令。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```ts\ntry {\n  const lib = Deno.dlopen('./native.so', {});\n  console.log('loaded');\n} catch (e) { console.log(e.name); }\n```\n不带 --allow-ffi 运行（native.so 存在），打印什么？",
    "options": [
      "'loaded'，因为 dlopen 只需要 --allow-read",
      "PermissionDenied——动态加载原生代码受 --allow-ffi 门控",
      "仅关于空符号表的 TypeError",
      "'loaded'，在 Deno 于终端提示后"
    ],
    "correctIndex": 1,
    "explanation": "dlopen 加载原生代码，这正是 --allow-ffi 控制的；缺少标志会按名失败它。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```ts\nconst state = await Deno.permissions.query({ name: 'env' });\nconsole.log(state.state);\n```\n交互运行、无 env 标志且无先前请求时，报告何种状态？",
    "options": [
      "'granted'，因为 env 读取总是允许",
      "'denied'，因为未标记的权限被永久拒绝",
      "'prompt'，表示既未授予也未拒绝，会在运行时询问",
      "'granted'，除非传入 --deny-env"
    ],
    "correctIndex": 2,
    "explanation": "既无授予也无拒绝记录时，query 报告未决定的 'prompt' 状态，而不是编造决定。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.hostname());\n```\n带 `--allow-sys=hostname` 运行，会发生什么？",
    "options": [
      "PermissionDenied，因为 --allow-sys 必须裸用才能工作",
      "它打印 uid 而不是主机名",
      "它打印空字符串，因为限定隐藏了值",
      "它打印机器主机名，因为 sys 访问恰好被限定到该查询"
    ],
    "correctIndex": 3,
    "explanation": "sys 权限可收窄到 hostname 查询，而这次调用恰好需要那种限定类型。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('http://api.example.com/data');\nconsole.log(res.status);\n```\n带 `--allow-net=api.example.com:443` 运行，会发生什么？",
    "options": [
      "PermissionDenied：授权覆盖端口 443（https 默认），但本次请求目标是端口 80",
      "状态 200，因为主机授权覆盖每个端口",
      "状态 200，因为端口只对监听服务器重要",
      "自动重定向到端口 443"
    ],
    "correctIndex": 0,
    "explanation": "主机加端口的限定把授权固定到端口 443 流量，因此默认 HTTP 端口 80 在其之外。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```ts\nawait Deno.permissions.request({ name: 'read', path: './a.txt' });\nawait Deno.permissions.revoke({ name: 'read', path: './a.txt' });\nconsole.log((await Deno.permissions.query({ name: 'read', path: './a.txt' })).state);\n```\n用户确认请求的终端中，最后打印什么？",
    "options": [
      "'granted'——revoke 只影响下一个进程",
      "'denied'——revoke() 在运行时撤回已授予的权限",
      "'prompt'——revoke 忘掉授予，因而可再次询问",
      "它抛错，因为已授予权限无法撤销"
    ],
    "correctIndex": 1,
    "explanation": "revoke() 移除进程其余部分内的已授予权限，此后查询报告 denied。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```ts\nconst r = await fetch('https://sub.example.com/x');\nconsole.log(r.status);\n```\n在健康网络上带 `--allow-net=*.example.com` 运行，该子域名会怎样？",
    "options": [
      "PermissionDenied，因为主机限定不支持通配符",
      "PermissionDenied，因为子域名需要单独的精确授权（apex 专用）",
      "请求被允许（视服务器是否回复），因为通配符主机模式匹配 sub.example.com",
      "它先被重定向到 example.com"
    ],
    "correctIndex": 2,
    "explanation": "通配符主机模式匹配子域名，因此网络允许时 sub.example.com 属于 *.example.com。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```ts\nawait Deno.writeTextFile('./only-write.txt', 'data');\ntry { console.log(await Deno.readTextFile('./only-write.txt')); } catch (e) { console.log(e.name); }\n```\n仅带 `--allow-write=./only-write.txt` 运行，打印什么？",
    "options": [
      "'data'——成功的写入蕴含对该路径的读取",
      "写入本身抛 PermissionDenied，在内容落盘前",
      "空字符串，因为读取被静默过滤",
      "PermissionDenied——写入成功了，但读回文件需要 --allow-read"
    ],
    "correctIndex": 3,
    "explanation": "完成的写入不会扩大为对同一路径的读取访问；每个能力各自检查。",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```ts\nimport { greet } from './greet';\n```\n磁盘上只有 greet.ts，且无导入映射重映射。会发生什么？",
    "options": [
      "它自动尝试已知扩展名从而加载 greet.ts",
      "若有 greet.js 则加载它，否则加载 greet.ts",
      "它在 node_modules 中搜索名为 'greet' 的包",
      "模块解析失败，因为 Deno 基于 URL 的解析中 './greet' 并不命名文件 greet.ts"
    ],
    "correctIndex": 3,
    "explanation": "'./greet' 命名不存在的 URL，因为 greet.ts 才是真实文件且无映射桥接两者。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```ts\nconst mod = await import('./lazy.ts');\nconsole.log('loaded', typeof mod);\n```\nmain.ts 不导入任何其他内容。lazy.ts 何时被获取与求值？",
    "options": [
      "在 await 表达式处，先前代码已运行之后——动态导入推迟加载直到执行时",
      "在初始模块图构建期间，任何顶层代码运行之前",
      "仅当 `mod` 首次在属性访问中使用时",
      "从不，除非 lazy.ts 同时也是入口点"
    ],
    "correctIndex": 0,
    "explanation": "动态导入在该表达式执行时加载，这正是懒加载之所以懒的原因。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```ts\nimport * as m from './m.ts';\nconsole.log('y' in m);\n```\n其中 m.ts 为 `export const x = 1; const y = 2;`。打印什么？",
    "options": [
      "true——所有顶层声明都出现在命名空间上",
      "false——y 从未被导出，因此不是模块命名空间的属性",
      "true，但其值为 undefined",
      "导入时抛 SyntaxError"
    ],
    "correctIndex": 1,
    "explanation": "模块命名空间只暴露已导出绑定，因此 y 之类的私有声明不存在于 m 中。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```ts\nimport data from './cfg.json' with { type: 'json' };\nconsole.log(data.port);\n```\n其中 cfg.json 为 `{\"port\": 9000}` 且运行带 --allow-read。打印什么？",
    "options": [
      "'9000' 作为含引号的字符串",
      "undefined，因为 JSON 导入在运行时不可读",
      "9000",
      "报错要求 --allow-json 标志"
    ],
    "correctIndex": 2,
    "explanation": "JSON 类型属性启用 JSON 模块加载，data.port 读取解析出的数字 9000。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```ts\nconsole.log(import.meta.resolve('./sibling.ts'));\n```\n位于 /app/src/main.ts 内。打印何种值？",
    "options": [
      "sibling.ts 的文本内容",
      "模块被导入前为 undefined",
      "相对的 './sibling.ts' 原样",
      "绝对的已解析说明符（/app/src/sibling.ts 的 file: URL）——字符串，而不是模块内容"
    ],
    "correctIndex": 3,
    "explanation": "import.meta.resolve 返回绝对的已解析说明符字符串，不获取也不求值模块。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```ts\nimport './side-effect.ts';\nimport { value } from './side-effect.ts';\nconsole.log(value);\n```\nside-effect.ts 在顶层记录 'evaluated' 并导出 value = 7。'evaluated' 打印几次？",
    "options": [
      "一次——两条语句解析为同一模块实例",
      "两次，每条导入语句一次",
      "零次，因为裸副作用导入被提升移除",
      "每个导入文件一次"
    ],
    "correctIndex": 0,
    "explanation": "两条语句解析为同一 URL 因此同一实例，其顶层日志恰好运行一次。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```ts\nconst name = './' + 'dyn' + '.ts';\nconst m = await import(name);\nconsole.log(typeof m);\n```\ndyn.ts 存在。会发生什么？",
    "options": [
      "它抛错，因为动态导入需要字符串字面量",
      "它在运行时解析计算出的说明符并像任何动态导入一样加载 dyn.ts",
      "只有 dyn.ts 已在别处被静态导入时才加载 './dyn.ts'",
      "它把表达式当作裸说明符"
    ],
    "correctIndex": 1,
    "explanation": "说明符在运行时计算，然后像其他一样解析，在该 await 时加载 dyn.ts。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```ts\nimport { inc, get } from './counter.ts';\ninc();\nimport { get as get2 } from './counter.ts';\nconsole.log(get() === get2());\n```\n打印什么？",
    "options": [
      "false——每条导入语句得到状态的自身副本",
      "它抛重复导出错误",
      "true——两次导入共享同一计数器模块状态",
      "false——第二次导入被完全忽略"
    ],
    "correctIndex": 2,
    "explanation": "同一 URL 的重复导入共享同一模块实例，因此 get() 与 get2() 读取同一计数器闭包。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```ts\nconst url = new URL('../shared/util.ts', import.meta.url);\nconsole.log(url.protocol);\n```\n打印什么？",
    "options": [
      "'./'——相对前缀被保留",
      "'deno:'——本地模块得到 deno: 方案",
      "空字符串，因为 URL 需要 http 基准",
      "'file:'——对 import.meta.url 的相对解析产生绝对文件 URL"
    ],
    "correctIndex": 3,
    "explanation": "对 import.meta.url 的 URL 解析产生 file: 协议，因为本地模块 URL 是文件 URL。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```ts\n// a.ts\nimport './b.ts';\nconsole.log('a');\n// b.ts\nimport './a.ts';\nconsole.log('b');\n```\n入口先导入 a.ts。控制台顺序是什么？",
    "options": [
      "'b' 后 'a'——b 在其（已在加载的）对 a 的依赖被跳过后求值，然后 a 完成",
      "'a' 后 'b'",
      "在任一行打印前抛循环依赖错误",
      "'a'、'b'、'a'、'b' 重复"
    ],
    "correctIndex": 0,
    "explanation": "深度优先求值先运行已链接的依赖；a 仍在加载时 b 已完成，然后 a 记录。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```json\n{ \"imports\": { \"@std/assert\": \"jsr:@std/assert@1\", \"react\": \"npm:react@18\" } }\n```\n这个 deno.json 片段设置了什么？",
    "options": [
      "Deno 对这些裸名称使用的说明符到目标的映射，尚未安装任何东西",
      "为 assert 与 react 的已安装 node_modules 树",
      "名为 '@std/assert' 与 'react' 的两个任务",
      "立即写入 deno.lock 的版本固定"
    ],
    "correctIndex": 0,
    "explanation": "该片段只声明裸名称如何映射；代码真正导入时才获取包。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```json\n{ \"compilerOptions\": { \"strict\": true, \"strictt\": true } }\n```\n`deno check` 时发生什么？",
    "options": [
      "它被静默忽略，strict 检查继续",
      "Deno 对未知键 'strictt' 警告/报错，而不是静默启用拼错的选项",
      "因一个键未知而禁用类型检查",
      "deno.json 在磁盘上被自动纠正"
    ],
    "correctIndex": 1,
    "explanation": "未知 compilerOption 键被明确暴露，正是为避免拼写错误静默禁用预期的 strict。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```json\n{ \"unstable\": [\"kv\"] }\n```\n且代码调用 `await Deno.openKv()`，是在普通 `deno run main.ts` 下运行。会发生什么？",
    "options": [
      "它抛错，因为不稳定特性总是需要 CLI 标志",
      "它抛类型错误，因为 kv 需要 @types/kv",
      "它可用：配置为本次运行启用了 kv 不稳定特性",
      "它运行，但 Deno.openKv 返回 undefined"
    ],
    "correctIndex": 2,
    "explanation": "在配置中 unstable 下列出 kv 与其 CLI 标志效果相同：该特性为本次运行启用。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```json\n{ \"lock\": false }\n```\n位于工作区根，然后成员运行 `deno cache`。deno.lock 会怎样？",
    "options": [
      "无论如何在成员文件夹创建锁文件",
      "deno cache 拒绝在无锁文件的情况下运行",
      "根 deno.json 获得完整的固定版本",
      "根处不写/更新任何锁文件；工作区禁用锁定"
    ],
    "correctIndex": 3,
    "explanation": "根处 lock:false 关闭工作区的锁定，因此 cache 操作不写根锁文件。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```json\n{ \"fmt\": { \"lineWidth\": 100, \"exclude\": [\"gen/**\"] }, \"lint\": { \"exclude\": [\"gen/**\"] } }\n```\n`deno fmt` 与 `deno lint` 对含样式错误的 gen/out.ts 运行。发生什么？",
    "options": [
      "两个工具都跳过该生成文件，因为它在各自工具的配置中被排除",
      "fmt 跳过它但 lint 仍报告，因为排除只适用于 fmt",
      "两者都重写/报告该文件，因为排除需要 CLI 标志",
      "两者都因通配符重叠而报配置错误失败"
    ],
    "correctIndex": 0,
    "explanation": "每个工具查阅自己的排除列表，且 gen/** 在两者中都被排除，因此不触碰该文件。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```json\n{ \"nodeModulesDir\": \"auto\" }\n```\n文件导入 npm: 包且 Deno 运行时，什么改变了？",
    "options": [
      "Deno 把整个缓存切换到 node_modules 并删除 ~/.cache/deno",
      "Deno 为需要磁盘真实文件的依赖实体化 node_modules 目录（auto 创建）",
      "生成列出全部依赖的 package.json",
      "npm: 导入停止工作"
    ],
    "correctIndex": 1,
    "explanation": "auto 实体化按需为需要磁盘真实文件的包创建 node_modules 条目。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```bash\ndeno fmt ./src\n```\n其中 ./src/a.ts 位于文件夹的 deno.json 把 fmt lineWidth 设为 100 之下，而 shell 文件夹 deno.json 设为 80。哪个宽度适用于 a.ts？",
    "options": [
      "80——shell 的当前目录配置总是胜出",
      "都不适用；格式化拒绝 cwd 配置之外的文件",
      "100——离文件最近的配置管辖它",
      "两遍都应用两个宽度"
    ],
    "correctIndex": 2,
    "explanation": "离文件最近的配置胜出，因为 Deno 按文件位置而非 shell 目录解析配置。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"build\": \"deno check .\" } }\n```\n从有自身无 tasks 的 deno.json 的子文件夹运行 `deno task build`。发生什么？",
    "options": [
      "它运行子文件夹（缺失的）build 任务并报 unknown-task 错误",
      "它从内置默认执行 'deno check .'",
      "它提示在子文件夹配置中创建 tasks",
      "Deno 发现父项目配置/tasks（或报告该成员中未找到），这取决于工作区布局——它不会从子文件夹空配置捏造任务"
    ],
    "correctIndex": 3,
    "explanation": "发现从子文件夹向上走，因此找到父项目配置，而不是空的本地配置。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```json\n{ \"imports\": { \"#/\": \"./src/\" } }\n```\n且代码为 `import { x } from '#/util.ts'`。加载什么？",
    "options": [
      "通过导入映射中的前缀映射加载 ./src/util.ts",
      "注册表中名为 '#/' 的包",
      "报错，因为 imports 键不能以 '/' 结尾",
      "它相对导入者加载 ./util.ts"
    ],
    "correctIndex": 0,
    "explanation": "带尾随斜杠的键是前缀映射，因此 '#/' 被 './src/' 取代得到 ./src/util.ts。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```bash\nrm deno.lock\ndeno run main.ts\n```\n其中 main.ts 导入 jsr:@std/assert@1。发生什么？",
    "options": [
      "因锁文件必备而运行失败",
      "Deno 在 @1 内重新解析、按需下载，并写出固定确切版本的新 deno.lock",
      "Deno 运行未固定的最新版本且不写任何东西",
      "调用 npm install 重建锁"
    ],
    "correctIndex": 1,
    "explanation": "删除锁文件触发在 @1 范围内全新解析，并写出固定它的新 deno.lock。",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```ts\nimport { readFileSync } from 'node:fs';\nconsole.log(readFileSync('./a.txt', 'utf8'));\n```\n以 `deno run --allow-read main.ts` 运行。会发生什么？",
    "options": [
      "PermissionDenied，因为 node: 说明符在另一方向完全绕过权限",
      "它打印文件文本——node:fs 是 Deno 内置兼容层，受相同读取权限门控",
      "TypeError：node: 模块在 Deno 中只是类型",
      "它试图从 npm 下载名为 'fs' 的包"
    ],
    "correctIndex": 1,
    "explanation": "node:fs 可用，因为它就是 Deno 的 Node 层，而 --allow-read 正是该层仍强制的权限。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```ts\nconst path = (await import('node:path')).default;\nconsole.log(path.join('a', '..', 'b'));\n```\n在 POSIX 上打印什么？",
    "options": [
      "'a/../b' 未规范化",
      "'a/b'，因为 '..' 被当作字面文件夹",
      "'b'——各段把 a/.. 规范化消去（node:path 语义）",
      "它抛错，因为 node:path join 拒绝 '..'"
    ],
    "correctIndex": 2,
    "explanation": "path.join 规范化各段，因此 'a'、'..'、'b' 按标准 Node 路径语义折叠为 'b'。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "```ts\nimport express from 'npm:express@4';\nconsole.log(typeof express);\n```\n打印什么？",
    "options": [
      "'object'，带要解包的 default 键",
      "'undefined'，直到 package.json 列出 express",
      "它抛错，要求先 npm install",
      "'function'——Express 的 CommonJS 导出作为默认导出暴露"
    ],
    "correctIndex": 3,
    "explanation": "Express 是 CommonJS 函数导出，对 ESM 暴露为默认绑定。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```json\n{ \"dependencies\": { \"chalk\": \"^5\" } }\n```\n在 package.json 中，且代码在 Deno 下做 `import chalk from 'chalk'`（未运行 npm install）。会发生什么？",
    "options": [
      "Deno 通过其 package.json 处理解析裸 'chalk'——自己安装/缓存它（受 node_modules 设置约束），无需单独 npm install",
      "在你手动运行 npm install 前失败",
      "它从操作系统已全局安装的 chalk 加载",
      "它忽略 package.json 且总是对裸说明符报错"
    ],
    "correctIndex": 0,
    "explanation": "Deno 自行读取 package.json 并解析已声明的依赖，无需单独的 npm install 步骤。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```ts\nimport _ from 'npm:lodash';\nconsole.log(_.camelCase('hello world'));\n```\nlodash 无类型且无 @ts-types 标注。`deno check` 做什么？",
    "options": [
      "它以 'module has no types' 硬错误使检查总是失败",
      "它通常把该导入当作 any/无类型处理（带相关的严格性注意事项），而不是编造精确类型",
      "它自动从注册表下载 lodash 类型",
      "它拒绝检查任何导入 npm: 说明符的文件"
    ],
    "correctIndex": 1,
    "explanation": "无类型的 npm 代码按隐式 any 附近检查而非失败，因为 Deno 无法为它编造精确类型。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```ts\nimport { join } from 'node:path';\nconsole.log(join('/root', 'child'));\n```\n在 POSIX 上打印什么？",
    "options": [
      "'root/child'，前导斜杠丢弃",
      "'child'，因为绝对根被丢弃",
      "'/root/child'",
      "它对绝对段抛错"
    ],
    "correctIndex": 2,
    "explanation": "join 保留前导根段，产生绝对 POSIX 路径 /root/child。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```ts\nconst fs = await import('node:fs/promises');\nconst t = await fs.readFile('./x.txt', 'utf8');\nconsole.log(t);\n```\n仅在 `--allow-net` 下运行。会发生什么？",
    "options": [
      "读取正常——node:fs/promises 绕过 Deno 权限",
      "读取正常，因为 promises API 豁免",
      "TypeError：Deno 中 fs/promises 没有 readFile",
      "PermissionDenied——网络授权不覆盖文件读取，无论模块方案如何"
    ],
    "correctIndex": 3,
    "explanation": "promises fs API 底层仍是文件读取，因此仅网络的授权拒绝它。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```ts\nimport pkg from 'npm:some-cjs-package';\nconsole.log(Object.keys(pkg).slice(0, 1));\n```\n对典型 CJS 包，导入的默认绑定持有何物？",
    "options": [
      "包的 module.exports 对象/函数——require() 会返回的东西",
      "键为压缩包文件名的命名空间对象",
      "除非设置 __esModule 互操作标志，否则为 undefined",
      "仅包的版本字符串"
    ],
    "correctIndex": 0,
    "explanation": "导入 CJS 包把其 module.exports（对象或函数）绑定为默认导出。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof process !== 'undefined' ? typeof process.exit : 'no-process');\n```\n在 Deno 下打印什么？",
    "options": [
      "总是 'no-process'；process 在 Deno 中从不定义",
      "'function'——Deno 提供包含 exit 的 Node process 兼容对象",
      "打印字面词 'undefined'，因为 process 是 null",
      "它抛 ReferenceError 而不是打印"
    ],
    "correctIndex": 1,
    "explanation": "Deno 为 Node 风格代码提供 process 兼容对象，包括 exit。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```ts\nimport { createRequire } from 'node:module';\nconst req = createRequire(import.meta.url);\nconsole.log(typeof req);\n```\n打印什么？",
    "options": [
      "'object'——createRequire 返回模块命名空间",
      "它抛错，因为 Deno ESM 禁止 require",
      "'function'——createRequire 产生锚定在此模块的可工作 require",
      "'undefined'，除非文件是 .cts"
    ],
    "correctIndex": 2,
    "explanation": "createRequire(import.meta.url) 构建锚定该模块的 require 函数，因此 typeof 为 function。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```ts\nDeno.serve({ port: 8000 }, () => Response.json({ ok: true }));\n```\n客户端 GET localhost:8000。看到什么 Content-Type？",
    "options": [
      "text/plain，因为所有 Response 默认文本",
      "application/octet-stream 直到路由器设置 JSON",
      "application/json，由 Response.json 设置",
      "完全没有内容类型标头"
    ],
    "correctIndex": 2,
    "explanation": "Response.json 自己设置 application/json，因此客户端看到它不需要路由器或额外标头代码。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```ts\nDeno.serve((req) => new Response(req.method === 'POST' ? 'posted' : 'nope', { status: req.method === 'POST' ? 201 : 405 }));\n```\nGET 到达。返回什么？",
    "options": [
      "状态 200，主体 'nope'",
      "状态 201，因为 POST 是代码中的成功路径",
      "Deno.serve 因无路由匹配自动给出 404",
      "状态 405，主体 'nope'——处理器按 req.method 分支"
    ],
    "correctIndex": 3,
    "explanation": "三元运算符为 GET 选择 405 分支，Deno.serve 发送的正是处理器返回的内容。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```ts\nDeno.serve(async (req) => {\n  const body = await req.json();\n  return new Response('got ' + body.n);\n});\n```\n带 --allow-net 的 JSON `{\"n\": 7}` POST 到达。客户端收到什么？",
    "options": [
      "'got 7'——req.json() 解析请求主体",
      "'got undefined'，因为主体必须用 Deno.readTextFile 读取",
      "415，因为 Deno.serve 无法读取 JSON 主体",
      "它挂起，因为处理器必须返回流"
    ],
    "correctIndex": 0,
    "explanation": "req.json() 消费并解析主体，给处理器 n=7 回显。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```ts\nconst server = Deno.serve({ port: 0 }, () => new Response('ok'));\nconsole.log(server.addr.port > 0);\n```\n打印什么？",
    "options": [
      "false——端口 0 在 server.addr 中仍是 0",
      "true——端口 0 向操作系统要空闲端口，server.addr 报告实际绑定的端口",
      "它抛错，因为端口 0 对 Deno.serve 无效",
      "选项回显的字符串 '0'"
    ],
    "correctIndex": 1,
    "explanation": "端口 0 把选择委派给操作系统，server.addr 随后揭示实际绑定的具体空闲端口。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```ts\nDeno.serve(() => { throw new Error('boom'); });\n```\n请求到达。客户端收到什么？",
    "options": [
      "进程以 'boom' 退出",
      "空的 200 响应，无主体",
      "500 Internal Server Error——框架捕获该抛错而不是崩溃进程",
      "状态 200 的字面文本 'boom'"
    ],
    "correctIndex": 2,
    "explanation": "处理器抛错由框架转化为 500 响应，而不是进程崩溃。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```ts\nDeno.serve((req, info) => new Response(info.remoteAddr.hostname));\n```\n127.0.0.1 的请求到达。主体是什么？",
    "options": [
      "'localhost:8000'——服务器自身监听地址",
      "客户端发送的 Host 标头值",
      "'undefined'，因为连接信息仅服务器有",
      "'127.0.0.1'——remoteAddr 标识客户端连接"
    ],
    "correctIndex": 3,
    "explanation": "第二个处理器参数中的 remoteAddr 描述客户端连接，这里为回环 127.0.0.1。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```ts\nconst r = new Response('x', { status: 204 });\nconsole.log('ok');\n```\n打印什么？",
    "options": [
      "构造 Response 时抛错——204 不得携带主体",
      "'ok'——Deno 静默丢弃主体",
      "'ok'，但 r.status 悄然变为 200",
      "它只在响应真正发出时抛错，构造时不抛"
    ],
    "correctIndex": 0,
    "explanation": "构造带主体的 204 违反不变式，因此 Response 构造器立即抛错。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```ts\nDeno.serve({ port: 9000, onListen({ port }) { console.log('port', port); } }, () => new Response('ok'));\n```\n启动时（带 --allow-net）打印什么？",
    "options": [
      "'port 0'，因为 onListen 在绑定前触发",
      "绑定后经 onListen 打印 'port 9000'",
      "什么都不打印——onListen 只在错误时触发",
      "第一次命中时的完整请求 URL"
    ],
    "correctIndex": 1,
    "explanation": "onListen 在绑定成功后触发，向日志报告已配置端口 9000。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```ts\nconst h = new Headers();\nh.append('set-cookie', 'a=1');\nh.append('set-cookie', 'b=2');\nconsole.log(h.getSetCookie().join(','));\n```\n打印什么？",
    "options": [
      "'b=2'——append 取代了先前的 cookie",
      "它抛错，因为 set-cookie 不能 append",
      "'a=1,b=2'——两个 cookie 作为独立的 Set-Cookie 值保留",
      "'a=1; b=2' 合并成单个 cookie 字符串"
    ],
    "correctIndex": 2,
    "explanation": "append() 累积多个 Set-Cookie 值，getSetCookie() 返回两者。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```ts\nDeno.serve(async (req) => {\n  const path = new URL(req.url).pathname;\n  return new Response(path === '/ping' ? 'pong' : 'other');\n});\n```\nGET /ping 到达。主体是什么？",
    "options": [
      "'other'，因为 Deno.serve 没有路径概念",
      "404，因为 /ping 从未注册为路由",
      "自动从 RequestURI 回显的 'ping'",
      "'pong'——处理器通过解析请求 URL 自行路由"
    ],
    "correctIndex": 3,
    "explanation": "处理器自行解析 pathname，仅在匹配的 /ping 分支回答 'pong'。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('https://example.com/missing');\nconsole.log(res.ok, res.status);\n```\n在 example.com 对 /missing 返回 404 的健康网络上，打印什么？",
    "options": [
      "它抛错而不是打印",
      "true 200，因为 fetch 规范化错误",
      "true 404，因为 ok 表示“请求完成”",
      "false 404——fetch 解析；ok/status 描述 HTTP 结果"
    ],
    "correctIndex": 3,
    "explanation": "404 是已解析的响应：ok 为 false，status 携带真实 HTTP 结果。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```ts\nconst u = new URL('https://x.dev/search?q=deno');\nu.searchParams.set('page', '2');\nconsole.log(u.href);\n```\n打印什么？",
    "options": [
      "'https://x.dev/search?q=deno&page=2'",
      "'https://x.dev/search?page=2'——set 取代整个查询",
      "'https://x.dev/search?q=deno' 不变，直到被 fetch",
      "它抛错，因为 searchParams 只读"
    ],
    "correctIndex": 0,
    "explanation": "set() 就地修改已有查询，在未动的 q 参数旁追加 page=2。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```ts\nconst body = new FormData();\nbody.append('name', 'deno');\nconst r = await fetch(url, { method: 'POST', body });\nconsole.log(r.headers.get('content-type'));\n```\n请求使用何种内容类型（服务器所见）？",
    "options": [
      "application/json，因为 FormData 序列化为 JSON",
      "multipart/form-data，带自动生成边界参数",
      "总是 application/x-www-form-urlencoded",
      "text/plain，因为 FormData 未设置内容类型"
    ],
    "correctIndex": 1,
    "explanation": "FormData 主体作为 multipart/form-data 发送，fetch 为你生成边界参数。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```ts\nconst ac = new AbortController();\nac.abort();\ntry { await fetch('https://example.com', { signal: ac.signal }); } catch (e) { console.log(e.name); }\n```\n打印什么？",
    "options": [
      "'ok'，因为 abort 只影响后续请求",
      "关于信号类型的 TypeError",
      "AbortError——已中止信号立即拒绝",
      "什么都不打印；fetch 挂起直到超时"
    ],
    "correctIndex": 2,
    "explanation": "已中止的信号让 fetch 在发送前立即以 AbortError 拒绝。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```ts\nconst r = await fetch('https://example.com/redirect', { redirect: 'manual' });\nconsole.log(r.status);\n```\n端点回复 301。打印什么？",
    "options": [
      "跟随到目标后的 200",
      "它抛重定向错误",
      "302，因为 manual 把 301 降级为 302",
      "301——manual 模式呈现重定向响应本身"
    ],
    "correctIndex": 3,
    "explanation": "手动模式呈现重定向本身，其状态这里是端点的 301。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```ts\nawait fetch('https://api.example.com/x', { method: 'POST', body: JSON.stringify({ a: 1 }) });\n```\n无显式内容类型标头。字符串主体时服务器收到什么内容类型？",
    "options": [
      "text/plain;charset=UTF-8（字符串主体的默认），而非 application/json",
      "由载荷看起来像 JSON 推断出的 application/json",
      "字符串主体不发送内容类型标头",
      "所有 fetch 主体都是 application/octet-stream"
    ],
    "correctIndex": 0,
    "explanation": "字符串主体默认 text/plain;charset=UTF-8；fetch 从不根据载荷形状猜测 JSON。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```ts\nconst q = new URLSearchParams({ q: 'a b&c' });\nconsole.log(q.toString());\n```\n打印什么？",
    "options": [
      "'q=a b&c' 原样，未编码",
      "'q=a+b%26c'——空格与 & 被表单编码",
      "它抛错，因为 & 在值中非法",
      "'q=a%20b%26c'，此 API 用 %20 表示空格"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams 对值做表单编码，在序列化中把空格变成 +、& 变成 %26。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "```ts\nconsole.log(new URL('https://EXAMPLE.com:443/Path').hostname);\n```\n打印什么？",
    "options": [
      "'EXAMPLE.com' 保留大小写",
      "'example.com:443' 包含默认端口",
      "'example.com'——主机名规范化为小写",
      "它抛错，因为大写主机无效"
    ],
    "correctIndex": 2,
    "explanation": "URL 解析把主机名规范化为小写，与字面量中输入的大小写无关。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```ts\nconst u = new URL('./sibling.ts', 'https://example.com/app/main.ts');\nconsole.log(u.href);\n```\n打印什么？",
    "options": [
      "'https://example.com/sibling.ts'，从根解析",
      "'./sibling.ts' 不变，因为协议不同",
      "无服务器基准则抛错",
      "'https://example.com/app/sibling.ts'"
    ],
    "correctIndex": 3,
    "explanation": "相对解析替换基准的最后一个路径段，得到 /app/sibling.ts。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('https://missing.example.invalid');\nconsole.log('after');\n```\n带 --allow-net 但该主机无 DNS 条目。发生什么？",
    "options": [
      "await 拒绝（网络/DNS 失败），该路径上 'after' 不打印",
      "它以状态 404 解析并打印 'after'",
      "它以空主体和状态 0 解析",
      "它无限重试直到 DNS 出现"
    ],
    "correctIndex": 0,
    "explanation": "DNS 失败是网络层拒绝，因此执行从不到达其后日志行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```ts\nconst text = await Deno.readTextFile('./hello.txt');\nconsole.log(text);\n```\nhello.txt 包含 `hi`（带 --allow-read 运行）。打印什么？",
    "options": [
      "hi",
      "'hi'，包含字面引号",
      "它打印文件字节长度而不是内容",
      "它因 readTextFile 添加尾随换行而抛错"
    ],
    "correctIndex": 0,
    "explanation": "readTextFile 原样返回文件解码文本，这里是两个字符 hi。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```ts\nawait Deno.writeTextFile('./out.txt', 'hello');\nconsole.log('wrote');\n```\n仅带 --allow-read 运行。发生什么？",
    "options": [
      "'wrote' 打印，然后文件被秘密丢弃",
      "写入时 PermissionDenied，'wrote' 从不打印——写入需要 --allow-write",
      "它提示并创建空内容的 out.txt",
      "它写入 stdout 而不是磁盘"
    ],
    "correctIndex": 1,
    "explanation": "写入在任何字节落盘前被拒绝，因为本进程只获授予读取访问。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "```ts\nawait Deno.remove('./tmp.txt');\nconsole.log('removed');\n```\ntmp.txt 不存在且未给 force/recursive 选项。发生什么？",
    "options": [
      "'removed' 打印，占位符被静默删除",
      "它创建再删除 tmp.txt，使调用成功",
      "它抛 NotFound——无 force 删除缺失路径是错误",
      "PermissionDenied，因为 remove 是写入而默认只授予读取"
    ],
    "correctIndex": 2,
    "explanation": "无 force 删除缺失路径按设计是 NotFound 错误，而不是静默成功。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```ts\nawait Deno.mkdir('./a/b/c', { recursive: true });\nawait Deno.mkdir('./a/b/c', { recursive: true });\nconsole.log('made');\n```\n在 --allow-write 下运行。打印什么？",
    "options": [
      "第二次调用抛 AlreadyExists",
      "第一次调用就因父目录缺失抛错",
      "两次调用之间删除 ./a/b/c",
      "'made'——递归 mkdir 容忍第二次调用时已存在的目录"
    ],
    "correctIndex": 3,
    "explanation": "递归 mkdir 对已有目录是幂等的，因此第二次相同的调用也成功。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```ts\nawait Deno.symlink('./real.txt', './link.txt');\nconsole.log(await Deno.readLink('./link.txt'));\n```\n两文件都允许时。打印什么？",
    "options": [
      "'./real.txt'——readLink 返回存储的目标",
      "'real.txt' 的内容，即目标文件文本",
      "带项目前缀的绝对规范路径",
      "它抛错，因为符号链接是只读对象"
    ],
    "correctIndex": 0,
    "explanation": "readLink 回显存储的符号链接目标字符串 './real.txt'，而不是文件内容或规范路径。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```ts\nconst fd = await Deno.open('./out.bin', { create: true, write: true });\nawait fd.write(new TextEncoder().encode('ABC'));\nconsole.log((await fd.stat()).size);\n```\n打印什么？",
    "options": [
      "0——stat 缓存了写入前的值",
      "3——对已打开文件的 stat 报告写入的三个字节",
      "1——stat 把字节数算少了 1",
      "它抛错，因为 fd.stat 需要重新打开"
    ],
    "correctIndex": 1,
    "explanation": "fd.stat() 反映刚刚通过同一已打开句柄写入的三个字节。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```ts\ntry { await Deno.readTextFile('./missing.txt'); } catch (e) { console.log(e.name); }\n```\n带 --allow-read。打印什么？",
    "options": [
      "PermissionDenied，因为缺失文件被当作禁止",
      "IsADirectory，因为缺失路径解析为当前工作目录",
      "NotFound",
      "readTextFile 参数检查的 TypeError"
    ],
    "correctIndex": 2,
    "explanation": "读取授权下缺失文件以 NotFound 失败，不同于权限拒绝。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```ts\nconsole.log((await Deno.stat('./some-dir')).isDirectory);\n```\n对已有目录。打印什么？",
    "options": [
      "false——stat 从不报告目录，只报告文件",
      "undefined——isDirectory 是必须作方法调用的 getter",
      "它抛错，因为 stat 只对文件有效",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "stat 对目录路径报告 isDirectory true，因为条目类型是元数据的一部分。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```ts\nconst dir = await Deno.makeTempFile({ suffix: '.log' });\nconsole.log(dir.endsWith('.log'));\n```\n打印什么？",
    "options": [
      "true——生成的临时路径保留请求的后缀",
      "false——临时文件忽略 suffix",
      "它抛错，因为 makeTempFile 无 suffix 选项",
      "路径在当前工作目录中恰好是 '.log'"
    ],
    "correctIndex": 0,
    "explanation": "makeTempFile 在生成路径唯一词干时遵循请求的后缀。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```ts\nawait Deno.chmod('./script.sh', 0o755);\nconsole.log('chmod ok');\n```\n仅带 --allow-read 运行。发生什么？",
    "options": [
      "'chmod ok' 打印且模式改变，因为读取蕴含元数据控制",
      "PermissionDenied——chmod 受 --allow-write 门控，而非读取",
      "它成功但只在内存中；退出时模式还原",
      "TypeError，因为 0o755 不是有效模式数字"
    ],
    "correctIndex": 1,
    "explanation": "模式变更是写入，因此只读授权以 PermissionDenied 拒绝 chmod。",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```ts\nsetTimeout(() => console.log('later'), 0);\nconsole.log('now');\n```\n打印顺序是什么？",
    "options": [
      "'later' 后 'now'，因为 0ms 定时器立即触发",
      "'now' 后 'later'——定时器回调在后续轮次运行",
      "只有 'now'——零延迟定时器被丢弃",
      "只有 'later'——同步代码被推迟到定时器之后"
    ],
    "correctIndex": 1,
    "explanation": "同步代码先运行；零延迟定时器回调推迟到后续轮次。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```ts\nconsole.log(new TextEncoder().encode('A')[0]);\n```\n打印什么？",
    "options": [
      "'A'——encode 返回原字符串",
      "0——单字符时 encode 返回空数组",
      "65——'A' 的 UTF-8 字节",
      "它抛错，因为数字不能索引"
    ],
    "correctIndex": 2,
    "explanation": "编码 'A' 得到其单个 UTF-8 字节值 65，位于索引零。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```ts\nqueueMicrotask(() => console.log('micro'));\nPromise.resolve().then(() => console.log('promise'));\nconsole.log('sync');\nsetTimeout(() => console.log('timer'), 0);\n```\n打印顺序是什么？",
    "options": [
      "micro、promise、sync、timer",
      "sync、timer、micro、promise",
      "timer、sync、promise、micro",
      "sync、micro、promise、timer"
    ],
    "correctIndex": 3,
    "explanation": "sync 先记录，然后微任务按注册顺序，最后才轮到定时器回调。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "```ts\nconst id = setInterval(() => console.log('tick'), 1000);\nclearInterval(id);\nconsole.log('done');\n```\n打印什么？",
    "options": [
      "仅 'done'——间歇器在任何 tick 触发前被清除",
      "'tick' 一次，然后 'done'",
      "它永远挂起，因为被清除的间歇器仍运行一次",
      "它抛错，因为 clearInterval 需要回调而非 id"
    ],
    "correctIndex": 0,
    "explanation": "在触发前清除意味着间歇器永不运行，只剩下最后的日志。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```ts\nconst o = { when: new Date(0), missing: undefined };\nconst c = structuredClone(o);\nconsole.log(c.when instanceof Date, 'missing' in c);\n```\n打印什么？",
    "options": [
      "false false——回退到 JSON 语义",
      "true true——structuredClone 保留 Date 实例与 undefined 属性",
      "true false——Date 存活但 undefined 键如 JSON 一样被丢弃",
      "它抛错，因为 Date 不可克隆"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone 保留 Date 实例，甚至保留 JSON 会丢弃的 undefined 值键。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```ts\nconst t = new EventTarget();\nlet n = 0;\nt.addEventListener('ping', () => n++, { once: true });\nt.dispatchEvent(new Event('ping'));\nt.dispatchEvent(new Event('ping'));\nconsole.log(n);\n```\n打印什么？",
    "options": [
      "2——once 只对注册去重",
      "0——dispatchEvent 是异步的，两者都稍后进行",
      "1——once 监听器在第一次分发后自已移除",
      "它在第二次分发时抛错"
    ],
    "correctIndex": 2,
    "explanation": "第一次分发后 once 监听器消失，因此计数器停在一。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "```ts\nconsole.log(new CustomEvent('ready', { detail: { n: 7 } }).detail.n);\n```\n打印什么？",
    "options": [
      "undefined——detail 只能通过构造器的第二次分发设置",
      "'ready'——detail 持有类型",
      "它抛错，因为 CustomEvent 需要目标",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "构造器把 detail 存到事件上，读取 .detail.n 得回 7。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```ts\nconst m = new Map();\nm.set('x', { nested: true });\nconst copy = structuredClone(m);\ncopy.get('x').nested = false;\nconsole.log(m.get('x').nested);\n```\n打印什么？",
    "options": [
      "true——克隆是深的，因此修改它不触及原值",
      "false——structuredClone 如浅拷贝一样共享嵌套对象",
      "undefined——Map 值根本不克隆",
      "它抛错，因为 Map 不是结构化可克隆的"
    ],
    "correctIndex": 0,
    "explanation": "深克隆意味着修改克隆的嵌套对象触不到原 Map 的值。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```ts\nconst c = new AbortController();\nconsole.log(c.signal.aborted);\nc.abort();\nconsole.log(c.signal.aborted);\n```\n打印什么？",
    "options": [
      "true 后 true，因为信号从一开始就中止",
      "false 后 true",
      "undefined 后 false",
      "无监听器调用 abort() 时抛错"
    ],
    "correctIndex": 1,
    "explanation": "signal.aborted 恰在调用 abort() 时从 false 翻为 true。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```ts\nconst t0 = performance.now();\nawait new Promise((r) => setTimeout(r, 5));\nconsole.log(performance.now() - t0 >= 5);\n```\n打印什么（约略，带定时器宽限）？",
    "options": [
      "false——performance.now 只在手动推进时改变",
      "undefined——now() 差值不是数字",
      "true——单调时钟上至少约过了 5ms",
      "它抛错，因为 performance 是浏览器专有"
    ],
    "correctIndex": 2,
    "explanation": "等待定时器期间单调时钟上流过 5 毫秒以上。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```ts\nDeno.test('adds', () => { assertEquals(1 + 1, 2); });\n```\n运行器对该测试报告什么？",
    "options": [
      "失败，因为 assertEquals 需要异步上下文",
      "被忽略，因为名称没有 _test 后缀",
      "通过（assertEquals 成立），而不是静默跳过该文件",
      "只有该文件还导出测试时才通过"
    ],
    "correctIndex": 2,
    "explanation": "1+1 等于 2，因此断言成立，测试报告通过。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```ts\nassertEquals([1, 2], [2, 1]);\n```\n来自 @std/assert。在测试内发生什么？",
    "options": [
      "通过，因为数组只按引用长度比较",
      "默认比较前对两数组排序",
      "记录警告，但测试仍通过",
      "断言抛错/使测试失败：顺序不同的数组深相等不成立"
    ],
    "correctIndex": 3,
    "explanation": "顺序敏感的深相等对 [1,2] 与 [2,1] 失败，使测试失败。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```ts\nDeno.test({ name: 'slow', ignore: true }, () => { throw new Error('no'); });\n```\n该测试会怎样？",
    "options": [
      "被跳过/忽略，报告为 ignored，而不是失败",
      "它运行并使整个套件失败",
      "它运行，但其错误被降级为警告",
      "ignore 标志只在 --filter 时适用"
    ],
    "correctIndex": 0,
    "explanation": "ignore:true 把测试注册为跳过，因此其抛错函数体从不运行或失败。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "```ts\n// sum.ts (no _test suffix)\nDeno.test('adds', () => {});\n```\n普通 `deno test`（无显式文件参数）对 sum.ts 做什么？",
    "options": [
      "运行它，因为含 Deno.test 的任何文件都会被发现",
      "默认不发现/不运行它，因为文件名不是测试模式",
      "报错让你重命名文件",
      "运行它，但作为错误报告零个测试"
    ],
    "correctIndex": 1,
    "explanation": "普通 deno test 只发现常规测试文件名，因此不拾取 sum.ts。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "```ts\nDeno.test({ name: 'leaky', sanitizeOps: false }, async () => {\n  setInterval(() => {}, 1000);\n});\n```\n泄漏间歇器但禁用 sanitizeOps 时发生什么？",
    "options": [
      "无论 sanitizeOps 如何总是失败，因为定时器是资源",
      "运行器在报告前自动清除该间歇器",
      "该测试可通过，而泄漏的操作被容忍于本测试（资源/定时器仍可能被其他检查捕获或让进程忙）",
      "sanitizeOps: false 把间歇器转成测试步骤"
    ],
    "correctIndex": 2,
    "explanation": "为该测试禁用 sanitizeOps 时容忍其泄漏间歇器，而不是因此失败。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```ts\nDeno.test('async ok', async () => {\n  await new Promise((r) => setTimeout(r, 1));\n  assertEquals(2, 2);\n});\n```\n运行器报告什么？",
    "options": [
      "失败，因为异步测试需要 done 回调",
      "超时部分运行前即刻通过，忽略后续断言",
      "跳过，因为 Deno.test 只同步",
      "await 异步函数后通过"
    ],
    "correctIndex": 3,
    "explanation": "运行器 await 该异步函数，因此后续断言在报告通过前被包含。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```bash\ndeno test --filter adds\n```\n测试名为 'adds numbers' 与 'subtracts'。运行什么？",
    "options": [
      "仅 'adds numbers'（名称上的子串/模式匹配）",
      "两者都运行，因为 filter 作用于文件而非名称",
      "两者都不运行，因为 --filter 需要带锚点的正则",
      "所有测试，不匹配的只是输出中隐藏"
    ],
    "correctIndex": 0,
    "explanation": "按名称匹配只选 'adds numbers'，使 'subtracts' 在此 filter 下不运行。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```ts\nDeno.bench('parse', () => { JSON.parse('{\"a\":1}'); });\n```\n经 `deno bench` 运行。它报告什么？",
    "options": [
      "测试失败，因为 bench 函数不含断言",
      "基准函数的耗时/吞吐量测量，而不是通过/失败判定",
      "parse 函数的覆盖率百分比",
      "除非传入 --allow-all 否则什么都不报告"
    ],
    "correctIndex": 1,
    "explanation": "Deno.bench 对被测函数报告耗时测量，而不是断言。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```ts\nDeno.test('steps', async (t) => {\n  await t.step('inner', () => { assertEquals(1, 2); });\n});\n```\n运行器报告什么？",
    "options": [
      "父测试通过，因为步骤失败是隔离的警告",
      "运行任何东西前在注册时抛错",
      "内层步骤失败（因此父测试失败），报告中指名该步骤",
      "什么都不报告；步骤只在 deno bench 下报告"
    ],
    "correctIndex": 2,
    "explanation": "步骤内失败的断言使该步骤失败，从而其父测试在报告中失败。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```bash\ndeno test --coverage ./cov\n```\n其后无其他。下一步 ./cov 供什么？",
    "options": [
      "已完成可打开的 HTML 报告",
      "下次运行要执行的测试文件",
      "因覆盖率输出必须是文件而非目录而失败",
      "它持有已收集的覆盖率数据，供 `deno coverage ./cov` 转成报告（text/lcov/cobertura）"
    ],
    "correctIndex": 3,
    "explanation": "原始覆盖率数据落入 ./cov，备好供 deno coverage 格式化成报告。",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```bash\ndeno fmt --check file.ts\n```\n对未格式化文件。退出行为如何？",
    "options": [
      "零退出，因为 --check 静默格式化它",
      "它格式化文件并零退出",
      "它因未格式化而删除文件",
      "非零退出，报告该文件将被重新格式化，不修改它"
    ],
    "correctIndex": 3,
    "explanation": "--check 比较而不写入，当文件将被重新格式化时以非零退出。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```ts\nfunction f() {\n  const unused = 1;\n  return 2;\n}\n```\n带推荐的 no-unused-vars 规则的 `deno lint`。发生什么？",
    "options": [
      "它报告未用变量诊断（本身不改写文件）",
      "它自动删除未用变量",
      "它什么都不报告，因为未用变量是类型错误，不是 lint",
      "它在传入 --fix 前抛错"
    ],
    "correctIndex": 0,
    "explanation": "未用的局部变量正是推荐 unused-vars 规则诊断的，诊断不改写代码。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "```bash\ndeno lint file.ts\n```\n对间距糟糕且无修复标志的文件。之后磁盘上的文件……",
    "options": [
      "作为副作用被重新格式化为规范风格",
      "不变——lint 报告诊断，本身不重新格式化",
      "因 lint 失败被删除",
      "仅间距规则被部分修复"
    ],
    "correctIndex": 1,
    "explanation": "普通 lint 从不修改文件；重新格式化是 deno fmt 的工作，不是 lint 副作用。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```json\n{ \"fmt\": { \"lineWidth\": 100 } }\n```\n然后 `deno fmt` 对长行运行。发生什么？",
    "options": [
      "该设置被忽略，因为 fmt 宽度固定 80",
      "deno fmt 因 lineWidth 必须逐文件设置而报错",
      "行按已配置的 100 列宽度换行，覆盖默认 80",
      "文件在 100 列处被拆分为多个文件"
    ],
    "correctIndex": 2,
    "explanation": "已配置 lineWidth 100 管辖换行，而不是 fmt 通常的默认宽度。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```bash\ndeno lint --fix bad.ts\n```\n其中可修复规则匹配。之后 bad.ts 是什么？",
    "options": [
      "不变，修复仅列在输出中",
      "同时被格式化并做类型检查",
      "重命名为 bad.ts.fixed",
      "就地修改，应用了该规则的自动修复"
    ],
    "correctIndex": 3,
    "explanation": "可修复诊断由 --fix 就地应用，改变磁盘上的 bad.ts。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "```json\n{ \"lint\": { \"exclude\": [\"gen/**\"] } }\n```\n且 `deno lint` 对含 lint 错误的 gen/out.ts 运行。该错误会怎样？",
    "options": [
      "不报告——该文件被排除出 lint",
      "因是生成文件而以更高严重性报告",
      "deno lint 因通配符报配置错误失败",
      "只报告文件中第一个错误"
    ],
    "correctIndex": 0,
    "explanation": "被排除的生成文件根本不产生 lint 诊断，包括其本应有的错误。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```bash\ndeno fmt --check\n```\n对完美格式化的项目。退出码是什么？",
    "options": [
      "1，因为 --check 总是报告某些东西",
      "0，无文件被报为未格式化",
      "2，Deno 中格式化成功专用",
      "它重写每个文件并以 0 退出"
    ],
    "correctIndex": 1,
    "explanation": "干净树以退出码 0 通过 --check，没有文件被报。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "markdown 文件含有围栏 ts 块，其代码为 `const  x=1;` 且间距不规则。`deno fmt` 对该 markdown 文件如何处理围栏 TS 块？",
    "options": [
      "它不触碰 markdown，只格式化 .ts 文件",
      "它移除围栏并发出原始 TS",
      "它格式化 markdown 围栏内的 TS 代码块（规范间距）",
      "它因 markdown 不能含代码块而报错"
    ],
    "correctIndex": 2,
    "explanation": "fmt 格式化 markdown 内识别的代码块，规范化 TS 片段的间距。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```ts\nconst x = 1;   \n```\n带尾随空格，然后 `deno fmt` 运行。尾随空格会怎样？",
    "options": [
      "尾随空格保留，因为 fmt 只动缩进",
      "文件多出一条尾随注释，解释移除",
      "它抛错，因为尾随空白是语法错误",
      "它们被格式化移除；语义不变"
    ],
    "correctIndex": 3,
    "explanation": "格式化作为规范布局的一部分去除尾随空白，不改变语义。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```bash\ndeno fmt --line-width 40 file.ts\n```\ndeno.json 把 lineWidth 设为 100。哪个宽度管辖本次运行？",
    "options": [
      "40——CLI 标志为本次调用覆盖配置",
      "100——配置总是胜过 CLI",
      "两设置平均为 70",
      "因两设置冲突而报错"
    ],
    "correctIndex": 0,
    "explanation": "显式的 --line-width 标志在单次运行中胜过 deno.json 的 100。",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"test\": \"deno test --allow-read\" } }\n```\n`deno task test` 做什么？",
    "options": [
      "经任务运行器运行 shell 命令 `deno test --allow-read`",
      "对项目做类型检查而不运行测试",
      "创建测试文件脚手架",
      "无论命令文本如何都带 --allow-all 运行测试"
    ],
    "correctIndex": 0,
    "explanation": "任务运行器原样执行已配置的 shell 命令，包括标志。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"check\": \"deno lint && deno fmt --check\" } }\n```\nLint 失败。`deno task check` 中 fmt 部分会怎样？",
    "options": [
      "fmt --check 仍然运行并缓解失败",
      "由于 && shell 语义，lint 失败后 fmt --check 不运行（任务在 lint 处失败）",
      "两命令并行运行，任一结果都以相同方式使任务失败",
      "deno task 重试 lint 直到 fmt 通过"
    ],
    "correctIndex": 1,
    "explanation": "Shell 的 && 短路：失败的 lint 以非零退出，因此 fmt --check 从不运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```bash\ndeno task\n```\n在任务为 dev/build/test 的项目中。打印什么？",
    "options": [
      "默认运行 dev 任务",
      "按序运行全部三个任务",
      "列出可用任务名（及命令），而不是运行其中一个",
      "报错要求任务参数"
    ],
    "correctIndex": 2,
    "explanation": "无任务名就是列表模式，打印项目可用任务供选择。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"greet\": \"deno run greet.ts\" } }\n```\n以 `deno task greet -- world` 运行，greet.ts 记录 Deno.args[0]。打印什么？",
    "options": [
      "字面 '--'，'world' 被丢弃",
      "什么都不打印，因为任务参数被 deno task 自身消费",
      "'greet'——任务名成为第一个参数",
      "'world'——-- 后的额外参数被追加到命令并到达程序"
    ],
    "correctIndex": 3,
    "explanation": "-- 后的参数被转发到命令上，因此 greet.ts 看到 world 作为 Deno.args[0]。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }, \"clean\": \"echo clean\" } }\n```\n`deno task build` 的输出顺序是什么？",
    "options": [
      "依赖的 'clean' 在 build 命令自身输出之前运行",
      "先检查输出，然后 'clean' 作清理",
      "两命令竞速；顺序按设计不确定",
      "只有 'clean' 运行；依赖取代主命令"
    ],
    "correctIndex": 0,
    "explanation": "已声明的依赖在主命令之前完成，因此 clean 的 echo 在先。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```bash\ndeno task\n```\n在最近的 deno.json 无 tasks 字段的文件夹中。发生什么？",
    "options": [
      "它捏造默认 test 任务",
      "它报告未定义任务（针对该配置），而不是运行任何东西",
      "它自动对入口文件运行 deno run",
      "它以 0 退出，运行了 package.json 中的每个脚本"
    ],
    "correctIndex": 1,
    "explanation": "空的任务集被如实报告，而不是捏造可运行的默认。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"dev\": \"deno run --watch --allow-net main.ts\" } }\n```\n启动它会在文件变化时监视文件并重启，因为……",
    "options": [
      "deno task 默认对每个任务监视",
      "任务名 'dev' 特殊触发监视模式",
      "--watch 是任务命令的一部分，并在相关文件变化时重启程序",
      "deno.json tasks 总是在文件监视器下运行"
    ],
    "correctIndex": 2,
    "explanation": "监视来自任务自身的 --watch 标志，文件变化时重启服务器。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"start\": \"deno run main.ts\" } }\n```\n仅在 package.json 中，然后 `deno task start`。发生什么？",
    "options": [
      "它报 unknown task 错误，因为需要 deno.json",
      "它运行 npm start 而非脚本文本",
      "它提示先把脚本迁移进 deno.json",
      "package.json 脚本作为任务浮现并运行 `deno run main.ts`"
    ],
    "correctIndex": 3,
    "explanation": "Deno task 把 package.json scripts 当作任务读取，直接运行脚本文本。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"two\": \"deno eval \\\"console.log(1)\\\" && deno eval \\\"console.log(2)\\\"\" } }\n```\n`deno task two` 按什么顺序打印？",
    "options": [
      "先 1 后 2——&& 只在第一条成功后顺序运行第二条",
      "先 2 后 1，因为 shell 从右到左求值",
      "两者同时，运行器非确定地交错",
      "只有 2，因为后命令覆盖先命令"
    ],
    "correctIndex": 0,
    "explanation": "用 && 连接的顺序 shell 命令按书写顺序 1 在 2 前运行与打印。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.cwd());\n```\nshell 位于 project/sub 时经 task 调用。任务的程序以什么为当前工作目录？",
    "options": [
      "总是包含 deno.json 的文件夹",
      "project/sub——调用目录，被任务命令继承",
      "总是用户主目录",
      "即使成员任务也是工作区根"
    ],
    "correctIndex": 1,
    "explanation": "被生成的任务进程继承 shell 当前目录，这里是 project/sub。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```ts\n// main\nworker.postMessage(41);\n// worker\nself.onmessage = (e) => self.postMessage(e.data + 1);\n```\nMain 的 onmessage 收到什么？",
    "options": [
      "41 原样回显",
      "42——worker 以递增值回复",
      "undefined，因为数字不能 post",
      "它抛错，因为 postMessage 需要对象"
    ],
    "correctIndex": 1,
    "explanation": "worker 给收到的克隆数字加一，把 42 发回 main。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```ts\nconst w = new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' });\n```\n在普通 `deno run main.ts`（无标志）下运行。实例化时发生什么？",
    "options": [
      "它立即抛错，因为 worker 总是需要 --allow-all",
      "它在所有情况下自动继承每个标志，包括 --allow-all",
      "worker 以默认/继承的限制启动，其特权操作尝试取决于其权限选项；创建它本身不是 --allow-all 授权",
      "它同步在主线程运行 w.ts"
    ],
    "correctIndex": 2,
    "explanation": "实例化本身是平常的；内部特权遵循 worker 配置的 permissions 选项。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "```ts\n// worker\nself.onmessage = (e) => { e.data.n = 99; };\n```\nMain 经 postMessage 发送 { n: 1 }。之后 main 的原对象是什么？",
    "options": [
      "{ n: 99 }——对象跨线程按引用共享",
      "被发送冻结/密封",
      "被清空，因为发送转移了所有权",
      "仍是 { n: 1 }——消息被结构化克隆，因此 worker 的修改触不到 main 的副本"
    ],
    "correctIndex": 3,
    "explanation": "消息跨线程边界被克隆，因此 worker 的修改触不到 main 的对象。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```ts\nw.terminate();\nconsole.log('after');\n```\nworker 在紧循环中计算时。发生什么？",
    "options": [
      "worker 被突兀停止，'after' 在主线程打印；worker 无机会清理",
      "worker 完成循环，回复，然后停止",
      "它抛错，因为忙碌的 worker 无法终止",
      "Main 阻塞直到 worker 下次让出"
    ],
    "correctIndex": 0,
    "explanation": "terminate() 立即停止忙碌的 worker，main 的下一行照常运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```ts\n// worker after some awaited delay\nself.onmessage = () => {};\n```\n在该注册执行前 main 发消息。可能怎样？",
    "options": [
      "Deno 保证永久排队直到处理器出现",
      "消息可能错过/被丢弃，因为尚未注册监听器——应在发出就绪信号前注册处理器",
      "那种情况下 main 的 postMessage 同步抛错",
      "worker 注册后重放全部消息"
    ],
    "correctIndex": 1,
    "explanation": "迟注册 onmessage 与传入消息竞速，消息可能在监听器存在前丢失。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```ts\nconst ch = new BroadcastChannel('room');\nch.postMessage('hi');\n```\n在 worker 中，主线程也监听 'room'。main 收到什么？",
    "options": [
      "什么都不收到——通道只在两个 worker 间工作",
      "发送它的 worker 回显回自身消息",
      "'hi'——BroadcastChannel 投递给订阅同名通道的其他上下文",
      "它抛错，因为 BroadcastChannel 是浏览器专有"
    ],
    "correctIndex": 2,
    "explanation": "BroadcastChannel 把 'hi' 投递给 main，因为两上下文都订阅了 'room'。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```ts\nconst s = new SharedArrayBuffer(4);\nnew Int32Array(s)[0] = 7;\nconsole.log(new Int32Array(s)[0]);\n```\n在一个 worker 中。打印什么？",
    "options": [
      "0——SharedArrayBuffer 视图是副本",
      "它抛错，因为 SAB 在 Deno 中总是需要特殊标志",
      "undefined，因为 Int32Array 不能查看 SAB",
      "7——共享缓冲区持有其他线程也能看到的值"
    ],
    "correctIndex": 3,
    "explanation": "SharedArrayBuffer 是真正共享的，因此写入的 7 经新视图读回。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```ts\n// worker\nself.close();\nconsole.log('unreachable?');\n```\nself.close() 做什么？",
    "options": [
      "它终止 worker 脚本本身；该 worker 中其后代码不作正常流程运行",
      "它关闭主线程到此 worker 的句柄",
      "它在 Deno worker 中是无操作的占位符",
      "它先冲刷并关闭所有打开文件"
    ],
    "correctIndex": 0,
    "explanation": "self.close() 结束 worker 自身脚本执行，因此后续语句不运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```ts\nworker.onerror = (e) => console.log('main caught', e.message);\n```\nworker 抛 new Error('boom')。main 中打印什么？",
    "options": [
      "什么都不打印，因为 worker 错误只出现在 worker 自身控制台",
      "'main caught boom'（错误事件的消息）——Worker 对象上的 onerror 是主线程通道",
      "主进程在处理运行器运行前崩溃",
      "Deno 本身只向 stderr 打印 'boom'"
    ],
    "correctIndex": 1,
    "explanation": "main 中 Worker 对象的 onerror 收到未捕获错误的消息 'boom'。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```ts\nconst buf = new Uint8Array([1, 2]);\nworker.postMessage({ buffer: buf }, [buf.buffer]);\nconsole.log(buf[0]);\n```\n转移后 main 的 buf[0] 读到什么？",
    "options": [
      "1——转移复制缓冲区并保留原值完整",
      "postMessage 时抛错",
      "undefined——底层缓冲区被转移（中和）给 worker，使 main 视图分离",
      "0，因为被转移缓冲区的就地清零"
    ],
    "correctIndex": 2,
    "explanation": "转移缓冲区使发送者侧分离，使 main 中 buf[0] 为 undefined。",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.get('PORT'));\n```\n以 `deno run --allow-env main.ts` 运行且 shell 中 PORT=3000。打印什么？",
    "options": [
      "3000 作为数字，自动解析",
      "undefined，因为 env 值需要 --env-file",
      "'3000'——来自环境的字符串",
      "PermissionDenied，因为 --allow-env 需要范围列表"
    ],
    "correctIndex": 2,
    "explanation": "环境值是字符串，因此 PORT 在 env 授权下读回为 '3000'。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.get('SECRET') ?? 'unset');\n```\n仅带 `--allow-env=PORT` 运行，shell 中 SECRET 未设置。发生什么？",
    "options": [
      "'unset' 打印，因为缺失变量绕过权限限定",
      "它照样打印 shell 的 SECRET，因为限定只是建议性的",
      "它打印 'PORT' 作为回退名称",
      "读取 SECRET 时 PermissionDenied——限定只覆盖 PORT，因此 ?? 默认从不适用"
    ],
    "correctIndex": 3,
    "explanation": "只限定到 PORT 意味着 SECRET 读取在 ?? 回退适用前被拒绝。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.has('MISSING'));\n```\n带 --allow-env 且 MISSING 未设置。打印什么？",
    "options": [
      "false",
      "undefined，因为 has() 镜像 get() 的缺失哨兵",
      "它对缺失名称抛 NotFound",
      "'' 空字符串"
    ],
    "correctIndex": 0,
    "explanation": "has() 直接回答存在性，对未设置名称返回 false。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```ts\nDeno.env.set('X', '1');\nconsole.log(Deno.env.get('X'));\n```\n在 --allow-env 下。打印什么？",
    "options": [
      "undefined——set 只影响子进程",
      "'1'——进程内先 set 后 get",
      "它抛错，因为 env 启动后只读",
      "'X'——set 存名称而非值"
    ],
    "correctIndex": 1,
    "explanation": "set() 写入进程环境，因此立即的 get() 返回 '1'。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof (Deno.env.get('PORT') ?? '8000'));\n```\nPORT 未设置且带 --allow-env。打印什么？",
    "options": [
      "'undefined'，因为 get 失败时 ?? 产生 undefined",
      "'number'，因为 deno 解析数字默认",
      "'string'——回退默认也是字符串",
      "typeof 运行前抛 NotFound"
    ],
    "correctIndex": 2,
    "explanation": "查找回退与缺失值都保持字符串/undefined，因此 typeof 是 'string'。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```bash\nPORT=8080 deno run --allow-env main.ts\n```\n其中 main.ts 记录 Deno.env.get('PORT')。打印什么？",
    "options": [
      "undefined——内联赋值需要 .env 文件",
      "只在 POSIX shell 打印；Deno 忽略内联 env",
      "PermissionDenied，因为内联变量绕过 --allow-env",
      "'8080'——内联 shell 赋值供给 Deno 进程环境"
    ],
    "correctIndex": 3,
    "explanation": "内联 shell 赋值在程序之前，落入其环境供 Deno.env 读取。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.toObject().CI);\n```\n在 `--allow-env=CI` 下且 shell 中 CI=true。打印什么？",
    "options": [
      "'true'——toObject() 在该授权下反映限定变量（未限定的变量可能按授权缺席）",
      "undefined——toObject() 完全忽略限定授权",
      "在 toObject() 调用本身抛 PermissionDenied",
      "'CI'——返回键而非值"
    ],
    "correctIndex": 0,
    "explanation": "toObject() 只反映 env 授权暴露的变量，包括此限定下的 CI。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```bash\ndeno run --env-file=.staging --allow-env main.ts\n```\n.staging 设 MODE=staging 且 main 记录 Deno.env.get('MODE')。打印什么？",
    "options": [
      "undefined——--env-file 只影响 deno task，不影响 deno run",
      "'staging'——env 文件的值被加载进进程环境",
      "它因 .staging 无 .env 后缀而抛错",
      "'MODE'，因为文件只加载键"
    ],
    "correctIndex": 1,
    "explanation": "--env-file=.staging 加载该文件条目，因此 MODE 读为 'staging'。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```ts\nDeno.env.set('MODE', 'prod');\nconsole.log(Deno.env.get('MODE'));\n```\n在 `--allow-env=MODE` 下，shell 中 MODE=dev。打印什么？",
    "options": [
      "'dev'——继承的 shell 值胜过 set()",
      "它抛错，因为 MODE 被限定只读",
      "'prod'——set 在进程内覆盖继承的 shell 值",
      "两值拼接为 'devprod'"
    ],
    "correctIndex": 2,
    "explanation": "set() 在进程内胜过继承的 shell 值 dev。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```bash\nDENO_DIR=/tmp/ci-cache deno cache main.ts\n```\n这改变了什么？",
    "options": [
      "它自动把工作目录改为 /tmp/ci-cache",
      "它禁用缓存，使依赖每次运行重新下载",
      "除非 deno.json 设 dir 字段否则被忽略",
      "Deno 在此及带该 env 的后续运行，把模块缓存存于/用 /tmp/ci-cache 下"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR 重定向 Deno 保存缓存的位置，这里本次运行操作用 /tmp/ci-cache。",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```ts\nconst x: string = 42;\nconsole.log(x);\n```\n以普通 `deno run main.ts` 运行。发生什么？",
    "options": [
      "它打印 42，因为类型被擦除而不检查",
      "它经运行时强制把 '42' 作为字符串打印",
      "它打印 undefined，因为 x 连同其类型被擦除",
      "执行前类型检查失败（运行默认检查）；程序不打印 42"
    ],
    "correctIndex": 3,
    "explanation": "运行时默认检查在错误类型值执行或打印前使构建失败。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```ts\nconst s: string = 42;\nconsole.log(s);\n```\n以 `deno run --no-check main.ts` 运行。打印什么？",
    "options": [
      "42——跳过检查，值原样运行",
      "类型错误，因为 --no-check 只影响 deno check",
      "由检查器字符串化的 '42'",
      "它抛错，因为 --no-check 禁止记录错误类型变量"
    ],
    "correctIndex": 0,
    "explanation": "跳过检查让 JavaScript 值 42 即使带标注也能运行并打印。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "```ts\n// @ts-check\nlet v: string = 'a';\nv = 42;\n```\n在 add.js 中，然后 `deno check add.js`。发生什么？",
    "options": [
      "无事发生：JS 文件永不检查，即使有 @ts-check",
      "它报告重新赋值的类型错误——@ts-check 让 JS 文件选择加入检查",
      "它改写文件移除 @ts-check",
      "只有同时传入 --allow-all 才失败"
    ],
    "correctIndex": 1,
    "explanation": "@ts-check 让 JS 文件选择加入检查，因此无效重新赋值被报告。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```ts\n// @ts-expect-error\nconst x: string = 42;\nconsole.log('ran');\n```\n`deno check` 对该文件做什么？",
    "options": [
      "无论如何都以 'unused @ts-expect-error directive' 失败",
      "失败，因为 @ts-expect-error 在 Deno 中被禁",
      "通过（无错误），因为指令预期并抑制那个特定错误",
      "它抑制整个文件的所有错误"
    ],
    "correctIndex": 2,
    "explanation": "预期的错误存在，因此指令合法地抑制它，检查通过。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```ts\n// @ts-expect-error\nconst x: string = 'fine';\nconsole.log(x);\n```\n然后 `deno check`。发生什么？",
    "options": [
      "静默通过，如 @ts-ignore 一样",
      "只在运行时报错，检查时不报",
      "什么都不打印，因为该行被移除",
      "报错：指令未用，因为没有错误可抑制"
    ],
    "correctIndex": 3,
    "explanation": "未用的 @ts-expect-error 本身是错误，因为无可抑制的东西。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```ts\nimport type { User } from './types.ts';\nconst u: User = { id: 1 };\nconsole.log(u.id);\n```\ntypes.ts 在运行时加载什么？",
    "options": [
      "类型导入什么都不加载——它被擦除；只有值代码运行",
      "types.ts 如普通导入一样为其副作用执行",
      "types.ts 必须在运行时存在，否则程序无法加载",
      "通过网络作为声明获取 types.ts"
    ],
    "correctIndex": 0,
    "explanation": "import type 完全被擦除，因此 types.ts 不贡献运行时加载或副作用。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```ts\nclass C { #secret = 42; reveal() { return this.#secret; } }\nconsole.log(new C().reveal());\n```\n在 deno run 下的 .ts 文件中。打印什么？",
    "options": [
      "它抛错，因为私有字段需要 --unstable 标志",
      "42——#private 字段是标准 JS/TS，正常运行",
      "undefined，因为 #secret 是仅类型语法",
      "每次运行检查时都报类型错误"
    ],
    "correctIndex": 1,
    "explanation": "#private 字段是普通 JS/TS 特性，在 deno run 下正常运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```ts\nexport const cfg = { port: 8000 } as const;\ntype P = typeof cfg.port;\nconst p: P = 8000;\nconsole.log(p);\n```\n在 deno check 下。p 如何对待？",
    "options": [
      "拒绝：P 放宽为 number，字面量 8000 不可赋给它",
      "拒绝，因为 as const 使 port 只读不可读",
      "接受：多亏 const 断言，P 是字面量类型 8000",
      "只有 --no-check 时才接受"
    ],
    "correctIndex": 2,
    "explanation": "const 断言把字面量类型 8000 固定下来，因此赋值满足它。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "```ts\nclass P { constructor(private x: number) {} get() { return this.x; } }\nconsole.log(new P(3).get());\n```\n在 deno run 下。打印什么？",
    "options": [
      "它抛错，因为参数属性是可擦除语法违规",
      "undefined，因为私有参数只是类型",
      "检查错误，要求总是显式字段",
      "3——参数属性由 Deno 的 TS 流水线转译/发出"
    ],
    "correctIndex": 3,
    "explanation": "参数属性被转译为显式字段加赋值，因此 get() 返回 3。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```bash\ndeno check main.ts\n```\n其中 main.ts 有效但导入 './missing.ts'。退出行为？",
    "options": [
      "非零：检查在解析缺失模块时失败，不执行程序",
      "零，因为检查忽略导入",
      "它运行 main.ts 看是否真需要该导入",
      "零加警告，因为缺失导入只是运行时的问题"
    ],
    "correctIndex": 0,
    "explanation": "缺失导入在检查时使图解析失败，以非零退出而不执行代码。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```ts\nimport { assertEquals } from 'jsr:@std/assert@1';\n```\n'@1' 配置什么？",
    "options": [
      "大版本范围：满足该主版本的 @std/assert 最新 1.x",
      "确切固定到 1.0.0，不允许补丁",
      "包的第一个子路径导出",
      "解析器忽略的构建号"
    ],
    "correctIndex": 0,
    "explanation": "@1 选择主版本 1 内最新兼容发布，而不是某个确切补丁发布。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```bash\ndeno publish --dry-run\n```\n它做什么？",
    "options": [
      "上传一小时后自动过期的测试版本",
      "运行发布检查（类型/lint/元数据/干运行验证）而不上传任何东西",
      "从本地配置删除该包版本",
      "打印该包的 npm 注册表页面"
    ],
    "correctIndex": 1,
    "explanation": "--dry-run 在本地执行发布验证，不上传任何版本。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```json\n{ \"name\": \"@scope/pkg\", \"version\": \"0.1.0\" }\n```\n无 exports 字段，然后 `deno publish`。发生什么？",
    "options": [
      "它自动猜测 main.ts 为入口并发布",
      "它把文件夹中一切都作为 exports 发布",
      "发布验证失败，因为可发布的包必须声明其 exports",
      "它只在消费者导入时报错，发布时不报"
    ],
    "correctIndex": 2,
    "explanation": "缺失 exports 使验证失败，因为消费者将无已声明入口点可导入。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "```ts\nimport { x } from './util';\n```\n位于为 JSR 准备的包内（磁盘上只有 util.ts）。发布/检查结果？",
    "options": [
      "发布自动把它改写为 './util.ts'",
      "JSR 消费者在安装时从其当前目录解析它",
      "它发布正常，因为 JSR 在服务端添加扩展名",
      "它解析失败：相对说明符需要显式扩展名，JSR 发布强制模块图有效"
    ],
    "correctIndex": 3,
    "explanation": "无扩展名的裸相对说明符无法解析，发布强制有效封闭的图。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "```bash\ndeno add jsr:@std/async\n```\n在全新 Deno 项目中更新什么？",
    "options": [
      "deno.json 的 imports（或选定的说明符位置）获得 jsr:@std/async 映射，其后解析/锁更新",
      "创建 package.json dependencies 条目",
      "npm 复制进 node_modules/@std/async",
      "只有 shell 历史记录该命令"
    ],
    "correctIndex": 0,
    "explanation": "deno add 把 jsr: 说明符记录在项目配置中供解析器使用。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```ts\nimport { a } from 'jsr:@std/assert@0';\nimport { b } from 'jsr:@std/assert@1';\n```\n加载什么？",
    "options": [
      "一个共享实例，因为包名胜过版本",
      "两个大版本作为独立模块实例：0.x 与 1.x 的主版本范围说明符独立解析",
      "错误：同一包两个版本被禁",
      "只有第一次导入加载；第二次被去重到它"
    ],
    "correctIndex": 1,
    "explanation": "不同主版本范围在同一程序中解析为独立版本与模块实例。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "```bash\ndeno publish\n```\n对导出有慢速/推断复杂类型的包。发生什么？",
    "options": [
      "它发布更快，因为推断类型更早上传",
      "它自动把类型转换成 any",
      "发布因慢类型错误失败/警告，要求导出上有显式类型标注",
      "JSR 存储该包但为消费者剥离其类型"
    ],
    "correctIndex": 2,
    "explanation": "慢类型导出使发布检查失败，直到显式标注使类型快速且可命名。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "```ts\nconst data = await Deno.readTextFile('./data.txt');\n```\n位于已发布包顶层，读取仓库相对文件。作为 JSR 消费者导入时，问题是什么？",
    "options": [
      "JSR 自动把 data.txt 嵌入消费者缓存",
      "它可工作，因为 JSR 把相对路径改写为包 URL",
      "已发布包完全禁止顶层 await",
      "顶层代码在消费者上下文/当前目录与权限下运行，因此仓库相对读取对消费者损坏或被拒绝"
    ],
    "correctIndex": 3,
    "explanation": "导入时仓库相对读取在消费者当前目录/权限下运行，因此作为库会损坏。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```json\n{ \"name\": \"@scope/pkg\", \"version\": \"1.0.0\", \"exports\": { \".\": \"./mod.ts\" } }\n```\n消费者做 `import { x } from 'jsr:@scope/pkg'`。加载什么？",
    "options": [
      "经包 '.' 导出加载 mod.ts——已声明的公开入口点",
      "仓库 package.json 的 main 字段",
      "包根最大的 .ts 文件",
      "消费者在无斜杠说明符后命名的任意文件"
    ],
    "correctIndex": 0,
    "explanation": "'.' 导出把 mod.ts 命名为包入口，裸作用域导入加载它。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "```bash\ndeno publish --dry-run\n```\n在缺失 exports 字段的包中。输出行为如何？",
    "options": [
      "它成功并打印预期包的预览 URL",
      "它在验证期间报告缺失/无效 exports 问题，不上传",
      "它静默为干运行添加默认 exports 字段",
      "它照样上传，因为干运行跳过验证"
    ],
    "correctIndex": 1,
    "explanation": "验证在干运行中也报告缺失 exports 问题，同时不上传任何东西。",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```bash\ndeno run --inspect-brk --allow-read main.ts\n```\n启动时发生什么？",
    "options": [
      "程序正常运行，DevTools 后来再附加",
      "用户代码运行前执行暂停，直到调试器附加（检查器端点打印出来供 DevTools）",
      "失败，因为 --inspect-brk 不能与 --allow-read 组合",
      "它打印覆盖率并退出，不运行 main.ts"
    ],
    "correctIndex": 1,
    "explanation": "--inspect-brk 在启动/main.ts 执行前停住，直到调试器附加。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```bash\ndeno test --coverage\n```\n然后 `deno coverage`。第二条命令供什么？",
    "options": [
      "用覆盖率阈值再次运行测试",
      "删除原始覆盖率数据文件",
      "把测试运行收集的覆盖率渲染成人/CI 报告",
      "自动把覆盖率上传到托管服务"
    ],
    "correctIndex": 2,
    "explanation": "deno coverage 把已收集原始数据渲染成测试运行之后的报告。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "```ts\n// failing assertion inside util.ts:12, called from main.ts:3\n```\n栈跟踪指向 util.ts 第 12 行。这告诉你什么？",
    "options": [
      "bug 必然在 main.ts，因为跟踪总是责怪调用者",
      "util.ts 第 12 行是转译 JS，与磁盘源码无关",
      "Deno 跟踪从不包含调用者帧",
      "抛错代码在 util.ts；main.ts:3 是调用者帧——两者都在完整跟踪中出现"
    ],
    "correctIndex": 3,
    "explanation": "顶帧把抛错定位到 util.ts，而 main.ts:3 作为其调用者被保留。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```bash\ndeno cache --reload=false main.ts\n```\n离线清除缓存后、带远程导入。什么诊断最先有用？",
    "options": [
      "deno info（模块图/缓存状态）确认缺什么，然后在期望加载前恢复网络/缓存",
      "deno publish 重新上传依赖",
      "deno fmt 修复导入说明符",
      "带 --allow-all 重跑以绕过网络限制"
    ],
    "correctIndex": 0,
    "explanation": "在责怪说明符前，deno info 展示图需要什么及缓存现状。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```bash\ndeno coverage --lcov ./cov.lcov\n```\n在 `deno test --coverage` 之后。.lcov 文件供什么？",
    "options": [
      "Deno 本身从覆盖率数据重跑测试",
      "消费 lcov 格式覆盖率报告的 CI/工具（上传字段、徽章、门控）",
      "类型检查器下次跳过被覆盖文件",
      "浏览器直接打开的 HTML 覆盖率页面"
    ],
    "correctIndex": 1,
    "explanation": "lcov 报告是供 CI 上传、门控与仪表盘的机器可消费覆盖率。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```bash\ndeno run --inspect=127.0.0.1:9229 main.ts\n```\n该标志选择什么？",
    "options": [
      "只选 worker 的调试器端口，不是主线程",
      "检查器之外的覆盖率输出端口",
      "DevTools 连接的检查器监听地址/端口（这里回环 9229）",
      "禁用检查器并打印假端点"
    ],
    "correctIndex": 2,
    "explanation": "标志形式把检查器监听固定到回环端口 9229 供 DevTools 定位。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "```ts\nDeno.test('x', () => { /* breakpoint set inside callback */ });\n```\n在 VS Code Deno 调试会话下。断点何时停止？",
    "options": [
      "仅所有测试完成后，作为事后分析",
      "从不，因为测试不能调试",
      "仅当测试文件同时是入口点时",
      "该测试回调在测试运行期间执行时，在那里暂停会话"
    ],
    "correctIndex": 3,
    "explanation": "测试回调内的调试器断点在 Deno.test 运行期间执行该回调时触发。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```bash\ntwo workers spawn while debugging with --inspect\n```\n在 chrome://inspect 中预期……",
    "options": [
      "worker 的独立目标/会话与主目标并列，各自可检查",
      "总共只有一个目标，所有线程共享不分离",
      "除非用了 --inspect-brk 否则无 worker 目标",
      "worker 目标只在它们调用 postMessage 后出现"
    ],
    "correctIndex": 0,
    "explanation": "每个 worker 在 chrome://inspect 中都有自己与主目标并列的检查目标。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```bash\ndeno test --coverage=./cov --clean\n```\n--clean 对覆盖率运行做什么？",
    "options": [
      "运行后删除测试文件",
      "收集新结果前清除输出位置中先前的覆盖率数据",
      "移除模块缓存以强制重新下载",
      "跳过上次运行通过的测试"
    ],
    "correctIndex": 1,
    "explanation": "--clean 清除陈旧覆盖率输出，使新运行数据从空白开始。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```ts\nconsole.log('handler hit');\nreturn new Response('ok');\n```\n位于有请求但无日志的 Deno.serve 处理器内。可能原因？",
    "options": [
      "Deno 处理器内禁用 console.log",
      "请求成功时绕过处理器",
      "该处理器代码路径不是为请求服务的（路由分支错误/缺失），或输出在别处被缓冲——日志语句根本未为该请求执行",
      "Deno.serve 记录需要 --allow-hrtime"
    ],
    "correctIndex": 2,
    "explanation": "无日志意味着该日志行从未为请求执行，指向处理器路由问题。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.args);\n```\n以 `deno run main.ts a b` 运行。打印什么？",
    "options": [
      "`[ 'main.ts', 'a', 'b' ]`，包含脚本名",
      "`[]`，因为参数需要先用解析库",
      "`[ 'a', 'b' ]`——脚本后的位置参数落入 Deno.args",
      "它抛错，因为 Deno.args 需要 --allow-env"
    ],
    "correctIndex": 2,
    "explanation": "脚本名之后的参数按序填充 Deno.args，不包含脚本名本身。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```ts\nconsole.log('hi');\nDeno.exit(3);\nconsole.log('bye');\n```\n输出与退出码是什么？",
    "options": [
      "打印 'hi' 和 'bye'，然后自然终止时以 3 退出",
      "什么都不打印并以 0 退出，因为 exit 冲刷掉 stdout",
      "它抛异常而不是退出",
      "打印 'hi'，以代码 3 退出，'bye' 从不打印"
    ],
    "correctIndex": 3,
    "explanation": "exit(3) 立即以代码 3 终止，因此随后日志行从不运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```ts\nconst out = await new Deno.Command('echo', { args: ['hi'] }).output();\nconsole.log(new TextDecoder().decode(out.stdout).trim());\n```\n在 --allow-run 下。打印什么？",
    "options": [
      "hi",
      "echo hi，包含词 echo 作为程序输出",
      "undefined，因为 output() 只返回退出码",
      "它抛错，因为 stdout 是流而非字节"
    ],
    "correctIndex": 0,
    "explanation": "output() 捕获 echo 的 stdout 字节，解码裁剪后就只剩 'hi'。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```ts\nconsole.log(import.meta.main);\n```\n在入口文件，以及它导入的助手中的相同表达式。打印什么？",
    "options": [
      "两者都 false，因为 main 只适用于 worker",
      "入口中 true，助手中 false",
      "两者都 true，因为整个图共享入口地位",
      "两者都 undefined，除非手动赋值"
    ],
    "correctIndex": 1,
    "explanation": "只有入口模块看到 import.meta.main 为 true；被导入的助手看到 false。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "```ts\nsetInterval(() => console.log('tick'), 60000);\nconsole.log('setup done');\n```\n顶层代码完成之后发生什么？",
    "options": [
      "进程在 'setup done' 后立即退出",
      "它因未清除间歇器报错退出",
      "'setup done' 打印，但进程保持存活（活间歇器让循环每分钟记录 'tick'）",
      "顶层代码结束时自动清除间歇器"
    ],
    "correctIndex": 2,
    "explanation": "活间歇器是待定工作，让循环（和进程）无限运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.version.deno.split('.')[0]);\n```\n在 Deno 2.x 上。打印什么？",
    "options": [
      "无引号数字 2",
      "'deno'——名称的第一个点段",
      "它抛错，因为 version.deno 是对象",
      "'2'——作为字符串的主版本段"
    ],
    "correctIndex": 3,
    "explanation": "在第一个点处切分版本字符串，得到主版本 '2'。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```ts\nconst cmd = new Deno.Command('echo', { args: ['hi'] });\nconst out = await cmd.output();\nconsole.log(out.code, out.success);\n```\n打印什么？",
    "options": [
      "`0 true`——clean echo 的退出码零与成功真",
      "`undefined undefined`，因为 output() 隐藏状态",
      "`1 false`，因为 Deno 中找不到 echo",
      "它抛错，因为 Command 需要 node:child_process 而非它"
    ],
    "correctIndex": 0,
    "explanation": "成功的 echo 经 Command 的 output 对象报告 code 0 与 success true。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```ts\nDeno.serve(() => new Response('ok'));\nconsole.log('serving');\n```\n带 --allow-net。此进程何时终止？",
    "options": [
      "打印 'serving' 后随顶层代码结束立即退出",
      "它持续作为服务器运行直到被杀死/关停；监听服务器是让循环存活的待定工作",
      "第一个请求完成时它退出",
      "一个事件循环轮次无请求后它退出"
    ],
    "correctIndex": 1,
    "explanation": "监听服务器计为待定工作，因此进程一直服务直到外部停止。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof Deno.exit);\n```\n打印什么？",
    "options": [
      "'object'，因为 Deno.exit 本身是命名空间",
      "'undefined'，直到传入不稳定标志",
      "'function'——exit 是 Deno 命名空间上的可调用项",
      "默认标志下抛 PermissionDenied"
    ],
    "correctIndex": 2,
    "explanation": "Deno.exit 是命名空间对象上的普通可调用函数。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```ts\nconst p = await new Deno.Command('false').output();\nconsole.log(p.code, p.success);\n```\n打印什么？",
    "options": [
      "它抛错，因为 output() 在非零退出时拒绝",
      "`0 true`，因为 false 被当作无操作",
      "`undefined false`，因为代码被隐藏",
      "`1 false`——失败命令的代码浮现而 output() 不抛错"
    ],
    "correctIndex": 3,
    "explanation": "失败命令经 output() 浮现 code 1 与 success false，而不是抛错。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```bash\ndeno eval \"1+2\"\n```\n打印什么？",
    "options": [
      "'1+2' 被字面回显，求值无",
      "报错，因为 eval 需要文件参数",
      "什么都不打印，因为 eval 只运行带副作用的语句",
      "3——表达式被求值，其值被打印"
    ],
    "correctIndex": 3,
    "explanation": "eval 求值表达式 1+2 并打印其值 3。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```bash\ndeno cache main.ts\n```\n部署前。它完成什么？",
    "options": [
      "把 main.ts 的图获取/类型检查进缓存，使后续运行/离线启动复用它，不执行 main.ts",
      "运行 main.ts 一次并丢弃其输出",
      "把 main.ts 编译为名为 main 的二进制",
      "删除超过一天的陈旧缓存条目"
    ],
    "correctIndex": 0,
    "explanation": "缓存预取并检查图，使部署与冷启动无需下载。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```bash\ndeno run --allow-net server.ts --port 9000\n```\n程序从何处读取 9000……",
    "options": [
      "deno.json 的 server.port 字段，由 --port 自动创建",
      "Deno.args（脚本名之后的一切都是程序参数，由程序自身解析）",
      "--allow-net 标志值，它兼作端口",
      "deno run 从 --port 设置的环境变量 PORT"
    ],
    "correctIndex": 1,
    "explanation": "server.ts 之后的标记是程序参数，因此应用自身从 Deno.args 解析端口。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```bash\ndeno check main.ts\n```\n因类型错误以 1 退出。`deno run main.ts` 对同一文件会……",
    "options": [
      "正常运行，因为 run 从不做类型检查",
      "只运行错误行之前的语句",
      "同样以默认运行前类型检查失败（除非用 --no-check），因此不执行有错代码",
      "提示交互修复类型错误"
    ],
    "correctIndex": 2,
    "explanation": "run 默认也做类型检查，因此没有 --no-check 时同一类型错误阻止执行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```bash\ndeno init my-app\n```\n创建的 my-app 通常含……",
    "options": [
      "package-lock.json 与 node_modules 树",
      "只有空文件夹加 .git 目录",
      "可直接发布的编译二进制",
      "入门入口文件（main.ts）与 deno.json 配置（脚手架内容可随模板/版本而异）"
    ],
    "correctIndex": 3,
    "explanation": "init 放下常规入门文件，如 main.ts 与 deno.json。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```bash\ndeno compile --output app main.ts\n```\n然后在无 Deno 的机器上运行 ./app。发生什么？",
    "options": [
      "独立可执行文件运行（它嵌入运行时/脚本），受编译调用中烘焙的权限约束",
      "失败，要求先安装 Deno",
      "在编辑器打开 main.ts，因为需要源码",
      "首次运行时自动下载 Deno"
    ],
    "correctIndex": 0,
    "explanation": "编译二进制嵌入 Deno，因此可在无 Deno 安装的机器上运行。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```bash\ndeno test --no-check\n```\n跳过……",
    "options": [
      "名称含 'check' 的测试运行",
      "测试文件的类型检查，直接运行已转译测试",
      "测试期间的权限提示",
      "_test 文件的测试发现模式"
    ],
    "correctIndex": 1,
    "explanation": "--no-check 跳过测试运行的类型检查，直接执行已转译测试。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```bash\ndeno --version\n```\n为……打印版本",
    "options": [
      "仅 deno CLI 版本，一行",
      "deno.lock 中每个依赖",
      "deno 本身以及捆绑的 V8 与 TypeScript 版本",
      "操作系统内核与 CPU 型号"
    ],
    "correctIndex": 2,
    "explanation": "--version 报告此安装捆绑的 deno、V8 与 TypeScript 版本。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```bash\ndeno install --global -n greet https://example.com/greet.ts\n```\n然后在 shell 输入 `greet hello` 做什么？",
    "options": [
      "运行 deno.json 中仓库的 greet 任务",
      "把 greet.ts 下载进当前工作目录并执行一次",
      "报错因为全局安装需要 package.json bin 字段",
      "以 `greet` 命令运行已安装的 greet 脚本，'hello' 为其参数"
    ],
    "correctIndex": 3,
    "explanation": "全局安装把 'greet' 注册到 PATH，因此调用它以其参数运行脚本。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```bash\ndeno upgrade\n```\n用户 DENO_DIR 只读时运行。结果如何？",
    "options": [
      "它失败写入新二进制/缓存到那里，报告 I/O/权限错误，而不是静默成功",
      "它回退到当前工作目录照样升级",
      "它部分升级并把 deno.json 标记为损坏",
      "它成功，因为升级完全忽略 DENO_DIR"
    ],
    "correctIndex": 0,
    "explanation": "把升级二进制写进只读 DENO_DIR 以权限/IO 错误失败。",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```bash\ndeno add jsr:@std/fs\n```\n在全新项目中。更新什么？",
    "options": [
      "deno.json imports 获得到 jsr: 说明符的 @std/fs 映射（其后锁解析跟随）",
      "package.json 获得 dependencies 条目",
      "npm 解出 node_modules/@std/fs",
      "立即创建 vendor/ 文件夹"
    ],
    "correctIndex": 0,
    "explanation": "deno add 把 @std/fs 的 jsr: 映射写入 deno.json imports 供后续解析。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```ts\nimport { assertEquals } from '@std/assert';\n```\n导入映射为 `@std/assert -> jsr:@std/assert@1` 且锁文件固定 1.0.5，在全新克隆上。解析哪个版本？",
    "options": [
      "今天 @std/assert 的最新版（任意主版本）",
      "@1 主版本范围内锁文件的 1.0.5",
      "恰好 1.0.0，忽略锁文件",
      "在克隆上重跑 deno add 前报错"
    ],
    "correctIndex": 1,
    "explanation": "全新克隆上锁文件的确切 1.0.5 固定在导入映射的 @1 主版本范围内胜出。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "```bash\n# network unavailable, deps previously cached\ndeno run main.ts\n```\n若完整图已缓存，会发生什么？",
    "options": [
      "失败，因为运行总是重新验证远程模块",
      "提示把 deno vendor 作前置条件运行",
      "在无未触发 reload/refetch 时，无网络从缓存运行",
      "静默切换到 node_modules 副本"
    ],
    "correctIndex": 2,
    "explanation": "已缓存模块无需获取，因此完整已缓存的图可离线运行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```ts\nimport React from 'react';\n```\n导入映射为 `'react' -> 'npm:react@18'`。加载什么？",
    "options": [
      "JSR 中字面名为 react 的不存在注册表包",
      "导入者文件夹中的本地文件 ./react.ts",
      "失败，因为无 package.json 时裸 'react' 被禁",
      "经 Deno 的 npm 兼容加载 npm React 18 包，按 nodeModules 设置缓存/实体化"
    ],
    "correctIndex": 3,
    "explanation": "导入映射把裸 'react' 改写为 npm:react@18 目标，由 Deno 加载。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```bash\n# deno.lock hand-edited to a bogus hash\ndeno run main.ts\n```\n接下来通常发生什么？",
    "options": [
      "解析/完整性验证失败（或锁被修复/拒绝），而不是静默信任被篡改条目",
      "Deno 执行缓存字节并静默改写哈希使其匹配",
      "什么都不变，因为哈希从不检查",
      "deno.json 从锁文件再生"
    ],
    "correctIndex": 0,
    "explanation": "错误哈希使完整性验证或锁修复失败，而不是被静默信任。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```bash\ndeno vendor\n```\n然后用 vendored 配置运行。应用依赖于什么？",
    "options": [
      "只依赖 Deno 全局缓存，如前一样",
      "依赖的本地 vendor/ 副本，而不是那些模块的远程缓存/网络",
      "运行中的本地注册表服务器",
      "package-lock.json 解析"
    ],
    "correctIndex": 1,
    "explanation": "Vendored 运行从 vendor/ 副本读取依赖源码，而不是远程缓存。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "```ts\nimport { x } from 'jsr:@std/assert@1';\n```\n在 `deno cache --reload=jsr:@std/assert@1` 之后。刷新了什么？",
    "options": [
      "整个 DENO_DIR 缓存被清除",
      "deno.json imports 被改写为新主版本",
      "该说明符的已缓存远程内容被重新获取，更新缓存（内容变化时还有锁完整性）",
      "所有 JSR 包都升级到最新主版本"
    ],
    "correctIndex": 2,
    "explanation": "重载说明符重新获取其内容，刷新缓存副本与完整性记录。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```bash\ndeno remove jsr:@std/assert\n```\n在 deno.json imports 把 '@std/assert' 映射到 jsr 的项目中。该条目会怎样？",
    "options": [
      "保留，因为 remove 只动 package.json",
      "条目在 deno.jsonc 中变成注释占位符",
      "deno.lock 整体作为副作用被删除",
      "被移除包的导入映射条目被删除（下次解析时修剪锁）"
    ],
    "correctIndex": 3,
    "explanation": "remove 从导入映射修剪该包，因此其映射条目消失。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```ts\nimport { join } from 'jsr:@std/path/join';\nconsole.log(join('a', 'b'));\n```\n打印什么（包可用时）？",
    "options": [
      "'a/b' 在 POSIX 上——路径模块用平台分隔符连接",
      "'ab' 无分隔符拼接",
      "'a\\b' 在每个平台上强制",
      "它打印说明符字符串而不是连接"
    ],
    "correctIndex": 0,
    "explanation": "@std/path join 插入 POSIX 分隔符，由 'a' 与 'b' 产生 'a/b'。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```bash\n# same specifier, remote content changed, lockfile present\ndeno run main.ts\n```\nDeno 如何应对变化的字节？",
    "options": [
      "它执行新内容并悄然更新哈希",
      "对 deno.lock 哈希的完整性验证失败，而不是静默执行被更改内容",
      "它永远回退到先前缓存副本",
      "它自动删除 deno.lock 并重新解析"
    ],
    "correctIndex": 1,
    "explanation": "变化的字节使锁文件完整性检查失败，而不是被不察觉地执行。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```json\n{ \"workspace\": { \"members\": [\"./packages/*\"] } }\n```\npackages/a 与 packages/b 各有 deno.json。根处 `deno info` 看到……",
    "options": [
      "只有 packages/a，第一个通配符匹配",
      "packages/a 与 packages/b 都作为带各自配置的工作区成员",
      "在每个内部运行 deno init 前无成员",
      "packages/ 下每个 .ts 文件都是单独成员"
    ],
    "correctIndex": 1,
    "explanation": "通配符匹配两个成员文件夹，其 deno.json 成为根处工作区成员。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```ts\nimport { b } from 'jsr:@scope/b';\n```\n在 packages/a 内，packages/b 是名为 @scope/b 的工作区成员。解析使用……",
    "options": [
      "从网络获取的 @scope/b 已发布 JSR 副本",
      "按名称猜测的相对文件 packages/b.ts",
      "本地工作区成员 packages/b（经工作区解析），而不是下载的注册表副本",
      "失败，因为成员不能相互导入"
    ],
    "correctIndex": 2,
    "explanation": "工作区解析把 @scope/b 映射到本地成员 packages/b，而不是注册表。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```bash\ndeno test\n```\n在工作区根发现……",
    "options": [
      "仅根文件夹中的测试文件",
      "仅第一个成员的测试",
      "什么都不发现，因为 test 总是逐成员运行",
      "工作区成员间的测试（视各成员文件而定），在共享根解析下运行"
    ],
    "correctIndex": 3,
    "explanation": "根 deno test 在共享解析下发现跨工作区成员的测试文件。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```json\n// member deno.json\n{ \"fmt\": { \"lineWidth\": 100 } }\n```\n根设 80。成员内 `deno fmt` 使用……",
    "options": [
      "100——成员较近配置对成员文件覆盖根",
      "80——工作区内根配置总是胜出",
      "它对冲突宽度报错",
      "合并平均的两个宽度"
    ],
    "correctIndex": 0,
    "explanation": "成员较近的 deno.json 管辖其文件，因此其 lineWidth 100 覆盖根的 80。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```bash\n# inside member packages/foo\ndeno add jsr:@std/fs\n```\n依赖落入共享锁文件处。锁更新落到……",
    "options": [
      "packages/foo/deno.lock，该成员私有",
      "工作区根 deno.lock，所有成员共享",
      "DENO_DIR 中仅该成员的新锁文件",
      "deno.json 本身，取代 imports"
    ],
    "correctIndex": 1,
    "explanation": "共享解析把锁更新写到单个根 deno.lock，供整个工作区使用。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```bash\ndeno task build\n```\n在有自身 tasks 的工作区成员文件夹内。运行什么？",
    "options": [
      "总是根的 build 任务，与当前目录无关",
      "两任务顺序运行，先成员后根",
      "该成员的 build 任务（最近成员配置），而不是同名根任务",
      "报错，因为任务不能在成员内运行"
    ],
    "correctIndex": 2,
    "explanation": "最近的成员配置提供任务，因此从成员内运行它自身的 build 任务。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```json\n{ \"workspace\": { \"members\": [\"./packages/*\"] } }\n```\n然后新增带 deno.json 的 packages/newpkg。它何时成为成员？",
    "options": [
      "只有根处重跑 deno init 后",
      "在通配符被改写显式命名它前永不",
      "只有 deno publish 注册后",
      "一旦它匹配通配符且有有效的成员 deno.json，Deno 在后续从根运行中把它当作成员"
    ],
    "correctIndex": 3,
    "explanation": "匹配通配符且有有效成员 deno.json 的文件夹在后续运行中加入通配工作区。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```bash\ndeno publish\n```\n在工作区成员内。发布什么？",
    "options": [
      "该成员包（它自身的 name/version/exports），不是一次性整个工作区",
      "工作区每个成员作为一次发布",
      "只有根包，忽略成员",
      "拒绝，因为 publish 仅限根"
    ],
    "correctIndex": 0,
    "explanation": "发布作用于当前成员包的 name、version 与 exports，而不是整个工作区。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```ts\nimport { x } from '@scope/b/sub';\n```\n成员 @scope/b 声明 exports { './sub': './src/sub.ts' }。加载什么？",
    "options": [
      "packages/b 下字面名为 sub.ts 的任意文件",
      "经成员 exports 映射，packages/b 内的 ./src/sub.ts",
      "成员根导出，因为本地忽略子路径",
      "失败，因为子路径导出只在 JSR 可用"
    ],
    "correctIndex": 1,
    "explanation": "子路径导入经成员 exports 映射解析到其 src/sub.ts 入口。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```bash\n# single app: main.ts at root, no packages/ folders\ndeno run main.ts\n```\n最简单的正确项目形态是什么？",
    "options": [
      "工作区根加一个 dummy 成员包",
      "带 scripts 的 package.json，而不是任何 deno.json",
      "根处单个 deno.json（无需工作区）配置这一个应用",
      "无缘无故用成员文件夹包裹 main.ts"
    ],
    "correctIndex": 2,
    "explanation": "单个根 deno.json 是单个独立应用最简单的正确形态。",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  }
];
