import type { Metadata } from "next"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { ContactForm } from "@/components/contact-form"
import { contact } from "@/lib/contact"
import { QuoteCtaButton } from "@/components/quote-cta-button"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met Sonilux voor de verhuur van LED- en eventmaterialen in Limburg. Bel, mail of stuur een bericht via het contactformulier.",
}

const details = [
  { icon: Phone, label: "Telefoon", value: contact.phone, href: contact.phoneHref },
  {
    icon: MessageCircle,
    label: "WhatsApp (digitale assistent, 24/7)",
    value: contact.whatsapp,
    href: contact.whatsappHref,
  },
  { icon: Mail, label: "E-mail", value: contact.email, href: contact.emailHref },
  { icon: MapPin, label: "Adres", value: `${contact.street}, ${contact.city}` },
  { icon: MapPin, label: "Regio", value: "Actief in heel Limburg" },
]

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-12 max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">
          Contact
        </p>
        <h1 className="mt-2 text-balance font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Neem contact op
        </h1>
        <p className="mt-4 text-pretty text-muted-foreground sm:text-lg">
          Vragen over onze materialen of direct een offerte nodig? We helpen je
          graag persoonlijk verder.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card>
            <CardContent className="flex flex-col gap-5 pt-6">
              {details.map((d) => (
                <div key={d.label} className="flex items-center gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <d.icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{d.label}</p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="font-medium text-foreground transition-colors hover:text-accent"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="font-medium text-foreground">{d.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-radial-glow">
            <CardContent className="flex flex-col gap-3 pt-6">
              <h2 className="font-heading text-base font-semibold text-foreground">
                Liever direct een offerte?
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Stel je materialen samen en ontvang vrijblijvend een voorstel.
              </p>
              <QuoteCtaButton size="lg" className="w-full" />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card>
            <CardContent className="pt-6">
              <h2 className="mb-6 font-heading text-xl font-semibold text-foreground">
                Stuur ons een bericht
              </h2>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
