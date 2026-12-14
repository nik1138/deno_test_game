// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quel principe définit le modèle de permissions par défaut de Deno ?",
    "options": [
      "Le code s'exécute avec un accès complet à l'hôte, sauf si des permissions sont retirées",
      "Les permissions ne sont vérifiées qu'en mode production",
      "Le code s'exécute sans aucune permission par défaut et doit recevoir explicitement l'accès au système de fichiers, au réseau, à l'environnement, aux sous-processus et à des capacités similaires",
      "Les scripts héritent de toutes les permissions des packages npm qu'ils importent"
    ],
    "correctIndex": 2,
    "explanation": "Par défaut, Deno est sécurisé dès le départ : les opérations puissantes sont refusées jusqu'à ce que des indicateurs de permission correspondants soient transmis sur la ligne de commande ou accordés à l'exécution.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Dans Deno, à quoi doit ressembler un spécificateur d'import relatif vers un fichier TypeScript voisin ?",
    "options": [
      "Il omet l'extension, comme la résolution par défaut de Node, par exemple './greet' fonctionne toujours",
      "Il inclut l'extension du fichier, par exemple `import { greet } from './greet.ts'`",
      "Il doit utiliser l'extension .js même pour les fichiers .ts",
      "Les imports relatifs ne sont pas pris en charge ; seules les URL sont autorisées"
    ],
    "correctIndex": 1,
    "explanation": "Deno résout les spécificateurs comme des URL, donc les imports relatifs ont besoin de la véritable extension du fichier présent sur le disque.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Qu'est-ce que deno.json dans un projet Deno ?",
    "options": [
      "Un fichier de verrouillage qui enregistre uniquement les versions exactes des packages npm",
      "Un fichier que Deno crée pour stocker le JavaScript généré en sortie",
      "Un remplacement requis de tous les fichiers source",
      "Le fichier de configuration central : tâches, options du compilateur, import maps, paramètres de lint/fmt et configuration de publication"
    ],
    "correctIndex": 3,
    "explanation": "deno.json (ou deno.jsonc avec des commentaires) configure le runtime, les outils et les dépendances d'un projet ou d'un membre d'espace de travail.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Comment un programme Deno peut-il importer un package npm sans package.json ?",
    "options": [
      "Avec un spécificateur npm:, par exemple `import express from 'npm:express@4'`",
      "C'est impossible ; Deno ne prend jamais en charge le code npm",
      "Uniquement via node_modules installé par la CLI npm",
      "Uniquement dans les fichiers CommonJS"
    ],
    "correctIndex": 0,
    "explanation": "Deno résout directement les spécificateurs npm:, en téléchargeant et en mettant en cache le package sans exiger npm ni node_modules.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "À quoi sert Deno.serve ?",
    "options": [
      "À analyser les indicateurs de la ligne de commande",
      "À ne servir que des fichiers statiques depuis le disque",
      "À démarrer un serveur HTTP avec un gestionnaire de requêtes au style fetch : `Deno.serve((req) => new Response(...))`",
      "À se connecter à des bases de données en tant que client"
    ],
    "correctIndex": 2,
    "explanation": "Deno.serve(handler, options) crée un serveur HTTP conforme aux standards du web dont le gestionnaire reçoit des objets Request et renvoie des objets Response.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Dans Deno, quelle permission un fetch() client vers une URL HTTPS requiert-il ?",
    "options": [
      "--allow-read, car les réponses sont des fichiers",
      "--allow-net, car les requêtes réseau sortantes sont soumises à une autorisation",
      "--allow-env",
      "Aucune permission ; fetch est toujours autorisé"
    ],
    "correctIndex": 1,
    "explanation": "Le fetch client est une opération réseau dans le modèle de permissions, donc il a besoin de --allow-net (éventuellement limité à des hôtes précis).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Quelles API Deno lisent les fichiers de manière asynchrone avec des promesses adaptées au web ?",
    "options": [
      "Seul le système de fichiers synchrone de Node est disponible",
      "Les fichiers ne peuvent être lus que via fetch('file://...')",
      "Deno n'a aucune API de système de fichiers",
      "Deno.readTextFile / Deno.readFile (et leurs équivalents node:fs fondés sur les promesses) sous --allow-read"
    ],
    "correctIndex": 3,
    "explanation": "Deno fournit readFile/readTextFile en asynchrone, qui renvoient un Uint8Array/une chaîne, ainsi que des variantes en flux pour les gros fichiers.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Quels globaux conformes aux standards du web Deno fournit-il nativement ?",
    "options": [
      "fetch, URL, URLSearchParams, TextEncoder/TextDecoder, AbortController, Crypto, EventTarget, les flux, WebSocket, Worker, les minuteurs, et bien plus",
      "Uniquement des API DOM telles que document.querySelector",
      "Uniquement des API Node, aucun standard web",
      "Les API web exigent un indicateur d'environnement navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Deno embarque une vaste surface de la plateforme web, ce qui explique pourquoi du code Deno s'exécute souvent sans modification dans les navigateurs (à l'exception des API Deno.* et des permissions).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Comment exécuter les tests dans Deno ?",
    "options": [
      "Uniquement via une installation externe de Jest/Vitest",
      "Les tests requièrent toujours un package de framework de test séparé",
      "Avec le lanceur de tests intégré : `deno test` découvre les fichiers *_test.* et *.test.* et exécute les cas Deno.test",
      "deno test ne fonctionne que pour JavaScript, pas pour TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Deno fournit un lanceur de tests et l'enregistrement via Deno.test ; les assertions std de JSR (@std/assert) apportent les assertions.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Que fait `deno lint` ?",
    "options": [
      "Il formate les fichiers et les réécrit",
      "Il analyse TypeScript/JavaScript (et d'autres fichiers pris en charge) avec des règles intégrées, en signalant des diagnostics sans modifier les fichiers par lui-même",
      "Il vérifie les types et génère du JavaScript",
      "Il exécute la suite de tests"
    ],
    "correctIndex": 1,
    "explanation": "deno lint vérifie des règles de qualité du code ; utilisez les options --fix lorsque les règles prennent en charge les corrections automatiques, et deno fmt pour le formatage.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "testing"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Qu'est-ce que `deno task` ?",
    "options": [
      "Un planificateur de tâches cron en production",
      "Une tâche du compilateur TypeScript",
      "Un remplacement limité au point d'entrée de deno run",
      "Un lanceur de tâches intégré qui exécute des commandes shell nommées définies dans deno.json (ou des scripts package.json)"
    ],
    "correctIndex": 3,
    "explanation": "Les tâches donnent aux projets des commandes semblables aux scripts npm sans outil supplémentaire.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un Web Worker dans Deno ?",
    "options": [
      "Du code exécuté sur un fil séparé du système d'exploitation avec sa propre boucle d'événements, communiquant avec le fil principal via postMessage",
      "Un fetch en arrière-plan qui s'exécute après le retour de main()",
      "Toujours un processus Deno distinct",
      "Un fork node:cluster"
    ],
    "correctIndex": 0,
    "explanation": "Les workers offrent un véritable parallélisme pour les travaux lourds en CPU sans bloquer le fil principal.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Comment le code Deno lit-il les variables d'environnement ?",
    "options": [
      "Via process.env, l'API Deno principale",
      "Via import.meta.env par défaut",
      "Via Deno.env.get('NAME') (subordonné à --allow-env), avec les API get/set/delete/has/toObject",
      "Les variables d'environnement n'ont besoin d'aucune permission"
    ],
    "correctIndex": 2,
    "explanation": "Deno.env est soumis à la permission --allow-env (éventuellement limitée à des noms précis).",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Un projet Deno a-t-il besoin d'une installation séparée du compilateur TypeScript ou d'une étape de build pour exécuter des fichiers .ts ?",
    "options": [
      "Oui ; tsc doit d'abord générer du .js",
      "Non ; Deno supprime les types et exécute TypeScript directement avec ses outils intégrés",
      "Uniquement via les packages ts-node/tsx",
      "TypeScript ne s'exécute que via l'éditeur"
    ],
    "correctIndex": 1,
    "explanation": "deno run exécute les fichiers .ts en supprimant les types dans le processus ; deno check vérifie les types à la demande.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Qu'est-ce que JSR ?",
    "options": [
      "Un miroir npm uniquement pour Deno lui-même",
      "Un service d'hébergement cloud en plus de Deploy",
      "Un remplacement de GitHub",
      "Le registre de packages de Deno pour les packages TypeScript/JavaScript, importés avec des spécificateurs jsr:"
    ],
    "correctIndex": 3,
    "explanation": "JSR héberge des packages versionnés et typés (@std/* et des scopes communautaires) que Deno importe via des spécificateurs jsr:.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "modules-and-imports"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Comment déboguer un programme Deno avec Chrome DevTools ?",
    "options": [
      "Exécutez avec --inspect / --inspect-brk et connectez-vous via chrome://inspect ou le débogueur Deno de VS Code",
      "Seul console.log est pris en charge",
      "Le débogage exige un déploiement sur Deno Deploy",
      "--inspect ne fonctionne que pour les tests"
    ],
    "correctIndex": 0,
    "explanation": "Deno s'intègre au protocole d'inspection V8, donc les points d'arrêt et le pas à pas fonctionnent comme dans les navigateurs/Node.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Qu'est-ce que l'espace de noms Deno ?",
    "options": [
      "Un package importé depuis npm",
      "Le nom du fichier de configuration du binaire CLI",
      "L'objet global qui contient les API propres à Deno (Deno.readFile, Deno.env, Deno.serve, Deno.Command, Deno.exit, ...) qui ne sont pas des standards web",
      "Disponible uniquement avec --unstable-deno"
    ],
    "correctIndex": 2,
    "explanation": "Les API conformes aux standards de la plateforme sont des globaux ; les capacités propres à Deno se regroupent sous Deno.*.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Quelles sous-commandes forment le flux CLI central de Deno ?",
    "options": [
      "Seules run et test existent",
      "run, check, test, bench, lint, fmt, task, init, add, install, cache, info, publish, compile, coverage, eval, repl",
      "build génère du JS comme tsc et constitue la sous-commande principale",
      "serve est la principale sous-commande serveur dans le code au style Deno 2"
    ],
    "correctIndex": 1,
    "explanation": "Le binaire deno regroupe toute la chaîne d'outils : runtime, vérificateur de types, lanceur de tests, linter, formateur, lanceur de tâches et publication.",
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
    "question": "Comment déclare-t-on les dépendances dans un projet axé Deno ?",
    "options": [
      "Uniquement dans package.json, deno.json ne peut pas contenir de dépendances",
      "Sous forme d'URL libres copiées dans la source uniquement",
      "Dans un requirements.txt",
      "Dans deno.json (imports/dépendances avec des spécificateurs jsr:/npm:/https:), épinglées par deno.lock"
    ],
    "correctIndex": 3,
    "explanation": "Les projets axés Deno déclarent les dépendances sous forme de spécificateurs dans deno.json ; le fichier de verrouillage épingle les résolutions exactes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un espace de travail Deno ?",
    "options": [
      "Un deno.json racine qui déclare des packages membres (globs members) partageant configuration, fichier de verrouillage et outils",
      "Plusieurs dépôts sans lien ouverts dans une seule fenêtre d'éditeur",
      "Uniquement une fonctionnalité d'élévation (hoisting) de node_modules",
      "Un concept de projet Deno Deploy"
    ],
    "correctIndex": 0,
    "explanation": "Les espaces de travail organisent les monorepos : une racine de configuration et de verrouillage unique avec des packages membres.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Quel indicateur accorde à un script tel que main.ts l'autorisation de lire et d'écrire des fichiers ?",
    "options": [
      "--allow-all est requis pour tout accès aux fichiers",
      "Les permissions se déclarent uniquement à l'intérieur de deno.json",
      "--allow-read et --allow-write à l'exécution, par exemple `deno run --allow-read --allow-write main.ts`",
      "Aucun indicateur n'est nécessaire, car Deno autorise toujours l'accès aux fichiers"
    ],
    "correctIndex": 2,
    "explanation": "L'accès en lecture et en écriture sont des permissions distinctes dans Deno, donc le code qui lit des fichiers a besoin de --allow-read et celui qui en écrit a aussi besoin de --allow-write.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quels spécificateurs Deno peut-il importer en plus des chemins relatifs ?",
    "options": [
      "Uniquement des fichiers sur le disque local",
      "Des spécificateurs URL (https:), des packages jsr:, des packages npm:, des modules intégrés node:, et des URL data:",
      "Uniquement des packages npm via package.json",
      "Uniquement des appels require() CommonJS"
    ],
    "correctIndex": 1,
    "explanation": "Le système de modules de Deno prend en charge les imports conformes aux standards du web ainsi que les spécificateurs jsr:, npm: et node: dès la sortie de la boîte.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "À quoi sert le champ 'tasks' de deno.json ?",
    "options": [
      "Il planifie des tâches cron en production",
      "Il liste les fichiers TypeScript à vérifier",
      "Il déclare quels fichiers peuvent être lus",
      "Il définit des commandes shell nommées exécutables avec `deno task <name>`"
    ],
    "correctIndex": 3,
    "explanation": "Les tâches dans deno.json fournissent des scripts de projet similaires aux scripts npm, exécutés via `deno task`.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Qu'importe le schéma node: dans Deno ?",
    "options": [
      "Les modules intégrés de Node.js tels que node:fs, node:path et node:http, implémentés par la couche de compatibilité Node de Deno",
      "Des fichiers à l'intérieur d'un dossier node_modules local",
      "Des modules depuis deno.land",
      "Des API réservées aux navigateurs"
    ],
    "correctIndex": 0,
    "explanation": "Les spécificateurs node: donnent accès aux modules intégrés Node implémentés, ce qui est essentiel pour porter du code et des bibliothèques Node.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Que reçoit et que renvoie un gestionnaire Deno.serve ?",
    "options": [
      "Il reçoit une requête http Node et écrit dans un socket",
      "Il reçoit les arguments de la ligne de commande",
      "Il reçoit une Request standard et doit renvoyer une Response (ou une Promise de Response)",
      "Il renvoie void et modifie un objet réponse partagé"
    ],
    "correctIndex": 2,
    "explanation": "Le gestionnaire suit l'API Fetch : une Request en entrée, une Response en sortie, ce qui rend les gestionnaires portables et testables.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Que renvoie le fetch() global dans Deno ?",
    "options": [
      "Un rejet pour chaque statut autre que 2xx",
      "Une Promise qui se résout en un objet Response standard, même pour des statuts d'erreur HTTP comme 404",
      "Une chaîne contenant le corps de la réponse",
      "Un callback au style Node avec (err, body)"
    ],
    "correctIndex": 1,
    "explanation": "fetch se résout avec une Response pour toute réponse HTTP ; vous vérifiez res.ok ou res.status au lieu de compter sur un rejet pour les 404.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Quelles permissions l'écriture et la création de répertoires requièrent-elles ?",
    "options": [
      "--allow-read seul couvre l'écriture",
      "--allow-run",
      "La création de répertoires ne requiert aucune permission",
      "--allow-write en plus de toute permission de lecture"
    ],
    "correctIndex": 3,
    "explanation": "La modification du système de fichiers est contrôlée par la permission d'écriture, distincte de la lecture.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Quel objet parent contient les API propres à Deno qui ne sont pas des standards web ?",
    "options": [
      "L'espace de noms Deno (Deno.readFile, Deno.env, Deno.serve, Deno.Command, ...)",
      "globalThis.process",
      "window.deno",
      "Le package de l'exécutable deno"
    ],
    "correctIndex": 0,
    "explanation": "Les capacités d'exécution non standard vivent sous le global Deno, tandis que les API web standard sont des globaux de premier niveau.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quelle fonction enregistre un cas de test dans le lanceur intégré de Deno ?",
    "options": [
      "test() doit être importé depuis 'deno:test'",
      "Seuls les globaux describe/it existent",
      "Deno.test(name, fn) (également sous forme d'objet avec des options telles que ignore/only/sanitizeOps)",
      "Les tests s'enregistrent en exportant depuis main.ts"
    ],
    "correctIndex": 2,
    "explanation": "Deno.test définit des cas de test nommés (éventuellement asynchrones) découverts par `deno test`.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Que fait `deno fmt` ?",
    "options": [
      "Il se contente d'afficher des diffs et n'écrit jamais par défaut lorsqu'on lui donne des fichiers",
      "Il formate le code sur place selon le formatage intégré (et les paramètres fmt de deno.json), à la manière de Prettier pour les langages pris en charge",
      "Il compile TypeScript en JavaScript",
      "Il vérifie les types comme deno check"
    ],
    "correctIndex": 1,
    "explanation": "deno fmt réécrit les fichiers pris en charge (TS/JS/JSON/Markdown/YAML, etc.) selon le style canonique du projet.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Où définit-on les tâches deno ?",
    "options": [
      "Uniquement dans un Makefile",
      "Dans chaque fichier source, sous forme de commentaires",
      "Dans deno.lock",
      "Sous l'objet 'tasks' dans deno.jsonc/deno.json ; les scripts package.json sont également pris en compte"
    ],
    "correctIndex": 3,
    "explanation": "Les tâches de deno.json sont l'emplacement natif de Deno ; les scripts package.json fonctionnent pour les projets migrés.",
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
    "question": "Quel type de worker Deno prend-il en charge ?",
    "options": [
      "Les workers modules (type: 'module' est requis lors de la création d'un Worker)",
      "Les workers classiques sans option type",
      "Les SharedWorkers entre origines différentes",
      "Les Service Workers comme seule option"
    ],
    "correctIndex": 0,
    "explanation": "Deno exige des workers modules, donc transmettez { type: 'module' } avec le spécificateur du script du worker.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Que limite --allow-env=NAME ?",
    "options": [
      "Toutes les variables si la valeur est vide",
      "Uniquement l'écriture de variables, la lecture est libre",
      "Seule(s) la ou les variables d'environnement nommées peuvent être utilisées",
      "La chaîne de version de Deno"
    ],
    "correctIndex": 2,
    "explanation": "La permission d'environnement limitée suit le principe du moindre privilège, par exemple --allow-env=PORT.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Quelle est la différence entre `deno run main.ts` et `deno check main.ts` ?",
    "options": [
      "check s'exécute plus vite que run",
      "run exécute (en supprimant les types, sans vérification complète des types par défaut) ; check vérifie uniquement les types et se termine avec un code non nul en cas d'erreurs",
      "run vérifie toujours entièrement les types avant d'exécuter",
      "check génère des fichiers JavaScript sur le disque"
    ],
    "correctIndex": 1,
    "explanation": "Séparer l'exécution de la vérification garde la boucle édition-exécution rapide ; check sert à la validation en CI ou à une validation équivalente à celle de l'éditeur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Comment un package JSR est-il scopé ?",
    "options": [
      "Uniquement par des noms de dossiers du système de fichiers",
      "Seuls les numéros de version identifient les packages",
      "Les scopes sont des étiquettes d'affichage optionnelles",
      "Par scope et nom, par exemple @std/assert ou @luca/cases, éventuellement avec des versions et des sous-chemins"
    ],
    "correctIndex": 3,
    "explanation": "Les noms scopés (jsr:@std/assert@1) servent d'espace de noms aux packages et autorisent des imports de sous-chemins versionnés.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quelle est la différence entre --inspect et --inspect-brk ?",
    "options": [
      "--inspect met en pause en écoutant une connexion de débogueur au démarrage ; --inspect-brk s'arrête aussi sur la première ligne avant l'exécution du code utilisateur",
      "Ce sont des alias identiques",
      "--inspect-brk s'exécute sans débogueur",
      "Aucun des deux n'affecte le démarrage"
    ],
    "correctIndex": 0,
    "explanation": "Utilisez --inspect-brk lorsque vous devez placer des points d'arrêt avant l'exécution de tout code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Comment Deno exécute-t-il JavaScript ?",
    "options": [
      "Toujours sur SpiderMonkey",
      "En transpilant vers Python",
      "Sur V8 (comme Chrome/Node) avec une boucle d'événements et des opérations d'exécution fondées sur Rust/tokio",
      "Dans un worker JVM"
    ],
    "correctIndex": 2,
    "explanation": "Deno associe l'exécution V8 à un hôte Rust qui fournit les opérations fs/réseau/processus derrière les permissions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Que fait `deno init` ?",
    "options": [
      "Il initialise un dépôt git",
      "Il génère l'échafaudage d'un projet (deno.json, main.ts / point d'entrée, stub de test) dans le répertoire cible",
      "Il installe Node.js",
      "Il ne génère qu'un fichier de verrouillage"
    ],
    "correctIndex": 1,
    "explanation": "deno init amorce une structure de projet Deno prête à exécuter.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Que fait `deno add` ?",
    "options": [
      "Il installe globalement dans DENO_DIR/bin",
      "Il ajoute un sous-module git",
      "Il édite deno.lock à la main",
      "Il ajoute un package (jsr:, npm: ou https:) à deno.json/package.json et met à jour le fichier de verrouillage"
    ],
    "correctIndex": 3,
    "explanation": "deno add est la manière gérée d'introduire des dépendances avec des spécificateurs corrects et un verrouillage.",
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
    "question": "Comment déclare-t-on les membres d'un espace de travail ?",
    "options": [
      "Dans le deno.json racine 'workspace': { 'members': ['./packages/*'] } (motifs glob/de fichier)",
      "Chaque membre n'a besoin que d'un package.json",
      "Les membres sont découverts automatiquement dans n'importe quel sous-dossier",
      "La racine doit s'appeler workspace.json"
    ],
    "correctIndex": 0,
    "explanation": "Les globs de membres dans la configuration racine définissent le graphe de l'espace de travail.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Que fait --allow-net à lui seul ?",
    "options": [
      "Il autorise uniquement l'écoute sur le port 8000 de localhost",
      "Il accorde la lecture des URL distantes comme des fichiers",
      "Il autorise l'accès réseau requis pour les connexions sortantes et la récupération de ressources distantes, sous réserve de toute restriction d'hôte donnée",
      "Il désactive la vérification des certificats TLS pour toutes les requêtes"
    ],
    "correctIndex": 2,
    "explanation": "--allow-net contrôle les opérations réseau telles que fetch et les connexions ; il peut être limité avec des entrées d'hôte telles que --allow-net=example.com.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Que fournit le champ imports de deno.json ?",
    "options": [
      "Une liste de scripts npm à exécuter",
      "Une import map qui associe des spécificateurs nus tels que '@std/assert' à des URL ou chemins concrets",
      "Des fichiers de sortie du compilateur TypeScript",
      "Un remplacement des permissions de fichiers"
    ],
    "correctIndex": 1,
    "explanation": "Les import maps dans deno.json (ou import_map.json) permettent à des spécificateurs nus de se résoudre vers des modules précis, ce qui rend les noms de dépendances courts.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Où les projets axés Deno placent-ils les compilerOptions TypeScript ?",
    "options": [
      "Uniquement dans un tsconfig.json obligatoire",
      "À l'intérieur de chaque fichier .ts, sous forme de commentaires",
      "Dans package.json sous 'deno' uniquement",
      "Sous 'compilerOptions' dans deno.json, tels que les indicateurs liés à strict et les paramètres lib"
    ],
    "correctIndex": 3,
    "explanation": "Deno lit les compilerOptions depuis deno.json et détecte aussi automatiquement un tsconfig.json existant ; les projets axés Deno les conservent dans deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Comment Deno exécute-t-il les programmes Node.js existants et les packages npm ?",
    "options": [
      "Via sa couche de compatibilité Node : imports npm:, modules intégrés node:, prise en charge de package.json et option node_modules",
      "En invoquant le binaire Node installé pour chaque module",
      "Uniquement si le code est réécrit au style Deno",
      "En convertissant automatiquement CommonJS en TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Deno implémente une grande partie de la surface d'API Node nativement, de sorte que de nombreux programmes et packages Node s'exécutent sans modification.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "De quelle permission un serveur Deno.serve a-t-il besoin pour écouter sur un port ?",
    "options": [
      "--allow-read pour le numéro de port",
      "--allow-env",
      "--allow-net (permission réseau) pour la liaison et l'acceptation des connexions",
      "Aucune permission ; les serveurs sont exemptés"
    ],
    "correctIndex": 2,
    "explanation": "Les sockets d'écoute sont des opérations réseau, donc les serveurs s'exécutent avec --allow-net, éventuellement limité à des adresses.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Comment fournit-on habituellement le corps d'une requête à fetch() pour poster du JSON ?",
    "options": [
      "fetch(url, data) comme objet en deuxième argument",
      "fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })",
      "En écrivant manuellement dans un Deno.Conn",
      "fetch ne prend en charge que les requêtes GET"
    ],
    "correctIndex": 1,
    "explanation": "Les requêtes POST/PUT transmettent un objet d'initialisation avec la méthode, les en-têtes et un corps sérialisé.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Que renvoie Deno.readDir(path) ?",
    "options": [
      "Un tableau simple trié par ordre alphabétique",
      "Le contenu concaténé de tous les fichiers",
      "Une seule chaîne de noms de fichiers",
      "Un itérable asynchrone d'entrées de répertoire (name, kind, indicateurs isFile/isDirectory)"
    ],
    "correctIndex": 3,
    "explanation": "readDir produit des objets DirEntry de manière asynchrone, ce qui permet de traiter de gros répertoires de façon incrémentale.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Comment setTimeout et setInterval se comportent-ils dans Deno ?",
    "options": [
      "Ce sont des minuteurs web standard qui renvoient des identifiants utilisables avec clearTimeout/clearInterval",
      "Ils n'existent qu'avec --unstable-timers",
      "Ils bloquent la boucle d'événements comme sleep()",
      "Ils exigent des imports node:timers"
    ],
    "correctIndex": 0,
    "explanation": "Deno implémente les minuteurs de la plateforme comme des globaux web normaux ; les minuteurs longs maintiennent le processus en vie, sauf s'ils sont annulés ou gérés à la manière d'unref.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "D'où viennent couramment les assertions dans les tests Deno ?",
    "options": [
      "D'un global intégré assertEquals sans import",
      "Seul node:assert est autorisé",
      "De @std/assert sur JSR, par exemple assertEquals, assertThrows, assertExists",
      "Les assertions sont générées par deno fmt"
    ],
    "correctIndex": 2,
    "explanation": "La bibliothèque standard (@std/assert via jsr:) fournit les assistants d'assertion usuels.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "jsr-publishing"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Où configure-t-on les règles et exclusions lint/fmt d'un projet ?",
    "options": [
      "Uniquement via des indicateurs CLI à chaque exécution",
      "Dans deno.json sous 'lint' et 'fmt' (par exemple rules.tags, options, exclude)",
      "Dans un .eslintrc.json séparé que Deno exige",
      "Uniquement à l'intérieur de chaque fichier source"
    ],
    "correctIndex": 1,
    "explanation": "Les sections lint/fmt de deno.json rendent le style cohérent entre éditeurs, développeurs et CI.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Un script s'exécute via `deno run main.ts` et appelle `await Deno.readTextFile('./log.txt')`. Quel est le résultat ?",
    "options": [
      "Il affiche le contenu du fichier, car les lectures sont toujours autorisées",
      "Il demande confirmation puis autorise sans aucun indicateur dans les shells non interactifs",
      "Il crée automatiquement un log.txt vide",
      "Il lève PermissionDenied, car --allow-read n'a pas été accordé"
    ],
    "correctIndex": 3,
    "explanation": "Les lectures de fichiers exigent --allow-read. Sans lui, l'appel échoue, généralement avec un message suggérant l'indicateur à ajouter.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Étant donné `import { add } from './math.js'` dans un projet où le fichier sur le disque est math.ts et où aucune import map n'existe, que se passe-t-il ?",
    "options": [
      "La résolution échoue, car './math.js' désigne un fichier inexistant ; Deno attend './math.ts'",
      "Il réécrit automatiquement .js en .ts dans tous les cas",
      "Il charge math.ts, car Deno devine les extensions",
      "Il charge un package nommé math.js depuis npm"
    ],
    "correctIndex": 0,
    "explanation": "Deno utilise les véritables extensions de fichiers dans les spécificateurs relatifs ; './math.js' ne fonctionne que si ce fichier (ou une cible mappée) existe.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Étant donné deno.json `{ \"tasks\": { \"dev\": \"deno run --watch main.ts\" } }`, comment démarre-t-on la tâche dev ?",
    "options": [
      "deno run dev",
      "npm run dev",
      "deno task dev",
      "deno dev main.ts"
    ],
    "correctIndex": 2,
    "explanation": "`deno task <name>` exécute la commande définie sous tasks dans deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "tasks"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "`import { readFileSync } from 'node:fs/promises'` sous `deno run --allow-read main.ts` lit un fichier. Pourquoi cela fonctionne-t-il ?",
    "options": [
      "Parce que Deno exécute secrètement Node.js en dessous",
      "La couche Node de Deno implémente node:fs/promises, soumise à la même permission --allow-read",
      "Parce que les imports node: contournent les permissions",
      "Parce que fs/promises dispose d'un fichier de secours Deno intégré"
    ],
    "correctIndex": 1,
    "explanation": "Les modules intégrés node: sont des implémentations Deno des API Node et restent soumis à une vérification de permissions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "`Deno.serve({ port: 8000 }, () => new Response('ok'))` — que renvoie un GET vers localhost:8000 ?",
    "options": [
      "HTTP 404, car aucune route n'est définie",
      "Une redirection vers deno.json",
      "Une erreur, sauf si --allow-all est transmis",
      "HTTP 200 avec le corps 'ok'"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire renvoie une Response('ok') pour chaque requête, et Response utilise par défaut le statut 200.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "`const res = await fetch('https://example.com'); console.log(res.status);` sur un réseau sain affiche quoi (pour example.com) ?",
    "options": [
      "200",
      "404 si l'URL existe",
      "Il n'affiche rien tant que res.text() n'est pas awaited",
      "Il lève une erreur de façon synchrone"
    ],
    "correctIndex": 0,
    "explanation": "fetch se résout dès l'arrivée des en-têtes ; le statut est disponible avant la lecture du corps.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "`const text = await Deno.readTextFile('./hello.txt');` où hello.txt contient `hi` (exécuté avec --allow-read) — text vaut quoi ?",
    "options": [
      "Un Uint8Array des octets",
      "Une Promise qui ne se résout jamais",
      "La chaîne 'hi'",
      "Un objet avec une propriété .text"
    ],
    "correctIndex": 2,
    "explanation": "readTextFile décode les octets UTF-8 en chaîne ; readFile renverrait plutôt un Uint8Array.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "`setTimeout(() => console.log('later'), 0); console.log('now');` s'affiche dans quel ordre ?",
    "options": [
      "later, puis now",
      "now, puis later",
      "later uniquement ; les logs synchrones sont différés",
      "Il lève une erreur, car 0 est invalide"
    ],
    "correctIndex": 1,
    "explanation": "Les callbacks de minuteurs s'exécutent après la fin de l'exécution synchrone en cours, sur une macrotâche ultérieure.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Étant donné `Deno.test('adds', () => { assertEquals(1+1, 2); });` le lanceur signale…",
    "options": [
      "Il échoue toujours, car Deno.test exige async",
      "Il affiche uniquement la valeur de l'assertion",
      "Il exige un appel main()",
      "Le test 'adds' réussit si assertEquals ne lève pas d'erreur"
    ],
    "correctIndex": 3,
    "explanation": "assertEquals lève une erreur en cas de divergence ; l'absence d'erreur signifie que le test réussit.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "`deno fmt --check file.ts` sur un fichier non formaté se termine avec quoi ?",
    "options": [
      "Un statut non nul signalant que le fichier serait formaté/diffère",
      "Zéro, et il réécrit le fichier quand même",
      "Il supprime le fichier",
      "Il lance lint à la place"
    ],
    "correctIndex": 0,
    "explanation": "--check vérifie le formatage sans modifier les fichiers, ce qui est idéal pour la CI.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "deno.json contient `\"tasks\": { \"test\": \"deno test --allow-read\" }`. Que fait `deno task test` ?",
    "options": [
      "Il exécute npm test",
      "Il compile main.ts",
      "Il exécute `deno test --allow-read` dans un shell",
      "Il liste les tâches nommées test"
    ],
    "correctIndex": 2,
    "explanation": "Le nom de la tâche correspond à sa commande shell configurée.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "testing"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Principal : `worker.postMessage(41)` ; worker : `self.onmessage = e => self.postMessage(e.data + 1)`. L'onmessage du principal reçoit…",
    "options": [
      "41 inchangé",
      "42",
      "Un ErrorEvent",
      "Rien tant que worker.terminate() n'est pas appelé"
    ],
    "correctIndex": 1,
    "explanation": "Le worker ajoute un et renvoie le résultat, qui arrive sous la forme evt.data === 42 sur le fil principal.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "`Deno.env.get('PORT')` sous `deno run --allow-env main.ts` avec PORT=3000 dans le shell affiche…",
    "options": [
      "3000 sous forme de nombre",
      "undefined, car les chaînes doivent d'abord être converties",
      "Il lève une erreur sans --allow-read",
      "'3000'"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs d'environnement sont des chaînes ; convertissez avec Number() lorsque des calculs sont nécessaires.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "main.ts contient `const x: string = 42;` et s'exécute avec un simple `deno run main.ts`. Que se passe-t-il ?",
    "options": [
      "Le code s'exécute (types supprimés) et affiche/traite 42, car run ne vérifie pas les types par défaut",
      "Il échoue avant l'exécution avec une erreur de type, toujours",
      "Il invite à corriger le type",
      "Il supprime l'annotation et corrige aussi la valeur en chaîne"
    ],
    "correctIndex": 0,
    "explanation": "Les erreurs de types n'arrêtent pas un simple deno run ; utilisez deno check (ou deno test, qui vérifie) pour les détecter.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "testing"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "À l'import de `jsr:@std/assert@1` — la partie '@1' signifie…",
    "options": [
      "Un sous-chemin nommé '1'",
      "Un scope nommé 1",
      "Une plage de versions/épinglage majeur : version 1.x de @std/assert",
      "Un nombre de réessais"
    ],
    "correctIndex": 2,
    "explanation": "Les spécificateurs jsr: portent des plages semver ; les sous-chemins suivent le nom/version du package.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "`deno run --inspect-brk --allow-read main.ts` — que se passe-t-il au démarrage ?",
    "options": [
      "Il s'exécute normalement et ouvre DevTools automatiquement",
      "Le processus se met en pause avant l'exécution du code principal, en attente de la connexion d'un débogueur",
      "Il ignore l'indicateur pour les fichiers TS",
      "Il ne s'attache qu'après la première erreur"
    ],
    "correctIndex": 1,
    "explanation": "--inspect-brk s'arrête immédiatement afin de pouvoir placer des points d'arrêt avant l'exécution de la logique.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "`console.log(Deno.args)` exécuté comme `deno run main.ts a b` affiche…",
    "options": [
      "['run', 'main.ts', 'a', 'b']",
      "['--allow-read']",
      "Un objet avec des indicateurs nommés",
      "['a', 'b']"
    ],
    "correctIndex": 3,
    "explanation": "Les arguments positionnels après le script se retrouvent dans Deno.args.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "`deno run --allow-net server.ts --port 9000` — le programme lit 9000 depuis…",
    "options": [
      "Deno.args[0] sous forme de chaîne '9000' (arguments après le script)",
      "Une couche d'analyse des indicateurs de permission",
      "process.argv[2] uniquement au style Node",
      "deno.json automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "Les arguments après le script sont des arguments de l'application, pas des indicateurs CLI de Deno.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "`deno add jsr:@std/fs` dans un projet neuf met à jour…",
    "options": [
      "package.json uniquement",
      "Une installation globale sous ~/.deno",
      "deno.json (entrée imports comme 'jsr:@std/fs@^1') et deno.lock",
      "Uniquement l'historique du shell"
    ],
    "correctIndex": 2,
    "explanation": "La commande add modifie la configuration du projet et le verrouillage, pas l'état global.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "deno.json racine : `{ \"workspace\": { \"members\": [\"./packages/*\"] } }` avec packages/a et packages/b ayant chacun un deno.json. `deno info` à la racine voit…",
    "options": [
      "Uniquement le package racine",
      "Un espace de travail avec les membres a et b partageant résolution/verrouillage",
      "Une erreur pour les fichiers deno.json imbriqués",
      "Deux fichiers de verrouillage indépendants"
    ],
    "correctIndex": 1,
    "explanation": "Les globs de membres sont découverts et unifiés sous la racine.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Étant donné `deno run --allow-read=./data main.ts`, que se passe-t-il sur `Deno.readTextFile('./secret.txt')` ?",
    "options": [
      "Cela réussit, car tout indicateur de lecture autorise chaque chemin",
      "Cela réussit mais ne renvoie que la première ligne",
      "Cela invite l'utilisateur et accorde l'accès automatiquement dans tous les cas",
      "Cela est refusé, car ./secret.txt est en dehors du chemin ./data accordé"
    ],
    "correctIndex": 3,
    "explanation": "La permission de lecture limitée couvre uniquement ./data ; les chemins en dehors lèvent PermissionDenied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "`import { delay } from 'jsr:@std/async/delay'` — quel schéma et quel package cet import charge-t-il ?",
    "options": [
      "Le schéma jsr:, qui importe le module delay du package @std/async sur JSR",
      "Un package npm nommé jsr:@std/async",
      "Un fichier dans un dossier local nommé jsr:@std",
      "Un module intégré Node"
    ],
    "correctIndex": 0,
    "explanation": "jsr: est le schéma de registre natif de Deno ; jsr:@std/async@1/delay (version facultative lorsqu'un fichier de verrouillage l'épingle) se résout depuis JSR.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "jsr-publishing"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Un deno.json contient `{ \"compilerOptions\": { \"strict\": true } }` plus une clé mal orthographiée 'strictt'. Que se passe-t-il sur `deno check` ?",
    "options": [
      "La clé fautive est traitée comme strict et tout passe",
      "Deno refuse de lire toute configuration avec des clés inconnues",
      "La vérification des types signale des erreurs et la configuration peut avertir au sujet de l'option inconnue ; la faute n'active pas silencieusement le mode strict",
      "Le mode strict est impossible dans Deno"
    ],
    "correctIndex": 2,
    "explanation": "Les compilerOptions inconnues ne sont pas magiques : une clé mal orthographiée n'a simplement pas d'effet (Deno avertit au sujet des options liées à l'émission non reconnues).",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "`const chalk = (await import('npm:chalk@5')).default;` — qu'est-ce qui est chargé ?",
    "options": [
      "Un fichier local nommé chalk@5",
      "Le package npm chalk version 5 via le spécificateur npm:, téléchargé et mis en cache par Deno",
      "Le module intégré Node chalk",
      "Rien ; l'import dynamique de npm: n'est pas pris en charge"
    ],
    "correctIndex": 1,
    "explanation": "Les spécificateurs npm: fonctionnent avec les imports statiques et dynamiques, y compris l'épinglage de version.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "`(req) => new Response(req.method === 'POST' ? 'posted' : 'nope', { status: req.method === 'POST' ? 201 : 405 })` reçoit un GET. Que renvoie-t-on ?",
    "options": [
      "Le statut 201 avec le corps 'posted'",
      "Le statut 200 avec le corps 'ok'",
      "Le gestionnaire lève une erreur, car les méthodes exigent --allow-net par méthode",
      "Le statut 405 avec le corps 'nope'"
    ],
    "correctIndex": 3,
    "explanation": "L'opérateur ternaire choisit la branche GET : statut 405 et corps 'nope'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Après `const res = await fetch(url); await res.text();` un second `await res.text()` fait quoi ?",
    "options": [
      "Il rejette avec un TypeError, car le corps a déjà été consommé",
      "Le corps complet à nouveau depuis le cache",
      "Le code de statut sous forme de texte",
      "Une erreur PermissionDenied"
    ],
    "correctIndex": 0,
    "explanation": "Les corps de Response sont des flux à consommation unique ; appelez clone() avant de lire deux fois si vous avez besoin à la fois du texte et du JSON.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./out.txt', 'hello');` sous seulement --allow-read fait quoi ?",
    "options": [
      "Écrit le fichier, car read implique write",
      "Affiche 'hello' sur stdout",
      "Lève PermissionDenied ; --allow-write est requis",
      "Crée out.txt comme un répertoire"
    ],
    "correctIndex": 2,
    "explanation": "Les opérations d'écriture exigent --allow-write.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "`console.log(new TextEncoder().encode('A')[0])` affiche quoi ?",
    "options": [
      "'A'",
      "65",
      "0",
      "233"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder encode 'A' en UTF-8 sous l'octet 65.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "`assertEquals([1,2],[2,1])` depuis @std/assert fait quoi ?",
    "options": [
      "Réussit, car les ensembles ignorent l'ordre",
      "Renvoie false au lieu de lever une erreur",
      "Trie d'abord les deux tableaux",
      "Lève une erreur d'assertion, car l'ordre des tableaux compte"
    ],
    "correctIndex": 3,
    "explanation": "assertEquals effectue une égalité profonde incluant l'ordre pour les tableaux, et lève une erreur en cas de divergence.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "`export const unused = 1;` plus une exécution lint avec les règles recommandées no-unused-vars — un `const x = 1;` local inutilisé dans une fonction déclenche…",
    "options": [
      "Un diagnostic lint pour la variable inutilisée",
      "Toujours une erreur de type de deno check",
      "Une suppression automatique par deno lint",
      "Rien ; lint ignore les variables"
    ],
    "correctIndex": 0,
    "explanation": "Les règles recommandées de deno lint incluent des diagnostics au style no-unused-vars.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "typescript"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Une tâche vaut `\"dev\": \"deno run --watch --allow-net main.ts\"`. La démarrer surveille les fichiers et redémarre au changement parce que…",
    "options": [
      "deno task surveille toujours par défaut",
      "Le mode watch est une fonctionnalité du lanceur de tâches distincte de run",
      "--watch est transmis à deno run à l'intérieur de la commande de tâche",
      "Le nom dev active automatiquement le mode watch"
    ],
    "correctIndex": 2,
    "explanation": "Le comportement de surveillance vient des indicateurs de deno run intégrés à la chaîne de tâche.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Créer `new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })` sous `deno run main.ts` sans indicateurs fait quoi à l'instanciation ?",
    "options": [
      "Réussit, car les workers n'héritent de rien",
      "Lève PermissionDenied pour l'accès en lecture à w.ts ; --allow-read est nécessaire",
      "Réussit et affiche hello",
      "Démarre un serveur réseau"
    ],
    "correctIndex": 1,
    "explanation": "Instancier un worker local équivaut à un import dynamique et exige une permission de lecture.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Le code `Deno.env.get('SECRET')` exécuté avec seulement `--allow-env=PORT` (SECRET non défini) fait quoi ?",
    "options": [
      "Renvoie undefined silencieusement",
      "Renvoie la valeur, car la lecture est libre",
      "Invite l'utilisateur dans tous les shells",
      "Lève PermissionDenied, car SECRET ne fait pas partie de l'ensemble d'environnement autorisé"
    ],
    "correctIndex": 3,
    "explanation": "La permission d'environnement limitée refuse les noms hors de la liste.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Même erreur de type, exécutée avec `deno run --check main.ts`. Résultat ?",
    "options": [
      "La vérification des types s'exécute d'abord et le programme se termine avec un code non nul en affichant l'erreur avant toute exécution",
      "Il s'exécute et affiche seulement un avertissement",
      "Il s'exécute après une demande de confirmation",
      "Il génère main.js à côté de la source"
    ],
    "correctIndex": 0,
    "explanation": "--check (ou --check=all) conditionne l'exécution à la correction des types.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Le deno.json d'un package n'a pas de 'exports'. Publier avec deno publish va…",
    "options": [
      "Publier automatiquement tous les fichiers .ts",
      "Utiliser main.ts par défaut silencieusement dans tous les cas",
      "Échouer/avertir, car les points d'entrée doivent être déclarés pour les consommateurs JSR",
      "Utiliser plutôt le main de package.json"
    ],
    "correctIndex": 2,
    "explanation": "Des exports explicites sont requis pour que JSR connaisse les points d'entrée publics.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Pour obtenir une couverture des tests, quelle paire de commandes exécutez-vous ?",
    "options": [
      "deno coverage main.ts (sans exécution de tests)",
      "deno test --coverage=./cov puis deno coverage ./cov",
      "--inspect avec un indicateur de couverture",
      "deno lint --coverage"
    ],
    "correctIndex": 1,
    "explanation": "Les données de couverture sont produites pendant l'exécution des tests et rapportées ensuite.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Script : `console.log('hi'); Deno.exit(3); console.log('bye')`. Sortie et code de sortie ?",
    "options": [
      "Affiche les deux, se termine avec le code 0",
      "Affiche 'bye' puis se termine avec le code 3",
      "Le code de sortie est ignoré",
      "Affiche 'hi', se termine avec le code 3, n'affiche jamais 'bye'"
    ],
    "correctIndex": 3,
    "explanation": "Deno.exit termine immédiatement avec le code fourni.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "`deno eval \"1+2\"` affiche…",
    "options": [
      "3",
      "'1+2' sous forme de chaîne",
      "Il échoue sans fichier d'entrée",
      "Le contenu de deno.json"
    ],
    "correctIndex": 0,
    "explanation": "eval évalue l'expression et affiche sa valeur.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Deux fichiers importent '@std/assert' via l'import map jsr:@std/assert@1, le fichier de verrouillage épingle 1.0.5. Sur un clonage neuf + deno run, la version résolue est…",
    "options": [
      "La dernière 1.x depuis JSR en ignorant le verrouillage",
      "Une erreur exigeant une installation manuelle",
      "1.0.5 depuis le fichier de verrouillage",
      "Ce qui se trouve dans le cache local, quoi qu'il en soit"
    ],
    "correctIndex": 2,
    "explanation": "Le fichier de verrouillage rend les clonages neufs reproductibles.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Le membre packages/foo importe 'jsr:@scope/bar@'* où bar est le membre voisin packages/bar (espace de travail). Résolution…",
    "options": [
      "Télécharge bar depuis JSR avant de vérifier l'espace de travail",
      "Se résout localement vers le membre d'espace de travail bar",
      "Échoue ; les imports entre packages exigent une publication",
      "Utilise l'élévation node_modules"
    ],
    "correctIndex": 1,
    "explanation": "Les spécificateurs d'espace de travail relient les membres localement pendant le développement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Dans le code, `await Deno.permissions.query({ name: 'read', path: './a.txt' })` renvoie `{ state: 'granted' }`. Que signifie cela ?",
    "options": [
      "Le script doit maintenant appeler revoke() pour l'utiliser",
      "La permission sera accordée à la prochaine exécution seulement",
      "Le fichier existe définitivement sur le disque",
      "Le processus actuel a déjà la permission de lecture pour ce chemin"
    ],
    "correctIndex": 3,
    "explanation": "permissions.query indique l'état actuel ('granted', 'denied' ou 'prompt') sans rien demander.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Avec deno.json `{ \"imports\": { \"@std/assert\": \"jsr:@std/assert@1\" } }`, que charge `import { assertEquals } from '@std/assert'` ?",
    "options": [
      "Le module mappé par l'import map : @std/assert version 1 depuis JSR",
      "Un package npm nommé @std/assert",
      "Rien ; les spécificateurs nus sont invalides dans Deno",
      "Le module intégré Node assert"
    ],
    "correctIndex": 0,
    "explanation": "Le champ imports est une import map ; le spécificateur nu '@std/assert' est réécrit vers l'URL jsr: configurée.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "deno.json définit `\"imports\": { \"#utils\": \"./src/utils.ts\" }`. Que charge `import { helper } from '#utils'` ?",
    "options": [
      "Un package npm nommé #utils",
      "Un module intégré Node",
      "./src/utils.ts résolu par rapport à la racine de configuration/du projet",
      "Rien ; les spécificateurs #- sont invalides"
    ],
    "correctIndex": 2,
    "explanation": "Les import maps peuvent mapper des spécificateurs préfixés par # vers des fichiers locaux, un motif courant pour les alias internes au projet.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "modules-and-imports"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Un fichier TypeScript fait `import _ from 'npm:lodash'` sans types fournis par lodash et sans @ts-types. Que suppose `deno check` ?",
    "options": [
      "Il échoue toujours avec 'cannot find module lodash'",
      "L'import est effectivement typé any, donc les appels dessus ne sont pas réellement vérifiés",
      "Il télécharge automatiquement @types/lodash",
      "Il infère des types complets depuis l'implémentation JavaScript"
    ],
    "correctIndex": 1,
    "explanation": "Les imports npm non typés valent par défaut any pour la vérification des types jusqu'à ce qu'un @ts-types ou une dépendance @types fournisse des déclarations.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "typescript"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Comment lire un corps de requête JSON dans un gestionnaire Deno.serve ?",
    "options": [
      "data = req.body.json sans await",
      "JSON.parse(req) de façon synchrone",
      "req.readJson() depuis node:http",
      "const data = await req.json();"
    ],
    "correctIndex": 3,
    "explanation": "Les corps des Request Fetch sont des flux à usage unique ; await req.json() analyse le corps comme du JSON.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "`await fetch('https://api.example.com/x', { method: 'POST', body: JSON.stringify({a:1}) })` sans en-tête content-type envoie le corps sous quelle forme ?",
    "options": [
      "Un corps chaîne avec le traitement text/plain approximatif par défaut de fetch ; le serveur peut ne pas l'analyser comme JSON sans l'en-tête",
      "Automatiquement application/json, parce que le corps ressemble à du JSON",
      "Aucun corps du tout ; les corps POST exigent FormData",
      "application/x-www-form-urlencoded toujours"
    ],
    "correctIndex": 0,
    "explanation": "fetch ne devine pas le type des corps chaîne JSON ; définissez explicitement content-type: application/json pour les API qui l'exigent.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "`for await (const e of Deno.readDir('.')) console.log(e.name)` — les entrées sont visitées dans quel ordre défini ?",
    "options": [
      "Toujours un ordre strictement alphabétique",
      "Toujours l'ordre alphabétique inverse",
      "L'ordre du système de fichiers, non garanti alphabétique ; triez les noms vous-même si l'ordre compte",
      "Seuls les fichiers, les répertoires sont ignorés"
    ],
    "correctIndex": 2,
    "explanation": "readDir suit l'ordre d'énumération des répertoires du système d'exploitation, sauf si vous triez.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "`const c = new AbortController(); c.abort(); await fetch('https://example.com', { signal: c.signal }).catch(e => console.log(e.name))` affiche quoi ?",
    "options": [
      "TypeError",
      "AbortError",
      "PermissionDenied",
      "Rien ; fetch se termine malgré tout"
    ],
    "correctIndex": 1,
    "explanation": "Un signal annulé rejette fetch immédiatement avec une erreur nommée AbortError.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "fetch-and-networking"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Un test enregistre un setInterval et ne l'efface jamais. Avec les sanitizers par défaut, `deno test` échoue généralement…",
    "options": [
      "Réussit silencieusement toujours",
      "Efface automatiquement tous les minuteurs entre les tests",
      "Se bloque indéfiniment sans diagnostic",
      "Échoue/signale une erreur de sanitizer au sujet d'un minuteur ou d'une opération qui fuit"
    ],
    "correctIndex": 3,
    "explanation": "Les sanitizers de minuteurs signalent les intervalles fuités afin que les tests nettoient après eux-mêmes.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Après modification du code, `deno fmt` s'exécute et réécrit l'indentation/les guillemets d'un fichier .ts. Le comportement de la source change-t-il ?",
    "options": [
      "Aucun changement sémantique ; seule la présentation est normalisée",
      "Oui, fmt optimise les performances à l'exécution en réécrivant la logique",
      "Fmt supprime toujours les commentaires",
      "Fmt transpile les types TS hors du fichier"
    ],
    "correctIndex": 0,
    "explanation": "Le formatage est un joli affichage qui préserve la sémantique.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "typescript"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Comment les commandes de tâches sont-elles exécutées dans un shell ?",
    "options": [
      "Directement comme argv, sans fonctionnalités shell",
      "Uniquement comme une seule sous-commande deno par tâche",
      "Via le shell système (sémantique sh/cmd selon la plateforme), de sorte que les pipes et && fonctionnent comme des commandes shell",
      "Via node/npm en dessous"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs de tâches sont des chaînes de commandes shell, ce qui permet l'enchaînement, les pipes et les affectations d'environnement.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Comment les workers et le fil principal communiquent-ils ?",
    "options": [
      "Via des variables globales partagées",
      "Via des messages clonés structurellement : worker.postMessage / self.postMessage et les gestionnaires onmessage",
      "Uniquement via des fichiers sur le disque",
      "Via des requêtes HTTP vers localhost"
    ],
    "correctIndex": 1,
    "explanation": "Le passage de messages clone les valeurs entre fils ; les fonctions et les nœuds DOM ne peuvent pas être clonés.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Comment un projet Deno peut-il charger des variables depuis un fichier .env ?",
    "options": [
      "Deno ne lit jamais les fichiers .env",
      "Seuls les projets Node lisent .env",
      "dotenv exige une étape de build",
      "Deno charge automatiquement .env pour `deno run`/`deno test` etc. (et deno task), ou vous pouvez le charger explicitement avec les assistants dotenv de std"
    ],
    "correctIndex": 3,
    "explanation": "Deno charge .env automatiquement pour les commandes de type run/test/task, sauf désactivation (--no-env / indicateurs env).",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quel niveau de strictesse le vérificateur de types de Deno utilise-t-il par défaut ?",
    "options": [
      "Le mode strict par défaut (comme tsc strict), avec les valeurs par défaut de Deno pour lib et target",
      "Un mode laxiste où tout vaut any",
      "Aucune vérification d'aucune sorte par défaut dans l'éditeur",
      "Strict uniquement à l'intérieur de Deno Deploy"
    ],
    "correctIndex": 0,
    "explanation": "Deno active la vérification TypeScript stricte dès la sortie de la boîte ; le code mal typé apparaît dans l'éditeur et dans deno check.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Que doit contenir un deno.json pour publier sur JSR ?",
    "options": [
      "Uniquement un fichier main.ts ; les métadonnées viennent de GitHub",
      "Un package.json avec publishConfig",
      "Les champs name et version (par exemple \"name\": \"@myscope/pkg\", \"version\": \"1.0.0\") et un mapping exports des points d'entrée",
      "Private=true pour publier publiquement"
    ],
    "correctIndex": 2,
    "explanation": "La publication JSR repose sur name/version/exports de deno.json ; deno publish valide le package.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Que rapporte `deno coverage` ?",
    "options": [
      "Des profils CPU",
      "La couverture de lignes/fonctions collectée à partir des exécutions `deno test --coverage` (sortie lcov/texte)",
      "Le nombre d'erreurs de types",
      "La taille des bundles"
    ],
    "correctIndex": 1,
    "explanation": "L'outillage de couverture mesure quelles lignes les tests ont exécutées, ce qui guide l'amélioration des tests.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Que fait Deno.exit(code) ?",
    "options": [
      "Il vide gracieusement d'abord les serveurs et les promesses",
      "Il ne termine que le worker actuel",
      "Il renvoie une promesse que vous devez await",
      "Il termine immédiatement le processus avec le code de sortie donné (sémantique par défaut selon la documentation)"
    ],
    "correctIndex": 3,
    "explanation": "exit est une terminaison abrupte du processus ; préférez laisser la boucle d'événements se vider pour un arrêt gracieux.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "workers"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Que fait `deno cache` ?",
    "options": [
      "Il télécharge/met en cache les dépendances des points d'entrée donnés sans les exécuter",
      "Il vide le cache (c'est la sémantique deno cache --reload ailleurs)",
      "Il compile vers un binaire",
      "Il exécute les tests avec couverture"
    ],
    "correctIndex": 0,
    "explanation": "Le pré-chargement en cache accélère les démarrages à froid et la construction d'images CI.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Que garantit deno.lock ?",
    "options": [
      "Que le code est analysé à la recherche de virus",
      "Le contenu exact en octets des fichiers distants, pour toujours",
      "Une résolution reproductible : le même graphe de versions à chaque installation/exécution (vérifiez avec des flux au style --frozen en CI)",
      "La correction des types"
    ],
    "correctIndex": 2,
    "explanation": "Le verrouillage épingle versions/hachages afin que les builds soient reproductibles et évidents en cas de falsification.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Les membres d'un espace de travail partagent-ils un fichier de verrouillage ?",
    "options": [
      "Chaque membre a un fichier de verrouillage indépendant",
      "Oui, le deno.lock racine épingle les dépendances de tout l'espace de travail",
      "Les membres ne peuvent pas partager de dépendances",
      "Les fichiers de verrouillage sont par fichier"
    ],
    "correctIndex": 1,
    "explanation": "Un seul fichier de verrouillage racine garde les builds monorepo reproductibles.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Comment limiter les permissions de fichiers à une partie du système de fichiers seulement ?",
    "options": [
      "Les permissions ne peuvent pas être limitées, elles sont tout ou rien",
      "Utilisez --allow-read=all-files",
      "La limitation ne se fait que via Deno.permissions.request()",
      "Transmettez des chemins avec les indicateurs, par exemple --allow-read=./data ou --allow-read=/tmp/demo.txt"
    ],
    "correctIndex": 3,
    "explanation": "Les indicateurs de permission granulaires acceptent des chemins ou des hôtes, de sorte que `--allow-read=./data` autorise les lectures sous ce répertoire et refuse les autres.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Comment import.meta.url se comporte-t-il dans un module Deno ?",
    "options": [
      "C'est l'URL du fichier du module actuel, utile pour résoudre des fichiers voisins et des workers",
      "C'est toujours l'URL de deno.json",
      "Il contient les indicateurs CLI avec lesquels le processus a été démarré",
      "Il n'est défini que dans les navigateurs"
    ],
    "correctIndex": 0,
    "explanation": "import.meta.url suit le standard web : chaque module connaît sa propre URL, et new URL('./x', import.meta.url) se résout par rapport à elle.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "workers"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Que fait le champ 'imports' dans deno.json ?",
    "options": [
      "Il liste les fichiers à importer avant l'exécution de main.ts",
      "Il déclare des packages npm à installer globalement",
      "C'est une import map qui associe des spécificateurs nus à des URL ou des chemins",
      "Il restreint quels modules peuvent être importés du tout"
    ],
    "correctIndex": 2,
    "explanation": "L'import map imports permet aux projets d'utiliser des noms courts comme '@std/assert' qui se résolvent vers des spécificateurs jsr:, npm: ou https: concrets.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "modules-and-imports"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Pourquoi une bibliothèque Node pourrait-elle avoir besoin de permissions --allow-* sous Deno ?",
    "options": [
      "Les bibliothèques Node ignorent entièrement les permissions",
      "Parce que le modèle de permissions de Deno contrôle toujours des capacités telles que fs, net, env et les sous-processus utilisées par la bibliothèque",
      "Les permissions ne concernent que les fichiers TypeScript",
      "Les packages npm s'exécutent toujours avec --allow-all"
    ],
    "correctIndex": 1,
    "explanation": "La compatibilité ne supprime pas le bac à sable : les appels fs ou net au style Node sont toujours vérifiés par rapport aux permissions accordées.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Que renvoie Deno.serve ?",
    "options": [
      "Le numéro de port sous forme de nombre simple uniquement",
      "Une Promise qui se résout lorsque le serveur s'arrête",
      "Rien ; il se bloque indéfiniment sans poignée",
      "Un objet serveur (Deno.HttpServer / type Server) avec des propriétés telles que addr et une méthode shutdown()"
    ],
    "correctIndex": 3,
    "explanation": "serve renvoie une poignée exposant l'adresse liée et shutdown(), ce qui permet une terminaison gracieuse dans les tests et l'embarquement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Pourquoi un appel fetch() pourrait-il rejeter dans Deno même vers une URL valide ?",
    "options": [
      "Des erreurs réseau telles qu'un échec DNS, une connexion refusée ou des problèmes TLS rejettent la promesse",
      "Parce que les réponses HTTP 404 rejettent fetch",
      "Parce que fetch exige --allow-read pour HTTPS",
      "Parce que fetch est synchrone dans Deno"
    ],
    "correctIndex": 0,
    "explanation": "fetch ne rejette qu'en cas d'erreurs au niveau réseau ; les statuts HTTP se résolvent normalement avec res.status défini.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Pourquoi préférer la lecture en flux (Deno.open/read, itération sur des morceaux) pour de très gros fichiers ?",
    "options": [
      "Le flux est toujours plus rapide pour les petits fichiers",
      "readTextFile ne peut pas lire les fichiers de plus de 1 Ko",
      "Il borne l'utilisation mémoire en traitant des morceaux au lieu de charger tout le fichier d'un coup",
      "Les flux sont requis pour les fichiers .txt"
    ],
    "correctIndex": 2,
    "explanation": "Les lectures par morceaux évitent de conserver des fichiers entiers en mémoire, ce qui compte pour de grosses entrées.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Que fournit AbortController ?",
    "options": [
      "Forcer la mort de tout le processus",
      "Un AbortSignal qui peut annuler coopérativement des requêtes fetch, des assistants de minuteurs et d'autres opérations asynchrones",
      "Un remplacement de try/catch pour tout le code",
      "L'octroi de permissions"
    ],
    "correctIndex": 1,
    "explanation": "Transmettre signal à fetch (ou aux assistants async de std) permet aux appelants d'annuler le travail ; les opérations annulées rejettent avec AbortError.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "fetch-and-networking"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Quels motifs de noms de fichiers `deno test` découvre-t-il par défaut ?",
    "options": [
      "Uniquement les fichiers littéralement nommés test.ts",
      "Chaque fichier .ts du projet",
      "Uniquement les fichiers sous un dossier tests/",
      "Les fichiers se terminant par _test.ts/_test.js et *.test.ts/*.test.js (plus les règles testdata, etc.)"
    ],
    "correctIndex": 3,
    "explanation": "La découverte suit les conventions *_test.* / *.test.* afin qu'un simple `deno test` trouve vos suites.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "deno-json"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "deno lint peut-il utiliser des règles lint personnalisées ?",
    "options": [
      "Oui, via des plugins lint (prise en charge expérimentale des plugins lint) et des ensembles de règles recommandés/de dépôt",
      "Aucune règle personnalisée n'est possible sous aucune forme",
      "Les règles personnalisées exigent de remplacer deno lint par ESLint",
      "Les plugins s'exécutent dans le cadre de deno fmt"
    ],
    "correctIndex": 0,
    "explanation": "Deno prend en charge les plugins lint pour des règles propres au projet, en plus des règles intégrées.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Que fait `deno task` sans arguments ?",
    "options": [
      "Il exécute automatiquement la première tâche",
      "Il échoue, car un nom de tâche est requis",
      "Il liste les tâches disponibles définies pour le projet",
      "Il démarre le serveur de développement"
    ],
    "correctIndex": 2,
    "explanation": "Un simple `deno task` affiche les noms de tâches disponibles, ce qui est pratique pour les découvrir.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Les workers partagent-ils mémoire/état global avec le fil principal ?",
    "options": [
      "Oui ; les globaux sont partagés automatiquement",
      "Non ; chaque worker a sa propre portée globale et sa propre boucle d'événements",
      "Seuls les globaux `var` sont partagés",
      "SharedArrayBuffer est le mécanisme de partage par défaut"
    ],
    "correctIndex": 1,
    "explanation": "L'isolation est l'objectif : l'état doit transiter par des messages (ou des tampons partagés explicites).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "À quoi sert DENO_DIR ?",
    "options": [
      "Il définit le répertoire de travail",
      "C'est un indicateur de permission",
      "Il nomme le fichier d'entrée principal",
      "Il remplace le répertoire où Deno stocke son cache (modules, cache npm, etc.)"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR déplace le cache global, ce qui est utile en CI et dans les environnements confinés.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Comment traite-t-on les fichiers de déclaration pour les modules JS non typés dans Deno ?",
    "options": [
      "Via @ts-self-types dans le fichier JS ou @ts-types au site d'import pointant vers un .d.ts",
      "Deno choisit automatiquement les .d.ts voisins comme tsc",
      "Les types ne sont jamais assignables aux imports JS",
      "Seuls les packages JSR peuvent fournir des types"
    ],
    "correctIndex": 0,
    "explanation": "Contrairement à tsc, Deno ne devine pas les .d.ts voisins ; vous indiquez où vivent les types.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Que fait `deno publish` ?",
    "options": [
      "Il déploie en production sur Deno Deploy",
      "Il regroupe tout dans un seul fichier JS pour npm",
      "Il vérifie les types, exécute le lint, effectue un essai à vide et publie le package décrit par deno.json sur JSR (avec --dry-run pour prévisualiser)",
      "Il pousse le code vers GitHub"
    ],
    "correctIndex": 2,
    "explanation": "deno publish prépare et téléverse le package sur JSR, en exécutant d'abord les vérifications.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "cli-tooling"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Comment la couverture est-elle collectée dans Deno ?",
    "options": [
      "La couverture est toujours active, sans indicateurs",
      "deno test --coverage exécute les tests instrumentés, puis `deno coverage <dir>` affiche les rapports (lcov en option)",
      "Seuls les compteurs manuels dans le code fonctionnent",
      "La couverture exige une installation externe Istanbul"
    ],
    "correctIndex": 1,
    "explanation": "La couverture intégrée s'intègre au lanceur de tests et émet des rapports standard.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Quand un processus Deno se termine-t-il naturellement ?",
    "options": [
      "Immédiatement après le code synchrone du script principal",
      "Uniquement lorsque Deno.exit est appelé",
      "Lorsque la première promesse se résout",
      "Lorsque la boucle d'événements n'a plus de travail en attente (minuteurs, serveurs, opérations) qui le maintienne en vie"
    ],
    "correctIndex": 3,
    "explanation": "Les serveurs/minuteurs en attente maintiennent les processus en vie, ce qui explique pourquoi les sanitizers de tests signalent les fuites.",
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
    "question": "Que fait `deno eval` ?",
    "options": [
      "Il évalue une expression/chaîne JavaScript/TypeScript passée sur la ligne de commande et affiche le résultat",
      "Il évalue des bancs d'essai de performance",
      "Il exécute la suite de tests du projet",
      "Il compile deno.json"
    ],
    "correctIndex": 0,
    "explanation": "deno eval est pratique pour des expressions ponctuelles rapides (avec les permissions nécessaires).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Qu'est-ce que le vendoring dans Deno (`deno vendor`) ?",
    "options": [
      "Téléverser des dépendances sur JSR",
      "Installer npm globalement",
      "Copier le code source des dépendances dans un répertoire vendor/ local afin que les exécutions n'aient besoin ni de réseau ni de cache",
      "Supprimer le cache"
    ],
    "correctIndex": 2,
    "explanation": "Le vendoring convient aux builds hors ligne/isolés ; deno.json pointe vers des mappings vendor.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Comment les membres d'un espace de travail peuvent-ils dépendre les uns des autres comme des packages ?",
    "options": [
      "Uniquement via des imports de fichiers relatifs entre packages",
      "Via des spécificateurs jsr: d'espace de travail / des noms de packages d'espace de travail résolus localement (sémantique plan/link)",
      "Via npm link manuellement",
      "Ils ne peuvent pas dépendre les uns des autres"
    ],
    "correctIndex": 1,
    "explanation": "Les spécificateurs de membres d'espace de travail se résolvent vers des packages voisins sans publication préalable.",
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
    "question": "Que se passe-t-il lorsqu'un code sans la permission requise tente une opération protégée et qu'aucune invitation ne peut l'accorder ?",
    "options": [
      "Il s'exécute silencieusement avec des fonctionnalités réduites",
      "Il redémarre automatiquement avec --allow-all",
      "Il renvoie undefined sans aucune erreur",
      "Il lève une erreur PermissionDenied (une DOMException nommée NotAllowedError dans les API plus récentes)"
    ],
    "correctIndex": 3,
    "explanation": "Les opérations dont la permission est refusée échouent bruyamment avec une erreur de permission, que le programme peut attraper, mais qui ne réussit pas secrètement.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un spécificateur nu tel que 'lodash' ou '@std/assert' dans Deno ?",
    "options": [
      "Un spécificateur sans schéma ni préfixe de chemin qui doit être résolu via une import map, la gestion abrégée jsr:/npm:, ou une dépendance package.json",
      "Un fichier du répertoire actuel portant exactement ce nom",
      "Une URL que Deno récupère depuis example.com",
      "Un import invalide qui lève toujours une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les spécificateurs nus se résolvent via des import maps et la configuration des dépendances plutôt que comme des chemins relatifs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Comment Deno localise-t-il la configuration d'un fichier dans un dossier imbriqué ?",
    "options": [
      "Il ne lit deno.json que depuis le répertoire actuel",
      "La configuration doit être transmise avec un indicateur à chaque exécution",
      "Il remonte depuis le fichier (ou le répertoire de travail) à la recherche du deno.json / deno.jsonc / package.json le plus proche",
      "Il fusionne tous les deno.json présents sur tout le disque"
    ],
    "correctIndex": 2,
    "explanation": "Deno découvre la configuration en remontant les répertoires, de sorte que des projets imbriqués peuvent avoir leur propre deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Quel est le rôle de package.json dans un projet Deno ?",
    "options": [
      "Il est ignoré et provoque une erreur",
      "Il peut déclarer des dépendances npm et des scripts que Deno lit et respecte",
      "Il remplace main.ts comme point d'entrée",
      "Il stocke les indicateurs de permission Deno"
    ],
    "correctIndex": 1,
    "explanation": "Deno lit package.json pour les dépendances et les scripts, de sorte que les projets hybrides Node/Deno fonctionnent.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "deno-json"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Comment les corps de requêtes et les réponses sont-ils modélisés dans Deno.serve ?",
    "options": [
      "Uniquement avec des écritures par morceaux au style callback comme res.write de Node",
      "Seules les chaînes JSON sont autorisées comme corps",
      "Les réponses doivent d'abord être écrites dans des fichiers",
      "Avec des flux web standard et des valeurs BodyInit : chaînes, Uint8Array, Blob, URLSearchParams, FormData et ReadableStream"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve parle les standards Fetch, donc les corps de réponse peuvent être n'importe quel BodyInit, y compris des flux.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "À quoi sert Deno.connect par rapport à fetch ?",
    "options": [
      "Aux connexions TCP/UDP brutes (et TLS via connectTls), tandis que fetch parle HTTP",
      "À servir des requêtes HTTP",
      "À lire des fichiers sur le réseau",
      "À résoudre les spécificateurs jsr:"
    ],
    "correctIndex": 0,
    "explanation": "Deno.connect donne un accès socket de bas niveau ; le HTTP applicatif utilise normalement fetch côté client et Deno.serve côté serveur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quel est le modèle standard web des Streams dans Deno ?",
    "options": [
      "Uniquement des événements de morceaux par callback, comme les anciens flux Node",
      "Les flux n'existent que pour HTTP",
      "ReadableStream/WritableStream/TransformStream avec lecteurs et écrivains, compatibles avec les corps Fetch",
      "Deno remplace les flux par des lectures synchrones"
    ],
    "correctIndex": 2,
    "explanation": "Deno implémente les API de flux WHATWG utilisées par fetch et Deno.serve, ainsi que l'itération asynchrone.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quelles API convertissent entre chaînes et octets UTF-8 dans Deno ?",
    "options": [
      "Buffer.from est requis pour toutes les conversions",
      "TextEncoder (chaîne vers Uint8Array) et TextDecoder (octets vers chaîne)",
      "JSON.stringify gère les octets",
      "Seul TextEncoder de node:util existe, les globaux n'existent pas"
    ],
    "correctIndex": 1,
    "explanation": "TextEncoder/TextDecoder sont la manière standard web de passer entre texte et octets.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Les tests Deno peuvent-ils être asynchrones ?",
    "options": [
      "Non ; les fonctions de test doivent être synchrones",
      "Les tests asynchrones exigent un indicateur spécial",
      "Les étapes async exigent l'API synchrone node:test",
      "Oui ; les callbacks Deno.test peuvent renvoyer une Promise et le lanceur les attend"
    ],
    "correctIndex": 3,
    "explanation": "Les fonctions de test async sont attendues par le lanceur, ce qui permet les tests fetch, fs et serveur.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "web-apis"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quelle est la différence entre les règles recommandées de deno lint et le formatage ?",
    "options": [
      "Lint détecte les problèmes de correction/style (par exemple no-unused-vars) ; fmt ne normalise que la présentation",
      "Lint réécrit aussi les espaces par défaut dans tous les cas",
      "Fmt signale les variables inutilisées",
      "Il n'y a aucun risque de chevauchement ; ce sont des concepts indépendants avec des rôles distincts"
    ],
    "correctIndex": 0,
    "explanation": "Lint est un diagnostic sémantique/de style ; fmt est un joli affichage déterministe — les équipes exécutent les deux.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Une tâche peut-elle dépendre d'une autre ?",
    "options": [
      "Uniquement via un champ dependsOn dans deno.json",
      "Les tâches ne peuvent pas appeler d'autres tâches",
      "Oui, en invoquant `deno task <other>` à l'intérieur d'une commande de tâche (composition via le shell)",
      "Les dépendances exigent un outil séparé de type make"
    ],
    "correctIndex": 2,
    "explanation": "La composition se fait en invoquant deno task depuis l'intérieur d'une chaîne de tâche.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quelles permissions un worker a-t-il par défaut dans Deno ?",
    "options": [
      "Les workers reçoivent toujours --allow-all",
      "Il hérite des permissions du fil principal, sauf restriction via l'option worker deno.permissions",
      "Les workers n'ont jamais aucune permission",
      "Les permissions se définissent uniquement dans le fichier du worker"
    ],
    "correctIndex": 1,
    "explanation": "Le modèle est l'héritage avec restriction facultative (y compris 'none' ou des listes granulaires).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Comment faut-il fournir les secrets à un programme Deno ?",
    "options": [
      "Codés en dur dans les tâches deno.json",
      "Comme des littéraux de chaîne dans main.ts",
      "Dans des commentaires du README",
      "Via des variables d'environnement (depuis l'hôte/CI/.env localement), jamais codés en dur dans la source versionnée"
    ],
    "correctIndex": 3,
    "explanation": "Les variables d'environnement gardent les secrets hors du contrôle de version ; les fichiers .env eux-mêmes ne doivent pas être versionnés.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "deno-json"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quelles fonctionnalités TypeScript nécessitant une génération de code Deno prend-il en charge à l'exécution ?",
    "options": [
      "Les fonctionnalités affectant l'exécution telles que les enums et les espaces de noms fonctionnent, car Deno transpile plutôt que de seulement effacer les types",
      "Seule la syntaxe effaçable est prise en charge, les enums échouent",
      "Les enums exigent l'indicateur --unstable-ts",
      "Les espaces de noms sont interdits dans Deno"
    ],
    "correctIndex": 0,
    "explanation": "Deno exécute la sémantique TypeScript complète, contrairement au mode d'effacement des types uniquement de Node pour certaines fonctionnalités.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Pourquoi JSR exige-t-il des types TypeScript pour les packages ?",
    "options": [
      "Pour la génération de documentation uniquement",
      "Les types sont une décoration facultative sur JSR",
      "Les packages JSR sont axés TypeScript : les modules publiés doivent passer la vérification des types et fournir des déclarations afin que les consommateurs reçoivent les types",
      "JSR convertit automatiquement JS en TS"
    ],
    "correctIndex": 2,
    "explanation": "Exiger des types garde l'écosystème typé de bout en bout, vérifié au moment de la publication.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Les workers peuvent-ils être débogqués dans Deno ?",
    "options": [
      "Les workers ne peuvent pas être débogqués du tout",
      "Oui ; les workers apparaissent comme des cibles/fils d'inspection distincts lorsque des indicateurs de débogage sont utilisés",
      "Uniquement en ajoutant un traçage postMessage via console.log",
      "Les workers s'exécutent automatiquement dans le débogueur du parent, fusionnés"
    ],
    "correctIndex": 1,
    "explanation": "Le Deno moderne expose chaque worker comme sa propre cible/fil de débogage.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "workers"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Que sont les fonctionnalités instables dans Deno ?",
    "options": [
      "Des fonctionnalités uniquement dans Deno Deploy",
      "Tout ce qui n'est pas dans les navigateurs",
      "Des API stables avec une documentation supplémentaire",
      "Des API en prévisualisation contrôlées par des indicateurs --unstable-* (ou des listes unstable de deno.json) qui peuvent changer sans préavis"
    ],
    "correctIndex": 3,
    "explanation": "Les indicateurs unstable donnent accès à une surface pas encore stable ; le code de production doit les traiter comme des cibles mouvantes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Que produit `deno compile` ?",
    "options": [
      "Un binaire exécutable autonome regroupant le script et le runtime",
      "Un dossier dist de fichiers .js",
      "Un tarball npm",
      "Une image Docker"
    ],
    "correctIndex": 0,
    "explanation": "Les binaires compilés s'exécutent sans installation Deno, en respectant les mêmes valeurs de permission par défaut que vous intégrez/accordez à l'exécution.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "En quoi le cache Deno diffère-t-il de node_modules par défaut ?",
    "options": [
      "Deno crée toujours un node_modules identique à npm",
      "Il n'y a pas de cache ; téléchargement à chaque exécution",
      "Les modules/packages npm vivent dans un cache global (DENO_DIR) ; node_modules apparaît avec package.json ou les paramètres nodeModulesDir",
      "Le cache est à l'intérieur du projet par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Le mode cache global garde les projets propres tout en prenant en charge l'interopérabilité node_modules lorsque c'est nécessaire.",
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
    "question": "Quelle configuration peut être partagée depuis la racine de l'espace de travail ?",
    "options": [
      "Uniquement le README racine",
      "Les tâches, options du compilateur, paramètres lint/fmt et import maps définis à la racine s'appliquent selon les règles de découverte/fusion",
      "Rien ; les membres ont des configurations entièrement isolées",
      "Les permissions pour deno run (celles-ci restent des indicateurs CLI)"
    ],
    "correctIndex": 1,
    "explanation": "La configuration racine réduit la duplication entre membres, tandis que la découverte de la configuration la plus proche continue de s'appliquer.",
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
    "question": "La commande de tâche `deno lint && deno fmt --check` échoue au lint. Que devient la partie fmt ?",
    "options": [
      "Les deux s'exécutent toujours, quoi qu'il arrive",
      "Fmt s'exécute automatiquement en premier",
      "La tâche réessaie le lint trois fois",
      "Elle ne s'exécute pas, car && court-circuite en cas de code de sortie non nul"
    ],
    "correctIndex": 3,
    "explanation": "La sémantique shell de && s'applique : une commande en échec arrête la chaîne (le code de sortie se propage).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Un worker créé avec deno: { permissions: 'none' } tente Deno.readTextFile. Résultat ?",
    "options": [
      "PermissionDenied dans le worker",
      "Il hérite quand même de la lecture du parent",
      "Il lit via un proxy du thread principal",
      "Le worker n'est jamais créé"
    ],
    "correctIndex": 0,
    "explanation": "permissions: 'none' supprime toutes les capacités de ce worker.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "permissions"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Un fichier .env à la racine du projet contient `PORT=8080`, et main.ts fait Deno.env.get('PORT') lancé via deno run --allow-env. Résultat ?",
    "options": [
      "undefined ; .env n'est destiné qu'à Node",
      "Erreur : .env non autorisé",
      "'8080', car Deno charge automatiquement .env (sauf désactivation)",
      "'PORT=8080' en incluant la clé"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs .env chargées automatiquement alimentent l'environnement du processus.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "`deno check` sur un projet sain se termine avec quel code ?",
    "options": [
      "1",
      "0",
      "2",
      "Il affiche tous les fichiers et se termine avec 124"
    ],
    "correctIndex": 1,
    "explanation": "Le succès correspond au code 0 ; les échecs sont non nuls, ce qui convient pour bloquer en CI.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "`deno publish --dry-run` fait quoi ?",
    "options": [
      "Il déploie un serveur fictif",
      "Il supprime le paquet local",
      "Il publie sur npm au lieu de JSR",
      "Il lance les vérifications de publication et montre ce qui serait publié, sans téléverser"
    ],
    "correctIndex": 3,
    "explanation": "Le mode dry-run valide et prévisualise une publication en toute sécurité avant de s'y engager.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "cli-tooling"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "La pile d'un test en échec montre util.ts ligne 12, mais le bogue est à la ligne 3 de main.ts qui l'appelle. La trace indique…",
    "options": [
      "L'exception a été levée à util.ts:12, appelé depuis main.ts:3",
      "Seul main.ts compte",
      "Les numéros de ligne sont des décalages du JS dépouillé",
      "Les traces TypeScript sont fabriquées"
    ],
    "correctIndex": 0,
    "explanation": "Suivez la pile de la trame la plus interne vers l'extérieur pour trouver le site d'appel.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Un script définit un setInterval de 60 s et atteint la fin du code de niveau supérieur. Comportement du processus ?",
    "options": [
      "Il s'arrête immédiatement après le code de niveau supérieur",
      "Il s'arrête après 1 s par défaut",
      "Il reste actif et déclenche l'intervalle jusqu'à être tué/effacé, car un temporisateur en attente occupe la boucle",
      "Le unref de style Node est automatique"
    ],
    "correctIndex": 2,
    "explanation": "Les temporisateurs/sockets actifs sont du travail en attente qui empêche la sortie naturelle.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "web-apis"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "`deno check main.ts` se termine avec 1 à cause d'une erreur de type. `deno run main.ts` (même fichier) ferait…",
    "options": [
      "Se terminer aussi avec 1 avant l'exécution",
      "Exécuter quand même le programme, car run ordinaire supprime les types sans vérification complète",
      "Ne jamais exécuter de .ts sans check réussi",
      "Demander de corriger les types"
    ],
    "correctIndex": 1,
    "explanation": "Séparation entre run et check : check est le garde-fou, run est l'exécution.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "typescript"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Le réseau est indisponible mais les dépendances ont été mises en cache. `deno run main.ts`…",
    "options": [
      "Échoue toujours hors ligne",
      "Ne retélécharge que les en-têtes",
      "Nécessite des exemptions --allow-net",
      "Fonctionne depuis le cache pour les modules déjà téléchargés"
    ],
    "correctIndex": 3,
    "explanation": "Les graphes en cache s'exécutent hors ligne ; les nouveaux specifiers non mis en cache échoueraient.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Lancer `deno test` à la racine du workspace découvre…",
    "options": [
      "Les tests dans tous les membres du workspace (sous réserve de la configuration/des exclusions)",
      "Uniquement les fichiers *_test.ts au niveau racine",
      "Les tests uniquement dans le premier membre",
      "Rien ; les workspaces désactivent la découverte"
    ],
    "correctIndex": 0,
    "explanation": "Les invocations à la racine couvrent le graphe du workspace ; les membres peuvent aussi être lancés individuellement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "testing"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Un programme tourne avec `--allow-net=api.example.com` et fetch `https://other.example.com/data`. Que se passe-t-il ?",
    "options": [
      "Le fetch réussit, car --allow-net avec une valeur autorise tous les hôtes",
      "La liste d'hôtes n'affecte que les serveurs, pas fetch",
      "Le fetch échoue avec une erreur de permission, car cet hôte n'est pas autorisé",
      "La requête est automatiquement redirigée vers api.example.com"
    ],
    "correctIndex": 2,
    "explanation": "La permission réseau limitée à des hôtes n'autorise que les hôtes listés ; les autres sont refusés.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "`const mod = await import('./lazy.ts'); console.log(typeof mod.default);` — quand lazy.ts est-il chargé ?",
    "options": [
      "À l'analyse, avant l'exécution de tout code de niveau supérieur",
      "Quand l'appel import() dynamique s'exécute, pas au premier démarrage du fichier",
      "Uniquement si --allow-net est passé",
      "Jamais, les imports dynamiques ne sont pas pris en charge dans Deno"
    ],
    "correctIndex": 1,
    "explanation": "import() dynamique charge le module à la demande, ce qui permet le découpage de code et le chargement paresseux.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Dans un workspace, un dossier membre a son propre deno.json avec des tâches et la racine a aussi un deno.json. Lancer `deno task build` dans le dossier membre utilise quelles tâches ?",
    "options": [
      "Toujours les tâches du deno.json racine, les tâches du membre sont ignorées",
      "Les deux ensembles fusionnés, la racine l'emportant en cas de conflit",
      "Une erreur, car deux fichiers deno.json ne peuvent pas coexister",
      "Les tâches du deno.json le plus proche (celles du membre), la configuration du workspace s'appliquant selon les règles de découverte de Deno"
    ],
    "correctIndex": 3,
    "explanation": "La découverte de configuration utilise le deno.json le plus proche, et les workspaces superposent volontairement la configuration des membres.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Un projet a un package.json avec `\"scripts\": { \"test\": \"echo hi\" }\"`. Lancer `deno task test` fait quoi ?",
    "options": [
      "Il exécute la commande du script de package.json",
      "Il fait une erreur, car les tâches ne viennent que de deno.json",
      "Il lance deno test sur les fichiers *_test.ts",
      "Il convertit d'abord le projet en deno.json"
    ],
    "correctIndex": 0,
    "explanation": "deno task prend aussi en charge les scripts de package.json, ce qui facilite la migration depuis des projets Node.",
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
    "question": "Un gestionnaire fait `return new Response(null, { status: 204 })`. Que reçoit le client ?",
    "options": [
      "Un 200 avec le corps 'null'",
      "Une charge utile d'erreur JSON automatique",
      "204 No Content avec un corps vide",
      "Une redirection vers /"
    ],
    "correctIndex": 2,
    "explanation": "Le statut 204 signifie aucun contenu ; un corps null produit exactement cela.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Un fetch vers un hôte absent de --allow-net=example.com lève quel type d'erreur ?",
    "options": [
      "Une réponse HTTP 403 de l'hôte",
      "Une erreur de permission (NotAllowedError/PermissionDenied) avant l'envoi de toute requête",
      "Uniquement une TypeError DNS",
      "Il utilise silencieusement un proxy"
    ],
    "correctIndex": 1,
    "explanation": "Les vérifications de permission ont lieu localement d'abord : les hôtes non autorisés n'atteignent jamais le réseau.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "`const bytes = await Deno.readFile('./img.png'); console.log(bytes instanceof Uint8Array)` imprime quoi ?",
    "options": [
      "false ; il renvoie une chaîne",
      "false ; il renvoie un Blob",
      "Il imprime le texte décodé de l'image",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "readFile renvoie les octets bruts sous forme de Uint8Array ; readTextFile est la variante chaîne.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "`new URLSearchParams('a=1&b=two').get('b')` renvoie quoi ?",
    "options": [
      "'two'",
      "'b=two'",
      "null",
      "['two']"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams analyse les chaînes de requête en accès clé/valeur.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Comment exécuter uniquement les tests dont le nom correspond à un motif ?",
    "options": [
      "deno test --only-name adds",
      "grep dans le fichier de test",
      "deno test --filter 'adds' (filtre par sous-chaîne/expression régulière du nom)",
      "Définir uniquement la variable d'environnement DENO_FILTER"
    ],
    "correctIndex": 2,
    "explanation": "--filter sélectionne les tests par nom, ce qui accélère les exécutions ciblées.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Un fichier a du code mal espacé et on lance `deno lint file.ts` (sans option de correction). Le fichier sur disque ensuite est…",
    "options": [
      "Reformaté automatiquement",
      "Inchangé ; lint signale uniquement des diagnostics",
      "Supprimé si lint échoue",
      "Converti en .js"
    ],
    "correctIndex": 1,
    "explanation": "Lint ne réécrit pas le formatage ; c'est le travail de deno fmt.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "`deno task` (sans arguments) dans un projet avec les tâches dev/build/test imprime quoi ?",
    "options": [
      "Lance dev immédiatement",
      "Une erreur signalant l'absence de deno.json",
      "Le contenu de deno.lock",
      "Une liste des noms de tâches définies"
    ],
    "correctIndex": 3,
    "explanation": "deno task sans argument sert à découvrir/lister les tâches.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "`worker.terminate()` pendant que le worker calcule fait quoi ?",
    "options": [
      "Arrête immédiatement le thread worker",
      "Met en file un message de fin gracieuse",
      "Redémarre le worker",
      "Ferme le thread principal"
    ],
    "correctIndex": 0,
    "explanation": "terminate() est brutal : le worker s'arrête immédiatement sans terminer le travail en cours.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "`Deno.env.has('MISSING')` quand MISSING n'est pas défini renvoie…",
    "options": [
      "undefined",
      "Il lève NotFound",
      "false",
      "Une chaîne vide"
    ],
    "correctIndex": 2,
    "explanation": "has() est le test booléen de présence ; get() renvoie undefined pour une variable absente.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Le fichier JS add.js contient `// @ts-check` et réassigne une variable chaîne à un nombre. `deno check add.js` fait quoi ?",
    "options": [
      "Ignore toujours les fichiers .js",
      "Signale une erreur de type pour ce fichier",
      "Fait une erreur car @ts-check n'existe que dans Node",
      "Exécute add.js"
    ],
    "correctIndex": 1,
    "explanation": "Le pragma @ts-check soumet un fichier JS à la vérification.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Ajouter une dépendance avec `deno add jsr:@std/async` met à jour quoi ?",
    "options": [
      "Uniquement les dépendances de package.json",
      "Une installation npm globale",
      "node_modules/.bin",
      "Les imports/dépendances de deno.json et le lockfile avec le specifier jsr: résolu"
    ],
    "correctIndex": 3,
    "explanation": "deno add gère automatiquement deno.json (ou package.json dans les projets npm) et le verrouillage.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "L'import d'un module échoue avec 'Cannot find module https://...' hors ligne après un vidage du cache. Première commande de diagnostic ?",
    "options": [
      "deno info main.ts pour inspecter la résolution et l'état du cache",
      "deno fmt main.ts",
      "deno publish --dry-run",
      "Ajouter --allow-all"
    ],
    "correctIndex": 0,
    "explanation": "Info révèle ce que Deno a résolu et où il a cherché, en distinguant les problèmes de réseau et de specifier.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "modules-and-imports"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "`const out = await new Deno.Command('echo', { args: ['hi'] }).output(); console.log(new TextDecoder().decode(out.stdout).trim())` sous --allow-run imprime…",
    "options": [
      "Il lève une erreur car Command a été supprimé dans Deno 2",
      "Il imprime le code de sortie 0",
      "hi",
      "Il nécessite --allow-all"
    ],
    "correctIndex": 2,
    "explanation": "Deno.Command est l'API sous-processus actuelle ; output() se résout avec status/stdout/stderr.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "`deno cache main.ts` avant un déploiement fait quoi ?",
    "options": [
      "Exécute le code de niveau supérieur de main.ts",
      "Pré-télécharge le graphe de dépendances de main.ts dans le cache",
      "Vérifie uniquement les types",
      "Démarre brièvement le serveur"
    ],
    "correctIndex": 1,
    "explanation": "Amorcer le cache évite les téléchargements au premier lancement dans les déploiements restreints/hors ligne.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "`deno vendor` puis l'exécution avec une configuration vendored de style --offline fait que l'application repose sur…",
    "options": [
      "Le cache global encore",
      "Le registre npm à l'exécution",
      "Les serveurs JSR",
      "Les copies du répertoire vendor/ au lieu du réseau/cache"
    ],
    "correctIndex": 3,
    "explanation": "La vendoring déplace le source des dépendances dans le dépôt pour des constructions hermétiques.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Le deno.json d'un membre remplace fmt lineWidth différemment de la racine. Lancer deno fmt dans le membre utilise…",
    "options": [
      "Les réglages fmt du membre (les plus proches)",
      "Toujours les réglages de la racine",
      "Une fusion prenant la plus grande largeur",
      "Une erreur en cas de configuration conflictuelle"
    ],
    "correctIndex": 0,
    "explanation": "La configuration la plus proche l'emporte pour le contexte de projet du fichier.",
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
    "question": "`Deno.permissions.request({ name: 'env' })` est appelé dans un terminal sans flag --allow-env. Que peut-il se passer ?",
    "options": [
      "Il se résout toujours à granted",
      "Il lève toujours une TypeError",
      "Il demande à l'utilisateur, et ne se résout à granted que s'il approuve",
      "Il modifie deno.json pour ajouter la permission définitivement"
    ],
    "correctIndex": 2,
    "explanation": "request() peut inviter l'utilisateur dans une session interactive ; la réponse dépend de l'utilisateur, et dans les exécutions non interactives elle peut se résoudre à denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "`console.log(import.meta.resolve('./worker.ts'))` dans /home/app/main.ts imprime quel type de valeur ?",
    "options": [
      "La chaîne relative './worker.ts' inchangée",
      "Une chaîne d'URL de fichier absolue telle que 'file:///home/app/worker.ts'",
      "Un objet Blob contenant le fichier",
      "Le contenu de worker.ts"
    ],
    "correctIndex": 1,
    "explanation": "import.meta.resolve renvoie l'URL absolue entièrement résolue d'un specifier relatif au module courant.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "`deno fmt` formate un fichier .ts, mais un fichier reste non formaté. Une cause probable côté deno.json est…",
    "options": [
      "deno.json ne peut pas affecter le formatage",
      "Fmt ne formate que les fichiers listés sous tasks",
      "Le fichier a besoin de --allow-read pour être formaté par la CLI elle-même",
      "Le chemin du fichier est exclu via fmt.exclude ou une exclusion de type .gitignore/.denoignore"
    ],
    "correctIndex": 3,
    "explanation": "Les réglages d'exclusion dans deno.json (fmt.exclude) et les fichiers ignore contrôlent quels fichiers deno fmt touche.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Le code requiert un paquet npm CommonJS qui utilise require() en interne. Sous Deno, cela fonctionne généralement parce que…",
    "options": [
      "La couche npm de Deno prend en charge le chargement des paquets CJS (y compris leurs appels require) via son implémentation de compatibilité",
      "Deno réécrit require en import au niveau source",
      "Les paquets CJS ne peuvent jamais fonctionner dans Deno",
      "L'utilisateur doit ajouter --allow-all pour que CJS se charge"
    ],
    "correctIndex": 0,
    "explanation": "La compatibilité npm de Deno gère les paquets CommonJS, bien que les permissions pour ce que fait le paquet s'appliquent toujours.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "permissions"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "`const server = Deno.serve(...); console.log(server.addr.port); await server.shutdown();` — que fait shutdown ?",
    "options": [
      "Il supprime la fonction gestionnaire",
      "Il ferme uniquement la requête courante",
      "Il arrête gracieusement le serveur pour permettre au processus de se terminer (après avoir drainé les requêtes traitées selon sa sémantique)",
      "Il redémarre le serveur sur un nouveau port"
    ],
    "correctIndex": 2,
    "explanation": "shutdown() ferme le serveur en écoute, ce que les tests utilisent couramment pour nettoyer avant de se terminer.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "testing"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Comment lire une réponse fetch en JSON ?",
    "options": [
      "const data = (await fetch(url)).body.json synchrone",
      "const data = await (await fetch(url)).json();",
      "JSON.parse(await fetch(url))",
      "res.json est une propriété, aucun appel nécessaire"
    ],
    "correctIndex": 1,
    "explanation": "json() est une méthode asynchrone de Response qui consomme et analyse le corps.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Diriger un flux de fichier vers stdout avec `await file.readable.pipeTo(Deno.stdout.writable)` sous --allow-read fait quoi ?",
    "options": [
      "Imprime uniquement le nom du fichier",
      "Nécessite --allow-write pour stdout",
      "Lève une erreur car Deno.stdout n'a pas de flux inscriptible",
      "Copie le contenu du fichier vers stdout morceau par morceau"
    ],
    "correctIndex": 3,
    "explanation": "Deno.stdout.writable est un WritableStream, donc la tuyauterie de flux web fonctionne directement.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "web-apis"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "`console.log(typeof crypto.randomUUID())` dans Deno imprime quoi ?",
    "options": [
      "string",
      "undefined ; Web Crypto a besoin d'un flag unstable",
      "function",
      "un objet nécessitant des permissions"
    ],
    "correctIndex": 0,
    "explanation": "crypto.randomUUID est un global standard qui renvoie une chaîne.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "environment"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Dans un test, `assertThrows(() => { throw new Error('x'); })` réussit quand…",
    "options": [
      "Le callback revient normalement",
      "L'erreur est imprimée sur la console",
      "Le callback lève une erreur (toute erreur par défaut), et il échoue si rien n'est levé",
      "assertThrows ne vérifie que les valeurs de retour"
    ],
    "correctIndex": 2,
    "explanation": "assertThrows vérifie le comportement de levée ; l'absence d'exception est un échec.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "jsr-publishing"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "deno.json définit l'option fmt lineWidth 100. Lancer alors `deno fmt`…",
    "options": [
      "Ignore le réglage ; la largeur est fixe à 80",
      "Coupe les longues lignes selon la largeur configurée là où le formateur l'applique",
      "Définit le port du serveur HTTP",
      "Modifie les délais des tests"
    ],
    "correctIndex": 1,
    "explanation": "Les options fmt de deno.json (lineWidth, indentWidth, quotes, semiColons) pilotent le formateur.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Une tâche de build a besoin de deux étapes : `deno build ...` puis echo. Une composition correcte est…",
    "options": [
      "Un champ spécial de tableau multi-commandes",
      "Une seule commande est toujours autorisée par tâche",
      "Les tâches doivent être des fichiers .ts",
      "\"build\": \"deno run build.ts && echo done\" (chaînage shell dans une seule chaîne de commande)"
    ],
    "correctIndex": 3,
    "explanation": "Les chaînes de tâches sont des scripts shell ; enchaînez les commandes avec && ou ;.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "À l'intérieur d'un worker, `self.close()` fait quoi ?",
    "options": [
      "Termine sa propre portée/exécution du worker (le thread worker se termine)",
      "Ferme le processus principal",
      "Ferme les écouteurs du parent",
      "Termine tous les workers"
    ],
    "correctIndex": 0,
    "explanation": "self.close() arrête ce worker depuis l'intérieur, à la manière de quitter son script.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "`Deno.env.set('X','1'); Deno.env.get('X')` sous --allow-env imprime…",
    "options": [
      "undefined ; set n'affecte pas get",
      "Il lève une erreur car env est en lecture seule",
      "'1'",
      "'X'"
    ],
    "correctIndex": 2,
    "explanation": "set modifie l'environnement du processus et get l'observe.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Importer untyped.js depuis TS avec `// @ts-types='./add.d.ts'` au-dessus de l'import fait que le vérificateur…",
    "options": [
      "Supprime automatiquement les types de add.js",
      "Utilise les déclarations de add.d.ts pour cet import",
      "Télécharge toujours les types depuis npm",
      "Nécessite --allow-read au moment du check dans tous les cas"
    ],
    "correctIndex": 1,
    "explanation": "@ts-types pointe le vérificateur vers les déclarations d'un module non typé.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Un module publié utilise un import relatif sans extension './util' (sans .ts). Résultat à la publication/au check ?",
    "options": [
      "La publication le réécrit automatiquement en ./util.ts",
      "JSR complète les extensions au moment du service",
      "Seuls les éditeurs des consommateurs avertissent",
      "Il échoue à la validation de type/publication, car les specifiers Deno exigent de vraies extensions"
    ],
    "correctIndex": 3,
    "explanation": "Les imports relatifs sans extension cassent la résolution de modules Deno et les contrôles de publication les détectent.",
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
    "question": "Un rapport de couverture montre une branche à 0 % avec des lignes jamais exécutées. Meilleure étape suivante ?",
    "options": [
      "Ajouter un test exerçant cette branche (ou supprimer le code mort si elle est vraiment inaccessible)",
      "Ajouter --allow-all pour que les lignes s'exécutent",
      "Lancer deno fmt pour exécuter les lignes",
      "Ignorable ; la couverture affecte la vitesse d'exécution"
    ],
    "correctIndex": 0,
    "explanation": "Les lignes non couvertes indiquent des tests manquants ou du code mort à traiter.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Le code utilise une API nécessitant --unstable-kv sans le flag. Résultat typique ?",
    "options": [
      "Cela fonctionne silencieusement, car les flags unstable sont cosmétiques",
      "Cela s'active automatiquement dans deno.json",
      "Une erreur d'exécution/de type indiquant que la fonctionnalité unstable n'est pas activée",
      "Il retombe sur localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Les surfaces unstable sont gardées ; activez-les via le flag ou le tableau unstable de deno.json par fonctionnalité.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "`deno init my-app` crée my-app contenant typiquement…",
    "options": [
      "Uniquement un README",
      "deno.json, un point d'entrée principal (main.ts) et un stub de test tel que main_test.ts",
      "node_modules et package-lock.json",
      "Un binaire compilé"
    ],
    "correctIndex": 1,
    "explanation": "Init génère l'agencement de démarrage standard pour un deno run/test immédiat.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "deno-json"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "L'URL d'une dépendance renvoie un contenu différent sous le même specifier sans changement du lockfile. Comment Deno détecte-t-il cela ?",
    "options": [
      "Il échange silencieusement le contenu",
      "Il ne compare que les horodatages",
      "Cela ne compte qu'en mode --frozen",
      "Les hachages d'intégrité du lockfile ne correspondent plus et Deno fait une erreur/refuse jusqu'à mise à jour"
    ],
    "correctIndex": 3,
    "explanation": "Les hachages du lockfile protègent contre les changements silencieux en amont des specifiers épinglés.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Le lockfile racine existe mais un membre ajoute une nouvelle dépendance jsr: via deno add dans le membre. La mise à jour du lockfile atterrit dans…",
    "options": [
      "Le deno.lock de la racine du workspace",
      "Un nouveau packages/<member>/deno.lock",
      "package-lock.json",
      "Nulle part avant la publication"
    ],
    "correctIndex": 0,
    "explanation": "Le verrouillage du workspace est centralisé à la racine.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "À quoi servent --allow-env, --allow-run et --allow-sys ?",
    "options": [
      "Ils contrôlent uniquement la version Deno affichée par --version",
      "Ils activent la vérification stricte TypeScript",
      "Ils donnent respectivement accès aux variables d'environnement, au lancement de sous-processus et aux informations système",
      "Ils sont requis avant que tout JavaScript puisse s'exécuter"
    ],
    "correctIndex": 2,
    "explanation": "Chaque capacité est distincte : --allow-env pour Deno.env, --allow-run pour Deno.Command et les processus enfants, et --allow-sys pour des détails système tels que uid et hostname.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quand Deno télécharge-t-il et met-il en cache les modules distants ?",
    "options": [
      "Uniquement pendant `deno publish`",
      "À la demande lors de leur premier import (ou via deno cache), en les stockant dans le cache local de modules",
      "Jamais ; chaque exécution retélécharge tout sans cache",
      "Uniquement si le module figure dans package.json"
    ],
    "correctIndex": 1,
    "explanation": "Deno met en cache les modules téléchargés afin que les exécutions ultérieures soient rapides et puissent même fonctionner hors ligne pour le code en cache.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "À quoi sert deno.lock et comment est-il normalement maintenu ?",
    "options": [
      "Il est édité à la main pour changer les versions",
      "Il stocke le JavaScript compilé en sortie",
      "Il remplace entièrement deno.json",
      "Il épingle les versions de dépendances résolues ; Deno le crée et le met à jour automatiquement plutôt qu'à la main"
    ],
    "correctIndex": 3,
    "explanation": "Le lockfile enregistre les résolutions exactes pour des installations reproductibles ; laissez Deno le gérer au lieu de l'éditer manuellement.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Comment les paquets @types sont-ils utilisés dans Deno pour les paquets npm non typés ?",
    "options": [
      "Via des annotations @ts-types ou en ajoutant le paquet @types comme dépendance quand node_modules est utilisé",
      "Les paquets @types sont interdits dans Deno",
      "Les types viennent uniquement de JSR",
      "Deno génère automatiquement les types pour chaque paquet npm"
    ],
    "correctIndex": 0,
    "explanation": "Pour les paquets npm sans types fournis, l'annotation @ts-types=\"npm:@types/<pkg>\" ou l'ajout de @types comme dépendance fournit les typages.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "typescript"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Que recommande Deno, du temps de `deno serve`, pour les serveurs autonomes par rapport à Deno.serve ?",
    "options": [
      "deno serve est le seul moyen d'exécuter un serveur",
      "Deno.serve est déprécié au profit de node:http uniquement",
      "Deno moderne préfère écrire des gestionnaires Deno.serve explicites dans le code ; le runtime fournit l'API serveur plutôt qu'une commande serveur séparée pour la logique d'application",
      "Les serveurs doivent être écrits dans un framework tel que Fresh"
    ],
    "correctIndex": 2,
    "explanation": "Deno.serve est le moyen de première classe pour construire des serveurs HTTP dans Deno 2, les frameworks s'appuyant sur lui.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "cli-tooling"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Comment Deno gère-t-il les connexions WebSocket côté client ?",
    "options": [
      "Uniquement via les paquets node:ws",
      "Avec l'API WebSocket globale standard, contrôlée par --allow-net",
      "Les WebSockets sont réservés aux serveurs dans Deno",
      "Ils nécessitent --allow-run"
    ],
    "correctIndex": 1,
    "explanation": "WebSocket est une API de la plateforme web dans Deno et, comme fetch, a besoin de la permission réseau.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Comment vérifier si un chemin existe sans le lire dans Deno ?",
    "options": [
      "L'API synchrone booléenne Deno.exists(path) est le moyen principal",
      "stat renvoie toujours false pour les fichiers manquants sans lever d'erreur",
      "Vérifier l'existence nécessite --allow-run",
      "Essayez Deno.stat(path) et attrapez NotFound, ou utilisez des assistants d'accès asynchrones quand ils sont disponibles"
    ],
    "correctIndex": 3,
    "explanation": "stat lève NotFound pour les chemins manquants ; le motif exists-via-stat le gère. Notez que Deno.existsSync existe mais le style asynchrone est préféré.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Que renvoie crypto.randomUUID() dans Deno ?",
    "options": [
      "Une chaîne UUID aléatoire RFC 4122 version 4 issue de l'API Web Crypto",
      "Un id entier séquentiel",
      "Un hachage du seul horodatage courant",
      "Une valeur nécessitant --allow-env"
    ],
    "correctIndex": 0,
    "explanation": "Web Crypto est disponible sans permissions et fournit randomUUID et la cryptographie subtle.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "environment"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Que vérifient par défaut les assainisseurs de Deno.test ?",
    "options": [
      "Uniquement l'utilisation mémoire",
      "Le contenu du trafic réseau",
      "Les ops, temporisateurs et ressources fuitées après un test, en les signalant comme erreurs sauf si les options d'assainissement s'y soustraient",
      "Les erreurs de type"
    ],
    "correctIndex": 2,
    "explanation": "Les assainisseurs de ressources/ops/temporisateurs attrapent les poignées fuitées (intervalles, fichiers ouverts, ops en attente) qui bloqueraient ou corrompraient les tests ultérieurs.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "runtime-core"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Comment deno lint et deno fmt traitent-ils les fichiers exclus dans deno.json ?",
    "options": [
      "Les fichiers exclus provoquent une erreur",
      "Les chemins exclus sont ignorés par la commande respective",
      "Les exclusions n'affectent que deno check",
      "deno fmt formate quand même les fichiers exclus"
    ],
    "correctIndex": 1,
    "explanation": "fmt.exclude / lint.exclude (et les fichiers ignore) laissent intacts le code généré ou vendored.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Avec quel environnement les tâches deno s'exécutent-elles ?",
    "options": [
      "Un --allow-all automatique pour deno run dans les tâches",
      "Les variables de .env ne sont chargées que par les tâches, jamais par run",
      "Les tâches s'exécutent sans permissions",
      "L'environnement shell courant plus le contexte du projet ; les flags/permissions pour les commandes deno doivent figurer dans la commande de la tâche elle-même"
    ],
    "correctIndex": 3,
    "explanation": "Une tâche telle que \"deno run --allow-read main.ts\" doit énoncer ses propres flags ; les tâches n'accordent pas magiquement les permissions.",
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
    "question": "Quand un worker est-il approprié dans Deno ?",
    "options": [
      "Pour des calculs intensifs en CPU qui bloqueraient la boucle d'événements du thread principal",
      "Pour de simples requêtes HTTP (déjà asynchrones)",
      "Pour lire un petit fichier",
      "Chaque fois que le code est long, indépendamment du blocage"
    ],
    "correctIndex": 0,
    "explanation": "Les E/S asynchrones ne bloquent pas la boucle ; les workers justifient leur coût sur du calcul synchrone lourd.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Deno.env.get lève-t-il une erreur ou renvoie-t-il undefined pour une variable manquante ?",
    "options": [
      "Il lève toujours NotFound",
      "Il renvoie toujours une chaîne vide",
      "Il renvoie undefined pour les noms manquants (get renvoie string | undefined)",
      "Il renvoie 'null'"
    ],
    "correctIndex": 2,
    "explanation": "Les variables manquantes valent undefined via get() ; has() distingue la présence.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Où Deno place-t-il le JavaScript émis pour un fichier .ts qu'il exécute ?",
    "options": [
      "À côté du source en .js",
      "Dans son cache interne (voir deno info), pas à côté du source ; aucune sortie de type outDir n'est produite",
      "Dans dist/ par défaut",
      "Nulle part ; V8 exécute le TS directement"
    ],
    "correctIndex": 1,
    "explanation": "L'absence d'émission sur disque signifie aucun dossier dist à gérer pour les flux deno run ordinaires.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Qu'est-ce que le champ exports dans un deno.json publiable ?",
    "options": [
      "Les fichiers exclus de la publication",
      "Les noms de binaires npm",
      "Les déclarations de permissions",
      "Une correspondance des sous-chemins vers les fichiers points d'entrée que les consommateurs peuvent importer depuis le paquet"
    ],
    "correctIndex": 3,
    "explanation": "Exports définit la surface d'API publique ; les fichiers non exportés ne font pas partie du contrat du paquet.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "À quoi `deno info` sert-il pour déboguer des problèmes de modules ?",
    "options": [
      "Il montre les dépendances résolues, les emplacements du cache et le graphe de modules d'un fichier/script",
      "Il imprime des profils CPU",
      "Il lance la vérification de types",
      "Il liste les valeurs des variables d'environnement (y compris des secrets)"
    ],
    "correctIndex": 0,
    "explanation": "deno info diagnostique les problèmes de résolution/mise en cache qui causent souvent la confusion « module not found ».",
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
    "question": "À quoi servent Deno.version / les infos de build ?",
    "options": [
      "À remplacer les vérifications de permission",
      "À lire des variables d'environnement",
      "À la détection de fonctionnalités à l'exécution et aux rapports de bogues : les chaînes de version deno, v8 et typescript",
      "À analyser des URL"
    ],
    "correctIndex": 2,
    "explanation": "L'introspection de version aide à s'adapter aux différences de runtime entre les versions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "environment"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Que fait `deno bench` ?",
    "options": [
      "Il profile uniquement le CPU",
      "Il exécute les fonctions de benchmark enregistrées avec Deno.bench, avec vérification de types par défaut",
      "Il exécute les tests unitaires plus vite",
      "Il formate les fichiers de benchmark"
    ],
    "correctIndex": 1,
    "explanation": "Les benchmarks dans les fichiers *_test/bench sont exécutés/historisés via deno bench.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "testing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Peut-on épingler des versions dans les specifiers jsr:/npm: ?",
    "options": [
      "Les versions sont ignorées ; toujours la dernière",
      "L'épinglage nécessite package.json uniquement",
      "Seules les versions majeures peuvent apparaître",
      "Oui, par exemple jsr:@std/assert@1 ou npm:express@4 ; le lockfile épingle ensuite les résolutions exactes de correctifs"
    ],
    "correctIndex": 3,
    "explanation": "Les plages de specifiers expriment l'intention ; le lockfile fige les constructions exactes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "jsr-publishing"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Comment `deno task` se comporte-t-il dans le dossier d'un membre du workspace ?",
    "options": [
      "Il trouve le deno.json le plus proche (membre ou racine) et exécute les tâches de ce contexte",
      "Toujours les tâches de la racine, quel que soit le cwd",
      "Fait une erreur dans les membres",
      "Exécute les tâches de chaque membre"
    ],
    "correctIndex": 0,
    "explanation": "La découverte par configuration la plus proche rend naturels les flux par paquet.",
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
    "question": "Pourquoi --allow-all est-il déconseillé pour les applications normales ?",
    "options": [
      "Il est plus lent que les flags limités",
      "Il empêche les fichiers TypeScript de s'exécuter",
      "Il accorde toutes les permissions, supprimant la frontière de sécurité de Deno et le principe du moindre privilège",
      "Il n'est disponible que sous Windows"
    ],
    "correctIndex": 2,
    "explanation": "--allow-all (alias -A) se soustrait entièrement au modèle de permissions, donc un bogue ou une dépendance malveillante obtient un accès hôte sans restriction.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Que contrôle `export` dans un module Deno ?",
    "options": [
      "Si le fichier peut utiliser TypeScript",
      "Quels noms sont accessibles aux modules importateurs ; les liaisons non exportées restent privées au module",
      "Si le module a besoin de --allow-read",
      "L'ordre d'exécution des modules"
    ],
    "correctIndex": 1,
    "explanation": "Les modules ES encapsulent le code : seules les liaisons exportées sont visibles aux importateurs, ce qui rend les modules composables.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "jsr-publishing"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Que configurent les champs 'lint' et 'fmt' de deno.json ?",
    "options": [
      "Les flags de permission d'exécution",
      "Les ports du serveur HTTP",
      "Les seuils de couverture de test",
      "Les règles, exclusions et options de formatage pour `deno lint` et `deno fmt`"
    ],
    "correctIndex": 3,
    "explanation": "Les réglages de lint et de formatage à l'échelle du projet vivent dans deno.json afin que chaque contributeur et chaque exécution CI utilise le même style.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "lint-and-format"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Quelles sont les limites de Deno en matière de compatibilité Node ?",
    "options": [
      "Large mais incomplète : certains modules intégrés obscurs, addons natifs et comportements limites peuvent manquer ou être instables",
      "Le portage est garanti : chaque programme Node fonctionne sans changement",
      "Seul le module node:fs est pris en charge",
      "La compatibilité exige de transpiler tout d'abord le code"
    ],
    "correctIndex": 0,
    "explanation": "Deno couvre la plupart des API Node et de nombreux paquets npm, mais une compatibilité à 100 % n'est promise pour aucun cas limite.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "runtime-core"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Que se passe-t-il pour les autres requêtes si un gestionnaire Deno.serve ne renvoie jamais sa promesse Response ?",
    "options": [
      "Le serveur entier se fige pour toutes les requêtes",
      "Deno tue le processus au bout d'une seconde",
      "Cette requête reste en attente ; les autres requêtes peuvent toujours être traitées simultanément",
      "Le gestionnaire est automatiquement réessayé"
    ],
    "correctIndex": 2,
    "explanation": "Les gestionnaires sont asynchrones par requête : un gestionnaire en attente ne bloque que sa propre requête, pas le serveur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "fetch() peut-il suivre automatiquement les redirections ?",
    "options": [
      "Jamais ; les redirections lèvent toujours une erreur",
      "Oui par défaut (redirect: 'follow'), sous réserve de la permission déjà accordée pour l'origine",
      "Uniquement avec --allow-all",
      "Uniquement pour les redirections vers le même hôte dans Deno"
    ],
    "correctIndex": 1,
    "explanation": "fetch suit les redirections par défaut ; chaque étape reste sous la permission réseau.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Que font Deno.makeTempDir / makeTempFile ?",
    "options": [
      "Ils créent toujours des fichiers à la racine du projet",
      "Ils garantissent un nom de fichier fixe pour le partage",
      "Ils contournent la permission d'écriture",
      "Ils créent un répertoire/fichier temporaire au nom aléatoire, généralement sous le répertoire temp du système"
    ],
    "correctIndex": 3,
    "explanation": "Les assistants de fichiers temporaires donnent des chemins scratch sans collision pour les tests et le traitement, toujours sous les règles de permission d'écriture.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "testing"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "En quoi Deno.URL diffère-t-il de la manipulation de chemins en chaînes ?",
    "options": [
      "URL est l'analyseur d'URL WHATWG standard ; new URL('./x', import.meta.url) résout les specifiers relatifs",
      "Les chaînes URL sont toujours traitées comme des chemins système",
      "URL n'est disponible que dans les navigateurs",
      "Les URL relatives ne peuvent pas être résolues dans Deno"
    ],
    "correctIndex": 0,
    "explanation": "La résolution d'URL sous-tend les modules, les workers, le routage et fetch dans Deno.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "modules-and-imports"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Comment `deno test` gère-t-il les permissions pour le code de test ?",
    "options": [
      "Les tests s'exécutent toujours avec --allow-all",
      "Les permissions sont accordées automatiquement par test",
      "Avec les mêmes flags de permission passés à deno test, par exemple deno test --allow-read --allow-net",
      "Les fichiers de test ne peuvent utiliser ni fs ni le réseau du tout"
    ],
    "correctIndex": 2,
    "explanation": "Les tests sont des programmes Deno ordinaires pour les permissions ; passez les flags dont vos tests ont besoin.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "permissions"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Pourquoi lancer `deno lint` et `deno fmt --check` en CI ?",
    "options": [
      "La CI ne les lance que pour la documentation",
      "Pour imposer le style et attraper les problèmes avant la fusion, en faisant échouer la construction en cas de violation",
      "Le formatage est purement cosmétique, donc la CI ne le vérifie jamais",
      "Lint corrige automatiquement les erreurs de type"
    ],
    "correctIndex": 1,
    "explanation": "L'application en CI maintient la cohérence du code ; le mode --check de fmt échoue au lieu de réécrire.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "En quoi les tâches diffèrent-elles de `deno run` ?",
    "options": [
      "Ce sont des commandes identiques",
      "deno task compile TypeScript en JS",
      "deno run n'exécute que des tâches",
      "Les tâches sont des commandes de projet nommées (enveloppes build/test/dev) définies dans la configuration ; deno run exécute directement un script/module"
    ],
    "correctIndex": 3,
    "explanation": "Utilisez les tâches pour des flux de projet répétables en plusieurs étapes ; utilisez run pour des exécutions ponctuelles de script.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Comment un fichier worker est-il généralement référencé de manière portable dans Deno ?",
    "options": [
      "new Worker(new URL('./worker.ts', import.meta.url).href, { type: 'module' }) ou import.meta.resolve(...)",
      "new Worker('./worker.ts') relatif au worker dans tous les cas",
      "Un specifier nu résolu uniquement depuis les imports de deno.json",
      "Seules les URL https peuvent être des workers"
    ],
    "correctIndex": 0,
    "explanation": "La résolution basée sur URL relative au module courant est le motif fiable.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Quelles variables d'environnement affectent largement le comportement de Deno ?",
    "options": [
      "Seul PATH compte",
      "Les variables d'environnement ne peuvent pas affecter la CLI",
      "Exemples : DENO_DIR (cache), NO_COLOR, DENO_NO_PACKAGE_JSON, flags liés à la CI et bascules d'environnement de fonctionnalités unstable",
      "Toutes les variables DENO_* ne sont lues que par le code utilisateur"
    ],
    "correctIndex": 2,
    "explanation": "La CLI elle-même consulte plusieurs variables DENO_* pour le cache, la sortie et le comportement des fonctionnalités.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Comment Deno traite-t-il un tsconfig.json existant ?",
    "options": [
      "tsconfig.json provoque une erreur dans Deno",
      "Il le détecte automatiquement et l'utilise pour la vérification de types/le LSP, sauf si les compilerOptions de deno.json ont priorité",
      "Il doit être supprimé pour exécuter quoi que ce soit",
      "Tsconfig n'est lu que par les éditeurs, jamais par la CLI"
    ],
    "correctIndex": 1,
    "explanation": "Les tsconfigs existants facilitent la migration ; les options qui ne concernent que l'émission sont ignorées avec des avertissements.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "deno-json"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Les paquets JSR peuvent-ils dépendre de paquets npm et d'autres paquets JSR ?",
    "options": [
      "Les paquets JSR doivent être sans dépendances",
      "Seuls les paquets @std peuvent être des dépendances",
      "Les dépendances npm sont intégrées à la publication",
      "Oui ; les dépendances de deno.json peuvent inclure des specifiers jsr: et npm: résolus via le lockfile/la carte d'imports"
    ],
    "correctIndex": 3,
    "explanation": "Les paquets se composent : les paquets JSR peuvent dépendre d'autres paquets JSR et npm.",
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
    "question": "Comment les traces de pile dans Deno pointent-elles pour TypeScript ?",
    "options": [
      "Elles renvoient aux emplacements sources .ts (fichier et ligne) plutôt qu'au JS dépouillé",
      "Elles pointent toujours dans le JS du cache interne",
      "Les traces de pile sont désactivées pour TS",
      "Seuls des numéros de ligne sans noms de fichiers apparaissent"
    ],
    "correctIndex": 0,
    "explanation": "Le mapping source est intégré, donc les erreurs référencent directement vos lignes TypeScript.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Comment les sous-processus sont-ils lancés dans Deno moderne ?",
    "options": [
      "Uniquement via node:child_process et jamais via les API Deno",
      "Les sous-processus exigent --allow-all",
      "Avec Deno.Command (spawn/output asynchrones), remplaçant l'ancienne API Deno.run",
      "Deno.Command est uniquement synchrone"
    ],
    "correctIndex": 2,
    "explanation": "Deno.Command exécute les programmes sous --allow-run, en capturant status/stdout/stderr.",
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
    "question": "Comment les flags CLI globaux tels que --allow-read s'appliquent-ils dans `deno run --allow-read main.ts` ?",
    "options": [
      "Tous les --flags n'importe où appartiennent à Deno",
      "Les flags avant le nom du script configurent cette invocation ; les arguments après le script sont les arguments du programme",
      "Les flags après le script sont toujours des permissions d'exécution",
      "Les flags de permission doivent figurer dans deno.json"
    ],
    "correctIndex": 1,
    "explanation": "L'ordre compte : les flags de deno précèdent le point d'entrée ; le reste appartient à votre programme (Deno.args).",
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
    "question": "Que se passe-t-il avec `deno cache --reload` (ou --reload spécifique) ?",
    "options": [
      "Il supprime les fichiers sources",
      "Il efface uniquement les résultats de tests",
      "Il met à jour Deno lui-même",
      "Il force le retéléchargement/la re-résolution des modules au lieu d'utiliser les copies en cache"
    ],
    "correctIndex": 3,
    "explanation": "Reload est le remède aux caches obsolètes/corrompus ou lorsque l'amont a changé de façon inattendue.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "cli-tooling"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quand un workspace est-il superflu par rapport à un seul deno.json ?",
    "options": [
      "Pour les projets à un seul paquet, un deno.json ordinaire suffit ; les workspaces sont rentables avec plusieurs paquets interdépendants",
      "Toujours utiliser un workspace, même pour un seul fichier",
      "Les workspaces ne servent qu'aux projets npm",
      "Les projets uniques ne peuvent pas publier depuis des workspaces"
    ],
    "correctIndex": 0,
    "explanation": "Choisissez la structure selon le nombre de paquets : un paquet, une configuration ; de nombreux paquets, un workspace.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Comment les permissions se comportent-elles pour les modules distants importés ?",
    "options": [
      "Chaque module distant reçoit automatiquement --allow-all",
      "Les modules distants ne peuvent jamais utiliser les permissions",
      "Ils s'exécutent avec les permissions accordées au programme principal sur la ligne de commande, et non avec un ensemble complet distinct par module",
      "Les permissions doivent être réaccordées dans chaque fichier module"
    ],
    "correctIndex": 2,
    "explanation": "Les permissions Deno sont une propriété de l'invocation du processus ; les dépendances partagent l'ensemble accordé, ce qui explique l'importance des flags du moindre privilège.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "deno.jsonc peut-il être utilisé à la place de deno.json ?",
    "options": [
      "Non, les commentaires dans la configuration sont toujours une erreur",
      "Oui ; la variante .jsonc autorise les commentaires et les virgules finales",
      "Uniquement pour la configuration de publication",
      "Uniquement lorsque le projet n'a pas de tâches"
    ],
    "correctIndex": 1,
    "explanation": "Deno accepte deno.jsonc pour une configuration JSON avec commentaires, que de nombreuses équipes préfèrent pour la lisibilité.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Comment un gestionnaire peut-il renvoyer du JSON avec le bon type de contenu dans Deno.serve ?",
    "options": [
      "Response.json(obj) est le seul moyen possible",
      "En réglant Deno.serve en mode JSON",
      "Le type de contenu est toujours text/html dans Deno",
      "new Response(JSON.stringify(obj), { headers: { 'content-type': 'application/json' } })"
    ],
    "correctIndex": 3,
    "explanation": "Construisez une Response avec un corps chaîne JSON et un en-tête content-type application/json (Response.json() est un assistant pratique quand il est disponible).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Comment Deno traite-t-il les chemins qui sont des répertoires quand readTextFile est appelé dessus ?",
    "options": [
      "Il rejette/lève une erreur, car un répertoire n'est pas un fichier lisible",
      "Il renvoie une chaîne vide",
      "Il renvoie le listage du répertoire en texte",
      "Il lit le premier fichier à l'intérieur"
    ],
    "correctIndex": 0,
    "explanation": "Les incompatibilités de type (répertoire contre fichier) se manifestent par des erreurs plutôt que par des devinettes silencieuses.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "`deno test` vérifie-t-il les types par défaut ?",
    "options": [
      "Non, la vérification de types n'a jamais lieu dans les tests",
      "Uniquement avec le flag --check=test",
      "Oui, il vérifie les types des fichiers de test (utilisez --no-check pour sauter)",
      "Les erreurs de type sont toujours ignorées dans les tests"
    ],
    "correctIndex": 2,
    "explanation": "deno test lance le vérificateur sauf si --no-check est donné, comme deno bench.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Les tâches deno sont-elles disponibles dans les projets package.json uniquement ?",
    "options": [
      "Non ; deno.json est obligatoire pour les tâches",
      "Oui ; `deno task <script>` exécute les scripts de package.json",
      "Uniquement après conversion des scripts vers deno.json",
      "Les tâches de package.json nécessitent npm installé"
    ],
    "correctIndex": 1,
    "explanation": "Deno task lit à la fois les tâches deno.json et les scripts package.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Le code Deno peut-il définir lui-même des variables d'environnement avec Deno.env.set ?",
    "options": [
      "Jamais ; env est en lecture seule dans Deno",
      "Seuls les processus enfants peuvent voir les valeurs définies",
      "La définition exige --allow-write",
      "Oui quand --allow-env l'autorise, en affectant l'environnement du processus courant"
    ],
    "correctIndex": 3,
    "explanation": "Deno.env.set/delete modifient l'environnement du processus sous la même permission.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Qu'est-ce que le caractère slow types / la considération de documentation d'un paquet JSR à la publication ?",
    "options": [
      "La publication vérifie que les types sont assez rapides/explicites et génère la documentation selon les conventions JSR",
      "JSR interdit JSDoc",
      "La documentation n'est générée que dans l'éditeur",
      "La publication échoue si un fichier manque une section README"
    ],
    "correctIndex": 0,
    "explanation": "Les contrôles lint/docs de deno publish (y compris les slow types) aident les consommateurs à obtenir des paquets rapides et bien typés.",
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
    "question": "Que contient Deno.args ?",
    "options": [
      "Les flags CLI de deno lui-même (--allow-read, etc.)",
      "Les noms de variables d'environnement",
      "Les arguments de ligne de commande après le nom du script passé à deno run",
      "Le contenu du fichier de configuration"
    ],
    "correctIndex": 2,
    "explanation": "Les arguments après le point d'entrée sont des arguments d'application ; les propres flags de Deno figurent avant le script.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Comment les cartes d'imports interagissent-elles avec le lockfile ?",
    "options": [
      "Les cartes d'imports remplacent le verrouillage",
      "Les cartes d'imports choisissent les specifiers ; le lockfile enregistre ce que ces specifiers ont résolu",
      "Les versions verrouillées remplacent silencieusement les cartes d'imports",
      "Les deux doivent contenir des chaînes de version identiques"
    ],
    "correctIndex": 1,
    "explanation": "Cartes et lockfiles coopèrent : l'intention dans la configuration, l'exactitude dans le lock.",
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
    "question": "Quelle commande exécute correctement un script serveur qui doit lire un fichier de configuration, écouter sur le réseau et lire une variable d'environnement — et rien de plus ?",
    "options": [
      "deno run -A main.ts est la seule forme minimale correcte",
      "deno run --allow-all main.ts",
      "deno run --allow-read --allow-write --allow-run main.ts",
      "deno run --allow-read=config.json --allow-net --allow-env=PORT main.ts"
    ],
    "correctIndex": 3,
    "explanation": "Moindre privilège : limitez la lecture au fichier de configuration, autorisez le réseau pour l'écoute et autorisez uniquement la variable PORT.",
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
    "question": "Importer le même module via './a.ts' et via une URL de fichier absolue vers le même fichier donne combien d'instances de module ?",
    "options": [
      "Une instance, car Deno met les modules en cache par leur URL résolue",
      "Deux instances, une par orthographe",
      "Zéro instance jusqu'à l'utilisation du module",
      "Une par instruction import, quelle que soit l'URL"
    ],
    "correctIndex": 0,
    "explanation": "L'identité de module est indexée par l'URL résolue, donc des specifiers équivalents partagent une seule instance de module et son état.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Un projet a un package.json mais pas de deno.json. Où Deno peut-il encore trouver tâches et dépendances ?",
    "options": [
      "Nulle part ; Deno exige deno.json pour exécuter quoi que ce soit",
      "Uniquement depuis un dossier node_modules généré",
      "Depuis les scripts et dépendances de package.json, que Deno lit comme un projet compatible Node",
      "Depuis les tâches de tsconfig.json"
    ],
    "correctIndex": 2,
    "explanation": "Deno interopère avec les projets package.json : il y lit les scripts et les dépendances npm.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "`import path from 'node:path'; path.join('a','b')` sur POSIX imprime quoi ?",
    "options": [
      "a\\b sur toutes les plateformes",
      "a/b (la logique de séparateur de chemin de la plateforme de l'implémentation compatible Node)",
      "Une erreur car node:path n'est pas pris en charge",
      "La chaîne 'a'"
    ],
    "correctIndex": 1,
    "explanation": "node:path suit la sémantique de Node, en utilisant les règles de séparateur de la plateforme hôte.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Un gestionnaire renvoie `new Response('x', { headers: { 'x-custom': '1' } })`. Un client fetch vérifie res.headers.get('x-custom').",
    "options": [
      "Se résout à null ; les en-têtes personnalisés sont supprimés",
      "Lève une erreur car les en-têtes exigent --allow-env",
      "Se résout à 'x'",
      "Se résout à '1'"
    ],
    "correctIndex": 3,
    "explanation": "Les en-têtes définis sur la Response sont envoyés au client et lisibles via l'API Headers.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "`fetch(url, { signal })` où signal vient d'un AbortController sur lequel abort() a déjà été appelé — que se passe-t-il ?",
    "options": [
      "Le fetch rejette avec une AbortError et aucune requête ne se termine",
      "La requête est quand même envoyée",
      "Il se résout avec une Response de statut 0",
      "Il demande --allow-net"
    ],
    "correctIndex": 0,
    "explanation": "Un signal déjà avorté fait rejeter fetch immédiatement avec AbortError.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "`await Deno.remove('./tmp.txt')` sur un chemin inexistant, sans options force, fait quoi ?",
    "options": [
      "Réussit silencieusement",
      "Crée un fichier vide",
      "Rejette avec NotFound",
      "Supprime le répertoire parent"
    ],
    "correctIndex": 2,
    "explanation": "remove lève une erreur pour les chemins manquants, sauf si des sémantiques telles que recursive/force s'appliquent quand c'est pertinent.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Code : `const id = setInterval(() => console.log('tick'), 1000); clearInterval(id);` — combien de ticks s'impriment ?",
    "options": [
      "Un tick immédiatement",
      "Zéro, car l'intervalle est effacé avant de pouvoir se déclencher",
      "Des ticks pour toujours jusqu'à la fin du processus",
      "Il lève une erreur car clearInterval a besoin d'un id de timeout"
    ],
    "correctIndex": 1,
    "explanation": "Effacer avant l'écoulement du délai empêche tout callback.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "runtime-core"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Un fichier de test s'appelle sum.ts (sans suffixe _test) et contient des appels Deno.test. Un `deno test` ordinaire fait quoi avec lui ?",
    "options": [
      "Il exécute chaque fonction de test exportée",
      "Il renomme automatiquement le fichier",
      "Il fait une erreur sans --allow-all",
      "Il ne le découvre/ne l'exécute pas par défaut, car le nom de fichier ne correspond pas aux motifs de test"
    ],
    "correctIndex": 3,
    "explanation": "Renommez en sum_test.ts ou passez le fichier explicitement : `deno test sum.ts`.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "`deno lint --rules` (ou un listage équivalent) sert à…",
    "options": [
      "Voir les règles et tags de lint disponibles/activés",
      "Exécuter toutes les règles comme corrections",
      "Formater avec les règles de lint",
      "Lister les paquets npm"
    ],
    "correctIndex": 0,
    "explanation": "Inspecter les règles aide à configurer lint.tags/exclude dans deno.json.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Passage d'arguments supplémentaires : tâche deno.json `\"greet\": \"deno run greet.ts\"`, lancée comme `deno task greet -- world`. Greet reçoit…",
    "options": [
      "Rien ; les arguments supplémentaires sont ignorés avec une erreur",
      "Les arguments sont ajoutés au nom de la tâche",
      "Les arguments transmis après la commande de tâche (world comme argument)",
      "--world devient un flag de permission"
    ],
    "correctIndex": 2,
    "explanation": "deno task transmet les arguments finals à la commande sous-jacente.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Enregistrer self.onmessage APRÈS un await de délai de niveau supérieur dans un worker peut causer…",
    "options": [
      "Rien ; les messages sont mis en file indéfiniment",
      "Que des messages postés pendant le délai soient manqués, car aucun gestionnaire n'était encore enregistré",
      "Que le worker obtienne --allow-all",
      "Une livraison dupliquée"
    ],
    "correctIndex": 1,
    "explanation": "Enregistrez les gestionnaires avant le premier await dans les modules worker ; sinon des messages peuvent être perdus.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Lancer un enfant avec Deno.Command qui doit recevoir une variable : la voie habituelle est…",
    "options": [
      "L'enfant partage toujours l'objet Deno.env par référence",
      "Les variables d'environnement n'atteignent jamais les sous-processus",
      "Seul PATH est toujours hérité",
      "Passer les options env dans Command (env/envClear) — les processus enfants n'héritent pas automatiquement de chaque mutation Deno au-delà de l'héritage normal"
    ],
    "correctIndex": 3,
    "explanation": "Deno.Command accepte des cartes env et hérite par défaut de l'environnement du processus selon ses options.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "runtime-core"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Une propriété-paramètre de fonction `class P { constructor(private x: number) {} }` s'exécute sous deno run. Résultat ?",
    "options": [
      "Cela fonctionne, car Deno transpile les fonctionnalités TS qui affectent l'exécution",
      "Cela échoue : seule la syntaxe effaçable est autorisée",
      "Cela exige tsx dans Deno",
      "C'est silencieusement ignoré avec x undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les propriétés-paramètres génèrent du code de constructeur, que le transpileur de Deno gère.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Le code d'un paquet contient un `await Deno.readTextFile('./data.txt')` au niveau supérieur lisant un fichier relatif au dépôt. En import côté consommateur JSR, quel est le problème ?",
    "options": [
      "Les paquets JSR ne peuvent pas utiliser top-level await",
      "Lire des fichiers est interdit dans les paquets JSR",
      "Le chemin relatif se résout par rapport à l'emplacement du module du consommateur, pas par rapport aux fichiers embarqués dans le paquet",
      "Le fichier est automatiquement récupéré depuis JSR"
    ],
    "correctIndex": 2,
    "explanation": "Les paquets publiés doivent utiliser des ressources embarquées relatives à import.meta.url ou des chemins fournis par l'appelant, et non des hypothèses sur le cwd du consommateur.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Deux workers sont lancés pendant un débogage avec --inspect. Dans chrome://inspect, on s'attend à…",
    "options": [
      "Une seule cible fusionnée",
      "Des cibles inspectables séparées pour le principal et chaque worker",
      "Des workers masqués jusqu'à ce qu'ils envoient un message",
      "Une erreur car les workers ne peuvent pas être inspectés"
    ],
    "correctIndex": 1,
    "explanation": "Chaque thread worker est une cible de débogage V8 indépendante.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "workers"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "`console.log(Deno.version.deno)` imprime quelque chose comme…",
    "options": [
      "Un booléen true",
      "Uniquement la version V8",
      "Un objet nécessitant await",
      "La chaîne de version du runtime Deno, par exemple '2.x.x'"
    ],
    "correctIndex": 3,
    "explanation": "Deno.version expose les chaînes de version deno/v8/typescript.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "cli-tooling"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "`deno compile --output app main.ts` puis lancer ./app sur une machine sans Deno…",
    "options": [
      "Exécute le programme comme binaire autonome",
      "Échoue avec 'deno not found'",
      "Nécessite npm pour s'exécuter",
      "Ne fonctionne que sur le système de build, garanti portable"
    ],
    "correctIndex": 0,
    "explanation": "Compile embarque le runtime ; les binaires sont des artefacts propres à la plateforme.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Une carte d'imports associe 'react' à npm:react@18. Un `import React from 'react'` nu charge…",
    "options": [
      "Un dossier local nommé react",
      "Le paquet react de JSR sous le nom nu",
      "npm:react@18 via la carte",
      "Rien ; les noms nus ont besoin du préfixe jsr:/npm: dans le source"
    ],
    "correctIndex": 2,
    "explanation": "Les cartes d'imports existent précisément pour réécrire les specifiers nus vers des schémas concrets.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "modules-and-imports"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Application unique avec main.ts et sans dossiers packages/* : la forme de projet correcte la plus simple est…",
    "options": [
      "Un workspace avec des membres vides",
      "Un seul deno.json à la racine (aucun champ workspace nécessaire)",
      "package.json plus workspace.json",
      "Une division en deux membres par défaut"
    ],
    "correctIndex": 1,
    "explanation": "Évitez la cérémonie du workspace pour les projets à un seul paquet.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Appeler `Deno.writeTextFile('./out.txt','hi')` uniquement sous `--allow-read` produit quoi ?",
    "options": [
      "Le fichier est écrit car read implique write",
      "Le texte est imprimé sur stdout à la place",
      "Un nouveau répertoire nommé out.txt est toujours créé",
      "Une erreur PermissionDenied car la permission d'écriture est distincte de la lecture"
    ],
    "correctIndex": 3,
    "explanation": "Les opérations d'écriture exigent --allow-write en plus de toute permission de lecture.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "`import 'https://deno.land/std@0.224.0/fs/mod.ts'` en tête d'un script distant — que faut-il aussi pour qu'il se charge au premier lancement ?",
    "options": [
      "Un accès réseau pour le récupérer (et une mise en cache ensuite) ; lors d'une exécution hors ligne ultérieure, la copie en cache peut être utilisée",
      "Il a besoin de --allow-read car c'est un fichier distant",
      "Il ne fonctionne que s'il figure dans les dépendances de package.json",
      "Il est automatiquement embarqué dans le script"
    ],
    "correctIndex": 0,
    "explanation": "Les imports par URL distante sont récupérés sur le réseau à la première utilisation, puis servis depuis le cache de Deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "fetch-and-networking"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Après avoir ajouté `\"nodeModulesDir\": \"auto\"` à deno.json, qu'est-ce qui change pour les dépendances npm ?",
    "options": [
      "Les fichiers TypeScript sont émis dans node_modules",
      "package.json est supprimé automatiquement",
      "Deno maintient un répertoire node_modules local pour elles au lieu de son seul cache global",
      "Les imports npm: cessent de fonctionner"
    ],
    "correctIndex": 2,
    "explanation": "nodeModulesDir 'auto' fait créer et peupler à Deno un node_modules local, améliorant l'interopérabilité des outils avec les paquets npm.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Ajouter `\"dependencies\": { \"express\": \"^4\" }` à package.json et lancer le fichier avec Deno (sans npm install) — que se passe-t-il à l'import de 'express' ?",
    "options": [
      "Cela échoue jusqu'à ce que le développeur lance manuellement npm install dans tous les cas",
      "Deno résout le specifier nu depuis les dépendances de package.json et le récupère dans son cache/sa gestion node_modules",
      "Express est chargé depuis une installation npm globale",
      "Deno refuse d'exécuter les projets avec package.json"
    ],
    "correctIndex": 1,
    "explanation": "Deno gère lui-même les dépendances de package.json et met les paquets npm en cache sans exiger une étape npm install séparée dans les flux normaux.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Lancer un serveur avec `deno run main.ts` (sans flags) où main.ts appelle Deno.serve — que se passe-t-il au démarrage ?",
    "options": [
      "Il écoute silencieusement sur le port 8000",
      "Il invite à installer des paquets npm",
      "Il sert automatiquement des fichiers depuis le répertoire courant",
      "Il échoue avec une erreur de permission suggérant --allow-net"
    ],
    "correctIndex": 3,
    "explanation": "Lier un socket en écoute exige --allow-net ; sans lui le démarrage est refusé.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "permissions"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Dans un gestionnaire Deno.serve, `new URL(req.url).pathname` pour une requête vers https://localhost:8000/users/42 donne quoi ?",
    "options": [
      "'/users/42'",
      "'https://localhost:8000/users/42'",
      "'users/42' sans slash initial",
      "42 comme nombre"
    ],
    "correctIndex": 0,
    "explanation": "L'analyse d'URL sépare le pathname de l'origine et de la chaîne de requête, ce qui est la base d'un routage simple.",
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
    "question": "Lire des lignes d'un gros fichier de façon économe en mémoire se fait typiquement par…",
    "options": [
      "readTextFile et split('\\n') sur tout le contenu",
      "node:fs readFileSync de tout le fichier",
      "L'itération de morceaux/lignes via un lecteur de flux ou une itération asynchrone, en traitant chaque morceau",
      "fetch('file://...') puis .text()"
    ],
    "correctIndex": 2,
    "explanation": "Le traitement en flux/par lignes évite de charger tout le fichier en mémoire pour des entrées de 1 Go.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "`await new Promise(r => setTimeout(r, 10)); console.log('done')` — quand 'done' s'imprime-t-il ?",
    "options": [
      "Immédiatement, les temporisateurs sont ignorés par await",
      "Après environ 10 ms, une fois le temporisateur déclenché et la promesse résolue",
      "Jamais, setTimeout ne renvoie pas de promesse",
      "Uniquement avec --allow-env"
    ],
    "correctIndex": 1,
    "explanation": "Envelopper setTimeout dans une Promise est le motif sleep standard (le delay de std fait cela).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "`Deno.test({ name: 'slow', ignore: true }, fn)` — que devient ce test ?",
    "options": [
      "Fn s'exécute mais les échecs sont masqués",
      "Toute la suite fait une erreur",
      "Le test s'exécute uniquement en CI",
      "Il est listé comme ignoré/sauté et fn n'est pas exécutée"
    ],
    "correctIndex": 3,
    "explanation": "ignore: true marque le cas comme ignoré, utile pour des spécifications temporairement désactivées.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Un fichier .ts généré est sans cesse reformaté de façon indésirable. La correction dans deno.json consiste à…",
    "options": [
      "Ajouter son chemin/glob à fmt.exclude (et lint.exclude si nécessaire)",
      "Ajouter --allow-write à deno fmt (la CLI formate indépendamment des permissions du script)",
      "Le renommer en .js",
      "Supprimer deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Les exclusions protègent les fichiers générés ou tiers des reformatages intempestifs.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Projet package.json uniquement, script \"start\": \"deno run main.ts\". `deno task start`…",
    "options": [
      "Échoue en exigeant deno.json",
      "Exécute plutôt npm start",
      "Exécute cette commande de script package.json",
      "Convertit automatiquement start en tâche dans deno.json"
    ],
    "correctIndex": 2,
    "explanation": "Les scripts package.json sont de première classe pour deno task.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "npm-and-node-compat"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Le principal envoie un objet `{ n: 1 }` avec postMessage ; le worker mute evt.data.n = 99. L'objet d'origine du principal ensuite est…",
    "options": [
      "Muté à 99 car les objets sont partagés",
      "Inchangé ({ n: 1 }), car les messages sont clonés par structure",
      "Supprimé",
      "Gelé par le runtime"
    ],
    "correctIndex": 1,
    "explanation": "postMessage clone les données, donc les mutations ne fuient pas entre les threads (les transférables sont l'exception).",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "La CI doit utiliser un autre emplacement de cache. Définir DENO_DIR=/tmp/ci-cache avant `deno cache` fait que Deno…",
    "options": [
      "Change la racine du projet",
      "Ignore le lockfile",
      "Accorde --allow-all",
      "Stocke son cache de modules/npm sous /tmp/ci-cache"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR déplace le stockage du cache, ce que la CI utilise pour les stratégies de mise en cache.",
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
    "question": "compilerOptions.lib de deno.json inclut 'dom' pour du code partagé navigateur/Deno. Effet sur deno check ?",
    "options": [
      "Les globaux navigateur comme document deviennent typés aux côtés des types Deno selon les libs sélectionnées",
      "La lib dom rend toujours Deno.* indisponible",
      "Cela active automatiquement --allow-net",
      "Les réglages lib n'affectent que les fichiers de sortie émis"
    ],
    "correctIndex": 0,
    "explanation": "L'option lib sélectionne quelles bibliothèques de types globaux s'appliquent (par exemple dom + deno.ns).",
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
    "question": "Importer deux versions : `jsr:@std/assert@0` et `jsr:@std/assert@1` dans un même programme charge…",
    "options": [
      "Toujours une instance fusionnée unique",
      "Une erreur interdisant les majeurs mixtes",
      "Potentiellement deux instances de module distinctes (URL résolues différentes), donc une séparation instanceof/état peut se produire",
      "Uniquement silencieusement la version la plus récente"
    ],
    "correctIndex": 2,
    "explanation": "Les URL versionnées sont des modules distincts ; l'épinglage via lockfile/carte d'imports évite les duplications accidentelles.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Débogage `console.log` dans un gestionnaire de serveur : un gestionnaire de requête ne journalise rien parce que…",
    "options": [
      "console.log est désactivé dans Deno.serve",
      "Le gestionnaire ne tourne peut-être pas (mauvaise route/port) ou les logs vont sur le stdout du serveur que vous ne regardez pas",
      "Les gestionnaires doivent renvoyer les logs comme corps Response",
      "Deno met les logs en tampon indéfiniment"
    ],
    "correctIndex": 1,
    "explanation": "Vérifiez le routage et que vous regardez la sortie du processus serveur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "http-server"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Deux await de niveau supérieur se terminent, mais un serveur Deno.serve écoute. Fin du script ?",
    "options": [
      "Il se termine car les await sont finis",
      "Il se termine après avoir servi une requête",
      "Deno tue les serveurs inactifs après 5 s",
      "Il continue de tourner comme serveur jusqu'à extinction/interruption"
    ],
    "correctIndex": 3,
    "explanation": "Les serveurs en écoute sont par conception du travail en attente de longue durée.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "http-server"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "`deno test --no-check` saute…",
    "options": [
      "La vérification de types des fichiers de test, les exécutant directement",
      "Les vérifications de permission",
      "La découverte des tests",
      "La collecte de couverture"
    ],
    "correctIndex": 0,
    "explanation": "--no-check échange la sûreté contre la vitesse dans les exécutions de tests.",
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
    "question": "Après une édition manuelle de deno.lock vers un hachage bogus, un prochain deno run typiquement…",
    "options": [
      "Le répare silencieusement dans tous les cas",
      "Ignore le lockfile",
      "Produit une erreur à propos de l'intégrité du lockfile ou d'une discordance de résolution",
      "Supprime deno.json"
    ],
    "correctIndex": 2,
    "explanation": "N'éditez jamais le lockfile à la main ; régénérez-le via les commandes deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "`deno publish` dans un membre du workspace publie…",
    "options": [
      "Le workspace entier comme un seul paquet",
      "Ce paquet membre (avec son propre nom/version/exports dans son deno.json)",
      "Rien ; publication uniquement à la racine",
      "Tous les membres à la fois avec une seule version"
    ],
    "correctIndex": 1,
    "explanation": "Chaque membre publie indépendamment sous sa propre identité.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "jsr-publishing"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Un module exporte `export const x = 1` et déclare aussi `const y = 2` sans export. Un importateur fait `import * as m from './m.ts'`. Que vaut m.y ?",
    "options": [
      "2, car * importe tout",
      "Une erreur au moment de l'import dans tous les cas",
      "La chaîne 'y'",
      "undefined, car y n'a pas été exporté"
    ],
    "correctIndex": 3,
    "explanation": "Les imports d'espace de noms n'exposent que les liaisons exportées ; les déclarations non exportées restent privées.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Un addon natif Node (binaire .node) est importé par un paquet npm. Quelle est l'attente la plus sûre dans Deno ?",
    "options": [
      "Il peut échouer ou exiger une activation, car les addons natifs sont une frontière de compatibilité connue",
      "Il fonctionne toujours identiquement à Node",
      "Il est automatiquement recompilé pour Deno",
      "Il ne fonctionne qu'avec --unstable-ffi et rien d'autre"
    ],
    "correctIndex": 0,
    "explanation": "Les addons natifs font partie des zones où la compatibilité Node peut être incomplète, donc vérifiez avant de vous y fier.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "runtime-core"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "`const text = await (await fetch('https://example.com/missing')).text();` pour un 404 — l'await rejette-t-il ?",
    "options": [
      "Oui, fetch rejette sur 404",
      "Il se résout à null",
      "Non ; il se résout au texte du corps 404, et res.ok serait false",
      "Il lève TypeError pour des ressources manquantes"
    ],
    "correctIndex": 2,
    "explanation": "Les statuts d'erreur HTTP sont des fetch réussis au niveau réseau ; inspectez status/ok.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "http-server"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Exemple EventTarget : dispatcher `new Event('ready')` sur une cible avec addEventListener('ready', ...) — qu'est-ce qui s'exécute ?",
    "options": [
      "Les écouteurs ne s'exécutent qu'au tick suivant, toujours",
      "L'écouteur 'ready' enregistré, de façon synchrone pendant dispatchEvent",
      "Rien ; EventTarget n'existe que dans les navigateurs",
      "L'écouteur est enregistré comme invite de permission"
    ],
    "correctIndex": 1,
    "explanation": "dispatchEvent invoque de façon synchrone les écouteurs de ce type d'événement.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "workers"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "`deno fmt` sur un fichier markdown avec des blocs de code fait quoi aux blocs TS délimités (fenced) ?",
    "options": [
      "Il supprime les blocs de code",
      "Il exécute les blocs de code comme des tests",
      "Le markdown n'est jamais touché par fmt",
      "Il peut formater les blocs de code embarqués dans les fichiers markdown pris en charge"
    ],
    "correctIndex": 3,
    "explanation": "deno fmt formate le markdown et peut formater les blocs de code délimités à l'intérieur.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "testing"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Une boucle CPU tourne sur le thread principal pendant 5 secondes de mathématiques synchrones. Pendant ce temps, les temporisateurs et les callbacks fetch…",
    "options": [
      "Ne s'exécutent pas tant que la boucle ne cède/retourne pas, car la boucle d'événements est bloquée",
      "S'exécutent simultanément sur d'autres threads automatiquement",
      "Sont mis en file dans le worker",
      "Se déclenchent quand même avec un léger retard"
    ],
    "correctIndex": 0,
    "explanation": "Le travail CPU synchrone bloque la boucle d'événements unique du thread principal — le cas que les workers résolvent.",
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
    "question": "`// @ts-expect-error` au-dessus d'une ligne sans aucune erreur réelle fait quoi à deno check ?",
    "options": [
      "Il est silencieusement ignoré",
      "Il supprime totalement la ligne suivante",
      "Il produit une erreur 'unused @ts-expect-error directive', faisant échouer le check",
      "Il exécute la ligne deux fois"
    ],
    "correctIndex": 2,
    "explanation": "Les directives expect-error inutilisées sont elles-mêmes des erreurs de type, empêchant les suppressions obsolètes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Un point d'arrêt dans un callback Deno.test sous le débogueur Deno de VS Code s'arrête quand…",
    "options": [
      "Les points d'arrêt ne fonctionnent jamais dans les tests",
      "Le test exécute cette ligne pendant l'exécution de test déboguée",
      "Les tests doivent être non asynchrones pour les points d'arrêt",
      "Seul --inspect-brk fonctionne pour les tests"
    ],
    "correctIndex": 1,
    "explanation": "Les exécutions de tests avec débogueur attaché atteignent les points d'arrêt comme des exécutions normales.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "`deno --version` imprime les versions de…",
    "options": [
      "Uniquement l'aide de la CLI",
      "Node et npm",
      "Uniquement le format du lockfile",
      "deno, v8 et typescript"
    ],
    "correctIndex": 3,
    "explanation": "La bannière de version liste les trois versions de moteurs embarquées.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Ajouter un nouveau dossier packages/newpkg avec un deno.json correspondant au glob racine : disponible comme membre après…",
    "options": [
      "Il est ramassé par le glob à la prochaine résolution (peut nécessiter un rafraîchissement du cache/lock via une commande deno)",
      "Le redémarrage de l'éditeur uniquement",
      "Une entrée manuelle dans la configuration de chaque autre membre",
      "Sa publication préalable sur JSR"
    ],
    "correctIndex": 0,
    "explanation": "Les membres déclarés par glob sont découverts dynamiquement par les outils Deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Que permet --allow-net=localhost:8000 que --allow-net=localhost ne permet pas ?",
    "options": [
      "Cela accorde aussi un accès en lecture aux fichiers sous localhost",
      "Cela désactive les invites de permission pour tout le programme",
      "Cela limite l'accès réseau à cet hôte sur le port 8000 uniquement, de sorte que le même hôte sur un autre port reste refusé",
      "Cela autorise les connexions uniquement depuis localhost vers cette machine, et non les connexions sortantes"
    ],
    "correctIndex": 2,
    "explanation": "Un périmètre hôte:port restreint l'autorisation à un seul port ; un hôte seul autorise n'importe quel port sur cet hôte, et aucune de ces formes n'implique de droits fichier, env ou run.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Comment importer un fichier JSON comme module dans Deno 2 ?",
    "options": [
      "Avec un attribut d'import, par exemple import data from './data.json' with { type: 'json' }",
      "En important ce fichier comme un .js sans attribut",
      "Les imports JSON se font uniquement avec fetch()",
      "En nommant le fichier data.json.js à côté du vrai fichier"
    ],
    "correctIndex": 0,
    "explanation": "Les modules JSON exigent l'attribut d'import { type: 'json' } pour que le chargeur sache analyser le fichier comme des données plutôt que comme du JavaScript ; les autres formes échouent ou analysent mal.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Que fait le tableau \"unstable\" dans deno.json ?",
    "options": [
      "Il marque les tests en échec comme instables et les réessaie",
      "Il épingle le binaire Deno sur une version préliminaire",
      "Il exclut la syntaxe TypeScript instable de la vérification",
      "Il fait adhérer le projet aux fonctionnalités runtime instables (par exemple les noms de fonctionnalités listés) sans passer des indicateurs CLI à chaque exécution"
    ],
    "correctIndex": 3,
    "explanation": "La liste des fonctionnalités sous \"unstable\" les active pour les exécutions dans ce projet, comme les indicateurs --unstable-* correspondants ; cela ne modifie ni les réessais de tests ni la vérification de types.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "runtime-core"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Quelle est la différence entre importer 'node:fs' et importer 'npm:some-package' dans Deno ?",
    "options": [
      "node: charge depuis npm et npm: charge les modules intégrés",
      "node: charge un module intégré de Node.js, tandis que npm: charge un paquet du registre npm",
      "Les deux specifiers se résolvent toujours vers le même module",
      "npm: n'est qu'un repli utilisé quand node: échoue"
    ],
    "correctIndex": 1,
    "explanation": "Les specifiers node: correspondent aux modules intégrés de compatibilité Node fournis avec Deno ; les specifiers npm: récupèrent des paquets tiers depuis le registre npm.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Dans un gestionnaire Deno.serve, quel est le deuxième argument en plus de la Request ?",
    "options": [
      "Le corps JSON analysé de la requête",
      "Le certificat TLS du serveur",
      "Un objet d'information décrivant la connexion, par exemple l'adresse distante du client",
      "Un flux de réponse inscriptible dans lequel écrire des morceaux"
    ],
    "correctIndex": 2,
    "explanation": "La signature du gestionnaire est (req, info), où info porte des métadonnées de connexion comme remoteAddr ; la lecture du corps et l'écriture de la réponse sont des étapes séparées.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Que se passe-t-il quand fetch() suit une redirection par défaut dans Deno ?",
    "options": [
      "Il suit les redirections automatiquement (jusqu'à une limite) et se résout avec la réponse finale",
      "Il rejette sur toute réponse 3xx",
      "Il renvoie la réponse 3xx sans la suivre",
      "Il exige une permission explicite --allow-redirect"
    ],
    "correctIndex": 0,
    "explanation": "Avec redirect: 'follow' (la valeur par défaut), fetch suit les redirections de manière transparente ; redirect:'manual' expose plutôt la réponse 3xx.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Que fait l'option recursive de Deno.mkdir ?",
    "options": [
      "Elle supprime le contenu du répertoire avant de le créer",
      "Elle crée le répertoire dans chaque sous-répertoire",
      "Elle rend le nouveau répertoire en lecture seule de manière récursive",
      "Elle crée les répertoires parents manquants au besoin, et n'échoue pas si le répertoire final existe déjà"
    ],
    "correctIndex": 3,
    "explanation": "Le paramètre { recursive: true } crée toute la chaîne de chemin comme mkdir -p et tolère un répertoire final existant ; les autres options ne font pas partie du contrat de mkdir.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Dans quel ordre s'exécutent : le code synchrone, un callback Promise.then résolu, queueMicrotask et un callback setTimeout(..., 0) ?",
    "options": [
      "Les callbacks de temporisateur s'exécutent toujours avant les microtâches",
      "Le code synchrone d'abord, puis les microtâches (Promise et queueMicrotask) dans l'ordre de la file, puis le callback du temporisateur",
      "Les callbacks queueMicrotask s'exécutent après la prochaine macrotâche",
      "Les promesses ne s'exécutent qu'après le déclenchement des temporisateurs"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript vide la file des microtâches (réactions de Promise et queueMicrotask) avant la prochaine macrotâche comme un temporisateur, de sorte que les temporisateurs ne préemptent jamais les microtâches.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une étape de test (test step) dans le testeur de Deno ?",
    "options": [
      "Une assertion unique écrite comme un appel Deno.test séparé",
      "Un réessai d'un test échoué jusqu'à trois fois",
      "Un contrôle nommé à l'intérieur d'un test, exécuté avec t.step(name, fn), qui rapporte sa propre ligne de réussite/échec",
      "Un benchmark mesuré à l'intérieur d'un test"
    ],
    "correctIndex": 2,
    "explanation": "t.step() regroupe les assertions en sous-tests nommés sous le test parent ; ce ne sont ni des fichiers séparés, ni des réessais, ni des assertions à elles seules.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Que fait deno lint --fix ?",
    "options": [
      "Il applique les corrections automatiques des règles qui en fournissent, en réécrivant le code fautif sur place",
      "Il reformate tous les fichiers au style deno fmt",
      "Il supprime tous les fichiers qui échouent au lint",
      "Il met Deno à jour vers les dernières règles de lint"
    ],
    "correctIndex": 0,
    "explanation": "--fix applique les corrections automatiques fournies par les règles ; le lint et le formatage sont des outils séparés, et --fix ne supprime jamais de fichiers.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Comment une tâche deno peut-elle dépendre d'une autre tâche ?",
    "options": [
      "En écrivant le nom de l'autre tâche comme commentaire dans la commande shell",
      "Les tâches s'exécutent automatiquement dans l'ordre alphabétique lorsqu'elles sont chaînées",
      "Uniquement en dupliquant le texte de la commande dans chaque tâche",
      "En utilisant la forme objet avec un tableau dependencies, par exemple {\"build\": {\"command\": \"...\", \"dependencies\": [\"clean\"]}}"
    ],
    "correctIndex": 3,
    "explanation": "Deno prend en charge les objets de tâche dont les dépendances s'exécutent avant la commande ; les tâches sous forme de chaîne simple n'ont aucun mécanisme de dépendance.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Un script worker lève une erreur non interceptée. Comment le thread principal en est-il informé ?",
    "options": [
      "Le processus du thread principal se termine automatiquement avec cette erreur",
      "Via l'événement onerror du worker (ou l'événement error sur l'objet Worker), avec le message d'erreur",
      "Elle n'apparaît que dans la console du worker et nulle part ailleurs",
      "postMessage la délivre comme un objet message ordinaire"
    ],
    "correctIndex": 1,
    "explanation": "Les erreurs non interceptées des workers remontent comme des événements error sur le Worker dans le thread principal, de sorte que le thread principal peut journaliser, relancer ou échouer proprement.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Que renvoie Deno.env.toObject() ?",
    "options": [
      "Uniquement les variables définies par le script courant",
      "Le contenu du fichier .env sur le disque sous forme de texte",
      "Un instantané sous forme d'objet simple de toutes les variables d'environnement actuellement visibles",
      "Une Map liée en direct à l'environnement"
    ],
    "correctIndex": 2,
    "explanation": "toObject() copie l'environnement autorisé dans un objet simple ; c'est un instantané, pas une vue en direct ni une lecture brute de fichier.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Quel type une assertion const (as const) donne-t-elle à un objet littéral en TypeScript sous Deno ?",
    "options": [
      "Des types littéraux profondément en lecture seule, par exemple { readonly x: 1 } au lieu de { x: number }",
      "Un objet mutable dont les propriétés s'élargissent en string",
      "Any, supprimant tous les contrôles de types ultérieurs",
      "Un enum généré à l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "as const resserre les littéraux et rend les propriétés en lecture seule, empêchant l'élargissement et les mutations ultérieures sans affecter les valeurs à l'exécution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Que signifie le spécificateur de version jsr:@scope/pkg@1 sur JSR ?",
    "options": [
      "Exactement la version 1.0.0 uniquement",
      "La toute première version publiée sous ce nom",
      "Un build canari préliminaire de la version 1",
      "La dernière version 1.x.x de ce paquet (raccourci par version majeure), résolue et épinglée par le lockfile"
    ],
    "correctIndex": 3,
    "explanation": "Un major nu comme @1 sélectionne le plus récent 1.x.x correspondant ; le lockfile épingle ensuite la version exacte résolue pour la reproductibilité.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Comment indiquer à l'inspecteur de Deno d'écouter sur une adresse et un port précis ?",
    "options": [
      "En définissant une variable d'environnement INSPECT_PORT",
      "Avec --inspect=127.0.0.1:9229 (forme hôte:port) au lieu de l'indicateur --inspect nu",
      "Les adresses d'inspecteur ne peuvent être définies que dans deno.json",
      "Uniquement en modifiant le script pour ouvrir un socket"
    ],
    "correctIndex": 1,
    "explanation": "L'indicateur --inspect accepte hôte:port pour se lier à une interface choisie ; --inspect nu utilise l'adresse et le port de bouclage par défaut.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "cli-tooling"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Que vous dit import.meta.main dans un module Deno ?",
    "options": [
      "Si le module a été importé depuis JSR",
      "Si la vérification TypeScript est activée",
      "Si ce module est le point d'entrée du programme (vrai uniquement pour le module initialement exécuté)",
      "L'URL du binaire Deno exécutant le code"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.main n'est vrai que dans le module principal/d'entrée, ce qui en fait une garde fiable pour le code qui ne doit s'exécuter que lorsqu'il est lancé directement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Que fait deno completions ?",
    "options": [
      "Il imprime un script de complétion de shell (bash/zsh/fish) à sourcer pour la CLI deno",
      "Il complète automatiquement les champs manquants dans deno.json",
      "Il télécharge les complétions des dépendances npm",
      "Il termine les builds deno compile interrompus"
    ],
    "correctIndex": 0,
    "explanation": "deno completions <shell> émet les complétions des sous-commandes et indicateurs de deno pour que votre shell puisse les compléter ; cela ne touche pas aux dépendances du projet.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Que fait deno remove <package> à la configuration d'un projet Deno ?",
    "options": [
      "Il supprime le paquet uniquement du cache global DENO_DIR",
      "Il désinstalle Deno lui-même",
      "Il retire les instructions d'import de chaque fichier source en laissant la configuration intacte",
      "Il retire la dépendance de la configuration deno.json/package.json et met à jour le lockfile"
    ],
    "correctIndex": 3,
    "explanation": "deno remove modifie les déclarations de dépendances du projet (imports/package.json) et actualise deno.lock pour que les installations restent cohérentes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Dans un workspace Deno, où vit le lockfile partagé ?",
    "options": [
      "Un lockfile séparé par membre, jamais partagé",
      "À la racine du workspace, partagé par tous les membres",
      "Uniquement sur la machine de celui qui a lancé deno publish",
      "Dans le dossier node_modules de chaque membre"
    ],
    "correctIndex": 1,
    "explanation": "Les workspaces utilisent un seul deno.lock racine pour que chaque membre résolve des versions de dépendances identiques ; il n'y a pas de lockfile par membre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "dependency-management"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que peut faire Deno.permissions.revoke({ name: 'read' }) à l'exécution ?",
    "options": [
      "Accorder toutes les permissions sans indicateurs",
      "Lister chaque permission détenue par le processus",
      "Demander la révocation d'une permission précédemment accordée",
      "Révoquer la capacité du binaire Deno à démarrer"
    ],
    "correctIndex": 2,
    "explanation": "API des permissions : query vérifie l'état, request demande à l'utilisateur, et revoke retire une autorisation pour que les opérations ultérieures soient de nouveau refusées.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Pourquoi un import dynamique variable comme await import(someVar) récupère-t-il parfois du code inattendu dans Deno ?",
    "options": [
      "Parce que le specifier est résolu à l'exécution, le vérificateur de types ne peut pas le pré-résoudre ni vérifier son cache comme les imports statiques",
      "Les imports dynamiques contournent entièrement le cache de modules",
      "Les imports dynamiques ignorent les indicateurs de permission",
      "Les imports statiques sont ceux résolus à l'exécution, pas les dynamiques"
    ],
    "correctIndex": 0,
    "explanation": "Les imports statiques sont analysés pendant deno check ; un specifier calculé n'est connu qu'à l'exécution, donc les erreurs remontent tard et la mise en cache diffère.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "typescript"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Que contrôle compilerOptions.types dans deno.json ?",
    "options": [
      "Les types de favicon utilisés lors de la publication",
      "Si les fichiers .ts sont transpilés ou vérifiés typés",
      "Les extensions de fichiers que deno fmt formate",
      "Quels paquets @types / types ambiants sont automatiquement inclus dans la compilation, restreignant l'inclusion par défaut de tous les types"
    ],
    "correctIndex": 3,
    "explanation": "types liste les paquets de types ambiants à inclure, pour que les types globaux sans rapport de node_modules/@types ne fuient pas dans le programme.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Quelle est la différence entre l'indicateur CLI --node-modules-dir et le réglage nodeModulesDir de deno.json ?",
    "options": [
      "Ils sont identiques et le réglage écrase tout indicateur avec une erreur",
      "L'indicateur active l'opt-in par exécution ; le réglage fait de la matérialisation de node_modules le comportement par défaut du projet",
      "L'indicateur ne sert que pour deno publish, le réglage uniquement pour les éditeurs",
      "nodeModulesDir dans deno.json désactive plutôt la prise en charge npm"
    ],
    "correctIndex": 1,
    "explanation": "--node-modules-dir active la création de node_modules pour une exécution ; nodeModulesDir de deno.json en fait le défaut permanent du projet (et des variantes comme manual/auto règlent quand).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "deno-json"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Comment un gestionnaire Deno.serve peut-il diffuser des événements à un client (par exemple Server-Sent Events) ?",
    "options": [
      "En gardant la promesse du gestionnaire non résolue jusqu'à la fin de tous les événements",
      "En écrivant directement sur le socket du client depuis le gestionnaire",
      "En renvoyant une Response dont le corps est un ReadableStream qui met en file des morceaux encodés au fur et à mesure des événements",
      "Les réponses en flux exigent un framework tiers"
    ],
    "correctIndex": 2,
    "explanation": "Une Response construite sur un ReadableStream envoie les morceaux progressivement ; tout attendre d'abord mettrait tout le contenu en tampon au lieu de la diffuser en flux.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Comment envoyer un corps multipart/form-data avec fetch() dans Deno ?",
    "options": [
      "Construire un objet FormData, y ajouter champs/fichiers, et le passer comme corps du fetch sans définir vous-même Content-Type",
      "Définir Content-Type sur application/json et passer un FormData",
      "Encoder le formulaire comme chaîne de requête dans l'URL",
      "Les corps multipart exigent des lib node: absentes de Deno"
    ],
    "correctIndex": 0,
    "explanation": "fetch définit automatiquement l'en-tête de frontière multipart à partir du FormData ; définir Content-Type manuellement casserait cette frontière.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Que renvoie Deno.readLink(path) pour un lien symbolique ?",
    "options": [
      "Le contenu du fichier à la cible",
      "Un booléen indiquant si le lien est brisé",
      "Les permissions d'écriture du lien lui-même",
      "Le chemin cible vers lequel le lien symbolique pointe, sous forme de chaîne"
    ],
    "correctIndex": 3,
    "explanation": "readLink indique où pointe le lien ; lire à travers le lien avec readFile est une opération séparée qui le suit.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Que peuvent utiliser deux workers Deno pour se diffuser un message entre eux et au thread principal ?",
    "options": [
      "Uniquement postMessage à un worker parent précis",
      "Un BroadcastChannel avec un nom de canal partagé, comme sur la plateforme web",
      "Un fichier partagé dans le répertoire de travail",
      "Des variables Deno.env partagées par tous les threads"
    ],
    "correctIndex": 1,
    "explanation": "BroadcastChannel délivre les messages à chaque autre détenteur de canal du même nom entre contextes, contrairement au postMessage ciblé entre workers.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Comment désactiver un sanitizer précis pour un seul test Deno ?",
    "options": [
      "Ajouter un commentaire // no-sanitize au-dessus du test",
      "Définir globalement une variable d'environnement DENO_NO_SANITIZE=1",
      "Le passer dans l'objet d'options du test, par exemple Deno.test({ name: 'x', sanitizeOps: false }, fn)",
      "Les sanitizers ne peuvent être désactivés que pour toute l'exécution à la fois"
    ],
    "correctIndex": 2,
    "explanation": "Les bascules de sanitizer sont des options par test (sanitizeOps, sanitizeResources, sanitizeExit) ; il n'existe pas de bascule globale par variable d'environnement prise en charge pour un seul test.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Comment les options CLI peuvent-elles écraser les réglages fmt de deno.json pour une seule exécution ?",
    "options": [
      "Les indicateurs comme --line-width priment sur le fichier de configuration pour cette invocation",
      "deno.json l'emporte toujours sur les indicateurs CLI",
      "Il faut modifier deno.json ; fmt n'a pas d'indicateurs d'option",
      "Seules les variables d'environnement peuvent écraser deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Les indicateurs fmt en ligne de commande écrasent les valeurs de deno.json pour cette exécution, ce qui permet à la CI d'imposer une largeur sans modifier la configuration du projet.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Quand une tâche deno déclare des dépendances, dans quel ordre s'exécutent-elles ?",
    "options": [
      "Après la commande de la tâche, comme étapes de nettoyage",
      "En parallèle avec la commande, en concurrence avec elle",
      "Uniquement si la commande échoue",
      "Avant la commande propre de la tâche ; plusieurs dépendances s'exécutent avant elle (séquençage selon la liste déclarée)"
    ],
    "correctIndex": 3,
    "explanation": "Les dépendances sont des prérequis qui s'exécutent en premier ; ce ne sont ni des étapes finales, ni des concurrentes parallèles, ni des gestionnaires d'échec.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Qu'apportent SharedArrayBuffer et Atomics aux workers Deno au-delà de postMessage ?",
    "options": [
      "Ils remplacent le besoin de --allow-read dans les workers",
      "Une mémoire réellement partagée que les threads workers peuvent lire/écrire simultanément (avec Atomics pour une coordination sûre)",
      "Ils partagent le DOM entre worker et thread principal",
      "Ils rendent postMessage synchrone"
    ],
    "correctIndex": 1,
    "explanation": "postMessage copie les données ; SharedArrayBuffer partage un seul tampon, et Atomics fournit des primitives de synchronisation pour un accès concurrent.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "runtime-core"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Qu'est-ce que deno run --env-file=.staging fait de différent par rapport à un deno run simple ?",
    "options": [
      "Il écrit l'environnement courant dans .staging",
      "Il passe le chemin du fichier au script comme Deno.args[0]",
      "Il charge les variables de ce fichier .env dans l'environnement du processus (selon les règles --allow-env) avant l'exécution du script",
      "Il ne fonctionne que depuis la CI, jamais en local"
    ],
    "correctIndex": 2,
    "explanation": "--env-file précharge un fichier env nommé pour l'exécution ; le script lit toujours les valeurs via Deno.env et a toujours besoin du périmètre de permission correspondant.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Quelle est la différence pratique entre les imports de types seuls (import type) et les imports ordinaires dans Deno ?",
    "options": [
      "import type est effacé à l'exécution et ne charge pas le code du module cible",
      "import type charge le module mais saute la vérification de types",
      "Les imports ordinaires sont effacés et les imports de types seuls exécutent du code",
      "Les deux formes exécutent le module importé de façon identique"
    ],
    "correctIndex": 0,
    "explanation": "Les imports de types seuls existent uniquement pour le vérificateur, donc les bundlers/transpileurs les suppriment ; les imports runtime évaluent réellement le module.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Pourquoi la documentation JSR d'un paquet insiste-t-elle sur les commentaires JSDoc sur les symboles exportés ?",
    "options": [
      "JSR exécute les exemples JSDoc comme sa suite de tests",
      "Les exports non documentés sont entièrement cachés aux consommateurs",
      "La JSDoc détermine le numéro de version du paquet",
      "JSR rend la documentation à partir de la JSDoc sur les exports, et une bonne JSDoc (exemples, paramètres) devient la documentation publiée du paquet"
    ],
    "correctIndex": 3,
    "explanation": "JSR présente la JSDoc comme une documentation d'API au style docs.deno.com ; une JSDoc absente ou médiocre donne une page de paquet nue et confuse.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Quelle option de sortie de couverture vise les services CI qui attendent des rapports au style Cobertura ?",
    "options": [
      "--coverage-format=cobertura n'existe pas ; seul le texte console est disponible",
      "deno coverage --lcov, qui émet un rapport au format lcov",
      "La couverture XML est produite par deno lint --fix",
      "La couverture CI exige un plugin tiers"
    ],
    "correctIndex": 1,
    "explanation": "deno coverage --lcov écrit une sortie lcov que les téléverseurs de couverture CI courants consomment ; deno coverage seul imprime un tableau terminal.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Que permet --allow-sys=uid au-delà d'un --allow-sys nu ?",
    "options": [
      "Uid plus un accès env illimité",
      "La permission d'exécuter des sous-processus sous cet uid",
      "L'accès à la seule requête système uid (Deno.uid()), tandis que les autres appels sys restent refusés",
      "Rien ; les indicateurs sys à périmètre sont ignorés"
    ],
    "correctIndex": 2,
    "explanation": "Les autorisations sys à périmètre se restreignent à la classe de requête nommée, par exemple uid uniquement, de sorte que Deno.uid() fonctionne mais que les requêtes hostname/os lèvent toujours une erreur.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Que fait deno install --global -n <name> <script-url> ?",
    "options": [
      "Installe un script comme commande exécutable nommée lançable depuis le shell, avec ses permissions enregistrées",
      "Installe Deno lui-même dans le dossier nommé",
      "Ajoute le script comme un Set dans les tâches de deno.json",
      "Copie le script dans DENO_DIR/bin sans point d'entrée"
    ],
    "correctIndex": 0,
    "explanation": "deno install --global crée un exécutable lanceur pour un script (nom via -n) afin de pouvoir le lancer comme un outil CLI normal.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Pourquoi deno.lock stocke-t-il des hachages d'intégrité pour les dépendances distantes ?",
    "options": [
      "Les hachages ne servent qu'à l'affichage dans l'éditeur et ne sont jamais vérifiés",
      "Ils permettent à Deno de sauter silencieusement le re-téléchargement des modules modifiés",
      "Les hachages remplacent le besoin de spécificateurs de version",
      "Pour que Deno détecte si le contenu d'une dépendance verrouillée a changé de façon inattendue sous le même spécificateur"
    ],
    "correctIndex": 3,
    "explanation": "Le lockfile épingle des versions plus des hachages de contenu ; une discordance avertit/échoue plutôt que de faire silencieusement confiance à du code substitué.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Comment un deno.json racine de workspace peut-il différer en rôle d'un deno.json de membre ?",
    "options": [
      "Les membres ne peuvent pas avoir leur propre deno.json",
      "La racine déclare les membres et les réglages partagés ; les membres gardent leur propre configuration de paquet (name, exports, tasks)",
      "La racine doit contenir tout le code source ; les membres ne le peuvent pas",
      "La configuration des membres est ignorée dès qu'une racine existe"
    ],
    "correctIndex": 1,
    "explanation": "Une racine de workspace inscrit les membres et détient la configuration partagée, tandis que chaque membre porte toujours son propre deno.json au niveau paquet.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Que se passe-t-il quand du code autorisé s'exécute de façon non interactive (sans TTY) et demande une permission non accordée par les indicateurs ?",
    "options": [
      "Le processus bloque indéfiniment en attendant une entrée clavier",
      "Elle est automatiquement accordée pour garder la CI verte",
      "La demande est refusée (la promesse de permission se résout en denied) au lieu d'inviter",
      "Il plante avec une erreur TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Sans terminal pour inviter, Deno refuse les demandes de permission non accordées, c'est pourquoi la CI doit passer des indicateurs --allow-* explicites.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "cli-tooling"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Que fait un import circulaire entre deux modules Deno au premier chargement ?",
    "options": [
      "Le cycle voit des liaisons partiellement initialisées (les déclarations de fonctions hissées fonctionnent ; les valeurs const peuvent encore être dans la TDZ)",
      "Il échoue toujours à l'analyse dans Deno",
      "Les deux modules s'évaluent entièrement avant que l'un ou l'autre n'exécute du code",
      "Deno interdit les cycles et les réécrit automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "Les cycles de modules ES s'évaluent en profondeur d'abord, donc un importateur atteint au milieu d'un cycle peut observer des exports const/let pas encore initialisés — une source classique de bogues undefined/TDZ.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "runtime-core"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Que configure le champ lock dans deno.json ?",
    "options": [
      "Si les fichiers source sont verrouillés en lecture seule dans l'éditeur",
      "Le verrou de publication sur un nom de paquet JSR",
      "L'ordre de tri des entrées de deno.lock",
      "Le comportement et l'emplacement du lockfile, par exemple si un lockfile est utilisé et où (false le désactive)"
    ],
    "correctIndex": 3,
    "explanation": "L'option lock (booléen ou {path}) contrôle si/où Deno écrit deno.lock, au lieu du ./deno.lock par défaut.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Quand Deno importe un paquet npm CommonJS depuis du code ESM, comment obtient-on typiquement l'export par défaut ?",
    "options": [
      "Deno convertit le CJS en exports nommés ESM uniquement, sans défaut",
      "Via le module.exports du paquet comme export par défaut (avec des exports nommés détectés lorsque l'analyse statique le permet)",
      "Les imports nommés sont la seule forme prise en charge pour le CJS",
      "Le défaut est toujours undefined pour les paquets CJS"
    ],
    "correctIndex": 1,
    "explanation": "La compatibilité Node expose le module.exports CommonJS comme import par défaut, avec une détection best-effort des exports nommés — d'où l'importance de l'interopérabilité de l'import par défaut.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Pourquoi une Response de statut 204 (ou 304) doit-elle avoir un corps null dans Deno ?",
    "options": [
      "Les réponses 204 suppriment silencieusement tout corps passé",
      "Un corps est autorisé mais ignoré par les clients",
      "Ces statuts sont définis comme sans corps ; passer un corps lève une erreur",
      "Seules les réponses HEAD peuvent avoir un corps null"
    ],
    "correctIndex": 2,
    "explanation": "Les 204 No Content et 304 Not Modified ne doivent pas porter de corps, et la spécification fetch/Deno l'impose en levant une erreur sur un corps non null.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Que fait url.searchParams.set('page','2') à un objet URL dans Deno ?",
    "options": [
      "Il met à jour la chaîne de requête (en remplaçant toute valeur page existante) et url.href reflète le changement",
      "Il stocke uniquement la valeur en interne sans changer href",
      "searchParams est en lecture seule après construction",
      "Il ajoute un deuxième paramètre page à chaque fois"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams est lié en direct à l'URL : set() remplace la valeur de la clé et se sérialise dans href.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "En quoi statSync/stat sur un Deno.FsFile ouvert diffère-t-il de Deno.stat(path) ?",
    "options": [
      "C'est identique sauf qu'il ignore toujours les liens symboliques",
      "Le stat de fichier exige --allow-env",
      "Deno.stat(path) obtient les métadonnées du contenu ; file.stat() obtient les métadonnées uniquement, différant par les erreurs",
      "Il obtient les métadonnées du descripteur déjà ouvert, donc il fonctionne même si le chemin a été renommé ou supprimé après l'ouverture"
    ],
    "correctIndex": 3,
    "explanation": "Les métadonnées au style fstat proviennent du descripteur ouvert, évitant une nouvelle recherche de chemin — utile quand le nom de chemin a changé après l'ouverture.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Qu'apporte structuredClone(value) dans Deno que JSON.parse(JSON.stringify(value)) n'apporte pas ?",
    "options": [
      "Une copie superficielle partageant les objets imbriqués",
      "Un clone profond préservant des types comme Date, Map, Set, RegExp et les cycles, selon l'algorithme de la plateforme web",
      "Un clonage plus rapide garanti pour toute entrée",
      "Uniquement des clones de valeurs sérialisables en JSON, mais plus vite"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone gère les types intégrés riches et les graphes cycliques que l'aller-retour JSON corrompt ou rejette.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Que vérifie assertInstanceOf(value, cls) depuis @std/assert ?",
    "options": [
      "Que value est strictement égal à la fonction constructeur de cls",
      "Que cls est une sous-classe du prototype de value",
      "Que value est une instance de cls (instanceof), sinon échec",
      "Que value a les propriétés de cls, indépendamment du prototype"
    ],
    "correctIndex": 2,
    "explanation": "assertInstanceOf teste la chaîne de prototypes, à distinguer de l'égalité profonde de assertEquals ou de l'identité de assertStrictEquals.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "typescript"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "En quoi lint.rules include/exclude de deno.json diffère-t-il de l'ignore de haut niveau du lint ?",
    "options": [
      "rules tags/rules règlent quelles règles de lint s'exécutent ; exclude (dans la config lint) garde des chemins hors du lint entièrement",
      "include fait formater les fichiers par le lint, exclude fait les supprimer",
      "Les champs rules contrôlent plutôt l'indentation fmt",
      "Le lint ne prend pas en charge l'exclusion de chemins"
    ],
    "correctIndex": 0,
    "explanation": "lint.rules sélectionne des ensembles de règles/tags et des règles explicites, tandis que les exclusions de chemins sautent les fichiers en entier — deux boutons faciles à confondre.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Que imprime `console.log(JSON.stringify({a: undefined, b: 1}))` dans Deno ?",
    "options": [
      "{\"a\":null,\"b\":1}",
      "{\"a\":undefined,\"b\":1}",
      "Il lève une TypeError",
      "{\"b\":1} — les propriétés de valeur undefined sont supprimées par JSON.stringify"
    ],
    "correctIndex": 3,
    "explanation": "JSON.stringify omet les propriétés dont la valeur est undefined (ou une fonction/un symbole) ; null n'apparaît que si la valeur est réellement null.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Que imprime `const r = await fetch('https://example.com', { method: 'HEAD' }); console.log(r.status === 200 ? 'ok' : 'bad')` avec --allow-net sur un example.com sain ?",
    "options": [
      "bad",
      "ok",
      "Il lève une erreur car les réponses HEAD n'ont pas de corps à lire",
      "Rien ; un fetch HEAD ne se résout jamais"
    ],
    "correctIndex": 1,
    "explanation": "HEAD se comporta comme GET sans corps ; le contrôle de statut se résout normalement avec la permission réseau et un hôte sain.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Que imprime `await Deno.mkdir('./a/b/c', { recursive: true }); console.log('made')` ?",
    "options": [
      "made, mais seuls a/b/c existent, pas leurs parents",
      "Une erreur AlreadyExists uniquement à la deuxième exécution",
      "made, et a, a/b et a/b/c existent tous maintenant",
      "Il lève une erreur car a n'existe pas encore"
    ],
    "correctIndex": 2,
    "explanation": "Le mkdir récursif crée les parents et tolère les répertoires existants, donc l'appel réussit et imprime made.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Que imprime `import data from './cfg.json' with { type: 'json' }; console.log(data.port)` où cfg.json est {\"port\": 9000}, exécuté avec --allow-read ?",
    "options": [
      "9000",
      "undefined, car les imports JSON renvoient des chaînes",
      "Une erreur d'analyse car les attributs ne sont pas pris en charge",
      "9000 uniquement après un appel JSON.parse(data)"
    ],
    "correctIndex": 0,
    "explanation": "Avec l'attribut d'import json, l'export par défaut du module est l'objet analysé, donc .port se lit directement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Que imprime `const u = new URL('https://x.dev/search?q=deno'); u.searchParams.set('page','2'); console.log(u.href)` ?",
    "options": [
      "https://x.dev/search?q=deno (href inchangé)",
      "https://x.dev/search?page=2 (set remplace toute la requête)",
      "https://x.dev/search?q=deno&page=2&page=2",
      "https://x.dev/search?q=deno&page=2"
    ],
    "correctIndex": 3,
    "explanation": "searchParams est en direct : set() ajoute/remplace la clé et href sérialise la chaîne de requête mise à jour.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "`Deno.test({ name: 'steps', sanitizeOps: false }, async (t) => { await t.step('inner', () => {}); })` — que montre le testeur ?",
    "options": [
      "Il échoue car sanitizeOps:false est une syntaxe invalide",
      "Le test steps passe avec un sous-étape inner réussie et la sanitisation des ops désactivée pour lui",
      "inner s'exécute comme un fichier de test de premier niveau séparé",
      "Le test est sauté car les steps exigent des indicateurs"
    ],
    "correctIndex": 1,
    "explanation": "Les sous-tests step sont rapportés imbriqués sous le parent, et les options par test comme sanitizeOps:false sont respectées.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Que imprime `const m = new Map(); m.set('k', 1); console.log(structuredClone(m).get('k'))` ?",
    "options": [
      "undefined — structuredClone convertit les Maps en objets simples",
      "Il lève une erreur car les Maps ne peuvent pas être clonées",
      "1",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone préserve les Map (contrairement à l'aller-retour JSON, qui donne {}), donc get('k') vaut 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "`deno.json` définit `\"unstable\": [\"kv\"]` et le code utilise `await Deno.openKv()` sous un simple `deno run main.ts`. Que se passe-t-il ?",
    "options": [
      "Cela fonctionne — la fonctionnalité instable kv est activée par la configuration du projet sans indicateur CLI",
      "Il lève UnstableError car la configuration ne peut pas activer les API instables",
      "Il invite à ajouter --unstable-kv puis continue",
      "Seul deno check voit le réglage unstable"
    ],
    "correctIndex": 0,
    "explanation": "Le tableau unstable fait adhérer le projet aux fonctionnalités listées, donc les API runtime conditionnées par elles fonctionnent sur une exécution simple.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "runtime-core"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "`const ch = new BroadcastChannel('room'); ch.postMessage('hi');` dans un worker, avec le thread principal écoutant aussi sur 'room' — que reçoit le principal ?",
    "options": [
      "Rien — BroadcastChannel ne fonctionne qu'entre deux workers",
      "L'identité exacte de l'objet envoyé, partagée par référence",
      "Une erreur car les canaux exigent --allow-net",
      "La chaîne 'hi' sur l'événement message de son BroadcastChannel (l'expéditeur lui-même ne reçoit pas son propre message)"
    ],
    "correctIndex": 3,
    "explanation": "BroadcastChannel est une messagerie même origine entre contextes (pas d'E/S réseau), délivrée aux autres détenteurs du canal, d'où pas de --allow-net.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Que imprime `console.log(Deno.env.toObject().CI)` sous `--allow-env=CI` avec CI=true dans le shell ?",
    "options": [
      "undefined car toObject exclut CI",
      "true",
      "Il lève une erreur car toObject exige --allow-env nu",
      "Un objet listant toutes les variables, pas seulement CI"
    ],
    "correctIndex": 1,
    "explanation": "toObject() renvoie la tranche autorisée comme objet simple, donc l'entrée CI accordée est présente et de type chaîne.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "`export const cfg = { port: 8000 } as const; type P = typeof cfg.port; const p: P = 8000;` sous deno check — p est accepté comme quoi ?",
    "options": [
      "number (élargi), donc tout nombre s'assigne",
      "string, car as const force des littéraux de chaîne",
      "Le type littéral 8000, donc p: 8000 est valide mais l'assignation de 9000 à un P échouerait",
      "any, donc toute assignation passe"
    ],
    "correctIndex": 2,
    "explanation": "as const donne des types littéraux en lecture seule : cfg.port est de type 8000, et les variables de ce type n'acceptent que 8000.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Que imprime `await Deno.symlink('./real.txt', './link.txt'); console.log(await Deno.readLink('./link.txt'))` sous --allow-read --allow-write ?",
    "options": [
      "./real.txt",
      "real.txt (nom nu normalisé)",
      "Le contenu de real.txt",
      "Il lève une erreur car readLink exige --allow-env"
    ],
    "correctIndex": 0,
    "explanation": "readLink renvoie la chaîne cible stockée du lien symbolique, ici le chemin relatif passé à symlink().",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Un gestionnaire : `(req, info) => new Response(info.remoteAddr.hostname)` et une requête arrive depuis 127.0.0.1. Le corps est quoi ?",
    "options": [
      "Le nom d'hôte du serveur, pas celui du client",
      "info est undefined dans les gestionnaires, donc il lève une erreur",
      "La valeur de l'en-tête Host de la requête à la place",
      "127.0.0.1"
    ],
    "correctIndex": 3,
    "explanation": "Le deuxième argument du gestionnaire porte les informations de connexion ; remoteAddr.hostname est l'adresse du client, pas l'en-tête Host ni le nom du serveur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Que imprime `const fd = await Deno.open('./out.bin', { create: true, write: true }); await fd.write(new TextEncoder().encode('A')); console.log((await fd.stat()).size)` ?",
    "options": [
      "0 jusqu'à l'appel de close()",
      "1",
      "Il lève une erreur car stat exige ici un argument de chemin",
      "3 (la taille de l'objet TextEncoder)"
    ],
    "correctIndex": 1,
    "explanation": "Après écriture d'un octet, la taille du fichier ouvert est 1 ; file.stat() lit le descripteur en direct, et close n'est pas requis pour l'observer.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "`deno task build` où deno.json est `\"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }` et clean est `\"clean\": \"echo clean\"` — l'ordre de sortie est quoi ?",
    "options": [
      "deno check s'exécute, puis clean comme nettoyage",
      "Les deux s'exécutent simultanément et l'ordre est une course",
      "clean s'imprime en premier, puis deno check s'exécute",
      "Il échoue car les dépendances exigent --unstable-task"
    ],
    "correctIndex": 2,
    "explanation": "Les dépendances de tâche s'exécutent avant la commande dépendante, dans l'ordre déclaré — clean en premier, puis la commande build.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Que imprime `const s = new SharedArrayBuffer(4); new Int32Array(s)[0] = 7; console.log(new Int32Array(s)[0])` dans un seul worker ?",
    "options": [
      "7",
      "0 — des copies sont faites à l'accès",
      "Il lève une erreur sans --allow-all",
      "undefined car les tableaux typés ignorent les SAB"
    ],
    "correctIndex": 0,
    "explanation": "Une vue SharedArrayBuffer écrit dans le tampon partagé lui-même, donc une deuxième vue dans le même contexte lit 7 ; entre workers, le même magasin sous-jacent est partagé.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Que imprime `deno run --env-file=.staging main.ts` où .staging définit MODE=staging et main.ts journalise Deno.env.get('MODE') (avec la permission env) ?",
    "options": [
      "undefined car --env-file n'affecte que deno task",
      "Le texte littéral MODE=staging",
      "null car les fichiers env exigent des paquets dotenv",
      "staging"
    ],
    "correctIndex": 3,
    "explanation": "--env-file charge le fichier nommé dans l'environnement avant l'exécution, donc Deno.env.get('MODE') donne staging.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "cli-tooling"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "`import type { User } from './types.ts'; const u: User = { id: 1 }; console.log(u.id)` — qu'est-ce qui se charge à l'exécution ?",
    "options": [
      "types.ts s'exécute et ses logs de niveau supérieur s'impriment",
      "Uniquement le code propre de main.ts ; l'import de type seul est effacé et types.ts n'est pas évalué",
      "Il lève une erreur car les imports de type exigent --allow-read à l'exécution",
      "User est une valeur runtime qui vaut undefined"
    ],
    "correctIndex": 1,
    "explanation": "import type est purement une construction du vérificateur ; rien de types.ts ne s'exécute à l'exécution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "`await Deno.permissions.revoke({ name: 'net' })` après une permission net accordée, puis `await fetch('https://example.com')` puis `await fetch('https://example.com')` s'exécutent de façon non interactive (pas de TTY pour inviter) — que fait fetch ?",
    "options": [
      "Il réussit car revoke n'affecte que read",
      "Il invite à nouveau et réussit sur oui",
      "Il rejette avec une erreur PermissionDenied pour l'accès réseau",
      "Il lève une TypeError sur la syntaxe de revoke"
    ],
    "correctIndex": 2,
    "explanation": "Révoquer retire l'autorisation, donc le fetch suivant est refusé par le système de permissions plutôt que d'inviter jusqu'au succès dans ce flux.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Deux modules a.ts (`import './b.ts'; export const a = 1; console.log('a')`) et b.ts (`import './a.ts'; console.log('b')`), le principal importe a.ts. L'ordre console est quoi ?",
    "options": [
      "b puis a",
      "a puis b",
      "a, b, a à nouveau (chaque module deux fois)",
      "Il lève une erreur d'import circulaire avant de s'exécuter"
    ],
    "correctIndex": 0,
    "explanation": "L'évaluation en profondeur d'abord exécute b (son import de a est déjà en cours, donc sauté) avant que le corps de a continue — donc b, puis a.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "`deno coverage --lcov ./cov.lcov` après `deno test --coverage` — le fichier .lcov sert à quoi ?",
    "options": [
      "Deno ré-important la couverture dans deno.lock",
      "Un affichage réservé à l'humain que deno fmt formate ensuite",
      "Les source maps pour déboguer les points d'arrêt",
      "La consommation par des outils externes de CI/couverture comprenant le format lcov"
    ],
    "correctIndex": 3,
    "explanation": "--lcov émet des enregistrements au format lcov pour les téléverseurs CI ; le ré-importer ou le formater n'est pas un flux Deno.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "testing"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Que imprime `console.log(new URL('https://EXAMPLE.com:443/Path').hostname)` dans Deno ?",
    "options": [
      "EXAMPLE.com (casse préservée)",
      "example.com",
      "example.com:443",
      "Il lève une erreur car les noms d'hôte doivent être en minuscules en entrée"
    ],
    "correctIndex": 1,
    "explanation": "L'analyse d'URL normalise le nom d'hôte en minuscules (et supprime le port par défaut de host), donc hostname vaut example.com.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "`const body = new FormData(); body.append('name', 'deno'); const r = await fetch(url, { method: 'POST', body });` — le Content-Type envoyé par Deno est quoi ?",
    "options": [
      "application/x-www-form-urlencoded",
      "application/json",
      "multipart/form-data; boundary=<frontière générée>",
      "text/plain; charset=utf-8"
    ],
    "correctIndex": 2,
    "explanation": "Passer un FormData fait sérialiser à fetch du multipart avec une frontière générée dans Content-Type ; l'écraser manuellement corromprait le corps.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "`deno lint --fix bad.ts` où une règle corrigeable (par exemple une correction au style no-extra-boolean-cast) correspond — ensuite bad.ts est quoi ?",
    "options": [
      "Réécrit avec la correction automatique de cette règle appliquée",
      "Inchangé, car --fix ne fait que rapporter",
      "Supprimé car il a échoué au lint",
      "Formaté partout avec les défauts de deno fmt"
    ],
    "correctIndex": 0,
    "explanation": "--fix applique sur place les retouches des règles corrigeables ; les constats non corrigeables sont seulement rapportés, et le formatage reste le travail de deno fmt.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Que imprime respectivement `console.log(import.meta.main)` dans le fichier d'entrée lancé via `deno run main.ts`, et dans un module assistant importé ?",
    "options": [
      "false dans les deux, car main ne sert que pour les scripts Worker",
      "true dans les deux modules du programme",
      "Il lève une erreur hors d'une portée worker",
      "true dans main.ts ; false dans l'assistant"
    ],
    "correctIndex": 3,
    "explanation": "import.meta.main marque uniquement le module point d'entrée ; les modules importés voient false.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "`queueMicrotask(() => console.log('micro')); Promise.resolve().then(() => console.log('promise')); console.log('sync'); setTimeout(() => console.log('timer'), 0);` s'imprime dans quel ordre ?",
    "options": [
      "sync, timer, micro, promise",
      "sync, micro, promise, timer",
      "micro, promise, sync, timer",
      "sync, promise, micro, timer"
    ],
    "correctIndex": 1,
    "explanation": "Les logs synchrones d'abord, puis les microtâches en file dans l'ordre d'enregistrement (queueMicrotask avant la réaction Promise ultérieure), puis la macrotâche temporisateur.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Que imprime `const a = [1,2]; const b = structuredClone(a); b.push(3); console.log(a.length)` ?",
    "options": [
      "3 (le clone partage le tableau)",
      "undefined car structuredClone renvoie une copie gelée",
      "2",
      "Il lève une erreur car les tableaux exigent du JSON"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone fait une copie profonde, donc muter le clone laisse la longueur d'origine à 2.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Que imprime `try { await Deno.readTextFile('./missing.txt'); } catch (e) { console.log(e.name); }` avec --allow-read ?",
    "options": [
      "NotFound",
      "PermissionDenied",
      "InvalidData",
      "TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Un chemin lisible manquant est une erreur NotFound ; les problèmes de permission remonteraient plutôt comme PermissionDenied.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Que imprime `const spec = 'jsr:@std/assert@1'; const m = await import(spec); console.log(typeof m.assertEquals)` avec le réseau/cache ?",
    "options": [
      "undefined car les imports jsr dynamiques ne sont pas pris en charge",
      "Il lève une erreur car les specifiers doivent être des littéraux",
      "object (l'espace de noms du module lui-même comme fonction)",
      "function"
    ],
    "correctIndex": 3,
    "explanation": "Un specifier variable se résout toujours comme specifier de module JSR à l'exécution, et assertEquals est une fonction exportée.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "`deno check` sur `const x: string = 42;` avec compilerOptions.types=[\"node\"] de deno.json et aucun @types/node présent — l'erreur est toujours de quel type ?",
    "options": [
      "Aucune erreur, car types restreint la vérification aux types node",
      "Une erreur d'assignation de type normale (number non assignable à string) ; types[] filtre uniquement les inclusions ambiantes",
      "Une erreur uniquement sur le paquet de types manquant, masquant l'assignation",
      "Il plante car types doit inclure dom"
    ],
    "correctIndex": 1,
    "explanation": "compilerOptions.types limite les types ambiants automatiquement inclus ; il ne désactive pas la vérification de types ordinaire du fichier.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "typescript"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Que imprime `import express from 'npm:express@4'; console.log(typeof express)` sous Deno ?",
    "options": [
      "object — les paquets CJS n'ont pas de défaut",
      "undefined tant que express() n'est pas appelé",
      "function (la fabrique CommonJS express comme export par défaut)",
      "Il lève une erreur car npm: ne peut pas charger du CJS"
    ],
    "correctIndex": 2,
    "explanation": "La compatibilité Node charge le paquet CJS et expose module.exports (la fonction express) comme export par défaut.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Gestionnaire : `() => { throw new Error('boom'); }` dans Deno.serve — que reçoit le client ?",
    "options": [
      "Une réponse 500 Internal Server Error (Deno journalise l'erreur du gestionnaire) plutôt qu'un blocage de la connexion",
      "Le texte littéral boom comme corps 200",
      "Un 404 car lever une erreur route vers not-found",
      "Le processus serveur se termine immédiatement"
    ],
    "correctIndex": 0,
    "explanation": "Une exception échappant à un gestionnaire est interceptée par le runtime du serveur, journalisée, et transformée en 500 pour cette requête.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Que fait `new Response('hello', { status: 204 })` construit dans Deno ?",
    "options": [
      "Il envoie quand même hello avec le statut 204",
      "Il écarte silencieusement hello et envoie un 204 vide",
      "Il change le statut en 200 pour garder le corps",
      "Il lève une erreur à la construction, car 204 ne doit pas avoir de corps"
    ],
    "correctIndex": 3,
    "explanation": "Les statuts sans corps (204/304) rejettent un corps non null à la construction selon la spécification fetch.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Que imprime `const r = await fetch('https://example.com/redirect', { redirect: 'manual' }); console.log(r.type, r.status)` pour un 301 ?",
    "options": [
      "basic 301 — le mode manual expose la réponse 3xx brute avec son statut et ses en-têtes",
      "opaqueredirect 0 — le mode manual donne une réponse filtrée opaque-redirect et ne suit pas",
      "followed 200 — manual suit quand même, juste sans corps",
      "error 0 — le mode manual rejette la promesse"
    ],
    "correctIndex": 1,
    "explanation": "Selon la spécification fetch, redirect:'manual' se résout avec une réponse filtrée opaqueredirect (type 'opaqueredirect', statut 0) au lieu de suivre ou d'exposer les détails 3xx.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "`await Deno.writeTextFile('./x.txt', 'hi');` exécuté avec `--allow-read` uniquement (fichier absent) — le résultat est quoi ?",
    "options": [
      "Il écrit quand même hi car read implique write",
      "Il invite et écrit sur approbation dans tout terminal",
      "Il rejette/échoue avec PermissionDenied ; x.txt n'est pas créé",
      "Il crée le fichier vide puis échoue"
    ],
    "correctIndex": 2,
    "explanation": "L'écriture exige --allow-write (à périmètre ou nu) ; la seule permission de lecture refuse la création/écriture.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Que imprime `console.log(Deno.uid())` sous `--allow-sys=uid` ?",
    "options": [
      "L'uid numérique de l'utilisateur courant comme nombre",
      "PermissionDenied car uid exigerait --allow-sys nu",
      "undefined — uid est un chemin de chaîne",
      "La chaîne du nom d'utilisateur au lieu d'un nombre"
    ],
    "correctIndex": 0,
    "explanation": "Les autorisations sys à périmètre exposent juste la requête nommée ; uid renvoie l'identifiant utilisateur numérique.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "La racine du workspace a `\"lock\": false` dans deno.json et un membre lance `deno cache` — deno.lock est quoi ?",
    "options": [
      "Créé quand même à la racine par cache",
      "Créé à la place dans le dossier du membre",
      "Créé uniquement après deno publish",
      "Non créé/utilisé pour le workspace, selon le réglage lock"
    ],
    "correctIndex": 3,
    "explanation": "L'option lock false désactive l'utilisation du lockfile pour cette portée de configuration, donc cache n'émet pas de deno.lock.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "workspaces-and-projects"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "`deno remove jsr:@std/assert` dans un projet dont la carte d'imports de deno.json associe '@std/assert' à jsr — l'entrée de la carte d'imports est quoi ?",
    "options": [
      "Laissée intacte ; seule la copie en cache est supprimée",
      "Retirée (ou mise à jour) avec le lockfile actualisé par Deno",
      "Remplacée automatiquement par un specifier npm:",
      "Conservée car remove ne fonctionne que sur package.json"
    ],
    "correctIndex": 1,
    "explanation": "deno remove modifie les déclarations de dépendances de deno.json, y compris les entrées de carte d'imports qu'il gère, puis met à jour le lock.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management",
      "deno-json"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Que imprime `const f = await Deno.open('./data.txt'); console.log((await f.stat()).isFile)` pour un fichier ordinaire ?",
    "options": [
      "false — isFile n'existe que sur Deno.stat pour les répertoires",
      "Il lève une erreur car stat ne fonctionne que par chemin",
      "true",
      "undefined car le stat de fichier n'a pas isFile"
    ],
    "correctIndex": 2,
    "explanation": "Le FileInfo issu d'un stat par chemin ou d'un stat de fichier ouvert expose isFile ; un fichier ordinaire donne true.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "`deno run --allow-net main.ts` où main appelle `Deno.env.get('PORT')` et PORT est défini dans le shell — la lecture fait quoi ?",
    "options": [
      "Lève une erreur/refus (PermissionDenied) car env n'a pas été accordé",
      "Renvoie la valeur PORT car net implique env",
      "Renvoie undefined silencieusement pour les lectures env non accordées",
      "Invite une fois puis renvoie PORT"
    ],
    "correctIndex": 0,
    "explanation": "L'accès env est une permission distincte ; --allow-net ne l'inclut pas, donc Deno.env.get est refusé.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Que imprime `class C { #secret = 42; reveal() { return this.#secret; } } console.log(new C().reveal())` dans un fichier .ts sous deno run ?",
    "options": [
      "Une erreur de type car #private exigerait --unstable",
      "undefined car les champs privés sont effacés",
      "Il lève une erreur à l'exécution dans le transpileur de Deno",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Les champs privés ECMAScript sont du JS ordinaire pris en charge par le moteur de Deno ; le mot-clé private de TypeScript diffère mais les champs # s'exécutent tels qu'écrits.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "web-apis"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "`deno publish --dry-run` dans un paquet sans le champ exports — la sortie est quoi ?",
    "options": [
      "Un dry-run réussi car exports ne compte qu'à la publication réelle",
      "Un échec de validation sur les exports manquants (le dry-run valide toujours la configuration publiable)",
      "Il publie sur un registre de test nommé dry-run",
      "Le paquet est téléversé mais marqué privé"
    ],
    "correctIndex": 1,
    "explanation": "La validation de publication, y compris exports, s'exécute même en mode dry-run ; un champ exports manquant échoue avant tout téléversement.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "deno-json"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "`Deno.serve({ onListen({ port }) { console.log('port', port); } }, handler)` avec le port 9000 — onListen reçoit quoi ?",
    "options": [
      "La Request de la première connexion",
      "undefined car les callbacks ne sont pas pris en charge",
      "Un objet dont port vaut 9000, journalisé au démarrage",
      "Le nombre 9000 directement comme argument"
    ],
    "correctIndex": 2,
    "explanation": "onListen reçoit les informations du serveur, y compris le port lié, remplaçant le log par défaut 'Listening on...' lorsqu'il est fourni.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Que imprime `const u = new URL('./sibling.ts', 'https://example.com/app/main.ts'); console.log(u.href)` ?",
    "options": [
      "https://example.com/app/sibling.ts",
      "https://example.com/sibling.ts",
      "./sibling.ts inchangé (le relatif reste relatif)",
      "https://example.com/app/main.ts/sibling.ts"
    ],
    "correctIndex": 0,
    "explanation": "La résolution d'URL remplace le dernier segment de chemin de la base, donnant l'URL du fichier voisin.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "modules-and-imports"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "`await fetch('https://api.example.com', { headers: { 'x-token': 't' } })` sous `--allow-net=other.com` uniquement — le résultat est quoi ?",
    "options": [
      "Il réussit car les en-têtes accordent l'accès à l'hôte",
      "Il réussit car fetch ignore les ports/hôtes du périmètre",
      "Il redirige automatiquement la requête vers other.com",
      "Il rejette avec une erreur de permission ; api.example.com n'est pas dans la liste autorisée"
    ],
    "correctIndex": 3,
    "explanation": "--allow-net à périmètre est une liste blanche d'hôtes ; un hôte non listé est refusé indépendamment des en-têtes.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "`t.step('does X', () => { assertEquals(1, 2); })` dans un Deno.test — le rapport du testeur est quoi ?",
    "options": [
      "Uniquement un avertissement interne ; le parent passe quand même",
      "Le test parent échoue et l'étape fautive est montrée imbriquée sous lui",
      "Deux tests de premier niveau sans rapport sont rapportés",
      "L'étape est réessayée jusqu'à réussir"
    ],
    "correctIndex": 1,
    "explanation": "Une étape qui lève fait échouer son étape et propage l'échec au rapport du test parent.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Un worker définit `self.onerror = (e) => console.log('caught', e.message)` pour ses propres erreurs non interceptées — est-ce le canal vers le thread principal ?",
    "options": [
      "Oui, self.onerror EST la notification au thread principal",
      "Ni l'un ni l'autre n'existe ; les erreurs de worker plantent le processus",
      "Non — self.onerror dans le worker gère les erreurs de la portée globale du worker ; le thread principal observe l'événement error de l'objet Worker",
      "Seul postMessage peut rapporter des erreurs"
    ],
    "correctIndex": 2,
    "explanation": "Chaque contexte a sa propre gestion d'erreurs ; la notification inter-thread au créateur passe par l'événement onerror/error de l'objet Worker dans le thread principal.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "`deno completions bash > ~/.bash_completion.d/deno` puis Tab après avoir tapé `deno ru` dans bash fait quoi ?",
    "options": [
      "Propose des complétions de sous-commandes deno comme run",
      "Lance immédiatement deno run",
      "Complète les noms de fichiers dans deno.json",
      "Télécharge le binaire deno"
    ],
    "correctIndex": 0,
    "explanation": "Le script généré apprend à bash à compléter les sous-commandes/indicateurs de deno ; il n'a aucun effet d'exécution ni de téléchargement.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Le paquet membre packages/a importe `jsr:@scope/b@*` où packages/b est un membre du workspace nommé @scope/b — la résolution utilise quoi ?",
    "options": [
      "Toujours la copie publiée du registre JSR",
      "Une erreur car les membres ne peuvent pas s'importer entre eux",
      "Le registre npm comme repli",
      "Le membre local du workspace (lien) plutôt qu'une version publiée récupérée"
    ],
    "correctIndex": 3,
    "explanation": "Les membres du workspace résolvent les specifiers jsr: vers les membres voisins en local, ce qui est l'objet du lien monorepo.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "modules-and-imports"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Que imprime `const o = { when: new Date(0) }; console.log(structuredClone(o).when instanceof Date)` ?",
    "options": [
      "false — les Dates se clonent en chaînes",
      "true",
      "Il lève une erreur car Date n'est pas clonable",
      "false — le clone donne un objet simple"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone préserve les instances Date (contrairement à JSON, qui sérialiserait), donc instanceof Date tient.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Que restreint --allow-write=./out, comparé à --allow-write nu ?",
    "options": [
      "Les lectures partout plus les écritures sous ./out",
      "Les écritures uniquement par des processus lancés depuis ./out",
      "Les écritures (API de création/troncature/écriture) uniquement sous ./out ; les autres chemins sont refusés",
      "Il accorde l'écriture sur ./out et la lecture sur tout le disque"
    ],
    "correctIndex": 2,
    "explanation": "Les périmètres d'écriture limitent les API de système de fichiers mutantes aux préfixes de chemins listés ; lire ailleurs exige toujours --allow-read.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Quel est le rôle d'un champ \"workspace\" qui liste des chemins de membres explicites au lieu d'un glob ?",
    "options": [
      "Il énumère les membres un par un, donc seuls ces dossiers sont traités comme paquets du workspace",
      "Il exclut les dossiers listés de chaque membre",
      "Les listes explicites désactivent le lockfile partagé",
      "Les membres d'une liste explicite ne peuvent pas dépendre les uns des autres"
    ],
    "correctIndex": 0,
    "explanation": "Un tableau members peut contenir des chemins explicites ou des globs ; les entrées explicites inscrivent exactement ces paquets dans le workspace.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "deno-json"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Comment Deno.serve gère-t-il les montées en HTTP/2 ou WebSocket dans un gestionnaire, à haut niveau ?",
    "options": [
      "Uniquement via des serveurs de compatibilité node:http",
      "Les gestionnaires ne peuvent pas participer ; le runtime monte tout automatiquement",
      "La montée WebSocket exige --allow-run",
      "Via des API web standards sur la Request/Response (par exemple la montée avec Deno.upgradeWebSocket), construites sur le même contrat de gestionnaire"
    ],
    "correctIndex": 3,
    "explanation": "Deno.serve vous donne la Request brute et des helpers comme upgradeWebSocket pour revendiquer la connexion pour un WebSocket.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "fetch-and-networking"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Que fait fetch() avec une URL relative comme fetch('/api') dans un script serveur Deno (pas de base navigateur) ?",
    "options": [
      "Il se résout automatiquement contre http://localhost:8000",
      "Il lève une erreur car il n'y a aucune URL de base contre laquelle résoudre '/api' dans un contexte non navigateur",
      "Il se résout contre le répertoire courant comme un chemin de fichier",
      "Un fetch relatif est réécrit vers https://deno.com"
    ],
    "correctIndex": 1,
    "explanation": "Le fetch côté serveur exige des URL absolues (ou une base explicite via new Request(url, base)) ; il n'y a pas d'origine de page contre laquelle résoudre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "runtime-core"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Que fait Deno.remove(path, { recursive: true }) que la forme non récursive ne fait pas ?",
    "options": [
      "Il supprime aussi le répertoire parent ensuite",
      "Il déplace le chemin vers un dossier corbeille/annulation",
      "Il supprime un arbre de répertoires ; sans recursive, supprimer un répertoire non vide échoue",
      "La suppression récursive ignore les contrôles de permission"
    ],
    "correctIndex": 2,
    "explanation": "recursive:true permet de supprimer des répertoires peuplés ; les contrôles de permission s'appliquent toujours dans les deux formes.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Qu'apporte le CustomEvent global par rapport à un Event simple dans Deno ?",
    "options": [
      "Une propriété detail portant des données arbitraires avec l'événement",
      "Une transmission automatique aux écouteurs Deno.env",
      "La persistance des événements entre redémarrages",
      "L'enregistrement typé d'écouteurs dans le runtime"
    ],
    "correctIndex": 0,
    "explanation": "CustomEvent(event, { detail }) attache des données structurées à un événement transmis, le motif standard de la plateforme web.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "À quoi sert --coverage lors de l'exécution de deno test ?",
    "options": [
      "Il exécute les tests contre chaque branche d'un dépôt git",
      "Il augmente les multiplicateurs de délai de test",
      "Il téléverse automatiquement les résultats vers un service de couverture",
      "Il enregistre quelles lignes/branches les tests ont exécutées pour que deno coverage puisse les rapporter"
    ],
    "correctIndex": 3,
    "explanation": "--coverage instrumente l'exécution et stocke des données que deno coverage rend ensuite (tableau ou --lcov) ; rien n'est téléversé automatiquement.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "debugging-and-coverage"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Que produit l'exclusion d'un tag dans la configuration lint de deno.json, par exemple exclure le tag 'recommended' ?",
    "options": [
      "Cela formate les fichiers sans ces tags",
      "Cela arrête l'exécution des règles de ce tag, restreignant l'ensemble de règles de lint",
      "Cela retire le tag des commentaires de tous les fichiers",
      "Les règles de tag exclu s'exécutent toujours mais avertissent seulement"
    ],
    "correctIndex": 1,
    "explanation": "lint.rules.tags include/exclude sélectionnent des ensembles de règles ; exclure un tag retire entièrement ses règles de l'ensemble actif.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Comment les arguments après le nom propre d'une tâche sont-ils passés lors de l'exécution de deno task ?",
    "options": [
      "Ils sont ignorés sauf si la tâche déclare des args",
      "Ils deviennent des variables d'environnement de la tâche",
      "Les arguments supplémentaires après `deno task <name>` sont ajoutés à la ligne de commande de la tâche",
      "Ils ne sont valides qu'avant le nom de la tâche"
    ],
    "correctIndex": 2,
    "explanation": "deno task greet -- world ajoute world à la commande de greet, donc le script le voit dans Deno.args (le séparateur -- est le style shell conventionnel).",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "cli-tooling"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Quelle est la différence entre un worker module et un worker classique dans Deno ?",
    "options": [
      "Un worker module (type:'module') peut utiliser import/export ; un worker classique exécute un seul script classique",
      "Les workers classiques sont plus rapides car ils sautent l'analyse",
      "Les workers module partagent les globaux avec le thread principal",
      "Les workers classiques prennent en charge le top-level await, pas les workers module"
    ],
    "correctIndex": 0,
    "explanation": "type:'module' active la sémantique des modules ES (imports, top-level await) dans le worker ; les workers classiques chargent un seul script simple.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "modules-and-imports"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Comment un programme Deno qui a besoin d'un secret en production doit-il l'obtenir, plutôt que de le coder en dur ?",
    "options": [
      "Cuit dans les tâches de deno.json comme chaîne littérale",
      "Récupéré depuis une URL publique de collage au démarrage",
      "Stocké dans un commentaire en tête de main.ts",
      "Depuis l'environnement (ou un magasin de secrets injecté comme variables d'environnement), lu avec Deno.env sous un --allow-env à périmètre"
    ],
    "correctIndex": 3,
    "explanation": "Les secrets injectés par l'environnement gardent les identifiants hors du source et de l'historique ; Deno.env est le chemin de lecture runtime, borné par la permission.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Que produit `deno types` ?",
    "options": [
      "Une liste de chaque type utilisé dans le projet courant",
      "Les fichiers de déclaration TypeScript (.d.ts) fournis avec ce runtime Deno, pour l'usage éditeur/outillage",
      "Les types générés pour un paquet JSR que vous publiez",
      "Les erreurs de type du dernier deno check exécuté"
    ],
    "correctIndex": 1,
    "explanation": "deno types imprime le contenu .d.ts de la lib propre du runtime (utile pour configurer les éditeurs) ; les types du projet viennent plutôt de deno check/info.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Qu'est-ce qui doit être vrai des numéros de version d'un paquet JSR ?",
    "options": [
      "Toute chaîne est acceptée comme version",
      "Les versions s'auto-incrémentent à chaque publication",
      "Elles suivent le versionnement sémantique, et les versions publiées sont immuables sur JSR",
      "Les versions publiées peuvent être écrasées avec un indicateur force"
    ],
    "correctIndex": 2,
    "explanation": "JSR exige un semver valide et interdit de remplacer une version publiée, pour que les lockfiles des consommateurs restent fiables.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "dependency-management"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Comment Deno représente-t-il une ligne de pile pour du code TypeScript dans les sessions --inspect ?",
    "options": [
      "Mappée vers les lignes source .ts d'origine via les source maps, pas le JS émis",
      "Montrée comme des positions d'octet-code V8 brutes",
      "Disponible uniquement avec --unstable-debugger",
      "Les piles montrent toujours les fichiers JavaScript compilés"
    ],
    "correctIndex": 0,
    "explanation": "Deno sert des source maps à l'inspecteur pour que points d'arrêt et piles pointent vers le TypeScript que vous avez écrit.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "typescript"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Quelle est la forme du résultat de output() de Deno.Command ?",
    "options": [
      "Une seule chaîne décodée combinant stdout et stderr",
      "Un flux readline des lignes de sortie de l'enfant",
      "Juste le code de sortie comme nombre",
      "Un objet avec code/success et des tableaux d'octets stdout/stderr (Uint8Array)"
    ],
    "correctIndex": 3,
    "explanation": "output() recueille les flux de l'enfant comme octets plus les informations de sortie ; décoder stdout est votre travail (par exemple TextDecoder), contrairement aux API de lignes au style spawn.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Qu'ajoute deno info --json par rapport à deno info simple ?",
    "options": [
      "Une sortie couleur lisible supplémentaire",
      "Un JSON lisible par machine décrivant modules, dépendances et emplacements de cache (pour l'outillage)",
      "Une copie JSON du contenu de deno.lock",
      "Des métadonnées de publication pour les paquets JSR"
    ],
    "correctIndex": 1,
    "explanation": "--json bascule les mêmes données de diagnostic en forme structurée que les scripts peuvent consommer, au lieu du rapport terminal.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "dependency-management"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Pourquoi deux specifiers qui se résolvent vers la même URL via des chaînes différentes chargent-ils parfois une seule instance de module ?",
    "options": [
      "Deno déduplique uniquement par nom de fichier de base",
      "Chaque chaîne de specifier crée toujours une instance séparée",
      "Parce que Deno indexe les modules par leur URL résolue, donc les alias d'une même URL partagent une seule instance évaluée",
      "Les alias se chargent deux fois mais partagent silencieusement les exports mutables"
    ],
    "correctIndex": 2,
    "explanation": "L'identité de module suit l'URL résolue ; atteindre la même URL par deux orthographes de specifier donne la même instance (des URL différentes, par exemple par chaînes de requête différentes, sont distinctes).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Que ne fait PAS le champ \"imports\" dans deno.json ?",
    "options": [
      "Il n'installe pas de paquets lui-même comme npm install modifie node_modules ; il associe des specifiers à des résolutions que Deno récupère ensuite/met en cache",
      "Associer des specifiers nus à des URL ou des chemins locaux",
      "Rediriger un specifier vers une autre version",
      "Vivre aux côtés d'un lockfile pour la reproductibilité"
    ],
    "correctIndex": 0,
    "explanation": "Imports est une carte de résolution de specifiers ; la récupération/la mise en cache/le verrouillage passent par le chargement normal de modules, pas par une étape d'installation.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json",
      "dependency-management"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Quelle compatibilité doit utiliser un paquet npm qui exige le détenteur process.exit de Node sous Deno ?",
    "options": [
      "Un fichier polyfill process écrit à la main importé en premier",
      "--allow-all remplace le besoin de process",
      "Les paquets npm doivent être réécrits pour utiliser Deno.exit",
      "node:process (process global) fourni par la couche de compatibilité Node"
    ],
    "correctIndex": 3,
    "explanation": "La compatibilité Node de Deno fournit les intégrés node:, y compris process, donc la plupart des paquets CJS s'exécutent sans modification.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Que fait Response.json(data) que new Response(JSON.stringify(data)) ne fait pas pour vous ?",
    "options": [
      "Il diffuse le JSON sans jamais le mettre en tampon",
      "Il définit automatiquement le type de contenu application/json en plus de sérialiser le corps",
      "Il valide les données contre un schéma",
      "Il renvoie une Response de statut 201 par défaut"
    ],
    "correctIndex": 1,
    "explanation": "Response.json gère la sérialisation et l'en-tête de type de contenu JSON ; le statut vaut 200 par défaut dans les deux formes.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Comment Deno gère-t-il un fetch() vers une URL http:// quand seule une autorisation https était prévue ?",
    "options": [
      "http est silencieusement monté en https toujours",
      "Les URL http sont toujours refusées dans Deno",
      "La permission est par hôte/URL indépendamment de la formulation du schéma ; --allow-net accorde l'hôte, et les deux schémas vers cet hôte sont régis par la même liste d'autorisations",
      "Le schéma sélectionne un indicateur de permission distinct"
    ],
    "correctIndex": 2,
    "explanation": "La permission réseau est bornée par hôte (éventuellement hôte:port) ; il n'y a pas d'indicateur allow-http distinct, donc soyez délibéré sur les hôtes accordés.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "fetch-and-networking",
      "permissions"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que renvoie Deno.pid, et quelle permission exige-t-il ?",
    "options": [
      "Le pid numérique du processus courant, exigeant --allow-sys (ou une autorisation sys à périmètre pour pid)",
      "Le pid du shell parent sans aucune permission",
      "Un nom d'hôte chaîne de la machine",
      "Le pid du sous-processus lancé le plus récemment uniquement"
    ],
    "correctIndex": 0,
    "explanation": "pid est une requête sys : Deno.pid() renvoie l'identifiant numérique de ce processus et est conditionné par la portée --allow-sys, contrairement aux métadonnées Deno.version sans permission.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Quelle commande vérifie que les types et le graphe de modules d'un projet Deno sont sains sans exécuter le programme ?",
    "options": [
      "deno run --check-only (aucun mode de ce type)",
      "deno lint --types",
      "deno publish --dry-run dans des projets non-paquet",
      "deno check"
    ],
    "correctIndex": 3,
    "explanation": "deno check vérifie les types et résout le graphe sans exécuter le code utilisateur ; --check-only n'est pas un mode d'exécution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "cli-tooling",
      "typescript"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Que permet --allow-env=CI,HOME de plus que --allow-env=CI ?",
    "options": [
      "Définir toute variable dont le nom contient CI",
      "Lire les variables CI et HOME ; toutes les autres restent refusées",
      "Lire HOME depuis le fichier .env automatiquement",
      "Des écritures env illimitées mais des lectures à périmètre"
    ],
    "correctIndex": 1,
    "explanation": "Les périmètres séparés par virgules unissent les variables nommées sous un seul indicateur ; les noms non listés restent refusés pour get comme pour set.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Pourquoi `deno fmt` peut-il réordonner ou regrouper des accolades d'une façon qui surprend quelqu'un qui attend un style fixe ?",
    "options": [
      "fmt préserve le style de l'auteur et ne corrige que l'indentation",
      "fmt utilise l'émetteur du compilateur TypeScript",
      "Parce que deno fmt applique les choix de formatage canoniques de Deno (via dprint), configurables uniquement via ses options exposées",
      "Le réordonnancement vient de deno lint --fix, pas de fmt"
    ],
    "correctIndex": 2,
    "explanation": "deno fmt est opinatif et la configuration expose des options comme lineWidth/indentation ; il ne préserve pas un style d'auteur arbitraire.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Que vérifie Deno.permissions.query({ name: 'run', cmd: 'git' }) qu'une requête simple ne vérifie pas ?",
    "options": [
      "Si la permission d'exécuter cette commande précise est accordée, pas seulement run en général",
      "Si un sous-processus nommé git s'exécute actuellement",
      "Il lance git avec des permissions héritées",
      "Query avec cmd est uniquement informatif en lecture seule pour env"
    ],
    "correctIndex": 0,
    "explanation": "Les requêtes à périmètre reflètent les indicateurs à périmètre : name plus périmètre (cmd/path/host) interroge cette autorisation étroite, par exemple pour run.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "runtime-core"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Que contrôle le champ \"exports\" propre d'un membre de workspace quand d'autres membres l'importent par nom de paquet ?",
    "options": [
      "Les motifs de découverte des fichiers de test du membre",
      "Si le membre partage le lockfile racine",
      "La largeur de ligne fmt du membre",
      "Quels points d'entrée les consommateurs de ce paquet membre peuvent importer"
    ],
    "correctIndex": 3,
    "explanation": "Exports associe les sous-chemins publics du paquet pour les importateurs — même rôle que dans un paquet publiable autonome.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects",
      "modules-and-imports"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Comment un gestionnaire Deno.serve peut-il distinguer une requête GET pour /users/42 d'une pour /users/43 sans routeur ?",
    "options": [
      "En lisant Deno.args, qui reçoit le chemin",
      "En inspectant les segments de new URL(req.url).pathname (ou l'URL complète) dans le gestionnaire",
      "Les gestionnaires reçoivent automatiquement un objet req.params",
      "Seuls les frameworks peuvent inspecter le chemin"
    ],
    "correctIndex": 1,
    "explanation": "Deno.serve de base vous remet la Request ; dériver les segments de route de son URL est la technique de départ sur laquelle les routeurs sont construits.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Avec quoi fetch() se résout-il pour une réponse 404 (avant de lire le corps) ?",
    "options": [
      "Une promesse rejetée avec le 404 comme exception",
      "undefined, car les statuts d'erreur n'ont pas d'objet réponse",
      "Une Response de statut 404 — fetch ne rejette que sur les échecs réseau/permission, pas sur les statuts d'erreur HTTP",
      "Une redirection automatique vers une page d'erreur"
    ],
    "correctIndex": 2,
    "explanation": "fetch suit le modèle web : les statuts d'erreur HTTP se résolvent normalement et votre code vérifie res.ok/status ; seuls les échecs de transport/permission rejettent.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Quelle API crée un fichier temporaire avec un nom unique généré dans Deno ?",
    "options": [
      "await Deno.makeTempFile() (asynchrone ; éventuellement avec un répertoire et un suffixe)",
      "Deno.createTempFileSync() reproduit la forme asynchrone",
      "Les fichiers temporaires ne se créent qu'avec Deno.writeFileSync(path)",
      "makeTempFileSync() est le nom documenté"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers temporaires de Deno sont asynchrones (makeTempFile/makeTempDir) et renvoient un chemin qui ne collisionne pas avec des fichiers existants ; les approximations synchrones nommées pareil n'existent pas.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "runtime-core"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Qu'apporte l'ajout d'un écouteur d'événement avec { once: true } sur un EventTarget dans Deno ?",
    "options": [
      "L'événement ne peut être transmis qu'une seule fois globalement",
      "Les écouteurs once s'exécutent avant tous les autres écouteurs",
      "Cela fait renvoyer à dispatchEvent le nombre d'écouteurs",
      "L'écouteur est retiré automatiquement après sa première invocation"
    ],
    "correctIndex": 3,
    "explanation": "once est une option standard d'EventTarget : le premier appel retire automatiquement l'écouteur, empêchant une gestion répétée.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Sur quoi correspond deno test --filter <pattern> ?",
    "options": [
      "Uniquement les noms de fichiers sur le disque",
      "Les noms de tests (y compris les noms d'étapes), n'exécutant que les tests dont les noms correspondent",
      "Les messages d'assertion dans les tests",
      "Les noms de branches git pour des tests conditionnels"
    ],
    "correctIndex": 1,
    "explanation": "--filter sélectionne les tests par motif de nom à l'exécution, à distinguer des motifs de découverte de fichiers.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Comment empêcher deno lint de vérifier un fichier généré dans un projet ?",
    "options": [
      "Ajouter le fichier à deno.lock",
      "Le renommer en .ts pour que le lint l'ignore",
      "Exclure son chemin dans deno.json (lint exclude / fmt exclude selon le cas), pour que l'outil le saute",
      "Le lint vérifie toujours tout ; l'exclusion est impossible"
    ],
    "correctIndex": 2,
    "explanation": "Les exclusions de chemins dans la configuration lint/format de deno.json gardent les fichiers générés hors de la portée de ces outils.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Dans quel environnement les commandes deno task s'exécutent-elles ?",
    "options": [
      "L'environnement hérité du shell appelant (de sorte que PATH, les variables CI et les secrets exportés passent)",
      "Un environnement propre ne contenant que PATH",
      "Uniquement les variables déclarées dans les tâches de deno.json",
      "L'environnement est effacé pour la reproductibilité"
    ],
    "correctIndex": 0,
    "explanation": "Les tâches s'exécutent via le shell de la plateforme en héritant de votre environnement — c'est ainsi que PATH et les secrets les atteignent ; une tâche qui a besoin d'une valeur précise doit la définir dans sa commande.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "environment"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Quand terminer un worker occupé avec worker.terminate() est-il préférable à poster un message d'arrêt ?",
    "options": [
      "Préférez toujours terminate ; les messages sont dépréciés",
      "Terminate termine aussi le thread principal",
      "Les messages ne peuvent pas du tout être postés aux workers",
      "Quand le worker est bloqué dans un calcul synchrone et ne peut pas traiter un message"
    ],
    "correctIndex": 3,
    "explanation": "Une boucle d'événements bloquée ne peut pas recevoir un message gracieux, donc terminate() est l'échappatoire ; les workers réactifs doivent s'arrêter par message.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Que fait Deno.env.set à propos de variables déjà exportées par le shell ?",
    "options": [
      "Il écrit dans l'environnement du shell parent",
      "Il remplace la valeur dans la vue d'environnement du processus (pour ce processus ; il n'exporte pas vers le shell parent)",
      "Il exige --allow-env avec une portée nue uniquement",
      "Définir une variable existante lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "env.set mute la copie d'environnement du processus courant ; il ne peut pas modifier le shell qui a lancé Deno, et est régi par la portée --allow-env.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Pourquoi Deno vérifie-t-il les types par défaut à l'exécution, contrairement aux exécuteurs uniquement transpileurs ?",
    "options": [
      "Parce que V8 exige les types pour s'exécuter",
      "La vérification de types est faite par le JIT du binaire Deno",
      "Pour attraper tôt les erreurs de type avec un outillage zéro-configuration ; --no-check y renonce pour la vitesse ou les flux JS uniquement",
      "Les transpileurs ne peuvent pas émettre du JavaScript sans types"
    ],
    "correctIndex": 2,
    "explanation": "La conception tout-terrain de Deno vérifie les .ts à l'exécution par défaut ; deno run --no-check (et test --no-check) l'esquive délibérément.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Quel est le problème des « slow types » d'un paquet JSR au moment de la publication ?",
    "options": [
      "Des exports dont les types inférés sont trop complexes/lents à vérifier rapidement pour les éditeurs des consommateurs, signalés par le lint de publication",
      "Un paquet qui ne se charge que sur des réseaux lents",
      "Les paquets version 0.x sont étiquetés slow types",
      "Des types générés en JavaScript au lieu de TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "deno publish avertit/échoue sur les exports exigeant une inférence lourde (slow types) car les consommateurs paient ce coût dans leurs IDE.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Comment se comporte un point d'arrêt d'inspecteur dans un module top-level await dans Deno ?",
    "options": [
      "Les modules top-level await ne peuvent pas être débogués",
      "Les points d'arrêt ne se lient qu'avant le premier await",
      "Il exige d'abord de mettre le code dans une fonction",
      "Il se met en pause quand l'exécution l'atteint après la résolution des awaits précédents, avec des positions .ts mappées par source map"
    ],
    "correctIndex": 3,
    "explanation": "L'évaluation asynchrone de module traverse toujours l'inspecteur normalement ; les points await suspendent simplement l'exécution jusqu'à reprise/fin.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage",
      "modules-and-imports"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Quelle est la principale différence entre les défauts de Deno.serve et appeler manuellement Deno.listen + des boucles au style serveHttp ?",
    "options": [
      "Le listen manuel est conscient de HTTP et serve est du TCP brut",
      "Deno.serve gère le cycle de vie HTTP pour vous ; le listen manuel donne des connexions brutes pour lesquelles vous devez implémenter HTTP vous-même",
      "Les deux exigent d'écrire votre propre terminaison TLS identiquement",
      "Deno.serve ne sert qu'aux frameworks, pas au code d'application"
    ],
    "correctIndex": 1,
    "explanation": "Deno.serve est le serveur HTTP haut niveau pris en charge ; descendre à listen/accept signifie implémenter la gestion du protocole soi-même.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "http-server"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Que fait deno upgrade ?",
    "options": [
      "Met à jour chaque dépendance npm vers la dernière version",
      "Met à jour le schéma de deno.json de v1 vers v2 sur place",
      "Télécharge et installe une version Deno plus récente sur place (auto-mise à jour), lorsque la permission le permet",
      "Il met à jour uniquement le format du lockfile du projet"
    ],
    "correctIndex": 2,
    "explanation": "deno upgrade est le mécanisme d'auto-mise à jour de la CLI ; les mises à jour de dépendances relèvent plutôt de deno add/update.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Que signifient les specifiers nus dans un fichier Deno situé hors de tout projet deno.json/package.json ?",
    "options": [
      "Ils ne peuvent être résolus ni par carte d'imports ni par recherche de paquet, donc le chargement échoue sauf à les rendre absolus (URL/node:/npm:/jsr:) ou à fournir une configuration",
      "Ils se résolvent automatiquement contre DENO_DIR",
      "Les specifiers nus retombent sur le répertoire courant comme import de répertoire",
      "Tout nom nu est traité comme une URL https vers deno.land"
    ],
    "correctIndex": 0,
    "explanation": "La résolution exige une correspondance (carte d'imports, package.json ou schéma explicite) ; un fichier orphelin n'en a aucune, donc les imports nus échouent.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Pourquoi épingler un major jsr: comme @1 dans une carte d'imports plutôt que suivre la toute-dernière ?",
    "options": [
      "@1 signifie exactement la version 1.0.0 pour toujours",
      "La toute-dernière est toujours plus sûre en production",
      "Les cartes d'imports ne peuvent pas utiliser de plages, uniquement des épingles exactes",
      "Pour limiter le risque de changements cassants à une seule ligne majeure tout en recevant encore les mises à jour 1.x compatibles, épinglées exactement par le lockfile"
    ],
    "correctIndex": 3,
    "explanation": "Les specifiers majeurs équilibrent fraîcheur et stabilité, et le lockfile enregistre le build précis utilisé par chaque machine.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Quel global propre à Node Deno fournit-il pour le code qui attend __dirname ?",
    "options": [
      "Un __dirname global injecté dans chaque module",
      "La compatibilité Node fournit des helpers fondés sur fileURLToPath(import.meta.url) via node:url ; __dirname lui-même n'est pas un global Deno, donc le code ESM dérive les chemins de import.meta.url",
      "__filename et __dirname existent tous deux en ESM Deno",
      "Deno définit toujours __dirname sur le répertoire courant"
    ],
    "correctIndex": 1,
    "explanation": "L'ESM n'a __dirname nulle part ; utilisez new URL('.', import.meta.url) / fileURLToPath — les shims de compatibilité Node gèrent les paquets CJS en interne.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat",
      "modules-and-imports"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Comment un gestionnaire peut-il définir un cookie dans une réponse Deno.serve ?",
    "options": [
      "Via le helper res.cookie() sur Response",
      "Les cookies exigent --allow-env=COOKIE",
      "En ajoutant un en-tête Set-Cookie (répétable) aux en-têtes de la Response",
      "Seuls les frameworks peuvent définir des cookies"
    ],
    "correctIndex": 2,
    "explanation": "Fetch Headers prennent en charge Set-Cookie ; ajoutez plutôt que définir lorsque vous envoyez plusieurs cookies.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Que permet d'éviter typiquement la construction d'une requête GET fondée sur URLSearchParams pour fetch ?",
    "options": [
      "La concaténation manuelle de chaînes des paramètres de requête (erreurs d'encodage pour les espaces, &, etc.)",
      "Le fait de devoir passer --allow-net deux fois",
      "L'encodage de l'hôte de l'URL",
      "Le suivi automatique des redirections"
    ],
    "correctIndex": 0,
    "explanation": "URLSearchParams/URL gère correctement le percent-encoding, évitant les bogues de requête faits à la main.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Que change Deno.chmod(path, 0o755), et sous quelle permission ?",
    "options": [
      "Le contenu du fichier, exigeant --allow-read",
      "La propriété du fichier, exigeant --allow-sys",
      "Il ne fonctionne que sur les fichiers créés par ce processus",
      "Les bits de permission d'un fichier, exigeant --allow-write pour le chemin"
    ],
    "correctIndex": 3,
    "explanation": "chmod ajuste les bits de mode sous la portée de permission d'écriture ; ce n'est ni une API de contenu ni de propriété.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Qu'apporte performance.now() dans Deno au-delà de Date.now() ?",
    "options": [
      "La date et l'heure murales en UTC",
      "Un horodatage monotone haute résolution (ms fractionnaires) insensible aux changements d'horloge système",
      "Un horodatage exigeant --allow-sys",
      "Un jitter aléatoire pour l'équité des benchmarks"
    ],
    "correctIndex": 1,
    "explanation": "performance.now est l'horloge monotone de la plateforme web pour mesurer des durées ; Date.now est l'heure murale et peut sauter.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Que mesure deno bench que deno test ne mesure pas ?",
    "options": [
      "Si le code passe la vérification de types plus vite",
      "L'usage mémoire du binaire Deno à l'installation",
      "Le temps d'exécution des fonctions de benchmark (avec rapport d'itérations), séparé des assertions de test réussite/échec",
      "La latence réseau vers JSR"
    ],
    "correctIndex": 2,
    "explanation": "deno bench exécute des fichiers/fonctions *bench* et rapporte des statistiques de temps ; les tests vérifient plutôt la correction.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Quel est l'effet de chemins lint 'exclude' qui recouvrent des exclusions fmt dans deno.json ?",
    "options": [
      "Chaque outil respecte sa propre liste d'exclusions ; un chemin doit être exclu pour qu'un outil le saute (ce sont des configurations distinctes)",
      "Exclure d'un outil exclut automatiquement de l'autre",
      "Les deux outils suppriment alors les fichiers",
      "Les exclusions sont globales uniquement à la racine du workspace"
    ],
    "correctIndex": 0,
    "explanation": "Le lint et le fmt gardent une configuration séparée (y compris les exclusions), donc les fichiers générés peuvent devoir être exclus explicitement de chaque outil.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Que imprime `const path = './data/../data/file.txt'; const u = new URL(path, import.meta.url); console.log(u.pathname.endsWith('/data/file.txt'))` ?",
    "options": [
      "false — .. est préservé littéralement dans pathname",
      "Il lève une erreur car les bases d'URL relatives ne sont pas prises en charge",
      "true uniquement après que Deno.readTextFile l'a récupéré",
      "true — la résolution d'URL normalise le segment .."
    ],
    "correctIndex": 3,
    "explanation": "new URL résout les segments point contre la base, regroupant data/../data en data, donc le pathname se termine par /data/file.txt.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "modules-and-imports"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "`console.log(typeof Deno.makeTempFile)` et `await Deno.makeTempFile({ suffix: '.log' })` — le chemin renvoyé se termine par quoi ?",
    "options": [
      "function, et le chemin se termine toujours par .tmp",
      ".log (suffixe respecté), et la valeur journalisée en premier est function",
      "undefined — makeTempFile n'est pas une fonction",
      "Il lève une erreur car le suffixe exige une option dir"
    ],
    "correctIndex": 1,
    "explanation": "makeTempFile est une fonction renvoyant un chemin généré ; options.suffix est ajouté au nom généré.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "EventTarget : `const t = new EventTarget(); let n = 0; t.addEventListener('ping', () => n++, { once: true }); t.dispatchEvent(new Event('ping')); t.dispatchEvent(new Event('ping')); console.log(n)` imprime quoi ?",
    "options": [
      "2 — once n'affecte que les écouteurs asynchrones",
      "0 — dispatchEvent exige une fenêtre DOM",
      "1",
      "Il lève une erreur car EventTarget n'existe que dans les navigateurs"
    ],
    "correctIndex": 2,
    "explanation": "once:true retire automatiquement après la première transmission, donc le deuxième ping n'a pas d'écouteur et n reste à 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "`deno test --filter adds` avec des tests nommés 'adds numbers' et 'subtracts' exécute quoi ?",
    "options": [
      "Uniquement 'adds numbers' (le nom correspond au filtre)",
      "Les deux, car le filtre correspond aux fichiers et non aux noms",
      "Aucun, car --filter exige un fichier regex",
      " subtracts aussi, comme cas par défaut"
    ],
    "correctIndex": 0,
    "explanation": "--filter sélectionne par motif de nom de (sous-)test ; les tests qui ne correspondent pas sont sautés dans cette exécution.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "`deno.json` exclut au lint './gen/**' et `deno lint` s'exécute sur gen/out.ts avec une erreur de lint — l'erreur est quoi ?",
    "options": [
      "Rapportée, car les exclusions ne s'appliquent qu'à fmt",
      "Rapportée comme avertissement seulement",
      "Le lint supprime gen/out.ts",
      "Non rapportée — le chemin exclu est sauté par le lint"
    ],
    "correctIndex": 3,
    "explanation": "Les exclusions de chemins du lint retirent les fichiers de la portée du lint entièrement, contrairement à fmt qui a sa propre liste d'exclusions.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "deno-json"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Que imprime `deno task greet -- Ada` où greet est `deno run greet.ts` et greet.ts journalise Deno.args[0] ?",
    "options": [
      "-- (le séparateur est transmis)",
      "Ada",
      "undefined car les args de tâche sont supprimés",
      "Ada uniquement si greet déclare des args dans deno.json"
    ],
    "correctIndex": 1,
    "explanation": "Les arguments après le nom de la tâche (conventionnellement après --) sont ajoutés à la commande de la tâche, atterrissant dans Deno.args du script.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Worker principal : `w.postMessage('stop')` ; le worker est occupé dans une boucle while synchrone et ne lit jamais les messages. Le principal appelle ensuite `w.terminate()`. Résultat ?",
    "options": [
      "Le message d'arrêt est traité en premier, puis il se termine proprement",
      "terminate() se met en file derrière la boucle",
      "Le worker est tué immédiatement malgré le message d'arrêt non lu",
      "Les deux threads se terminent ensemble"
    ],
    "correctIndex": 2,
    "explanation": "terminate() arrête de force le thread worker ; une boucle d'événements bloquée ne peut pas honorer d'abord un message gracieux en file.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Que imprime `Deno.env.set('MODE', 'prod'); console.log(Deno.env.get('MODE'))` sous `--allow-env=MODE` ?",
    "options": [
      "prod",
      "Il lève une erreur car MODE n'était pas dans le shell",
      "L'ancienne valeur MODE du shell",
      "undefined — set ne fonctionne que pour les variables non définies"
    ],
    "correctIndex": 0,
    "explanation": "Une autorisation env à périmètre couvre à la fois la lecture et l'écriture de cette variable nommée dans le processus.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment",
      "permissions"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Que imprime `deno run --no-check main.ts` où main.ts a `const s: string = 42; console.log(s)` ?",
    "options": [
      "Une erreur de type avant l'exécution, sortie 1",
      "42 uniquement après une invite pour sauter les vérifications",
      "Rien — --no-check désactive aussi l'exécution",
      "42 (s'exécute bien ; la vérification de types est sautée)"
    ],
    "correctIndex": 3,
    "explanation": "--no-check supprime la vérification de types par défaut à l'exécution, donc le programme (non vérifié) s'exécute et journalise 42.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "cli-tooling"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Un gestionnaire renvoie `Response.json({ ok: true })` — un client voit Content-Type quoi ?",
    "options": [
      "text/plain; charset=utf-8 (le défaut Response pour les chaînes)",
      "application/json (défini par Response.json)",
      "application/x-www-form-urlencoded",
      "Aucun type de contenu n'est défini automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Response.json sérialise et définit le type de contenu application/json pour vous, contrairement à un corps chaîne nu qui vaut par défaut text/plain.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "`const res = await fetch('https://missing.example.invalid');` avec --allow-net sur une machine sans DNS pour cet hôte — le résultat ?",
    "options": [
      "Il se résout avec le statut 404",
      "Il se résout avec le statut 0 et un corps vide",
      "La promesse rejette avec une erreur réseau/DNS",
      "Il réessaie indéfiniment jusqu'à ce que le DNS réussisse"
    ],
    "correctIndex": 2,
    "explanation": "Les hôtes irrésolubles sont des échecs de transport, donc fetch rejette (au style TypeError) plutôt que de résoudre un statut HTTP.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Que fait `await Deno.remove('./empty-dir', { recursive: true })` sur un répertoire vide existant sous --allow-write ?",
    "options": [
      "Supprime le répertoire avec succès",
      "Lève une erreur car recursive ne sert que pour les fichiers",
      "Exige --allow-read en plus pour faire quoi que ce soit",
      "Laisse le répertoire mais le vide"
    ],
    "correctIndex": 0,
    "explanation": "recursive autorise la suppression de répertoires (vides ou non) ; la permission d'écriture régit l'opération.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Que imprime `const t0 = performance.now(); const dt = performance.now() - t0; console.log(typeof dt)` ?",
    "options": [
      "string (performance renvoie du texte formaté)",
      "bigint toujours dans Deno",
      "undefined sur les runtimes serveur",
      "number"
    ],
    "correctIndex": 3,
    "explanation": "performance.now() renvoie des millisecondes fractionnaires comme nombre ; soustraire deux lectures donne une durée nombre.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "`deno bench` sur un fichier avec un benchmark Deno.bench('parse', ...) rapporte quoi ?",
    "options": [
      "Un échec de test si parse renvoie false",
      "Des itérations de timing pour 'parse' (statistiques de débit/latence), pas réussite/échec",
      "Uniquement un temps total sans lignes par benchmark",
      "Il vérifie les types des benchmarks au lieu de les exécuter"
    ],
    "correctIndex": 1,
    "explanation": "Deno.bench enregistre des fonctions chronométrées que deno bench exécute de façon répétée et résume — les assertions de correction sont le travail de deno test.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "cli-tooling"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Que imprime `const h = new Headers(); h.append('set-cookie', 'a=1'); h.append('set-cookie', 'b=2'); console.log(h.getSetCookie().length)` ?",
    "options": [
      "1 — append remplace le cookie précédent",
      "Il lève une erreur car Set-Cookie ne peut pas être ajouté",
      "2",
      "0 — les cookies sont cachés de Headers"
    ],
    "correctIndex": 2,
    "explanation": "Plusieurs valeurs Set-Cookie sont ajoutées (pas fusionnées comme les autres en-têtes), et getSetCookie() les expose individuellement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "`await Deno.chmod('./script.sh', 0o755)` sous `--allow-read` uniquement — le résultat est quoi ?",
    "options": [
      "Une erreur PermissionDenied ; les bits de mode sont inchangés",
      "Il réussit car chmod est une métadonnée, pas une écriture",
      "Il réussit si le fichier est lisible",
      "Il invite et applique sur approbation"
    ],
    "correctIndex": 0,
    "explanation": "chmod exige --allow-write borné au chemin ; la seule permission de lecture le refuse.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams",
      "permissions"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Que imprime `console.log(new CustomEvent('ready', { detail: { n: 7 } }).detail.n)` ?",
    "options": [
      "undefined — detail n'est pas stocké",
      "Il lève une erreur car CustomEvent n'existe qu'en DOM",
      "La chaîne [object Object]",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "CustomEvent stocke la charge detail telle quelle, donc .detail.n lit 7.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "`deno upgrade` lancé par un utilisateur dont DENO_DIR est en lecture seule — le résultat est quoi ?",
    "options": [
      "Il bascule silencieusement vers une version CDN à l'exécution",
      "Il échoue à installer le nouveau binaire (erreur de permission/système de fichiers), laissant l'ancien en place",
      "Il met à jour les dépendances à la place comme repli",
      "Il invite à lancer avec --allow-all puis continue"
    ],
    "correctIndex": 1,
    "explanation": "L'auto-mise à jour écrit le nouveau binaire dans l'emplacement d'installation ; un DENO_DIR/chemin d'installation en lecture seule fait échouer cette écriture bruyamment.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling",
      "runtime-core"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Un script orphelin /tmp/x.ts fait `import { x } from '@std/assert'` sans aucun deno.json au-dessus — que fait le chargement ?",
    "options": [
      "Résout @std/assert depuis le cache global automatiquement",
      "Traite les specifiers nus comme des URL deno.land",
      "Échoue à résoudre '@std/assert' — aucune carte d'imports ni configuration de paquet ne s'applique",
      "Invite à créer un deno.json puis réessaie"
    ],
    "correctIndex": 2,
    "explanation": "Les specifiers nus exigent une configuration (carte d'imports/package.json) ou un schéma explicite ; hors projet, rien ne permet de les résoudre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "deno-json"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Que imprime `import { join } from 'node:path'; console.log(join('a', '..', 'b'))` sur POSIX ?",
    "options": [
      "b",
      "a/../b (join ne normalise jamais)",
      "../b",
      "Il lève une erreur car node:path n'est pas pris en charge"
    ],
    "correctIndex": 0,
    "explanation": "node:path.join concatène et normalise, regroupant a/.. pour que le résultat soit b.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "`await Deno.serve({ port: 0 }, h)` — lire le port lié depuis le serveur renvoyé donne quel type de valeur ?",
    "options": [
      "Toujours 0, car le port 0 signifie non lié",
      "undefined jusqu'à l'arrivée de la première requête",
      "Il lève une erreur car le port 0 est invalide",
      "Le port éphémère réel attribué par le système (un nombre positif), via server.addr.port"
    ],
    "correctIndex": 3,
    "explanation": "Lier le port 0 demande au système un port éphémère libre ; addr.port rapporte celui choisi.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "runtime-core"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Que imprime `const q = new URLSearchParams({ q: 'a b&c' }); console.log(q.toString())` ?",
    "options": [
      "q=a b&c (brut, non encodé)",
      "q=a+b%26c",
      "q=a%20b%26c est la seule forme correcte",
      "Il lève une erreur car & est réservé dans les valeurs"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams percent-encode les caractères réservés (espace en + dans l'encodage formulaire) pour que la valeur survive intacte à l'analyse.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "`Deno.test('bench-ish check', { sanitizeResources: false }, () => { /* leaves a temp file */ })` — la fuite de fichier qui ferait échouer la sanitisation par défaut fait quoi ici ?",
    "options": [
      "Échoue toujours — sanitizeResources:false est ignoré",
      "Échoue à la vérification de types à la place",
      "Passe la sanitisation pour ce test car sanitizeResources est désactivé",
      "Est supprimée automatiquement par le testeur"
    ],
    "correctIndex": 2,
    "explanation": "Les options de sanitizer par test désactivent ce contrôle pour le test, donc une ressource délibérément fuie ne le fait plus échouer.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Que imprime `const counts = new Map([['a', 1]]); const c2 = structuredClone(counts); c2.set('a', 99); console.log(counts.get('a'))` ?",
    "options": [
      "1",
      "99 — les clones partagent les entrées de la Map",
      "undefined — le clone vide la map",
      "Il lève une erreur en mutant un clone"
    ],
    "correctIndex": 0,
    "explanation": "structuredClone copie profondément la Map, donc muter le clone laisse l'original à 1.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "`deno publish` sur un paquet avec une erreur d'export `slow types` (type complexe inféré) — la publication fait quoi ?",
    "options": [
      "Publie quand même avec un simple avertissement",
      "Réécrit l'export pour utiliser any automatiquement",
      "N'affecte que le rendu de deno doc, pas la publication",
      "Échoue la validation pour cet export jusqu'à l'ajout de types explicites/annotations complètes"
    ],
    "correctIndex": 3,
    "explanation": "Le lint slow-types de publication bloque la publication des exports dont les types ne peuvent pas être vérifiés efficacement par les consommateurs ; annotez-les explicitement.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing",
      "typescript"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Que imprime `try { new Response('x', { status: 304 }); console.log('ok'); } catch { console.log('threw'); }` ?",
    "options": [
      "ok — le corps est silencieusement supprimé pour 304",
      "threw",
      "ok avec le statut changé en 200",
      "Il termine le processus avec une erreur"
    ],
    "correctIndex": 1,
    "explanation": "304 (comme 204) doit avoir un corps null ; en construire un avec un corps lève une erreur de façon synchrone.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Que imprime `console.log(new URL('https://example.com/a/./b/../c').pathname)` ?",
    "options": [
      "/a/./b/../c (pathname garde les segments point)",
      "/c",
      "/a/c",
      "Il lève une erreur car les segments point sont invalides dans les URL"
    ],
    "correctIndex": 2,
    "explanation": "L'analyse d'URL normalise les segments point dans le chemin, regroupant en /a/c.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Que imprime `const port = Deno.env.get('PORT') ?? '8000'; console.log(typeof port)` avec PORT non défini et --allow-env ?",
    "options": [
      "string",
      "number — les valeurs env s'analysent numériquement",
      "undefined car ?? ne s'applique pas à env",
      "Il lève une erreur car PORT n'est pas défini"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs env sont toujours des chaînes ; le repli ?? fournit la chaîne '8000' lorsque non défini, donc typeof vaut string.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "`import data from './d.json' with { type: 'json' }; data.n++` où d.json est {\"n\":1} — un autre module dans le même programme important le même JSON voit n comme quoi ?",
    "options": [
      "1 — chaque import ré-analyse le fichier indépendamment",
      "Il lève une erreur car les modules JSON sont gelés",
      "undefined — la mutation supprime la propriété",
      "2 — les deux imports partagent la seule instance de module et son objet analysé"
    ],
    "correctIndex": 3,
    "explanation": "Les modules (y compris JSON) sont évalués une fois par URL résolue, donc les importateurs partagent l'objet analysé ; le fichier sur le disque contient toujours 1 dans tous les cas.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Que imprime `await Deno.writeTextFile('./n.txt', String(41 + 1))` puis `console.log(await Deno.readTextFile('./n.txt'))` sous --allow-read --allow-write ?",
    "options": [
      "41 (décalé d'un à cause de la gestion de nombres)",
      "42",
      "42\\n avec un saut de ligne final ajouté",
      "Il lève une erreur car writeTextFile exige uniquement des octets"
    ],
    "correctIndex": 1,
    "explanation": "String(42) est écrit tel quel (aucun saut de ligne ajouté), et readTextFile renvoie exactement '42'.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Que imprime `const u = new URL('https://x.dev'); u.searchParams.append('tag','a'); u.searchParams.append('tag','b'); console.log(u.searchParams.getAll('tag').length)` ?",
    "options": [
      "1 — append remplace comme set",
      "Il lève une erreur car les clés doivent être uniques",
      "2",
      "0 — getAll n'est pas pris en charge dans Deno"
    ],
    "correctIndex": 2,
    "explanation": "append ajoute des clés répétées ; getAll renvoie les deux valeurs, longueur 2 (set regrouperait en une).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "`deno check main.ts` où main.ts est du TypeScript valide mais importe './missing.ts' — le comportement de sortie est quoi ?",
    "options": [
      "Sortie non nulle rapportant le module non résolu, sans exécuter main",
      "Sortie zéro car check ignore les imports",
      "Il crée un stub missing.ts vide",
      "Il exécute main.ts avec missing simulé"
    ],
    "correctIndex": 0,
    "explanation": "deno check résout le graphe de modules complet ; un import manquant est un échec de check indépendamment de la validité des types.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript",
      "modules-and-imports"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Que imprime `const cmd = new Deno.Command('echo', { args: ['hi'] }); const out = await cmd.output(); console.log(out.code, out.success)` ?",
    "options": [
      "undefined undefined — output n'a pas de code",
      "Il lève une erreur car echo exigerait --allow-run=echo précisément au-delà de --allow-run nu",
      "hi true (stdout dans code)",
      "0 true"
    ],
    "correctIndex": 3,
    "explanation": "output() rapporte le code de sortie 0 et success true pour un echo réussi (avec la permission --allow-run).",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "permissions"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "`worker.postMessage({ buffer: new Uint8Array([1,2]) })` avec transfert du tampon sous-jacent — les octets reçus par le principal sont quoi ?",
    "options": [
      "Le même objet par référence (partagé, pas transféré)",
      "Un Uint8Array [1,2] sur un tampon transféré ; l'original du worker est détaché",
      "Un tableau vide car les tableaux typés ne peuvent pas être postés",
      "Il lève une erreur sans --allow-read dans le worker"
    ],
    "correctIndex": 1,
    "explanation": "postMessage clone par structure (et, avec transfert, déplace) le tableau typé ; les indicateurs de permission fichier/réseau sont sans rapport avec la messagerie.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers",
      "web-apis"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Que imprime `console.log(Deno.version.deno.split('.')[0])` dans Deno 2.x, quel type de valeur ?",
    "options": [
      "2 (un nombre)",
      "undefined — les parties de version sont numériques",
      "'2' (le composant de version majeure comme chaîne)",
      "Il lève une erreur car version n'a pas de champ deno"
    ],
    "correctIndex": 2,
    "explanation": "Deno.version.deno est une chaîne de version comme '2.x.x' ; la diviser sur '.' donne la chaîne '2' pour le majeur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "`deno install --global -n greet https://example.com/greet.ts` puis taper `greet hello` dans un shell fait quoi ?",
    "options": [
      "Exécute greet.ts comme l'exécutable greet avec hello dans ses args (permissions à l'installation)",
      "Télécharge Deno lui-même sous le nom greet",
      "Ajoute une tâche deno nommée greet à deno.json",
      "Récupère le script uniquement dans le cache, sans exécutable"
    ],
    "correctIndex": 0,
    "explanation": "L'installation --global crée un lanceur nommé pour le script avec des permissions enregistrées, lançable comme commande normale.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Que imprime `const m = new Map(); m.set('x', { nested: true }); const copy = structuredClone(m); console.log(copy.get('x').nested)` ?",
    "options": [
      "undefined — les objets imbriqués sont supprimés par le clonage",
      "false car les booléens se clonent en chaînes",
      "Il lève une erreur car les Maps contenant des objets ne peuvent pas se cloner",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone clone profondément les valeurs de Map, y compris les objets imbriqués, donc nested lit true.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "`await fetch('https://example.com', { method: 'POST', body: 'raw', headers: { 'content-type': 'text/plain' } })` — le serveur reçoit Content-Type quoi ?",
    "options": [
      "application/json forcé par fetch",
      "text/plain (en-tête explicite honoré pour un corps chaîne)",
      "multipart/form-data pour tout corps POST",
      "Aucun type de contenu car le corps est une chaîne"
    ],
    "correctIndex": 1,
    "explanation": "Un corps chaîne vaut par défaut text/plain sauf écrasement ; un en-tête content-type explicite est envoyé tel quel.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "`Deno.test('env leak', () => { Deno.env.set('LEAK', '1'); })` sous --allow-env avec les sanitizers par défaut — le résultat est quoi ?",
    "options": [
      "Échoue car la mutation env est une fuite de ressource",
      "Échoue car les tests ne peuvent pas toucher env",
      "Passe côté env (définir env n'est pas une violation de sanitizer) ; les sanitizers visent ops/resources/exit, pas les variables env",
      "Il est sauté sans --allow-env dans les indicateurs de test"
    ],
    "correctIndex": 2,
    "explanation": "Les sanitizers de test Deno vérifient ops, resources et exit, pas les variables d'environnement ; env.set sous permission est un comportement de test légitime.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing",
      "environment"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Que imprime `console.log([1,2,3].map(x => x * 2).join('-'))` ?",
    "options": [
      "2-4-6",
      "246 (join sans séparateur)",
      "2,4,6 (toString de tableau)",
      "Il lève une erreur car map est asynchrone dans Deno"
    ],
    "correctIndex": 0,
    "explanation": "map double chaque élément et join('-') intercale des tirets : 2-4-6.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Que imprime `const r = new Response('data'); console.log(r.headers.get('content-type'))` ?",
    "options": [
      "application/json",
      "null — aucun type de contenu par défaut n'existe",
      "text/html;charset=UTF-8",
      "text/plain;charset=UTF-8 (défaut pour les corps chaîne)"
    ],
    "correctIndex": 3,
    "explanation": "Les corps chaîne valent par défaut text/plain;charset=UTF-8 dans la spécification fetch ; Response.json est le moyen d'obtenir application/json.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server",
      "web-apis"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "`await Deno.mkdir('./made', { recursive: true })` deux fois de suite sous --allow-write — le deuxième appel fait quoi ?",
    "options": [
      "Lève AlreadyExists au deuxième appel",
      "Réussit silencieusement car le mkdir récursif tolère les répertoires existants",
      "Supprime et recrée le dossier (perte de données)",
      "Exige --allow-read pour vérifier d'abord l'existence"
    ],
    "correctIndex": 1,
    "explanation": "recursive:true rend mkdir idempotent pour les répertoires finaux existants, donc le répéter est sûr.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Que imprime `import { join } from 'jsr:@std/path/join'; console.log(join('a', 'b'))` ?",
    "options": [
      "ab (concaténation sans séparateur)",
      "a\\b sur toutes les plateformes",
      "a/b (chemin joint avec le séparateur de la plateforme)",
      "Il lève une erreur car jsr:@std/path exige la compatibilité node:"
    ],
    "correctIndex": 2,
    "explanation": "join de @std/path fait une jointure de chemins propre avec gestion du séparateur, donnant a/b sur POSIX.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports",
      "dependency-management"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "`deno fmt --check` sur un projet parfaitement formaté sort avec quel code ?",
    "options": [
      "0",
      "1 car --check rapporte toujours une dérive",
      "2 pour erreur d'usage",
      "Il reformate quand même malgré --check"
    ],
    "correctIndex": 0,
    "explanation": "--check vérifie sans écrire ; un arbre propre sort avec 0, un fichier non formaté sort en non-zéro.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format",
      "cli-tooling"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Que imprime `const s = new Set([1,1,2]); console.log(structuredClone(s).has(2))` ?",
    "options": [
      "false — les Sets se clonent en tableaux",
      "Il lève une erreur car Set n'est pas clonable",
      "true uniquement après un aller-retour JSON",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "structuredClone préserve les instances Set et leurs membres, donc has(2) vaut true.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Que imprime `try { await fetch('https://blocked.example.com'); } catch (e) { console.log(e.name); }` sous `--allow-net=allowed.com`, quel type de nom ?",
    "options": [
      "TypeError depuis la résolution DNS",
      "PermissionDenied - l'hôte est refusé avant toute tentative DNS/réseau",
      "AbortError depuis un délai",
      "Il se résout donc aucun nom ne s'imprime"
    ],
    "correctIndex": 1,
    "explanation": "Un refus réseau à périmètre rejette avec une erreur de permission PermissionDenied, distincte des TypeError DNS sur les hôtes autorisés mais irrésolubles.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions",
      "fetch-and-networking"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "`deno run main.ts` où main.ts est `console.log('import.meta.main:', import.meta.main)` et helper.ts (importé par main) exporte une fonction journalisant son propre import.meta.main — que imprime l'assistant lorsqu'il est appelé ?",
    "options": [
      "true, car tout le programme partage un seul indicateur main",
      "undefined dans les modules non-entrée",
      "false (seul le module d'entrée est main)",
      "Il lève une erreur hors du fichier d'entrée"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.main est par module : vrai uniquement pour le point d'entrée, faux dans chaque module importé.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core",
      "modules-and-imports"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Que renvoie `new Headers({ 'x-a': '1' }).get('X-A')` dans Deno ?",
    "options": [
      "1 (les noms d'en-tête sont insensibles à la casse)",
      "null car les clés sont sensibles à la casse",
      "undefined — Headers n'utilisent que les minuscules",
      "Il lève une erreur sur une recherche en majuscules"
    ],
    "correctIndex": 0,
    "explanation": "Fetch Headers normalise les noms de façon insensible à la casse, donc X-A trouve x-a.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking",
      "web-apis"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "`deno task` lancé dans un dossier dont le deno.json le plus proche n'a pas de champ tasks — la sortie est quoi ?",
    "options": [
      "Il exécute automatiquement la première tâche du workspace racine",
      "Il exécute chaque script trouvé dans les fichiers *.ts",
      "Il échoue avec une pile TypeError",
      "Un message indiquant qu'aucune tâche n'est définie/trouvée pour cette configuration (aucune tâche ne s'exécute)"
    ],
    "correctIndex": 3,
    "explanation": "Sans tâches dans la configuration applicable, deno task liste/rien et n'exécute rien plutôt que de deviner.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks",
      "deno-json"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Que imprime `const bytes = new TextEncoder().encode('héllo'); console.log(bytes.length)` ?",
    "options": [
      "5 — la longueur égale toujours le nombre de caractères",
      "Variable selon les octets UTF-8 — 6 pour 'héllo' (é fait 2 octets), pas 5 caractères",
      "12 (unités de code UTF-16 doublées)",
      "Il lève une erreur sur une entrée non-ASCII"
    ],
    "correctIndex": 1,
    "explanation": "L'encodage UTF-8 étend é en deux octets, donc la longueur en octets (6) dépasse le nombre de caractères (5) — exactement pourquoi les API d'octets existent.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis",
      "filesystem-and-streams"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Que fait l'indicateur abrégé -A lorsqu'il est passé à `deno run` ?",
    "options": [
      "Il est l'abréviation de --allow-all et accorde d'un coup toutes les catégories de permissions (read, write, net, env, run, sys et ffi)",
      "Il autorise uniquement la lecture de fichiers sous le répertoire courant",
      "Il démarre le programme en arrière-plan comme un démon",
      "Il désactive uniquement l'invite de permission pour les appels réseau"
    ],
    "correctIndex": 0,
    "explanation": "-A n'est qu'une graphie compacte de --allow-all, donc il active toutes les catégories de permissions en un seul indicateur.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Pourquoi --allow-read et --allow-write sont-ils des autorisations distinctes plutôt qu'un seul indicateur de fichier ?",
    "options": [
      "Parce que les lectures ont lieu sur le disque tandis que les écritures ont lieu en mémoire",
      "L'écriture est une capacité plus destructrice, donc un programme peut légitimement avoir besoin de lire une arborescence sans être autorisé à la modifier (et inversement)",
      "Parce que Deno les fusionne uniquement lorsque --allow-all est utilisé",
      "Parce qu'un indicateur concerne les fichiers locaux et l'autre les fichiers distants"
    ],
    "correctIndex": 1,
    "explanation": "Lecture et écriture sont séparées parce que la modification est destructrice ; accorder l'une ne doit jamais accorder silencieusement l'autre.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Que signifie l'état 'prompt' d'une requête de permission pour une opération ?",
    "options": [
      "L'opération est définitivement interdite",
      "L'opération a déjà été accordée par un indicateur de ligne de commande",
      "L'opération n'a été ni accordée ni refusée et Deno demanderait à l'utilisateur à l'exécution si une invite est disponible",
      "L'opération n'est autorisée qu'en mode --allow-all"
    ],
    "correctIndex": 2,
    "explanation": "'prompt' est l'état indécis : Deno demanderait à l'utilisateur, ce qui le distingue à la fois de l'accordé et du refusé.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Quelle capacité supplémentaire la permission --allow-ffi protège-t-elle ?",
    "options": [
      "La récupération de modules distants en HTTPS",
      "L'exécution de commandes shell comme sous-processus",
      "La lecture de variables d'environnement",
      "Le chargement et l'appel de bibliothèques partagées natives (.so, .dylib, .dll) via l'API FFI"
    ],
    "correctIndex": 3,
    "explanation": "Le chargement de bibliothèques natives exécute du code machine hors du bac à sable, donc Deno le protège par sa propre permission --allow-ffi.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Où les permissions d'un processus Deno sont-elles réellement décidées ?",
    "options": [
      "Par les indicateurs de la commande de lancement (et les appels d'accord/révocation à l'exécution), et non par des déclarations dans les modules importés individuellement",
      "Par un bloc permissions dans chaque module source",
      "Uniquement par les paramètres du deno.json propre au module importé",
      "Par le pragma en commentaire en tête du fichier d'entrée"
    ],
    "correctIndex": 0,
    "explanation": "Les permissions relèvent du lancement du processus, pas des modules, car tous les importateurs partagent le même processus hôte et les mêmes indicateurs.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Que devient un indicateur placé après le nom du script d'entrée, comme dans `deno run main.ts --allow-read` ?",
    "options": [
      "Il est toujours analysé comme indicateur Deno parce que la position n'a pas d'importance",
      "Il est transmis au programme comme argument (Deno.args), et n'est pas interprété comme indicateur de permission Deno",
      "Deno échoue en indiquant de les placer avant le script",
      "Il est silencieusement ignoré complètement"
    ],
    "correctIndex": 1,
    "explanation": "Seuls les jetons avant le point d'entrée sont des indicateurs CLI ; après, Deno traite le reste comme les arguments propres au programme.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Que restreint le fait de limiter --allow-run à des commandes précises, comme --allow-run=git ?",
    "options": [
      "Les fichiers que les commandes lancées peuvent lire",
      "Uniquement les arguments passés à une commande, et non la commande elle-même",
      "Les exécutables que Deno.Command (et les API similaires) peuvent lancer ; les autres commandes sont refusées",
      "Les requêtes HTTP émises par les commandes lancées"
    ],
    "correctIndex": 2,
    "explanation": "Une autorisation run limitée à une commande met en liste blanche les exécutables lançables, donc les autres programmes restent refusés même si l'accès run existe.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Qu'accorde la forme nue --allow-sys que les formes limitées comme --allow-sys=hostname restreignent ?",
    "options": [
      "L'autorisation d'écrire des fichiers système sous /etc",
      "Tous les appels système réseau",
      "La capacité de tuer d'autres processus",
      "L'accès en général aux API d'information système, tandis qu'une autorisation limitée le restreint au type d'information nommé (hostname, uid, osRelease et similaires)"
    ],
    "correctIndex": 3,
    "explanation": "La forme nue --allow-sys ouvre toutes les requêtes d'information système, alors qu'une forme limitée restreint les appels système au type d'information nommé.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Quelle affirmation sur les accords de permission à l'exécution est correcte ?",
    "options": [
      "Un Deno.permissions.request() réussi accorde cette permission pour le reste du processus, et revoke() peut la retirer",
      "Une fois accordée à l'exécution, elle persiste sur le disque pour le prochain lancement",
      "Demander une permission réécrit la ligne de commande pour le prochain lancement",
      "Un accord à l'exécution ne s'applique qu'au seul prochain appel d'API puis expire"
    ],
    "correctIndex": 0,
    "explanation": "Les accords à l'exécution vivent dans la mémoire du processus jusqu'à révocation, c'est pourquoi ils ne persistent ni sur le disque ni ne réécrivent la ligne de commande.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Pourquoi Deno vérifie-t-il les permissions avant que l'effet protégé ne se produise ?",
    "options": [
      "Parce que les vérifications de permission sont asynchrones et doivent être en course avec l'opération",
      "Pour qu'une écriture, un fetch ou un lancement refusé ne s'exécute jamais partiellement ; l'appel échoue avec PermissionDenied au lieu d'agir d'abord et de s'excuser ensuite",
      "Parce que Deno ne peut pas annuler les requêtes réseau, mais les fichiers sont restaurés",
      "Uniquement pour produire un message d'erreur plus agréable"
    ],
    "correctIndex": 1,
    "explanation": "Vérifier d'abord signifie qu'une opération refusée n'effectue aucune écriture, requête ni aucun lancement partiels avant d'échouer.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Qu'un spécificateur d'import Deno pour un module TypeScript local doit-il inclure que la résolution de style Node omet habituellement ?",
    "options": [
      "Un nom de package provenant des dépendances de package.json",
      "L'extension de fichier exacte (et le vrai nom .js/.ts sur le disque), car les spécificateurs sont résolus comme des URL",
      "Une chaîne de requête désignant précisément l'export",
      "Le type MIME du fichier dans le spécificateur"
    ],
    "correctIndex": 1,
    "explanation": "Les spécificateurs sont des URL, donc l'extension fait partie de l'adresse et ne peut pas être devinée à partir de règles de commodité entre fichiers voisins.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Que contient `import.meta.url` dans un module Deno ?",
    "options": [
      "L'en-tête HTTP Referer de la première requête",
      "L'argument de ligne de commande qui a lancé le processus",
      "L'URL d'où le module a été chargé, utilisable comme base pour une résolution relative avec `new URL('./x', import.meta.url)`",
      "Uniquement un identifiant de module opaque sans information de chemin"
    ],
    "correctIndex": 2,
    "explanation": "import.meta.url est l'URL d'où le module lui-même a été chargé, ce qui en fait la base correcte pour une résolution d'URL relative.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Quand Deno télécharge-t-il normalement un module distant qu'il rencontre ?",
    "options": [
      "Uniquement lorsqu'il est exécuté pour la première fois à l'exécution, en plein milieu d'un lancement, jamais avant",
      "Uniquement en mode interactif, jamais en CI",
      "Uniquement si le module n'a pas d'extension",
      "Lorsque le graphe de modules est en cours de construction pour un lancement/vérification/cache, après quoi il est stocké dans le cache local"
    ],
    "correctIndex": 3,
    "explanation": "Deno résout et met en cache le graphe en amont, donc les modules distants sont téléchargés pendant la construction du graphe, puis réutilisés.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Que contrôle `export` sur une déclaration dans un module Deno ?",
    "options": [
      "Si les importateurs peuvent atteindre cette liaison via l'espace de noms du module ; les déclarations non exportées restent privées au module",
      "Si le fichier est inclus dans le graphe de modules tout court",
      "Si le module peut utiliser l'attente au niveau supérieur (top-level await)",
      "Si le module est récupéré sur le réseau"
    ],
    "correctIndex": 0,
    "explanation": "Les exports définissent la surface publique du module ; tout le reste reste privé à l'intérieur de l'instance du module.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Pourquoi `await import(someVariable)` peut-il être risqué dans Deno ?",
    "options": [
      "Les imports dynamiques contournent le cache et échouent toujours hors ligne",
      "La valeur de la variable devient un spécificateur résolu comme tout autre import, donc des valeurs contrôlées par un attaquant peuvent faire entrer du code local ou distant inattendu",
      "Les imports dynamiques ne peuvent pas charger de modules TypeScript",
      "Les imports dynamiques ignorent les import maps de deno.json"
    ],
    "correctIndex": 1,
    "explanation": "Un spécificateur calculé est résolu à l'exécution, donc des valeurs non fiables peuvent orienter le chargement exactement comme un import littéral le pourrait.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un spécificateur nu (sans `./`, `../`, URL ni schéma) dans Deno ?",
    "options": [
      "Toujours un package d'un registre global que Deno recherche automatiquement",
      "Toujours relatif au répertoire de travail courant",
      "Un nom résolu via l'import map (et la configuration de l'espace de travail/du package), qui échoue si rien ne le mappe",
      "Un synonyme d'un fichier dans le même dossier que l'importateur"
    ],
    "correctIndex": 2,
    "explanation": "Les noms nus n'ont aucun emplacement inhérent et ne prennent de sens que via l'import map ou l'espace de travail configuré.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Que fait typiquement un import circulaire entre deux modules Deno au premier chargement ?",
    "options": [
      "Il lève toujours une erreur fatale de cycle avant l'exécution de tout code",
      "Il duplique chaque module une fois par cycle indéfiniment",
      "Il est silencieusement réécrit pour supprimer le cycle",
      "Il se charge avec des liaisons hissées/des liaisons vivantes possiblement encore non initialisées dans le cycle, plutôt que de nécessairement lever une erreur"
    ],
    "correctIndex": 3,
    "explanation": "Les cycles se chargent quand même avec des liaisons vivantes possiblement non initialisées en plein cycle, plutôt que d'être rejetés d'emblée.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Qu'exige l'import d'un module JSON par Deno que les anciens imports de style Node n'exigeaient pas ?",
    "options": [
      "Un attribut d'import tel que `with { type: 'json' }` déclarant le type de module JSON",
      "Un indicateur de permission --allow-json",
      "La conversion préalable du JSON en enveloppe .ts",
      "Que le fichier JSON vive sous un dossier nommé json"
    ],
    "correctIndex": 0,
    "explanation": "Les modules JSON ont besoin d'un attribut de type explicite pour que Deno sache analyser le fichier comme un module JSON, et non comme du code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Comment Deno traite-t-il l'import de la même URL deux fois dans un même programme ?",
    "options": [
      "Chaque importateur reçoit une copie privée avec un état de niveau supérieur indépendant",
      "Les deux importateurs partagent une seule instance de module (l'état du module est un singleton par URL résolue)",
      "Le second import lève une erreur de module en double",
      "Une copie est créée par syntaxe d'instruction d'import utilisée"
    ],
    "correctIndex": 1,
    "explanation": "Une URL résolue signifie une seule instance de module évaluée, et tous les importateurs partagent son état de niveau supérieur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Que donne `new URL('./worker.ts', import.meta.url)` à un programme Deno qu'une simple chaîne './worker.ts' ne donne pas ?",
    "options": [
      "Une promesse qui charge le module immédiatement",
      "L'autorisation de lire le fichier sans --allow-read",
      "Une URL de fichier absolue ancrée au module importateur, indépendante du répertoire de travail du processus",
      "Un spécificateur nu enregistré dans l'import map"
    ],
    "correctIndex": 2,
    "explanation": "L'ancrage à import.meta.url donne une URL de fichier absolue qui fonctionne quel que soit le lieu de lancement du processus.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Quelle est la différence entre deno.json et deno.jsonc ?",
    "options": [
      "deno.jsonc ne peut contenir que compilerOptions, alors que deno.json contient tout",
      "deno.json sert à la publication et deno.jsonc à l'exécution",
      "deno.jsonc autorise en plus les commentaires (et les virgules finales) dans le fichier ; les deux sont le même document de configuration",
      "Ce sont des fichiers sans rapport pour des outils différents"
    ],
    "correctIndex": 2,
    "explanation": "deno.jsonc est la graphie tolérant les commentaires du même fichier de configuration, et non un autre système de configuration.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Que ne fait PAS le champ de niveau supérieur 'imports' dans deno.json ?",
    "options": [
      "Il n'affecte pas du tout les spécificateurs nus",
      "Il ne peut pas mapper vers des spécificateurs jsr: ou npm:",
      "Il ne peut pas mapper un préfixe vers un dossier",
      "Il ne télécharge ni n'installe rien par lui-même ; il mappe seulement les spécificateurs vers des cibles que Deno résout ensuite"
    ],
    "correctIndex": 3,
    "explanation": "L'import map est une pure réécriture de spécificateurs ; la récupération et le verrouillage ont lieu plus tard pendant la résolution.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Que configure le champ 'lock' dans deno.json ?",
    "options": [
      "Quel fichier de verrouillage Deno utilise (ou si le verrouillage est désactivé), en remplaçant la découverte automatique",
      "Si les fichiers source sont verrouillés en lecture seule pendant un lancement",
      "Le format de la sortie de deno task",
      "Un mot de passe optionnel pour les modules chiffrés"
    ],
    "correctIndex": 0,
    "explanation": "Le réglage lock sélectionne ou désactive le comportement du fichier de verrouillage, séparément de ce que les spécificateurs eux-mêmes disent.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Que fait le tableau 'unstable' dans deno.json ?",
    "options": [
      "Il marque des dossiers entiers comme instables et les ignore dans fmt",
      "Il active des fonctionnalités Deno instables (telles que kv ou webgpu) pour le projet sans passer d'indicateurs CLI à chaque lancement",
      "Il épingle la version du binaire Deno pour la CI",
      "Il désactive la vérification de types pour les fichiers listés"
    ],
    "correctIndex": 1,
    "explanation": "Les entrées unstable activent des fonctionnalités d'exécution protégées pour le projet au lieu de répéter des indicateurs CLI à chaque lancement.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "À quels fichiers s'applique une configuration 'fmt' ou 'lint' d'un deno.json lorsque Deno s'exécute dans un sous-dossier imbriqué ayant son propre deno.json ?",
    "options": [
      "La configuration racine l'emporte toujours sur les configurations imbriquées pour tous les fichiers",
      "Les deux configurations sont fusionnées clé par clé, avec union des règles de lint",
      "La configuration englobante la plus proche régit les fichiers de ce dossier ; les configurations imbriquées masquent le parent pour leur sous-arbre",
      "La configuration n'est lue que depuis le répertoire de travail courant"
    ],
    "correctIndex": 2,
    "explanation": "La configuration est découverte depuis le fichier vers le haut, donc le deno.json le plus proche régit son propre sous-arbre.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Que fait l'option fmt `singleQuote` de deno.json lorsqu'elle vaut true ?",
    "options": [
      "Elle restreint tout le projet à un seul fichier cité à la fois",
      "Elle fait utiliser des guillemets simples à la configuration JSON elle-même",
      "Elle désactive les deux styles de guillemets dans le code généré",
      "Elle fait émettre à `deno fmt` des guillemets simples pour les littéraux de chaîne au lieu de ses guillemets doubles par défaut"
    ],
    "correctIndex": 3,
    "explanation": "C'est une option de sortie de fmt, donc elle modifie les guillemets écrits par fmt, et non le sens des chaînes ni la syntaxe du fichier de configuration.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque deno.lock est supprimé d'un projet ?",
    "options": [
      "Deno le recrée au prochain lancement/cache qui résout les dépendances, en re-résolvant les versions dans les plages des spécificateurs",
      "Le projet ne peut plus s'exécuter tant que npm install ne l'a pas recréé",
      "Tous les modules en cache sont supprimés",
      "deno.json est régénéré de toutes pièces"
    ],
    "correctIndex": 0,
    "explanation": "Un fichier de verrouillage manquant est régénéré en re-résolvant dans les plages déclarées à la prochaine construction du graphe.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Que contrôle le réglage 'nodeModulesDir' dans deno.json ?",
    "options": [
      "Le nom du dossier que Deno utilise pour son cache de modules",
      "Si (et comment) Deno matérialise un dossier node_modules pour les dépendances npm/node_specifier au lieu de sa disposition de cache isolé",
      "Si package.json est requis tout court",
      "Quelle version de Node est émularée"
    ],
    "correctIndex": 1,
    "explanation": "nodeModulesDir contrôle la matérialisation d'arborescences node_modules réelles pour la compatibilité npm au lieu d'une disposition uniquement en cache.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Pourquoi Deno cherche-t-il la configuration par rapport au fichier traité, et pas uniquement au dossier du shell ?",
    "options": [
      "Parce que le répertoire courant est entièrement ignoré par Deno",
      "Pour éviter de lire deno.json dans les sous-dossiers",
      "Pour que des outils comme deno fmt et deno check appliquent la bonne configuration de projet à chaque fichier même lorsqu'ils sont invoqués depuis ailleurs",
      "Uniquement pour la publication, et non pour l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "La découverte de configuration par fichier permet à une seule invocation CLI de formater ou de vérifier correctement des fichiers appartenant à différents projets imbriqués.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Quel est le rôle de deno.lock à côté de deno.json ?",
    "options": [
      "deno.lock remplace deno.json comme seul fichier de configuration",
      "deno.lock stocke la sortie du compilateur pour les constructions incrémentales",
      "deno.lock liste les définitions de tâches pour deno task",
      "deno.json enregistre les spécificateurs et la configuration voulus ; deno.lock épingle les versions résolues exactes et les empreintes d'intégrité que Deno doit reproduire"
    ],
    "correctIndex": 3,
    "explanation": "deno.json énonce l'intention en plages et mappages, tandis que deno.lock enregistre le résultat exact épinglé à reproduire.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Qu'obtient-on en important avec le schéma node: dans Deno, qu'un import nu 'fs' ne donne peut-être pas ?",
    "options": [
      "Un package téléchargé depuis le registre npm nommé 'fs'",
      "Uniquement des définitions de types TypeScript, aucun code d'exécution",
      "Une garantie que le module ignore les vérifications de permission",
      "Une référence explicite et sans ambiguïté au module de compatibilité Node intégré de Deno, résolu sans aucune recherche dans package.json"
    ],
    "correctIndex": 3,
    "explanation": "Le schéma node: sélectionne sans ambiguïté la couche Node intégrée de Deno plutôt qu'un nom de package ressemblant.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Quel est le rôle de package.json dans un projet privilégiant Deno ?",
    "options": [
      "Il peut porter des dépendances/scripts npm pour l'interopérabilité, mais les projets Deno n'en ont pas besoin pour exécuter du code natif Deno avec des spécificateurs jsr:/npm:",
      "Il est obligatoire avant qu'un programme Deno puisse s'exécuter",
      "Il remplace entièrement deno.json lorsqu'il est présent",
      "Il stocke le cache de modules de Deno"
    ],
    "correctIndex": 0,
    "explanation": "package.json est un bagage optionnel d'interopérabilité dans les projets privilégiant Deno, car les spécificateurs jsr: et npm: se résolvent directement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Pourquoi une bibliothèque Node peut-elle avoir besoin d'indicateurs --allow-* sous Deno alors qu'elle n'en avait besoin d'aucun sous Node ?",
    "options": [
      "Les bibliothèques Node demandent toujours explicitement toutes les permissions",
      "Deno applique toujours son modèle de permissions aux capacités sous-jacentes (fichiers, réseau, env) que la bibliothèque utilise",
      "Deno désactive sa couche Node sauf si des indicateurs sont passés",
      "Les bibliothèques doivent choisir le bac à sable de Deno à chaque import"
    ],
    "correctIndex": 1,
    "explanation": "Les permissions de Deno protègent toujours les capacités sous les API Node, donc les bibliothèques ont besoin des indicateurs --allow correspondants.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Comment les packages @types sont-ils utilisés pour des packages npm non typés dans Deno ?",
    "options": [
      "Deno installe automatiquement @types pour chaque import npm sans configuration",
      "Les packages @types s'exécutent à l'exécution pour ajouter des fonctions manquantes",
      "Ils peuvent être référencés (par exemple via une déclaration types ou compilerOptions types) pour que le vérificateur voie des déclarations pour le JS",
      "Ils ne fonctionnent que si le package figure aussi dans package.json"
    ],
    "correctIndex": 2,
    "explanation": "Les déclarations @types informent uniquement le vérificateur ; elles n'ajoutent aucun comportement d'exécution au JavaScript non typé.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Quel est le comportement attendu de Deno face à un package npm contenant un module natif .node ?",
    "options": [
      "Les modules natifs se chargent exactement comme sous Node, garanti",
      "Deno recompile automatiquement le module depuis ses sources",
      "Le module est plutôt récupéré depuis un CDN Deno",
      "C'est un terrain risqué/non pris en charge : les modules natifs ne sont généralement pas censés se charger, donc préférez des alternatives en JS pur"
    ],
    "correctIndex": 3,
    "explanation": "Les modules natifs sont des binaires de plateforme hors de la surface prise en charge par Deno, donc leur chargement est censé échouer.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Qu'est-ce qui diffère fondamentalement entre `import 'node:fs'` et `import 'npm:some-package'` ?",
    "options": [
      "Le premier est une API Node intégrée fournie par Deno lui-même ; le second télécharge un package npm externe et l'adapte",
      "Les deux téléchargent depuis npm, l'un est simplement mis en cache",
      "Les imports node: exigent package.json ; les imports npm: non",
      "node: ne sert qu'aux types alors que npm: ne sert qu'à l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "node: nomme une API intégrée que Deno implémente, tandis que npm: nomme un package externe que Deno télécharge et adapte.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Que modifie l'indicateur --node-modules-dir (et son réglage deno.json) dans la disposition des dépendances npm ?",
    "options": [
      "Il modifie l'endroit où le binaire propre à Deno est installé",
      "Il contrôle si Deno crée un vrai répertoire node_modules reflétant les dépendances, au lieu d'utiliser uniquement son cache isolé",
      "Il est requis pour qu'un import npm: se résolve",
      "Il supprime node_modules après chaque lancement"
    ],
    "correctIndex": 1,
    "explanation": "Les réglages nodeModulesDir décident si les packages npm apparaissent comme une arborescence node_modules réelle ou restent gérés en cache.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Comment l'export d'un package npm CommonJS typique apparaît-il lorsqu'il est importé depuis ESM sous Deno ?",
    "options": [
      "Comme de nombreux exports nommés sans défaut, exactement comme ses fichiers sources",
      "Il ne peut pas du tout être importé depuis ESM",
      "Comme l'export par défaut du module (module.exports), donc `import pkg from 'npm:pkg'` est le schéma habituel",
      "Uniquement via des appels require(), jamais import"
    ],
    "correctIndex": 2,
    "explanation": "Les packages CommonJS publient un seul objet exports, qu'ESM expose comme l'export par défaut.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Que devient le code de style `process.env` des bibliothèques Node sous Deno ?",
    "options": [
      "Il lève toujours une erreur car Deno n'a aucun objet process",
      "Il lit deno.json au lieu des variables d'environnement",
      "Il exige --allow-all pour exister",
      "Deno fournit un global de compatibilité process (appuyé sur le modèle de permission env), donc ce code peut fonctionner sous réserve de --allow-env"
    ],
    "correctIndex": 3,
    "explanation": "Deno émule des globals Node comme process par-dessus son propre modèle de permission env pour la compatibilité des bibliothèques.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Qu'est-ce que __dirname dans le code de compatibilité Node de Deno ?",
    "options": [
      "Deno fournit des globals de style Node tels que __dirname/__filename dérivés de l'emplacement du module pour le code de compatibilité",
      "__dirname est toujours le dossier de package.json",
      "Y accéder lève une erreur en ESM selon les règles de Node sans aucun shim",
      "Il renvoie toujours le répertoire de travail courant"
    ],
    "correctIndex": 0,
    "explanation": "__dirname est fourni comme un global de compatibilité dérivé de l'emplacement du module courant.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Que renvoie Deno.serve à son appelant ?",
    "options": [
      "Une poignée de serveur (avec l'adresse liée et une méthode d'arrêt) distincte du gestionnaire par requête",
      "La première Response produite par le gestionnaire",
      "Uniquement le numéro du port d'écoute sous forme de chaîne",
      "Rien ; Deno.serve est en déclenchement sans suivi, sans poignée"
    ],
    "correctIndex": 0,
    "explanation": "Deno.serve renvoie un objet serveur pour que les appelants puissent inspecter l'adresse liée et arrêter le serveur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Quel est le second argument qu'un gestionnaire Deno.serve reçoit en plus de la Request ?",
    "options": [
      "Un flux de réponse inscriptible où écrire directement",
      "Les informations de connexion (telles que l'adresse distante), décrivant l'origine de la requête",
      "L'objet de configuration deno.json",
      "Uniquement la chaîne de version HTTP"
    ],
    "correctIndex": 1,
    "explanation": "Le second paramètre du gestionnaire porte des métadonnées de connexion telles que l'adresse distante du client.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Pourquoi une Response de statut 204 ou 304 doit-elle avoir un corps null ?",
    "options": [
      "Parce que Deno.serve retire les corps en silence et corromprait la réponse",
      "Parce que les navigateurs ignorent de toute façon les corps sur 204, donc Deno les interdit pour le style",
      "Ces statuts interdisent un corps de message, et construire une Response avec un corps et un tel statut lève une erreur",
      "Uniquement pour les requêtes HEAD, et non pour des constructions explicites 204/304"
    ],
    "correctIndex": 2,
    "explanation": "Les réponses 204/304 ne doivent avoir aucun corps, et le constructeur Response l'impose au lieu d'envoyer un corps illégal.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Comment un gestionnaire Deno.serve peut-il distinguer GET /users/42 de GET /users/43 sans routeur ?",
    "options": [
      "Deno.serve appelle automatiquement des gestionnaires différents par segment de chemin",
      "Uniquement en enregistrant des routes dans les options de Deno.serve",
      "En inspectant l'en-tête Host, qui encode le chemin",
      "En analysant req.url (par exemple new URL(req.url).pathname) et en bifurquant sur le chemin/la méthode dans le gestionnaire"
    ],
    "correctIndex": 3,
    "explanation": "Les gestionnaires reçoivent la Request complète, donc le routage consiste simplement à analyser req.url et à bifurquer sur le chemin et la méthode.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Comment Deno.serve prend-il en charge les montées en puissance WebSocket dans un gestionnaire, à haut niveau ?",
    "options": [
      "Le gestionnaire peut mettre à niveau la connexion (par exemple via les aides de mise à niveau conformes au web) puis communiquer sur la socket",
      "Vous devez abandonner Deno.serve et utiliser des écouteurs TCP bruts pour toute mise à niveau",
      "Les WebSockets exigent un appel Deno.serve séparé par connexion",
      "Les requêtes de mise à niveau sont gérées automatiquement par un service d'écho intégré"
    ],
    "correctIndex": 0,
    "explanation": "La gestion de la mise à niveau a lieu dans le gestionnaire via des aides de mise à niveau conformes au web avant les échanges sur la socket.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Que fait Response.json(data) au-delà de JSON.stringify ?",
    "options": [
      "Il minifie le JSON avec un encodeur natif plus rapide uniquement",
      "Il sérialise la valeur et définit pour vous le type de contenu application/json",
      "Il définit aussi automatiquement le statut à 201",
      "Il diffuse la valeur sans la garder en mémoire"
    ],
    "correctIndex": 1,
    "explanation": "Response.json sérialise la charge utile et l'étiquette application/json, ce qui épargne un en-tête manuel.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Comment un gestionnaire peut-il définir un cookie sur une réponse Deno.serve ?",
    "options": [
      "Uniquement via une aide réservée aux frameworks ; les Responses brutes ne peuvent pas définir de cookies",
      "En renvoyant un objet cookie spécial au lieu d'une Response",
      "En définissant un en-tête Set-Cookie sur la Response renvoyée (Headers, y compris append pour plusieurs cookies)",
      "Les cookies doivent être définis par le client via des options fetch"
    ],
    "correctIndex": 2,
    "explanation": "Les cookies voyagent dans des en-têtes Set-Cookie, que toute Response peut porter via son objet Headers.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Qu'indique au framework la fin du travail d'un gestionnaire Deno.serve ?",
    "options": [
      "Appeler res.close() sur l'objet Request",
      "Envoyer un corps null",
      "Quitter la fonction par un return sans valeur compte automatiquement comme une réponse vide 200",
      "Renvoyer (ou résoudre avec) une Response ; jusque-là, cette requête reste en cours"
    ],
    "correctIndex": 3,
    "explanation": "Une requête reste en cours jusqu'à ce que sa promesse Response se règle ; la renvoyer est la façon dont les gestionnaires terminent leur travail.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Que reçoit l'option onListen de Deno.serve ?",
    "options": [
      "L'adresse d'écoute liée (hostname/port) une fois le serveur réellement en écoute",
      "Chaque requête entrante avant l'exécution du gestionnaire",
      "Uniquement une erreur si la liaison échoue",
      "Les tâches deno.json qui ont été démarrées"
    ],
    "correctIndex": 0,
    "explanation": "onListen rapporte le hostname/port réellement lié une fois l'écoute réussie, y compris les ports attribués par le système.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Quelles contraintes de permission et de port s'appliquent lorsque Deno.serve lie un port privilégié tel que 80 en tant qu'utilisateur non root ?",
    "options": [
      "Deno passe automatiquement à root pour le port 80",
      "Il a toujours besoin de --allow-net, et le système peut refuser les ports privilégiés aux utilisateurs non privilégiés indépendamment de Deno",
      "Le port 80 n'a jamais besoin de --allow-net car c'est le port par défaut",
      "Lier le port 0 évite entièrement la permission net"
    ],
    "correctIndex": 1,
    "explanation": "Les ports privilégiés sont une restriction du système sous-jacente à la permission net de Deno, donc les deux doivent autoriser la liaison.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Avec quoi fetch() se résout-il lorsque le serveur répond 404 ?",
    "options": [
      "Un rejet avec une HttpError que l'appelant doit intercepter",
      "Une Response de statut 404 — les statuts d'erreur HTTP ne sont pas des rejets ; seuls les échecs au niveau réseau rejettent",
      "undefined, car les réponses 404 n'ont pas de corps",
      "Une nouvelle tentative automatique jusqu'à l'arrivée d'un 2xx"
    ],
    "correctIndex": 1,
    "explanation": "Fetch ne rejette qu'en cas d'échec au niveau réseau ; les statuts HTTP tels que 404 se résolvent normalement pour que l'appelant les inspecte.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Comment envoyer en flux un corps volumineux ou généré avec fetch() au lieu de mettre en mémoire tampon une chaîne ?",
    "options": [
      "Fetch n'accepte que des corps sous forme de chaînes et de Uint8Array",
      "En réglant method à 'STREAM' et body au générateur",
      "En passant un ReadableStream (avec le mode duplex là où c'est requis) comme corps de requête",
      "Les corps volumineux doivent être découpés en de nombreuses requêtes GET"
    ],
    "correctIndex": 2,
    "explanation": "Un corps ReadableStream permet à fetch d'envoyer progressivement les données générées au lieu de tout mettre en mémoire tampon d'abord.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Que modifie l'option redirect: 'manual' de fetch() ?",
    "options": [
      "fetch refuse d'envoyer la requête si une redirection peut se produire",
      "fetch suit les redirections mais réécrit POST en GET sans vous le dire",
      "fetch expose la chaîne de redirections dans un objet d'erreur",
      "fetch renvoie la réponse 3xx elle-même au lieu de suivre l'en-tête Location"
    ],
    "correctIndex": 3,
    "explanation": "Le mode de redirection manuel remet la réponse 3xx à l'appelant plutôt que de suivre Location de façon transparente.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Pourquoi fetch() peut-il rejeter dans Deno même lorsque l'URL est bien formée et que l'hôte existe ?",
    "options": [
      "Des causes au niveau réseau (DNS, TLS, connexion refusée) ou une autorisation --allow-net manquante rejettent la promesse",
      "Tout statut non-2xx le rejette",
      "Fetch rejette sauf si un corps est fourni pour GET",
      "Fetch rejette lorsque la réponse n'est pas du JSON"
    ],
    "correctIndex": 0,
    "explanation": "Les échecs DNS, TLS, de connexion et de permission rejettent tous fetch avant qu'un statut HTTP quelconque ne puisse être rapporté.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Que fait url.searchParams lorsqu'il est muté sur un objet URL ?",
    "options": [
      "Il renvoie une copie et laisse l'URL d'origine intacte",
      "Il met à jour la chaîne de requête de l'URL sur place, donc url.href reflète le changement",
      "Il n'affecte que le prochain appel fetch, et non url.href",
      "Il encode aussi le chemin existant"
    ],
    "correctIndex": 1,
    "explanation": "searchParams est une vue vivante de l'URL, donc le muter réécrit la chaîne de requête de href sur place.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Comment Deno gère-t-il les connexions clientes WebSocket par rapport à fetch() ?",
    "options": [
      "WebSocket est une mise à niveau effectuée en appelant fetch avec un en-tête de protocole uniquement",
      "Les WebSockets sont ouverts par Deno.connect avec des verbes HTTP",
      "WebSocket est une API web distincte (toujours soumise à la permission net), et non une option de fetch",
      "WebSocket exige Deno.serve du sujet http-server côté client"
    ],
    "correctIndex": 2,
    "explanation": "WebSocket est sa propre API web protégée par permission pour les sockets, distincte du modèle requête/réponse de fetch.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Lorsque fetch() suit une redirection d'un POST vers une réponse 302, que deviennent la méthode et le corps ?",
    "options": [
      "Le POST et son corps sont renvoyés tels quels à chaque cible de redirection",
      "Fetch refuse entièrement de suivre les redirections 302 pour les requêtes POST",
      "La méthode reste POST mais le corps est converti en chaîne de requête",
      "La requête suivante devient un GET et le corps d'origine est abandonné, selon la réécriture standard de méthode pour les redirections"
    ],
    "correctIndex": 3,
    "explanation": "La gestion des redirections réécrit les méthodes autres que GET/HEAD en GET pour 301/302/303 (corps abandonné) avant que fetch suive Location.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Comment multipart/form-data est-il généralement envoyé avec fetch() dans Deno ?",
    "options": [
      "En passant un corps FormData ; fetch génère automatiquement la frontière et le type de contenu",
      "En concaténant manuellement des chaînes avec une frontière fixe que vous inventez",
      "Uniquement via des sockets brutes Deno.connect ; fetch ne peut pas envoyer de multipart",
      "En encodant le corps entier en base64 comme JSON"
    ],
    "correctIndex": 0,
    "explanation": "Un corps FormData fait générer automatiquement par fetch la frontière multipart et le type de contenu.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Que fait fetch() avec une URL relative telle que fetch('/api') dans un script Deno côté serveur ?",
    "options": [
      "Il se résout automatiquement contre localhost:8000 sur le port 8000",
      "Il n'a aucune URL de base contre laquelle se résoudre (contrairement à une page de navigateur), donc il échoue sauf si vous fournissez une URL absolue",
      "Il se résout contre le répertoire du fichier d'entrée sur le disque",
      "Il se résout contre la dernière URL passée à Deno.serve"
    ],
    "correctIndex": 1,
    "explanation": "Un fetch côté serveur n'a pas d'URL de base de page, donc une URL relative commençant par une barre oblique ne peut pas être résolue en absolu.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Sur quelle propriété supplémentaire les API de style fetch de Deno s'appuient-elles pour annuler une requête en cours ?",
    "options": [
      "Annuler en appelant fetch à nouveau avec la même URL",
      "Définir un en-tête de délai dépassé que le serveur doit respecter",
      "Un AbortSignal passé dans les options, généralement depuis un AbortController que l'appelant peut avorter",
      "Abandonner toutes les références et laisser le ramasse-miettes annuler de façon fiable"
    ],
    "correctIndex": 2,
    "explanation": "L'annulation passe par un AbortSignal dans les options fetch, généralement fourni par un AbortController.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Pourquoi préférer la diffusion d'un très gros fichier (ouverture/lecture par morceaux ou flux lisible) à Deno.readFile ?",
    "options": [
      "La diffusion est plus rapide parce que le système compresse les morceaux à la volée",
      "readFile refuse les fichiers au-dessus d'une limite de taille fixe",
      "La diffusion traite le fichier par morceaux avec une mémoire bornée au lieu de charger tout le fichier dans un seul Uint8Array",
      "La diffusion saute les vérifications de permission pour les fichiers ouverts"
    ],
    "correctIndex": 2,
    "explanation": "La diffusion par morceaux borne l'utilisation de mémoire, alors que readFile matérialise tout le fichier dans un seul tampon.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Que fait Deno.truncate à un fichier ouvert ?",
    "options": [
      "Il supprime le fichier et le recrée vide sous le même nom",
      "Il copie les premiers octets d'un fichier en mémoire comme aperçu",
      "Il ne modifie que les horodatages d'accès du fichier",
      "Il redimensionne le fichier au nombre d'octets donné, en écartant les données au-delà de ce point lors d'un rétrécissement"
    ],
    "correctIndex": 3,
    "explanation": "truncate(pathOrRid, len) définit directement la longueur du fichier, ce qui est pratique pour couper un journal ou préallouer de l'espace.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Comment vérifier si un chemin existe sans lire son contenu dans Deno ?",
    "options": [
      "Appeler Deno.stat (ou lstat pour la sémantique des liens symboliques) et gérer NotFound, généralement via une petite aide",
      "Le lire avec readTextFile et traiter une chaîne vide comme un fichier manquant",
      "Utiliser Deno.readDir sur le chemin du fichier",
      "Il n'y a aucun moyen pris en charge ; les vérifications d'existence sont interdites"
    ],
    "correctIndex": 0,
    "explanation": "stat répond sur l'existence et les métadonnées sans le coût ni les effets de bord de la lecture du contenu des fichiers.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Que créent Deno.makeTempDir et makeTempFile ?",
    "options": [
      "Des fichiers vides nommés exactement 'tmp' dans le répertoire courant",
      "Des répertoires/fichiers temporaires aux noms uniques (noms générés) destinés au travail provisoire",
      "Des copies du plus gros fichier du projet",
      "Des répertoires automatiquement supprimés à la sortie du processus, garanti"
    ],
    "correctIndex": 1,
    "explanation": "Les API temporaires génèrent des chemins provisoires sans collision, contrairement aux noms fixes 'tmp' sur lesquels des exécutions concurrentes se heurteraient.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Que crée Deno.link(existingPath, newPath) ?",
    "options": [
      "Un lien symbolique qui stocke le chemin cible comme texte",
      "Une copie compressée du fichier sous le nouveau nom",
      "Un lien physique : un autre nom de répertoire pointant vers le même fichier/inode sous-jacent",
      "Un fichier de raccourci contenant uniquement la chaîne du chemin d'origine"
    ],
    "correctIndex": 2,
    "explanation": "Les liens physiques partagent un seul inode, donc les deux noms voient le même contenu et les mêmes changements de métadonnées ; symlink() est l'alternative qui stocke un chemin.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Que renvoie Deno.realPath(path) pour un chemin contenant des liens symboliques ?",
    "options": [
      "La cible de lien stockée exactement telle qu'écrite, non résolue",
      "Uniquement le composant final du nom de fichier du chemin",
      "Une chaîne d'URL de fichier adaptée à import()",
      "Le chemin absolu canonique avec les liens symboliques résolus (et les segments . / .. réduits)"
    ],
    "correctIndex": 3,
    "explanation": "realPath suit toute la chaîne de liens jusqu'à l'emplacement canonique, contrairement à readLink qui rapporte une seule cible stockée.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Que vous dit un stat sur un Deno.FsFile ouvert que Deno.stat(path) par nom pourrait ne pas vous dire ?",
    "options": [
      "Les métadonnées (taille, heures, type) pour cette poignée ouverte, sans re-résoudre le nom de chemin",
      "Uniquement le contenu du fichier, comme un read",
      "Rien de plus ; les deux sont identiques dans tous les cas",
      "Le nombre d'autres processus détenant le fichier"
    ],
    "correctIndex": 0,
    "explanation": "Un stat via une poignée ouverte décrit cet objet fichier lui-même, en évitant toute course de re-résolution de chemin.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Que fait Deno.remove(path, { recursive: true }) que la forme simple ne fait pas ?",
    "options": [
      "Il supprime aussi les répertoires parents jusqu'à la racine",
      "Il supprime une arborescence de répertoires non vide sous le chemin au lieu d'échouer sur les répertoires non vides",
      "Il déplace le chemin vers un dossier corbeille au lieu de le désindexer",
      "Il n'exige aucune permission d'écriture"
    ],
    "correctIndex": 1,
    "explanation": "La suppression récursive choisit de supprimer des arborescences de répertoires non vides que la forme simple refuse de toucher.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Quelle permission Deno.chmod(path, 0o755) exige-t-il, et que modifie-t-il ?",
    "options": [
      "--allow-read, et il modifie le propriétaire au profit de l'appelant",
      "--allow-net, et il modifie les permissions d'URL du fichier",
      "--allow-write, et il modifie les bits de permission du fichier (mode)",
      "--allow-sys, et il modifie l'uid du processus"
    ],
    "correctIndex": 2,
    "explanation": "chmod modifie les bits de mode et est classé comme une opération d'écriture, d'où la permission d'écriture.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Que rapporte Deno.stat d'un lien symbolique lui-même (par rapport à Deno.lstat) ?",
    "options": [
      "Les deux décrivent toujours la cible ; il n'y a aucune distinction",
      "Les deux décrivent toujours le lien lui-même",
      "stat renvoie la chaîne de cible du lien tandis que lstat le suit",
      "lstat décrit le lien lui-même ; stat suit le lien et décrit la cible — la paire existe pour rendre ce choix explicite"
    ],
    "correctIndex": 3,
    "explanation": "stat suit les liens jusqu'à leur cible tandis que lstat décrit le lien lui-même, ce qui rend le choix explicite.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Quelle valeur dispatchEvent renvoie-t-il pour un événement annulable sur lequel preventDefault() a été appelé ?",
    "options": [
      "true toujours, car la valeur de retour rapporte plutôt le nombre d'écouteurs",
      "Le nombre d'écouteurs exécutés pour cette diffusion",
      "undefined, car dispatchEvent n'a aucune valeur de retour dans le modèle web",
      "false, signalant que l'événement a été annulé ; sinon dispatchEvent renvoie true"
    ],
    "correctIndex": 3,
    "explanation": "Le modèle web fait du booléen de dispatchEvent le signal d'annulation pour les événements annulables.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Que fournit AbortController aux API de plateforme web dans Deno ?",
    "options": [
      "Un signal qui permet à l'appelant d'annuler des opérations asynchrones telles que fetch, et des écouteurs pour réagir à l'annulation",
      "Un moyen de redémarrer automatiquement un fetch terminé",
      "Un délai qui est imposé même si personne n'écoute le signal",
      "Uniquement un type pour TypeScript ; il n'a aucun comportement d'exécution"
    ],
    "correctIndex": 0,
    "explanation": "Le signal d'AbortController est le canal d'annulation que fetch et les autres API asynchrones respectent lorsqu'il est avorté.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Comment setTimeout et setInterval se comportent-ils dans Deno par rapport aux navigateurs ?",
    "options": [
      "Ils s'exécutent de façon synchrone avant la fin de la pile d'appels courante",
      "Ce sont les globals de minuterie web standards : les rappels s'exécutent sur des tours de boucle d'événements ultérieurs et restent actifs (et gardent le processus en vie) jusqu'à effacement",
      "Ils sont indisponibles ; Deno exige plutôt Deno.sleep",
      "Les minuteries se mettent en pause automatiquement pendant un fetch en cours"
    ],
    "correctIndex": 1,
    "explanation": "Les minuteries sont des globals web ordinaires dont les rappels en attente gardent aussi le processus Deno en vie jusqu'à effacement.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Que vous donne structuredClone(value) que JSON.parse(JSON.stringify(value)) ne donne pas ?",
    "options": [
      "Une copie superficielle qui partage les objets imbriqués avec l'original",
      "Uniquement un moyen plus rapide de sérialiser des valeurs en chaînes",
      "Un clonage profond préservant les Dates, Maps, Sets, tableaux typés et la structure à valeurs undefined qu'un aller-retour JSON abandonne ou convertit en chaînes",
      "Un clone qui copie aussi les fonctions en sérialisant leur source"
    ],
    "correctIndex": 2,
    "explanation": "structuredClone préserve les types d'objets riches et les emplacements undefined qu'un aller-retour JSON détruirait.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Qu'ajoute le global CustomEvent par rapport à un Event simple dans Deno ?",
    "options": [
      "Une diffusion automatique à toutes les EventTargets du processus",
      "Une garantie que l'événement remonte au thread principal depuis les workers",
      "La capacité d'annuler le comportement par défaut après diffusion",
      "Une charge utile detail portée par l'objet événement pour les écouteurs à lire"
    ],
    "correctIndex": 3,
    "explanation": "CustomEvent ajoute simplement une charge utile detail à un événement normal pour les écouteurs à consommer.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Que modifie l'ajout d'un écouteur d'événement avec { once: true } sur un EventTarget ?",
    "options": [
      "L'écouteur est retiré automatiquement après sa première invocation",
      "L'écouteur ne peut être ajouté qu'une seule fois pour toujours, même avant déclenchement",
      "Il diffère l'écouteur à une microtâche",
      "Il fait renvoyer à dispatchEvent le nombre d'écouteurs"
    ],
    "correctIndex": 0,
    "explanation": "once:true retire automatiquement l'écouteur après déclenchement, donc les diffusions suivantes ne l'invoquent plus.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Que vous donne performance.now() que Date.now() ne donne pas ?",
    "options": [
      "L'heure murale sous forme de chaîne formatée selon la locale",
      "Un horodatage monotone de haute résolution (millisecondes avec précision inférieure à la milliseconde) pour mesurer des durées",
      "L'heure de démarrage du processus",
      "Des horodatages randomisés sûrs pour ensemencer la cryptographie"
    ],
    "correctIndex": 1,
    "explanation": "performance.now() est monotone et de haute résolution, contrairement à l'horloge murale Date.now() qui peut sauter.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Dans quel ordre s'exécutent le code synchrone, le rappel .then d'une promesse résolue, queueMicrotask et un rappel setTimeout(..., 0) ?",
    "options": [
      "Les minuteries d'abord, puis les rappels de promesse, puis le code synchrone",
      "Les quatre sont mis en file dans l'ordre d'enregistrement, quel que soit le type",
      "Le code synchrone d'abord, puis les microtâches (rappels de promesse et queueMicrotask), puis les rappels de minuterie sur un tour ultérieur",
      "setTimeout(0) se comporte comme une microtâche dans Deno"
    ],
    "correctIndex": 2,
    "explanation": "Les microtâches (promesses et queueMicrotask) se vident toujours avant le prochain tour de minuterie/macrotâche.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Que fait TextDecoder avec des octets UTF-8 invalides lorsque fatal n'est pas activé ?",
    "options": [
      "Il lève une TypeError au premier octet invalide",
      "Il abandonne silencieusement les octets invalides et garde le reste parfaitement aligné",
      "Il réinterprète les octets en Latin-1 pour préserver chaque valeur d'octet",
      "Il substitue le caractère de remplacement Unicode U+FFFD pour chaque séquence invalide au lieu de lever une erreur"
    ],
    "correctIndex": 3,
    "explanation": "Le décodage non fatal suit le comportement de remplacement du standard Encoding, tandis que { fatal: true } choisit de lever une erreur.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Quelle limite crypto.getRandomValues impose-t-il à la taille du tampon de sortie ?",
    "options": [
      "Il lève une erreur si le tableau demandé dépasse 65536 octets, donc les appelants doivent remplir les gros tampons par morceaux",
      "Il accepte des tampons de toute taille sans limite",
      "Il tronque silencieusement la sortie à 1024 octets sans le dire à l'appelant",
      "Il limite les tampons à exactement 32 octets pour la sécurité"
    ],
    "correctIndex": 0,
    "explanation": "Le plafond de 65536 octets empêche les allocations énormes accidentelles en un seul appel ; générez les données aléatoires volumineuses en plusieurs appels.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un fichier au nom non standard est passé explicitement, comme dans `deno test sum.ts` ?",
    "options": [
      "Il exécute les tests de ce fichier nommé explicitement même si la découverte de `deno test` simple sauterait son nom de fichier",
      "Il refuse toujours car seuls les fichiers *_test peuvent jamais s'exécuter",
      "Il exécute le fichier mais rapporte zéro test parce que Deno.test est ignoré hors des motifs",
      "Il renomme le fichier en sum_test.ts avant de l'exécuter"
    ],
    "correctIndex": 0,
    "explanation": "Les arguments de fichier explicites contournent les motifs de découverte par nom de fichier, alors qu'un `deno test` nu ne découvre que les noms de test conventionnels.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Les tests Deno peuvent-ils être asynchrones, et comment le testeur traite-t-il une promesse renvoyée ?",
    "options": [
      "Non : les fonctions asynchrones sont en déclenchement sans suivi et le test réussit toujours immédiatement",
      "Oui : une fonction de test asynchrone est attendue, et un rejet fait échouer le test",
      "Les tests asynchrones exigent un indicateur --allow-async",
      "Les tests asynchrones ne s'exécutent que sous deno bench"
    ],
    "correctIndex": 1,
    "explanation": "Le testeur attend les fonctions de test asynchrones, donc une promesse rejetée fait échouer le test au lieu de passer à côté en course.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Que vérifient les assainisseurs par défaut de Deno.test lorsqu'un test se termine ?",
    "options": [
      "Uniquement que des assertions ont été appelées au moins une fois",
      "Le formatage du fichier de test avec les règles de deno fmt",
      "Les opérations asynchrones fuies, les ressources ouvertes et les minuteries laissées par le test, en faisant échouer le test s'il en reste",
      "Qu'aucune sortie console.log n'a été produite"
    ],
    "correctIndex": 2,
    "explanation": "Les assainisseurs font échouer les tests qui fuient des opérations ou des ressources, en attrapant un nettoyage manquant qui rendrait les exécutions ultérieures instables.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une étape de test (t.step) dans le testeur de Deno ?",
    "options": [
      "Un fichier de test entier séparé exécuté dans son propre processus",
      "Une mesure de référence à l'intérieur d'un test",
      "Un mécanisme de nouvelle tentative pour les tests instables",
      "Une sous-étape nommée à l'intérieur d'un test dont le succès/l'échec est rapporté séparément du test parent"
    ],
    "correctIndex": 3,
    "explanation": "Une étape est une sous-unité nommée à l'intérieur d'un seul test, rapportée imbriquée sous son test parent.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Comment désactiver un assainisseur précis pour un seul test Deno ?",
    "options": [
      "Passer l'option correspondante (sanitizeOps / sanitizeResources / sanitizeExit) dans l'objet d'options de Deno.test",
      "Modifier deno.json test.sanitize à une valeur false pour tout le projet uniquement",
      "Ajouter un pragma en commentaire au-dessus du test qui désactive tous les contrôles",
      "Les assainisseurs ne peuvent pas être modifiés par test"
    ],
    "correctIndex": 0,
    "explanation": "Des options par test telles que sanitizeOps:false limitent l'exception aux contrôles de ce seul test.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Est-ce que `deno test` vérifie les types des fichiers de test par défaut ?",
    "options": [
      "Non : les tests sont seulement transpilés, comme un bundleur",
      "Oui : les tests sont vérifiés en types comme les autres codes Deno sauf si --no-check est passé",
      "Uniquement avec --allow-all",
      "Uniquement lorsque le fichier passe aussi deno lint"
    ],
    "correctIndex": 1,
    "explanation": "Les tests sont vérifiés en types par défaut pour la même raison que les exécutions ; --no-check est la désactivation explicite.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Contre quoi `deno test --filter <pattern>` fait-il correspondre ?",
    "options": [
      "Les messages d'assertion dans les tests",
      "Les chemins de fichiers sur le disque uniquement",
      "Les noms de tests (et d'étapes) : seuls les tests dont les noms correspondent au motif s'exécutent",
      "Les valeurs de variables d'environnement"
    ],
    "correctIndex": 2,
    "explanation": "--filter fait correspondre les noms de tests et d'étapes, en sélectionnant quels tests enregistrés s'exécutent.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Que mesure `deno bench` que `deno test` ne mesure pas ?",
    "options": [
      "Si les tests sont vérifiés en types",
      "La couverture de chaque ligne de code",
      "Uniquement les fuites mémoire dues aux minuteries fuies",
      "Le temps/la vitesse d'exécution des fonctions de banc d'essai, en rapportant des durées plutôt que la correction réussite/échec"
    ],
    "correctIndex": 3,
    "explanation": "Le banc d'essai mesure la vitesse d'exécution avec des durées répétées, alors que le test affirme la correction réussite/échec.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Quel package d'assertions est la source conventionnelle dans les tests Deno via JSR ?",
    "options": [
      "@std/assert depuis JSR (jsr:@std/assert), importé comme les autres dépendances Deno",
      "Toujours un module assert de Node, sans alternative Deno",
      "Les assertions intégrées aux tâches deno.json",
      "Les assertions de règles du moteur de lint"
    ],
    "correctIndex": 0,
    "explanation": "@std/assert sur JSR est la bibliothèque d'assertions standard que les tests Deno importent.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Que fait `deno test --doc` ?",
    "options": [
      "Il génère une documentation HTML pour chaque symbole exporté",
      "Il vérifie les types (et peut exécuter) les blocs de code intégrés dans les exemples JSDoc/documentation",
      "Il documente automatiquement les noms de tests dans un fichier README",
      "Il exécute les tests avec les commentaires de documentation traités comme des étapes"
    ],
    "correctIndex": 1,
    "explanation": "--doc traite le code clôturé dans les commentaires de documentation comme des extraits vérifiables, ce qui garde les exemples honnêtes.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "deno lint peut-il utiliser des règles de lint personnalisées au-delà des intégrées ?",
    "options": [
      "Non : seul l'ensemble recommandé intégré peut jamais s'exécuter",
      "Oui : les projets peuvent ajouter des règles de lint personnalisées via des plugins/configuration de lint dans deno.json",
      "Les règles personnalisées ne s'exécutent que dans les éditeurs, jamais depuis la CLI",
      "Les règles personnalisées exigent de forker Deno lui-même"
    ],
    "correctIndex": 1,
    "explanation": "Des règles de lint personnalisées peuvent être apportées via la configuration de plugins de lint, en étendant l'ensemble de règles intégré.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Comment les commentaires `deno-lint-ignore` suppriment-ils un diagnostic ?",
    "options": [
      "Ce sont des commentaires ordinaires que lint ignore toujours, sans effet suppresseur",
      "Seul deno fmt les comprend, pour sauter le formatage de la ligne suivante",
      "Un commentaire `// deno-lint-ignore <rule>` au-dessus d'une ligne supprime cette règle là, et une forme au niveau du fichier en haut la supprime dans tout le fichier",
      "Ils doivent être placés après le code fautif pour prendre effet"
    ],
    "correctIndex": 2,
    "explanation": "Les commentaires de suppression de lint sont délimités par leur emplacement : ligne suivante pour la forme précise, fichier entier pour la forme de fichier en haut.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Quels fichiers non-TypeScript `deno fmt` formate-t-il aussi dans un projet Deno ?",
    "options": [
      "Uniquement les fichiers .ts et .tsx ; toute autre extension échoue",
      "Les fichiers binaires, qu'il réécrit sous forme texte",
      "deno.lock, qu'il régénère avec un formatage canonique",
      "Des fichiers de données/prose pris en charge tels que JSON, JSONC, YAML et Markdown, à côté de JS/TS"
    ],
    "correctIndex": 3,
    "explanation": "fmt est un formateur multilingue : il parcourt les formats texte reconnus du projet, et pas seulement les sources TypeScript.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Que contrôle l'option fmt `proseWrap` pour les fichiers Markdown ?",
    "options": [
      "Si les longues lignes de prose en Markdown sont recoupées à lineWidth ('always'), laissées telles qu'écrites ('preserve'), ou jamais recoupées ('never')",
      "L'indentation des blocs de code dans Markdown",
      "Si les fichiers Markdown sont formatés tout court",
      "Le retour à la ligne des signatures de fonctions TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "proseWrap régit le réécoulement des paragraphes Markdown au moment du formatage, séparément du retour à la ligne du code.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Que fait `deno lint --fix` que `deno lint` simple ne fait pas ?",
    "options": [
      "Il formate les fichiers après le lint",
      "Il applique des corrections automatiques pour les violations de règles corrigeables directement aux fichiers",
      "Il supprime les fichiers contenant des violations",
      "Il exécute la suite de tests après le lint"
    ],
    "correctIndex": 1,
    "explanation": "--fix applique directement le sous-ensemble corrigeable automatiquement des diagnostics de lint, au-delà du rapport de lint simple.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Quelle indentation `deno fmt` utilise-t-il par défaut, et quelle option la modifie ?",
    "options": [
      "Des tabulations par défaut, modifiées uniquement en éditant les fichiers manuellement",
      "Quatre espaces par défaut, fixe sans option pour la changer",
      "Deux espaces par défaut, modifiés avec l'option fmt indentWidth (ou l'indicateur --indent-width)",
      "L'indentation suit automatiquement l'editorconfig de chaque fichier"
    ],
    "correctIndex": 2,
    "explanation": "La sortie canonique indente avec deux espaces sauf si indentWidth en décide autrement pour ce lancement ou ce projet.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "En quoi deno.json lint.rules include/exclude diffère-t-il des chemins d'exclusion de niveau supérieur de lint ?",
    "options": [
      "C'est le même réglage écrit de deux façons",
      "Les réglages rules sélectionnent des fichiers, tandis que l'exclude de niveau supérieur sélectionne des règles",
      "Les deux n'affectent que deno fmt, et non lint",
      "rules include/exclude/tags sélectionnent quels diagnostics de règles s'appliquent, tandis que les chemins d'exclusion sautent des fichiers entiers au lint"
    ],
    "correctIndex": 3,
    "explanation": "Les réglages de règles choisissent les diagnostics par tag/nom, tandis que les exclusions de niveau supérieur sautent des fichiers entiers de l'outil.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Qu'obtient-on en excluant un tag de règles tel que 'recommended' dans la configuration lint de deno.json ?",
    "options": [
      "Il désactive tout le groupe de règles portant ce tag au lieu de lister chaque règle",
      "Il exclut chaque fichier du lint",
      "Il fait traiter ces règles par lint comme des règles de formatage",
      "Il supprime les règles du binaire Deno"
    ],
    "correctIndex": 0,
    "explanation": "Exclure le tag recommended désactive ce groupe entier de règles d'un coup au lieu de règle par règle.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Pourquoi `deno fmt` peut-il produire une sortie qui surprend quelqu'un attendant un style personnel fixe ?",
    "options": [
      "fmt randomise la disposition pour décourager les débats de style",
      "fmt applique de façon cohérente les choix de formatage canoniques de Deno (retours à la ligne, guillemets et règles d'espacement), et non un style maison configurable au-delà de ses options",
      "fmt délègue aux réglages de l'éditeur, qui varient selon la machine",
      "fmt ne formate que les fichiers qu'il n'a jamais vus avant"
    ],
    "correctIndex": 1,
    "explanation": "fmt impose les choix de disposition canoniques de Deno, qui peuvent différer du style manuel d'une équipe donnée.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Quel est l'effet de chemins d'exclusion lint qui chevauchent des chemins d'exclusion fmt dans deno.json ?",
    "options": [
      "Un chevauchement est une erreur de configuration qui fait échouer les deux outils",
      "Les exclusions lint deviennent automatiquement des exclusions fmt même si elles sont listées séparément",
      "Chaque outil respecte sa propre liste d'exclusion ; les entrées qui se chevauchent sautent simplement les mêmes fichiers dans les deux outils",
      "Les exclusions fmt sont ignorées pour les fichiers que lint exclut aussi"
    ],
    "correctIndex": 2,
    "explanation": "Les exclusions sont des listes par outil, donc un chevauchement signifie simplement que les deux outils sautent les mêmes fichiers générés.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Comment les commandes deno task sont-elles exécutées par rapport au shell ?",
    "options": [
      "Directement en style execve, sans analyse shell des opérateurs",
      "Via l'évaluateur JavaScript propre à Deno, et non un shell",
      "Via le shell système (sémantique sh/cmd), donc des opérateurs shell tels que && et les tubes dans la commande fonctionnent tels qu'écrits",
      "Seul le premier mot est exécuté ; le reste devient ses arguments"
    ],
    "correctIndex": 2,
    "explanation": "Les commandes de tâches sont des lignes shell, donc des opérateurs comme &&, les tubes et les redirections se comportent exactement comme le shell l'impose.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Lorsqu'une commande d'une tâche deno sort avec un code non nul, que fait `deno task` lui-même ?",
    "options": [
      "Il réessaie la commande une fois puis rapporte un succès",
      "Il sort avec 0 car les échecs de tâches ne sont que des avertissements",
      "Il réécrit la commande pour supprimer automatiquement l'étape qui échoue",
      "Il propage l'échec : deno task sort avec un code non nul et rapporte l'échec de la tâche au lieu de feindre un succès"
    ],
    "correctIndex": 3,
    "explanation": "Le statut de sortie de la tâche reflète celui de la commande shell sous-jacente, pour que la CI et les scripts puissent se fier au code de deno task.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Une tâche deno peut-elle dépendre d'une autre tâche ?",
    "options": [
      "Oui : une tâche peut déclarer des dépendances envers d'autres tâches qui s'exécutent avant sa commande",
      "Non : les tâches sont toujours des commandes simples plates sans composition",
      "Uniquement en modifiant les scripts de package.json",
      "Les dépendances s'exécutent après l'achèvement de la tâche dépendante"
    ],
    "correctIndex": 0,
    "explanation": "Les déclarations de dépendances de tâches exécutent des tâches préalables nommées jusqu'à achèvement avant le démarrage de la commande dépendante.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Les variables d'environnement exportées à l'intérieur d'une dépendance de tâche deno fuient-elles dans la dépendance suivante ou la commande de la tâche principale ?",
    "options": [
      "Oui : toutes les dépendances partagent une seule session shell persistante et ses exports",
      "Non : chaque dépendance/commande s'exécute comme son propre processus shell, donc les exports ne persistent pas entre elles",
      "Seules les variables commençant par DENO_ fuient entre les étapes de tâches",
      "Les exports fuient dans le terminal parent après la fin de deno task"
    ],
    "correctIndex": 1,
    "explanation": "Des invocations shell séparées par étape signifient qu'un état tel que les variables exportées ne dure que pour cette commande.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Quels champs supplémentaires une forme d'objet de tâche deno peut-elle porter en plus de sa commande ?",
    "options": [
      "Uniquement une chaîne de commande ; la forme objet n'accepte aucun autre champ",
      "Un calendrier cron pour des exécutions sans surveillance",
      "Une description affichée dans les listes de tâches et une liste dependencies de tâches préalables",
      "Une liste de fichiers à supprimer avant l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "Les tâches objets ({ command, description, dependencies }) enrichissent les tâches chaînes simples avec de la documentation et des préalables.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Lorsque les tâches deno.json et les scripts package.json définissent le même nom de tâche, lequel l'emporte pour `deno task` ?",
    "options": [
      "Le script package.json l'emporte toujours sur deno.json",
      "deno task échoue sur l'ambiguïté et n'exécute ni l'un ni l'autre",
      "Les deux s'exécutent, deno.json d'abord puis package.json",
      "La tâche deno.json a la priorité ; le script package.json de même nom est masqué"
    ],
    "correctIndex": 3,
    "explanation": "deno.json est la source de configuration privilégiant Deno, donc sa définition de tâche masque un script package.json de même nom.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Comment une tâche deno peut-elle dépendre d'une autre tâche sous forme d'objet de tâche deno.json ?",
    "options": [
      "En la listant dans le tableau dependencies de la tâche ; les dépendances se terminent avant l'exécution de la commande propre à la tâche",
      "En préfixant la commande du nom de l'autre tâche entre crochets",
      "Les tâches ne peuvent pas dépendre ; vous devez dupliquer la commande",
      "En nommant le fichier de tâche d'après la dépendance"
    ],
    "correctIndex": 0,
    "explanation": "Un tableau dependencies sur un objet de tâche nomme des tâches exécutées dans l'ordre avant sa propre commande.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Lorsqu'une tâche deno déclare des dépendances, dans quel ordre s'exécutent-elles par rapport à la commande de la tâche ?",
    "options": [
      "La commande de la tâche s'exécute d'abord, puis les dépendances nettoient après elle",
      "Les dépendances s'exécutent d'abord (dans l'ordre déclaré), puis la commande propre à la tâche",
      "Toutes les dépendances et la commande s'exécutent simultanément",
      "Les dépendances ne s'exécutent que si la commande échoue"
    ],
    "correctIndex": 1,
    "explanation": "Les dépendances sont des préalables, donc elles se terminent d'abord et la commande de la tâche s'exécute ensuite.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Comment les arguments supplémentaires après le nom de la tâche sont-ils transmis lors de l'exécution de deno task ?",
    "options": [
      "Ils sont écartés sauf si la tâche y consent",
      "Ils deviennent de nouveaux noms de tâches à exécuter ensuite",
      "Ils sont ajoutés à la commande de la tâche (après sa ligne de commande configurée), et parviennent au programme comme ses arguments",
      "Ils sont plutôt transmis comme variables d'environnement"
    ],
    "correctIndex": 2,
    "explanation": "Les arguments finaux sont ajoutés à la ligne de commande configurée et arrivent comme les arguments propres au programme.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "D'où les tâches deno tirent-elles leur répertoire de travail ?",
    "options": [
      "Toujours de la racine de l'espace de travail, quel que soit le dossier d'invocation",
      "Toujours du dossier contenant deno.json, même dans les membres imbriqués",
      "Du répertoire personnel de l'utilisateur",
      "Du répertoire depuis lequel deno task a été invoqué (la découverte de racine de projet ne fait pas silencieusement cd pour la commande)"
    ],
    "correctIndex": 3,
    "explanation": "Les commandes de tâches héritent du répertoire courant de l'appelant parce que le lanceur les y lance simplement.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Que fait l'option `name` dans `new Worker(url, { name: 'parser' })` ?",
    "options": [
      "Elle enregistre le worker comme une tâche deno nommée 'parser'",
      "Elle nomme le fichier que le worker est autorisé à lire",
      "Elle définit le texte de la barre de titre du thread principal",
      "Elle définit le self.name du worker à l'intérieur du script du worker sur cette étiquette"
    ],
    "correctIndex": 3,
    "explanation": "L'option name est une étiquette de débogage/identité exposée au worker comme self.name.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Comment main peut-il créer un canal de messages privé vers un worker avec MessageChannel ?",
    "options": [
      "Créer un MessageChannel, poster un port au worker avec transfer, puis les deux côtés utilisent leurs extrémités de port",
      "Les workers ne peuvent pas recevoir de ports ; seul postMessage par worker entier existe",
      "MessageChannel ne fonctionne qu'entre deux onglets de navigateur, jamais les workers",
      "Le canal est créé en appelant postMessage avec la chaîne 'channel'"
    ],
    "correctIndex": 0,
    "explanation": "Transférer un MessagePort permet à main et au worker de discuter sur ce port dédié au lieu du port par défaut du worker.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Un worker partage-t-il les instances de modules évaluées (état de niveau supérieur) avec le thread principal pour la même URL importée ?",
    "options": [
      "Oui : les singletons de modules sont partagés dans tout le processus entre tous les threads",
      "Non : le worker évalue sa propre copie des modules importés, donc l'état de niveau supérieur est indépendant par thread",
      "Uniquement pour les modules https, et non les modules de fichiers locaux",
      "Uniquement si les deux utilisent explicitement type: 'module'"
    ],
    "correctIndex": 1,
    "explanation": "Chaque thread a sa propre évaluation du graphe de modules, ce qui explique pourquoi des compteurs dans des workers n'affectent pas les copies de main.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Quels globals la portée globale d'un worker Deno expose-t-elle pour la messagerie et le cycle de vie ?",
    "options": [
      "La fenêtre DOM complète, y compris document et location.reload",
      "Uniquement fetch, sans aucun global de messagerie",
      "Des API de portée worker sur self telles que postMessage, onmessage, close et name, plutôt que window/document",
      "Un global Deno identique à celui de main, y compris Deno.args du parent"
    ],
    "correctIndex": 2,
    "explanation": "Les workers s'exécutent dans DedicatedWorkerGlobalScope, qui fournit des crochets de messagerie/cycle de vie mais aucune fenêtre DOM.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Quelle capacité est absente dans un web worker Deno par rapport aux pages de navigateur ?",
    "options": [
      "Les minuteries et fetch sont indisponibles dans les workers",
      "Les workers ne peuvent pas utiliser TextEncoder ni crypto",
      "Les workers ne peuvent pas importer de modules depuis des URL",
      "Les API DOM telles que la manipulation de document/window sont indisponibles dans la portée globale du worker"
    ],
    "correctIndex": 3,
    "explanation": "La portée worker échange l'accès DOM contre l'isolation de thread ; le travail d'interface reste sur le thread principal.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Comment un script de worker est-il habituellement référencé de façon portable dans Deno ?",
    "options": [
      "Avec une URL construite depuis import.meta.url, par exemple new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' })",
      "Par un nom de fichier nu toujours résolu contre le répertoire courant",
      "Uniquement par des chemins absolus du système",
      "Par nom de tâche deno.json"
    ],
    "correctIndex": 0,
    "explanation": "Construire l'URL depuis import.meta.url ancre la résolution au module importateur, et non au répertoire courant du processus.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Que deviennent les messages déjà mis en file pour un worker lorsque main appelle terminate() ?",
    "options": [
      "Ils sont d'abord délivrés, puis le worker s'arrête proprement",
      "Les messages en file non délivrés sont perdus car le worker est arrêté brusquement et ne les traite jamais",
      "Ils sont rejoués à un worker nouvellement créé avec la même URL",
      "Main reçoit automatiquement un accusé listant les messages abandonnés"
    ],
    "correctIndex": 1,
    "explanation": "terminate() est immédiat, donc tout ce qui n'a pas encore été traité dans le worker ne s'exécute simplement jamais.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Qu'ajoutent SharedArrayBuffer et Atomics au-delà de postMessage ?",
    "options": [
      "Un clonage structuré plus rapide d'objets arbitraires",
      "Un partage automatique des globals entre threads",
      "Une vraie mémoire partagée pour des tampons numériques que les threads peuvent lire/écrire de façon synchrone avec des opérations atomiques",
      "Un remplaçant qui rend postMessage inutile dans tous les cas"
    ],
    "correctIndex": 2,
    "explanation": "SharedArrayBuffer plus Atomics permettent une vraie mémoire numérique partagée et un accès synchronisé entre threads.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Un worker Deno peut-il lui-même créer un autre Worker ?",
    "options": [
      "Non, seul le thread principal peut jamais construire de Workers",
      "Seuls les workers classiques peuvent s'imbriquer ; les workers modules ne le peuvent pas",
      "Les workers imbriqués partagent directement l'objet global du worker parent",
      "Oui, un worker peut lancer un worker imbriqué, sous réserve des permissions régissant le script imbriqué"
    ],
    "correctIndex": 3,
    "explanation": "La construction de workers est disponible aussi dans la portée worker, ce qui permet des arbres de workers lorsque les permissions autorisent le script.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Comment main peut-il remettre à un worker un MessagePort direct pour contourner le propre onmessage du worker ?",
    "options": [
      "Poster un port MessageChannel avec transfer dans un message initial ; le worker communique alors sur ce port",
      "En assignant worker.port = port sur l'objet Worker",
      "Les ports ne peuvent être créés qu'à l'intérieur du worker qui les utilise",
      "En partageant implicitement le même nom de BroadcastChannel"
    ],
    "correctIndex": 0,
    "explanation": "Les ports transférés donnent à deux contextes un canal bidirectionnel dédié indépendant du gestionnaire de messages principal du worker.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Que renvoie Deno.env.get pour une variable définie mais vide ?",
    "options": [
      "La chaîne vide '', et Deno.env.has rapporte true pour elle",
      "undefined, identique à une variable manquante",
      "Il lève une erreur car les valeurs vides sont traitées comme non définies",
      "La chaîne 'undefined' comme sentinelle"
    ],
    "correctIndex": 0,
    "explanation": "Définie-mais-vide est une variable présente de valeur '', distincte de l'absence, ce qui explique pourquoi has() existe à côté de get().",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Qu'autorise la limitation --allow-env=PORT ?",
    "options": [
      "Uniquement imprimer PORT, jamais le définir",
      "Lire/définir la variable nommée PORT (et l'interroger), plutôt que tout l'environnement",
      "Toutes les variables dont les noms commencent par PORT",
      "La variable uniquement si elle figure aussi dans un fichier .env"
    ],
    "correctIndex": 1,
    "explanation": "Une autorisation limitée nomme exactement quelles variables peuvent être touchées, en laissant le reste refusé.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Lorsqu'une variable est déjà définie dans l'environnement shell réel et apparaît aussi dans un --env-file, quelle valeur l'emporte dans Deno ?",
    "options": [
      "La valeur du fichier env écrase toujours le shell, car les fichiers se chargent en dernier",
      "Deno les fusionne en concaténant la valeur shell et la valeur du fichier",
      "La valeur réelle déjà présente dans l'environnement est conservée ; le fichier n'écrase pas les variables existantes",
      "La variable est entièrement supprimée en cas de conflit"
    ],
    "correctIndex": 2,
    "explanation": "Le chargement de style dotenv comble les manques sans écraser les variables que l'opérateur a déjà exportées.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "En quoi la forme nue --allow-env diffère-t-elle du passage de --env-file ?",
    "options": [
      "--env-file seul accorde la permission, donc --allow-env est inutile avec lui",
      "La forme nue --allow-env charge automatiquement un fichier .env depuis le répertoire courant",
      "--env-file restreint l'accès aux seules variables de ce fichier",
      "La forme nue --allow-env accorde l'accès à l'environnement courant du processus ; --env-file charge en plus des valeurs de fichier dans cet environnement"
    ],
    "correctIndex": 3,
    "explanation": "Permission et chargement sont des axes séparés : les indicateurs autorisent les lectures, --env-file peuple les valeurs à lire.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Que fait la définition de NODE_ENV=production à l'intérieur de Deno lui-même ?",
    "options": [
      "Rien d'intégré : Deno ne traite pas NODE_ENV spécialement, bien que des applications/frameworks puissent le lire eux-mêmes",
      "Elle bascule Deno en mode production et désactive les invites de permission",
      "Elle force automatiquement --allow-all pour le processus",
      "Elle fait sauter la vérification de types à deno run"
    ],
    "correctIndex": 0,
    "explanation": "NODE_ENV est une convention d'écosystème que Deno laisse au code utilisateur et aux frameworks plutôt que de l'imposer lui-même.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Une variable modifiée avec Deno.env.set à l'intérieur d'un processus Deno affecte-t-elle le shell parent après la sortie ?",
    "options": [
      "Oui : Deno.env.set écrit en retour dans la session de terminal appelante de façon permanente",
      "Non : le changement est local au processus Deno (et aux enfants qu'il lance) et disparaît à sa sortie",
      "Il persiste si la variable avait été exportée à l'origine par le shell",
      "Il est enregistré dans les tâches deno.json pour le prochain lancement"
    ],
    "correctIndex": 1,
    "explanation": "Chaque processus détient sa copie de l'environnement, donc les mutations d'un enfant ne se propagent jamais vers le haut au shell.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Que fait Deno.env.delete(name) ?",
    "options": [
      "Il supprime la variable de chaque fichier .env du projet",
      "Il supprime l'entrée de deno.lock",
      "Il retire cette variable de l'environnement du processus courant sous la permission env",
      "Il désactive aussi définitivement la variable dans le shell parent"
    ],
    "correctIndex": 2,
    "explanation": "delete() ne mute que la vue d'environnement du processus en cours, comme set() mais en retirant la clé.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "De quel type doit être la valeur passée à Deno.env.set ?",
    "options": [
      "Toute valeur, sérialisée automatiquement avec JSON.stringify",
      "Un nombre est requis et converti en chaîne",
      "Seules les valeurs déjà présentes dans le shell peuvent être définies",
      "Une chaîne, conformément à la représentation des variables d'environnement pour le processus"
    ],
    "correctIndex": 3,
    "explanation": "Les entrées d'environnement sont des paires nom/chaîne, donc set() prend une valeur chaîne et get() renvoie des chaînes.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Comment les secrets devraient-ils être fournis à un programme Deno en production ?",
    "options": [
      "Par le biais du vrai environnement (secrets CI/hôte, --env-file en local) lus via Deno.env — jamais codés en dur dans les sources",
      "Codés en dur dans des tâches deno.json où un hachage les protège",
      "Commis dans un fichier .env du dépôt",
      "Imprimés dans les journaux pour que les opérateurs puissent les renouveler"
    ],
    "correctIndex": 0,
    "explanation": "Les secrets appartiennent à l'environnement contrôlé par l'opérateur, jamais commis dans des sources ou des fichiers de configuration.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Que fait Deno.env.set face à une variable déjà exportée par le shell ?",
    "options": [
      "Il lève une erreur car les variables exportées sont immuables",
      "Il écrase la valeur à l'intérieur du processus Deno (sous réserve de la permission env), sans modifier le shell parent",
      "Il écrit en retour dans le shell parent automatiquement",
      "Il est ignoré si le shell a déjà défini le nom"
    ],
    "correctIndex": 1,
    "explanation": "set() écrase la valeur héritée à l'intérieur du processus Deno sans toucher au shell parent.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Que contrôle `jsx` dans compilerOptions de deno.json pour les fichiers .tsx/.jsx sous Deno ?",
    "options": [
      "Si les fichiers .tsx sont exécutés tout court par Deno",
      "Comment JSX est transformé (par exemple React.createElement classique contre le runtime automatique), dans le cadre du pipeline TS de Deno",
      "Uniquement les couleurs de coloration syntaxique dans les éditeurs",
      "L'activation de JSX exclusivement dans les navigateurs, jamais dans Deno"
    ],
    "correctIndex": 1,
    "explanation": "Les options de compilateur jsx orientent le transpileur intégré de Deno pour les modules portant du JSX qu'il exécute et vérifie.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Que change concrètement le réglage de compilerOptions.strict à false dans deno.json ?",
    "options": [
      "Seul le mot-clé `strict` dans le code source cesse de fonctionner",
      "deno run cesse entièrement de vérifier les types dans tous les modes",
      "Des contrôles de la famille strict tels que strictNullChecks sont désactivés, donc null/undefined deviennent plus librement assignables",
      "Les règles lint recommandées sont désactivées par effet de bord"
    ],
    "correctIndex": 2,
    "explanation": "strict est un faisceau d'indicateurs du vérificateur ; le désactiver relâche les contrôles de null et les contrôles apparentés sans supprimer la vérification.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Comment Deno trouve-t-il les types exportés via la condition `types` du package.json d'un package npm ?",
    "options": [
      "En ignorant les conditions types et en traitant toujours les packages npm comme any",
      "En téléchargeant automatiquement des @types correspondants depuis un registre",
      "Uniquement lorsque le package est importé avec une extension .d.ts ajoutée",
      "Via la résolution normale de spécificateur de package où les métadonnées exports/types du package pointent vers des déclarations que Deno charge pour la vérification"
    ],
    "correctIndex": 3,
    "explanation": "Les métadonnées de package (exports/types) font partie de la résolution npm dans la couche de compatibilité de Deno, et non d'une étape d'installation séparée.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Quelle valeur d'exécution une enum TypeScript a-t-elle dans Deno après transpilation ?",
    "options": [
      "Un vrai objet mappant noms et valeurs (y compris les mappages inverses pour les enums numériques) dans le JavaScript émis",
      "Purement une étiquette de compilation effacée à néant à l'exécution",
      "Un type union de chaînes sans objet d'exécution",
      "Uniquement ses noms de membres comme un tableau"
    ],
    "correctIndex": 0,
    "explanation": "Des fonctionnalités TS non effaçables telles que les enums émettent du code d'exécution, que le transpileur de Deno produit lors de l'exécution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Où Deno met-il en cache la sortie transpilée des modules pour les fichiers TypeScript ?",
    "options": [
      "Dans un dossier dist/ créé automatiquement à côté de chaque main.ts",
      "Dans son répertoire de cache (sous DENO_DIR), indexé sur la source, plutôt qu'à côté des fichiers .ts",
      "Uniquement en mémoire, jamais persisté entre les lancements",
      "Dans deno.lock comme des blobs JavaScript en base64"
    ],
    "correctIndex": 1,
    "explanation": "La sortie transpilée vit dans le cache partagé, ce qui garde les dossiers du projet exempts de fichiers .js générés voisins.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Comment Deno traite-t-il un tsconfig.json existant dans un projet privilégiant Deno ?",
    "options": [
      "tsconfig.json écrase toujours complètement deno.json",
      "Deno refuse de s'exécuter dans des dossiers contenant tsconfig.json",
      "compilerOptions de deno.json est la configuration principale ; un tsconfig existant peut être toléré/utilisé dans des contextes de compatibilité, mais n'est pas la source de vérité privilégiant Deno",
      "tsconfig.json est réécrit automatiquement en deno.json"
    ],
    "correctIndex": 2,
    "explanation": "compilerOptions de deno.json est la configuration privilégiant Deno ; tsconfig.json n'en est pas la source principale ici.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Quel est le compromis pratique d'une exécution avec --no-check ?",
    "options": [
      "Vous gagnez des contrôles d'exécution plus stricts en échange de la vérification",
      "Les erreurs de types deviennent automatiquement des exceptions d'exécution avec des piles plus complètes",
      "Le programme ne s'exécute que si chaque type est any",
      "Vous sautez les erreurs de types pré-lancement pour un démarrage plus rapide, en acceptant que du code mal typé s'exécute sans contrôle"
    ],
    "correctIndex": 3,
    "explanation": "--no-check échange la sécurité de types par défaut avec échec rapide de Deno contre la vitesse de démarrage lorsque les types sont vérifiés ailleurs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Quel type une assertion const (as const) donne-t-elle à un littéral d'objet ?",
    "options": [
      "Un type profondément en lecture seule avec des valeurs littérales, au lieu de types de propriétés élargis et mutables",
      "Le même type mutable avec un commentaire notant le caractère const",
      "Une union de chaînes des clés de l'objet",
      "undefined au niveau des types, forçant any"
    ],
    "correctIndex": 0,
    "explanation": "Les assertions const produisent des types littéraux en lecture seule au lieu de types de propriétés élargis et mutables.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Quelle est la différence pratique entre les imports réservés aux types et les imports ordinaires dans Deno ?",
    "options": [
      "Les imports réservés aux types se chargent plus vite car ils récupèrent les .d.ts sur le réseau à l'exécution",
      "import type est effacé à l'exécution (aucun chargement de module pour les types), tandis qu'un import ordinaire charge le module",
      "Importer des types par un import ordinaire est une erreur dans Deno",
      "Il n'y a aucune différence ; les deux chargent le module"
    ],
    "correctIndex": 1,
    "explanation": "Les imports réservés aux types disparaissent à l'exécution, alors que les imports de valeurs chargent réellement leurs modules.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Que fait le réglage de compilerOptions.allowJs dans un projet Deno ?",
    "options": [
      "Il permet aux fichiers JavaScript de s'exécuter sans aucune permission",
      "Il convertit définitivement tous les fichiers .js en sources .ts",
      "Il permet au vérificateur d'inclure des fichiers JavaScript dans la vérification de types selon les paramètres du projet au lieu d'ignorer leurs types",
      "Il désactive les règles de lint pour les fichiers JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "allowJs élargit la vue du vérificateur aux sources JS du graphe du projet, plutôt que de modifier les permissions d'exécution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Quels types de packages peuvent être publiés sur JSR ?",
    "options": [
      "Tout package npm reflété octet pour octet, binaires inclus",
      "Uniquement des packages qui se compilent d'abord en un seul bundle JavaScript",
      "Des packages TypeScript/JavaScript open source distribués comme sources avec des types, et non des packages uniquement binaires ou privés",
      "Des packages d'entreprise privés visibles uniquement par une organisation par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Le modèle de JSR est celui de packages sources publics avec des types de premier ordre, ce qui façonne ce que la publication accepte et sert.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Que doit exister avant de pouvoir publier @yourscope/pkg sur JSR ?",
    "options": [
      "Uniquement un dossier local nommé yourscope dans le projet",
      "Une organisation npm vérifiée du même nom",
      "Une tâche deno nommée publish dans deno.json",
      "Un scope JSR nommé yourscope que vous détenez (créé/revendiqué sur JSR), sous lequel vit le package"
    ],
    "correctIndex": 3,
    "explanation": "Les noms scopés sont namespacés par des scopes détenus sur le registre, donc le scope doit d'abord exister et être le vôtre.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Un package JSR peut-il être publié comme privé (visible uniquement par votre équipe) ?",
    "options": [
      "Non, les packages JSR sont publics ; il n'y a aucun mode de visibilité de package privé sur JSR",
      "Oui, avec visibility: 'private' dans la configuration publish de deno.json",
      "Oui, les scopes avec un plan payant deviennent privés automatiquement",
      "Les packages privés sont la norme par défaut et la publication les rend publics"
    ],
    "correctIndex": 0,
    "explanation": "JSR est un registre public, donc traitez tout ce qui y est publié comme de l'open source.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Quelles métadonnées liées à la publication, outre name/version/exports, deno.json prend-il en charge pour les packages JSR ?",
    "options": [
      "Une URL de registre publishConfig de style npm",
      "Des champs tels qu'une licence (identifiant SPDX) décrivant les conditions open source du package pour la page du registre",
      "Un champ bin mappant des commandes CLI, requis pour tous les packages",
      "Uniquement des tâches ; aucun autre champ de métadonnées n'existe"
    ],
    "correctIndex": 1,
    "explanation": "Au-delà de l'identité et des points d'entrée, les métadonnées de licence informent les consommateurs des conditions de réutilisation sur la page du package.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Quel rôle joue le README du package dans `deno publish` / la page JSR ?",
    "options": [
      "Il est téléversé comme un script exécutable que les consommateurs lancent à l'import",
      "La publication échoue sauf si le README contient une liste de tâches",
      "Le README.md racine devient le texte d'accueil/documentation du package affiché pour le package sur JSR",
      "Il remplace entièrement la documentation du champ exports"
    ],
    "correctIndex": 2,
    "explanation": "JSR rend le README du dépôt comme la page d'accueil du package, séparément de la documentation JSDoc par symbole.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Quels types de spécificateurs de dépendance un package JSR publié peut-il utiliser pour ses dépendances ?",
    "options": [
      "Toute URL https:, que JSR réécrit en packages de registre à la publication",
      "Uniquement des chemins de fichiers relatifs à l'intérieur du dépôt",
      "Uniquement d'autres packages du même scope",
      "Des spécificateurs de registre tels que jsr: et npm:, que la publication valide, plutôt que des URL https: libres"
    ],
    "correctIndex": 3,
    "explanation": "Les packages publiables doivent dépendre via des registres (jsr:/npm:) pour que les consommateurs puissent résoudre un graphe reproductible.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Une version JSR publiée peut-elle être dépubliée et son numéro de version réutilisé pour une version corrigée ?",
    "options": [
      "Non : les versions publiées sont immuables sur JSR, donc une correction exige un nouveau numéro de version",
      "Oui, retirer une version libère immédiatement son numéro pour réutilisation",
      "La réutilisation n'est autorisée que dans les 24 heures suivant la publication",
      "La réutilisation de version est autorisée si le package n'a pas encore de téléchargements"
    ],
    "correctIndex": 0,
    "explanation": "Des versions immuables protègent les fichiers de verrouillage des consommateurs, ce qui explique pourquoi les corrections partent comme de nouvelles versions.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Pourquoi la documentation JSR d'un package met-elle l'accent sur les commentaires JSDoc sur les symboles exportés ?",
    "options": [
      "Parce que deno publish retire la JSDoc sauf si elle apparaît sur des exports",
      "JSR rend la documentation depuis ces commentaires, donc les exemples et explications deviennent la documentation d'API publiée",
      "La JSDoc est exécutée comme des tests par les serveurs de JSR au moment de l'installation",
      "Seul le commentaire du premier symbole exporté est utilisé"
    ],
    "correctIndex": 1,
    "explanation": "La documentation rendue provient de la JSDoc sur les exports, donc ces commentaires deviennent la documentation du package.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Qu'est-ce que le problème des 'slow types' d'un package JSR au moment de la publication ?",
    "options": [
      "Des packages dont les fichiers sont gros et se téléchargent lentement",
      "Des dépendances qui se résolvent lentement sur un cache froid",
      "Des exports dont les types inférés sont complexes/encombrants (non annotables explicitement) — la publication avertit/échoue car les consommateurs obtiendraient des types pauvres et lents à vérifier",
      "Des packages sans README, ralentissant la découverte"
    ],
    "correctIndex": 2,
    "explanation": "Les slow types sont des exports dont les types inférés ne peuvent pas être facilement nommés ni vérifiés par les consommateurs, donc la publication les bloque.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Une entrée exports de deno.json peut-elle utiliser des exports conditionnels tels que types/default ?",
    "options": [
      "Non, les valeurs exports doivent toujours être une seule chaîne de chemin simple",
      "Les exports conditionnels ne sont que pour les packages npm, jamais JSR",
      "Les conditions d'export deviennent des noms de tâches deno au moment de la publication",
      "Oui, un export peut mapper des conditions (par exemple une entrée types pour les déclarations et une entrée default d'exécution) validées à la publication"
    ],
    "correctIndex": 3,
    "explanation": "Des objets d'export conditionnels permettent à un sous-chemin d'orienter les consommateurs de types et d'exécution vers leurs fichiers respectifs.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Quel endpoint de boucle locale Deno imprime-t-il pour DevTools après --inspect ?",
    "options": [
      "Un chemin de socket Unix sous /tmp que Chrome ne peut pas utiliser",
      "Uniquement un port propre à une distribution stocké dans deno.json",
      "Aucun endpoint ; DevTools doit balayer le réseau à la recherche de processus Deno",
      "Une URL d'inspecteur sur 127.0.0.1 (port par défaut 9229) avec un chemin websocket auquel DevTools se connecte"
    ],
    "correctIndex": 3,
    "explanation": "Chrome DevTools s'attache via cet endpoint websocket de boucle locale, ce qui explique pourquoi la bannière de démarrage l'imprime.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Que modifie l'indicateur --inspect-wait par rapport à --inspect ?",
    "options": [
      "Deno attend l'attachement d'un débogueur avant d'exécuter le code utilisateur, au lieu de continuer et de s'attacher tardivement",
      "Il n'attend que lorsque des points d'arrêt sont définis dans le fichier",
      "Il désactive l'inspecteur jusqu'à l'arrivée de la première requête",
      "C'est un indicateur de couverture qui retarde le rapport jusqu'à la fin des tests"
    ],
    "correctIndex": 0,
    "explanation": "inspect-wait retient l'exécution au démarrage jusqu'à la connexion de DevTools, en évitant de manquer les premiers points d'arrêt.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Peut-on utiliser des points d'arrêt conditionnels/logpoints dans Chrome DevTools en déboguant Deno ?",
    "options": [
      "Non, l'inspecteur Deno ne prend en charge que les points d'arrêt inconditionnels",
      "Oui, les conditions de points d'arrêt et les logpoints DevTools fonctionnent contre la session d'inspecteur Deno comme pour toute cible V8",
      "Uniquement dans VS Code, jamais dans Chrome DevTools",
      "Les points d'arrêt conditionnels exigent l'activation de --inspect-brk"
    ],
    "correctIndex": 1,
    "explanation": "Une fois attachée, la session est une cible d'inspecteur V8 standard, donc les fonctionnalités de points d'arrêt de DevTools s'appliquent.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Que faut-il changer lorsque le port d'inspecteur par défaut 9229 est déjà utilisé ?",
    "options": [
      "Tuer tous les processus Node de la machine, car Deno exige 9229 exclusivement",
      "Définir définitivement le port dans les tâches deno.json pour tous les projets",
      "Choisir un autre port de boucle locale avec --inspect=127.0.0.1:<port> pour ce processus Deno",
      "Deno bascule automatiquement sur le port 80 pour les inspecteurs"
    ],
    "correctIndex": 2,
    "explanation": "L'adresse de l'inspecteur est un indicateur par lancement, donc choisir un port de boucle locale libre résout le conflit.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Que imprime console.trace() dans Deno ?",
    "options": [
      "Il met l'exécution en pause jusqu'à l'attachement d'un débogueur",
      "Il écrit un rapport de couverture pour la fonction courante",
      "Il imprime uniquement le nom de la fonction courante, jamais les trames appelantes",
      "Une trace de pile du site d'appel sur stdout, sans lever d'erreur ni mettre l'exécution en pause"
    ],
    "correctIndex": 3,
    "explanation": "console.trace est un moyen léger de capturer l'endroit où le code s'est exécuté pendant que la journalisation stdout coule déjà.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Sous quelle forme se présente l'endpoint websocket DevTools imprimé par --inspect ?",
    "options": [
      "ws://127.0.0.1:<port>/<session-id> pointant vers la cible d'inspecteur de ce processus",
      "https://deno.com/inspect/<random> hébergé à distance par Deno",
      "Un chemin de fichier vers un FIFO d'où Chrome lit les points d'arrêt",
      "Uniquement un numéro de port sans protocole ni chemin de session"
    ],
    "correctIndex": 0,
    "explanation": "DevTools se connecte via l'URL ws:// de boucle locale, dont l'identifiant de session identifie la cible de ce processus.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Quelle option de sortie de couverture vise les services CI attendant des rapports de style Cobertura ?",
    "options": [
      "--inspect avec une cible cobertura",
      "deno coverage --cobertura (produisant le XML cobertura que ces services ingèrent)",
      "deno bench --cobertura",
      "La couverture ne produit que du lcov ; Cobertura exige toujours un outil tiers"
    ],
    "correctIndex": 1,
    "explanation": "--cobertura émet le format XML attendu par les services CI de couverture, en plus des options texte et lcov.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Comment les informations d'emplacement du cache de deno info peuvent-elles aider à diagnostiquer un comportement de dépendances périmées ?",
    "options": [
      "Il supprime automatiquement les entrées de cache périmées lorsque les versions diffèrent",
      "Il prouve que les empreintes du fichier de verrouillage correspondent au contenu distant sans accès réseau",
      "Il révèle le chemin du cache DENO_DIR en vigueur, pour vérifier quels modules en cache un lancement réutilise ou vider le bon cache",
      "Il liste uniquement les installations globales, jamais les emplacements de cache de modules"
    ],
    "correctIndex": 2,
    "explanation": "Connaître le répertoire de cache effectif sépare 'mauvaise configuration de cache/chemin' de 'mauvais spécificateur' lors du débogage de la résolution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Comment se comporte un point d'arrêt d'inspecteur dans un module à attente au niveau supérieur ?",
    "options": [
      "Les points d'arrêt ne peuvent pas être définis dans des modules utilisant l'attente au niveau supérieur",
      "L'inspecteur saute le code de niveau supérieur et ne met en pause que dans les fonctions",
      "Les modules à attente au niveau supérieur ne se déboguent qu'avec console.log",
      "L'exécution se met en pause au point d'arrêt, y compris pendant l'évaluation du code attendu au niveau supérieur, inspectable dans la session DevTools"
    ],
    "correctIndex": 3,
    "explanation": "Les pauses d'inspecteur s'appliquent aussi pendant l'évaluation du code de module attendu au niveau supérieur, et pas seulement à l'intérieur des fonctions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "En quoi la différence entre --inspect et --inspect-brk réside-t-elle ?",
    "options": [
      "--inspect ne met en pause que lorsque vous ouvrez DevTools/qu'un point d'arrêt est atteint, tandis que --inspect-brk met en pause au démarrage avant l'exécution du code utilisateur",
      "--inspect-brk s'attache aux workers alors que --inspect ne le peut pas",
      "--inspect exige --allow-all ; --inspect-brk non",
      "Ce sont des indicateurs identiques gardés uniquement pour la compatibilité"
    ],
    "correctIndex": 0,
    "explanation": "--inspect-brk met de plus en pause avant la première ligne de code utilisateur, à l'exclusion des points d'arrêt ultérieurs dans DevTools.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Comment un code partagé navigateur/Deno devrait-il référencer le global Deno en toute sécurité ?",
    "options": [
      "Le protéger (par exemple typeof Deno !== 'undefined') car les navigateurs n'ont pas de global Deno",
      "Supposer que Deno existe toujours, car tous les runtimes JS le définissent",
      "L'importer depuis 'deno' comme un module normal dans les navigateurs aussi",
      "Définir globalThis.Deno = {} sans condition dans le code partagé"
    ],
    "correctIndex": 0,
    "explanation": "Le code isomorphe doit détecter la présence de Deno car seul le runtime Deno fournit ce global.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Quelle fonctionnalité moderne de module les modules Deno prennent-ils en charge au niveau supérieur ?",
    "options": [
      "Des instructions return de niveau supérieur qui quittent tôt le module",
      "L'attente au niveau supérieur dans les modules, telle qu'attendre une lecture ou un fetch avant l'exécution d'instructions ultérieures",
      "L'import synchrone de modules distants sans aucune promesse impliquée",
      "Des champs de classe uniquement dans les modules classiques hérités"
    ],
    "correctIndex": 1,
    "explanation": "Les modules Deno sont évalués avec la prise en charge de l'attente au niveau supérieur, donc le chargement du graphe attend ces expressions dans l'ordre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Quelle est la différence pratique entre lever une erreur non interceptée et appeler Deno.exit(1) au niveau supérieur d'une CLI ?",
    "options": [
      "Lever une erreur sort avec 0 car les erreurs sont interceptées par le shell du runtime",
      "Deno.exit(1) imprime la même trace de pile qu'un lever non intercepté",
      "Un lever imprime une trace de pile et sort avec un code non nul via le runtime, tandis que exit(1) termine immédiatement et silencieusement à ce point",
      "Seul Deno.exit peut produire un code de sortie non nul"
    ],
    "correctIndex": 2,
    "explanation": "Les deux font échouer le processus, mais le lever non intercepté porte des diagnostics tandis que exit est un arrêt délibéré brusque.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Quelle opération en attente garde un processus Deno en vie après la fin du code de niveau supérieur ?",
    "options": [
      "Le simple fait d'avoir déclaré des variables créées par le code de niveau supérieur",
      "Des chemins de code commentés dans le fichier d'entrée",
      "La simple présence de modules importés dans le graphe",
      "Un travail en attente tel qu'une minuterie vivante, un serveur en écoute, ou une opération en cours enregistrée auprès de la boucle d'événements"
    ],
    "correctIndex": 3,
    "explanation": "La sortie naturelle attend que la boucle d'événements se vide ; les opérations en attente enregistrées sont ce qui la garde non vide.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Que permet l'indicateur nu --unstable dans Deno 2 ?",
    "options": [
      "Toutes les fonctionnalités instables d'un coup, au lieu de choisir des indicateurs individuels --unstable-<feature>",
      "Uniquement la seule prochaine API instable que le programme touche",
      "Des fonctionnalités instables pour un seul import, puis elles expirent",
      "Un mode avertissement qui désactive les API stables jusqu'à la fin du démarrage"
    ],
    "correctIndex": 0,
    "explanation": "La forme nue --unstable est l'adhésion globale, tandis que les indicateurs par fonctionnalité activent des API protégées individuelles.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "À quoi servent Deno.version / les informations de construction ?",
    "options": [
      "Uniquement à imprimer une bannière au démarrage",
      "À rapporter les versions exactes du runtime/TS/V8, par exemple pour les diagnostics, les vérifications de fonctionnalités et les rapports de bogues",
      "À stocker la version sémantique du projet",
      "À énumérer les packages npm installés"
    ],
    "correctIndex": 1,
    "explanation": "Les détails de version identifient le trio exact runtime/compilateur/moteur pour les diagnostics et la détection de fonctionnalités.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Que renvoie Deno.Command.spawn() que output() ne met pas en avant ?",
    "options": [
      "Uniquement un code de sortie, sans moyen d'interagir ensuite",
      "Une promesse qui se résout avant le démarrage du vrai processus",
      "Une poignée de processus enfant en cours avec pid et des méthodes status/output, pour diffuser ou tuer l'enfant",
      "Une chaîne shell que l'appelant doit exécuter manuellement"
    ],
    "correctIndex": 2,
    "explanation": "spawn() expose l'enfant vivant (stdin/stdout/stderr, kill, status) ; output() est la commodité qui met tout en tampon.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Que renvoie Deno.ppid(), et sous quelle permission ?",
    "options": [
      "Le pid du dernier processus enfant lancé",
      "Un identifiant de session aléatoire choisi par Deno",
      "Disponible uniquement avec --allow-all dans tous les cas",
      "L'identifiant du processus parent, accédé comme information sys sous la permission sys"
    ],
    "correctIndex": 3,
    "explanation": "ppid complète pid pour les diagnostics d'arbre de processus et est protégé avec les autres requêtes sys.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Quelle est la principale différence entre les valeurs par défaut de Deno.serve et l'appel manuel à Deno.listen plus des boucles de style serveHttp ?",
    "options": [
      "Deno.serve donne un serveur à gestionnaire fetch avec des valeurs par défaut sensées ; les boucles d'écoute manuelles détiennent elles-mêmes la gestion des connexions et l'analyse HTTP",
      "Les boucles manuelles sont toujours plus rapides, sans compromis",
      "Deno.serve ne peut pas gérer HTTP/2 alors que les boucles manuelles le peuvent",
      "Deno.listen est déprécié et supprimé dans Deno 2"
    ],
    "correctIndex": 0,
    "explanation": "Deno.serve fournit un serveur à gestionnaire fetch prêt à l'emploi, tandis que l'écoute manuelle détient l'analyse HTTP et les connexions.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Que fournissent import.meta.dirname et import.meta.filename dans les modules Deno modernes ?",
    "options": [
      "Le répertoire de travail et le nom du script d'entrée de tout le processus",
      "Le répertoire et le chemin de fichier du module courant dérivés de son URL, comme une commodité par rapport à l'analyse d'import.meta.url",
      "Uniquement des valeurs disponibles dans les fichiers CommonJS, jamais ESM",
      "Des URL distantes réécrites en chemins de cache locaux des dépendances"
    ],
    "correctIndex": 1,
    "explanation": "Ces propriétés de commodité épargnent une analyse manuelle new URL(...) lorsqu'un module a besoin de son propre emplacement comme chemins.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "`deno eval` peut-il prendre des indicateurs de permission comme `deno run` le fait ?",
    "options": [
      "Non : eval s'exécute toujours avec --allow-all quels que soient les indicateurs",
      "Oui : des indicateurs tels que --allow-net placés avant l'expression s'appliquent aux permissions du code évalué",
      "Des indicateurs de permission après l'expression modifient plutôt le type du résultat imprimé",
      "Eval ignore les permissions car il n'effectue jamais d'E/S"
    ],
    "correctIndex": 1,
    "explanation": "eval partage le modèle de permissions de run, donc les indicateurs passés gouvernent ce que l'extrait peut faire.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Où des indicateurs de style --check/--no-check s'appliquent-ils en dehors de deno check ?",
    "options": [
      "Seul deno check les accepte ; les autres sous-commandes échouent sur --no-check",
      "Ils n'affectent que la verbosité de la sortie de deno lint",
      "Ils s'appliquent aussi aux commandes qui construisent des graphes de modules telles que deno run, deno test et deno cache",
      "--no-check sur run est illégal et sort toujours avec une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Les sous-commandes constructrices de graphes partagent le basculement check, ce qui permet à chacune de sauter ou de forcer la vérification de types pré-lancement.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Que garantit un mode de fichier de verrouillage gelé (tel que --frozen là où il est pris en charge) dans les exécutions CI ?",
    "options": [
      "Les dépendances sont téléchargées plus vite car les versions sont ignorées",
      "Le fichier de verrouillage est supprimé avant l'exécution pour forcer une résolution fraîche",
      "Toutes les versions sont automatiquement mises à niveau vers les dernières majeures",
      "La résolution doit réussir exactement contre le deno.lock existant ; si le verrou devrait changer, l'exécution échoue au lieu de le mettre à jour"
    ],
    "correctIndex": 3,
    "explanation": "Le mode gelé transforme une dérive du verrou en un échec CI bruyant au lieu d'un fichier de verrouillage réécrit en silence.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "`deno eval` peut-il évaluer une expression utilisant l'attente au niveau supérieur ?",
    "options": [
      "Oui, des expressions await peuvent être évaluées directement, par exemple en attendant une promesse résolue",
      "await est une erreur de syntaxe dans eval car ce n'est pas un module",
      "L'attente au niveau supérieur dans eval exige d'abord d'envelopper le code dans une fonction asynchrone",
      "Les résultats await évalués ne sont jamais imprimés par la CLI"
    ],
    "correctIndex": 0,
    "explanation": "eval évalue du code de style module, donc l'attente au niveau supérieur est disponible et sa valeur est imprimée.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Que sélectionne `deno compile --target` ?",
    "options": [
      "Uniquement la vitesse de CPU utilisée pendant la compilation",
      "Le triplet de plateforme cible (OS/arch) pour lequel le binaire autonome est construit, ce qui permet des cibles de compilation croisée",
      "Quelle version cible JavaScript (ES2020, etc.) émettre",
      "Le nom du dossier pour la sortie compilée dans dist"
    ],
    "correctIndex": 1,
    "explanation": "--target choisit le triplet de plateforme de l'exécutable, séparément du script compilé.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Pour quels shells `deno completions` prend-il en charge la génération de scripts ?",
    "options": [
      "Uniquement Windows PowerShell, sans prise en charge des shells POSIX",
      "Tout nom de shell tapé arbitrairement est accepté et généré",
      "Des shells courants tels que bash, zsh et fish, via un argument de shell à la sous-commande",
      "Les complétions ne fonctionnent que dans les terminaux VS Code"
    ],
    "correctIndex": 2,
    "explanation": "La sous-commande completions prend un nom de shell et imprime le script de complétion de ce shell à installer.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Que fait `deno install --global -n <name> <script>` ?",
    "options": [
      "Il ajoute une dépendance aux imports de deno.json",
      "Il installe Deno lui-même globalement via un gestionnaire de packages",
      "Il crée une tâche globale dans deno.json",
      "Il installe un script comme un exécutable nommé disponible sur PATH, lançable par ce nom"
    ],
    "correctIndex": 3,
    "explanation": "install --global enregistre un script comme un exécutable nommé appelable depuis PATH par ce nom.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "À quoi `deno info <file-or-url>` limite-t-il sa sortie ?",
    "options": [
      "Au graphe de modules et aux détails de cette entrée précise, plutôt qu'à tout le projet courant",
      "Uniquement à la configuration CLI globale, en ignorant entièrement l'argument",
      "Juste aux empreintes du fichier de verrouillage pour les dépendances de cette entrée",
      "À une erreur disant que info n'accepte jamais d'arguments"
    ],
    "correctIndex": 0,
    "explanation": "Passer une entrée limite info à ce graphe, ce qui aide à diagnostiquer la résolution d'un module donné.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Quelle commande vérifie les types et le graphe de modules sans exécuter le programme ?",
    "options": [
      "deno cache --run",
      "deno check, qui vérifie les types des fichiers d'entrée et de leurs graphes et sort avec un code non nul en cas d'erreurs",
      "deno lint --types",
      "deno info vérifie toujours entièrement les types"
    ],
    "correctIndex": 1,
    "explanation": "deno check vérifie les types et la résolution du graphe sans exécuter aucun code de programme.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Que fait `deno upgrade` ?",
    "options": [
      "Il met à niveau chaque dépendance de deno.lock vers la dernière version",
      "Il migre les projets deno.json vers package.json",
      "Il met à jour sur place le binaire Deno installé vers la version demandée (ou la dernière stable)",
      "Il réinstalle node_modules depuis le fichier de verrouillage"
    ],
    "correctIndex": 2,
    "explanation": "deno upgrade remplace sur place le binaire installé par la version plus récente choisie.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Lorsqu'un spécificateur nu existe à la fois dans l'import map et dans les dépendances de package.json, quelle résolution l'emporte dans Deno ?",
    "options": [
      "package.json l'emporte toujours car la compatibilité npm prime sur deno.json",
      "Deno échoue sur l'ambiguïté jusqu'à la suppression d'une entrée",
      "Le mappage de l'import map a la priorité pour ce spécificateur nu pendant la résolution",
      "Les deux sont téléchargés et fusionnés en un module hybride unique"
    ],
    "correctIndex": 2,
    "explanation": "Les import maps sont une réécriture de spécificateurs privilégiant Deno, donc ils masquent package.json pour le même nom nu.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Qu'écrit un simple `deno add npm:express@4` dans un projet Deno par défaut ?",
    "options": [
      "Un dossier node_modules/express copié par npm lui-même",
      "Un champ engines de package.json épinglant Node 20",
      "Uniquement une tâche deno qui importe express à la demande",
      "Une entrée d'import map mappant un nom nu vers le spécificateur npm: (ou le spécificateur de code), avec la résolution enregistrée dans le verrou"
    ],
    "correctIndex": 3,
    "explanation": "deno add enregistre l'intention de spécificateur dans la configuration Deno (imports) plutôt que dans les artefacts d'installation de npm.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque les imports de deno.json sont modifiés vers une nouvelle majeure que l'épingle existante de deno.lock ne satisfait pas ?",
    "options": [
      "La prochaine résolution met à jour le verrou vers une version dans la nouvelle plage au lieu d'utiliser silencieusement l'ancienne épingle",
      "Deno garde indéfiniment l'ancienne majeure verrouillée car les verrous l'emportent toujours",
      "L'exécution échoue jusqu'à la suppression manuelle de deno.lock dans tous les cas",
      "deno.json est automatiquement réécrit vers l'ancienne majeure"
    ],
    "correctIndex": 0,
    "explanation": "Les épingle du verrou contraignent la résolution dans les plages déclarées ; changer la plage re-résout légitimement l'épingle.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Quel est un bénéfice pratique de commiter un répertoire de sortie `deno vendor` dans git ?",
    "options": [
      "Le code vendored est minifié et s'exécute plus vite dans les navigateurs",
      "Des constructions/exécutions en environnements restreints ou hors ligne peuvent utiliser les sources de dépendances commitées sans récupération ni cache peuplé",
      "Il remplace deno.lock, qui peut alors être supprimé sans risque",
      "Les consommateurs d'un package JSR téléchargent les dépendances depuis votre dossier vendor"
    ],
    "correctIndex": 1,
    "explanation": "Le vendoring fait des sources de dépendances une partie du dépôt, en échangeant la taille du dépôt contre des exécutions hors ligne reproductibles.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Qu'est-ce qui survit à la suppression du dossier d'un projet : ses dépendances en cache dans le cache partagé DENO_DIR ?",
    "options": [
      "Non, les caches sont stockés dans chaque dossier de projet et supprimés avec lui",
      "Seules les entrées du fichier de verrouillage survivent, jamais le contenu des modules",
      "Oui, le cache par utilisateur persiste indépendamment d'un dossier de projet quelconque jusqu'à éviction ou vidage",
      "Le cache ne survit que tant que deno.lock existe dans le répertoire courant"
    ],
    "correctIndex": 2,
    "explanation": "Le cache par défaut est un stockage par utilisateur partagé entre projets, ce qui explique pourquoi supprimer un clone ne purge pas les téléchargements.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Que se passe-t-il lors d'un `deno cache --reload` (ou --reload pour un spécificateur) ?",
    "options": [
      "Le projet est réinitialisé depuis les modèles de deno init",
      "Toutes les tâches sont réexécutées une fois",
      "node_modules est supprimé et recréé vide",
      "Les modules distants nommés/tous sont récupérés à nouveau, en contournant/rafraîchissant les copies en cache (et en mettant à jour l'intégrité du verrou au besoin)"
    ],
    "correctIndex": 3,
    "explanation": "Le rechargement contourne les copies en cache pour les spécificateurs nommés et récupère à nouveau leur contenu courant.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Que devient typiquement les entrées de fichier de verrouillage pour une dépendance retirée des imports de deno.json ?",
    "options": [
      "Elles deviennent orphelines et sont élaguées lorsque le fichier de verrouillage est prochainement mis à jour par une résolution",
      "Elles restent indéfiniment et continuent d'être téléchargées à chaque lancement",
      "Tout le fichier de verrouillage est supprimé en conséquence",
      "Retirer des imports réécrit automatiquement le champ de version du verrou"
    ],
    "correctIndex": 0,
    "explanation": "La maintenance du verrou élague les entrées qu'aucun spécificateur n'atteint, en gardant deno.lock synchrone avec le graphe déclaré.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Que fait `deno remove <package>` à la configuration d'un projet Deno ?",
    "options": [
      "Il supprime globalement le package en cache de DENO_DIR",
      "Il retire l'entrée du package de l'import map/des dépendances (et rafraîchit la résolution), en laissant les imports de code échouer jusqu'à correction",
      "Il désinstalle un binaire deno install global",
      "Il réécrit les empreintes deno.lock pour les packages restants"
    ],
    "correctIndex": 1,
    "explanation": "remove supprime l'entrée de configuration du package, donc les imports de celui-ci échouent ensuite jusqu'à mise à jour du code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Que stockent les entrées d'intégrité de deno.lock pour les archives JSR et npm ?",
    "options": [
      "Uniquement l'empreinte du README du package pour des contrôles de documentation",
      "Des mots de passe ou jetons pour l'authentification au registre",
      "Des sommes de contrôle du contenu récupéré du package utilisées pour vérifier que les téléchargements correspondent à ce qui a été verrouillé",
      "Les horodatages de compilation de chaque fichier de dépendance"
    ],
    "correctIndex": 2,
    "explanation": "Les sommes de contrôle de contenu permettent à Deno de détecter des charges utiles de registre modifiées ou falsifiées par rapport à l'enregistrement verrouillé.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "En quoi des styles de plage semver tels que @^1, @~1.2 et @1 diffèrent-ils dans ce qu'ils autorisent ?",
    "options": [
      "Tous trois signifient exactement la même version exacte sans mise à jour autorisée",
      "@~ autorise de nouvelles majeures tandis que @^ interdit les mises à jour mineures",
      "Les plages n'affectent que les packages npm, jamais les spécificateurs jsr:",
      "@^1 autorise des mises à jour mineures/patch compatibles dans la majeure 1, @~1.2 épingle près de la ligne 1.2, et @1 suit la dernière 1.x comme un épinglage à majeure seulement"
    ],
    "correctIndex": 3,
    "explanation": "Les plages caret, tilde et à majeure seulement expriment différentes politiques de mise à jour que Deno respecte lors de la résolution des spécificateurs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Un espace de travail Deno exige-t-il un package.json à sa racine ?",
    "options": [
      "Oui, les membres sont découverts uniquement via les espaces de travail de package.json",
      "Uniquement si un membre utilise lui-même des dépendances npm",
      "Le package.json racine remplace le champ workspace de deno.json",
      "Non : un espace de travail peut être uniquement Deno, coordonné par la déclaration workspace du deno.json racine"
    ],
    "correctIndex": 3,
    "explanation": "Les espaces de travail Deno sont déclarés dans deno.json, donc des ensembles de membres mixtes ou purement Deno partagent le même mécanisme.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Comment Deno décide-t-il quels dossiers un glob workspace.members inclut réellement ?",
    "options": [
      "Des dossiers correspondant aux motifs qui sont des membres d'espace de travail (portant la configuration de membre), plutôt que des chemins correspondants arbitraires",
      "Chaque chemin de fichier que le glob touche, y compris des fichiers sources libres",
      "Uniquement des dossiers contenant déjà node_modules",
      "Par ordre alphabétique le premier dossier par motif glob"
    ],
    "correctIndex": 0,
    "explanation": "La correspondance des membres opère sur des dossiers de packages avec leur propre configuration, ce qui fait d'un dossier un membre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Que devient le deno.lock privé préexistant d'un membre lorsqu'il rejoint un espace de travail avec un fichier de verrouillage racine ?",
    "options": [
      "Les deux fichiers de verrouillage sont consultés et doivent concorder entrée par entrée",
      "La résolution d'espace de travail utilise le seul fichier de verrouillage racine ; l'ancien verrou privé du membre n'est plus celui en vigueur",
      "Le membre garde son verrou et le verrou racine est ignoré pour lui",
      "Deno fusionne les deux fichiers de verrouillage dans le dossier du membre"
    ],
    "correctIndex": 1,
    "explanation": "Un seul verrou racine partagé est l'invariant de l'espace de travail, qui remplace les verrous par membre d'avant le déménagement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Un membre d'espace de travail peut-il importer un voisin par chemin relatif au lieu de son nom de package ?",
    "options": [
      "Non, les imports relatifs entre membres sont interdits dans les espaces de travail",
      "Des imports relatifs entre membres publient automatiquement le code voisin dans le package",
      "Localement oui par chemin, mais publier ce membre exige que la référence du voisin soit un spécificateur de package approprié",
      "Les imports par chemin ignorent le champ exports du voisin à l'exécution comme à la publication"
    ],
    "correctIndex": 2,
    "explanation": "Les imports relatifs entre membres fonctionnent dans le dépôt, tandis que les packages publiés doivent référencer les voisins via la résolution de registre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Quelle configuration un membre hérite-t-il de la racine de l'espace de travail lorsqu'il ne définit pas la sienne ?",
    "options": [
      "Rien n'est hérité ; les membres doivent dupliquer chaque réglage",
      "Uniquement les tâches de la racine, jamais les imports ni les options d'outils",
      "L'héritage coule plutôt vers le haut des membres vers la racine",
      "Des réglages racine partagés tels que imports, options lint/fmt/compilateur s'appliquent sauf si le membre les écrase"
    ],
    "correctIndex": 3,
    "explanation": "L'héritage de la racine vers le membre fournit des valeurs par défaut que la configuration du membre peut écraser pour son propre sous-arbre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Quand un espace de travail Deno est-il rentable par rapport à un package unique ?",
    "options": [
      "Lorsque plusieurs packages partagent des outils, un fichier de verrouillage et une publication/des versions coordonnés entre packages voisins",
      "Chaque fois qu'un projet a plus d'un fichier source",
      "Uniquement pour des projets déployés sur Deno Deploy",
      "Uniquement lorsque aucun package de l'ensemble n'est jamais publié"
    ],
    "correctIndex": 0,
    "explanation": "La résolution et la configuration partagées sont le bénéfice ; un package seul ne gagne aucune de cette valeur de coordination.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Le deno.json racine d'un espace de travail doit-il lui-même être un package publiable avec un nom et des exports ?",
    "options": [
      "Oui, chaque racine doit publier comme un package sinon l'espace de travail est invalide",
      "Non : une racine peut exister purement pour déclarer des membres et une configuration partagée, sans être elle-même un package publiable",
      "Seules les racines avec un seul membre exigent name/version",
      "Les racines exigent des exports mais jamais de nom"
    ],
    "correctIndex": 1,
    "explanation": "Des racines virtuelles coordonnent des membres sans agir comme des packages, contrairement aux configurations de membres qui décrivent des unités publiables.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Comment Deno trouve-t-il la racine de l'espace de travail lorsqu'une commande s'exécute dans un fichier de membre profondément imbriqué ?",
    "options": [
      "Il ne vérifie que le répertoire de travail courant et échoue dans les sous-dossiers",
      "Il cherche dans DENO_DIR l'espace de travail le plus récent",
      "Il remonte depuis l'emplacement du fichier/de la commande jusqu'à la configuration déclarant les membres de l'espace de travail",
      "La découverte d'espace de travail exige que deno init ait enregistré des chemins absolus"
    ],
    "correctIndex": 2,
    "explanation": "La découverte de configuration vers le haut est ce qui permet aux commandes exécutées depuis des dossiers de membres de résoudre encore l'espace de travail partagé.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Quel est le rôle d'un champ workspace listant des chemins de membres explicites au lieu d'un glob ?",
    "options": [
      "Les listes explicites ne sont que de la documentation ; les globs font la vraie correspondance",
      "Il désactive le partage du fichier de verrouillage pour les membres listés",
      "Les chemins dans la liste sont des cibles de publication, et non des membres",
      "Il énumère exactement les membres voulus au lieu de faire correspondre des dossiers par motif, ce qui évite une inclusion accidentelle"
    ],
    "correctIndex": 3,
    "explanation": "Des chemins de membres explicites énumèrent exactement les packages voulus plutôt que de faire correspondre des dossiers par motif.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Que contrôle le propre champ exports d'un membre d'espace de travail lorsque d'autres membres l'importent par nom de package ?",
    "options": [
      "Quels points d'entrée/sous-chemins sont exposés aux importateurs (y compris les voisins), au lieu d'un accès arbitraire aux fichiers",
      "Si le membre apparaît dans les listes de tâches deno",
      "Uniquement la publication npm, les imports locaux le contournant",
      "Le numéro de version du membre"
    ],
    "correctIndex": 0,
    "explanation": "Les exports d'un membre déclarent quels points d'entrée et sous-chemins les importateurs (voisins inclus) peuvent charger.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 701,
    "type": "practical",
    "question": "```ts\nawait Deno.readTextFile('./config.json');\nconsole.log('read');\n```\nExécuté comme `deno run --allow-write=./config.json main.ts`, que se passe-t-il ?",
    "options": [
      "Il imprime 'read' car l'accès en écriture implique l'accès en lecture au même chemin",
      "Il imprime 'read' car le fichier a déjà été utilisé comme point d'entrée",
      "Il lève PermissionDenied : une autorisation d'écriture n'inclut pas la lecture, et la lecture est une permission distincte",
      "Il invite à transformer l'autorisation d'écriture en autorisation de lecture"
    ],
    "correctIndex": 2,
    "explanation": "L'autorisation ne nommait qu'un chemin en écriture ; la lecture est une permission distincte, donc la lecture est refusée avant tout accès au fichier.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 702,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.args);\n```\nExécuté comme `deno run main.ts --allow-read`, que s'imprime-t-il ?",
    "options": [
      "`[]` car Deno le consomme comme un indicateur où qu'il apparaisse",
      "Une erreur disant que les indicateurs doivent précéder le nom du script",
      "`[ 'main.ts' ]`",
      "`[ '--allow-read' ]` — après le nom du script, c'est un argument ordinaire du programme, et non un indicateur"
    ],
    "correctIndex": 3,
    "explanation": "La position décide du sens : après main.ts, le jeton est simplement Deno.args[0], jamais un indicateur de permission rétroactif.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 703,
    "type": "practical",
    "question": "```ts\nconst cmd = new Deno.Command('curl', { args: ['-s', 'https://example.com'] });\nawait cmd.output();\n```\nExécuté avec seulement `--allow-run=echo`, quel est le résultat ?",
    "options": [
      "PermissionDenied lors du lancement de curl, car l'autorisation nomme echo et non curl",
      "Il exécute curl car tout sous-processus est autorisé dès que --allow-run est présent sous une forme quelconque",
      "Il exécute curl mais bloque ensuite son accès réseau",
      "Il bascule plutôt sur l'exécution de echo"
    ],
    "correctIndex": 0,
    "explanation": "La permission de lancement est comparée au nom réel de l'exécutable, et curl n'est pas la commande echo accordée.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 704,
    "type": "practical",
    "question": "```ts\ntry {\n  const lib = Deno.dlopen('./native.so', {});\n  console.log('loaded');\n} catch (e) { console.log(e.name); }\n```\nExécuté sans --allow-ffi (native.so présent), que s'imprime-t-il ?",
    "options": [
      "'loaded' car dlopen n'a besoin que de --allow-read",
      "PermissionDenied — le chargement dynamique de code natif est protégé par --allow-ffi",
      "Une TypeError uniquement sur la table de symboles vide",
      "'loaded' après que Deno invite sur le terminal"
    ],
    "correctIndex": 1,
    "explanation": "dlopen charge du code natif, ce qui est exactement ce que --allow-ffi contrôle ; un indicateur manquant le fait échouer par son nom.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 705,
    "type": "practical",
    "question": "```ts\nconst state = await Deno.permissions.query({ name: 'env' });\nconsole.log(state.state);\n```\nExécuté en mode interactif sans indicateur env ni demande préalable, quel état est rapporté ?",
    "options": [
      "'granted', car les lectures env sont toujours autorisées",
      "'denied', car les permissions sans indicateur sont définitivement refusées",
      "'prompt', signifiant qu'elle n'est ni accordée ni refusée et serait demandée à l'exécution",
      "'granted' sauf si --deny-env a été passé"
    ],
    "correctIndex": 2,
    "explanation": "Sans accord ni refus enregistré, query rapporte l'état indécis 'prompt' plutôt que d'inventer une décision.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 706,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.hostname());\n```\nExécuté avec `--allow-sys=hostname`, que se passe-t-il ?",
    "options": [
      "PermissionDenied, car --allow-sys doit être nu pour fonctionner tout court",
      "Il imprime l'uid au lieu du hostname",
      "Il imprime une chaîne vide car la limitation masque la valeur",
      "Il imprime le hostname de la machine, car l'accès sys est limité à exactement cette requête"
    ],
    "correctIndex": 3,
    "explanation": "La permission sys peut être restreinte aux requêtes hostname, et cet appel a besoin de précisément ce type limité.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 707,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('http://api.example.com/data');\nconsole.log(res.status);\n```\nExécuté avec `--allow-net=api.example.com:443`, que se passe-t-il ?",
    "options": [
      "PermissionDenied : l'autorisation couvre le port 443 (le défaut https) mais cette requête cible le port 80",
      "Statut 200, car une autorisation d'hôte couvre tous les ports",
      "Statut 200, car les ports ne comptent que pour les serveurs en écoute",
      "Une redirection vers le port 443 est effectuée automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "La limitation hôte-plus-port épingle l'autorisation au trafic du port 443, donc le port HTTP par défaut 80 est hors de son périmètre.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 708,
    "type": "practical",
    "question": "```ts\nawait Deno.permissions.request({ name: 'read', path: './a.txt' });\nawait Deno.permissions.revoke({ name: 'read', path: './a.txt' });\nconsole.log((await Deno.permissions.query({ name: 'read', path: './a.txt' })).state);\n```\nDans un terminal où l'utilisateur confirme la demande, que s'imprime-t-il en dernier ?",
    "options": [
      "'granted' — revoke n'affecte que le prochain processus",
      "'denied' — revoke() retire à l'exécution une permission précédemment accordée",
      "'prompt' — revoke oublie l'accord pour qu'on puisse redemander",
      "Il lève une erreur car les permissions accordées ne peuvent pas être révoquées"
    ],
    "correctIndex": 1,
    "explanation": "revoke() retire une permission accordée pour le reste du processus, après quoi les requêtes rapportent denied.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 709,
    "type": "practical",
    "question": "```ts\nconst r = await fetch('https://sub.example.com/x');\nconsole.log(r.status);\n```\nExécuté avec `--allow-net=*.example.com` sur un réseau sain, que se passe-t-il pour le sous-domaine ?",
    "options": [
      "PermissionDenied, car les jokers ne sont pas pris en charge dans la limitation d'hôte",
      "PermissionDenied, car les sous-domaines exigent une autorisation exacte distincte pour le domaine racine uniquement",
      "La requête est autorisée (sous réserve de la réponse du serveur), car le motif d'hôte joker correspond à sub.example.com",
      "Elle est d'abord redirigée vers example.com"
    ],
    "correctIndex": 2,
    "explanation": "Les motifs d'hôte joker correspondent aux sous-domaines, donc sub.example.com tombe dans *.example.com lorsque le réseau l'autorise.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 710,
    "type": "practical",
    "question": "```ts\nawait Deno.writeTextFile('./only-write.txt', 'data');\ntry { console.log(await Deno.readTextFile('./only-write.txt')); } catch (e) { console.log(e.name); }\n```\nExécuté avec seulement `--allow-write=./only-write.txt`, que s'imprime-t-il ?",
    "options": [
      "'data' — une écriture réussie implique des lectures de ce chemin",
      "PermissionDenied dès l'écriture elle-même, avant qu'aucun contenu n'atterrisse",
      "Une chaîne vide, car la lecture est filtrée en silence",
      "PermissionDenied — l'écriture a réussi, mais relire le fichier exige --allow-read"
    ],
    "correctIndex": 3,
    "explanation": "Une écriture terminée ne s'élargit pas en accès en lecture au même chemin ; chaque capacité est vérifiée pour elle-même.",
    "docUrl": "https://docs.deno.com/runtime/reference/permissions/",
    "topics": [
      "permissions"
    ]
  },
  {
    "id": 711,
    "type": "practical",
    "question": "```ts\nimport { greet } from './greet';\n```\nSeul greet.ts existe sur le disque et il n'y a aucun remappage d'import map. Que se passe-t-il ?",
    "options": [
      "Il charge greet.ts en essayant automatiquement les extensions connues",
      "Il charge greet.js s'il est présent, sinon greet.ts",
      "Il cherche dans node_modules un package 'greet'",
      "La résolution de module échoue car './greet' ne nomme pas le fichier greet.ts dans la résolution fondée sur les URL de Deno"
    ],
    "correctIndex": 3,
    "explanation": "'./greet' nomme une URL inexistante car greet.ts est le vrai fichier et aucun mappage ne relie les deux.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 712,
    "type": "practical",
    "question": "```ts\nconst mod = await import('./lazy.ts');\nconsole.log('loaded', typeof mod);\n```\nmain.ts n'importe rien d'autre. Quand lazy.ts est-il récupéré et évalué ?",
    "options": [
      "À l'expression await, après l'exécution du code précédent — l'import dynamique diffère le chargement jusqu'à son exécution",
      "Pendant la construction initiale du graphe de modules, avant l'exécution de tout code de niveau supérieur",
      "Uniquement lorsque `mod` est utilisé pour la première fois dans un accès de propriété",
      "Jamais, sauf si lazy.ts est aussi le point d'entrée"
    ],
    "correctIndex": 0,
    "explanation": "L'import dynamique charge lorsque cette expression s'exécute, ce qui rend le chargement paresseux paresseux.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 713,
    "type": "practical",
    "question": "```ts\nimport * as m from './m.ts';\nconsole.log('y' in m);\n```\noù m.ts est `export const x = 1; const y = 2;`. Que s'imprime-t-il ?",
    "options": [
      "true — toutes les déclarations de niveau supérieur apparaissent sur l'espace de noms",
      "false — y n'a jamais été exporté, donc ce n'est pas une propriété de l'espace de noms du module",
      "true, mais sa valeur est undefined",
      "Il lève une SyntaxError au moment de l'import"
    ],
    "correctIndex": 1,
    "explanation": "Les espaces de noms de modules n'exposent que les liaisons exportées, donc des déclarations privées telles que y sont absentes de m.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 714,
    "type": "practical",
    "question": "```ts\nimport data from './cfg.json' with { type: 'json' };\nconsole.log(data.port);\n```\noù cfg.json est `{\"port\": 9000}` et le lancement a --allow-read. Que s'imprime-t-il ?",
    "options": [
      "'9000' comme chaîne incluant les guillemets",
      "undefined, car les imports JSON ne sont pas lisibles à l'exécution",
      "9000",
      "Une erreur exigeant un indicateur --allow-json"
    ],
    "correctIndex": 2,
    "explanation": "L'attribut de type JSON permet le chargement de module JSON, et data.port lit le nombre analysé 9000.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 715,
    "type": "practical",
    "question": "```ts\nconsole.log(import.meta.resolve('./sibling.ts'));\n```\ndans /app/src/main.ts. Quel type de valeur s'imprime-t-il ?",
    "options": [
      "Le contenu texte de sibling.ts",
      "undefined jusqu'à l'import du module",
      "Un './sibling.ts' relatif inchangé",
      "Un spécificateur résolu absolu (une URL file: pour /app/src/sibling.ts) — une chaîne, et non le contenu du module"
    ],
    "correctIndex": 3,
    "explanation": "import.meta.resolve renvoie la chaîne du spécificateur résolu absolu sans récupérer ni évaluer le module.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 716,
    "type": "practical",
    "question": "```ts\nimport './side-effect.ts';\nimport { value } from './side-effect.ts';\nconsole.log(value);\n```\nside-effect.ts journalise 'evaluated' au niveau supérieur et exporte value = 7. Combien de fois 'evaluated' s'imprime-t-il ?",
    "options": [
      "Une fois — les deux instructions se résolvent vers la même instance de module",
      "Deux fois, une fois par instruction d'import",
      "Zéro, car l'import nu d'effet de bord est hissé et écarté",
      "Une fois par fichier importateur du graphe"
    ],
    "correctIndex": 0,
    "explanation": "Les deux instructions se résolvent vers une seule URL et donc une seule instance, de sorte que son journal de niveau supérieur s'exécute exactement une fois.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 717,
    "type": "practical",
    "question": "```ts\nconst name = './' + 'dyn' + '.ts';\nconst m = await import(name);\nconsole.log(typeof m);\n```\navec dyn.ts présent. Que se passe-t-il ?",
    "options": [
      "Il lève une erreur car les imports dynamiques exigent un littéral de chaîne",
      "Il résout le spécificateur calculé à l'exécution et charge dyn.ts comme tout import dynamique",
      "Il ne charge './dyn.ts' que s'il a été importé statiquement ailleurs",
      "Il traite l'expression comme un spécificateur nu"
    ],
    "correctIndex": 1,
    "explanation": "Le spécificateur est calculé à l'exécution puis résolu comme tout autre, ce qui charge dyn.ts à cet await.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 718,
    "type": "practical",
    "question": "```ts\nimport { inc, get } from './counter.ts';\ninc();\nimport { get as get2 } from './counter.ts';\nconsole.log(get() === get2());\n```\nQue s'imprime-t-il ?",
    "options": [
      "false — chaque instruction d'import reçoit sa propre copie de l'état",
      "Il lève une erreur d'export en double",
      "true — les deux imports partagent le même état du module compteur",
      "false — le second import est entièrement ignoré"
    ],
    "correctIndex": 2,
    "explanation": "Des imports répétés d'une seule URL partagent une seule instance de module, donc get() et get2() lisent la même fermeture compteur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 719,
    "type": "practical",
    "question": "```ts\nconst url = new URL('../shared/util.ts', import.meta.url);\nconsole.log(url.protocol);\n```\nQue s'imprime-t-il ?",
    "options": [
      "'./' — le préfixe relatif est préservé",
      "'deno:' — les modules locaux reçoivent un schéma deno:",
      "Une chaîne vide car URL exige une base http",
      "'file:' — la résolution relative contre import.meta.url donne une URL de fichier absolue"
    ],
    "correctIndex": 3,
    "explanation": "La résolution d'URL contre import.meta.url produit un protocole file:, car les URL de modules locaux sont des URL de fichier.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 720,
    "type": "practical",
    "question": "```ts\n// a.ts\nimport './b.ts';\nconsole.log('a');\n// b.ts\nimport './a.ts';\nconsole.log('b');\n```\nLe point d'entrée importe d'abord a.ts. Quel est l'ordre de console ?",
    "options": [
      "'b' puis 'a' — b s'évalue après le saut de sa dépendance (déjà en chargement) envers a, puis a se termine",
      "'a' puis 'b'",
      "Il lève une erreur de dépendance circulaire avant que quoi que ce soit ne s'imprime",
      "'a', 'b', 'a', 'b' en répétition"
    ],
    "correctIndex": 0,
    "explanation": "L'évaluation en profondeur d'abord exécute les dépendances liées d'abord ; b se termine pendant que a est encore en chargement, puis a journalise.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "modules-and-imports"
    ]
  },
  {
    "id": 721,
    "type": "practical",
    "question": "```json\n{ \"imports\": { \"@std/assert\": \"jsr:@std/assert@1\", \"react\": \"npm:react@18\" } }\n```\nQu'établit ce fragment deno.json ?",
    "options": [
      "Un mappage de spécificateur vers cible que Deno utilise pour ces noms nus, sans rien installer pour l'instant",
      "Une arborescence node_modules installée pour assert et react",
      "Deux tâches nommées '@std/assert' et 'react'",
      "Des épingles de version écrites immédiatement dans deno.lock"
    ],
    "correctIndex": 0,
    "explanation": "Le fragment déclare seulement la façon dont les noms nus se mappent ; les packages sont récupérés lorsque le code les importe réellement.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 722,
    "type": "practical",
    "question": "```json\n{ \"compilerOptions\": { \"strict\": true, \"strictt\": true } }\n```\nQue se passe-t-il lors d'un `deno check` ?",
    "options": [
      "Il est ignoré silencieusement et la vérification stricte se poursuit",
      "Deno avertit/échoue au sujet de la clé inconnue 'strictt' au lieu d'activer silencieusement une option mal orthographiée",
      "La vérification de types est désactivée car une clé est inconnue",
      "deno.json est auto-corrigé sur le disque"
    ],
    "correctIndex": 1,
    "explanation": "Les clés compilerOption inconnues sont signalées précisément pour qu'une faute de frappe ne puisse pas désactiver silencieusement la stricte intention.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 723,
    "type": "practical",
    "question": "```json\n{ \"unstable\": [\"kv\"] }\n```\net le code appelle `await Deno.openKv()` sous un simple `deno run main.ts`. Que se passe-t-il ?",
    "options": [
      "Il lève une erreur, car les fonctionnalités instables exigent toujours un indicateur CLI",
      "Il lève une erreur de types car kv a besoin de @types/kv",
      "Cela fonctionne : la configuration active la fonctionnalité instable kv pour ce lancement",
      "Cela s'exécute mais Deno.openKv renvoie undefined"
    ],
    "correctIndex": 2,
    "explanation": "Lister kv sous unstable dans la configuration a le même effet que son indicateur CLI : la fonctionnalité est activée pour le lancement.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 724,
    "type": "practical",
    "question": "```json\n{ \"lock\": false }\n```\nà une racine d'espace de travail, puis un membre exécute `deno cache`. Que devient deno.lock ?",
    "options": [
      "Un fichier de verrouillage est quand même créé dans le dossier du membre",
      "deno cache refuse de s'exécuter sans fichier de verrouillage",
      "Le deno.json racine gagne des versions épinglées complètes",
      "Aucun fichier de verrouillage n'est écrit/mis à jour à la racine ; le verrouillage est désactivé pour l'espace de travail"
    ],
    "correctIndex": 3,
    "explanation": "lock:false à la racine désactive le verrouillage pour l'espace de travail, donc les opérations de cache n'écrivent aucun fichier de verrouillage racine.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 725,
    "type": "practical",
    "question": "```json\n{ \"fmt\": { \"lineWidth\": 100, \"exclude\": [\"gen/**\"] }, \"lint\": { \"exclude\": [\"gen/**\"] } }\n```\n`deno fmt` et `deno lint` s'exécutent sur gen/out.ts contenant une erreur de style. Que se passe-t-il ?",
    "options": [
      "Les deux outils sautent le fichier généré car il est exclu dans la configuration propre à chaque outil",
      "fmt le saute mais lint rapporte toujours, car les exclusions ne s'appliquent qu'à fmt",
      "Les deux réécrivent/rapportent le fichier, car les exclusions exigent un indicateur CLI",
      "Les deux échouent avec une erreur de configuration car les globs se chevauchent"
    ],
    "correctIndex": 0,
    "explanation": "Chaque outil consulte sa propre liste d'exclusion, et gen/** est exclu des deux, donc aucun outil ne touche au fichier.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 726,
    "type": "practical",
    "question": "```json\n{ \"nodeModulesDir\": \"auto\" }\n```\nQue change-t-il dès qu'un fichier importe un package npm: et que Deno s'exécute ?",
    "options": [
      "Deno bascule tout son cache dans node_modules et supprime ~/.cache/deno",
      "Deno matérialise un répertoire node_modules pour les dépendances qui ont besoin de vrais fichiers sur le disque (création automatique)",
      "package.json est généré avec toutes les dépendances listées",
      "Les imports npm: cessent de fonctionner"
    ],
    "correctIndex": 1,
    "explanation": "La matérialisation automatique crée des entrées node_modules pour les packages qui ont besoin de vrais fichiers sur le disque, à la demande.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 727,
    "type": "practical",
    "question": "```bash\ndeno fmt ./src\n```\noù ./src/a.ts vit sous un dossier dont le deno.json fixe fmt lineWidth 100, tandis que le deno.json du dossier du shell fixe 80. Quelle largeur s'applique à a.ts ?",
    "options": [
      "80 — la configuration du répertoire courant du shell l'emporte toujours",
      "Ni l'une ni l'autre ; le formatage refuse les fichiers hors de la configuration du répertoire courant",
      "100 — la configuration la plus proche du fichier le régit",
      "Les deux largeurs sont appliquées en deux passes"
    ],
    "correctIndex": 2,
    "explanation": "La configuration la plus proche du fichier l'emporte car Deno résout la configuration par emplacement du fichier, et non par répertoire du shell.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 728,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"build\": \"deno check .\" } }\n```\n`deno task build` est exécuté depuis un sous-dossier qui a son propre deno.json sans tâches. Que se passe-t-il ?",
    "options": [
      "Il exécute la tâche build (absente) du sous-dossier et échoue en tâche inconnue",
      "Il exécute 'deno check .' depuis une valeur par défaut intégrée",
      "Il invite à créer des tâches dans la configuration du sous-dossier",
      "Deno découvre la configuration/les tâches du projet parent (ou rapporte qu'il n'en a trouvé aucune dans ce membre), selon la disposition de l'espace de travail — il n'invente pas de tâches depuis la configuration vide du sous-dossier"
    ],
    "correctIndex": 3,
    "explanation": "La découverte remonte depuis le sous-dossier, donc la configuration du projet parent est trouvée plutôt qu'une configuration locale vide.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 729,
    "type": "practical",
    "question": "```json\n{ \"imports\": { \"#/\": \"./src/\" } }\n```\net le code fait `import { x } from '#/util.ts'`. Que se charge-t-il ?",
    "options": [
      "./src/util.ts via le mappage de préfixe dans l'import map",
      "Un package nommé '#/' depuis le registre",
      "Une erreur, car les clés d'imports ne peuvent pas se terminer par '/'",
      "Il charge ./util.ts relativement à l'importateur"
    ],
    "correctIndex": 0,
    "explanation": "Une clé terminée par une barre oblique est un mappage de préfixe, donc '#/' est remplacé par './src/' ce qui donne ./src/util.ts.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 730,
    "type": "practical",
    "question": "```bash\nrm deno.lock\ndeno run main.ts\n```\noù main.ts importe jsr:@std/assert@1. Que se passe-t-il ?",
    "options": [
      "L'exécution échoue car un fichier de verrouillage est obligatoire",
      "Deno re-résout dans @1, télécharge au besoin, et écrit un deno.lock frais épinglant les versions exactes",
      "Deno exécute la dernière version non épinglée et n'écrit rien",
      "npm install est invoqué pour recréer le verrou"
    ],
    "correctIndex": 1,
    "explanation": "Supprimer le fichier de verrouillage déclenche une résolution fraîche dans la plage @1 et un deno.lock nouvellement écrit qui l'épingle.",
    "docUrl": "https://docs.deno.com/runtime/reference/deno_json/",
    "topics": [
      "deno-json"
    ]
  },
  {
    "id": 731,
    "type": "practical",
    "question": "```ts\nimport { readFileSync } from 'node:fs';\nconsole.log(readFileSync('./a.txt', 'utf8'));\n```\nExécuté avec `deno run --allow-read main.ts`. Que se passe-t-il ?",
    "options": [
      "PermissionDenied car les spécificateurs node: contournent entièrement les permissions dans l'autre sens",
      "Il imprime le texte du fichier — node:fs est la couche de compatibilité intégrée de Deno, protégée par la même permission de lecture",
      "TypeError : les modules node: ne sont que des types dans Deno",
      "Il essaie de télécharger un package nommé 'fs' depuis npm"
    ],
    "correctIndex": 1,
    "explanation": "node:fs fonctionne car c'est la couche Node de Deno, et --allow-read est exactement la permission que cette couche impose toujours.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 732,
    "type": "practical",
    "question": "```ts\nconst path = (await import('node:path')).default;\nconsole.log(path.join('a', '..', 'b'));\n```\nSous POSIX, que s'imprime-t-il ?",
    "options": [
      "'a/../b' non normalisé",
      "'a/b' car '..' est traité comme un dossier littéral",
      "'b' — les segments se normalisent en éliminant a/.. (sémantique node:path)",
      "Il lève une erreur car node:path join rejette '..'"
    ],
    "correctIndex": 2,
    "explanation": "path.join normalise les segments, donc 'a', '..', 'b' se réduit à 'b' selon la sémantique de chemins Node standard.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 733,
    "type": "practical",
    "question": "```ts\nimport express from 'npm:express@4';\nconsole.log(typeof express);\n```\nQue s'imprime-t-il ?",
    "options": [
      "'object' avec une clé default à dérouler",
      "'undefined' tant que package.json ne liste pas express",
      "Il lève une erreur demandant d'abord npm install",
      "'function' — l'export CommonJS d'Express est exposé comme l'export par défaut"
    ],
    "correctIndex": 3,
    "explanation": "Express est un export CommonJS de fonction, exposé à ESM comme la liaison par défaut.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 734,
    "type": "practical",
    "question": "```json\n{ \"dependencies\": { \"chalk\": \"^5\" } }\n```\ndans package.json, et le code fait `import chalk from 'chalk'` sous Deno (aucun npm install exécuté). Que se passe-t-il ?",
    "options": [
      "Deno résout le 'chalk' nu via sa gestion de package.json — en l'installant/le mettant en cache lui-même (sous réserve des réglages node_modules), aucun npm install séparé n'est nécessaire",
      "Il échoue tant que vous n'exécutez pas npm install à la main",
      "Il charge un chalk installé globalement depuis le système",
      "Il ignore package.json et échoue toujours sur le spécificateur nu"
    ],
    "correctIndex": 0,
    "explanation": "Deno lit package.json lui-même et résout la dépendance déclarée sans étape npm install séparée.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 735,
    "type": "practical",
    "question": "```ts\nimport _ from 'npm:lodash';\nconsole.log(_.camelCase('hello world'));\n```\navec lodash ne livrant aucun type et aucune annotation @ts-types. Que fait `deno check` ?",
    "options": [
      "Il échoue à la vérification avec 'module has no types' comme une erreur dure toujours",
      "Il traite typiquement l'import comme any/non typé (avec les réserves de stricte associées) plutôt que d'inventer des types précis",
      "Il télécharge automatiquement les types de lodash depuis un registre",
      "Il refuse de vérifier tout fichier important des spécificateurs npm:"
    ],
    "correctIndex": 1,
    "explanation": "Le code npm non typé est vérifié comme implicitement any ou presque plutôt que d'échouer, car Deno ne peut pas inventer de types précis pour lui.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 736,
    "type": "practical",
    "question": "```ts\nimport { join } from 'node:path';\nconsole.log(join('/root', 'child'));\n```\nQue s'imprime-t-il sous POSIX ?",
    "options": [
      "'root/child' avec la barre oblique initiale abandonnée",
      "'child' car les racines absolues sont écartées",
      "'/root/child'",
      "Il lève une erreur sur les segments absolus"
    ],
    "correctIndex": 2,
    "explanation": "join garde un segment racine initial, ce qui produit le chemin POSIX absolu /root/child.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 737,
    "type": "practical",
    "question": "```ts\nconst fs = await import('node:fs/promises');\nconst t = await fs.readFile('./x.txt', 'utf8');\nconsole.log(t);\n```\nExécuté sous `--allow-net` uniquement. Que se passe-t-il ?",
    "options": [
      "Il lit correctement — node:fs/promises contourne les permissions Deno",
      "Il lit correctement car les API de promesses sont exemptées",
      "TypeError : fs/promises n'a pas de readFile dans Deno",
      "PermissionDenied — l'autorisation réseau ne couvre pas les lectures de fichiers, quel que soit le schéma du module"
    ],
    "correctIndex": 3,
    "explanation": "L'API fs de promesses est toujours une lecture de fichier en dessous, donc une autorisation net-seulement la refuse.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 738,
    "type": "practical",
    "question": "```ts\nimport pkg from 'npm:some-cjs-package';\nconsole.log(Object.keys(pkg).slice(0, 1));\n```\nPour un package CJS typique, que contient la liaison par défaut importée ?",
    "options": [
      "L'objet/fonction module.exports du package — ce que require() renverrait",
      "Un objet espace de noms dont les clés sont des noms de fichiers de l'archive",
      "undefined sauf si des indicateurs d'interopérabilité __esModule sont définis",
      "Uniquement la chaîne de version du package"
    ],
    "correctIndex": 0,
    "explanation": "Importer un package CJS lie son module.exports (objet ou fonction) comme l'export par défaut.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 739,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof process !== 'undefined' ? typeof process.exit : 'no-process');\n```\nQue s'imprime-t-il sous Deno ?",
    "options": [
      "'no-process' toujours ; process n'est jamais défini dans Deno",
      "'function' — Deno fournit un objet de compatibilité process de Node incluant exit",
      "'undefined' imprimé comme le mot littéral car process est null",
      "Il lève une ReferenceError au lieu d'imprimer"
    ],
    "correctIndex": 1,
    "explanation": "Deno fournit un objet de compatibilité process, incluant exit, pour le code de saveur Node.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 740,
    "type": "practical",
    "question": "```ts\nimport { createRequire } from 'node:module';\nconst req = createRequire(import.meta.url);\nconsole.log(typeof req);\n```\nQue s'imprime-t-il ?",
    "options": [
      "'object' — createRequire renvoie un espace de noms de module",
      "Il lève une erreur car require est interdit dans l'ESM de Deno",
      "'function' — createRequire donne un require fonctionnel ancré à ce module",
      "'undefined' sauf si le fichier est .cts"
    ],
    "correctIndex": 2,
    "explanation": "createRequire(import.meta.url) construit une fonction require ancrée à ce module, d'où typeof function.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/node/",
    "topics": [
      "npm-and-node-compat"
    ]
  },
  {
    "id": 741,
    "type": "practical",
    "question": "```ts\nDeno.serve({ port: 8000 }, () => Response.json({ ok: true }));\n```\nUn client fait un GET sur localhost:8000. Quel Content-Type voit-il ?",
    "options": [
      "text/plain, car toutes les Responses sont par défaut du texte",
      "application/octet-stream tant qu'un routeur ne définit pas du JSON",
      "application/json, défini par Response.json",
      "Aucun en-tête de type de contenu du tout"
    ],
    "correctIndex": 2,
    "explanation": "Response.json définit lui-même application/json, donc les clients n'ont besoin d'aucun routeur ni code d'en-tête supplémentaire pour le voir.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 742,
    "type": "practical",
    "question": "```ts\nDeno.serve((req) => new Response(req.method === 'POST' ? 'posted' : 'nope', { status: req.method === 'POST' ? 201 : 405 }));\n```\nUn GET arrive. Que renvoie-t-il ?",
    "options": [
      "Statut 200 avec le corps 'nope'",
      "Statut 201 car POST est le chemin de succès dans le code",
      "Un 404 automatique de Deno.serve car aucune route n'a correspondu",
      "Statut 405 avec le corps 'nope' — le gestionnaire bifurque sur req.method"
    ],
    "correctIndex": 3,
    "explanation": "Le ternaire choisit la branche 405 pour GET, et Deno.serve envoie exactement ce que le gestionnaire renvoie.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 743,
    "type": "practical",
    "question": "```ts\nDeno.serve(async (req) => {\n  const body = await req.json();\n  return new Response('got ' + body.n);\n});\n```\nUn POST avec du JSON `{\"n\": 7}` et --allow-net arrive. Que reçoit le client ?",
    "options": [
      "'got 7' — req.json() analyse le corps de la requête",
      "'got undefined' car les corps doivent être lus avec Deno.readTextFile",
      "Un 415 car Deno.serve ne peut pas lire les corps JSON",
      "Il bloque car le gestionnaire doit renvoyer un flux"
    ],
    "correctIndex": 0,
    "explanation": "req.json() consomme et analyse le corps, ce qui donne au gestionnaire n=7 à renvoyer en écho.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 744,
    "type": "practical",
    "question": "```ts\nconst server = Deno.serve({ port: 0 }, () => new Response('ok'));\nconsole.log(server.addr.port > 0);\n```\nQue s'imprime-t-il ?",
    "options": [
      "false — le port 0 reste 0 dans server.addr",
      "true — le port 0 demande au système un port libre, et server.addr rapporte le port réellement lié",
      "Il lève une erreur car le port 0 est invalide pour Deno.serve",
      "'0' comme chaîne de l'écho des options"
    ],
    "correctIndex": 1,
    "explanation": "Le port 0 délègue le choix au système, et server.addr révèle ensuite le port libre concret qui a été lié.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 745,
    "type": "practical",
    "question": "```ts\nDeno.serve(() => { throw new Error('boom'); });\n```\nUne requête arrive. Que reçoit le client ?",
    "options": [
      "Le processus sort avec 'boom'",
      "Une réponse vide 200 sans corps",
      "Un 500 Internal Server Error — le framework intercepte le lever au lieu de faire planter le processus",
      "Le texte littéral 'boom' avec le statut 200"
    ],
    "correctIndex": 2,
    "explanation": "Les levers du gestionnaire sont convertis par le framework en une réponse 500 plutôt qu'en un plantage du processus.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 746,
    "type": "practical",
    "question": "```ts\nDeno.serve((req, info) => new Response(info.remoteAddr.hostname));\n```\nUne requête depuis 127.0.0.1 arrive. Quel est le corps ?",
    "options": [
      "'localhost:8000' — l'adresse d'écoute propre au serveur",
      "La valeur de l'en-tête Host envoyée par le client",
      "'undefined' car les informations de connexion sont réservées au serveur",
      "'127.0.0.1' — remoteAddr identifie la connexion cliente"
    ],
    "correctIndex": 3,
    "explanation": "remoteAddr dans le second argument du gestionnaire décrit la connexion cliente, ici la boucle locale 127.0.0.1.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 747,
    "type": "practical",
    "question": "```ts\nconst r = new Response('x', { status: 204 });\nconsole.log('ok');\n```\nQue s'imprime-t-il ?",
    "options": [
      "Il lève une erreur à la construction de la Response — un 204 ne doit pas porter de corps",
      "'ok' — Deno écarte silencieusement le corps",
      "'ok' mais r.status devient discrètement 200",
      "Il lève une erreur seulement lorsque la réponse est réellement envoyée, et non à la construction"
    ],
    "correctIndex": 0,
    "explanation": "Construire un 204 avec un corps viole l'invariant, donc le constructeur Response lève immédiatement une erreur.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 748,
    "type": "practical",
    "question": "```ts\nDeno.serve({ port: 9000, onListen({ port }) { console.log('port', port); } }, () => new Response('ok'));\n```\nAu démarrage (avec --allow-net), que s'imprime-t-il ?",
    "options": [
      "'port 0' car onListen se déclenche avant la liaison",
      "'port 9000' via onListen une fois lié",
      "Rien — onListen ne se déclenche qu'en cas d'erreur",
      "L'URL complète de la requête du premier accès"
    ],
    "correctIndex": 1,
    "explanation": "onListen se déclenche après une liaison réussie, en rapportant le port configuré 9000 au journal.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 749,
    "type": "practical",
    "question": "```ts\nconst h = new Headers();\nh.append('set-cookie', 'a=1');\nh.append('set-cookie', 'b=2');\nconsole.log(h.getSetCookie().join(','));\n```\nQue s'imprime-t-il ?",
    "options": [
      "'b=2' — append remplace le cookie précédent",
      "Il lève une erreur car set-cookie ne peut pas être ajouté par append",
      "'a=1,b=2' — les deux cookies sont préservés comme des valeurs Set-Cookie distinctes",
      "'a=1; b=2' fusionnés en une seule chaîne de cookie"
    ],
    "correctIndex": 2,
    "explanation": "append() accumule plusieurs valeurs Set-Cookie et getSetCookie() les renvoie toutes les deux.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 750,
    "type": "practical",
    "question": "```ts\nDeno.serve(async (req) => {\n  const path = new URL(req.url).pathname;\n  return new Response(path === '/ping' ? 'pong' : 'other');\n});\n```\nUn GET vers /ping arrive. Quel est le corps ?",
    "options": [
      "'other' car Deno.serve n'a aucun concept de chemins",
      "Un 404 car /ping n'a jamais été enregistré comme route",
      "'ping' renvoyé automatiquement depuis le RequestURI",
      "'pong' — le gestionnaire route en analysant lui-même l'URL de la requête"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire analyse lui-même pathname et répond 'pong' uniquement pour la branche /ping qu'il fait correspondre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/http_server/",
    "topics": [
      "http-server"
    ]
  },
  {
    "id": 751,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('https://example.com/missing');\nconsole.log(res.ok, res.status);\n```\nSur un réseau sain où example.com renvoie 404 pour /missing, que s'imprime-t-il ?",
    "options": [
      "Il lève une erreur au lieu d'imprimer",
      "true 200 car fetch normalise les erreurs",
      "true 404 car ok signifie 'requête terminée'",
      "false 404 — fetch se résout ; ok/status décrivent le résultat HTTP"
    ],
    "correctIndex": 3,
    "explanation": "404 est une réponse résolue : ok est false et status porte le vrai résultat HTTP.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 752,
    "type": "practical",
    "question": "```ts\nconst u = new URL('https://x.dev/search?q=deno');\nu.searchParams.set('page', '2');\nconsole.log(u.href);\n```\nQue s'imprime-t-il ?",
    "options": [
      "'https://x.dev/search?q=deno&page=2'",
      "'https://x.dev/search?page=2' — set remplace toute la requête",
      "'https://x.dev/search?q=deno' inchangé jusqu'au fetch",
      "Il lève une erreur car searchParams est en lecture seule"
    ],
    "correctIndex": 0,
    "explanation": "set() mute la requête existante sur place, en ajoutant page=2 à côté du paramètre q intact.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 753,
    "type": "practical",
    "question": "```ts\nconst body = new FormData();\nbody.append('name', 'deno');\nconst r = await fetch(url, { method: 'POST', body });\nconsole.log(r.headers.get('content-type'));\n```\nQuel type de contenu la requête utilise-t-elle (vu par le serveur) ?",
    "options": [
      "application/json car FormData sérialise en JSON",
      "multipart/form-data avec un paramètre de frontière généré",
      "application/x-www-form-urlencoded toujours",
      "text/plain car aucun type de contenu n'est défini pour FormData"
    ],
    "correctIndex": 1,
    "explanation": "Les corps FormData sont envoyés comme multipart/form-data, fetch inventant pour vous le paramètre de frontière.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 754,
    "type": "practical",
    "question": "```ts\nconst ac = new AbortController();\nac.abort();\ntry { await fetch('https://example.com', { signal: ac.signal }); } catch (e) { console.log(e.name); }\n```\nQue s'imprime-t-il ?",
    "options": [
      "'ok' car abort n'affecte que les requêtes ultérieures",
      "TypeError sur le type du signal",
      "AbortError — un signal déjà avorté rejette immédiatement",
      "Rien ; le fetch bloque jusqu'au délai dépassé"
    ],
    "correctIndex": 2,
    "explanation": "Un signal déjà avorté fait rejeter fetch immédiatement avec AbortError avant l'envoi.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 755,
    "type": "practical",
    "question": "```ts\nconst r = await fetch('https://example.com/redirect', { redirect: 'manual' });\nconsole.log(r.status);\n```\noù le point d'extrémité répond 301. Que s'imprime-t-il ?",
    "options": [
      "200 après suivi vers la cible",
      "Il lève une erreur de redirection",
      "302 car manual rétrograde 301 en 302",
      "301 — le mode manuel expose la réponse de redirection elle-même"
    ],
    "correctIndex": 3,
    "explanation": "Le mode manuel expose la redirection elle-même, dont le statut ici est le 301 du point d'extrémité.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 756,
    "type": "practical",
    "question": "```ts\nawait fetch('https://api.example.com/x', { method: 'POST', body: JSON.stringify({ a: 1 }) });\n```\nsans en-tête de type de contenu explicite. Quel type de contenu le serveur reçoit-il pour un corps chaîne ?",
    "options": [
      "text/plain;charset=UTF-8 (la valeur par défaut pour les corps chaînes), et non application/json",
      "application/json inféré d'une charge utile ressemblant à du JSON",
      "Aucun en-tête de type de contenu n'est envoyé pour les corps chaînes",
      "application/octet-stream pour tous les corps fetch"
    ],
    "correctIndex": 0,
    "explanation": "Les corps chaînes valent par défaut text/plain;charset=UTF-8 ; fetch ne devine jamais du JSON à la forme de la charge utile.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 757,
    "type": "practical",
    "question": "```ts\nconst q = new URLSearchParams({ q: 'a b&c' });\nconsole.log(q.toString());\n```\nQue s'imprime-t-il ?",
    "options": [
      "'q=a b&c' tel quel, non encodé",
      "'q=a+b%26c' — les espaces et esperluettes sont encodés en formulaire",
      "Il lève une erreur car & est illégal dans les valeurs",
      "'q=a%20b%26c' avec %20 pour les espaces dans cette API"
    ],
    "correctIndex": 1,
    "explanation": "URLSearchParams encode les valeurs en formulaire, en tournant l'espace en + et & en %26 dans sa sérialisation.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 758,
    "type": "practical",
    "question": "```ts\nconsole.log(new URL('https://EXAMPLE.com:443/Path').hostname);\n```\nQue s'imprime-t-il ?",
    "options": [
      "'EXAMPLE.com' préservant la casse",
      "'example.com:443' incluant le port par défaut",
      "'example.com' — les noms d'hôte se normalisent en minuscules",
      "Il lève une erreur car les hôtes en majuscules sont invalides"
    ],
    "correctIndex": 2,
    "explanation": "L'analyse d'URL normalise les noms d'hôte en minuscules, quelle que soit la casse tapée dans le littéral.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 759,
    "type": "practical",
    "question": "```ts\nconst u = new URL('./sibling.ts', 'https://example.com/app/main.ts');\nconsole.log(u.href);\n```\nQue s'imprime-t-il ?",
    "options": [
      "'https://example.com/sibling.ts' résolu depuis la racine",
      "'./sibling.ts' inchangé car le protocole diffère",
      "Il lève une erreur sans base de serveur",
      "'https://example.com/app/sibling.ts'"
    ],
    "correctIndex": 3,
    "explanation": "La résolution relative remplace le dernier segment de chemin de la base, ce qui donne /app/sibling.ts.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 760,
    "type": "practical",
    "question": "```ts\nconst res = await fetch('https://missing.example.invalid');\nconsole.log('after');\n```\navec --allow-net mais aucune entrée DNS pour l'hôte. Que se passe-t-il ?",
    "options": [
      "L'await rejette (échec réseau/DNS) et 'after' ne s'imprime pas sur ce chemin",
      "Il se résout avec le statut 404 et imprime 'after'",
      "Il se résout avec un corps vide et le statut 0",
      "Il réessaie indéfiniment jusqu'à l'apparition du DNS"
    ],
    "correctIndex": 0,
    "explanation": "Un échec DNS est un rejet au niveau réseau, donc l'exécution n'atteint jamais la ligne de journal suivante.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/web_dev/",
    "topics": [
      "fetch-and-networking"
    ]
  },
  {
    "id": 761,
    "type": "practical",
    "question": "```ts\nconst text = await Deno.readTextFile('./hello.txt');\nconsole.log(text);\n```\nhello.txt contient `hi` (exécuté avec --allow-read). Que s'imprime-t-il ?",
    "options": [
      "hi",
      "'hi' incluant les guillemets littéraux",
      "Il imprime la longueur en octets du fichier au lieu de son contenu",
      "Il lève une erreur car readTextFile ajoute un saut de ligne final"
    ],
    "correctIndex": 0,
    "explanation": "readTextFile renvoie le texte décodé du fichier tel quel, ici les deux caractères hi.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 762,
    "type": "practical",
    "question": "```ts\nawait Deno.writeTextFile('./out.txt', 'hello');\nconsole.log('wrote');\n```\nExécuté avec seulement --allow-read. Que se passe-t-il ?",
    "options": [
      "'wrote' s'imprime, puis le fichier est secrètement écarté",
      "PermissionDenied sur l'écriture et 'wrote' ne s'imprime jamais — l'écriture exige --allow-write",
      "Il invite et crée out.txt avec un contenu vide",
      "Il écrit sur stdout au lieu du disque"
    ],
    "correctIndex": 1,
    "explanation": "L'écriture est refusée avant qu'aucun octet n'atterrisse car seul un accès en lecture a été accordé à ce processus.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 763,
    "type": "practical",
    "question": "```ts\nawait Deno.remove('./tmp.txt');\nconsole.log('removed');\n```\noù tmp.txt n'existe pas et aucune option force/recursive n'est donnée. Que se passe-t-il ?",
    "options": [
      "'removed' s'imprime et un substitut est supprimé en silence",
      "Il crée puis supprime tmp.txt pour que l'appel réussisse",
      "Il lève NotFound — retirer un chemin manquant sans force est une erreur",
      "PermissionDenied car remove est une écriture et seule la lecture a été accordée par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Retirer un chemin absent sans force est une erreur NotFound par conception, et non un succès silencieux.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 764,
    "type": "practical",
    "question": "```ts\nawait Deno.mkdir('./a/b/c', { recursive: true });\nawait Deno.mkdir('./a/b/c', { recursive: true });\nconsole.log('made');\n```\nsous --allow-write. Que s'imprime-t-il ?",
    "options": [
      "Il lève AlreadyExists au second appel",
      "Il lève une erreur au premier appel car les parents manquent",
      "Il supprime ./a/b/c entre les deux appels",
      "'made' — mkdir récursif tolère le répertoire déjà existant au second appel"
    ],
    "correctIndex": 3,
    "explanation": "mkdir récursif est idempotent pour les répertoires existants, donc le second appel identique réussit aussi.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 765,
    "type": "practical",
    "question": "```ts\nawait Deno.symlink('./real.txt', './link.txt');\nconsole.log(await Deno.readLink('./link.txt'));\n```\navec les deux fichiers autorisés. Que s'imprime-t-il ?",
    "options": [
      "'./real.txt' — readLink renvoie la cible stockée",
      "Le contenu de 'real.txt', c'est-à-dire le texte du fichier cible",
      "Un chemin absolu canonique avec le préfixe du projet",
      "Il lève une erreur car les liens symboliques sont des objets en lecture seule"
    ],
    "correctIndex": 0,
    "explanation": "readLink fait écho à la chaîne de cible de lien symbolique stockée './real.txt' plutôt qu'au contenu du fichier ou à un chemin canonique.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 766,
    "type": "practical",
    "question": "```ts\nconst fd = await Deno.open('./out.bin', { create: true, write: true });\nawait fd.write(new TextEncoder().encode('ABC'));\nconsole.log((await fd.stat()).size);\n```\nQue s'imprime-t-il ?",
    "options": [
      "0 — stat est mis en cache d'avant l'écriture",
      "3 — stat sur le fichier ouvert rapporte les trois octets écrits",
      "1 — stat compte les octets avec un décalage d'un",
      "Il lève une erreur car fd.stat exige une ouverture fraîche"
    ],
    "correctIndex": 1,
    "explanation": "fd.stat() reflète les trois octets venant d'être écrits via cette même poignée ouverte.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 767,
    "type": "practical",
    "question": "```ts\ntry { await Deno.readTextFile('./missing.txt'); } catch (e) { console.log(e.name); }\n```\navec --allow-read. Que s'imprime-t-il ?",
    "options": [
      "PermissionDenied car les fichiers manquants sont traités comme interdits",
      "IsADirectory car les chemins manquants se résolvent vers le répertoire courant",
      "NotFound",
      "TypeError de la vérification d'arguments de readTextFile"
    ],
    "correctIndex": 2,
    "explanation": "Un fichier manquant sous une autorisation de lecture échoue avec NotFound, distinct d'un refus de permission.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 768,
    "type": "practical",
    "question": "```ts\nconsole.log((await Deno.stat('./some-dir')).isDirectory);\n```\npour un répertoire existant. Que s'imprime-t-il ?",
    "options": [
      "false — stat ne rapporte jamais de répertoires, seulement des fichiers",
      "undefined — isDirectory est un getter qui doit être appelé comme une méthode",
      "Il lève une erreur car stat ne fonctionne que sur des fichiers",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "stat rapporte isDirectory true pour un chemin de répertoire, car le type d'entrée fait partie des métadonnées.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 769,
    "type": "practical",
    "question": "```ts\nconst dir = await Deno.makeTempFile({ suffix: '.log' });\nconsole.log(dir.endsWith('.log'));\n```\nQue s'imprime-t-il ?",
    "options": [
      "true — le chemin temporaire généré garde le suffixe demandé",
      "false — le suffixe est ignoré pour les fichiers temporaires",
      "Il lève une erreur car makeTempFile n'a pas d'option suffix",
      "Le chemin est exactement '.log' dans le répertoire courant"
    ],
    "correctIndex": 0,
    "explanation": "makeTempFile respecte le suffixe demandé tout en générant le radical unique du chemin.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 770,
    "type": "practical",
    "question": "```ts\nawait Deno.chmod('./script.sh', 0o755);\nconsole.log('chmod ok');\n```\nExécuté avec --allow-read uniquement. Que se passe-t-il ?",
    "options": [
      "'chmod ok' s'imprime et le mode change car le read implique le contrôle des métadonnées",
      "PermissionDenied — chmod est protégé par --allow-write, et non read",
      "Cela réussit mais seulement en mémoire ; le mode revient à la sortie",
      "TypeError car 0o755 n'est pas un numéro de mode valide"
    ],
    "correctIndex": 1,
    "explanation": "Les changements de mode sont des écritures, donc une autorisation en lecture seule refuse chmod avec PermissionDenied.",
    "docUrl": "https://docs.deno.com/api/deno/~/Deno.readFile",
    "topics": [
      "filesystem-and-streams"
    ]
  },
  {
    "id": 771,
    "type": "practical",
    "question": "```ts\nsetTimeout(() => console.log('later'), 0);\nconsole.log('now');\n```\nQuel est l'ordre d'impression ?",
    "options": [
      "'later' puis 'now' parce que les timers de 0ms se déclenchent immédiatement",
      "'now' puis 'later' — le callback du timer s'exécute au tour suivant",
      "Uniquement 'now' — les timers à délai nul sont abandonnés",
      "Uniquement 'later' — le code synchrone est différé derrière les timers"
    ],
    "correctIndex": 1,
    "explanation": "Le code synchrone s'exécute en premier ; le callback du timer à délai nul est différé au tour suivant.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 772,
    "type": "practical",
    "question": "```ts\nconsole.log(new TextEncoder().encode('A')[0]);\n```\nQue s'imprime-t-il ?",
    "options": [
      "'A' — encode renvoie la chaîne d'origine",
      "0 — encode renvoie un tableau vide pour les caractères uniques",
      "65 — l'octet UTF-8 de 'A'",
      "Il lève une erreur car les nombres ne peuvent pas être indexés"
    ],
    "correctIndex": 2,
    "explanation": "L'encodage de 'A' donne sa valeur d'octet UTF-8 unique, 65, à l'index zéro.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 773,
    "type": "practical",
    "question": "```ts\nqueueMicrotask(() => console.log('micro'));\nPromise.resolve().then(() => console.log('promise'));\nconsole.log('sync');\nsetTimeout(() => console.log('timer'), 0);\n```\nQuel est l'ordre d'impression ?",
    "options": [
      "micro, promise, sync, timer",
      "sync, timer, micro, promise",
      "timer, sync, promise, micro",
      "sync, micro, promise, timer"
    ],
    "correctIndex": 3,
    "explanation": "Les journaux synchrones passent en premier, puis les microtâches dans l'ordre d'enregistrement, et seulement ensuite le callback du timer.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 774,
    "type": "practical",
    "question": "```ts\nconst id = setInterval(() => console.log('tick'), 1000);\nclearInterval(id);\nconsole.log('done');\n```\nQue s'imprime-t-il ?",
    "options": [
      "Uniquement 'done' — l'intervalle a été effacé avant tout déclenchement",
      "'tick' une fois, puis 'done'",
      "Il bloque indéfiniment car un intervalle effacé s'exécute quand même une fois",
      "Il lève une erreur car clearInterval a besoin du callback, pas de l'id"
    ],
    "correctIndex": 0,
    "explanation": "L'effacement avant tout déclenchement signifie que l'intervalle ne s'exécute jamais, ne laissant que le journal final.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 775,
    "type": "practical",
    "question": "```ts\nconst o = { when: new Date(0), missing: undefined };\nconst c = structuredClone(o);\nconsole.log(c.when instanceof Date, 'missing' in c);\n```\nQue s'imprime-t-il ?",
    "options": [
      "false false — il retombe sur la sémantique JSON",
      "true true — structuredClone préserve les instances Date et les propriétés undefined",
      "true false — les Date survivent mais les clés undefined sont supprimées comme en JSON",
      "Il lève une erreur car Date n'est pas clonable"
    ],
    "correctIndex": 1,
    "explanation": "structuredClone conserve les instances Date et même les clés à valeur undefined que JSON supprimerait.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 776,
    "type": "practical",
    "question": "```ts\nconst t = new EventTarget();\nlet n = 0;\nt.addEventListener('ping', () => n++, { once: true });\nt.dispatchEvent(new Event('ping'));\nt.dispatchEvent(new Event('ping'));\nconsole.log(n);\n```\nQue s'imprime-t-il ?",
    "options": [
      "2 — once déduplique seulement l'enregistrement",
      "0 — dispatchEvent est asynchrone et les deux se produisent plus tard",
      "1 — l'écouteur once s'est retiré après le premier dispatch",
      "Il lève une erreur au second dispatch"
    ],
    "correctIndex": 2,
    "explanation": "Après le premier dispatch, l'écouteur once a disparu, donc le compteur reste à un.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 777,
    "type": "practical",
    "question": "```ts\nconsole.log(new CustomEvent('ready', { detail: { n: 7 } }).detail.n);\n```\nQue s'imprime-t-il ?",
    "options": [
      "undefined — detail ne se définit que via le second dispatch du constructeur",
      "'ready' — detail contient plutôt le type",
      "Il lève une erreur car CustomEvent a besoin d'une cible",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Le constructeur stocke detail sur l'événement, et la lecture de .detail.n renvoie 7.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 778,
    "type": "practical",
    "question": "```ts\nconst m = new Map();\nm.set('x', { nested: true });\nconst copy = structuredClone(m);\ncopy.get('x').nested = false;\nconsole.log(m.get('x').nested);\n```\nQue s'imprime-t-il ?",
    "options": [
      "true — le clone est profond, donc le modifier ne touche pas l'original",
      "false — structuredClone partage les objets imbriqués comme une copie superficielle",
      "undefined — les valeurs Map ne sont pas clonées du tout",
      "Il lève une erreur car Map n'est pas clonable structurellement"
    ],
    "correctIndex": 0,
    "explanation": "Le clonage profond signifie que la mutation de l'objet imbriqué cloné ne peut pas atteindre la valeur du Map d'origine.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 779,
    "type": "practical",
    "question": "```ts\nconst c = new AbortController();\nconsole.log(c.signal.aborted);\nc.abort();\nconsole.log(c.signal.aborted);\n```\nQue s'imprime-t-il ?",
    "options": [
      "true puis true car les signaux démarrent avortés",
      "false puis true",
      "undefined puis false",
      "Il lève une erreur sur abort() sans écouteurs"
    ],
    "correctIndex": 1,
    "explanation": "signal.aborted passe de false à true exactement lorsque abort() est appelé.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 780,
    "type": "practical",
    "question": "```ts\nconst t0 = performance.now();\nawait new Promise((r) => setTimeout(r, 5));\nconsole.log(performance.now() - t0 >= 5);\n```\nQue s'imprime-t-il (approximativement, avec la marge des timers) ?",
    "options": [
      "false — performance.now ne change que lorsqu'on l'avance manuellement",
      "undefined — les différences de now() ne sont pas des nombres",
      "true — au moins environ 5ms se sont écoulées sur l'horloge monotone",
      "Il lève une erreur car performance n'existe que dans les navigateurs"
    ],
    "correctIndex": 2,
    "explanation": "Plus de cinq millisecondes s'écoulent sur l'horloge monotone pendant l'attente du timer.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "web-apis"
    ]
  },
  {
    "id": 781,
    "type": "practical",
    "question": "```ts\nDeno.test('adds', () => { assertEquals(1 + 1, 2); });\n```\nQue rapporte le runner pour ce test ?",
    "options": [
      "Il échoue car assertEquals a besoin d'un contexte asynchrone",
      "Il est ignoré car le nom n'a pas de suffixe _test",
      "Il réussit (assertEquals est vérifié) au lieu d'ignorer silencieusement le fichier",
      "Il ne réussit que si le fichier exporte aussi le test"
    ],
    "correctIndex": 2,
    "explanation": "1+1 est égal à 2, donc l'assertion tient et le test signale une réussite.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 782,
    "type": "practical",
    "question": "```ts\nassertEquals([1, 2], [2, 1]);\n```\ndepuis @std/assert. Que se passe-t-il dans un test ?",
    "options": [
      "Il réussit car les tableaux se comparent uniquement par longueur de référence",
      "Il trie les deux tableaux avant de comparer par défaut",
      "Il journalise un avertissement mais le test réussit quand même",
      "L'assertion lève une erreur / fait échouer le test : l'égalité profonde ne tient pas pour des tableaux différemment ordonnés"
    ],
    "correctIndex": 3,
    "explanation": "L'égalité profonde sensible à l'ordre échoue pour [1,2] contre [2,1], ce qui fait échouer le test.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 783,
    "type": "practical",
    "question": "```ts\nDeno.test({ name: 'slow', ignore: true }, () => { throw new Error('no'); });\n```\nQue devient ce test ?",
    "options": [
      "Il est sauté/ignoré et signalé comme ignoré, et non échoué",
      "Il s'exécute et fait échouer toute la suite",
      "Il s'exécute mais son erreur est dégradée en avertissement",
      "L'indicateur ignore ne s'applique qu'avec --filter"
    ],
    "correctIndex": 0,
    "explanation": "ignore:true enregistre le test comme sauté, donc son corps qui lève une erreur ne s'exécute jamais et n'échoue pas.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 784,
    "type": "practical",
    "question": "```ts\n// sum.ts (no _test suffix)\nDeno.test('adds', () => {});\n```\nUn simple `deno test` (sans argument de fichier explicite) fait quoi avec sum.ts ?",
    "options": [
      "Il l'exécute car tout fichier contenant Deno.test est découvert",
      "Il ne le découvre/exécute pas par défaut car le nom de fichier n'est pas un motif de test",
      "Il produit une erreur indiquant de renommer le fichier",
      "Il l'exécute mais signale zéro test comme une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Un simple deno test ne découvre que les noms de fichiers de test conventionnels, donc sum.ts n'est pas relevé.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 785,
    "type": "practical",
    "question": "```ts\nDeno.test({ name: 'leaky', sanitizeOps: false }, async () => {\n  setInterval(() => {}, 1000);\n});\n```\nAvec un intervalle fuité mais sanitizeOps désactivé, que se passe-t-il ?",
    "options": [
      "Il échoue toujours quel que soit sanitizeOps car les timers sont des ressources",
      "L'intervalle est effacé automatiquement par le runner avant le rapport",
      "Le test peut réussir tandis que l'opération fuitée est tolérée pour ce test (la ressource/le timer peut encore être détecté par d'autres vérifications ou garder le processus occupé)",
      "sanitizeOps: false convertit l'intervalle en étape de test"
    ],
    "correctIndex": 2,
    "explanation": "Désactiver sanitizeOps pour ce test tolère son intervalle fuité au lieu de faire échouer le test à cause de lui.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 786,
    "type": "practical",
    "question": "```ts\nDeno.test('async ok', async () => {\n  await new Promise((r) => setTimeout(r, 1));\n  assertEquals(2, 2);\n});\n```\nQue rapporte le runner ?",
    "options": [
      "Échec car les tests asynchrones exigent un callback done",
      "Réussite immédiate avant l'exécution de la partie timeout, ignorant les assertions ultérieures",
      "Sauté car Deno.test est uniquement synchrone",
      "Réussite après l'attente de la fonction asynchrone"
    ],
    "correctIndex": 3,
    "explanation": "Le runner attend la fonction asynchrone, donc l'assertion ultérieure est incluse avant le signalement de réussite.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 787,
    "type": "practical",
    "question": "```bash\ndeno test --filter adds\n```\navec des tests nommés 'adds numbers' et 'subtracts'. Qu'est-ce qui s'exécute ?",
    "options": [
      "Uniquement 'adds numbers' (correspondance par sous-chaîne/motif sur le nom)",
      "Les deux tests, car filter s'applique aux fichiers et non aux noms",
      "Aucun, car --filter a besoin d'une regex avec ancres",
      "Tous les tests, les non correspondants étant simplement masqués dans la sortie"
    ],
    "correctIndex": 0,
    "explanation": "La correspondance sur le nom sélectionne uniquement 'adds numbers', laissant 'subtracts' non exécuté sous ce filtre.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 788,
    "type": "practical",
    "question": "```ts\nDeno.bench('parse', () => { JSON.parse('{\"a\":1}'); });\n```\nexécuté via `deno bench`. Que rapporte-t-il ?",
    "options": [
      "Un échec de test car les fonctions bench ne contiennent aucune assertion",
      "Des mesures de temps/débit pour la fonction benchmarkée, et non un verdict de réussite/échec",
      "Un pourcentage de couverture pour la fonction parse",
      "Rien, sauf si --allow-all est passé"
    ],
    "correctIndex": 1,
    "explanation": "Deno.bench rapporte des mesures de temps pour la fonction mesurée, et non des assertions du tout.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 789,
    "type": "practical",
    "question": "```ts\nDeno.test('steps', async (t) => {\n  await t.step('inner', () => { assertEquals(1, 2); });\n});\n```\nQue rapporte le runner ?",
    "options": [
      "Le parent réussit car les échecs d'étapes sont des avertissements isolés",
      "Il lève une erreur à l'enregistrement avant d'exécuter quoi que ce soit",
      "L'étape interne échoue (et donc le test parent échoue), l'étape étant nommée dans le rapport",
      "Rien ; les étapes ne se rapportent que sous deno bench"
    ],
    "correctIndex": 2,
    "explanation": "Un assert échoué dans une étape fait échouer cette étape et donc son test parent dans le rapport.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 790,
    "type": "practical",
    "question": "```bash\ndeno test --coverage ./cov\n```\nsuivi de rien d'autre. À quoi sert ./cov ensuite ?",
    "options": [
      "C'est un rapport HTML terminé, prêt à ouvrir",
      "C'est le fichier de test qui sera exécuté à la prochaine exécution",
      "Il échoue car la sortie de couverture doit être un fichier, pas un répertoire",
      "Il contient les données de couverture collectées que `deno coverage ./cov` transforme en rapport (text/lcov/cobertura)"
    ],
    "correctIndex": 3,
    "explanation": "Les données brutes de couverture arrivent dans ./cov, prêtes à être formatées en rapport par deno coverage.",
    "docUrl": "https://docs.deno.com/runtime/test/",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 791,
    "type": "practical",
    "question": "```bash\ndeno fmt --check file.ts\n```\nsur un fichier non formaté. Quel est le comportement de sortie ?",
    "options": [
      "Code de sortie zéro car --check le formate silencieusement",
      "Il formate le fichier et sort avec zéro",
      "Il supprime le fichier car il n'est pas formaté",
      "Code de sortie non nul signalant que le fichier serait reformaté, sans le modifier"
    ],
    "correctIndex": 3,
    "explanation": "--check compare sans écrire et sort avec un code non nul lorsqu'un fichier serait reformaté.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 792,
    "type": "practical",
    "question": "```ts\nfunction f() {\n  const unused = 1;\n  return 2;\n}\n```\n`deno lint` avec la règle recommandée no-unused-vars. Que se passe-t-il ?",
    "options": [
      "Il signale le diagnostic de variable inutilisée (sans réécrire le fichier lui-même)",
      "Il supprime automatiquement la variable inutilisée",
      "Il ne signale rien car les variables inutilisées sont une erreur de type, pas de lint",
      "Il lève une erreur tant que --fix n'est pas passé"
    ],
    "correctIndex": 0,
    "explanation": "Une variable locale inutilisée est exactement ce que la règle recommandée unused-vars diagnostique, sans réécrire le code.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 793,
    "type": "practical",
    "question": "```bash\ndeno lint file.ts\n```\nsur un fichier mal espacé sans indicateur de correction. Ensuite, le fichier sur le disque est…",
    "options": [
      "Reformaté au style canonique en effet de bord",
      "Inchangé — lint signale des diagnostics et ne reformate pas par lui-même",
      "Supprimé car il a échoué au lint",
      "Partiellement corrigé uniquement pour les règles d'espacement"
    ],
    "correctIndex": 1,
    "explanation": "Un lint simple ne modifie jamais les fichiers ; le reformatage est le travail de deno fmt, pas un effet de bord du lint.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 794,
    "type": "practical",
    "question": "```json\n{ \"fmt\": { \"lineWidth\": 100 } }\n```\npuis `deno fmt` s'exécute sur une longue ligne. Que se passe-t-il ?",
    "options": [
      "Le réglage est ignoré car la largeur de fmt est fixée à 80",
      "deno fmt produit une erreur car lineWidth doit être défini par fichier",
      "Les lignes sont enveloppées selon la largeur configurée de 100 colonnes, remplaçant la valeur par défaut de 80",
      "Le fichier est découpé en plusieurs fichiers à 100 colonnes"
    ],
    "correctIndex": 2,
    "explanation": "La lineWidth configurée de 100 régit l'enveloppe au lieu de la largeur par défaut habituelle de fmt.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 795,
    "type": "practical",
    "question": "```bash\ndeno lint --fix bad.ts\n```\noù une règle corrigeable correspond. Ensuite bad.ts est quoi ?",
    "options": [
      "Inchangé, les corrections étant uniquement listées dans la sortie",
      "Formaté et vérifié en types également",
      "Renommé en bad.ts.fixed",
      "Modifié sur place avec la correction automatique de la règle appliquée"
    ],
    "correctIndex": 3,
    "explanation": "Les diagnostics corrigeables sont appliqués sur place par --fix, modifiant bad.ts sur le disque.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 796,
    "type": "practical",
    "question": "```json\n{ \"lint\": { \"exclude\": [\"gen/**\"] } }\n```\net `deno lint` s'exécute sur gen/out.ts contenant une erreur de lint. Qu'advient-il de cette erreur ?",
    "options": [
      "Elle n'est pas signalée — le fichier est exclu du lint",
      "Elle est signalée avec une gravité supérieure car elle est générée",
      "deno lint échoue avec une erreur de configuration à propos du glob",
      "Seule la première erreur du fichier est signalée"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers générés exclus ne produisent aucun diagnostic de lint, y compris leurs erreurs potentielles.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 797,
    "type": "practical",
    "question": "```bash\ndeno fmt --check\n```\nsur un projet parfaitement formaté. Quel est le code de sortie ?",
    "options": [
      "1, car --check signale toujours quelque chose",
      "0, sans aucun fichier signalé comme non formaté",
      "2, réservé au succès de formatage dans Deno",
      "Il réécrit tous les fichiers et sort avec 0"
    ],
    "correctIndex": 1,
    "explanation": "Un arbre propre passe --check avec le code de sortie 0 et aucun fichier signalé.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 798,
    "type": "practical",
    "question": "Un fichier markdown contient un bloc ts clôturé dont le code est `const  x=1;` avec un espacement irrégulier. Que fait `deno fmt` sur ce fichier markdown à ce bloc TS clôturé ?",
    "options": [
      "Il laisse le markdown intact et ne formate que les fichiers .ts",
      "Il supprime la clôture et émet du TS brut",
      "Il formate le bloc de code TS (espacement canonique) à l'intérieur de la clôture markdown",
      "Il produit une erreur car le markdown ne peut pas contenir de blocs de code"
    ],
    "correctIndex": 2,
    "explanation": "fmt formate les blocs de code reconnus à l'intérieur du markdown, normalisant l'espacement de l'extrait TS.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 799,
    "type": "practical",
    "question": "```ts\nconst x = 1;   \n```\navec des espaces de fin, puis `deno fmt` s'exécute. Qu'advient-il des espaces de fin ?",
    "options": [
      "Les espaces de fin sont conservés car fmt ne touche qu'à l'indentation",
      "Le fichier gagne un commentaire de fin expliquant le retrait",
      "Il lève une erreur car les espaces de fin sont une erreur de syntaxe",
      "Ils sont retirés par le formatage ; la sémantique est inchangée"
    ],
    "correctIndex": 3,
    "explanation": "Le formatage retire les espaces de fin dans le cadre de la mise en page canonique, sans changer la sémantique.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 800,
    "type": "practical",
    "question": "```bash\ndeno fmt --line-width 40 file.ts\n```\nalors que deno.json définit lineWidth 100. Quelle largeur régit cette exécution ?",
    "options": [
      "40 — l'indicateur CLI remplace la configuration pour cette invocation",
      "100 — la configuration l'emporte toujours sur la CLI",
      "Les deux réglages sont moyennés à 70",
      "Il produit une erreur car les deux réglages se contredisent"
    ],
    "correctIndex": 0,
    "explanation": "Un indicateur --line-width explicite l'emporte sur le 100 de deno.json pour cette seule exécution.",
    "docUrl": "https://docs.deno.com/runtime/lint_and_format/",
    "topics": [
      "lint-and-format"
    ]
  },
  {
    "id": 801,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"test\": \"deno test --allow-read\" } }\n```\n`deno task test` fait quoi ?",
    "options": [
      "Exécute la commande shell `deno test --allow-read` via le runner de tâches",
      "Vérifie les types du projet sans exécuter les tests",
      "Crée un échafaudage de fichier de test",
      "Exécute les tests avec --allow-all quel que soit le texte de la commande"
    ],
    "correctIndex": 0,
    "explanation": "Le runner de tâches exécute la commande shell configurée telle quelle, indicateurs inclus.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 802,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"check\": \"deno lint && deno fmt --check\" } }\n```\nLint échoue. Qu'advient-il de la partie fmt de `deno task check` ?",
    "options": [
      "fmt --check s'exécute quand même et atténue l'échec",
      "Du fait de la sémantique shell de &&, fmt --check n'est pas exécuté après l'échec du lint (la tâche échoue au lint)",
      "Les deux commandes s'exécutent en parallèle et l'un ou l'autre résultat fait échouer la tâche de façon identique",
      "deno task réessaie le lint jusqu'à ce que fmt réussisse"
    ],
    "correctIndex": 1,
    "explanation": "Le && du shell court-circuite : un lint en échec sort avec un code non nul, donc fmt --check ne s'exécute jamais.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 803,
    "type": "practical",
    "question": "```bash\ndeno task\n```\ndans un projet avec les tâches dev/build/test. Que s'imprime-t-il ?",
    "options": [
      "Il exécute la tâche dev par défaut",
      "Il exécute les trois tâches dans l'ordre",
      "Une liste des noms de tâches disponibles (et de leurs commandes) au lieu d'en exécuter une",
      "Une erreur exigeant un argument de tâche"
    ],
    "correctIndex": 2,
    "explanation": "L'absence de nom de tâche signifie le mode liste, imprimant les tâches disponibles du projet pour sélection.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 804,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"greet\": \"deno run greet.ts\" } }\n```\nexécuté comme `deno task greet -- world`, greet.ts journalise Deno.args[0]. Que s'imprime-t-il ?",
    "options": [
      "'--' littéralement, 'world' étant abandonné",
      "Rien, car les arguments de tâche sont consommés par deno task lui-même",
      "'greet' — le nom de la tâche devient le premier argument",
      "'world' — les arguments supplémentaires après -- sont ajoutés à la commande et atteignent le programme"
    ],
    "correctIndex": 3,
    "explanation": "Les arguments après -- sont transmis à la commande, donc greet.ts voit world comme Deno.args[0].",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 805,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"build\": { \"command\": \"deno check .\", \"dependencies\": [\"clean\"] }, \"clean\": \"echo clean\" } }\n```\nL'ordre de sortie de `deno task build` est quoi ?",
    "options": [
      "'clean' de la dépendance s'exécute avant la sortie propre de la commande build",
      "La sortie de check d'abord, puis 'clean' comme nettoyage",
      "Les deux commandes entrent en concurrence ; l'ordre est non déterministe par conception",
      "Seul 'clean' s'exécute ; les dépendances remplacent la commande principale"
    ],
    "correctIndex": 0,
    "explanation": "Les dépendances déclarées se terminent avant la commande principale, donc l'echo de clean vient en premier.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 806,
    "type": "practical",
    "question": "```bash\ndeno task\n```\ndans un dossier dont le deno.json le plus proche n'a pas de champ tasks. Que se passe-t-il ?",
    "options": [
      "Il invente une tâche de test par défaut",
      "Il signale qu'aucune tâche n'est définie (pour cette configuration) au lieu d'exécuter quoi que ce soit",
      "Il exécute automatiquement deno run sur le fichier d'entrée",
      "Il sort avec 0 après avoir exécuté tous les scripts de package.json"
    ],
    "correctIndex": 1,
    "explanation": "Un ensemble de tâches vide est signalé comme tel plutôt que d'inventer un défaut exécutable.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 807,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"dev\": \"deno run --watch --allow-net main.ts\" } }\n```\nLe démarrage surveille les fichiers et redémarre au changement parce que…",
    "options": [
      "deno task surveille par défaut pour chaque tâche",
      "Le nom de tâche 'dev' déclenche spécialement le mode watch",
      "--watch fait partie de la commande de la tâche et redémarre le programme aux changements de fichiers pertinents",
      "Les tâches deno.json s'exécutent toujours sous un surveillant de fichiers"
    ],
    "correctIndex": 2,
    "explanation": "La surveillance vient de l'indicateur --watch propre à la tâche, qui redémarre le serveur aux changements de fichiers.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 808,
    "type": "practical",
    "question": "```json\n{ \"scripts\": { \"start\": \"deno run main.ts\" } }\n```\ndans package.json uniquement, puis `deno task start`. Que se passe-t-il ?",
    "options": [
      "Il produit une erreur de tâche inconnue car deno.json est requis",
      "Il exécute npm start au lieu du texte du script",
      "Il invite d'abord à migrer le script dans deno.json",
      "Le script de package.json est exposé comme tâche et exécute `deno run main.ts`"
    ],
    "correctIndex": 3,
    "explanation": "Deno task lit les scripts de package.json comme des tâches, exécutant le texte du script directement.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 809,
    "type": "practical",
    "question": "```json\n{ \"tasks\": { \"two\": \"deno eval \\\"console.log(1)\\\" && deno eval \\\"console.log(2)\\\"\" } }\n```\n`deno task two` s'imprime dans quel ordre ?",
    "options": [
      "1 puis 2 — && exécute la seconde commande uniquement après le succès de la première, séquentiellement",
      "2 puis 1 car le shell évalue de droite à gauche",
      "Les deux à la fois, entrelacés de façon non déterministe par le runner",
      "Uniquement 2, car les commandes ultérieures remplacent les antérieures"
    ],
    "correctIndex": 0,
    "explanation": "Les commandes shell séquentielles jointes par && s'exécutent et s'impriment dans l'ordre écrit, 1 avant 2.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 810,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.cwd());\n```\ninvoqué via une tâche alors que le shell se tient dans project/sub. Que voit le programme de la tâche comme cwd ?",
    "options": [
      "Toujours le dossier contenant deno.json",
      "project/sub — le répertoire d'invocation, hérité par la commande de tâche",
      "Toujours le répertoire personnel de l'utilisateur",
      "La racine de l'espace de travail même pour les tâches membres"
    ],
    "correctIndex": 1,
    "explanation": "Le processus de tâche engendré hérite du répertoire courant du shell, ici project/sub.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/task/",
    "topics": [
      "tasks"
    ]
  },
  {
    "id": 811,
    "type": "practical",
    "question": "```ts\n// main\nworker.postMessage(41);\n// worker\nself.onmessage = (e) => self.postMessage(e.data + 1);\n```\nQue reçoit le onmessage de main ?",
    "options": [
      "41 renvoyé inchangé",
      "42 — le worker a répondu avec la valeur incrémentée",
      "undefined car les nombres ne peuvent pas être postés",
      "Il lève une erreur car postMessage a besoin d'objets"
    ],
    "correctIndex": 1,
    "explanation": "Le worker ajoute un au nombre cloné qu'il a reçu et poste 42 en retour à main.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 812,
    "type": "practical",
    "question": "```ts\nconst w = new Worker(new URL('./w.ts', import.meta.url).href, { type: 'module' });\n```\nexécuté sous un simple `deno run main.ts` (sans indicateurs). Que se passe-t-il à l'instanciation ?",
    "options": [
      "Il lève une erreur immédiatement car les workers exigent toujours --allow-all",
      "Il hérite de tous les indicateurs, y compris --allow-all automatiquement dans tous les cas",
      "Le worker démarre avec des restrictions par défaut/héritées et sa tentative d'opérations privilégiées dépend de ses options de permission ; le créer n'est pas en soi un octroi de --allow-all",
      "Il exécute w.ts sur le thread principal de façon synchrone"
    ],
    "correctIndex": 2,
    "explanation": "L'instanciation elle-même est ordinaire ; le privilège à l'intérieur suit l'option permissions configurée du worker.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 813,
    "type": "practical",
    "question": "```ts\n// worker\nself.onmessage = (e) => { e.data.n = 99; };\n```\nMain envoie { n: 1 } via postMessage. Ensuite, l'objet d'origine de main est quoi ?",
    "options": [
      "{ n: 99 } — les objets sont partagés par référence entre threads",
      "Gelé/scellé par le post",
      "Vidé car l'envoi transfère la propriété",
      "Toujours { n: 1 } — le message a été cloné structurellement, donc la mutation du worker ne peut pas atteindre la copie de main"
    ],
    "correctIndex": 3,
    "explanation": "Les messages sont clonés à travers la frontière de thread, donc la mutation du worker ne peut pas toucher l'objet de main.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 814,
    "type": "practical",
    "question": "```ts\nw.terminate();\nconsole.log('after');\n```\nalors que le worker est en plein calcul dans une boucle serrée. Que se passe-t-il ?",
    "options": [
      "Le worker est arrêté brusquement et 'after' s'imprime sur le thread principal ; le worker n'a aucune chance de se nettoyer",
      "Le worker termine sa boucle, répond, puis s'arrête",
      "Il lève une erreur car les workers occupés ne peuvent pas être terminés",
      "Main se bloque jusqu'à ce que le worker cède la main"
    ],
    "correctIndex": 0,
    "explanation": "terminate() arrête immédiatement le worker occupé, et la ligne suivante de main s'exécute quoi qu'il arrive.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 815,
    "type": "practical",
    "question": "```ts\n// worker after some awaited delay\nself.onmessage = () => {};\n```\nMain poste un message avant que cet enregistrement s'exécute. Que peut-il se passer ?",
    "options": [
      "Deno le met en file indéfiniment jusqu'à l'apparition d'un handler, garanti",
      "Le message peut être manqué/abandonné car aucun écouteur n'était encore enregistré — enregistrez les handlers avant de signaler la disponibilité",
      "Le postMessage de main lève une erreur de façon synchrone dans ce cas",
      "Le worker rejoue tous les messages une fois enregistré"
    ],
    "correctIndex": 1,
    "explanation": "Enregistrer onmessage tardivement entre en course avec les messages entrants, qui peuvent se perdre avant l'existence d'un écouteur.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 816,
    "type": "practical",
    "question": "```ts\nconst ch = new BroadcastChannel('room');\nch.postMessage('hi');\n```\ndans un worker, le thread principal écoutant aussi sur 'room'. Que reçoit main ?",
    "options": [
      "Rien — les canaux ne fonctionnent qu'entre deux workers",
      "Son propre message renvoyé par le worker qui l'a envoyé",
      "'hi' — BroadcastChannel livre aux autres contextes abonnés au même nom de canal",
      "Il lève une erreur car BroadcastChannel n'existe que dans les navigateurs"
    ],
    "correctIndex": 2,
    "explanation": "BroadcastChannel livre 'hi' à main car les deux contextes sont abonnés à 'room'.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 817,
    "type": "practical",
    "question": "```ts\nconst s = new SharedArrayBuffer(4);\nnew Int32Array(s)[0] = 7;\nconsole.log(new Int32Array(s)[0]);\n```\ndans un seul worker. Que s'imprime-t-il ?",
    "options": [
      "0 — les vues SharedArrayBuffer sont des copies",
      "Il lève une erreur car le SAB exige toujours un indicateur spécial dans Deno",
      "undefined car Int32Array ne peut pas voir le SAB",
      "7 — le tampon partagé contient la valeur que les autres threads peuvent aussi voir"
    ],
    "correctIndex": 3,
    "explanation": "Un SharedArrayBuffer est réellement partagé, donc le 7 écrit se relit à travers une vue fraîche.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 818,
    "type": "practical",
    "question": "```ts\n// worker\nself.close();\nconsole.log('unreachable?');\n```\nQue fait self.close() ?",
    "options": [
      "Il termine le script du worker lui-même ; le code qui le suit dans ce worker ne s'exécute pas en flux normal",
      "Il ferme le handle du thread principal vers ce worker",
      "C'est un placeholder sans effet dans les workers Deno",
      "Il vide et ferme d'abord tous les fichiers ouverts"
    ],
    "correctIndex": 0,
    "explanation": "self.close() met fin à l'exécution du script propre du worker, donc les instructions suivantes ne s'exécutent pas.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 819,
    "type": "practical",
    "question": "```ts\nworker.onerror = (e) => console.log('main caught', e.message);\n```\nLe worker lève new Error('boom'). Que s'imprime-t-il dans main ?",
    "options": [
      "Rien, car les erreurs du worker n'apparaissent que dans la console propre du worker",
      "'main caught boom' (message de l'événement d'erreur) — onerror sur l'objet Worker est le canal du thread principal",
      "Le processus principal plante avant l'exécution du handler",
      "'boom' imprimé par Deno lui-même uniquement sur stderr"
    ],
    "correctIndex": 1,
    "explanation": "Le onerror de l'objet Worker dans main reçoit le message 'boom' de l'erreur non interceptée.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 820,
    "type": "practical",
    "question": "```ts\nconst buf = new Uint8Array([1, 2]);\nworker.postMessage({ buffer: buf }, [buf.buffer]);\nconsole.log(buf[0]);\n```\nAprès le transfert, que lit buf[0] de main ?",
    "options": [
      "1 — le transfert copie le tampon et laisse l'original intact",
      "Il lève une erreur au moment du postMessage",
      "undefined — le tampon sous-jacent a été transféré (neutralisé) au worker, détachant la vue de main",
      "0 car les tampons transférés sont remplis de zéros sur place"
    ],
    "correctIndex": 2,
    "explanation": "Transférer un tampon le détache chez l'expéditeur, laissant buf[0] à undefined dans main.",
    "docUrl": "https://docs.deno.com/runtime/reference/web_platform_apis/",
    "topics": [
      "workers"
    ]
  },
  {
    "id": 821,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.get('PORT'));\n```\nexécuté avec `deno run --allow-env main.ts` et PORT=3000 dans le shell. Que s'imprime-t-il ?",
    "options": [
      "3000 comme nombre, analysé automatiquement",
      "undefined car les valeurs d'environnement ont besoin de --env-file",
      "'3000' — une chaîne depuis l'environnement",
      "PermissionDenied car --allow-env a besoin d'une liste de portée"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs d'environnement sont des chaînes, donc PORT se relit comme '3000' sous l'octroi env.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 822,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.get('SECRET') ?? 'unset');\n```\nexécuté avec `--allow-env=PORT` uniquement, SECRET non défini dans le shell. Que se passe-t-il ?",
    "options": [
      "'unset' s'imprime car les variables manquantes contournent la portée des permissions",
      "Il imprime le SECRET du shell quand même car la portée n'est que consultative",
      "Il imprime 'PORT' comme nom de repli",
      "PermissionDenied pour la lecture de SECRET — la portée ne couvre que PORT, donc le défaut ?? ne s'applique jamais"
    ],
    "correctIndex": 3,
    "explanation": "La portée limitée à PORT signifie que les lectures de SECRET sont refusées avant que le repli ?? puisse s'appliquer.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 823,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.has('MISSING'));\n```\navec --allow-env et MISSING non défini. Que s'imprime-t-il ?",
    "options": [
      "false",
      "undefined, car has() reflète le sentinel d'absence de get()",
      "Il lève NotFound pour les noms absents",
      "'' chaîne vide"
    ],
    "correctIndex": 0,
    "explanation": "has() répond directement à la présence, renvoyant false pour un nom non défini.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 824,
    "type": "practical",
    "question": "```ts\nDeno.env.set('X', '1');\nconsole.log(Deno.env.get('X'));\n```\nsous --allow-env. Que s'imprime-t-il ?",
    "options": [
      "undefined — set n'affecte que les processus fils",
      "'1' — set puis get au sein du processus",
      "Il lève une erreur car l'environnement est en lecture seule après le démarrage",
      "'X' — set stocke le nom, pas la valeur"
    ],
    "correctIndex": 1,
    "explanation": "set() écrit dans l'environnement du processus, donc le get() immédiat renvoie '1'.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 825,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof (Deno.env.get('PORT') ?? '8000'));\n```\navec PORT non défini et --allow-env. Que s'imprime-t-il ?",
    "options": [
      "'undefined' car ?? donne undefined lorsque get échoue",
      "'number' car deno analyse les défauts numériques",
      "'string' — le défaut de repli est aussi une chaîne",
      "Il lève NotFound avant que typeof puisse s'exécuter"
    ],
    "correctIndex": 2,
    "explanation": "Le repli de la recherche et les valeurs manquantes restent des chaînes/undefined, d'où le typeof 'string'.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 826,
    "type": "practical",
    "question": "```bash\nPORT=8080 deno run --allow-env main.ts\n```\noù main.ts journalise Deno.env.get('PORT'). Que s'imprime-t-il ?",
    "options": [
      "undefined — les affectations en ligne ont besoin d'un fichier .env",
      "Il ne s'imprime que dans les shells POSIX ; Deno ignore l'environnement en ligne",
      "PermissionDenied car les variables en ligne contournent --allow-env",
      "'8080' — l'affectation shell en ligne alimente l'environnement du processus Deno"
    ],
    "correctIndex": 3,
    "explanation": "Les affectations shell en ligne précèdent le programme et arrivent dans son environnement pour Deno.env.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 827,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.env.toObject().CI);\n```\nsous `--allow-env=CI` avec CI=true dans le shell. Que s'imprime-t-il ?",
    "options": [
      "'true' — toObject() reflète la variable portée sous cet octroi (les variables non portées peuvent être absentes selon l'octroi)",
      "undefined — toObject ignore entièrement les octrois portés",
      "PermissionDenied à l'appel même de toObject()",
      "'CI' — les clés sont renvoyées au lieu des valeurs"
    ],
    "correctIndex": 0,
    "explanation": "toObject() ne reflète que les variables exposées par l'octroi env, y compris CI sous cette portée.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 828,
    "type": "practical",
    "question": "```bash\ndeno run --env-file=.staging --allow-env main.ts\n```\noù .staging définit MODE=staging et main journalise Deno.env.get('MODE'). Que s'imprime-t-il ?",
    "options": [
      "undefined — --env-file n'affecte que deno task, pas deno run",
      "'staging' — les valeurs du fichier d'environnement sont chargées dans l'environnement du processus",
      "Il lève une erreur car .staging n'a pas de suffixe .env",
      "'MODE' car les fichiers ne chargent que les clés"
    ],
    "correctIndex": 1,
    "explanation": "--env-file=.staging charge les entrées de ce fichier, donc MODE se lit comme 'staging'.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 829,
    "type": "practical",
    "question": "```ts\nDeno.env.set('MODE', 'prod');\nconsole.log(Deno.env.get('MODE'));\n```\nsous `--allow-env=MODE`, MODE=dev dans le shell. Que s'imprime-t-il ?",
    "options": [
      "'dev' — les valeurs héritées du shell l'emportent sur set()",
      "Il lève une erreur car MODE a été porté en lecture seule",
      "'prod' — set remplace la valeur héritée du shell au sein du processus",
      "Les deux valeurs concaténées en 'devprod'"
    ],
    "correctIndex": 2,
    "explanation": "set() l'emporte au sein du processus sur la valeur shell héritée dev.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 830,
    "type": "practical",
    "question": "```bash\nDENO_DIR=/tmp/ci-cache deno cache main.ts\n```\nQu'est-ce que cela change ?",
    "options": [
      "Cela change automatiquement le répertoire de travail en /tmp/ci-cache",
      "Cela désactive le cache pour que les dépendances se re-téléchargent à chaque exécution",
      "C'est ignoré sauf si deno.json définit un champ dir",
      "Deno stocke/utilise son cache de modules sous /tmp/ci-cache pour cette exécution et les suivantes avec cet environnement"
    ],
    "correctIndex": 3,
    "explanation": "DENO_DIR redirige l'endroit où Deno conserve son cache, ici /tmp/ci-cache pour les opérations de cette exécution.",
    "docUrl": "https://docs.deno.com/runtime/reference/env_variables/",
    "topics": [
      "environment"
    ]
  },
  {
    "id": 831,
    "type": "practical",
    "question": "```ts\nconst x: string = 42;\nconsole.log(x);\n```\nexécuté avec un simple `deno run main.ts`. Que se passe-t-il ?",
    "options": [
      "Il imprime 42 car les types sont effacés sans vérification",
      "Il imprime '42' comme chaîne via une coercition à l'exécution",
      "Il imprime undefined car x est effacé avec son type",
      "La vérification de types échoue avant l'exécution (vérification par défaut à l'exécution) ; le programme n'imprime pas 42"
    ],
    "correctIndex": 3,
    "explanation": "La vérification par défaut à l'exécution fait échouer la construction avant que la valeur mal typée puisse s'exécuter ou s'imprimer.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 832,
    "type": "practical",
    "question": "```ts\nconst s: string = 42;\nconsole.log(s);\n```\nexécuté avec `deno run --no-check main.ts`. Que s'imprime-t-il ?",
    "options": [
      "42 — la vérification est sautée et la valeur s'exécute telle quelle",
      "Une erreur de type, car --no-check n'affecte que deno check",
      "'42' converti en chaîne par le vérificateur",
      "Il lève une erreur car --no-check interdit console.log de variables mal typées"
    ],
    "correctIndex": 0,
    "explanation": "Sauter la vérification laisse la valeur JavaScript 42 s'exécuter et s'imprimer malgré son annotation.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 833,
    "type": "practical",
    "question": "```ts\n// @ts-check\nlet v: string = 'a';\nv = 42;\n```\ndans add.js, puis `deno check add.js`. Que se passe-t-il ?",
    "options": [
      "Rien : les fichiers JS ne sont jamais vérifiés, même avec @ts-check",
      "Il signale une erreur de type sur la réaffectation — @ts-check fait entrer le fichier JS dans la vérification",
      "Il réécrit le fichier en supprimant @ts-check",
      "Il n'échoue que si --allow-all est aussi passé"
    ],
    "correctIndex": 1,
    "explanation": "@ts-check fait entrer un fichier JS dans la vérification, donc la réaffectation invalide est signalée.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 834,
    "type": "practical",
    "question": "```ts\n// @ts-expect-error\nconst x: string = 42;\nconsole.log('ran');\n```\nQue fait `deno check` avec ce fichier ?",
    "options": [
      "Il échoue avec 'unused @ts-expect-error directive' quoi qu'il arrive",
      "Il échoue car @ts-expect-error est interdit dans Deno",
      "Il réussit (aucune erreur) car la directive attend et supprime cette erreur précise",
      "Il supprime toutes les erreurs de tout le fichier"
    ],
    "correctIndex": 2,
    "explanation": "L'erreur attendue existe, donc la directive la supprime légitimement et la vérification réussit.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 835,
    "type": "practical",
    "question": "```ts\n// @ts-expect-error\nconst x: string = 'fine';\nconsole.log(x);\n```\npuis `deno check`. Que se passe-t-il ?",
    "options": [
      "Il réussit silencieusement, comme @ts-ignore le ferait",
      "Il produit une erreur uniquement à l'exécution, pas à la vérification",
      "Rien ne s'imprime car la ligne est supprimée",
      "Il produit une erreur : la directive est inutilisée car il n'y a aucune erreur à supprimer"
    ],
    "correctIndex": 3,
    "explanation": "Un @ts-expect-error inutilisé est lui-même une erreur car il n'y avait rien à supprimer.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 836,
    "type": "practical",
    "question": "```ts\nimport type { User } from './types.ts';\nconst u: User = { id: 1 };\nconsole.log(u.id);\n```\nQu'est-ce qui se charge à l'exécution pour types.ts ?",
    "options": [
      "Rien pour l'import de type — il est effacé ; seul le code de valeur s'exécute",
      "types.ts est exécuté pour ses effets de bord comme un import normal",
      "types.ts doit exister à l'exécution ou le programme ne se charge pas",
      "Il récupère types.ts sur le réseau comme déclarations"
    ],
    "correctIndex": 0,
    "explanation": "import type est entièrement effacé, donc types.ts ne contribue ni chargement ni effets de bord à l'exécution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 837,
    "type": "practical",
    "question": "```ts\nclass C { #secret = 42; reveal() { return this.#secret; } }\nconsole.log(new C().reveal());\n```\ndans un fichier .ts sous deno run. Que s'imprime-t-il ?",
    "options": [
      "Il lève une erreur car les champs privés ont besoin d'indicateurs --unstable",
      "42 — les champs #private sont du JS/TS standard et s'exécutent normalement",
      "undefined car #secret est une syntaxe uniquement de type",
      "Une erreur de type à la vérification à chaque exécution"
    ],
    "correctIndex": 1,
    "explanation": "Les champs #private sont des fonctionnalités JS/TS ordinaires qui s'exécutent normalement sous deno run.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 838,
    "type": "practical",
    "question": "```ts\nexport const cfg = { port: 8000 } as const;\ntype P = typeof cfg.port;\nconst p: P = 8000;\nconsole.log(p);\n```\nsous deno check. Comment p est-il traité ?",
    "options": [
      "Rejeté : P s'élargit en number et le littéral 8000 ne lui est pas assignable",
      "Rejeté parce que as const rend port en lecture seule et illisible",
      "Accepté : P est le type littéral 8000, grâce à l'assertion const",
      "Accepté uniquement avec --no-check"
    ],
    "correctIndex": 2,
    "explanation": "L'assertion const fixe le type littéral 8000, ce que l'affectation satisfait donc.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 839,
    "type": "practical",
    "question": "```ts\nclass P { constructor(private x: number) {} get() { return this.x; } }\nconsole.log(new P(3).get());\n```\nsous deno run. Que s'imprime-t-il ?",
    "options": [
      "Il lève une erreur car les propriétés de paramètre sont des violations de syntaxe effaçable",
      "undefined car les paramètres privés ne sont que des types",
      "Une erreur de vérification exigeant toujours des champs explicites",
      "3 — les propriétés de paramètre sont transpilées/émises par le pipeline TS de Deno"
    ],
    "correctIndex": 3,
    "explanation": "Les propriétés de paramètre sont transpilées en champs explicites plus affectation, donc get() renvoie 3.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 840,
    "type": "practical",
    "question": "```bash\ndeno check main.ts\n```\nalors que main.ts est valide mais importe './missing.ts'. Comportement de sortie ?",
    "options": [
      "Non nul : la vérification échoue à résoudre le module manquant, sans exécuter le programme",
      "Zéro, car la vérification ignore les imports",
      "Il exécute main.ts pour voir si l'import est réellement nécessaire",
      "Zéro avec un avertissement, car les imports manquants ne concernent que l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "Un import manquant fait échouer la résolution du graphe pendant la vérification, sortant avec un code non nul sans exécuter de code.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/typescript/",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 841,
    "type": "practical",
    "question": "```ts\nimport { assertEquals } from 'jsr:@std/assert@1';\n```\nQue configure le '@1' ?",
    "options": [
      "Une plage de versions majeures : le dernier 1.x de @std/assert satisfaisant cette majeure",
      "Un épinglage exact à la version 1.0.0 sans correctifs autorisés",
      "Le premier export de sous-chemin du package",
      "Un numéro de construction ignoré par le résolveur"
    ],
    "correctIndex": 0,
    "explanation": "@1 sélectionne la dernière version compatible au sein de la majeure 1, et non une version de correctif exacte unique.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 842,
    "type": "practical",
    "question": "```bash\ndeno publish --dry-run\n```\nQue fait-il ?",
    "options": [
      "Téléverse une version de test qui expire automatiquement dans une heure",
      "Exécute les vérifications de publication (type/lint/métadonnées/validation à blanc) sans rien téléverser",
      "Supprime la version du package de la configuration locale",
      "Imprime la page du registre npm du package"
    ],
    "correctIndex": 1,
    "explanation": "--dry-run effectue la validation de publication localement sans téléverser aucune version.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 843,
    "type": "practical",
    "question": "```json\n{ \"name\": \"@scope/pkg\", \"version\": \"0.1.0\" }\n```\nsans champ exports, puis `deno publish`. Que se passe-t-il ?",
    "options": [
      "Il publie avec main.ts deviné automatiquement comme point d'entrée",
      "Il publie tout le dossier comme exports",
      "La publication échoue à la validation car un package publiable doit déclarer ses exports",
      "Il ne produit une erreur qu'à l'import par les consommateurs, pas à la publication"
    ],
    "correctIndex": 2,
    "explanation": "Des exports manquants échouent à la validation car les consommateurs n'auraient aucun point d'entrée déclaré à importer.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 844,
    "type": "practical",
    "question": "```ts\nimport { x } from './util';\n```\ndans un package préparé pour JSR (seul util.ts sur le disque). Résultat publication/vérification ?",
    "options": [
      "La publication le réécrit automatiquement en './util.ts'",
      "Les consommateurs JSR le résolvent à l'installation depuis leur cwd",
      "Il se publie très bien car JSR ajoute les extensions côté serveur",
      "Il échoue à la résolution : les spécificateurs relatifs ont besoin de l'extension explicite, et la publication JSR impose la validité du graphe"
    ],
    "correctIndex": 3,
    "explanation": "Un spécificateur relatif nu sans extension ne se résout pas, et la publication impose un graphe fermé valide.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 845,
    "type": "practical",
    "question": "```bash\ndeno add jsr:@std/async\n```\nQue met-il à jour dans un projet Deno neuf ?",
    "options": [
      "Les imports de deno.json (ou l'emplacement de spécificateur choisi) gagnent le mappage jsr:@std/async, et la résolution/le verrou suivent",
      "Il crée une entrée de dépendances dans package.json",
      "node_modules/@std/async est copié par npm",
      "Seul l'historique du shell enregistre la commande"
    ],
    "correctIndex": 0,
    "explanation": "deno add enregistre le spécificateur jsr: dans la configuration du projet pour le résolveur.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 846,
    "type": "practical",
    "question": "```ts\nimport { a } from 'jsr:@std/assert@0';\nimport { b } from 'jsr:@std/assert@1';\n```\nQu'est-ce qui se charge ?",
    "options": [
      "Une instance partagée unique, car le nom du package l'emporte sur la version",
      "Deux versions majeures comme instances de module séparées : les spécificateurs de plage majeure pour 0.x et 1.x se résolvent indépendamment",
      "Une erreur : deux versions d'un même package sont interdites",
      "Seul le premier import se charge ; le second y est dédupliqué"
    ],
    "correctIndex": 1,
    "explanation": "Des plages majeures différentes se résolvent comme versions et instances de module séparées dans un même programme.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 847,
    "type": "practical",
    "question": "```bash\ndeno publish\n```\nsur un package dont les exports ont des types complexes lents/inférés. Que se passe-t-il ?",
    "options": [
      "Il publie plus vite car les types inférés se téléversent plus tôt",
      "Il convertit automatiquement les types en any",
      "La publication échoue/signale les erreurs de types lents, exigeant des annotations de type explicites sur les exports",
      "JSR stocke le package mais supprime ses types pour les consommateurs"
    ],
    "correctIndex": 2,
    "explanation": "Les exports à types lents échouent aux vérifications de publication tant que des annotations explicites ne rendent pas leurs types rapides et nommables.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 848,
    "type": "practical",
    "question": "```ts\nconst data = await Deno.readTextFile('./data.txt');\n```\nau niveau supérieur d'un package publié, lisant un fichier relatif au dépôt. En tant qu'import consommateur JSR, quel est le problème ?",
    "options": [
      "JSR intègre data.txt dans le cache du consommateur automatiquement",
      "Cela fonctionne car JSR réécrit les chemins relatifs en URL de package",
      "Les awaits de niveau supérieur sont entièrement interdits dans les packages publiés",
      "Le code de niveau supérieur s'exécute dans le contexte/cwd et les permissions du consommateur, donc les lectures relatives au dépôt se cassent ou sont refusées pour les consommateurs"
    ],
    "correctIndex": 3,
    "explanation": "Une lecture relative au dépôt au moment de l'import s'exécute dans le cwd/les permissions du consommateur, donc elle se casse en bibliothèque.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 849,
    "type": "practical",
    "question": "```json\n{ \"name\": \"@scope/pkg\", \"version\": \"1.0.0\", \"exports\": { \".\": \"./mod.ts\" } }\n```\nUn consommateur fait `import { x } from 'jsr:@scope/pkg'`. Qu'est-ce qui se charge ?",
    "options": [
      "mod.ts via l'export '.' du package — le point d'entrée public déclaré",
      "Le champ main de package.json du dépôt",
      "Le plus gros fichier .ts à la racine du package",
      "N'importe quel fichier nommé par le consommateur après le spécificateur sans barre oblique"
    ],
    "correctIndex": 0,
    "explanation": "L'export '.' nomme mod.ts comme point d'entrée du package, que l'import nu à portée charge.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 850,
    "type": "practical",
    "question": "```bash\ndeno publish --dry-run\n```\ndans un package auquel manque le champ exports. Quel est le comportement de sortie ?",
    "options": [
      "Il réussit et imprime une URL d'aperçu pour le package hypothétique",
      "Il signale le problème d'exports manquants/invalides pendant la validation sans rien téléverser",
      "Il ajoute silencieusement un champ exports par défaut pour l'exécution à blanc",
      "Il téléverse quand même car le dry-run saute la validation"
    ],
    "correctIndex": 1,
    "explanation": "La validation signale le problème d'exports manquants aussi en dry-run, sans rien téléverser.",
    "docUrl": "https://docs.deno.com/runtime/packages/",
    "topics": [
      "jsr-publishing"
    ]
  },
  {
    "id": 851,
    "type": "practical",
    "question": "```bash\ndeno run --inspect-brk --allow-read main.ts\n```\nQue se passe-t-il au démarrage ?",
    "options": [
      "Le programme s'exécute normalement et DevTools peut s'y attacher plus tard",
      "L'exécution se met en pause avant le code utilisateur jusqu'à l'attachement d'un débogueur (le point de terminaison de l'inspecteur est imprimé pour DevTools)",
      "Il échoue car --inspect-brk ne peut pas se combiner avec --allow-read",
      "Il imprime la couverture et sort sans exécuter main.ts"
    ],
    "correctIndex": 1,
    "explanation": "--inspect-brk s'arrête au démarrage jusqu'à l'attachement d'un débogueur, avant l'exécution de main.ts.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 852,
    "type": "practical",
    "question": "```bash\ndeno test --coverage\n```\npuis `deno coverage`. À quoi sert la seconde commande ?",
    "options": [
      "À réexécuter les tests avec des seuils de couverture",
      "À supprimer les fichiers de données brutes de couverture",
      "À rendre la couverture collectée par l'exécution de test en un rapport humain/CI",
      "À téléverser la couverture vers un service hébergé automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "deno coverage rend les données brutes collectées dans le rapport qui suit l'exécution de test.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 853,
    "type": "practical",
    "question": "```ts\n// failing assertion inside util.ts:12, called from main.ts:3\n```\nLa trace de pile pointe util.ts ligne 12. Que vous dit cela ?",
    "options": [
      "Le bug est nécessairement dans main.ts car les traces blâment toujours les appelants",
      "util.ts ligne 12 est du JS transpilé sans rapport avec la source sur le disque",
      "Les traces dans Deno n'incluent jamais de frames d'appelants",
      "Le code qui lève vit dans util.ts ; main.ts:3 est la frame de l'appelant — les deux apparaissent dans une trace complète"
    ],
    "correctIndex": 3,
    "explanation": "La frame du haut localise le throw dans util.ts, tandis que main.ts:3 est conservé comme son appelant.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 854,
    "type": "practical",
    "question": "```bash\ndeno cache --reload=false main.ts\n```\naprès vidage du cache hors ligne, avec un import distant. Quel diagnostic aide en premier ?",
    "options": [
      "deno info (graphe de modules/état du cache) pour confirmer ce qui manque puis restaurer le réseau/cache avant d'attendre un chargement",
      "deno publish pour re-téléverser la dépendance",
      "deno fmt pour réparer le spécificateur d'import",
      "Réexécuter avec --allow-all pour contourner les restrictions réseau"
    ],
    "correctIndex": 0,
    "explanation": "deno info montre ce dont le graphe a besoin et où en est le cache avant d'incriminer les spécificateurs.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 855,
    "type": "practical",
    "question": "```bash\ndeno coverage --lcov ./cov.lcov\n```\naprès `deno test --coverage`. Le fichier .lcov sert à quoi ?",
    "options": [
      "À Deno lui-même pour réexécuter les tests depuis les données de couverture",
      "À la CI/outillage qui consomme les rapports de couverture au format lcov (champs de téléversement, badges, portes)",
      "Au vérificateur de types pour sauter les fichiers couverts à la prochaine exécution",
      "Aux navigateurs pour l'ouvrir directement comme page HTML de couverture"
    ],
    "correctIndex": 1,
    "explanation": "Un rapport lcov est une couverture consommable par machine pour les téléversements CI, les portes et les tableaux de bord.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 856,
    "type": "practical",
    "question": "```bash\ndeno run --inspect=127.0.0.1:9229 main.ts\n```\nQue choisit l'indicateur ?",
    "options": [
      "Uniquement le port du débogueur pour les workers, pas le thread principal",
      "Un port de sortie de couverture au lieu d'un inspecteur",
      "L'adresse/port d'écoute de l'inspecteur auquel DevTools se connecte (boucle locale 9229 ici)",
      "Il désactive l'inspecteur et imprime un faux point de terminaison"
    ],
    "correctIndex": 2,
    "explanation": "La forme d'indicateur fixe l'écouteur de l'inspecteur sur le port 9229 en boucle locale pour DevTools.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 857,
    "type": "practical",
    "question": "```ts\nDeno.test('x', () => { /* breakpoint set inside callback */ });\n```\nsous une session de débogage Deno VS Code. Quand le point d'arrêt s'arrête-t-il ?",
    "options": [
      "Uniquement après la fin de tous les tests, en post-mortem",
      "Jamais, car les tests ne peuvent pas être débogués",
      "Uniquement si le fichier de test est aussi le point d'entrée",
      "Lorsque ce callback de test s'exécute pendant l'exécution des tests, mettant la session en pause là"
    ],
    "correctIndex": 3,
    "explanation": "Les points d'arrêt du débogueur dans les callbacks de test se déclenchent lorsque Deno.test exécute ce callback pendant l'exécution.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 858,
    "type": "practical",
    "question": "```bash\ntwo workers spawn while debugging with --inspect\n```\nDans chrome://inspect, vous attendez…",
    "options": [
      "Des cibles/sessions séparées pour les workers aux côtés de la cible principale, pour que chacun puisse être inspecté",
      "Une seule cible au total, partagée par tous les threads sans séparation",
      "Aucune cible worker sauf si --inspect-brk a été utilisé",
      "Des cibles worker uniquement après leur appel à postMessage"
    ],
    "correctIndex": 0,
    "explanation": "Chaque worker obtient sa propre cible d'inspection dans chrome://inspect aux côtés de la cible principale.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 859,
    "type": "practical",
    "question": "```bash\ndeno test --coverage=./cov --clean\n```\nQue fait --clean pour l'exécution de couverture ?",
    "options": [
      "Supprime les fichiers de test après leur exécution",
      "Efface les données de couverture précédentes dans l'emplacement de sortie avant de collecter des résultats neufs",
      "Supprime le cache de modules pour forcer les re-téléchargements",
      "Saute les tests qui ont réussi à l'exécution précédente"
    ],
    "correctIndex": 1,
    "explanation": "--clean essuie la sortie de couverture périmée pour que les données de la nouvelle exécution partent d'une ardoise vierge.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 860,
    "type": "practical",
    "question": "```ts\nconsole.log('handler hit');\nreturn new Response('ok');\n```\ndans un handler Deno.serve qui ne journalise rien sur une requête. Cause probable ?",
    "options": [
      "console.log est désactivé dans les handlers dans Deno",
      "Les requêtes contournent les handlers lorsqu'elles réussissent",
      "Ce chemin de code du handler n'est pas celui qui sert la requête (branche de route fausse/manquante), ou la sortie est tamponnée ailleurs — l'instruction de journal ne s'exécute tout simplement pas pour cette requête",
      "La journalisation exige --allow-hrtime dans Deno.serve"
    ],
    "correctIndex": 2,
    "explanation": "Rien de journalisé signifie que cette ligne de journal ne s'est jamais exécutée pour la requête, pointant vers le routage du handler.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/debugging/",
    "topics": [
      "debugging-and-coverage"
    ]
  },
  {
    "id": 861,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.args);\n```\nexécuté comme `deno run main.ts a b`. Que s'imprime-t-il ?",
    "options": [
      "`[ 'main.ts', 'a', 'b' ]` incluant le nom du script",
      "`[]` car les args ont d'abord besoin d'une bibliothèque d'analyse",
      "`[ 'a', 'b' ]` — les arguments positionnels après le script atterrissent dans Deno.args",
      "Il lève une erreur car Deno.args exige --allow-env"
    ],
    "correctIndex": 2,
    "explanation": "Les arguments après le nom du script remplissent Deno.args dans l'ordre, sans le nom du script lui-même.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 862,
    "type": "practical",
    "question": "```ts\nconsole.log('hi');\nDeno.exit(3);\nconsole.log('bye');\n```\nLa sortie et le code de sortie sont quoi ?",
    "options": [
      "Imprime 'hi' et 'bye', puis sort avec 3 à la terminaison naturelle",
      "N'imprime rien et sort avec 0 car exit vide le stdout",
      "Il lève une exception au lieu de sortir",
      "Imprime 'hi', sort avec le code 3, et 'bye' ne s'imprime jamais"
    ],
    "correctIndex": 3,
    "explanation": "exit(3) termine immédiatement avec le code 3, donc la ligne de journal suivante ne s'exécute jamais.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 863,
    "type": "practical",
    "question": "```ts\nconst out = await new Deno.Command('echo', { args: ['hi'] }).output();\nconsole.log(new TextDecoder().decode(out.stdout).trim());\n```\nsous --allow-run. Que s'imprime-t-il ?",
    "options": [
      "hi",
      "echo hi incluant le mot echo comme sortie du programme",
      "undefined car output() ne renvoie qu'un code de sortie",
      "Il lève une erreur car stdout est un flux, pas des octets"
    ],
    "correctIndex": 0,
    "explanation": "output() capture les octets stdout d'echo, qui se décodent et se rognent en simplement 'hi'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 864,
    "type": "practical",
    "question": "```ts\nconsole.log(import.meta.main);\n```\ndans le fichier d'entrée, et la même expression dans un helper qu'il importe. Que s'imprime-t-il ?",
    "options": [
      "false dans les deux, car main ne s'applique qu'aux workers",
      "true dans l'entrée, false dans le helper",
      "true dans les deux, car tout le graphe partage le statut d'entrée",
      "undefined dans les deux sauf affectation manuelle"
    ],
    "correctIndex": 1,
    "explanation": "Seul le module d'entrée voit import.meta.main true ; les helpers importés voient false.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 865,
    "type": "practical",
    "question": "```ts\nsetInterval(() => console.log('tick'), 60000);\nconsole.log('setup done');\n```\nQue se passe-t-il après la fin du code de niveau supérieur ?",
    "options": [
      "Le processus sort immédiatement après 'setup done'",
      "Il sort avec une erreur à propos de l'intervalle non effacé",
      "'setup done' s'imprime mais le processus reste vivant (l'intervalle actif garde la boucle en marche, journalisant 'tick' chaque minute)",
      "L'intervalle est effacé automatiquement à la fin du code de niveau supérieur"
    ],
    "correctIndex": 2,
    "explanation": "Un intervalle actif est un travail en attente qui garde la boucle (et le processus) en marche indéfiniment.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 866,
    "type": "practical",
    "question": "```ts\nconsole.log(Deno.version.deno.split('.')[0]);\n```\nsur Deno 2.x. Que s'imprime-t-il ?",
    "options": [
      "2 comme nombre sans guillemets",
      "'deno' — le premier segment pointé du nom",
      "Il lève une erreur car version.deno est un objet",
      "'2' — le segment de version majeure comme chaîne"
    ],
    "correctIndex": 3,
    "explanation": "Découper la chaîne de version au premier point donne la version majeure '2'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 867,
    "type": "practical",
    "question": "```ts\nconst cmd = new Deno.Command('echo', { args: ['hi'] });\nconst out = await cmd.output();\nconsole.log(out.code, out.success);\n```\nQue s'imprime-t-il ?",
    "options": [
      "`0 true` — code de sortie zéro et success true pour un echo propre",
      "`undefined undefined` car output() cache le statut",
      "`1 false` car echo est introuvable dans Deno",
      "Il lève une erreur car Command a besoin de node:child_process à la place"
    ],
    "correctIndex": 0,
    "explanation": "Un echo réussi rapporte le code 0 et success true via l'objet de sortie de Command.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 868,
    "type": "practical",
    "question": "```ts\nDeno.serve(() => new Response('ok'));\nconsole.log('serving');\n```\navec --allow-net. Quand ce processus se termine-t-il ?",
    "options": [
      "Il sort juste après l'impression de 'serving' car le code de niveau supérieur a pris fin",
      "Il continue de tourner comme serveur jusqu'à être tué/arrêté ; le serveur en écoute est un travail en attente qui garde la boucle vivante",
      "Il sort à la fin de la première requête",
      "Il sort après un tour de boucle d'événements sans requêtes"
    ],
    "correctIndex": 1,
    "explanation": "Le serveur en écoute compte comme travail en attente, donc le processus sert jusqu'à son arrêt externe.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 869,
    "type": "practical",
    "question": "```ts\nconsole.log(typeof Deno.exit);\n```\nQue s'imprime-t-il ?",
    "options": [
      "'object' car Deno.exit est lui-même un espace de noms",
      "'undefined' jusqu'au passage d'un indicateur unstable",
      "'function' — exit est un appelable sur l'espace de noms Deno",
      "Il lève PermissionDenied sous les indicateurs par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Deno.exit est une fonction appelable ordinaire sur l'objet espace de noms.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 870,
    "type": "practical",
    "question": "```ts\nconst p = await new Deno.Command('false').output();\nconsole.log(p.code, p.success);\n```\nQue s'imprime-t-il ?",
    "options": [
      "Il lève une erreur car output() rejette sur les sorties non nulles",
      "`0 true` car false est traité comme un no-op",
      "`undefined false` car les codes sont cachés",
      "`1 false` — le code de la commande en échec remonte sans que output() lève"
    ],
    "correctIndex": 3,
    "explanation": "Une commande en échec fait remonter le code 1 et success false via output() au lieu de lever.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/security/",
    "topics": [
      "runtime-core"
    ]
  },
  {
    "id": 871,
    "type": "practical",
    "question": "```bash\ndeno eval \"1+2\"\n```\nQue s'imprime-t-il ?",
    "options": [
      "'1+2' répété littéralement sans évaluation",
      "Une erreur car eval a besoin d'un argument de fichier",
      "Rien, car eval n'exécute que les instructions à effets de bord",
      "3 — l'expression est évaluée et sa valeur imprimée"
    ],
    "correctIndex": 3,
    "explanation": "eval évalue l'expression 1+2 et imprime sa valeur, 3.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 872,
    "type": "practical",
    "question": "```bash\ndeno cache main.ts\n```\navant le déploiement. Qu'est-ce que cela accomplit ?",
    "options": [
      "Récupère/vérifie en types le graphe de main.ts dans le cache pour que les exécutions ultérieures/démarrages hors ligne le réutilisent, sans exécuter main.ts",
      "Exécute main.ts une fois et jette sa sortie",
      "Compile main.ts en un binaire nommé main",
      "Supprime les entrées de cache périmées de plus d'un jour"
    ],
    "correctIndex": 0,
    "explanation": "Le cache pré-récupère et vérifie le graphe pour que les déploiements et démarrages à froid n'exigent aucun téléchargement.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 873,
    "type": "practical",
    "question": "```bash\ndeno run --allow-net server.ts --port 9000\n```\nLe programme lit 9000 depuis…",
    "options": [
      "Le champ server.port de deno.json créé automatiquement par --port",
      "Deno.args (tout ce qui suit le nom du script est des arguments du programme, analysés par le programme lui-même)",
      "La valeur de l'indicateur --allow-net, qui fait aussi office de port",
      "La variable d'environnement PORT définie par deno run depuis --port"
    ],
    "correctIndex": 1,
    "explanation": "Les jetons après server.ts sont des arguments du programme, donc l'application elle-même analyse le port depuis Deno.args.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 874,
    "type": "practical",
    "question": "```bash\ndeno check main.ts\n```\nsort avec 1 à cause d'une erreur de type. `deno run main.ts` sur le même fichier ferait…",
    "options": [
      "S'exécuter très bien car run ne vérifie jamais les types",
      "N'exécuter que les instructions avant la ligne d'erreur",
      "Échouer aussi à sa vérification de types par défaut avant exécution (sauf avec --no-check), donc ne pas exécuter le code fautif",
      "Inviter à corriger l'erreur de type de façon interactive"
    ],
    "correctIndex": 2,
    "explanation": "Run vérifie aussi les types par défaut, donc la même erreur de type bloque l'exécution sans --no-check.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 875,
    "type": "practical",
    "question": "```bash\ndeno init my-app\n```\ncrée my-app contenant typiquement…",
    "options": [
      "Un package-lock.json et un arbre node_modules",
      "Uniquement un dossier vide avec un répertoire .git",
      "Un binaire compilé prêt à expédier",
      "Un fichier d'entrée de départ (main.ts) et une configuration deno.json (le contenu d'échafaudage peut varier selon le modèle/la version)"
    ],
    "correctIndex": 3,
    "explanation": "init dépose les fichiers de départ conventionnels comme main.ts et deno.json.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 876,
    "type": "practical",
    "question": "```bash\ndeno compile --output app main.ts\n```\npuis l'exécution de ./app sur une machine sans Deno. Que se passe-t-il ?",
    "options": [
      "L'exécutable autonome s'exécute (il embarque le runtime/script), sous réserve des permissions intégrées à l'invocation de compilation",
      "Il échoue en demandant d'abord d'installer Deno",
      "Il ouvre main.ts dans un éditeur car la source est requise",
      "Il télécharge Deno automatiquement à la première exécution"
    ],
    "correctIndex": 0,
    "explanation": "Un binaire compilé embarque Deno, donc il s'exécute sur des machines sans installation de Deno.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 877,
    "type": "practical",
    "question": "```bash\ndeno test --no-check\n```\nsaute…",
    "options": [
      "L'exécution des tests dont les noms contiennent 'check'",
      "La vérification de types des fichiers de test, exécutant directement les tests transpilés",
      "Les invites de permission pendant les tests",
      "Les motifs de découverte des fichiers _test"
    ],
    "correctIndex": 1,
    "explanation": "--no-check saute la vérification de types pour l'exécution des tests, exécutant directement les tests transpilés.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 878,
    "type": "practical",
    "question": "```bash\ndeno --version\n```\nimprime les versions de…",
    "options": [
      "Uniquement la version de la CLI deno, en une ligne",
      "Chaque dépendance dans deno.lock",
      "deno lui-même plus les versions groupées de V8 et TypeScript",
      "Le noyau du système d'exploitation et le modèle de CPU"
    ],
    "correctIndex": 2,
    "explanation": "--version rapporte les versions deno, V8 et TypeScript groupées dans cette installation.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 879,
    "type": "practical",
    "question": "```bash\ndeno install --global -n greet https://example.com/greet.ts\n```\npuis taper `greet hello` dans un shell fait quoi ?",
    "options": [
      "Exécute la tâche greet du dépôt depuis deno.json",
      "Télécharge greet.ts dans le cwd et l'exécute une fois",
      "Produit une erreur car les installations globales exigent des champs bin dans package.json",
      "Exécute le script greet installé comme la commande `greet` avec 'hello' comme argument"
    ],
    "correctIndex": 3,
    "explanation": "L'installation globale enregistre 'greet' sur le PATH, donc son invocation exécute le script avec ses arguments.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 880,
    "type": "practical",
    "question": "```bash\ndeno upgrade\n```\nexécuté par un utilisateur dont DENO_DIR est en lecture seule. Quel est le résultat ?",
    "options": [
      "Il échoue à y écrire le nouveau binaire/cache et signale une erreur IO/permission au lieu de réussir en silence",
      "Il met à jour quand même en retombant sur le cwd",
      "Il met partiellement à jour et marque deno.json comme cassé",
      "Il réussit car les mises à jour ignorent entièrement DENO_DIR"
    ],
    "correctIndex": 0,
    "explanation": "Écrire le binaire mis à jour dans un DENO_DIR en lecture seule échoue avec une erreur de permission/IO.",
    "docUrl": "https://docs.deno.com/runtime/reference/cli/",
    "topics": [
      "cli-tooling"
    ]
  },
  {
    "id": 881,
    "type": "practical",
    "question": "```bash\ndeno add jsr:@std/fs\n```\ndans un projet neuf. Qu'est-ce qui se met à jour ?",
    "options": [
      "Les imports de deno.json gagnent un mappage @std/fs vers le spécificateur jsr: (avec la résolution du verrou qui suit)",
      "package.json gagne une entrée de dépendances",
      "node_modules/@std/fs est extrait par npm",
      "Un dossier vendor/ est créé immédiatement"
    ],
    "correctIndex": 0,
    "explanation": "deno add écrit le mappage jsr: @std/fs dans les imports de deno.json pour la résolution ultérieure.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 882,
    "type": "practical",
    "question": "```ts\nimport { assertEquals } from '@std/assert';\n```\navec l'import map `@std/assert -> jsr:@std/assert@1` et le lockfile épinglant 1.0.5, sur un clone neuf. Quelle version se résout ?",
    "options": [
      "La dernière @std/assert (toute majeure) d'aujourd'hui",
      "1.0.5 depuis le lockfile, au sein de la plage majeure @1",
      "1.0.0 exactement, ignorant le lockfile",
      "Il produit une erreur tant que deno add n'est pas réexécuté sur le clone"
    ],
    "correctIndex": 1,
    "explanation": "L'épinglage exact 1.0.5 du lockfile l'emporte au sein de la plage majeure @1 de l'import map sur un clone neuf.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 883,
    "type": "practical",
    "question": "```bash\n# network unavailable, deps previously cached\ndeno run main.ts\n```\nQue se passe-t-il si tout le graphe est en cache ?",
    "options": [
      "Il échoue car les exécutions revalident toujours les modules distants",
      "Il invite à exécuter deno vendor en condition préalable",
      "Il s'exécute depuis le cache sans réseau, pourvu qu'aucun rechargement/re-récupération ne soit déclenché",
      "Il bascule silencieusement vers les copies de node_modules"
    ],
    "correctIndex": 2,
    "explanation": "Un graphe entièrement en cache s'exécute hors ligne car aucune récupération n'est nécessaire pour les modules déjà en cache.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 884,
    "type": "practical",
    "question": "```ts\nimport React from 'react';\n```\navec l'import map `'react' -> 'npm:react@18'`. Qu'est-ce qui se charge ?",
    "options": [
      "Un package de registre inexistant littéralement nommé react depuis JSR",
      "Le fichier local ./react.ts dans le dossier de l'importeur",
      "Il échoue car le nu 'react' est interdit sans package.json",
      "Le package npm React 18 via la compatibilité npm de Deno, mis en cache/matérialisé selon les réglages nodeModules"
    ],
    "correctIndex": 3,
    "explanation": "L'import map réécrit le nu 'react' vers la cible npm:react@18 que Deno charge ensuite.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 885,
    "type": "practical",
    "question": "```bash\n# deno.lock hand-edited to a bogus hash\ndeno run main.ts\n```\nQue se passe-t-il typiquement ensuite ?",
    "options": [
      "La résolution/vérification d'intégrité échoue (ou le verrou est réparé/rejeté) plutôt que de faire silencieusement confiance à l'entrée altérée",
      "Deno exécute les octets en cache et réécrit le hash pour y correspondre silencieusement",
      "Rien ne change car les hashes ne sont jamais vérifiés",
      "deno.json est régénéré depuis le lockfile"
    ],
    "correctIndex": 0,
    "explanation": "Un faux hash casse la vérification d'intégrité ou la réparation du verrou au lieu d'être cru silencieusement.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 886,
    "type": "practical",
    "question": "```bash\ndeno vendor\n```\npuis l'exécution avec la configuration vendored. Sur quoi l'application repose-t-elle ?",
    "options": [
      "Uniquement sur le cache global de Deno, comme avant",
      "Les copies locales vendor/ des dépendances au lieu du cache distant/réseau pour ces modules",
      "Un serveur de registre local en marche",
      "Les résolutions de package-lock.json"
    ],
    "correctIndex": 1,
    "explanation": "Les exécutions vendored lisent le source des dépendances depuis les copies vendor/ plutôt que le cache distant.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 887,
    "type": "practical",
    "question": "```ts\nimport { x } from 'jsr:@std/assert@1';\n```\naprès `deno cache --reload=jsr:@std/assert@1`. Qu'a-t-on rafraîchi ?",
    "options": [
      "Tout le cache DENO_DIR a été essuyé",
      "Les imports de deno.json ont été réécrits vers une nouvelle majeure",
      "Le contenu distant en cache de ce spécificateur a été re-récupéré, mettant à jour le cache (et l'intégrité du verrou si le contenu a changé)",
      "Tous les packages JSR ont été mis à jour vers les dernières majeures"
    ],
    "correctIndex": 2,
    "explanation": "Recharger un spécificateur re-récupère son contenu et rafraîchit la copie en cache et l'enregistrement d'intégrité.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 888,
    "type": "practical",
    "question": "```bash\ndeno remove jsr:@std/assert\n```\ndans un projet dont les imports de deno.json mappent '@std/assert' vers jsr. Qu'advient-il de cette entrée ?",
    "options": [
      "Elle reste, car remove ne touche que package.json",
      "L'entrée devient un placeholder de commentaire dans deno.jsonc",
      "deno.lock est entièrement supprimé en effet de bord",
      "L'entrée d'import-map du package retiré est supprimée (et le verrou élagué à la prochaine résolution)"
    ],
    "correctIndex": 3,
    "explanation": "remove élague le package de l'import map, donc son entrée de mappage disparaît.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 889,
    "type": "practical",
    "question": "```ts\nimport { join } from 'jsr:@std/path/join';\nconsole.log(join('a', 'b'));\n```\nQue s'imprime-t-il (avec le package disponible) ?",
    "options": [
      "'a/b' sur POSIX — le module path joint avec le séparateur de la plateforme",
      "'ab' concaténé sans séparateur",
      "'a\\\\b' forciblement sur chaque plateforme",
      "Il imprime la chaîne du spécificateur au lieu de joindre"
    ],
    "correctIndex": 0,
    "explanation": "Le join d'@std/path insère le séparateur POSIX, produisant 'a/b' depuis 'a' et 'b'.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 890,
    "type": "practical",
    "question": "```bash\n# same specifier, remote content changed, lockfile present\ndeno run main.ts\n```\nComment Deno réagit-il aux octets modifiés ?",
    "options": [
      "Il exécute le nouveau contenu et met à jour les hashes discrètement",
      "La vérification d'intégrité contre les hashes de deno.lock échoue plutôt que d'exécuter silencieusement le contenu modifié",
      "Il retombe indéfiniment sur la copie précédente en cache",
      "Il supprime automatiquement deno.lock et se résout à nouveau"
    ],
    "correctIndex": 1,
    "explanation": "Des octets modifiés échouent au contrôle d'intégrité du lockfile au lieu d'être exécutés sans être remarqués.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/modules/",
    "topics": [
      "dependency-management"
    ]
  },
  {
    "id": 891,
    "type": "practical",
    "question": "```json\n{ \"workspace\": { \"members\": [\"./packages/*\"] } }\n```\navec packages/a et packages/b ayant chacun un deno.json. `deno info` à la racine voit…",
    "options": [
      "Uniquement packages/a, le premier résultat du glob",
      "packages/a et packages/b tous deux comme membres de l'espace de travail avec leurs configurations",
      "Aucun membre tant que deno init ne s'exécute pas dans chacun",
      "Chaque fichier .ts sous packages/ comme membre séparé"
    ],
    "correctIndex": 1,
    "explanation": "Le glob correspond aux deux dossiers membres et leurs fichiers deno.json deviennent membres de l'espace de travail à la racine.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 892,
    "type": "practical",
    "question": "```ts\nimport { b } from 'jsr:@scope/b';\n```\ndans packages/a, où packages/b est un membre d'espace de travail nommé @scope/b. La résolution utilise…",
    "options": [
      "La copie JSR publiée de @scope/b récupérée sur le réseau",
      "Un fichier relatif packages/b.ts deviné depuis le nom",
      "Le membre local packages/b (via la résolution d'espace de travail), et non une copie de registre téléchargée",
      "Il échoue car les membres ne peuvent pas s'importer entre eux"
    ],
    "correctIndex": 2,
    "explanation": "La résolution d'espace de travail mappe @scope/b vers le membre local packages/b au lieu du registre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 893,
    "type": "practical",
    "question": "```bash\ndeno test\n```\nà la racine de l'espace de travail découvre…",
    "options": [
      "Uniquement les fichiers de test physiquement dans le dossier racine",
      "Uniquement les tests du premier membre",
      "Rien, car le test doit toujours s'exécuter par membre",
      "Les tests des membres de l'espace de travail (selon les fichiers de chaque membre), exécutés sous la résolution racine partagée"
    ],
    "correctIndex": 3,
    "explanation": "deno test à la racine découvre les fichiers de test des membres de l'espace de travail sous résolution partagée.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 894,
    "type": "practical",
    "question": "```json\n// member deno.json\n{ \"fmt\": { \"lineWidth\": 100 } }\n```\nalors que la racine définit 80. `deno fmt` dans le membre utilise…",
    "options": [
      "100 — la configuration plus proche du membre remplace la racine pour ses fichiers",
      "80 — la configuration racine l'emporte toujours dans les espaces de travail",
      "Il produit une erreur sur des largeurs contradictoires",
      "Les deux largeurs dans une moyenne fusionnée"
    ],
    "correctIndex": 0,
    "explanation": "Le deno.json plus proche du membre régit ses fichiers, donc sa lineWidth 100 remplace le 80 de la racine.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 895,
    "type": "practical",
    "question": "```bash\n# inside member packages/foo\ndeno add jsr:@std/fs\n```\noù la dépendance atterrit dans le lockfile partagé. La mise à jour du verrou atterrit dans…",
    "options": [
      "packages/foo/deno.lock, privé à ce membre",
      "Le deno.lock racine de l'espace de travail, partagé par tous les membres",
      "Un nouveau lockfile dans DENO_DIR pour ce membre seul",
      "deno.json lui-même, remplaçant les imports"
    ],
    "correctIndex": 1,
    "explanation": "La résolution partagée écrit les mises à jour du verrou dans le deno.lock racine unique pour tout l'espace de travail.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 896,
    "type": "practical",
    "question": "```bash\ndeno task build\n```\ndans le dossier d'un membre d'espace de travail avec ses propres tâches. Qu'est-ce qui s'exécute ?",
    "options": [
      "Toujours la tâche build de la racine quel que soit le cwd",
      "Les deux tâches séquentiellement, membre puis racine",
      "La tâche build de ce membre (configuration du membre le plus proche), plutôt qu'une tâche racine du même nom",
      "Il produit une erreur car les tâches ne peuvent pas s'exécuter dans les membres"
    ],
    "correctIndex": 2,
    "explanation": "La configuration du membre le plus proche fournit la tâche, donc sa propre tâche build s'exécute depuis l'intérieur du membre.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 897,
    "type": "practical",
    "question": "```json\n{ \"workspace\": { \"members\": [\"./packages/*\"] } }\n```\npuis l'ajout d'un nouveau dossier packages/newpkg avec deno.json. Quand est-il membre ?",
    "options": [
      "Uniquement après réexécution de deno init à la racine",
      "Jamais tant que le glob n'est pas réécrit pour le nommer explicitement",
      "Uniquement après l'enregistrement par deno publish",
      "Dès qu'il correspond au glob et a un deno.json membre valide, Deno le traite comme membre lors des exécutions suivantes depuis la racine"
    ],
    "correctIndex": 3,
    "explanation": "Un dossier correspondant avec un deno.json membre valide rejoint l'espace de travail globé lors des exécutions ultérieures.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 898,
    "type": "practical",
    "question": "```bash\ndeno publish\n```\ndans un membre d'espace de travail. Qu'est-ce qui se publie ?",
    "options": [
      "Ce package membre (son propre nom/version/exports), et non tout l'espace de travail à la fois",
      "Chaque membre de l'espace de travail comme une seule version",
      "Uniquement le package racine, ignorant le membre",
      "Il refuse car la publication n'existe qu'à la racine"
    ],
    "correctIndex": 0,
    "explanation": "La publication agit sur le nom, la version et les exports du package membre courant, et non sur tout l'espace de travail.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 899,
    "type": "practical",
    "question": "```ts\nimport { x } from '@scope/b/sub';\n```\noù le membre @scope/b déclare exports { './sub': './src/sub.ts' }. Qu'est-ce qui se charge ?",
    "options": [
      "N'importe quel fichier littéralement nommé sub.ts sous packages/b",
      "./src/sub.ts dans packages/b via la carte exports du membre",
      "L'export racine du membre, car les sous-chemins sont ignorés localement",
      "Il échoue car les exports de sous-chemin ne fonctionnent que depuis JSR"
    ],
    "correctIndex": 1,
    "explanation": "Les imports de sous-chemin se résolvent via la carte exports du membre vers son entrée src/sub.ts.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  },
  {
    "id": 900,
    "type": "practical",
    "question": "```bash\n# single app: main.ts at root, no packages/ folders\ndeno run main.ts\n```\nQuelle est la forme de projet correcte la plus simple ?",
    "options": [
      "Une racine d'espace de travail plus un package membre factice",
      "package.json avec des scripts au lieu de tout deno.json",
      "Un seul deno.json à la racine (aucun espace de travail nécessaire) configurant l'unique application",
      "Un dossier membre enveloppant main.ts sans raison"
    ],
    "correctIndex": 2,
    "explanation": "Un seul deno.json racine est la forme correcte la plus simple pour une application autonome unique.",
    "docUrl": "https://docs.deno.com/runtime/fundamentals/workspaces/",
    "topics": [
      "workspaces-and-projects"
    ]
  }
];
