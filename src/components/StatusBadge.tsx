import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Clock, ShieldAlert, PauseCircle } from 'lucide-react';

interface StatusBadgeProps {
  label: string;
  tone?: 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'gold';
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone = 'neutral',
  showIcon = true,
}) => {
  const styles: Record<string, string> = {
    success: 'text-[#27866D] bg-[#27866D]/10 border-[#27866D]/20',
    warning: 'text-[#B27B1C] bg-[#D99C35]/12 border-[#D99C35]/25',
    error: 'text-[#C85858] bg-[#C85858]/10 border-[#C85858]/20',
    info: 'text-[#2C5058] bg-[#D5E4DF]/70 border-[#466B73]/20',
    gold: 'text-[#8C6D24] bg-[#CBAA60]/18 border-[#CBAA60]/35',
    neutral: 'text-[#647B80] bg-[#EDF3F1] border-[#DEE7E4]',
  };

  const Icon =
    tone === 'success'
      ? CheckCircle2
      : tone === 'warning'
      ? AlertTriangle
      : tone === 'error'
      ? XCircle
      : tone === 'gold'
      ? ShieldAlert
      : tone === 'info'
      ? Clock
      : PauseCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11.5px] font-medium rounded border whitespace-nowrap shrink-0 ${styles[tone]}`}
    >
      {showIcon && <Icon className="w-3 h-3 shrink-0" />}
      <span>{label}</span>
    </span>
  );
};

export function getToneForStatus(status: string): StatusBadgeProps['tone'] {
  const s = status.toLowerCase();
  if (
    s.includes('verified') ||
    s.includes('eligible') ||
    s.includes('approved') ||
    s.includes('completed') ||
    s.includes('registered') ||
    s.includes('connected') ||
    s.includes('running') ||
    s.includes('configured') ||
    s.includes('hot') ||
    s.includes('active') ||
    s.includes('interested') ||
    s.includes('positive') ||
    s.includes('success')
  ) {
    if (s.includes('unverified')) return 'neutral';
    return 'success';
  }
  if (
    s.includes('pending') ||
    s.includes('review') ||
    s.includes('warning') ||
    s.includes('attention') ||
    s.includes('warm') ||
    s.includes('started') ||
    s.includes('scheduled') ||
    s.includes('waiting') ||
    s.includes('escalated') ||
    s.includes('paused')
  ) {
    return 'warning';
  }
  if (
    s.includes('invalid') ||
    s.includes('error') ||
    s.includes('failed') ||
    s.includes('disabled') ||
    s.includes('restricted') ||
    s.includes('rejected') ||
    s.includes('bounced') ||
    s.includes('unsubscribed') ||
    s.includes('do not contact') ||
    s.includes('blocked') ||
    s.includes('unqualified')
  ) {
    return 'error';
  }
  if (s.includes('priority') || s.includes('gold')) {
    return 'gold';
  }
  if (s.includes('contacted') || s.includes('in progress') || s.includes('queued') || s.includes('invitation')) {
    return 'info';
  }
  return 'neutral';
}
