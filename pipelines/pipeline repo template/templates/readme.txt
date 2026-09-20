Set-Content -Path 'c:\Users\Aditya.gautam\source\repos\PALMS_PW\docs\pipeline-explained.md' -Value @'
# automated_tests_all_stages_pw.yml – Explained

This is the shared "orchestrator" template. It does NOT install dependencies or run tests itself – it runs the tests across three environments and hands the real work to a deeper template.

## Inputs (parameters)
- testType – API or UI.
- testFolders – the list of test folders to run.
- testTag – optional tag filter (used by smoke tests).

## Stages: Dev → QA → UAT
Runs the same tests in three environments, in order:
- Dev – always runs first.
- QA – runs after Dev (dependsOn: Dev). Skipped on Pull Requests.
- UAT – runs after QA. Only on a Schedule (2am cron) or a Manual run. Never on PRs.

## Inside each stage
- Loops over testFolders and creates one job per folder (3 folders = 3 jobs).
- Loads variable groups per environment (dev/qa/uat) – these inject the URLs, secrets, DB creds, and npm token.
- Calls the deeper template automated_tests_pw.yml, passing testFolder, environment (DEV/QA/UAT), testType, and the npm token/email.

## In short
This template decides WHERE and IN WHAT ORDER the tests run (Dev → QA → UAT) and supplies each environment's settings. The actual install + run + report happens in automated_tests_pw.yml.
'@