import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginSplit() {
  return (
    <section className="grid min-h-[680px] lg:grid-cols-2">
      <div className="flex items-center justify-center p-6">
        <form className="grid w-full max-w-sm gap-5">
          <h1 className="text-3xl font-semibold tracking-tight">Bom te ver de novo</h1>
          <div className="grid gap-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" autoComplete="email" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Senha</Label>
            <Input id="password" type="password" autoComplete="current-password" required />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember">Continuar conectado</Label>
          </div>
          <Button type="submit">Entrar</Button>
          <p className="text-sm text-muted-foreground">
            Ainda não tem conta? <a href="#" className="text-foreground underline underline-offset-4">Criar conta</a>
          </p>
        </form>
      </div>
      <div className="hidden flex-col justify-between bg-primary p-12 text-primary-foreground lg:flex">
        <p className="text-lg font-semibold">Varanda</p>
        <p className="max-w-md text-4xl font-medium tracking-tight text-balance">
          As reservas de hoje já estão organizadas.
        </p>
      </div>
    </section>
  );
}
