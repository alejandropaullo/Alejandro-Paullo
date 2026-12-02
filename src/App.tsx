import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ResourcesSection } from './components/ResourcesSection';
import { VirtualClassroomSection } from './components/VirtualClassroomSection';
import { CommunicationSection } from './components/CommunicationSection';
import { ToolsSection } from './components/ToolsSection';
import { QuizSection } from './components/QuizSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FBFF] text-[#0F172A]">
      <Navbar />

      <main>
        <HeroSection />
        <ResourcesSection />
        <VirtualClassroomSection />
        <CommunicationSection />
        <ToolsSection />
        <QuizSection />
        <ContactSection />
      </main>

      <footer className="border-t border-sky-100 bg-[#0F172A] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-lg font-bold tracking-tight text-white">EducaTIC</p>
            <p className="mt-1 text-sm text-sky-200">
              Aprende, Conecta e Innova mediante el uso educativo de las TIC.
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-sky-100">
            <a href="#inicio" className="hover:text-white hover:underline">
              Inicio
            </a>
            <a href="#recursos" className="hover:text-white hover:underline">
              Recursos
            </a>
            <a href="#aula-virtual" className="hover:text-white hover:underline">
              Aula Virtual
            </a>
            <a href="#comunicacion" className="hover:text-white hover:underline">
              Comunicación
            </a>
            <a href="#herramientas" className="hover:text-white hover:underline">
              Herramientas TIC
            </a>
            <a href="#evaluaciones" className="hover:text-white hover:underline">
              Evaluaciones
            </a>
            <a href="#contacto" className="hover:text-white hover:underline">
              Contacto
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
