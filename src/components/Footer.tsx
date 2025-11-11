export const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-background">МГН</h3>
            <p className="text-sm text-background/80">
              Професійні послуги оформлення Висновку про Доступність для бізнесу. 
              Дистанційно, швидко, надійно.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-background">Послуги</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Висновок про Доступність</li>
              <li>Консультації по ДБН</li>
              <li>Супровід ліцензування</li>
              <li>План усунення порушень</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-background">Контакти</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Телефон: +380 XX XXX XX XX</li>
              <li>Email: info@mhn.ua</li>
              <li>Київ, Україна</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} МГН. Всі права захищено.
          </p>
        </div>
      </div>
    </footer>
  );
};
