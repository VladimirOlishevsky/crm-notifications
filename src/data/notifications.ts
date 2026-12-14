export type NotificationType = 'lead' | 'task' | 'payment' | 'system';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  text: string;
  time: string; // ISO-строка даты
  read: boolean;
}

const minutesAgo = (m: number) =>
  new Date(Date.now() - m * 60_000).toISOString();

export const initialNotifications: AppNotification[] = [
  {
    id: 'n1',
    type: 'lead',
    title: 'Новый лид: ООО «ТехноПром»',
    text: 'Игорь Соколов оставил заявку на сайте. Интересует тариф «Бизнес» и интеграция с 1С.',
    time: minutesAgo(3),
    read: false,
  },
  {
    id: 'n2',
    type: 'payment',
    title: 'Оплата получена: 128 000 ₽',
    text: 'Счёт №1042 от ООО «Мегаполис» оплачен. Договор продлён на 12 месяцев.',
    time: minutesAgo(27),
    read: false,
  },
  {
    id: 'n3',
    type: 'task',
    title: 'Задача просрочена',
    text: '«Отправить КП по проекту „Ремонт офиса“» — дедлайн был вчера, 18:00.',
    time: minutesAgo(95),
    read: false,
  },
  {
    id: 'n4',
    type: 'lead',
    title: 'Лид переведён в сделку',
    text: 'Марина Ветрова, «СтройИнвест» — этап «Переговоры», ответственный: А. Ковалёв.',
    time: minutesAgo(180),
    read: false,
  },
  {
    id: 'n5',
    type: 'system',
    title: 'Резервная копия завершена',
    text: 'Автоматическое резервное копирование базы данных выполнено успешно.',
    time: minutesAgo(60 * 5),
    read: true,
  },
  {
    id: 'n6',
    type: 'task',
    title: 'Новая задача назначена на вас',
    text: '«Подготовить коммерческое предложение для АО „Вектор“» — срок до пятницы.',
    time: minutesAgo(60 * 26),
    read: true,
  },
  {
    id: 'n7',
    type: 'payment',
    title: 'Платёж отклонён банком',
    text: 'Счёт №1038 от ИП Ким А.С. не прошёл. Требуется уточнить реквизиты.',
    time: minutesAgo(60 * 50),
    read: true,
  },
];

/** «3 мин назад», «2 ч назад», «вчера», «12 мая» */
export function formatTime(iso: string): string {
  const diffMin = Math.floor((Date.now() - new Date(iso).getTime()) / 60_000);
  if (diffMin < 1) return 'только что';
  if (diffMin < 60) return `${diffMin} мин назад`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} ч назад`;
  if (diffHour < 48) return 'вчера';
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
  });
}
