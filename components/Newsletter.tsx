'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Merci ! Vous êtes maintenant abonné à notre newsletter.');
      setEmail('');
    }
  };

  return (
    <section className="py-16 hero-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Restez informé de nos nouveautés
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Inscrivez-vous à notre newsletter et recevez en exclusivité nos offres spéciales et nouveaux produits
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-4">
          <Input
            type="email"
            placeholder="Votre adresse email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-white"
          />
          <Button type="submit" variant="secondary">
            S'abonner
          </Button>
        </form>
      </div>
    </section>
  );
}