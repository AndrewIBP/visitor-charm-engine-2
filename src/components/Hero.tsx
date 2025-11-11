import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Shield } from "lucide-react";

export const Hero = () => {
  const scrollToPackages = () => {
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-accent pt-20 pb-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-semibold">
            🇺🇦 Професійні послуги МГН
          </Badge>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Висновок про Доступність<br />
            <span className="text-secondary">Онлайн: Від 24 годин</span>
          </h1>
          
          <p className="mb-8 max-w-3xl text-xl text-primary-foreground/90 md:text-2xl">
            Без виїзду. Оплата лише по факту готовності документа!
          </p>

          <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3 rounded-lg bg-white/10 p-4 backdrop-blur-sm">
              <Clock className="h-8 w-8 text-secondary" />
              <div className="text-left">
                <p className="font-semibold text-primary-foreground">Швидко</p>
                <p className="text-sm text-primary-foreground/80">Від 1 дня</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 rounded-lg bg-white/10 p-4 backdrop-blur-sm">
              <Shield className="h-8 w-8 text-secondary" />
              <div className="text-left">
                <p className="font-semibold text-primary-foreground">Надійно</p>
                <p className="text-sm text-primary-foreground/80">Без передоплати</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 rounded-lg bg-white/10 p-4 backdrop-blur-sm">
              <CheckCircle2 className="h-8 w-8 text-secondary" />
              <div className="text-left">
                <p className="font-semibold text-primary-foreground">Гарантія</p>
                <p className="text-sm text-primary-foreground/80">100% результат</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              onClick={scrollToPackages}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
            >
              Обрати пакет
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToContact}
              className="border-2 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6"
            >
              Консультація
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
