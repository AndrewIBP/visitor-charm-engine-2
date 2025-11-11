import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Phone, Mail, MapPin } from "lucide-react";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    package: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    
    toast.success("Дякуємо за звернення!", {
      description: "Ми зв'яжемося з вами найближчим часом.",
    });

    // Reset form
    setFormData({
      name: "",
      phone: "",
      email: "",
      package: "",
      message: "",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Замовити консультацію
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Заповніть форму, і наш менеджер зв'яжеться з вами протягом години
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Форма зворотного зв'язку</CardTitle>
              <CardDescription>
                Оберіть пакет та залиште свої контакти
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Ім'я *</Label>
                    <Input
                      id="name"
                      placeholder="Ваше ім'я"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Телефон *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+380 XX XXX XX XX"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="package">Оберіть пакет *</Label>
                  <Select value={formData.package} onValueChange={(value) => handleChange("package", value)} required>
                    <SelectTrigger id="package">
                      <SelectValue placeholder="Виберіть пакет послуг" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="economy">⭐ ЕКОНОМ - 8 000 грн</SelectItem>
                      <SelectItem value="priority">⭐⭐ ПРІОРИТЕТ - 9 000 грн</SelectItem>
                      <SelectItem value="maximum">⭐⭐⭐ МАКСИМУМ - 12 000 грн</SelectItem>
                      <SelectItem value="consultation">Консультація</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Повідомлення</Label>
                  <Textarea
                    id="message"
                    placeholder="Розкажіть про ваш об'єкт та побажання..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Надіслати заявку
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Натискаючи кнопку, ви погоджуєтесь з умовами обробки персональних даних
                </p>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Контакти</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Телефон</p>
                    <a href="tel:+380" className="text-sm text-muted-foreground hover:text-primary">
                      +380 XX XXX XX XX
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Email</p>
                    <a href="mailto:info@example.com" className="text-sm text-muted-foreground hover:text-primary">
                      info@mhn.ua
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Адреса</p>
                    <p className="text-sm text-muted-foreground">
                      Київ, Україна
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-6">
                <p className="font-semibold mb-2">Графік роботи</p>
                <p className="text-sm opacity-90">Пн-Пт: 9:00 - 18:00</p>
                <p className="text-sm opacity-90">Сб-Нд: Вихідний</p>
                <p className="text-xs mt-3 opacity-75">
                  Термінові заявки приймаються цілодобово
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
