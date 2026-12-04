// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Journal articles, book chapters, conference papers and abstracts, newest first in each group.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects I have worked on.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-software",
          title: "software",
          description: "Web apps and tools from my research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/software/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "projects-remote-operations-for-automated-mobility",
          title: 'Remote operations for automated mobility',
          description: "AcceptRemote, 2026-2029",
          section: "Projects",handler: () => {
              window.location.href = "/projects/acceptremote/";
            },},{id: "projects-optimization-of-stone-quarrying",
          title: 'Optimization of stone quarrying',
          description: "AI-COSTSQO, 2022-2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/aicostsqo/";
            },},{id: "projects-ai-for-reliability",
          title: 'AI for reliability',
          description: "iRel40, 2020-2023",
          section: "Projects",handler: () => {
              window.location.href = "/projects/irel40/";
            },},{id: "projects-urban-mobility-optimization-in-kranj",
          title: 'Urban mobility optimization in Kranj',
          description: "KReATIVE, 2025-2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/kreative/";
            },},{id: "projects-public-bus-network-optimization",
          title: 'Public bus network optimization',
          description: "UPSCALE, 2023-2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/upscale/";
            },},{id: "projects-optimization-under-uncertainty-in-aerospace",
          title: 'Optimization under uncertainty in aerospace',
          description: "UTOPIAE, 2017-2020",
          section: "Projects",handler: () => {
              window.location.href = "/projects/utopiae/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%61%72%67%61%72%69%74%61.%61%6E%74%6F%6E%69%6F%75@%69%6A%73.%73%69", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/MargAnt0", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=9WnGAoYAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-0239-5857", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/margarita-antoniou-phd-1a80b362", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
