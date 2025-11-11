import { FileText, Camera, Clock, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "1. Заповніть форму",
    description: "Надайте базову інформацію про ваш об'єкт у простій онлайн-формі",
  },
  {
    icon: Camera,
    title: "2. Надішліть фото/відео",
    description: "Зробіть фотофіксацію приміщень за нашим чек-листом (допоможемо скласти)",
  },
  {
    icon: Clock,
    title: "3. Очікуйте готовність",
    description: "Наші експерти опрацюють дані та підготують офіційний Висновок",
  },
  {
    icon: CheckCircle,
    title: "4. Отримайте документ",
    description: "Отримайте готовий Висновок та оплатіть після перевірки якості",
  },
];

export const Process = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Як це працює?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Простий процес у 4 кроки до отримання офіційного документа
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative flex flex-col items-center text-center">
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-border -z-10"></div>
                  )}
                  
                  <div className="mb-4 rounded-full bg-primary p-6 shadow-lg">
                    <Icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center bg-muted rounded-lg p-6 max-w-3xl mx-auto">
          <p className="text-foreground font-semibold mb-2">
            💡 Важлива порада
          </p>
          <p className="text-muted-foreground">
            Якщо у вас є час (5-7 днів) і ви на 100% впевнені, що ваш об'єкт ідеальний — обирайте ЕКОНОМ. 
            Але якщо хочете страховку та швидкість — пакет ПРІОРИТЕТ за лише 1000 грн більше дасть вам спокій та детальний план дій.
          </p>
        </div>
      </div>
    </section>
  );
};
