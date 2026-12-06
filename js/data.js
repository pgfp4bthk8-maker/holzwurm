// Inhalte der App: Werkzeuge, Projekte, Abzeichen, Start-Check.
// Reine Daten, keine Logik. Texte sprechen das Kind mit „du“ an;
// `adult` sind Hinweise für den Erwachsenen.

export const AMPEL = {
  gruen: { label: 'Das schaffst du allein', short: 'Allein' },
  gelb: { label: 'Mit Hilfe', short: 'Mit Hilfe' },
  rot: { label: 'Das macht der Erwachsene', short: 'Erwachsener' },
};

export const CHECK_ITEMS = [
  { icon: '🧑', text: 'Ein Erwachsener ist dabei und hat Zeit.' },
  { icon: '🥽', text: 'Die Schutzbrille liegt bereit.' },
  { icon: '🎀', text: 'Lange Haare sind zusammengebunden. Kein Schal, keine weiten Ärmel.' },
  { icon: '👟', text: 'Feste Schuhe sind an den Füßen.' },
  { icon: '🧰', text: 'Der Tisch ist aufgeräumt, die Schraubzwinge liegt bereit.' },
  { icon: '🩹', text: 'Pflaster sind in der Nähe.' },
];

export const TOOLS = [
  {
    id: 'zollstock',
    name: 'Zollstock & Bleistift',
    what: 'Mit dem Zollstock misst du, wie lang etwas ist. Mit dem Bleistift machst du Zeichen aufs Holz. Das nennt man Anzeichnen.',
    how: 'Leg den Zollstock flach aufs Holz. Die Null fängt genau an der Kante an. Bei der richtigen Zahl machst du einen kleinen Strich.',
    careful: 'Klapp die Glieder vorsichtig auf und zu, sonst klemmst du dir die Finger ein. Und denk dran: Zweimal messen, einmal sägen!',
    adult: 'Ein Bleistift mit weicher Mine (HB oder B) ist auf Holz gut zu sehen.',
  },
  {
    id: 'winkel',
    name: 'Winkel',
    what: 'Mit dem Winkel ziehst du gerade Striche quer übers Brett. Die werden genau rechtwinklig, so wie eine Ecke vom Blatt Papier.',
    how: 'Drück den dicken Teil fest an die Kante vom Brett. Dann fährst du mit dem Bleistift am Metall entlang.',
    careful: 'Der Winkel muss ganz fest an der Kante anliegen. Wenn er wackelt, wird der Strich schief.',
    adult: 'Ein kleiner Anschlagwinkel (ca. 20 cm) liegt gut in Kinderhänden.',
  },
  {
    id: 'zwinge',
    name: 'Schraubzwinge',
    what: 'Die Schraubzwinge hält dein Holz fest am Tisch. So hast du beide Hände frei und nichts verrutscht.',
    how: 'Schieb den unteren Arm hoch, bis er unter dem Tisch anliegt. Dann drehst du am Griff, bis das Holz fest sitzt. Jetzt der Rüttel-Test: Wackelt nichts? Super!',
    careful: 'Keine Finger zwischen Zwinge und Holz! Zum Aufmachen drehst du den Griff andersherum.',
    adult: 'Ein Reststück zwischen Zwinge und Werkstück verhindert Druckstellen.',
  },
  {
    id: 'saege',
    name: 'Feinsäge',
    what: 'Die Feinsäge hat viele kleine, scharfe Zähne. Damit schneidest du Holz in Stücke.',
    how: 'Das Holz ist eingespannt. Setz die Säge neben deinem Strich an, auf der Seite, die weg kommt. Zieh sie ein paar Mal sanft zu dir, bis eine kleine Rille da ist. Dann sägst du mit langen, ruhigen Zügen. Nicht drücken, die Säge arbeitet von allein.',
    careful: 'Schutzbrille auf! Deine freie Hand ist nie vor dem Sägeblatt. Kurz vor dem Ende sägst du ganz langsam.',
    adult: 'Für Kinder eignet sich eine Feinsäge oder Japansäge mit feiner Zahnung. Eine Gehrungslade hilft beim geraden Schnitt. Beim Ansetzen locker mitführen, ohne die Hand des Kindes zu umklammern.',
  },
  {
    id: 'schleifpapier',
    name: 'Schleifpapier',
    what: 'Schleifpapier ist rau wie Sand. Damit machst du das Holz glatt und die Ecken rund. Dann holt sich niemand einen Splitter.',
    how: 'Wickel das Papier um den Schleifklotz. Schleif immer der Länge nach, so wie die Streifen im Holz laufen. Erst nimmst du grobes Papier (Zahl 80), dann feines (Zahl 120). Je größer die Zahl, desto feiner das Papier.',
    careful: 'Der Staub kitzelt in der Nase. Nicht pusten, sondern mit einem Pinsel oder Lappen wegwischen. Fühl ab und zu mit der Hand: Ist es schon glatt?',
    adult: 'Die Streifen im Holz heißen Maserung. Quer dazu schleifen hinterlässt Kratzer.',
  },
  {
    id: 'handbohrer',
    name: 'Handbohrer',
    what: 'Mit dem Handbohrer bohrst du Löcher, ganz ohne Strom. Du drehst an der Kurbel, und der Bohrer dreht sich mit.',
    how: 'Eine Hand hält den Griff oben und drückt leicht nach unten. Die andere dreht die Kurbel gleichmäßig. Halt den Bohrer gerade wie einen Turm.',
    careful: 'Das Holz ist immer eingespannt, nie in der Hand! Die Bohrerspitze ist spitz. Zum Herausziehen drehst du weiter und ziehst dabei langsam hoch.',
    adult: 'Ein Handbohrer (Kurbel- oder Drillbohrer) ist für Kinder der sicherste Einstieg ins Bohren. Ein Klebeband-Fähnchen am Bohrer zeigt die Tiefe an.',
  },
  {
    id: 'akkubohrer',
    name: 'Akkubohrer',
    what: 'Der Akkubohrer bohrt mit Strom aus dem Akku. Er ist stark und schnell. Er kann auch Schrauben hineindrehen. Deshalb hilft immer ein Erwachsener.',
    how: 'Halt ihn mit beiden Händen: eine am Griff, die andere stützt. Der Erwachsene stellt eine langsame Stufe ein. Erst langsam anbohren, dann gleichmäßig weiter.',
    careful: 'Schutzbrille auf! Lange Haare zusammenbinden, kein Schal, keine weiten Ärmel. Die können sich aufwickeln. Das Holz ist immer eingespannt.',
    adult: 'Kleinen Gang und niedriges Drehmoment wählen. Bohrer nur bei abgenommenem Akku oder gesperrtem Schalter wechseln. Das Kind bohrt nur, wenn ein Erwachsener direkt daneben steht und mitführt.',
  },
  {
    id: 'hammer',
    name: 'Hammer & Nägel',
    what: 'Mit dem Hammer schlägst du Nägel ins Holz. So hältst du zwei Bretter zusammen.',
    how: 'Fass den Hammer hinten am Stiel an, nicht vorne am Kopf. Halt den Nagel mit einer Wäscheklammer, so bleiben deine Finger weit weg. Erst ein paar leichte Schläge, bis der Nagel allein steht. Dann kräftiger.',
    careful: 'Schau auf den Nagel, nicht auf den Hammer. Wenn ein Nagel krumm wird, fragst du einen Erwachsenen.',
    adult: 'Ein leichter Hammer (100 bis 200 g) und Nägel mit breitem Kopf eignen sich für Kinder. Nahe an der Kante mit 2 mm vorbohren, dann spaltet das Holz nicht.',
  },
  {
    id: 'leim',
    name: 'Holzleim',
    what: 'Holzleim klebt Holz fest zusammen. Er ist weiß und wird beim Trocknen durchsichtig.',
    how: 'Mach eine dünne Linie Leim auf eine Seite, nicht zu viel. Drück die Teile zusammen und halt sie fest. Was herausquillt, wischst du gleich mit einem feuchten Lappen weg.',
    careful: 'Leim braucht Zeit: Nach einer halben Stunde hält er, ganz fest ist er erst nach einem Tag. Nicht in den Mund nehmen, danach Hände waschen.',
    adult: 'Normaler Weißleim (Holzleim D2) genügt. Für das Boot ist wasserfester Leim (D3) besser.',
  },
];

export const PROJECTS = [
  {
    id: 'boot',
    yours: 'dein Holzboot',
    name: 'Holzboot',
    level: 1,
    levelText: 'leicht',
    time: 'ca. 1 Stunde',
    art: 'boot',
    intro: 'Ein kleines Segelboot, das in der Badewanne schwimmt. Dabei lernst du messen, sägen, schleifen und bohren.',
    material: [
      '1 Brett aus Kiefer oder Fichte: 25 cm lang, 9 cm breit, 2 cm dick',
      '1 Rundstab, 8 mm dick, 15 cm lang (der Mast)',
      '1 Stück Stoff oder festes Papier, etwa 10 × 12 cm (das Segel)',
      'Schleifpapier, Körnung 80 und 120',
      'Holzleim, am besten wasserfest',
      'Klebeband',
    ],
    tools: ['zollstock', 'winkel', 'zwinge', 'saege', 'schleifpapier', 'handbohrer', 'leim'],
    adult: 'Für den Handbohrer einen Holzbohrer mit 8 mm. Reststücke aus dem Baumarkt reichen völlig.',
    steps: [
      {
        id: 'spitze', title: 'Die Spitze anzeichnen', ampel: 'gruen', tools: ['zollstock', 'winkel'], art: 'spitze',
        text: 'Leg das Brett flach vor dich. Mach an einem Ende in der Mitte der schmalen Kante einen Punkt, bei 4,5 cm. Dann miss an beiden langen Kanten 7 cm vom Ende ab und mach je einen Strich. Verbinde jeden Strich mit dem Punkt. Jetzt siehst du ein Dreieck: Das wird die Spitze vom Boot.',
        adult: 'Die beiden Ecken außerhalb der Linien fallen weg. Am besten schraffieren, dann ist klar, welche Seite weg kommt.',
      },
      {
        id: 'einspannen', title: 'Das Brett festmachen', ampel: 'gelb', tools: ['zwinge'], art: 'einspannen',
        text: 'Leg das Brett so auf den Tisch, dass die Spitze über die Tischkante schaut. Mach es mit der Schraubzwinge fest. Jetzt der Rüttel-Test: Wackelt nichts mehr? Super!',
        adult: 'Die Sägelinie möglichst nah an der Tischkante einspannen, dann federt das Brett beim Sägen nicht.',
      },
      {
        id: 'saege1', title: 'Die erste Schräge sägen', ampel: 'gelb', tools: ['saege'], art: 'saegen',
        text: 'Schutzbrille auf! Setz die Säge an deinem Strich an, auf der Seite, die weg kommt. Zieh sie ein paar Mal sanft zu dir, bis eine kleine Rille da ist. Dann sägst du mit langen, ruhigen Zügen. Nicht drücken! Deine andere Hand bleibt weit weg vom Sägeblatt.',
        adult: 'Kurz vor dem Ende das abfallende Stück leicht stützen, mit der Hand weit weg vom Sägeblatt, damit es nicht ausreißt.',
      },
      {
        id: 'saege2', title: 'Die zweite Schräge sägen', ampel: 'gelb', tools: ['zwinge', 'saege'], art: 'saegen',
        text: 'Mach die Zwinge auf, dreh das Brett um und spann es wieder fest. Jetzt sägst du die zweite Linie genauso. Danach hat dein Boot eine Spitze!',
      },
      {
        id: 'schleifen', title: 'Alles glatt schleifen', ampel: 'gruen', tools: ['schleifpapier'], art: 'schleifen',
        text: 'Wickel das grobe Schleifpapier um den Schleifklotz. Schleif die Sägekanten glatt und mach alle Ecken schön rund. Immer der Länge nach schleifen! Zum Schluss nimmst du das feine Papier. Fühl mal: Ist es glatt wie ein Kieselstein?',
        adult: 'Für die Spitze kann das Brett eingespannt bleiben, dann hat das Kind beide Hände am Klotz.',
      },
      {
        id: 'mastpunkt', title: 'Den Platz für den Mast suchen', ampel: 'gruen', tools: ['zollstock'], art: 'mastpunkt',
        text: 'Miss von der Spitze 10 cm nach hinten, genau auf der Mitte vom Brett. Mach dort ein Kreuz. Hier kommt der Mast hin.',
      },
      {
        id: 'mastloch', title: 'Das Mastloch bohren', ampel: 'gelb', tools: ['zwinge', 'handbohrer'], art: 'bohren-hand',
        text: 'Spann das Boot flach auf dem Tisch fest. Am Bohrer klebt ein Fähnchen aus Klebeband: So tief darf das Loch werden. Setz die Bohrerspitze genau auf dein Kreuz. Halt den Bohrer gerade wie einen Turm und kurbel gleichmäßig, bis das Fähnchen das Holz berührt.',
        adult: '8-mm-Holzbohrer. Das Klebeband-Fähnchen 1,5 cm hinter der Spitze ankleben, damit nicht durchgebohrt wird. Beim Herausziehen weiterkurbeln.',
      },
      {
        id: 'segel', title: 'Mast und Segel', ampel: 'gruen', tools: ['leim'], art: 'segel',
        text: 'Schneide zwei kleine Schlitze ins Segel, einen oben und einen unten. Fädel das Segel auf den Mast. Gib einen Tropfen Holzleim ins Loch und steck den Mast fest hinein. Was herausquillt, wischst du gleich weg.',
        adult: 'Die Schlitze bei Bedarf vorschneiden. Den Mast nach dem Einstecken gerade ausrichten.',
      },
      {
        id: 'stapellauf', title: 'Stapellauf!', ampel: 'gruen', tools: [], art: 'boot',
        text: 'Jetzt muss der Leim trocknen, am besten bis morgen. Dann darf dein Boot in die Badewanne. Ein Stapellauf ist, wenn ein neues Schiff zum ersten Mal ins Wasser kommt. Gute Fahrt, Kapitän!',
        adult: 'Wer mag, bemalt das Boot vorher mit wasserfester Acrylfarbe. Nach dem Spielen gut trocknen lassen.',
      },
    ],
  },
  {
    id: 'hotel',
    yours: 'dein Insektenhotel',
    name: 'Insektenhotel',
    level: 2,
    levelText: 'mittel',
    time: 'ca. 2 bis 3 Stunden, gut auf zwei Tage verteilt',
    art: 'hotel',
    intro: 'Ein Zuhause für Wildbienen. Sie legen ihre Eier in kleine Röhren. Dafür bestäuben sie die Blumen im Garten.',
    material: [
      '1 Brett aus Fichte, unbehandelt: 80 cm lang, 12 cm breit, 2 cm dick',
      '1 Stück Sperrholz, 20 × 20 cm, 4 mm dick (die Rückwand)',
      '1 Klotz aus Hartholz, z. B. Buche oder Eiche, etwa 8 cm breit, 12 cm hoch, 11 cm tief',
      'Bambus- oder Schilfröhrchen',
      'Nägel 40 mm und kleine Nägel 20 mm',
      'Holzleim',
      'Schleifpapier, Körnung 80 und 120',
      '2 Schrauben und Dübel zum Aufhängen',
    ],
    tools: ['zollstock', 'winkel', 'zwinge', 'saege', 'schleifpapier', 'hammer', 'leim', 'akkubohrer'],
    adult: 'Für den Holzklotz Holzbohrer von 4 bis 8 mm. Keine Nadelhölzer für die Bohrlöcher: Sie fasern aus und harzen.',
    steps: [
      {
        id: 'anzeichnen', title: 'Das erste Brett anzeichnen', ampel: 'gruen', tools: ['zollstock', 'winkel'], art: 'messen',
        text: 'Du brauchst vier Stücke: zwei sind 20 cm lang (oben und unten), zwei sind 16 cm lang (die Seiten). Miss vom Brettende 20 cm ab und zieh mit dem Winkel einen geraden Strich quer übers Brett. Tipp: Zeichne immer nur ein Stück an und säg es gleich ab. So werden alle Stücke genau.',
      },
      {
        id: 'saegen', title: 'Die Bretter sägen', ampel: 'gelb', tools: ['zwinge', 'saege'], art: 'saegen',
        text: 'Schutzbrille auf! Spann das Brett fest und säg am Strich entlang. Dann misst du das nächste Stück, zeichnest an und sägst wieder. Am Ende hast du vier Stücke: zwei mit 20 cm und zwei mit 16 cm.',
        adult: 'Eine Gehrungslade hilft für gerade Schnitte. Vier Schnitte sind für Kinder anstrengend, Pausen sind erlaubt.',
      },
      {
        id: 'schleifen', title: 'Die Kanten glätten', ampel: 'gruen', tools: ['schleifpapier'], art: 'schleifen',
        text: 'Schleif alle Sägekanten glatt, damit keine Splitter abstehen. Immer schön der Länge nach.',
      },
      {
        id: 'kasten', title: 'Den Kasten nageln', ampel: 'gelb', tools: ['hammer', 'leim'], art: 'nageln',
        text: 'Stell ein Seitenbrett hochkant hin und leg ein langes Brett obendrauf. Die Kanten müssen genau gleich sein, das heißt bündig. Ein dünner Streifen Leim kommt dazwischen. Halt den Nagel mit einer Wäscheklammer und schlag ihn ein. Zwei Nägel pro Ecke. So machst du alle vier Ecken, bis ein Viereck entsteht.',
        adult: 'Die langen Bretter liegen oben und unten über den Seitenbrettern. Nägel ca. 1 cm von der Kante, mit 2 mm vorbohren, damit das Holz nicht spaltet. Das hochkant stehende Brett dabei festhalten.',
      },
      {
        id: 'rueckwand', title: 'Die Rückwand aufnageln', ampel: 'gelb', tools: ['hammer'], art: 'rueckwand',
        text: 'Leg den Kasten flach hin. Leg das Sperrholz obendrauf, so dass es überall bündig ist. Nagel es mit den kleinen Nägeln fest, etwa alle 5 cm einen.',
        adult: 'Kleine Nägel mit einer Flachzange oder Wäscheklammer halten. Das Sperrholz vorher passend zuschneiden lassen.',
      },
      {
        id: 'klotz', title: 'Löcher in den Holzklotz bohren', ampel: 'gelb', tools: ['zwinge', 'akkubohrer'], art: 'bohren-akku',
        text: 'Schutzbrille auf, Haare zusammen! Spann den Klotz fest. Bohr in die lange Seite vom Holz, nicht in die Seite mit den Jahresringen. Mach verschieden dicke Löcher, mit 2 cm Abstand. Jedes Loch etwa 6 cm tief, aber nicht ganz durch. Der Erwachsene hilft dir mit dem Akkubohrer.',
        adult: 'Ins Längsholz bohren: Im Hirnholz (Stirnseite mit Jahresringen) reißen die Röhren auf, und Pilze ziehen ein. Durchmesser 4 bis 8 mm, Tiefe mit Klebeband am Bohrer markieren. Niedrige Drehzahl, Bohrer zum Säubern ein paar Mal herausziehen.',
      },
      {
        id: 'glaetten', title: 'Die Löcher glätten', ampel: 'gruen', tools: ['schleifpapier'], art: 'loecher',
        text: 'Am Rand der Löcher stehen kleine Fasern ab. Schleif sie weg und klopf den Staub aus den Löchern. Die Bienen sollen sich ihre zarten Flügel nicht verletzen.',
      },
      {
        id: 'bambus', title: 'Die Röhrchen zuschneiden', ampel: 'rot', tools: ['saege'], art: 'bambus',
        text: 'Bambus splittert leicht, deshalb sägt das ein Erwachsener. Du hilfst beim Messen: Jedes Röhrchen wird 11 cm lang. Wichtig: Hinten ist ein Knoten, der das Röhrchen verschließt. Vorne ist es offen.',
        adult: 'Mit feiner Säge sägen und das Rohr dabei drehen. Hinten direkt hinter einem Knoten absägen, vorne offen und splitterfrei. Ideal sind Röhrchen mit 3 bis 9 mm innen.',
      },
      {
        id: 'fuellen', title: 'Das Hotel einrichten', ampel: 'gruen', tools: ['leim'], art: 'hotel',
        text: 'Stell den Klotz in den Kasten. Steck die Röhrchen in den freien Platz, ganz eng nebeneinander, mit dem offenen Ende nach vorne. Nichts darf wackeln oder herausfallen. Wenn doch, hilft ein bisschen Leim.',
      },
      {
        id: 'aufhaengen', title: 'Ein sonniger Platz', ampel: 'rot', tools: [], art: 'aufhaengen-hotel',
        text: 'Wildbienen lieben es warm. Sucht zusammen einen Platz, wo die Sonne hinscheint und kein Regen hinkommt. Die Löcher zeigen nach Süden oder Südosten. Der Erwachsene schraubt das Hotel fest an, damit es nicht wackelt. In der Nähe sollten Blumen wachsen!',
        adult: 'Fest an Wand oder Pfahl montieren, nicht frei schaukelnd, mindestens etwa 1 m über dem Boden. Im Winter draußen lassen: In den Röhren überwintert die nächste Generation.',
      },
    ],
  },
  {
    id: 'nest',
    yours: 'deinen Nistkasten',
    name: 'Nistkasten',
    level: 3,
    levelText: 'anspruchsvoll',
    time: 'ca. 3 Stunden, gut auf zwei Tage verteilt',
    art: 'nest',
    intro: 'Ein Haus für Meisen. Im Frühling brüten sie darin und ziehen ihre Jungen groß.',
    material: [
      'Unbehandeltes Holz, 2 cm dick, z. B. Fichte oder Lärche. Am einfachsten im Baumarkt zuschneiden lassen:',
      '• ein Streifen 16 cm breit, 60 cm lang (Vorderwand und Rückwand)',
      '• ein Streifen 12 cm breit, 75 cm lang (Seiten und Boden)',
      '• ein Brett 20 × 22 cm (das Dach)',
      'Nägel 40 mm',
      '2 Schrauben 4 × 40 mm für das Dach',
      'Holzleim',
      'Schleifpapier, Körnung 80 und 120',
    ],
    tools: ['zollstock', 'winkel', 'zwinge', 'saege', 'schleifpapier', 'handbohrer', 'hammer', 'leim', 'akkubohrer'],
    adult: 'Für das Einflugloch einen Forstnerbohrer: 32 mm für Kohlmeisen und viele andere Höhlenbrüter, 28 mm wenn es nur Blaumeisen sein sollen. Der Kasten innen bleibt unbehandelt, auch außen am besten ohne Farbe.',
    steps: [
      {
        id: 'anzeichnen', title: 'Die Teile anzeichnen', ampel: 'gruen', tools: ['zollstock', 'winkel'], art: 'messen',
        text: 'Vom breiten Streifen brauchst du zwei Stücke mit je 28 cm: die Vorderwand und die Rückwand. Vom schmalen Streifen zwei Stücke mit je 28 cm, das sind die Seiten, und ein Stück mit 12 cm, das ist der Boden. Zeichne immer ein Stück an, säg es ab und miss dann das nächste. Schreib auf jedes Teil, was es wird.',
      },
      {
        id: 'saegen', title: 'Die Teile sägen', ampel: 'gelb', tools: ['zwinge', 'saege'], art: 'saegen',
        text: 'Schutzbrille auf! Spann den Streifen fest und säg genau am Strich. Das sind fünf Schnitte. Mach ruhig zwischendurch Pause.',
        adult: 'Der Boden muss genau 12 × 12 cm werden, sonst passt er später nicht. Lieber nachmessen und notfalls nachschleifen.',
      },
      {
        id: 'schleifen', title: 'Die Kanten glätten', ampel: 'gruen', tools: ['schleifpapier'], art: 'schleifen',
        text: 'Schleif alle Sägekanten glatt. Die Innenseite der Vorderwand bleibt rau. Daran können sich die jungen Meisen festkrallen, wenn sie zum Loch hochklettern.',
      },
      {
        id: 'loch-zeichnen', title: 'Das Einflugloch anzeichnen', ampel: 'gruen', tools: ['zollstock', 'winkel'], art: 'loch-zeichnen',
        text: 'Nimm die Vorderwand. Miss von der oberen Kante 6 cm nach unten und zieh mit dem Winkel einen Strich. Dann suchst du die Mitte: bei 8 cm. Wo sich die Striche kreuzen, kommt das Loch hin.',
      },
      {
        id: 'loch-bohren', title: 'Das Einflugloch bohren', ampel: 'rot', tools: ['zwinge', 'akkubohrer'], art: 'loch-bohren',
        text: 'Für das große Loch braucht man einen besonderen Bohrer und viel Kraft. Das macht der Erwachsene. Du setzt die Schutzbrille auf und schaust zu. Danach darfst du den Rand vom Loch glatt schleifen.',
        adult: 'Forstnerbohrer mit 32 oder 28 mm, langsame Drehzahl. Brett fest einspannen und ein Restholz darunterlegen, damit es auf der Rückseite nicht ausreißt.',
      },
      {
        id: 'boden', title: 'Löcher in den Boden', ampel: 'gelb', tools: ['zwinge', 'handbohrer'], art: 'boden-loecher',
        text: 'Bohr mit dem Handbohrer vier kleine Löcher in den Boden, nahe an den Ecken. Durch sie kann Wasser ablaufen, und frische Luft kommt hinein.',
        adult: '6-mm-Bohrer. Hier wird durchgebohrt, deshalb ein Restholz darunterlegen.',
      },
      {
        id: 'seiten', title: 'Die Seiten an die Rückwand nageln', ampel: 'gelb', tools: ['hammer', 'leim'], art: 'nageln',
        text: 'Stell beide Seitenwände hochkant auf den Tisch und den Boden dazwischen, so stimmt der Abstand. Leim auf die oberen Kanten. Leg die Rückwand obendrauf, so dass alles bündig ist. Halt die Nägel mit der Wäscheklammer und schlag sie durch die Rückwand in die Seiten: drei Nägel pro Seite.',
        adult: 'Den Boden hier nur als Abstandhalter einlegen, nicht festleimen. Nägel ca. 1 cm von der Kante, mit 2 mm vorbohren. Die Teile festhalten, bis die ersten Nägel sitzen.',
      },
      {
        id: 'boden-rein', title: 'Den Boden einsetzen', ampel: 'gelb', tools: ['hammer', 'leim'], art: 'kasten-nest',
        text: 'Schieb den Boden unten zwischen die Wände, so dass er bündig mit der Unterkante ist. Etwas Leim an die Kanten, dann nagelst du ihn durch die Seitenwände fest: zwei Nägel pro Seite.',
      },
      {
        id: 'vorne', title: 'Die Vorderwand aufnageln', ampel: 'gelb', tools: ['hammer', 'leim'], art: 'nageln',
        text: 'Leg den Kasten auf den Rücken, die offene Seite zeigt nach oben. Leim auf die Kanten, Vorderwand drauf. Das Loch ist oben! Alles bündig ausrichten und festnageln: drei Nägel pro Seite.',
      },
      {
        id: 'dach', title: 'Das Dach aufschrauben', ampel: 'gelb', tools: ['akkubohrer'], art: 'dach',
        text: 'Leg das Dach so auf, dass es vorne am weitesten übersteht, wie ein Schirm über dem Loch. Der Erwachsene bohrt zwei Löcher vor. Du drehst mit dem Akkuschrauber die Schrauben hinein, ganz langsam. Das Dach wird geschraubt, damit man es im Herbst abnehmen und den Kasten sauber machen kann.',
        adult: 'Durch das Dach in die Oberkanten der beiden Seitenwände schrauben, je eine Schraube. Mit 3 mm vorbohren, kleines Drehmoment einstellen.',
      },
      {
        id: 'aufhaengen', title: 'Der richtige Platz', ampel: 'rot', tools: [], art: 'aufhaengen-nest',
        text: 'Hängt den Nistkasten zusammen auf: 2 bis 3 Meter hoch, damit keine Katze hinkommt. Das Loch zeigt nach Osten oder Südosten, nicht in die pralle Mittagssonne. Der Kasten hängt eher etwas nach vorne geneigt, dann regnet es nicht hinein. Die beste Zeit ist der Herbst. Dann gewöhnen sich die Vögel bis zum Frühling daran.',
        adult: 'Keine Sitzstange anbringen, sie hilft nur Räubern. An Bäumen mit Aluminiumnagel oder einer Drahtschlaufe mit übergeschobenem Schlauchstück befestigen, damit der Baum nicht einwächst. Leiter sichern. Jedes Jahr im Herbst nach der Brutzeit das alte Nest herausnehmen, mit Handschuhen.',
      },
    ],
  },
];

// Abzeichen: eines pro Projekt, eines pro Werkzeug, eines für den ersten Start-Check.
// Werkzeug-Abzeichen gibt es für einen erledigten grünen oder gelben Schritt mit dem Werkzeug
// (bei roten Schritten arbeitet der Erwachsene, da übt das Kind nicht selbst).
const TOOL_BADGE_NAMES = {
  zollstock: 'Mess-Meister',
  winkel: 'Winkel-Wunder',
  zwinge: 'Festhalte-Fuchs',
  saege: 'Säge-Profi',
  schleifpapier: 'Schleif-Star',
  handbohrer: 'Kurbel-König',
  akkubohrer: 'Akku-Ass',
  hammer: 'Hammer-Held',
  leim: 'Klebe-Künstler',
};

export const BADGES = [
  { id: 'sicher', name: 'Sicher ist sicher', how: 'Mach vor einem Projekt den Start-Check.', icon: 'check' },
  { id: 'p-boot', name: 'Kapitän', how: 'Bau das Holzboot fertig.', art: 'boot' },
  { id: 'p-hotel', name: 'Bienen-Freund', how: 'Bau das Insektenhotel fertig.', art: 'hotel' },
  { id: 'p-nest', name: 'Vogel-Freund', how: 'Bau den Nistkasten fertig.', art: 'nest' },
  ...TOOLS.map(t => ({
    id: 't-' + t.id,
    name: TOOL_BADGE_NAMES[t.id],
    how: 'Arbeite in einem Projekt selbst mit: ' + t.name + '.',
    tool: t.id,
  })),
];

export const toolById = id => TOOLS.find(t => t.id === id);
export const projectById = id => PROJECTS.find(p => p.id === id);
export const badgeById = id => BADGES.find(b => b.id === id);
