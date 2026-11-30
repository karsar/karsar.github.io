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
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Publications by Karen Sargsyan (Institute of Chemistry, Academia Sinica) in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Open-source code and data by Karen Sargsyan on GitHub.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "news-a-two-decade-breakthrough-academia-sinica-team-and-ntu-hospital-unveil-panmetai-to-combat-the-king-of-cancers",
          title: 'A Two-Decade Breakthrough: Academia Sinica Team and NTU Hospital Unveil “PanMETAI” to Combat...',
          description: "",
          section: "News",},{id: "news-trophy-2026-future-tech-award-pioneering-solution-for-early-pancreatic-cancer-detection-panmetai-an-integrated-h-nmr-metabolomics-and-ai-diagnostic-platform",
          title: ':trophy: 2026 Future Tech Award: Pioneering Solution for Early Pancreatic Cancer Detection: PanMETAI...',
          description: "",
          section: "News",},{id: "news-trophy-23rd-national-innovation-award-academic-innovation-award-panmetai-結合1h-nmr-血清代謝體學與高效能表格基礎模型之胰臟癌精準診斷系統",
          title: ':trophy: 23rd National Innovation Award – Academic Innovation Award: PanMETAI: 結合1H NMR 血清代謝體學與高效能表格基礎模型之胰臟癌精準診斷系統...',
          description: "",
          section: "News",},{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=8CD9rAgAAAAJ", "_blank");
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
