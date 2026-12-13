// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "news-koap-is-accpted-to-icra-2025",
          title: 'KOAP is accpted to ICRA 2025!',
          description: "",
          section: "News",},{id: "news-vla-touch-is-accepted-to-ra-l",
          title: 'VLA-Touch is accepted to RA-L!',
          description: "",
          section: "News",},{id: "news-htt-receives-the-best-paper-runner-up-award-at-the-rss-2026-workshop-on-tactile-for-fm",
          title: 'HTT receives the Best Paper Runner-Up Award at the RSS 2026 Workshop on...',
          description: "",
          section: "News",},{id: "news-htt-is-accepted-to-corl-2026",
          title: 'HTT is accepted to CoRL 2026!',
          description: "",
          section: "News",},{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Jsi9B8wAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jxbi1010", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/bijianxin", "_blank");
        },
      },{
        id: 'social-xiaohongshu_url',
        title: 'Xiaohongshu_url',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%78%62%69%31%30%31%30@%67%6D%61%69%6C.%63%6F%6D", "_blank");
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
