import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/lib/site";

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_TELEFONE = /^[\d\s()+.-]+$/;

type Contato =
  | { tipo: "email"; valor: string }
  | { tipo: "whatsapp"; valor: string; link: string };

// Aceita e-mail ou telefone com DDD (10 a 13 dígitos, com ou sem +55).
function identificarContato(contato: string): Contato | null {
  if (REGEX_EMAIL.test(contato)) {
    return { tipo: "email", valor: contato };
  }

  const digitos = contato.replace(/\D/g, "");
  if (REGEX_TELEFONE.test(contato) && digitos.length >= 10 && digitos.length <= 13) {
    const comDdi = digitos.startsWith("55") && digitos.length >= 12 ? digitos : `55${digitos}`;
    return { tipo: "whatsapp", valor: contato, link: `https://wa.me/${comDdi}` };
  }

  return null;
}

export async function POST(request: Request) {
  const corpo = await request.json().catch(() => null);
  const { nome, contato, mensagem } = corpo ?? {};

  if (
    typeof nome !== "string" ||
    typeof contato !== "string" ||
    typeof mensagem !== "string" ||
    !nome.trim() ||
    !contato.trim() ||
    !mensagem.trim()
  ) {
    return NextResponse.json(
      { error: "Preencha todos os campos." },
      { status: 400 },
    );
  }

  const dadosContato = identificarContato(contato.trim());
  if (!dadosContato) {
    return NextResponse.json(
      { error: "Informe um e-mail ou WhatsApp com DDD válido para podermos responder." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY não configurada");
    return NextResponse.json(
      { error: "Envio indisponível no momento." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);

  const linhaContato =
    dadosContato.tipo === "email"
      ? `E-mail: ${dadosContato.valor}`
      : `WhatsApp: ${dadosContato.valor} (${dadosContato.link})`;

  // Sandbox do Resend só entrega para o e-mail dono da conta.
  // TODO: trocar por um domínio verificado assim que houver um.
  const { error } = await resend.emails.send({
    from: "Azuos Dev <onboarding@resend.dev>",
    to: CONTACT_EMAIL,
    // Só define o "responder para" quando o visitante deixou um e-mail;
    // o Resend recusa o envio se o replyTo não for um e-mail válido.
    ...(dadosContato.tipo === "email" && { replyTo: dadosContato.valor }),
    subject: `Novo contato pelo site — ${nome.trim()}`,
    text: `Nome: ${nome.trim()}\n${linhaContato}\n\nMensagem:\n${mensagem.trim()}`,
  });

  if (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Não foi possível enviar sua mensagem." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
