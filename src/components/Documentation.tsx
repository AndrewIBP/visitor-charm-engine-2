import { FileText, ExternalLink, Scale, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";

export const Documentation = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Про Висновок про доступність
            </h2>
            <p className="text-xl text-muted-foreground">
              Офіційна інформація та нормативна база
            </p>
          </div>

          <Card className="p-8 mb-8 bg-card">
            <div className="flex items-start gap-4 mb-6">
              <div className="rounded-full bg-primary/10 p-3">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                  Що це за документ?
                </h3>
                <p className="text-muted-foreground">
                  Висновок про доступність маломобільних груп населення до приміщення є <strong>обов'язковим документом</strong> для ведення медичної практики в Україні. Документ підтверджує вільний доступ до будівель та приміщень медичного закладу маломобільних груп населення.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6">
              <div className="rounded-full bg-primary/10 p-3">
                <Scale className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                  Законодавча база
                </h3>
                <p className="text-muted-foreground mb-3">
                  Такі зміни відбулися в результаті набрання чинності змін до Постанови кабінету міністрів України. Суб'єкти господарювання, які отримали ліцензію на медичну практику раніше, зобов'язані подати такий документ до органу ліцензування.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="rounded-full bg-primary/10 p-3">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                  Вимоги до доступності
                </h3>
                <p className="text-muted-foreground mb-3">
                  Будівлі повинні бути обладнаними спеціальними елементами згідно з ДБН В.2.2-40:2018:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Пандуси, спеціальні підйомники для людей з порушеннями опорно-рухового апарату</li>
                  <li>Тактильна підлогова плитка, таблиці шрифтом Брайля для людей з порушеннями зору</li>
                  <li>Дублювання звукової інформації текстами для людей з порушеннями слуху</li>
                </ul>
              </div>
            </div>
          </Card>

          <div className="bg-muted rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-foreground">
              <ExternalLink className="h-5 w-5" />
              Офіційні документи та нормативи
            </h3>
            <div className="space-y-3">
              <a
                href="https://zakon.rada.gov.ua/laws/show/285-2016-%D0%BF#Text"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:underline group"
              >
                <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                <span>
                  Постанова КМУ № 285 від 2 березня 2016 р. «Про затвердження Ліцензійних умов провадження господарської діяльності з медичної практики»
                </span>
              </a>
              <a
                href="https://ips.ligazakon.net/document/view/DBN00053?an=9&ed=2018_11_30"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:underline group"
              >
                <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                <span>
                  Державні будівельні норми України В.2.2-40:2018 «Інклюзивність будівель і споруд»
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
