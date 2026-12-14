// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Что разрешает --allow-net=localhost:8000, чего не разрешает --allow-net=localhost?",
    "options": [
      "Он также разрешает чтение файлов из localhost",
      "Он отключает запросы разрешений для всей программы",
      "Он ограничивает сетевой доступ только этим хостом на порту 8000, поэтому тот же хост на другом порту по-прежнему запрещён",
      "Он разрешает подключения только от localhost к этой машине, а не исходящие"
    ],
    "correctIndex": 2,
    "explanation": "Область host:port сужает разрешение до одного порта; обычный host разрешает любой порт на этом хосте, и ни одна из форм не подразумевает прав на файлы, окружение или запуск.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Как импортировать JSON-файл как модуль в Deno 2?",
    "options": [
      "С помощью атрибута импорта, например import data from './data.json' with { type: 'json' }",
      "Импортируя его как файл .js без атрибута",
      "Импорты JSON выполняются только через fetch()",
      "Назвав файл data.json.js рядом с настоящим файлом"
    ],
    "correctIndex": 0,
    "explanation": "JSON-модулям требуется атрибут импорта { type: 'json' }, чтобы загрузчик знал, что файл нужно разобрать как данные, а не как JavaScript; остальные формы завершаются ошибкой или разбираются неправильно.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Что делает массив \"unstable\" в deno.json?",
    "options": [
      "Помечает падающие тесты как нестабильные и повторяет их",
      "Привязывает бинарный файл Deno к предварительной сборке",
      "Исключает нестабильный синтаксис TypeScript из проверки",
      "Включает проекту нестабильные возможности среды выполнения (например, перечисленные имена функций) без передачи флагов CLI при каждом запуске"
    ],
    "correctIndex": 3,
    "explanation": "Перечисление функций в \"unstable\" включает их для запусков в этом проекте, действуя как соответствующие флаги --unstable-*; это не меняет повтор тестов или поведение проверки типов.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "runtime-core"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "В чём разница между импортом 'node:fs' и импортом 'npm:some-package' в Deno?",
    "options": [
      "node: загружает из npm, а npm: загружает встроенные модули",
      "node: загружает встроенный модуль Node.js, а npm: загружает пакет из реестра npm",
      "Оба спецификатора всегда разрешаются в один и тот же модуль",
      "npm: — это просто запасной вариант, используемый, когда node: не срабатывает"
    ],
    "correctIndex": 1,
    "explanation": "Спецификаторы node: отображаются на встроенные модули совместимости с Node, поставляемые с Deno; спецификаторы npm: загружают сторонние пакеты из реестра npm.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "В обработчике Deno.serve что является вторым аргументом помимо Request?",
    "options": [
      "Разобранное тело запроса в формате JSON",
      "Сертификат TLS сервера",
      "Объект информации, описывающий соединение, например удалённый адрес клиента",
      "Поток записываемого ответа для помещения в него фрагментов"
    ],
    "correctIndex": 2,
    "explanation": "Сигнатура обработчика — (req, info), где info содержит метаданные соединения, такие как remoteAddr; чтение тела и запись ответа — отдельные шаги.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Что происходит, когда fetch() по умолчанию следует перенаправлению в Deno?",
    "options": [
      "Он автоматически следует перенаправлениям (до определённого предела) и разрешает промис с конечным ответом",
      "Он отклоняется при любом ответе 3xx",
      "Он возвращает ответ 3xx, не следуя ему",
      "Для этого требуется явное разрешение --allow-redirect"
    ],
    "correctIndex": 0,
    "explanation": "При redirect: 'follow' (значение по умолчанию) fetch прозрачно следует перенаправлениям; установка redirect:'manual' вместо этого показывает ответ 3xx.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Что делает опция recursive в Deno.mkdir?",
    "options": [
      "Удаляет содержимое каталога перед его созданием",
      "Создаёт каталог внутри каждого подкаталога",
      "Рекурсивно делает новый каталог доступным только для чтения",
      "Создаёт недостающие родительские каталоги при необходимости и не завершается ошибкой, если конечный каталог уже существует"
    ],
    "correctIndex": 3,
    "explanation": "{ recursive: true } создаёт всю цепочку пути как mkdir -p и терпимо относится к уже существующему конечному каталогу; остальные варианты не входят в контракт mkdir.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "В каком порядке выполняются: синхронный код, обратный вызов разрешённого Promise.then, queueMicrotask и обратный вызов setTimeout(..., 0)?",
    "options": [
      "Обратные вызовы таймеров всегда выполняются до микрозадач",
      "Сначала синхронный код, затем микрозадачи (Promise и queueMicrotask) в порядке очереди, затем обратный вызов таймера",
      "Обратные вызовы queueMicrotask выполняются после следующей макрозадачи",
      "Промисы выполняются только после срабатывания таймеров"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript опустошает очередь микрозадач (реакции Promise и queueMicrotask) до следующей макрозадачи, такой как таймер, поэтому таймеры никогда не вытесняют микрозадачи.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Что такое шаг теста в тестовом запускателе Deno?",
    "options": [
      "Одно утверждение, записанное как отдельный вызов Deno.test",
      "Повтор неудачного теста до трёх раз",
      "Именованная под-проверка внутри теста, запускаемая с t.step(name, fn), которая показывает собственную строку успеха/неудачи",
      "Бенчмарк, измеряемый внутри теста"
    ],
    "correctIndex": 2,
    "explanation": "t.step() группирует утверждения в именованные подтесты под родительским тестом; это не отдельные файлы, повторы или сами по себе утверждения.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Что делает deno lint --fix?",
    "options": [
      "Применяет автоматические исправления для правил, которые их предоставляют, переписывая нарушающий код на месте",
      "Переформатирует все файлы в стиле deno fmt",
      "Удаляет каждый файл, не проходящий lint",
      "Обновляет Deno до последних правил lint"
    ],
    "correctIndex": 0,
    "explanation": "--fix применяет автоматические исправления, предоставленные правилами; lint и форматирование — разные инструменты, а --fix никогда не удаляет файлы.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Как одна задача deno может зависеть от другой задачи?",
    "options": [
      "Написав имя другой задачи как комментарий в shell-команде",
      "Задачи автоматически запускаются в алфавитном порядке при связывании",
      "Только дублируя текст команды в каждой задаче",
      "Используя объектную форму с массивом dependencies, например {\"build\": {\"command\": \"...\", \"dependencies\": [\"clean\"]}}"
    ],
    "correctIndex": 3,
    "explanation": "Deno поддерживает объекты задач, у которых зависимости выполняются до команды; у обычных строковых задач механизма зависимостей нет.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Скрипт воркера выбрасывает необработанную ошибку. Как об этом узнаёт главный поток?",
    "options": [
      "Процесс главного потока автоматически завершается с этой ошибкой",
      "Через событие onerror воркера (или событие error объекта Worker) с сообщением об ошибке",
      "Она появляется только в собственной консоли воркера и нигде больше",
      "postMessage доставляет её как обычный объект сообщения"
    ],
    "correctIndex": 1,
    "explanation": "Необработанные ошибки воркера становятся событиями error на Worker в главном потоке, поэтому главный поток может записать журнал, перезапустить воркер или корректно завершиться с ошибкой.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Что возвращает Deno.env.toObject()?",
    "options": [
      "Только переменные, установленные текущим скриптом",
      "Содержимое файла .env на диске как текст",
      "Обычный снимок объекта со всеми видимыми в текущий момент переменными окружения",
      "Map, постоянно связанную с окружением"
    ],
    "correctIndex": 2,
    "explanation": "toObject() копирует разрешённое окружение в обычный объект; это снимок, а не живой вид и не чтение необработанного файла.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Какой тип даёт литеральному объекту утверждение const (as const) в TypeScript под Deno?",
    "options": [
      "Глубоко доступные только для чтения литеральные типы, например { readonly x: 1 } вместо { x: number }",
      "Изменяемый объект, свойства которого расширяются до string",
      "Any, подавляющий все последующие проверки типов",
      "Enum, генерируемый во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "as const сужает литералы и делает свойства доступными только для чтения, предотвращая расширение и последующую мутацию, не влияя на значения во время выполнения.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Что означает спецификатор версии jsr:@scope/pkg@1 в JSR?",
    "options": [
      "Ровно версия 1.0.0",
      "Первый релиз, когда-либо опубликованный под этим именем",
      "Предварительная canary-сборка версии 1",
      "Последний релиз 1.x.x этого пакета (сокращение по мажорной версии), разрешённый и зафиксированный файлом блокировки"
    ],
    "correctIndex": 3,
    "explanation": "Голая мажорная версия, такая как @1, выбирает новейшую подходящую 1.x.x; затем файл блокировки фиксирует точно разрешённую версию для воспроизводимости.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Как указать инспектору Deno слушать конкретный адрес и порт?",
    "options": [
      "Установив переменную окружения INSPECT_PORT",
      "С помощью --inspect=127.0.0.1:9229 (форма host:port) вместо голого флага --inspect",
      "Адреса инспектора можно задать только в deno.json",
      "Только отредактировав скрипт так, чтобы он открывал сокет"
    ],
    "correctIndex": 1,
    "explanation": "Флаг --inspect принимает host:port для привязки к выбранному интерфейсу; голый --inspect использует адрес и порт по умолчанию на локальном интерфейсе.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Что сообщает import.meta.main в модуле Deno?",
    "options": [
      "Был ли модуль импортирован из JSR",
      "Включена ли проверка TypeScript",
      "Является ли этот модуль точкой входа программы (true только для изначально запущенного модуля)",
      "URL бинарного файла Deno, запускающего код"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.main равен true только в главном/входном модуле, что делает его надёжной защитой для кода, который должен выполняться только при прямом запуске.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Что делает deno completions?",
    "options": [
      "Выводит скрипт автодополнения shell (bash/zsh/fish) для CLI deno, который нужно подключить",
      "Автоматически дополняет отсутствующие поля в deno.json",
      "Загружает дополнения для зависимостей npm",
      "Завершает прерванные сборки deno compile"
    ],
    "correctIndex": 0,
    "explanation": "deno completions <shell> выводит дополнения для подкоманд и флагов deno, чтобы ваша shell могла их дополнять; проектные зависимости при этом не затрагиваются.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Что делает deno remove <package> с конфигурацией проекта Deno?",
    "options": [
      "Удаляет пакет только из глобального кэша DENO_DIR",
      "Удаляет сам Deno",
      "Удаляет операторы импорта из каждого исходного файла, оставляя конфигурацию без изменений",
      "Удаляет зависимость из конфигурации deno.json/package.json и обновляет файл блокировки"
    ],
    "correctIndex": 3,
    "explanation": "deno remove редактирует объявления зависимостей проекта (imports/package.json) и обновляет deno.lock, чтобы установки оставались согласованными.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "В рабочей области Deno где находится общий файл блокировки?",
    "options": [
      "Отдельный файл блокировки для каждого участника, никогда не общий",
      "В корне рабочей области, общий для всех участников",
      "Только на машине того, кто запускал deno publish",
      "Внутри папки node_modules каждого участника"
    ],
    "correctIndex": 1,
    "explanation": "Рабочие области используют единственный корневой deno.lock, поэтому каждый участник разрешает одинаковые версии зависимостей; per-member файла блокировки нет.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Что может сделать Deno.permissions.revoke({ name: 'read' }) во время выполнения?",
    "options": [
      "Предоставить все разрешения без флагов",
      "Перечислить каждое разрешение, которое имеет процесс",
      "Попросить отозвать ранее предоставленное разрешение",
      "Отозвать способность бинарного файла Deno запускаться"
    ],
    "correctIndex": 2,
    "explanation": "Permissions API: query проверяет состояние, request спрашивает пользователя, а revoke отзывает предоставление, чтобы последующие операции снова были запрещены.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Почему динамический импорт с переменной, такой как await import(someVar), иногда загружает неожиданный код в Deno?",
    "options": [
      "Потому что спецификатор разрешается во время выполнения, поэтому проверка типов не может предварительно разрешить или проверить кэш так, как проверяются статические импорты",
      "Динамические импорты полностью обходят кэш модулей",
      "Динамические импорты игнорируют флаги разрешений",
      "Статические импорты разрешаются во время выполнения, а не динамические"
    ],
    "correctIndex": 0,
    "explanation": "Статические импорты анализируются во время deno check; вычисленный спецификатор известен только при выполнении, поэтому ошибки проявляются поздно, а кэширование отличается.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Что контролирует compilerOptions.types в deno.json?",
    "options": [
      "Типы favicon, используемые при публикации",
      "Транслируются ли файлы .ts или проверяются по типам",
      "Расширения файлов, которые форматирует deno fmt",
      "Какие пакеты типов @types / ambient автоматически включаются в компиляцию, ограничивая включение по умолчанию всех типов"
    ],
    "correctIndex": 3,
    "explanation": "types перечисляет ambient пакеты типов для включения, чтобы несвязанные глобальные типы из node_modules/@types не просачивались в программу.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "В чём разница между флагом CLI --node-modules-dir и настройкой nodeModulesDir в deno.json?",
    "options": [
      "Они идентичны, и настройка переопределяет любой флаг с ошибкой",
      "Флаг включает опцию для одного запуска; настройка делает материализацию node_modules поведением проекта по умолчанию",
      "Флаг предназначен только для deno publish, настройка — только для редакторов",
      "nodeModulesDir в deno.json вместо этого отключает поддержку npm"
    ],
    "correctIndex": 1,
    "explanation": "--node-modules-dir разрешает создание node_modules для запуска; deno.json nodeModulesDir задаёт это как постоянное значение по умолчанию для проекта (варианты, такие как manual/auto, корректируют момент).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "deno-json"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Как обработчик Deno.serve может передавать события клиенту (например, Server-Sent Events)?",
    "options": [
      "Держа промис обработчика неразрешённым, пока не завершатся все события",
      "Пиша напрямую в сокет клиента из обработчика",
      "Возвращая Response, тело которого — ReadableStream, ставящий в очередь закодированные фрагменты по мере возникновения событий",
      "Потоковые ответы требуют стороннего фреймворка"
    ],
    "correctIndex": 2,
    "explanation": "Response, построенный на ReadableStream, отправляет фрагменты инкрементально; ожидание всего сначала буферизовало бы всю полезную нагрузку вместо потоковой передачи.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Как отправить тело multipart/form-data с помощью fetch() в Deno?",
    "options": [
      "Построить объект FormData, добавить поля/файлы и передать его как тело fetch, не устанавливая Content-Type самостоятельно",
      "Установить Content-Type в application/json и передать FormData",
      "Закодировать форму как строку запроса в URL",
      "Тела multipart требуют библиотек node:, которых нет в Deno"
    ],
    "correctIndex": 0,
    "explanation": "fetch автоматически устанавливает заголовок границы multipart из FormData; ручная установка Content-Type сломала бы эту границу.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Что возвращает Deno.readLink(path) для символической ссылки?",
    "options": [
      "Содержимое файла по цели",
      "Булево значение: разорвана ли ссылка",
      "Права на запись самой ссылки",
      "Путь цели, на который указывает символическая ссылка, в виде строки"
    ],
    "correctIndex": 3,
    "explanation": "readLink сообщает, куда указывает ссылка; чтение через ссылку с readFile — отдельная операция, которая следует по ней.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Что могут использовать два воркера Deno для рассылки сообщения друг другу и главному потоку одинаково?",
    "options": [
      "Только postMessage конкретному родительскому воркеру",
      "BroadcastChannel с общим именем канала, как на веб-платформе",
      "Общий файл в рабочем каталоге",
      "Переменные Deno.env, общие для всех потоков"
    ],
    "correctIndex": 1,
    "explanation": "BroadcastChannel доставляет сообщения каждому другому держателю канала с тем же именем во всех контекстах, в отличие от целевого postMessage воркера.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Как отключить конкретный санитайзер для одного теста Deno?",
    "options": [
      "Добавить комментарий // no-sanitize над тестом",
      "Глобально установить переменную окружения DENO_NO_SANITIZE=1",
      "Передать его в объекте опций теста, например Deno.test({ name: 'x', sanitizeOps: false }, fn)",
      "Санитайзеры можно отключить только для всего запуска сразу"
    ],
    "correctIndex": 2,
    "explanation": "Переключатели санитайзеров — per-test опции (sanitizeOps, sanitizeResources, sanitizeExit); поддерживаемого глобального переключателя через переменную окружения для одного теста нет.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Как опции CLI могут переопределить настройки fmt из deno.json для одного запуска?",
    "options": [
      "Флаги, такие как --line-width, имеют приоритет над файлом конфигурации для этого вызова",
      "deno.json всегда побеждает флаги CLI",
      "Нужно редактировать deno.json; у fmt нет флагов опций",
      "deno.json могут переопределить только переменные окружения"
    ],
    "correctIndex": 0,
    "explanation": "Флаги fmt командной строки переопределяют значения deno.json для этого запуска — так CI может принудительно задать ширину без редактирования конфигурации проекта.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Когда задача deno объявляет dependencies, в каком порядке они выполняются?",
    "options": [
      "После команды задачи, как шаги очистки",
      "Параллельно с командой, гоняясь с ней",
      "Только если команда завершается с ошибкой",
      "Перед собственной командой задачи; несколько зависимостей выполняются перед ней (последовательность по объявленному списку)"
    ],
    "correctIndex": 3,
    "explanation": "Зависимости — это предпосылки, выполняемые первыми; они не пост-шаги, параллельные гонщики и не обработчики ошибок.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Что SharedArrayBuffer и Atomics добавляют воркерам Deno помимо postMessage?",
    "options": [
      "Они заменяют необходимость в --allow-read в воркерах",
      "Настоящую разделяемую память, которую потоки воркеров могут читать/писать параллельно (с Atomics для безопасной координации)",
      "Они разделяют DOM между воркером и главным потоком",
      "Они делают postMessage синхронным"
    ],
    "correctIndex": 1,
    "explanation": "postMessage копирует данные; SharedArrayBuffer разделяет один буфер, а Atomics предоставляет примитивы синхронизации для параллельного доступа.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что делает deno run --env-file=.staging иначе, чем обычный deno run?",
    "options": [
      "Записывает текущее окружение в .staging",
      "Передаёт путь файла скрипту как Deno.args[0]",
      "Загружает переменные из этого файла .env в окружение процесса (по правилам --allow-env) перед запуском скрипта",
      "Работает только из CI, никогда локально"
    ],
    "correctIndex": 2,
    "explanation": "--env-file предварительно загружает именованный env-файл для запуска; скрипт по-прежнему читает значения через Deno.env и по-прежнему нуждается в соответствующей области разрешений.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "В чём практическая разница между импортами только типов (import type) и обычными импортами в Deno?",
    "options": [
      "import type стирается во время выполнения и не загружает код целевого модуля",
      "import type загружает модуль, но пропускает проверку типов",
      "Обычные импорты стираются, а импорты только типов выполняют код",
      "Обе формы одинаково выполняют импортируемый модуль"
    ],
    "correctIndex": 0,
    "explanation": "Импорты только типов существуют исключительно для проверяльщика, поэтому бандлеры/транспайлеры их отбрасывают; импорты времени выполнения действительно вычисляют модуль.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Почему документация JSR для пакета подчёркивает комментарии JSDoc на экспортируемых символах?",
    "options": [
      "JSR выполняет примеры JSDoc как свой тестовый набор",
      "Недокументированные экспорты полностью скрыты от потребителей",
      "JSDoc определяет номер версии пакета",
      "JSR рендерит документацию из JSDoc на экспортах, и хороший JSDoc (примеры, параметры) становится опубликованной документацией пакета"
    ],
    "correctIndex": 3,
    "explanation": "JSR показывает JSDoc как API-документацию в стиле docs.deno.com; отсутствующий или плохой JSDoc означает голую, запутанную страницу пакета.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Какая опция вывода покрытия предназначена для CI-сервисов, ожидающих отчёты в стиле Cobertura?",
    "options": [
      "--coverage-format=cobertura не существует; доступен только текст консоли",
      "deno coverage --lcov, который выводит отчёт в формате lcov",
      "XML покрытия создаётся deno lint --fix",
      "Покрытие в CI требует стороннего плагина"
    ],
    "correctIndex": 1,
    "explanation": "deno coverage --lcov записывает вывод lcov, который потребляют распространённые загрузчики покрытия CI; обычный deno coverage печатает таблицу в терминале.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Что разрешает --allow-sys=uid сверх голого --allow-sys?",
    "options": [
      "Uid плюс неограниченный доступ к окружению",
      "Разрешение запускать подпроцессы с этим uid",
      "Доступ только к системному запросу uid (Deno.uid()), а другие sys-вызовы остаются запрещёнными",
      "Ничего; ограниченные флаги sys игнорируются"
    ],
    "correctIndex": 2,
    "explanation": "Ограниченные sys-разрешения сужаются до названного класса запросов, например только uid, поэтому Deno.uid() работает, а запросы hostname/os по-прежнему выбрасывают ошибку.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Что делает deno install --global -n <name> <script-url>?",
    "options": [
      "Устанавливает скрипт как именованную исполняемую команду, запускаемую из shell, с записанными разрешениями",
      "Устанавливает сам Deno в папку с именем name",
      "Добавляет скрипт как Set в задачи deno.json",
      "Копирует скрипт в DENO_DIR/bin без точки входа"
    ],
    "correctIndex": 0,
    "explanation": "deno install --global создаёт исполняемый запускальщик для скрипта (имя через -n), чтобы его можно было запускать как обычный CLI-инструмент.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Почему deno.lock хранит хэши целостности для удалённых зависимостей?",
    "options": [
      "Хэши нужны только для отображения в редакторе и никогда не проверяются",
      "Они позволяют Deno молча пропускать повторную загрузку изменившихся модулей",
      "Хэши заменяют необходимость в спецификаторах версий",
      "Чтобы Deno мог обнаружить, изменилось ли неожиданно содержимое зафиксированной зависимости при том же спецификаторе"
    ],
    "correctIndex": 3,
    "explanation": "Файл блокировки фиксирует версии плюс хэши содержимого; несовпадение предупреждает/завершается ошибкой, а не молча доверяет подменённому коду.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Как корневой deno.json рабочей области может отличаться по роли от deno.json участника?",
    "options": [
      "У участников вообще не может быть собственного deno.json",
      "Корень объявляет участников и общие настройки; участники сохраняют собственную конфигурацию пакета (name, exports, tasks)",
      "Корень должен содержать весь исходный код; участники не должны",
      "Конфигурация участника игнорируется, когда существует корень"
    ],
    "correctIndex": 1,
    "explanation": "Корень рабочей области регистрирует участников и содержит общую конфигурацию, а каждый участник по-прежнему несёт собственный deno.json уровня пакета.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Что происходит, когда код с разрешениями выполняется неинтерактивно (без TTY) и запрашивает разрешение, не предоставленное флагами?",
    "options": [
      "Процесс зависает в ожидании ввода с клавиатуры навсегда",
      "Оно автоматически предоставляется, чтобы CI оставался зелёным",
      "Запрос отклоняется (промис разрешения разрешает в denied) вместо запроса",
      "Он завершается с ошибкой TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Без терминала для запроса Deno отклоняет непредоставленные запросы разрешений, поэтому CI должен передавать явные флаги --allow-*.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "cli-tooling"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Что делает циклический импорт между двумя модулями Deno при первой загрузке?",
    "options": [
      "Цикл видит частично инициализированные привязки (поднятые объявления функций работают; значения const могут ещё быть в TDZ)",
      "Он всегда завершается ошибкой при разборе в Deno",
      "Оба модуля полностью вычисляются до того, как любой выполнит код",
      "Deno запрещает циклы и автоматически их переписывает"
    ],
    "correctIndex": 0,
    "explanation": "Циклы ES-модулей вычисляются в глубину, поэтому импортёр, достигнутый посреди цикла, может наблюдать ещё не инициализированные экспорты const/let — классический источник ошибок undefined/TDZ.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "runtime-core"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Что настраивает поле lock в deno.json?",
    "options": [
      "Блокируются ли исходные файлы только для чтения в редакторе",
      "Блокировку при публикации имени пакета JSR",
      "Порядок сортировки записей deno.lock",
      "Поведение и расположение файла блокировки, например используется ли файл блокировки и где (false отключает)"
    ],
    "correctIndex": 3,
    "explanation": "Опция lock (boolean или {path}) управляет тем, записывает ли Deno deno.lock и где, вместо значения по умолчанию ./deno.lock.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Когда Deno импортирует пакет npm в стиле CommonJS из кода ESM, как обычно получают экспорт по умолчанию?",
    "options": [
      "Deno преобразует CJS только в именованные экспорты ESM, без значения по умолчанию",
      "Через module.exports пакета как экспорт по умолчанию (с обнаружением именованных экспортов там, где это статически анализируемо)",
      "Именованные импорты — единственная поддерживаемая форма для CJS",
      "Значение по умолчанию для пакетов CJS всегда undefined"
    ],
    "correctIndex": 1,
    "explanation": "Совместимость с Node предоставляет CommonJS module.exports как импорт по умолчанию, с обнаружением именованных экспортов в меру возможностей — поэтому важна совместимость импорта по умолчанию.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Почему Response со статусом 204 (или 304) должен иметь null-тело в Deno?",
    "options": [
      "Ответы 204 молча отбрасывают любое переданное тело",
      "Тело разрешено, но клиенты его игнорируют",
      "Эти статусы определены как не имеющие тела; передача тела-строки выбрасывает ошибку",
      "Null-тела разрешены только для ответов HEAD"
    ],
    "correctIndex": 2,
    "explanation": "204 No Content и 304 Not Modified не должны нести тело, и спецификация fetch/Deno обеспечивает это, выбрасывая ошибку при ненулевом теле.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Что делает url.searchParams.set('page','2') с объектом URL в Deno?",
    "options": [
      "Обновляет строку запроса (заменяя существующее значение page), и url.href отражает изменение",
      "Только хранит значение внутренне, не меняя href",
      "searchParams становится доступным только для чтения после создания",
      "Он добавляет второй параметр page при каждом вызове"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams живьём связан с URL: set() заменяет значение ключа и сериализует обратно в href.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Чем statSync/stat открытого Deno.FsFile отличается от Deno.stat(path)?",
    "options": [
      "Идентичен, кроме того, что всегда игнорирует символические ссылки",
      "Стат файла требует --allow-env",
      "Deno.stat(path) собирает статистику содержимого; file.stat() — только метаданные, отличающиеся ошибками",
      "Он собирает статистику уже открытого дескриптора файла, поэтому работает, даже если путь был переименован или удалён после открытия"
    ],
    "correctIndex": 3,
    "explanation": "Метаданные в стиле fstat берутся из открытого дескриптора, избегая нового поиска по пути, — полезно, когда имя пути изменилось после открытия.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Что даёт structuredClone(value) в Deno, чего не даёт JSON.parse(JSON.stringify(value))?",
    "options": [
      "Неглубокую копию, разделяющую вложенные объекты",
      "Глубокий клон, сохраняющий типы, такие как Date, Map, Set, RegExp и циклы, по алгоритму веб-платформы",
      "Гарантированно более быстрое клонирование для любого входного значения",
      "Только клоны JSON-сериализуемых значений, но быстрее"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone обрабатывает богатые встроенные типы и циклические графы, которые JSON round-trip портит или отклоняет.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что проверяет assertInstanceOf(value, cls) из @std/assert?",
    "options": [
      "Что value строго равен функции-конструктору cls",
      "Что cls является подклассом прототипа value",
      "Что value является экземпляром cls (instanceof), иначе завершается ошибкой",
      "Что у value есть свойства cls независимо от прототипа"
    ],
    "correctIndex": 2,
    "explanation": "assertInstanceOf проверяет цепочку прототипов, в отличие от глубокого равенства assertEquals или идентичности assertStrictEquals.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Чем lint.rules include/exclude в deno.json отличаются от верхнего уровня ignore в lint?",
    "options": [
      "Теги/правила rules настраивают, какие правила lint выполняются; exclude (в конфигурации lint) полностью исключает пути из lint",
      "include заставляет lint форматировать файлы, exclude — удалять их",
      "Поля rules вместо этого управляют отступом fmt",
      "Поддержки exclude для путей lint нет"
    ],
    "correctIndex": 0,
    "explanation": "lint.rules выбирает наборы правил/теги и явные правила, а исключения путей пропускают файлы целиком — два разных регулятора, которые легко перепутать.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "`console.log(JSON.stringify({a: undefined, b: 1}))` в Deno печатает что?",
    "options": [
      "{\"a\":null,\"b\":1}",
      "{\"a\":undefined,\"b\":1}",
      "Выбрасывает TypeError",
      "{\"b\":1} — JSON.stringify отбрасывает свойства со значением undefined"
    ],
    "correctIndex": 3,
    "explanation": "JSON.stringify опускает свойства, значение которых undefined (или функция/символ); null появляется только когда значение действительно равно null.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "`const r = await fetch('https://example.com', { method: 'HEAD' }); console.log(r.status === 200 ? 'ok' : 'bad')` с --allow-net на здоровом example.com печатает что?",
    "options": [
      "bad",
      "ok",
      "Выбрасывает ошибку, потому что ответы HEAD не имеют тела для чтения",
      "Ничего; fetch HEAD никогда не разрешает промис"
    ],
    "correctIndex": 1,
    "explanation": "HEAD ведёт себя как GET без тела; проверка статуса по-прежнему нормально разрешает промис при разрешении на сеть и здоровом хосте.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "`await Deno.mkdir('./a/b/c', { recursive: true }); console.log('made')` печатает что?",
    "options": [
      "made, но существует только a/b/c, а не его родители",
      "Ошибку AlreadyExists только при втором запуске",
      "made, и теперь существуют a, a/b и a/b/c",
      "Выбрасывает ошибку, потому что a ещё не существует"
    ],
    "correctIndex": 2,
    "explanation": "Рекурсивный mkdir создаёт родителей и терпимо относится к существующим каталогам, поэтому вызов успешно завершается и печатает made.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "`import data from './cfg.json' with { type: 'json' }; console.log(data.port)` где cfg.json — {\"port\": 9000}, выполняется с --allow-read, печатает что?",
    "options": [
      "9000",
      "undefined, потому что импорты JSON возвращают строки",
      "Ошибку разбора, потому что атрибуты не поддерживаются",
      "9000 только после вызова JSON.parse(data)"
    ],
    "correctIndex": 0,
    "explanation": "При атрибуте импорта json экспорт по умолчанию модуля — разобранный объект, поэтому .port читается напрямую.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "`const u = new URL('https://x.dev/search?q=deno'); u.searchParams.set('page','2'); console.log(u.href)` печатает что?",
    "options": [
      "https://x.dev/search?q=deno (href не изменился)",
      "https://x.dev/search?page=2 (set заменяет весь запрос)",
      "https://x.dev/search?q=deno&page=2&page=2",
      "https://x.dev/search?q=deno&page=2"
    ],
    "correctIndex": 3,
    "explanation": "searchParams живой: set() добавляет/заменяет ключ, и href сериализует обновлённую строку запроса.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "`Deno.test({ name: 'steps', sanitizeOps: false }, async (t) => { await t.step('inner', () => {}); })` — что показывает запускатель?",
    "options": [
      "Завершается ошибкой, потому что sanitizeOps:false — неверный синтаксис",
      "Тест steps проходит с проходящим внутренним подшагом и отключённой для него санитизацией операций",
      "inner выполняется как отдельный тест верхнего уровня в отдельном файле",
      "Тест пропускается, потому что шагам нужны флаги"
    ],
    "correctIndex": 1,
    "explanation": "Подтесты шагов отчитываются вложенно под родителем, а per-test опции, такие как sanitizeOps:false, учитываются.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "`const m = new Map(); m.set('k', 1); console.log(structuredClone(m).get('k'))` печатает что?",
    "options": [
      "undefined — structuredClone преобразует Map в обычные объекты",
      "Выбрасывает ошибку, потому что Map нельзя клонировать",
      "1",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone сохраняет Map (в отличие от JSON round-trip, дающего {}), поэтому get('k') даёт 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "`deno.json` задаёт `\"unstable\": [\"kv\"]`, а код использует `await Deno.openKv()` при обычном `deno run main.ts`. Что происходит?",
    "options": [
      "Работает — нестабильная функция kv включена конфигурацией проекта без флага CLI",
      "Выбрасывает UnstableError, потому что конфигурация не может включить нестабильные API",
      "Предлагает добавить --unstable-kv, затем продолжает",
      "Только deno check видит нестабильную настройку"
    ],
    "correctIndex": 0,
    "explanation": "Массив unstable включает проекту перечисленные функции, поэтому API времени выполнения, ограниченные ими, работают при обычном запуске.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "runtime-core"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "`const ch = new BroadcastChannel('room'); ch.postMessage('hi');` в воркере, при этом главный поток также слушает 'room' — главный получает что?",
    "options": [
      "Ничего — BroadcastChannel работает только между двумя воркерами",
      "Точную идентичность отправленного объекта, разделяемую по ссылке",
      "Ошибку, потому что каналам нужен --allow-net",
      "Строку 'hi' в событии сообщения своего BroadcastChannel (сам отправитель не получает своё сообщение)"
    ],
    "correctIndex": 3,
    "explanation": "BroadcastChannel — это обмен сообщениями для одного origin между контекстами (не сетевой ввод-вывод), доставляемый другим держателям канала, поэтому --allow-net не нужен.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "`console.log(Deno.env.toObject().CI)` при `--allow-env=CI` и CI=true в shell печатает что?",
    "options": [
      "undefined, потому что toObject исключает CI",
      "true",
      "Выбрасывает ошибку, потому что toObject нужен голый --allow-env",
      "Объект со списком всех переменных, а не только CI"
    ],
    "correctIndex": 1,
    "explanation": "toObject() возвращает разрешённый срез как обычный объект, поэтому предоставленная запись CI присутствует и является строкой.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "`export const cfg = { port: 8000 } as const; type P = typeof cfg.port; const p: P = 8000;` при deno check — p принимается как что?",
    "options": [
      "number (расширенный), поэтому подходит любое число",
      "string, потому что as const принуждает литералы строк",
      "Литеральный тип 8000, поэтому p: 8000 допустим, но присвоение 9000 переменной P даст ошибку",
      "any, поэтому каждое присвоение проверяется"
    ],
    "correctIndex": 2,
    "explanation": "as const даёт доступные только для чтения литеральные типы: cfg.port имеет тип 8000, и переменные этого типа принимают только 8000.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "`await Deno.symlink('./real.txt', './link.txt'); console.log(await Deno.readLink('./link.txt'))` при --allow-read --allow-write печатает что?",
    "options": [
      "./real.txt",
      "real.txt (нормализованное голое имя)",
      "Содержимое real.txt",
      "Выбрасывает ошибку, потому что readLink нужен --allow-env"
    ],
    "correctIndex": 0,
    "explanation": "readLink возвращает сохранённую строку цели символической ссылки, которой здесь является относительный путь, переданный в symlink().",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Обработчик: `(req, info) => new Response(info.remoteAddr.hostname)`, и запрос приходит с 127.0.0.1. Тело — что?",
    "options": [
      "Имя хоста сервера, а не клиента",
      "info в обработчиках undefined, поэтому выбрасывается ошибка",
      "Значение заголовка Host запроса вместо этого",
      "127.0.0.1"
    ],
    "correctIndex": 3,
    "explanation": "Второй аргумент обработчика несёт информацию о соединении; remoteAddr.hostname — это адрес клиента, а не заголовок Host или имя сервера.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "`const fd = await Deno.open('./out.bin', { create: true, write: true }); await fd.write(new TextEncoder().encode('A')); console.log((await fd.stat()).size)` печатает что?",
    "options": [
      "0 до вызова close()",
      "1",
      "Выбрасывает ошибку, потому что stat здесь нужен аргумент-путь",
      "3 (размер объекта TextEncoder)"
    ],
    "correctIndex": 1,
    "explanation": "После записи одного байта размер открытого файла равен 1; file.stat() читает живой дескриптор, и close не требуется, чтобы это наблюдать.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "`deno task build` где deno.json — `\"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }`, а clean — `\"clean\": \"echo clean\"` — порядок вывода какой?",
    "options": [
      "Сначала выполняется deno check, затем clean как очистка",
      "Оба выполняются параллельно, и порядок — гонка",
      "Сначала печатается clean, затем выполняется deno check",
      "Завершается ошибкой, потому что зависимости работают только с --unstable-task"
    ],
    "correctIndex": 2,
    "explanation": "Зависимости задач выполняются до зависимой команды, в объявленном порядке — сначала clean, затем команда build.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "`const s = new SharedArrayBuffer(4); new Int32Array(s)[0] = 7; console.log(new Int32Array(s)[0])` в одном воркере печатает что?",
    "options": [
      "7",
      "0 — при доступе создаются копии",
      "Выбрасывает ошибку без --allow-all",
      "undefined, потому что типизированные массивы игнорируют SAB"
    ],
    "correctIndex": 0,
    "explanation": "Представление SharedArrayBuffer пишет в сам общий буфер, поэтому второе представление в том же контексте читает 7; между воркерами разделяется то же базовое хранилище.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "`deno run --env-file=.staging main.ts` где .staging задаёт MODE=staging, а main.ts выводит Deno.env.get('MODE') (при разрешении окружения) печатает что?",
    "options": [
      "undefined, потому что --env-file влияет только на deno task",
      "Буквальный текст MODE=staging",
      "null, потому что env-файлам нужны пакеты dotenv",
      "staging"
    ],
    "correctIndex": 3,
    "explanation": "--env-file загружает именованный файл в окружение перед выполнением, поэтому Deno.env.get('MODE') даёт staging.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "`import type { User } from './types.ts'; const u: User = { id: 1 }; console.log(u.id)` — что загружается во время выполнения?",
    "options": [
      "types.ts выполняется, и его верхнеуровневые журналы печатаются",
      "Только собственный код main.ts; импорт только типов стирается, а types.ts не вычисляется",
      "Выбрасывает ошибку, потому что импортам типов во время выполнения нужен --allow-read",
      "User — это значение времени выполнения, равное undefined"
    ],
    "correctIndex": 1,
    "explanation": "import type — чисто конструкция проверяльщика; во время выполнения из types.ts ничего не запускается.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "`await Deno.permissions.revoke({ name: 'net' })` после предоставленного разрешения net, затем `await fetch('https://example.com')` и затем `await fetch('https://example.com')` выполняется неинтерактивно (нет TTY для запроса) — fetch делает что?",
    "options": [
      "Успешно выполняется, потому что revoke влияет только на read",
      "Снова запрашивает и успешно завершается при ответе да",
      "Отклоняется с ошибкой PermissionDenied для сетевого доступа",
      "Выбрасывает TypeError о синтаксисе revoke"
    ],
    "correctIndex": 2,
    "explanation": "Отзыв убирает предоставление, поэтому последующий fetch запрещается системой разрешений, а не запрашивается до успеха в этом сценарии.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Два модуля a.ts (`import './b.ts'; export const a = 1; console.log('a')`) и b.ts (`import './a.ts'; console.log('b')`), main импортирует a.ts. Порядок в консоли какой?",
    "options": [
      "b, затем a",
      "a, затем b",
      "a, b, снова a (каждый модуль дважды)",
      "Выбрасывает ошибку циклического импорта перед запуском"
    ],
    "correctIndex": 0,
    "explanation": "Вычисление в глубину запускает b (его импорт a уже в процессе, поэтому пропускается) до продолжения тела a — отсюда b, затем a.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "`deno coverage --lcov ./cov.lcov` после `deno test --coverage` — файл .lcov для чего?",
    "options": [
      "Deno импортирует покрытие обратно в deno.lock",
      "Только для человека, затем deno fmt его форматирует",
      "Карты исходников для отладки точек останова",
      "Потребления внешним CI/инструментами покрытия, понимающими формат lcov"
    ],
    "correctIndex": 3,
    "explanation": "--lcov выводит записи в формате lcov для загрузчиков CI; повторный импорт или форматирование — не рабочий процесс Deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "`console.log(new URL('https://EXAMPLE.com:443/Path').hostname)` в Deno печатает что?",
    "options": [
      "EXAMPLE.com (регистр сохранён)",
      "example.com",
      "example.com:443",
      "Выбрасывает ошибку, потому что имена хостов должны вводиться в нижнем регистре"
    ],
    "correctIndex": 1,
    "explanation": "Разбор URL нормализует имя хоста к нижнему регистру (и отбрасывает порт по умолчанию из host), поэтому hostname равен example.com.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "`const body = new FormData(); body.append('name', 'deno'); const r = await fetch(url, { method: 'POST', body });` — какой Content-Type отправляет Deno?",
    "options": [
      "application/x-www-form-urlencoded",
      "application/json",
      "multipart/form-data; boundary=<generated boundary>",
      "text/plain; charset=utf-8"
    ],
    "correctIndex": 2,
    "explanation": "Передача FormData заставляет fetch сериализовать multipart со сгенерированной границей в Content-Type; ручное переопределение испортило бы тело.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "`deno lint --fix bad.ts` где правило с автoисправлением (например, исправление в стиле no-extra-boolean-cast) совпадает — после этого bad.ts что?",
    "options": [
      "Переписан с применённым автоматическим исправлением этого правила",
      "Без изменений, потому что --fix только отчитывается",
      "Удалён, потому что не прошёл lint",
      "Отформатирован значениями deno fmt везде"
    ],
    "correctIndex": 0,
    "explanation": "--fix применяет правки исправимых правил на месте; неисправимые находки только отчитываются, а форматирование остаётся работой deno fmt.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "`console.log(import.meta.main)` во входном файле, запущенном через `deno run main.ts`, и в импортируемом вспомогательном модуле соответственно печатает что?",
    "options": [
      "false в обоих, потому что main только для скриптов Worker",
      "true в обоих модулях программы",
      "Выбрасывает ошибку вне области воркера",
      "true в main.ts; false во вспомогательном модуле"
    ],
    "correctIndex": 3,
    "explanation": "import.meta.main помечает только модуль точки входа; импортированные модули видят false.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "`queueMicrotask(() => console.log('micro')); Promise.resolve().then(() => console.log('promise')); console.log('sync'); setTimeout(() => console.log('timer'), 0);` печатает в каком порядке?",
    "options": [
      "sync, timer, micro, promise",
      "sync, micro, promise, timer",
      "micro, promise, sync, timer",
      "sync, promise, micro, timer"
    ],
    "correctIndex": 1,
    "explanation": "Сначала синхронный журнал, затем поставленные в очередь микрозадачи в порядке регистрации (queueMicrotask перед более поздней реакцией Promise), затем макрозадача таймера.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "`const a = [1,2]; const b = structuredClone(a); b.push(3); console.log(a.length)` печатает что?",
    "options": [
      "3 (клон разделяет массив)",
      "undefined, потому что structuredClone возвращает замороженную копию",
      "2",
      "Выбрасывает ошибку, потому что массивам нужен JSON"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone глубоко копирует, поэтому мутация клона оставляет длину оригинала равной 2.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "`try { await Deno.readTextFile('./missing.txt'); } catch (e) { console.log(e.name); }` с --allow-read печатает что?",
    "options": [
      "NotFound",
      "PermissionDenied",
      "InvalidData",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Отсутствующий читаемый путь — это ошибка NotFound; проблемы с разрешениями вместо этого проявлялись бы как PermissionDenied.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "`const spec = 'jsr:@std/assert@1'; const m = await import(spec); console.log(typeof m.assertEquals)` при наличии сети/кэша печатает что?",
    "options": [
      "undefined, потому что динамические импорты jsr не поддерживаются",
      "Выбрасывает ошибку, потому что спецификаторы должны быть литералами",
      "object (само пространство имён модуля как функция)",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "Спецификатор-переменная по-прежнему разрешается во время выполнения как спецификатор модуля JSR, а assertEquals — экспортируемая функция.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "`deno check` на `const x: string = 42;` при compilerOptions.types=[\"node\"] в deno.json и отсутствии @types/node — ошибка по-прежнему какого вида?",
    "options": [
      "Ошибки нет, потому что types ограничивает проверку типами node",
      "Обычная ошибка присвоения типов (number не присваиваем string); types[] только фильтрует ambient-включения",
      "Ошибка только о недостающем пакете типов, маскирующая присвоение",
      "Завершается ошибкой, потому что types должен включать dom"
    ],
    "correctIndex": 1,
    "explanation": "compilerOptions.types ограничивает автоматически включаемые ambient-типы; обычную проверку типов файла он не отключает.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "`import express from 'npm:express@4'; console.log(typeof express)` под Deno печатает что?",
    "options": [
      "object — у пакетов CJS нет значения по умолчанию",
      "undefined, пока не вызвать express()",
      "function (фабрика express в CommonJS как экспорт по умолчанию)",
      "Выбрасывает ошибку, потому что npm: не может загрузить CJS"
    ],
    "correctIndex": 2,
    "explanation": "Совместимость с Node загружает пакет CJS и предоставляет module.exports (функцию express) как экспорт по умолчанию.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Обработчик: `() => { throw new Error('boom'); }` в Deno.serve — что получает клиент?",
    "options": [
      "Ответ 500 Internal Server Error (Deno записывает ошибку обработчика), а не зависание соединения",
      "Буквальный текст boom как тело 200",
      "404, потому что выброс направляет в not-found",
      "Процесс сервера немедленно завершается"
    ],
    "correctIndex": 0,
    "explanation": "Исключение, выходящее из обработчика, перехватывается средой выполнения сервера, записывается в журнал и превращается в 500 для этого запроса.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "`new Response('hello', { status: 204 })`, созданный в Deno, делает что?",
    "options": [
      "Всё равно отправляет hello со статусом 204",
      "Молча отбрасывает hello и отправляет пустой 204",
      "Меняет статус на 200, чтобы сохранить тело",
      "Выбрасывает ошибку при создании, потому что у 204 не должно быть тела"
    ],
    "correctIndex": 3,
    "explanation": "Статусы без тела (204/304) отклоняют ненулевое тело при создании по спецификации fetch.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "`const r = await fetch('https://example.com/redirect', { redirect: 'manual' }); console.log(r.type, r.status)` для 301 печатает что?",
    "options": [
      "basic 301 — режим manual показывает исходный ответ 3xx с его статусом и заголовками",
      "opaqueredirect 0 — режим manual даёт отфильтрованный ответ opaqueredirect и не следует",
      "followed 200 — manual по-прежнему следует, только без тела",
      "error 0 — режим manual отклоняет промис"
    ],
    "correctIndex": 1,
    "explanation": "По спецификации fetch redirect:'manual' разрешает промис отфильтрованным ответом opaqueredirect (type 'opaqueredirect', status 0) вместо следования или показа деталей 3xx.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./x.txt', 'hi');` запущен только с `--allow-read` (файл отсутствует) — результат какой?",
    "options": [
      "Всё равно пишет hi, потому что read подразумевает write",
      "Запрашивает и пишет при одобрении в любом терминале",
      "Отклоняется/завершается ошибкой PermissionDenied; x.txt не создаётся",
      "Создаёт файл пустым, затем завершается ошибкой"
    ],
    "correctIndex": 2,
    "explanation": "Для записи нужен --allow-write (ограниченный или голый); разрешения только на чтение запрещают создание/запись.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "`console.log(Deno.uid())` при `--allow-sys=uid` печатает что?",
    "options": [
      "Числовой uid текущего пользователя как число",
      "PermissionDenied, потому что uid нужен голый --allow-sys",
      "undefined — uid это строковый путь",
      "Строку имени пользователя вместо числа"
    ],
    "correctIndex": 0,
    "explanation": "Ограниченные sys-разрешения предоставляют только названный запрос; uid возвращает числовой идентификатор пользователя.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "В корне рабочей области `\"lock\": false` в deno.json, а участник запускает `deno cache` — deno.lock что?",
    "options": [
      "Создаётся в корне всё равно через cache",
      "Создаётся вместо этого внутри папки участника",
      "Создаётся только после deno publish",
      "Не создаётся/не используется для рабочей области согласно настройке lock"
    ],
    "correctIndex": 3,
    "explanation": "Опция lock false отключает использование файла блокировки для области этой конфигурации, поэтому cache не выводит deno.lock.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "`deno remove jsr:@std/assert` в проекте, чей deno.json импортирует карту '@std/assert' в jsr — запись карты импортов что?",
    "options": [
      "Оставлена без изменений; удаляется только копия в кэше",
      "Удаляется (или обновляется), а файл блокировки обновляется Deno",
      "Автоматически заменяется спецификатором npm:",
      "Сохраняется, потому что remove работает только с package.json"
    ],
    "correctIndex": 1,
    "explanation": "deno remove редактирует объявления зависимостей deno.json, включая управляемые им записи карты импортов, затем обновляет блокировку.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "`const f = await Deno.open('./data.txt'); console.log((await f.stat()).isFile)` для обычного файла печатает что?",
    "options": [
      "false — isFile есть только у Deno.stat для каталогов",
      "Выбрасывает ошибку, потому что stat работает только с путём",
      "true",
      "undefined, потому что у стата файла нет isFile"
    ],
    "correctIndex": 2,
    "explanation": "FileInfo как от стата по пути, так и от стата открытого файла предоставляет isFile; обычный файл даёт true.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "`deno run --allow-net main.ts` где main вызывает `Deno.env.get('PORT')`, а PORT задан в shell — чтение делает что?",
    "options": [
      "Выбрасывает ошибку/отклоняется (PermissionDenied), потому что окружение не предоставлено",
      "Возвращает значение PORT, потому что net подразумевает env",
      "Молча возвращает undefined для непредоставленных чтений окружения",
      "Запрашивает один раз и затем возвращает PORT"
    ],
    "correctIndex": 0,
    "explanation": "Доступ к окружению — отдельное разрешение; --allow-net его не включает, поэтому Deno.env.get отклоняется.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "`class C { #secret = 42; reveal() { return this.#secret; } } console.log(new C().reveal())` в файле .ts при deno run печатает что?",
    "options": [
      "Ошибку типов, потому что #private нужен --unstable",
      "undefined, потому что приватные поля стираются",
      "Выбрасывает ошибку во время выполнения в транспайлере Deno",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Приватные поля ECMAScript — обычный JS, поддерживаемый движком Deno; ключевое слово private в TypeScript отличается, но поля # выполняются как записано.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "web-apis"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "`deno publish --dry-run` в пакете без поля exports — вывод какой?",
    "options": [
      "Успешный dry-run, потому что exports важен только при настоящей публикации",
      "Ошибка проверки об отсутствующих exports (dry-run по-прежнему проверяет публикуемую конфигурацию)",
      "Публикует в промежуточный реестр с именем dry-run",
      "Пакет загружается, но помечается как приватный"
    ],
    "correctIndex": 1,
    "explanation": "Проверка перед публикацией, включая exports, выполняется даже в режиме dry-run; отсутствующее поле exports завершается ошибкой до любой загрузки.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "`Deno.serve({ onListen({ port }) { console.log('port', port); } }, handler)` с портом 9000 — onListen получает что?",
    "options": [
      "Request для первого соединения",
      "undefined, потому что обратные вызовы не поддерживаются",
      "Объект, у которого port равен 9000, выводимый при запуске",
      "Число 9000 напрямую как аргумент"
    ],
    "correctIndex": 2,
    "explanation": "onListen получает информацию о сервере, включая привязанный порт, заменяя журнал по умолчанию 'Listening on...' при передаче.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "`const u = new URL('./sibling.ts', 'https://example.com/app/main.ts'); console.log(u.href)` печатает что?",
    "options": [
      "https://example.com/app/sibling.ts",
      "https://example.com/sibling.ts",
      "./sibling.ts без изменений (относительное остаётся относительным)",
      "https://example.com/app/main.ts/sibling.ts"
    ],
    "correctIndex": 0,
    "explanation": "Разрешение URL заменяет последний сегмент пути базы, давая URL соседнего файла.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "modules-and-imports"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "`await fetch('https://api.example.com', { headers: { 'x-token': 't' } })` только при `--allow-net=other.com` — результат какой?",
    "options": [
      "Успешно выполняется, потому что заголовки предоставляют доступ к хосту",
      "Успешно выполняется, потому что fetch игнорирует области портов/хостов",
      "Автоматически перенаправляет запрос на other.com",
      "Отклоняется с ошибкой разрешения; api.example.com нет в списке разрешённых"
    ],
    "correctIndex": 3,
    "explanation": "Ограниченный --allow-net — это белый список хостов; хост не из списка отклоняется независимо от заголовков.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "`t.step('does X', () => { assertEquals(1, 2); })` внутри Deno.test — отчёт запускателя какой?",
    "options": [
      "Только внутреннее предупреждение; родитель по-прежнему проходит",
      "Родительский тест завершается ошибкой, и падающий шаг показан вложенно под ним",
      "Отчитываются два несвязанных теста верхнего уровня",
      "Шаг повторяется, пока не пройдёт"
    ],
    "correctIndex": 1,
    "explanation": "Выбрасывающий шаг завершается ошибкой сам и распространяет неудачу на отчёт родительского теста.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Воркер устанавливает `self.onerror = (e) => console.log('caught', e.message)` для своих необработанных выбросов — это канал в главный поток?",
    "options": [
      "Да, self.onerror И ЕСТЬ уведомление главного потока",
      "Ни того ни другого нет; ошибки воркера завершают процесс",
      "Нет — self.onerror внутри воркера обрабатывает ошибки в глобальной области воркера; главный поток наблюдает событие error объекта Worker",
      "Ошибки могут сообщать только postMessage"
    ],
    "correctIndex": 2,
    "explanation": "У каждого контекста своя обработка ошибок; межпоточное уведомление создателю идёт через событие onerror/error объекта Worker в главном потоке.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "`deno completions bash > ~/.bash_completion.d/deno`, затем нажатие Tab после ввода `deno ru` в bash делает что?",
    "options": [
      "Предлагает дополнения подкоманд deno, такие как run",
      "Немедленно запускает deno run",
      "Дополняет имена файлов в deno.json",
      "Загружает бинарный файл deno"
    ],
    "correctIndex": 0,
    "explanation": "Сгенерированный скрипт учит bash дополнять подкоманды/флаги deno; побочных эффектов выполнения или загрузки у него нет.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Пакет packages/a участника импортирует `jsr:@scope/b@*`, где packages/b — участник рабочей области с именем @scope/b — разрешение использует что?",
    "options": [
      "Всегда опубликованную копию из реестра JSR",
      "Ошибку, потому что участники не могут импортировать друг друга",
      "Реестр npm как запасной вариант",
      "Локального участника рабочей области (ссылку), а не загрузку опубликованной версии"
    ],
    "correctIndex": 3,
    "explanation": "Участники рабочей области разрешают спецификаторы jsr: в соседних участников локально, что и является целью связывания в монорепозитории.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "modules-and-imports"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "`const o = { when: new Date(0) }; console.log(structuredClone(o).when instanceof Date)` печатает что?",
    "options": [
      "false — Date клонируются в строки",
      "true",
      "Выбрасывает ошибку, потому что Date нельзя клонировать",
      "false — клон даёт обычный объект"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone сохраняет экземпляры Date (в отличие от JSON, который бы сериализовал в строку), поэтому instanceof Date истинен.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Что ограничивает --allow-write=./out по сравнению с голым --allow-write?",
    "options": [
      "Чтение везде плюс запись под ./out",
      "Запись только процессами, порождёнными из ./out",
      "Запись (API создания/усечения/записи) только под ./out; другие пути запрещены",
      "Предоставляет запись на ./out и чтение на весь диск"
    ],
    "correctIndex": 2,
    "explanation": "Области записи ограничивают изменяющие API файловой системы перечисленными префиксами путей; чтение в другом месте по-прежнему требует --allow-read.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Какова роль поля \"workspace\", перечисляющего явные пути участников вместо glob?",
    "options": [
      "Оно перечисляет участников по одному, поэтому только эти папки считаются пакетами рабочей области",
      "Оно исключает перечисленные папки из каждого участника",
      "Явные списки отключают общий файл блокировки",
      "Участники в явном списке не могут зависеть друг от друга"
    ],
    "correctIndex": 0,
    "explanation": "Массив members может быть явными путями или glob; явные записи регистрируют в рабочей области именно эти пакеты.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Как Deno.serve обрабатывает HTTP/2 или обновления WebSocket в обработчике, в общих чертах?",
    "options": [
      "Только через серверы совместимости node:http",
      "Обработчики не могут участвовать; среда выполнения автоматически обновляет всё",
      "Обновление WebSocket требует --allow-run",
      "Через стандартные веб-API на Request/Response (например, обновление с Deno.upgradeWebSocket), построенные на том же контракте обработчика"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve даёт вам сырой Request и помощников, таких как upgradeWebSocket, чтобы забрать соединение для WebSocket.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Что делает fetch() с относительным URL, таким как fetch('/api'), в серверном скрипте Deno (без базы браузера)?",
    "options": [
      "Разрешает его автоматически относительно http://localhost:8000",
      "Выбрасывает ошибку, потому что нет базового URL, относительно которого разрешать '/api' в небраузерном контексте",
      "Разрешает его относительно cwd как файловый путь",
      "Относительный fetch переписывается в https://deno.com"
    ],
    "correctIndex": 1,
    "explanation": "Серверный fetch требует абсолютных URL (или явной базы через new Request(url, base)); origin страницы для разрешения нет.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "runtime-core"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Что делает Deno.remove(path, { recursive: true }), чего не делает нерекурсивная форма?",
    "options": [
      "После этого также удаляет родительский каталог",
      "Перемещает путь в папку корзины/отмены",
      "Удаляет дерево каталога; без recursive удаление непустого каталога завершается ошибкой",
      "Рекурсивное удаление игнорирует проверки разрешений"
    ],
    "correctIndex": 2,
    "explanation": "recursive:true разрешает удалять заполненные каталоги; проверки разрешений применяются в обеих формах.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Что глобальный CustomEvent добавляет по сравнению с обычным Event в Deno?",
    "options": [
      "Свойство detail — полезную нагрузку произвольных данных вместе с событием",
      "Автоматическую рассылку слушателям Deno.env",
      "Сохранение событий между перезапусками",
      "Типизированную регистрацию слушателей в среде выполнения"
    ],
    "correctIndex": 0,
    "explanation": "CustomEvent(event, { detail }) прикрепляет структурированные данные к отправленному событию — стандартный паттерн веб-платформы.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Какова цель --coverage при запуске deno test?",
    "options": [
      "Запускает тесты по каждой ветке git-репозитория",
      "Увеличивает множители тайм-аута тестов",
      "Автоматически загружает результаты в сервис покрытия",
      "Записывает, какие строки/ветки выполнили тесты, чтобы deno coverage мог по ним отчитаться"
    ],
    "correctIndex": 3,
    "explanation": "--coverage инструментирует запуск и хранит данные, которые deno coverage позже рендерит (таблица или --lcov); ничего автоматически не загружается.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "debugging-and-coverage"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Чего достигает исключение тега в конфигурации lint в deno.json, например исключение тега 'recommended'?",
    "options": [
      "Форматирует файлы без этих тегов",
      "Останавливает выполнение правил из этого тега, сужая набор правил lint",
      "Удаляет тег из комментариев всех файлов",
      "Правила исключённого тега по-прежнему выполняются, но только предупреждают"
    ],
    "correctIndex": 1,
    "explanation": "lint.rules.tags include/exclude выбирают наборы правил; исключение тега полностью убирает его правила из активного набора.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Как передаются аргументы после собственного имени задачи при запуске deno task?",
    "options": [
      "Они игнорируются, если задача не объявляет args",
      "Они становятся переменными окружения для задачи",
      "Лишние аргументы после `deno task <name>` добавляются в командную строку задачи",
      "Они допустимы только перед именем задачи"
    ],
    "correctIndex": 2,
    "explanation": "deno task greet -- world добавляет world к команде greet, поэтому скрипт видит это в Deno.args (разделитель -- — обычный shell-стиль).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "В чём разница между модульным воркером и классическим воркером в Deno?",
    "options": [
      "Модульный воркер (type:'module') может использовать import/export; классический воркер запускает один классический скрипт",
      "Классические воркеры быстрее, потому что пропускают разбор",
      "Модульные воркеры разделяют глобалки с главным потоком",
      "Классические воркеры поддерживают top-level await, модульные — нет"
    ],
    "correctIndex": 0,
    "explanation": "type:'module' включает семантику ES-модулей (импорты, top-level await) внутри воркера; классические воркеры загружают один обычный скрипт.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Как программе Deno, нужен секрет в продакшене, следует его получать, а не хардкодить?",
    "options": [
      "Запечённым в задачи deno.json как литеральной строкой",
      "Загрузкой с публичного URL paste при запуске",
      "Хранящимся в комментарии в начале main.ts",
      "Из окружения (или хранилища секретов, внедрённого как переменные окружения), читаемым через Deno.env при ограниченном --allow-env"
    ],
    "correctIndex": 3,
    "explanation": "Секреты, внедрённые из окружения, держат учётные данные вне исходников и истории; Deno.env — путь чтения во время выполнения, ограниченный разрешением.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Что выводит `deno types`?",
    "options": [
      "Список каждого типа, используемого в текущем проекте",
      "Файлы объявлений TypeScript (.d.ts), поставляемые с этой средой выполнения Deno, для редактора/инструментов",
      "Сгенерированные типы для пакета JSR, который вы публикуете",
      "Ошибки типов от последнего запуска deno check"
    ],
    "correctIndex": 1,
    "explanation": "deno types печатает содержимое собственных .d.ts библиотек среды выполнения (полезно для настройки редакторов); типы проекта берутся из deno check/info.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Что должно быть верно о номерах версий пакета JSR?",
    "options": [
      "Любая строка принимается как версия",
      "Версии автоматически увеличиваются при каждой публикации",
      "Они следуют семантическому версионированию, а опубликованные версии неизменны в JSR",
      "Опубликованные версии можно перезаписать с помощью флага force"
    ],
    "correctIndex": 2,
    "explanation": "JSR требует корректный semver и запрещает заменять опубликованную версию, поэтому файлы блокировки потребителей остаются заслуживающими доверия.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Как Deno представляет строку трассировки стека для кода TypeScript в сессиях --inspect?",
    "options": [
      "Отображаемую обратно к исходным строкам .ts через карты исходников, а не к сгенерированному JS",
      "Как сырые позиции байт-кода V8",
      "Доступна только с --unstable-debugger",
      "Трассы стека всегда показывают скомпилированные файлы JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Deno отдаёт инспектору карты исходников, чтобы точки останова и трассы указывали на написанный вами TypeScript.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Какова форма результата output() у Deno.Command?",
    "options": [
      "Одна декодированная строка, объединяющая stdout и stderr",
      "Поток readline строк вывода потомка",
      "Только код завершения как число",
      "Объект с code/success и массивами байтов stdout/stderr (Uint8Array)"
    ],
    "correctIndex": 3,
    "explanation": "output() собирает потоки потомка как байты плюс информацию о завершении; декодирование stdout — ваша работа (например, TextDecoder), в отличие от API строк в стиле spawn.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Что добавляет deno info --json по сравнению с обычным deno info?",
    "options": [
      "Дополнительный читаемый человеком цветной вывод",
      "Машиночитаемый JSON, описывающий модули, зависимости и расположения кэша (для инструментов)",
      "JSON-копию содержимого deno.lock",
      "Метаданные публикации для пакетов JSR"
    ],
    "correctIndex": 1,
    "explanation": "--json переключает те же диагностические данные в структурированную форму, которую могут потреблять скрипты, вместо терминального отчёта.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Почему два спецификатора, разрешающиеся в один URL разными строками, иногда всё же загружают один экземпляр модуля?",
    "options": [
      "Deno дедуплицирует только по базовому имени файла",
      "Каждая строка спецификатора всегда создаёт отдельный экземпляр",
      "Потому что Deno идентифицирует модули по разрешённому URL, поэтому псевдонимы одного URL разделяют единственный вычисленный экземпляр",
      "Псевдонимы загружаются дважды, но молча разделяют изменяемые экспорты"
    ],
    "correctIndex": 2,
    "explanation": "Идентичность модуля следует за разрешённым URL; достижение одного URL двумя написаниями спецификатора даёт тот же экземпляр (разные URL, например с отличающимися строками запроса, — разные).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Чего поле \"imports\" в deno.json НЕ делает?",
    "options": [
      "Не устанавливает пакеты само по себе так, как npm install редактирует node_modules; оно отображает спецификаторы в разрешения, которые Deno затем загружает/кэширует",
      "Не отображает голые спецификаторы в URL или локальные пути",
      "Не перенаправляет спецификатор на другую версию",
      "Не существует рядом с файлом блокировки для воспроизводимости"
    ],
    "correctIndex": 0,
    "explanation": "Imports — это карта разрешения спецификаторов; загрузка/кэширование/блокировка происходят через обычную загрузку модулей, а не через шаг установки.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Какой шим совместимости должен использовать пакет npm, требующий держателя process.exit в Node, под Deno?",
    "options": [
      "Самодельный файл полифилла process, импортируемый первым",
      "--allow-all заменяет необходимость в process",
      "Пакеты npm нужно переписать на использование Deno.exit",
      "node:process (глобальный process), предоставляемый слоем совместимости с Node"
    ],
    "correctIndex": 3,
    "explanation": "Совместимость Deno с Node предоставляет встроенные модули node:, включая process, поэтому большинство пакетов CJS работает без изменений.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Что делает Response.json(data), чего не делает new Response(JSON.stringify(data)) за вас?",
    "options": [
      "Потоково передаёт JSON без буферизации когда-либо",
      "Автоматически устанавливает тип содержимого application/json вместе с сериализацией тела",
      "Проверяет данные по схеме",
      "Возвращает Response со статусом 201 по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Response.json обрабатывает сериализацию и заголовок типа содержимого JSON; статус по умолчанию равен 200 в обеих формах.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Как Deno обрабатывает fetch() к URL http://, когда подразумевалось только разрешение https?",
    "options": [
      "http всегда молча повышается до https",
      "URL http в Deno всегда запрещены",
      "Разрешение зависит от хоста/URL независимо от формулировки схемы; --allow-net предоставляет хост, и обе схемы для этого хоста регулируются одним списком разрешений",
      "Схема выбирает отдельный флаг разрешения"
    ],
    "correctIndex": 2,
    "explanation": "Сетевое разрешение ограничено хостом (необязательно host:port); отдельного флага allow-http нет, поэтому внимательно выбирайте, какие хосты предоставлять.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что возвращает Deno.pid и какое разрешение ему нужно?",
    "options": [
      "Числовой pid текущего процесса, требующий --allow-sys (или ограниченного sys-разрешения для pid)",
      "Pid родительской shell без какого-либо разрешения",
      "Строковое имя хоста машины",
      "Pid только самого недавно порождённого потомка"
    ],
    "correctIndex": 0,
    "explanation": "pid — это sys-запрос: Deno.pid() возвращает числовой идентификатор этого процесса и ограничен областью --allow-sys, в отличие от метаданных Deno.version без разрешений.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Какая команда проверяет, что типы и граф модулей проекта Deno корректны, без выполнения программы?",
    "options": [
      "deno run --check-only (такого режима нет)",
      "deno lint --types",
      "deno publish --dry-run в проектах не пакетов",
      "deno check"
    ],
    "correctIndex": 3,
    "explanation": "deno check проверяет типы и разрешает граф, не выполняя пользовательский код; --check-only не является режимом запуска.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "cli-tooling",
      "typescript"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Что разрешает ограниченное --allow-env=CI,HOME, чего не разрешает --allow-env=CI?",
    "options": [
      "Установку любой переменной, чьё имя содержит CI",
      "Чтение переменных CI и HOME; все остальные переменные остаются запрещёнными",
      "Автоматическое чтение HOME из файла .env",
      "Неограниченную запись окружения при ограниченных чтениях"
    ],
    "correctIndex": 1,
    "explanation": "Области, разделённые запятыми, объединяют названные переменные под одним флагом; неперечисленные имена остаются запрещёнными и для get, и для set.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Почему `deno fmt` может переставлять или схлопывать фигурные скобки так, что это удивляет ожидающего фиксированный стиль?",
    "options": [
      "fmt сохраняет стиль автора и исправляет только отступ",
      "fmt использует излучатель компилятора TypeScript",
      "Потому что deno fmt применяет канонические выборы форматирования Deno (через dprint), настраиваемые только через его открытые опции",
      "Перестановка вызвана deno lint --fix, а не fmt"
    ],
    "correctIndex": 2,
    "explanation": "deno fmt категоричен, и конфигурация открывает опции, такие как lineWidth/indentation; произвольный стиль автора он не сохраняет.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Что проверяет Deno.permissions.query({ name: 'run', cmd: 'git' }), чего не проверяет обычный query?",
    "options": [
      "Предоставлено ли разрешение запускать именно эту команду, а не run в целом",
      "Выполняется ли сейчас подпроцесс с именем git",
      "Запускает git с унаследованными разрешениями",
      "Query с cmd — только информационный для чтения запрос только для env"
    ],
    "correctIndex": 0,
    "explanation": "Ограниченные запросы зеркалят ограниченные флаги: name плюс область (cmd/path/host) спрашивает об этом узком предоставлении, например для run.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Что контролирует собственное поле \"exports\" участника рабочей области, когда другие участники импортируют его по имени пакета?",
    "options": [
      "Паттерны обнаружения тест-файлов участника",
      "Разделяет ли участник корневой файл блокировки",
      "Ширину строки fmt участника",
      "Какие точки входа потребители этого пакета участника могут импортировать"
    ],
    "correctIndex": 3,
    "explanation": "Exports отображает публичные подпути пакета для импортёров — та же роль, что в отдельном публикуемом пакете.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "modules-and-imports"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Как обработчик Deno.serve может отличить GET-запрос для /users/42 от /users/43 без роутера?",
    "options": [
      "Читая Deno.args, который получает путь",
      "Осматривая сегменты new URL(req.url).pathname (или полный URL) в обработчике",
      "Обработчики автоматически получают объект req.params",
      "Путь могут осматривать только фреймворки"
    ],
    "correctIndex": 1,
    "explanation": "Штатный Deno.serve передаёт вам Request; выведение сегментов маршрута из его URL — базовый приём, на котором строятся роутеры.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Что возвращает fetch() для ответа 404 (прежде чем вы прочитаете тело)?",
    "options": [
      "Отклонённый промис с 404 как исключением",
      "undefined, потому что у статусов ошибок нет объекта ответа",
      "Response со статусом 404 — fetch отклоняется только при сетевых/разрешающих сбоях, а не при HTTP-статусах ошибок",
      "Автоматическое перенаправление на страницу ошибки"
    ],
    "correctIndex": 2,
    "explanation": "fetch следует веб-модели: HTTP-статусы ошибок разрешаются нормально, и ваш код проверяет res.ok/status; отклоняются только сбои транспорта/разрешений.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Какой API создаёт временный файл со сгенерированным уникальным именем в Deno?",
    "options": [
      "await Deno.makeTempFile() (асинхронно; необязательно с каталогом и суффиксом)",
      "Deno.createTempFileSync() зеркалит асинхронную форму",
      "Временные файлы создаются только с Deno.writeFileSync(path)",
      "makeTempFileSync() — документированное имя"
    ],
    "correctIndex": 0,
    "explanation": "Временные помощники Deno асинхронны (makeTempFile/makeTempDir) и возвращают путь, не сталкивающийся с существующими файлами; синхронных догадок с похожими именами не существует.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Что меняет добавление слушателя событий с { once: true } на EventTarget в Deno?",
    "options": [
      "Событие можно отправить только один раз глобально",
      "once-слушатели выполняются раньше всех остальных слушателей",
      "dispatchEvent начинает возвращать число слушателей",
      "Слушатель автоматически удаляется после первого вызова"
    ],
    "correctIndex": 3,
    "explanation": "once — стандартная опция EventTarget: первый вызов автоматически удаляет слушатель, предотвращая повторную обработку.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "По чему сопоставляет deno test --filter <pattern>?",
    "options": [
      "Только по именам файлов на диске",
      "По именам тестов (включая имена шагов), запуская только тесты, чьи имена совпадают",
      "По сообщениям утверждений внутри тестов",
      "По именам веток git для условных тестов"
    ],
    "correctIndex": 1,
    "explanation": "--filter выбирает тесты по паттерну имени во время выполнения, в отличие от паттернов обнаружения файлов.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Как остановить deno lint от проверки сгенерированного файла в проекте?",
    "options": [
      "Добавить файл в deno.lock",
      "Переименовать его в .ts, чтобы lint его игнорировал",
      "Исключить его путь в deno.json (lint exclude / fmt exclude по ситуации), чтобы инструмент его пропускал",
      "Lint всегда проверяет всё; исключение невозможно"
    ],
    "correctIndex": 2,
    "explanation": "Исключения путей в конфигурации lint/format deno.json держат сгенерированные файлы вне области этих инструментов.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "С каким окружением выполняются команды задач deno task?",
    "options": [
      "С унаследованным окружением вызывающей shell (поэтому PATH, переменные CI и экспортированные секреты проходят)",
      "С чистым окружением, содержащим только PATH",
      "Только с переменными, объявленными в задачах deno.json",
      "Окружение очищается для воспроизводимости"
    ],
    "correctIndex": 0,
    "explanation": "Задачи выполняются через платформенную shell, наследуя ваше окружение — так к ним попадают PATH и секреты; задаче с конкретным значением следует установить его в своей команде.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "environment"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Когда завершение занятого воркера с worker.terminate() предпочтительнее отправки стоп-сообщения?",
    "options": [
      "Всегда предпочитайте terminate; сообщения устарели",
      "Terminate также завершает главный поток",
      "Сообщения вообще нельзя отправлять воркерам",
      "Когда воркер застрял в синхронных вычислениях и не может обработать сообщение"
    ],
    "correctIndex": 3,
    "explanation": "Заблокированный цикл событий не может получить корректное сообщение, поэтому terminate() — запасной выход; отзывчивые воркеры должны завершаться по сообщению.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Что делает Deno.env.set с переменными, уже экспортированными shell?",
    "options": [
      "Прописывает их в окружение родительской shell",
      "Заменяет значение в представлении окружения процесса (для этого процесса; обратно в родительскую shell не экспортирует)",
      "Требует --allow-env только с голой областью",
      "Установка существующей переменной выбрасывает ошибку"
    ],
    "correctIndex": 1,
    "explanation": "env.set изменяет копию окружения текущего процесса; изменить shell, запустившую Deno, он не может и регулируется областью --allow-env.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Почему Deno по умолчанию проверяет типы при запуске, в отличие от запускателей только с transpiler?",
    "options": [
      "Потому что V8 требует типы для выполнения",
      "Проверка типов выполняется JIT бинарного файла Deno",
      "Чтобы рано ловить ошибки типов инструментами с нулевой конфигурацией; --no-check отключает для скорости или JS-only рабочих процессов",
      "Транспайлеры не могут излучать JavaScript без типов"
    ],
    "correctIndex": 2,
    "explanation": "Дизайн Deno «всё включено» по умолчанию проверяет .ts при запуске; deno run --no-check (и test --no-check) сознательно это пропускают.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Что такое проблема «slow types» у пакета JSR во время публикации?",
    "options": [
      "Экспорты, выведенные типы которых слишком сложны/медленны, чтобы редакторы потребителей могли быстро их проверить, помечаемые lint при публикации",
      "Пакет, загружающийся только в медленных сетях",
      "Пакеты версии 0.x помечаются как slow types",
      "Типы, сгенерированные в JavaScript вместо TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "deno publish предупреждает/завершает ошибку на экспортах, нуждающихся в тяжёлом выводе (slow types), потому что потребители платят за это в своих IDE.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Как ведёт себя точка останова инспектора в модуле с top-level await в Deno?",
    "options": [
      "Модули с top-level await нельзя отлаживать",
      "Точки останова привязываются только до первого await",
      "Требуется сначала обернуть код в функцию",
      "Она ставится на паузу, когда выполнение достигает её после разрешения предыдущих await, с позициями .ts, отображаемыми через карты исходников"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронное вычисление модуля по-прежнему нормально проходит через инспектор; точки await просто приостанавливают выполнение до продолжения/завершения.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "modules-and-imports"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "В чём главное отличие значений по умолчанию Deno.serve от ручного вызова Deno.listen + циклов в стиле serveHttp?",
    "options": [
      "Ручной listen осознаёт HTTP, а serve — это сырой TCP",
      "Deno.serve управляет жизненным циклом HTTP за вас; ручной listen даёт сырые соединения, поверх которых HTTP нужно реализовывать самостоятельно",
      "Оба требуют одинаково писать собственную терминирующую часть TLS",
      "Deno.serve только для фреймворков, а не для кода приложения"
    ],
    "correctIndex": 1,
    "explanation": "Deno.serve — поддерживаемый высокоуровневый HTTP-сервер; спуск к listen/accept означает реализацию обработки протокола самостоятельно.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "http-server"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Что делает deno upgrade?",
    "options": [
      "Обновляет каждую зависимость npm до последней",
      "Обновляет схему deno.json v1 до v2 на месте",
      "Загружает и устанавливает более новый релиз Deno на месте (самообновление), когда запущен с разрешением на это",
      "Обновляет только формат файла блокировки проекта"
    ],
    "correctIndex": 2,
    "explanation": "deno upgrade — механизм самообновления CLI; обновления зависимостей относятся к deno add/update.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Что означают голые спецификаторы в файле Deno, находящемся вне любого проекта deno.json/package.json?",
    "options": [
      "Их нельзя разрешить картой импортов или поиском пакета, поэтому загрузка завершается ошибкой, если не сделать их абсолютными (URL/node:/npm:/jsr:) или не дать конфигурацию",
      "Они разрешаются относительно DENO_DIR автоматически",
      "Голые спецификаторы откатываются к cwd как импорт каталога",
      "Любое голое имя считается https URL на deno.land"
    ],
    "correctIndex": 0,
    "explanation": "Разрешение требует отображения (карта импортов, package.json или явная схема); у осиротевшего файла его нет, поэтому голые импорты завершаются ошибкой.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Зачем фиксировать мажорную версию jsr:, такую как @1, в карте импортов вместо отслеживания самой последней?",
    "options": [
      "@1 означает ровно версию 1.0.0 навсегда",
      "Самая последняя в целом всегда безопаснее для продакшена",
      "Карты импортов не могут использовать диапазоны, только точные фиксации",
      "Чтобы ограничить риск ломающих изменений одной мажорной веткой, по-прежнему получая совместимые обновления 1.x, точно зафиксированные файлом блокировки"
    ],
    "correctIndex": 3,
    "explanation": "Мажорные спецификаторы балансируют свежесть и стабильность, а файл блокировки записывает точную сборку, используемую на каждой машине.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Какой глобальный объект, специфичный для Node, предоставляет Deno для кода, ожидающего __dirname?",
    "options": [
      "Глобальный __dirname, внедрённый в каждый модуль",
      "Совместимость с Node предоставляет помощников на базе fileURLToPath(import.meta.url) через node:url; самого __dirname как глобали Deno нет, поэтому код ESM выводит пути из import.meta.url",
      "И __filename, и __dirname существуют в ESM Deno",
      "Deno всегда устанавливает __dirname в cwd"
    ],
    "correctIndex": 1,
    "explanation": "У ESM нигде нет __dirname; используйте new URL('.', import.meta.url) / fileURLToPath — шимы совместимости с Node внутри обрабатывают пакеты CJS.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Как обработчик может установить cookie в ответе Deno.serve?",
    "options": [
      "Через помощник res.cookie() на Response",
      "Cookies требуют --allow-env=COOKIE",
      "Добавив заголовок Set-Cookie (повторяемый) в заголовки Response",
      "Cookies могут устанавливать только фреймворки"
    ],
    "correctIndex": 2,
    "explanation": "Заголовки Fetch поддерживают Set-Cookie; используйте append, а не set, при отправке нескольких cookies.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Чего обычно позволяет избежать второй аргумент построения GET на базе URLSearchParams в fetch?",
    "options": [
      "Ручной строковой конкатенации параметров запроса (ошибок кодирования для пробелов, &, и т. д.)",
      "Необходимости дважды передавать --allow-net",
      "Кодирования хоста URL",
      "Автоматического следования перенаправлениям"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams/URL корректно обрабатывают процентное кодирование, избегая самодельных ошибок с запросом.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Что меняет Deno.chmod(path, 0o755) и при каком разрешении?",
    "options": [
      "Содержимое файла, требуя --allow-read",
      "Владельца файла, требуя --allow-sys",
      "Работает только на файлах, созданных этим процессом",
      "Биты разрешений файла, требуя --allow-write для пути"
    ],
    "correctIndex": 3,
    "explanation": "chmod корректирует биты режима в области разрешения на запись; это не API содержимого или владельца.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Что даёт performance.now() в Deno сверх Date.now()?",
    "options": [
      "Настенные дату и время в UTC",
      "Монотонную метку времени с высоким разрешением (дробные мс), не зависящую от изменений системных часов",
      "Метку времени, требующую --allow-sys",
      "Случайный джиттер для честности бенчмарков"
    ],
    "correctIndex": 1,
    "explanation": "performance.now — монотонные часы веб-платформы для измерения длительностей; Date.now — настенные часы и может прыгать.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Что измеряет deno bench, чего не измеряет deno test?",
    "options": [
      "Проходит ли код проверку типов быстрее",
      "Использование памяти бинарным файлом Deno при установке",
      "Время выполнения бенчмарк-функций (с отчётом по итерациям), отдельно от утверждений pass/fail тестов",
      "Сетевую задержку до JSR"
    ],
    "correctIndex": 2,
    "explanation": "deno bench запускает файлы/функции *bench* и отчитывается статистикой времени; тесты вместо этого проверяют корректность.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Каков эффект путей lint 'exclude', пересекающихся с fmt-исключениями в deno.json?",
    "options": [
      "Каждый инструмент уважает собственный список исключений; путь должен быть исключён для инструмента, чтобы он его пропустил (конфигурации раздельные)",
      "Исключение из одного автоматически исключает из другого",
      "Оба инструмента затем удаляют файлы",
      "Исключения глобальны только для корня рабочей области"
    ],
    "correctIndex": 0,
    "explanation": "lint и fmt ведут раздельную конфигурацию (включая исключения), поэтому сгенерированные файлы может понадобиться исключать из каждого инструмента явно.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "`const path = './data/../data/file.txt'; const u = new URL(path, import.meta.url); console.log(u.pathname.endsWith('/data/file.txt'))` печатает что?",
    "options": [
      "false — .. буквально сохраняется в pathname",
      "Выбрасывает ошибку, потому что относительные базы URL не поддерживаются",
      "true только после того, как Deno.readTextFile его загрузит",
      "true — разрешение URL нормализует сегмент .."
    ],
    "correctIndex": 3,
    "explanation": "new URL разрешает точечные сегменты относительно базы, схлопывая data/../data в data, поэтому pathname заканчивается на /data/file.txt.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "modules-and-imports"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "`console.log(typeof Deno.makeTempFile)` и `await Deno.makeTempFile({ suffix: '.log' })` — возвращённый путь заканчивается чем?",
    "options": [
      "function, и путь всегда заканчивается .tmp",
      ".log (суффикс учтён), а сначала выведенное значение — function",
      "undefined — makeTempFile не функция",
      "Выбрасывает ошибку, потому что суффиксу нужна опция dir"
    ],
    "correctIndex": 1,
    "explanation": "makeTempFile — функция, возвращающая сгенерированный путь; options.suffix добавляется к сгенерированному имени.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "EventTarget: `const t = new EventTarget(); let n = 0; t.addEventListener('ping', () => n++, { once: true }); t.dispatchEvent(new Event('ping')); t.dispatchEvent(new Event('ping')); console.log(n)` печатает что?",
    "options": [
      "2 — once влияет только на асинхронных слушателей",
      "0 — dispatchEvent нужно окно DOM",
      "1",
      "Выбрасывает ошибку, потому что EventTarget только для браузера"
    ],
    "correctIndex": 2,
    "explanation": "once:true автоматически удаляет после первой отправки, поэтому второй ping не имеет слушателя, и n остаётся 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "`deno test --filter adds` при тестах с именами 'adds numbers' и 'subtracts' запускает что?",
    "options": [
      "Только 'adds numbers' (имя совпадает с фильтром)",
      "Оба, потому что фильтр сопоставляет файлы, а не имена",
      "Ни одного, потому что --filter нужен regex-файл",
      " subtracts тоже, как случай по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "--filter выбирает по паттерну имени (под)теста; несовпадающие тесты пропускаются в этом запуске.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "`deno.json` lint исключает './gen/**', а `deno lint` выполняется на gen/out.ts с ошибкой lint — ошибка что?",
    "options": [
      "Сообщается, потому что исключения работают только для fmt",
      "Сообщается только как предупреждение",
      "Lint удаляет gen/out.ts",
      "Не сообщается — исключённый путь пропускается lint"
    ],
    "correctIndex": 3,
    "explanation": "Исключения путей lint полностью убирают файлы из области lint, в отличие от fmt с собственным списком исключений.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "`deno task greet -- Ada` где greet — `deno run greet.ts`, а greet.ts выводит Deno.args[0] печатает что?",
    "options": [
      "-- (разделитель передаётся дальше)",
      "Ada",
      "undefined, потому что аргументы задачи отбрасываются",
      "Ada только если greet объявляет args в deno.json"
    ],
    "correctIndex": 1,
    "explanation": "Аргументы после имени задачи (обычно после --) добавляются к команде задачи, попадая в Deno.args скрипта.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Main воркера: `w.postMessage('stop')`; воркер занят синхронным циклом while и никогда не читает сообщения. Затем main вызывает `w.terminate()`. Результат?",
    "options": [
      "Стоп-сообщение обрабатывается первым, затем он корректно завершается",
      "terminate() становится в очередь за циклом",
      "Воркер убивается немедленно, несмотря на непрочитанное стоп-сообщение",
      "Оба потока завершаются вместе"
    ],
    "correctIndex": 2,
    "explanation": "terminate() принудительно останавливает поток воркера; заблокированный цикл событий не может сначала удовлетворить поставленное в очередь корректное сообщение.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "`Deno.env.set('MODE', 'prod'); console.log(Deno.env.get('MODE'))` при `--allow-env=MODE` печатает что?",
    "options": [
      "prod",
      "Выбрасывает ошибку, потому что MODE не было в shell",
      "Старое значение MODE из shell",
      "undefined — set работает только для неустановленных переменных"
    ],
    "correctIndex": 0,
    "explanation": "Ограниченное разрешение окружения покрывает и чтение, и запись названной переменной внутри процесса.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "`deno run --no-check main.ts` где main.ts содержит `const s: string = 42; console.log(s)` печатает что?",
    "options": [
      "Ошибка типов перед выполнением, код выхода 1",
      "42 только после запроса пропустить проверки",
      "Ничего — --no-check также отключает выполнение",
      "42 (выполняется нормально; проверка типов пропущена)"
    ],
    "correctIndex": 3,
    "explanation": "--no-check подавляет проверку типов при запуске по умолчанию, поэтому (непроверенная) программа выполняется и выводит 42.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Обработчик возвращает `Response.json({ ok: true })` — клиент видит Content-Type какой?",
    "options": [
      "text/plain; charset=utf-8 (значение Response по умолчанию для строк)",
      "application/json (установленный Response.json)",
      "application/x-www-form-urlencoded",
      "Тип содержимого автоматически не устанавливается"
    ],
    "correctIndex": 1,
    "explanation": "Response.json сериализует и устанавливает тип содержимого application/json за вас, в отличие от голого строкового тела со значением по умолчанию text/plain.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "`const res = await fetch('https://missing.example.invalid');` с --allow-net на машине без DNS для этого хоста — исход какой?",
    "options": [
      "Разрешается со статусом 404",
      "Разрешается со статусом 0 и пустым телом",
      "Промис отклоняется с сетевой/DNS-ошибкой",
      "Бесконечно повторяется, пока DNS не заработает"
    ],
    "correctIndex": 2,
    "explanation": "Неразрешимые хосты — это сбои транспорта, поэтому fetch отклоняется (в стиле TypeError), а не разрешает HTTP-статус.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "`await Deno.remove('./empty-dir', { recursive: true })` для существующего пустого каталога при --allow-write делает что?",
    "options": [
      "Успешно удаляет каталог",
      "Выбрасывает ошибку, потому что recursive только для файлов",
      "Требует дополнительно --allow-read, чтобы что-то делать",
      "Оставляет каталог, но опустошает его"
    ],
    "correctIndex": 0,
    "explanation": "recursive разрешает удаление каталога (пустого или нет); операцией управляет разрешение на запись.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "`const t0 = performance.now(); const dt = performance.now() - t0; console.log(typeof dt)` печатает что?",
    "options": [
      "string (performance возвращает форматированный текст)",
      "bigint всегда в Deno",
      "undefined на серверных средах выполнения",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() возвращает дробные миллисекунды как число; вычитание двух показаний даёт числовую длительность.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "`deno bench` на файле с бенчмарком Deno.bench('parse', ...) отчитывается чем?",
    "options": [
      "Неудачей теста, если parse возвращает false",
      "Итерациями времени для 'parse' (статистика пропускной способности/задержки), а не pass/fail",
      "Только общим временем выполнения без строк по отдельным бенчмаркам",
      "Проверяет типы бенчмарков вместо их запуска"
    ],
    "correctIndex": 1,
    "explanation": "Deno.bench регистрирует функции с замером времени, которые deno bench многократно выполняет и суммирует — утверждения корректности являются работой deno test.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "`const h = new Headers(); h.append('set-cookie', 'a=1'); h.append('set-cookie', 'b=2'); console.log(h.getSetCookie().length)` печатает что?",
    "options": [
      "1 — append заменяет предыдущую cookie",
      "Выбрасывает ошибку, потому что Set-Cookie нельзя добавить",
      "2",
      "0 — cookies скрыты от Headers"
    ],
    "correctIndex": 2,
    "explanation": "Несколько значений Set-Cookie добавляются через append (а не сливаются, как другие заголовки), и getSetCookie() показывает их по отдельности.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "`await Deno.chmod('./script.sh', 0o755)` только при `--allow-read` — результат какой?",
    "options": [
      "Ошибка PermissionDenied; биты режима не изменены",
      "Успешно выполняется, потому что chmod — это метаданные, а не запись",
      "Успешно выполняется, если файл читаем",
      "Запрашивает и применяет при одобрении"
    ],
    "correctIndex": 0,
    "explanation": "chmod нужен --allow-write, ограниченный путём; разрешения только на чтение его запрещают.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "`console.log(new CustomEvent('ready', { detail: { n: 7 } }).detail.n)` печатает что?",
    "options": [
      "undefined — detail не хранится",
      "Выбрасывает ошибку, потому что CustomEvent только для DOM",
      "Строку [object Object]",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "CustomEvent хранит полезную нагрузку detail как есть, поэтому .detail.n читает 7.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "`deno upgrade` запущен пользователем, у которого DENO_DIR доступен только для чтения — исход какой?",
    "options": [
      "Молча переключается на версию с CDN во время выполнения",
      "Не может установить новый бинарный файл (ошибка разрешения/файловой системы), оставив старый на месте",
      "Вместо этого как запасной вариант обновляет зависимости",
      "Предлагает запуск с --allow-all, затем продолжает"
    ],
    "correctIndex": 1,
    "explanation": "Самообновление записывает новый бинарный файл в место установки; доступный только для чтения DENO_DIR/путь установки заставляет эту запись громко завершаться ошибкой.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Осиротевший скрипт /tmp/x.ts делает `import { x } from '@std/assert'` без deno.json где-либо выше — загрузка делает что?",
    "options": [
      "Автоматически разрешает @std/assert из глобального кэша",
      "Считает голые спецификаторы URL deno.land",
      "Завершается ошибкой разрешения '@std/assert' — не применяется ни карта импортов, ни конфигурация пакета",
      "Предлагает создать deno.json, затем повторяет"
    ],
    "correctIndex": 2,
    "explanation": "Голым спецификаторам нужна конфигурация (карта импортов/package.json) или явная схема; вне проекта разрешать их не относительно чего.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "`import { join } from 'node:path'; console.log(join('a', '..', 'b'))` в POSIX печатает что?",
    "options": [
      "b",
      "a/../b (join никогда не нормализует)",
      "../b",
      "Выбрасывает ошибку, потому что node:path не поддерживается"
    ],
    "correctIndex": 0,
    "explanation": "node:path.join конкатенирует и нормализует, схлопывая a/.., поэтому результат равен b.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "`await Deno.serve({ port: 0 }, h)` — чтение привязанного порта из возвращённого сервера даёт значение какого вида?",
    "options": [
      "Всегда 0, потому что порт 0 означает непривязанность",
      "undefined до прибытия первого запроса",
      "Выбрасывает ошибку, потому что порт 0 недопустим",
      "Фактический эфемерный порт, назначенный ОС (положительное число), через server.addr.port"
    ],
    "correctIndex": 3,
    "explanation": "Привязка порта 0 просит ОС выдать свободный эфемерный порт; addr.port сообщает выбранный.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "`const q = new URLSearchParams({ q: 'a b&c' }); console.log(q.toString())` печатает что?",
    "options": [
      "q=a b&c (сырой, без кодирования)",
      "q=a+b%26c",
      "q=a%20b%26c — единственная корректная форма",
      "Выбрасывает ошибку, потому что & зарезервирован в значениях"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams процентно кодирует зарезервированные символы (пробел как + в кодировании формы), чтобы значение цело пережило разбор.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "`Deno.test('bench-ish check', { sanitizeResources: false }, () => { /* leaves a temp file */ })` — утечка файла, которая при санитизации по умолчанию завершала бы ошибкой, здесь делает что?",
    "options": [
      "По-прежнему завершается ошибкой — sanitizeResources:false игнорируется",
      "Вместо этого завершается ошибкой при проверке типов",
      "Проходит санитизацию для этого теста, потому что sanitizeResources отключён",
      "Автоматически удаляется запускателем"
    ],
    "correctIndex": 2,
    "explanation": "Per-test опции санитайзеров отключают эту проверку для теста, поэтому сознательно утёкший ресурс больше его не завершает ошибкой.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "`const counts = new Map([['a', 1]]); const c2 = structuredClone(counts); c2.set('a', 99); console.log(counts.get('a'))` печатает что?",
    "options": [
      "1",
      "99 — клоны разделяют записи Map",
      "undefined — клон опустошает карту",
      "Выбрасывает ошибку при мутации клона"
    ],
    "correctIndex": 0,
    "explanation": "structuredClone глубоко копирует Map, поэтому мутация клона оставляет оригинал на 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "`deno publish` на пакете с ошибкой экспорта `slow types` (выведенный сложный тип) — публикация делает что?",
    "options": [
      "Публикует всё равно с одним предупреждением",
      "Автоматически переписывает экспорт на использование any",
      "Влияет только на рендеринг deno doc, а не публикацию",
      "Завершается ошибкой проверки для этого экспорта, пока не добавлены явные типы/полные аннотации"
    ],
    "correctIndex": 3,
    "explanation": "Lint slow types при публикации блокирует публикацию экспортов, чьи типы потребители не могут эффективно проверить; аннотируйте их явно.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "`try { new Response('x', { status: 304 }); console.log('ok'); } catch { console.log('threw'); }` печатает что?",
    "options": [
      "ok — тело молча отбрасывается для 304",
      "threw",
      "ok со сменой статуса на 200",
      "Завершает процесс ошибкой"
    ],
    "correctIndex": 1,
    "explanation": "304 (как и 204) должен иметь null-тело; создание его с телом синхронно выбрасывает ошибку.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "`console.log(new URL('https://example.com/a/./b/../c').pathname)` печатает что?",
    "options": [
      "/a/./b/../c (pathname сохраняет точечные сегменты)",
      "/c",
      "/a/c",
      "Выбрасывает ошибку, потому что точечные сегменты недопустимы в URL"
    ],
    "correctIndex": 2,
    "explanation": "Разбор URL нормализует точечные сегменты в пути, схлопывая до /a/c.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "`const port = Deno.env.get('PORT') ?? '8000'; console.log(typeof port)` при неустановленном PORT и --allow-env печатает что?",
    "options": [
      "string",
      "number — значения окружения разбираются численно",
      "undefined, потому что ?? не применяется к окружению",
      "Выбрасывает ошибку, потому что PORT не установлен"
    ],
    "correctIndex": 0,
    "explanation": "Значения окружения всегда строки; запасной вариант ?? даёт строку '8000', когда не установлено, поэтому typeof равен string.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "`import data from './d.json' with { type: 'json' }; data.n++` где d.json — {\"n\":1} — другой модуль той же программы, импортирующий тот же JSON, видит n как что?",
    "options": [
      "1 — каждый импорт независимо переразбирает файл",
      "Выбрасывает ошибку, потому что JSON-модули заморожены",
      "undefined — мутация удаляет свойство",
      "2 — оба импорта разделяют один экземпляр модуля и его разобранный объект"
    ],
    "correctIndex": 3,
    "explanation": "Модули (включая JSON-модули) вычисляются один раз на разрешённый URL, поэтому импортёры разделяют разобранный объект; файл на диске в любом случае содержит 1.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./n.txt', String(41 + 1))`, затем `console.log(await Deno.readTextFile('./n.txt'))` при --allow-read --allow-write печатает что?",
    "options": [
      "41 (ошибка на единицу из обработки числа)",
      "42",
      "42\\n с добавленным завершающим переводом строки",
      "Выбрасывает ошибку, потому что writeTextFile нужны только байты"
    ],
    "correctIndex": 1,
    "explanation": "String(42) записывается как есть (без добавления перевода строки), и readTextFile возвращает ровно '42'.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "`const u = new URL('https://x.dev'); u.searchParams.append('tag','a'); u.searchParams.append('tag','b'); console.log(u.searchParams.getAll('tag').length)` печатает что?",
    "options": [
      "1 — append заменяет, как set",
      "Выбрасывает ошибку, потому что ключи должны быть уникальными",
      "2",
      "0 — getAll не поддерживается в Deno"
    ],
    "correctIndex": 2,
    "explanation": "append добавляет повторяющиеся ключи; getAll возвращает оба значения, длина 2 (set схлопнул бы до одного).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "`deno check main.ts` где main.ts — корректный TypeScript, но импортирует './missing.ts' — поведение выхода какое?",
    "options": [
      "Ненулевой выход с сообщением о неразрешённом модуле, без запуска main",
      "Нулевой выход, потому что check игнорирует импорты",
      "Создаёт пустую заглушку missing.ts",
      "Запускает main.ts с подделанным missing"
    ],
    "correctIndex": 0,
    "explanation": "deno check разрешает весь граф модулей; отсутствующий импорт — это неудача check независимо от корректности типов.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "`const cmd = new Deno.Command('echo', { args: ['hi'] }); const out = await cmd.output(); console.log(out.code, out.success)` печатает что?",
    "options": [
      "undefined undefined — у output нет code",
      "Выбрасывает ошибку, потому что echo нужен специально --allow-run=echo сверх голого --allow-run",
      "hi true (stdout в code)",
      "0 true"
    ],
    "correctIndex": 3,
    "explanation": "output() сообщает код завершения 0 и success true для успешного echo (при разрешении --allow-run).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "`worker.postMessage({ buffer: new Uint8Array([1,2]) })` с передачей подлежащего буфера — полученные main байты какие?",
    "options": [
      "Тот же объект по ссылке (разделён, а не передан)",
      "Uint8Array [1,2] на переданном буфере; оригинал воркера отсоединён",
      "Пустой массив, потому что типизированные массивы нельзя отправить",
      "Выбрасывает ошибку без --allow-read в воркере"
    ],
    "correctIndex": 1,
    "explanation": "postMessage структурированно клонирует (а с transfer — перемещает) типизированный массив; флаги разрешений для файлов/сети к обмену сообщениями не относятся.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "`console.log(Deno.version.deno.split('.')[0])` в Deno 2.x печатает значение какого вида?",
    "options": [
      "2 (число)",
      "undefined — части версии числовые",
      "'2' (компонент мажорной версии как строка)",
      "Выбрасывает ошибку, потому что у version нет поля deno"
    ],
    "correctIndex": 2,
    "explanation": "Deno.version.deno — строка версии, такая как '2.x.x'; разделение по '.' даёт строку '2' для мажорной части.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "`deno install --global -n greet https://example.com/greet.ts`, затем ввод `greet hello` в shell делает что?",
    "options": [
      "Запускает greet.ts как исполняемый файл greet с hello в его аргументах (разрешения как при установке)",
      "Загружает сам Deno под именем greet",
      "Добавляет задачу deno с именем greet в deno.json",
      "Только загружает скрипт в кэш, без исполняемого файла"
    ],
    "correctIndex": 0,
    "explanation": "Установка --global создаёт именованный запускальщик для скрипта с записанными разрешениями, запускаемый как обычная команда.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "`const m = new Map(); m.set('x', { nested: true }); const copy = structuredClone(m); console.log(copy.get('x').nested)` печатает что?",
    "options": [
      "undefined — вложенные объекты отбрасываются при клонировании",
      "false, потому что булевы значения клонируются в строки",
      "Выбрасывает ошибку, потому что Map с объектами нельзя клонировать",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone глубоко клонирует значения Map, включая вложенные объекты, поэтому nested читается как true.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "`await fetch('https://example.com', { method: 'POST', body: 'raw', headers: { 'content-type': 'text/plain' } })` — сервер получает Content-Type какой?",
    "options": [
      "application/json, принудительно установленный fetch",
      "text/plain (явный заголовок учтён для строкового тела)",
      "multipart/form-data для любого тела POST",
      "Без типа содержимого, потому что тело — строка"
    ],
    "correctIndex": 1,
    "explanation": "Строковое тело по умолчанию text/plain, если не переопределено; явный заголовок content-type отправляется как задан.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "`Deno.test('env leak', () => { Deno.env.set('LEAK', '1'); })` при --allow-env и санитайзерах по умолчанию — исход какой?",
    "options": [
      "Завершается ошибкой, потому что мутация окружения — утечка ресурса",
      "Завершается ошибкой, потому что тестам нельзя трогать окружение",
      "Проходит по части окружения (установка окружения — не нарушение санитайзера); санитайзеры нацелены на ops/resources/exit, а не на переменные окружения",
      "Пропускается без --allow-env во флагах теста"
    ],
    "correctIndex": 2,
    "explanation": "Санитайзеры теста Deno проверяют ops, resources и exit, а не переменные окружения; env.set при разрешении — допустимое поведение теста.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "environment"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "`console.log([1,2,3].map(x => x * 2).join('-'))` печатает что?",
    "options": [
      "2-4-6",
      "246 (join без разделителя)",
      "2,4,6 (array toString)",
      "Выбрасывает ошибку, потому что map в Deno асинхронный"
    ],
    "correctIndex": 0,
    "explanation": "map удваивает каждый элемент, а join('-') вставляет дефисы: 2-4-6.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "`const r = new Response('data'); console.log(r.headers.get('content-type'))` печатает что?",
    "options": [
      "application/json",
      "null — типа содержимого по умолчанию не существует",
      "text/html;charset=UTF-8",
      "text/plain;charset=UTF-8 (по умолчанию для строковых тел)"
    ],
    "correctIndex": 3,
    "explanation": "Строковые тела по умолчанию text/plain;charset=UTF-8 в спецификации fetch; чтобы получить application/json, используйте Response.json.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "`await Deno.mkdir('./made', { recursive: true })` дважды подряд при --allow-write — второй вызов делает что?",
    "options": [
      "Выбрасывает AlreadyExists при втором вызове",
      "Успешно выполняется молча, потому что рекурсивный mkdir терпимо относится к существующим каталогам",
      "Удаляет и пересоздаёт папку (потеря данных)",
      "Требует сначала --allow-read для проверки существования"
    ],
    "correctIndex": 1,
    "explanation": "recursive:true делает mkdir идемпотентным для существующих конечных каталогов, поэтому повторение безопасно.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "`import { join } from 'jsr:@std/path/join'; console.log(join('a', 'b'))` печатает что?",
    "options": [
      "ab (конкатенация без разделителя)",
      "a\\b на всех платформах",
      "a/b (путь, соединённый платформенным разделителем)",
      "Выбрасывает ошибку, потому что jsr:@std/path нужна совместимость node:"
    ],
    "correctIndex": 2,
    "explanation": "join из @std/path выполняет корректное соединение путей с обработкой разделителей, давая a/b в POSIX.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "`deno fmt --check` на идеально отформатированном проекте завершается с каким кодом?",
    "options": [
      "0",
      "1, потому что --check всегда сообщает о дрейфе",
      "2 из-за ошибки использования",
      "Всё равно переформатирует вопреки --check"
    ],
    "correctIndex": 0,
    "explanation": "--check проверяет без записи; чистое дерево завершается с 0, неотформатированный файл — с ненулевым.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "`const s = new Set([1,1,2]); console.log(structuredClone(s).has(2))` печатает что?",
    "options": [
      "false — Set клонируются в массивы",
      "Выбрасывает ошибку, потому что Set нельзя клонировать",
      "true только после JSON round-trip",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone сохраняет экземпляры Set и их элементы, поэтому has(2) равен true.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "`try { await fetch('https://blocked.example.com'); } catch (e) { console.log(e.name); }` при `--allow-net=allowed.com` печатает имя какого вида?",
    "options": [
      "TypeError от разрешения DNS",
      "PermissionDenied — хост запрещается до любой попытки DNS/сети",
      "AbortError от тайм-аута",
      "Разрешается, поэтому имя не печатается"
    ],
    "correctIndex": 1,
    "explanation": "Запрет ограниченной сети отклоняется ошибкой разрешения PermissionDenied, в отличие от TypeError DNS на разрешённых, но неразрешимых хостах.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "`deno run main.ts` где main.ts — `console.log('import.meta.main:', import.meta.main)`, а helper.ts (импортируется main) экспортирует функцию, выводящую свой import.meta.main — helper печатает что при вызове?",
    "options": [
      "true, потому что вся программа разделяет один флаг main",
      "undefined в модулях не точки входа",
      "false (только модуль точки входа является main)",
      "Выбрасывает ошибку вне входного файла"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.main per-module: true только для точки входа, false в каждом импортированном модуле.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "`new Headers({ 'x-a': '1' }).get('X-A')` в Deno возвращает что?",
    "options": [
      "1 (имена заголовков нечувствительны к регистру)",
      "null, потому что ключи чувствительны к регистру",
      "undefined — Headers используют только нижний регистр",
      "Выбрасывает ошибку при поиске в верхнем регистре"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки Fetch нормализуют имена без учёта регистра, поэтому X-A находит x-a.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "`deno task` запущен в папке, чей ближайший deno.json не имеет поля tasks — вывод какой?",
    "options": [
      "Автоматически запускает первую задачу корневой рабочей области",
      "Выполняет каждый скрипт, найденный в файлах *.ts",
      "Завершается ошибкой со стеком TypeError",
      "Сообщение, что для этой конфигурации задачи не определены/не найдены (задача не выполняется)"
    ],
    "correctIndex": 3,
    "explanation": "Без задач в применимой конфигурации deno task перечисляет/не находит и ничего не запускает, вместо догадок.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "`const bytes = new TextEncoder().encode('héllo'); console.log(bytes.length)` печатает что?",
    "options": [
      "5 — длина всегда равна числу символов",
      "Переменно по байтам UTF-8 — 6 для 'héllo' (é — 2 байта), а не 5 символов",
      "12 (единиц кода UTF-16 удвоено)",
      "Выбрасывает ошибку на не-ASCII вводе"
    ],
    "correctIndex": 1,
    "explanation": "Кодирование UTF-8 расширяет é до двух байтов, поэтому длина в байтах (6) превышает число символов (5) — именно для этого существуют API байтов.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Что делает сокращённый флаг -A при передаче в `deno run`?",
    "options": [
      "Это сокращение для --allow-all, предоставляющее все категории разрешений разом (read, write, net, env, run, sys и ffi)",
      "Он разрешает только чтение файлов в текущем каталоге",
      "Он запускает программу в фоне как демон",
      "Он отключает запрос разрешений только для сетевых вызовов"
    ],
    "correctIndex": 0,
    "explanation": "-A — это лишь компактная запись --allow-all, поэтому он включает все категории разрешений одним флагом.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Почему --allow-read и --allow-write — отдельные разрешения, а не один флаг для файлов?",
    "options": [
      "Потому что чтения происходят на диске, а записи — в памяти",
      "Запись — более разрушительная возможность, поэтому программе может законно понадобиться читать дерево без права его изменять (и наоборот)",
      "Потому что Deno объединяет их только когда используется --allow-all",
      "Потому что один флаг — для локальных файлов, а другой — для удалённых файлов"
    ],
    "correctIndex": 1,
    "explanation": "Чтение и запись разделены, потому что изменение разрушительно; предоставление одного никогда не должно молча предоставлять другое.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Что означает состояние запроса разрешения 'prompt' для операции?",
    "options": [
      "Операция навсегда запрещена",
      "Операция уже предоставлена флагом командной строки",
      "Операция ещё не предоставлена и не запрещена, и Deno запросил бы разрешение у пользователя во время выполнения, если запрос доступен",
      "Операция разрешена только в режиме --allow-all"
    ],
    "correctIndex": 2,
    "explanation": "'prompt' — это нерешённое состояние: Deno запросил бы разрешение у пользователя, поэтому оно отлично и от предоставленного, и от запрещённого.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Какую дополнительную возможность ограничивает разрешение --allow-ffi?",
    "options": [
      "Загрузку удалённых модулей по HTTPS",
      "Запуск shell-команд как подпроцессов",
      "Чтение переменных окружения",
      "Загрузку и вызов нативных общих библиотек (.so, .dylib, .dll) через FFI API"
    ],
    "correctIndex": 3,
    "explanation": "Загрузка нативных библиотек исполняет машинный код вне песочницы, поэтому Deno ограничивает её отдельным разрешением --allow-ffi.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Где на самом деле принимаются решения о разрешениях для процесса Deno?",
    "options": [
      "Флагами запускающей команды (и вызовами предоставления/отзыва во время выполнения), а не объявлениями внутри отдельных импортируемых модулей",
      "Блоком permissions в каждом исходном модуле",
      "Настройками только в собственном deno.json импортируемого модуля",
      "Первой директивой-комментарием входного файла"
    ],
    "correctIndex": 0,
    "explanation": "Разрешения принадлежат запуску процесса, а не модулям, потому что все импортёры разделяют один и тот же процесс хоста и флаги.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Что происходит с флагами после имени входного скрипта, как в `deno run main.ts --allow-read`?",
    "options": [
      "Они всё равно разбираются как флаги Deno, потому что позиция не важна",
      "Они передаются программе как аргументы (Deno.args), а не интерпретируются как флаги разрешений Deno",
      "Deno завершается с ошибкой, говоря переместить их перед скриптом",
      "Они полностью молча игнорируются"
    ],
    "correctIndex": 1,
    "explanation": "Только токены перед точкой входа являются флагами CLI; после неё Deno трактует остальное как собственные аргументы программы.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Что ограничивает ограничение --allow-run конкретными командами, например --allow-run=git?",
    "options": [
      "Какие файлы могут читать порождаемые команды",
      "Только аргументы, передаваемые любой команде, а не саму команду",
      "Какие исполняемые файлы могут запускать Deno.Command (и подобные API); другие команды запрещены",
      "HTTP-запросы, сделанные порождаемыми командами"
    ],
    "correctIndex": 2,
    "explanation": "Разрешение run, ограниченное командами, создаёт белый список запускаемых исполняемых файлов, поэтому другие программы остаются запрещёнными, даже если доступ run существует.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Что предоставляет голый --allow-sys, что уточняют ограниченные формы, такие как --allow-sys=hostname?",
    "options": [
      "Право писать системные файлы в /etc",
      "Все сетевые системные вызовы",
      "Возможность завершать другие процессы",
      "Доступ к API системной информации в целом, а ограниченное разрешение ограничивает его названным видом системной информации (hostname, uid, osRelease и т. п.)"
    ],
    "correctIndex": 3,
    "explanation": "Голый --allow-sys открывает все запросы системной информации, тогда как ограниченная форма сужает системные вызовы до названного вида информации.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Какое утверждение о разрешениях, предоставленных во время выполнения, верно?",
    "options": [
      "Успешный Deno.permissions.request() предоставляет это разрешение на остаток жизни процесса, а revoke() может снова его отозвать",
      "После предоставления во время выполнения оно сохраняется на диск для следующего запуска",
      "Запрос разрешения переписывает командную строку для следующего запуска",
      "Разрешение во время выполнения применяется только к следующему вызову API и затем истекает"
    ],
    "correctIndex": 0,
    "explanation": "Предоставления во время выполнения живут в памяти процесса до отзыва, поэтому они не сохраняются на диск и не переписывают командную строку.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Почему Deno проверяет разрешения до того, как произойдёт защищённый побочный эффект?",
    "options": [
      "Потому что проверки разрешений асинхронны и должны соревноваться с операцией",
      "Чтобы запрещённая запись, fetch или запуск никогда не выполнялись частично; вызов завершается ошибкой PermissionDenied вместо того, чтобы сначала действовать, а потом извиняться",
      "Потому что Deno не может отменить сетевые запросы, а файлы откатываются",
      "Только чтобы выдать более красивое сообщение об ошибке"
    ],
    "correctIndex": 1,
    "explanation": "Проверка сначала означает, что запрещённая операция не выполняет частичной записи, запроса или запуска перед завершением с ошибкой.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
{"id":511,"type":"theoretical","question":"Что спецификатор импорта Deno для локального модуля TypeScript должен включать, что разрешение в стиле Node обычно опускает?","options":["Имя пакета из зависимостей package.json","Точное расширение файла (и настоящее имя .js/.ts на диске), потому что спецификаторы разрешаются как URL","Строку запроса, точно указывающую экспорт","MIME-тип файла в спецификаторе"],"correctIndex":1,"explanation":"Спецификаторы — это URL, поэтому расширение является частью адреса и не может быть угадано по правилам удобства для соседних файлов.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":512,"type":"theoretical","question":"Что содержит `import.meta.url` в модуле Deno?","options":["Заголовок HTTP Referer первого запроса","Аргумент командной строки, запустивший процесс","URL, с которого модуль был загружен, пригодный как база для относительного разрешения через `new URL('./x', import.meta.url)`","Только непрозрачный id модуля без информации о пути"],"correctIndex":2,"explanation":"import.meta.url — это собственный URL загрузки модуля, поэтому он является правильной базой для относительного разрешения URL.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":513,"type":"theoretical","question":"Когда Deno обычно скачивает встреченный удалённый модуль?","options":["Только когда модуль впервые выполняется во время запуска посередине, никогда раньше","Только в интерактивном режиме, никогда в CI","Только если у модуля нет расширения","Когда строится граф модулей для run/check/cache, после чего он сохраняется в локальный кэш"],"correctIndex":3,"explanation":"Deno разрешает и кэширует граф заранее, поэтому удалённые модули скачиваются при построении графа, а затем переиспользуются.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":514,"type":"theoretical","question":"Что `export` у объявления в модуле Deno контролирует?","options":["Могут ли импортёры достичь этой привязки через пространство имён модуля; неэкспортированные объявления остаются приватными для модуля","Включается ли файл в граф модулей вообще","Может ли модуль использовать top-level await","Загружается ли модуль по сети"],"correctIndex":0,"explanation":"Экспорты определяют публичную поверхность модуля; всё остальное остаётся приватным внутри экземпляра модуля.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":515,"type":"theoretical","question":"Почему `await import(someVariable)` может быть рискованным в Deno?","options":["Динамические импорты обходят кэш и всегда завершаются ошибкой офлайн","Значение переменной становится спецификатором, разрешаемым как любой другой импорт, поэтому контролируемые атакующим значения могут подтянуть неожиданный локальный или удалённый код","Динамические импорты не могут загружать модули TypeScript","Динамические импорты игнорируют карты импортов deno.json"],"correctIndex":1,"explanation":"Вычисляемый спецификатор разрешается во время выполнения, поэтому недоверенные значения могут направлять загрузку так же, как литеральный импорт.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":516,"type":"theoretical","question":"Что такое голый спецификатор (без `./`, `../`, URL или схемы) в Deno?","options":["Всегда пакет из глобального реестра, который Deno ищет автоматически","Всегда относительно текущего рабочего каталога","Имя, разрешаемое через карту импортов (и конфигурацию рабочей области/пакета), завершающееся ошибкой, если ничего его не отображает","Синоним файла в той же папке, что и импортёр"],"correctIndex":2,"explanation":"Голые имена не имеют встроенного расположения и получают смысл только через настроенную карту импортов или рабочую область.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":517,"type":"theoretical","question":"Что циклический импорт между двумя модулями Deno обычно делает при первой загрузке?","options":["Всегда выбрасывает фатальную ошибку цикла до выполнения любого кода","Дублирует каждый модуль один раз за цикл навечно","Молча переписывается для удаления цикла","Загружается с поднятыми/живыми привязками, возможно ещё неинициализированными в цикле, а не обязательно выбрасывает ошибку"],"correctIndex":3,"explanation":"Циклы всё равно загружаются с живыми привязками, которые могут быть неинициализированы посередине цикла, а не отклоняются полностью.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":518,"type":"theoretical","question":"Что импорт JSON-модуля в Deno требует, чего не требовали старые импорты в стиле Node?","options":["Атрибут импорта, такой как `with { type: 'json' }`, объявляющий тип JSON-модуля","Флаг разрешения --allow-json","Предварительное преобразование JSON в обёртку .ts","Чтобы JSON-файл находился в папке с именем json"],"correctIndex":0,"explanation":"JSON-модулям нужен явный атрибут типа, чтобы Deno знал разбирать файл как JSON-модуль, а не как код.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":519,"type":"theoretical","question":"Как Deno обращается с импортом одного и того же URL дважды в одной программе?","options":["Каждый импортёр получает приватную копию с независимым состоянием верхнего уровня","Оба импортёра разделяют один экземпляр модуля (состояние модуля — синглтон по разрешённому URL)","Второй импорт выбрасывает ошибку дубликата модуля","Создаётся одна копия на использованный синтаксис import-оператора"],"correctIndex":1,"explanation":"Один разрешённый URL означает один вычисленный экземпляр модуля, и все импортёры разделяют его состояние верхнего уровня.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":520,"type":"theoretical","question":"Что `new URL('./worker.ts', import.meta.url)` даёт программе Deno, чего не даёт обычная строка './worker.ts'?","options":["Промис, который немедленно загружает модуль","Право читать файл без --allow-read","Абсолютный файловый URL, привязанный к импортирующему модулю, независимо от рабочего каталога процесса","Голый спецификатор, зарегистрированный в карте импортов"],"correctIndex":2,"explanation":"Привязка к import.meta.url даёт абсолютный файловый URL, который работает независимо от того, откуда процесс был запущен.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":521,"type":"theoretical","question":"В чём разница между deno.json и deno.jsonc?","options":["deno.jsonc может содержать только compilerOptions, а deno.json — всё","deno.json — для публикации, а deno.jsonc — для запуска","deno.jsonc дополнительно разрешает комментарии (и завершающие запятые) в файле; оба — один и тот же документ конфигурации","Это несвязанные файлы для разных инструментов"],"correctIndex":2,"explanation":"deno.jsonc — это допускающая комментарии запись того же конфигурационного файла, а не другая система конфигурации.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":522,"type":"theoretical","question":"Что НЕ делает поле верхнего уровня 'imports' в deno.json?","options":["Оно никак не влияет на голые спецификаторы","Оно не может отображать на спецификаторы jsr: или npm:","Оно не может отображать префикс на папку","Оно само по себе ничего не скачивает и не устанавливает; оно только отображает спецификаторы на цели, которые Deno затем разрешает"],"correctIndex":3,"explanation":"Карта imports — это чистое переписывание спецификаторов; загрузка и блокировка происходят позже при разрешении.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":523,"type":"theoretical","question":"Что настраивает поле 'lock' в deno.json?","options":["Какой файл блокировки Deno использует (или отключена ли блокировка), переопределяя автообнаружение","Заблокированы ли исходные файлы только для чтения во время запуска","Формат вывода deno task","Необязательный пароль для зашифрованных модулей"],"correctIndex":0,"explanation":"Настройка lock выбирает или отключает поведение файла блокировки, отдельно от того, что говорят сами спецификаторы.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":524,"type":"theoretical","question":"Что делает массив 'unstable' в deno.json?","options":["Помечает целые папки нестабильными и пропускает их в fmt","Включает нестабильные возможности Deno (такие как kv или webgpu) для проекта без передачи флагов CLI при каждом запуске","Закрепляет версию бинарника Deno для CI","Отключает проверку типов для перечисленных файлов"],"correctIndex":1,"explanation":"Записи unstable включают скрытые возможности среды выполнения для проекта вместо повторения флагов CLI при каждом запуске.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":525,"type":"theoretical","question":"К каким файлам применяется конфигурация 'fmt' или 'lint' из deno.json, когда Deno запускается внутри вложенной подпапки со своим deno.json?","options":["Корневая конфигурация всегда побеждает вложенные для всех файлов","Обе конфигурации объединяются поключево с объединением правил lint","Ближайшая охватывающая конфигурация управляет файлами своей папки; вложенные конфигурации затеняют родительскую для своего поддерева","Конфигурация всегда читается только из текущего рабочего каталога"],"correctIndex":2,"explanation":"Конфигурация обнаруживается от файла вверх, поэтому ближайший deno.json управляет своим поддеревом.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":526,"type":"theoretical","question":"Что делает опция fmt `singleQuote` в deno.json при значении true?","options":["Ограничивает весь проект одним цитируемым файлом за раз","Заставляет саму JSON-конфигурацию использовать одинарные кавычки","Отключает оба стиля кавычек в генерируемом коде","Заставляет `deno fmt` выдавать одинарные кавычки для строковых литералов вместо кавычек по умолчанию"],"correctIndex":3,"explanation":"Это опция вывода fmt, поэтому она меняет кавычки, которые пишет fmt, а не смысл строк или синтаксис конфигурационного файла.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":527,"type":"theoretical","question":"Что происходит, когда deno.lock удалён из проекта?","options":["Deno пересоздаёт его при следующем запуске/cache, разрешающем зависимости, повторно разрешая версии в диапазонах спецификаторов","Проект больше не может запускаться, пока npm install его не пересоздаст","Все кэшированные модули удаляются","deno.json полностью перегенерируется с нуля"],"correctIndex":0,"explanation":"Отсутствующий файл блокировки перегенерируется повторным разрешением в объявленных диапазонах при следующем построении графа.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":528,"type":"theoretical","question":"Что контролирует настройка 'nodeModulesDir' в deno.json?","options":["Имя папки, которую Deno использует для кэша модулей","Создаёт ли Deno (и как) материализует папку node_modules для зависимостей npm/node:specifier вместо изолированной раскладки кэша","Требуется ли вообще package.json","Какая версия Node эмулируется"],"correctIndex":1,"explanation":"nodeModulesDir контролирует материализация настоящих деревьев node_modules для совместимости с npm вместо раскладки только в кэше.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":529,"type":"theoretical","question":"Почему Deno ищет конфигурацию относительно обрабатываемого файла, а не только папки оболочки?","options":["Потому что текущий каталог полностью игнорируется Deno","Чтобы не читать deno.json в подпапках","Чтобы такие инструменты, как deno fmt и deno check, применяли правильную конфигурацию проекта к каждому файлу, даже когда вызваны извне","Только для публикации, а не для запуска"],"correctIndex":2,"explanation":"Обнаружение конфигурации для каждого файла позволяет одному вызову CLI правильно форматировать или проверять файлы разных вложенных проектов.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":530,"type":"theoretical","question":"Какова роль deno.lock рядом с deno.json?","options":["deno.lock заменяет deno.json как единственный конфигурационный файл","deno.lock хранит вывод компилятора для инкрементальных сборок","deno.lock перечисляет определения задач для deno task","deno.json записывает предполагаемые спецификаторы и конфигурацию; deno.lock закрепляет точные разрешённые версии и хэши целостности, которые Deno должен воспроизвести"],"correctIndex":3,"explanation":"deno.json выражает намерение диапазонами и отображениями, а deno.lock записывает точный закреплённый результат для воспроизведения.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":531,"type":"theoretical","question":"Что импорт со схемой node: в Deno даёт, чего может не дать голый импорт 'fs'?","options":["Пакет, скачанный из реестра npm с именем 'fs'","Только определения типов TypeScript, без кода среды выполнения","Гарантию, что модуль игнорирует проверки разрешений","Явную однозначную ссылку на встроенный модуль совместимости с Node в Deno, разрешаемую без поиска в package.json"],"correctIndex":3,"explanation":"Схема node: однозначно выбирает встроенный слой Node в Deno вместо какого-либо похожего имени пакета.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":532,"type":"theoretical","question":"Какова роль package.json в проекте, ориентированном на Deno?","options":["Он может нести зависимости/скрипты npm для взаимодействия, но проекты Deno не нуждаются в нём для запуска нативного кода Deno со спецификаторами jsr:/npm:","Он обязателен до того, как сможет запуститься любая программа Deno","Он полностью заменяет deno.json, когда присутствует","Он хранит кэш модулей Deno"],"correctIndex":0,"explanation":"package.json — необязательный багаж взаимодействия в проектах, ориентированных на Deno, потому что спецификаторы jsr: и npm: разрешаются напрямую.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":533,"type":"theoretical","question":"Почему библиотеке Node могут понадобиться флаги --allow-*, когда она работает под Deno, хотя под Node они не были нужны?","options":["Библиотеки Node всегда явно запрашивают все разрешения","Deno по-прежнему применяет свою модель разрешений к лежащим в основе возможностям (файлы, сеть, окружение), которые использует библиотека","Deno отключает свой слой Node, если не переданы флаги","Библиотеки должны подключаться к песочнице Deno при каждом импорте"],"correctIndex":1,"explanation":"Разрешения Deno по-прежнему охраняют возможности под API Node, поэтому библиотекам нужны соответствующие флаги --allow.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":534,"type":"theoretical","question":"Как пакеты @types используются для нетипизированных npm-пакетов в Deno?","options":["Deno автоматически устанавливает @types для каждого npm-импорта без конфигурации","Пакеты @types выполняются во время выполнения, добавляя недостающие функции","На них можно ссылаться (например, через объявление types или compilerOptions types), чтобы проверяльщик видел объявления для JS","Они работают, только если пакет также есть в package.json"],"correctIndex":2,"explanation":"Объявления @types только информируют проверяльщик; они не добавляют поведения среде выполнения нетипизированного JavaScript.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":535,"type":"theoretical","question":"Какое поведение Deno ожидается для npm-пакета с нативным аддоном .node?","options":["Нативные аддоны загружаются точно как под Node, гарантированно","Deno автоматически перекомпилирует аддон из исходников","Аддон вместо этого загружается из CDN Deno","Это рискованная/неподдерживаемая территория: нативные аддоны обычно не ожидается загрузить, поэтому предпочитайте чисто JS-альтернативы"],"correctIndex":3,"explanation":"Нативные аддоны — это платформенные бинарники вне поддерживаемой поверхности Deno, поэтому ожидается, что их загрузка завершится ошибкой.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":536,"type":"theoretical","question":"Что принципиально различается между `import 'node:fs'` и `import 'npm:some-package'`?","options":["Первый — встроенный API Node, предоставляемый самим Deno; второй скачивает внешний npm-пакет и адаптирует его","Оба скачиваются из npm, один просто кэшируется","Импорты node: требуют package.json; импорты npm: — нет","node: — только типы, а npm: — только среда выполнения"],"correctIndex":0,"explanation":"node: называет встроенный API, реализованный Deno, тогда как npm: называет внешний пакет, который Deno скачивает и адаптирует.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":537,"type":"theoretical","question":"Что флаг --node-modules-dir (и его настройка в deno.json) меняет в раскладке npm-зависимостей?","options":["Он меняет, где устанавливается собственный бинарник Deno","Он контролирует, создаёт ли Deno настоящий каталог node_modules, зеркалирующий зависимости, вместо использования только изолированного кэша","Он требуется для разрешения любого импорта npm:","Он удаляет node_modules после каждого запуска"],"correctIndex":1,"explanation":"Настройки nodeModulesDir решают, появятся ли npm-пакеты как настоящее дерево node_modules или останутся управляемыми кэшем.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":538,"type":"theoretical","question":"Как экспорт npm-пакета CommonJS обычно проявляется при импорте из ESM под Deno?","options":["Как множество именованных экспортов без значения по умолчанию, точно как его исходные файлы","Его вообще нельзя импортировать из ESM","Как экспорт по умолчанию модуля (module.exports), поэтому `import pkg from 'npm:pkg'` — обычный паттерн","Только через вызовы require(), никогда через import"],"correctIndex":2,"explanation":"Пакеты CommonJS публикуют один объект exports, который ESM показывает как экспорт по умолчанию.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":539,"type":"theoretical","question":"Что происходит с кодом в стиле `process.env` из библиотек Node под Deno?","options":["Он всегда выбрасывает ошибку, потому что у Deno вообще нет объекта process","Он читает deno.json вместо переменных окружения","Для его существования требуется --allow-all","Deno предоставляет глобал совместимости process (поддерживаемый моделью разрешений окружения), поэтому такой код может работать при условии --allow-env"],"correctIndex":3,"explanation":"Deno эмулирует глобалы Node, такие как process, поверх собственной модели разрешений окружения для совместимости библиотек.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":540,"type":"theoretical","question":"Что такое __dirname в коде совместимости с Node в Deno?","options":["Deno предоставляет глобалы в стиле Node, такие как __dirname/__filename, выведенные из расположения модуля, для кода совместимости","__dirname всегда указывает на папку package.json","Доступ к нему в ESM по правилам Node выбрасывает ошибку без прослойки","Он всегда возвращает текущий рабочий каталог"],"correctIndex":0,"explanation":"__dirname предоставляется как глобал совместимости, выведенный из расположения текущего модуля.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":541,"type":"theoretical","question":"Что возвращает Deno.serve вызывающему коду?","options":["Объект сервера (с привязанным адресом и методом завершения), отдельный от обработчика отдельных запросов","Первый Response, созданный обработчиком","Только номер прослушиваемого порта в виде строки","Ничего: Deno.serve работает без возврата и никакого объекта не даёт"],"correctIndex":0,"explanation":"Deno.serve возвращает объект сервера, чтобы вызывающий код мог посмотреть фактический адрес и при необходимости остановить сервер.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":542,"type":"theoretical","question":"Что помимо Request получает обработчик Deno.serve вторым аргументом?","options":["Поток ответа, в который можно писать напрямую","Информацию о соединении (например, удалённый адрес) — кто прислал запрос","Объект конфигурации из deno.json","Только строку с версией HTTP"],"correctIndex":1,"explanation":"Второй параметр обработчика несёт метаданные соединения, например удалённый адрес клиента.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":543,"type":"theoretical","question":"Почему у Response со статусом 204 или 304 должно быть пустое тело (null)?","options":["Потому что Deno.serve молча срезает тела и тем самым портил бы ответ","Потому что браузеры в любом случае игнорируют тела при 204, и Deno запрещает их из стилистических соображений","Эти статусы запрещают тело сообщения, и создание Response с телом при таком статусе выбрасывает ошибку","Только для HEAD-запросов, а не для явных конструкций 204/304"],"correctIndex":2,"explanation":"У ответов 204/304 не должно быть тела, и конструктор Response проверяет это условие, вместо того чтобы отправлять недопустимое тело.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":544,"type":"theoretical","question":"Как обработчик Deno.serve без роутера отличает GET /users/42 от GET /users/43?","options":["Deno.serve сам вызывает разные обработчики для разных сегментов пути","Только регистрацией маршрутов в опциях Deno.serve","Разбором заголовка Host, в котором закодирован путь","Разбором req.url (например, new URL(req.url).pathname) и ветвлением в обработчике по пути и методу"],"correctIndex":3,"explanation":"Обработчик получает полный Request, поэтому маршрутизация сводится к разбору req.url и ветвлению по пути и методу.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":545,"type":"theoretical","question":"На высоком уровне как Deno.serve поддерживает обновление соединения до WebSocket внутри обработчика?","options":["Обработчик может выполнить upgrade соединения (например, стандартными средствами для веб-платформы) и затем общаться через сокет","От Deno.serve придётся отказаться и использовать сырые TCP-слушатели для любого upgrade","WebSocket требуют отдельного вызова Deno.serve на соединение","Upgrade-запросы автоматически обслуживает встроенный эхо-сервис"],"correctIndex":0,"explanation":"Обновление соединения происходит внутри обработчика стандартными средствами, после чего обмен идёт через сокет.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":546,"type":"theoretical","question":"Что Response.json(data) делает сверх JSON.stringify?","options":["Только сжимает JSON более быстрым нативным кодировщиком","Сериализует значение и сам устанавливает тип содержимого application/json","Заодно ставит статус 201 автоматически","Потоково передаёт значение, не удерживая его в памяти"],"correctIndex":1,"explanation":"Response.json и сериализует данные, и помечает полезную нагрузку как application/json, избавляя от ручной установки заголовка.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":547,"type":"theoretical","question":"Как обработчик Deno.serve может установить cookie в ответе?","options":["Только через помощники фреймворков; сырые Response cookie устанавливать не умеют","Возвратом специального объекта cookie вместо Response","Установкой заголовка Set-Cookie у возвращаемого Response (через Headers, с append — для нескольких cookie)","Cookie должен устанавливать клиент через опции fetch"],"correctIndex":2,"explanation":"Cookie передаются в заголовках Set-Cookie, а любой Response может нести их через свой объект Headers.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":548,"type":"theoretical","question":"Что говорит фреймворку о завершении работы обработчика Deno.serve?","options":["Вызов res.close() на объекте Request","Отправка пустого тела (null)","Выход из функции через return без значения автоматически считается пустым ответом 200","Возврат (или разрешение промисом) Response; до этого момента запрос остаётся в обработке"],"correctIndex":3,"explanation":"Запрос остаётся в обработке, пока промис его Response не settled; именно возвратом Response обработчик завершает работу.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":549,"type":"theoretical","question":"Что получает опция onListen у Deno.serve?","options":["Фактический привязанный адрес прослушивания (хост/порт) — когда сервер действительно начал слушать","Каждый входящий запрос до запуска обработчика","Только ошибку, если привязка не удалась","Задачи из deno.json, которые были запущены"],"correctIndex":0,"explanation":"onListen сообщает фактически привязанные хост и порт после успешного старта, включая порты, назначенные ОС.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":550,"type":"theoretical","question":"Какие ограничения разрешения и портов действуют, когда Deno.serve привязывается к привилегированному порту, например 80, от имени не root?","options":["Deno автоматически повышается до root ради порта 80","Всё равно нужен --allow-net, а ОС может независимо от Deno отказать непривилегированному пользователю в привилегированных портах","Порт 80 никогда не требует --allow-net, потому что это порт по умолчанию","Привязка к порту 0 полностью избавляет от разрешения на сеть"],"correctIndex":1,"explanation":"Привилегированные порты — это ограничение ОС под разрешением net в Deno, поэтому привязку должны разрешать оба уровня.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":551,"type":"theoretical","question":"С чем завершается fetch(), когда сервер отвечает 404?","options":["Отклонением (reject) с HttpError, которую должен перехватить вызывающий код","Response со статусом 404 — HTTP-статусы ошибок не являются отклонением; отклоняют только сбои на сетевом уровне","undefined, потому что у ответов 404 нет тела","Автоматическим повторением, пока не придёт 2xx"],"correctIndex":1,"explanation":"fetch отклоняет промис только при сбое на сетевом уровне; HTTP-статусы вроде 404 успешно разрешаются, и вызывающий код сам их проверяет.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":552,"type":"theoretical","question":"Как отправить потоком большое или генерируемое тело через fetch(), а не буферизовать строку целиком?","options":["fetch принимает только строки и тела Uint8Array","Установить method в 'STREAM', а тело — в генератор","Передать ReadableStream (с duplex-режимом, где он требуется) в качестве тела запроса","Большие тела приходится разбивать на множество GET-запросов"],"correctIndex":2,"explanation":"Тело в виде ReadableStream позволяет fetch отправлять генерируемые данные по частям, не буферизуя их все заранее.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":553,"type":"theoretical","question":"Что меняет опция redirect: 'manual' у fetch()?","options":["fetch отказывается отправлять запрос, если возможен редирект","fetch следует редиректам, но молча переписывает POST в GET","fetch показывает цепочку редиректов в объекте ошибки","fetch возвращает сам ответ 3xx, вместо того чтобы следовать заголовку Location"],"correctIndex":3,"explanation":"В ручном режиме редиректа вызывающий код получает ответ 3xx, а не прозрачно следует за Location.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":554,"type":"theoretical","question":"Почему fetch() в Deno может отклоняться, даже если URL корректен, а хост существует?","options":["Причины на сетевом уровне (DNS, TLS, отказ в соединении) или отсутствующее разрешение --allow-net отклоняют промис","Любой статус не 2xx его отклоняет","fetch отклоняет запрос без тела для GET","fetch отклоняет, когда ответ не JSON"],"correctIndex":0,"explanation":"Сбои DNS, TLS, соединения и разрешения отклоняют fetch ещё до того, как появится какой-либо HTTP-статус.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":555,"type":"theoretical","question":"Что делает url.searchParams при изменении объекта URL?","options":["Возвращает копию и оставляет исходный URL без изменений","Обновляет строку запроса URL на месте, так что изменение видно в url.href","Влияет только на следующий вызов fetch, но не на url.href","Заодно кодирует существующий путь"],"correctIndex":1,"explanation":"searchParams — это живое представление URL, поэтому его изменение на месте переписывает строку запроса в href.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":556,"type":"theoretical","question":"Чем клиентские WebSocket-соединения в Deno отличаются от fetch()?","options":["WebSocket — это upgrade, который выполняется вызовом fetch с заголовком протокола","WebSocket открываются через Deno.connect с HTTP-методами","WebSocket — это отдельный веб-API (также под разрешением на сеть), а не опция fetch","WebSocket требуют на клиенте Deno.serve из темы http-server"],"correctIndex":2,"explanation":"WebSocket — это собственный веб-API для сокетов под разрешением на сеть, отдельный от модели запрос/ответ у fetch.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":557,"type":"theoretical","question":"Когда fetch() следует редиректу с POST на ответ 302, что происходит с методом и телом?","options":["POST и его тело дословно отправляются на каждый адрес редиректа","fetch вообще отказывается следовать за 302 для POST-запросов","Метод остаётся POST, но тело превращается в строку запроса","Следующий запрос становится GET, а исходное тело отбрасывается — по стандартным правилам переписывания метода при редиректе"],"correctIndex":3,"explanation":"Обработка редиректа переписывает методы, отличные от GET/HEAD, в GET для 301/302/303 (с отбрасыванием тела), прежде чем fetch последует за Location.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":558,"type":"theoretical","question":"Как обычно отправляется multipart/form-data через fetch() в Deno?","options":["Передачей тела FormData; fetch сам генерирует границу и тип содержимого","Ручной склейкой строк с границей, которую вы придумали сами","Только через сырые сокеты Deno.connect; fetch multipart отправлять не умеет","Кодированием всего тела в base64 как JSON"],"correctIndex":0,"explanation":"Тело FormData заставляет fetch автоматически сгенерировать границу multipart и тип содержимого.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":559,"type":"theoretical","question":"Что делает fetch() с относительным URL вида fetch('/api') в серверном скрипте Deno?","options":["Автоматически разрешает его относительно localhost:8000 на порту 8000","Ему не от чего разрешать (в отличие от страницы браузера), поэтому без абсолютного URL запрос завершится ошибкой","Он разрешает его относительно каталога входного файла на диске","Он разрешает его относительно последнего URL, переданного в Deno.serve"],"correctIndex":1,"explanation":"У серверного fetch нет базового URL страницы, поэтому относительный URL с ведущим слешем нельзя превратить в абсолютный.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":560,"type":"theoretical","question":"Какое дополнительное свойство в fetch-подобных API Deno отвечает за отмену уже начатого запроса?","options":["Отмена повторным вызовом fetch с тем же URL","Заголовок тайм-аута, который сервер обязан соблюдать","AbortSignal в опциях, обычно от AbortController, который вызывающий код может отменить","Отбрасывание всех ссылок и надёжная отмена через GC"],"correctIndex":2,"explanation":"Отмена идёт через AbortSignal в опциях fetch, который обычно предоставляет AbortController.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":561,"type":"theoretical","question":"Почему очень большой файл лучше читать потоком (открывать и читать по частям или через readable stream), а не Deno.readFile?","options":["Поток работает быстрее, потому что ОС сжимает куски на лету","readFile отказывается от файлов больше фиксированного лимита размера","Поток обрабатывает файл по частям с ограниченной памятью, а не загружает весь файл в один Uint8Array","Поток обходит проверки разрешений для открытых файлов"],"correctIndex":2,"explanation":"Потоковая обработка держит расход памяти ограниченным, тогда как readFile целиком помещает файл в один буфер.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":562,"type":"theoretical","question":"Что делает Deno.truncate с открытым файлом?","options":["Удаляет файл и создаёт его заново пустым под тем же именем","Копирует первые байты файла в память как предпросмотр","Меняет только метки времени доступа к файлу","Устанавливает размер файла в заданное число байтов, при уменьшении отбрасывая данные за этим местом"],"correctIndex":3,"explanation":"truncate(pathOrRid, len) напрямую задаёт длину файла — удобно обрезть лог или заранее выделить место.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":563,"type":"theoretical","question":"Как проверить, существует ли путь, не читая его содержимое?","options":["Вызвать Deno.stat (или lstat — для семантики симлинков) и обработать NotFound, обычно через небольшую вспомогательную функцию","Прочитать его через readTextFile и считать пустую строку признаком отсутствия","Вызвать Deno.readDir для пути к файлу","Поддерживаемого способа нет; проверки существования запрещены"],"correctIndex":0,"explanation":"stat отвечает на вопрос о существовании и даёт метаданные без цены и побочных эффектов чтения содержимого файла.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":564,"type":"theoretical","question":"Что создают Deno.makeTempDir и makeTempFile?","options":["Пустые файлы с именем ровно 'tmp' в текущем каталоге","Временные каталоги/файлы с уникальными именами (сгенерированными) для черновой работы","Копии самого большого файла проекта","Каталоги, которые гарантированно автоматически удаляются при завершении процесса"],"correctIndex":1,"explanation":"Временные API генерируют пути для черновой работы без коллизий, в отличие от фиксированных имён «tmp», на которых одновременные запуски будут сталкиваться.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":565,"type":"theoretical","question":"Что создаёт Deno.link(existingPath, newPath)?","options":["Символическую ссылку, хранящую путь цели как текст","Сжатую копию файла под новым именем","Жёсткую ссылку: ещё одно имя в каталоге, указывающее на тот же файл / inode","Файл-ярлык, содержащий только исходную строку пути"],"correctIndex":2,"explanation":"Жёсткие ссылки разделяют один inode, поэтому оба имени видят одинаковое содержимое и изменения метаданных; symlink() — это альтернатива, хранящая путь.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":566,"type":"theoretical","question":"Что возвращает Deno.realPath(path) для пути с симлинками?","options":["Хранимую цель симлинка ровно как записано, без разрешения","Только последнюю компоненту имени файла в пути","Строку файлового URL, подходящую для import()","Канонический абсолютный путь с разрешёнными симлинками (и свёрнутыми сегментами . / ..) "],"correctIndex":3,"explanation":"realPath проходит всю цепочку ссылок до канонического места, в отличие от readLink, сообщающего лишь одну хранимую цель.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":567,"type":"theoretical","question":"Что stat для открытого Deno.FsFile сообщает такого, чего может не дать Deno.stat(path) по имени?","options":["Метаданные (размер, времена, вид) для этого открытого дескриптора без повторного разрешения имени пути","Только содержимое файла, как read","Ничего лишнего; эти две формы во всех случаях одинаковы","Сколько других процессов держат файл открытым"],"correctIndex":0,"explanation":"Stat через открытый дескриптор описывает сам этот объект файла и избегает гонки при повторном разрешении пути.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":568,"type":"theoretical","question":"Что делает Deno.remove(path, { recursive: true }), чего не делает обычная форма?","options":["Заодно удаляет родительские каталоги вплоть до корня","Удаляет непустое дерево каталогов по этому пути вместо ошибки на непустых каталогах","Перемещает путь в папку корзины вместо unlink","Не требует права на запись"],"correctIndex":1,"explanation":"Рекурсивное удаление явно разрешает стирать непустые деревья каталогов, которых обычная форма не касается.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":569,"type":"theoretical","question":"Какое разрешение нужно Deno.chmod(path, 0o755) и что он меняет?","options":["--allow-read, и он меняет владельца на вызывающего","--allow-net, и он меняет разрешения URL у файла","--allow-write, и он меняет биты прав файла (mode)","--allow-sys, и он меняет uid процесса"],"correctIndex":2,"explanation":"chmod меняет биты mode и относится к операциям записи, поэтому нужно разрешение на запись.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":570,"type":"theoretical","question":"Что Deno.stat сообщает о самом симлинке (в отличие от Deno.lstat)?","options":["Обе формы всегда описывают цель; различия нет","Обе формы всегда описывают саму ссылку","stat возвращает строку цели симлинка, а lstat следует по ней","lstat описывает саму ссылку; stat следует по ссылке и описывает цель — пара существует, чтобы выбор был явным"],"correctIndex":3,"explanation":"stat следует по ссылкам к их цели, а lstat описывает саму ссылку, так что выбор делается явно.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":571,"type":"theoretical","question":"Что возвращает dispatchEvent для отменяемого события, у которого вызвали preventDefault()?","options":["Всегда true, потому что возвращаемое значение — число слушателей","Число слушателей, выполнившихся при этой отправке","undefined, потому что у dispatchEvent в веб-модели нет возвращаемого значения","false — сигнал, что событие отменено; в остальных случаях dispatchEvent возвращает true"],"correctIndex":3,"explanation":"В веб-модели булево значение dispatchEvent — это сигнал отмены для отменяемых событий.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":572,"type":"theoretical","question":"Что AbortController даёт веб-API в Deno?","options":["Сигнал, позволяющий вызывающему коду отменять асинхронные операции, такие как fetch, и слушателей, реагирующих на отмену","Способ автоматически перезапустить завершённый fetch","Тайм-аут, который действует, даже если никто не слушает сигнал","Только тип для TypeScript; поведения во время выполнения у него нет"],"correctIndex":0,"explanation":"Сигнал AbortController — это канал отмены, который fetch и другие асинхронные API учитывают при отмене.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":573,"type":"theoretical","question":"Как setTimeout и setInterval ведут себя в Deno по сравнению с браузерами?","options":["Выполняются синхронно до завершения текущего стека вызовов","Это стандартные веб-таймеры: колбэки выполняются на следующих оборотах цикла событий и удерживают процесс живым, пока их не снимут","Они недоступны; Deno требует вместо них Deno.sleep","Таймеры автоматически встают на паузу, пока идёт fetch"],"correctIndex":1,"explanation":"Таймеры — обычные веб-глобалы, и их ожидающие колбэки удерживают процесс Deno живым до очистки.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":574,"type":"theoretical","question":"Что даёт structuredClone(value), чего не даёт JSON.parse(JSON.stringify(value))?","options":["Неглубокую копию, разделяющую вложенные объекты с оригиналом","Только более быстрый способ сериализовать значения в строки","Глубокий клон, сохраняющий Date, Map, Set, типизированные массивы и поля с undefined, которые JSON-цикл теряет или превращает в строки","Клон, который также копирует функции, сериализуя их исходный текст"],"correctIndex":2,"explanation":"structuredClone сохраняет богатые типы объектов и слоты с undefined, которые JSON-цикл разрушил бы.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":575,"type":"theoretical","question":"Что глобальный CustomEvent добавляет к обычному Event в Deno?","options":["Автоматическую отправку всем EventTarget в процессе","Гарантию, что событие всплывёт из воркера в главный поток","Возможность отменять стандартное поведение уже после отправки","Полезную нагрузку detail на объекте события, которую читают слушатели"],"correctIndex":3,"explanation":"CustomEvent просто добавляет к обычному событию полезную нагрузку detail для слушателей.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":576,"type":"theoretical","question":"Что меняет слушатель с { once: true } на EventTarget?","options":["Слушатель автоматически снимается после первого срабатывания","Слушателя можно добавить лишь один раз за всё время, даже до срабатывания","Он откладывает слушателя в микрозадачу","Он заставляет dispatchEvent возвращать число слушателей"],"correctIndex":0,"explanation":"once:true автоматически снимает слушателя после срабатывания, поэтому позднейшие отправки его больше не вызывают. ","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":577,"type":"theoretical","question":"Что performance.now() даёт такого, чего не даёт Date.now()?","options":["Настенное время в виде строки, отформатированной по локали","Монотонную отметку времени высокого разрешения (миллисекунды с долей миллисекунды) для измерения длительностей","Время старта процесса","Случайные отметки времени, безопасные для инициализации криптосистемы"],"correctIndex":1,"explanation":"performance.now() монотонна и имеет высокое разрешение, в отличие от настенного Date.now(), который может прыгать.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":578,"type":"theoretical","question":"В каком порядке выполняются синхронный код, колбэк .then разрешённого промиса, queueMicrotask и колбэк setTimeout(..., 0)?","options":["Сначала таймеры, затем колбэки промисов, затем синхронный код","Все четыре выстраиваются в очередь по порядку регистрации независимо от вида","Сначала синхронный код, затем микрозадачи (колбэки промисов и queueMicrotask), затем колбэки таймеров на следующем обороте","setTimeout(0) в Deno ведёт себя как микрозадача"],"correctIndex":2,"explanation":"Микрозадачи (промисы и queueMicrotask) всегда выполняются до следующего оборота таймеров/макрозадач.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":579,"type":"theoretical","question":"Что TextDecoder делает с недопустимыми байтами UTF-8, когда fatal не включён?","options":["Выбрасывает TypeError на первом же недопустимом байте","Молча отбрасывает недопустимые байты и сохраняет остальные идеально выровненными","Переинтерпретирует байты как Latin-1, чтобы сохранить каждое значение байта","Подставляет символ замены U+FFFD вместо каждой недопустимой последовательности, вместо того чтобы выбрасывать ошибку"],"correctIndex":3,"explanation":"Нефатальное декодирование следует правилам замены из стандарта Encoding, а { fatal: true } явно включает выброс ошибки.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":580,"type":"theoretical","question":"Какой предел накладывает crypto.getRandomValues на размер выходного буфера?","options":["Он выбрасывает ошибку, если запрошенный массив больше 65536 байтов, поэтому большие буферы вызывающий код должен заполнять по частям","Он принимает буферы любого размера без ограничения","Он молча обрезает вывод на 1024 байтах, не сообщая вызывающему коду","Он ограничивает буферы ровно 32 байтами ради безопасности"],"correctIndex":0,"explanation":"Предел в 65536 байтов мешает случайно выделить огромный буфер одним вызовом; большие случайные данные генерируйте несколькими вызовами.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":581,"type":"theoretical","question":"Что происходит, когда файл с нестандартным именем передают явно, как в `deno test sum.ts`?","options":["Выполняются тесты именно этого явно названного файла, хотя обычный поиск в `deno test` пропустил бы его имя","Он всё равно отказывается, потому что запускаться могут только файлы *_test","Файл запускается, но сообщает ноль тестов, потому что Deno.test вне паттернов игнорируется","Файл переименовывается в sum_test.ts перед запуском"],"correctIndex":0,"explanation":"Явные аргументы-файлы обходят шаблоны поиска по имени, тогда как голый `deno test` находит только обычную форму имён тестов.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":582,"type":"theoretical","question":"Могут ли тесты Deno быть асинхронными и как раннер обращается с возвращаемым промисом?","options":["Нет: async-функции — это fire-and-forget, и тест всегда проходит сразу","Да: async-функция теста дожидается завершения, а отклонение промиса проваливает тест","Для async-тестов нужен флаг --allow-async","Async-тесты выполняются только под deno bench"],"correctIndex":1,"explanation":"Раннер дожидается async-функций тестов, поэтому отклонённый промис проваливает тест, а не проскакивает мимо него.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":583,"type":"theoretical","question":"Что проверяют встроенные санитайзеры Deno.test по завершении теста?","options":["Только то, что утверждения вызывались хотя бы раз","Форматирование файла теста по правилам deno fmt","Утёкшие асинхронные операции, открытые ресурсы и таймеры, оставленные тестом, и проваливают тест, если что-то осталось","Что вывод console.log не производился"],"correctIndex":2,"explanation":"Санитайзеры проваливают тесты, утекающие операции или ресурсы, и тем самым выявляют пропущенную очистку, которая иначе ломала бы последующие запуски.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":584,"type":"theoretical","question":"Что такое шаг теста (t.step) в раннере Deno?","options":["Целый отдельный файл теста, запущенный в собственном процессе","Замер производительности внутри теста","Механизм повторов для нестабильных тестов","Именованный подшаг внутри теста, чей результат — отдельно от родительского теста"],"correctIndex":3,"explanation":"Шаг — это именованная часть внутри одного теста, которая показывается вложенно под родительским тестом.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":585,"type":"theoretical","question":"Как отключить один конкретный санитайзер для одного теста Deno?","options":["Передать соответствующую опцию (sanitizeOps / sanitizeResources / sanitizeExit) в объект опций Deno.test","Отредактировать test.sanitize в deno.json в false — только для всего проекта","Добавить директиву-комментарий над тестом, отключающую все проверки","Санитайзеры на уровне отдельного теста менять нельзя"],"correctIndex":0,"explanation":"Опции на уровне теста, например sanitizeOps:false, ограничивают исключение проверками именно этого теста.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":586,"type":"theoretical","question":"Проверяет ли `deno test` типы файлов тестов по умолчанию?","options":["Нет: тесты только транспилируются, как в сборщике","Да: тесты проверяются по типам, как и остальной код Deno, если не передан --no-check","Только с --allow-all","Только если файл также проходит deno lint"],"correctIndex":1,"explanation":"Тесты проверяются по типам по умолчанию по той же причине, что и запуски; явный отказ от проверки — это --no-check.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":587,"type":"theoretical","question":"По чему сопоставляется шаблон в `deno test --filter <pattern>`?","options":["По сообщениям утверждений внутри тестов","Только по путям файлов на диске","По именам тестов (и шагов): выполняются только тесты, чьи имена совпали с шаблоном","По значениям переменных окружения"],"correctIndex":2,"explanation":"--filter сопоставляется с именами тестов и шагов и тем самым выбирает, какие зарегистрированные тесты выполнять.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":588,"type":"theoretical","question":"Что измеряет `deno bench`, чего не измеряет `deno test`?","options":["Проверяются ли тесты по типам","Покрытие каждой строки кода","Только утечки памяти от утекающих таймеров","Сколько времени занимают бенчмарк-функции и как быстро они работают, сообщая тайминги вместо корректности pass/fail"],"correctIndex":3,"explanation":"Bench измеряет скорость выполнения повторными замерами времени, тогда как test проверяет корректность через pass/fail.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":589,"type":"theoretical","question":"Какой пакет утверждений — обыденный источник в тестах Deno через JSR?","options":["@std/assert из JSR (jsr:@std/assert), импортируемый как прочие зависимости Deno","Всегда модуль assert из Node, без альтернативы в Deno","Утверждения, встроенные в задачи deno.json","Утверждения правил движка lint"],"correctIndex":0,"explanation":"@std/assert на JSR — стандартная библиотека утверждений, которую импортируют тесты Deno.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":590,"type":"theoretical","question":"Что делает `deno test --doc`?","options":["Генерирует HTML-документацию для каждого экспортируемого символа","Проверяет по типам (и может выполнять) блоки кода, встроенные в примеры JSDoc/документации","Автоматически записывает имена тестов в README","Выполняет тесты, считая doc-комментарии шагами"],"correctIndex":1,"explanation":"--doc делает ограждённые блоки кода в doc-комментариях проверяемыми фрагментами, не давая примерам устаревать.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":591,"type":"theoretical","question":"Может ли deno lint использовать собственные правила линтинга сверх встроенных?","options":["Нет: всегда может выполняться только встроенный рекомендованный набор","Да: проекты могут добавлять собственные правила через плагины линтинга / конфигурацию в deno.json","Пользовательские правила работают только в редакторах, никогда из CLI","Пользовательские правила требуют форка самого Deno"],"correctIndex":1,"explanation":"Пользовательские правила линтинга можно подключать через конфигурацию плагинов, расширяя встроенный набор.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":592,"type":"theoretical","question":"Как комментарии `deno-lint-ignore` подавляют диагностику?","options":["Это обычные комментарии, которые lint всегда игнорирует, с нулевым подавляющим эффектом","Их понимает только deno fmt, чтобы пропустить форматирование следующей строки","Комментарий `// deno-lint-ignore <rule>` над строкой подавляет это правило здесь, а форма на уровне файла вверху — во всём файле","Их нужно ставить после проблемного кода, чтобы они сработали"],"correctIndex":2,"explanation":"Область подавления задаётся расположением: следующая строка — для точечной формы, весь файл — для файловой формы вверху.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":593,"type":"theoretical","question":"Какие файлы не на TypeScript `deno fmt` также форматирует в проекте Deno?","options":["Только файлы .ts и .tsx; любое другое расширение вызывает ошибку","Бинарные файлы, которые он переписывает в текстовую форму","deno.lock, который он регенерирует с каноническим форматированием","Поддерживаемые файлы данных/прозы, такие как JSON, JSONC, YAML и Markdown, наряду с JS/TS"],"correctIndex":3,"explanation":"fmt — многоязычный форматировщик: он обходит распознанные текстовые форматы проекта, а не только исходники TypeScript.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":594,"type":"theoretical","question":"Что опция fmt `proseWrap` управляет в файлах Markdown?","options":["Перестраиваются ли длинные строки прозы в Markdown под lineWidth ('always'), остаются как написаны ('preserve') или не переносятся никогда ('never')","Отступы блоков кода внутри Markdown","Форматируются ли файлы Markdown вообще","Перенос сигнатур функций TypeScript"],"correctIndex":0,"explanation":"proseWrap управляет перекомпоновкой абзацев Markdown во время fmt, отдельно от переноса строк кода.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":595,"type":"theoretical","question":"Что делает `deno lint --fix` такого, чего не делает обычный `deno lint`?","options":["Форматирует файлы после линтинга","Применяет автоматические исправления для исправимых нарушений правил прямо к файлам","Удаляет файлы с нарушениями","Запускает набор тестов после линтинга"],"correctIndex":1,"explanation":"--fix напрямую применяет автоисправляемое подмножество диагностик линтинга, а не только сообщает о них.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":596,"type":"theoretical","question":"Какой отступ `deno fmt` использует по умолчанию и какой опцией его меняют?","options":["Табуляцию по умолчанию; меняется только ручным редактированием файлов","Четыре пробела по умолчанию, без опции для изменения","Два пробела по умолчанию; меняется опцией indentWidth в fmt (или флагом --indent-width)","Отступ автоматически следует editorconfig в каждом файле"],"correctIndex":2,"explanation":"Канонический вывод использует отступ в два пробела, если indentWidth для проекта или запуска не говорит иное.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":597,"type":"theoretical","question":"Чем lint.rules include/exclude в deno.json отличаются от путей в верхнеуровневом exclude у lint?","options":["Это одна и та же настройка, записанная двумя способами","rules выбирают файлы, а верхнеуровневый exclude выбирает правила","Оба влияют только на deno fmt, а не на lint","rules include/exclude/tags выбирают, какие диагностики правил применяются, а пути exclude пропускают целые файлы из линтинга"],"correctIndex":3,"explanation":"Настройки rules выбирают диагностики по тегам/именам, а верхнеуровневые исключения целиком пропускают файлы для инструмента.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":598,"type":"theoretical","question":"Что даёт исключение тега правил, такого как 'recommended', в конфигурации lint в deno.json?","options":["Отключает всю группу правил с этим тегом вместо перечисления каждого правила по отдельности","Исключает каждый файл из линтинга","Заставляет lint считать эти правила правилами форматирования","Удаляет правила из бинарника Deno"],"correctIndex":0,"explanation":"Исключение тега recommended отключает всю эту группу правил разом вместо по одному правилу.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":599,"type":"theoretical","question":"Почему вывод `deno fmt` может удивить того, кто ждёт фиксированного личного стиля?","options":["fmt случайно перемешивает раскладку, чтобы отвадить споры о стиле","fmt последовательно применяет канонические выборы форматирования Deno (переносы, кавычки и пробелы), а не настраиваемый «фирменный» стиль сверх своих опций","fmt делегирует настройки редактору, которые различаются по машинам","fmt форматирует только файлы, которых раньше не видел"],"correctIndex":1,"explanation":"fmt принудительно следует канонической раскладке Deno, которая может отличаться от ручного стиля конкретной команды.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":600,"type":"theoretical","question":"Каков эффект перекрывающихся путей exclude у lint и fmt в deno.json?","options":["Перекрытие — ошибка конфигурации, валящая оба инструмента","Исключения lint автоматически становятся исключениями fmt, даже если перечислены отдельно","Каждый инструмент следует своему списку исключений; перекрывающиеся записи просто пропускают одни и те же файлы в обоих инструментах","Исключения fmt игнорируются для файлов, которые также исключил lint"],"correctIndex":2,"explanation":"Списки исключений принадлежат каждому инструменту, поэтому перекрытие означает лишь, что оба инструмента пропускают одни и те же сгенерированные файлы.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":601,"type":"theoretical","question":"Как команды deno task выполняются относительно оболочки?","options":["Напрямую в стиле execve, без разбора операторов оболочкой","Через собственный JavaScript-вычислитель Deno, а не через оболочку","Через системную оболочку (семантика sh/cmd), поэтому операторы вроде && и конвейеров в команде работают как написано","Выполняется только первое слово; остальное становится его аргументами"],"correctIndex":2,"explanation":"Команды задач — это строки оболочки, поэтому операторы вроде &&, конвейеры и перенаправления ведут себя ровно так, как диктует оболочка.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":602,"type":"theoretical","question":"Когда команда задачи deno завершается с ненулевым кодом, что делает сам `deno task`?","options":["Повторяет команду один раз и затем сообщает успех","Завершается с 0, потому что отказы задач — лишь предупреждения","Автоматически переписывает команду, убирая упавший шаг","Пробрасывает отказ: deno task завершается с ненулевым кодом и сообщает о провале задачи, а не притворяется успешным"],"correctIndex":3,"explanation":"Код завершения задачи повторяет код лежащей под ней команды оболочки, чтобы на него можно было опираться в CI и скриптах.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":603,"type":"theoretical","question":"Может ли одна задача deno зависеть от другой задачи?","options":["Да: задача может объявить зависимости от других задач, которые выполняются перед её командой","Нет: задачи всегда плоские одиночные команды без композиции","Только правкой скриптов в package.json","Зависимости выполняются после завершения зависимой задачи"],"correctIndex":0,"explanation":"Объявления зависимостей задач сначала до конца выполняют именованные предварительные задачи, и лишь затем стартует зависимая команда.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":604,"type":"theoretical","question":"Утекают ли переменные окружения, экспортированные внутри одной зависимости задачи deno, в следующую зависимость или в главную команду задачи?","options":["Да: все зависимости разделяют одну постоянную сессию оболочки и её экспорты","Нет: каждая зависимость/команда работает отдельным процессом оболочки, поэтому экспорты между ними не сохраняются","Между шагами задач утекают только переменные с префиксом DENO_","Экспорты утекают в родительский терминал после завершения deno task"],"correctIndex":1,"explanation":"Отдельные запуски оболочки на каждый шаг означают, что состояние вроде экспортированных переменных живёт только внутри этой команды.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":605,"type":"theoretical","question":"Какие дополнительные поля может нести объектная форма задачи deno помимо её команды?","options":["Только строку команды; объектная форма других полей не принимает","Расписание cron для запусков без присмотра","Описание, показываемое в списках задач, и список dependencies с предварительными задачами","Список файлов для удаления перед запуском"],"correctIndex":2,"explanation":"Объектные задачи ({ command, description, dependencies }) обогащают обычные строковые задачи документацией и зависимостями.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":606,"type":"theoretical","question":"Когда задачи в deno.json и скрипты в package.json определяют одно имя задачи, что побеждает для `deno task`?","options":["Скрипт из package.json всегда побеждает deno.json","deno task завершается ошибкой из-за неоднозначности и не запускает ничего","Запускаются обе: сначала deno.json, затем package.json","Задача из deno.json получает приоритет; одноимённый скрипт в package.json оказывается в тени"],"correctIndex":3,"explanation":"deno.json — первоисточник конфигурации для Deno, поэтому его определение задачи затеняет одноимённый скрипт в package.json.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":607,"type":"theoretical","question":"Как одна задача deno может зависеть от другой в объектной форме задачи в deno.json?","options":["Перечислением её в массиве dependencies задачи; зависимости завершаются до запуска собственной команды задачи","Префиксом команды именем другой задачи в квадратных скобках","Задачи зависеть не умеют; придётся дублировать команду","Именем файла задачи в честь зависимости"],"correctIndex":0,"explanation":"Массив dependencies у объекта задачи называет задачи, которые выполняются по порядку перед её собственной командой.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":608,"type":"theoretical","question":"Когда задача deno объявляет зависимости, в каком порядке они выполняются относительно команды задачи?","options":["Сначала команда задачи, затем зависимости за ней убирают","Сначала зависимости (в объявленном порядке), затем собственная команда задачи","Все зависимости и команда выполняются одновременно","Зависимости выполняются, только если команда провалилась"],"correctIndex":1,"explanation":"Зависимости — это предварительные требования, поэтому они завершаются первыми, а команда задачи идёт после них.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":609,"type":"theoretical","question":"Как передаются лишние аргументы после имени задачи при запуске deno task?","options":["Отбрасываются, если задача явно на них не согласна","Становятся новыми задачами для запуска следом","Добавляются в конец команды задачи (после её настроенной командной строки) и доходят до программы как её аргументы","Вместо этого передаются как переменные окружения"],"correctIndex":2,"explanation":"Хвостовые аргументы дописываются к настроенной командной строке и приходят в программу как её собственные аргументы.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":610,"type":"theoretical","question":"Откуда задачи deno берут рабочий каталог?","options":["Всегда корень рабочей области, независимо от папки запуска","Всегда папку с deno.json, даже во вложенных участниках","Домашний каталог пользователя","Каталог, из которого вызвали deno task (обнаружение корня проекта молча не меняет каталог для команды)"],"correctIndex":3,"explanation":"Команды задач наследуют текущий каталог вызывающего, потому что раннер просто запускает их там.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":611,"type":"theoretical","question":"Что делает опция `name` в `new Worker(url, { name: 'parser' })`?","options":["Регистрирует воркер как задачу deno с именем 'parser'","Называет файл, который воркеру разрешено читать","Задаёт текст заголовка главного окна","Устанавливает self.name внутри скрипта воркера в эту метку"],"correctIndex":3,"explanation":"Опция name — метка для отладки и идентификации, доступная воркеру как self.name.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":612,"type":"theoretical","question":"Как главный поток может создать приватный канал сообщений с воркером через MessageChannel?","options":["Создать MessageChannel, передать один порт воркеру через postMessage с transfer, после чего стороны общаются через свои концы порта","Воркеры не умеют принимать порты; существует только postMessage на весь воркер","MessageChannel работает только между двумя вкладками браузера, но не с воркерами","Канал создаётся вызовом postMessage со строкой 'channel'"],"correctIndex":0,"explanation":"Передача MessagePort позволяет главному потоку и воркеру общаться через этот выделенный порт, а не через порт воркера по умолчанию.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":613,"type":"theoretical","question":"Разделяет ли воркер вычисленные экземпляры модулей (состояние верхнего уровня) с главным потоком для одного и того же импортируемого URL?","options":["Да: синглтоны модулей разделяются по всему процессу между всеми потоками","Нет: воркер вычисляет собственную копию импортированных модулей, поэтому состояние верхнего уровня независимо в каждом потоке","Только для модулей по https, а не локальных файловых","Только если оба явно используют type: 'module'"],"correctIndex":1,"explanation":"У каждого потока — собственное вычисление графа модулей, поэтому счётчики в воркерах не трогают копии в главном потоке.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":614,"type":"theoretical","question":"Какие глобалы в глобальной области воркера Deno доступны для сообщений и жизненного цикла?","options":["Полное DOM-окно включая document и location.reload","Только fetch, вообще без глобалов для сообщений","API области воркера на self — postMessage, onmessage, close и name, а не window/document","Глобал Deno, идентичный главному потоку, включая Deno.args родителя"],"correctIndex":2,"explanation":"Воркеры работают в DedicatedWorkerGlobalScope, который даёт хуки сообщений и жизненного цикла, но не DOM-окно.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":615,"type":"theoretical","question":"Какой возможности нет внутри веб-воркера Deno по сравнению со страницами браузера?","options":["Таймеры и fetch внутри воркеров недоступны","Воркеры не умеют TextEncoder и crypto","Воркеры не умеют импортировать модули по URL","DOM API вроде манипуляций с document/window недоступны в глобальной области воркера"],"correctIndex":3,"explanation":"Область воркера меняет доступ к DOM на изоляцию потоков; работа с интерфейсом остаётся в главном потоке.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":616,"type":"theoretical","question":"Как скрипт воркера обычно ссылаются переносимо в Deno?","options":["URL, построенным от import.meta.url, например new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })","Голым именем файла, которое всегда разрешается от текущего каталога","Только абсолютными путями ОС","По имени задачи из deno.json"],"correctIndex":0,"explanation":"URL, построенный от import.meta.url, привязывает разрешение к импортирующему модулю, а не к текущему каталогу процесса.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":617,"type":"theoretical","question":"Что происходит с сообщениями, уже поставленными в очередь воркеру, когда главный поток вызывает terminate()?","options":["Они сначала доставляются, затем воркер аккуратно останавливается","Недоставленные сообщения из очереди теряются, потому что воркер остановлен резко и никогда их не обработает","Они повторно доставляются заново созданному воркеру с тем же URL","Главный поток автоматически получает подтверждение со списком отброшенных сообщений"],"correctIndex":1,"explanation":"terminate() действует немедленно, поэтому всё, ещё не обработанное воркером, просто никогда не выполнится.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":618,"type":"theoretical","question":"Что SharedArrayBuffer и Atomics добавляет сверх postMessage?","options":["Более быстрое структурированное клонирование произвольных объектов","Автоматическое разделение глобалов между потоками","Настоящую разделяемую память для числовых буферов, которую потоки могут синхронно читать и писать атомарными операциями","Замену, делающую postMessage ненужным во всех случаях"],"correctIndex":2,"explanation":"SharedArrayBuffer вместе с Atomics разрешают настоящую разделяемую числовую память и синхронизированный доступ между потоками.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":619,"type":"theoretical","question":"Может ли сам воркер Deno создать ещё один Worker?","options":["Нет, создавать воркеров вправе только главный поток","Вложенные воркеры умеют только классические воркеры; модульные — нет","Вложенные воркеры напрямую разделяют глобальный объект родительского воркера","Да, воркер может породить вложенного воркера при условии разрешений, под которыми работает вложенный скрипт"],"correctIndex":3,"explanation":"Создание воркера доступно и в области воркера, что даёт деревья воркеров, когда разрешения допускают скрипт.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":620,"type":"theoretical","question":"Как главный поток может передать воркеру прямой MessagePort в обход собственного onmessage воркера?","options":["Передать порт MessageChannel с transfer в начальном сообщении; воркер затем общается через этот порт","Присвоить worker.port = port на объекте Worker","Порты можно создавать только внутри использующего их воркера","Разделить одно имя BroadcastChannel неявно"],"correctIndex":0,"explanation":"Переданные порты дают двум контекстам выделенный двусторонний канал независимо от главного обработчика сообщений воркера.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":621,"type":"theoretical","question":"Что возвращает Deno.env.get для переменной, которая задана, но пуста?","options":["Пустую строку '', и Deno.env.has для неё сообщает true","undefined — точно как для отсутствующей переменной","Он выбрасывает ошибку, потому что пустые значения считаются незаданными","Строку 'undefined' как особый маркер"],"correctIndex":0,"explanation":"Задана-но-пуста — это присутствующая переменная со значением '', отличным от отсутствия, поэтому has() существует рядом с get().","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":622,"type":"theoretical","question":"Что разрешает ограничение --allow-env=PORT?","options":["Только печать PORT, но не его установку","Чтение/установку именно названной переменной PORT (и её проверку), а не всего окружения","Все переменные, чьи имена начинаются с PORT","Переменную только если она также есть в файле .env"],"correctIndex":1,"explanation":"Ограниченное разрешение называет ровно те переменные, которых можно касаться, а остальное оставляет запрещённым.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":623,"type":"theoretical","question":"Когда переменная уже задана в настоящем окружении оболочки и также встречается в --env-file, какое значение побеждает в Deno?","options":["Значение из env-файла всегда перекрывает shell, потому что файлы загружаются последними","Deno объединяет их конкатенацией значения из shell и из файла","Уже присутствующее настоящее значение окружения сохраняется; файл не перезаписывает существующие переменные","При конфликте переменная полностью убирается"],"correctIndex":2,"explanation":"Загрузка в стиле dotenv заполняет пропуски, не затирая переменные, которые оператор уже экспортировал.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":624,"type":"theoretical","question":"Чем голый --allow-env отличается от передачи --env-file?","options":["Один лишь --env-file предоставляет разрешение, поэтому --allow-env рядом не нужен","Голый --allow-env автоматически загружает файл .env из текущего каталога","--env-file ограничивает доступ только переменными из этого файла","Голый --allow-env даёт доступ к текущему окружению процесса; --env-file дополнительно загружает значения из файла в это окружение"],"correctIndex":3,"explanation":"Разрешение и загрузка — разные оси: флаги разрешают чтение, а --env-file наполняет значения, которые предстоит читать.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":625,"type":"theoretical","question":"Что делает установка NODE_ENV=production внутри самого обычного Deno?","options":["Ничего встроенного: Deno не выделяет NODE_ENV особо, хотя приложения/фреймворки могут читать его сами","Переключает Deno в продакшн-режим и отключает запросы разрешений","Автоматически заставляет --allow-all для процесса","Заставляет deno run пропускать проверку типов"],"correctIndex":0,"explanation":"NODE_ENV — конвенция экосистемы, которую Deno оставляет пользовательскому коду и фреймворкам, а не обеспечивает сам.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":626,"type":"theoretical","question":"Влияет ли переменная, изменённая через Deno.env.set внутри процесса Deno, на родительскую оболочку после завершения?","options":["Да: Deno.env.set навсегда записывает значение обратно в вызывающую сессию терминала","Нет: изменение локально для процесса Deno (и порождаемых им детей) и исчезает при его завершении","Оно сохраняется, если переменная изначально была экспортирована оболочкой","Оно сохраняется в задачи deno.json для следующего запуска"],"correctIndex":1,"explanation":"У каждого процесса своя копия окружения, поэтому изменения ребёнка никогда не поднимаются обратно к оболочке.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":627,"type":"theoretical","question":"Что делает Deno.env.delete(name)?","options":["Удаляет переменную из каждого файла .env в проекте","Удаляет запись из deno.lock","Убирает эту переменную из окружения текущего процесса под разрешением на окружение","Навсегда снимает переменную и в родительской оболочке"],"correctIndex":2,"explanation":"delete() меняет только представление окружения запущенного процесса — как set(), но с удалением ключа.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":628,"type":"theoretical","question":"Какого типа должно быть значение, передаваемое в Deno.env.set?","options":["Любое значение, автоматически сериализуемое через JSON.stringify","Требуется число, преобразуемое в строку","Устанавливать можно только значения, уже присутствующие в оболочке","Строка — в соответствии с тем, как переменные окружения представлены процессу"],"correctIndex":3,"explanation":"Записи окружения — пары имя/строка, поэтому set() принимает строковое значение, а get() возвращает строки.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":629,"type":"theoretical","question":"Как секреты следует передавать программе Deno в продакшне?","options":["Через настоящее окружение (секреты CI/хостинга, локально — --env-file), читаемое через Deno.env — никогда не зашивая их в исходники","Зашитыми в задачи deno.json, где хэширование их защищает","Закоммиченными в файле .env в репозитории","Печатью в логи, чтобы операторы могли их ротировать"],"correctIndex":0,"explanation":"Секретам место в окружении, контролируемом оператором, а не в исходниках или конфигурационных файлах, попадающих в репозиторий.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":630,"type":"theoretical","question":"Что Deno.env.set делает с переменной, уже экспортированной оболочкой?","options":["Выбрасывает ошибку, потому что экспортированные переменные неизменяемы","Переопределяет значение внутри процесса Deno (с разрешением на окружение), не правя родительскую оболочку","Автоматически записывает значение обратно в родительскую оболочку","Игнорируется, если оболочка уже задала это имя"],"correctIndex":1,"explanation":"set() переопределяет унаследованное значение внутри процесса Deno, не трогая родительскую оболочку.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":631,"type":"theoretical","question":"Что опция compilerOptions `jsx` в deno.json управляет для файлов .tsx/.jsx в Deno?","options":["Запускаются ли файлы .tsx в Deno вообще","Как JSX преобразуется (например, классический React.createElement против автоматического рантайма) — в рамках TS-конвейера Deno","Только цвета подсветки синтаксиса в редакторах","Включение JSX исключительно в браузерах, но никогда в Deno"],"correctIndex":1,"explanation":"Опции компилятора jsx направляют встроенный транспилятор Deno для модулей с JSX, которые он запускает и проверяет.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":632,"type":"theoretical","question":"Что конкретно меняется, если deno.json устанавливает compilerOptions.strict в false?","options":["Только ключевое слово `strict` в исходном коде перестаёт работать","Deno run полностью перестаёт проверять типы во всех режимах","Отключаются проверки семейства strict, например strictNullChecks, так что null/undefined становятся свободнее присваиваемыми","Побочным эффектом отключаются рекомендованные правила lint"],"correctIndex":2,"explanation":"strict — это пакет флагов проверяльщика; его отключение ослабляет проверки null и связанные с ними, не убирая проверку как таковую.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":633,"type":"theoretical","question":"Как Deno находит типы, объявленные через условие `types` в package.json npm-пакета?","options":["Игнорированием условий types и всегда считая npm-пакеты any","Скачиванием совпадающих @types из реестра автоматически","Только когда пакет импортируют с дописанным расширением .d.ts","Через обычное разрешение спецификаторов пакета, где метаданные exports/types пакета указывают на объявления, загружаемые Deno для проверки"],"correctIndex":3,"explanation":"Метаданные пакета (exports/types) — часть разрешения npm в слое совместимости Deno, а не отдельный шаг установки.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":634,"type":"theoretical","question":"Какое значение во время выполнения имеет enum TypeScript в Deno после транспиляции?","options":["Настоящий объект, отображающий имена и значения (включая обратные отображения для числовых enum) в генерируемом JavaScript","Чисто метка времени компиляции, стираемая в рантайме до пустоты","Союз строковых типов без объекта в рантайме","Только имена членов в виде массива"],"correctIndex":0,"explanation":"Нестираемые возможности TS, такие как enum, порождают код на этапе выполнения — его и создаёт транспилятор Deno при запуске.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":635,"type":"theoretical","question":"Где Deno кэширует вывод транспиляции модулей TypeScript?","options":["В папке dist/, автоматически создаваемой рядом с каждым main.ts","В своём каталоге кэша (под DENO_DIR), с ключом от исходника, а не рядом с файлами .ts","Только в памяти, без сохранения между запусками","Внутри deno.lock в виде base64-блоков JavaScript"],"correctIndex":1,"explanation":"Вывод транспиляции живёт в общем кэше, поэтому в папках проекта не появляются сгенерированные .js-соседи.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":636,"type":"theoretical","question":"Как Deno обращается с существующим tsconfig.json в проекте, ориентированном на Deno?","options":["tsconfig.json всегда полностью перебивает deno.json","Deno отказывается запускаться в папках с tsconfig.json","compilerOptions в deno.json — главная конфигурация; существующий tsconfig может терпимо использоваться в контекстах совместимости, но это не главный для Deno источник истины","tsconfig.json автоматически переписывается в deno.json"],"correctIndex":2,"explanation":"compilerOptions в deno.json — конфигурация в духе Deno; tsconfig.json здесь не главный источник.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":637,"type":"theoretical","question":"Каков практический компромисс запуска с --no-check?","options":["Вы получаете более строгие проверки в рантайме в обмен на проверку","Ошибки типов автоматически становятся исключениями рантайма с более полными стеками","Программа запускается только если каждый тип — any","Вы пропускаете ошибки типов перед запуском ради более быстрого старта, принимая, что код с неверными типами выполнится без проверки"],"correctIndex":3,"explanation":"--no-check меняет принятую в Deno безопасность «fail-fast по типам» на скорость старта, когда типы проверяют в другом месте.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":638,"type":"theoretical","question":"Какой тип даёт literal-объекту утверждение const (as const)?","options":["Глубоко readonly-тип с литеральными значениями вместо расширенных изменяемых типов свойств","Тот же изменяемый тип с комментарием о const-ности","Союз строк из ключей объекта","undefined на уровне типов, вынуждающий any"],"correctIndex":0,"explanation":"Утверждения const дают readonly-типы с литералами вместо расширенных изменяемых типов свойств.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":639,"type":"theoretical","question":"В чём практическая разница между импортами только типов и обычными импортами в Deno?","options":["Импорты только типов загружаются быстрее, потому что скачивают .d.ts по сети в рантайме","import type стирается в рантайме (модуль с типами не загружается), а обычный импорт загружает модуль","Обычные импорты типов — ошибка в Deno","Разницы нет; оба загружают модуль"],"correctIndex":1,"explanation":"Импорты только типов исчезают в рантайме, а импорты значений действительно загружают свои модули.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":640,"type":"theoretical","question":"Что делает установка compilerOptions.allowJs в проекте Deno?","options":["Разрешает запуск JavaScript-файлов вообще без разрешений","Превращает все файлы .js в исходники .ts навсегда","Позволяет проверяльщику включать JavaScript-файлы в проверку типов по настройкам проекта вместо игнорирования их типов","Отключает правила lint для JavaScript-файлов"],"correctIndex":2,"explanation":"allowJs расширяет взгляд проверяльщика на JS-исходники в графе проекта, а не меняет разрешения в рантайме.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":641,"type":"theoretical","question":"Какие пакеты можно публиковать в JSR?","options":["Любой npm-пакет с побайтовым зеркалированием, включая бинарники","Только пакеты, которые сначала компилируются в единый бандл JavaScript","Открытые пакеты TypeScript/JavaScript, распространяемые как исходники с типами, а не только бинарные или приватные пакеты","Приватные пакеты компаний, по умолчанию видимые только одной организации"],"correctIndex":2,"explanation":"Модель JSR — публичные пакеты на исходниках с первоклассными типами, и это определяет, что публикация принимает и отдаёт.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":642,"type":"theoretical","question":"Что должно существовать до того, как можно опубликовать @yourscope/pkg в JSR?","options":["Только локальная папка с именем yourscope в проекте","Проверенная организация npm с тем же именем","Задача deno с именем publish в deno.json","Область JSR с именем yourscope, которой вы владеете (созданная/захваченная на JSR), под которой живёт пакет"],"correctIndex":3,"explanation":"Имена с областью принадлежат областям, которыми вы владеете в реестре, поэтому сначала область должна существовать и быть вашей.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":643,"type":"theoretical","question":"Можно ли опубликовать пакет JSR как приватный (видимый только вашей команде)?","options":["Нет, пакеты JSR публичны; режима приватной видимости на JSR нет","Да, с visibility: 'private' в конфигурации publish в deno.json","Да, области с платным планом автоматически становятся приватными","Приватные пакеты — вариант по умолчанию, а публикация делает их публичными"],"correctIndex":0,"explanation":"JSR — публичный реестр, поэтому всё опубликованное там считайте открытым.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":644,"type":"theoretical","question":"Какие связанные с публикацией метаданные помимо name/version/exports поддерживает deno.json для пакетов JSR?","options":["Приватный URL реестра в стиле npm publishConfig","Поля вроде лицензии (SPDX-идентификатор), описывающей открытые условия пакета для страницы реестра","Поле bin с отображением CLI-команд, обязательное для всех пакетов","Только tasks; других полей метаданных не существует"],"correctIndex":1,"explanation":"Помимо идентичности и точек входа, метаданные о лицензии сообщают потребителям об условиях переиспользования на странице пакета.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":645,"type":"theoretical","question":"Какую роль README пакета играет в `deno publish` / на странице JSR?","options":["Он загружается как исполняемый скрипт, который потребители запускают при импорте","Публикация не пройдёт, если в README нет списка задач","Корневой README.md становится текстом начальной страницы/документации пакета, показываемым для него на JSR","Он полностью заменяет документацию поля exports"],"correctIndex":2,"explanation":"JSR показывает README репозитория как заглавную страницу пакета, отдельно от документации по JSDoc отдельных символов.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":646,"type":"theoretical","question":"Какие виды спецификаторов зависимостей может использовать опубликованный пакет JSR для своих зависимостей?","options":["Любой URL https:, который JSR при публикации переписывает в реестровые пакеты","Только относительные пути файлов внутри репозитория","Только другие пакеты из той же области","Реестровые спецификаторы, такие как jsr: и npm:, которые публикация проверяет, а не свободные URL https:"],"correctIndex":3,"explanation":"Публикуемые пакеты должны зависеть через реестры (jsr:/npm:), чтобы потребители могли разрешить воспроизводимый граф.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":647,"type":"theoretical","question":"Можно ли снять с публикации опубликованную версию JSR и повторно использовать её номер версии для исправленного выпуска?","options":["Нет: опубликованные версии на JSR неизменяемы, поэтому исправлению нужен новый номер версии","Да, отзыв версии немедленно освобождает её номер для повторного использования","Повторное использование разрешено только в течение 24 часов после публикации","Повторное использование версии разрешено, если у пакета ещё нет загрузок"],"correctIndex":0,"explanation":"Неизменяемые версии защищают файлы блокировки потребителей, поэтому исправления выходят новыми выпусками.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":648,"type":"theoretical","question":"Почему документация пакета JSR подчёркивает комментарии JSDoc у экспортируемых символов?","options":["Потому что deno publish срезает JSDoc, если он не на экспортах","JSR строит документацию из этих комментариев, поэтому примеры и пояснения становятся опубликованной API-документацией","JSR выполняет JSDoc как тесты на своих серверах при установке","Используется только комментарий первого экспортируемого символа"],"correctIndex":1,"explanation":"Отображаемая документация берётся из JSDoc на экспортах, поэтому эти комментарии и становятся документацией пакета.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":649,"type":"theoretical","question":"Что такое проблема «slow types» у пакета JSR во время публикации?","options":["Пакеты с большими файлами, которые медленно скачиваются","Зависимости, которые медленно разрешаются на холодном кэше","Экспорты, чьи выведенные типы сложны/неудобны (их нельзя явно аннотировать) — публикация предупреждает/ошибается, потому что потребители получили бы плохие, медленно проверяемые типы","Пакеты без README, замедляющие обнаружение"],"correctIndex":2,"explanation":"Slow types — это экспорты, чьи выведенные типы потребителям трудно назвать или проверить, поэтому публикация на них опирается как на барьер.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":650,"type":"theoretical","question":"Может ли запись exports в deno.json использовать условные экспорты, такие как types/default?","options":["Нет, значения exports всегда должны быть одной простой строкой пути","Условные экспорты — только для npm-пакетов, никогда для JSR","Условия экспорта при публикации становятся именами задач deno","Да, экспорт может отображать условия (например, запись types для объявлений и default для рантайма), проверяемые при публикации"],"correctIndex":3,"explanation":"Объекты условных экспортов позволяют одному подпути указывать потребителям типов и рантайма на соответствующие файлы.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":651,"type":"theoretical","question":"Какую локальную конечную точку Deno печатает для DevTools после --inspect?","options":["Путь Unix-сокета под /tmp, который Chrome использовать не умеет","Только порт, зависящий от дистрибутива, хранящийся в deno.json","Никакой конечной точки; DevTools должен сканировать сеть в поисках процессов Deno","URL инспектора на 127.0.0.1 (порт 9229 по умолчанию) с websocket-путём, к которому подключаются DevTools"],"correctIndex":3,"explanation":"Chrome DevTools подключается через эту локальную websocket-точку, поэтому стартовый баннер её и печатает.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":652,"type":"theoretical","question":"Что флаг --inspect-wait меняет по сравнению с --inspect?","options":["Deno ждёт подключения отладчика перед выполнением пользовательского кода, а не запускается и подключается поздно","Он ждёт только когда точки останова выставлены в файле","Он отключает инспектор до прихода первого запроса","Это флаг покрытия, откладывающий отчёт до завершения тестов"],"correctIndex":0,"explanation":"inspect-wait удерживает выполнение на старте до подключения DevTools, чтобы не пропустить ранние точки останова.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":653,"type":"theoretical","question":"Можно ли в Chrome DevTools при отладке Deno пользоваться условными точками останова и логпоинтами?","options":["Нет, инспектор Deno поддерживает только безусловные точки останова","Да, условия точек останова и логпоинты DevTools работают с инспектором Deno, как и с любой целью V8","Только в VS Code, но никогда в Chrome DevTools","Условные точки останова требуют включённого --inspect-brk"],"correctIndex":1,"explanation":"После подключения сессия — обычная цель инспектора V8, поэтому применимы возможности точек останова DevTools.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":654,"type":"theoretical","question":"Что следует поменять, когда порт инспектора 9229 по умолчанию уже занят?","options":["Убить каждый процесс Node на машине, поскольку Deno требует 9229 исключительно","Навсегда задать порт в задачах deno.json для всех проектов","Для этого процесса Deno выбрать другой локальный порт через --inspect=127.0.0.1:<port>","Deno автоматически откатывается на порт 80 для инспекторов"],"correctIndex":2,"explanation":"Адрес инспектора — флаг на один запуск, поэтому свободный локальный порт разрешает конфликт.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":655,"type":"theoretical","question":"Что печатает console.trace() в Deno?","options":["Ставит выполнение на паузу до подключения отладчика","Пишет отчёт покрытия для текущей функции","Печатает только имя текущей функции, никогда кадры вызывающих","Стек вызовов места вызова в stdout — без выброса ошибки и без паузы выполнения"],"correctIndex":3,"explanation":"console.trace — лёгкий способ зафиксировать, где выполнялся код, пока поток логов в stdout уже идёт.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":656,"type":"theoretical","question":"Какую форму имеет websocket-конечная точка DevTools, печатаемая --inspect?","options":["ws://127.0.0.1:<port>/<session-id> на цель инспектора этого процесса","https://deno.com/inspect/<random>, хостимая Deno удалённо","Путь к файлу FIFO, из которого Chrome читает точки останова","Только цифровой порт без протокола и пути сессии"],"correctIndex":0,"explanation":"DevTools подключается по локальному URL ws://, чей id сессии обозначает цель именно этого процесса.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":657,"type":"theoretical","question":"Какая опция вывода покрытия адресована CI-службам, ждущим отчёты в стиле Cobertura?","options":["--inspect с целью cobertura","deno coverage --cobertura (создаёт Cobertura XML, который эти службы принимают)","deno bench --cobertura","Покрытие выдаёт только lcov; Cobertura всегда требует стороннего инструмента"],"correctIndex":1,"explanation":"--cobertura выдаёт XML-формат, ожидаемый CI-службами покрытия, наряду с текстовой и lcov-опциями.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":658,"type":"theoretical","question":"Как информация о расположении кэша из deno info помогает диагностировать устаревшее поведение зависимостей?","options":["Она автоматически удаляет устаревшие записи кэша, когда версии различаются","Она доказывает, что хэши lockfile совпадают с удалённым содержимым без доступа к сети","Она показывает действующий путь кэша DENO_DIR, так что можно проверить, какие кэшированные модули переиспользует запуск, или очистить нужный кэш","Она перечисляет только глобальные установки, а не расположения кэша модулей"],"correctIndex":2,"explanation":"Знание действующего каталога кэша отделяет «неверный путь/конфигурацию кэша» от «неверного спецификатора» при расследовании разрешения.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":659,"type":"theoretical","question":"Как ведёт себя точка останова инспектора в модуле с top-level await?","options":["Точки останова нельзя ставить в модулях с top-level await","Инспектор пропускает код верхнего уровня и ставит на паузу только внутри функций","Модули с top-level await отлаживают только через console.log","Выполнение останавливается на точке останова, в том числе пока вычисляется ожидаемый код верхнего уровня, и состояние можно посмотреть в сессии DevTools"],"correctIndex":3,"explanation":"Паузы инспектора действуют и во время вычисления кода модуля с top-level await, а не только внутри функций.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":660,"type":"theoretical","question":"В чём разница между --inspect и --inspect-brk?","options":["--inspect останавливает выполнение только когда открывают DevTools или срабатывает точка, а --inspect-brk — на старте до пользовательского кода","--inspect-brk подключается к воркерам, а --inspect — нет","--inspect требует --allow-all; --inspect-brk — нет","Это идентичные флаги, оставленные только ради совместимости"],"correctIndex":0,"explanation":"--inspect-brk дополнительно останавливается перед первой строкой пользовательского кода, помимо поздних точек останова в DevTools.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":661,"type":"theoretical","question":"Как общий для браузера и Deno код должен безопасно ссылаться на глобал Deno?","options":["Огораживать его проверкой (например, typeof Deno !== 'undefined'), потому что в браузерах глобала Deno нет","Предполагать, что Deno всегда существует, поскольку все рантаймы JS его определяют","Импортировать его из 'deno', как обычный модуль, — в браузерах тоже","Безусловно задавать globalThis.Deno = {} в общем коде"],"correctIndex":0,"explanation":"Изоморфный код должен проверять наличие Deno по возможностям, потому что этот глобал даёт только рантайм Deno.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":662,"type":"theoretical","question":"Какую современную возможность модулей Deno поддерживает на верхнем уровне?","options":["Операторы return на верхнем уровне, досрочно завершающие модуль","Top-level await в модулях — например, ожидание чтения или fetch до выполнения следующих операторов","Синхронный импорт удалённых модулей без всякого промиса","Поля классов только в устаревших (classic script) модулях"],"correctIndex":1,"explanation":"Модули Deno вычисляются с поддержкой top-level await, поэтому загрузка графа дожидается этих выражений по порядку.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":663,"type":"theoretical","question":"В чём практическая разница между выбросом непойманной ошибки и вызовом Deno.exit(1) на верхнем уровне CLI?","options":["Выброс завершается с 0, потому что ошибки ловит оболочка рантайма","Deno.exit(1) печатает тот же стек вызовов, что и непойманный выброс","Выброс печатает стек и завершается ненулевым кодом через рантайм, а exit(1) немедленно и молча завершает именно в этой точке","Ненулевой код завершения умеет выдавать только Deno.exit"],"correctIndex":2,"explanation":"Оба варианта проваливают процесс, но непойманный выброс несёт диагностику, а exit — резкую намеренную остановку.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":664,"type":"theoretical","question":"Какая ожидающая операция удерживает процесс Deno живым после завершения кода верхнего уровня?","options":["Само наличие объявленных переменных, созданных кодом верхнего уровня","Закомментированные ветки кода во входном файле","Само присутствие импортированных модулей в графе","Ожидающая работа — живой таймер, слушающий сервер или операция, зарегистрированная в цикле событий"],"correctIndex":3,"explanation":"Естественное завершение ждёт опустошения цикла событий; именно зарегистрированные ожидающие операции держат его непустым.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":665,"type":"theoretical","question":"Что включает голый флаг --unstable в Deno 2?","options":["Все нестабильные возможности разом вместо выбора отдельных флагов --unstable-<feature>","Только следующий нестабильный API, которого коснётся программа","Нестабильные возможности только для одного импорта, затем они истекают","Режим предупреждений, отключающий стабильные API до завершения старта"],"correctIndex":0,"explanation":"Голый --unstable — это общее согласие на всё, а флаги по возможностям включают отдельные закрытые API.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":666,"type":"theoretical","question":"Для чего полезна информация Deno.version / о сборке?","options":["Только для печати баннера на старте","Сообщать точные версии рантайма/TS/V8 — например, для диагностики, проверки возможностей и отчетов об ошибках","Хранить семантическую версию проекта","Перечислять установленные npm-пакеты"],"correctIndex":1,"explanation":"Сведения о версиях называют точную тройку рантайм/компилятор/движок для диагностики и обнаружения возможностей.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":667,"type":"theoretical","question":"Что возвращает Deno.Command.spawn() такого, чего не подчёркивает output()?","options":["Только код завершения, без способа взаимодействовать после этого","Промис, разрешающийся до реального старта процесса","Дескриптор запущенного дочернего процесса с pid и методами status/output — для потокового чтения или завершения ребёнка","Строку оболочки, которую вызывающий код должен выполнить вручную"],"correctIndex":2,"explanation":"spawn() даёт доступ к живому ребёнку (stdin/stdout/stderr, kill, status); output() — удобная форма «собери всё в буфер».","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":668,"type":"theoretical","question":"Что возвращает Deno.ppid() и под каким разрешением?","options":["Pid последнего порождённого дочернего процесса","Случайный идентификатор сессии, выбранный Deno","Доступен только с --allow-all во всех случаях","Id родительского процесса — как системную информацию под разрешением sys"],"correctIndex":3,"explanation":"ppid дополняет pid для диагностики дерева процессов и закрыт тем же разрешением sys, что и прочие запросы.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":669,"type":"theoretical","question":"В чём главное отличие настроек Deno.serve по умолчанию от ручного Deno.listen с циклами в стиле serveHttp?","options":["Deno.serve даёт сервер в стиле fetch-обработчика с разумными значениями по умолчанию; ручные циклы на listen сами владеют обработкой соединений и разбором HTTP","Ручные циклы всегда быстрее, без компромиссов","Deno.serve не умеет HTTP/2, а ручные циклы умеют","Deno.listen устарел и удалён в Deno 2"],"correctIndex":0,"explanation":"Deno.serve предоставляет готовый сервер на fetch-обработчике, а ручное прослушивание само отвечает за разбор HTTP и соединения.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":670,"type":"theoretical","question":"Что дают import.meta.dirname и import.meta.filename в современных модулях Deno?","options":["Рабочий каталог и имя входного скрипта всего процесса","Каталог и путь файла текущего модуля, выведенные из его URL, — удобная замена разбора import.meta.url","Только значения, доступные в файлах CommonJS, но не в ESM","Удалённые URL, переписанные в локальные пути кэша зависимостей"],"correctIndex":1,"explanation":"Эти удобные свойства избавляют от ручного разбора через new URL(...), когда модулю нужно собственное расположение как пути.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":671,"type":"theoretical","question":"Может ли `deno eval` принимать флаги разрешений, как `deno run`?","options":["Нет: eval всегда работает с --allow-all независимо от флагов","Да: флаги вроде --allow-net перед выражением действуют на разрешения вычисляемого кода","Флаги разрешений после выражения вместо этого меняют тип печатаемого результата","Eval игнорирует разрешения, потому что никогда не выполняет ввод-вывод"],"correctIndex":1,"explanation":"eval разделяет модель разрешений run, поэтому переданные флаги определяют, что фрагмент вправе делать.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":672,"type":"theoretical","question":"Где кроме deno check действуют флаги в стиле --check/--no-check?","options":["Только deno check их принимает; остальные подкоманды на --no-check ошибаются","Они влияют только на подробность вывода deno lint","Они также действуют на команды, строящие граф модулей, например deno run, deno test и deno cache","--no-check на run недопустим и всегда завершается с ошибкой"],"correctIndex":2,"explanation":"Подкоманды, строящие граф, разделяют переключатель проверки, позволяя каждой пропускать или требовать проверку типов перед запуском.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":673,"type":"theoretical","question":"Что режим замороженного lockfile (например, --frozen там, где поддерживается) гарантирует в запусках CI?","options":["Зависимости скачиваются быстрее, потому что версии игнорируются","Lockfile удаляется перед запуском, чтобы вынудить свежее разрешение","Все версии автоматически повышаются до последних мажорных","Разрешение должно успешно пройти ровно по существующему deno.lock; если lockfile пришлось бы менять, запуск проваливается вместо его обновления"],"correctIndex":3,"explanation":"Замороженный режим превращает дрейф lockfile в громкий провал CI вместо молча переписанного lockfile.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":674,"type":"theoretical","question":"Может ли `deno eval` вычислять выражение с top-level await?","options":["Да, выражения await можно вычислять напрямую, например дожидаться разрешённого промиса","Await — синтаксическая ошибка в eval, потому что это не модуль","Top-level await в eval требует сначала обернуть код в async-функцию","Результаты вычисленного await CLI никогда не печатает"],"correctIndex":0,"explanation":"eval вычисляет код в стиле модуля, поэтому top-level await доступен, а его значение печатается.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":675,"type":"theoretical","question":"Что выбирает `deno compile --target`?","options":["Только скорость CPU во время компиляции","Целевой платформенный триплет (ОС/arch), для которого собирается автономный бинарник, — включая кросс-компиляцию","Версию целевого JavaScript (ES2020 и т. п.), в которую компилировать","Имя папки скомпилированного вывода внутри dist"],"correctIndex":1,"explanation":"--target выбирает платформенный триплет исполняемого файла, отдельно от компилируемого скрипта.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":676,"type":"theoretical","question":"Для каких оболочек `deno completions` поддерживает генерацию скриптов?","options":["Только Windows PowerShell, без поддержки POSIX-оболочек","Принимается любое произвольно набранное имя оболочки и генерируется","Распространённые оболочки, такие как bash, zsh и fish, через аргумент оболочки у подкоманды","Дополнения работают только внутри терминалов VS Code"],"correctIndex":2,"explanation":"Подкоманда completions принимает имя оболочки и печатает скрипт дополнений именно для этой оболочки.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":677,"type":"theoretical","question":"Что делает `deno install --global -n <name> <script>`?","options":["Добавляет зависимость в imports в deno.json","Устанавливает сам Deno глобально через пакетный менеджер","Создаёт глобальную задачу в deno.json","Устанавливает скрипт как именуемый исполняемый файл, доступный в PATH и запускаемый по этому имени"],"correctIndex":3,"explanation":"install --global регистрирует скрипт как именуемый исполняемый файл, вызываемый из PATH по этому имени.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":678,"type":"theoretical","question":"На что ограничивает `deno info <file-or-url>` свой вывод?","options":["На граф модулей и детали именно этой точки входа, а не всего текущего проекта","Только на глобальную конфигурацию CLI, полностью игнорируя аргумент","Только на хэши lockfile для зависимостей этой точки входа","На ошибку о том, что info аргументы никогда не принимает"],"correctIndex":0,"explanation":"Передача точки входа сужает info до этого графа, что помогает разбирать разрешение одного модуля.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":679,"type":"theoretical","question":"Какая команда проверяет типы и граф модулей, не выполняя программу?","options":["deno cache --run","deno check, который проверяет по типам входные файлы и их графы и завершается с ненулевым кодом при ошибках","deno lint --types","deno info всегда полностью проверяет типы"],"correctIndex":1,"explanation":"deno check проверяет типы и разрешение графа, не выполняя код программы.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":680,"type":"theoretical","question":"Что делает `deno upgrade`?","options":["Обновляет каждую зависимость в deno.lock до последней","Мигрирует проекты deno.json в package.json","Обновляет установленный бинарник Deno на месте до запрошенной (или последней стабильной) версии","Переустанавливает node_modules из lockfile"],"correctIndex":2,"explanation":"deno upgrade заменяет установленный бинарник на месте выбранным более новым выпуском.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":681,"type":"theoretical","question":"Когда голый спецификатор есть и в карте импортов, и в зависимостях package.json, какое разрешение побеждает в Deno?","options":["package.json всегда побеждает, потому что совместимость с npm выше deno.json","Deno ошибается из-за неоднозначности, пока одну запись не уберут","Отображение из карты импортов получает приоритет для этого голого спецификатора при разрешении","Оба скачиваются и сливаются в один гибридный модуль"],"correctIndex":2,"explanation":"Карты импортов — переписывание спецификаторов в духе Deno, поэтому для того же голого имени они затеняют package.json.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":682,"type":"theoretical","question":"Что обычный `deno add npm:express@4` по умолчанию записывает в проект Deno?","options":["Папку node_modules/express, скопированную самим npm","Поле engines в package.json, закрепляющее Node 20","Только задачу deno, импортирующую express по требованию","Запись в карте импортов, отображающую голое имя на спецификатор npm: (или спецификатор в коде), а разрешение записано в lock"],"correctIndex":3,"explanation":"deno add записывает намерение спецификаторов в конфигурацию Deno (imports), а не в артефакты установки npm.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":683,"type":"theoretical","question":"Что происходит, когда imports в deno.json правят до нового мажора, который существующий закреп deno.lock не удовлетворяет?","options":["Следующее разрешение обновит lock до версии внутри нового диапазона вместо того, чтобы молча использовать старый закреп","Deno навсегда сохранит закреплённый старый мажор, потому что lock всегда побеждает","Запуск провалится, пока deno.lock не удалят вручную во всех случаях","deno.json автоматически переписывается обратно на старый мажор"],"correctIndex":0,"explanation":"Закрепления lock ограничивают разрешение объявленными диапазонами; смена диапазона законно переразрешает закреп.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":684,"type":"theoretical","question":"Какая практическая польза от коммита выходного каталога `deno vendor` в git?","options":["Вендоренный код минифицируется и быстрее выполняется в браузерах","Сборки/запуски в ограниченных или офлайн-средах могут использовать закоммиченные исходники зависимостей без загрузки и без заполненного кэша","Он заменяет deno.lock, который после этого можно безопасно удалить","Потребители пакета JSR скачивают зависимости из вашей папки vendor"],"correctIndex":1,"explanation":"Вендоринг делает исходники зависимостей частью репозитория, меняя размер репозитория на воспроизводимые офлайн-запуски.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":685,"type":"theoretical","question":"Что переживает удаление папки проекта: закешированные зависимости в общем кэше DENO_DIR?","options":["Нет, кэши хранятся внутри каждой папки проекта и удаляются вместе с ней","Выживают только записи lockfile, но не содержимое модулей","Да, кэш отдельного пользователя сохраняется независимо от любой одной папки проекта, пока его не вытеснили или не очистили","Кэш выживает только пока deno.lock существует в текущем каталоге"],"correctIndex":2,"explanation":"Кэш по умолчанию — хранилище отдельного пользователя, общее для проектов, поэтому удаление клона не чистит загрузки.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":686,"type":"theoretical","question":"Что происходит при `deno cache --reload` (или --reload для спецификатора)?","options":["Проект переинициализируется по шаблонам deno init","Все задачи перезапускаются один раз","node_modules удаляется и пересоздаётся пустым","Названные/все удалённые модули повторно загружаются в обход кэшированных копий (и при необходимости обновляют целостность lock)"],"correctIndex":3,"explanation":"Перезагрузка обходит кэшированные копии названных спецификаторов и повторно загружает их актуальное содержимое.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":687,"type":"theoretical","question":"Что обычно происходит с записями lockfile для зависимости, убранной из imports в deno.json?","options":["Они становятся осиротевшими и обрезаются при следующем обновлении lockfile разрешением","Они остаются навсегда и продолжают скачиваться при каждом запуске","Вследствие этого удаляется весь lockfile","Удаление из imports автоматически переписывает поле версии lock"],"correctIndex":0,"explanation":"Обслуживание lock обрезает записи, до которых не доходит ни один спецификатор, поддерживая deno.lock в согласии с объявленным графом.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":688,"type":"theoretical","question":"Что `deno remove <package>` делает с конфигурацией проекта Deno?","options":["Удаляет кэшированный пакет из DENO_DIR глобально","Убирает запись пакета из карты импортов/зависимостей (и освежает разрешение), оставляя импорты в коде падающими, пока их не исправят","Отменяет установку глобального бинарника deno install","Переписывает хэши deno.lock для оставшихся пакетов"],"correctIndex":1,"explanation":"remove удаляет конфигурационную запись пакета, поэтому его импорты затем падают, пока код не обновят.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":689,"type":"theoretical","question":"Что хранят записи целостности deno.lock для тарболов JSR и npm?","options":["Только хэш README пакета для проверок документации","Пароли или токены для аутентификации в реестрах","Контрольные суммы загруженного содержимого пакета, используемые для проверки, что загрузки совпадают с закреплённым","Метки времени компиляции каждого файла зависимости"],"correctIndex":2,"explanation":"Контрольные суммы содержимого позволяют Deno выявлять изменённые или подменённые полезные нагрузки реестров против закреплённой записи.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":690,"type":"theoretical","question":"Чем диапазоны semver в стиле @^1, @~1.2 и @1 различаются по тому, что разрешают?","options":["Все три означают одну и ту же точную версию без разрешённых обновлений","@~ разрешает новые мажоры, а @^ запрещает минорные обновления","Диапазоны влияют только на npm-пакеты, никогда на спецификаторы jsr:","@^1 разрешает совместимые минорные/патч-обновления внутри мажора 1, @~1.2 держится около линии 1.2, а @1 следует за последним 1.x, как закреп только по мажору"],"correctIndex":3,"explanation":"Диапазоны с кареткой, тильдой и только мажором выражают разные политики обновлений, которые Deno учитывает при разрешении спецификаторов.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":691,"type":"theoretical","question":"Требуется ли рабочей области Deno package.json в корне?","options":["Да, участники обнаруживаются только через workspaces в package.json","Только если сам участник использует npm-зависимости","Корневой package.json заменяет поле workspace в deno.json","Нет: рабочая область может быть чисто Deno, координируемой объявлением workspace в корневом deno.json"],"correctIndex":3,"explanation":"Рабочие области Deno объявляются в deno.json, поэтому смешанные и чисто Deno наборы участников разделяют один механизм.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":692,"type":"theoretical","question":"Как Deno решает, какие папки на самом деле включает glob workspace.members?","options":["Папки, совпадающие с шаблонами и являющиеся участниками рабочей области (несущие конфигурацию участника), а не произвольные совпавшие пути","Каждый путь файла, которого касается glob, включая свободные исходные файлы","Только папки, уже содержащие node_modules","Алфавитно первая папка на каждый шаблон glob"],"correctIndex":0,"explanation":"Сопоставление участников работает по папкам пакетов с их собственной конфигурацией — именно это и делает папку участником.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":693,"type":"theoretical","question":"Что происходит с прежним приватным deno.lock участника, когда он присоединяется к рабочей области с корневым lockfile?","options":["Оба lockfile консультируются и должны согласовываться запись к записи","Разрешение рабочей области использует единственный корневой lockfile; прежний приватный lock участника больше не является действующим","Участник сохраняет свой lock, а корневой для него игнорируется","Deno сливает оба lockfile в папку участника"],"correctIndex":1,"explanation":"Один общий корневой lock — инвариант рабочей области, вытесняющий прежние индивидуальные lock участников.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":694,"type":"theoretical","question":"Может ли участник рабочей области импортировать соседа относительным путём вместо имени пакета?","options":["Нет, относительные импорты между участниками в рабочих областях запрещены","Относительные импорты между участниками автоматически публикуют исходники соседа в пакет","Локально да, по пути, но публикация этого участника требует, чтобы ссылка на соседа была надлежащим спецификатором пакета","Импорты по пути игнорируют поле exports соседа и в рантайме, и при публикации"],"correctIndex":2,"explanation":"Относительные кросс-участковые импорты работают внутри репозитория, а опубликованные пакеты должны ссылаться на соседей через реестровое разрешение.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":695,"type":"theoretical","question":"Какую конфигурацию участник наследует от корня рабочей области, когда не определяет свою?","options":["Ничего не наследуется; участники должны дублировать каждую настройку","Только задачи корня, но никогда imports или опции инструментов","Наследование течёт вверх от участников к корню вместо этого","Общие корневые настройки — imports, lint/fmt/compiler options — действуют, если участник их не переопределяет"],"correctIndex":3,"explanation":"Наследование от корня к участнику даёт значения по умолчанию, которые конфигурация участника может переопределить для своего поддерева.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":696,"type":"theoretical","question":"Когда рабочая область Deno окупается по сравнению с одним пакетом?","options":["Когда несколько пакетов разделяют инструментарий, lockfile и согласованную публикацию/версии между соседними пакетами","Когда в проекте больше одного исходного файла","Только для проектов, деплоящихся на Deno Deploy","Только когда ни один пакет из набора никогда не публикуется"],"correctIndex":0,"explanation":"Выгода — в общем разрешении и конфигурации; одиночный пакет такой координационной ценности не получает.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":697,"type":"theoretical","question":"Должен ли корневой deno.json рабочей области сам быть публикуемым пакетом с name и exports?","options":["Да, каждый корень должен публиковаться как пакет, иначе рабочая область недопустима","Нет: корень может существовать чисто ради объявления участников и общей конфигурации, не будучи сам публикуемым пакетом","Только корням с одним участником нужны name/version","Корням нужны exports, но никогда name"],"correctIndex":1,"explanation":"Виртуальные корни координируют участников, не действуя как пакеты, в отличие от конфигураций участников, описывающих публикуемые единицы.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":698,"type":"theoretical","question":"Как Deno находит корень рабочей области, когда команда запускается внутри глубоко вложенного файла участника?","options":["Он проверяет только текущий рабочий каталог и падает в подпапках","Он ищет в DENO_DIR самую свежую рабочую область","Он поднимается вверх от расположения файла/команды к конфигурации, объявляющей участников","Обнаружение рабочей области требует, чтобы deno init зарегистрировал абсолютные пути"],"correctIndex":2,"explanation":"Обнаружение конфигурации вверх позволяет командам из папок участников всё равно разрешать общую рабочую область.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":699,"type":"theoretical","question":"Какова роль поля workspace со списком явных путей участников вместо glob?","options":["Явные списки — только документация; реальное сопоставление делают glob","Он отключает разделение lockfile для перечисленных участников","Пути в списке — цели публикации, а не участники","Он перечисляет ровно задуманных участников вместо сопоставления папок по шаблону, избегая случайного включения"],"correctIndex":3,"explanation":"Явные пути участников перечисляют ровно задуманные пакеты вместо сопоставления папок по шаблону.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":700,"type":"theoretical","question":"Что поле exports самого участника рабочей области контролирует, когда другие участники импортируют его по имени пакета?","options":["Какие точки входа/подпути открыты импортёрам (включая соседей) вместо произвольного доступа к файлам","Появляется ли участник в списках задач deno task","Только публикацию в npm, а локальные импорты обходят его","Номер версии участника"],"correctIndex":0,"explanation":"Поле exports участника объявляет, какие точки входа и подпути импортёры (включая соседей) вправе загружать.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":701,"type":"practical","question":"```ts\nawait Deno.readTextFile('./config.json');\nconsole.log('read');\n```\nЗапущен как `deno run --allow-write=./config.json main.ts` — что происходит?","options":["Печатается 'read', потому что право записи подразумевает чтение того же пути","Печатается 'read', потому что файл уже использовался как точка входа","Выбрасывается PermissionDenied: разрешение на запись не включает чтение, а чтение — отдельное разрешение","Предлагается повысить разрешение на запись до разрешения на чтение"],"correctIndex":2,"explanation":"Предоставлен был только путь записи; чтение — отдельное разрешение, поэтому чтение запрещено ещё до любого доступа к файлу.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":702,"type":"practical","question":"```ts\nconsole.log(Deno.args);\n```\nЗапущен как `deno run main.ts --allow-read` — что печатается?","options":["`[]`, потому что Deno потребляет его как флаг, где бы он ни встретился","Ошибка о том, что флаги должны предшествовать имени скрипта","`[ 'main.ts' ]`","`[ '--allow-read' ]` — после имени скрипта это обычный аргумент программы, а не флаг"],"correctIndex":3,"explanation":"Смысл решает позиция: после main.ts токен — просто Deno.args[0], а не поздно появившийся флаг разрешения.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":703,"type":"practical","question":"```ts\nconst cmd = new Deno.Command('curl', { args: ['-s', 'https://example.com'] });\nawait cmd.output();\n```\nЗапущен только с `--allow-run=echo` — каков исход?","options":["PermissionDenied при запуске curl, потому что разрешение называет echo, а не curl","curl выполняется, потому что любой подпроцесс разрешён, как только --allow-run присутствует в любой форме","curl выполняется, но его сетевой доступ после этого блокируется","Вместо этого запускается echo"],"correctIndex":0,"explanation":"Разрешение на запуск сверяется с фактическим именем исполняемого файла, а curl — не предоставленная команда echo.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":704,"type":"practical","question":"```ts\ntry {\n  const lib = Deno.dlopen('./native.so', {});\n  console.log('loaded');\n} catch (e) { console.log(e.name); }\n```\nЗапущен без --allow-ffi (native.so присутствует) — что печатается?","options":["'loaded', потому что dlopen нужно только --allow-read","PermissionDenied — динамическая загрузка нативного кода закрыта разрешением --allow-ffi","TypeError только о пустой таблице символов","'loaded' после того, как Deno спросит в терминале"],"correctIndex":1,"explanation":"dlopen загружает нативный код — именно это и контролирует --allow-ffi; отсутствующий флаг валит его по имени.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":705,"type":"practical","question":"```ts\nconst state = await Deno.permissions.query({ name: 'env' });\nconsole.log(state.state);\n```\nЗапущен интерактивно без флага env и без предварительного запроса — какое состояние сообщается?","options":["'granted', потому что чтение окружения всегда разрешено","'denied', потому что разрешения без флага навсегда запрещены","'prompt' — то есть не предоставлено и не запрещено, а в рантайме о нём спросили бы","'granted', если только не передан --deny-env"],"correctIndex":2,"explanation":"Когда ни предоставления, ни запрета не записано, query сообщает нерешительное состояние 'prompt', а не выдумывает решение.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":706,"type":"practical","question":"```ts\nconsole.log(Deno.hostname());\n```\nЗапущен с `--allow-sys=hostname` — что происходит?","options":["PermissionDenied, потому что --allow-sys должен быть голым, чтобы вообще работать","Печатается uid вместо имени хоста","Печатается пустая строка, потому что ограничение прячет значение","Печатается имя хоста машины, потому что доступ sys ограничен именно этим запросом"],"correctIndex":3,"explanation":"Разрешение sys можно сузить до запросов hostname, и этому вызову нужен ровно этот ограниченный вид.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":707,"type":"practical","question":"```ts\nconst res = await fetch('http://api.example.com/data');\nconsole.log(res.status);\n```\nЗапущен с `--allow-net=api.example.com:443` — что происходит?","options":["PermissionDenied: разрешение покрывает порт 443 (https по умолчанию), а этот запрос идёт на порт 80","Статус 200, потому что разрешение на хост покрывает каждый порт","Статус 200, потому что порты важны только для слушающих серверов","Автоматически выполняется редирект на порт 443"],"correctIndex":0,"explanation":"Ограничение «хост+порт» привязывает разрешение к порту 443, поэтому порт HTTP по умолчанию 80 находится вне его.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":708,"type":"practical","question":"```ts\nawait Deno.permissions.request({ name: 'read', path: './a.txt' });\nawait Deno.permissions.revoke({ name: 'read', path: './a.txt' });\nconsole.log((await Deno.permissions.query({ name: 'read', path: './a.txt' })).state);\n```\nВ терминале, где пользователь подтверждает запрос, — что печатается последним?","options":["'granted' — revoke влияет только на следующий процесс","'denied' — revoke() отзывает в рантайме ранее предоставленное разрешение","'prompt' — revoke забывает предоставление, чтобы можно было спросить снова","Выбрасывается ошибка, потому что предоставленные разрешения отзывать нельзя"],"correctIndex":1,"explanation":"revoke() убирает предоставленное разрешение на остаток жизни процесса, после чего запросы сообщают denied.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":709,"type":"practical","question":"```ts\nconst r = await fetch('https://sub.example.com/x');\nconsole.log(r.status);\n```\nЗапущен с `--allow-net=*.example.com` в здоровой сети — что происходит с поддоменом?","options":["PermissionDenied, потому что подстановки не поддерживаются в ограничении по хосту","PermissionDenied, потому что поддоменам нужно отдельное точное разрешение только на apex","Запрос разрешён (если сервер ответит), потому что шаблон хоста с подстановкой совпадает с sub.example.com","Сначала выполняется редирект на example.com"],"correctIndex":2,"explanation":"Шаблоны хостов с подстановкой совпадают с поддоменами, поэтому sub.example.com попадает внутрь *.example.com, когда сеть это позволяет.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":710,"type":"practical","question":"```ts\nawait Deno.writeTextFile('./only-write.txt', 'data');\ntry { console.log(await Deno.readTextFile('./only-write.txt')); } catch (e) { console.log(e.name); }\n```\nЗапущен только с `--allow-write=./only-write.txt` — что печатается?","options":["'data' — успешная запись подразумевает чтение того же пути","PermissionDenied от самой записи, до попадания любого содержимого","Пустая строка, потому что чтение молча фильтруется","PermissionDenied — запись прошла, но чтение файла обратно требует --allow-read"],"correctIndex":3,"explanation":"Завершённая запись не расширяется в право чтения того же пути; каждая возможность проверяется сама по себе.","docUrl":"https://docs.deno.com/runtime/reference/permissions/","topics":["permissions"]},
{"id":711,"type":"practical","question":"```ts\nimport { greet } from './greet';\n```\nНа диске есть только greet.ts, и переотображения в карте импортов нет. Что происходит?","options":["Загружается greet.ts автоматическим перебором известных расширений","Загружается greet.js, если присутствует, иначе greet.ts","Ищется пакет 'greet' в node_modules","Разрешение модуля падает, потому что './greet' в URL-разрешении Deno не называет файл greet.ts"],"correctIndex":3,"explanation":"'./greet' называет несуществующий URL, потому что настоящий файл — greet.ts, а моста между ними нет.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":712,"type":"practical","question":"```ts\nconst mod = await import('./lazy.ts');\nconsole.log('loaded', typeof mod);\n```\nmain.ts ничего больше не импортирует. Когда lazy.ts загружается и вычисляется?","options":["У выражения await, после того как предшествующий код выполнился, — динамический импорт откладывает загрузку до выполнения","При начальном построении графа модулей, до любого кода верхнего уровня","Только когда к `mod` впервые обратятся по свойству","Никогда, если lazy.ts не является также точкой входа"],"correctIndex":0,"explanation":"Динамический импорт загружается, когда выполняется само выражение, — именно поэтому ленивая загрузка ленива.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":713,"type":"practical","question":"```ts\nimport * as m from './m.ts';\nconsole.log('y' in m);\n```\nгде m.ts — `export const x = 1; const y = 2;`. Что печатается?","options":["true — все объявления верхнего уровня появляются в пространстве имён","false — y никогда не экспортировалась, поэтому её нет среди свойств пространства имён модуля","true, но её значение — undefined","При импорте выбрасывается SyntaxError"],"correctIndex":1,"explanation":"Пространства имён модулей показывают только экспортированные привязки, поэтому приватные объявления вроде y отсутствуют в m.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":714,"type":"practical","question":"```ts\nimport data from './cfg.json' with { type: 'json' };\nconsole.log(data.port);\n```\nгде cfg.json — `{\"port\": 9000}`, а запуск имеет --allow-read. Что печатается?","options":["'9000' строкой с кавычками","undefined, потому что JSON-импорты в рантайме не читаются","9000","Ошибка с требованием флага --allow-json"],"correctIndex":2,"explanation":"Атрибут типа JSON включает загрузку JSON-модулей, и data.port читает разобранное число 9000.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":715,"type":"practical","question":"```ts\nconsole.log(import.meta.resolve('./sibling.ts'));\n```\nвнутри /app/src/main.ts. Что за значение печатается?","options":["Текстовое содержимое sibling.ts","undefined до импорта модуля","Относительная строка './sibling.ts' без изменений","Абсолютный разрешённый спецификатор (файловый URL file: для /app/src/sibling.ts) — строка, а не содержимое модуля"],"correctIndex":3,"explanation":"import.meta.resolve возвращает строку абсолютного разрешённого спецификатора, не загружая и не вычисляя модуль.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":716,"type":"practical","question":"```ts\nimport './side-effect.ts';\nimport { value } from './side-effect.ts';\nconsole.log(value);\n```\nside-effect.ts на верхнем уровне печатает 'evaluated' и экспортирует value = 7. Сколько раз печатается 'evaluated'?","options":["Один раз — оба оператора разрешаются в один экземпляр модуля","Дважды, по разу на импортирующий оператор","Ноль, потому что голый импорт с побочным эффектом вырезается","По разу на каждый импортирующий файл в графе"],"correctIndex":0,"explanation":"Оба оператора разрешаются в один URL и потому в один экземпляр, поэтому его лог на верхнем уровне выполняется ровно один раз.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":717,"type":"practical","question":"```ts\nconst name = './' + 'dyn' + '.ts';\nconst m = await import(name);\nconsole.log(typeof m);\n```\nпри существующем dyn.ts. Что происходит?","options":["Выбрасывается ошибка, потому что динамическим импортам нужен строковый литерал","Вычисленный спецификатор разрешается в рантайме и загружает dyn.ts, как любой динамический импорт","Загружается './dyn.ts' только если он был статически импортирован где-то ещё","Выражение трактуется как голый спецификатор"],"correctIndex":1,"explanation":"Спецификатор вычисляется в рантайме, а затем разрешается как любой другой и загружает dyn.ts по этому await.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":718,"type":"practical","question":"```ts\nimport { inc, get } from './counter.ts';\ninc();\nimport { get as get2 } from './counter.ts';\nconsole.log(get() === get2());\n```\nЧто печатается?","options":["false — каждый оператор импорта получает свою копию состояния","Выбрасывается ошибка дублирующегося экспорта","true — оба импорта разделяют одно состояние модуля-счётчика","false — второй импорт полностью игнорируется"],"correctIndex":2,"explanation":"Повторные импорты одного URL разделяют один экземпляр модуля, поэтому get() и get2() читают одно замыкание счётчика.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":719,"type":"practical","question":"```ts\nconst url = new URL('../shared/util.ts', import.meta.url);\nconsole.log(url.protocol);\n```\nЧто печатается?","options":["'./' — относительный префикс сохраняется","'deno:' — локальные модули получают схему deno:","Пустая строка, потому что URL нужна http-база","'file:' — относительное разрешение от import.meta.url даёт абсолютный файловый URL"],"correctIndex":3,"explanation":"Разрешение URL от import.meta.url даёт протокол file:, поскольку URL локальных модулей — файловые.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":720,"type":"practical","question":"```ts\n// a.ts\nimport './b.ts';\nconsole.log('a');\n// b.ts\nimport './a.ts';\nconsole.log('b');\n```\nТочка входа сначала импортирует a.ts. Каков порядок в консоли?","options":["Сначала 'b', затем 'a' — b вычисляется после того, как его (уже загружающаяся) зависимость от a пропущена, затем a завершается","'a', затем 'b'","До обоих логов выбрасывается ошибка циклической зависимости","'a', 'b', 'a', 'b' по кругу"],"correctIndex":0,"explanation":"Вычисление в глубину сначала выполняет связанные зависимости; b завершается, пока a ещё загружается, затем a печатает лог.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["modules-and-imports"]},
{"id":721,"type":"practical","question":"```json\n{ \"imports\": { \"@std/assert\": \"jsr:@std/assert@1\", \"react\": \"npm:react@18\" } }\n```\nЧто настраивает этот фрагмент deno.json?","options":["Отображение спецификатор→цель, которое Deno использует для этих голых имён, пока ничего не устанавливая","Установленное дерево node_modules для assert и react","Две задачи с именами '@std/assert' и 'react'","Закрепления версий, немедленно записанные в deno.lock"],"correctIndex":0,"explanation":"Фрагмент лишь объявляет, как отображаются голые имена; пакеты загружаются, когда код их действительно импортирует.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":722,"type":"practical","question":"```json\n{ \"compilerOptions\": { \"strict\": true, \"strictt\": true } }\n```\nЧто происходит при `deno check`?","options":["Он молча игнорируется, а строгая проверка продолжается","Deno предупреждает/ошибается из-за неизвестного ключа 'strictt', а не молча включает опцию с опечаткой","Проверка типов отключается, потому что один ключ неизвестен","deno.json автоматически исправляется на диске"],"correctIndex":1,"explanation":"Неизвестные ключи compilerOptions показываются именно для того, чтобы опечатка не могла молча выключить задуманную строгость.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":723,"type":"practical","question":"```json\n{ \"unstable\": [\"kv\"] }\n```\nа код вызывает `await Deno.openKv()` под обычным `deno run main.ts`. Что происходит?","options":["Выбрасывается ошибка, потому что нестабильные возможности всегда требуют флага CLI","Выбрасывается ошибка типов, потому что kv нужен @types/kv","Работает: конфигурация включает нестабильную возможность kv для этого запуска","Работает, но Deno.openKv возвращает undefined"],"correctIndex":2,"explanation":"Запись kv в unstable в конфигурации даёт тот же эффект, что и её флаг CLI: возможность включена для запуска.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":724,"type":"practical","question":"```json\n{ \"lock\": false }\n```\nв корне рабочей области, затем участник запускает `deno cache`. Что происходит с deno.lock?","options":["Lockfile всё равно создаётся в папке участника","deno cache отказывается запускаться без lockfile","Корневой deno.json получает полностью закреплённые версии","В корне не пишется и не обновляется никакой lockfile; блокировка для рабочей области отключена"],"correctIndex":3,"explanation":"lock:false в корне отключает блокировку для рабочей области, поэтому операции кэша не пишут корневой lockfile.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":725,"type":"practical","question":"```json\n{ \"fmt\": { \"lineWidth\": 100, \"exclude\": [\"gen/**\"] }, \"lint\": { \"exclude\": [\"gen/**\"] } }\n```\n`deno fmt` и `deno lint` запускаются по gen/out.ts со стилевой ошибкой. Что происходит?","options":["Оба инструмента пропускают сгенерированный файл, потому что он исключён в собственной конфигурации каждого инструмента","fmt его пропускает, но lint всё равно сообщает, поскольку исключения действуют только на fmt","Оба переписывают/сообщают файл, потому что исключениям нужен флаг CLI","Оба падают с ошибкой конфигурации из-за перекрытия glob"],"correctIndex":0,"explanation":"Каждый инструмент смотрит свой список исключений, а gen/** исключён из обоих, поэтому ни один инструмент файл не трогает.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":726,"type":"practical","question":"```json\n{ \"nodeModulesDir\": \"auto\" }\n```\nЧто меняется, когда файл импортирует пакет npm: и Deno запускается?","options":["Deno целиком переключает кэш в node_modules и удаляет ~/.cache/deno","Deno материализует каталог node_modules для зависимостей, которым нужны настоящие файлы на диске (автоматическое создание)","package.json генерируется со списком всех зависимостей","Импорты npm: перестают работать"],"correctIndex":1,"explanation":"Автоматическая материализация создаёт записи node_modules для пакетов, которым нужны настоящие файлы на диске, по требованию.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":727,"type":"practical","question":"```bash\ndeno fmt ./src\n```\nгде ./src/a.ts находится под папкой, чей deno.json задаёт fmt lineWidth 100, а deno.json папки оболочки задаёт 80. Какая ширина действует на a.ts?","options":["80 — конфигурация текущего каталога оболочки всегда побеждает","Никакая; форматирование отказывается от файлов вне конфигурации cwd","100 — файлом управляет ближайшая конфигурация","Обе ширины применяются в два прохода"],"correctIndex":2,"explanation":"Побеждает конфигурация, ближайшая к файлу, потому что Deno разрешает конфигурацию по расположению файла, а не по каталогу оболочки.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":728,"type":"practical","question":"```json\n{ \"tasks\": { \"build\": \"deno check .\" } }\n```\n`deno task build` запущен из подпапки со своим deno.json без задач. Что происходит?","options":["Выполняется (отсутствующая) задача build подпапки и ошибается unknown-task","Выполняется 'deno check .' из встроенного значения по умолчанию","Предлагается создать задачи в конфигурации подпапки","Deno обнаружит конфигурацию/задачи родительского проекта (или сообщит, что в этом участнике их нет) — в зависимости от раскладки рабочей области; задачи из пустой конфигурации подпапки он не выдумывает"],"correctIndex":3,"explanation":"Обнаружение поднимается вверх от подпапки, поэтому находится конфигурация родительского проекта, а не пустая локальная.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":729,"type":"practical","question":"```json\n{ \"imports\": { \"#/\": \"./src/\" } }\n```\nа код делает `import { x } from '#/util.ts'`. Что загружается?","options":["./src/util.ts по префиксному отображению в карте импортов","Пакет с именем '#/' из реестра","Ошибка, потому что ключи imports не могут оканчиваться на '/'","Загружается ./util.ts относительно импортёра"],"correctIndex":0,"explanation":"Ключ с завершающим слешем — префиксное отображение, поэтому '#/' заменяется на './src/' и даёт ./src/util.ts.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":730,"type":"practical","question":"```bash\nrm deno.lock\ndeno run main.ts\n```\ngде main.ts импортирует jsr:@std/assert@1. Что происходит?","options":["Запуск падает, потому что lockfile обязателен","Deno повторно разрешает внутри @1, при необходимости скачивает и пишет свежий deno.lock, закрепляющий точные версии","Deno запускает незакреплённую последнюю версию и ничего не пишет","Для пересоздания lock вызывается npm install"],"correctIndex":1,"explanation":"Удаление lockfile вызывает свежее разрешение внутри диапазона @1 и заново записанный deno.lock, его закрепляющий.","docUrl":"https://docs.deno.com/runtime/reference/deno_json/","topics":["deno-json"]},
{"id":731,"type":"practical","question":"```ts\nimport { readFileSync } from 'node:fs';\nconsole.log(readFileSync('./a.txt', 'utf8'));\n```\nЗапущен с `deno run --allow-read main.ts`. Что происходит?","options":["PermissionDenied, потому что спецификаторы node: полностью обходят разрешения в обратную сторону","Печатается текст файла — node:fs это встроенный слой совместимости Deno, закрыт тем же разрешением на чтение","TypeError: модули node: в Deno только для типов","Попытка скачать пакет с именем 'fs' из npm"],"correctIndex":1,"explanation":"node:fs работает, потому что это слой Node в Deno, а --allow-read — ровно то разрешение, которое этот слой по-прежнему применяет.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":732,"type":"practical","question":"```ts\nconst path = (await import('node:path')).default;\nconsole.log(path.join('a', '..', 'b'));\n```\nВ POSIX печатается что?","options":["'a/../b' без нормализации","'a/b', потому что '..' трактуется как обычная папка","'b' — сегменты нормализуются и съедают a/.. (семантика node:path)","Выбрасывается ошибка, потому что node:path join отклоняет '..'"],"correctIndex":2,"explanation":"path.join нормализует сегменты, поэтому 'a', '..', 'b' схлопываются в 'b' по стандартной семантике путей Node.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":733,"type":"practical","question":"```ts\nimport express from 'npm:express@4';\nconsole.log(typeof express);\n```\nЧто печатается?","options":["'object' с ключом default для распаковки","'undefined', пока express не перечислен в package.json","Выбрасывается ошибка с требованием сначала npm install","'function' — CommonJS-экспорт Express выставлен как экспорт по умолчанию"],"correctIndex":3,"explanation":"Express — функциональный экспорт CommonJS, передаваемый в ESM как привязка по умолчанию.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":734,"type":"practical","question":"```json\n{ \"dependencies\": { \"chalk\": \"^5\" } }\n```\nв package.json, а код делает `import chalk from 'chalk'` под Deno (npm install не запускался). Что происходит?","options":["Deno разрешает голый 'chalk' через обработку package.json — сам устанавливает/кэширует его (с учётом настроек node_modules), отдельный npm install не нужен","Падает до тех пор, пока npm install не запустят вручную","Загружается глобально установленный chalk из ОС","package.json полностью игнорируется, а голый спецификатор всегда вызывает ошибку"],"correctIndex":0,"explanation":"Deno сам читает package.json и разрешает объявленную зависимость без отдельного шага npm install.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":735,"type":"practical","question":"```ts\nimport _ from 'npm:lodash';\nconsole.log(_.camelCase('hello world'));\n```\nпри отсутствии у lodash типов и аннотации @ts-types. Что делает `deno check`?","options":["Падает проверкой с 'module has no types' как жёсткой ошибкой всегда","Обычно трактует импорт как any/нетипизированный (с сопутствующими оговорками о строгости), а не выдумывает точные типы","Автоматически скачивает типы lodash из реестра","Отказывается проверять любой файл с импортами спецификаторов npm:"],"correctIndex":1,"explanation":"Нетипизированный код npm проверяется как неявно any-подобный, а не падает, потому что Deno не может выдумать для него точные типы.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":736,"type":"practical","question":"```ts\nimport { join } from 'node:path';\nconsole.log(join('/root', 'child'));\n```\nЧто печатается в POSIX?","options":["'root/child' с отброшенным ведущим слешем","'child', потому что абсолютные корни отбрасываются","'/root/child'","Выбрасывается ошибка на абсолютных сегментах"],"correctIndex":2,"explanation":"join сохраняет ведущий корневой сегмент, давая абсолютный POSIX-путь /root/child.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":737,"type":"practical","question":"```ts\nconst fs = await import('node:fs/promises');\nconst t = await fs.readFile('./x.txt', 'utf8');\nconsole.log(t);\n```\nЗапущен только под `--allow-net`. Что происходит?","options":["Читает нормально — node:fs/promises обходит разрешения Deno","Читает нормально, потому что промисные API освобождены","TypeError: у fs/promises в Deno нет readFile","PermissionDenied — разрешение на сеть не покрывает чтение файлов, какая бы схема модуля ни была"],"correctIndex":3,"explanation":"Промисный API файловой системы под собой всё равно читает файл, поэтому разрешение только на сеть ему отказывает.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":738,"type":"practical","question":"```ts\nimport pkg from 'npm:some-cjs-package';\nconsole.log(Object.keys(pkg).slice(0, 1));\n```\nДля типичного пакета CJS что держит импортированная привязка по умолчанию?","options":["Объект/функцию module.exports пакета — то, что вернул бы require()","Объект пространства имён, чьи ключи — имена файлов из тарбола","undefined, если не выставлены флаги __esModule-взаимодействия","Только строку версии пакета"],"correctIndex":0,"explanation":"Импорт пакета CJS привязывает его module.exports (объект или функцию) как экспорт по умолчанию.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":739,"type":"practical","question":"```ts\nconsole.log(typeof process !== 'undefined' ? typeof process.exit : 'no-process');\n```\nЧто печатается под Deno?","options":["'no-process' всегда; process в Deno никогда не определён","'function' — Deno предоставляет объект совместимости process из Node, включая exit","'undefined', напечатанное как буквальное слово, потому что process равен null","Вместо печати выбрасывается ReferenceError"],"correctIndex":1,"explanation":"Deno предоставляет объект совместимости process, включая exit, для кода в духе Node.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":740,"type":"practical","question":"```ts\nimport { createRequire } from 'node:module';\nconst req = createRequire(import.meta.url);\nconsole.log(typeof req);\n```\nЧто печатается?","options":["'object' — createRequire возвращает пространство имён модуля","Выбрасывается ошибка, потому что require запрещён в ESM Deno","'function' — createRequire даёт рабочий require, привязанный к этому модулю","'undefined', если файл не .cts"],"correctIndex":2,"explanation":"createRequire(import.meta.url) строит функцию require, привязанную к этому модулю, — отсюда typeof function.","docUrl":"https://docs.deno.com/runtime/fundamentals/node/","topics":["npm-and-node-compat"]},
{"id":741,"type":"practical","question":"```ts\nDeno.serve({ port: 8000 }, () => Response.json({ ok: true }));\n```\nКлиент делает GET на localhost:8000. Какой Content-Type он видит?","options":["text/plain, потому что все Response по умолчанию текстовые","application/octet-stream, пока роутер не задаст JSON","application/json, установленный Response.json","Заголовка типа содержимого нет вообще"],"correctIndex":2,"explanation":"Response.json сам устанавливает application/json, поэтому клиенту не нужны ни роутер, ни дополнительный код заголовков, чтобы его увидеть.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":742,"type":"practical","question":"```ts\nDeno.serve((req) => new Response(req.method === 'POST' ? 'posted' : 'nope', { status: req.method === 'POST' ? 201 : 405 }));\n```\nПриходит GET. Что возвращается?","options":["Статус 200 с телом 'nope'","Статус 201, потому что POST в коде — успешный путь","Автоматический 404 от Deno.serve, потому что маршрут не совпал","Статус 405 с телом 'nope' — обработчик ветвится по req.method"],"correctIndex":3,"explanation":"Тернарник выбирает ветку 405 для GET, а Deno.serve отправляет ровно то, что вернул обработчик.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":743,"type":"practical","question":"```ts\nDeno.serve(async (req) => {\n  const body = await req.json();\n  return new Response('got ' + body.n);\n});\n```\nПриходит POST с JSON `{\"n\": 7}` и --allow-net. Что получает клиент?","options":["'got 7' — req.json() разбирает тело запроса","'got undefined', потому что тела нужно читать через Deno.readTextFile","415, потому что Deno.serve не умеет читать тела JSON","Висит, потому что обработчик должен вернуть поток"],"correctIndex":0,"explanation":"req.json() потребляет и разбирает тело, давая обработчику n=7 для обратного эха.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":744,"type":"practical","question":"```ts\nconst server = Deno.serve({ port: 0 }, () => new Response('ok'));\nconsole.log(server.addr.port > 0);\n```\nЧто печатается?","options":["false — порт 0 так и остаётся 0 в server.addr","true — порт 0 просит ОС свободный порт, а server.addr сообщает фактически привязанный порт","Выбрасывается ошибка, потому что порт 0 недопустим для Deno.serve","'0' строкой из эха опций"],"correctIndex":1,"explanation":"Порт 0 делегирует выбор ОС, а server.addr затем показывает конкретный свободный порт, который был привязан.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":745,"type":"practical","question":"```ts\nDeno.serve(() => { throw new Error('boom'); });\n```\nПриходит запрос. Что получает клиент?","options":["Процесс завершается с 'boom'","Пустой ответ 200 без тела","500 Internal Server Error — фреймворк ловит выброс вместо краха процесса","Буквальный текст 'boom' со статусом 200"],"correctIndex":2,"explanation":"Выбросы обработчика фреймворк превращает в ответ 500, а не в крах процесса.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":746,"type":"practical","question":"```ts\nDeno.serve((req, info) => new Response(info.remoteAddr.hostname));\n```\nПриходит запрос с 127.0.0.1. Каково тело?","options":["'localhost:8000' — собственный адрес прослушивания сервера","Значение заголовка Host, присланное клиентом","'undefined', потому что информация о соединении доступна только серверу","'127.0.0.1' — remoteAddr обозначает клиентское соединение"],"correctIndex":3,"explanation":"remoteAddr во втором аргументе обработчика описывает клиентское соединение, здесь — петлевой 127.0.0.1.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":747,"type":"practical","question":"```ts\nconst r = new Response('x', { status: 204 });\nconsole.log('ok');\n```\nЧто печатается?","options":["Выбрасывается ошибка при создании Response — у 204 не должно быть тела","'ok' — Deno молча отбрасывает тело","'ok', но r.status молча становится 200","Выбрасывается только при фактической отправке ответа, а не при создании"],"correctIndex":0,"explanation":"Создание 204 с телом нарушает инвариант, поэтому конструктор Response сразу выбрасывает ошибку.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":748,"type":"practical","question":"```ts\nDeno.serve({ port: 9000, onListen({ port }) { console.log('port', port); } }, () => new Response('ok'));\n```\nНа старте (с --allow-net) что печатается?","options":["'port 0', потому что onListen срабатывает до привязки","'port 9000' через onListen после привязки","Ничего — onListen срабатывает только при ошибке","Полный URL запроса первого обращения"],"correctIndex":1,"explanation":"onListen срабатывает после успешной привязки, сообщая в лог настроенный порт 9000.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":749,"type":"practical","question":"```ts\nconst h = new Headers();\nh.append('set-cookie', 'a=1');\nh.append('set-cookie', 'b=2');\nconsole.log(h.getSetCookie().join(','));\n```\nЧто печатается?","options":["'b=2' — append заменяет предыдущую cookie","Выбрасывается ошибка, потому что set-cookie добавлять нельзя","'a=1,b=2' — обе cookie сохранены отдельными значениями Set-Cookie","'a=1; b=2', слитые в одну строку cookie"],"correctIndex":2,"explanation":"append() накапливает несколько значений Set-Cookie, а getSetCookie() возвращает оба.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":750,"type":"practical","question":"```ts\nDeno.serve(async (req) => {\n  const path = new URL(req.url).pathname;\n  return new Response(path === '/ping' ? 'pong' : 'other');\n});\n```\nПриходит GET на /ping. Каково тело?","options":["'other', потому что у Deno.serve нет понятия путей","404, потому что /ping никогда не регистрировался как маршрут","'ping' эхом из RequestURI автоматически","'pong' — обработчик маршрутизирует, сам разобрав URL запроса"],"correctIndex":3,"explanation":"Обработчик сам разбирает pathname и отвечает 'pong' только в совпадающей ветке /ping.","docUrl":"https://docs.deno.com/runtime/fundamentals/http_server/","topics":["http-server"]},
{"id":751,"type":"practical","question":"```ts\nconst res = await fetch('https://example.com/missing');\nconsole.log(res.ok, res.status);\n```\nВ здоровой сети, где example.com возвращает 404 на /missing, что печатается?","options":["Выбрасывается ошибка вместо печати","true 200, потому что fetch нормализует ошибки","true 404, потому что ok означает «запрос завершён»","false 404 — fetch разрешает промис; ok/status описывают HTTP-результат"],"correctIndex":3,"explanation":"404 — это разрешённый ответ: ok равен false, а status несёт настоящий HTTP-результат.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":752,"type":"practical","question":"```ts\nconst u = new URL('https://x.dev/search?q=deno');\nu.searchParams.set('page', '2');\nconsole.log(u.href);\n```\nЧто печатается?","options":["'https://x.dev/search?q=deno&page=2'","'https://x.dev/search?page=2' — set заменяет весь запрос","'https://x.dev/search?q=deno' без изменений до fetch","Выбрасывается ошибка, потому что searchParams только для чтения"],"correctIndex":0,"explanation":"set() меняет существующий запрос на месте, добавляя page=2 рядом с нетронутым параметром q.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":753,"type":"practical","question":"```ts\nconst body = new FormData();\nbody.append('name', 'deno');\nconst r = await fetch(url, { method: 'POST', body });\nconsole.log(r.headers.get('content-type'));\n```\nКакой тип содержимого использует запрос (как видит сервер)?","options":["application/json, потому что FormData сериализуется в JSON","multipart/form-data со сгенерированным параметром границы","application/x-www-form-urlencoded всегда","text/plain, потому что для FormData тип содержимого не задаётся"],"correctIndex":1,"explanation":"Тела FormData отправляются как multipart/form-data, а границу fetch придумывает за вас.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":754,"type":"practical","question":"```ts\nconst ac = new AbortController();\nac.abort();\ntry { await fetch('https://example.com', { signal: ac.signal }); } catch (e) { console.log(e.name); }\n```\nЧто печатается?","options":["'ok', потому что abort влияет только на последующие запросы","TypeError о типе сигнала","AbortError — уже отменённый сигнал сразу отклоняет промис","Ничего; fetch висит до тайм-аута"],"correctIndex":2,"explanation":"Уже отменённый сигнал заставляет fetch сразу отклоняться с AbortError, ещё до отправки.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":755,"type":"practical","question":"```ts\nconst r = await fetch('https://example.com/redirect', { redirect: 'manual' });\nconsole.log(r.status);\n```\nгде конечная точка отвечает 301. Что печатается?","options":["200 после следования к цели","Выбрасывается ошибка редиректа","302, потому что manual понижает 301 до 302","301 — ручной режим показывает сам ответ-редирект"],"correctIndex":3,"explanation":"Ручной режим показывает сам редирект, чей статус здесь — 301 конечной точки.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":756,"type":"practical","question":"```ts\nawait fetch('https://api.example.com/x', { method: 'POST', body: JSON.stringify({ a: 1 }) });\n```\nбез явного заголовка content-type. Какой тип содержимого получит сервер для строкового тела?","options":["text/plain;charset=UTF-8 (значение по умолчанию для строковых тел), а не application/json","application/json, выведенный из того, что полезная нагрузка похожа на JSON","Для строковых тел заголовок содержимого не отправляется","application/octet-stream для всех тел fetch"],"correctIndex":0,"explanation":"Строковые тела по умолчанию — text/plain;charset=UTF-8; fetch никогда не угадывает JSON по форме полезной нагрузки.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":757,"type":"practical","question":"```ts\nconst q = new URLSearchParams({ q: 'a b&c' });\nconsole.log(q.toString());\n```\nЧто печатается?","options":["'q=a b&c' дословно, без кодирования","'q=a+b%26c' — пробелы и амперсанды кодируются по форме","Выбрасывается ошибка, потому что & в значениях недопустим","'q=a%20b%26c' с %20 для пробелов в этом API"],"correctIndex":1,"explanation":"URLSearchParams кодирует значения по правилам формы, превращая пробел в +, а & — в %26 при сериализации.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":758,"type":"practical","question":"```ts\nconsole.log(new URL('https://EXAMPLE.com:443/Path').hostname);\n```\nЧто печатается?","options":["'EXAMPLE.com' с сохранением регистра","'example.com:443' с портом по умолчанию","'example.com' — имена хостов нормализуются к нижнему регистру","Выбрасывается ошибка, потому что хосты в верхнем регистре недопустимы"],"correctIndex":2,"explanation":"Разбор URL нормализует имена хостов к нижнему регистру независимо от регистра в литерале.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":759,"type":"practical","question":"```ts\nconst u = new URL('./sibling.ts', 'https://example.com/app/main.ts');\nconsole.log(u.href);\n```\nЧто печатается?","options":["'https://example.com/sibling.ts' с разрешением от корня","'./sibling.ts' без изменений, потому что протокол различается","Выбрасывается ошибка без серверной базы","'https://example.com/app/sibling.ts'"],"correctIndex":3,"explanation":"Относительное разрешение заменяет последний сегмент пути базы, давая /app/sibling.ts.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":760,"type":"practical","question":"```ts\nconst res = await fetch('https://missing.example.invalid');\nconsole.log('after');\n```\nс --allow-net, но без DNS-записи для хоста. Что происходит?","options":["await отклоняется (сбой сети/DNS), и 'after' на этом пути не печатается","Разрешается со статусом 404 и печатается 'after'","Разрешается с пустым телом и статусом 0","Повторяется вечно, пока не появится DNS"],"correctIndex":0,"explanation":"Сбой DNS — отклонение на сетевом уровне, поэтому выполнение не доходит до следующей строки лога.","docUrl":"https://docs.deno.com/runtime/fundamentals/web_dev/","topics":["fetch-and-networking"]},
{"id":761,"type":"practical","question":"```ts\nconst text = await Deno.readTextFile('./hello.txt');\nconsole.log(text);\n```\nhello.txt содержит `hi` (запуск с --allow-read). Что печатается?","options":["hi","'hi' с буквальными кавычками","Печатается длина файла в байтах вместо содержимого","Выбрасывается ошибка, потому что readTextFile добавляет перевод строки в конце"],"correctIndex":0,"explanation":"readTextFile возвращает декодированный текст файла дословно — здесь два символа hi.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":762,"type":"practical","question":"```ts\nawait Deno.writeTextFile('./out.txt', 'hello');\nconsole.log('wrote');\n```\nЗапущен только с --allow-read. Что происходит?","options":["Печатается 'wrote', затем файл тайно отбрасывается","PermissionDenied при записи, и 'wrote' никогда не печатается — записи нужно --allow-write","Спрашивается разрешение и создаётся out.txt с пустым содержимым","Пишет в stdout вместо диска"],"correctIndex":1,"explanation":"Запись отклоняется до попадания любых байтов, потому что этому процессу предоставлен только доступ на чтение.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":763,"type":"practical","question":"```ts\nawait Deno.remove('./tmp.txt');\nconsole.log('removed');\n```\nгде tmp.txt не существует, а опций force/recursive нет. Что происходит?","options":["Печатается 'removed', и заглушка молча удаляется","Создаётся, а затем удаляется tmp.txt, чтобы вызов прошёл","Выбрасывается NotFound — удаление отсутствующего пути без force является ошибкой","PermissionDenied, потому что remove — это запись, а по умолчанию предоставлено только чтение"],"correctIndex":2,"explanation":"Удаление отсутствующего пути без force по замыслу — ошибка NotFound, а не молчаливый успех.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":764,"type":"practical","question":"```ts\nawait Deno.mkdir('./a/b/c', { recursive: true });\nawait Deno.mkdir('./a/b/c', { recursive: true });\nconsole.log('made');\n```\nпод --allow-write. Что печатается?","options":["Выбрасывается AlreadyExists на втором вызове","Выбрасывается на первом вызове, потому что родителей нет","Между двумя вызовами удаляется ./a/b/c","'made' — рекурсивный mkdir терпимо относится к уже существующему каталогу на втором вызове"],"correctIndex":3,"explanation":"Рекурсивный mkdir идемпотентен для существующих каталогов, поэтому второй идентичный вызов тоже проходит.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":765,"type":"practical","question":"```ts\nawait Deno.symlink('./real.txt', './link.txt');\nconsole.log(await Deno.readLink('./link.txt'));\n```\nпри разрешённых обоих файлах. Что печатается?","options":["'./real.txt' — readLink возвращает хранимую цель","Содержимое 'real.txt', то есть текст целевого файла","Абсолютный канонический путь с префиксом проекта","Выбрасывается ошибка, потому что симлинки — объекты только для чтения"],"correctIndex":0,"explanation":"readLink повторяет хранимую строку цели симлинка './real.txt', а не содержимое файла или канонический путь.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":766,"type":"practical","question":"```ts\nconst fd = await Deno.open('./out.bin', { create: true, write: true });\nawait fd.write(new TextEncoder().encode('ABC'));\nconsole.log((await fd.stat()).size);\n```\nЧто печатается?","options":["0 — stat закэширован до записи","3 — stat открытого файла сообщает три записанных байта","1 — stat считает байты с ошибкой на один","Выбрасывается ошибка, потому что fd.stat нужен свежий open"],"correctIndex":1,"explanation":"fd.stat() отражает три байта, только что записанные через тот же открытый дескриптор.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":767,"type":"practical","question":"```ts\ntry { await Deno.readTextFile('./missing.txt'); } catch (e) { console.log(e.name); }\n```\nс --allow-read. Что печатается?","options":["PermissionDenied, потому что отсутствующие файлы трактуются как запрещённые","IsADirectory, потому что отсутствующие пути разрешаются к cwd","NotFound","TypeError от проверки аргументов readTextFile"],"correctIndex":2,"explanation":"Отсутствующий файл под разрешением на чтение завершается ошибкой NotFound, отличной от отказа разрешения.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":768,"type":"practical","question":"```ts\nconsole.log((await Deno.stat('./some-dir')).isDirectory);\n```\nдля существующего каталога. Что печатается?","options":["false — stat никогда не сообщает каталоги, только файлы","undefined — isDirectory это геттер, который нужно вызывать как метод","Выбрасывается ошибка, потому что stat работает только по файлам","true"],"correctIndex":3,"explanation":"stat сообщает isDirectory true для пути каталога, поскольку вид записи — часть метаданных.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":769,"type":"practical","question":"```ts\nconst dir = await Deno.makeTempFile({ suffix: '.log' });\nconsole.log(dir.endsWith('.log'));\n```\nЧто печатается?","options":["true — сгенерированный временный путь сохраняет запрошенный суффикс","false — suffix для временных файлов игнорируется","Выбрасывается ошибка, потому что у makeTempFile нет опции suffix","Путь — ровно '.log' в текущем каталоге"],"correctIndex":0,"explanation":"makeTempFile учитывает запрошенный суффикс, генерируя уникальную основу пути.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":770,"type":"practical","question":"```ts\nawait Deno.chmod('./script.sh', 0o755);\nconsole.log('chmod ok');\n```\nЗапущен только с --allow-read. Что происходит?","options":["Печатается 'chmod ok', и режим меняется, потому что чтение подразумевает контроль метаданных","PermissionDenied — chmod закрыт разрешением --allow-write, а не чтением","Проходит, но только в памяти; mode откатывается при завершении","TypeError, потому что 0o755 — невалидное числовое значение режима"],"correctIndex":1,"explanation":"Изменения режима — это записи, поэтому разрешение только на чтение отказывает chmod ошибкой PermissionDenied.","docUrl":"https://docs.deno.com/api/deno/~/Deno.readFile","topics":["filesystem-and-streams"]},
{"id":771,"type":"practical","question":"```ts\nsetTimeout(() => console.log('later'), 0);\nconsole.log('now');\n```\nКаков порядок печати?","options":["'later', затем 'now', потому что таймеры на 0 мс срабатывают сразу","'now', затем 'later' — колбэк таймера выполнится на следующем обороте","Только 'now' — таймеры с нулевой задержкой отбрасываются","Только 'later' — синхронный код откладывается за таймеры"],"correctIndex":1,"explanation":"Сначала выполняется синхронный код; колбэк таймера с нулевой задержкой откладывается на следующий оборот.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":772,"type":"practical","question":"```ts\nconsole.log(new TextEncoder().encode('A')[0]);\n```\nЧто печатается?","options":["'A' — encode возвращает исходную строку","0 — encode возвращает пустой массив для одиночных символов","65 — байт UTF-8 для 'A'","Выбрасывается ошибка, потому что числа индексировать нельзя"],"correctIndex":2,"explanation":"Кодирование 'A' даёт его единственный байт UTF-8 — 65 — по индексу ноль.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":773,"type":"practical","question":"```ts\nqueueMicrotask(() => console.log('micro'));\nPromise.resolve().then(() => console.log('promise'));\nconsole.log('sync');\nsetTimeout(() => console.log('timer'), 0);\n```\nКаков порядок печати?","options":["micro, promise, sync, timer","sync, timer, micro, promise","timer, sync, promise, micro","sync, micro, promise, timer"],"correctIndex":3,"explanation":"Сначала синхронный лог, затем микрозадачи в порядке регистрации и только потом колбэк таймера.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":774,"type":"practical","question":"```ts\nconst id = setInterval(() => console.log('tick'), 1000);\nclearInterval(id);\nconsole.log('done');\n```\nЧто печатается?","options":["Только 'done' — интервал снят до того, как мог сработать хоть один тик","'tick' один раз, затем 'done'","Висит вечно, потому что снятый интервал всё равно выполняется один раз","Выбрасывается ошибка, потому что clearInterval нужен колбэк, а не id"],"correctIndex":0,"explanation":"Снятие до любого срабатывания означает, что интервал никогда не выполнится и останется только финальный лог.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":775,"type":"practical","question":"```ts\nconst o = { when: new Date(0), missing: undefined };\nconst c = structuredClone(o);\nconsole.log(c.when instanceof Date, 'missing' in c);\n```\nЧто печатается?","options":["false false — откатывается к семантике JSON","true true — structuredClone сохраняет экземпляры Date и свойства с undefined","true false — Date выживают, а ключи с undefined отбрасываются, как в JSON","Выбрасывается ошибка, потому что Date нельзя клонировать"],"correctIndex":1,"explanation":"structuredClone сохраняет экземпляры Date и даже ключи со значением undefined, которые JSON отбросил бы.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":776,"type":"practical","question":"```ts\nconst t = new EventTarget();\nlet n = 0;\nt.addEventListener('ping', () => n++, { once: true });\nt.dispatchEvent(new Event('ping'));\nt.dispatchEvent(new Event('ping'));\nconsole.log(n);\n```\nЧто печатается?","options":["2 — once лишь дедуплицирует регистрацию","0 — dispatchEvent асинхронен, и оба произойдут позже","1 — слушатель с once сам снялся после первой отправки","Выбрасывается ошибка на второй отправке"],"correctIndex":2,"explanation":"После первой отправки слушатель с once исчезает, поэтому счётчик остаётся равным единице.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":777,"type":"practical","question":"```ts\nconsole.log(new CustomEvent('ready', { detail: { n: 7 } }).detail.n);\n```\nЧто печатается?","options":["undefined — detail задаётся только второй отправкой конструктора","'ready' — detail держит тип вместо этого","Выбрасывается ошибка, потому что CustomEvent нужна цель","7"],"correctIndex":3,"explanation":"Конструктор сохраняет detail на событии, и чтение .detail.n возвращает 7.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":778,"type":"practical","question":"```ts\nconst m = new Map();\nm.set('x', { nested: true });\nconst copy = structuredClone(m);\ncopy.get('x').nested = false;\nconsole.log(m.get('x').nested);\n```\nЧто печатается?","options":["true — клон глубокий, поэтому его изменение не трогает оригинал","false — structuredClone разделяет вложенные объекты, как неглубокая копия","undefined — значения Map вообще не клонируются","Выбрасывается ошибка, потому что Map нельзя structured-клонировать"],"correctIndex":0,"explanation":"Глубокое клонирование означает, что изменение склонированного вложенного объекта не может достичь значения исходного Map.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":779,"type":"practical","question":"```ts\nconst c = new AbortController();\nconsole.log(c.signal.aborted);\nc.abort();\nconsole.log(c.signal.aborted);\n```\nЧто печатается?","options":["true, затем true, потому что сигналы стартуют отменёнными","false, затем true","undefined, затем false","Выбрасывается ошибка на abort() без слушателей"],"correctIndex":1,"explanation":"signal.aborted переключается с false на true ровно в момент вызова abort().","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":780,"type":"practical","question":"```ts\nconst t0 = performance.now();\nawait new Promise((r) => setTimeout(r, 5));\nconsole.log(performance.now() - t0 >= 5);\n```\nЧто печатается (приблизительно, с допуском таймера)?","options":["false — performance.now меняется только при ручном продвижении","undefined — разности now() не числа","true — по монотонным часам прошло как минимум около 5 мс","Выбрасывается ошибка, потому что performance только для браузера"],"correctIndex":2,"explanation":"Пока дожидаемся таймера, по монотонным часам проходит пять с лишним миллисекунд.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["web-apis"]},
{"id":781,"type":"practical","question":"```ts\nDeno.test('adds', () => { assertEquals(1 + 1, 2); });\n```\nЧто сообщает раннер об этом тесте?","options":["Проваливается, потому что assertEquals нужен async-контекст","Игнорируется, потому что у имени нет суффикса _test","Проходит (assertEquals выполняется), а не молча пропускает файл","Проходит только если файл также экспортирует тест"],"correctIndex":2,"explanation":"1+1 равно 2, поэтому утверждение выполняется, и тест сообщает о прохождении.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":782,"type":"practical","question":"```ts\nassertEquals([1, 2], [2, 1]);\n```\nиз @std/assert. Что происходит внутри теста?","options":["Проходит, потому что массивы сравниваются только по длине ссылки","Сортирует оба массива перед сравнением по умолчанию","Печатает предупреждение, но тест всё равно проходит","Утверждение выбрасывает ошибку/проваливает тест: глубокое равенство не выполняется для массивов с разным порядком"],"correctIndex":3,"explanation":"Чувствительное к порядку глубокое равенство не выполняется для [1,2] против [2,1] и проваливает тест.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":783,"type":"practical","question":"```ts\nDeno.test({ name: 'slow', ignore: true }, () => { throw new Error('no'); });\n```\nЧто происходит с этим тестом?","options":["Пропускается/игнорируется и сообщается как ignored, а не failed","Выполняется и проваливает весь набор","Выполняется, но его ошибка понижается до предупреждения","Флаг ignore действует только с --filter"],"correctIndex":0,"explanation":"ignore:true регистрирует тест как пропущенный, поэтому его бросающее тело никогда не выполняется и не проваливается.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":784,"type":"practical","question":"```ts\n// sum.ts (no _test suffix)\nDeno.test('adds', () => {});\n```\nОбычный `deno test` (без явного аргумента-файла) что делает с sum.ts?","options":["Выполняет его, потому что любой файл с Deno.test обнаруживается","По умолчанию не обнаруживает и не выполняет его, потому что имя файла — не тестовый шаблон","Ошибается, говоря переименовать файл","Выполняет его, но сообщает ноль тестов как ошибку"],"correctIndex":1,"explanation":"Обычный deno test обнаруживает только принятые имена тестовых файлов, поэтому sum.ts не подхватывается.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":785,"type":"practical","question":"```ts\nDeno.test({ name: 'leaky', sanitizeOps: false }, async () => {\n  setInterval(() => {}, 1000);\n});\n```\nПри утёкшем интервале, но отключённом sanitizeOps что происходит?","options":["Всегда проваливается независимо от sanitizeOps, потому что таймеры — это ресурсы","Интервал автоматически снимается раннером перед отчётом","Тест может пройти, пока для него утечка операции терпится (ресурс/таймер при этом всё ещё могут поймать другие проверки или держать процесс занятым)","sanitizeOps: false превращает интервал в шаг теста"],"correctIndex":2,"explanation":"Отключение sanitizeOps для этого теста терпит его утёкший интервал вместо провала из-за него.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":786,"type":"practical","question":"```ts\nDeno.test('async ok', async () => {\n  await new Promise((r) => setTimeout(r, 1));\n  assertEquals(2, 2);\n});\n```\nЧто сообщает раннер?","options":["Проваливается, потому что async-тестам нужен done-колбэк","Проходит мгновенно до выполнения части с тайм-аутом, игнорируя поздние утверждения","Пропускается, потому что Deno.test только синхронный","Проходит после ожидания async-функции"],"correctIndex":3,"explanation":"Раннер дожидается async-функции, поэтому поздние утверждения включаются до сообщения о прохождении.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":787,"type":"practical","question":"```bash\ndeno test --filter adds\n```\nпри тестах с именами 'adds numbers' и 'subtracts'. Что выполняется?","options":["Только 'adds numbers' (совпадение подстроки/шаблона по имени)","Оба теста, потому что filter действует на файлы, а не имена","Ни один, потому что --filter нужен regex с якорями","Все тесты, а несовпавшие лишь скрываются в выводе"],"correctIndex":0,"explanation":"Сопоставление по имени выбирает только 'adds numbers', оставляя 'subtracts' невыполненным под этим фильтром.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":788,"type":"practical","question":"```ts\nDeno.bench('parse', () => { JSON.parse('{\"a\":1}'); });\n```\nпод `deno bench`. Что сообщается?","options":["Провал теста, потому что в бенчмарк-функциях нет утверждений","Замеры времени/пропускной способности бенчмарк-функции, а не вердикт pass/fail","Процент покрытия функции parse","Ничего, если не передан --allow-all"],"correctIndex":1,"explanation":"Deno.bench сообщает замеры времени для измеряемой функции, а вовсе не утверждения.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":789,"type":"practical","question":"```ts\nDeno.test('steps', async (t) => {\n  await t.step('inner', () => { assertEquals(1, 2); });\n});\n```\nЧто сообщает раннер?","options":["Родитель проходит, потому что провалы шагов изолированы как предупреждения","Выбрасывает ошибку при регистрации до любого запуска","Внутренний шаг проваливается (а значит, проваливается и родительский тест), причём шаг назван в отчёте","Ничего; шаги сообщают только под deno bench"],"correctIndex":2,"explanation":"Провалившееся утверждение внутри шага проваливает этот шаг и, следовательно, его родительский тест в отчёте.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":790,"type":"practical","question":"```bash\ndeno test --coverage ./cov\n```\nи больше ничего. Для чего ./cov используется дальше?","options":["Это готовый HTML-отчёт, готовый к открытию","Это файл теста, который выполнится при следующем запуске","Падает, потому что вывод покрытия должен быть файлом, а не каталогом","В нём лежат собранные данные покрытия, которые `deno coverage ./cov` превращает в отчёт (text/lcov/cobertura)"],"correctIndex":3,"explanation":"Сырые данные покрытия ложатся в ./cov и готовы к тому, чтобы deno coverage оформил их в отчёт.","docUrl":"https://docs.deno.com/runtime/test/","topics":["testing"]},
{"id":791,"type":"practical","question":"```bash\ndeno fmt --check file.ts\n```\nна неотформатированном файле. Каково поведение завершения?","options":["Нулевой код завершения, потому что --check молча его форматирует","Форматирует файл и завершается с нулём","Удаляет файл, потому что он неотформатирован","Ненулевой код завершения с сообщением, что файл пришлось бы переформатировать, без его изменения"],"correctIndex":3,"explanation":"--check сравнивает без записи и завершается ненулевым кодом, когда файл пришлось бы переформатировать.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":792,"type":"practical","question":"```ts\nfunction f() {\n  const unused = 1;\n  return 2;\n}\n```\n`deno lint` с рекомендованным правилом no-unused-vars. Что происходит?","options":["Сообщает диагностику неиспользуемой переменной (самостоятельно файл не переписывая)","Автоматически удаляет неиспользуемую переменную","Не сообщает ничего, потому что неиспользуемые переменные — это ошибка типов, а не lint","Выбрасывает ошибку до передачи --fix"],"correctIndex":0,"explanation":"Неиспользуемая локальная переменная — ровно то, что диагностирует рекомендованное правило unused-vars, без переписывания кода.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":793,"type":"practical","question":"```bash\ndeno lint file.ts\n```\nна файле с плохими отступами без флагов исправления. После этого файл на диске…","options":["Переформатирован в канонический стиль как побочный эффект","Без изменений — lint сообщает диагностики и сам не переформатирует","Удалён, потому что не прошёл lint","Частично исправлен только для правил пробелов"],"correctIndex":1,"explanation":"Обычный lint никогда не меняет файлы; переформатирование — работа deno fmt, а не побочный эффект lint.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":794,"type":"practical","question":"```json\n{ \"fmt\": { \"lineWidth\": 100 } }\n```\nзатем `deno fmt` прогоняет длинную строку. Что происходит?","options":["Настройка игнорируется, потому что ширина fmt зафиксирована на 80","deno fmt ошибается, потому что lineWidth должен задаваться для каждого файла","Строки переносятся по настроенной ширине 100 колонок, перебивая значение по умолчанию 80","Файл делится на несколько файлов при 100 колонках"],"correctIndex":2,"explanation":"Настроенная ширина lineWidth 100 управляет переносом вместо обычной ширины fmt по умолчанию.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":795,"type":"practical","question":"```bash\ndeno lint --fix bad.ts\n```\nгде совпадает исправимое правило. После этого bad.ts — что?","options":["Без изменений, исправления только перечислены в выводе","Также отформатирован и проверен по типам","Переименован в bad.ts.fixed","Изменён на месте с применением автоматического исправления правила"],"correctIndex":3,"explanation":"Исправимые диагностики --fix применяет на месте, меняя bad.ts на диске.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":796,"type":"practical","question":"```json\n{ \"lint\": { \"exclude\": [\"gen/**\"] } }\n```\nа `deno lint` запускается по gen/out.ts с ошибкой lint. Что происходит с этой ошибкой?","options":["Не сообщается — файл исключён из линтинга","Сообщается с повышенной серьёзностью, потому что файл сгенерирован","deno lint падает с ошибкой конфигурации о glob","Сообщается только первая ошибка файла"],"correctIndex":0,"explanation":"Исключённые сгенерированные файлы не дают вообще никаких диагностик lint, включая их возможные ошибки.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":797,"type":"practical","question":"```bash\ndeno fmt --check\n```\nна идеально отформатированном проекте. Каков код завершения?","options":["1, потому что --check всегда что-то сообщает","0, без файлов, сообщённых как неотформатированные","2, зарезервированный в Deno под успех форматирования","Переписывает каждый файл и завершается с 0"],"correctIndex":1,"explanation":"Чистое дерево проходит --check с кодом завершения 0 и без сообщённых файлов.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":798,"type":"practical","question":"Файл markdown содержит ограждённый блок ts, чей код — `const  x=1;` с нерегулярными пробелами. `deno fmt` по этому markdown-файлу что делает с этим ограждённым TS-блоком?","options":["Оставляет markdown без изменений и форматирует только файлы .ts","Убирает ограждение и выдаёт сырой TS","Форматирует блок кода TS (канонические пробелы) внутри ограждения markdown","Ошибается, потому что markdown не может содержать блоки кода"],"correctIndex":2,"explanation":"fmt форматирует распознанные блоки кода внутри markdown, нормализуя пробелы в TS-фрагменте.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":799,"type":"practical","question":"```ts\nconst x = 1;   \n```\nс завершающими пробелами, затем запускается `deno fmt`. Что происходит с завершающими пробелами?","options":["Завершающие пробелы сохраняются, потому что fmt трогает только отступы","Файл получает завершающий комментарий с объяснением удаления","Выбрасывается ошибка, потому что завершающие пробелы — синтаксическая ошибка","Они убираются форматированием; семантика не меняется"],"correctIndex":3,"explanation":"Форматирование срезает завершающие пробелы как часть канонической раскладки, не меняя семантики.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":800,"type":"practical","question":"```bash\ndeno fmt --line-width 40 file.ts\n```\nгде deno.json задаёт lineWidth 100. Какая ширина управляет этим запуском?","options":["40 — флаг CLI перебивает конфигурацию для этого вызова","100 — конфигурация всегда побеждает CLI","Обе настройки усредняются до 70","Ошибается, потому что две настройки конфликтуют"],"correctIndex":0,"explanation":"Явный флаг --line-width побеждает значение 100 из deno.json в этом единственном запуске.","docUrl":"https://docs.deno.com/runtime/lint_and_format/","topics":["lint-and-format"]},
{"id":801,"type":"practical","question":"```json\n{ \"tasks\": { \"test\": \"deno test --allow-read\" } }\n```\n`deno task test` что делает?","options":["Запускает shell-команду `deno test --allow-read` через запускатель задач","Проверяет проект по типам, не запуская тесты","Создаёт каркас тестового файла","Запускает тесты с --allow-all независимо от текста команды"],"correctIndex":0,"explanation":"Запускатель задач дословно выполняет настроенную shell-команду вместе с флагами.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":802,"type":"practical","question":"```json\n{ \"tasks\": { \"check\": \"deno lint && deno fmt --check\" } }\n```\nLint проваливается. Что происходит с частью fmt у `deno task check`?","options":["fmt --check всё равно запускается и смягчает провал","Из-за семантики && в оболочке fmt --check не запускается после провала lint (задача падает на lint)","Обе команды запускаются параллельно, и любой результат одинаково проваливает задачу","deno task повторяет lint, пока fmt не пройдёт"],"correctIndex":1,"explanation":"&& в оболочке коротит: падающий lint завершается ненулевым кодом, поэтому fmt --check никогда не запускается.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":803,"type":"practical","question":"```bash\ndeno task\n```\nв проекте с задачами dev/build/test. Что печатается?","options":["Запускает задачу dev по умолчанию","Последовательно запускает все три задачи","Список доступных имён задач (и их команд) вместо запуска одной","Ошибка с требованием аргумента-задачи"],"correctIndex":2,"explanation":"Без имени задачи включается режим списка: печатаются доступные задачи проекта для выбора.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":804,"type":"practical","question":"```json\n{ \"tasks\": { \"greet\": \"deno run greet.ts\" } }\n```\nзапущен как `deno task greet -- world`, greet.ts печатает Deno.args[0]. Что печатается?","options":["Буквально '--', а 'world' отбрасывается","Ничего, потому что аргументы задачи потребляет сам deno task","'greet' — имя задачи становится первым аргументом","'world' — лишние аргументы после -- дописываются к команде и доходят до программы"],"correctIndex":3,"explanation":"Аргументы после -- прокидываются в команду, поэтому greet.ts видит world как Deno.args[0].","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":805,"type":"practical","question":"```json\n{ \"tasks\": { \"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }, \"clean\": \"echo clean\" } }\n```\nПорядок вывода `deno task build` каков?","options":["'clean' от зависимости выполняется до собственного вывода команды сборки","Сначала вывод check, затем 'clean' как уборка","Обе команды соревнуются; порядок по замыслу недетерминирован","Выполняется только 'clean'; зависимости заменяют главную команду"],"correctIndex":0,"explanation":"Объявленные зависимости завершаются до главной команды, поэтому эхо clean идёт первым.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":806,"type":"practical","question":"```bash\ndeno task\n```\nв папке, чей ближайший deno.json не имеет поля tasks. Что происходит?","options":["Выдумывает задачу теста по умолчанию","Сообщает, что задачи не определены (для этой конфигурации), вместо запуска чего-либо","Автоматически запускает deno run на входном файле","Завершается с 0, выполнив каждый скрипт в package.json"],"correctIndex":1,"explanation":"Пустой набор задач сообщается как таковой, а не выдумывается запускаемое значение по умолчанию.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":807,"type":"practical","question":"```json\n{ \"tasks\": { \"dev\": \"deno run --watch --allow-net main.ts\" } }\n```\nЗапуск следит за файлами и перезапускает при изменениях, потому что…","options":["deno task по умолчанию следит для каждой задачи","Имя задачи 'dev' особо включает режим наблюдения","--watch — часть команды задачи и перезапускает программу при значимых изменениях файлов","Задачи в deno.json всегда работают под файловым наблюдателем"],"correctIndex":2,"explanation":"Наблюдение идёт от собственного флага --watch задачи, перезапускающего сервер при изменениях файлов.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":808,"type":"practical","question":"```json\n{ \"scripts\": { \"start\": \"deno run main.ts\" } }\n```\nтолько в package.json, затем `deno task start`. Что происходит?","options":["Ошибается unknown task, потому что deno.json обязателен","Вместо текста скрипта запускает npm start","Предлагает сначала мигрировать скрипт в deno.json","Скрипт из package.json всплывает как задача и запускает `deno run main.ts`"],"correctIndex":3,"explanation":"Deno task читает скрипты package.json как задачи, выполняя текст скрипта напрямую.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":809,"type":"practical","question":"```json\n{ \"tasks\": { \"two\": \"deno eval \\\"console.log(1)\\\" && deno eval \\\"console.log(2)\\\"\" } }\n```\n`deno task two` печатает в каком порядке?","options":["1, затем 2 — && запускает вторую команду только после успеха первой, последовательно","2, затем 1, потому что оболочка вычисляет справа налево","Оба сразу, перемежаясь недетерминированно раннером","Только 2, потому что поздние команды перебивают ранние"],"correctIndex":0,"explanation":"Последовательные shell-команды, соединённые &&, выполняются и печатаются в записанном порядке: 1 перед 2.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":810,"type":"practical","question":"```ts\nconsole.log(Deno.cwd());\n```\nвызванная через задачу, пока оболочка стоит в project/sub. Что видит программа задачи в качестве cwd?","options":["Всегда папку с deno.json","project/sub — каталог вызова, унаследованный командой задачи","Всегда домашний каталог пользователя","Корень рабочей области даже для задач участников"],"correctIndex":1,"explanation":"Порождённый процесс задачи наследует текущий каталог оболочки — здесь project/sub.","docUrl":"https://docs.deno.com/runtime/reference/cli/task/","topics":["tasks"]},
{"id":811,"type":"practical","question":"```ts\n// main\nworker.postMessage(41);\n// worker\nself.onmessage = (e) => self.postMessage(e.data + 1);\n```\nonmessage главного потока получает что?","options":["41 эхом без изменений","42 — воркер ответил увеличенным значением","undefined, потому что числа отправлять нельзя","Выбрасывается ошибка, потому что postMessage нужны объекты"],"correctIndex":1,"explanation":"Воркер прибавляет единицу к полученному склонированному числу и отправляет 42 обратно главному потоку.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":812,"type":"practical","question":"```ts\nconst w = new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' });\n```\nпод обычным `deno run main.ts` (без флагов). Что происходит при создании?","options":["Сразу выбрасывается ошибка, потому что воркерам всегда нужен --allow-all","Наследуется каждый флаг, включая --allow-all, автоматически во всех случаях","Воркер стартует с настройками по умолчанию/унаследованными ограничениями, а его попытка привилегированных операций зависит от опций разрешений; само создание — не предоставление --allow-all","Выполняет w.ts в главном потоке синхронно"],"correctIndex":2,"explanation":"Само создание обычно; привилегии внутри следуют за настроенной опцией разрешений воркера.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":813,"type":"practical","question":"```ts\n// worker\nself.onmessage = (e) => { e.data.n = 99; };\n```\nГлавный поток отправляет { n: 1 } через postMessage. После этого исходный объект главного потока — что?","options":["{ n: 99 } — объекты разделяются по ссылке между потоками","Заморожен/запечатан отправкой","Опустошён, потому что отправка передаёт владение","Всё ещё { n: 1 } — сообщение было структурированно склонировано, поэтому изменение воркером не может достичь копии главного потока"],"correctIndex":3,"explanation":"Сообщения клонируются через границу потока, поэтому изменение воркером не может тронуть объект главного потока.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":814,"type":"practical","question":"```ts\nw.terminate();\nconsole.log('after');\n```\nпока воркер занят вычислениями в плотном цикле. Что происходит?","options":["Воркер резко останавливается, и 'after' печатается в главном потоке; у воркера нет шанса прибраться","Воркер завершает цикл, отвечает, затем останавливается","Выбрасывается ошибка, потому что занятых воркеров завершать нельзя","Главный поток блокируется до следующего уступления воркера"],"correctIndex":0,"explanation":"terminate() немедленно останавливает занятого воркера, и следующая строка главного потока выполняется независимо от этого.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":815,"type":"practical","question":"```ts\n// worker after some awaited delay\nself.onmessage = () => {};\n```\nГлавный поток отправляет сообщение до выполнения этой регистрации. Что может произойти?","options":["Deno гарантированно вечно ставит его в очередь до появления обработчика","Сообщение может потеряться/быть отброшено, потому что слушателя ещё не зарегистрировали, — регистрируйте обработчики до сигнала о готовности","postMessage главного потока в этом случае синхронно выбрасывает ошибку","Воркер повторно проиграет все сообщения после регистрации"],"correctIndex":1,"explanation":"Поздняя регистрация onmessage соревнуется с входящими сообщениями, которые могут потеряться до появления слушателя.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":816,"type":"practical","question":"```ts\nconst ch = new BroadcastChannel('room');\nch.postMessage('hi');\n```\nв воркере, главный поток также слушает 'room'. Что получает главный поток?","options":["Ничего — каналы работают только между двумя воркерами","Собственное сообщение эхом от отправившего его воркера","'hi' — BroadcastChannel доставляет другим контекстам, подписанным на то же имя канала","Выбрасывается ошибка, потому что BroadcastChannel только для браузера"],"correctIndex":2,"explanation":"BroadcastChannel доставляет 'hi' главному потоку, потому что оба контекста подписаны на 'room'.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":817,"type":"practical","question":"```ts\nconst s = new SharedArrayBuffer(4);\nnew Int32Array(s)[0] = 7;\nconsole.log(new Int32Array(s)[0]);\n```\nв одном воркере. Что печатается?","options":["0 — представления SharedArrayBuffer это копии","Выбрасывается ошибка, потому что SAB в Deno всегда нужен особый флаг","undefined, потому что Int32Array не может быть представлением SAB","7 — разделяемый буфер держит значение, которое видят и другие потоки"],"correctIndex":3,"explanation":"SharedArrayBuffer по-настоящему разделяем, поэтому записанная 7 читается обратно через свежее представление.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":818,"type":"practical","question":"```ts\n// worker\nself.close();\nconsole.log('unreachable?');\n```\nЧто делает self.close()?","options":["Завершает сам скрипт воркера; код после него в этом воркере не выполняется обычным ходом","Закрывает дескриптор главного потока на этот воркер","Это no-op заглушка в воркерах Deno","Сначала принудительно закрывает все открытые файлы"],"correctIndex":0,"explanation":"self.close() завершает выполнение собственного скрипта воркера, поэтому следующие операторы не выполняются.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":819,"type":"practical","question":"```ts\nworker.onerror = (e) => console.log('main caught', e.message);\n```\nВоркер выбрасывает new Error('boom'). Что печатается в главном потоке?","options":["Ничего, потому что ошибки воркера видны только в его собственной консоли","'main caught boom' (сообщение из события ошибки) — onerror на объекте Worker и есть канал главного потока","Главный процесс падает до запуска обработчика","'boom' печатает сам Deno только в stderr"],"correctIndex":1,"explanation":"onerror объекта Worker в главном потоке получает сообщение 'boom' от непойманной ошибки.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":820,"type":"practical","question":"```ts\nconst buf = new Uint8Array([1, 2]);\nworker.postMessage({ buffer: buf }, [buf.buffer]);\nconsole.log(buf[0]);\n```\nПосле передачи что читает buf[0] главного потока?","options":["1 — передача копирует буфер и оставляет оригинал целым","Выбрасывается ошибка во время postMessage","undefined — нижележащий буфер был передан (нейтрализован) воркеру, отсоединив представление главного потока","0, потому что переданные буферы заполняются нулями на месте"],"correctIndex":2,"explanation":"Передача буфера отсоединяет его у отправителя, оставляя buf[0] в главном потоке равным undefined.","docUrl":"https://docs.deno.com/runtime/reference/web_platform_apis/","topics":["workers"]},
{"id":821,"type":"practical","question":"```ts\nconsole.log(Deno.env.get('PORT'));\n```\nпод `deno run --allow-env main.ts` при PORT=3000 в оболочке. Что печатается?","options":["3000 числом, распарсенное автоматически","undefined, потому что значениям окружения нужен --env-file","'3000' — строка из окружения","PermissionDenied, потому что --allow-env нужен список области"],"correctIndex":2,"explanation":"Значения окружения — строки, поэтому PORT читается обратно как '3000' под разрешением на окружение.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":822,"type":"practical","question":"```ts\nconsole.log(Deno.env.get('SECRET') ?? 'unset');\n```\nпод только `--allow-env=PORT`, SECRET не задана в оболочке. Что происходит?","options":["Печатается 'unset', потому что отсутствующие переменные обходят ограничение области","Печатается SECRET из оболочки в любом случае, потому что ограничение лишь рекомендательное","Печатается 'PORT' как запасное имя","PermissionDenied при чтении SECRET — область покрывает только PORT, поэтому значение по умолчанию ?? никогда не применяется"],"correctIndex":3,"explanation":"Ограничение только PORT означает, что чтение SECRET отклоняется раньше, чем сработает запасное значение ??.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":823,"type":"practical","question":"```ts\nconsole.log(Deno.env.has('MISSING'));\n```\nс --allow-env при незаданной MISSING. Что печатается?","options":["false","undefined, потому что has() повторяет маркер отсутствия у get()","Выбрасывается NotFound для отсутствующих имён","'' пустая строка"],"correctIndex":0,"explanation":"has() прямо отвечает о наличии, возвращая false для незаданного имени.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":824,"type":"practical","question":"```ts\nDeno.env.set('X', '1');\nconsole.log(Deno.env.get('X'));\n```\nпод --allow-env. Что печатается?","options":["undefined — set влияет только на дочерние процессы","'1' — set затем get внутри процесса","Выбрасывается ошибка, потому что окружение после старта только для чтения","'X' — set хранит имя, а не значение"],"correctIndex":1,"explanation":"set() записывает окружение процесса, поэтому немедленный get() возвращает '1'.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":825,"type":"practical","question":"```ts\nconsole.log(typeof (Deno.env.get('PORT') ?? '8000'));\n```\nпри незаданной PORT и --allow-env. Что печатается?","options":["'undefined', потому что ?? даёт undefined, когда get() завершается ошибкой","'number', потому что deno разбирает числовые значения по умолчанию","'string' — запасное значение по умолчанию тоже строка","Выбрасывается NotFound до запуска typeof"],"correctIndex":2,"explanation":"И отсутствующие значения, и запасное значение остаются строками/undefined, поэтому typeof даёт 'string'.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":826,"type":"practical","question":"```bash\nPORT=8080 deno run --allow-env main.ts\n```\nгде main.ts печатает Deno.env.get('PORT'). Что печатается?","options":["undefined — встроенным присваиваниям нужен файл .env","Печатается только в POSIX-оболочках; Deno игнорирует встроенное окружение","PermissionDenied, потому что встроенные переменные обходят --allow-env","'8080' — встроенное присваивание оболочки попадает в окружение процесса Deno"],"correctIndex":3,"explanation":"Встроенные присваивания оболочки предшествуют программе и оказываются в её окружении для чтения через Deno.env.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":827,"type":"practical","question":"```ts\nconsole.log(Deno.env.toObject().CI);\n```\nпод `--allow-env=CI` при CI=true в оболочке. Что печатается?","options":["'true' — toObject() отражает ограниченную переменную под этим разрешением (переменные вне области могут отсутствовать по разрешению)","undefined — toObject полностью игнорирует ограниченные разрешения","PermissionDenied в самом вызове toObject()","'CI' — возвращаются ключи вместо значений"],"correctIndex":0,"explanation":"toObject() отражает только переменные, открытые разрешением на окружение, включая CI под этой областью.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":828,"type":"practical","question":"```bash\ndeno run --env-file=.staging --allow-env main.ts\n```\nгде .staging задаёт MODE=staging, а main печатает Deno.env.get('MODE'). Что печатается?","options":["undefined — --env-file влияет только на deno task, а не на deno run","'staging' — значения из env-файла загружены в окружение процесса","Выбрасывается ошибка, потому что у .staging нет суффикса .env","'MODE', потому что файлы загружают только ключи"],"correctIndex":1,"explanation":"--env-file=.staging загружает записи этого файла, поэтому MODE читается как 'staging'.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":829,"type":"practical","question":"```ts\nDeno.env.set('MODE', 'prod');\nconsole.log(Deno.env.get('MODE'));\n```\nпод `--allow-env=MODE`, MODE=dev в оболочке. Что печатается?","options":["'dev' — унаследованные значения оболочки побеждают set()","Выбрасывается ошибка, потому что MODE ограничен только для чтения","'prod' — set переопределяет внутри процесса унаследованное значение оболочки","Оба значения, склеенные в 'devprod'"],"correctIndex":2,"explanation":"set() побеждает внутри процесса унаследованное значение оболочки dev.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":830,"type":"practical","question":"```bash\nDENO_DIR=/tmp/ci-cache deno cache main.ts\n```\nЧто это меняет?","options":["Автоматически меняет рабочий каталог на /tmp/ci-cache","Отключает кэширование, чтобы зависимости перекачивались при каждом запуске","Игнорируется, если deno.json не задаёт поле dir","Deno хранит/использует кэш модулей под /tmp/ci-cache для этого и последующих запусков с этим окружением"],"correctIndex":3,"explanation":"DENO_DIR перенаправляет место, где Deno держит кэш, — здесь /tmp/ci-cache для операций этого запуска.","docUrl":"https://docs.deno.com/runtime/reference/env_variables/","topics":["environment"]},
{"id":831,"type":"practical","question":"```ts\nconst x: string = 42;\nconsole.log(x);\n```\nпод обычным `deno run main.ts`. Что происходит?","options":["Печатается 42, потому что типы стираются без проверки","Печатается '42' строкой через приведение в рантайме","Печатается undefined, потому что x стирается вместе с типом","Проверка типов падает до выполнения (проверка по умолчанию при run); программа 42 не печатает"],"correctIndex":3,"explanation":"Проверка по умолчанию при run проваливает сборку до того, как неверно типизированное значение сможет выполниться или напечататься.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":832,"type":"practical","question":"```ts\nconst s: string = 42;\nconsole.log(s);\n```\nпод `deno run --no-check main.ts`. Что печатается?","options":["42 — проверка пропущена, и значение выполняется как есть","Ошибка типов, потому что --no-check влияет только на deno check","'42' строкой проверяльщиком","Выбрасывается ошибка, потому что --no-check запрещает console.log неверно типизированных переменных"],"correctIndex":0,"explanation":"Пропуск проверки позволяет значению JavaScript 42 выполниться и напечататься вопреки его аннотации.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":833,"type":"practical","question":"```ts\n// @ts-check\nlet v: string = 'a';\nv = 42;\n```\nв add.js, затем `deno check add.js`. Что происходит?","options":["Ничего: JS-файлы никогда не проверяются, даже с @ts-check","Сообщается ошибка типов при присваивании — @ts-check включает файл JS в проверку","Файл переписывается с удалением @ts-check","Падает только если также передан --allow-all"],"correctIndex":1,"explanation":"@ts-check включает JS-файл в проверку, поэтому недопустимое присваивание сообщается.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":834,"type":"practical","question":"```ts\n// @ts-expect-error\nconst x: string = 42;\nconsole.log('ran');\n```\nЧто делает `deno check` с этим файлом?","options":["Падает с 'unused @ts-expect-error directive' в любом случае","Падает, потому что @ts-expect-error запрещён в Deno","Проходит (без ошибки), потому что директива ожидает и подавляет именно эту ошибку","Подавляет все ошибки во всём файле"],"correctIndex":2,"explanation":"Ожидаемая ошибка существует, поэтому директива законно её подавляет, и проверка проходит.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":835,"type":"practical","question":"```ts\n// @ts-expect-error\nconst x: string = 'fine';\nconsole.log(x);\n```\nзатем `deno check`. Что происходит?","options":["Проходит молча, как и @ts-ignore","Ошибается только в рантайме, а не при проверке","Ничего не печатается, потому что строка удаляется","Ошибается: директива неиспользована, потому что подавлять нечего"],"correctIndex":3,"explanation":"Неиспользованная @ts-expect-error сама является ошибкой, потому что подавлять было нечего.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":836,"type":"practical","question":"```ts\nimport type { User } from './types.ts';\nconst u: User = { id: 1 };\nconsole.log(u.id);\n```\nЧто загружается в рантайме для types.ts?","options":["Ничего для импорта типа — он стирается; выполняется только код значений","types.ts выполняется ради побочных эффектов, как обычный импорт","types.ts должен существовать в рантайме, иначе программа не загрузится","Загружает types.ts по сети как объявления"],"correctIndex":0,"explanation":"import type стирается целиком, поэтому types.ts не даёт ни загрузки в рантайме, ни побочных эффектов.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":837,"type":"practical","question":"```ts\nclass C { #secret = 42; reveal() { return this.#secret; } }\nconsole.log(new C().reveal());\n```\nв файле .ts под deno run. Что печатается?","options":["Выбрасывается ошибка, потому что приватным полям нужны флаги --unstable","42 — #приватные поля это стандартный JS/TS и выполняются обычно","undefined, потому что #secret — синтаксис только для типов","Ошибка типов при проверке на каждом запуске"],"correctIndex":1,"explanation":"#приватные поля — обычные возможности JS/TS, которые нормально выполняются под deno run.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":838,"type":"practical","question":"```ts\nexport const cfg = { port: 8000 } as const;\ntype P = typeof cfg.port;\nconst p: P = 8000;\nconsole.log(p);\n```\nпод deno check. Как трактуется p?","options":["Отклоняется: P расширяется до number, и литерал 8000 ему не присваиваем","Отклоняется, потому что as const делает port readonly и нечитаемым","Принимается: P — литеральный тип 8000 благодаря утверждению const","Принимается только с --no-check"],"correctIndex":2,"explanation":"Утверждение const закрепляет литеральный тип 8000, которому это присваивание и удовлетворяет.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":839,"type":"practical","question":"```ts\nclass P { constructor(private x: number) {} get() { return this.x; } }\nconsole.log(new P(3).get());\n```\nпод deno run. Что печатается?","options":["Выбрасывается ошибка, потому что свойства-параметры нарушают стираемый синтаксис","undefined, потому что приватные параметры только для типов","Ошибка проверки с требованием явных полей всегда","3 — свойства-параметры транслируются/генерируются TS-конвейером Deno"],"correctIndex":3,"explanation":"Свойства-параметры транслируются в явные поля с присваиванием, поэтому get() возвращает 3.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":840,"type":"practical","question":"```bash\ndeno check main.ts\n```\nгде main.ts валиден, но импортирует './missing.ts'. Поведение завершения?","options":["Ненулевой код: check падает при разрешении отсутствующего модуля, не выполняя программу","Нулевой, потому что check импорты игнорирует","Выполняет main.ts, чтобы посмотреть, действительно ли импорт нужен","Нулевой с предупреждением, поскольку отсутствующие импорты — забота только рантайма"],"correctIndex":0,"explanation":"Отсутствующий импорт проваливает разрешение графа при проверке и завершает с ненулевым кодом без выполнения кода.","docUrl":"https://docs.deno.com/runtime/fundamentals/typescript/","topics":["typescript"]},
{"id":841,"type":"practical","question":"```ts\nimport { assertEquals } from 'jsr:@std/assert@1';\n```\nЧто настраивает '@1'?","options":["Диапазон мажорной версии: последнюю 1.x у @std/assert, удовлетворяющую этому мажору","Точный закреп на версию 1.0.0 без разрешённых патчей","Первый подпуть-экспорт пакета","Номер сборки, игнорируемый разрешателем"],"correctIndex":0,"explanation":"@1 выбирает последний совместимый выпуск внутри мажорной версии 1, а не один точный патч-выпуск.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":842,"type":"practical","question":"```bash\ndeno publish --dry-run\n```\nЧто он делает?","options":["Загружает тестовую версию, которая автоматически истекает через час","Выполняет проверки публикации (типы/lint/метаданные/сухая валидация), ничего не загружая","Удаляет версию пакета из локальной конфигурации","Печатает страницу пакета в реестре npm"],"correctIndex":1,"explanation":"--dry-run выполняет валидацию публикации локально, не загружая никакой версии.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":843,"type":"practical","question":"```json\n{ \"name\": \"@scope/pkg\", \"version\": \"0.1.0\" }\n```\nбез поля exports, затем `deno publish`. Что происходит?","options":["Публикуется с main.ts, угаданным как точка входа автоматически","Публикуется всё в папке как exports","Публикация проваливает валидацию, потому что публикуемый пакет должен объявить свои exports","Ошибается только когда потребители его импортируют, а не при публикации"],"correctIndex":2,"explanation":"Отсутствующие exports проваливают валидацию, потому что потребителям нечего было бы импортировать как объявленную точку входа.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":844,"type":"practical","question":"```ts\nimport { x } from './util';\n```\nвнутри пакета, готовящегося к JSR (на диске только util.ts). Исход публикации/проверки?","options":["Публикация автоматически переписывает его в './util.ts'","Потребители JSR разрешают его при установке из своего текущего каталога","Публикуется нормально, потому что JSR добавляет расширения на стороне сервера","Падает разрешением: относительным спецификаторам нужно явное расширение, а публикация JSR требует валидности графа"],"correctIndex":3,"explanation":"Голый относительный спецификатор без расширения не разрешается, а публикация требует валидного замкнутого графа.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":845,"type":"practical","question":"```bash\ndeno add jsr:@std/async\n```\nЧто обновляется в свежем проекте Deno?","options":["imports в deno.json (или выбранное место спецификатора) получает отображение jsr:@std/async, а разрешение/lock следуют за этим","Создаётся запись в зависимостях package.json","npm копирует node_modules/@std/async","Только история shell записывает команду"],"correctIndex":0,"explanation":"deno add записывает спецификатор jsr: в конфигурацию проекта для разрешателя.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":846,"type":"practical","question":"```ts\nimport { a } from 'jsr:@std/assert@0';\nimport { b } from 'jsr:@std/assert@1';\n```\nЧто загружается?","options":["Один общий экземпляр, потому что имя пакета побеждает версию","Две мажорные версии отдельными экземплярами модулей: диапазоны мажоров для 0.x и 1.x разрешаются независимо","Ошибка: две версии одного пакета запрещены","Загружается только первый импорт; второй дедуплицируется в него"],"correctIndex":1,"explanation":"Разные диапазоны мажоров разрешаются отдельными версиями и экземплярами модулей в одной программе.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":847,"type":"practical","question":"```bash\ndeno publish\n```\nна пакете, чьи exports имеют медленные/выведенные сложные типы. Что происходит?","options":["Публикуется быстрее, потому что выведенные типы загружаются раньше","Автоматически превращает типы в any","Публикация падает/предупреждает на ошибках slow types, требуя явных аннотаций типов на экспортах","JSR хранит пакет, но срезает его типы для потребителей"],"correctIndex":2,"explanation":"Экспорты с медленными типами проваливают проверки публикации, пока явные аннотации не сделают их типы быстрыми и называемыми.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":848,"type":"practical","question":"```ts\nconst data = await Deno.readTextFile('./data.txt');\n```\nна верхнем уровне опубликованного пакета, читая файл относительно репозитория. Как потребитель JSR при импорте — в чём проблема?","options":["JSR автоматически встраивает data.txt в кэш потребителя","Работает, потому что JSR переписывает относительные пути в URL пакетов","Top-level await в опубликованных пакетах полностью запрещены","Код верхнего уровня выполняется в контексте/текущем каталоге и разрешениях потребителя, поэтому относительные к репозиторию чтения ломаются или им отказывают для потребителей"],"correctIndex":3,"explanation":"Чтение относительно репозитория во время импорта выполняется в текущем каталоге/разрешениях потребителя, поэтому как библиотека оно ломается.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":849,"type":"practical","question":"```json\n{ \"name\": \"@scope/pkg\", \"version\": \"1.0.0\", \"exports\": { \".\": \"./mod.ts\" } }\n```\nПотребитель делает `import { x } from 'jsr:@scope/pkg'`. Что загружается?","options":["mod.ts через экспорт '.' пакета — объявленная публичная точка входа","Поле main из package.json в репозитории","Самый большой файл .ts в корне пакета","Любой файл, названный потребителем после спецификатора без слеша"],"correctIndex":0,"explanation":"Экспорт '.' называет mod.ts точкой входа пакета, которую и загружает голый импортированный с областью спецификатор.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":850,"type":"practical","question":"```bash\ndeno publish --dry-run\n```\nв пакете без поля exports. Каково поведение вывода?","options":["Успешно и печатает URL предпросмотра будущего пакета","Сообщает проблему отсутствующих/невалидных exports при валидации, ничего не загружая","Молча добавляет поле exports по умолчанию для сухого запуска","Всё равно загружает, потому что dry-run пропускает валидацию"],"correctIndex":1,"explanation":"Валидация сообщает проблему отсутствующих exports и в dry-run, ничего не загружая.","docUrl":"https://docs.deno.com/runtime/packages/","topics":["jsr-publishing"]},
{"id":851,"type":"practical","question":"```bash\ndeno run --inspect-brk --allow-read main.ts\n```\nЧто происходит на старте?","options":["Программа выполняется обычно, и DevTools могут подключиться позже","Выполнение останавливается до пользовательского кода, пока не подключится отладчик (конечная точка инспектора печатается для DevTools)","Падает, потому что --inspect-brk нельзя комбинировать с --allow-read","Печатает покрытие и завершается, не запуская main.ts"],"correctIndex":1,"explanation":"--inspect-brk останавливается на старте до подключения отладчика — до выполнения main.ts.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":852,"type":"practical","question":"```bash\ndeno test --coverage\n```\nзатем `deno coverage`. Для чего вторая команда?","options":["Снова запустить тесты с порогами покрытия","Удалить файлы сырых данных покрытия","Оформить покрытие, собранное тестовым запуском, в человеко-/CI-отчёт","Автоматически загрузить покрытие в хостируемую службу"],"correctIndex":2,"explanation":"deno coverage оформляет собранные сырые данные в отчёт после тестового запуска.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":853,"type":"practical","question":"```ts\n// failing assertion inside util.ts:12, called from main.ts:3\n```\nСтек вызовов указывает на строку 12 в util.ts. Что это говорит?","options":["Ошибка обязательно в main.ts, потому что трассы всегда винят вызывающих","Строка 12 в util.ts — это транслированный JS без связи с исходником на диске","Трассы в Deno никогда не включают кадры вызывающих","Бросающий код живёт в util.ts; main.ts:3 — кадр вызывающего, оба появляются в полной трассе"],"correctIndex":3,"explanation":"Верхний кадр локализует выброс в util.ts, а main.ts:3 сохраняется как его вызывающий.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":854,"type":"practical","question":"```bash\ndeno cache --reload=false main.ts\n```\nпосле очистки кэша в офлайне с удалённым импортом. Какая диагностика поможет первой?","options":["deno info (граф модулей/состояние кэша), чтобы подтвердить, чего не хватает, а затем восстановить сеть/кэш до ожидания загрузки","deno publish для повторной загрузки зависимости","deno fmt для починки спецификатора импорта","Повторный запуск с --allow-all в обход сетевых ограничений"],"correctIndex":0,"explanation":"deno info показывает, что нужно графу и где стоит кэш, прежде чем винить спецификаторы.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":855,"type":"practical","question":"```bash\ndeno coverage --lcov ./cov.lcov\n```\nпосле `deno test --coverage`. Файл .lcov для чего?","options":["Самому Deno повторно запускать тесты из данных покрытия","CI/инструментов, потребляющих отчёты покрытия в формате lcov (поля загрузки, значки, гейты)","Проверяльщика типов, чтобы пропускать покрытые файлы при следующем запуске","Браузеров, чтобы открывать напрямую как HTML-страницу покрытия"],"correctIndex":1,"explanation":"Отчёт lcov — машинно потребляемое покрытие для загрузок в CI, гейтов и панельных индикаторов.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":856,"type":"practical","question":"```bash\ndeno run --inspect=127.0.0.1:9229 main.ts\n```\nЧто выбирает флаг?","options":["Только порт отладчика для воркеров, а не главного потока","Порт вывода покрытия вместо инспектора","Адрес/порт прослушивания инспектора, к которому подключаются DevTools (здесь петлевой 9229)","Отключает инспектор и печатает фальшивую конечную точку"],"correctIndex":2,"explanation":"Форма флага закрепляет слушателя инспектора за петлевым портом 9229 для подключения DevTools.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":857,"type":"practical","question":"```ts\nDeno.test('x', () => { /* breakpoint set inside callback */ });\n```\nпод отладочной сессией Deno в VS Code. Когда останавливается точка останова?","options":["Только после завершения всех тестов, как посмертная диагностика","Никогда, потому что тесты отлаживать нельзя","Только если файл теста — также точка входа","Когда этот колбэк теста выполняется во время тестового запуска, ставя сессию на паузу там"],"correctIndex":3,"explanation":"Точки останова отладчика внутри колбэков тестов срабатывают, когда Deno.test выполняет этот колбэк во время запуска.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":858,"type":"practical","question":"```bash\ntwo workers spawn while debugging with --inspect\n```\nВ chrome://inspect вы ожидаете…","options":["Отдельные цели/сессии для воркеров рядом с главной целью, чтобы каждого можно было проверять","Только одну цель суммарно, общую для всех потоков без разделения","Никаких целей воркеров, если не использован --inspect-brk","Цели воркеров только после их postMessage"],"correctIndex":0,"explanation":"Каждый воркер получает собственную цель инспектора в chrome://inspect рядом с главной целью.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":859,"type":"practical","question":"```bash\ndeno test --coverage=./cov --clean\n```\nЧто делает --clean для запуска покрытия?","options":["Удаляет тестовые файлы после их выполнения","Очищает прежние данные покрытия в месте вывода перед сбором свежих результатов","Убирает кэш модулей, чтобы вынудить повторные загрузки","Пропускает тесты, пройденные в предыдущем запуске"],"correctIndex":1,"explanation":"--clean стирает устаревший вывод покрытия, чтобы данные нового запуска стартовали с чистого листа.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":860,"type":"practical","question":"```ts\nconsole.log('handler hit');\nreturn new Response('ok');\n```\nвнутри обработчика Deno.serve, который на запросе ничего не печатает. Вероятная причина?","options":["console.log отключён внутри обработчиков в Deno","Запросы обходят обработчики, когда им это удаётся","Этот путь кода обработчика не тот, что обслуживает запрос (неверная/отсутствующая ветка маршрута), или вывод буферизуется в другом месте, — оператор лога просто не выполняется для этого запроса","Логгированию нужен --allow-hrtime в Deno.serve"],"correctIndex":2,"explanation":"Ничего не напечатано — значит, эта строка лога для запроса никогда не выполнялась, что указывает на маршрутизацию обработчика.","docUrl":"https://docs.deno.com/runtime/fundamentals/debugging/","topics":["debugging-and-coverage"]},
{"id":861,"type":"practical","question":"```ts\nconsole.log(Deno.args);\n```\nпод `deno run main.ts a b`. Что печатается?","options":["`[ 'main.ts', 'a', 'b' ]` включая имя скрипта","`[]`, потому что аргументам сначала нужна библиотека разбора","`[ 'a', 'b' ]` — позиционные аргументы после скрипта попадают в Deno.args","Выбрасывается ошибка, потому что Deno.args требует --allow-env"],"correctIndex":2,"explanation":"Аргументы после имени скрипта заполняют Deno.args по порядку, без самого имени скрипта.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":862,"type":"practical","question":"```ts\nconsole.log('hi');\nDeno.exit(3);\nconsole.log('bye');\n```\nВывод и код завершения каковы?","options":["Печатаются 'hi' и 'bye', затем выход с 3 при естественном завершении","Ничего не печатается и выход с 0, потому что exit смывает stdout","Выбрасывается исключение вместо завершения","Печатается 'hi', выход с кодом 3, а 'bye' никогда не печатается"],"correctIndex":3,"explanation":"exit(3) немедленно завершает с кодом 3, поэтому следующая строка лога никогда не выполняется.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":863,"type":"practical","question":"```ts\nconst out = await new Deno.Command('echo', { args: ['hi'] }).output();\nconsole.log(new TextDecoder().decode(out.stdout).trim());\n```\nпод --allow-run. Что печатается?","options":["hi","echo hi включая слово echo как вывод программы","undefined, потому что output() возвращает только код завершения","Выбрасывается ошибка, потому что stdout — это поток, а не байты"],"correctIndex":0,"explanation":"output() перехватывает байты stdout у echo, которые декодируются и обрезаются ровно до 'hi'.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":864,"type":"practical","question":"```ts\nconsole.log(import.meta.main);\n```\nво входном файле и то же выражение в импортируемом им помощнике. Что печатается?","options":["false в обоих, потому что main действует только на воркеры","true во входном, false в помощнике","true в обоих, потому что весь граф разделяет статус точки входа","undefined в обоих, если не присвоить вручную"],"correctIndex":1,"explanation":"Только модуль точки входа видит import.meta.main равным true; импортированные помощники видят false.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":865,"type":"practical","question":"```ts\nsetInterval(() => console.log('tick'), 60000);\nconsole.log('setup done');\n```\nЧто происходит после завершения кода верхнего уровня?","options":["Процесс завершается сразу после 'setup done'","Завершается с ошибкой о неснятом интервале","Печатается 'setup done', но процесс остаётся живым (живой интервал держит цикл запущенным, печатая 'tick' каждую минуту)","Интервал автоматически снимается в конце кода верхнего уровня"],"correctIndex":2,"explanation":"Живой интервал — это ожидающая работа, которая неопределённо долго держит цикл (и процесс) запущенным.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":866,"type":"practical","question":"```ts\nconsole.log(Deno.version.deno.split('.')[0]);\n```\nна Deno 2.x. Что печатается?","options":["2 числом без кавычек","'deno' — первый сегмент имени по точкам","Выбрасывается ошибка, потому что version.deno — объект","'2' — сегмент мажорной версии строкой"],"correctIndex":3,"explanation":"Разделение строки версии по первой точке даёт мажорную версию '2'.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":867,"type":"practical","question":"```ts\nconst cmd = new Deno.Command('echo', { args: ['hi'] });\nconst out = await cmd.output();\nconsole.log(out.code, out.success);\n```\nЧто печатается?","options":["`0 true` — нулевой код завершения и success true для чистого echo","`undefined undefined`, потому что output() прячет статус","`1 false`, потому что echo в Deno не находится","Выбрасывается ошибка, потому что Command нужен node:child_process вместо этого"],"correctIndex":0,"explanation":"Успешный echo сообщает код 0 и success true через объект вывода Command.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":868,"type":"practical","question":"```ts\nDeno.serve(() => new Response('ok'));\nconsole.log('serving');\n```\nс --allow-net. Когда этот процесс завершается?","options":["Завершается сразу после печати 'serving', потому что код верхнего уровня закончился","Продолжает работать как сервер, пока его не убьют/остановят; слушающий сервер — ожидающая работа, удерживающая цикл живым","Завершается, когда завершится первый запрос","Завершается после одного оборота цикла событий без запросов"],"correctIndex":1,"explanation":"Слушающий сервер считается ожидающей работой, поэтому процесс обслуживает до внешней остановки.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":869,"type":"practical","question":"```ts\nconsole.log(typeof Deno.exit);\n```\nЧто печатается?","options":["'object', потому что Deno.exit сам является пространством имён","'undefined', пока не передадут нестабильный флаг","'function' — exit вызываем на пространстве имён Deno","Выбрасывается PermissionDenied под флагами по умолчанию"],"correctIndex":2,"explanation":"Deno.exit — обычная вызываемая функция на объекте пространства имён.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":870,"type":"practical","question":"```ts\nconst p = await new Deno.Command('false').output();\nconsole.log(p.code, p.success);\n```\nЧто печатается?","options":["Выбрасывается ошибка, потому что output() отклоняется при ненулевых кодах завершения","`0 true`, потому что false трактуется как no-op","`undefined false`, потому что коды скрыты","`1 false` — код упавшей команды всплывает без выброса output()"],"correctIndex":3,"explanation":"Упавшая команда показывает код 1 и success false через output() вместо выброса ошибки.","docUrl":"https://docs.deno.com/runtime/fundamentals/security/","topics":["runtime-core"]},
{"id":871,"type":"practical","question":"```bash\ndeno eval \"1+2\"\n```\nЧто печатается?","options":["'1+2' эхом буквально без вычисления","Ошибка, потому что eval нужен аргумент-файл","Ничего, потому что eval выполняет только операторы с побочными эффектами","3 — выражение вычисляется, и его значение печатается"],"correctIndex":3,"explanation":"eval вычисляет выражение 1+2 и печатает его значение — 3.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":872,"type":"practical","question":"```bash\ndeno cache main.ts\n```\nперед деплоем. Что это даёт?","options":["Загружает/проверяет по типам граф main.ts в кэш, чтобы позднейшие запуски/офлайн-старты его переиспользовали, не выполняя main.ts","Один раз запускает main.ts и выбрасывает его вывод","Компилирует main.ts в бинарник с именем main","Удаляет устаревшие записи кэша старше дня"],"correctIndex":0,"explanation":"Кэширование заранее загружает и проверяет граф, чтобы деплой и холодные старты не нуждались в загрузках.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":873,"type":"practical","question":"```bash\ndeno run --allow-net server.ts --port 9000\n```\nПрограмма читает 9000 из…","options":["Поля server.port в deno.json, автоматически созданного флагом --port","Deno.args (всё после имени скрипта — аргументы программы, разбираемые самой программой)","Значения флага --allow-net, которое заодно служит портом","Переменной окружения PORT, заданной deno run из --port"],"correctIndex":1,"explanation":"Токены после server.ts — аргументы программы, поэтому само приложение разбирает порт из Deno.args.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":874,"type":"practical","question":"```bash\ndeno check main.ts\n```\nзавершается с 1 из-за ошибки типов. `deno run main.ts` на том же файле…","options":["Выполнится нормально, потому что run никогда не проверяет типы","Выполнит только операторы до строки с ошибкой","Тоже провалит свою предзапускную проверку типов по умолчанию (если не использован --no-check), поэтому ошибочный код не выполнится","Предложит интерактивно исправить ошибку типов"],"correctIndex":2,"explanation":"run тоже проверяет типы по умолчанию, поэтому та же ошибка типов блокирует выполнение без --no-check.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":875,"type":"practical","question":"```bash\ndeno init my-app\n```\nсоздаёт my-app, обычно содержащий…","options":["package-lock.json и дерево node_modules","Только пустую папку с каталогом .git","Скомпилированный бинарник, готовый к отправке","Стартовый входной файл (main.ts) и конфигурацию deno.json (содержимое каркаса может различаться по шаблону/версии)"],"correctIndex":3,"explanation":"init раскладывает принятые стартовые файлы, такие как main.ts и deno.json.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":876,"type":"practical","question":"```bash\ndeno compile --output app main.ts\n```\nзатем запуск ./app на машине без Deno. Что происходит?","options":["Автономный исполняемый файл запускается (он встраивает рантайм/скрипт) с учётом разрешений, запечённых при вызове компиляции","Падает с просьбой сначала установить Deno","Открывает main.ts в редакторе, потому что нужен исходник","Автоматически скачивает Deno при первом запуске"],"correctIndex":0,"explanation":"Скомпилированный бинарник встраивает Deno, поэтому работает на машинах без установки Deno.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":877,"type":"practical","question":"```bash\ndeno test --no-check\n```\nпропускает…","options":["Запуск тестов, чьи имена содержат 'check'","Проверку типов тестовых файлов, запуская транслированные тесты напрямую","Запросы разрешений во время тестов","Шаблоны обнаружения файлов _test"],"correctIndex":1,"explanation":"--no-check пропускает проверку типов тестового запуска, выполняя транслированные тесты напрямую.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":878,"type":"practical","question":"```bash\ndeno --version\n```\nпечатает версии для…","options":["Только версии CLI deno, одной строкой","Каждой зависимости в deno.lock","Самого deno плюс встроенных версий V8 и TypeScript","Ядра ОС и модели CPU"],"correctIndex":2,"explanation":"--version сообщает версии deno, V8 и TypeScript, встроенные в эту установку.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":879,"type":"practical","question":"```bash\ndeno install --global -n greet https://example.com/greet.ts\n```\nзатем ввод `greet hello` в оболочке делает что?","options":["Запускает задачу greet репозитория из deno.json","Скачивает greet.ts в текущий каталог и выполняет его один раз","Ошибается, потому что глобальные установки требуют полей bin в package.json","Запускает установленный скрипт greet как команду `greet` с аргументом 'hello'"],"correctIndex":3,"explanation":"Глобальная установка регистрирует 'greet' в PATH, поэтому его вызов запускает скрипт с его аргументами.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":880,"type":"practical","question":"```bash\ndeno upgrade\n```\nпользователем, чей DENO_DIR только для чтения. Каков исход?","options":["Не может записать туда новый бинарник/кэш и сообщает ошибку ввода-вывода/разрешения вместо молчаливого успеха","Всё равно обновляется, откатившись на текущий каталог","Частично обновляется и помечает deno.json сломанным","Успешно, потому что обновления полностью игнорируют DENO_DIR"],"correctIndex":0,"explanation":"Запись обновлённого бинарника в DENO_DIR только для чтения завершается ошибкой разрешения/ввода-вывода.","docUrl":"https://docs.deno.com/runtime/reference/cli/","topics":["cli-tooling"]},
{"id":881,"type":"practical","question":"```bash\ndeno add jsr:@std/fs\n```\nв свежем проекте. Что обновляется?","options":["imports в deno.json получает отображение @std/fs на спецификатор jsr: (разрешение lock следует за ним)","package.json получает запись в зависимостях","npm извлекает node_modules/@std/fs","Папка vendor/ создаётся немедленно"],"correctIndex":0,"explanation":"deno add записывает отображение @std/fs на jsr: в imports в deno.json для последующего разрешения.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":882,"type":"practical","question":"```ts\nimport { assertEquals } from '@std/assert';\n```\nс картой импортов `@std/assert -> jsr:@std/assert@1` и lockfile, закрепляющим 1.0.5, на свежем клоне. Какая версия разрешается?","options":["Какая бы ни была последняя @std/assert (любой мажор) сегодня","1.0.5 из lockfile внутри диапазона мажора @1","Ровно 1.0.0, игнорируя lockfile","Ошибается, пока на клоне повторно не запустят deno add"],"correctIndex":1,"explanation":"Точный закреп 1.0.5 из lockfile побеждает внутри диапазона мажора @1 из карты импортов на свежем клоне.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":883,"type":"practical","question":"```bash\n# network unavailable, deps previously cached\ndeno run main.ts\n```\nЧто происходит, если весь граф закэширован?","options":["Падает, потому что запуски всегда перевалидируют удалённые модули","Предлагает запустить deno vendor как precondition","Выполняется из кэша без сети при условии, что не запускается reload/refetch","Молча переключается на копии node_modules"],"correctIndex":2,"explanation":"Полностью закэшированный граф выполняется офлайн, потому что для уже закэшированных модулей загрузка не нужна.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":884,"type":"practical","question":"```ts\nimport React from 'react';\n```\nс картой импортов `'react' -> 'npm:react@18'`. Что загружается?","options":["Несуществующий реестровый пакет с буквальным именем react из JSR","Локальный файл ./react.ts в папке импортёра","Падает, потому что голый 'react' запрещён без package.json","Пакет npm React 18 через совместимость Deno с npm, закэшированный/материализованный по настройкам nodeModules"],"correctIndex":3,"explanation":"Карта импортов переписывает голый 'react' в цель npm:react@18, которую затем загружает Deno.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":885,"type":"practical","question":"```bash\n# deno.lock hand-edited to a bogus hash\ndeno run main.ts\n```\nЧто обычно происходит дальше?","options":["Разрешение/проверка целостности падает (или lock чинится/отклоняется), а не молча доверяет подменённой записи","Deno выполняет закэшированные байты и молча переписывает хэш под них","Ничего не меняется, потому что хэши никогда не проверяются","deno.json регенерируется из lockfile"],"correctIndex":0,"explanation":"Фиктивный хэш ломает проверку целостности или починку lock вместо того, чтобы ему молча доверять.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":886,"type":"practical","question":"```bash\ndeno vendor\n```\nзатем запуск с вендоренной конфигурацией. На что опирается приложение?","options":["Исключительно на глобальный кэш Deno, как раньше","На локальные копии vendor/ зависимостей вместо удалённого кэша/сети для этих модулей","На работающий локальный сервер реестров","На разрешения package-lock.json"],"correctIndex":1,"explanation":"Вендоренные запуски читают исходники зависимостей из копий vendor/, а не из удалённого кэша.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":887,"type":"practical","question":"```ts\nimport { x } from 'jsr:@std/assert@1';\n```\nпосле `deno cache --reload=jsr:@std/assert@1`. Что было освежено?","options":["Весь кэш DENO_DIR был вытерт","imports в deno.json были переписаны на новый мажор","Закэшированное удалённое содержимое этого спецификатора было повторно загружено, обновив кэш (и целостность lock, если содержимое изменилось)","Все пакеты JSR были повышены до последних мажоров"],"correctIndex":2,"explanation":"Перезагрузка спецификатора повторно загружает его содержимое и освежает закэшированную копию и запись целостности.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":888,"type":"practical","question":"```bash\ndeno remove jsr:@std/assert\n```\nв проекте, чей imports в deno.json отображает '@std/assert' на jsr. Что происходит с этой записью?","options":["Остаётся, потому что remove трогает только package.json","Запись становится комментарием-заглушкой в deno.jsonc","Побочным эффектом полностью удаляется deno.lock","Запись в карте импортов для удалённого пакета удаляется (а lock обрезается при следующем разрешении)"],"correctIndex":3,"explanation":"remove вырезает пакет из карты импортов, поэтому его запись-отображение исчезает.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":889,"type":"practical","question":"```ts\nimport { join } from 'jsr:@std/path/join';\nconsole.log(join('a', 'b'));\n```\nЧто печатается (при доступном пакете)?","options":["'a/b' в POSIX — модуль путей соединяет платформенным разделителем","'ab' конкатенацией без разделителя","'a\\\\b' принудительно на каждой платформе","Печатается строка спецификатора вместо соединения"],"correctIndex":0,"explanation":"join из @std/path вставляет POSIX-разделитель, давая 'a/b' из 'a' и 'b'.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":890,"type":"practical","question":"```bash\n# same specifier, remote content changed, lockfile present\ndeno run main.ts\n```\nКак Deno реагирует на изменившиеся байты?","options":["Выполняет новое содержимое и тихо обновляет хэши","Проверка целостности по хэшам deno.lock падает вместо молчаливого выполнения изменившегося содержимого","Откатывается к прежней закэшированной копии навсегда","Автоматически удаляет deno.lock и переразрешает"],"correctIndex":1,"explanation":"Изменившиеся байты проваливают проверку целостности lockfile вместо того, чтобы выполниться незамеченными.","docUrl":"https://docs.deno.com/runtime/fundamentals/modules/","topics":["dependency-management"]},
{"id":891,"type":"practical","question":"```json\n{ \"workspace\": { \"members\": [\"./packages/*\"] } }\n```\nс packages/a и packages/b, у каждой свой deno.json. `deno info` в корне видит…","options":["Только packages/a — первое совпадение glob","Оба packages/a и packages/b как участников рабочей области с их конфигурациями","Никого, пока внутри каждого не запустят deno init","Каждый файл .ts под packages/ как отдельного участника"],"correctIndex":1,"explanation":"Glob совпадает с обеими папками участников, и их файлы deno.json становятся участниками рабочей области в корне.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":892,"type":"practical","question":"```ts\nimport { b } from 'jsr:@scope/b';\n```\nвнутри packages/a, где packages/b — участник рабочей области с именем @scope/b. Разрешение использует…","options":["Опубликованную копию @scope/b с JSR, загруженную из сети","Угаданный по имени относительный файл packages/b.ts","Локального участника packages/b (через разрешение рабочей области), а не загруженную копию из реестра","Падает, потому что участники не могут импортировать друг друга"],"correctIndex":2,"explanation":"Разрешение рабочей области отображает @scope/b на локального участника packages/b вместо реестра.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":893,"type":"practical","question":"```bash\ndeno test\n```\nв корне рабочей области обнаруживает…","options":["Только тестовые файлы физически в корневой папке","Только тесты первого участника","Ничего, потому что test всегда нужно запускать по участникам","Тесты по участникам рабочей области (с учётом файлов каждого участника), запускаемые под общим корневым разрешением"],"correctIndex":3,"explanation":"Корневой deno test обнаруживает тестовые файлы по участникам рабочей области под общим разрешением.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":894,"type":"practical","question":"```json\n// member deno.json\n{ \"fmt\": { \"lineWidth\": 100 } }\n```\nпри этом корень задаёт 80. `deno fmt` внутри участника использует…","options":["100 — более близкая конфигурация участника перебивает корень для его файлов","80 — корневая конфигурация всегда побеждает внутри рабочих областей","Ошибается из-за конфликтующих ширин","Обе ширины в слитом среднем"],"correctIndex":0,"explanation":"Более близкий deno.json участника управляет его файлами, поэтому его lineWidth 100 перебивает корневые 80.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":895,"type":"practical","question":"```bash\n# inside member packages/foo\ndeno add jsr:@std/fs\n```\nгде зависимость попадает в общий lockfile. Обновление lock попадает в…","options":["packages/foo/deno.lock, приватный для этого участника","deno.lock в корне рабочей области, общий для всех участников","Новый lockfile в DENO_DIR только для этого участника","Сам deno.json, заменяя imports"],"correctIndex":1,"explanation":"Общее разрешение пишет обновления lock в единственный корневой deno.lock для всей рабочей области.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":896,"type":"practical","question":"```bash\ndeno task build\n```\nвнутри папки участника рабочей области с собственными задачами. Что выполняется?","options":["Всегда задача build корня независимо от cwd","Обе задачи последовательно: сначала участника, затем корня","Задача build этого участника (ближайшая конфигурация участника), а не одноимённая корневая задача","Ошибается, потому что задачи внутри участников запускать нельзя"],"correctIndex":2,"explanation":"Ближайшая конфигурация участника даёт задачу, поэтому изнутри участника выполняется его собственная задача build.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":897,"type":"practical","question":"```json\n{ \"workspace\": { \"members\": [\"./packages/*\"] } }\n```\nзатем добавляется новая папка packages/newpkg с deno.json. Когда она становится участником?","options":["Только после повторного запуска deno init в корне","Никогда, пока glob не перепишут, чтобы назвать её явно","Только после того, как её зарегистрирует deno publish","Когда она совпадёт с glob и будет иметь валидный deno.json участника, Deno трактует её как участника в последующих запусках из корня"],"correctIndex":3,"explanation":"Папка под glob с валидным deno.json участника присоединяется к охватываемой glob рабочей области в последующих запусках.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":898,"type":"practical","question":"```bash\ndeno publish\n```\nвнутри участника рабочей области. Что публикуется?","options":["Этот пакет-участник (его собственные имя/версия/exports), а не вся рабочая область сразу","Каждый участник рабочей области одним выпуском","Только корневой пакет, игнорируя участника","Отказывается, потому что publish только для корня"],"correctIndex":0,"explanation":"Публикация действует на имя, версию и exports текущего пакета-участника, а не всей рабочей области.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":899,"type":"practical","question":"```ts\nimport { x } from '@scope/b/sub';\n```\nгде участник @scope/b объявляет exports { './sub': './src/sub.ts' }. Что загружается?","options":["Любой файл с буквальным именем sub.ts под packages/b","./src/sub.ts внутри packages/b через карту exports участника","Корневой экспорт участника, потому что подпути локально игнорируются","Падает, потому что подпуть-экспорты работают только из JSR"],"correctIndex":1,"explanation":"Импорты подпутей разрешаются через карту exports участника к его точке входа src/sub.ts.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]},
{"id":900,"type":"practical","question":"```bash\n# single app: main.ts at root, no packages/ folders\ndeno run main.ts\n```\nКакова простейшая корректная форма проекта?","options":["Корень рабочей области плюс фиктивный пакет-участник","package.json со скриптами вместо любого deno.json","Один deno.json в корне (рабочая область не нужна), настраивающий одно приложение","Папка участника с обёрткой main.ts без причины"],"correctIndex":2,"explanation":"Один корневой deno.json — простейшая корректная форма для отдельного приложения.","docUrl":"https://docs.deno.com/runtime/fundamentals/workspaces/","topics":["workspaces-and-projects"]}
];
