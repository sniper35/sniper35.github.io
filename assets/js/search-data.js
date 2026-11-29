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
        },{id: "nav-repositories",
          title: "repositories",
          description: "Open-source AI infrastructure projects and upstream contributions.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-frontier-graph",
          title: "frontier graph",
          description: "One point per researcher at OpenAI, Anthropic and Meta Superintelligence Labs, connected by co-authored work. Click a person to see their collaborators and the shared papers; click a lab to highlight it.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/frontier-graph/";
          },
        },{id: "post-when-the-grader-shares-the-container",
        
          title: "When the Grader Shares the Container",
        
        description: "Five ways untrusted patches compromise in-process pytest sandboxes (0/5 vs. 5/5 blocked under namespace and UID isolation), and why 12/12 historical GitHub PRs failed the read-only benchmark gate.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/when-the-grader-shares-the-container/";
          
        },
      },{id: "post-the-harness-cliff",
        
          title: "The Harness Cliff",
        
        description: "Why an external geometry oracle took an engineering agent from 0% to 93%, while critics, self-tests, blind recomputation, and seven other harness tricks moved a 29-task benchmark by 0.00.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/the-harness-cliff/";
          
        },
      },{id: "post-my-quot-sciatica-quot-was-a-tumor-the-whole-time",
        
          title: "My &quot;sciatica&quot; was a tumor the whole time",
        
        description: "3 years of leg pain, an epidural shot on the calendar, and how dumping my records into Claude got me the 3T MRI that found a tumor.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/3t-mri-found-my-spinal-tumor/";
          
        },
      },{id: "post-create-fs-for-a-new-region-in-lambda-cloud",
        
          title: "Create FS for a new region in Lambda Cloud",
        
        description: "create FS for a new lambda region",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/create-new-lambda-FS/";
          
        },
      },{id: "post-common-linux-commands-when-doing-oss-development",
        
          title: "Common linux commands when doing oss development",
        
        description: "common linux commands when doing oss development",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/common-linux-commands-for-oss/";
          
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/sniper35", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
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
