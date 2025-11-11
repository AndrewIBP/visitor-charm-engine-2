import { Clock, Home, Shield, Headphones, FileCheck, Award } from "lucide-react";

const benefits = [
  {
    icon: Home,
    title: "Без виїзду на об'єкт",
    description: "Працюємо дистанційно на основі ваших фото та відео. Економте час та гроші.",
  },
  {
    icon: Clock,
    title: "Швидкі терміни",
    description: "Від 24 годин до тижня в залежності від обраного пакету. Термінові замовлення приймаються.",
  },
  {
    icon: Shield,
    title: "Оплата після готовності",
    description: "Ми єдина компанія, яка не бере передоплату. Платите лише після повної готовності документа.",
  },
  {
    icon: FileCheck,
    title: "Офіційний документ",
    description: "Висновок про Доступність для НСЗУ/Ліцензії відповідає всім вимогам ДБН В.2.2-40:2018.",
  },
  {
    icon: Headphones,
    title: "Консультаційна підтримка",
    description: "Безкоштовна консультація по нормам ДБН та супровід при ліцензуванні (залежно від пакету).",
  },
  {
    icon: Award,
    title: "Гарантія якості",
    description: "Гарантуємо прийняття документа або безкоштовно усунемо зауваження. До 100% повернення коштів.",
  },
];

export const Benefits = () => {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Чому обирають нас?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Максимальна зручність, швидкість та надійність у кожному пакеті
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-lg bg-card hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
