"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto grid max-w-5xl gap-12 px-6 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Conte sobre o seu projeto</h2>
          <p className="mt-4 text-muted-foreground">Respondemos em até um dia útil, com um próximo passo claro.</p>
        </div>
        {sent ? (
          <div role="status" className="self-start rounded-xl border p-6">
            <p className="font-medium">Mensagem enviada</p>
            <p className="mt-1 text-muted-foreground">A resposta chega no e-mail que você informou.</p>
            <Button variant="outline" className="mt-4" onClick={() => setSent(false)}>Enviar outra</Button>
          </div>
        ) : (
          <form
            className="grid gap-5"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" autoComplete="name" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" autoComplete="email" required />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="subject">Assunto</Label>
              <Input id="subject" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Mensagem</Label>
              <Textarea id="message" rows={5} required />
            </div>
            <Button type="submit" className="justify-self-start">Enviar mensagem</Button>
          </form>
        )}
      </div>
    </section>
  );
}
