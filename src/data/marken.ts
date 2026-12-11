// Markenseiten unter /marken/<slug>. Petit Bateau hat eine eigene Seite unter /petit-bateau.
// Fakten nur mit Quelle (sources). Was es gerade im Laden gibt, wechselt: deshalb immer "vorab fragen".

export type Marke = {
  slug: string;
  name: string;
  logo: string;
  tagline: string;
  seoTitle: string;
  description: string;
  kurz: string;
  facts: [string, string][];
  sections: { h: string; p: string[] }[];
  faq: { q: string; a: string }[];
  ratgeber: string[];
  sources: { label: string; url: string }[];
};

export const marken: Marke[] = [
  {
    slug: 'lille-toni',
    name: 'Lille Toni',
    logo: '/images/marken/lille-toni.svg',
    tagline: 'Merino zum Mitwachsen',
    seoTitle: 'Lille Toni in Regensburg: Merino-Babykleidung zum Mitwachsen',
    description: 'Lille Toni in Regensburg kaufen: Mitwachshosen, Strickjacken und Mützen aus Merinowolle für Babys und Kinder. Beratung bei Traumland in der Altstadt.',
    kurz: 'Lille Toni ist ein Label aus Düsseldorf für Baby- und Kinderkleidung aus mulesingfreier Merinowolle und Kaschmir. Bekannt ist es für Strickhosen und Jacken, die durch umschlagbare Bündchen mitwachsen. In Regensburg führt Traumland in der Altstadt Lille Toni, zum Beispiel die Merino-Mitwachshose für 0 bis 1 Jahr.',
    facts: [
      ['Herkunft', 'Düsseldorf, gegründet 2020'],
      ['Material', 'Merinowolle (mulesingfrei), Kaschmir'],
      ['Typisch', 'Mitwachshosen, Strickjacken, Mützen, Booties'],
      ['Bei uns', 'Babys und Kleinkinder, auch als Geschenk'],
    ],
    sections: [
      {
        h: 'Was ist Lille Toni?',
        p: [
          'Lille Toni wurde 2020 in Düsseldorf gegründet. Hinter dem Label steht Katharina, Strickdesignerin und Mutter von zwei Kindern. Die ganze Kollektion besteht aus mulesingfreier Merinowolle oder feinem Kaschmir.',
          'Die Farben sind ruhig und neutral. Das macht die Teile leicht kombinierbar und gut für Geschwisterkinder, egal ob Mädchen oder Junge.',
        ],
      },
      {
        h: 'Wie lange passen die Mitwachshosen?',
        p: [
          'Die Strickhosen haben lange Bündchen, die man am Anfang umschlägt und später herunterklappt. Laut Hersteller wächst ein Teil so bis zu ein Jahr mit. Die Größe 0 bis 1 Jahr begleitet ein Baby also durch das ganze erste Jahr.',
          'Im Laden empfehlen wir für den Start zwei oder drei Merino-Hosen in neutralen Farben. Das ist eine einmalige Anschaffung, von der Sie lange etwas haben.',
        ],
      },
      {
        h: 'Lille Toni in Regensburg',
        p: [
          'Bei Traumland in der Fröhliche-Türken-Straße finden Sie Lille Toni direkt im Laden. Gerade neu eingetroffen sind die Weihnachts-Outfits, darunter die Merino-Mitwachshose für 0 bis 1 Jahr, unter anderem in Moos und Burgund. Welche Farben und Größen da sind, sagen wir Ihnen gern vorab per Nachricht.',
        ],
      },
    ],
    faq: [
      { q: 'Wo kann ich Lille Toni in Regensburg kaufen?', a: 'Bei Traumland in der Regensburger Altstadt, Fröhliche-Türken-Straße 3. Wir führen Lille Toni im Laden und beraten Sie zu Größe und Farbe.' },
      { q: 'Kratzt Merinowolle auf Babyhaut?', a: 'Feine Merinowolle ist deutlich weicher als normale Schafwolle. Lille Toni verwendet mulesingfreie Merinowolle, die nach Oeko-Tex Standard 100 geprüft ist. Am besten fühlen Sie im Laden selbst.' },
      { q: 'Welche Größe brauche ich bei Lille Toni?', a: 'Lille Toni rechnet in Altersspannen wie 0 bis 1 Jahr oder 1 bis 2 Jahre. Dank umschlagbarer Bündchen passt ein Teil über die ganze Spanne.' },
      { q: 'Eignet sich Lille Toni als Geschenk zur Geburt?', a: 'Ja. Eine Mitwachshose in 0 bis 1 Jahr wird garantiert lange getragen. Wir verpacken sie Ihnen gern als Geschenk.' },
    ],
    ratgeber: ['erstausstattung-kleidung-liste', 'strick-wolle-kinderkleidung-pflegen', 'geschenk-zur-geburt-regensburg'],
    sources: [
      { label: 'Pitti Bimbo: Markenprofil Lille Toni', url: 'https://www.pittimmagine.com/en/pittimmagine/archive/bimbo101/exhibitors/L/lille-toni' },
      { label: 'Pitti Bimbo: Lille Toni, Merino und Kaschmir', url: 'https://bimbo.pittimmagine.com/en/exhibitors/L/lille-toni' },
      { label: 'Lille Toni', url: 'https://lilletoni.de' },
    ],
  },
  {
    slug: 'mamelo',
    name: 'mamelo',
    logo: '/images/marken/mamelo.svg',
    tagline: 'Merino-Babyware zum Mitwachsen',
    seoTitle: 'mamelo in Regensburg: Merino-Babykleidung, die mitwächst',
    description: 'mamelo in Regensburg kaufen: Babyhosen, Wickeljacken und Strampler aus Bio-Merinowolle, die über mehrere Größen mitwachsen. Bei Traumland in der Altstadt.',
    kurz: 'mamelo ist ein Berliner Label für Babykleidung aus Bio-Merinowolle. Hosen, Wickeljacken und Strampler sind so geschnitten, dass sie über mindestens drei Größen mitwachsen. In Regensburg gibt es mamelo bei Traumland in der Altstadt.',
    facts: [
      ['Herkunft', 'Berlin'],
      ['Material', 'Merinowolle aus kontrolliert biologischer Tierhaltung, GOTS-zertifiziert'],
      ['Typisch', 'Babyhosen, Wickeljacken, Strampler'],
      ['Bei uns', 'Erstausstattung und erstes Lebensjahr'],
    ],
    sections: [
      {
        h: 'Was ist mamelo?',
        p: [
          'mamelo wurde von Katharina Schulz und Antje Blust in Berlin gegründet. Die Idee: Babys wachsen im ersten Jahr rund 25 Zentimeter, und viele schöne Teile sind zu klein, bevor sie richtig getragen wurden.',
          'Deshalb sind die Schnitte großzügig. Am Anfang werden die Bündchen umgekrempelt, später heruntergeklappt.',
        ],
      },
      {
        h: 'Warum Merino für Babys?',
        p: [
          'Merinowolle reguliert die Temperatur. Sie wärmt, wenn es kalt ist, und leitet Feuchtigkeit von der Haut weg, wenn das Baby schwitzt. Deshalb tragen Babys mamelo nicht nur im Winter, sondern das ganze Jahr.',
          'Die Wickeljacken schützen außerdem Bauch und Nieren, weil sie den Oberkörper doppelt umschließen.',
        ],
      },
      {
        h: 'mamelo in Regensburg',
        p: [
          'Bei Traumland finden Sie mamelo im Laden in der Fröhliche-Türken-Straße. Wir zeigen Ihnen, wie die Teile mitwachsen, und stellen sie gern mit einem Body von Petit Bateau zur Erstausstattung zusammen.',
        ],
      },
    ],
    faq: [
      { q: 'Wo gibt es mamelo in Regensburg?', a: 'Bei Traumland in der Regensburger Altstadt, Fröhliche-Türken-Straße 3. Fragen Sie vorab, welche Farben und Größen gerade da sind.' },
      { q: 'Wie lange passt eine mamelo Babyhose?', a: 'Laut Hersteller wächst sie über mindestens drei Größen mit. Ein Baby trägt sie also viele Monate.' },
      { q: 'Kann man mamelo in der Waschmaschine waschen?', a: 'Viele Teile lassen sich laut Hersteller im Wollwaschgang bei 30 Grad waschen. Maßgeblich ist das Etikett am jeweiligen Teil.' },
      { q: 'Ist mamelo auch im Sommer sinnvoll?', a: 'Ja. Merinowolle gleicht Temperatur aus und ist atmungsaktiv. Deshalb ist sie für Babys das ganze Jahr geeignet.' },
    ],
    ratgeber: ['erstausstattung-kleidung-liste', 'baby-anziehen-winter', 'strick-wolle-kinderkleidung-pflegen'],
    sources: [
      { label: 'Manufactum: über mamelo und die Gründerinnen', url: 'https://www.manufactum.com/merinowool-baby-pants-a217207/' },
      { label: 'Nickis: mamelo Woolly Baby Pants', url: 'https://nickis.com/en/products/the-woolly-baby-pants-new-petrol' },
      { label: 'Nickis: mamelo Jacke, Pflegehinweis', url: 'https://nickis.com/en/products/mamelo-jacke-pure-3300009775' },
      { label: 'mamelo', url: 'https://www.mamelo.de' },
    ],
  },
  {
    slug: 'papa-lobster',
    name: 'Papa Lobster',
    logo: '/images/marken/papa-lobster.svg',
    tagline: 'Kaschmir für Babys und Kinder',
    seoTitle: 'Papa Lobster in Regensburg: Kaschmir für Babys und Kinder',
    description: 'Papa Lobster in Regensburg kaufen: Kaschmirmützen, Babysets und Decken aus 100 % Kaschmir. Persönliche Beratung bei Traumland in der Regensburger Altstadt.',
    kurz: 'Papa Lobster ist eine Kaschmir-Marke für Babys und Kinder aus Minden. Mützen, Babysets und Decken sind aus 100 % Kaschmir gestrickt, die Natural Edition sogar aus ungefärbtem Garn. In Regensburg führt Traumland in der Altstadt Papa Lobster.',
    facts: [
      ['Herkunft', 'Minden, Deutschland'],
      ['Material', '100 % Kaschmir, Natural Edition ungefärbt'],
      ['Typisch', 'Mützen, Babysets aus Pullover und Hose, Decken'],
      ['Bei uns', 'Geschenke zur Geburt und für kalte Tage'],
    ],
    sections: [
      {
        h: 'Was ist Papa Lobster?',
        p: [
          'Papa Lobster ist eine Marke aus Minden, die Strickmode aus Kaschmir für Babys und Kinder macht. Die Klassiker sind die Kaschmirmütze KIM mit Rollrand und das Babyset ANOUK aus Pullover, Hose, Mütze und Decke.',
          'Für die Natural Edition verwendet Papa Lobster ungefärbtes Kaschmirgarn. Weiß, Beige und Kaffee entstehen allein aus den natürlichen Haarfarben der Kaschmirziegen.',
        ],
      },
      {
        h: 'Ist Kaschmir für Babys geeignet?',
        p: [
          'Kaschmir ist sehr leicht, weich und wärmt trotzdem gut. Gerade bei Mützen merken Eltern den Unterschied: Sie kratzen nicht und halten die Ohren warm, ohne dass das Baby schwitzt.',
          'Papa Lobster strickt zweifädig. Das macht die Teile robuster, als viele bei Kaschmir erwarten.',
        ],
      },
      {
        h: 'Papa Lobster in Regensburg',
        p: [
          'Bei Traumland in der Altstadt können Sie Papa Lobster anfassen, bevor Sie kaufen. Eine Kaschmirmütze oder ein Set ist ein Geschenk zur Geburt, das lange in Erinnerung bleibt. Wir verpacken es gern für Sie.',
        ],
      },
    ],
    faq: [
      { q: 'Wo kann ich Papa Lobster in Regensburg kaufen?', a: 'Bei Traumland in der Regensburger Altstadt, Fröhliche-Türken-Straße 3. Fragen Sie vorab, welche Modelle und Größen gerade da sind.' },
      { q: 'Welche Größen hat die Papa Lobster Mütze KIM?', a: 'Die Mütze KIM gibt es in Altersgrößen von 0 bis 6 Monaten bis 3 bis 5 Jahre. Im Laden probieren Sie am besten direkt an.' },
      { q: 'Wie wasche ich Kaschmir für Babys?', a: 'Kaschmir wird selten gewaschen, oft reicht Lüften. Wenn doch, dann von Hand oder im Wollwaschgang mit Wollwaschmittel und liegend trocknen. Maßgeblich ist das Etikett.' },
      { q: 'Ist Papa Lobster ein gutes Geschenk zur Geburt?', a: 'Ja. Eine Kaschmirmütze oder eine Decke aus der Natural Edition sind besondere Geschenke, die oft an Geschwister weitergegeben werden.' },
    ],
    ratgeber: ['geschenk-zur-geburt-regensburg', 'strick-wolle-kinderkleidung-pflegen', 'baby-warm-halten'],
    sources: [
      { label: 'Baby Kochs: Papa Lobster Mütze ANOUK (Natural Edition)', url: 'https://babykochs.de/papa-lobster-muetze-anouk-weiss/' },
      { label: 'Baby Kochs: Papa Lobster Kaschmirmütze KIM, Herstellerangaben', url: 'https://babykochs.de/papa-lobster-kaschmirmuetze-kim-weiss/' },
      { label: 'Poupette: Papa Lobster Kaschmirmütze KIM, Größen', url: 'https://www.poupette.de/products/papa-lobster-papa-lobster-kaschmirmutze-kim-hellgrau-melange-2026' },
      { label: 'Papa Lobster', url: 'https://www.papalobster.com' },
    ],
  },
  {
    slug: 'leevje',
    name: 'leevje',
    logo: '/images/marken/leevje.svg',
    tagline: 'Zeitlose Kindermode aus Bio-Baumwolle',
    seoTitle: 'leevje in Regensburg: zeitlose Kindermode aus Bio-Baumwolle',
    description: 'leevje in Regensburg kaufen: zeitlose Baby- und Kindermode aus Bio-Baumwolle und Leinen vom Familienunternehmen aus Münster. Bei Traumland in der Altstadt.',
    kurz: 'leevje ist ein Familienunternehmen aus Münster. Es macht schlichte, zeitlose Baby- und Kindermode aus Bio-Baumwolle und Leinen. In der Qualität ist leevje gut mit Petit Bateau vergleichbar. In Regensburg führt Traumland in der Altstadt leevje.',
    facts: [
      ['Herkunft', 'Münster, Familienunternehmen'],
      ['Material', 'Bio-Baumwolle, Leinen'],
      ['Typisch', 'Strick, Musselin, Leggings, Babysets'],
      ['Bei uns', 'Baby und Kleinkind, passend zu Petit Bateau'],
    ],
    sections: [
      {
        h: 'Was ist leevje?',
        p: [
          'leevje ist ein Familienunternehmen mit Sitz in Münster. Die Marke steht für klare Schnitte, sanfte Farben und Naturmaterialien wie Bio-Baumwolle und Leinen.',
          'Das Motto „weniger, aber besser“ passt gut zu unserem Laden. Wenige gute Teile, die sich kombinieren lassen, sind uns lieber als ein voller Schrank.',
        ],
      },
      {
        h: 'leevje und Petit Bateau zusammen',
        p: [
          'leevje ergänzt Petit Bateau sehr schön. Die Qualität ist vergleichbar, der Stil etwas nordischer. Ein Body von Petit Bateau unter einer Strickjacke von leevje ist ein Lieblingsoutfit vieler Eltern.',
        ],
      },
      {
        h: 'leevje in Regensburg',
        p: [
          'Bei Traumland in der Fröhliche-Türken-Straße finden Sie leevje im Laden. Was gerade da ist, sagen wir Ihnen gern vorab per Nachricht.',
        ],
      },
    ],
    faq: [
      { q: 'Wo gibt es leevje in Regensburg?', a: 'Bei Traumland in der Regensburger Altstadt, Fröhliche-Türken-Straße 3.' },
      { q: 'Woher kommt leevje?', a: 'leevje ist ein Familienunternehmen aus Münster.' },
      { q: 'Aus welchem Material ist leevje?', a: 'Vor allem aus Bio-Baumwolle, dazu Leinen und Musselin. Die genaue Zusammensetzung steht am jeweiligen Teil.' },
      { q: 'Wie fällt leevje im Vergleich zu Petit Bateau aus?', a: 'Das ist je nach Teil verschieden. Petit Bateau fällt eher klein aus. Am sichersten ist die Anprobe bei uns im Laden.' },
    ],
    ratgeber: ['bio-baumwolle-baby', 'kinderkleidung-qualitaet-statt-menge', 'erstausstattung-kleidung-liste'],
    sources: [
      { label: 'Little Lounge: über leevje', url: 'https://www.littlelounge.de/leevje/' },
      { label: 'Libertykids: leevje, weniger aber besser', url: 'https://libertykids.de/collections/leevje' },
      { label: 'leevje', url: 'https://leevje.com' },
    ],
  },
  {
    slug: 'halfen',
    name: 'Halfen',
    logo: '/images/marken/halfen.svg',
    tagline: 'Walkanzüge und Walkjacken aus Deutschland',
    seoTitle: 'Halfen in Regensburg: Wollwalk-Anzüge und Walkjacken für Babys',
    description: 'Halfen in Regensburg kaufen: Walkanzüge, Walkjacken und Feinstrick aus Schurwolle und Merino, made in Germany seit 1928. Bei Traumland in der Altstadt.',
    kurz: 'Halfen ist eine Strickerei aus Deutschland, gegründet 1928 und heute in vierter Generation. Bekannt sind die Walkanzüge und Walkjacken aus Schurwolle für Babys. In Regensburg führt Traumland in der Altstadt Halfen.',
    facts: [
      ['Herkunft', 'Deutschland, seit 1928, Familienbetrieb'],
      ['Material', 'Schurwolle und Merinowolle, GOTS-zertifiziert'],
      ['Typisch', 'Walkanzüge, Walkjacken, Feinstrick'],
      ['Bei uns', 'Walkanzüge und Walkjacken für Herbst und Winter'],
    ],
    sections: [
      {
        h: 'Was ist Halfen?',
        p: [
          'Die Halfen Strickerei begann 1928, als Karl Halfen seine erste Kollektion auf einer kleinen Handstrickmaschine in der Küche fertigte. Heute führt die vierte Generation das Familienunternehmen und produziert in Deutschland.',
        ],
      },
      {
        h: 'Was ist Wollwalk, und warum ist er so beliebt?',
        p: [
          'Walk ist Wolle, die gestrickt und anschließend verfilzt wird. Dadurch wird der Stoff dicht und robust. Laut Halfen ist Walk wasser- und schmutzabweisend und muss nur selten gewaschen werden. Oft reicht Lüften.',
          'Für Babys ist ein Walkanzug eine atmungsaktive Außenschicht für Spaziergänge, Kinderwagen und Trage. Darunter trägt das Baby Body und Merino.',
        ],
      },
      {
        h: 'Halfen in Regensburg',
        p: [
          'Bei Traumland finden Sie die Walkanzüge und Walkjacken von Halfen im Laden. Wir helfen bei der Größe, denn ein Walkanzug sollte genug Platz für die Schichten darunter lassen. Gerade gibt es 20 % auf Winterjacken und Schneeanzüge.',
        ],
      },
    ],
    faq: [
      { q: 'Wo kann ich Halfen Walkanzüge in Regensburg kaufen?', a: 'Bei Traumland in der Regensburger Altstadt, Fröhliche-Türken-Straße 3. Fragen Sie vorab nach Ihrer Größe.' },
      { q: 'Was zieht man unter einen Walkanzug?', a: 'Einen Body und eine Schicht Merino oder Wolle-Seide. Mehr braucht es meist nicht, weil Walk gut wärmt und atmet.' },
      { q: 'Wie wasche ich einen Walkanzug?', a: 'Selten. Wolle reinigt sich durch Lüften weitgehend selbst. Wenn nötig, von Hand mit Wollwaschmittel. Maßgeblich ist das Etikett.' },
      { q: 'Ist ein Walkanzug wasserdicht?', a: 'Walk ist wasserabweisend, aber nicht wasserdicht. Für Regen oder Matsch braucht es eine zusätzliche Schicht.' },
    ],
    ratgeber: ['baby-kinderwagen-winter', 'baby-anziehen-winter', 'winterjacke-autositz-baby'],
    sources: [
      { label: 'Manufactum: Halfen-Strickerei, Geschichte seit 1928', url: 'https://www.manufactum.com/baby-merino-wool-pants-a217232/' },
      { label: 'Stadtlandkind: Halfen, Familienbetrieb in vierter Generation', url: 'https://www.stadtlandkind.ch/en/kindermode-von/563/halfen' },
      { label: 'Stadtlandkind: Halfen Walkoverall, Eigenschaften', url: 'https://www.stadtlandkind.ch/en/products/woolwalk-overall-olive' },
      { label: 'Papiton: Halfen Schurwolle, Pflege und Selbstreinigung', url: 'https://www.papiton.de/en/halfen-turtleneck-virgin-wool-gots-marine-natur.htm' },
      { label: 'Halfen', url: 'https://www.halfenstore.de' },
    ],
  },
  {
    slug: 'aden-anais',
    name: 'aden + anais',
    logo: '/images/marken/aden-anais.svg',
    tagline: 'Mulltücher aus Baumwoll-Musselin',
    seoTitle: 'aden + anais in Regensburg: Mulltücher und Pucktücher',
    description: 'aden + anais in Regensburg kaufen: Mulltücher, Pucktücher und Spucktücher aus Baumwoll-Musselin. Beliebt zur Geburt. Bei Traumland in der Altstadt.',
    kurz: 'aden + anais ist die Marke, die Mulltücher aus Baumwoll-Musselin bekannt gemacht hat. Die großen Tücher dienen als Pucktuch, Spucktuch, Stilltuch oder leichte Decke. In Regensburg gibt es aden + anais bei Traumland in der Altstadt.',
    facts: [
      ['Herkunft', 'gegründet 2006 von Raegan Moya-Jones'],
      ['Material', '100 % Baumwoll-Musselin'],
      ['Typisch', 'Mulltücher, Pucktücher, Spucktücher'],
      ['Bei uns', 'Erstausstattung und Geschenk zur Geburt'],
    ],
    sections: [
      {
        h: 'Was ist aden + anais?',
        p: [
          'aden + anais wurde 2006 von der Australierin Raegan Moya-Jones gegründet. Sie brachte die australische Tradition, Babys in leichte Baumwoll-Musselintücher zu wickeln, nach New York. Heute sind die Tücher weltweit ein Klassiker der Erstausstattung.',
        ],
      },
      {
        h: 'Wofür braucht man Mulltücher?',
        p: [
          'Musselin ist locker gewebt und lässt Luft zirkulieren. Deshalb staut sich darunter keine Wärme. Eltern nutzen die Tücher zum Pucken, als Spucktuch über der Schulter, als Sichtschutz beim Stillen, als Unterlage oder als leichte Decke im Kinderwagen.',
          'Die Tücher werden mit jeder Wäsche weicher und lassen sich laut Hersteller bei 30 Grad waschen und im Trockner trocknen.',
        ],
      },
      {
        h: 'aden + anais in Regensburg',
        p: [
          'Bei Traumland finden Sie die Mulltücher von aden + anais im Laden. Im Set sind sie ein schönes und praktisches Geschenk zur Geburt, das wir gern für Sie verpacken.',
        ],
      },
    ],
    faq: [
      { q: 'Wo kann ich aden + anais in Regensburg kaufen?', a: 'Bei Traumland in der Regensburger Altstadt, Fröhliche-Türken-Straße 3.' },
      { q: 'Wie viele Mulltücher braucht ein Baby?', a: 'Für den Start sind vier bis sechs Tücher sinnvoll, weil sie oft gewechselt werden. Mehr dazu in unserer Checkliste zur Erstausstattung.' },
      { q: 'Wie wasche ich aden + anais Tücher?', a: 'Laut Hersteller bei 30 Grad in der Maschine. Sie dürfen in den Trockner und werden mit jeder Wäsche weicher.' },
      { q: 'Kann man mit aden + anais Tüchern pucken?', a: 'Ja, die großen Tücher sind dafür gemacht. Lassen Sie sich das Pucken am besten von Ihrer Hebamme zeigen.' },
    ],
    ratgeber: ['erstausstattung-kleidung-liste', 'kliniktasche-packen-regensburg', 'geschenke-werdende-eltern'],
    sources: [
      { label: 'Smallable: aden + anais, Gründung 2006', url: 'https://www.smallable.com/en/brands/aden-anais' },
      { label: 'Natural Baby Shower: Die Geschichte von aden + anais', url: 'https://journal.naturalbabyshower.co.uk/aden-and-anais-brand-spotlight/the-story-behind-aden-and-anais' },
      { label: 'babyartikel.de: aden + anais Mulltücher, Material und Pflege', url: 'https://www.babyartikel.de/prod/aden-anais-mullwindel-mulltuch-pucktuch-classic-swaddles-4er-pack-120-x-120-cm-twinkle' },
    ],
  },
];
