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
    "question": "在 shell 中 PORT=3000、以 `deno run --allow-env main.ts` 运行 `Deno.env.get('PORT')` 会打印……",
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
    "question": "以 `deno run main.ts a b` 运行 `console.log(Deno.args)` 打印……",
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
    "question": "在无任何标志的 `deno run main.ts` 下创建 `new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })`，实例化时发生什么？",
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
    "question": "仅带 `--allow-env=PORT` 运行代码 `Deno.env.get('SECRET')`（SECRET 未设置）会怎样？",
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
    "question": "仅带 `--allow-read` 时调用 `Deno.writeTextFile('./out.txt','hi')` 会产生什么？",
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
    "question": "`deno.json` 设置 `\"unstable\": [\"kv\"]` 且普通 `deno run main.ts` 下代码使用 `await Deno.openKv()` 会发生什么？",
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
    "question": "shell 中 CI=true 且带 `--allow-env=CI` 时，`console.log(Deno.env.toObject().CI)` 打印什么？",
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
    "question": "deno.json 为 `\"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }` 且 clean 为 `\"clean\": \"echo clean\"` 时，`deno task build` 的输出顺序是什么？",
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
    "question": "已授予 net 权限后 `await Deno.permissions.revoke({ name: 'net' })`，然后非交互运行（没有可供提示的 TTY）下 `await fetch('https://example.com')` ——fetch 做什么？",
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
    "question": "`deno test --coverage` 后运行 `deno coverage --lcov ./cov.lcov` ——.lcov 文件用于什么？",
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
    "question": "通过 `deno run main.ts` 运行的入口文件中 `console.log(import.meta.main)` 与被导入的辅助模块中分别打印什么？",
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
    "question": "deno.json compilerOptions.types=[\"node\"] 且无 @types/node 时，对 `const x: string = 42;` 运行 `deno check` ——错误仍是哪一种？",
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
    "question": "对 301 且使用 `{ redirect: 'manual' }` 时，`const r = await fetch('https://example.com/redirect', { redirect: 'manual' }); console.log(r.type, r.status)` 打印什么？",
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
    "question": "仅带 `--allow-read`（文件不存在）运行 `await Deno.writeTextFile('./x.txt', 'hi');` ——结果是什么？",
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
    "question": "shell 中已设置 PORT，main 调用 `Deno.env.get('PORT')` 时用 `deno run --allow-net main.ts` 运行 ——读取有何结果？",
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
    "question": "仅带 `--allow-net=other.com` 时 `await fetch('https://api.example.com', { headers: { 'x-token': 't' } })` ——结果是什么？",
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
    "question": "greet 为 `deno run greet.ts` 且 greet.ts 记录 Deno.args[0] 时，`deno task greet -- Ada` 打印什么？",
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
    "question": "main.ts 有 `const s: string = 42; console.log(s)` 时，`deno run --no-check main.ts` 打印什么？",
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
    "question": "仅带 `--allow-read` 时 `await Deno.chmod('./script.sh', 0o755)` ——结果是什么？",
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
    "question": "包有 `slow types` 导出错误（推断的复杂类型）时 `deno publish` 做什么？",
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
    "question": "在 `--allow-net=allowed.com` 下 `try { await fetch('https://blocked.example.com'); } catch (e) { console.log(e.name); }` 打印何种名称？",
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
    "question": "main.ts 为 `console.log('import.meta.main:', import.meta.main)` 且其导入的 helper.ts 导出函数记录自身 import.meta.main 时，`deno run main.ts` 中 helper 被调用时打印什么？",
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
  }
];
