import { useMemo, useState } from 'react';
import { Button, Input } from 'antd';
import {
  InboxIcon,
  LeadIcon,
  SearchIcon,
  TaskIcon,
  PaymentIcon,
  SystemIcon,
} from './icons';
import type { AppNotification, NotificationType } from '../data/notifications';
import { formatTime } from '../data/notifications';

const TYPE_META: Record<
  NotificationType,
  { icon: typeof LeadIcon; circle: string; label: string }
> = {
  lead: {
    icon: LeadIcon,
    circle: 'bg-[#ECFDF5] text-[#059669]',
    label: 'Лид',
  },
  task: {
    icon: TaskIcon,
    circle: 'bg-[#FFF7ED] text-[#D97706]',
    label: 'Задача',
  },
  payment: {
    icon: PaymentIcon,
    circle: 'bg-[#EFF6FF] text-[#2563EB]',
    label: 'Оплата',
  },
  system: {
    icon: SystemIcon,
    circle: 'bg-[#F5F3FF] text-[#7C3AED]',
    label: 'Система',
  },
};

interface NotificationItemProps {
  item: AppNotification;
  onClick: (id: string) => void;
}

function NotificationItem({ item, onClick }: NotificationItemProps) {
  const meta = TYPE_META[item.type];
  const Icon = meta.icon;

  return (
    <button
      type="button"
      onClick={() => onClick(item.id)}
      className={`group w-full flex items-start gap-3 rounded-xl px-3 py-3 text-left transition-colors duration-200 cursor-pointer ${
        item.read
          ? 'bg-transparent hover:bg-gray-50'
          : 'bg-[#EEF2FF] hover:bg-[#E0E7FF]'
      }`}
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${meta.circle} transition-transform duration-200 group-hover:scale-105`}
      >
        <Icon className="h-[18px] w-[18px]" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-2">
          <span
            className={`text-sm leading-snug ${
              item.read
                ? 'font-medium text-[#111827]'
                : 'font-semibold text-[#111827]'
            }`}
          >
            {item.title}
          </span>
          {!item.read && (
            <span
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#4F46E5]"
              title="Непрочитано"
            />
          )}
        </span>

        <span className="mt-0.5 block line-clamp-2 text-[13px] leading-relaxed text-[#6B7280]">
          {item.text}
        </span>

        <span className="mt-1.5 flex items-center gap-2 text-[11px] text-[#9CA3AF]">
          <span
            className={`rounded-full px-2 py-0.5 font-medium ${meta.circle}`}
          >
            {meta.label}
          </span>
          <span className="h-1 w-1 rounded-full bg-[#E5E7EB]" />
          <span>{formatTime(item.time)}</span>
          <span className="h-1 w-1 rounded-full bg-[#E5E7EB]" />
          <span>{item.read ? 'Прочитано' : 'Непрочитано'}</span>
        </span>
      </span>
    </button>
  );
}

interface NotificationsPanelProps {
  items: AppNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export function NotificationsPanel({
  items,
  onMarkRead,
  onMarkAllRead,
}: NotificationsPanelProps) {
  const [query, setQuery] = useState('');

  const unreadCount = items.filter((n) => !n.read).length;

  const filtered = useMemo(() => {
    const sorted = [...items].sort(
      (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime(),
    );
    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter(
      (n) =>
        n.title.toLowerCase().includes(q) || n.text.toLowerCase().includes(q),
    );
  }, [items, query]);

  return (
    <div className="flex w-full flex-col overflow-hidden">
      {/* Шапка панели: заголовок + отметка прочитанными */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-semibold tracking-tight text-[#111827]">
              Уведомления
            </h3>
            {unreadCount > 0 && (
              <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[11px] font-semibold text-[#4F46E5]">
                {unreadCount}
              </span>
            )}
          </div>
          <Button
            type="link"
            size="small"
            disabled={unreadCount === 0}
            onClick={onMarkAllRead}
            className="!px-0 !text-[13px]"
          >
            Отметить все прочитанными
          </Button>
        </div>

        {/* Поиск */}
        <Input
          size="middle"
          allowClear
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск…"
          prefix={
            <SearchIcon className="mr-1 h-4 w-4 text-[#9CA3AF]" />
          }
          className="!mt-3 !rounded-lg"
        />
      </div>

      {/* Список */}
      <div className="flex max-h-[380px] flex-col gap-1 overflow-y-auto px-2 pb-2">
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <NotificationItem key={item.id} item={item} onClick={onMarkRead} />
          ))
        ) : (
          <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-[#9CA3AF]">
              <InboxIcon className="h-5 w-5" />
            </span>
            <p className="text-sm font-medium text-[#111827]">
              {query.trim() ? 'Ничего не найдено' : 'Уведомлений нет'}
            </p>
            <p className="text-xs text-[#6B7280]">
              {query.trim()
                ? 'Попробуйте изменить запрос'
                : 'Новые события появятся здесь'}
            </p>
          </div>
        )}
      </div>

      {/* Подвал */}
      <div className="border-t border-gray-100 px-4 py-2.5 text-center text-[11px] text-[#9CA3AF]">
        {query.trim()
          ? `Найдено: ${filtered.length} из ${items.length}`
          : unreadCount > 0
            ? `Непрочитанных: ${unreadCount}`
            : 'Все уведомления прочитаны'}
      </div>
    </div>
  );
}
