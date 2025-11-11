import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Phone } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Ім'я обов'язкове").max(100, "Ім'я не може перевищувати 100 символів"),
  phone: z.string().trim().min(1, "Телефон обов'язковий").max(20, "Телефон не може перевищувати 20 символів"),
});

export const ContactForm = () => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validated = contactSchema.parse(formData);
      setErrors({});
      
      toast.success("Дякуємо за звернення!", {
        description: "Ми зв'яжемося з вами найближчим часом.",
      });

      setFormData({ name: "", phone: "" });
      setOpen(false);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: { name?: string; phone?: string } = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof typeof fieldErrors] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
    }
  };

  const handleCall = () => {
    window.location.href = "tel:+380";
  };

  return (
    <section id="contact" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Замовити консультацію
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Зв'яжіться з нами зручним способом
          </p>
        </div>

        <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4 justify-center">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="text-lg px-8">
                Надіслати заявку
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Замовити консультацію</DialogTitle>
                <DialogDescription>
                  Заповніть форму, і наш менеджер зв'яжеться з вами протягом години
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Ім'я *</Label>
                  <Input
                    id="name"
                    placeholder="Ваше ім'я"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    className={errors.name ? "border-destructive" : ""}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Телефон *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+380 XX XXX XX XX"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    className={errors.phone ? "border-destructive" : ""}
                  />
                  {errors.phone && (
                    <p className="text-sm text-destructive">{errors.phone}</p>
                  )}
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Надіслати заявку
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Натискаючи кнопку, ви погоджуєтесь з умовами обробки персональних даних
                </p>
              </form>
            </DialogContent>
          </Dialog>

          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8"
            onClick={handleCall}
          >
            <Phone className="mr-2 h-5 w-5" />
            Подзвонити
          </Button>
        </div>
      </div>
    </section>
  );
};
