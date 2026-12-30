/* NINEWORKS: request only the story assets for the requested public case.
   Keep the original source files and generic fallback intact. */
(() => {
  'use strict';
  const cases = Object.freeze({
  "ouga-x-monggo": [["/assets/js/ouga-monggo-story.js?v=20261227.ougamonggo1","nwOugaMonggoCase"]],
  "myungwon-museum": [["/assets/js/ink-memories-story.js?v=20261227.ink1","nwInkMemoriesCase"]],
  "haveaseat": [["/assets/js/haveaseat-story.js","nwSeatCase"]],
  "alsole": [["/assets/js/alsole-story.js?v=20261227.alsole2","nwAlsoleCase"]],
  "viva": [["/assets/js/viva-story.js?v=20261227.vivamock1","nwVivaCase"]],
  "world-cross": [["/assets/js/world-cross-story.js?v=20261227.wc3","nwWorldCrossCase"]],
  "1616-brunch-coffee": [
    [
      "/assets/js/1616-story.js?v=20261223.1616v2",
      "nw1616Case"
    ]
  ],
  "1plan": [
    [
      "/assets/js/oneplan-story.js?v=20261221.1301",
      "nwOneplanContent"
    ]
  ],
  "acliv": [
    [
      "/assets/js/acliv-story.js?v=20261223.acliv2",
      "nwAclivCase"
    ]
  ],
  "aesost-branding": [
    [
      "/assets/js/aesost-story.js?v=20261221.1323",
      "nwAesostContent"
    ]
  ],
  "aromachemi": [
    [
      "/assets/js/brand-expanded-cases.js?v=20261223.terracle3",
      "nwBrandExpandedCase",
      "nwBrandExpandedGgm"
    ]
  ],
  "blackpool-fc": [
    [
      "/assets/js/blackpool-story.js?v=20261222.blackpool3",
      "nwBlackpoolCase"
    ]
  ],
  "blondy": [
    [
      "/assets/js/blondy-story.js?v=20261221.1237",
      "nwBlondyContent"
    ]
  ],
  "botanical": [
    [
      "/assets/js/botanical-story.js?v=20261221.1351",
      "nwBotanicalContent"
    ]
  ],
  "breeze-coffee": [
    [
      "/assets/js/breeze-story.js?v=20261221.1432",
      "nwBreeze"
    ]
  ],
  "cfinder": [
    [
      "/assets/js/cfinder-story.js?v=20261220.4",
      "nwCfinderCase"
    ]
  ],
  "chajang": [
    [
      "/assets/js/chajang-story.js?v=3",
      "nwChajang"
    ]
  ],
  "chapter": [
    [
      "/assets/js/chapter-story.js?v=20261221.1323",
      "nwChapterImages",
      "nwChapterContent"
    ]
  ],
  "coventry-city-fc": [
    [
      "/assets/js/coventry-story.js?v=20261221.concept3",
      "nwCoventryCase"
    ]
  ],
  "dev-coffee": [
    [
      "/assets/js/brand-expanded-cases.js?v=20261223.terracle3",
      "nwBrandExpandedCase",
      "nwBrandExpandedGgm"
    ]
  ],
  "dreamhanger": [
    [
      "/assets/js/dreamhanger-story.js?v=20261223.roastqa2",
      "nwDreamHangerCase"
    ]
  ],
  "eat": [
    [
      "/assets/js/eat-story.js?v=3",
      "nwEat"
    ]
  ],
  "fulim": [
    [
      "/assets/js/fulim-story.js?v=20261220.46",
      "nwFulimImages",
      "nwFulimContent"
    ]
  ],
  "geongangmi": [
    [
      "/assets/js/geongangmi-story.js?v=1",
      "nwGgm"
    ],
    [
      "/assets/js/brand-expanded-cases.js?v=20261223.terracle3",
      "nwBrandExpandedCase",
      "nwBrandExpandedGgm"
    ]
  ],
  "greedy-scent": [
    [
      "/assets/js/greedy-story.js?v=20261227.liveqa2",
      "nwGreedyContent"
    ]
  ],
  "hi-protein": [
    [
      "/assets/js/hi-protein-story.js?v=20261223.hiprotein4",
      "nwHiProteinCase"
    ]
  ],
  "hurbi": [
    [
      "/assets/js/hurbi-story.js?v=3",
      "nwHurbi"
    ]
  ],
  "jewood": [
    [
      "/assets/js/jewood-story.js?v=1",
      "nwJewood"
    ]
  ],
  "leanbody-lab": [
    [
      "/assets/js/leanbody-lab-story.js?v=20261223.lean1",
      "nwLeanbodyLabCase"
    ]
  ],
  "make-pasta": [
    [
      "/assets/js/make-pasta-story.js?v=20261223.pasta1",
      "nwMakePastaCase"
    ]
  ],
  "mayer": [
    [
      "/assets/js/mayer-story.js?v=20261221.1301",
      "nwMayerContent"
    ]
  ],
  "milk-please": [
    [
      "/assets/js/milk-please-story.js?v=20261223.milk1",
      "nwMilkPleaseCase"
    ]
  ],
  "mohb": [
    [
      "/assets/js/brand-expanded-cases.js?v=20261223.terracle3",
      "nwBrandExpandedCase",
      "nwBrandExpandedGgm"
    ]
  ],
  "muscovy-duvet": [
    [
      "/assets/js/muscovy-story.js?v=20261227.muscovy-mobile5",
      "nwMuscovyCase"
    ]
  ],
  "ouga": [
    [
      "/assets/js/ouga-story.js?v=20261221.1323",
      "nwOugaCase"
    ]
  ],
  "pajama-jam": [
    [
      "/assets/js/pajama-jam-story.js?v=20261220.19",
      "nwPajamaCase"
    ]
  ],
  "pausenality": [
    [
      "/assets/js/pausenality-story.js?v=20261223.pause3",
      "nwPausenalityCase"
    ]
  ],
  "pentagon": [
    [
      "/assets/js/pentagon-story.js?v=20261227.liveqa2",
      "nwPentagonCase"
    ]
  ],
  "pizza-mama": [
    [
      "/assets/js/pizza-mama-story.js?v=20261223.pasta1",
      "nwPizzaMamaCase"
    ]
  ],
  "privion": [
    [
      "/assets/js/privion-story.js?v=20261221.1237",
      "nwPrivionImages",
      "nwPrivionContent"
    ]
  ],
  "quest-school": [
    [
      "/assets/js/quest-story.js?v=20261221.1117",
      "nwQuestContent"
    ]
  ],
  "reading-fc": [
    [
      "/assets/js/reading-story.js?v=20261222.reading9",
      "nwReadingCase"
    ]
  ],
  "relim-branding": [
    [
      "/assets/js/relim-story.js?v=20261221.1323",
      "nwRelimContent"
    ]
  ],
  "roasting-visor": [
    [
      "/assets/js/roasting-visor-story.js?v=20261223.hiprotein1",
      "nwRoastingVisorCase"
    ]
  ],
  "selit": [
    [
      "/assets/js/selit-story.js?v=20261221.1301",
      "nwSelitImages",
      "nwSelitContent"
    ]
  ],
  "seolgadang": [
    [
      "/assets/js/seolgadang-story.js?v=20261221.1501",
      "nwSeol"
    ]
  ],
  "somsomlike": [
    [
      "/assets/js/somsomlike-story.js?v=20261221.18",
      "nwSomsomCase"
    ]
  ],
  "taepyung-branding": [
    [
      "/assets/js/paper-story.js?v=20261221.1237",
      "nwPaperImages",
      "nwPaperContent"
    ]
  ],
  "terracle": [
    [
      "/assets/js/brand-expanded-cases.js?v=20261223.terracle3",
      "nwBrandExpandedCase",
      "nwBrandExpandedGgm"
    ]
  ],
  "toylub": [
    [
      "/assets/js/toylub-story.js?v=2",
      "nwToylub"
    ]
  ],
  "tythonic-industries": [
    [
      "/assets/js/tythonic-story.js?v=20261221.concept3",
      "nwTythonicCase"
    ]
  ],
  "we-bring": [
    [
      "/assets/js/we-bring-story.js?v=5",
      "nwWeBring"
    ]
  ],
  "west-bromwich-albion": [
    [
      "/assets/js/wba-story.js?v=20261221.concept3",
      "nwWbaCase"
    ]
  ],
  "wooje-stay": [
    [
      "/assets/js/wooje-story.js?v=20261221.1323",
      "nwWoojeContent"
    ]
  ],
  "yoriko": [
    [
      "/assets/js/yoriko-story.js?v=20261223.yoriko3",
      "nwYorikoCase"
    ]
  ]
});
  const pending = new Map();
  function load([src, ...names]) {
    const ready = () => names.every(name => typeof window[name] !== 'undefined');
    if (ready()) return Promise.resolve(true);
    if (pending.has(src)) return pending.get(src);
    const task = new Promise(resolve => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      let done = false;
      const finish = ok => {
        if (done) return;
        done = true;
        clearTimeout(timeout);
        script.onload = script.onerror = null;
        if (!ok) script.remove();
        resolve(ok);
      };
      const timeout = setTimeout(() => finish(false), 12000);
      script.onload = () => finish(ready());
      script.onerror = () => finish(false);
      document.head.append(script);
    });
    pending.set(src, task);
    task.then(ok => { if (!ok && pending.get(src) === task) pending.delete(src); });
    return task;
  }
  window.nwLoadCaseResources = id => Object.prototype.hasOwnProperty.call(cases,id)
    ? Promise.all(cases[id].map(load)) : Promise.resolve([]);
  // Begin in parallel with the public catalog; the renderer checks visibility before use.
  const requested = (new URLSearchParams(location.search).get('work') || '').trim().toLowerCase();
  window.nwLoadCaseResources(requested);
})();
