// Deno questions (fr), from the standalone question bank.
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
  }
];
