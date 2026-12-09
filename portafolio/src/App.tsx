import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useChangePalette } from "../store/useChangePalette";
import About from "./Components/About";
import Experience from "./Components/Experience";
import { hasVisibleExperiences } from "./Data/ExperienceData";
import Footer from "./Components/Footer";
import HeaderMenu from "./Components/Menu";
import Proyects from "./Components/Proyects";
import Services from "./Components/Services";
import Skills from "./Components/Skills";
import WhatsAppButton from "./Components/WhatsAppButton";
function App() {
  const nombrePaleta = useChangePalette((state) => state.nombre);
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const language = i18n.resolvedLanguage ?? i18n.language;
    const title = `${t("name")} | ${t("title")}`;
    const description = t("seo_description");
    const canonicalUrl = new URL(import.meta.env.BASE_URL, window.location.origin).href;
    const socialImage = new URL(`${import.meta.env.BASE_URL}MainPicture.png`, window.location.origin).href;

    document.documentElement.lang = language;
    document.title = title;
    document.querySelector('meta[name="keywords"]')?.setAttribute(
      "content",
      language.startsWith("en")
        ? "Eduardo Ferreras, full-stack developer, web developer, React, TypeScript, JavaScript, C#, .NET, ASP.NET Core, Node.js, SQL Server, PostgreSQL, Dominican Republic"
        : "Eduardo Ferreras, desarrollador full stack, desarrollador web, React, TypeScript, JavaScript, C#, .NET, ASP.NET Core, Node.js, SQL Server, PostgreSQL, República Dominicana",
    );
    document.querySelector('meta[property="og:locale"]')?.setAttribute(
      "content",
      language.startsWith("en") ? "en_US" : "es_DO",
    );
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl);
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", socialImage);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute("content", socialImage);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = canonicalUrl;

    let personSchema = document.querySelector<HTMLScriptElement>("#person-schema");
    if (!personSchema) {
      personSchema = document.createElement("script");
      personSchema.id = "person-schema";
      personSchema.type = "application/ld+json";
      document.head.append(personSchema);
    }
    personSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": `${canonicalUrl}#person`,
          name: t("name"),
          jobTitle: t("title"),
          description,
          url: canonicalUrl,
          image: socialImage,
          email: "mailto:eduao154@gmail.com",
          telephone: "+1-829-916-0676",
          homeLocation: {
            "@type": "Place",
            name: "Santiago de los Caballeros, Dominican Republic",
          },
          knowsAbout: ["React", "TypeScript", "JavaScript", "Node.js", "Express", "PostgreSQL", "SQL Server", "C#", ".NET", "ASP.NET Core", "Dapper", "Prisma", "REST APIs", "Clean Architecture"],
          sameAs: ["https://github.com/Eduard38655"],
        },
        {
          "@type": "WebSite",
          "@id": `${canonicalUrl}#website`,
          url: canonicalUrl,
          name: t("name"),
          description,
          inLanguage: language,
          author: { "@id": `${canonicalUrl}#person` },
        },
      ],
    });
  }, [i18n.language, i18n.resolvedLanguage, t]);

  return (
    <div
      data-theme={nombrePaleta}
      className="min-h-screen w-full bg-canvas text-content-primary bg-[radial-gradient(var(--pattern-dot)_1.5px,transparent_1.5px)] bg-size-[24px_24px]"
    >
      <HeaderMenu />
      <main>
        <About />
        <Skills />
        <Services />
        <Proyects />
        {hasVisibleExperiences && <Experience />}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
