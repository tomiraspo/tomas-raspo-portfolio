import { useTranslation } from "react-i18next";
import { Mail, Linkedin, FileDown, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/foto.jpeg";

const CV_FILE_PATH = "/Tomas_Raspo_CV_Data_Business_Analyst_EN.pdf";
const CV_DOWNLOAD_NAME = "Tomas_Raspo_CV_Data_Business_Analyst_EN.pdf";
const EFSET_C1_URL = "https://cert.efset.org/RgAdkW";

const Hero = () => {
  const { t, i18n } = useTranslation();

  const lang = i18n.language?.slice(0, 2) === "es" ? "es" : "en";
  const valueProp = {
    es: "Conecto la operación con la tecnología: documento requisitos, organizo datos en dashboards y automatizo alertas.",
    en: "I connect operations with technology: I document requirements, organize data into dashboards and automate alerts.",
  }[lang];

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 text-center max-w-4xl animate-fade-in">
        {/* Profile Image */}
        <div className="mb-8 inline-block">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-xl opacity-50 animate-pulse-glow" />
            <img
              src={profileImage}
              alt="Tomas Raspo"
              className="relative w-40 h-40 rounded-full object-cover border-4 border-primary/50 shadow-2xl"
            />
            <a
              href={EFSET_C1_URL}
              target="_blank"
              rel="noopener noreferrer"
              title={
                lang === "es"
                  ? "Certificado oficial EF SET C1 (Inglés)"
                  : "Official EF SET C1 Certificate (English)"
              }
              aria-label={
                lang === "es"
                  ? "Certificado oficial EF SET C1 en inglés"
                  : "Official EF SET C1 English certificate"
              }
              className="absolute -top-1.5 -right-2 z-20 inline-flex items-center gap-1 rounded-full border border-pink-300/50 bg-pink-500/20 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-pink-100 shadow-[0_6px_20px_rgba(244,114,182,0.28)] backdrop-blur-md ring-2 ring-background/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-300/80 hover:bg-pink-500/35 hover:text-white"
            >
              <BadgeCheck className="h-3.5 w-3.5 text-pink-300" />
              <span>C1</span>
            </a>
          </div>
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Tomas Raspo
        </h1>

        {/* Title */}
        <p className="text-xl md:text-2xl text-foreground/90 font-semibold mb-3">
          {t("hero.role", "Data & Business Analyst")}
        </p>

        {/* Value proposition */}
        <p className="text-base md:text-lg text-foreground/80 max-w-2xl mx-auto mb-6 leading-relaxed">
          {valueProp}
        </p>

        {/* Skills Badges */}
        <div className="flex flex-wrap gap-2 justify-center mb-6 max-w-3xl mx-auto">
          {['Power BI', 'MySQL', 'n8n', 'Odoo', 'C# / .NET', 'Agile'].map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 text-sm font-medium bg-primary/10 text-primary border border-primary/20 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Subtitle / Location */}
        <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
          {t("hero.location", "Argentina")}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            variant="default"
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:shadow-[0_0_20px_hsl(180,80%,50%,0.5)]"
            asChild
          >
            <a href="mailto:tomiraspo@gmail.com">
              <Mail className="mr-2 h-5 w-5" />
              Email
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-primary/50 text-foreground hover:bg-primary/10 transition-all hover:border-primary"
            asChild
          >
            <a href="https://www.linkedin.com/in/tomas-raspo/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-primary/50 text-foreground hover:bg-primary/10 transition-all hover:border-primary"
            asChild
          >
            <a
              href={CV_FILE_PATH}
              download={CV_DOWNLOAD_NAME}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileDown className="mr-2 h-5 w-5" />
              {t("hero.downloadCv", "Download CV")}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
