# CIN Checker

**User:** Anonymous  
**Created:** 12/28/2026 21:40:54  
**Updated:** 1/1/2027 15:41:28  
**Exported:** 1/1/2027 15:41:52  
**Link:** [https://chatgpt.com/c/6b328a0c-ddf4-83ee-9fce-942c2add0048](https://chatgpt.com/c/6b328a0c-ddf4-83ee-9fce-942c2add0048)  

## Prompt:
12/28/2026, 9:40:52 PM

mash@Manals-MacBook-Air ~ % mkdr tokenlens

cmd terminal

## Response:
12/28/2026, 9:40:55 PM · gpt-6-2

There's a small typo. Use `mkdir` instead of `mkdr`\.

**1\. Create a directory named `tokenlens`\:**

```bash
mkdir tokenlens
```

**2\. Navigate into the directory\:**

```bash
cd tokenlens
```

**3\. Verify your current directory\:**

```bash
pwd
```

Alternatively, create and enter the directory in a single command\:

```bash
mkdir tokenlens && cd tokenlens
```

**4\. Open the folder in VS Code (if installed and configured)\:**

```bash
code .
```

## Prompt:
12/28/2026, 10:23:25 PM

TOKENLENS/
└── src/
    ├── app/
    │   ├── api/
    │   │   └── proxy/
    │   │       └── route.ts
    │   └── page.tsx
    ├── hooks/
    │   ├── useLocalKeys.ts
    │   └── useStreamRun.ts
    ├── lib/
    │   ├── metrics.ts
    │   └── pricing.ts
    └── types/
        └── xray.ts
explain step by step wt and how to create

## Response:
12/28/2026, 10:23:27 PM · gpt-6-2

This is a **Next.js project structure using TypeScript**\. You need to create folders (directories) and files inside your `tokenlens` project.

I'll guide you step by step using your Mac Terminal and VS Code.

## Step 1 - Navigate to your project

Since you have already created the `tokenlens` folder, run\:

```bash
cd ~/tokenlens
```

Check your current location\:

```bash
pwd
```

Expected output\:

```text
/Users/mash/tokenlens
```

## Step 2 - Initialize the Next.js project

If you haven't initialized Next.js yet, run\:

```bash
npx create-next-app@latest .
```

Select the following options if prompted\:

| Configuration | Select |
|--------|--------|
| TypeScript | Yes |
| ESLint | Yes |
| Tailwind CSS | Yes |
| `src/` directory | Yes |
| App Router | Yes |
| Customize import alias | No |

The exact prompts may vary depending on your Next.js version.

Next.js will automatically create the `src/app/` directory, including `page.tsx` and other essential configuration files.

If you have already initialized Next.js, skip this step.

## Step 3 - Create the required folders

The `mkdir` command creates directories. The `-p` flag allows you to create nested directories.

**Create the API and proxy folders\:**

```bash
mkdir -p src/app/api/proxy
```

**Create the hooks folder\:**

```bash
mkdir -p src/hooks
```

**Create the lib folder\:**

```bash
mkdir -p src/lib
```

**Create the types folder\:**

```bash
mkdir -p src/types
```

## Step 4 - Create the required files

The `touch` command creates an empty file if it doesn't already exist.

**Inside app/api/proxy\:**

```bash
touch src/app/api/proxy/route.ts
```

**Inside app\:**

```bash
touch src/app/page.tsx
```

**Inside hooks\:**

```bash
touch src/hooks/useLocalKeys.ts
touch src/hooks/useStreamRun.ts
```

**Inside lib\:**

```bash
touch src/lib/metrics.ts
touch src/lib/pricing.ts
```

**Inside types\:**

```bash
touch src/types/xray.ts
```

## Step 5 - Understand the project structure

**TOKENLENS**

**src**

**app**

api

proxy

route.ts

page.tsx

**hooks**

useLocalKeys.ts

useStreamRun.ts

**lib**

metrics.ts

pricing.ts

**types**

xray.ts

Based on your filenames, these are their likely responsibilities\:

| File | Purpose |
|--------|--------|
| `route.ts` | Backend API proxy for communicating with AI providers. |
| `page.tsx` | Main frontend dashboard of TokenLens. |
| `useLocalKeys.ts` | Managing locally stored API keys. |
| `useStreamRun.ts` | Handling streamed AI responses. |
| `metrics.ts` | Calculating token usage, latency and performance. |
| `pricing.ts` | Calculating AI model usage costs. |
| `xray.ts` | Defining TypeScript interfaces and data types. |

**`.ts` vs `.tsx`\:** `.ts` is used for TypeScript logic, whereas `.tsx` supports React JSX components.

## Step 6 - Open the project in VS Code

Run\:

```bash
code .
```

If you receive `zsh: command not found: code`, open VS Code manually, press `Cmd + Shift + P`, search for `Shell Command: Install 'code' command in PATH`, and select it.

## Step 7 - Run the project

```bash
npm run dev
```

Open the following URL in your browser\:

[localhost](http://localhost:3000/?utm_source=chatgpt.com)

---

## Shortcut - Create the entire structure at once

If you don't want to execute every command individually, simply copy and paste this into your terminal after initializing Next.js.

```bash

cd ~/tokenlens

mkdir -p src/app/api/proxy src/hooks src/lib src/types

touch src/app/api/proxy/route.ts \
      src/app/page.tsx \
      src/hooks/useLocalKeys.ts \
      src/hooks/useStreamRun.ts \
      src/lib/metrics.ts \
      src/lib/pricing.ts \
      src/types/xray.ts

code .
```

Verify that all files have been created\:

```bash
find src -type f
```

**Note\:** This creates the project structure only. The custom files will be empty until you add their respective code. Existing files generated by Next.js will remain unchanged.

## Prompt:
12/28/2026, 10:24:12 PM

wanna manually create those

## Response:
12/28/2026, 10:24:13 PM · gpt-6-2

You can manually create all the folders and files directly in **VS Code**, without using terminal commands.

## Step 1 — Open TokenLens in VS Code

1. Open VS Code.
2. Click **File → Open Folder**\.
3. Select your `tokenlens` folder.
4. Open the Explorer using `Cmd + Shift + E`\.

## Step 2 — Understand the creation icons

**EXPLORER**

---

**TOKENLENS**

**New File** — Creates a file.

**New Folder** — Creates a folder.

Alternatively, right-click any folder and select **New File** or **New Folder**\.

## Step 3 — Create folders and files one by one

If Next.js has already created `src`, `app` or `page.tsx`, skip creating them again.

### Creation checklist

/14 completed

## Step 4 — Verify your final structure

Your VS Code Explorer should look like this\:

**Important\:**

- Yellow folder icons represent folders.
- Blue file icons represent TypeScript files.
- `hooks`, `lib`, `types` and `app` are all directly inside `src`\.
- File names are case-sensitive. Use the exact names shown above.

For now, leave the newly created files empty. You can paste the respective code into each file once the structure is ready.

## Prompt:
12/28/2026, 10:44:27 PM

npm run lint && npm run build && npm run dev
explain in simplest way possible

## Response:
12/28/2026, 10:44:28 PM · gpt-6-2

```bash
npm run lint && npm run build && npm run dev
```

This command performs three operations, one after another.

| Command | What it does |
|--------|--------|
| `npm run lint` | Checks your code for coding mistakes and style issues. |
| `npm run build` | Compiles your project and checks whether it can be built for production. |
| `npm run dev` | Starts your website on your local computer for development. |

### What does `&&` mean?

It means **execute the next command only if the previous command succeeds.**

**npm run lint**

Check code quality

Successful

**npm run build**

Check production build

Successful

**npm run dev**

Start development server

**Website running**
[localhost](http://localhost:3000/?utm_source=chatgpt.com)

If any command fails, the remaining commands will not execute.

### When should you use each?

- **While developing\:** `npm run dev`
- **To check code quality\:** `npm run lint`
- **Before deployment\:** `npm run build`
- **To check everything and launch\:** All three together.

You don't need to run all three every time you modify TokenLens. Simply keep `npm run dev` running, and your website will usually update automatically whenever you save your code.

To stop the running server, press **Control + C** in your terminal.

## Prompt:
1/1/2027, 2:50:29 PM

[Attachment: Pasted text.txt]

![Color Hunt Palette 0107360d1c4222396ffcf1d0.png](https://chatgpt.com/backend-api/estuary/content?id=file_0000000034149211a72462eb45b22901&ts=499666&p=fs&cid=1&sig=98237985ae721a6982434d4ad66c49453194aa32e10b83852676717476bd00e6&v=0)

![Color Hunt Palette 3a86ffbdb2ffffd6e0fff4f4.png](https://chatgpt.com/backend-api/estuary/content?id=file_00000000f05892118adc52ee9fbd0fbc&ts=499666&p=fs&cid=1&sig=0de85b2b1c25e7f5e901fa7403d806b9d21998723be67bf7ee5d59cd829dfc08&v=0)

analyse this code setup and arrange them into files so its readable and then i can paste each on vs code also i want you to updtae the color theme to : attach images (1st for dark theme and 2nd for the light theme)

## Response:
1/1/2027, 2:50:30 PM · gpt-6

> **Analyzing palette image colors**
>
>
> **Designing the refactor**
>
> I’m mapping the dark palette to backgrounds, surfaces, borders, and text, while defining a soft light theme. I’m also organizing validation, facts, pricing, persistence, hooks, components, and the main page without inventing unsupported backend behavior.
>
> **Structuring the application**
>
> I’m adding the missing global styles and layout, then separating validation, facts, pricing, persistence, and UI concerns. I’m keeping the implementation aligned with the existing checker rather than adding unnecessary streaming or backend behavior.
>
> **Designed the application refactor structure**
>
> 
>
> **Analyzed palette image colors**
>
> 
>
> Worked for 31s

I’ve reviewed your uploaded code. It is a **CIN and LLPIN Checker** with a demo sign-in system, validation engine, usage limits, history, CSV export and dark/light mode.

The original code is written in plain HTML, CSS and JavaScript. Since your TokenLens project uses Next.js and TypeScript, we should convert it into separate React components, hooks and utility files rather than simply splitting the HTML into random pieces.

I'll preserve the existing functionality and apply your two colour palettes.

## 1\. Updated colour themes

I extracted these colours from your two reference images.

**Dark theme**

**Light theme**

The interface will use\:

- Dark: deep navy background, lighter navy cards, blue-toned borders and warm cream text.
- Light: soft off-white background, blue primary buttons, lavender and pink accents.

## 2\. How the code will be organised

I'll retain your requested structure and add two essential Next.js files: `layout.tsx` and `globals.css`\.

```text

TOKENLENS/
└── src/
    ├── app/
    │   ├── api/
    │   │   └── proxy/
    │   │       └── route.ts
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── hooks/
    │   ├── useLocalKeys.ts
    │   └── useStreamRun.ts
    ├── lib/
    │   ├── metrics.ts
    │   └── pricing.ts
    └── types/
        └── xray.ts
```

| File | Responsibility |
|--------|--------|
| `page.tsx` | Main checker interface |
| `layout.tsx` | Root page layout |
| `globals.css` | Both colour themes and styling |
| `route.ts` | API endpoint for checking numbers |
| `useLocalKeys.ts` | Saves user, usage, theme and history locally |
| `useStreamRun.ts` | Runs the checking request |
| `metrics.ts` | CIN and LLPIN validation logic |
| `pricing.ts` | Free checks and trial limits |
| `xray.ts` | TypeScript data definitions |

**One important distinction\:** Your original application does not actually use AI or streaming. So `useStreamRun.ts` will be used as a request-management hook, not as a fake AI streaming implementation. Likewise, the demo sign-in will remain local-only; it will not provide real authentication.

## 3\. Create and paste the files

Open each file in VS Code, select its contents, and paste the corresponding code below.

### File 1 - `src/types/xray.ts`

This defines the structure of validation results, user information and history.

```typescript

export interface CheckResult {
  id: string;
  errors: string[];
  facts: Record<string, string>;
}

export interface UserProfile {
  name: string;
  email: string;
}

export interface HistoryItem {
  when: string;
  result: string;
  input: string;
}

export type Theme = "dark" | "light";
```

### File 2 - `src/lib/pricing.ts`

Controls the free usage limit and trial duration.

```typescript

export const FREE_CHECKS = 5;

export const TRIAL_DAYS = 14;

export const MAX_BATCH_SIZE = 1000;

export function getDaysLeft(startDate: number): number {
  const elapsed = Math.floor(
    (Date.now() - startDate) / 86400000
  );

  return Math.max(0, TRIAL_DAYS - elapsed);
}
```

### File 3 - `src/lib/metrics.ts`

This is the main validation engine. It checks the format of CIN and LLPIN numbers.

```typescript

import type { CheckResult } from "@/types/xray";

const STATES: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  CT: "Chhattisgarh",
  DN: "Dadra and Nagar Haveli",
  DD: "Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OR: "Odisha",
  OD: "Odisha",
  PY: "Puducherry",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TG: "Telangana",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UR: "Uttarakhand",
  UT: "Uttarakhand",
  WB: "West Bengal",
};

const TYPES: Record<string, string> = {
  PLC: "Public limited company",
  PTC: "Private limited company",
  OPC: "One person company",
  GOI: "Government company (central)",
  SGC: "Government company (state)",
  NPL: "Not-for-profit company",
  FTC: "Subsidiary of a foreign company",
  FLC: "Financial lease company (public)",
  GAP: "General association (public)",
  GAT: "General association (private)",
  ULL: "Public company with unlimited liability",
  ULT: "Private company with unlimited liability",
};

export function checkNumber(raw: string): CheckResult {
  const id = raw.replace(/\s/g, "").toUpperCase();

  const result: CheckResult = {
    id,
    errors: [],
    facts: {},
  };

  // LLPIN validation
  if (/^[A-Z]{3}-?\d{4}$/.test(id)) {
    result.id = `${id.slice(0, 3)}-${id.slice(-4)}`;

    if (result.id.endsWith("0000")) {
      result.errors.push("The number part cannot be 0000.");
    }

    result.facts = {
      Kind: "LLP",
      Listed: "No, LLPs have no listed shares",
      State: "Not part of an LLPIN",
      Year: "Not part of an LLPIN",
      Type: "Limited liability partnership",
    };

    return result;
  }

  if (/^[A-Z]{3}-?\d*$/.test(id)) {
    result.errors.push(
      `An LLPIN needs 3 letters and 4 digits. This has ${
        id.replace(/\D/g, "").length
      } digits.`
    );

    return result;
  }

  // CIN length validation
  if (id.length !== 21) {
    result.errors.push(
      `It has ${id.length} characters. A CIN has 21, and an LLPIN looks like AAA-1234.`
    );

    return result;
  }

  const part = (
    from: number,
    to: number,
    pattern: RegExp,
    message: string
  ) => {
    const value = id.slice(from, to);

    if (!pattern.test(value)) {
      result.errors.push(
        `${message} Found "${value}" at positions ${from + 1} to ${to}.`
      );
    }

    return value;
  };

  const listed = part(
    0, 1, /^[LU]$/,
    "The first character must be L (listed) or U (unlisted)."
  );

  part(
    1, 6, /^\d{5}$/,
    "The industry code must be 5 digits."
  );

  const state = part(
    6, 8, /^[A-Z]{2}$/,
    "The state code must be 2 letters."
  );

  const year = part(
    8, 12, /^\d{4}$/,
    "The year must be 4 digits."
  );

  const type = part(
    12, 15, /^[A-Z]{3}$/,
    "The company type must be 3 letters."
  );

  const number = part(
    15, 21, /^\d{6}$/,
    "The registration number must be 6 digits."
  );

  if (/^[A-Z]{2}$/.test(state) && !STATES[state]) {
    result.errors.push(
      `"${state}" is not a state code we recognise.`
    );
  }

  if (
    /^\d{4}$/.test(year) &&
    (+year < 1850 || +year > new Date().getFullYear())
  ) {
    result.errors.push(
      `${year} is not a possible year of incorporation.`
    );
  }

  if (/^[A-Z]{3}$/.test(type) && !TYPES[type]) {
    result.errors.push(
      `"${type}" is not a company type we recognise.`
    );
  }

  if (number === "000000") {
    result.errors.push(
      "The registration number cannot be all zeros."
    );
  }

  if (result.errors.length === 0) {
    result.facts = {
      Kind: "Company",
      Listed: listed === "L" ? "Listed" : "Unlisted",
      State: STATES[state],
      Year: year,
      Type: TYPES[type],
    };
  }

  return result;
}
```

### File 4 - `src/app/api/proxy/route.ts`

This creates the backend endpoint that receives numbers and returns validation results.

```typescript

import { NextRequest, NextResponse } from "next/server";
import { checkNumber } from "@/lib/metrics";
import { MAX_BATCH_SIZE } from "@/lib/pricing";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!Array.isArray(body.numbers)) {
      return NextResponse.json(
        { error: "Numbers must be provided as an array." },
        { status: 400 }
      );
    }

    if (body.numbers.length > MAX_BATCH_SIZE) {
      return NextResponse.json(
        { error: "Maximum 1000 numbers allowed." },
        { status: 400 }
      );
    }

    if (!body.numbers.every(
      (item: unknown) => typeof item === "string"
    )) {
      return NextResponse.json(
        { error: "All numbers must be text." },
        { status: 400 }
      );
    }

    const results = body.numbers
      .map((number: string) => number.trim())
      .filter(Boolean)
      .map(checkNumber);

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request." },
      { status: 500 }
    );
  }
}
```

### File 5 - `src/hooks/useLocalKeys.ts`

This handles browser storage, theme preferences, user information, free usage and checking history.

```typescript

"use client";

import { useEffect, useState } from "react";
import type {
  Theme,
  UserProfile,
  HistoryItem,
} from "@/types/xray";

export function useLocalKeys() {
  const [theme, setTheme] = useState<Theme>("light");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [used, setUsed] = useState(0);
  const [trialStart, setTrialStart] = useState(0);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    setTheme(
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
    );

    try {
      const savedUser = localStorage.getItem("user");
      setUser(savedUser ? JSON.parse(savedUser) : null);

      setUsed(Number(localStorage.getItem("used") || 0));

      setTrialStart(
        Number(localStorage.getItem("trialStart") || 0)
      );

      const savedHistory = localStorage.getItem("history");
      setHistory(savedHistory ? JSON.parse(savedHistory) : []);
    } catch {
      setUser(null);
      setUsed(0);
      setHistory([]);
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme, ready]);

  useEffect(() => {
    if (!ready) return;

    localStorage.setItem("used", String(used));
    localStorage.setItem("history", JSON.stringify(history));

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }

    if (trialStart) {
      localStorage.setItem("trialStart", String(trialStart));
    }
  }, [user, used, history, trialStart, ready]);

  function toggleTheme() {
    setTheme(current =>
      current === "dark" ? "light" : "dark"
    );
  }

  function signIn(name: string, email: string) {
    setUser({ name, email });

    if (!trialStart) {
      setTrialStart(Date.now());
    }
  }

  function signOut() {
    setUser(null);
  }

  function addHistory(item: HistoryItem) {
    setHistory(current => [item, ...current].slice(0, 20));
  }

  function clearHistory() {
    setHistory([]);
  }

  return {
    theme,
    user,
    used,
    history,
    trialStart,
    ready,
    setUsed,
    toggleTheme,
    signIn,
    signOut,
    addHistory,
    clearHistory,
  };
}
```

### File 6 - `src/hooks/useStreamRun.ts`

This handles the request to the API and manages loading and error states.

```typescript

"use client";

import { useState } from "react";
import type { CheckResult } from "@/types/xray";

export function useStreamRun() {
  const [results, setResults] = useState<CheckResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function run(numbers: string[]) {
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch("/api/proxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ numbers }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed.");
      }

      setResults(data.results);
      return data.results as CheckResult[];
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong.";

      setError(message);
      return [];
    } finally {
      setLoading(false);
    }
  }

  function clearResults() {
    setResults([]);
    setError("");
  }

  return {
    results,
    loading,
    error,
    run,
    clearResults,
  };
}
```

### File 7 - `src/app/layout.tsx`

This is the root layout. Next.js uses it to wrap your application.

```tsx

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CIN & LLPIN Checker",
  description:
    "Check the format and structure of Indian CIN and LLPIN numbers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
```

### File 8 - `src/app/page.tsx`

This is your main frontend. It brings together the validation engine, hooks, usage limits, results, CSV export, history and theme toggle.

```tsx

"use client";

import { useState } from "react";
import { useLocalKeys } from "@/hooks/useLocalKeys";
import { useStreamRun } from "@/hooks/useStreamRun";
import { FREE_CHECKS, getDaysLeft, MAX_BATCH_SIZE } from "@/lib/pricing";
import type { CheckResult } from "@/types/xray";

export default function Home() {
  const {
    theme,
    user,
    used,
    history,
    trialStart,
    ready,
    setUsed,
    toggleTheme,
    signIn,
    signOut,
    addHistory,
    clearHistory,
  } = useLocalKeys();

  const {
    results,
    loading,
    error,
    run,
    clearResults,
  } = useStreamRun();

  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");

  const daysLeft = trialStart
    ? getDaysLeft(trialStart)
    : 0;

  const trialActive = !!user && daysLeft > 0;
  const canCheck = trialActive || used < FREE_CHECKS;

  async function handleCheck() {
    const lines = input
      .split(/[\n,;]+/)
      .map(value => value.trim())
      .filter(Boolean);

    if (!lines.length) {
      setSummary("Enter a CIN or LLPIN to begin.");
      return;
    }

    if (lines.length > MAX_BATCH_SIZE) {
      setSummary("Maximum 1000 numbers allowed at once.");
      return;
    }

    if (!canCheck) {
      setSummary("You have used your free checks. Sign in to start a trial.");
      return;
    }

    if (!trialActive) {
      setUsed(current => current + 1);
    }

    const checked = await run(lines);

    if (!checked.length) return;

    const valid = checked.filter(
      (item: CheckResult) => item.errors.length === 0
    ).length;

    const message =
      `${checked.length} checked: ${valid} valid, ` +
      `${checked.length - valid} not valid.`;

    setSummary(message);

    if (user) {
      addHistory({
        when: new Date().toLocaleString("en-IN"),
        result: message,
        input: lines.join("\n"),
      });
    }
  }

  function handleClear() {
    setInput("");
    setSummary("");
    clearResults();
  }

  function handleExample() {
    setInput(
      "L17110MH1973PLC019786\n" +
      "AAA-1234\n" +
      "U72200KA2015PTC12345\n" +
      "X72200ZZ2015PTC123456"
    );

    setSummary("");
    clearResults();
  }

  function downloadCSV() {
    if (!results.length) return;

    const keys = ["Kind", "Listed", "State", "Year", "Type"];

    const quote = (value: unknown) => {
      const safe = String(value ?? "")
        .replace(/^[=+\-@]/, "'$&")
        .replace(/"/g, '""');

      return `"${safe}"`;
    };

    const rows = [
      ["Number", "Valid", ...keys, "Problems"],
      ...results.map(item => [
        item.id,
        item.errors.length ? "No" : "Yes",
        ...keys.map(key => item.facts[key] || ""),
        item.errors.join(" "),
      ]),
    ];

    const csv = rows
      .map(row => row.map(quote).join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "cin-results.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  function handleSignIn() {
    if (!name.trim() || !email.trim()) {
      setSummary("Enter your name and email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSummary("Enter a valid email address.");
      return;
    }

    signIn(name.trim(), email.trim().toLowerCase());
    setName("");
    setEmail("");
    setSummary("Demo profile created.");
  }

  if (!ready) {
    return <div className="loading-screen">Loading...</div>;
  }

  return (
    <>
      <header className="site-header">
        <nav className="topbar">
          <a className="brand" href="#">
            <span className="brand-icon">C</span>
            CIN Checker
          </a>

          <div className="nav-actions">
            <button
              className="button button-ghost"
              onClick={toggleTheme}
            >
              {theme === "dark" ? "☀ Light mode" : "☾ Dark mode"}
            </button>

            {user ? (
              <button
                className="button button-outline"
                onClick={signOut}
              >
                Sign out
              </button>
            ) : (
              <a href="#account" className="button button-outline">
                Sign in
              </a>
            )}
          </div>
        </nav>

        <section className="hero">
          <div className="eyebrow">COMPANY IDENTIFICATION TOOL</div>

          <h1>
            Check CINs
            <br />
            <span>and LLPINs.</span>
          </h1>

          <p>
            Understand the structure of Indian company
            identification numbers in seconds.
          </p>
        </section>
      </header>

      <main className="main-content">
        <section className="checker-card">
          <div className="section-heading">
            <div>
              <span className="eyebrow">VALIDATION</span>
              <h2>Enter your numbers</h2>
            </div>

            <span className="format-badge">CIN / LLPIN</span>
          </div>

          <label htmlFor="numbers">
            Paste one number per line
          </label>

          <textarea
            id="numbers"
            value={input}
            onChange={event => setInput(event.target.value)}
            spellCheck={false}
            placeholder={"L17110MH1973PLC019786\nAAA-1234"}
          />

          <div className="button-row">
            <button
              className="button button-primary"
              onClick={handleCheck}
              disabled={loading}
            >
              {loading ? "Checking..." : "Check numbers →"}
            </button>

            <button
              className="button button-secondary"
              onClick={handleExample}
            >
              Try example
            </button>

            <button
              className="button button-secondary"
              onClick={handleClear}
            >
              Clear
            </button>

            {results.length > 0 && (
              <button
                className="button button-secondary"
                onClick={downloadCSV}
              >
                ↓ Download CSV
              </button>
            )}
          </div>

          <div className="quota">
            {trialActive
              ? `Free trial: unlimited checks, ${daysLeft} days left.`
              : `${Math.max(0, FREE_CHECKS - used)} of ${FREE_CHECKS} free checks left.`}
          </div>

          {error && <p className="error-message">{error}</p>}
        </section>

        {summary && (
          <p className="summary" role="status">
            {summary}
          </p>
        )}

        {results.map((item, index) => {
          const valid = item.errors.length === 0;

          return (
            <article
              className={`result-card ${valid ? "valid" : "invalid"}`}
              key={`${item.id}-${index}`}
            >
              <div className="result-top">
                <h3>{item.id || "(Empty number)"}</h3>

                <span className={`status ${valid ? "success" : "danger"}`}>
                  {valid ? "✓ Valid format" : "✕ Not valid"}
                </span>
              </div>

              {valid ? (
                <dl className="facts-grid">
                  {Object.entries(item.facts).map(([key, value]) => (
                    <div className="fact" key={key}>
                      <dt>{key}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <ul className="error-list">
                  {item.errors.map((message, i) => (
                    <li key={i}>{message}</li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}

        {!results.length && !summary && (
          <div className="empty-state">
            <div className="empty-icon">⌕</div>
            <h3>Ready when you are</h3>
            <p>Your validation results will appear here.</p>
          </div>
        )}

        {user && (
          <section className="history-card" id="account">
            <div className="section-heading">
              <div>
                <span className="eyebrow">YOUR ACCOUNT</span>
                <h2>Welcome, {user.name}</h2>
                <p>{user.email}</p>
              </div>

              <button
                className="button button-secondary"
                onClick={clearHistory}
              >
                Clear history
              </button>
            </div>

            <h3>Recent checks</h3>

            {history.length === 0 ? (
              <p>No checks saved yet.</p>
            ) : (
              history.map((item, index) => (
                <div className="history-item" key={index}>
                  <div>
                    <strong>{item.result}</strong>
                    <p>{item.when}</p>
                  </div>

                  <button
                    className="button button-secondary"
                    onClick={() => {
                      setInput(item.input);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Open
                  </button>
                </div>
              ))
            )}
          </section>
        )}

        {!user && (
          <section className="account-card" id="account">
            <span className="eyebrow">SAVE YOUR WORK</span>
            <h2>Create a demo profile</h2>
            <p>
              Save your recent 20 checks in this browser and
              start a 14-day demo trial.
            </p>

            <div className="account-form">
              <input
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="Your name"
              />

              <input
                type="email"
                value={email}
                onChange={event => setEmail(event.target.value)}
                placeholder="Email address"
              />

              <button
                className="button button-primary"
                onClick={handleSignIn}
              >
                Start free trial
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div>
          <strong>CIN Checker</strong>
          <p>
            A format-validation tool, not an official government service.
          </p>
        </div>

        <div className="footer-links">
          <span>About</span>
          <span>Help</span>
          <span>Contact</span>
        </div>

        <p className="footer-note">
          This tool checks number formats only. It does not verify
          company registration against official records.
        </p>
      </footer>
    </>
  );
}
```

### File 9 - `src/app/globals.css`

This is where the new colour palettes are applied. It also controls buttons, cards, typography, inputs, validation results and responsive layouts.

```css

/* =====================================
   1. LIGHT THEME
===================================== */

:root {
  --bg: #FFF4F4;
  --surface: #FFFFFF;
  --surface-alt: #FFD6E0;
  --primary: #3A86FF;
  --secondary: #BDB2FF;
  --text: #14213D;
  --muted: #667085;
  --border: #E8DCE5;
  --success: #16865D;
  --danger: #D13B55;

  color-scheme: light;
}

/* =====================================
   2. DARK THEME
===================================== */

:root[data-theme="dark"] {
  --bg: #010736;
  --surface: #0D1C42;
  --surface-alt: #22396F;
  --primary: #3A86FF;
  --secondary: #BDB2FF;
  --text: #FCF1D0;
  --muted: #B7C3DF;
  --border: #22396F;
  --success: #78D6AE;
  --danger: #FF9BAE;

  color-scheme: dark;
}

/* =====================================
   3. GLOBAL STYLES
===================================== */

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: Arial, Helvetica, sans-serif;
  font-size: 15px;
  line-height: 1.6;
  transition: background 0.2s, color 0.2s;
}

button,
input,
textarea {
  font: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

button:focus-visible,
input:focus-visible,
textarea:focus-visible,
a:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 3px;
}

.loading-screen {
  min-height: 100vh;
  display: grid;
  place-items: center;
  color: var(--text);
}

/* =====================================
   4. HEADER AND NAVIGATION
===================================== */

.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.topbar {
  max-width: 1100px;
  margin: auto;
  padding: 18px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  font-size: 19px;
  font-weight: 800;
  text-decoration: none;
}

.brand-icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  background: var(--primary);
  color: white;
  border-radius: 10px;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hero {
  max-width: 1100px;
  margin: auto;
  padding: 65px 24px 75px;
}

.eyebrow {
  color: var(--primary);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.hero h1 {
  font-size: clamp(38px, 7vw, 68px);
  line-height: 1.08;
  letter-spacing: -2px;
  margin: 16px 0;
}

.hero h1 span {
  color: var(--primary);
}

.hero p {
  max-width: 520px;
  color: var(--muted);
  font-size: 17px;
}

/* =====================================
   5. MAIN CONTENT
===================================== */

.main-content {
  width: min(850px, calc(100% - 32px));
  margin: 45px auto 70px;
}

.checker-card,
.history-card,
.account-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 25px;
  margin-bottom: 22px;
}

.checker-card {
  border-top: 4px solid var(--primary);
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 24px;
}

.section-heading h2,
.account-card h2 {
  font-size: 23px;
  margin: 5px 0;
}

.section-heading p,
.account-card p {
  color: var(--muted);
  margin: 4px 0;
}

.format-badge {
  padding: 6px 12px;
  background: var(--secondary);
  color: #14213D;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 800;
}

/* =====================================
   6. INPUTS
===================================== */

label {
  display: block;
  margin-bottom: 9px;
  font-weight: 700;
}

textarea,
input {
  width: 100%;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg);
  color: var(--text);
  outline: none;
}

textarea {
  min-height: 175px;
  resize: vertical;
  font-family: monospace;
  line-height: 1.8;
}

textarea:focus,
input:focus {
  border-color: var(--primary);
}

textarea::placeholder,
input::placeholder {
  color: var(--muted);
  opacity: 0.8;
}

/* =====================================
   7. BUTTONS
===================================== */

.button-row,
.account-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: 10px 16px;
  border: 1px solid var(--border);
  border-radius: 9px;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.15s, opacity 0.15s;
}

.button:hover {
  transform: translateY(-1px);
}

.button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.button-primary {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.button-secondary,
.button-outline {
  background: var(--surface);
  color: var(--text);
}

.button-ghost {
  background: transparent;
  color: var(--text);
}

/* =====================================
   8. QUOTA AND SUMMARY
===================================== */

.quota {
  margin-top: 17px;
  font-size: 13px;
  color: var(--muted);
}

.summary {
  margin: 22px 0;
  font-weight: 800;
}

.error-message {
  color: var(--danger);
  font-weight: 600;
}

/* =====================================
   9. VALIDATION RESULTS
===================================== */

.result-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 5px solid var(--success);
  border-radius: 12px;
  padding: 20px;
  margin: 14px 0;
}

.result-card.invalid {
  border-left-color: var(--danger);
}

.result-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.result-top h3 {
  font-family: monospace;
  overflow-wrap: anywhere;
  margin: 0;
  font-size: 17px;
}

.status {
  font-size: 13px;
  font-weight: 800;
}

.status.success {
  color: var(--success);
}

.status.danger {
  color: var(--danger);
}

.facts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin: 20px 0 0;
}

.fact dt {
  color: var(--muted);
  font-size: 12px;
}

.fact dd {
  font-weight: 700;
  margin: 3px 0 0;
}

.error-list {
  color: var(--danger);
  padding-left: 20px;
}

/* =====================================
   10. EMPTY STATE
===================================== */

.empty-state {
  text-align: center;
  padding: 45px 20px;
  color: var(--muted);
}

.empty-state h3 {
  color: var(--text);
  margin-bottom: 5px;
}

.empty-icon {
  display: inline-grid;
  place-items: center;
  width: 55px;
  height: 55px;
  border-radius: 16px;
  background: var(--secondary);
  color: #14213D;
  font-size: 30px;
}

/* =====================================
   11. ACCOUNT AND HISTORY
===================================== */

.account-form input {
  flex: 1 1 180px;
  min-width: 0;
}

.history-card {
  scroll-margin-top: 25px;
}

.history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding: 14px 0;
  border-top: 1px solid var(--border);
}

.history-item p {
  color: var(--muted);
  font-size: 12px;
  margin: 4px 0 0;
}

/* =====================================
   12. FOOTER
===================================== */

.footer {
  background: var(--surface);
  border-top: 1px solid var(--border);
  padding: 28px max(24px, calc((100% - 1100px) / 2));
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20px;
}

.footer p {
  color: var(--muted);
  font-size: 13px;
}

.footer-links {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: var(--muted);
}

.footer-note {
  width: 100%;
  border-top: 1px solid var(--border);
  padding-top: 15px;
}

/* =====================================
   13. MOBILE RESPONSIVENESS
===================================== */

@media (max-width: 600px) {
  .topbar {
    padding: 14px;
  }

  .brand {
    font-size: 15px;
  }

  .nav-actions {
    gap: 5px;
  }

  .button {
    padding: 9px 11px;
    font-size: 12px;
  }

  .hero {
    padding: 45px 20px;
  }

  .main-content {
    margin-top: 25px;
  }

  .checker-card,
  .history-card,
  .account-card {
    padding: 17px;
  }

  .button-row .button {
    flex: 1 1 auto;
  }

  .footer {
    padding: 25px 20px;
  }
}
```

---

## 4\. Final steps in VS Code

Once you've pasted all the files\:

**Step 1.** Save everything using `Cmd + S`\.

**Step 2.** Open Terminal inside VS Code\:

`Terminal → New Terminal`

**Step 3.** Run\:

```bash
npm run lint
```

Fix any reported errors before proceeding.

**Step 4.** Build the application\:

```bash
npm run build
```

**Step 5.** Start the application\:

```bash
npm run dev
```

**Step 6.** Open\:

[http://localhost:3000](http://localhost:3000/?utm_source=chatgpt.com)

## 5\. Important things to know

There are three limitations in this first conversion\:

1. **Format validation only\:** Just like your original code, it does not connect to MCA records to verify whether a company actually exists.
2. **Demo authentication\:** Sign-in is browser-based, not secure account authentication. The demo trial is not a real paid subscription.
3. **Usage limits\:** The five-check allowance currently counts each batch submission as one check, rather than counting each individual number.

Also, your original code has a few legacy company-type and state-code assumptions. This conversion preserves those rules rather than independently certifying them as current MCA standards.

**My recommendation\:** First get this version running successfully. Then we can improve the interface and add actual MCA data integration, proper authentication and more reliable usage tracking without mixing those features into the initial setup.

## Prompt:
1/1/2027, 2:52:37 PM

cin-checker/
├── index.html    (what you see)
├── style.css     (colours and layout)
├── app.js        (checking, sign-in, history)
└── ai-chats/     (your chat exports)
use this

## Response:
1/1/2027, 2:52:39 PM · gpt-6

Perfect. We'll simplify the project and use your **original HTML, CSS and JavaScript setup** instead of Next.js and TypeScript.

This means you don't need `src/`, `hooks/`, `lib/`, `types/`, or `npm run dev`\.

## 1\. Your new project structure

Create this manually in VS Code\:

**cin-checker**

**index.html**

(HTML)

**style.css**

(CSS)

**app.js**

(JavaScript)

**ai-chats/**

(Folder)

## 2\. What each file does

| File | Responsibility |
|--------|--------|
| `index.html` | Everything users see: headings, buttons, input fields and result containers. |
| `style.css` | Layout, typography, responsive design and your two colour themes. |
| `app.js` | CIN/LLPIN checking, sign-in, history, free limits and CSV download. |
| `ai-chats/` | Store exported AI conversations and project references. |

## 3\. How to create it manually

1. Open VS Code.
2. Select **File → Open Folder**\.
3. Create or select `cin-checker`\.
4. Right-click the folder in Explorer.
5. Select **New File** and create `index.html`\.
6. Repeat for `style.css` and `app.js`\.
7. Right-click again → **New Folder** → `ai-chats`\.

## 4\. How the three files communicate

**index.html**

Page structure and elements

**style.css**

Appearance and colours

**app.js**

Logic and functionality

**Your CIN Checker website**

## 5\. How to run your project

You no longer need npm commands.

Install the **Live Server** extension in VS Code\:

1. Open Extensions (`Cmd + Shift + X`\).
2. Search for `Live Server`\.
3. Install it.
4. Right-click `index.html`\.
5. Select **Open with Live Server**\.

Your website will open in your browser, usually at `http://127.0.0.1:5500`\.

---

**Next step\:** We'll split your original uploaded code into these three files, preserve all its functionality and apply your exact dark and light palettes.

Start by creating the four items above. Then we can populate `index.html`, `style.css` and `app.js` individually.

## Prompt:
1/1/2027, 2:54:47 PM

give me file wise  code

## Response:
1/1/2027, 2:55:19 PM · gpt-6

We'll use your **original CIN/LLPIN Checker code**, split into exactly three files. I've also updated the colour system to match both reference images.

You will have\:

1. `index.html` - website structure.
2. `style.css` - complete styling and dark/light themes.
3. `app.js` - validation, sign-in, history, usage limits and CSV export.

**Important\:** These are standalone HTML, CSS and JavaScript files. No Next.js, React, TypeScript or npm installation is required.

## File 1 - `index.html`

Open `index.html`, paste the entire code below and save it.

```html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <meta name="description" content="Check the format of Indian CIN and LLPIN numbers.">

  <title>CIN & LLPIN Checker</title>

  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>

<body>

  <!-- HEADER -->
  <header class="site-header">

    <nav class="topbar">
      <a href="#" class="brand">
        <span class="brand-icon">C</span>
        CIN Checker
      </a>

      <div class="nav-actions">
        <button id="theme" class="button button-ghost">
          Dark mode
        </button>

        <button id="account" class="button button-outline">
          Sign in
        </button>
      </div>
    </nav>

    <!-- HERO SECTION -->
    <section class="hero">

      <div class="eyebrow">
        COMPANY IDENTIFICATION TOOL
      </div>

      <h1>
        Check CINs
        <br>
        <span>and LLPINs.</span>
      </h1>

      <p class="hero-description">
        A CIN is the 21-character number given to an Indian
        company when it is registered. An LLPIN identifies
        a limited liability partnership.
      </p>

      <p class="hero-subtitle">
        Paste one number per line to check its format and
        understand what it represents.
      </p>

      <div class="choice" id="choice">
        <button id="guest" class="button button-primary">
          Check for free
        </button>

        <button id="join" class="button button-outline">
          Sign in to save history
        </button>
      </div>

    </section>

  </header>

  <!-- MAIN CONTENT -->
  <main class="main-content">

    <!-- CHECKER PANEL -->
    <section class="checker-card">

      <div class="section-heading">

        <div>
          <div class="eyebrow">VALIDATION</div>
          <h2>Enter your numbers</h2>
        </div>

        <span class="format-badge">
          CIN / LLPIN
        </span>

      </div>

      <label for="input">
        Your numbers
      </label>

      <textarea
        id="input"
        spellcheck="false"
        placeholder="L17110MH1973PLC019786&#10;AAA-1234"
      ></textarea>

      <div class="button-row">

        <button id="check" class="button button-primary">
          Check numbers →
        </button>

        <button id="example" class="button button-secondary">
          Try an example
        </button>

        <button id="clear" class="button button-secondary">
          Clear
        </button>

        <button id="csv" class="button button-secondary" hidden>
          ↓ Download CSV
        </button>

      </div>

      <p id="quota" class="quota"></p>

    </section>

    <!-- SUMMARY -->
    <p id="summary" class="summary" role="status"></p>

    <!-- RESULTS -->
    <section id="results"></section>

    <!-- ACCOUNT HISTORY -->
    <section id="history" class="history-card" hidden></section>

    <!-- SIGN IN -->
    <section id="account-panel" class="account-card">

      <div class="eyebrow">YOUR ACCOUNT</div>

      <h2>Save your checking history</h2>

      <p>
        Create a demo profile to save your last 20 checks
        in this browser.
      </p>

      <div class="account-form">
        <input
          id="profile-name"
          type="text"
          placeholder="Your name"
        >

        <input
          id="profile-email"
          type="email"
          placeholder="Email address"
        >

        <button id="profile-submit" class="button button-primary">
          Start free trial
        </button>
      </div>

      <p id="profile-message" role="alert"></p>

    </section>

    <!-- EMPTY STATE -->
    <section id="empty-state" class="empty-state">

      <div class="empty-icon">⌕</div>

      <h3>Ready when you are</h3>

      <p>
        Your validation results will appear here.
      </p>

    </section>

  </main>

  <!-- FOOTER -->
  <footer class="footer">

    <div class="footer-brand">
      <strong>CIN Checker</strong>

      <p>
        A simple company identification number checker.
      </p>
    </div>

    <div class="footer-links">

      <details>
        <summary>About</summary>

        <p>
          This tool checks the format of CINs and LLPINs.
          It is not an official government service.
        </p>
      </details>

      <details>
        <summary>Help</summary>

        <p>
          Enter one number per line and select Check numbers.
          Guest users receive five free batch checks.
        </p>
      </details>

      <details>
        <summary>Contact</summary>

        <p>
          For assistance, contact your project administrator.
        </p>
      </details>

    </div>

    <p class="footer-note">
      This tool checks formats only. It does not verify
      company registration against official MCA records.
    </p>

  </footer>

  <!-- SIGN IN DIALOG -->
  <dialog id="dlg">

    <h3 id="dt"></h3>

    <div id="db"></div>

    <p id="err" role="alert"></p>

    <button id="close" class="button button-secondary">
      Close
    </button>

  </dialog>

</body>
</html>
```

## File 2 - `style.css`

Open `style.css`, paste the entire code below and save it.

This file contains your exact reference palettes\:

- Dark: `#010736`, `#0D1C42`, `#22396F`, `#FCF1D0`
- Light: `#3A86FF`, `#BDB2FF`, `#FFD6E0`, `#FFF4F4`

```css

/* =========================================
   CIN CHECKER
   LIGHT THEME
========================================= */

:root {
  --bg: #FFF4F4;
  --surface: #FFFFFF;
  --surface-alt: #FFD6E0;

  --primary: #3A86FF;
  --secondary: #BDB2FF;

  --text: #14213D;
  --muted: #667085;

  --border: #E8DCE5;

  --success: #16865D;
  --danger: #D13B55;

  color-scheme: light;
}

/* =========================================
   DARK THEME
========================================= */

:root[data-theme="dark"] {
  --bg: #010736;
  --surface: #0D1C42;
  --surface-alt: #22396F;

  --primary: #3A86FF;
  --secondary: #BDB2FF;

  --text: #FCF1D0;
  --muted: #B7C3DF;

  --border: #22396F;

  --success: #78D6AE;
  --danger: #FF9BAE;

  color-scheme: dark;
}

/* =========================================
   GLOBAL RESET
========================================= */

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);

  font-family: Inter, Arial, Helvetica, sans-serif;

  font-size: 15px;
  line-height: 1.6;

  transition:
    background 0.25s ease,
    color 0.25s ease;
}

button,
input,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 3px;
}

[hidden] {
  display: none !important;
}

/* =========================================
   HEADER
========================================= */

.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.topbar {
  max-width: 1100px;
  margin: auto;

  padding: 18px 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;

  color: var(--text);
  font-size: 19px;
  font-weight: 800;

  text-decoration: none;
}

.brand-icon {
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;

  background: var(--primary);
  color: #FFFFFF;

  border-radius: 10px;
  font-weight: 800;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* =========================================
   HERO
========================================= */

.hero {
  max-width: 1100px;
  margin: auto;

  padding: 65px 24px 70px;
}

.eyebrow {
  color: var(--primary);

  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.hero h1 {
  font-size: clamp(38px, 7vw, 68px);

  line-height: 1.08;
  letter-spacing: -2px;

  margin: 16px 0;
}

.hero h1 span {
  color: var(--primary);
}

.hero-description {
  max-width: 580px;

  color: var(--muted);
  font-size: 17px;
}

.hero-subtitle {
  color: var(--muted);
  font-size: 14px;
}

.choice {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  margin-top: 24px;
}

/* =========================================
   MAIN CONTENT
========================================= */

.main-content {
  width: min(850px, calc(100% - 32px));

  margin: 45px auto 70px;
}

.checker-card,
.history-card,
.account-card {
  background: var(--surface);

  border: 1px solid var(--border);
  border-radius: 16px;

  padding: 25px;
  margin-bottom: 22px;
}

.checker-card {
  border-top: 4px solid var(--primary);
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;

  flex-wrap: wrap;
  gap: 15px;

  margin-bottom: 24px;
}

.section-heading h2,
.account-card h2 {
  font-size: 23px;
  margin: 5px 0;
}

.format-badge {
  background: var(--secondary);
  color: #14213D;

  padding: 6px 12px;

  border-radius: 20px;

  font-size: 11px;
  font-weight: 800;
}

/* =========================================
   INPUTS
========================================= */

label {
  display: block;

  margin-bottom: 9px;

  font-weight: 700;
}

textarea,
input {
  width: 100%;

  padding: 14px;

  border: 1px solid var(--border);
  border-radius: 10px;

  background: var(--bg);
  color: var(--text);

  outline: none;
}

textarea {
  min-height: 175px;

  resize: vertical;

  font-family: monospace;
  line-height: 1.8;
}

textarea:focus,
input:focus {
  border-color: var(--primary);
}

textarea::placeholder,
input::placeholder {
  color: var(--muted);
  opacity: 0.8;
}

/* =========================================
   BUTTONS
========================================= */

.button-row,
.account-form {
  display: flex;
  flex-wrap: wrap;

  gap: 10px;
  margin-top: 16px;
}

.button {
  display: inline-flex;

  align-items: center;
  justify-content: center;

  padding: 10px 16px;

  border: 1px solid var(--border);
  border-radius: 9px;

  font-weight: 700;

  text-decoration: none;

  transition:
    transform 0.15s ease,
    opacity 0.15s ease;
}

.button:hover {
  transform: translateY(-2px);
}

.button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.button-primary {
  background: var(--primary);
  color: #FFFFFF;
  border-color: var(--primary);
}

.button-secondary,
.button-outline {
  background: var(--surface);
  color: var(--text);
}

.button-ghost {
  background: transparent;
  color: var(--text);
}

/* =========================================
   QUOTA AND SUMMARY
========================================= */

.quota {
  margin-top: 17px;

  color: var(--muted);
  font-size: 13px;
}

.summary {
  margin: 22px 0;

  font-weight: 800;
}

.error-message,
#err {
  color: var(--danger);
}

/* =========================================
   VALIDATION RESULTS
========================================= */

.result-card {
  background: var(--surface);

  border: 1px solid var(--border);
  border-left: 5px solid var(--success);

  border-radius: 12px;

  padding: 20px;
  margin: 14px 0;
}

.result-card.invalid {
  border-left-color: var(--danger);
}

.result-top {
  display: flex;

  justify-content: space-between;
  align-items: center;

  flex-wrap: wrap;
  gap: 12px;
}

.result-top h3 {
  font-family: monospace;

  overflow-wrap: anywhere;

  margin: 0;
  font-size: 17px;
}

.status {
  font-size: 13px;
  font-weight: 800;
}

.status.success {
  color: var(--success);
}

.status.danger {
  color: var(--danger);
}

.facts-grid {
  display: grid;

  grid-template-columns:
    repeat(auto-fit, minmax(150px, 1fr));

  gap: 16px;

  margin: 20px 0 0;
}

.fact dt {
  color: var(--muted);
  font-size: 12px;
}

.fact dd {
  margin: 3px 0 0;
  font-weight: 700;
}

.error-list {
  color: var(--danger);
  padding-left: 20px;
}

/* =========================================
   EMPTY STATE
========================================= */

.empty-state {
  text-align: center;

  padding: 45px 20px;

  color: var(--muted);
}

.empty-state h3 {
  color: var(--text);
  margin-bottom: 5px;
}

.empty-icon {
  display: inline-grid;
  place-items: center;

  width: 55px;
  height: 55px;

  border-radius: 16px;

  background: var(--secondary);
  color: #14213D;

  font-size: 30px;
}

/* =========================================
   ACCOUNT AND HISTORY
========================================= */

.account-card {
  display: none;
}

.account-form input {
  flex: 1 1 180px;
  min-width: 0;
}

.history-card h3 {
  margin-top: 25px;
}

.history-item {
  display: flex;

  align-items: center;
  justify-content: space-between;

  gap: 15px;

  padding: 14px 0;

  border-top: 1px solid var(--border);
}

.history-item p {
  color: var(--muted);
  font-size: 12px;

  margin: 4px 0 0;
}

.history-item button {
  flex-shrink: 0;
}

/* =========================================
   FOOTER
========================================= */

.footer {
  background: var(--surface);

  border-top: 1px solid var(--border);

  padding: 28px max(24px, calc((100% - 1100px) / 2));

  display: flex;
  flex-wrap: wrap;

  justify-content: space-between;
  gap: 20px;
}

.footer p {
  color: var(--muted);
  font-size: 13px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

details {
  max-width: 230px;

  background: var(--bg);

  border: 1px solid var(--border);
  border-radius: 8px;

  padding: 12px;
}

summary {
  cursor: pointer;
  font-weight: 700;
}

details p {
  margin-bottom: 0;
}

.footer-note {
  width: 100%;

  border-top: 1px solid var(--border);
  padding-top: 15px;
}

/* =========================================
   SIGN-IN DIALOG
========================================= */

dialog {
  width: min(400px, 92vw);

  background: var(--surface);
  color: var(--text);

  border: 1px solid var(--border);
  border-radius: 14px;

  padding: 24px;
}

dialog::backdrop {
  background: rgba(0, 0, 0, 0.65);
}

dialog h3 {
  margin-top: 0;
}

dialog label {
  margin-top: 12px;
}

dialog input {
  margin-top: 5px;
  margin-bottom: 12px;
}

#err {
  font-size: 13px;
  font-weight: 600;
}

/* =========================================
   RESPONSIVE DESIGN
========================================= */

@media (max-width: 600px) {

  .topbar {
    padding: 14px;
  }

  .brand {
    font-size: 15px;
  }

  .nav-actions {
    gap: 5px;
  }

  .button {
    padding: 9px 11px;
    font-size: 12px;
  }

  .hero {
    padding: 45px 20px;
  }

  .main-content {
    margin-top: 25px;
  }

  .checker-card,
  .history-card {
    padding: 17px;
  }

  .button-row .button {
    flex: 1 1 auto;
  }

  .footer {
    padding: 25px 20px;
  }

  .footer-links {
    flex-direction: column;
  }

}
```

## File 3 - `app.js`

This is the main functionality file.

It handles\:

- CIN and LLPIN format validation.
- State, year and company-type identification.
- Free checking limits and 14-day demo trial.
- Demo sign-in and profile.
- Previous checking history.
- CSV downloads.
- Dark/light theme switching.
- Example and clear buttons.

Open `app.js`, paste the entire code below and save it.

```javascript

/* =========================================
   CIN CHECKER
   MAIN JAVASCRIPT
========================================= */

/* =========================================
   1. STATE AND COMPANY TYPE DATABASE
========================================= */

const STATES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  CT: "Chhattisgarh",
  DN: "Dadra and Nagar Haveli",
  DD: "Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OR: "Odisha",
  OD: "Odisha",
  PY: "Puducherry",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TG: "Telangana",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UR: "Uttarakhand",
  UT: "Uttarakhand",
  WB: "West Bengal"
};

const TYPES = {
  PLC: "Public limited company",
  PTC: "Private limited company",
  OPC: "One person company",
  GOI: "Government company (central)",
  SGC: "Government company (state)",
  NPL: "Not-for-profit company",
  FTC: "Subsidiary of a foreign company",
  FLC: "Financial lease company (public)",
  GAP: "General association (public)",
  GAT: "General association (private)",
  ULL: "Public company with unlimited liability",
  ULT: "Private company with unlimited liability"
};

/* =========================================
   2. CONFIGURATION
========================================= */

const FREE = 5;
const DAYS = 14;
const MAX = 1000;

let rows = [];

const $ = id => document.getElementById(id);

/* =========================================
   3. CIN AND LLPIN VALIDATION
========================================= */

function check(raw) {

  const id = raw.replace(/\s/g, "").toUpperCase();

  const result = {
    id,
    errors: [],
    facts: {}
  };

  // LLPIN CHECK

  if (/^[A-Z]{3}-?\d{4}$/.test(id)) {

    result.id =
      id.slice(0, 3) + "-" + id.slice(-4);

    if (result.id.endsWith("0000")) {
      result.errors.push(
        "The number part cannot be 0000."
      );
    }

    result.facts = {
      Kind: "LLP",
      Listed: "No, LLPs have no listed shares",
      State: "Not part of an LLPIN",
      Year: "Not part of an LLPIN",
      Type: "Limited liability partnership"
    };

    return result;
  }

  // INCOMPLETE LLPIN

  if (/^[A-Z]{3}-?\d*$/.test(id)) {

    result.errors.push(
      `An LLPIN needs 3 letters and 4 digits, like AAA-1234. This has ${id.replace(/\D/g, "").length} digits.`
    );

    return result;
  }

  // CIN LENGTH CHECK

  if (id.length !== 21) {

    result.errors.push(
      `It has ${id.length} characters. A CIN has 21, and an LLPIN looks like AAA-1234.`
    );

    return result;
  }

  // CIN COMPONENT VALIDATION

  const part = (from, to, pattern, message) => {

    const value = id.slice(from, to);

    if (!pattern.test(value)) {

      result.errors.push(
        `${message} Found "${value}" at ${
          to - from > 1
            ? `positions ${from + 1} to ${to}`
            : `position ${from + 1}`
        }.`
      );

    }

    return value;
  };

  const listed = part(
    0,
    1,
    /^[LU]$/,
    "The first character must be L (listed) or U (unlisted)."
  );

  part(
    1,
    6,
    /^\d{5}$/,
    "The industry code must be 5 digits."
  );

  const state = part(
    6,
    8,
    /^[A-Z]{2}$/,
    "The state code must be 2 letters."
  );

  const year = part(
    8,
    12,
    /^\d{4}$/,
    "The year must be 4 digits."
  );

  const type = part(
    12,
    15,
    /^[A-Z]{3}$/,
    "The company type must be 3 letters."
  );

  const number = part(
    15,
    21,
    /^\d{6}$/,
    "The registration number must be 6 digits."
  );

  // STATE CHECK

  if (/^[A-Z]{2}$/.test(state) && !STATES[state]) {

    result.errors.push(
      `"${state}" is not a state code we recognise.`
    );

  }

  // YEAR CHECK

  if (
    /^\d{4}$/.test(year) &&
    (+year < 1850 || +year > new Date().getFullYear())
  ) {

    result.errors.push(
      `${year} is not a possible year of incorporation.`
    );

  }

  // COMPANY TYPE CHECK

  if (/^[A-Z]{3}$/.test(type) && !TYPES[type]) {

    result.errors.push(
      `"${type}" is not a company type we recognise.`
    );

  }

  // REGISTRATION NUMBER CHECK

  if (number === "000000") {

    result.errors.push(
      "The registration number cannot be all zeros."
    );

  }

  // FINAL RESULT

  if (result.errors.length === 0) {

    result.facts = {
      Kind: "Company",
      Listed: listed === "L" ? "Listed" : "Unlisted",
      State: STATES[state],
      Year: year,
      Type: TYPES[type]
    };

  }

  return result;

}

/* =========================================
   4. HTML ELEMENT CREATION
========================================= */

function el(tag, text, cls) {

  const element = document.createElement(tag);

  if (text) {
    element.textContent = text;
  }

  if (cls) {
    element.className = cls;
  }

  return element;

}

function button(text, fn) {

  const element = el(
    "button",
    text,
    "button button-primary"
  );

  element.type = "button";
  element.onclick = fn;

  return element;

}

/* =========================================
   5. LOCAL STORAGE
========================================= */

const load = (key, fallback) => {

  try {

    return JSON.parse(
      localStorage.getItem(key)
    ) ?? fallback;

  } catch {

    return fallback;

  }

};

const save = (key, value) => {

  try {

    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;

  } catch {

    return false;

  }

};

/* =========================================
   6. USER AND TRIAL INFORMATION
========================================= */

let user = load("user", null);

let used = load("used", 0);

let trials = load("trials", {});

const daysLeft = () => {

  if (!user || !trials[user.email]) {
    return 0;
  }

  return Math.max(
    0,
    DAYS - Math.floor(
      (Date.now() - trials[user.email]) / 86400000
    )
  );

};

const trialActive = () => {

  return !!user && daysLeft() > 0;

};

const historyKey = () => {

  return user
    ? "history:" + user.email
    : null;

};

/* =========================================
   7. USAGE INFORMATION
========================================= */

function refresh() {

  $("choice").hidden = !!user;

  $("account").textContent =
    user ? "Profile" : "Sign in";

  const remaining = Math.max(
    0,
    FREE - used
  );

  if (trialActive()) {

    $("quota").textContent =
      `Free trial: unlimited checks, ${daysLeft()} days left.`;

  } else {

    $("quota").textContent =
      `${remaining} of ${FREE} free checks left.` +
      (user
        ? " Your trial has ended."
        : " Sign in to start a 14-day free trial.");

  }

  showHistory();

}

/* =========================================
   8. HISTORY
========================================= */

function showHistory() {

  const box = $("history");

  box.hidden = !user;

  box.replaceChildren();

  if (!user) return;

  const list = load(historyKey(), []);

  box.append(
    el("h2", "Your checking history")
  );

  if (!list.length) {

    box.append(
      el("p", "Your checks will appear here.")
    );

    return;

  }

  const ul = el("ul");

  for (const item of list) {

    const li = el(
      "li",
      `${item.when}: ${item.result}`
    );

    const open = el(
      "button",
      "Open",
      "button button-secondary"
    );

    open.type = "button";

    open.onclick = () => {

      $("input").value = item.input;

      $("input").scrollIntoView({
        block: "center",
        behavior: "smooth"
      });

    };

    li.append(open);

    ul.append(li);

  }

  box.append(ul);

  const clear = el(
    "button",
    "Clear history",
    "button button-secondary"
  );

  clear.type = "button";

  clear.onclick = () => {

    save(historyKey(), []);

    showHistory();

  };

  box.append(clear);

}

/* =========================================
   9. DIALOG AND SIGN-IN
========================================= */

function show(title, ...nodes) {

  $("dt").textContent = title;

  $("db").replaceChildren(...nodes);

  $("err").textContent = "";

  if (!$("dlg").open) {
    $("dlg").showModal();
  }

}

function field(label, type) {

  const wrapper = document.createElement("div");

  const l = el("label", label);

  const input = document.createElement("input");

  input.type = type;

  l.append(input);

  wrapper.append(l);

  return [wrapper, input];

}

function signIn() {

  const [nameWrapper, name] = field(
    "Name",
    "text"
  );

  const [emailWrapper, email] = field(
    "Email",
    "email"
  );

  show(
    "Start your free trial",

    el(
      "p",
      "Demo sign-in: no email is sent and nothing leaves this browser."
    ),

    nameWrapper,

    emailWrapper,

    button("Get code", () => {

      const n = name.value.trim();

      const m = email.value.trim().toLowerCase();

      if (
        !n ||
        !m ||
        !email.checkValidity()
      ) {

        $("err").textContent =
          "Enter your name and a valid email address.";

        return;

      }

      const code = String(
        100000 +
        crypto.getRandomValues(
          new Uint32Array(1)
        )[0] % 900000
      );

      const [codeWrapper, codeInput] = field(
        "6-digit code",
        "text"
      );

      codeInput.inputMode = "numeric";

      codeInput.maxLength = 6;

      show(
        "Enter your code",

        el(
          "p",
          `Demo code (a live site would email it): ${code}`
        ),

        codeWrapper,

        button("Verify", () => {

          if (codeInput.value.trim() !== code) {

            $("err").textContent =
              "That code does not match. Check it and try again.";

            return;

          }

          user = {
            name: n,
            email: m
          };

          trials[m] ??= Date.now();

          save("user", user);

          save("trials", trials);

          $("dlg").close();

          refresh();

        })

      );

    })

  );

}

/* =========================================
   10. PROFILE
========================================= */

function profile() {

  show(
    "Your profile",

    el("p", user.name),

    el("p", user.email),

    el(
      "p",
      `Trial days left: ${daysLeft()}`
    ),

    button("Sign out", () => {

      user = null;

      save("user", null);

      $("dlg").close();

      refresh();

    })

  );

}

/* =========================================
   11. THEME SWITCHING
========================================= */

const isDark = () => {

  return document.documentElement.dataset.theme === "dark";

};

function setTheme(theme) {

  document.documentElement.dataset.theme = theme;

  $("theme").textContent =
    theme === "dark"
      ? "☀ Light mode"
      : "☾ Dark mode";

}

const savedTheme = load(
  "theme",
  window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches
    ? "dark"
    : "light"
);

setTheme(savedTheme);

$("theme").onclick = () => {

  const nextTheme = isDark()
    ? "light"
    : "dark";

  setTheme(nextTheme);

  save("theme", nextTheme);

};

/* =========================================
   12. MAIN CHECK FUNCTION
========================================= */

function run() {

  const lines = $("input").value
    .split(/[\n,;]+/)
    .map(value => value.trim())
    .filter(Boolean);

  if (!lines.length) {

    $("summary").textContent =
      "Nothing to check yet. Paste a CIN or LLPIN above, or try an example.";

    return;

  }

  if (lines.length > MAX) {

    $("summary").textContent =
      `Maximum ${MAX} numbers allowed per batch.`;

    return;

  }

  // CHECK FREE LIMIT

  if (!trialActive()) {

    if (used >= FREE) {

      $("summary").textContent =
        "You have used your free checks.";

      if (!user) {
        signIn();
      }

      return;

    }

    used++;

    save("used", used);

    refresh();

  }

  // VALIDATE NUMBERS

  const box = $("results");

  box.replaceChildren();

  rows = lines.map(check);

  $("csv").hidden = !rows.length;

  $("empty-state").hidden = rows.length > 0;

  const seen = new Set();

  // DISPLAY RESULTS

  for (const result of rows) {

    const bad = result.errors.length > 0;

    const article = el(
      "article",
      "",
      `result-card ${bad ? "invalid" : "valid"}`
    );

    article.append(
      el(
        "h3",
        result.id.length > 40
          ? result.id.slice(0, 40) + "…"
          : result.id
      )
    );

    article.append(
      el(
        "div",
        (bad ? "✕ Not valid" : "✓ Valid format") +
        (seen.has(result.id)
          ? " (repeated in your list)"
          : ""),
        `status ${bad ? "danger" : "success"}`
      )
    );

    seen.add(result.id);

    if (bad) {

      const ul = el("ul", "", "error-list");

      result.errors.forEach(message => {

        ul.append(
          el("li", message)
        );

      });

      article.append(ul);

    } else {

      const details = el(
        "dl",
        "",
        "facts-grid"
      );

      for (const [key, value] of Object.entries(result.facts)) {

        const wrapper = el("div", "", "fact");

        wrapper.append(
          el("dt", key),
          el("dd", value)
        );

        details.append(wrapper);

      }

      article.append(details);

    }

    box.append(article);

  }

  // SUMMARY

  const good = rows.filter(
    item => !item.errors.length
  ).length;

  $("summary").textContent =
    `${rows.length} checked: ${good} valid, ${rows.length - good} not valid.`;

  // SAVE USER HISTORY

  if (user) {

    const item = {

      when: new Date().toLocaleString("en-IN"),

      result: $("summary").textContent,

      input: lines.join("\n")

    };

    const updated = [
      item,
      ...load(historyKey(), [])
    ].slice(0, 20);

    if (!save(historyKey(), updated)) {

      $("summary").textContent +=
        " This check could not be saved to history.";

    }

    showHistory();

  }

}

/* =========================================
   13. CSV DOWNLOAD
========================================= */

function downloadCSV() {

  const keys = [
    "Kind",
    "Listed",
    "State",
    "Year",
    "Type"
  ];

  const quote = value => {

    return `"${String(value ?? "")
      .replace(/^[=+\-@]/, "'$&")
      .replace(/"/g, '""')}"`;

  };

  const output = [

    [
      "Number",
      "Valid",
      ...keys,
      "Problems"
    ],

    ...rows.map(result => [

      result.id,

      result.errors.length ? "No" : "Yes",

      ...keys.map(key => result.facts[key]),

      result.errors.join(" ")

    ])

  ]
    .map(row => row.map(quote).join(","))
    .join("\n");

  const blob = new Blob(
    ["\uFEFF", output],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "cin-results.csv";

  document.body.append(link);

  link.click();

  link.remove();

  URL.revokeObjectURL(url);

}

/* =========================================
   14. BUTTON EVENTS
========================================= */

// Guest button

$("guest").onclick = () => {

  $("input").focus();

};

// Sign-in button

$("join").onclick = signIn;

// Account button

$("account").onclick = () => {

  user ? profile() : signIn();

};

// Close dialog

$("close").onclick = () => {

  $("dlg").close();

};

// Check numbers

$("check").onclick = run;

// Keyboard shortcut: Cmd/Ctrl + Enter

$("input").onkeydown = event => {

  if (
    (event.ctrlKey || event.metaKey) &&
    event.key === "Enter"
  ) {

    run();

  }

};

// Example button

$("example").onclick = () => {

  $("input").value =
    "L17110MH1973PLC019786\n" +
    "AAA-1234\n" +
    "U72200KA2015PTC12345\n" +
    "X72200ZZ2015PTC123456";

  run();

};

// Clear button

$("clear").onclick = () => {

  $("input").value = "";

  $("results").replaceChildren();

  $("summary").textContent = "";

  $("csv").hidden = true;

  $("empty-state").hidden = false;

  rows = [];

  $("input").focus();

};

// CSV button

$("csv").onclick = downloadCSV;

// Profile form

$("profile-submit").onclick = () => {

  const name = $("profile-name").value.trim();

  const email = $("profile-email").value.trim().toLowerCase();

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

    $("profile-message").textContent =
      "Enter your name and a valid email address.";

    return;

  }

  user = {
    name,
    email
  };

  trials[email] ??= Date.now();

  save("user", user);

  save("trials", trials);

  $("profile-message").textContent =
    "Demo profile created successfully.";

  refresh();

};

/* =========================================
   15. INITIALISE APPLICATION
========================================= */

refresh();

$("empty-state").hidden = false;
```

---

## 4\. Final folder structure

Your VS Code Explorer should now look exactly like this\:

**cin-checker**

**index.html**

(HTML)

**style.css**

(CSS)

**app.js**

(JS)

**ai-chats/**

(Folder)

## 5\. Run your website

1. Save all three files (`Cmd + S`\).
2. Install Live Server in VS Code if you haven't already.
3. Right-click `index.html`\.
4. Select **Open with Live Server**\.

**Your local website**

## 127.0.0.1:5500

[Open website](http://127.0.0.1:5500)

## 6\. Test these features

- [ ] Dark mode and light mode switching.
- [ ] CIN validation.
- [ ] LLPIN validation.
- [ ] Invalid number detection.
- [ ] Try an example button.
- [ ] Clear button.
- [ ] CSV download.
- [ ] Demo sign-in.
- [ ] Checking history.
- [ ] Five free batch checks.

**One clarification\:** The sign-in is still a local demo, not real email authentication. Also, the validator checks formats, not actual MCA registration records.

Once you've pasted the three files and opened the website, share a screenshot with me. We can fix any errors and refine the interface from there.

## Prompt:
1/1/2027, 3:01:13 PM

can you add some components like edit profile name email n all also add pfp so it looks and works more real and professional

## Response:
1/1/2027, 3:01:16 PM · gpt-6

> **Designing the profile flow**
>
> I’m preparing the implementation around a profile editor, saved avatar data, editable account details, and consistent updates across the account button, modal, local storage, and trial history.
>
> **Designed the profile flow**
>
> 
>
> Worked for 17s

Absolutely. Let's upgrade CIN Checker from a basic validation tool into a more professional SaaS-style application.

I'd add a proper **user profile system**, with an avatar, editable personal details, account settings and a polished profile interface.

## What we're adding

[![APE AI | Create or use AI agents with no code](https://images.openai.com/static-rsc-4/UWQ889eu1ZUF6mJG_cnnH5powCWx-18c0luiwaCWtAfRCbghxncIN8HwD0qE7gLZ97oOSrXw7KN-QCR-PRe4NqV2-fMrGyfkKZ7LScRlUZIKPnqrroCM4A14yfJzxnPHaY_rZsaQREgV9zZuGZlh9sOcFWZLW9_LdPwN1oAadtZL60xlolZgvXw986JGiOpX?purpose=fullsize)](https://ape-ai.dev/)

**1\. Profile picture (PFP)**

Upload a photo, preview it, change it or remove it. Store it locally in the browser.

---

image_group{"query":["modern SaaS account settings edit profile name email form interface"],"aspect_ratio":"1:1","layout":"carousel","num_per_query":1}

**2\. Edit profile**

Update your full name and email address, with input validation.

---

[![Billing & Subscription page - CRM Dashboard  🧩 by Ali Husni ✨ for Enver Studio on Dribbble](https://images.openai.com/static-rsc-4/P-R8KULe5PAjU8EtetuHGVSWvzEecXZO0d5OMwpFhTsGAXjjzEMT_lrwY-sBjthj12TU9mcSSChMMI9kOJLHfavONYF7HCnI0isRnQB0k-gZU4-VxAViB3Px-aJOApQUcwnflm7QBImsEq-XGE3IHhSV9SdALD98_ysTKMglx0FGgB0ZvKCmXeWaDnmr7FWd?purpose=fullsize)](https://dribbble.com/shots/24946404-Billing-Subscription-page-CRM-Dashboard)

**3\. Account information**

Display account email, membership status, trial expiry and account creation date.

---

[![User Profile Dropdown Menu UI by Andree Wenas on Dribbble](https://images.openai.com/static-rsc-4/NxxU7Ga2dfNtr0ZWb8yAWHW1L3SsQ-huI2XtSPgFMl_gmMx20rGl5tzv5U8a2DQrTqw7ijRODjkIMvfpKXKVVRShsNZLRsONlfjOhyhYjtg5xNmJFvpIxKvdxGRde6Hy7lA4xPWdCqBC9GFvpvcShG3bpYCLrTiD130VkDfr_1CunXaHHpld3UTmvNaApbTo?purpose=fullsize)](https://dribbble.com/shots/27039864-User-Profile-Dropdown-Menu-UI)

**4\. Professional profile menu**

Show your avatar and name in the navigation bar, with access to profile settings and sign out.

We'll keep your existing three-file architecture. No React or additional packages.

## 1\. Update `index.html`

Find your existing account button inside the navigation\:

```html
<button id="account" class="button button-outline">
  Sign in
</button>
```

Replace it with\:

```html

<button id="account" class="profile-nav">
  <span id="account-avatar" class="nav-avatar">👤</span>
  <span id="account-label">Sign in</span>
  <span class="profile-chevron">⌄</span>
</button>
```

Now find your existing `account-panel` section and replace it with\:

```html

<!-- PROFILE INFORMATION -->
<section id="account-panel" class="account-card" hidden>

  <div class="eyebrow">ACCOUNT OVERVIEW</div>

  <div class="profile-overview">

    <div id="overview-avatar" class="profile-avatar">
      👤
    </div>

    <div>
      <h2 id="overview-name">Your Name</h2>
      <p id="overview-email">your@email.com</p>
      <span class="profile-status">Free membership</span>
    </div>

  </div>

  <div class="profile-details">

    <div class="profile-detail">
      <span>Account created</span>
      <strong id="created-date">-</strong>
    </div>

    <div class="profile-detail">
      <span>Membership</span>
      <strong id="membership-status">Free trial</strong>
    </div>

    <div class="profile-detail">
      <span>Trial remaining</span>
      <strong id="trial-remaining">-</strong>
    </div>

  </div>

  <button id="edit-profile" class="button button-primary">
    Edit profile
  </button>

</section>
```

## 2\. Update `style.css`

Go to the bottom of your existing CSS file and append this code.

```css

/* =========================================
   PROFESSIONAL PROFILE SYSTEM
========================================= */

/* Navigation profile */

.profile-nav {
  display: flex;
  align-items: center;
  gap: 9px;

  background: var(--surface);
  color: var(--text);

  border: 1px solid var(--border);
  border-radius: 30px;

  padding: 5px 12px 5px 5px;

  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.profile-nav:hover {
  border-color: var(--primary);
}

.nav-avatar {
  width: 34px;
  height: 34px;

  border-radius: 50%;

  display: grid;
  place-items: center;

  overflow: hidden;

  background: var(--surface-alt);
  font-size: 18px;
}

.nav-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-chevron {
  color: var(--muted);
}

/* Profile overview */

.profile-overview {
  display: flex;
  align-items: center;
  gap: 18px;

  margin: 22px 0;
}

.profile-avatar {
  width: 76px;
  height: 76px;

  flex-shrink: 0;

  border-radius: 50%;

  display: grid;
  place-items: center;

  overflow: hidden;

  background: var(--surface-alt);

  border: 3px solid var(--border);

  font-size: 35px;
}

.profile-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-overview h2 {
  margin: 0;
}

.profile-overview p {
  color: var(--muted);
  margin: 3px 0 8px;
  overflow-wrap: anywhere;
}

.profile-status {
  display: inline-block;

  background: var(--surface-alt);
  color: var(--text);

  border-radius: 20px;

  padding: 4px 10px;

  font-size: 11px;
  font-weight: 700;
}

/* Account details */

.profile-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);

  gap: 10px;

  margin: 25px 0;
}

.profile-detail {
  background: var(--bg);

  border: 1px solid var(--border);
  border-radius: 10px;

  padding: 13px;
}

.profile-detail span {
  display: block;

  color: var(--muted);
  font-size: 11px;

  margin-bottom: 5px;
}

.profile-detail strong {
  font-size: 13px;
  overflow-wrap: anywhere;
}

/* Edit profile dialog */

.profile-editor {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.avatar-editor {
  display: flex;
  align-items: center;
  gap: 16px;

  padding: 15px;

  background: var(--bg);
  border: 1px solid var(--border);

  border-radius: 12px;
}

.avatar-editor-preview {
  width: 75px;
  height: 75px;

  flex-shrink: 0;

  border-radius: 50%;
  overflow: hidden;

  display: grid;
  place-items: center;

  background: var(--surface-alt);

  font-size: 30px;
}

.avatar-editor-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.avatar-actions .button {
  font-size: 12px;
  padding: 7px 10px;
}

.file-input {
  display: none;
}

.editor-field label {
  margin-bottom: 6px;
}

.editor-field input {
  margin-top: 4px;
}

.editor-actions {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 9px;

  margin-top: 10px;
}

.editor-note {
  color: var(--muted);
  font-size: 12px;
}

@media (max-width: 600px) {

  .profile-details {
    grid-template-columns: 1fr;
  }

  .profile-overview {
    gap: 12px;
  }

  .profile-avatar {
    width: 62px;
    height: 62px;
  }

  .profile-nav {
    padding-right: 8px;
  }

}
```

## 3\. Update `app.js`

We need to connect the new interface to your existing account system.

### A. Replace your existing `refresh()` function

Find `function refresh()` and replace the entire function with\:

```javascript

function refresh() {

  $("choice").hidden = !!user;

  $("account-panel").hidden = !user;

  $("account-label").textContent =
    user ? user.name.split(" ")[0] : "Sign in";

  // Update navigation avatar
  const navAvatar = $("account-avatar");

  navAvatar.replaceChildren();

  if (user?.avatar) {

    const img = document.createElement("img");

    img.src = user.avatar;
    img.alt = "Profile picture";

    navAvatar.append(img);

  } else {

    navAvatar.textContent = "👤";

  }

  // Update profile overview
  if (user) {

    $("overview-name").textContent = user.name;

    $("overview-email").textContent = user.email;

    $("created-date").textContent =
      new Date(
        user.createdAt || Date.now()
      ).toLocaleDateString("en-IN");

    $("membership-status").textContent =
      trialActive() ? "Free trial" : "Free account";

    $("trial-remaining").textContent =
      trialActive() ? `${daysLeft()} days` : "Expired";

    const avatar = $("overview-avatar");

    avatar.replaceChildren();

    if (user.avatar) {

      const img = document.createElement("img");

      img.src = user.avatar;
      img.alt = "Profile picture";

      avatar.append(img);

    } else {

      avatar.textContent = "👤";

    }

  }

  const remaining = Math.max(0, FREE - used);

  $("quota").textContent = trialActive()
    ? `Free trial: unlimited checks, ${daysLeft()} days left.`
    : `${remaining} of ${FREE} free checks left.`;

  showHistory();

}
```

### B. Replace your existing `profile()` function

This creates a proper profile editor with editable fields and photo upload.

```javascript

function profile() {

  if (!user) {
    signIn();
    return;
  }

  const editor = el("div", "", "profile-editor");

  // Avatar section
  const avatarBox = el("div", "", "avatar-editor");

  const preview = el(
    "div",
    "",
    "avatar-editor-preview"
  );

  function updatePreview(src) {

    preview.replaceChildren();

    if (src) {

      const img = document.createElement("img");

      img.src = src;
      img.alt = "Profile preview";

      preview.append(img);

    } else {

      preview.textContent = "👤";

    }

  }

  updatePreview(user.avatar);

  const avatarActions = el(
    "div",
    "",
    "avatar-actions"
  );

  const upload = document.createElement("input");

  upload.type = "file";
  upload.accept = "image/png,image/jpeg,image/webp";
  upload.className = "file-input";

  const uploadButton = el(
    "button",
    "Change photo",
    "button button-secondary"
  );

  uploadButton.type = "button";

  uploadButton.onclick = () => upload.click();

  let newAvatar = user.avatar || "";

  upload.onchange = () => {

    const file = upload.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

      $("err").textContent =
        "Please select an image.";

      return;

    }

    if (file.size > 5 * 1024 * 1024) {

      $("err").textContent =
        "Please select an image smaller than 5 MB.";

      return;

    }

    const reader = new FileReader();

    reader.onload = () => {

      const image = new Image();

      image.onload = () => {

        const canvas = document.createElement("canvas");

        const maxSize = 256;

        const scale = Math.min(
          1,
          maxSize / Math.max(
            image.width,
            image.height
          )
        );

        canvas.width = Math.round(image.width * scale);

        canvas.height = Math.round(image.height * scale);

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        );

        newAvatar = canvas.toDataURL(
          "image/jpeg",
          0.75
        );

        updatePreview(newAvatar);

        $("err").textContent = "";

      };

      image.onerror = () => {

        $("err").textContent =
          "Could not read this image.";

      };

      image.src = reader.result;

    };

    reader.readAsDataURL(file);

  };

  const removeButton = el(
    "button",
    "Remove",
    "button button-secondary"
  );

  removeButton.type = "button";

  removeButton.onclick = () => {

    newAvatar = "";

    updatePreview("");

    upload.value = "";

  };

  avatarActions.append(
    uploadButton,
    removeButton,
    upload
  );

  avatarBox.append(
    preview,
    avatarActions
  );

  // Name field
  const nameWrapper = el(
    "div",
    "",
    "editor-field"
  );

  const nameLabel = el("label", "Full name");

  const nameInput = document.createElement("input");

  nameInput.type = "text";
  nameInput.value = user.name;
  nameInput.maxLength = 80;
  nameInput.required = true;

  nameLabel.htmlFor = "edit-name";
  nameInput.id = "edit-name";

  nameWrapper.append(
    nameLabel,
    nameInput
  );

  // Email field
  const emailWrapper = el(
    "div",
    "",
    "editor-field"
  );

  const emailLabel = el("label", "Email address");

  const emailInput = document.createElement("input");

  emailInput.type = "email";
  emailInput.value = user.email;
  emailInput.required = true;

  emailLabel.htmlFor = "edit-email";
  emailInput.id = "edit-email";

  emailWrapper.append(
    emailLabel,
    emailInput
  );

  const note = el(
    "p",
    "Your profile picture and details are saved in this browser.",
    "editor-note"
  );

  // Action buttons
  const actions = el(
    "div",
    "",
    "editor-actions"
  );

  const cancel = el(
    "button",
    "Cancel",
    "button button-secondary"
  );

  cancel.type = "button";

  cancel.onclick = () => $("dlg").close();

  const saveButton = el(
    "button",
    "Save changes",
    "button button-primary"
  );

  saveButton.type = "button";

  saveButton.onclick = () => {

    const newName = nameInput.value.trim();

    const newEmail = emailInput.value
      .trim()
      .toLowerCase();

    if (!newName) {

      $("err").textContent =
        "Please enter your name.";

      nameInput.focus();

      return;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {

      $("err").textContent =
        "Please enter a valid email address.";

      emailInput.focus();

      return;

    }

    const oldEmail = user.email;

    // Preserve existing account history
    if (oldEmail !== newEmail) {

      const existingHistory = load(
        "history:" + oldEmail,
        []
      );

      const existingTrial = trials[oldEmail];

      if (existingTrial && !trials[newEmail]) {
        trials[newEmail] = existingTrial;
      }

      if (existingHistory.length) {

        const newHistory = load(
          "history:" + newEmail,
          []
        );

        save(
          "history:" + newEmail,
          [...existingHistory, ...newHistory].slice(0, 20)
        );

      }

      localStorage.removeItem(
        "history:" + oldEmail
      );

      delete trials[oldEmail];

      save("trials", trials);

    }

    user = {

      ...user,

      name: newName,

      email: newEmail,

      avatar: newAvatar

    };

    if (!save("user", user)) {

      $("err").textContent =
        "Could not save changes. Browser storage may be full.";

      return;

    }

    $("dlg").close();

    refresh();

  };

  actions.append(
    cancel,
    saveButton
  );

  editor.append(
    avatarBox,
    nameWrapper,
    emailWrapper,
    note,
    actions
  );

  show(
    "Edit your profile",
    editor
  );

}
```

### C. Update the profile button event

Find this existing code\:

```javascript
$("account").onclick = () => {

  user ? profile() : signIn();

};
```

Replace it with\:

```javascript
$("account").onclick = () => {

  if (user) {
    profile();
  } else {
    signIn();
  }

};
```

### D. Update account creation

Inside your existing `signIn()` function, find\:

```javascript
user = {
  name: n,
  email: m
};
```

Replace with\:

```javascript
user = {
  name: n,
  email: m,
  avatar: "",
  createdAt: Date.now()
};
```

This adds a creation date and an empty profile picture when a new demo account is created.

### E. Connect the Edit Profile button

At the bottom of `app.js`, add\:

```javascript
$("edit-profile").onclick = profile;
```

## 4\. One important CSS fix

In your original `style.css`, find\:

```css
.account-card {
  display: none;
}
```

Remove that rule. Otherwise, your new account overview will remain invisible even after signing in.

The `hidden` attribute in HTML and JavaScript will now control its visibility.

## 5\. Add a sign-out button to the profile editor

Inside the `profile()` function, find\:

```javascript
actions.append(
  cancel,
  saveButton
);
```

Replace with\:

```javascript
const logout = el(
  "button",
  "Sign out",
  "button button-secondary"
);

logout.type = "button";

logout.onclick = () => {

  user = null;

  save("user", null);

  $("dlg").close();

  refresh();

};

actions.append(
  logout,
  cancel,
  saveButton
);
```

## 6\. What the upgraded profile will look like

**Account overview** (Free trial)

[![Side view portrait of a handsome businessman](https://images.openai.com/static-rsc-4/g0c3unQBI9I9mKkl1MBYL0VSWeERTQeVBEaVCR9cUSILiBEMsxu7vyRjpVTS7kpsQZW8ErvLYiwOV1358rmRByQTQBTU1EnBB36YRq0uKi8fXFUwufGH8N-KqVoOTrYbr8qyIU5LpDOhZ-8y9GofkjqBWw776mrlrpLVG24lgn0pKscfuixmcYf2FZHv2V8w?purpose=fullsize)](https://media.gettyimages.com/id/479463114/photo/side-view-portrait-of-a-handsome-businessman.jpg?b=1&s=612x612&w=0&k=20&c=fH6jwHaoJYQEsjaddSNbKQ_jlyiWin7VujVknIeb0y8=)

**Your Name**

your\@email.com

(Free membership)

---

Created

**01 Jan 2027**

Membership

**Free trial**

Remaining

**14 days**

**Edit profile**

Change or remove profile picture

Update full name

Update email address

[Edit profile]

Illustrative preview of the intended interface.

## 7\. Test the new features

- [ ] Create a demo account.
- [ ] Upload a JPG, PNG or WebP profile picture.
- [ ] Change your profile name.
- [ ] Change your email.
- [ ] Remove your profile picture.
- [ ] Refresh the browser and check that your profile remains.
- [ ] Check that your existing history is retained after an email change.
- [ ] Sign out and sign in again.

**Important technical note\:** This remains a browser-local demo. Profile information and photos are stored in local storage, not a secure database. Email changes do not verify ownership of the new email. For a production SaaS application, we'd eventually move authentication, profiles and subscriptions to a backend.

My next recommended upgrade would be a proper **Dashboard page** with usage analytics, total CINs checked, valid versus invalid numbers, and recent activity.

## Prompt:
1/1/2027, 3:03:49 PM

give the updated full code instaed

## Response:
1/1/2027, 3:03:52 PM · gpt-6

> **Building the app**
>
> I’m preparing complete HTML, CSS, and JavaScript files with working navigation, sign-in dialogs, trial limits, conversion history, profile editing, avatar uploads, and accessible responsive styling.
>
> **Built the app**
>
> 
>
> Worked for 42s

Below is the **complete updated CIN Checker project**, with all the profile features integrated directly into the original code.

You only need to replace the contents of your existing three files. No need to add separate files.

### What's included

- Professional profile section with profile picture.
- Upload, preview, change and remove profile picture.
- Edit name and email.
- Save profile changes.
- Demo sign-in and sign-out.
- Account creation date and trial status.
- CIN and LLPIN format checking.
- Five free batch checks.
- Fourteen-day demo trial.
- Checking history (last 20 batches).
- CSV export.
- Dark and light themes matching your reference images.
- Responsive mobile layout.

---

# 1\. `index.html`

Delete everything in your existing `index.html` and paste this\:

```html

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Check and analyse Indian CIN and LLPIN number formats.">
  <meta name="theme-color" content="#010736">

  <title>CIN Checker | Company Identification Tool</title>

  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>

<body>

  <!-- NAVIGATION -->
  <header class="site-header">

    <nav class="topbar">

      <a href="#" class="brand">
        <span class="brand-icon">C</span>
        <span>CIN Checker</span>
      </a>

      <div class="nav-actions">

        <button id="theme" class="button button-ghost" type="button">
          ☾ Dark mode
        </button>

        <button id="account" class="profile-nav" type="button">
          <span id="account-avatar" class="nav-avatar">👤</span>
          <span id="account-label">Sign in</span>
          <span class="profile-chevron">⌄</span>
        </button>

      </div>

    </nav>

    <!-- HERO -->
    <section class="hero">

      <div class="eyebrow">COMPANY IDENTIFICATION TOOL</div>

      <h1>
        Check CINs
        <br>
        <span>and LLPINs.</span>
      </h1>

      <p class="hero-description">
        Validate the format of Indian Corporate Identification
        Numbers and Limited Liability Partnership Identification
        Numbers with a simple, easy-to-use tool.
      </p>

      <p class="hero-subtitle">
        Enter one number per line and get instant format analysis.
      </p>

      <div class="choice" id="choice">

        <button id="guest" class="button button-primary" type="button">
          Check for free →
        </button>

        <button id="join" class="button button-outline" type="button">
          Create an account
        </button>

      </div>

    </section>

  </header>

  <!-- MAIN -->
  <main class="main-content">

    <!-- ACCOUNT OVERVIEW -->
    <section id="account-panel" class="account-card" hidden>

      <div class="section-heading">

        <div>
          <div class="eyebrow">ACCOUNT OVERVIEW</div>
          <h2>Your profile</h2>
        </div>

        <button id="edit-profile" class="button button-secondary" type="button">
          ✎ Edit profile
        </button>

      </div>

      <div class="profile-overview">

        <div id="overview-avatar" class="profile-avatar">
          👤
        </div>

        <div class="profile-identity">

          <h2 id="overview-name">Your Name</h2>

          <p id="overview-email">your@email.com</p>

          <span id="profile-status" class="profile-status">
            Free membership
          </span>

        </div>

      </div>

      <div class="profile-details">

        <div class="profile-detail">
          <span>Account created</span>
          <strong id="created-date">-</strong>
        </div>

        <div class="profile-detail">
          <span>Membership</span>
          <strong id="membership-status">Free</strong>
        </div>

        <div class="profile-detail">
          <span>Trial remaining</span>
          <strong id="trial-remaining">-</strong>
        </div>

      </div>

      <div class="profile-footer">
        <span class="profile-note">
          Your account information is stored in this browser.
        </span>

        <button id="logout" class="button button-ghost" type="button">
          Sign out
        </button>
      </div>

    </section>

    <!-- CHECKER -->
    <section class="checker-card">

      <div class="section-heading">

        <div>
          <div class="eyebrow">VALIDATION TOOL</div>
          <h2>Enter your numbers</h2>
          <p>Check multiple numbers in one go.</p>
        </div>

        <span class="format-badge">CIN / LLPIN</span>

      </div>

      <label for="input">Your numbers</label>

      <textarea
        id="input"
        spellcheck="false"
        placeholder="L17110MH1973PLC019786&#10;AAA-1234"
      ></textarea>

      <div class="input-hint">
        Separate multiple numbers using a new line, comma or semicolon.
      </div>

      <div class="button-row">

        <button id="check" class="button button-primary" type="button">
          Check numbers →
        </button>

        <button id="example" class="button button-secondary" type="button">
          Try example
        </button>

        <button id="clear" class="button button-secondary" type="button">
          Clear
        </button>

        <button id="csv" class="button button-secondary" type="button" hidden>
          ↓ Download CSV
        </button>

      </div>

      <div class="quota-wrapper">
        <span class="quota-label">USAGE</span>
        <p id="quota" class="quota"></p>
      </div>

    </section>

    <!-- SUMMARY -->
    <div id="summary" class="summary" role="status" aria-live="polite"></div>

    <!-- RESULTS -->
    <section id="results" aria-live="polite"></section>

    <!-- HISTORY -->
    <section id="history" class="history-card" hidden></section>

    <!-- EMPTY STATE -->
    <section id="empty-state" class="empty-state">

      <div class="empty-icon">⌕</div>

      <h3>Ready when you are</h3>

      <p>
        Your validation results will appear here.
      </p>

    </section>

    <!-- ACCOUNT SIGN-UP -->
    <section id="account-panel-signup" class="account-card">

      <div class="eyebrow">GET STARTED</div>

      <h2>Create your free account</h2>

      <p>
        Save your checking history and access your profile
        from this browser.
      </p>

      <div class="account-form">

        <input
          id="profile-name"
          type="text"
          placeholder="Your full name"
          maxlength="80"
        >

        <input
          id="profile-email"
          type="email"
          placeholder="Your email address"
        >

        <button id="profile-submit" class="button button-primary" type="button">
          Create free account →
        </button>

      </div>

      <p id="profile-message" role="alert"></p>

    </section>

  </main>

  <!-- FOOTER -->
  <footer class="footer">

    <div class="footer-brand">
      <strong>CIN Checker</strong>
      <p>Simple. Fast. Structured.</p>
    </div>

    <div class="footer-links">

      <details>
        <summary>About</summary>
        <p>
          CIN Checker helps analyse the format of Indian
          CIN and LLPIN numbers.
        </p>
      </details>

      <details>
        <summary>How it works</summary>
        <p>
          Enter a number, run the format check and review
          the results.
        </p>
      </details>

      <details>
        <summary>Disclaimer</summary>
        <p>
          This is an independent format-checking tool,
          not an official MCA service.
        </p>
      </details>

    </div>

    <p class="footer-note">
      CIN Checker does not verify live company registration
      or legal status against government records.
    </p>

    <p class="copyright">
      © 2027 CIN Checker. All rights reserved.
    </p>

  </footer>

  <!-- DIALOG -->
  <dialog id="dlg">

    <div class="dialog-header">

      <h3 id="dt">Account</h3>

      <button id="close" class="dialog-close" type="button" aria-label="Close">
        ×
      </button>

    </div>

    <div id="db"></div>

    <p id="err" role="alert"></p>

  </dialog>

</body>
</html>
```

---

# 2\. `style.css`

Delete everything in your existing `style.css` and paste this.

This includes both colour themes, profile components, avatar styling, forms, result cards, navigation and responsive layouts.

```css

/* ==========================================
   CIN CHECKER
   COMPLETE DESIGN SYSTEM
========================================== */

/* ==========================================
   1. LIGHT THEME
========================================== */

:root {

  --bg: #FFF4F4;
  --surface: #FFFFFF;
  --surface-alt: #FFD6E0;

  --primary: #3A86FF;
  --secondary: #BDB2FF;

  --text: #14213D;
  --muted: #667085;

  --border: #E8DCE5;

  --success: #16865D;
  --danger: #D13B55;

  --shadow: 0 8px 28px rgba(20, 33, 61, 0.05);

  color-scheme: light;
}

/* ==========================================
   2. DARK THEME
========================================== */

:root[data-theme="dark"] {

  --bg: #010736;
  --surface: #0D1C42;
  --surface-alt: #22396F;

  --primary: #3A86FF;
  --secondary: #BDB2FF;

  --text: #FCF1D0;
  --muted: #B7C3DF;

  --border: #22396F;

  --success: #78D6AE;
  --danger: #FF9BAE;

  --shadow: 0 8px 28px rgba(0, 0, 0, 0.15);

  color-scheme: dark;
}

/* ==========================================
   3. RESET AND GLOBAL
========================================== */

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {

  margin: 0;

  background: var(--bg);
  color: var(--text);

  font-family: Inter, -apple-system, BlinkMacSystemFont,
    "Segoe UI", Arial, sans-serif;

  font-size: 15px;
  line-height: 1.6;

  transition:
    background 0.25s ease,
    color 0.25s ease;
}

button,
input,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

[hidden] {
  display: none !important;
}

button:focus-visible,
input:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 3px;
}

/* ==========================================
   4. HEADER AND NAVIGATION
========================================== */

.site-header {

  background: var(--surface);

  border-bottom: 1px solid var(--border);

}

.topbar {

  max-width: 1100px;
  margin: auto;

  padding: 18px 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  gap: 16px;

}

.brand {

  display: flex;
  align-items: center;
  gap: 10px;

  color: var(--text);

  font-size: 19px;
  font-weight: 800;

  text-decoration: none;

}

.brand-icon {

  width: 36px;
  height: 36px;

  display: grid;
  place-items: center;

  background: var(--primary);
  color: #FFFFFF;

  border-radius: 10px;

}

.nav-actions {

  display: flex;
  align-items: center;
  gap: 10px;

}

/* ==========================================
   5. PROFILE NAVIGATION BUTTON
========================================== */

.profile-nav {

  display: flex;
  align-items: center;
  gap: 9px;

  padding: 5px 12px 5px 5px;

  border: 1px solid var(--border);
  border-radius: 30px;

  background: var(--surface);
  color: var(--text);

  font-size: 13px;
  font-weight: 700;

}

.profile-nav:hover {
  border-color: var(--primary);
}

.nav-avatar {

  width: 34px;
  height: 34px;

  border-radius: 50%;

  display: grid;
  place-items: center;

  overflow: hidden;

  background: var(--surface-alt);

  font-size: 18px;

}

.nav-avatar img {

  width: 100%;
  height: 100%;

  object-fit: cover;

}

.profile-chevron {
  color: var(--muted);
}

/* ==========================================
   6. HERO
========================================== */

.hero {

  max-width: 1100px;
  margin: auto;

  padding: 65px 24px 70px;

}

.eyebrow {

  color: var(--primary);

  font-size: 11px;
  font-weight: 800;

  letter-spacing: 2px;

}

.hero h1 {

  font-size: clamp(38px, 7vw, 68px);

  line-height: 1.08;
  letter-spacing: -2px;

  margin: 16px 0;

}

.hero h1 span {
  color: var(--primary);
}

.hero-description {

  max-width: 580px;

  color: var(--muted);

  font-size: 17px;

}

.hero-subtitle {

  color: var(--muted);
  font-size: 14px;

}

.choice {

  display: flex;
  flex-wrap: wrap;

  gap: 10px;

  margin-top: 24px;

}

/* ==========================================
   7. MAIN CONTENT
========================================== */

.main-content {

  width: min(850px, calc(100% - 32px));

  margin: 45px auto 70px;

}

.checker-card,
.history-card,
.account-card {

  background: var(--surface);

  border: 1px solid var(--border);
  border-radius: 16px;

  padding: 25px;

  margin-bottom: 22px;

  box-shadow: var(--shadow);

}

.checker-card {
  border-top: 4px solid var(--primary);
}

.section-heading {

  display: flex;

  justify-content: space-between;
  align-items: center;

  flex-wrap: wrap;
  gap: 15px;

  margin-bottom: 24px;

}

.section-heading h2,
.account-card h2 {

  font-size: 23px;
  margin: 5px 0;

}

.section-heading p {

  color: var(--muted);

  font-size: 13px;
  margin: 3px 0;

}

.format-badge {

  background: var(--secondary);
  color: #14213D;

  padding: 6px 12px;

  border-radius: 20px;

  font-size: 11px;
  font-weight: 800;

}

/* ==========================================
   8. INPUTS
========================================== */

label {

  display: block;

  margin-bottom: 9px;

  font-weight: 700;

}

textarea,
input {

  width: 100%;

  padding: 14px;

  border: 1px solid var(--border);
  border-radius: 10px;

  background: var(--bg);
  color: var(--text);

  outline: none;

}

textarea {

  min-height: 175px;

  resize: vertical;

  font-family: monospace;
  line-height: 1.8;

}

textarea:focus,
input:focus {

  border-color: var(--primary);

}

textarea::placeholder,
input::placeholder {

  color: var(--muted);
  opacity: 0.8;

}

.input-hint {

  color: var(--muted);

  font-size: 11px;

  margin-top: 7px;

}

/* ==========================================
   9. BUTTONS
========================================== */

.button-row,
.account-form {

  display: flex;
  flex-wrap: wrap;

  gap: 10px;

  margin-top: 16px;

}

.button {

  display: inline-flex;

  justify-content: center;
  align-items: center;

  padding: 10px 16px;

  border: 1px solid var(--border);
  border-radius: 9px;

  font-size: 13px;
  font-weight: 700;

  text-decoration: none;

  transition:
    transform 0.15s ease,
    opacity 0.15s ease,
    background 0.2s ease;

}

.button:hover {
  transform: translateY(-2px);
}

.button:disabled {

  opacity: 0.5;
  cursor: not-allowed;

}

.button-primary {

  background: var(--primary);
  color: #FFFFFF;

  border-color: var(--primary);

}

.button-secondary,
.button-outline {

  background: var(--surface);
  color: var(--text);

}

.button-ghost {

  background: transparent;
  color: var(--text);

}

/* ==========================================
   10. USAGE INFORMATION
========================================== */

.quota-wrapper {

  margin-top: 20px;

  padding-top: 14px;

  border-top: 1px solid var(--border);

}

.quota-label {

  color: var(--muted);

  font-size: 10px;
  font-weight: 800;

  letter-spacing: 1.5px;

}

.quota {

  margin: 5px 0 0;

  color: var(--muted);

  font-size: 13px;

}

.summary {

  margin: 22px 0;

  font-weight: 800;

}

.error-message,
#err {

  color: var(--danger);

}

/* ==========================================
   11. RESULTS
========================================== */

.result-card {

  background: var(--surface);

  border: 1px solid var(--border);

  border-left: 5px solid var(--success);

  border-radius: 12px;

  padding: 20px;

  margin: 14px 0;

  box-shadow: var(--shadow);

}

.result-card.invalid {
  border-left-color: var(--danger);
}

.result-top {

  display: flex;

  justify-content: space-between;
  align-items: center;

  flex-wrap: wrap;
  gap: 12px;

}

.result-card h3 {

  font-family: monospace;

  overflow-wrap: anywhere;

  margin: 0 0 10px;

  font-size: 17px;

}

.status {

  font-size: 13px;
  font-weight: 800;

}

.status.success {
  color: var(--success);
}

.status.danger {
  color: var(--danger);
}

.facts-grid {

  display: grid;

  grid-template-columns:
    repeat(auto-fit, minmax(150px, 1fr));

  gap: 16px;

  margin: 20px 0 0;

}

.fact dt {

  color: var(--muted);

  font-size: 12px;

}

.fact dd {

  margin: 3px 0 0;

  font-weight: 700;

  overflow-wrap: anywhere;

}

.error-list {

  color: var(--danger);

  padding-left: 20px;

}

/* ==========================================
   12. EMPTY STATE
========================================== */

.empty-state {

  text-align: center;

  padding: 45px 20px;

  color: var(--muted);

}

.empty-state h3 {

  color: var(--text);

  margin-bottom: 5px;

}

.empty-icon {

  display: inline-grid;

  place-items: center;

  width: 55px;
  height: 55px;

  border-radius: 16px;

  background: var(--secondary);
  color: #14213D;

  font-size: 30px;

}

/* ==========================================
   13. ACCOUNT OVERVIEW
========================================== */

.account-card {
  display: block;
}

.profile-overview {

  display: flex;
  align-items: center;

  gap: 18px;

  margin: 22px 0;

}

.profile-avatar {

  width: 76px;
  height: 76px;

  flex-shrink: 0;

  border-radius: 50%;

  display: grid;
  place-items: center;

  overflow: hidden;

  background: var(--surface-alt);

  border: 3px solid var(--border);

  font-size: 35px;

}

.profile-avatar img {

  width: 100%;
  height: 100%;

  object-fit: cover;

}

.profile-identity {
  min-width: 0;
}

.profile-identity h2 {

  margin: 0;

  font-size: 22px;

  overflow-wrap: anywhere;

}

.profile-identity p {

  color: var(--muted);

  margin: 3px 0 8px;

  overflow-wrap: anywhere;

}

.profile-status {

  display: inline-block;

  background: var(--surface-alt);
  color: var(--text);

  border-radius: 20px;

  padding: 4px 10px;

  font-size: 11px;
  font-weight: 700;

}

/* Profile information cards */

.profile-details {

  display: grid;

  grid-template-columns: repeat(3, 1fr);

  gap: 10px;

  margin: 25px 0;

}

.profile-detail {

  background: var(--bg);

  border: 1px solid var(--border);
  border-radius: 10px;

  padding: 13px;

}

.profile-detail span {

  display: block;

  color: var(--muted);

  font-size: 11px;

  margin-bottom: 5px;

}

.profile-detail strong {

  font-size: 13px;

  overflow-wrap: anywhere;

}

.profile-footer {

  display: flex;

  justify-content: space-between;
  align-items: center;

  flex-wrap: wrap;

  gap: 12px;

  padding-top: 15px;

  border-top: 1px solid var(--border);

}

.profile-note {

  color: var(--muted);

  font-size: 11px;

}

/* ==========================================
   14. PROFILE EDITOR
========================================== */

.profile-editor {

  display: flex;
  flex-direction: column;

  gap: 16px;

}

.avatar-editor {

  display: flex;
  align-items: center;

  gap: 16px;

  padding: 15px;

  background: var(--bg);

  border: 1px solid var(--border);
  border-radius: 12px;

}

.avatar-editor-preview {

  width: 78px;
  height: 78px;

  flex-shrink: 0;

  border-radius: 50%;

  overflow: hidden;

  display: grid;
  place-items: center;

  background: var(--surface-alt);

  font-size: 32px;

}

.avatar-editor-preview img {

  width: 100%;
  height: 100%;

  object-fit: cover;

}

.avatar-actions {

  display: flex;
  flex-wrap: wrap;

  gap: 8px;

}

.avatar-actions .button {

  padding: 7px 10px;

  font-size: 12px;

}

.file-input {
  display: none;
}

.editor-field label {

  margin-bottom: 6px;

}

.editor-field input {
  margin-top: 4px;
}

.editor-actions {

  display: flex;

  justify-content: flex-end;

  flex-wrap: wrap;

  gap: 9px;

  margin-top: 10px;

}

.editor-note {

  color: var(--muted);

  font-size: 12px;

}

/* ==========================================
   15. ACCOUNT SIGN-UP
========================================== */

.account-card > p {

  color: var(--muted);

}

.account-form input {

  flex: 1 1 180px;

  min-width: 0;

}

#profile-message {

  font-size: 13px;

  color: var(--danger);

}

/* ==========================================
   16. HISTORY
========================================== */

.history-card h2 {

  font-size: 22px;

}

.history-card ul {

  padding: 0;

  list-style: none;

}

.history-card li {

  display: flex;

  justify-content: space-between;
  align-items: center;

  flex-wrap: wrap;

  gap: 10px;

  padding: 14px 0;

  border-top: 1px solid var(--border);

  font-size: 13px;

}

.history-card li button {

  flex-shrink: 0;

}

/* ==========================================
   17. FOOTER
========================================== */

.footer {

  background: var(--surface);

  border-top: 1px solid var(--border);

  padding: 28px max(24px, calc((100% - 1100px) / 2));

  display: flex;
  flex-wrap: wrap;

  justify-content: space-between;

  gap: 20px;

}

.footer p {

  color: var(--muted);

  font-size: 13px;

}

.footer-links {

  display: flex;
  flex-wrap: wrap;

  gap: 15px;

}

details {

  max-width: 230px;

  background: var(--bg);

  border: 1px solid var(--border);
  border-radius: 8px;

  padding: 12px;

}

summary {

  cursor: pointer;

  font-weight: 700;

}

details p {
  margin-bottom: 0;
}

.footer-note {

  width: 100%;

  border-top: 1px solid var(--border);

  padding-top: 15px;

}

.copyright {

  width: 100%;

  font-size: 11px !important;

}

/* ==========================================
   18. DIALOG
========================================== */

dialog {

  width: min(440px, 92vw);

  max-height: 85vh;

  overflow-y: auto;

  background: var(--surface);
  color: var(--text);

  border: 1px solid var(--border);

  border-radius: 16px;

  padding: 24px;

  box-shadow: var(--shadow);

}

dialog::backdrop {

  background: rgba(0, 0, 0, 0.65);

  backdrop-filter: blur(3px);

}

.dialog-header {

  display: flex;

  justify-content: space-between;
  align-items: center;

  margin-bottom: 15px;

}

.dialog-header h3 {
  margin: 0;
}

.dialog-close {

  border: none;

  background: transparent;

  color: var(--muted);

  font-size: 25px;

}

#err {

  font-size: 13px;

  font-weight: 600;

}

/* ==========================================
   19. MOBILE RESPONSIVENESS
========================================== */

@media (max-width: 600px) {

  .topbar {
    padding: 14px;
  }

  .brand {
    font-size: 15px;
  }

  .nav-actions {
    gap: 5px;
  }

  .hero {
    padding: 45px 20px;
  }

  .main-content {
    margin-top: 25px;
  }

  .checker-card,
  .history-card,
  .account-card {
    padding: 17px;
  }

  .button {
    padding: 9px 11px;
    font-size: 12px;
  }

  .button-row .button {
    flex: 1 1 auto;
  }

  .profile-details {
    grid-template-columns: 1fr;
  }

  .profile-overview {
    gap: 12px;
  }

  .profile-avatar {
    width: 62px;
    height: 62px;
  }

  .avatar-editor {
    align-items: flex-start;
    flex-direction: column;
  }

  .footer {
    padding: 25px 20px;
  }

  .footer-links {
    flex-direction: column;
  }

  .profile-footer {
    align-items: flex-start;
  }

}
```

---

# 3\. `app.js`

Delete everything in your existing `app.js` and paste this complete version.

This is where all the functionality is connected. The profile editor, photo upload, history, validation, account creation and theme switching are all included.

```javascript

/* =====================================================
   CIN CHECKER
   COMPLETE APPLICATION LOGIC
===================================================== */

/* =====================================================
   1. DATABASE: STATE CODES
===================================================== */

const STATES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  CT: "Chhattisgarh",
  DN: "Dadra and Nagar Haveli and Daman and Diu",
  DD: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OR: "Odisha",
  OD: "Odisha",
  PY: "Puducherry",
  PB: "Punjab",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TG: "Telangana",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal"
};

/* =====================================================
   2. DATABASE: COMPANY TYPES
===================================================== */

const TYPES = {
  PLC: "Public limited company",
  PTC: "Private limited company",
  OPC: "One person company",
  GOI: "Government company (central)",
  SGC: "Government company (state)",
  NPL: "Not-for-profit company",
  FTC: "Foreign company",
  FLC: "Financial lease company",
  GAP: "General association (public)",
  GAT: "General association (private)",
  ULL: "Public company with unlimited liability",
  ULT: "Private company with unlimited liability"
};

/* =====================================================
   3. CONFIGURATION
===================================================== */

const FREE_LIMIT = 5;
const TRIAL_DAYS = 14;
const MAX_BATCH = 1000;
const MAX_HISTORY = 20;
const MAX_PHOTO_SIZE = 5 * 1024 * 1024;

const $ = id => document.getElementById(id);

let results = [];

/* =====================================================
   4. STORAGE HELPERS
===================================================== */

function load(key, fallback) {

  try {

    const value = localStorage.getItem(key);

    return value === null
      ? fallback
      : JSON.parse(value);

  } catch {

    return fallback;

  }

}

function save(key, value) {

  try {

    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;

  } catch (error) {

    console.error("Storage error:", error);

    return false;

  }

}

/* =====================================================
   5. ACCOUNT STATE
===================================================== */

let user = load("cin_user", null);

let used = load("cin_used", 0);

let trials = load("cin_trials", {});

if (!Number.isFinite(used) || used < 0) {
  used = 0;
}

function historyKey(email = user?.email) {

  return email
    ? "cin_history_" + email
    : null;

}

function trialStart(email = user?.email) {

  return email
    ? trials[email] || null
    : null;

}

function daysLeft(email = user?.email) {

  const start = trialStart(email);

  if (!start) return 0;

  const elapsed = Math.floor(
    (Date.now() - start) / 86400000
  );

  return Math.max(
    0,
    TRIAL_DAYS - elapsed
  );

}

function trialActive() {

  return !!user && daysLeft() > 0;

}

/* =====================================================
   6. HTML ELEMENT HELPERS
===================================================== */

function el(tag, text = "", className = "") {

  const element = document.createElement(tag);

  element.textContent = text;

  if (className) {
    element.className = className;
  }

  return element;

}

function makeButton(text, callback, className = "button button-primary") {

  const element = el(
    "button",
    text,
    className
  );

  element.type = "button";

  element.addEventListener(
    "click",
    callback
  );

  return element;

}

/* =====================================================
   7. CIN / LLPIN VALIDATION
===================================================== */

function validateNumber(raw) {

  const id = raw
    .replace(/\s/g, "")
    .toUpperCase();

  const result = {
    id,
    valid: false,
    errors: [],
    facts: {}
  };

  // LLPIN FORMAT

  if (/^[A-Z]{3}-?\d{4}$/.test(id)) {

    const normalized =
      id.slice(0, 3) + "-" + id.slice(-4);

    result.id = normalized;

    if (normalized.endsWith("0000")) {

      result.errors.push(
        "The numeric portion cannot be 0000."
      );

    } else {

      result.valid = true;

    }

    result.facts = {
      Kind: "LLP",
      Format: "LLPIN",
      Structure: "3 letters + 4 digits",
      Type: "Limited Liability Partnership"
    };

    return result;

  }

  // INCOMPLETE LLPIN

  if (/^[A-Z]{3}-?\d*$/.test(id)) {

    result.errors.push(
      "An LLPIN requires 3 letters followed by 4 digits, for example AAA-1234."
    );

    return result;

  }

  // CIN LENGTH

  if (id.length !== 21) {

    result.errors.push(
      `A CIN must contain exactly 21 characters. Found ${id.length}.`
    );

    return result;

  }

  // CIN SEGMENTS

  const listed = id.slice(0, 1);
  const industry = id.slice(1, 6);
  const state = id.slice(6, 8);
  const year = id.slice(8, 12);
  const type = id.slice(12, 15);
  const registration = id.slice(15, 21);

  if (!/^[LU]$/.test(listed)) {

    result.errors.push(
      "Position 1 must be L (listed) or U (unlisted)."
    );

  }

  if (!/^\d{5}$/.test(industry)) {

    result.errors.push(
      "Positions 2-6 must contain a five-digit industry code."
    );

  }

  if (!/^[A-Z]{2}$/.test(state)) {

    result.errors.push(
      "Positions 7-8 must contain a two-letter state code."
    );

  } else if (!STATES[state]) {

    result.errors.push(
      `Unrecognised state code: ${state}.`
    );

  }

  if (!/^\d{4}$/.test(year)) {

    result.errors.push(
      "Positions 9-12 must contain a four-digit year."
    );

  } else {

    const numericYear = Number(year);

    if (
      numericYear < 1850 ||
      numericYear > new Date().getFullYear()
    ) {

      result.errors.push(
        `The year ${year} is outside the accepted range.`
      );

    }

  }

  if (!/^[A-Z]{3}$/.test(type)) {

    result.errors.push(
      "Positions 13-15 must contain a three-letter company type."
    );

  } else if (!TYPES[type]) {

    result.errors.push(
      `Unrecognised company type: ${type}.`
    );

  }

  if (!/^\d{6}$/.test(registration)) {

    result.errors.push(
      "The last six characters must be numeric."
    );

  } else if (registration === "000000") {

    result.errors.push(
      "The registration number cannot be all zeros."
    );

  }

  // FINAL RESULT

  result.valid = result.errors.length === 0;

  if (result.valid) {

    result.facts = {

      Kind: "Company",

      Listed: listed === "L"
        ? "Listed"
        : "Unlisted",

      "Industry code": industry,

      State: STATES[state],

      "Incorporation year": year,

      "Company type": TYPES[type],

      "Registration number": registration

    };

  }

  return result;

}

/* =====================================================
   8. THEME SYSTEM
===================================================== */

function setTheme(theme) {

  document.documentElement.dataset.theme = theme;

  $("theme").textContent =
    theme === "dark"
      ? "☀ Light mode"
      : "☾ Dark mode";

}

const savedTheme = load(
  "cin_theme",
  window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
);

setTheme(savedTheme);

$("theme").addEventListener("click", () => {

  const next = document.documentElement.dataset.theme === "dark"
    ? "light"
    : "dark";

  setTheme(next);

  save("cin_theme", next);

});

/* =====================================================
   9. PROFILE PICTURE RENDERING
===================================================== */

function renderAvatar(container, avatar) {

  container.replaceChildren();

  if (!avatar) {

    container.textContent = "👤";

    return;

  }

  const img = document.createElement("img");

  img.src = avatar;

  img.alt = "Profile picture";

  img.onerror = () => {

    container.replaceChildren();

    container.textContent = "👤";

  };

  container.append(img);

}

/* =====================================================
   10. PROFILE OVERVIEW
===================================================== */

function refreshProfile() {

  $("choice").hidden = !!user;

  $("account-panel").hidden = !user;

  $("account-panel-signup").hidden = !!user;

  // Navigation

  if (user) {

    $("account-label").textContent =
      user.name.split(" ")[0];

    renderAvatar(
      $("account-avatar"),
      user.avatar
    );

  } else {

    $("account-label").textContent = "Sign in";

    renderAvatar(
      $("account-avatar"),
      ""
    );

  }

  // Overview

  if (user) {

    $("overview-name").textContent = user.name;

    $("overview-email").textContent = user.email;

    renderAvatar(
      $("overview-avatar"),
      user.avatar
    );

    $("created-date").textContent =
      new Date(
        user.createdAt || Date.now()
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });

    $("membership-status").textContent =
      trialActive()
        ? "Free trial"
        : "Free account";

    $("trial-remaining").textContent =
      trialActive()
        ? `${daysLeft()} days`
        : "Expired";

    $("profile-status").textContent =
      trialActive()
        ? "● Active free trial"
        : "Free membership";

  }

  // Usage

  if (trialActive()) {

    $("quota").textContent =
      `Unlimited demo checks · ${daysLeft()} trial days remaining.`;

  } else {

    $("quota").textContent =
      `${Math.max(0, FREE_LIMIT - used)} of ${FREE_LIMIT} free batch checks remaining.`;

  }

  renderHistory();

}

/* =====================================================
   11. ACCOUNT SIGN-UP
===================================================== */

function createAccount() {

  const name = $("profile-name").value.trim();

  const email = $("profile-email")
    .value.trim()
    .toLowerCase();

  if (!name) {

    $("profile-message").textContent =
      "Please enter your full name.";

    return;

  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {

    $("profile-message").textContent =
      "Please enter a valid email address.";

    return;

  }

  user = {

    name,

    email,

    avatar: "",

    createdAt: Date.now()

  };

  // Start trial only once per email

  if (!trials[email]) {

    trials[email] = Date.now();

  }

  if (
    !save("cin_user", user) ||
    !save("cin_trials", trials)
  ) {

    user = null;

    $("profile-message").textContent =
      "Unable to save your account. Check browser storage.";

    return;

  }

  $("profile-name").value = "";

  $("profile-email").value = "";

  $("profile-message").textContent = "";

  refreshProfile();

}

$("profile-submit").addEventListener(
  "click",
  createAccount
);

/* =====================================================
   12. PROFILE EDITOR
===================================================== */

function openProfileEditor() {

  if (!user) return;

  const editor = el(
    "div",
    "",
    "profile-editor"
  );

  // Avatar editor

  const avatarBox = el(
    "div",
    "",
    "avatar-editor"
  );

  const preview = el(
    "div",
    "",
    "avatar-editor-preview"
  );

  let newAvatar = user.avatar || "";

  renderAvatar(preview, newAvatar);

  const avatarActions = el(
    "div",
    "",
    "avatar-actions"
  );

  const upload = document.createElement("input");

  upload.type = "file";

  upload.accept = "image/jpeg,image/png,image/webp";

  upload.className = "file-input";

  const uploadButton = makeButton(
    "Change photo",
    () => upload.click(),
    "button button-secondary"
  );

  const removeButton = makeButton(
    "Remove photo",
    () => {

      newAvatar = "";

      upload.value = "";

      renderAvatar(preview, "");

    },
    "button button-secondary"
  );

  upload.addEventListener("change", () => {

    const file = upload.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {

      $("err").textContent =
        "Please choose a JPG, PNG or WebP image.";

      upload.value = "";

      return;

    }

    if (file.size > MAX_PHOTO_SIZE) {

      $("err").textContent =
        "Your image must be smaller than 5 MB.";

      upload.value = "";

      return;

    }

    const reader = new FileReader();

    reader.onload = () => {

      const image = new Image();

      image.onload = () => {

        const max = 256;

        const scale = Math.min(
          1,
          max / Math.max(image.width, image.height)
        );

        const canvas = document.createElement("canvas");

        canvas.width = Math.max(
          1,
          Math.round(image.width * scale)
        );

        canvas.height = Math.max(
          1,
          Math.round(image.height * scale)
        );

        const context = canvas.getContext("2d");

        context.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        );

        newAvatar = canvas.toDataURL(
          "image/jpeg",
          0.75
        );

        renderAvatar(preview, newAvatar);

        $("err").textContent = "";

      };

      image.onerror = () => {

        $("err").textContent =
          "Unable to process this image.";

      };

      image.src = reader.result;

    };

    reader.onerror = () => {

      $("err").textContent =
        "Unable to read this file.";

    };

    reader.readAsDataURL(file);

  });

  avatarActions.append(
    uploadButton,
    removeButton,
    upload
  );

  avatarBox.append(
    preview,
    avatarActions
  );

  // Name field

  const nameWrapper = el(
    "div",
    "",
    "editor-field"
  );

  const nameLabel = el(
    "label",
    "Full name"
  );

  const nameInput = document.createElement("input");

  nameInput.type = "text";

  nameInput.id = "edit-name";

  nameInput.value = user.name;

  nameInput.maxLength = 80;

  nameInput.autocomplete = "name";

  nameLabel.htmlFor = "edit-name";

  nameWrapper.append(
    nameLabel,
    nameInput
  );

  // Email field

  const emailWrapper = el(
    "div",
    "",
    "editor-field"
  );

  const emailLabel = el(
    "label",
    "Email address"
  );

  const emailInput = document.createElement("input");

  emailInput.type = "email";

  emailInput.id = "edit-email";

  emailInput.value = user.email;

  emailInput.autocomplete = "email";

  emailLabel.htmlFor = "edit-email";

  emailWrapper.append(
    emailLabel,
    emailInput
  );

  const note = el(
    "p",
    "Profile changes are saved locally in this browser.",
    "editor-note"
  );

  // Actions

  const actions = el(
    "div",
    "",
    "editor-actions"
  );

  const cancel = makeButton(
    "Cancel",
    () => $("dlg").close(),
    "button button-secondary"
  );

  const saveButton = makeButton(
    "Save changes",
    () => {

      const newName = nameInput.value.trim();

      const newEmail = emailInput.value
        .trim()
        .toLowerCase();

      if (!newName) {

        $("err").textContent =
          "Please enter your name.";

        nameInput.focus();

        return;

      }

      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)
      ) {

        $("err").textContent =
          "Please enter a valid email address.";

        emailInput.focus();

        return;

      }

      const oldEmail = user.email;

      // Preserve existing trial information

      if (oldEmail !== newEmail) {

        const oldTrial = trials[oldEmail];

        const newTrial = trials[newEmail];

        if (oldTrial) {

          if (!newTrial) {

            trials[newEmail] = oldTrial;

          } else {

            trials[newEmail] = Math.min(
              oldTrial,
              newTrial
            );

          }

          delete trials[oldEmail];

        }

        // Preserve existing history

        const oldHistory = load(
          historyKey(oldEmail),
          []
        );

        const newHistory = load(
          historyKey(newEmail),
          []
        );

        const mergedHistory = [
          ...oldHistory,
          ...newHistory
        ].slice(0, MAX_HISTORY);

        if (!save(historyKey(newEmail), mergedHistory)) {

          $("err").textContent =
            "Could not save the updated history.";

          return;

        }

        localStorage.removeItem(
          historyKey(oldEmail)
        );

      }

      const updatedUser = {

        ...user,

        name: newName,

        email: newEmail,

        avatar: newAvatar

      };

      // Save before replacing current account

      if (!save("cin_user", updatedUser)) {

        $("err").textContent =
          "Could not save profile. Browser storage may be full.";

        return;

      }

      user = updatedUser;

      save("cin_trials", trials);

      $("dlg").close();

      refreshProfile();

    }
  );

  actions.append(
    cancel,
    saveButton
  );

  editor.append(
    avatarBox,
    nameWrapper,
    emailWrapper,
    note,
    actions
  );

  openDialog(
    "Edit your profile",
    editor
  );

}

/* =====================================================
   13. DIALOG SYSTEM
===================================================== */

function openDialog(title, ...content) {

  $("dt").textContent = title;

  $("db").replaceChildren(...content);

  $("err").textContent = "";

  if (!$("dlg").open) {

    $("dlg").showModal();

  }

}

$("close").addEventListener("click", () => {

  $("dlg").close();

});

$("dlg").addEventListener("click", event => {

  if (event.target === $("dlg")) {

    $("dlg").close();

  }

});

/* =====================================================
   14. SIGN-IN / ACCOUNT ACCESS
===================================================== */

function accountAccess() {

  if (user) {

    $("account-panel").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    return;

  }

  openDialog(
    "Welcome to CIN Checker",

    el(
      "p",
      "Create your free profile using the account form below."
    ),

    makeButton(
      "Go to account creation",
      () => {

        $("dlg").close();

        $("account-panel-signup").scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

        $("profile-name").focus();

      }
    )

  );

}

/* =====================================================
   15. SIGN OUT
===================================================== */

function logout() {

  user = null;

  save("cin_user", null);

  refreshProfile();

  $("summary").textContent =
    "You have signed out successfully.";

}

/* =====================================================
   16. CHECK HISTORY
===================================================== */

function renderHistory() {

  const box = $("history");

  box.hidden = !user;

  box.replaceChildren();

  if (!user) return;

  const history = load(
    historyKey(),
    []
  );

  box.append(
    el("h2", "Recent activity")
  );

  box.append(
    el(
      "p",
      "Your last 20 validation batches.",
      "editor-note"
    )
  );

  if (!history.length) {

    box.append(
      el(
        "p",
        "No checks saved yet. Your activity will appear here."
      )
    );

    return;

  }

  const list = document.createElement("ul");

  history.forEach((item, index) => {

    const li = document.createElement("li");

    const details = el(
      "div",
      "",
      "history-description"
    );

    details.append(
      el("strong", item.result),
      el("p", item.when, "editor-note")
    );

    const openButton = makeButton(
      "View",
      () => {

        $("input").value = item.input;

        $("input").scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

      },
      "button button-secondary"
    );

    li.append(
      details,
      openButton
    );

    list.append(li);

  });

  box.append(list);

  const clearButton = makeButton(
    "Clear history",
    () => {

      if (!confirm("Clear all saved checking history?")) {
        return;
      }

      save(historyKey(), []);

      renderHistory();

    },
    "button button-secondary"
  );

  box.append(clearButton);

}

/* =====================================================
   17. MAIN VALIDATION
===================================================== */

function runValidation() {

  const lines = $("input").value
    .split(/[\n,;]+/)
    .map(value => value.trim())
    .filter(Boolean);

  if (!lines.length) {

    $("summary").textContent =
      "Please enter at least one CIN or LLPIN.";

    return;

  }

  if (lines.length > MAX_BATCH) {

    $("summary").textContent =
      `You can check up to ${MAX_BATCH} numbers per batch.`;

    return;

  }

  // Check free usage

  if (!trialActive()) {

    if (used >= FREE_LIMIT) {

      $("summary").textContent =
        "You have reached your free batch-check limit.";

      if (!user) {

        accountAccess();

      }

      return;

    }

  }

  // Calculate results

  const batch = lines.map(validateNumber);

  const validCount = batch.filter(
    result => result.valid
  ).length;

  const invalidCount = batch.length - validCount;

  // Only consume usage after successful processing

  if (!trialActive()) {

    used++;

    if (!save("cin_used", used)) {

      used--;

      $("summary").textContent =
        "Unable to save usage information. Please check browser storage.";

      return;

    }

  }

  results = batch;

  // Clear old results

  const container = $("results");

  container.replaceChildren();

  // Display each result

  const seen = new Set();

  batch.forEach(result => {

    const repeated = seen.has(result.id);

    seen.add(result.id);

    const card = el(
      "article",
      "",
      `result-card ${result.valid ? "valid" : "invalid"}`
    );

    const heading = el(
      "h3",
      result.id
    );

    const status = el(
      "div",
      result.valid
        ? "✓ Valid format"
        : "✕ Invalid format",
      `status ${result.valid ? "success" : "danger"}`
    );

    card.append(
      heading,
      status
    );

    if (repeated) {

      card.append(
        el(
          "p",
          "This number appears more than once in your batch.",
          "editor-note"
        )
      );

    }

    if (result.valid) {

      const grid = el(
        "dl",
        "",
        "facts-grid"
      );

      Object.entries(result.facts).forEach(
        ([key, value]) => {

          const fact = el(
            "div",
            "",
            "fact"
          );

          fact.append(
            el("dt", key),
            el("dd", value)
          );

          grid.append(fact);

        }
      );

      card.append(grid);

    } else {

      const list = el(
        "ul",
        "",
        "error-list"
      );

      result.errors.forEach(message => {

        list.append(
          el("li", message)
        );

      });

      card.append(list);

    }

    container.append(card);

  });

  $("empty-state").hidden = true;

  $("csv").hidden = false;

  // Summary

  $("summary").textContent =
    `${batch.length} numbers checked · ${validCount} valid · ${invalidCount} invalid.`;

  // Save history

  if (user) {

    const history = load(
      historyKey(),
      []
    );

    history.unshift({

      when: new Date().toLocaleString("en-IN"),

      result:
        `${batch.length} checked · ${validCount} valid · ${invalidCount} invalid`,

      input: lines.join("\n")

    });

    if (!save(
      historyKey(),
      history.slice(0, MAX_HISTORY)
    )) {

      $("summary").textContent +=
        " History could not be saved.";

    }

    renderHistory();

  }

  refreshProfile();

}

/* =====================================================
   18. CSV EXPORT
===================================================== */

function downloadCSV() {

  if (!results.length) return;

  const columns = [
    "Number",
    "Valid",
    "Kind",
    "Listed",
    "Industry code",
    "State",
    "Incorporation year",
    "Company type",
    "Registration number",
    "Errors"
  ];

  function quote(value) {

    let text = String(value ?? "");

    // Protect spreadsheet formula injection

    if (/^[=+\-@]/.test(text)) {

      text = "'" + text;

    }

    return `"${text.replace(/"/g, '""')}"`;

  }

  const rows = results.map(result => {

    return [

      result.id,

      result.valid ? "Yes" : "No",

      result.facts.Kind,

      result.facts.Listed,

      result.facts["Industry code"],

      result.facts.State,

      result.facts["Incorporation year"],

      result.facts["Company type"],

      result.facts["Registration number"],

      result.errors.join("; ")

    ];

  });

  const csv = [

    columns.map(quote).join(","),

    ...rows.map(
      row => row.map(quote).join(",")
    )

  ].join("\r\n");

  const blob = new Blob(
    ["\uFEFF", csv],
    {
      type: "text/csv;charset=utf-8;"
    }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "cin-checker-results.csv";

  document.body.append(link);

  link.click();

  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);

}

/* =====================================================
   19. EXAMPLE DATA
===================================================== */

function loadExample() {

  $("input").value = [

    "L17110MH1973PLC019786",

    "AAA-1234",

    "U72200KA2015PTC123456",

    "X72200ZZ2015PTC123456"

  ].join("\n");

  runValidation();

}

/* =====================================================
   20. CLEAR INPUT AND RESULTS
===================================================== */

function clearAll() {

  $("input").value = "";

  $("results").replaceChildren();

  $("summary").textContent = "";

  $("csv").hidden = true;

  $("empty-state").hidden = false;

  results = [];

  $("input").focus();

}

/* =====================================================
   21. CONNECT ALL BUTTONS
===================================================== */

$("account").addEventListener(
  "click",
  accountAccess
);

$("edit-profile").addEventListener(
  "click",
  openProfileEditor
);

$("logout").addEventListener(
  "click",
  logout
);

$("guest").addEventListener(
  "click",
  () => $("input").focus()
);

$("join").addEventListener(
  "click",
  () => {

    $("account-panel-signup").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    $("profile-name").focus();

  }
);

$("check").addEventListener(
  "click",
  runValidation
);

$("example").addEventListener(
  "click",
  loadExample
);

$("clear").addEventListener(
  "click",
  clearAll
);

$("csv").addEventListener(
  "click",
  downloadCSV
);

/* Keyboard shortcut */

$("input").addEventListener(
  "keydown",
  event => {

    if (
      (event.ctrlKey || event.metaKey) &&
      event.key === "Enter"
    ) {

      runValidation();

    }

  }
);

/* =====================================================
   22. INITIALISE
===================================================== */

function initialise() {

  refreshProfile();

  $("empty-state").hidden = false;

  $("csv").hidden = true;

  $("results").replaceChildren();

  $("summary").textContent = "";

  console.log(
    "CIN Checker initialised successfully."
  );

}

initialise();
```

---

# 4\. Run your updated website

Once all three files are pasted\:

1. Save all files using `Cmd + S`\.
2. Open VS Code Extensions.
3. Make sure Live Server is installed.
4. Right-click `index.html`\.
5. Select **Open with Live Server**\.

Your website should open at\:

[http://127.0.0.1:5500](http://127.0.0.1:5500/?utm_source=chatgpt.com)

## 5\. Feature testing checklist

**Testing progress** (/ completed)

**Important\:** This is a functional front-end prototype, not a production authentication system. Profiles, photos, trial dates and history are stored in browser local storage. The validation checks number formats only, not actual MCA registration.

My recommendation for the next development stage is to connect a real backend (such as Supabase) for secure authentication, cloud profile pictures, persistent user accounts and subscription management.

## Prompt:
1/1/2027, 3:07:27 PM

now then lets push this to git hub

## Response:
1/1/2027, 3:07:29 PM · gpt-6

Let's push **CIN Checker** to GitHub step by step using your Mac Terminal and VS Code.

We'll create a GitHub repository, connect your local project and push all three files.

## Step 1. Open your project in Terminal

First, navigate to your project folder.

If it's on your Desktop\:

```bash
cd ~/Desktop/cin-checker
```

If it's somewhere else, open that folder in VS Code, then select **Terminal → New Terminal**\.

Check that your files are there\:

```bash
ls
```

You should see\:

```text
index.html
style.css
app.js
```

## Step 2. Initialise Git

Run\:

```bash
git init
```

Then\:

```bash
git add .
```

Then commit your files\:

```bash
git commit -m "Initial commit - CIN Checker"
```

## Step 3. Create a GitHub repository

[![Вайб-кодинг](https://images.openai.com/static-rsc-4/nxAOvhcdbrvashyX9mjVfaYdlpq1TiMCRpfeetTno9axtHL3A-3XrZyS39M6MqpL2IqH2W3bI2TyJSXS4JIbz5Uh2AlyHqqUjpwvQ_wiOfkRsZEt6IrQDiR-i2Z5Hm82V-fK9H9fUwARi2jqkGw0RRmMxL3p77itlvoXxgNXel884j9ODMIfba7Y1PIvP9sO?purpose=fullsize)](https://zerocoder.ru/vibe-coding)

**GitHub**

[Create a new repository](https://github.com/new?utm_source=chatgpt.com)

Use these settings\:

| Setting | Value |
|--------|--------|
| Repository name | `cin-checker` |
| Description | CIN and LLPIN Format Validation Tool |
| Visibility | Public |
| Add README | Leave unchecked |
| Add .gitignore | None |
| License | None |

Click **Create repository**\.

## Step 4. Connect your local project

GitHub will show you some commands.

Use these, replacing `YOUR_USERNAME` with your actual GitHub username\:

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/YOUR_USERNAME/cin-checker.git
```

```bash
git push -u origin main
```

GitHub may ask you to authenticate. Follow its browser sign-in prompt.

## Step 5. Verify

Open\:

`https://github.com/YOUR_USERNAME/cin-checker`

You should see\:

- `index.html`
- `style.css`
- `app.js`

(Push complete) Your code is now on GitHub.

---

## Let's do it together

Before proceeding, run this command in your VS Code terminal\:

```bash
pwd && ls -la && git status
```

**Paste the output here.** I'll tell you exactly what command to run next, based on your current Git setup, so we don't accidentally overwrite or duplicate anything.

## Prompt:
1/1/2027, 3:12:47 PM

mash@Manals-MacBook-Air cin-checker % ls
app.js          index.html      style.css
mash@Manals-MacBook-Air cin-checker % git init
Initialized empty Git repository in /Users/mash/Desktop/cin-checker/.git/
mash@Manals-MacBook-Air cin-checker % git add .
mash@Manals-MacBook-Air cin-checker % git commit -m "Initial commit"

[main (root-commit) 839f08d] Initial commit
 4 files changed, 3537 insertions(+)
 create mode 100644 .DS_Store
 create mode 100644 app.js
 create mode 100644 index.html
 create mode 100644 style.css
mash@Manals-MacBook-Air cin-checker % git branch -M main
mash@Manals-MacBook-Air cin-checker % git remote add origin https://github.com/Bravejarvis/CIN-Checker.git
mash@Manals-MacBook-Air cin-checker % git push -u origin main 
To https://github.com/Bravejarvis/CIN-Checker.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/Bravejarvis/CIN-Checker.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
mash@Manals-MacBook-Air cin-checker %

## Response:
1/1/2027, 3:12:48 PM · gpt-6

Your local commit is successful. The push was rejected because your GitHub repository already contains a commit (usually a README or `.gitignore`\) that your local repository doesn't have.

**Don't use `git push --force`** - let's safely combine both histories.

### Step 1: Pull the GitHub changes

Run this in your Terminal\:

```bash
git pull origin main --allow-unrelated-histories
```

If Git opens an editor asking for a merge commit message, save and close it. If it opens Vim, press `Esc`, type `:wq`, and press Enter.

### Step 2: Push again

Once the pull completes successfully, run\:

```bash
git push -u origin main
```

### One small cleanup

Your commit also includes `.DS_Store`, a macOS system file. We can remove it from Git tracking after the push and prevent it from being added again.

**First, run Step 1 and share the output here.** I'll guide you through any merge conflicts if they appear.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)