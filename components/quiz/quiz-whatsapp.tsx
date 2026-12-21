'use client'

import { useState } from 'react'
import { MessageCircle, Gift, CheckCircle2 } from 'lucide-react'

type QuizWhatsappProps = {
  onContinue: () => void
}

export function QuizWhatsapp({ onContinue }: QuizWhatsappProps) {
  const [whatsappClicked, setWhatsappClicked] = useState(false)

  const whatsappUrl =
    'https://sndflw.com/i/iamx4hWReSor7Novz1Fb'

  const handleWhatsappClick = () => {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setWhatsappClicked(true)
  }

  return (
    <section className="flex flex-1 flex-col justify-center py-10 text-center">

      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
        <MessageCircle className="h-10 w-10 text-green-600" />
      </div>

      <h1 className="mb-4 text-3xl font-bold text-foreground">
        ¡Ya casi tienes tu KIT 365! 💗
      </h1>

      <p className="mb-6 text-base leading-relaxed text-muted-foreground">
        Antes de conseguir tu regalo, únete a nuestra
        comunidad gratuita de WhatsApp POMBALFIT.
      </p>

      <div className="mb-6 space-y-4 rounded-2xl bg-secondary p-5 text-left">

        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
          <span>
            Consejos de alimentación, entrenamiento y hábitos saludables.
          </span>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
          <span>
            Recetas, motivación y contenido para cuidarte a partir de los 40.
          </span>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
          <span>
            Una comunidad totalmente gratuita de mujeres como tú.
          </span>
        </div>

      </div>

      <button
        type="button"
        onClick={handleWhatsappClick}
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-green-600 px-5 py-4 font-bold text-white transition-all hover:bg-green-700 active:scale-[0.99]"
      >
        <MessageCircle className="h-6 w-6" />
        UNIRME A LA COMUNIDAD GRATIS
      </button>

      <p className="my-5 text-sm text-muted-foreground">
        Pulsa el botón, únete a nuestra comunidad de WhatsApp
        y vuelve a esta pantalla para conseguir tu regalo.
      </p>

      <button
        type="button"
        onClick={onContinue}
        disabled={!whatsappClicked}
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary px-5 py-4 font-bold text-primary-foreground transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Gift className="h-6 w-6" />
        CONSEGUIR MI KIT 365
      </button>

      <p className="mt-6 text-sm text-muted-foreground">
        ¡Estamos deseando acompañarte! 💗
        <br />
        Blanca y el equipo POMBALFIT
      </p>

    </section>
  )
}
