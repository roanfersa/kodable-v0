import Link from "next/link"
import { ArrowRight, Code, Terminal, Braces } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#121212] text-slate-200">
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#121212]/95 backdrop-blur supports-[backdrop-filter]:bg-[#121212]/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-lg">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/cursos" className="text-sm font-medium transition-colors hover:text-[#4ade80]">
              Cursos
            </Link>
            <Link href="/sobre" className="text-sm font-medium transition-colors hover:text-[#4ade80]">
              Sobre
            </Link>
            <Link href="/blog" className="text-sm font-medium transition-colors hover:text-[#4ade80]">
              Blog
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium transition-colors hover:text-[#4ade80]">
              Login
            </Link>
            <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" asChild>
              <Link href="/registro">Registrar</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-3 py-1 text-sm font-medium text-[#4ade80]">
                    Aprenda programação na prática
                  </div>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    <span className="text-[#4ade80]">Kodable</span> <span className="text-slate-200">_</span>
                  </h1>
                  <p className="max-w-[600px] text-slate-400 md:text-xl">
                    Nossa missão é formar programadores preparados para o mundo real, ensinando por meio da prática, da
                    colaboração e do desafio constante.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" size="lg" asChild>
                    <Link href="/cursos">
                      Comece Agora <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="border-slate-700 text-slate-200 hover:bg-slate-800"
                    size="lg"
                    asChild
                  >
                    <Link href="/cursos">Explore os Cursos</Link>
                  </Button>
                </div>
              </div>
              <div className="relative rounded-lg border border-slate-800 bg-[#1a1a1a] p-2">
                <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-slate-400">index.html</span>
                  </div>
                </div>
                <pre className="overflow-x-auto p-4 text-sm">
                  <code className="language-html">
                    <span className="text-slate-500">{"// Aprenda a programar na prática"}</span>
                    {"\n"}
                    <span className="text-[#f97583]">{"const"}</span>
                    <span className="text-slate-200">{" kodable "}</span>
                    <span className="text-[#f97583]">{"="}</span>
                    <span className="text-slate-200">{" {"}</span>
                    {"\n  "}
                    <span className="text-[#b392f0]">{"missão"}</span>
                    <span className="text-slate-200">{": "}</span>
                    <span className="text-[#9ecbff]">{'"Formar programadores preparados para o mundo real"'}</span>
                    <span className="text-slate-200">{","}</span>
                    {"\n  "}
                    <span className="text-[#b392f0]">{"método"}</span>
                    <span className="text-slate-200">{": "}</span>
                    <span className="text-[#9ecbff]">{'"Prática, colaboração e desafio constante"'}</span>
                    <span className="text-slate-200">{","}</span>
                    {"\n  "}
                    <span className="text-[#b392f0]">{"iniciar"}</span>
                    <span className="text-slate-200">{": "}</span>
                    <span className="text-[#f97583]">{"function"}</span>
                    <span className="text-slate-200">{"() {"}</span>
                    {"\n    "}
                    <span className="text-[#f97583]">{"return"}</span>
                    <span className="text-slate-200"> </span>
                    <span className="text-[#9ecbff">{'"Comece sua jornada agora!"'}</span>
                    <span className="text-slate-200">{";\n  }"}</span>
                    {"\n"}
                    <span className="text-slate-200">{"};"}</span>
                    {"\n\n"}
                    <span className="text-[#f97583]">{"console"}</span>
                    <span className="text-slate-200">{".log(kodable."}</span>
                    <span className="text-[#b392f0]">{"iniciar"}</span>
                    <span className="text-slate-200">{"());"}</span>
                    {"\n"}
                    <span className="text-slate-500">{'// Output: "Comece sua jornada agora!"'}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 border-t border-slate-800">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-3 py-1 text-sm font-medium text-[#4ade80]">
                  Nossa Abordagem
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Por que escolher a Kodable?</h2>
                <p className="mx-auto max-w-[700px] text-slate-400 md:text-xl">
                  Acreditamos que se aprende programando — enfrentando problemas reais, em dupla com profissionais
                  experientes, e evoluindo por meio de desafios crescentes.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-3">
              <div className="flex flex-col items-center space-y-2 rounded-lg border border-slate-800 bg-[#1a1a1a] p-6">
                <div className="rounded-full bg-[#4ade80]/10 p-4">
                  <Code className="h-6 w-6 text-[#4ade80]" />
                </div>
                <h3 className="text-xl font-bold">Aprenda na Prática</h3>
                <p className="text-center text-slate-400">
                  Resolva problemas reais e aplique conhecimentos em projetos práticos desde o primeiro dia.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border border-slate-800 bg-[#1a1a1a] p-6">
                <div className="rounded-full bg-[#4ade80]/10 p-4">
                  <Terminal className="h-6 w-6 text-[#4ade80]" />
                </div>
                <h3 className="text-xl font-bold">Colaboração</h3>
                <p className="text-center text-slate-400">
                  Trabalhe em dupla com profissionais experientes e aprenda com quem já está no mercado.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2 rounded-lg border border-slate-800 bg-[#1a1a1a] p-6">
                <div className="rounded-full bg-[#4ade80]/10 p-4">
                  <Braces className="h-6 w-6 text-[#4ade80]" />
                </div>
                <h3 className="text-xl font-bold">Desafios Crescentes</h3>
                <p className="text-center text-slate-400">
                  Evolua constantemente com desafios que aumentam gradualmente em complexidade.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 border-t border-slate-800">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-3 py-1 text-sm font-medium text-[#4ade80]">
                  Trilhas de Aprendizado
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Cursos em Destaque</h2>
                <p className="mx-auto max-w-[700px] text-slate-400 md:text-xl">
                  Explore nossos cursos mais populares e comece sua jornada na programação.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-3">
              {[
                {
                  title: "Desenvolvimento Web Frontend",
                  description: "Aprenda HTML, CSS e JavaScript para criar interfaces modernas e responsivas.",
                  level: "Iniciante",
                  duration: "81.5 hrs",
                  progress: "77%",
                },
                {
                  title: "Backend com Node.js",
                  description: "Desenvolva APIs robustas e escaláveis utilizando Node.js e Express.",
                  level: "Intermediário",
                  duration: "75 hrs",
                  progress: "95%",
                },
                {
                  title: "React Avançado",
                  description: "Domine os conceitos avançados do React e crie aplicações complexas.",
                  level: "Avançado",
                  duration: "62 hrs",
                  progress: "100%",
                },
              ].map((course, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-lg border border-slate-800 bg-[#1a1a1a] transition-all hover:border-slate-700"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-2 py-1 text-xs font-medium text-[#4ade80]">
                        {course.level}
                      </div>
                      <div className="text-xs text-slate-400">{course.duration}</div>
                    </div>
                    <h3 className="mt-4 font-bold">{course.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-400">{course.description}</p>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Progresso</span>
                        <span className="text-[#4ade80]">{course.progress}</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full bg-[#4ade80]" style={{ width: course.progress }}></div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      className="mt-4 w-full justify-center border border-slate-800 text-[#4ade80] hover:bg-slate-800 hover:text-[#4ade80]"
                      asChild
                    >
                      <Link href={`/cursos/${index + 1}`}>
                        Ver Curso <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <Button
                variant="outline"
                className="border-slate-700 text-slate-200 hover:bg-slate-800"
                size="lg"
                asChild
              >
                <Link href="/cursos">Ver Todos os Cursos</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 border-t border-slate-800">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-3 py-1 text-sm font-medium text-[#4ade80]">
                  Depoimentos
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">O que nossos alunos dizem</h2>
                <p className="mx-auto max-w-[700px] text-slate-400 md:text-xl">
                  Veja os depoimentos de quem já transformou sua carreira com a Kodable.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-3">
              {[
                {
                  name: "Ana Silva",
                  role: "Desenvolvedora Frontend",
                  testimonial:
                    "A metodologia prática da Kodable me ajudou a conseguir meu primeiro emprego como desenvolvedora em apenas 6 meses.",
                },
                {
                  name: "Carlos Oliveira",
                  role: "Engenheiro de Software",
                  testimonial:
                    "Os desafios crescentes me prepararam para situações reais que enfrento diariamente no meu trabalho.",
                },
                {
                  name: "Juliana Santos",
                  role: "Desenvolvedora Full Stack",
                  testimonial:
                    "A colaboração com profissionais experientes acelerou meu aprendizado e me deu confiança para buscar projetos mais complexos.",
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="flex flex-col space-y-4 rounded-lg border border-slate-800 bg-[#1a1a1a] p-6"
                >
                  <div className="relative">
                    <div className="absolute -left-2 -top-2 text-4xl text-[#4ade80]">"</div>
                    <p className="pt-4 text-slate-400">{testimonial.testimonial}</p>
                  </div>
                  <div className="mt-auto">
                    <div className="font-bold">{testimonial.name}</div>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 border-t border-slate-800 bg-[#1a1a1a]">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-flex items-center rounded-md bg-[#4ade80]/10 px-3 py-1 text-sm font-medium text-[#4ade80]">
                  Comece Agora
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                  Pronto para começar sua jornada?
                </h2>
                <p className="mx-auto max-w-[700px] text-slate-400 md:text-xl">
                  Junte-se a milhares de alunos que estão transformando suas carreiras com a Kodable.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button className="bg-[#4ade80] text-black hover:bg-[#4ade80]/90" size="lg" asChild>
                  <Link href="/registro">
                    Comece Agora <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full border-t border-slate-800 py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <div className="flex items-center gap-2 font-mono">
            <Code className="h-5 w-5 text-[#4ade80]" />
            <span>kodable</span>
          </div>
          <p className="text-center text-sm leading-loose text-slate-400 md:text-left">
            © 2025 Kodable. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/termos" className="text-sm text-slate-400 underline underline-offset-4 hover:text-slate-300">
              Termos
            </Link>
            <Link
              href="/privacidade"
              className="text-sm text-slate-400 underline underline-offset-4 hover:text-slate-300"
            >
              Privacidade
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
