import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(20),
  role: z.string().optional(),
  source: z.string().optional(),
  honeypot: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Honeypot anti-spam
    if (body.honeypot) {
      return NextResponse.json({ success: true });
    }

    const validated = contactSchema.parse(body);

    // Aqui você integraria com seu serviço de e-mail (Resend, Nodemailer, etc.)
    // Exemplo com Resend:
    /*
    import { Resend } from 'resend';
    const resend = new Resend(process.env.RESEND_API_KEY);
    
    await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: ['gabrieludb@hotmail.com'],
      subject: `[Portfolio] ${validated.subject}`,
      html: `
        <h2>Nova mensagem do portfólio</h2>
        <p><strong>Nome:</strong> ${validated.name}</p>
        <p><strong>E-mail:</strong> ${validated.email}</p>
        <p><strong>Assunto:</strong> ${validated.subject}</p>
        <p><strong>Fonte:</strong> ${validated.source || 'portfolio'}</p>
        <p><strong>Interesse:</strong> ${validated.role || 'Não especificado'}</p>
        <hr />
        <p>${validated.message.replace(/\n/g, '<br>')}</p>
      `,
      replyTo: validated.email,
    });
    */

    // Log para desenvolvimento
    console.log("Nova mensagem de contato:", {
      name: validated.name,
      email: validated.email,
      subject: validated.subject,
      source: validated.source,
      role: validated.role,
      timestamp: new Date().toISOString(),
    });

    // Simular envio bem-sucedido
    return NextResponse.json({ success: true, message: "Mensagem recebida" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Dados inválidos", details: error.flatten() },
        { status: 400 }
      );
    }

    console.error("Erro no contato:", error);
    return NextResponse.json(
      { success: false, error: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}