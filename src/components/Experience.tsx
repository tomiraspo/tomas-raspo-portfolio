import { useTranslation } from "react-i18next";
import { Building2, ExternalLink, FileText } from "lucide-react";
import { Card } from "./ui/card";

type LocalizedText = { es: string; en: string };

interface ExperienceItem {
  titleKey: string;
  company: LocalizedText | string;
  period: LocalizedText;
  location: LocalizedText;
  descriptionKey: string;
  logo?: string;
  website?: string;
  referenceDoc?: string;
}

const Experience = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.slice(0, 2) === "es" ? "es" : "en";

  const resolveText = (value: LocalizedText | string) =>
    typeof value === "string" ? value : value[lang];

  const experiences: ExperienceItem[] = [
    {
      titleKey: "experience.items.freelance.title",
      company: {
        es: "Independiente (Freelance)",
        en: "Self-employed (Freelance)",
      },
      period: {
        es: "may. 2026 - actualidad",
        en: "May 2026 - Present",
      },
      location: {
        es: "Remoto · Global",
        en: "Remote · Global",
      },
      descriptionKey: "experience.items.freelance.description",
      website: "https://tr-digital-studio.vercel.app/",
      logo: "/Gemini_Generated_Image_f57de07fe53f67a1.jpeg",
    },
    {
      titleKey: "experience.items.wildsmile.title",
      company: "Wildsmile",
      period: { es: "2023 - 2025", en: "2023 - 2025" },
      location: { es: "Portugal / Portalegre", en: "Portalegre, Portugal" },
      descriptionKey: "experience.items.wildsmile.description",
      website:
        "https://wildsmile.com/pt/pt-PT?_gl=1*1shswgx*_up*MQ..*_ga*NjU3NjEzOTk1LjE3NjIxMzAyNDc.*_ga_FZVN1D8Y4J*czE3NjIxMzAyNDYkbzEkZzEkdDE3NjIxMzAyNjEkajQ1JGwwJGgw",
      logo: "/Empresa.png",
    },
    {
      titleKey: "experience.items.ioba.title",
      company: "IOBA",
      period: { es: "2021 - 2023", en: "2021 - 2023" },
      location: { es: "Banfield, Argentina", en: "Banfield, Argentina" },
      descriptionKey: "experience.items.ioba.description",
      website: "https://www.institutoioba.com/",
      logo: "/IOBAfoto.png",
    },
    {
      titleKey: "experience.items.esba.title",
      company: "ESBA",
      period: { es: "2021 - 2023", en: "2021 - 2023" },
      location: { es: "Buenos Aires, Argentina", en: "Buenos Aires, Argentina" },
      descriptionKey: "experience.items.esba.description",
      website: "https://esba.edu.ar/tecnicaturas/analisis-de-sistemas-a-distancia/",
      logo: "/Esbafoto.png",
    },
  ];

  const volunteerExperiences: ExperienceItem[] = [
    {
      titleKey: "experience.items.odesur.title",
      company: "Organización Deportiva Suramericana (ODESUR)",
      period: {
        es: "sep. 2026",
        en: "Sep 2026",
      },
      location: {
        es: "Rafaela, Santa Fe, Argentina",
        en: "Rafaela, Santa Fe, Argentina",
      },
      descriptionKey: "experience.items.odesur.description",
      website: "https://odesur.org/",
      logo: "/odesur.png",
      referenceDoc: "/_TOMÁS_RASPO_ODESUR.pdf",
    },
    {
      titleKey: "experience.items.pitentino.title",
      company: "ITES Alberto Pitentino",
      period: { es: "abr. - jun. 2025", en: "Apr - Jun 2025" },
      location: { es: "Mantova, Italia", en: "Mantua, Italy" },
      descriptionKey: "experience.items.pitentino.description",
      website: "https://www.pitentino.edu.it/",
      logo: "/EscuelaItalia.jpg",
      referenceDoc: "/annotazione_AIESEC_2BTomas_2BRaspo_ITA.pdf",
    },
  ];

  const renderCard = (exp: ExperienceItem, index: number) => {
    const companyLabel = resolveText(exp.company);

    return (
      <Card
        key={`${exp.titleKey}-${index}`}
        className="p-6 hover:shadow-lg transition-all duration-300 group animate-fade-in"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="flex flex-col md:flex-row md:items-start gap-4">
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {t(exp.titleKey)}
                </h3>
                <p className="text-lg text-primary font-semibold">
                  {companyLabel}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <Building2 size={16} />
                {resolveText(exp.location)}
              </span>
              <span>•</span>
              <span>{resolveText(exp.period)}</span>
            </div>

            <p className="text-foreground mb-4">{t(exp.descriptionKey)}</p>

            <div className="flex flex-wrap gap-3">
              {exp.website && (
                <a
                  href={exp.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 group-hover:gap-3"
                >
                  <span>{t("experience.visitWebsite")}</span>
                  <ExternalLink size={16} />
                </a>
              )}

              {exp.referenceDoc && (
                <a
                  href={exp.referenceDoc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-all duration-300"
                >
                  <span>{t("experience.viewReference")}</span>
                  <FileText size={16} />
                </a>
              )}
            </div>
          </div>

          <div className="md:w-24 md:h-24 w-full h-20 flex items-center justify-center bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
            {exp.logo ? (
              <img
                src={exp.logo}
                alt={`${companyLabel} Logo`}
                className="h-full w-full object-contain p-2"
              />
            ) : (
              <Building2
                size={32}
                className="text-muted-foreground group-hover:text-primary transition-colors"
              />
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <section id="experiencia" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {t("experience.title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("experience.subtitle")}
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => renderCard(exp, index))}
        </div>

        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {lang === "es" ? "Experiencia voluntaria" : "Volunteer Experience"}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {lang === "es"
                ? "Experiencias de colaboración, impacto social y soporte técnico en entornos internacionales y deportivos"
                : "Collaboration, social impact, and technical support roles in international and sports environments"}
            </p>
          </div>

          <div className="space-y-6">
            {volunteerExperiences.map((exp, index) => renderCard(exp, index))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
