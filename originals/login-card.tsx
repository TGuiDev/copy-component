"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginCard() {
  const [visible, setVisible] = useState(false);

  return (
    <section className="flex min-h-[640px] items-center justify-center bg-muted p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl">Entrar</CardTitle>
          <CardDescription>Use o e-mail cadastrado pela sua empresa.</CardDescription>
        </CardHeader>
        <CardContent>
          <form id="login" className="grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" autoComplete="email" required />
            </div>
            <div className="grid gap-2">
              <div className="flex justify-between">
                <Label htmlFor="password">Senha</Label>
                <button type="button" className="text-sm text-muted-foreground underline" onClick={() => setVisible(!visible)}>
                  {visible ? "Ocultar" : "Mostrar"}
                </button>
              </div>
              <Input id="password" type={visible ? "text" : "password"} autoComplete="current-password" required />
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button type="submit" form="login" className="w-full">Entrar</Button>
          <a href="#" className="text-sm underline underline-offset-4">Esqueci minha senha</a>
        </CardFooter>
      </Card>
    </section>
  );
}
