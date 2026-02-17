
export enum NavItem {
  HOME = 'HOME',
  MY_WORK = 'MY WORK',
  VIP = 'VIP',
  MY_TEAM = 'MY TEAM',
  DASHBOARD = 'DASHBOARD'
}

export type Language = 'EN' | 'BN';

export type VipTierName = 'INTERN' | 'ASSISTANT' | 'STAFF' | 'MANAGER' | 'DIRECTOR' | 'CEO' | 'CHAIRMAN';

export interface User {
  uid: string;
  name: string;
  phone: string;
  password?: string; // Stored password
  balance: number;
  vipLevel: VipTierName;
  vipActivationDate: string; // ISO String
  joinDate: string; // ISO String
  totalEarnings: number;
  todayEarnings: number;
  tasksCompletedToday: number;
  teamCount: number;
  level1Count: number;
  level2Count: number;
  level3Count: number;
  vipTeamCount: number;
  nonVipTeamCount: number;
  teamDeposit: number;
  teamWithdraw: number;
  teamReferCommission: number;
  teamTaskCommission: number;
  todayReferCount: number;
  referralCode: string;
  referrer?: string; // Who referred this user
  hasBot: boolean; // New field for Bot status
  // Settings specific fields
  avatar?: string;
  pin?: string;
  withdrawMethod?: 'BKASH' | 'NAGAD' | 'ROCKET';
  withdrawNumber?: string;
  bkash?: string;
  nagad?: string;
  rocket?: string;
}

export interface TeamMember {
  uid: string;
  name: string;
  phone: string;
  vipLevel: VipTierName;
  joinDate: string;
}

export interface Transaction {
  id?: string;
  userPhone: string;
  type: 'REFER' | 'TASK' | 'DEPOSIT' | 'WITHDRAW';
  amount: number;
  description: string;
  created_at?: string;
}

export interface HistoryItem extends Transaction {
  date: string; // Mapped from created_at for UI compatibility
}

export interface UserStats {
  balance: number;
  todayEarnings: number;
  totalTeam: number;
  activeReferrals: number;
  vipLevel: number;
}

// Updated Task interface to match usage in Work.tsx
export interface Task {
  id: string;
  title: string;
  reward: number;
  description: string;
  mapLink: string;
}

// Added PendingTask interface for Work.tsx state
export interface PendingTask extends Task {
  status: 'PENDING' | 'COMPLETED';
  submittedAt: string;
  screenshot: string;
}
