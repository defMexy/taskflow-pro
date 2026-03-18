# TaskFlow Pro — Setup Guide

## Project Structure

```
taskflow-pro/
├── app/
│   ├── (auth)/
│   │   ├── layout.tsx              # Split-panel auth layout
│   │   ├── login/page.tsx          # Sign in page
│   │   ├── register/page.tsx       # Create account
│   │   └── forgot-password/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx              # Sidebar + TopBar shell
│   │   ├── dashboard/page.tsx      # Main overview
│   │   ├── tasks/page.tsx          # Task manager + drag-drop
│   │   ├── analytics/page.tsx      # Charts & productivity metrics
│   │   ├── settings/page.tsx       # User preferences
│   │   └── workspace/page.tsx      # Team collaboration
│   ├── api/
│   │   ├── tasks/route.ts          # Tasks CRUD API
│   │   └── ai/suggestions/route.ts # AI API endpoint
│   ├── auth/callback/route.ts      # OAuth callback
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Landing page
│   └── globals.css                 # Design tokens + custom classes
├── components/
│   ├── ai/
│   │   └── ai-assistant-card.tsx   # Expandable AI chat widget
│   ├── analytics/
│   │   └── weekly-chart.tsx        # Mini bar chart
│   ├── dashboard/
│   │   ├── command-palette.tsx     # ⌘K command palette
│   │   ├── sidebar.tsx             # Navigation sidebar
│   │   └── top-bar.tsx             # Header with search trigger
│   ├── tasks/
│   │   ├── create-task-modal.tsx   # Animated task creation modal
│   │   ├── quick-add-task.tsx      # Inline quick-add bar
│   │   ├── task-card.tsx           # Draggable task row
│   │   └── task-filters.tsx        # Status/priority filter panel
│   ├── ui/
│   │   ├── progress-ring.tsx       # Animated SVG progress ring
│   │   └── toaster.tsx             # Toast notification system
│   └── providers.tsx               # React Query provider
├── hooks/
│   ├── use-command-palette.ts      # Zustand store for ⌘K
│   ├── use-tasks.ts                # React Query task hooks
│   └── use-toast.ts                # Toast utility
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Browser Supabase client
│   │   ├── server.ts               # Server Supabase client
│   │   └── middleware.ts           # Auth middleware helper
│   └── utils.ts                    # cn(), formatDate(), priority configs
├── types/
│   └── index.ts                    # All TypeScript types
├── supabase/
│   └── schema.sql                  # Full DB schema + RLS policies
├── middleware.ts                   # Next.js auth middleware
├── tailwind.config.ts              # Custom theme, animations
└── .env.local                      # Environment variables
```

---

## 1. Prerequisites

- Node.js 18+
- npm or pnpm
- A Supabase account (free tier works)

---

## 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

---

## 3. Supabase Setup

### Step 1 — Create a project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Choose a region closest to your users
3. Set a strong database password

### Step 2 — Run the schema
1. In your Supabase dashboard, go to **SQL Editor**
2. Paste the entire contents of `supabase/schema.sql`
3. Click **Run**

This creates:
- `profiles` table (extends auth.users)
- `workspaces` + `workspace_members` tables
- `categories` and `tags` tables
- `tasks` table with full RLS policies
- `task_tags` junction table
- Auto-triggers for `updated_at` and profile creation

### Step 3 — Enable Auth providers
1. Go to **Authentication → Providers**
2. Enable **Email** (already on by default)
3. Enable **Google** OAuth (optional — add Client ID & Secret from Google Cloud Console)

### Step 4 — Get your API keys
In **Settings → API**:
- `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
- `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (keep secret, server-only)

---

## 4. Environment Variables

Create or update `.env.local`:

```env
# Required — Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional — AI features (one or both)
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
```

---

## 5. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Flow:**
1. Landing page → Register → Confirm email
2. Login → Dashboard
3. Create tasks, drag-drop reorder, use board/list view
4. ⌘K to open command palette
5. Analytics page shows productivity charts
6. AI assistant card on dashboard sidebar

---

## 6. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or push to GitHub and import at vercel.com
```

**Required environment variables in Vercel dashboard:**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL` (set to your Vercel URL)

**Update Supabase redirect URLs:**
In Supabase → Authentication → URL Configuration:
- Site URL: `https://your-app.vercel.app`
- Redirect URLs: `https://your-app.vercel.app/auth/callback`

---

## 7. Connect Real AI (Optional)

The AI assistant works with mock data by default. To enable real AI:

### Anthropic Claude
```env
ANTHROPIC_API_KEY=sk-ant-api03-...
```

The API route at `/api/ai/suggestions` automatically uses Claude when this key is present. It calls `claude-opus-4-6` for task breakdowns and scheduling suggestions.

### OpenAI
Modify `/app/api/ai/suggestions/route.ts` to use the OpenAI SDK with `OPENAI_API_KEY`.

---

## 8. Enable Supabase Realtime

For real-time collaboration, in Supabase dashboard:
1. Go to **Database → Replication**
2. Enable realtime for the `tasks` table
3. In client code, subscribe with:

```typescript
const channel = supabase
  .channel('tasks-changes')
  .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, (payload) => {
    queryClient.invalidateQueries({ queryKey: ['tasks'] });
  })
  .subscribe();
```

---

## Key Features

| Feature | Location |
|---------|----------|
| Authentication | `app/(auth)/` |
| Task CRUD | `app/(dashboard)/tasks/` |
| Drag & Drop | `components/tasks/task-card.tsx` (dnd-kit) |
| Command Palette ⌘K | `components/dashboard/command-palette.tsx` |
| AI Assistant | `components/ai/ai-assistant-card.tsx` |
| Analytics Charts | `app/(dashboard)/analytics/page.tsx` (Recharts) |
| Glass UI | `globals.css` — `.glass`, `.glass-elevated`, `.glass-strong` |
| Animations | Framer Motion throughout all components |
| Protected Routes | `middleware.ts` |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS + custom design system |
| Animations | Framer Motion |
| UI Components | Radix UI + Lucide icons |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| State | Zustand + React Query (TanStack) |
| Drag & Drop | dnd-kit |
| Charts | Recharts |
| Deployment | Vercel |
