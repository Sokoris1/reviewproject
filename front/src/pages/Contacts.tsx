import { PageShell } from '../components/ui/PageShell';

export const Contacts = () => {
  return (
    <PageShell title="Контакты" intro="Есть вопрос, идея или предложение? Напишите нам.">
      <p>
        Почта:{' '}
        <a
          href="mailto:hello@harmonix.local"
          className="font-medium text-[#8400FF] underline-offset-4 hover:underline"
        >
          hello@harmonix.local
        </a>
      </p>
      <p>
        Это демонстрационный адрес учебного проекта. Мы не собираем обращения и не используем
        реальные контактные данные.
      </p>
    </PageShell>
  );
};
