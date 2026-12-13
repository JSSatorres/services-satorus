import { Resend } from "resend";
import { contactRecipients } from "@/lib/email-recipients";
import { jsonResponse, readJsonRequest } from "@/lib/api-request";
import { enviarAlPanel } from "@/lib/panel";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown;
  page?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanLine(value: unknown, maxLength: number) {
  return clean(value, maxLength).replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
}

export async function POST(request: Request) {
  const parsed = await readJsonRequest<ContactPayload>(request);
  if (!parsed.ok) return parsed.response;
  const payload = parsed.value;

  const name = cleanLine(payload.name, 80);
  const company = cleanLine(payload.company, 120);
  const email = cleanLine(payload.email, 160).toLowerCase();
  const message = clean(payload.message, 2000);
  const website = clean(payload.website, 200);
  const consent = payload.consent === true;

  // Los bots suelen completar este campo oculto. Respondemos sin enviar nada.
  if (website) {
    return jsonResponse({
      message:
        "Hemos recibido tu consulta. Te contactaremos en el correo que nos has indicado.",
    });
  }

  if (name.length < 2) {
    return jsonResponse(
      { message: "Escribe un nombre de al menos dos caracteres." },
      400,
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse(
      { message: "Escribe un correo válido para que podamos responderte." },
      400,
    );
  }

  if (message.length < 20) {
    return jsonResponse(
      { message: "Cuéntanos un poco más: el mensaje debe tener al menos 20 caracteres." },
      400,
    );
  }

  if (!consent) {
    return jsonResponse(
      { message: "Necesitamos que aceptes la política de privacidad para responderte." },
      400,
    );
  }

  const page = cleanLine(payload.page, 300);
  const correoEnviado = await sendEmail({ name, company, email, message });
  // También se guarda en el panel (satorus.es/admin, pestaña «Mensajes»): si el correo falla, no se pierde.
  const guardado = await enviarAlPanel("/web/mensaje", {
    canal: "formulario",
    nombre: name,
    empresa: company,
    email,
    texto: message,
    pagina: page,
    correoEnviado,
  });

  if (correoEnviado || guardado) {
    return jsonResponse({
      message:
        "Hemos recibido tu consulta. Te contactaremos en el correo que nos has indicado.",
    });
  }

  return jsonResponse(
    {
      message:
        "El mensaje no ha salido. Escríbenos directamente a info@satorus.es.",
    },
    502,
  );
}

/** Aviso por correo a info@satorus.es. Devuelve si salió. */
async function sendEmail({ name, company, email, message }: { name: string; company: string; email: string; message: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return false;

  const resend = new Resend(apiKey);
  const subjectCompany = company ? ` — ${company}` : "";
  const text = [
    `Nombre: ${name}`,
    `Empresa: ${company || "No indicada"}`,
    `Correo: ${email}`,
    "",
    "Mensaje:",
    message,
  ].join("\n");

  try {
    const { error } = await resend.emails.send({
      from,
      to: contactRecipients(),
      replyTo: email,
      subject: `Nueva consulta desde satorus.es${subjectCompany}`,
      text,
    });
    if (!error) return true;
    console.error("No se ha podido enviar el formulario de contacto", error.name, error.message);
  } catch (error) {
    console.error(
      "No se ha podido conectar con el servicio de correo",
      error instanceof Error ? error.name : "UnknownError",
      error instanceof Error ? error.message : "",
    );
  }
  return false;
}
