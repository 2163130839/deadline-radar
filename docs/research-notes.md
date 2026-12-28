# Project reconnaissance

## Scope and provenance

Pre-build review of 100 project records from the locally supplied GitHub Search API snapshot (`/tmp/gh_repos.json`, collected by `/tmp/gh_research.py`). All 100 cached records exceed 1,000 stars. Counts below are the snapshot values, not a claim about current GitHub counts. Live revalidation was unavailable because this environment has no working outbound network. This is a metadata-level comparison, not a source-code audit or an endorsement. No third-party implementation was copied.

The source snapshot searched task management, kanban boards, to-do apps, deadline trackers, habit trackers, calendar apps, productivity dashboards, project management, reminders, personal dashboards, AWS Amplify, and goal tracking. Broad infrastructure matches are used only as boundary-setting comparisons.

## Decisions carried into Deadline Radar

- One data model, three views; pure date and filtering rules remain outside the DOM.
- Readable urgency, local calendar weeks, precise local date entry, and explicit completion.
- Offline-capable local persistence, inspectable backups, and no pretend cloud-sync indicator.
- Small, calm cards; accessible controls; fast entry; no framework or external asset dependency.
- Deployable Amplify definitions remain distinct from the future authenticated sync adapter.

## Reviewed records

| Project | Cached stars | Specific lesson for this build |
| --- | ---: | --- |
| [makeplane/plane](https://github.com/makeplane/plane) | 64,742 | Keep multiple views over one shared task model; never fork the underlying records by view. |
| [tastejs/todomvc](https://github.com/tastejs/todomvc) | 28,978 | Make create, edit, complete, and delete reliable before adding presentation layers. |
| [eyaltoledano/claude-task-master](https://github.com/eyaltoledano/claude-task-master) | 28,674 | Break large deliverables into independently checkable milestones. |
| [hcengineering/platform](https://github.com/hcengineering/platform) | 28,393 | Keep navigation, filters, and entity editing consistent across views. |
| [lissy93/dashy](https://github.com/lissy93/dashy) | 27,305 | Put useful summary information above detailed widgets. |
| [dapr/dapr](https://github.com/dapr/dapr) | 26,277 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [plotly/dash](https://github.com/plotly/dash) | 24,553 | Use stable card layouts and consistent actions across grouped lanes. |
| [ActivityWatch/activitywatch](https://github.com/ActivityWatch/activitywatch) | 20,239 | Make local data ownership explicit rather than implying cloud synchronization. |
| [whyour/qinglong](https://github.com/whyour/qinglong) | 20,214 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [opf/openproject](https://github.com/opf/openproject) | 18,631 | Use stable card layouts and consistent actions across grouped lanes. |
| [wtfutil/wtf](https://github.com/wtfutil/wtf) | 17,180 | Use stable card layouts and consistent actions across grouped lanes. |
| [HabitRPG/habitica](https://github.com/HabitRPG/habitica) | 14,395 | Acknowledge completion with positive feedback without turning hard deadlines into a game. |
| [go-admin-team/go-admin](https://github.com/go-admin-team/go-admin) | 12,865 | Use explicit state and validation for actions that can lose user data. |
| [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) | 12,362 | Keep supporting notes attached to records without obscuring the deadline. |
| [Leantime/leantime](https://github.com/Leantime/leantime) | 12,271 | Lead with goals and clarity rather than project-management jargon. |
| [openspug/spug](https://github.com/openspug/spug) | 11,144 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [iSoron/uhabits](https://github.com/iSoron/uhabits) | 10,558 | Keep check-off actions quick and completion history visible. |
| [usekaneo/kaneo](https://github.com/usekaneo/kaneo) | 10,195 | Keep the tool smaller than the work it organizes. |
| [kanboard/kanboard](https://github.com/kanboard/kanboard) | 10,028 | Use stable card layouts and consistent actions across grouped lanes. |
| [ccfddl/ccf-deadlines](https://github.com/ccfddl/ccf-deadlines) | 9,677 | Treat exact deadlines and readable countdowns as first-class information. |
| [aws-amplify/amplify-js](https://github.com/aws-amplify/amplify-js) | 9,551 | Keep a future cloud client separate from pure application rules. |
| [automazeio/ccpm](https://github.com/automazeio/ccpm) | 8,524 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [enquirer/enquirer](https://github.com/enquirer/enquirer) | 7,953 | Keep deterministic rules usable outside the browser and easy to test. |
| [MrLesk/Backlog.md](https://github.com/MrLesk/Backlog.md) | 7,927 | Keep supporting notes attached to records without obscuring the deadline. |
| [snarktank/ai-dev-tasks](https://github.com/snarktank/ai-dev-tasks) | 7,797 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [pypa/hatch](https://github.com/pypa/hatch) | 7,351 | Keep deterministic rules usable outside the browser and easy to test. |
| [hovancik/stretchly](https://github.com/hovancik/stretchly) | 6,715 | Make reminder timing understandable and allow explicit dismissal. |
| [GothenburgBitFactory/taskwarrior](https://github.com/GothenburgBitFactory/taskwarrior) | 6,223 | Support fast structured entry and useful sorting. |
| [TheLartians/ModernCppStarter](https://github.com/TheLartians/ModernCppStarter) | 5,421 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [openkruise/kruise](https://github.com/openkruise/kruise) | 5,405 | Use explicit state and validation for actions that can lose user data. |
| [googleworkspace/apps-script-samples](https://github.com/googleworkspace/apps-script-samples) | 5,285 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [JordanKnott/taskcafe](https://github.com/JordanKnott/taskcafe) | 5,217 | Use stable card layouts and consistent actions across grouped lanes. |
| [ln-dev7/circle](https://github.com/ln-dev7/circle) | 4,809 | Use explicit state and validation for actions that can lose user data. |
| [pyinvoke/invoke](https://github.com/pyinvoke/invoke) | 4,790 | Keep deterministic rules usable outside the browser and easy to test. |
| [freeplane/freeplane](https://github.com/freeplane/freeplane) | 4,608 | Keep supporting notes attached to records without obscuring the deadline. |
| [GreaterWMS/GreaterWMS](https://github.com/GreaterWMS/GreaterWMS) | 4,506 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [DaKheera47/job-ops](https://github.com/DaKheera47/job-ops) | 4,325 | Treat internship applications as deadline-bearing work, not just generic tasks. |
| [HiEventsDev/Hi.Events](https://github.com/HiEventsDev/Hi.Events) | 4,245 | Show exact local dates and times, not just relative labels. |
| [Volmarg/personal-management-system](https://github.com/Volmarg/personal-management-system) | 4,221 | Use stable card layouts and consistent actions across grouped lanes. |
| [obsidian-tasks-group/obsidian-tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) | 4,176 | Keep notes, dates, and status together on the same record. |
| [apankrat/nullboard](https://github.com/apankrat/nullboard) | 4,142 | Use compact readable cards with low visual overhead. |
| [BoostIO/BoostNote-App](https://github.com/BoostIO/BoostNote-App) | 4,034 | Keep supporting notes attached to records without obscuring the deadline. |
| [puckel/docker-airflow](https://github.com/puckel/docker-airflow) | 3,808 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [wojtekmaj/react-calendar](https://github.com/wojtekmaj/react-calendar) | 3,788 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [AIDotNet/OpenDeepWiki](https://github.com/AIDotNet/OpenDeepWiki) | 3,714 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [kiali/kiali](https://github.com/kiali/kiali) | 3,655 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [croffasia/itsaplan](https://github.com/croffasia/itsaplan) | 3,517 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [alamkanak/Android-Week-View](https://github.com/alamkanak/Android-Week-View) | 3,437 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [cirosantilli/china-dictatorship](https://github.com/cirosantilli/china-dictatorship) | 3,428 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [my8100/scrapydweb](https://github.com/my8100/scrapydweb) | 3,405 | Use stable card layouts and consistent actions across grouped lanes. |
| [DevAgentForge/Open-Claude-Cowork](https://github.com/DevAgentForge/Open-Claude-Cowork) | 3,393 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [Worklenz/worklenz](https://github.com/Worklenz/worklenz) | 3,337 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [WeBankFinTech/DataSphereStudio](https://github.com/WeBankFinTech/DataSphereStudio) | 3,272 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [Josh-XT/AGiXT](https://github.com/Josh-XT/AGiXT) | 3,213 | Keep deterministic rules usable outside the browser and easy to test. |
| [ONLYOFFICE/CommunityServer](https://github.com/ONLYOFFICE/CommunityServer) | 3,193 | Keep supporting notes attached to records without obscuring the deadline. |
| [jceb/vim-orgmode](https://github.com/jceb/vim-orgmode) | 3,183 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [airbnb/HorizonCalendar](https://github.com/airbnb/HorizonCalendar) | 3,171 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [davidfowl/TodoApp](https://github.com/davidfowl/TodoApp) | 3,091 | Use explicit state and validation for actions that can lose user data. |
| [oppiliappan/dijo](https://github.com/oppiliappan/dijo) | 2,921 | Show progress clearly, but keep open hard deadlines more prominent than streaks. |
| [gitscrum-core/laravel-gitscrum](https://github.com/gitscrum-core/laravel-gitscrum) | 2,902 | Use stable card layouts and consistent actions across grouped lanes. |
| [Danie1s/Tiercel](https://github.com/Danie1s/Tiercel) | 2,882 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [aws-amplify/amplify-cli](https://github.com/aws-amplify/amplify-cli) | 2,876 | Keep infrastructure declarations versioned and deployment instructions reproducible. |
| [Reportr/dashboard](https://github.com/Reportr/dashboard) | 2,574 | Use stable card layouts and consistent actions across grouped lanes. |
| [hudy9x/namviek](https://github.com/hudy9x/namviek) | 2,555 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [gr8rstudio/gr8r-studio](https://github.com/gr8rstudio/gr8r-studio) | 2,496 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [sdi2200262/agentic-project-management](https://github.com/sdi2200262/agentic-project-management) | 2,466 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [edavis10/redmine](https://github.com/edavis10/redmine) | 2,432 | Use explicit state and validation for actions that can lose user data. |
| [boltpkg/bolt](https://github.com/boltpkg/bolt) | 2,429 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [callumalpass/tasknotes](https://github.com/callumalpass/tasknotes) | 2,347 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [mhss1/MyBrain](https://github.com/mhss1/MyBrain) | 2,272 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [rcdexta/react-trello](https://github.com/rcdexta/react-trello) | 2,265 | Use stable card layouts and consistent actions across grouped lanes. |
| [Paca-AI/paca](https://github.com/Paca-AI/paca) | 2,238 | Use stable card layouts and consistent actions across grouped lanes. |
| [BaldissaraMatheus/Tasks.md](https://github.com/BaldissaraMatheus/Tasks.md) | 2,235 | Use stable card layouts and consistent actions across grouped lanes. |
| [manuelernestog/weektodo](https://github.com/manuelernestog/weektodo) | 2,212 | Use a clear weekly horizon and privacy-conscious persistence. |
| [klaudiosinani/ao](https://github.com/klaudiosinani/ao) | 2,187 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [gege-circle/.github](https://github.com/gege-circle/.github) | 2,181 | Use stable card layouts and consistent actions across grouped lanes. |
| [avjinder/Minimal-Todo](https://github.com/avjinder/Minimal-Todo) | 2,172 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [cassidoo/todometer](https://github.com/cassidoo/todometer) | 2,132 | Make progress legible without hiding unfinished work. |
| [kanriapp/kanri](https://github.com/kanriapp/kanri) | 2,126 | Provide an offline-capable core rather than a sign-in gate. |
| [mattt/iMCP](https://github.com/mattt/iMCP) | 2,115 | Make reminder timing understandable and allow explicit dismissal. |
| [asjqkkkk/flutter-todos](https://github.com/asjqkkkk/flutter-todos) | 2,112 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [pydoit/doit](https://github.com/pydoit/doit) | 2,106 | Keep deterministic rules usable outside the browser and easy to test. |
| [OpenTodoApp/OpenTodo](https://github.com/OpenTodoApp/OpenTodo) | 2,102 | Let users export their own data in an inspectable format. |
| [RestyaPlatform/board](https://github.com/RestyaPlatform/board) | 2,088 | Use stable card layouts and consistent actions across grouped lanes. |
| [wesbos/photo-frame-dashboard](https://github.com/wesbos/photo-frame-dashboard) | 2,055 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [GhostManager/Ghostwriter](https://github.com/GhostManager/Ghostwriter) | 1,993 | Keep scope focused, status visible, and record ownership explicit; avoid importing platform complexity. |
| [stevearc/overseer.nvim](https://github.com/stevearc/overseer.nvim) | 1,963 | Keep deterministic rules usable outside the browser and easy to test. |
| [kubewall/kubewall](https://github.com/kubewall/kubewall) | 1,955 | Use stable card layouts and consistent actions across grouped lanes. |
| [derekantrican/GAS-ICS-Sync](https://github.com/derekantrican/GAS-ICS-Sync) | 1,943 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [erichoracek/MSCollectionViewCalendarLayout](https://github.com/erichoracek/MSCollectionViewCalendarLayout) | 1,940 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [daya0576/beaverhabits](https://github.com/daya0576/beaverhabits) | 1,902 | Show progress clearly, but keep open hard deadlines more prominent than streaks. |
| [wm94i/Work-Review](https://github.com/wm94i/Work-Review) | 1,874 | Use stable card layouts and consistent actions across grouped lanes. |
| [Gimanh/taskview-community](https://github.com/Gimanh/taskview-community) | 1,865 | Use stable card layouts and consistent actions across grouped lanes. |
| [lxerxa/actionview](https://github.com/lxerxa/actionview) | 1,801 | Use stable card layouts and consistent actions across grouped lanes. |
| [huytd/kanban-app](https://github.com/huytd/kanban-app) | 1,799 | Use stable card layouts and consistent actions across grouped lanes. |
| [FriesI23/mhabit](https://github.com/FriesI23/mhabit) | 1,780 | Separate local-first usability from optional future synchronization. |
| [smallhadroncollider/taskell](https://github.com/smallhadroncollider/taskell) | 1,778 | Use stable card layouts and consistent actions across grouped lanes. |
| [dabit3/awesome-aws-amplify](https://github.com/dabit3/awesome-aws-amplify) | 1,763 | Document the boundary between infrastructure provisioning and frontend integration. |
| [karolkozer/planby](https://github.com/karolkozer/planby) | 1,722 | Keep local calendar dates distinct from elapsed-time countdown arithmetic. |
| [sorenlouv/fb-sleep-stats](https://github.com/sorenlouv/fb-sleep-stats) | 1,713 | Avoid collecting unrelated personal behavior; store only explicit deadline entries. |

