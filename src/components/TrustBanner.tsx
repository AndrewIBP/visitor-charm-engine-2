import { Shield, CheckCircle } from "lucide-react";

export const TrustBanner = () => {
  return (
    <section className="border-y border-border bg-muted py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-trust p-3">
              <Shield className="h-6 w-6 text-trust-foreground" />
            </div>
            <div>
              <p className="font-bold text-foreground">100% Довіра!</p>
              <p className="text-sm text-muted-foreground">Без передоплати</p>
            </div>
          </div>
          
          <div className="hidden h-12 w-px bg-border md:block"></div>
          
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary p-3">
              <CheckCircle className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-foreground">Оплата після готовності</p>
              <p className="text-sm text-muted-foreground">Ви платите лише за результат</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
