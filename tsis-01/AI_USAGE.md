# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude.ai (chat) | Claude Sonnet 5.5 / free plan | first version (Task 4) | all files in site/ (first output eabb0a4), design/ files (Exchange 1) |
| Claude.ai (chat, new chat on another free account) | Claude Sonnet 5.5 / free plan | agentic review (Task 7) | review only; I applied the accepted fixes to site/.htaccess, site/js/main.js and the 6 HTML files (0900f5b); debugging and refactoring in the same chat (733452d, 9f7c451) |
| Claude.ai (chat) | Claude Sonnet 5.5 / free plan | translations (Task 5), if any | site/js/i18n.js (kk, ru, en texts from my facts), reviewed by me |

**I used only free plans and free tokens; I bought no subscription, host or domain:** yes

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes

**No student ID, home address, phone number, grades or documents are published:** yes

**I have permission for every photo or detail about another person on the site:** yes (there is no photo or detail about another person; my teammate is not named)

**I reviewed every translation myself; automated translation only assisted:** yes

**Every important finding of the agentic review was verified by me before I acted on it:** yes

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review decisions and the reflection are my own judgement, written by me:** yes

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md was observed:** yes (only code fences inside responses are shown as ~~~ so the markdown does not break; this is noted in each exchange)

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->

Nothing important. The hardest part for me is site/.htaccess (RewriteCond with X-Forwarded-Proto for the https redirect, Options -Indexes, AddDefaultCharset); I read about each line and can explain why it is there.

Signed: Myrzaly Nurali
Date: 2026-12-11
