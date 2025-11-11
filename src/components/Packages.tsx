import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, Star } from "lucide-react";

interface PackageFeature {
  text: string;
  included: boolean;
  highlight?: boolean;
}

interface Package {
  name: string;
  price: string;
  duration: string;
  stars: number;
  badge?: string;
  features: PackageFeature[];
  cta: string;
  recommended?: boolean;
}

const packages: Package[] = [
  {
    name: "ЕКОНОМ",
    price: "8 000",
    duration: "5-7 робочих днів",
    stars: 1,
    features: [
      { text: "Офіційний Висновок для ліцензування", included: true },
      { text: "На основі наданих даних та фото", included: true },
      { text: "Констатація факту невідповідності ДБН", included: true },
      { text: "План усунення порушень", included: false },
      { text: "Консультація по ДБН", included: false },
      { text: "Супровід при ліцензуванні", included: false },
    ],
    cta: "Обрати ЕКОНОМ",
  },
  {
    name: "ПРІОРИТЕТ",
    price: "9 000",
    duration: "2-3 робочих дні",
    stars: 2,
    badge: "Найкраще співвідношення",
    recommended: true,
    features: [
      { text: "Офіційний Висновок для ліцензування", included: true },
      { text: "На основі наданих даних та фото", included: true },
      { text: "Детальний План Усунення порушень", included: true, highlight: true },
      { text: "Креслення та рекомендації", included: true, highlight: true },
      { text: "БЕЗКОШТОВНА консультація по ДБН В.2.2-40:2018", included: true, highlight: true },
      { text: "Підтримка при ліцензуванні (email/телефон)", included: true, highlight: true },
    ],
    cta: "Обрати ПРІОРИТЕТ",
  },
  {
    name: "МАКСИМУМ",
    price: "12 000",
    duration: "1-2 робочих дні",
    stars: 3,
    badge: "Терміново!",
    features: [
      { text: "Офіційний Висновок для ліцензування", included: true },
      { text: "Детальний План Усунення порушень", included: true },
      { text: "Креслення та рекомендації", included: true },
      { text: "Розширена консультація по ДБН", included: true, highlight: true },
      { text: "Персональний менеджер", included: true, highlight: true },
      { text: "Повний супровід до прийняття документа", included: true, highlight: true },
      { text: "100% повернення коштів при нашій помилці", included: true, highlight: true },
    ],
    cta: "Обрати МАКСИМУМ",
  },
];

export const Packages = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="packages" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Оберіть свій пакет
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Всі пакети включають офіційний Висновок про Доступність.<br />
            Оплата після готовності документа!
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`relative flex flex-col ${
                pkg.recommended
                  ? "border-2 border-primary shadow-xl scale-105"
                  : "border-border"
              }`}
            >
              {pkg.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-secondary text-secondary-foreground px-4 py-1">
                    {pkg.badge}
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <div className="flex justify-center gap-1 mb-2">
                  {Array.from({ length: pkg.stars }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                  <span className="text-muted-foreground"> грн</span>
                </div>
                <CardDescription className="text-base">{pkg.duration}</CardDescription>
              </CardHeader>

              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      {feature.included ? (
                        <Check className={`h-5 w-5 mt-0.5 flex-shrink-0 ${feature.highlight ? 'text-primary' : 'text-trust'}`} />
                      ) : (
                        <X className="h-5 w-5 mt-0.5 flex-shrink-0 text-muted-foreground" />
                      )}
                      <span className={`text-sm ${feature.included ? (feature.highlight ? 'font-semibold text-foreground' : 'text-foreground') : 'text-muted-foreground line-through'}`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-6">
                <Button
                  className="w-full"
                  variant={pkg.recommended ? "default" : "outline"}
                  size="lg"
                  onClick={scrollToContact}
                >
                  {pkg.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">Різниця лише 1000 грн</span> між ЕКОНОМ та ПРІОРИТЕТ,<br />
            але ви виграєте 3-5 днів та отримаєте безкоштовну консультацію!
          </p>
        </div>
      </div>
    </section>
  );
};
