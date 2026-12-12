<div align="center">

<img src="src/assets/icons/logo.png" width="96" alt="Expense Tracker logo" />

# Expense Tracker

**A private, bilingual (English / العربية) personal finance app for iOS & Android.**
Log expenses, set a monthly budget, and see at a glance how much you can still spend each day. No accounts, no server: your data stays on your phone.

![Expo](https://img.shields.io/badge/Expo_SDK_57-1B1F23?style=flat-square&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native_0.86-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query_v5-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite_(local--first)-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Tailwind](<https://img.shields.io/badge/Uniwind_(Tailwind_v4)-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white>)

<img src="docs/media/demo.gif" width="280" alt="App demo: filters, budget ring, dark mode and Arabic RTL" />

</div>

---

## Table of Contents

- [Demo Video](#demo-video)
- [Screenshots](#screenshots)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack & Why](#tech-stack--why)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Author](#author)

## Demo Video

https://github.com/user-attachments/assets/00ec81b6-2c27-4559-8049-73e0b5fbac1c

## Screenshots

<table>
  <tr>
    <th>Expenses</th>
    <th>Add expense</th>
    <th>Budget</th>
    <th>Settings</th>
  </tr>
  <tr>
    <td><img src="docs/media/screenshots/expenses.png" width="200" alt="Expenses list with filters" /></td>
    <td><img src="docs/media/screenshots/add-expense.png" width="200" alt="Add expense form" /></td>
    <td><img src="docs/media/screenshots/budget.png" width="200" alt="Budget overview" /></td>
    <td><img src="docs/media/screenshots/settings.png" width="200" alt="Settings screen" /></td>
  </tr>
  <tr>
    <th>Dark · Expenses</th>
    <th>Dark · Budget</th>
    <th>العربية · النفقات</th>
    <th>العربية · الميزانية</th>
  </tr>
  <tr>
    <td><img src="docs/media/screenshots/dark-expenses.png" width="200" alt="Expenses in dark mode" /></td>
    <td><img src="docs/media/screenshots/dark-budget.png" width="200" alt="Budget in dark mode" /></td>
    <td><img src="docs/media/screenshots/ar-expenses.png" width="200" alt="Expenses in Arabic (RTL)" /></td>
    <td><img src="docs/media/screenshots/ar-budget.png" width="200" alt="Budget in Arabic (RTL)" /></td>
  </tr>
</table>

## Features

|                             |                                                                                                                                                                             |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🔒 **Local-first & private** | Every expense is stored in an on-device SQLite database. There are no accounts and no backend, so financial data never leaves the phone unless the user exports it.         |
| 💾 **Backup & restore**     | Export a versioned JSON backup into a folder you pick (Files, Drive, iCloud…) and restore it later. The file is fully validated before an atomic restore, and Settings warns when the last backup is over 14 days old. Android Auto Backup is on as a safety net. |
| 🧾 **Expense management**   | Add, edit and delete expenses with an amount-first form, a 30-character title, and quick date chips (Today / Yesterday / Pick date).                                        |
| 🔎 **Filters & pagination** | Switch between **All / This Year / This Month**. The list loads 20 items per page as you scroll (keyset pagination), and the period total is a single SQL `SUM`.                          |
| 🎯 **Monthly budget**       | An animated ring shows what's left, plus a status (_on track_, _spending fast_, _over budget_), the percentage used, and a **per-day allowance** for the rest of the month. |
| 🌗 **Theming**              | Light, Dark, or follow the system, saved between launches and applied before the first frame so the screen never flashes the wrong theme.                                   |
| 🌍 **English & Arabic**     | Full RTL layout, localized currency (`EGP` / `ج.م`), and a per-app language setting that stays in sync with iOS/Android system settings.                                    |
| ✨ **Polish**               | Bottom-sheet pickers, confirmation modals, pull-to-refresh, scroll-driven list animations, and custom fonts per language.                                                   |

## Architecture

The app is organised by **feature**, not by file type. Each feature owns its screens, components, hooks and API calls. Code used by more than one feature lives in `shared/`.

```mermaid
flowchart TB
    subgraph APP["app/"]
        NAV["AppNavigation<br/>Native Stack + Bottom Tabs"]
    end

    subgraph FEATURES["features/"]
        direction LR
        EXP["expenses<br/>List · Manage"]
        BUD["budget<br/>Overview · Sheet"]
        SET["settings<br/>Language · Theme · Backup UI"]
        BAK["backup<br/>Export · Validate · Restore"]
    end

    subgraph STATE["Query layer"]
        HOOKS["Query hooks<br/>useExpenses · useExpensesTotal<br/>useBudget · useBackupFlow · mutations"]
        RQ[("TanStack Query cache")]
    end

    subgraph API["Data access (api/)"]
        EAPI["expenses.ts<br/>keyset pagination · SUM"]
        BAPI["budget.ts"]
        KAPI["backup.ts<br/>folder picker · document picker"]
    end

    subgraph DEVICE["On device"]
        DB[("SQLite<br/>expenses · settings<br/>versioned migrations")]
        AS[("AsyncStorage<br/>theme")]
        NM["app-language<br/>Expo native module<br/>(Swift / Kotlin)"]
        UW["Uniwind theme"]
    end

    NAV --> FEATURES
    EXP & BUD & SET --> HOOKS
    SET --> BAK --> HOOKS
    HOOKS <--> RQ
    HOOKS --> EAPI & BAPI & KAPI
    EAPI & BAPI & KAPI --> DB
    SET --> NM
    SET --> UW
    UW -. saved preference .-> AS
```

**How data moves:** screens never touch the database directly. They call feature hooks, and the hooks wrap TanStack Query around small `api/` functions. A mutation (add / edit / delete) invalidates every query under the `["expenses"]` key, so the list, the period totals and the budget ring all refresh together. A restore invalidates everything.

**Local data model** (`src/shared/db/schema.ts`)

```text
expenses  (id INTEGER PK, title TEXT, amount_cents INTEGER, date_seconds INTEGER)
          INDEX (date_seconds DESC, id DESC)
settings  (key TEXT PK, value TEXT)   -- monthlyBudget, lastBackupAt
```

Amounts are stored as integer cents so sums are exact. `CHECK` constraints repeat the app's validation at the storage level. The schema version lives in `PRAGMA user_version`, and each migration runs in its own transaction. Pages are fetched with a keyset cursor (`(date_seconds, id) < (?, ?)`), which walks the index instead of scanning with `OFFSET`.

**Backup file**: `{ format, version, exportedAt, data: { expenses, budgetCents } }`. On restore the file is size-capped, parsed defensively and validated field by field against the same limits as the database. All data is then replaced in one exclusive transaction, so a bad file can never leave the app half-restored.

## Tech Stack & Why

| Technology                                        | Why I chose it                                                                                                                                                                                                                  |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React Native + Expo (SDK 57)**                  | One TypeScript codebase for iOS and Android. Expo handles native config, splash screen, fonts and localization, and still lets me write my own native module when I need one.                                                   |
| **TypeScript**                                    | Typed navigation params, query keys and API responses catch mistakes at compile time instead of at runtime.                                                                                                                     |
| **expo-sqlite**                                   | Local-first storage: fast, works fully offline, keeps financial data on the device, and supports real SQL (indexes, aggregates, transactions) for the features built on top of it.                                                |
| **expo-file-system + expo-document-picker** | Backup export and restore through the user's own storage (Files, Drive, iCloud…) instead of a server.                                                                                                                       |
| **TanStack Query v5**                             | Replaces hand-written loading and error state with a cache: `useInfiniteQuery` drives pagination, and mutations invalidate the queries they affect.                                |
| **React Navigation 7**                            | Native stack and bottom tabs with real native transitions, plus type-safe route params.                                                                                                                                         |
| **Uniwind (Tailwind CSS v4)**                     | Tailwind classes compiled for React Native. Theme colours are CSS variables, so switching Light/Dark is a single call and RTL works with logical classes like `ms-` and `text-start`.                                           |
| **i18next + custom `app-language` native module** | i18next handles translations. The small Expo module (Swift + Kotlin) sets the **per-app language** natively, so text direction and system dialogs always match the language, and changes made in system settings are picked up. |
| **Reanimated 4 + Gesture Handler**                | Scroll-driven list animations and smooth bottom sheets that run on the UI thread.                                                                                                                                               |
| **@gorhom/bottom-sheet**                          | Native-feeling sheets for the budget input and the language/theme pickers.                                                                                                                                                      |
| **react-native-circular-progress + SVG**          | The animated budget ring, and crisp SVG icons that can be recoloured from the theme.                                                                                                                                            |
| **AsyncStorage**                                  | Keeps the theme preference so it can be applied before the first frame.                                                                                                                                                         |

## Project Structure

```text
src/
├── app/
│   ├── App.tsx                  # Providers: QueryClient, gestures, safe area, bottom sheets
│   └── navigation/              # Root stack + bottom tabs, splash, database warm-up
├── features/
│   ├── expenses/
│   │   ├── api/                 # SQLite queries, keyset pagination, totals
│   │   ├── hooks/               # useExpenses, useExpensesTotal, mutations
│   │   ├── components/          # ExpenseItem, AnimatedExpenseItem, ExpensesOutput
│   │   ├── screens/             # Expenses, ManageExpense
│   │   └── types/               # Expense, ExpenseInput
│   ├── budget/                  # Budget overview, AddOrUpdateBudget sheet, api + hooks
│   ├── backup/
│   │   ├── api/                 # export (folder picker), pick + validate, atomic restore
│   │   ├── hooks/               # useBackup (queries/mutations), useBackupFlow (screen state)
│   │   ├── utils/               # backupFormat (pure parser/serializer), reminder
│   │   └── types/
│   └── settings/                # Settings, BackupSection, OptionPicker, SettingsRow
├── shared/
│   ├── api/                     # queryClient
│   ├── db/                      # database (open + migrate), schema, settings repository
│   ├── components/              # Button, ConfirmModal, NavigationHeader…
│   ├── i18n/                    # en/ar strings, language preference
│   ├── theme/                   # colors, fonts, theme preference
│   └── utils/                   # dates, money (cents), cn
└── assets/                      # fonts, icons, svgs
modules/app-language/            # Expo native module (iOS Swift / Android Kotlin)
```

## Getting Started

**Prerequisites:** Node 20+, Xcode (for iOS) and/or Android Studio (for Android).

> The app includes a custom native module, so it needs a **development build**. It will not run in Expo Go.

```bash
git clone https://github.com/MostafaHamdy3/Expenses_Tracker.git
cd Expenses_Tracker
npm install

# Build and run a development build
npm run ios       # or: npm run android

# Later runs: just start Metro
npm start
```

## Author

<div align="center">

**Mostafa Hamdy**
React | React Native Developer

[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://mostafa7amdy.netlify.app/)
[![LinkedIn](https://img.shields.io/badge/🔗_LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mostafa-7amdy/)
[![Email](https://img.shields.io/badge/📧_Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mostafa44hamdy@gmail.com)

</div>
