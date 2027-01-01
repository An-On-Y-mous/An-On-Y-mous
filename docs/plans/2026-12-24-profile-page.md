# Plan: GitHub profile page

- **Plan file:** `docs/plans/2026-12-24-profile-page.md`
- **Branch:** `feat/profile-page`, from `dev`
- **Current version:** v9
- **Status:** done, the owner asked for the merge on 2026-12-25. v2 was approved on 2026-12-24, and v3 to v6 hold the changes the owner asked for on 2026-12-25

## 1. Goal

A GitHub profile page that looks like one terminal session, in the same colours as the portfolio website. It tells a visitor what the owner does, which tools they use and how to reach them.

## 2. Scope

- **In scope:** the page, its pictures, and a daily update of the contribution picture.
- **Out of scope:** an open-source section, a photo or avatar, a company name, and more than one project.

## 3. The page, from top to bottom

| #   | Part               | What it shows                                                                                               |
| --- | ------------------ | ----------------------------------------------------------------------------------------------------------- |
| 1   | Big name           | ANONYMOUS, typed out in the terminal window                                                                 |
| 2   | Role               | Freelance full-stack developer                                                                              |
| 3   | Links              | LinkedIn, Discord, email and "Portfolio: coming soon", which opens the coming soon page                     |
| 4   | Production palette | The tech stack in groups, without percentages                                                               |
| 5   | Project            | TuneFrames Studioz, without a link                                                                          |
| 6   | Contribution trail | An orange snake crossing the real contribution year, updated daily                                          |
| 7   | Invitation         | A command line that types what could be built, with a drawing of each idea and a button that opens an email |

## 4. Decisions

| #   | Decision                 | Options considered                                | Chosen          | Why                                                                                   |
| --- | ------------------------ | ------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------- |
| D1  | Where pictures come from | GitSkins widgets, or our own drawings             | Our own         | GitSkins has no custom colours, marks each picture, and the page breaks if it is down |
| D2  | Packages                 | A chart or snake package, or none                 | None            | Node runs the TypeScript files directly, so nothing has to be installed or updated    |
| D3  | Daily picture            | Commit to `dev`, or to a separate `output` branch | `output` branch | The history of `dev` stays readable                                                   |
| D4  | Colour                   | Many accents, or one                              | One orange      | It marks only the thing that moves                                                    |

## 5. Edge cases

| Edge case                                    | How we handle it                                                       |
| -------------------------------------------- | ---------------------------------------------------------------------- |
| GitHub removes colours from page text        | Coloured text is inside the pictures                                   |
| Phones shrink wide pictures until unreadable | Every picture has a phone version                                      |
| Visitors who turn motion off                 | Every picture has a still version                                      |
| Screen readers, and copying the text         | Every picture has a description, and the page has a plain text version |
| The daily update fails                       | The last picture stays online                                          |

## 6. Steps

| #   | Step                                                           | Acceptance check                              | Status                           |
| --- | -------------------------------------------------------------- | --------------------------------------------- | -------------------------------- |
| 1   | Create the public repository with `dev` as its main branch     | The repository is online with this plan       | done                             |
| 2   | Draw still versions of all pictures and show them to the owner | The owner likes the look                      | done                             |
| 3   | Animate the name and the tech stack                            | Both play once and then rest                  | done                             |
| 4   | Build the snake from the real contributions                    | The number matches the GitHub profile         | done                             |
| 5   | Build the chess replay                                         | Every move is legal and the last one is right | removed in v6                    |
| 6   | Add the daily update with GitHub Actions                       | A manual run updates the `output` branch      | built, first run after the merge |
| 7   | Write the page, with descriptions and still versions           | It reads well without pictures                | done                             |
| 8   | Check dark, light and phone sizes on GitHub, then open the PR  | The PR is open and the owner has the link     | done                             |

## 7. Change log

| Version | Date       | What changed                                                                                                                                                                | Why                                                                      | Steps affected |
| ------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------------- |
| v1      | 2026-12-24 | First draft                                                                                                                                                                 | –                                                                        | –              |
| v2      | 2026-12-24 | New role text, two tools removed, no company or photo, chess game changed to an Alekhine game                                                                               | The owner's answers                                                      | 2, 5, 7        |
| v3      | 2026-12-25 | A shorter chess game without any text (Alekhine against four amateurs, 1935), the coming soon page linked, the link to the project and React Hook Form removed              | The owner looked at the still pictures                                   | 5, 7           |
| v4      | 2026-12-25 | The trail shows the current year with month totals and opens a version with the count of every day. The chess section has a new title, and the page ends with an invitation | The old title sounded like a game to play, and visitors need a next step | 4, 5, 7        |
| v5      | 2026-12-25 | In January the trail keeps showing the last year                                                                                                                            | A new year is almost empty at first                                      | 4              |
| v6      | 2026-12-25 | The chess section is removed                                                                                                                                                | The owner decided the page is better without it                          | 5, 7           |
| v7      | 2027-01-01 | New groups for SaaS and AI, more backend, data and DevOps skills, hardware named in general words, Sass and ESPHome removed                                                 | The owner picked the skills that clients look for                        | 3              |
| v8      | 2027-01-01 | Technical words: multi-tenant architecture, payment gateway integration, technical SEO. Removed: push notifications, Claude Code, Arduino framework. Back: ESP32, ESPHome   | Developers read this page, and the owner mainly works with ESP boards    | 3              |
| v9      | 2027-01-01 | "ESP and Arduino boards" is now "Arduino boards"                                                                                                                            | ESP32 is already the first skill in that group                           | 3              |
