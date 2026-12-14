import { useCallback, useEffect, useMemo, useState } from 'react';
import { Badge, Button, ConfigProvider, Popover, Tooltip } from 'antd';
import type { ThemeConfig } from 'antd';
import { BellIcon, LayersIcon } from './components/icons';
import { NotificationsPanel } from './components/NotificationsPanel';
import { initialNotifications } from './data/notifications';
import type { AppNotification } from './data/notifications';

const theme: ThemeConfig = {
  token: {
    colorPrimary: '#4F46E5',
    borderRadius: 10,
    colorBgLayout: '#F9FAFB',
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  components: {
    Button: { controlHeight: 38, fontWeight: 500 },
    Tooltip: { fontSize: 12 },
  },
};

const STATS = [
  { label: 'Активные сделки', value: '24', hint: '+3 за неделю' },
  { label: 'Новые лиды', value: '8', hint: 'за сегодня' },
  { label: 'Получено оплат', value: '412 000 ₽', hint: 'за месяц' },
  { label: 'Открытых задач', value: '11', hint: '2 просрочено' },
];

export default function App() {
  const [notifications, setNotifications] =
    useState<AppNotification[]>(initialNotifications);
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelWidth, setPanelWidth] = useState(420);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const markRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  // На мобильных панель почти на всю ширину экрана
  useEffect(() => {
    const updateWidth = () =>
      setPanelWidth(Math.min(420, window.innerWidth - 24));
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Закрытие панели по Escape (клик вне и повторный клик по колокольчику закрывает Popover сам)
  useEffect(() => {
    if (!panelOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [panelOpen]);

  return (
    <ConfigProvider theme={theme}>
      <div className="min-h-screen bg-[#F9FAFB] text-[#111827]">
        {/* ── Топбар ─────────────────────────────── */}
        <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
            {/* Логотип */}
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4F46E5] text-white shadow-md shadow-indigo-500/25">
                <LayersIcon className="h-5 w-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Pulse CRM
              </span>
            </div>

            {/* Навигация — скрыта на мобильных */}
            <nav className="hidden items-center gap-1 md:flex">
              {['Дашборд', 'Сделки', 'Контакты', 'Задачи'].map((link) => (
                <a
                  key={link}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    link === 'Дашборд'
                      ? 'bg-[#EEF2FF] text-[#4F46E5]'
                      : 'text-[#6B7280] hover:bg-gray-100 hover:text-[#111827]'
                  }`}
                >
                  {link}
                </a>
              ))}
            </nav>

            {/* Правая часть: колокольчик + аватар */}
            <div className="flex items-center gap-3">
              <Popover
                trigger="click"
                open={panelOpen}
                onOpenChange={setPanelOpen}
                placement="bottomRight"
                arrow={false}
                overlayStyle={{ width: panelWidth }}
                styles={{ body: { padding: 0 } }}
                content={
                  <NotificationsPanel
                    items={notifications}
                    onMarkRead={markRead}
                    onMarkAllRead={markAllRead}
                  />
                }
              >
                <Tooltip title="Уведомления">
                  <Badge
                    count={unreadCount}
                    size="small"
                    offset={[-2, 4]}
                    style={{
                      backgroundColor: '#EF4444',
                      boxShadow: '0 0 0 2px #fff',
                    }}
                  >
                    <Button
                      type="text"
                      shape="circle"
                      aria-label="Уведомления"
                      icon={<BellIcon className="h-[20px] w-[20px]" />}
                      className={`!flex !h-10 !w-10 !items-center !justify-center transition-all duration-200 ${
                        panelOpen
                          ? '!bg-[#EEF2FF] !text-[#4F46E5]'
                          : '!text-[#374151] hover:!bg-[#EEF2FF] hover:!text-[#4F46E5]'
                      }`}
                    />
                  </Badge>
                </Tooltip>
              </Popover>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#6366F1] to-[#4F46E5] text-sm font-semibold text-white shadow-sm">
                АК
              </span>
            </div>
          </div>
        </header>

        {/* ── Дашборд ────────────────────────────── */}
        <main className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            Добрый день, Алексей
          </h1>
          <p className="mt-1 text-sm text-[#6B7280]">
            Обзор вашего рабочего дня. Нажмите на колокольчик, чтобы открыть
            уведомления.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <p className="text-sm text-[#6B7280]">{s.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-[#9CA3AF]">{s.hint}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </ConfigProvider>
  );
}
