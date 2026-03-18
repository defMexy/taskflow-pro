export type Priority = "low" | "medium" | "high" | "urgent";
export type TaskStatus = "todo" | "in_progress" | "completed" | "cancelled";
export type RecurrenceType = "none" | "daily" | "weekly" | "monthly";

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  user_id: string;
  name: string;
  color: string;
  icon: string;
  created_at: string;
}

export interface Tag {
  id: string;
  user_id: string;
  name: string;
  color: string;
  created_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: Priority;
  due_date: string | null;
  completed_at: string | null;
  category_id: string | null;
  parent_task_id: string | null;
  recurrence: RecurrenceType;
  order_index: number;
  created_at: string;
  updated_at: string;
  // Relations
  category?: Category;
  tags?: Tag[];
  subtasks?: Task[];
}

export interface SubTask {
  id: string;
  task_id: string;
  title: string;
  completed: boolean;
  order_index: number;
  created_at: string;
}

export interface Workspace {
  id: string;
  name: string;
  description: string | null;
  owner_id: string;
  invite_code: string;
  created_at: string;
  updated_at: string;
}

export interface WorkspaceMember {
  id: string;
  workspace_id: string;
  user_id: string;
  role: "owner" | "admin" | "member";
  joined_at: string;
  user?: User;
}

export interface TaskStats {
  total: number;
  completed: number;
  in_progress: number;
  todo: number;
  overdue: number;
  completion_rate: number;
}

export interface DailyStats {
  date: string;
  completed: number;
  created: number;
}

export interface AITaskSuggestion {
  title: string;
  description?: string;
  priority: Priority;
  estimated_time?: string;
  subtasks?: string[];
}

export interface CommandPaletteAction {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  action: () => void;
  category: "task" | "navigation" | "ai" | "settings";
}
