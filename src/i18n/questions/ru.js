// Deno questions (ru), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Какой принцип определяет модель разрешений Deno по умолчанию?",
    "options": [
      "Код выполняется с полным доступом к хосту, если разрешения не убраны",
      "Разрешения проверяются только в производственном режиме",
      "По умолчанию код выполняется без разрешений, и доступ к файловой системе, сети, окружению, подпроцессам и аналогичным возможностям должен быть явно предоставлен",
      "Скрипты наследуют все разрешения от импортируемых npm-пакетов"
    ],
    "correctIndex": 2,
    "explanation": "По умолчанию Deno безопасен: мощные операции запрещены, пока соответствующие флаги разрешений не будут переданы в командной строке или не будут предоставлены во время выполнения.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Как в Deno должен выглядеть относительный спецификатор импорта соседнего файла TypeScript?",
    "options": [
      "Он опускает расширение, как при разрешении по умолчанию в Node, например './greet' всегда работает",
      "Он включает расширение файла, например `import { greet } from './greet.ts'`",
      "Он должен использовать расширение .js даже для файлов .ts",
      "Относительные импорты не поддерживаются; разрешены только URL"
    ],
    "correctIndex": 1,
    "explanation": "Deno разрешает спецификаторы как URL, поэтому относительным импортам нужно настоящее расширение файла на диске.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Что такое deno.json в проекте Deno?",
    "options": [
      "Файл блокировки, записывающий только точные версии npm",
      "Файл, который Deno создаёт для хранения сгенерированного вывода JavaScript",
      "Обязательная замена всех исходных файлов",
      "Центральный файл конфигурации: задачи, параметры компилятора, карты импортов, настройки lint/fmt и конфигурация публикации"
    ],
    "correctIndex": 3,
    "explanation": "deno.json (или deno.jsonc с комментариями) настраивает среду выполнения, инструменты и зависимости проекта или участника рабочей области.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Как программа Deno может импортировать npm-пакет без package.json?",
    "options": [
      "С помощью спецификатора npm:, например `import express from 'npm:express@4'`",
      "Нельзя; Deno никогда не поддерживает код npm",
      "Только через node_modules, установленный CLI npm",
      "Только в файлах CommonJS"
    ],
    "correctIndex": 0,
    "explanation": "Deno разрешает спецификаторы npm: напрямую, скачивая и кэшируя пакет без требования npm или node_modules.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Для чего используется Deno.serve?",
    "options": [
      "Для разбора флагов командной строки",
      "Только для раздачи статических файлов с диска",
      "Для запуска HTTP-сервера с обработчиком запросов в стиле fetch: `Deno.serve((req) => new Response(...))`",
      "Для подключения к базам данных в качестве клиента"
    ],
    "correctIndex": 2,
    "explanation": "Deno.serve(handler, options) создаёт HTTP-сервер по веб-стандартам, обработчик которого получает объекты Request и возвращает объекты Response.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Какое разрешение в Deno требуется клиентскому fetch() к URL на HTTPS?",
    "options": [
      "--allow-read, потому что ответы являются файлами",
      "--allow-net, потому что исходящие сетевые запросы контролируются разрешениями",
      "--allow-env",
      "Никакого разрешения; fetch всегда разрешён"
    ],
    "correctIndex": 1,
    "explanation": "Клиентский fetch — это сетевая операция в модели разрешений, поэтому ему нужен --allow-net (при желании с ограничением по хосту).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Какие API Deno асинхронно читают файлы с удобными для веба промисами?",
    "options": [
      "Доступна только синхронная Node fs",
      "Файлы можно читать только через fetch('file://...')",
      "У Deno нет API файловой системы",
      "Deno.readTextFile / Deno.readFile (и эквиваленты node:fs на промисах) при --allow-read"
    ],
    "correctIndex": 3,
    "explanation": "Deno предоставляет асинхронные readFile/readTextFile, возвращающие Uint8Array/строку, а также потоковые варианты для больших файлов.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Какие глобальные объекты по веб-стандартам Deno предоставляет из коробки?",
    "options": [
      "fetch, URL, URLSearchParams, TextEncoder/TextDecoder, AbortController, Crypto, EventTarget, потоки, WebSocket, Worker, таймеры и многое другое",
      "Только DOM API, такие как document.querySelector",
      "Только API Node, без веб-стандартов",
      "Для веб-API нужен флаг окружения браузера"
    ],
    "correctIndex": 0,
    "explanation": "Deno поставляет большую поверхность веб-платформы, поэтому код Deno часто работает без изменений в браузерах (за исключением API Deno.* и разрешений).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Как запускать тесты в Deno?",
    "options": [
      "Только через внешнюю установку Jest/Vitest",
      "Для тестов всегда нужен отдельный тестовый фреймворк",
      "С помощью встроенного тест-раннера: `deno test` находит файлы *_test.* и *.test.* и запускает кейсы Deno.test",
      "deno test работает только для JavaScript, а не для TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Deno поставляет тест-раннер и регистрацию через Deno.test; утверждения std из JSR (@std/assert) обеспечивают проверки.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Что делает `deno lint`?",
    "options": [
      "Форматирует файлы и перезаписывает их",
      "Линтит TypeScript/JavaScript (и другие поддерживаемые файлы) встроенными правилами, сообщая диагностику без самостоятельного изменения файлов",
      "Проверяет типы и генерирует JavaScript",
      "Запускает набор тестов"
    ],
    "correctIndex": 1,
    "explanation": "deno lint проверяет правила качества кода; используйте параметры --fix там, где правила поддерживают автоисправления, а deno fmt — для форматирования.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "testing"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Что такое `deno task`?",
    "options": [
      "Планировщик cron-задач в продакшене",
      "Задача компилятора TypeScript",
      "Замена только точки входа deno run",
      "Встроенный запускатель задач, выполняющий именованные shell-команды, определённые в deno.json (или скрипты package.json)"
    ],
    "correctIndex": 3,
    "explanation": "Задачи дают проектам команды, похожие на npm-скрипты, без дополнительного инструментария.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Что такое Deno Web Worker?",
    "options": [
      "Код, выполняющийся в отдельном потоке ОС с собственным циклом событий и общающийся с главным потоком через postMessage",
      "Фоновый fetch, выполняющийся после возврата из main()",
      "Всегда отдельный процесс Deno",
      "Форк node:cluster"
    ],
    "correctIndex": 0,
    "explanation": "Воркеры дают настоящий параллелизм для тяжёлой по CPU работы без блокировки главного потока.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Как код Deno читает переменные окружения?",
    "options": [
      "Через process.env как основной API Deno",
      "По умолчанию через import.meta.env",
      "Через Deno.env.get('NAME') (при --allow-env) с API get/set/delete/has/toObject",
      "Для переменных окружения разрешение не нужно"
    ],
    "correctIndex": 2,
    "explanation": "Доступ к Deno.env контролируется разрешением --allow-env (при желании с ограничением конкретными именами).",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Нужна ли проекту Deno отдельная установка компилятора TypeScript или шаг сборки для запуска файлов .ts?",
    "options": [
      "Да; tsc должен сначала сгенерировать .js",
      "Нет; Deno удаляет типы и выполняет TypeScript напрямую своим встроенным инструментарием",
      "Только через пакеты ts-node/tsx",
      "TypeScript работает только через редактор"
    ],
    "correctIndex": 1,
    "explanation": "deno run выполняет .ts, удаляя типы в процессе; deno check проверяет типы по требованию.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Что такое JSR?",
    "options": [
      "Зеркало npm только для самого Deno",
      "Облачный хостинг помимо Deploy",
      "Замена GitHub",
      "Реестр пакетов Deno для пакетов TypeScript/JavaScript, импортируемых через спецификаторы jsr:"
    ],
    "correctIndex": 3,
    "explanation": "JSR размещает версионированные типизированные пакеты (@std/* и области сообщества), которые Deno импортирует через спецификаторы jsr:.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "modules-and-imports"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Как отлаживать программу Deno с помощью Chrome DevTools?",
    "options": [
      "Запустить с --inspect / --inspect-brk и подключиться через chrome://inspect или отладчик Deno в VS Code",
      "Поддерживается только console.log",
      "Для отладки нужно деплоить на Deno Deploy",
      "--inspect работает только для тестов"
    ],
    "correctIndex": 0,
    "explanation": "Deno интегрируется с протоколом инспектора V8, поэтому точки останова и пошаговое выполнение работают как в браузерах/Node.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что такое пространство имён Deno?",
    "options": [
      "Пакет, импортируемый из npm",
      "Имя конфигурационного файла бинарника CLI",
      "Глобальный объект с API, специфичными для Deno (Deno.readFile, Deno.env, Deno.serve, Deno.Command, Deno.exit, ...), которые не являются веб-стандартами",
      "Доступно только с --unstable-deno"
    ],
    "correctIndex": 2,
    "explanation": "Стандартные платформенные API являются глобальными; специфичные для Deno возможности собраны под Deno.*.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Какие подкоманды образуют основной рабочий процесс CLI Deno?",
    "options": [
      "Существуют только run и test",
      "run, check, test, bench, lint, fmt, task, init, add, install, cache, info, publish, compile, coverage, eval, repl",
      "build генерирует JS как tsc и является основной подкомандой",
      "serve — основная серверная подкоманда в коде в стиле Deno 2"
    ],
    "correctIndex": 1,
    "explanation": "Бинарник deno объединяет весь инструментарий: среду выполнения, проверку типов, тест-раннер, линтер, форматтер, запускатель задач и публикацию.",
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
    "question": "Как объявляются зависимости в проекте, ориентированном на Deno?",
    "options": [
      "Только в package.json, deno.json не может хранить зависимости",
      "Только как свободные URL, скопированные в исходный код",
      "В requirements.txt",
      "В deno.json (imports/dependencies со спецификаторами jsr:/npm:/https:), закреплённые в deno.lock"
    ],
    "correctIndex": 3,
    "explanation": "Проекты, ориентированные на Deno, объявляют зависимости-спецификаторы в deno.json; файл блокировки закрепляет точные разрешения.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Что такое рабочая область Deno?",
    "options": [
      "Корневой deno.json, объявляющий пакеты-участники (глобы members), которые разделяют конфигурацию, файл блокировки и инструменты",
      "Несколько несвязанных репозиториев, открытых в одном окне редактора",
      "Только функция подъёма node_modules",
      "Концепция проекта Deno Deploy"
    ],
    "correctIndex": 0,
    "explanation": "Рабочие области организуют монорепозитории: один корень блокировки/конфигурации с пакетами-участниками.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Какой флаг даёт скрипту, такому как main.ts, разрешение читать и записывать файлы?",
    "options": [
      "Для любого доступа к файлам нужен --allow-all",
      "Разрешения объявляются только внутри deno.json",
      "--allow-read и --allow-write при запуске, например `deno run --allow-read --allow-write main.ts`",
      "Флаги не нужны, потому что Deno всегда разрешает доступ к файлам"
    ],
    "correctIndex": 2,
    "explanation": "Чтение и запись — отдельные разрешения в Deno, поэтому коду, читающему файлы, нужен --allow-read, а коду, записывающему файлы, нужен также --allow-write.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Какие спецификаторы Deno может импортировать помимо относительных путей?",
    "options": [
      "Только файлы на локальном диске",
      "URL-спецификаторы (https:), пакеты jsr:, пакеты npm:, встроенные node: и URL data:",
      "Только npm-пакеты через package.json",
      "Только вызовы CommonJS require()"
    ],
    "correctIndex": 1,
    "explanation": "Модульная система Deno поддерживает импорты по веб-стандартам, а также спецификаторы jsr:, npm: и node: из коробки.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Для какой цели служит поле 'tasks' в deno.json?",
    "options": [
      "Оно планирует cron-задачи в продакшене",
      "Оно перечисляет файлы TypeScript для проверки типов",
      "Оно объявляет, какие файлы можно читать",
      "Оно определяет именованные shell-команды, запускаемые через `deno task <name>`"
    ],
    "correctIndex": 3,
    "explanation": "Задачи в deno.json предоставляют скрипты проекта, похожие на npm-скрипты, запускаемые через `deno task`.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Что импортирует схема node: в Deno?",
    "options": [
      "Встроенные модули Node.js, такие как node:fs, node:path и node:http, реализованные слоем совместимости Deno с Node",
      "Файлы внутри локальной папки node_modules",
      "Модули с deno.land",
      "API только для браузера"
    ],
    "correctIndex": 0,
    "explanation": "Спецификаторы node: дают доступ к реализованным встроенным модулям Node, что важно для переноса кода и библиотек Node.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Что получает и что возвращает обработчик Deno.serve?",
    "options": [
      "Он получает запрос Node http и пишет в сокет",
      "Он получает аргументы командной строки",
      "Он получает стандартный Request и должен вернуть Response (или промис Response)",
      "Он возвращает void и изменяет общий объект ответа"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик следует Fetch API: на входе Request, на выходе Response, что делает обработчики переносимыми и тестируемыми.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Что возвращает глобальный fetch() в Deno?",
    "options": [
      "Отклонение (rejection) для любого статуса не 2xx",
      "Промис, разрешающийся стандартным объектом Response даже для HTTP-статусов ошибок, таких как 404",
      "Строку с телом ответа",
      "Колбэк в стиле Node с (err, body)"
    ],
    "correctIndex": 1,
    "explanation": "fetch разрешается объектом Response для любого HTTP-ответа; вы проверяете res.ok или res.status, а не полагаетесь на отклонение при 404.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Какие разрешения нужны для записи и создания каталогов?",
    "options": [
      "Один только --allow-read покрывает запись",
      "--allow-run",
      "Для создания каталогов разрешение не нужно",
      "--allow-write в дополнение к любому разрешению на чтение"
    ],
    "correctIndex": 3,
    "explanation": "Изменение файловой системы контролируется разрешением на запись, отдельным от чтения.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Какой родительский объект содержит специфичные для Deno API, не являющиеся веб-стандартами?",
    "options": [
      "Пространство имён Deno (Deno.readFile, Deno.env, Deno.serve, Deno.Command, ...)",
      "globalThis.process",
      "window.deno",
      "Пакет исполняемого файла deno"
    ],
    "correctIndex": 0,
    "explanation": "Нестандартные возможности среды выполнения живут в глобале Deno, а стандартные веб-API являются глобалами верхнего уровня.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Какая функция регистрирует тестовый кейс во встроенном раннере Deno?",
    "options": [
      "test() нужно импортировать из 'deno:test'",
      "Существуют только глобалы describe/it",
      "Deno.test(name, fn) (также объектная форма с параметрами, такими как ignore/only/sanitizeOps)",
      "Тесты регистрируются экспортом из main.ts"
    ],
    "correctIndex": 2,
    "explanation": "Deno.test определяет именованные (при желании асинхронные) тестовые кейсы, обнаруживаемые через `deno test`.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Что делает `deno fmt`?",
    "options": [
      "Только печатает различия и никогда не пишет по умолчанию при передаче файлов",
      "Форматирует код на месте в соответствии со встроенным форматированием (и настройками fmt в deno.json), подобно Prettier для поддерживаемых языков",
      "Компилирует TypeScript в JavaScript",
      "Проверяет типы, как deno check"
    ],
    "correctIndex": 1,
    "explanation": "deno fmt перезаписывает поддерживаемые файлы (TS/JS/JSON/Markdown/YAML и т. д.) в каноническом стиле проекта.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Где определяются задачи deno?",
    "options": [
      "Только в Makefile",
      "В каждом исходном файле как комментарии",
      "В deno.lock",
      "В объекте 'tasks' в deno.jsonc/deno.json; скрипты package.json также учитываются"
    ],
    "correctIndex": 3,
    "explanation": "Задачи deno.json — родной дом для Deno; скрипты package.json работают для мигрированных проектов.",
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
    "question": "Какой тип воркера поддерживает Deno?",
    "options": [
      "Модульные воркеры (type: 'module' обязателен при создании Worker)",
      "Классические воркеры без параметра type",
      "SharedWorker между источниками",
      "Только Service Worker как единственный вариант"
    ],
    "correctIndex": 0,
    "explanation": "Deno требует модульных воркеров, поэтому передавайте { type: 'module' } со спецификатором скрипта воркера.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Что ограничивает --allow-env=NAME?",
    "options": [
      "Все переменные, если значение пустое",
      "Только запись переменных, чтение бесплатно",
      "Доступ разрешён только к названной переменной (переменным) окружения",
      "Строку версии Deno"
    ],
    "correctIndex": 2,
    "explanation": "Ограниченное разрешение окружения следует принципу наименьших привилегий, например --allow-env=PORT.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "В чём разница между `deno run main.ts` и `deno check main.ts`?",
    "options": [
      "check выполняется быстрее run",
      "run выполняет (удаляя типы, без полной проверки типов по умолчанию); check только проверяет типы и завершается с ненулевым кодом при ошибках",
      "run всегда полностью проверяет типы перед выполнением",
      "check генерирует файлы JavaScript на диск"
    ],
    "correctIndex": 1,
    "explanation": "Разделение выполнения и проверки сохраняет быстрый цикл правка-запуск; check нужен для валидации в CI и для паритета с редактором.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Как область видимости (scope) задаётся для пакета JSR?",
    "options": [
      "Только именами папок файловой системы",
      "Пакеты идентифицируют только номера версий",
      "Области — необязательные отображаемые подписи",
      "По области и имени, например @std/assert или @luca/cases, при желании с версиями и подпутями"
    ],
    "correctIndex": 3,
    "explanation": "Имена с областью (jsr:@std/assert@1) дают пакетам пространства имён и позволяют импортировать версионированные подпути.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "В чём разница между --inspect и --inspect-brk?",
    "options": [
      "--inspect приостанавливает ожидание подключения отладчика при запуске; --inspect-brk также останавливается на первой строке до выполнения пользовательского кода",
      "Это идентичные псевдонимы",
      "--inspect-brk работает без отладчика",
      "Ни один не влияет на запуск"
    ],
    "correctIndex": 0,
    "explanation": "Используйте --inspect-brk, когда нужно установить точки останова до выполнения любого кода.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Как Deno выполняет JavaScript?",
    "options": [
      "Всегда на SpiderMonkey",
      "Транспиляцией в Python",
      "На V8 (как Chrome/Node) с циклом событий и операциями среды выполнения на Rust/tokio",
      "В воркере JVM"
    ],
    "correctIndex": 2,
    "explanation": "Deno сочетает выполнение на V8 с хостом на Rust, предоставляющим операции fs/net/process за разрешениями.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Что делает `deno init`?",
    "options": [
      "Инициализирует репозиторий git",
      "Создаёт каркас проекта (deno.json, main.ts / точка входа, заглушка теста) в целевом каталоге",
      "Устанавливает Node.js",
      "Генерирует только файл блокировки"
    ],
    "correctIndex": 1,
    "explanation": "deno init создаёт готовую к запуску раскладку проекта Deno.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Что делает `deno add`?",
    "options": [
      "Устанавливает глобально в DENO_DIR/bin",
      "Добавляет подмодуль git",
      "Правит deno.lock вручную",
      "Добавляет пакет (jsr:, npm: или https:) в deno.json/package.json и обновляет файл блокировки"
    ],
    "correctIndex": 3,
    "explanation": "deno add — управляемый способ ввести зависимости с правильными спецификаторами и блокировкой.",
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
    "question": "Как объявляются участники рабочей области?",
    "options": [
      "В корневом deno.json: 'workspace': { 'members': ['./packages/*'] } (глобы/шаблоны файлов)",
      "Каждому участнику нужен только package.json",
      "Участники автоматически обнаруживаются в любой подпапке",
      "Корень должен называться workspace.json"
    ],
    "correctIndex": 0,
    "explanation": "Глобы участников в корневой конфигурации определяют граф рабочей области.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Что сам по себе делает --allow-net?",
    "options": [
      "Он разрешает только прослушивание localhost на порту 8000",
      "Он даёт доступ на чтение удалённых URL как файлов",
      "Он разрешает сетевой доступ, необходимый для исходящих соединений и получения удалённых ресурсов, с учётом заданных ограничений по хостам",
      "Он отключает проверку сертификатов TLS для всех запросов"
    ],
    "correctIndex": 2,
    "explanation": "--allow-net контролирует сетевые операции, такие как fetch и соединения; его можно ограничить записями хостов, например --allow-net=example.com.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Что предоставляет поле imports в deno.json?",
    "options": [
      "Список npm-скриптов для запуска",
      "Карту импортов, отображающую голые спецификаторы, такие как '@std/assert', на конкретные URL или пути",
      "Файлы вывода компилятора TypeScript",
      "Замену разрешений на файлы"
    ],
    "correctIndex": 1,
    "explanation": "Карты импортов в deno.json (или import_map.json) позволяют голым спецификаторам разрешаться в конкретные модули, что даёт короткие имена зависимостей.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Куда проекты, ориентированные на Deno, помещают compilerOptions TypeScript?",
    "options": [
      "Только в обязательный tsconfig.json",
      "Внутрь каждого файла .ts как комментарии",
      "Только в package.json под 'deno'",
      "Под 'compilerOptions' в deno.json, например флаги strict и настройки lib"
    ],
    "correctIndex": 3,
    "explanation": "Deno читает compilerOptions из deno.json, а также автоматически обнаруживает существующий tsconfig.json; проекты, ориентированные на Deno, держат их в deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Как Deno запускает существующие программы Node.js и npm-пакеты?",
    "options": [
      "Через свой слой совместимости с Node: импорты npm:, встроенные node:, поддержка package.json и параметр node_modules",
      "Вызывая установленный бинарник Node для каждого модуля",
      "Только если код переписан в стиле Deno",
      "Автоматически конвертируя CommonJS в TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Deno нативно реализует большую часть поверхности API Node, поэтому многие программы и пакеты Node работают без изменений.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Какое разрешение нужно серверу Deno.serve для прослушивания порта?",
    "options": [
      "--allow-read для номера порта",
      "--allow-env",
      "--allow-net (сетевое разрешение) для привязки и принятия соединений",
      "Никакого разрешения; серверы освобождены"
    ],
    "correctIndex": 2,
    "explanation": "Прослушивающие сокеты — сетевые операции, поэтому серверы запускаются с --allow-net, при желании с ограничением адресами.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Как обычно передают тела запросов в fetch() при POST JSON?",
    "options": [
      "fetch(url, data) со вторым аргументом-объектом",
      "fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })",
      "Записью вручную в Deno.Conn",
      "fetch поддерживает только GET-запросы"
    ],
    "correctIndex": 1,
    "explanation": "Запросы POST/PUT передают объект инициализации с методом, заголовками и сериализованным телом.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Что возвращает Deno.readDir(path)?",
    "options": [
      "Обычный массив, отсортированный по алфавиту",
      "Объединённое содержимое всех файлов",
      "Одну строку с именами файлов",
      "Асинхронный итератор записей каталога (name, kind, флаги isFile/isDirectory)"
    ],
    "correctIndex": 3,
    "explanation": "readDir асинхронно отдаёт объекты DirEntry, позволяя обрабатывать большие каталоги по частям.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Как ведут себя setTimeout и setInterval в Deno?",
    "options": [
      "Это стандартные веб-таймеры, возвращающие идентификаторы для clearTimeout/clearInterval",
      "Они существуют только с --unstable-timers",
      "Они блокируют цикл событий, как sleep()",
      "Для них нужны импорты node:timers"
    ],
    "correctIndex": 0,
    "explanation": "Deno реализует платформенные таймеры как обычные веб-глобалы; длинные таймеры держат процесс живым, пока не будут очищены или не сработает обработка в стиле unref.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Откуда обычно берутся утверждения в тестах Deno?",
    "options": [
      "Встроенный глобал assertEquals без импорта",
      "Разрешён только node:assert",
      "Из @std/assert в JSR, например assertEquals, assertThrows, assertExists",
      "Утверждения генерирует deno fmt"
    ],
    "correctIndex": 2,
    "explanation": "Стандартная библиотека (@std/assert через jsr:) предоставляет обычные помощники утверждений.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "jsr-publishing"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Где настраиваются правила и исключения lint/fmt проекта?",
    "options": [
      "Только флагами CLI при каждом запуске",
      "В deno.json в разделах 'lint' и 'fmt' (например rules.tags, options, exclude)",
      "В отдельном .eslintrc.json, который требует Deno",
      "Только внутри каждого исходного файла"
    ],
    "correctIndex": 1,
    "explanation": "Разделы lint/fmt в deno.json делают стиль единым в редакторах, у разработчиков и в CI.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Скрипт запускается как `deno run main.ts` и вызывает `await Deno.readTextFile('./log.txt')`. Что происходит?",
    "options": [
      "Он печатает содержимое файла, потому что чтение всегда разрешено",
      "Он запрашивает разрешение и затем разрешает без флагов в неинтерактивных оболочках",
      "Он автоматически создаёт пустой log.txt",
      "Он выбрасывает PermissionDenied, потому что не предоставлен --allow-read"
    ],
    "correctIndex": 3,
    "explanation": "Для чтения файлов нужен --allow-read. Без него вызов завершается ошибкой, обычно с сообщением, подсказывающим нужный флаг.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Дан `import { add } from './math.js'` в проекте, где файл на диске — math.ts, а карты импортов нет. Что происходит?",
    "options": [
      "Разрешение завершается ошибкой, потому что './math.js' называет несуществующий файл; Deno ожидает './math.ts'",
      "Он автоматически перезаписывает .js в .ts во всех случаях",
      "Он загружает math.ts, потому что Deno угадывает расширения",
      "Он загружает пакет с именем math.js из npm"
    ],
    "correctIndex": 0,
    "explanation": "Deno использует настоящие расширения файлов в относительных спецификаторах; './math.js' работает только если такой файл (или отображаемая цель) существует.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Дан deno.json `{ \"tasks\": { \"dev\": \"deno run --watch main.ts\" } }`. Как запустить задачу dev?",
    "options": [
      "deno run dev",
      "npm run dev",
      "deno task dev",
      "deno dev main.ts"
    ],
    "correctIndex": 2,
    "explanation": "`deno task <name>` запускает команду, определённую в tasks в deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "`import { readFileSync } from 'node:fs/promises'` при `deno run --allow-read main.ts` читает файл. Почему это работает?",
    "options": [
      "Потому что Deno тайно запускает Node.js под капотом",
      "Слой Node в Deno реализует node:fs/promises с тем же разрешением --allow-read",
      "Потому что импорты node: обходят разрешения",
      "Потому что у fs/promises есть встроенный запасной файл Deno"
    ],
    "correctIndex": 1,
    "explanation": "Встроенные модули node: — это реализации API Node в Deno, и они по-прежнему проверяются разрешениями.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "`Deno.serve({ port: 8000 }, () => new Response('ok'))` — что возвращает GET на localhost:8000?",
    "options": [
      "HTTP 404, потому что маршруты не определены",
      "Перенаправление на deno.json",
      "Ошибку, если не передан --allow-all",
      "HTTP 200 с телом 'ok'"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик возвращает Response('ok') для каждого запроса, а Response по умолчанию имеет статус 200.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "`const res = await fetch('https://example.com'); console.log(res.status);` при исправной сети печатает что (для example.com)?",
    "options": [
      "200",
      "404, если URL существует",
      "Он ничего не печатает, пока не дождутся res.text()",
      "Он выбрасывает синхронную ошибку"
    ],
    "correctIndex": 0,
    "explanation": "fetch разрешается, как только приходят заголовки; статус доступен до чтения тела.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "`const text = await Deno.readTextFile('./hello.txt');` где hello.txt содержит `hi` (запуск с --allow-read) — text равен чему?",
    "options": [
      "Uint8Array с байтами",
      "Промису, который никогда не разрешается",
      "Строке 'hi'",
      "Объекту со свойством .text"
    ],
    "correctIndex": 2,
    "explanation": "readTextFile декодирует байты UTF-8 в строку; readFile вместо этого вернул бы Uint8Array.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "`setTimeout(() => console.log('later'), 0); console.log('now');` печатает в каком порядке?",
    "options": [
      "later, затем now",
      "now, затем later",
      "Только later; синхронные логи откладываются",
      "Выбрасывает ошибку, потому что 0 недопустим"
    ],
    "correctIndex": 1,
    "explanation": "Колбэки таймеров выполняются после завершения текущего синхронного кода, в более поздней макрозадаче.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Дан `Deno.test('adds', () => { assertEquals(1+1, 2); });` — раннер сообщает…",
    "options": [
      "Он всегда завершается ошибкой, потому что Deno.test нужен async",
      "Он печатает только значение утверждения",
      "Ему нужен вызов main()",
      "Тест 'adds' проходит, если assertEquals не выбрасывает ошибку"
    ],
    "correctIndex": 3,
    "explanation": "assertEquals выбрасывает ошибку при несоответствии; отсутствие ошибки означает прохождение теста.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "`deno fmt --check file.ts` на неотформатированном файле завершается с чем?",
    "options": [
      "Ненулевой статус с сообщением, что файл будет отформатирован/отличается",
      "Нуль и всё равно перезаписывает файл",
      "Он удаляет файл",
      "Он вместо этого запускает lint"
    ],
    "correctIndex": 0,
    "explanation": "--check проверяет форматирование без изменения файлов, что идеально для CI.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "В deno.json есть `\"tasks\": { \"test\": \"deno test --allow-read\" }`. Что делает `deno task test`?",
    "options": [
      "Запускает npm test",
      "Компилирует main.ts",
      "Запускает `deno test --allow-read` в оболочке",
      "Перечисляет задачи с именем test"
    ],
    "correctIndex": 2,
    "explanation": "Имя задачи отображается на её настроенную shell-команду.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "testing"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Главный поток: `worker.postMessage(41)`; воркер: `self.onmessage = e => self.postMessage(e.data + 1)`. onmessage главного потока получает…",
    "options": [
      "41 без изменений",
      "42",
      "ErrorEvent",
      "Ничего, пока не вызовут worker.terminate()"
    ],
    "correctIndex": 1,
    "explanation": "Воркер прибавляет единицу и отправляет обратно, что приходит как evt.data === 42 в главном потоке.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "`Deno.env.get('PORT')` при `deno run --allow-env main.ts` с PORT=3000 в оболочке печатает…",
    "options": [
      "3000 как число",
      "undefined, потому что строки сначала нужно преобразовать",
      "Выбрасывает ошибку без --allow-read",
      "'3000'"
    ],
    "correctIndex": 3,
    "explanation": "Значения окружения — строки; преобразуйте через Number(), когда нужна арифметика.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "main.ts содержит `const x: string = 42;` и запускается обычным `deno run main.ts`. Что происходит?",
    "options": [
      "Код выполняется (типы удалены) и печатает/действует с 42, потому что run по умолчанию не проверяет типы",
      "Он всегда завершается ошибкой типа до выполнения",
      "Он предлагает исправить тип",
      "Он удаляет аннотацию и также исправляет значение на строку"
    ],
    "correctIndex": 0,
    "explanation": "Ошибки типов не останавливают обычный deno run; используйте deno check (или deno test, который проверяет), чтобы их поймать.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Импорт `jsr:@std/assert@1` — часть '@1' означает…",
    "options": [
      "Подпуть с именем '1'",
      "Область с именем 1",
      "Диапазон версий/закрепление мажорной версии: версия 1.x пакета @std/assert",
      "Число повторных попыток"
    ],
    "correctIndex": 2,
    "explanation": "Спецификаторы jsr: несут диапазоны semver; подпути следуют за именем/версией пакета.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "`deno run --inspect-brk --allow-read main.ts` — что происходит при запуске?",
    "options": [
      "Выполняется обычно и автоматически открывает DevTools",
      "Процесс приостанавливается до выполнения основного кода в ожидании подключения отладчика",
      "Он игнорирует флаг для файлов TS",
      "Он подключается только после первой ошибки"
    ],
    "correctIndex": 1,
    "explanation": "--inspect-brk останавливается сразу, чтобы можно было установить точки останова до выполнения логики.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "`console.log(Deno.args)` при запуске `deno run main.ts a b` печатает…",
    "options": [
      "['run', 'main.ts', 'a', 'b']",
      "['--allow-read']",
      "Объект с именованными флагами",
      "['a', 'b']"
    ],
    "correctIndex": 3,
    "explanation": "Позиционные аргументы после скрипта попадают в Deno.args.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "`deno run --allow-net server.ts --port 9000` — программа читает 9000 из…",
    "options": [
      "Deno.args[0] как строка '9000' (аргументы после скрипта)",
      "Слоя разбора флагов разрешений",
      "Только process.argv[2] в стиле Node",
      "Автоматически из deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Аргументы после скрипта — это аргументы приложения, а не флаги CLI Deno.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "`deno add jsr:@std/fs` в свежем проекте обновляет…",
    "options": [
      "Только package.json",
      "Глобальную установку в ~/.deno",
      "deno.json (запись imports вида 'jsr:@std/fs@^1') и deno.lock",
      "Только историю оболочки"
    ],
    "correctIndex": 2,
    "explanation": "Add правит конфигурацию проекта и блокировку, а не глобальное состояние.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Корневой deno.json: `{ \"workspace\": { \"members\": [\"./packages/*\"] } }`, у packages/a и packages/b свой deno.json. `deno info` в корне видит…",
    "options": [
      "Только корневой пакет",
      "Рабочую область с участниками a и b, разделяющими разрешение/блокировку",
      "Ошибку из-за вложенных файлов deno.json",
      "Два независимых файла блокировки"
    ],
    "correctIndex": 1,
    "explanation": "Участники по глобам обнаруживаются и объединяются под корнем.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Дан запуск `deno run --allow-read=./data main.ts`. Что происходит при `Deno.readTextFile('./secret.txt')`?",
    "options": [
      "Успешно, потому что любой флаг чтения разрешает любой путь",
      "Успешно, но возвращает только первую строку",
      "Запрашивает у пользователя и автоматически предоставляет доступ во всех случаях",
      "Отклоняется, потому что ./secret.txt находится вне предоставленного пути ./data"
    ],
    "correctIndex": 3,
    "explanation": "Ограниченное разрешение на чтение покрывает только ./data; пути вне его вызывают PermissionDenied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "`import { delay } from 'jsr:@std/async/delay'` — какую схему и пакет импортирует это?",
    "options": [
      "Схему jsr:, импортирующую модуль delay из пакета @std/async в JSR",
      "npm-пакет с именем jsr:@std/async",
      "Файл в локальной папке с именем jsr:@std",
      "Встроенный модуль Node"
    ],
    "correctIndex": 0,
    "explanation": "jsr: — родная схема реестра Deno; jsr:@std/async@1/delay (версия необязательна, когда её закрепляет файл блокировки) разрешается из JSR.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "jsr-publishing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "deno.json содержит `{ \"compilerOptions\": { \"strict\": true } }` плюс недействительное написание ключа 'strictt'. Что происходит при `deno check`?",
    "options": [
      "Ключ с опечаткой трактуется как strict, и всё проходит",
      "Deno отказывается читать любую конфигурацию с неизвестными ключами",
      "Проверка типов сообщает об ошибках, а конфигурация может предупредить о неизвестном параметре; опечатка молча не включает строгость",
      "Строгий режим в Deno невозможен"
    ],
    "correctIndex": 2,
    "explanation": "Неизвестные compilerOptions не волшебны: неправильно написанный ключ просто не действует (Deno предупреждает о нераспознанных параметрах, относящихся к генерации).",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "`const chalk = (await import('npm:chalk@5')).default;` — что загружается?",
    "options": [
      "Локальный файл с именем chalk@5",
      "npm-пакет chalk версии 5 через спецификатор npm:, скачанный и кэшированный Deno",
      "Встроенный модуль chalk в Node",
      "Ничего; динамический импорт npm: не поддерживается"
    ],
    "correctIndex": 1,
    "explanation": "Спецификаторы npm: работают как со статическими, так и с динамическими импортами, включая закрепление версий.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "`(req) => new Response(req.method === 'POST' ? 'posted' : 'nope', { status: req.method === 'POST' ? 201 : 405 })` получает GET. Что возвращается?",
    "options": [
      "Статус 201 с телом 'posted'",
      "Статус 200 с телом 'ok'",
      "Обработчик выбрасывает ошибку, потому что методам нужно --allow-net на каждый метод",
      "Статус 405 с телом 'nope'"
    ],
    "correctIndex": 3,
    "explanation": "Тернарный оператор выбирает ветку GET: статус 405 и тело 'nope'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "После `const res = await fetch(url); await res.text();` второй `await res.text()` делает что?",
    "options": [
      "Отклоняется с TypeError, потому что тело уже потреблено",
      "Полное тело снова из кэша",
      "Код статуса как текст",
      "Ошибку PermissionDenied"
    ],
    "correctIndex": 0,
    "explanation": "Тела Response — одноразовые потоки; сделайте clone() перед двойным чтением, если нужны и текст, и json.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./out.txt', 'hello');` только с --allow-read делает что?",
    "options": [
      "Записывает файл, потому что чтение подразумевает запись",
      "Печатает 'hello' в stdout",
      "Выбрасывает PermissionDenied; нужен --allow-write",
      "Создаёт out.txt как каталог"
    ],
    "correctIndex": 2,
    "explanation": "Для операций записи нужен --allow-write.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "`console.log(new TextEncoder().encode('A')[0])` печатает что?",
    "options": [
      "'A'",
      "65",
      "0",
      "233"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder кодирует 'A' в UTF-8 как байт 65.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "`assertEquals([1,2],[2,1])` из @std/assert делает что?",
    "options": [
      "Проходит, потому что множества игнорируют порядок",
      "Возвращает false вместо выбрасывания ошибки",
      "Сначала сортирует оба массива",
      "Выбрасывает ошибку утверждения, потому что порядок массива важен"
    ],
    "correctIndex": 3,
    "explanation": "assertEquals выполняет глубокое равенство, включая порядок для массивов, и выбрасывает ошибку при несоответствии.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "`export const unused = 1;` плюс запуск lint с рекомендованными правилами no-unused-vars — неиспользуемая локальная `const x = 1;` в функции вызывает…",
    "options": [
      "Диагностику lint о неиспользуемой переменной",
      "Всегда ошибку типа от deno check",
      "Автоматическое удаление deno lint",
      "Ничего; lint игнорирует переменные"
    ],
    "correctIndex": 0,
    "explanation": "Рекомендованные правила deno lint включают диагностику в стиле no-unused-vars.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "typescript"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Задача: `\"dev\": \"deno run --watch --allow-net main.ts\"`. Её запуск следит за файлами и перезапускает при изменениях, потому что…",
    "options": [
      "deno task по умолчанию всегда следит за файлами",
      "Режим наблюдения — функция запускателя задач, отдельная от run",
      "--watch передаётся в deno run внутри команды задачи",
      "Имя dev автоматически включает наблюдение"
    ],
    "correctIndex": 2,
    "explanation": "Поведение наблюдения исходит от флагов deno run, встроенных в строку задачи.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Создание `new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })` при `deno run main.ts` без флагов делает что при создании?",
    "options": [
      "Успешно, потому что воркеры ничего не наследуют",
      "Выбрасывает PermissionDenied на доступ на чтение к w.ts; нужен --allow-read",
      "Успешно и печатает hello",
      "Запускает сетевой сервер"
    ],
    "correctIndex": 1,
    "explanation": "Создание локального воркера подобно динамическому импорту и требует разрешения на чтение.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Код `Deno.env.get('SECRET')`, запущенный только с `--allow-env=PORT` (SECRET не задан), делает что?",
    "options": [
      "Молча возвращает undefined",
      "Возвращает значение, потому что чтение бесплатно",
      "Запрашивает пользователя во всех оболочках",
      "Выбрасывает PermissionDenied, потому что SECRET нет в разрешённом наборе окружения"
    ],
    "correctIndex": 3,
    "explanation": "Ограниченное разрешение окружения отклоняет имена вне списка.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Та же ошибка типа, выполненная с `deno run --check main.ts`. Результат?",
    "options": [
      "Сначала идёт проверка типов, и программа завершается с ненулевым кодом и ошибкой до выполнения",
      "Выполняется и печатает только предупреждение",
      "Выполняется после запроса",
      "Генерирует main.js рядом с исходником"
    ],
    "correctIndex": 0,
    "explanation": "--check (или --check=all) делает выполнение зависимым от корректности типов.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "В deno.json пакета отсутствует 'exports'. Что сделает публикация через deno publish…",
    "options": [
      "Автоматически опубликует все файлы .ts",
      "Молча использует main.ts по умолчанию во всех случаях",
      "Завершится ошибкой/предупреждением, потому что для потребителей JSR точки входа должны быть объявлены",
      "Вместо этого использует main из package.json"
    ],
    "correctIndex": 2,
    "explanation": "Явные exports обязательны, чтобы JSR знал публичные точки входа.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Чтобы получить покрытие для тестов, какую пару команд запускают?",
    "options": [
      "deno coverage main.ts (без запуска тестов)",
      "deno test --coverage=./cov, затем deno coverage ./cov",
      "--inspect с флагом покрытия",
      "deno lint --coverage"
    ],
    "correctIndex": 1,
    "explanation": "Данные покрытия производятся во время выполнения тестов и сообщаются после.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Скрипт: `console.log('hi'); Deno.exit(3); console.log('bye')`. Вывод и код завершения?",
    "options": [
      "Печатает оба, завершается с 0",
      "Печатает 'bye', затем завершается с 3",
      "Код завершения игнорируется",
      "Печатает 'hi', завершается с кодом 3, никогда не печатает 'bye'"
    ],
    "correctIndex": 3,
    "explanation": "Deno.exit немедленно завершает с заданным кодом.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "`deno eval \"1+2\"` печатает…",
    "options": [
      "3",
      "'1+2' как строку",
      "Выдаёт ошибку без файла точки входа",
      "Содержимое deno.json"
    ],
    "correctIndex": 0,
    "explanation": "eval вычисляет выражение и печатает его значение.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Два файла импортируют '@std/assert' через карту импортов jsr:@std/assert@1, файл блокировки закрепляет 1.0.5. При свежем клонировании + deno run разрешённая версия —…",
    "options": [
      "Последняя 1.x из JSR с игнорированием блокировки",
      "Ошибка с требованием ручной установки",
      "1.0.5 из файла блокировки",
      "Что бы ни было в локальном кэше, независимо от остального"
    ],
    "correctIndex": 2,
    "explanation": "Файл блокировки делает свежие клоны воспроизводимыми.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Участник packages/foo импортирует 'jsr:@scope/bar@'* , где bar — соседний участник packages/bar (рабочая область). Разрешение…",
    "options": [
      "Скачивает bar из JSR до проверки рабочей области",
      "Локально разрешается в участника рабочей области bar",
      "Завершается ошибкой; межпакетные импорты требуют публикации",
      "Использует подъём node_modules"
    ],
    "correctIndex": 1,
    "explanation": "Спецификаторы рабочей области локально связывают участников во время разработки.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "В коде `await Deno.permissions.query({ name: 'read', path: './a.txt' })` возвращает `{ state: 'granted' }`. Что это означает?",
    "options": [
      "Скрипт теперь должен вызвать revoke(), чтобы использовать",
      "Разрешение будет предоставлено только при следующем запуске",
      "Файл определённо существует на диске",
      "Текущий процесс уже имеет разрешение на чтение этого пути"
    ],
    "correctIndex": 3,
    "explanation": "permissions.query сообщает текущее состояние ('granted', 'denied' или 'prompt'), ничего не запрашивая.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "При deno.json `{ \"imports\": { \"@std/assert\": \"jsr:@std/assert@1\" } }` что загружает `import { assertEquals } from '@std/assert'`?",
    "options": [
      "Модуль, отображаемый картой импортов: @std/assert версии 1 из JSR",
      "npm-пакет с именем @std/assert",
      "Ничего; голые спецификаторы недопустимы в Deno",
      "Встроенный модуль assert из Node"
    ],
    "correctIndex": 0,
    "explanation": "Поле imports — это карта импортов; голый спецификатор '@std/assert' переписывается в настроенный URL jsr:.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "deno.json задаёт `\"imports\": { \"#utils\": \"./src/utils.ts\" }`. Что загружает `import { helper } from '#utils'`?",
    "options": [
      "npm-пакет с именем #utils",
      "Встроенный модуль Node",
      "./src/utils.ts, разрешённый относительно корня конфигурации/проекта",
      "Ничего; #-спецификаторы недопустимы"
    ],
    "correctIndex": 2,
    "explanation": "Карты импортов могут отображать спецификаторы с префиксом # на локальные файлы — распространённый шаблон для внутрипроектных псевдонимов.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "modules-and-imports"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Файл TypeScript делает `import _ from 'npm:lodash'` без типов, поставляемых lodash, и без @ts-types. Что предполагает `deno check`?",
    "options": [
      "Всегда выдаёт ошибку 'cannot find module lodash'",
      "Импорт фактически имеет тип any, поэтому вызовы на нём осмысленно не проверяются типами",
      "Автоматически скачивает @types/lodash",
      "Выводит полные типы из реализации на JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "Нетипизированные импорты npm по умолчанию имеют any для проверки типов, пока @ts-types или зависимость @types не поставит объявления.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "typescript"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Как прочитать тело JSON-запроса внутри обработчика Deno.serve?",
    "options": [
      "data = req.body.json без await",
      "JSON.parse(req) синхронно",
      "req.readJson() из node:http",
      "const data = await req.json();"
    ],
    "correctIndex": 3,
    "explanation": "Тела Fetch Request — одноразовые потоки; await req.json() разбирает тело как JSON.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "`await fetch('https://api.example.com/x', { method: 'POST', body: JSON.stringify({a:1}) })` без заголовка content-type отправляет тело как что?",
    "options": [
      "Строковое тело с обработкой fetch по умолчанию, близкой к text/plain; сервер может не разобрать его как JSON без заголовка",
      "Автоматически application/json, потому что тело выглядит как JSON",
      "Вообще без тела; для POST-тел нужен FormData",
      "Всегда application/x-www-form-urlencoded"
    ],
    "correctIndex": 0,
    "explanation": "fetch не определяет JSON-строки по содержимому; явно задавайте content-type: application/json для API, требующих его.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "`for await (const e of Deno.readDir('.')) console.log(e.name)` — записи посещаются в каком определённом порядке?",
    "options": [
      "Всегда строгий алфавитный порядок",
      "Всегда обратный алфавитный порядок",
      "Порядок файловой системы, без гарантии алфавитного; сортируйте имена сами, если порядок важен",
      "Только файлы, каталоги пропускаются"
    ],
    "correctIndex": 2,
    "explanation": "readDir следует порядку перечисления каталога ОС, если вы не сортируете.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "`const c = new AbortController(); c.abort(); await fetch('https://example.com', { signal: c.signal }).catch(e => console.log(e.name))` печатает что?",
    "options": [
      "TypeError",
      "AbortError",
      "PermissionDenied",
      "Ничего; fetch всё равно завершается"
    ],
    "correctIndex": 1,
    "explanation": "Прерванный сигнал немедленно отклоняет fetch ошибкой с именем AbortError.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "fetch-and-networking"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Тест регистрирует setInterval и никогда его не очищает. При санитайзерах по умолчанию `deno test` обычно…",
    "options": [
      "Всегда молча проходит",
      "Автоматически очищает все таймеры между тестами",
      "Зависает навсегда без диагностики",
      "Завершается ошибкой/сообщает ошибку санитайзера об утечке таймера/операции"
    ],
    "correctIndex": 3,
    "explanation": "Санитайзеры таймеров помечают утечки интервалов, чтобы тесты сами за собой убирались.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "После правки кода запускается `deno fmt` и переписывает отступы/кавычки в файле .ts. Меняется ли поведение исходника?",
    "options": [
      "Нет семантического изменения; нормализуется только раскладка",
      "Да, fmt оптимизирует производительность переписыванием логики",
      "Fmt всегда удаляет комментарии",
      "Fmt транспиллирует типы TS прочь"
    ],
    "correctIndex": 0,
    "explanation": "Форматирование — это вывод с сохранением семантики.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "typescript"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Как выполняются команды задач в оболочке?",
    "options": [
      "Напрямую как argv без возможностей оболочки",
      "Только как одна подкоманда deno на задачу",
      "Через системную оболочку (семантика sh/cmd в зависимости от платформы), поэтому конвейеры и && работают как shell-команды",
      "Через node/npm под капотом"
    ],
    "correctIndex": 2,
    "explanation": "Значения задач — строки shell-команд, что позволяет цепочки, конвейеры и присваивания окружения.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Как воркеры и главный поток общаются?",
    "options": [
      "Через общие глобальные переменные",
      "Через сообщения со структурированным клонированием: worker.postMessage / self.postMessage и обработчики onmessage",
      "Только через файлы на диске",
      "Через HTTP-запросы к localhost"
    ],
    "correctIndex": 1,
    "explanation": "Передача сообщений клонирует значения между потоками; функции и DOM-узлы клонировать нельзя.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Как проект Deno может загружать переменные из файла .env?",
    "options": [
      "Deno никогда не читает файлы .env",
      "Файлы .env читают только проекты Node",
      "Для dotenv нужен шаг сборки",
      "Deno автоматически загружает .env для `deno run`/`deno test` и т. д. (и deno task), либо можно загрузить явно помощниками dotenv из std"
    ],
    "correctIndex": 3,
    "explanation": "Deno автоматически загружает .env для команд в стиле run/test/task, если это не отключено (--no-env / флаги окружения).",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Какую строгость использует проверяющий типы Deno по умолчанию?",
    "options": [
      "Строгий режим по умолчанию (как tsc strict) с настройками Deno по умолчанию для lib и target",
      "Свободный режим, где всё является any",
      "Никакой проверки по умолчанию в редакторе",
      "Строгий только внутри Deno Deploy"
    ],
    "correctIndex": 0,
    "explanation": "Deno включает строгую проверку TypeScript из коробки; ошибочно типизированный код виден в редакторе и в deno check.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Что должен содержать deno.json для публикации в JSR?",
    "options": [
      "Только файл main.ts; метаданные читаются с GitHub",
      "package.json с publishConfig",
      "Поля name и version (например \"name\": \"@myscope/pkg\", \"version\": \"1.0.0\") и отображение exports точек входа",
      "Private=true для публичной публикации"
    ],
    "correctIndex": 2,
    "explanation": "Публикация в JSR опирается на name/version/exports в deno.json; deno publish проверяет пакет.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Что сообщает `deno coverage`?",
    "options": [
      "Профили CPU",
      "Покрытие строк/функций, собранное при запусках `deno test --coverage` (вывод lcov/текст)",
      "Количество ошибок типов",
      "Размеры бандлов"
    ],
    "correctIndex": 1,
    "explanation": "Инструментарий покрытия измеряет, какие строки выполняли тесты, направляя улучшения тестов.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Что делает Deno.exit(code)?",
    "options": [
      "Сначала корректно завершает серверы и промисы",
      "Завершает только текущий воркер",
      "Возвращает промис, который нужно дождаться",
      "Немедленно завершает процесс с заданным кодом выхода (семантика по умолчанию по документации)"
    ],
    "correctIndex": 3,
    "explanation": "exit — резкое завершение процесса; для корректного завершения предпочитайте дать циклу событий завершиться.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "workers"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Что делает `deno cache`?",
    "options": [
      "Скачивает/кэширует зависимости для заданных точек входа без их запуска",
      "Очищает кэш (это семантика deno cache --reload в других местах)",
      "Компилирует в бинарник",
      "Запускает тесты с покрытием"
    ],
    "correctIndex": 0,
    "explanation": "Предварительное кэширование ускоряет холодные старты и сборки образов CI.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Что гарантирует deno.lock?",
    "options": [
      "Что код проверен на вирусы",
      "Точное байтовое содержимое удалённых файлов навсегда",
      "Воспроизводимое разрешение: те же версии графа при каждой установке/запуске (проверяется рабочими процессами в стиле --frozen в CI)",
      "Корректность типов"
    ],
    "correctIndex": 2,
    "explanation": "Блокировка закрепляет версии/хеши, поэтому сборки воспроизводимы и очевидны при подделке.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Разделяют ли участники рабочей области файл блокировки?",
    "options": [
      "У каждого участника независимый файл блокировки",
      "Да, корневой deno.lock закрепляет зависимости всей рабочей области",
      "Участники не могут разделять зависимости",
      "Файлы блокировки привязаны к файлу"
    ],
    "correctIndex": 1,
    "explanation": "Один корневой файл блокировки сохраняет воспроизводимость сборок монорепозитория.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Как можно ограничить разрешения на файлы только частью файловой системы?",
    "options": [
      "Разрешения нельзя ограничить, они всё-или-ничего",
      "Используйте --allow-read=all-files",
      "Ограничение делается только через Deno.permissions.request()",
      "Передавайте пути с флагами, например --allow-read=./data или --allow-read=/tmp/demo.txt"
    ],
    "correctIndex": 3,
    "explanation": "Гранулярные флаги разрешений принимают пути или хосты, поэтому `--allow-read=./data` разрешает чтение под этим каталогом и отклоняет остальное.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Как import.meta.url ведёт себя в модуле Deno?",
    "options": [
      "Это URL текущего файла модуля, полезен для разрешения соседних файлов и воркеров",
      "Это всегда URL deno.json",
      "Он содержит флаги CLI, с которыми запущен процесс",
      "Он определён только в браузерах"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.url следует веб-стандарту: каждый модуль знает свой URL, а new URL('./x', import.meta.url) разрешается относительно него.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "workers"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Что делает поле 'imports' в deno.json?",
    "options": [
      "Оно перечисляет файлы для импорта до запуска main.ts",
      "Оно объявляет npm-пакеты для глобальной установки",
      "Это карта импортов, отображающая голые спецификаторы на URL или пути",
      "Оно ограничивает, какие модули вообще можно импортировать"
    ],
    "correctIndex": 2,
    "explanation": "Карта импортов imports позволяет проектам использовать короткие имена вроде '@std/assert', разрешающиеся в конкретные спецификаторы jsr:, npm: или https:.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "modules-and-imports"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Почему библиотеке Node при запуске под Deno могут понадобиться разрешения --allow-*?",
    "options": [
      "Библиотеки Node полностью игнорируют разрешения",
      "Потому что модель разрешений Deno по-прежнему контролирует возможности, такие как fs, net, env и подпроцессы, используемые библиотекой",
      "Разрешения нужны только для файлов TypeScript",
      "npm-пакеты всегда запускаются с --allow-all"
    ],
    "correctIndex": 1,
    "explanation": "Совместимость не убирает песочницу: вызовы fs или net в стиле Node по-прежнему проверяются по предоставленным разрешениям.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Что возвращает Deno.serve?",
    "options": [
      "Только номер порта как обычное число",
      "Промис, разрешающийся, когда сервер останавливается",
      "Ничего; он блокируется навсегда без дескриптора",
      "Объект сервера (Deno.HttpServer / подобный Server) со свойствами, такими как addr, и методом shutdown()"
    ],
    "correctIndex": 3,
    "explanation": "serve возвращает дескриптор с привязанным адресом и shutdown(), что позволяет корректно завершать в тестах и при встраивании.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Почему вызов fetch() в Deno может отклоняться даже на действительный URL?",
    "options": [
      "Сетевые ошибки, такие как сбой DNS, отказ соединения или проблемы TLS, отклоняют промис",
      "Потому что ответы HTTP 404 отклоняют fetch",
      "Потому что fetch требует --allow-read для HTTPS",
      "Потому что fetch в Deno синхронный"
    ],
    "correctIndex": 0,
    "explanation": "fetch отклоняется только при сетевых отказах; HTTP-статусы разрешаются нормально с установленным res.status.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Почему для очень больших файлов стоит предпочитать потоковое чтение (Deno.open/read, итерация по чанкам)?",
    "options": [
      "Потоковое чтение всегда быстрее для крошечных файлов",
      "readTextFile не может читать файлы больше 1 КБ",
      "Оно ограничивает потребление памяти, обрабатывая чанки вместо загрузки всего файла сразу",
      "Потоки обязательны для файлов .txt"
    ],
    "correctIndex": 2,
    "explanation": "Чтение чанками избегает удержания целых файлов в памяти, что важно для больших входных данных.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Что предоставляет AbortController?",
    "options": [
      "Принудительное убийство всего процесса",
      "AbortSignal, который может совместно отменять fetch-запросы, помощники таймеров и другие асинхронные операции",
      "Замену try/catch для всего кода",
      "Предоставление разрешений"
    ],
    "correctIndex": 1,
    "explanation": "Передача signal в fetch (или помощники std async) позволяет вызывающим отменять работу; отменённые операции отклоняются с AbortError.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "fetch-and-networking"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Какие шаблоны имён файлов `deno test` обнаруживает по умолчанию?",
    "options": [
      "Только файлы с буквальным именем test.ts",
      "Каждый файл .ts в проекте",
      "Только файлы в папке tests/",
      "Файлы, заканчивающиеся на _test.ts/_test.js и *.test.ts/*.test.js (плюс правила testdata и т. д.)"
    ],
    "correctIndex": 3,
    "explanation": "Обнаружение следует соглашениям *_test.* / *.test.*, чтобы обычный `deno test` находил ваши наборы.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "deno-json"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Может ли deno lint использовать пользовательские правила линтежа?",
    "options": [
      "Да, через плагины линтежа (нестабильная поддержка плагинов lint) и рекомендованные/репозиторные наборы правил",
      "Пользовательские правила невозможны ни в какой форме",
      "Пользовательские правила требуют замены deno lint на ESLint",
      "Плагины запускаются как часть deno fmt"
    ],
    "correctIndex": 0,
    "explanation": "Deno поддерживает плагины линтежа для проектно-специфичных правил наряду со встроенными правилами.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Что делает `deno task` без аргументов?",
    "options": [
      "Автоматически запускает первую задачу",
      "Выдаёт ошибку, потому что имя задачи обязательно",
      "Перечисляет доступные задачи, определённые для проекта",
      "Запускает сервер разработки"
    ],
    "correctIndex": 2,
    "explanation": "Простой `deno task` печатает доступные имена задач, что удобно для поиска.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Разделяют ли воркеры память/глобальное состояние с главным потоком?",
    "options": [
      "Да; глобалы разделяются автоматически",
      "Нет; у каждого воркера своя глобальная область и цикл событий",
      "Разделяются только глобалы `var`",
      "SharedArrayBuffer — механизм разделения по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Смысл именно в изоляции: состояние должно передаваться через сообщения (или явные разделяемые буферы).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Для чего используется DENO_DIR?",
    "options": [
      "Он задаёт рабочий каталог",
      "Это флаг разрешения",
      "Он называет главный файл точки входа",
      "Он переопределяет каталог, где Deno хранит свой кэш (модули, кэш npm и т. д.)"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR перемещает глобальный кэш, что полезно в CI и песочницных окружениях.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Как обрабатываются файлы объявлений для нетипизированных JS-модулей в Deno?",
    "options": [
      "Через @ts-self-types в JS-файле или @ts-types в месте импорта, указывающие на .d.ts",
      "Deno автоматически подхватывает соседние файлы .d.ts, как tsc",
      "Типы никогда не присваиваемы импортам JS",
      "Только пакеты JSR могут поставлять типы"
    ],
    "correctIndex": 0,
    "explanation": "В отличие от tsc, Deno не угадывает соседние файлы .d.ts; вы указываете, где живут типы.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Что делает `deno publish`?",
    "options": [
      "Деплоит в продакшен Deno Deploy",
      "Собирает всё в один JS-файл для npm",
      "Проверяет типы, линтит, делает dry-run и публикует пакет, описанный deno.json, в JSR (с --dry-run для предпросмотра)",
      "Пушит код на GitHub"
    ],
    "correctIndex": 2,
    "explanation": "deno publish готовит и загружает пакет в JSR, сначала выполняя проверки.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "cli-tooling"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Как собирается покрытие в Deno?",
    "options": [
      "Покрытие всегда включено без флагов",
      "deno test --coverage запускает тесты с инструментированием, затем `deno coverage <dir>` печатает отчёты (при желании lcov)",
      "Работают только ручные счётчики в коде",
      "Для покрытия нужна внешняя настройка Istanbul"
    ],
    "correctIndex": 1,
    "explanation": "Встроенное покрытие интегрируется с тест-раннером и выдаёт стандартные отчёты.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Когда процесс Deno завершается естественным образом?",
    "options": [
      "Сразу после синхронного кода главного скрипта",
      "Только при вызове Deno.exit",
      "Когда разрешается первый промис",
      "Когда в цикле событий нет ожидающей работы (таймеров, серверов, операций), удерживающей его"
    ],
    "correctIndex": 3,
    "explanation": "Ожидающие серверы/таймеры держат процессы живыми, поэтому санитайзеры тестов помечают утечки.",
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
    "question": "Что делает `deno eval`?",
    "options": [
      "Вычисляет выражение/строку JavaScript/TypeScript, переданную в командной строке, и печатает результат",
      "Вычисляет бенчмарки производительности",
      "Запускает набор тестов проекта",
      "Компилирует deno.json"
    ],
    "correctIndex": 0,
    "explanation": "deno eval удобен для быстрых разовых выражений (с разрешениями по мере необходимости).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Что такое вендоринг в Deno (`deno vendor`)?",
    "options": [
      "Загрузка зависимостей в JSR",
      "Глобальная установка npm",
      "Копирование исходников зависимостей в локальный каталог vendor/, чтобы для запусков не нужны были сеть/кэш",
      "Удаление кэша"
    ],
    "correctIndex": 2,
    "explanation": "Вендоринг подходит для офлайн/изолированных сборок; deno.json указывает на отображения vendor.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Как участники рабочей области могут зависеть друг от друга как пакеты?",
    "options": [
      "Только через относительные импорты файлов между пакетами",
      "Через спецификаторы рабочей области jsr: / имена пакетов рабочей области, разрешающиеся локально (семантика plan/link)",
      "Через ручной npm link",
      "Они не могут зависеть друг от друга"
    ],
    "correctIndex": 1,
    "explanation": "Спецификаторы участников рабочей области разрешаются в соседние пакеты без предварительной публикации.",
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
    "question": "Что происходит, когда код без нужного разрешения пытается выполнить защищённую операцию, а запрос не может его предоставить?",
    "options": [
      "Он молча выполняется с ограниченной функциональностью",
      "Он автоматически перезапускается с --allow-all",
      "Он возвращает undefined без какой-либо ошибки",
      "Он выбрасывает ошибку PermissionDenied (DOMException с именем NotAllowedError в новых API)"
    ],
    "correctIndex": 3,
    "explanation": "Операции с отклонённым разрешением громко завершаются ошибкой разрешения, которую программа может поймать, но которая тайно не завершается успешно.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Что такое голый спецификатор, такой как 'lodash' или '@std/assert', в Deno?",
    "options": [
      "Спецификатор без схемы или префикса пути, который нужно разрешать через карту импортов, сокращённую обработку jsr:/npm: или зависимость package.json",
      "Файл в текущем каталоге с точно таким именем",
      "URL, который Deno получает с example.com",
      "Недопустимый импорт, всегда выбрасывающий ошибку"
    ],
    "correctIndex": 0,
    "explanation": "Голые спецификаторы разрешаются через карты импортов и конфигурацию зависимостей, а не как относительные пути.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Как Deno находит конфигурацию для файла во вложенной папке?",
    "options": [
      "Он читает deno.json только из текущего каталога",
      "Конфигурацию нужно передавать флагом при каждом запуске",
      "Он ищет вверх от файла (или рабочего каталога) ближайший deno.json / deno.jsonc / package.json",
      "Он объединяет каждый deno.json на всём диске"
    ],
    "correctIndex": 2,
    "explanation": "Deno обнаруживает конфигурацию, поднимаясь по каталогам, поэтому у вложенных проектов может быть свой deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Какова роль package.json в проекте Deno?",
    "options": [
      "Он игнорируется и вызывает ошибку",
      "Он может объявлять npm-зависимости и скрипты, которые Deno читает и учитывает",
      "Он заменяет main.ts как точку входа",
      "Он хранит флаги разрешений Deno"
    ],
    "correctIndex": 1,
    "explanation": "Deno читает package.json ради зависимостей и скриптов, поэтому гибридные проекты Node/Deno работают.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "deno-json"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Как моделируются тела запросов и ответы в Deno.serve?",
    "options": [
      "Только записями чанков в стиле колбэков, как res.write в Node",
      "В качестве тел разрешены только JSON-строки",
      "Ответы сначала нужно записывать в файлы",
      "Стандартными веб-потоками и значениями BodyInit: строки, Uint8Array, Blob, URLSearchParams, FormData и ReadableStream"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve говорит на стандартах Fetch, поэтому тела ответов могут быть любым BodyInit, включая потоки.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Для чего используется Deno.connect по сравнению с fetch?",
    "options": [
      "Для сырых TCP/UDP-соединений (и TLS через connectTls), а fetch говорит по HTTP",
      "Для обслуживания HTTP-запросов",
      "Для чтения файлов по сети",
      "Для разрешения спецификаторов jsr:"
    ],
    "correctIndex": 0,
    "explanation": "Deno.connect даёт низкоуровневый доступ к сокетам; прикладной HTTP обычно использует fetch на клиенте и Deno.serve на сервере.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какова стандартная веб-модель Streams в Deno?",
    "options": [
      "Только события чанков в стиле колбэков, как старые потоки Node",
      "Потоки существуют только для HTTP",
      "ReadableStream/WritableStream/TransformStream с ридерами и врайтерами, совместимые с телами Fetch",
      "Deno заменяет потоки синхронным чтением"
    ],
    "correctIndex": 2,
    "explanation": "Deno реализует API потоков WHATWG, используемые fetch и Deno.serve, плюс асинхронную итерацию.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Какие API в Deno преобразуют строки и байты UTF-8 друг в друга?",
    "options": [
      "Для всех преобразований нужен Buffer.from",
      "TextEncoder (строка в Uint8Array) и TextDecoder (байты в строку)",
      "Байты обрабатывает JSON.stringify",
      "Существует только TextEncoder из node:util, глобалов нет"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder/TextDecoder — стандартный веб-способ перемещаться между текстом и байтами.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Могут ли тесты Deno быть асинхронными?",
    "options": [
      "Нет; тестовые функции должны быть синхронными",
      "Для асинхронных тестов нужен специальный флаг",
      "Для асинхронных шагов нужен синхронный API node:test",
      "Да; колбэки Deno.test могут возвращать промис, и раннер их дожидается"
    ],
    "correctIndex": 3,
    "explanation": "Раннер дожидается асинхронных тестовых функций, что позволяет тестировать fetch, fs и серверы.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "В чём разница между рекомендованными правилами deno lint и форматированием?",
    "options": [
      "Lint ловит запахи корректности/стиля (например no-unused-vars); fmt только нормализует раскладку",
      "Lint также по умолчанию переписывает пробелы во всех случаях",
      "Fmt сообщает о неиспользуемых переменных",
      "Насчёт пересечения не стоит беспокоиться; это независимые понятия с разными задачами"
    ],
    "correctIndex": 0,
    "explanation": "Lint — это семантическая/стилевая диагностика; fmt — детерминированное форматирование с выводом; команды запускают и то, и другое.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Может ли одна задача зависеть от другой?",
    "options": [
      "Только через поле dependsOn в deno.json",
      "Задачи не могут вызывать другие задачи",
      "Да, вызовом `deno task <other>` внутри команды задачи (композиция через оболочку)",
      "Для зависимостей нужен отдельный инструмент в стиле make"
    ],
    "correctIndex": 2,
    "explanation": "Композиция делается вызовом deno task изнутри строки задачи через оболочку.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какие разрешения по умолчанию у воркера в Deno?",
    "options": [
      "Воркеры всегда получают --allow-all",
      "Он наследует разрешения главного потока, если не ограничен параметром deno.permissions воркера",
      "У воркеров никогда нет разрешений",
      "Разрешения задаются только в файле воркера"
    ],
    "correctIndex": 1,
    "explanation": "Модель такова: наследование с необязательным ограничением (включая 'none' или гранулярные списки).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Как следует поставлять секреты программе Deno?",
    "options": [
      "Жёстко прописывать в задачах deno.json",
      "Строковыми литералами в main.ts",
      "В комментариях в README",
      "Через переменные окружения (от хоста/CI/.env локально), никогда не жёстко в исходниках, которые попадут в коммит"
    ],
    "correctIndex": 3,
    "explanation": "Переменные окружения держат секреты вне контроля версий; сами файлы .env не следует коммитить.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "deno-json"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Какие возможности TypeScript, требующие генерации кода, Deno поддерживает при запуске?",
    "options": [
      "Возможности, влияющие на выполнение, такие как enums и namespaces, работают, потому что Deno транспиллирует, а не только стирает типы",
      "Поддерживается только стираемый синтаксис, enums завершаются ошибкой",
      "Для enums нужен флаг --unstable-ts",
      "Namespaces запрещены в Deno"
    ],
    "correctIndex": 0,
    "explanation": "Deno выполняет полную семантику TypeScript, в отличие от режима Node только со стиранием типов для некоторых возможностей.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Почему JSR требует типы TypeScript для пакетов?",
    "options": [
      "Только для генерации документации",
      "Типы в JSR — необязательное украшение",
      "Пакеты JSR ориентированы на TypeScript: опубликованные модули должны проходить проверку типов и поставлять объявления, чтобы потребители получали типы",
      "JSR автоматически конвертирует JS в TS"
    ],
    "correctIndex": 2,
    "explanation": "Требование типов держит экосистему типизированной от начала до конца и проверяется при публикации.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Можно ли отлаживать воркеры в Deno?",
    "options": [
      "Воркеры вообще нельзя отлаживать",
      "Да; при использовании флагов отладки воркеры появляются как отдельные цели проверки/потоки",
      "Только добавлением трассировки postMessage через console.log",
      "Воркеры автоматически сливаются с отладчиком родителя"
    ],
    "correctIndex": 1,
    "explanation": "Современный Deno показывает каждый воркер как отдельную цель отладки/поток.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "workers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Что такое нестабильные возможности в Deno?",
    "options": [
      "Возможности только в Deno Deploy",
      "Всё, чего нет в браузерах",
      "Стабильные API с дополнительной документацией",
      "Предварительные API за флагами --unstable-* (или списками unstable в deno.json), которые могут измениться без предупреждения"
    ],
    "correctIndex": 3,
    "explanation": "Нестабильные флаги открывают ещё не стабильную поверхность; продакшен-коду стоит относиться к ним как к движущимся целям.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Что производит `deno compile`?",
    "options": [
      "Автономный исполняемый бинарник, объединяющий скрипт и среду выполнения",
      "Папку dist с файлами .js",
      "Тарбол npm",
      "Образ Docker"
    ],
    "correctIndex": 0,
    "explanation": "Скомпилированные бинарники работают без установки Deno, соблюдая те же настройки разрешений по умолчанию, которые вы встраиваете/предоставляете при запуске.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Чем кэш Deno по умолчанию отличается от node_modules?",
    "options": [
      "Deno всегда создаёт node_modules, идентичный npm",
      "Кэша нет; скачивание при каждом запуске",
      "Модули/npm-пакеты живут в глобальном кэше (DENO_DIR); node_modules появляется с package.json или настройками nodeModulesDir",
      "Кэш по умолчанию внутри проекта"
    ],
    "correctIndex": 2,
    "explanation": "Режим глобального кэша держит проекты чистыми, при этом поддерживая взаимодействие с node_modules, когда это нужно.",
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
    "question": "Какую конфигурацию можно разделять из корня рабочей области?",
    "options": [
      "Только корневой README",
      "Задачи, параметры компилятора, настройки lint/fmt и карты импортов, определённые в корне, применяются по правилам обнаружения/объединения",
      "Ничего; у участников полностью изолированные конфигурации",
      "Разрешения для deno run (они остаются флагами CLI)"
    ],
    "correctIndex": 1,
    "explanation": "Корневая конфигурация уменьшает дублирование между участниками, при этом обнаружение ближайшей конфигурации всё ещё применяется.",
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
    "question": "Команда задачи `deno lint && deno fmt --check` завершается с ошибкой lint. Что произойдёт с частью fmt?",
    "options": [
      "Обе части выполняются всегда, независимо друг от друга",
      "Fmt автоматически выполняется первым",
      "Задача повторяет lint три раза",
      "Она не выполнится, потому что && прерывает цепочку при ненулевом коде завершения"
    ],
    "correctIndex": 3,
    "explanation": "Применяется семантика оболочки &&: команда с ошибкой останавливает цепочку (код завершения пробрасывается дальше).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Воркер, созданный с deno: { permissions: 'none' }, пытается выполнить Deno.readTextFile. Результат?",
    "options": [
      "PermissionDenied внутри воркера",
      "Он всё равно наследует read от родителя",
      "Он читает через прокси основного потока",
      "Воркер вообще не создаётся"
    ],
    "correctIndex": 0,
    "explanation": "permissions: 'none' убирает у этого воркера все возможности.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Файл .env в корне проекта содержит `PORT=8080`, а main.ts выполняет Deno.env.get('PORT') при запуске через deno run --allow-env. Результат?",
    "options": [
      "undefined; .env предназначен только для Node",
      "Ошибка: .env не разрешён",
      "'8080', потому что Deno автоматически загружает .env (если это не отключено)",
      "'PORT=8080' вместе с ключом"
    ],
    "correctIndex": 2,
    "explanation": "Автоматически загруженные значения из .env попадают в окружение процесса.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "С каким кодом завершается `deno check` на чистом проекте?",
    "options": [
      "1",
      "0",
      "2",
      "Он печатает все файлы и завершается с кодом 124"
    ],
    "correctIndex": 1,
    "explanation": "Успех — это код 0; ошибки дают ненулевой код, что подходит для проверки в CI.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Что делает `deno publish --dry-run`?",
    "options": [
      "Разворачивает пробный сервер",
      "Удаляет локальный пакет",
      "Публикует в npm вместо JSR",
      "Выполняет проверки публикации и показывает, что было бы опубликовано, ничего не загружая"
    ],
    "correctIndex": 3,
    "explanation": "Dry-run безопасно проверяет и показывает предварительный результат публикации, прежде чем совершить её по-настоящему.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "cli-tooling"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Стек падающего теста показывает util.ts, строка 12, но ошибка находится в main.ts, строка 3, где эта функция вызывается. Трассировка говорит о том, что…",
    "options": [
      "Исключение возникло в util.ts:12, вызванном из main.ts:3",
      "Важна только main.ts",
      "Номера строк — это смещения в обрезанном JS",
      "Трассировки TypeScript вымышлены"
    ],
    "correctIndex": 0,
    "explanation": "Идите по стеку от самого внутреннего кадра наружу, чтобы найти место вызова.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Скрипт устанавливает setInterval на 60 с и доходит до конца кода верхнего уровня. Как ведёт себя процесс?",
    "options": [
      "Он сразу завершается после кода верхнего уровня",
      "Он завершается через 1 с по умолчанию",
      "Он остаётся работать и срабатывает по таймеру, пока его не убьют или не очистят, потому что ожидающий таймер держит цикл событий занятым",
      "unref в стиле Node применяется автоматически"
    ],
    "correctIndex": 2,
    "explanation": "Живые таймеры и сокеты — это ожидающая работа, которая не даёт процессу завершиться естественным образом.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "`deno check main.ts` завершается с кодом 1 из-за ошибки типа. Что сделает `deno run main.ts` (тот же файл)?",
    "options": [
      "Тоже завершится с кодом 1 до запуска",
      "Всё равно запустит программу, поскольку обычный run просто вырезает типы без полной проверки",
      "Никогда не запустит .ts без прошедшей проверки",
      "Предложит исправить типы"
    ],
    "correctIndex": 1,
    "explanation": "Разделение run/check: check — это ворота качества, а run — это выполнение.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "typescript"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Сеть недоступна, но зависимости были закэшированы. `deno run main.ts`…",
    "options": [
      "Всегда завершается с ошибкой офлайн",
      "Повторно скачивает только заголовки",
      "Требует исключений --allow-net",
      "Работает из кэша для уже скачанных модулей"
    ],
    "correctIndex": 3,
    "explanation": "Закэшированные графы работают офлайн; новые незакэшированные спецификаторы завершатся с ошибкой.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Запуск `deno test` в корне рабочего пространства обнаруживает…",
    "options": [
      "Тесты во всех участниках рабочего пространства (с учётом конфигурации и исключений)",
      "Только файлы *_test.ts в корне",
      "Тесты только в первом участнике",
      "Ничего; рабочие пространства отключают обнаружение"
    ],
    "correctIndex": 0,
    "explanation": "Запуск из корня охватывает граф рабочего пространства, а отдельных участников можно запускать и по отдельности.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "testing"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Программа запущена с `--allow-net=api.example.com` и запрашивает через fetch `https://other.example.com/data`. Что происходит?",
    "options": [
      "fetch успешно выполняется, потому что --allow-net с любым значением разрешает все хосты",
      "Список хостов влияет только на серверы, а не на fetch",
      "fetch завершается с ошибкой разрешения, потому что этот хост не разрешён",
      "Запрос автоматически перенаправляется на api.example.com"
    ],
    "correctIndex": 2,
    "explanation": "Сетевое разрешение с ограничением по хосту разрешает только перечисленные хосты; другие хосты запрещены.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "`const mod = await import('./lazy.ts'); console.log(typeof mod.default);` — когда загружается lazy.ts?",
    "options": [
      "Во время разбора, до запуска любого кода верхнего уровня",
      "Когда выполняется вызов динамического import(), а не когда файл впервые запускается",
      "Только если передан --allow-net",
      "Никогда, динамические импорты в Deno не поддерживаются"
    ],
    "correctIndex": 1,
    "explanation": "Динамический import() загружает модуль по требованию, что позволяет разделять код и ленивую загрузку.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "В рабочем пространстве папка участника имеет собственный deno.json с задачами, и в корне тоже есть deno.json. Какая задача будет использована при запуске `deno task build` внутри папки участника?",
    "options": [
      "Всегда задачи из корневого deno.json, задачи участника игнорируются",
      "Оба набора задач объединяются, а корневой побеждает при конфликтах",
      "Ошибка, потому что два файла deno.json не могут сосуществовать",
      "Задачи из ближайшего deno.json (участника), а конфигурация рабочего пространства применяется по правилам обнаружения Deno"
    ],
    "correctIndex": 3,
    "explanation": "При обнаружении конфигурации используется ближайший deno.json, а рабочие пространства намеренно накладывают конфигурацию участников друг на друга.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "В проекте есть package.json с `\"scripts\": { \"test\": \"echo hi\" }\"`. Что делает запуск `deno task test`?",
    "options": [
      "Он запускает команду из скрипта package.json",
      "Он завершается с ошибкой, потому что задачи берутся только из deno.json",
      "Он запускает deno test на файлах *_test.ts",
      "Он сначала преобразует проект в deno.json"
    ],
    "correctIndex": 0,
    "explanation": "deno task также учитывает скрипты из package.json, что упрощает миграцию с проектов на Node.",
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
    "question": "Обработчик выполняет `return new Response(null, { status: 204 })`. Что получает клиент?",
    "options": [
      "Ответ 200 с телом 'null'",
      "Автоматический JSON с описанием ошибки",
      "204 No Content с пустым телом",
      "Перенаправление на /"
    ],
    "correctIndex": 2,
    "explanation": "Статус 204 означает отсутствие содержимого; тело null даёт именно такой результат.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Какую ошибку выбрасывает fetch к хосту, отсутствующему в --allow-net=example.com?",
    "options": [
      "HTTP-ответ 403 от хоста",
      "Ошибка разрешения (NotAllowedError/PermissionDenied) ещё до отправки любого запроса",
      "Только DNS TypeError",
      "Он молча использует прокси"
    ],
    "correctIndex": 1,
    "explanation": "Проверки разрешений происходят локально первыми: запрещённые хосты никогда не достигают сети.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "`const bytes = await Deno.readFile('./img.png'); console.log(bytes instanceof Uint8Array)` — что выведет?",
    "options": [
      "false; возвращается строка",
      "false; возвращается Blob",
      "Он выведет декодированный текст изображения",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "readFile возвращает необработанные байты как Uint8Array; readTextFile — это строковый вариант.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Что возвращает `new URLSearchParams('a=1&b=two').get('b')`?",
    "options": [
      "'two'",
      "'b=two'",
      "null",
      "['two']"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams разбирает строки запроса в доступ по ключу/значению.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Как запустить только тесты, совпадающие с шаблоном имени?",
    "options": [
      "deno test --only-name adds",
      "grep в тестовом файле",
      "deno test --filter 'adds' (фильтр по подстроке/регулярному выражению имени)",
      "Только установка переменной окружения DENO_FILTER"
    ],
    "correctIndex": 2,
    "explanation": "--filter выбирает тесты по имени, что ускоряет сфокусированные запуски.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "В файле плохо расставлены пробелы, и запускается `deno lint file.ts` (без флагов исправления). Что станет с файлом на диске после этого?",
    "options": [
      "Он будет автоматически переформатирован",
      "Он останется без изменений; lint только сообщает диагностики",
      "Он будет удалён, если lint завершится с ошибкой",
      "Он будет преобразован в .js"
    ],
    "correctIndex": 1,
    "explanation": "Lint не переписывает форматирование; это работа deno fmt.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Что выводит `deno task` (без аргументов) в проекте с задачами dev/build/test?",
    "options": [
      "Сразу запускает dev",
      "Ошибку со списком отсутствующего deno.json",
      "Содержимое deno.lock",
      "Список определённых имён задач"
    ],
    "correctIndex": 3,
    "explanation": "deno task без аргументов — это команда обнаружения и перечисления задач.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Что делает `worker.terminate()`, пока воркер занят вычислениями?",
    "options": [
      "Немедленно останавливает поток воркера",
      "Ставит в очередь сообщение о корректном завершении",
      "Перезапускает воркер",
      "Закрывает основной поток"
    ],
    "correctIndex": 0,
    "explanation": "terminate() работает резко: воркер останавливается сразу, не завершая текущую работу.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Что возвращает `Deno.env.has('MISSING')`, когда MISSING не задана?",
    "options": [
      "undefined",
      "Он выбрасывает NotFound",
      "false",
      "Пустую строку"
    ],
    "correctIndex": 2,
    "explanation": "has() — это булева проверка наличия; get() возвращает undefined для отсутствующей переменной.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "JS-файл add.js содержит `// @ts-check` и присваивает строковой переменной число. Что делает `deno check add.js`?",
    "options": [
      "Всегда игнорирует .js-файлы",
      "Сообщает об ошибке типа в этом файле",
      "Завершается ошибкой, потому что @ts-check предназначен только для Node",
      "Запускает add.js"
    ],
    "correctIndex": 1,
    "explanation": "Прагма @ts-check подключает JS-файл к проверке типов.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Добавление зависимости через `deno add jsr:@std/async` обновляет что именно?",
    "options": [
      "Только зависимости в package.json",
      "Глобальную установку npm",
      "node_modules/.bin",
      "Поля imports/dependencies в deno.json и lockfile с разрешённым спецификатором jsr:"
    ],
    "correctIndex": 3,
    "explanation": "deno add автоматически управляет deno.json (или package.json в npm-проектах) и блокировкой версий.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Импорт модуля завершается с ошибкой 'Cannot find module https://...' офлайн после очистки кэша. Первая диагностическая команда?",
    "options": [
      "deno info main.ts, чтобы проверить разрешение и состояние кэша",
      "deno fmt main.ts",
      "deno publish --dry-run",
      "Добавление --allow-all"
    ],
    "correctIndex": 0,
    "explanation": "Команда info показывает, что разрешил Deno и где он искал, отделяя сетевые проблемы от проблем со спецификаторами.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "modules-and-imports"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "`const out = await new Deno.Command('echo', { args: ['hi'] }).output(); console.log(new TextDecoder().decode(out.stdout).trim())` при --allow-run выводит…",
    "options": [
      "Он выбрасывает ошибку, потому что Command удалён в Deno 2",
      "Он выводит код завершения 0",
      "hi",
      "Ему требуется --allow-all"
    ],
    "correctIndex": 2,
    "explanation": "Deno.Command — это текущий API для подпроцессов; output() завершается успешно со status/stdout/stderr.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Что делает `deno cache main.ts` перед развёртыванием?",
    "options": [
      "Выполняет код верхнего уровня main.ts",
      "Предварительно скачивает граф зависимостей main.ts в кэш",
      "Только проверяет типы",
      "Кратковременно запускает сервер"
    ],
    "correctIndex": 1,
    "explanation": "Прогрев кэша позволяет избежать скачиваний при первом запуске в ограниченных или офлайн-развёртываниях.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "`deno vendor`, а затем запуск с офлайн-стилем vendored-конфигурации означает, что приложение полагается на…",
    "options": [
      "Всё ещё на глобальный кэш",
      "Реестр npm во время выполнения",
      "Серверы JSR",
      "Копии в каталоге vendor/ вместо сети или кэша"
    ],
    "correctIndex": 3,
    "explanation": "Вендоринг перемещает исходный код зависимостей в репозиторий для герметичных сборок.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "deno.json участника задаёт для fmt параметр lineWidth, отличающийся от корневого. Запуск deno fmt внутри участника использует…",
    "options": [
      "Настройки fmt участника (ближайшие)",
      "Всегда настройки корня",
      "Объединение с выбором большей ширины",
      "Ошибку из-за конфликтующей конфигурации"
    ],
    "correctIndex": 0,
    "explanation": "Ближайшая конфигурация побеждает для контекста проекта файла.",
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
    "question": "`Deno.permissions.request({ name: 'env' })` вызывается в терминале без флага --allow-env. Что может произойти?",
    "options": [
      "Он всегда завершается успешно со статусом granted",
      "Он всегда выбрасывает TypeError",
      "Он запрашивает у пользователя подтверждение и завершается со статусом granted только если пользователь одобрит",
      "Он редактирует deno.json, чтобы навсегда добавить разрешение"
    ],
    "correctIndex": 2,
    "explanation": "request() может запросить подтверждение в интерактивной сессии; ответ зависит от пользователя, а в неинтерактивных запусках может завершиться со статусом denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "`console.log(import.meta.resolve('./worker.ts'))` в /home/app/main.ts выводит значение какого вида?",
    "options": [
      "Неизменённую относительную строку './worker.ts'",
      "Строку абсолютного файлового URL, например 'file:///home/app/worker.ts'",
      "Объект Blob с содержимым файла",
      "Содержимое worker.ts"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.resolve возвращает полностью разрешённый абсолютный URL для спецификатора относительно текущего модуля.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "`deno fmt` форматирует .ts-файл, но один файл остаётся без форматирования. Вероятная причина в deno.json — что именно?",
    "options": [
      "deno.json не может влиять на форматирование",
      "Fmt форматирует только файлы, перечисленные в tasks",
      "Для форматирования файла самим CLI нужен --allow-read",
      "Путь к файлу исключён через fmt.exclude или исключение в стиле .gitignore/.denoignore"
    ],
    "correctIndex": 3,
    "explanation": "Настройки исключений в deno.json (fmt.exclude) и файлы игнорирования определяют, какие файлы трогает deno fmt.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Коду требуется CommonJS-пакет npm, который внутри использует require(). Под Deno он обычно работает, потому что…",
    "options": [
      "Слой npm в Deno поддерживает загрузку CJS-пакетов (включая их вызовы require) через свою реализацию совместимости",
      "Deno переписывает require в import на уровне исходного кода",
      "CJS-пакеты никогда не могут работать в Deno",
      "Пользователь должен добавить --allow-all, чтобы CJS загружался"
    ],
    "correctIndex": 0,
    "explanation": "Совместимость npm в Deno обрабатывает пакеты CommonJS, хотя разрешения на то, что делает пакет, всё равно применяются.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "`const server = Deno.serve(...); console.log(server.addr.port); await server.shutdown();` — что делает shutdown?",
    "options": [
      "Удаляет функцию-обработчик",
      "Закрывает только текущий запрос",
      "Корректно останавливает сервер, чтобы процесс мог завершиться (после завершения обрабатываемых запросов согласно его семантике)",
      "Перезапускает сервер на новом порту"
    ],
    "correctIndex": 2,
    "explanation": "shutdown() закрывает слушающий сервер, что тесты обычно используют для очистки перед завершением.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "testing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Как прочитать ответ fetch как JSON?",
    "options": [
      "const data = (await fetch(url)).body.json синхронно",
      "const data = await (await fetch(url)).json();",
      "JSON.parse(await fetch(url))",
      "res.json — это свойство, вызов не нужен"
    ],
    "correctIndex": 1,
    "explanation": "json() — это асинхронный метод у Response, который потребляет и разбирает тело.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Передача файлового потока в stdout через `await file.readable.pipeTo(Deno.stdout.writable)` при --allow-read делает что?",
    "options": [
      "Выводит только имя файла",
      "Требует --allow-write для stdout",
      "Выбрасывает ошибку, потому что у Deno.stdout нет записываемого потока",
      "Копирует содержимое файла в stdout порциями"
    ],
    "correctIndex": 3,
    "explanation": "Deno.stdout.writable — это WritableStream, поэтому передача через web-потоки работает напрямую.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Что выводит `console.log(typeof crypto.randomUUID())` в Deno?",
    "options": [
      "string",
      "undefined; Web Crypto нужен нестабильный флаг",
      "function",
      "object, которому нужны разрешения"
    ],
    "correctIndex": 0,
    "explanation": "crypto.randomUUID — это стандартная глобальная функция, возвращающая строку.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "environment"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "В тесте `assertThrows(() => { throw new Error('x'); })` проходит, когда…",
    "options": [
      "Колбэк завершается нормально",
      "Ошибка выводится в консоль",
      "Колбэк выбрасывает ошибку (по умолчанию любую), а если ничего не выбрасывается — тест падает",
      "assertThrows проверяет только возвращаемые значения"
    ],
    "correctIndex": 2,
    "explanation": "assertThrows проверяет выбрасывающее поведение; отсутствие выброса — это провал.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "jsr-publishing"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "deno.json задаёт для fmt параметр lineWidth 100. Затем запуск `deno fmt`…",
    "options": [
      "Игнорирует настройку; ширина жёстко равна 80",
      "Переносит длинные строки в соответствии с настроенной шириной там, где форматтер её применяет",
      "Задаёт порт HTTP-сервера",
      "Меняет тайм-ауты тестов"
    ],
    "correctIndex": 1,
    "explanation": "Параметры fmt в deno.json (lineWidth, indentWidth, quotes, semiColons) управляют форматтером.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Задаче сборки нужны два шага: `deno build ...`, а затем echo. Правильная композиция — это…",
    "options": [
      "Специальное поле-массив из нескольких команд",
      "На задачу разрешена только одна команда",
      "Задачи должны быть .ts-файлами",
      "\"build\": \"deno run build.ts && echo done\" (цепочка оболочки в одной командной строке)"
    ],
    "correctIndex": 3,
    "explanation": "Строки задач — это скрипты оболочки; объединяйте команды через && или ;.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Что делает `self.close()` внутри воркера?",
    "options": [
      "Завершает собственную область выполнения воркера (поток воркера заканчивается)",
      "Закрывает основной процесс",
      "Закрывает слушатели родителя",
      "Завершает всех воркеров"
    ],
    "correctIndex": 0,
    "explanation": "self.close() завершает этот воркер изнутри, подобно выходу из его скрипта.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "`Deno.env.set('X','1'); Deno.env.get('X')` при --allow-env выводит…",
    "options": [
      "undefined; set не влияет на get",
      "Он выбрасывает ошибку, потому что окружение доступно только для чтения",
      "'1'",
      "'X'"
    ],
    "correctIndex": 2,
    "explanation": "set меняет окружение процесса, а get это видит.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Импорт untyped.js из TS с `// @ts-types='./add.d.ts'` над импортом заставляет проверяющую систему…",
    "options": [
      "Автоматически вырезать типы из add.js",
      "Использовать объявления из add.d.ts для этого импорта",
      "Всегда скачивать типы из npm",
      "Требовать --allow-read во время проверки во всех случаях"
    ],
    "correctIndex": 1,
    "explanation": "@ts-types указывает проверяющей системе на объявления для нетипизированного модуля.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Опубликованный модуль использует относительный импорт без расширения './util' (без .ts). Каков исход публикации/проверки?",
    "options": [
      "Публикация автоматически переписывает его в ./util.ts",
      "JSR подставляет расширения в момент отдачи",
      "Предупреждаются только редакторы потребителей",
      "Публикация завершается с ошибкой проверки типов/публикации, потому что спецификаторам Deno нужны настоящие расширения"
    ],
    "correctIndex": 3,
    "explanation": "Относительные импорты без расширения ломают разрешение модулей в Deno, и проверки публикации их отлавливают.",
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
    "question": "Отчёт о покрытии показывает ветку на 0% с никогда не выполнявшимися строками. Лучший следующий шаг?",
    "options": [
      "Добавить тест, упражняющий эту ветку (или удалить мёртвый код, если он действительно недостижим)",
      "Добавить --allow-all, чтобы строки выполнялись",
      "Запустить deno fmt для выполнения строк",
      "Это можно игнорировать; покрытие влияет на скорость выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Непокрытые строки указывают на отсутствующие тесты или мёртвый код, с которым стоит разобраться.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Код использует API, требующий --unstable-kv, без этого флага. Типичный результат?",
    "options": [
      "Он молча работает, потому что нестабильные флаги чисто косметические",
      "Он автоматически включается в deno.json",
      "Ошибка во время выполнения/проверки типов, указывающая, что нестабильная возможность не включена",
      "Он откатывается к localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Нестабильные поверхности защищены флагами; включайте через флаг или через массив unstable в deno.json для каждой функции.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "`deno init my-app` создаёт в my-app обычно…",
    "options": [
      "Только README",
      "deno.json, главную точку входа (main.ts) и тестовую заготовку, например main_test.ts",
      "node_modules и package-lock.json",
      "Скомпилированный бинарный файл"
    ],
    "correctIndex": 1,
    "explanation": "Init создаёт стандартную стартовую структуру для немедленного запуска deno run/test.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "URL зависимости возвращает разное содержимое под тем же спецификатором при неизменённом lockfile. Как Deno это обнаруживает?",
    "options": [
      "Молча подменяет содержимое",
      "Сравнивает только метки времени",
      "Это важно только в режиме --frozen",
      "Хэши целостности в lockfile не совпадают, и Deno завершается с ошибкой/отказывается работать до обновления"
    ],
    "correctIndex": 3,
    "explanation": "Хэши в lockfile защищают от молчаливых изменений вышестоящего источника у закреплённых спецификаторов.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Корневой lockfile существует, но участник добавляет новую зависимость jsr: через deno add внутри участника. Обновление lockfile попадает в…",
    "options": [
      "deno.lock в корне рабочего пространства",
      "Новый deno.lock в packages/<member>/",
      "package-lock.json",
      "Нигде до публикации"
    ],
    "correctIndex": 0,
    "explanation": "Блокировка рабочего пространства централизована в корне.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Для чего нужны --allow-env, --allow-run и --allow-sys?",
    "options": [
      "Они управляют только версией Deno, которую печатает --version",
      "Они включают строгую проверку типов TypeScript",
      "Они предоставляют соответственно доступ к переменным окружения, запуск подпроцессов и системной информации",
      "Они требуются до того, как сможет выполниться любой JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Каждая возможность отдельная: --allow-env для Deno.env, --allow-run для Deno.Command и дочерних процессов, а --allow-sys для системных сведений, таких как uid и hostname.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Когда Deno скачивает и кэширует удалённые модули?",
    "options": [
      "Только во время `deno publish`",
      "По требованию при первом импорте (или через deno cache), сохраняя их в локальном кэше модулей",
      "Никогда; каждый запуск заново скачивает всё с нуля без кэша",
      "Только если модуль перечислен в package.json"
    ],
    "correctIndex": 1,
    "explanation": "Deno кэширует скачанные модули, поэтому последующие запуски быстрые и могут даже работать офлайн с закэшированным кодом.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Для чего нужен deno.lock и как его обычно ведут?",
    "options": [
      "Его правят вручную, чтобы менять версии",
      "Он хранит скомпилированный вывод JavaScript",
      "Он полностью заменяет deno.json",
      "Он закрепляет разрешённые версии зависимостей; Deno создаёт и обновляет его автоматически, а не вручную"
    ],
    "correctIndex": 3,
    "explanation": "Lockfile записывает точные разрешения для воспроизводимых установок; доверьте его ведение Deno, а не правьте вручную.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Как в Deno используются пакеты @types для нетипизированных пакетов npm?",
    "options": [
      "Через аннотации @ts-types или путём добавления пакета @types как зависимости, когда используется node_modules",
      "Пакеты @types запрещены в Deno",
      "Типы берутся только из JSR",
      "Deno автоматически генерирует типы для каждого пакета npm"
    ],
    "correctIndex": 0,
    "explanation": "Для пакетов npm без поставляемых типов аннотация @ts-types=\"npm:@types/<pkg>\" или добавление @types как зависимости даёт типизацию.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "typescript"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Что в Deno рекомендуют для автономных серверов эпохи `deno serve` по сравнению с Deno.serve?",
    "options": [
      "deno serve — единственный способ запустить сервер",
      "Deno.serve устарел в пользу только node:http",
      "Современный Deno предпочитает писать явные обработчики Deno.serve в коде; рантайм предоставляет API сервера, а не отдельную команду сервера для логики приложения",
      "Серверы должны писаться во фреймворке, таком как Fresh"
    ],
    "correctIndex": 2,
    "explanation": "Deno.serve — это первоклассный способ строить HTTP-серверы в Deno 2, а фреймворки строятся поверх него.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "cli-tooling"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Как Deno обрабатывает WebSocket-соединения на стороне клиента?",
    "options": [
      "Только через пакеты node:ws",
      "Со стандартным глобальным API WebSocket, защищённым --allow-net",
      "WebSocket в Deno доступны только на сервере",
      "Им требуется --allow-run"
    ],
    "correctIndex": 1,
    "explanation": "WebSocket — это API веб-платформы в Deno и, как fetch, нуждается в сетевом разрешении.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Как проверить, существует ли путь, не читая его, в Deno?",
    "options": [
      "Главный способ — синхронный булев API Deno.exists(path)",
      "stat всегда возвращает false для отсутствующих файлов, не выбрасывая ошибку",
      "Для проверки существования нужен --allow-run",
      "Попробовать Deno.stat(path) и перехватить NotFound или использовать асинхронные помощники доступа, где они доступны"
    ],
    "correctIndex": 3,
    "explanation": "stat выбрасывает NotFound для отсутствующих путей; паттерн exists через stat это обрабатывает. Отметим, что Deno.existsSync существует, но предпочтителен асинхронный стиль.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Что возвращает crypto.randomUUID() в Deno?",
    "options": [
      "Случайную строку UUID версии 4 по RFC 4122 из Web Crypto API",
      "Последовательный целочисленный id",
      "Хэш только от текущего времени",
      "Значение, которому требуется --allow-env"
    ],
    "correctIndex": 0,
    "explanation": "Web Crypto доступен без разрешений и предоставляет randomUUID и криптографию crypto.subtle.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "environment"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Что проверяют санитайзеры Deno.test по умолчанию?",
    "options": [
      "Только использование памяти",
      "Содержимое сетевого трафика",
      "Утекающие операции, таймеры и ресурсы после теста, сообщая о них как об ошибках, если параметры санитайзеров не отключены",
      "Ошибки типов"
    ],
    "correctIndex": 2,
    "explanation": "Санитайзеры ресурсов, операций и таймеров отлавливают утёкшие дескрипторы (интервалы, открытые файлы, ожидающие операции), которые зависали бы или портили последующие тесты.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "runtime-core"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Как deno lint и deno fmt обращаются с файлами, исключёнными в deno.json?",
    "options": [
      "Исключённые файлы вызывают ошибку",
      "Исключённые пути пропускаются соответствующей командой",
      "Исключения влияют только на deno check",
      "deno fmt всё равно форматирует исключённые файлы"
    ],
    "correctIndex": 1,
    "explanation": "fmt.exclude / lint.exclude (и файлы игнорирования) оставляют сгенерированный или вендоренный код без изменений.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "С каким окружением выполняются задачи deno?",
    "options": [
      "Автоматический --allow-all для deno run внутри задач",
      "Переменные окружения из .env загружаются только задачами, никогда run",
      "Задачи выполняются без разрешений",
      "Текущее окружение оболочки плюс контекст проекта; флаги и разрешения для команд deno должны быть в самой командной строке задачи"
    ],
    "correctIndex": 3,
    "explanation": "Задача вида \"deno run --allow-read main.ts\" должна сама прописывать свои флаги; задачи волшебным образом разрешения не выдают.",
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
    "question": "Когда в Deno уместно использовать воркер?",
    "options": [
      "Для интенсивных по CPU вычислений, которые блокировали бы цикл событий основного потока",
      "Для простого HTTP-запроса fetch (он и так асинхронен)",
      "Для чтения одного маленького файла",
      "Всякий раз, когда код длинный, независимо от блокирования"
    ],
    "correctIndex": 0,
    "explanation": "Асинхронный ввод-вывод не блокирует цикл; воркеры окупают свои накладные расходы на тяжёлых синхронных вычислениях.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Deno.env.get выбрасывает ошибку или возвращает undefined для отсутствующей переменной?",
    "options": [
      "Он всегда выбрасывает NotFound",
      "Он всегда возвращает пустую строку",
      "Он возвращает undefined для отсутствующих имён (get возвращает string | undefined)",
      "Он возвращает 'null'"
    ],
    "correctIndex": 2,
    "explanation": "Отсутствующие переменные через get() дают undefined; has() различает наличие.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Куда Deno кладёт скомпилированный JavaScript для .ts-файла, который он запускает?",
    "options": [
      "Рядом с исходником в виде .js",
      "В свой внутренний кэш (см. deno info), а не рядом с исходником; вывод в стиле outDir не создаётся",
      "По умолчанию в dist/",
      "Нигде; V8 напрямую запускает TS"
    ],
    "correctIndex": 1,
    "explanation": "Отсутствие эмиссии на диск означает отсутствие каталога dist, которым нужно управлять в обычных сценариях deno run.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Что такое поле exports в публикуемом deno.json?",
    "options": [
      "Файлы, исключённые из публикации",
      "Имена бинарников npm",
      "Объявления разрешений",
      "Отображение подпутей в файлы точек входа, которые потребители могут импортировать из пакета"
    ],
    "correctIndex": 3,
    "explanation": "Exports определяют публичную поверхность API; неэкспортированные файлы не входят в контракт пакета.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Чем полезен `deno info` при отладке проблем с модулями?",
    "options": [
      "Он показывает разрешённые зависимости, расположения кэша и граф модулей для файла/скрипта",
      "Он печатает профили CPU",
      "Он выполняет проверку типов",
      "Он перечисляет значения переменных окружения (включая секреты)"
    ],
    "correctIndex": 0,
    "explanation": "deno info диагностирует проблемы разрешения и кэширования, часто вызывающие путаницу с сообщением 'module not found'.",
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
    "question": "Для чего полезны Deno.version и информация о сборке?",
    "options": [
      "Как замена проверкам разрешений",
      "Для чтения переменных окружения",
      "Для обнаружения возможностей в рантайме и отчётов об ошибках: строки версий deno, v8 и typescript",
      "Для разбора URL"
    ],
    "correctIndex": 2,
    "explanation": "Самопроверка версии помогает адаптироваться к различиям рантайма между релизами.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "environment"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Что делает `deno bench`?",
    "options": [
      "Только профилирует CPU",
      "Запускает бенчмарк-функции, зарегистрированные через Deno.bench, с проверкой типов по умолчанию",
      "Запускает модульные тесты быстрее",
      "Форматирует файлы бенчмарков"
    ],
    "correctIndex": 1,
    "explanation": "Бенчмарки в файлах *_test/bench выполняются и замеряются по времени через deno bench.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "testing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Можно ли закреплять версии в спецификаторах jsr:/npm:?",
    "options": [
      "Версии игнорируются; всегда последняя",
      "Для закрепления нужен только package.json",
      "Могут встречаться только мажорные версии",
      "Да, например jsr:@std/assert@1 или npm:express@4; затем lockfile закрепляет точные разрешения патчей"
    ],
    "correctIndex": 3,
    "explanation": "Диапазоны в спецификаторе выражают намерение; lockfile закрепляет точные сборки.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "jsr-publishing"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Как `deno task` ведёт себя внутри папки участника рабочего пространства?",
    "options": [
      "Он находит ближайший deno.json (участника или корневой) и запускает задачи этого контекста",
      "Всегда корневые задачи, независимо от cwd",
      "Завершается с ошибкой внутри участников",
      "Запускает задачи каждого участника"
    ],
    "correctIndex": 0,
    "explanation": "Обнаружение ближайшей конфигурации делает естественными рабочие процессы по пакетам.",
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
    "question": "Почему --allow-all не рекомендуется для обычных приложений?",
    "options": [
      "Он медленнее ограниченно заданных флагов",
      "Он не даёт запускаться файлам TypeScript",
      "Он выдаёт каждое разрешение, убирая границу безопасности Deno и принцип наименьших привилегий",
      "Он доступен только в Windows"
    ],
    "correctIndex": 2,
    "explanation": "--allow-all (псевдоним -A) полностью отключает модель разрешений, поэтому ошибка или вредоносная зависимость получает неограниченный доступ к хосту.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Что контролирует `export` в модуле Deno?",
    "options": [
      "Может ли файл использовать TypeScript",
      "К каким именам импортирующие модули имеют доступ; неэкспортированные привязки остаются приватными для модуля",
      "Нужен ли модулю --allow-read",
      "Порядок выполнения модулей"
    ],
    "correctIndex": 1,
    "explanation": "Модули ES инкапсулируют код: импортирующим видны только экспортированные привязки, что сохраняет модули компонуемыми.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "jsr-publishing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Что настраивают поля 'lint' и 'fmt' в deno.json?",
    "options": [
      "Флаги разрешений рантайма",
      "Порты HTTP-сервера",
      "Пороги покрытия тестами",
      "Правила, исключения и параметры форматирования для `deno lint` и `deno fmt`"
    ],
    "correctIndex": 3,
    "explanation": "Общепроектные настройки lint и форматирования живут в deno.json, чтобы каждый участник и каждый запуск в CI использовал один и тот же стиль.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Каковы ограничения Deno в отношении совместимости с Node?",
    "options": [
      "Большие, но не полные: некоторые малоизвестные встроенные модули, нативные дополнения и граничные поведения могут отсутствовать или быть нестабильными",
      "Перенос гарантирован: каждая программа на Node работает без изменений",
      "Поддерживается только модуль node:fs",
      "Для совместимости сначала требуется транспиляция всего кода"
    ],
    "correctIndex": 0,
    "explanation": "Deno покрывает большинство API Node и многие пакеты npm, но полная стопроцентная совместимость для каждого граничного случая не обещается.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "runtime-core"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Что происходит с другими запросами, если обработчик Deno.serve никогда не возвращает промис своего Response?",
    "options": [
      "Весь сервер зависает для всех запросов",
      "Deno убивает процесс через секунду",
      "Этот запрос остаётся в ожидании; другие запросы всё равно могут обрабатываться параллельно",
      "Обработчик автоматически повторяется"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики асинхронны для каждого запроса: ожидающий обработчик удерживает только свой запрос, а не сервер.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Может ли fetch() автоматически следовать перенаправлениям?",
    "options": [
      "Никогда; перенаправления всегда выбрасывают ошибку",
      "Да, по умолчанию (redirect: 'follow'), с учётом уже выданного разрешения для исходного домена",
      "Только с --allow-all",
      "Только для перенаправлений на тот же хост в Deno"
    ],
    "correctIndex": 1,
    "explanation": "fetch следует перенаправлениям по умолчанию; каждый переход всё равно подпадает под сетевое разрешение.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Что делают Deno.makeTempDir / makeTempFile?",
    "options": [
      "Всегда создают файлы в корне проекта",
      "Гарантируют фиксированное имя файла для совместного использования",
      "Обходят разрешение на запись",
      "Создают временный каталог/файл со случайным именем, обычно в системном временном каталоге ОС"
    ],
    "correctIndex": 3,
    "explanation": "Помощники для временных файлов дают пути рабочей области без коллизий для тестов и обработки, всё равно под правилами разрешения на запись.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "testing"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Чем Deno.URL отличается от работы со строковыми путями?",
    "options": [
      "URL — это стандартный парсер URL WHATWG; new URL('./x', import.meta.url) разрешает относительные спецификаторы",
      "Строки URL всегда трактуются как пути файловой системы",
      "URL доступен только в браузерах",
      "Относительные URL нельзя разрешать в Deno"
    ],
    "correctIndex": 0,
    "explanation": "Разрешение URL лежит в основе модулей, воркеров, маршрутизации и fetch в Deno.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "modules-and-imports"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Как `deno test` обращается с разрешениями для тестового кода?",
    "options": [
      "Тесты всегда запускаются с --allow-all",
      "Разрешения выдаются автоматически для каждого теста",
      "С теми же флагами разрешений, что переданы deno test, например deno test --allow-read --allow-net",
      "Тестовые файлы вообще не могут использовать fs/net"
    ],
    "correctIndex": 2,
    "explanation": "Тесты — это обычные программы Deno с точки зрения разрешений; передавайте флаги, нужные вашим тестам.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "permissions"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Зачем запускать `deno lint` и `deno fmt --check` в CI?",
    "options": [
      "CI запускает их только для документации",
      "Чтобы обеспечивать стиль и отлавливать проблемы до слияния, проваливая сборку при нарушениях",
      "Форматирование чисто косметическое, поэтому CI никогда его не проверяет",
      "Lint автоматически исправляет ошибки типов"
    ],
    "correctIndex": 1,
    "explanation": "Проверка в CI сохраняет единообразие кодовой базы; --check в режиме fmt завершает работу с ошибкой вместо перезаписи.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Чем задачи отличаются от `deno run`?",
    "options": [
      "Это одинаковые команды",
      "deno task компилирует TypeScript в JS",
      "deno run только запускает задачи",
      "Задачи — это именованные команды проекта (обёртки build/test/dev), определённые в конфигурации; deno run напрямую выполняет скрипт/модуль"
    ],
    "correctIndex": 3,
    "explanation": "Используйте задачи для повторяемых многошаговых рабочих процессов проекта; используйте run для разовых запусков скриптов.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Как обычно переносимо ссылаться на файл воркера в Deno?",
    "options": [
      "new Worker(new URL('./worker.ts', import.meta.url).href, { type: 'module' }) или import.meta.resolve(...)",
      "new Worker('./worker.ts') относительно воркера во всех случаях",
      "Голый спецификатор, разрешённый только из imports в deno.json",
      "Воркерами могут быть только URL https"
    ],
    "correctIndex": 0,
    "explanation": "Надёжный паттерн — разрешение на основе URL относительно текущего модуля.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Какие переменные окружения широко влияют на поведение Deno?",
    "options": [
      "Имеет значение только PATH",
      "Переменные окружения не могут влиять на CLI",
      "Примеры: DENO_DIR (кэш), NO_COLOR, DENO_NO_PACKAGE_JSON, флаги, связанные с CI, и переключатели нестабильных функций через окружение",
      "Все переменные DENO_* читает только пользовательский код"
    ],
    "correctIndex": 2,
    "explanation": "Сам CLI обращается к нескольким переменным DENO_* для кэша, вывода и поведения функций.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Как Deno относится к существующему tsconfig.json?",
    "options": [
      "tsconfig.json вызывает ошибку в Deno",
      "Он автоматически обнаруживает его и использует для проверки типов/LSP, если compilerOptions в deno.json не имеют приоритета",
      "Его нужно удалить, чтобы что-то запустить",
      "Tsconfig читают только редакторы, никогда CLI"
    ],
    "correctIndex": 1,
    "explanation": "Существующие tsconfig облегчают миграцию; параметры только для эмиссии игнорируются с предупреждениями.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Могут ли пакеты JSR зависеть от npm и других пакетов JSR?",
    "options": [
      "Пакеты JSR должны быть без зависимостей",
      "Зависимостями могут быть только пакеты @std",
      "Зависимости npm встраиваются при публикации",
      "Да; зависимости в deno.json могут включать спецификаторы jsr: и npm:, разрешённые через lockfile/карту импортов"
    ],
    "correctIndex": 3,
    "explanation": "Пакеты компонуются: пакеты JSR могут зависеть от других пакетов JSR и npm.",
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
    "question": "Как трассировки стека в Deno указывают для TypeScript?",
    "options": [
      "Они отображаются обратно в расположения исходника .ts (файл и строка), а не в обрезанный JS",
      "Они всегда указывают во внутренний кэшированный JS",
      "Трассировки стека отключены для TS",
      "Появляются только номера строк без имён файлов"
    ],
    "correctIndex": 0,
    "explanation": "Отображение исходного кода встроено, поэтому ошибки ссылаются прямо на ваши строки TypeScript.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Как запускаются подпроцессы в современном Deno?",
    "options": [
      "Только через node:child_process и никогда через API Deno",
      "Для подпроцессов требуется --allow-all",
      "С помощью Deno.Command (асинхронный spawn/output), заменяющего более старый API Deno.run",
      "Deno.Command только синхронный"
    ],
    "correctIndex": 2,
    "explanation": "Deno.Command запускает программы с --allow-run, захватывая status/stdout/stderr.",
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
    "question": "Как глобальные флаги CLI, такие как --allow-read, применяются в `deno run --allow-read main.ts`?",
    "options": [
      "Все флаги где угодно — это собственные флаги Deno",
      "Флаги до имени скрипта настраивают этот вызов; аргументы после скрипта — это аргументы программы",
      "Флаги после скрипта всё равно являются разрешениями рантайма",
      "Флаги разрешений должны идти в deno.json"
    ],
    "correctIndex": 1,
    "explanation": "Порядок важен: флаги deno предшествуют точке входа; всё остальное принадлежит вашей программе (Deno.args).",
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
    "question": "Что происходит при `deno cache --reload` (или --reload с указанием конкретного модуля)?",
    "options": [
      "Удаляет исходные файлы",
      "Очищает только результаты тестов",
      "Обновляет сам Deno",
      "Принудительно повторно скачивает/разрешает модули вместо использования закэшированных копий"
    ],
    "correctIndex": 3,
    "explanation": "Reload — это лекарство от устаревших/повреждённых кэшей или случая, когда вышестоящий источник неожиданно изменился.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Когда рабочее пространство избыточно по сравнению с одним deno.json?",
    "options": [
      "Для однопакетных проектов достаточно обычного deno.json; рабочие пространства окупаются при нескольких взаимосвязанных пакетах",
      "Всегда используйте рабочее пространство, даже для одного файла",
      "Рабочие пространства предназначены только для проектов npm",
      "Одиночные проекты не могут публиковаться из рабочих пространств"
    ],
    "correctIndex": 0,
    "explanation": "Выбирайте структуру по числу пакетов: один пакет — одна конфигурация; много пакетов — рабочее пространство.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Как разрешения ведут себя для импортированных удалённых модулей?",
    "options": [
      "Каждый удалённый модуль автоматически получает --allow-all",
      "Удалённые модули никогда не могут пользоваться разрешениями",
      "Они выполняются с разрешениями, выданными главной программе в командной строке, а не с отдельным полным набором для каждого модуля",
      "Разрешения нужно повторно выдавать внутри каждого файла модуля"
    ],
    "correctIndex": 2,
    "explanation": "Разрешения Deno — это свойство вызова процесса; зависимости разделяют выданный набор, поэтому важны флаги наименьших привилегий.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Можно ли использовать deno.jsonc вместо deno.json?",
    "options": [
      "Нет, комментарии в конфигурации всегда являются ошибкой",
      "Да; вариант .jsonc допускает комментарии и завершающие запятые",
      "Только для конфигурации публикации",
      "Только когда в проекте нет задач"
    ],
    "correctIndex": 1,
    "explanation": "Deno принимает deno.jsonc для конфигурации в формате JSON с комментариями, которую многие команды предпочитают ради читаемости.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Как обработчик может возвращать JSON с правильным типом содержимого в Deno.serve?",
    "options": [
      "Response.json(obj) — единственный возможный способ",
      "Установив для Deno.serve режим JSON",
      "Тип содержимого в Deno всегда text/html",
      "new Response(JSON.stringify(obj), { headers: { 'content-type': 'application/json' } })"
    ],
    "correctIndex": 3,
    "explanation": "Создайте Response со строковым телом JSON и заголовком типа содержимого application/json (Response.json() — удобный помощник, где доступен).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Как Deno обращается с путями файлов, являющимися каталогами, при вызове на них readTextFile?",
    "options": [
      "Он отклоняет/выбрасывает ошибку, потому что каталог не является читаемым файлом",
      "Он возвращает пустую строку",
      "Он возвращает листинг каталога в виде текста",
      "Он читает первый файл внутри"
    ],
    "correctIndex": 0,
    "explanation": "Несоответствия типов (каталог вместо файла) проявляются как ошибки, а не молчаливые догадки.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Выполняет ли `deno test` проверку типов по умолчанию?",
    "options": [
      "Нет, проверка типов в тестах никогда не выполняется",
      "Только с флагом --check=test",
      "Да, он проверяет типы тестовых файлов (используйте --no-check, чтобы пропустить)",
      "Ошибки типов всегда игнорируются в тестах"
    ],
    "correctIndex": 2,
    "explanation": "deno test запускает проверяющую систему, если не передан --no-check, как и deno bench.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Доступны ли задачи deno в проектах только с package.json?",
    "options": [
      "Нет; для задач обязателен deno.json",
      "Да; `deno task <script>` запускает скрипты из package.json",
      "Только после преобразования скриптов в deno.json",
      "Для задач из package.json нужен установленный npm"
    ],
    "correctIndex": 1,
    "explanation": "deno task читает и задачи из deno.json, и скрипты из package.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Может ли код Deno сам устанавливать переменные окружения через Deno.env.set?",
    "options": [
      "Никогда; окружение в Deno доступно только для чтения",
      "Только дочерние процессы могут видеть установленные значения",
      "Для установки требуется --allow-write",
      "Да, когда это разрешает --allow-env, влияя на окружение текущего процесса"
    ],
    "correctIndex": 3,
    "explanation": "Deno.env.set/delete меняют окружение процесса при том же разрешении.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Что нужно учитывать при публикации пакета JSR в отношении slow types и документации?",
    "options": [
      "Публикация проверяет, что типы достаточно быстрые/явные, и генерирует документацию по соглашениям JSR",
      "JSR запрещает JSDoc",
      "Документация генерируется только в редакторе",
      "Публикация завершается с ошибкой, если в каком-либо файле нет раздела README"
    ],
    "correctIndex": 0,
    "explanation": "Проверки deno publish lint/docs (включая slow types) помогают потребителям получать быстрые, хорошо типизированные пакеты.",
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
    "question": "Что содержит Deno.args?",
    "options": [
      "Флаги CLI для самого deno (--allow-read и т. д.)",
      "Имена переменных окружения",
      "Аргументы командной строки после имени скрипта, переданные deno run",
      "Содержимое конфигурационного файла"
    ],
    "correctIndex": 2,
    "explanation": "Аргументы после точки входа — это аргументы приложения; собственные флаги Deno идут перед скриптом.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Как карты импортов взаимодействуют с lockfile?",
    "options": [
      "Карты импортов заменяют блокировку",
      "Карты импортов выбирают спецификаторы; lockfile записывает, во что эти спецификаторы разрешились",
      "Закреплённые версии молча переопределяют карты импортов",
      "Оба должны содержать одинаковые строки версий"
    ],
    "correctIndex": 1,
    "explanation": "Карты и lockfile работают сообща: намерение в конфигурации, точность в блокировке.",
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
    "question": "Какая команда правильно запускает серверный скрипт, которому нужно прочитать конфигурационный файл, слушать сеть и прочитать одну переменную окружения — и больше ничего?",
    "options": [
      "deno run -A main.ts — единственная правильная минимальная форма",
      "deno run --allow-all main.ts",
      "deno run --allow-read --allow-write --allow-run main.ts",
      "deno run --allow-read=config.json --allow-net --allow-env=PORT main.ts"
    ],
    "correctIndex": 3,
    "explanation": "Наименьшие привилегии: ограничить чтение конфигурацией, разрешить net для прослушивания и разрешить только переменную окружения PORT.",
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
    "question": "Импорт одного модуля через './a.ts' и через абсолютный файловый URL на тот же файл даёт сколько экземпляров модуля?",
    "options": [
      "Один экземпляр, потому что Deno кэширует модули по разрешённому URL",
      "Два экземпляра, по одному на написание",
      "Ноль экземпляров, пока модуль не будет использован",
      "Один на каждый оператор import, независимо от URL"
    ],
    "correctIndex": 0,
    "explanation": "Идентичность модуля определяется разрешённым URL, поэтому эквивалентные спецификаторы разделяют один экземпляр модуля и его состояние.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "В проекте есть package.json, но нет deno.json. Где Deno всё равно может найти задачи и зависимости?",
    "options": [
      "Нигде; Deno требует deno.json, чтобы что-либо запустить",
      "Только из сгенерированной папки node_modules",
      "Из скриптов и зависимостей package.json, который Deno читает как проект, совместимый с Node",
      "Из задач в tsconfig.json"
    ],
    "correctIndex": 2,
    "explanation": "Deno взаимодействует с проектами package.json: читает из него скрипты и зависимости npm.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "`import path from 'node:path'; path.join('a','b')` на POSIX выводит что?",
    "options": [
      "a\\b на каждой платформе",
      "a/b (логика разделителя путей платформы из реализации, совместимой с Node)",
      "Ошибку, потому что node:path не поддерживается",
      "Строку 'a'"
    ],
    "correctIndex": 1,
    "explanation": "node:path следует семантике Node, используя правила разделителя хост-платформы.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Обработчик возвращает `new Response('x', { headers: { 'x-custom': '1' } })`. Клиентский fetch проверяет res.headers.get('x-custom').",
    "options": [
      "Завершается со значением null; пользовательские заголовки вырезаются",
      "Выбрасывает ошибку, потому что заголовкам нужен --allow-env",
      "Завершается со значением 'x'",
      "Завершается со значением '1'"
    ],
    "correctIndex": 3,
    "explanation": "Заголовки, установленные на Response, отправляются клиенту и читаются через API Headers.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "`fetch(url, { signal })`, где signal получен от AbortController, для которого abort() уже был вызван, — что происходит?",
    "options": [
      "fetch отклоняется с AbortError, и ни один запрос не завершается",
      "Запрос всё равно отправляется",
      "Он завершается успешно с Response со статусом 0",
      "Он запрашивает --allow-net"
    ],
    "correctIndex": 0,
    "explanation": "Уже прерванный сигнал заставляет fetch сразу отклониться с AbortError.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "`await Deno.remove('./tmp.txt')` для отсутствующего пути без опций force делает что?",
    "options": [
      "Молча завершается успешно",
      "Создаёт пустой файл",
      "Отклоняется с NotFound",
      "Удаляет содержащий каталог"
    ],
    "correctIndex": 2,
    "explanation": "remove выбрасывает ошибку для отсутствующих путей, если только не применяются соответствующие параметры вроде recursive/force там, где это уместно.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Код: `const id = setInterval(() => console.log('tick'), 1000); clearInterval(id);` — сколько раз выведется tick?",
    "options": [
      "Один раз сразу",
      "Ноль раз, потому что интервал очищается прежде, чем сможет сработать",
      "Tick будет выводиться вечно до завершения процесса",
      "Он выбрасывает ошибку, потому что clearInterval нужен id тайм-аута"
    ],
    "correctIndex": 1,
    "explanation": "Очистка до истечения задержки не даёт выполниться ни одному колбэку.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Тестовый файл назван sum.ts (без суффикса _test) и содержит вызовы Deno.test. Что обычный `deno test` с ним сделает?",
    "options": [
      "Он запускает каждую экспортированную тестовую функцию",
      "Он автоматически переименовывает файл",
      "Он завершается с ошибкой без --allow-all",
      "Он не обнаруживает и не запускает его по умолчанию, потому что имя файла не соответствует шаблонам тестов"
    ],
    "correctIndex": 3,
    "explanation": "Переименуйте в sum_test.ts или укажите файл явно: `deno test sum.ts`.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "`deno lint --rules` (или эквивалентный вывод списка) используют для того, чтобы…",
    "options": [
      "Посмотреть доступные и включённые правила lint и теги",
      "Запустить все правила как исправления",
      "Форматировать по правилам lint",
      "Перечислить пакеты npm"
    ],
    "correctIndex": 0,
    "explanation": "Просмотр правил помогает настраивать lint.tags/exclude в deno.json.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Передача дополнительных аргументов: задача deno.json `\"greet\": \"deno run greet.ts\"`, запуск как `deno task greet -- world`. Что получает greet?",
    "options": [
      "Ничего; дополнительные аргументы игнорируются с ошибкой",
      "Аргументы добавляются к имени задачи",
      "Проброшенные аргументы после команды задачи (world как аргумент)",
      "--world становится флагом разрешения"
    ],
    "correctIndex": 2,
    "explanation": "deno task пробрасывает завершающие аргументы базовой команде.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Регистрация self.onmessage ПОСЛЕ задержки с top-level await в воркере может вызвать…",
    "options": [
      "Ничего; сообщения ставятся в очередь навсегда",
      "Пропуск сообщений, отправленных во время задержки, потому что обработчик ещё не зарегистрирован",
      "Получение воркером --allow-all",
      "Дублирующую доставку"
    ],
    "correctIndex": 1,
    "explanation": "Регистрируйте обработчики до первого await в модулях воркеров; иначе сообщения могут теряться.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Запуск дочернего процесса через Deno.Command, которому нужно передать переменную: обычный способ — это…",
    "options": [
      "Дочерний процесс всегда разделяет объект Deno.env по ссылке",
      "Переменные окружения никогда не доходят до подпроцессов",
      "Наследуется только PATH и ничего больше",
      "Передавать опции env в Command (env/envClear) — дочерние процессы не наследуют автоматически каждое изменение Deno.env сверх обычного наследования"
    ],
    "correctIndex": 3,
    "explanation": "Deno.Command принимает карты env и по умолчанию наследует окружение процесса согласно своим опциям.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Свойство-параметр функции в `class P { constructor(private x: number) {} }` выполняется под deno run. Исход?",
    "options": [
      "Оно работает, потому что Deno транспиллирует влияющие на рантайм возможности TS",
      "Оно завершается с ошибкой: разрешён только стираемый синтаксис",
      "Для этого в Deno требуется tsx",
      "Оно молча игнорируется, а x равен undefined"
    ],
    "correctIndex": 0,
    "explanation": "Свойства-параметры генерируют код конструктора, который обрабатывает транспилятор Deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Код пакета содержит `await Deno.readTextFile('./data.txt')` на верхнем уровне, читая файл относительно репозитория. При импорте как потребителя JSR в чём проблема?",
    "options": [
      "Пакеты JSR не могут использовать top-level await",
      "Чтение файлов запрещено в пакетах JSR",
      "Относительный путь разрешается относительно расположения модуля потребителя, а не файлов, включённых в пакет",
      "Файл автоматически скачивается из JSR"
    ],
    "correctIndex": 2,
    "explanation": "Опубликованные пакеты должны использовать вложенные ресурсы относительно import.meta.url или пути, предоставленные вызывающим кодом, а не предположения о cwd потребителя.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Два воркера запускаются при отладке с --inspect. В chrome://inspect вы ожидаете…",
    "options": [
      "Только одну объединённую цель",
      "Отдельные инспектируемые цели для основного потока и каждого воркера",
      "Воркеры скрыты, пока не отправят сообщение",
      "Ошибку, потому что воркеров нельзя инспектировать"
    ],
    "correctIndex": 1,
    "explanation": "Каждый поток воркера — это независимая цель отладки V8.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "workers"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "`console.log(Deno.version.deno)` выводит что-то вроде…",
    "options": [
      "Булева true",
      "Только версию V8",
      "Объект, которому нужен await",
      "Строку версии рантайма Deno, например '2.x.x'"
    ],
    "correctIndex": 3,
    "explanation": "Deno.version предоставляет строки версий deno/v8/typescript.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "`deno compile --output app main.ts`, а затем запуск ./app на машине без Deno…",
    "options": [
      "Программа запускается как автономный бинарный файл",
      "Завершается с ошибкой 'deno not found'",
      "Для запуска требуется npm",
      "Работает только на ОС сборки, гарантированно переносимо"
    ],
    "correctIndex": 0,
    "explanation": "Compile встраивает рантайм; бинарные файлы — это артефакты для конкретной платформы.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Карта импортов отображает 'react' на npm:react@18. Голый `import React from 'react'` загружает…",
    "options": [
      "Локальную папку с именем react",
      "Пакет react из JSR под голым именем",
      "npm:react@18 через карту",
      "Ничего; голым именам в исходнике нужен префикс jsr:/npm:"
    ],
    "correctIndex": 2,
    "explanation": "Карты импортов существуют именно для того, чтобы переписывать голые спецификаторы в конкретные схемы.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Одиночное приложение с main.ts и без папок packages/*: простейшая правильная структура проекта — это…",
    "options": [
      "Рабочее пространство с пустым списком участников",
      "Один deno.json в корне (поле workspace не нужно)",
      "package.json плюс workspace.json",
      "Разделение на двух участников по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Избегайте церемоний рабочего пространства для однопакетных проектов.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Вызов `Deno.writeTextFile('./out.txt','hi')` только с `--allow-read` даёт что?",
    "options": [
      "Файл записывается, потому что read подразумевает write",
      "Текст вместо этого выводится в stdout",
      "Всегда создаётся новый каталог с именем out.txt",
      "Ошибка PermissionDenied, потому что разрешение на запись отдельно от чтения"
    ],
    "correctIndex": 3,
    "explanation": "Операции записи требуют --allow-write в дополнение к любому разрешению на чтение.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "`import 'https://deno.land/std@0.224.0/fs/mod.ts'` в начале удалённого скрипта — что ещё должно быть истинно, чтобы он загрузился при первом запуске?",
    "options": [
      "Доступ к сети для его скачивания (и кэширование после); при последующем офлайн-запуске может использоваться закэшированная копия",
      "Ему нужен --allow-read, потому что это удалённый файл",
      "Он работает только если указан в зависимостях package.json",
      "Он автоматически встраивается в скрипт"
    ],
    "correctIndex": 0,
    "explanation": "Импорты по URL скачиваются по сети при первом использовании, а затем отдаются из кэша Deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "fetch-and-networking"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "После добавления `\"nodeModulesDir\": \"auto\"` в deno.json что меняется для зависимостей npm?",
    "options": [
      "Файлы Typescript эмитируются в node_modules",
      "package.json автоматически удаляется",
      "Deno ведёт для них локальный каталог node_modules вместо только его глобального кэша",
      "Импорты npm: перестают работать"
    ],
    "correctIndex": 2,
    "explanation": "nodeModulesDir 'auto' заставляет Deno создавать и заполнять локальный node_modules, улучшая совместимость инструментов с пакетами npm.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Добавление `\"dependencies\": { \"express\": \"^4\" }` в package.json и запуск файла с Deno (без npm install) — что происходит при импорте 'express'?",
    "options": [
      "Он завершается с ошибкой, пока разработчик вручную не выполнит npm install, во всех случаях",
      "Deno разрешает голый спецификатор из зависимостей package.json и скачивает его в свой кэш/обработку node_modules",
      "Express загружается из глобальной установки npm",
      "Deno отказывается запускать проекты с package.json"
    ],
    "correctIndex": 1,
    "explanation": "Deno сам управляет зависимостями из package.json, кэшируя пакеты npm без отдельного шага npm install в обычных рабочих процессах.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Запуск сервера через `deno run main.ts` (без флагов), где main.ts вызывает Deno.serve, — что происходит при старте?",
    "options": [
      "Он молча слушает порт 8000",
      "Он предлагает установить пакеты npm",
      "Он автоматически отдаёт файлы из текущего каталога",
      "Он завершается с ошибкой разрешения, предлагающей --allow-net"
    ],
    "correctIndex": 3,
    "explanation": "Привязка слушающего сокета требует --allow-net; без него старт запрещается.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "В обработчике Deno.serve `new URL(req.url).pathname` для запроса к https://localhost:8000/users/42 даёт что?",
    "options": [
      "'/users/42'",
      "'https://localhost:8000/users/42'",
      "'users/42' без ведущего слэша",
      "42 как число"
    ],
    "correctIndex": 0,
    "explanation": "Разбор URL отделяет pathname от origin и строки запроса, что лежит в основе простой маршрутизации.",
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
    "question": "Чтение строк из большого файла с экономией памяти обычно выполняют…",
    "options": [
      "readTextFile и split('\\n') по всему содержимому",
      "node:fs readFileSync всего файла",
      "Итерацией порций/строк через читатель потока или асинхронную итерацию, обрабатывая каждую часть",
      "fetch('file://...') и затем .text()"
    ],
    "correctIndex": 2,
    "explanation": "Потоковая обработка и итерация по строкам не загружают весь файл в память для входов на 1 ГБ.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "`await new Promise(r => setTimeout(r, 10)); console.log('done')` — когда выводится 'done'?",
    "options": [
      "Сразу же, таймеры игнорируются await",
      "Примерно через 10 мс, когда таймер срабатывает и промис разрешается",
      "Никогда, setTimeout не возвращает промис",
      "Только с --allow-env"
    ],
    "correctIndex": 1,
    "explanation": "Обёртка setTimeout в Promise — это стандартный паттерн sleep (delay из std делает именно так).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "`Deno.test({ name: 'slow', ignore: true }, fn)` — что происходит с этим тестом?",
    "options": [
      "Fn запускается, но ошибки скрываются",
      "Весь набор завершается с ошибкой",
      "Тест запускается только в CI",
      "Он перечисляется как ignored/skipped, а fn не запускается"
    ],
    "correctIndex": 3,
    "explanation": "ignore: true помечает случай как игнорируемый, что полезно для временно отключённых спецификаций.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Сгенерированный .ts-файл постоянно нежелательно переформатируется. Исправление в deno.json — это…",
    "options": [
      "Добавить его путь/glob в fmt.exclude (и в lint.exclude, если нужно)",
      "Добавить --allow-write для deno fmt (CLI форматирует независимо от разрешений скрипта)",
      "Переименовать его в .js",
      "Удалить deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Исключения защищают сгенерированные и вендоренные файлы от форматирующей суеты.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Проект только с package.json, скрипт \"start\": \"deno run main.ts\". `deno task start`…",
    "options": [
      "Завершается с ошибкой, требуя deno.json",
      "Вместо этого запускает npm start",
      "Запускает команду этого скрипта из package.json",
      "Автоматически преобразует start в задачу в deno.json"
    ],
    "correctIndex": 2,
    "explanation": "Скрипты из package.json являются первоклассными для deno task.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Главный поток отправляет объект `{ n: 1 }` через postMessage; воркер меняет evt.data.n = 99. Исходный объект главного потока после этого…",
    "options": [
      "Изменяется на 99, потому что объекты разделяются",
      "Остаётся неизменным ({ n: 1 }), потому что сообщения клонируются структурно",
      "Удаляется",
      "Замораживается рантаймом"
    ],
    "correctIndex": 1,
    "explanation": "postMessage клонирует данные, поэтому изменения не просачиваются между потоками (исключение — transferables).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "CI должен использовать другое расположение кэша. Установка DENO_DIR=/tmp/ci-cache перед `deno cache` заставляет Deno…",
    "options": [
      "Сменить корень проекта",
      "Пропустить lockfile",
      "Выдать --allow-all",
      "Хранить свой кэш модулей/npm под /tmp/ci-cache"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR перемещает хранилище кэша, что CI использует для стратегий кэширования.",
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
    "question": "Параметр compilerOptions.lib в deno.json включает 'dom' для общего кода браузера/Deno. Как это влияет на deno check?",
    "options": [
      "Браузерные глобалы вроде document становятся типизированными наряду с типами Deno согласно выбранным библиотекам",
      "Библиотека dom всегда делает Deno.* недоступным",
      "Она автоматически включает --allow-net",
      "Настройки lib влияют только на выходные файлы эмиссии"
    ],
    "correctIndex": 0,
    "explanation": "Параметр lib выбирает, какие библиотеки глобальных типов применяются (например, dom + deno.ns).",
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
    "question": "Импорт двух версий: `jsr:@std/assert@0` и `jsr:@std/assert@1` в одной программе загружает…",
    "options": [
      "Всегда один объединённый экземпляр",
      "Ошибку, запрещающую смешанные мажорные версии",
      "Потенциально два различных экземпляра модуля (разные разрешённые URL), поэтому может происходить разделение instanceof/состояния",
      "Молча только новейшую версию"
    ],
    "correctIndex": 2,
    "explanation": "Версионные URL — это различные модули; закрепление через lockfile/карту импортов избегает случайного дублирования.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Отладка через `console.log` в серверном обработчике: обработчик запроса ничего не логирует, потому что…",
    "options": [
      "console.log отключён в Deno.serve",
      "Обработчик может не запускаться (неверный маршрут/порт) или логи уходят в stdout сервера, который вы не просматриваете",
      "Обработчики должны возвращать логи как тело Response",
      "Deno бесконечно буферизует логи"
    ],
    "correctIndex": 1,
    "explanation": "Проверьте маршрутизацию и то, что вы смотрите вывод процесса сервера.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "http-server"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Два top-level await завершились, но сервер Deno.serve слушает. Завершение скрипта?",
    "options": [
      "Он завершается, потому что await завершились",
      "Он завершается, обслужив один запрос",
      "Deno убивает простаивающие серверы через 5 с",
      "Он продолжает работать как сервер до shutdown/прерывания"
    ],
    "correctIndex": 3,
    "explanation": "Слушающие серверы — это по замыслу долгоживущая ожидающая работа.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "http-server"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "`deno test --no-check` пропускает…",
    "options": [
      "Проверку типов тестовых файлов, запуская их напрямую",
      "Проверки разрешений",
      "Обнаружение тестов",
      "Сбор покрытия"
    ],
    "correctIndex": 0,
    "explanation": "--no-check меняет безопасность на скорость в запусках тестов.",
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
    "question": "После ручной правки deno.lock на фиктивный хэш следующий запуск deno run обычно…",
    "options": [
      "Молча исправляет его во всех случаях",
      "Игнорирует lockfile",
      "Завершается с ошибкой о целостности lockfile/несоответствии разрешения",
      "Удаляет deno.json"
    ],
    "correctIndex": 2,
    "explanation": "Никогда не правьте lockfile вручную; перегенерируйте его командами deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "`deno publish` внутри участника рабочего пространства публикует…",
    "options": [
      "Всё рабочее пространство как один пакет",
      "Пакет этого участника (используя его собственные имя/версию/exports в его deno.json)",
      "Ничего; публикация только в корне",
      "Всех участников сразу с одной версией"
    ],
    "correctIndex": 1,
    "explanation": "Каждый участник публикуется независимо под собственной идентичностью.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Модуль экспортирует `export const x = 1` и также объявляет `const y = 2` без экспорта. Импортёр делает `import * as m from './m.ts'`. Что такое m.y?",
    "options": [
      "2, потому что * импортирует всё",
      "Ошибка во время импорта во всех случаях",
      "Строка 'y'",
      "undefined, потому что y не экспортировалась"
    ],
    "correctIndex": 3,
    "explanation": "Импорты пространства имён показывают только экспортированные привязки; неэкспортированные объявления остаются приватными.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Нативное дополнение Node (.node бинарник) импортируется пакетом npm. Чего безопаснее всего ожидать в Deno?",
    "options": [
      "Оно может завершиться с ошибкой или потребовать включения, потому что нативные дополнения — известная граница совместимости",
      "Оно всегда работает идентично Node",
      "Оно автоматически перекомпилируется для Deno",
      "Оно работает только с --unstable-ffi и больше ничем"
    ],
    "correctIndex": 0,
    "explanation": "Нативные дополнения — одна из областей, где совместимость с Node может быть неполной, поэтому проверяйте прежде, чем на них полагаться.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "runtime-core"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "`const text = await (await fetch('https://example.com/missing')).text();` для ответа 404 — отклонится ли await?",
    "options": [
      "Да, fetch отклоняется при 404",
      "Он завершается со значением null",
      "Нет; он завершается успешно с текстом тела 404, а res.ok был бы false",
      "Он выбрасывает TypeError для отсутствующих ресурсов"
    ],
    "correctIndex": 2,
    "explanation": "HTTP-статусы ошибок — это успешные fetch на сетевом уровне; проверяйте status/ok.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Пример EventTarget: отправка `new Event('ready')` на цель с addEventListener('ready', ...) — что запускается?",
    "options": [
      "Слушатели всегда запускаются только на следующем тике",
      "Зарегистрированный слушатель 'ready' синхронно во время dispatchEvent",
      "Ничего; EventTarget только для браузера",
      "Слушатель регистрируется как запрос разрешения"
    ],
    "correctIndex": 1,
    "explanation": "dispatchEvent синхронно вызывает слушателей этого типа события.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "workers"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Что `deno fmt` делает с markdown-файлом с блоками кода в отношении ограждённых TS-блоков?",
    "options": [
      "Он вырезает блоки кода",
      "Он выполняет блоки кода как тесты",
      "Markdown никогда не затрагивается fmt",
      "Он может форматировать встроенные блоки кода в поддерживаемых markdown-файлах"
    ],
    "correctIndex": 3,
    "explanation": "deno fmt форматирует markdown и может форматировать ограждённые блоки кода внутри него.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "testing"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "CPU-цикл выполняется в основном потоке в течение 5 секунд синхронной математики. В это время таймеры и колбэки fetch…",
    "options": [
      "Не запускаются, пока цикл не уступит/не вернётся, потому что цикл событий заблокирован",
      "Автоматически запускаются параллельно в других потоках",
      "Ставятся в очередь в воркере",
      "Всё равно срабатывают с небольшой задержкой"
    ],
    "correctIndex": 0,
    "explanation": "Синхронная CPU-работа блокирует единственный цикл событий основного потока — именно случай, который решают воркеры.",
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
    "question": "`// @ts-expect-error` над строкой, в которой ошибки на самом деле НЕТ, что делает при deno check?",
    "options": [
      "Он молча игнорируется",
      "Он полностью подавляет следующую строку",
      "Он завершается с ошибкой 'unused @ts-expect-error directive', проваливая проверку",
      "Он запускает строку дважды"
    ],
    "correctIndex": 2,
    "explanation": "Неиспользованные директивы expect-error сами являются ошибками типов, что не даёт подавлениям устаревать молча.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Точка останова в колбэке Deno.test под отладчиком VS Code Deno останавливается, когда…",
    "options": [
      "Точки останова никогда не работают в тестах",
      "Тест выполняет эту строку во время отладочного запуска теста",
      "Тесты должны быть неасинхронными для точек останова",
      "Для тестов работает только --inspect-brk"
    ],
    "correctIndex": 1,
    "explanation": "Запуски тестов с подключённым отладчиком останавливаются на точках останова, как обычные выполнения.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "`deno --version` печатает версии для…",
    "options": [
      "Только справки CLI",
      "Версий Node и npm",
      "Только формата lockfile",
      "deno, v8 и typescript"
    ],
    "correctIndex": 3,
    "explanation": "Баннер версии перечисляет все три встроенные версии движков.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Добавление новой папки packages/newpkg с deno.json, соответствующим корневому glob: становится доступной как участник после…",
    "options": [
      "Она подхватится glob-шаблоном при следующем разрешении (может потребоваться обновление кэша/lockfile командой deno)",
      "Только перезапуска редактора",
      "Ручного ввода в конфигурации каждого другого участника",
      "Предварительной публикации в JSR"
    ],
    "correctIndex": 0,
    "explanation": "Участники, объявленные через glob, динамически обнаруживаются инструментами Deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  }
];
