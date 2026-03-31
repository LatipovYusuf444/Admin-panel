import { LoginCard } from '../components/login/LoginCard'
import type { Language, TranslationSchema } from '../types'

type LoginPageProps = {
  language: Language
  onLanguageChange: (language: Language) => void
  onSubmit: (login: string, password: string, remember: boolean) => boolean
  translation: TranslationSchema
}

export function LoginPage({ language, onLanguageChange, onSubmit, translation }: LoginPageProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071116] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(27,196,224,0.12),transparent_24%),radial-gradient(circle_at_85%_18%,rgba(16,116,138,0.18),transparent_26%),linear-gradient(180deg,#081116_0%,#09151b_35%,#0a1b21_100%)]" />
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] [background-size:42px_42px]" />
      <div className="absolute inset-x-[-10%] top-[22%] h-[180px] rotate-[10deg] bg-[linear-gradient(90deg,transparent_0%,rgba(71,211,230,0.0)_15%,rgba(94,221,235,0.34)_48%,rgba(168,245,255,0.52)_54%,rgba(57,170,196,0.24)_62%,transparent_86%)] blur-[14px]" />
      <div className="absolute inset-x-[-8%] bottom-[18%] h-[160px] rotate-[-8deg] bg-[linear-gradient(90deg,transparent_0%,rgba(31,144,170,0.0)_15%,rgba(72,190,214,0.22)_46%,rgba(143,235,247,0.34)_54%,rgba(41,130,154,0.14)_66%,transparent_86%)] blur-[18px]" />

      <LoginCard
        language={language}
        onLanguageChange={onLanguageChange}
        onSubmit={onSubmit}
        translation={translation}
      />
    </div>
  )
}
