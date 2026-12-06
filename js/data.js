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

// Zusätzlicher Check vor Projekten der Profi-Werkstatt (Maschinen)
export const MACHINE_CHECK_ITEMS = [
  { icon: '🧑‍🔧', text: 'Ein Erwachsener steht direkt neben mir. Er hat die Maschine geprüft und eingestellt.' },
  { icon: '🎧', text: 'Schutzbrille und Gehörschutz sind auf. Beim Schleifen auch eine Staubmaske.' },
  { icon: '🗜️', text: 'Das Holz wird immer fest eingespannt, nie mit der Hand gehalten.' },
  { icon: '🚫', text: 'Keine Handschuhe, kein Schmuck, enge Ärmel. Ich kenne den Ausschalter und warte, bis die Maschine ganz stillsteht.' },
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
  // ---- Profi-Werkstatt: Maschinen (pro: true) ----
  {
    id: 'kappsaege',
    pro: true,
    name: 'Kappsäge',
    what: 'Die Kappsäge hat ein rundes Sägeblatt, das sich sehr schnell dreht. Man klappt es von oben herunter und schneidet damit Leisten und Kanthölzer ganz gerade ab, auch schräg.',
    how: 'Die Kappsäge bedient nur der Erwachsene. Du hilfst beim Messen und Anzeichnen. Während gesägt wird, stehst du mit Schutzbrille und Gehörschutz seitlich daneben und schaust zu. Erst wenn das Blatt ganz stillsteht, nimmst du die Stücke weg.',
    careful: 'Das Sägeblatt ist so schnell, dass man es kaum sieht. Komm ihm nie mit den Händen nahe, auch nicht, wenn es sich nur noch ausdreht. Kleine Stücke können wegfliegen, deshalb ist die Schutzbrille so wichtig.',
    adult: 'Werkstück fest an den Anschlag legen und spannen, Rundholz gegen Wegrollen sichern (Spannvorrichtung oder V-Klotz). Hände mindestens so weit vom Blatt halten, wie es die Anleitung der Maschine verlangt. Blatt nach dem Schnitt unten auslaufen lassen und erst im Stillstand hochfahren. Kurze Abschnitte nie von Hand am Blatt festhalten. Für gleich lange Teile einen Längenanschlag nutzen.',
  },
  {
    id: 'bohrmaschine',
    pro: true,
    name: 'Bohrmaschine',
    what: 'Die Bohrmaschine hat ein Kabel und ist stärker als der Akkubohrer. Damit bohrst du genaue Löcher, auch dicke.',
    how: 'Das Holz ist eingespannt, darunter liegt ein Restholz. Drück mit einem Nagel eine kleine Delle auf dein Kreuz, dann rutscht der Bohrer nicht weg. Halt die Maschine mit beiden Händen und gerade wie einen Turm. Erst langsam anbohren, dann gleichmäßig weiter. Bei tiefen Löchern ziehst du den Bohrer ab und zu heraus, damit die Späne rauskommen.',
    careful: 'Schutzbrille auf, Haare zusammen, keine Handschuhe! Das Kabel liegt hinter dir, nicht vor dem Bohrer. Der Bohrer wird heiß, fass ihn nach dem Bohren nicht an. Wenn der Bohrer hakt, sofort den Schalter loslassen.',
    adult: 'Holzbohrer mit Zentrierspitze verwenden, Tiefe mit Klebeband oder Tiefenanschlag markieren. Bohrer nur bei gezogenem Stecker wechseln. Große Bohrer (Forstner- oder Lochsägen) haken leicht und reißen die Maschine herum: Diese Löcher bohrt der Erwachsene, am besten mit Bohrständer.',
  },
  {
    id: 'stichsaege',
    pro: true,
    name: 'Stichsäge',
    what: 'Die Stichsäge hat ein schmales Blatt, das ganz schnell auf und ab geht. Damit kannst du Kurven und Bögen sägen.',
    how: 'Das Holz ist so eingespannt, dass dein Strich über die Tischkante hinausschaut. Setz die Fußplatte flach aufs Holz, das Blatt berührt das Holz noch nicht. Einschalten, dann langsam am Strich entlang schieben. Nicht drücken, die Säge arbeitet von allein. Am Ende Schalter loslassen und warten, bis das Blatt stillsteht.',
    careful: 'Unter dem Brett schaut das Sägeblatt heraus: Deine Finger sind nie unter dem Holz! Beide Hände sind an der Maschine. Pass auf, dass du nicht in den Tisch oder ins Kabel sägst.',
    adult: 'Kurvensägeblatt für Holz verwenden, Pendelhub für Kurven aus. Blatt nur bei gezogenem Stecker wechseln. Bei engen Bögen vorher Entlastungsschnitte bis kurz vor die Linie sägen. Absaugung anschließen.',
  },
  {
    id: 'schwingschleifer',
    pro: true,
    name: 'Schwingschleifer',
    what: 'Der Schwingschleifer bewegt das Schleifpapier ganz schnell in kleinen Kreisen. So werden große Flächen schnell glatt.',
    how: 'Das Holz ist eingespannt. Setz den Schleifer flach auf und schalte ihn ein. Nicht drücken, sein Gewicht reicht. Führ ihn langsam hin und her, bis die ganze Fläche glatt ist. Erst grobes Papier (80), dann feines (120). Ausschalten, warten bis er stillsteht, dann absetzen.',
    careful: 'Staubmaske auf und Staubsauger anschließen, der feine Staub ist nicht gut für die Lunge. Schleif kleine Teile nie in der Hand. Fahr nicht über die Kante hinaus, sonst kippt der Schleifer und macht die Kante schief.',
    adult: 'Schleifpapier mit Klett und passender Lochung, Absaugung oder Staubsauger anschließen. Bei langem Schleifen Pausen machen: Die Vibration ist für Hände und Arme anstrengend.',
  },
  {
    id: 'kantenfraese',
    pro: true,
    name: 'Kantenfräse',
    what: 'Die Kantenfräse hat einen Fräser, der sich sehr schnell dreht. Damit macht man scharfe Kanten schön rund.',
    how: 'Die Kantenfräse bedient nur der Erwachsene. Du zeigst, welche Kanten rund werden sollen, und markierst sie mit Bleistift. Beim Fräsen stehst du mit Schutzbrille und Gehörschutz seitlich daneben. Danach schleifst du die runden Kanten glatt.',
    careful: 'Der Fräser ist unglaublich schnell und scharf. Späne fliegen herum. Fass nichts an, bis die Maschine ganz stillsteht und abgelegt ist.',
    adult: 'Abrundfräser mit Anlaufring, Radius etwa 3 bis 6 mm. Werkstück fest einspannen, kleine Teile nicht freihand fräsen. Vorschub gegen die Drehrichtung des Fräsers (Gegenlauf), erst an einem Reststück probieren. Fräser nur bei gezogenem Stecker wechseln.',
  },
  {
    id: 'gewindebuchse',
    pro: true,
    name: 'Gewindebuchse',
    what: 'Eine Gewindebuchse ist eine kleine Metallhülse mit Gewinde außen und innen. Du drehst sie ins Holz. Dann kannst du immer wieder Schrauben hinein- und herausdrehen. So kann man Sachen zusammenbauen und wieder zerlegen.',
    how: 'Zuerst wird ein Loch gebohrt, so dick und so tief, wie es auf der Packung steht. Steck den Inbusschlüssel in die Buchse. Setz sie gerade aufs Loch und dreh sie langsam hinein, bis sie genau bündig mit dem Holz ist.',
    careful: 'Die Buchse muss ganz gerade hineingehen, sonst klemmt später die Schraube. Schau von der Seite, ob sie schief steht. Nicht zu tief drehen.',
    adult: 'Bohrdurchmesser laut Hersteller, für M6 in Weichholz meist 8 mm, Tiefe etwa so lang wie die Buchse. Erst an einem Reststück probieren. Alternativ mit einer Schraube und Kontermutter eindrehen.',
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

  // ---------- Profi-Werkstatt (pro: true) ----------
  {
    id: 'kubb',
    pro: true,
    yours: 'dein Wikingerschach',
    name: 'Wikingerschach',
    level: 1,
    levelText: 'leicht',
    time: 'ca. 2 Stunden, dazu Trockenzeit',
    art: 'kubb',
    intro: 'Ein Wurfspiel für draußen, auch Kubb genannt. Zwei Teams werfen mit Stäben die Holzklötze der anderen um, zum Schluss den König. Dabei lernst du, viele Teile genau gleich lang zu machen.',
    material: [
      'Kantholz 70 × 70 mm, unbehandelt, 2 m lang (10 Klötze und der König)',
      'Rundholz 40 mm dick, 2 m lang (6 Wurfstäbe)',
      'Rundholz 20 mm dick, 2 m lang (6 Stäbe für das Spielfeld)',
      'Schleifpapier, Körnung 80 und 120, auch für den Schwingschleifer',
      'Acrylfarbe und Pinsel für die Krone',
      'Nach Wunsch: Holzöl und ein alter Lappen',
    ],
    tools: ['zollstock', 'winkel', 'zwinge', 'kappsaege', 'schwingschleifer', 'schleifpapier'],
    adult: 'Hartholz wie Buche hält länger als Fichte, ist aber schwerer zu sägen. Bei Turnieren ist der König 9 × 9 cm dick, für die Familie reicht das gleiche Kantholz wie für die Klötze.',
    steps: [
      {
        id: 'anzeichnen', title: 'Die Klötze anzeichnen', ampel: 'gruen', tools: ['zollstock', 'winkel'], art: 'messen',
        text: 'Du brauchst 10 Klötze, jeder 15 cm lang, und einen König mit 30 cm. Miss vom Ende des Kantholzes 15 cm ab und zieh mit dem Winkel einen Strich rundherum, auf alle vier Seiten. Der Erwachsene stellt an der Kappsäge einen Anschlag auf dein Maß. Dann werden alle Klötze genau gleich lang.',
        adult: 'Längenanschlag auf 15 cm einstellen und mit dem ersten Klotz prüfen. Das Ende des Kantholzes vorher gerade abschneiden.',
      },
      {
        id: 'kloetze', title: 'Klötze und König absägen', ampel: 'rot', tools: ['kappsaege'], art: 'kappen',
        text: 'Die Kappsäge bedient der Erwachsene. Du hast Schutzbrille und Gehörschutz auf und stehst seitlich daneben. Zähl mit: 10 Klötze und dann noch ein langes Stück für den König. Erst wenn das Sägeblatt ganz stillsteht, legst du die Klötze in eine Kiste.',
        adult: 'Schnitthöhe der Kappsäge prüfen: Schafft sie 70 mm nicht, das Holz nach dem ersten Schnitt drehen und von der anderen Seite fertig sägen. Kurze Klötze nie von Hand am Blatt halten.',
      },
      {
        id: 'staebe', title: 'Die Stäbe absägen', ampel: 'rot', tools: ['kappsaege'], art: 'staebe',
        text: 'Jetzt kommen die runden Stäbe dran. Vom dicken Rundholz werden 6 Wurfstäbe, jeder 30 cm lang. Vom dünnen Rundholz werden 6 Spielfeld-Stäbe, auch 30 cm lang, mit einer Spitze an einem Ende. Du misst und zeichnest an, der Erwachsene sägt.',
        adult: 'Rundholz rollt: in einer Spannvorrichtung oder einem V-Klotz sichern. Die Spitzen mit zwei schrägen Schnitten sägen, die Stäbe dafür lang genug lassen und erst danach auf Länge kappen.',
      },
      {
        id: 'schleifen', title: 'Die Flächen schleifen', ampel: 'gelb', tools: ['zwinge', 'schwingschleifer'], art: 'schwingschleifen',
        text: 'Staubmaske auf! Spann einen Klotz fest und schleif mit dem Schwingschleifer die Sägeflächen glatt. Erst mit dem groben Papier, dann mit dem feinen. Dann kommt der nächste Klotz dran. Das dauert ein bisschen, mach ruhig Pausen.',
        adult: 'Kurze Klötze am besten in einer Hobelbank oder zwischen zwei Zwingen spannen. Staubsauger anschließen.',
      },
      {
        id: 'kanten', title: 'Die Kanten brechen', ampel: 'gruen', tools: ['schleifpapier'], art: 'schleifen',
        text: 'Mit dem Schleifpapier in der Hand machst du alle Kanten ein bisschen rund. Das nennt man Kanten brechen. Bei den Wurfstäben schleifst du die Enden schön rund. So holt sich beim Spielen niemand einen Splitter.',
      },
      {
        id: 'krone', title: 'Der König bekommt eine Krone', ampel: 'gruen', tools: [], art: 'krone',
        text: 'Mal dem König oben eine Krone auf, rundherum auf alle vier Seiten. Du kannst auch die Spitzen der Spielfeld-Stäbe bunt anmalen, dann findet man sie im Gras besser. Jetzt muss die Farbe trocknen.',
        adult: 'Acrylfarbe ist nach dem Trocknen wasserfest. Pinsel gleich mit Wasser auswaschen.',
      },
      {
        id: 'oelen', title: 'Das Holz schützen', ampel: 'gelb', tools: [], art: 'oelen',
        text: 'Wenn ihr wollt, ölt ihr die Teile ein. Dann hält das Holz länger, wenn es mal nass wird. Reib das Öl mit einem Lappen dünn ein. Was nach einer Viertelstunde nicht eingezogen ist, wischst du ab. Danach Hände waschen.',
        adult: 'Wichtig: Mit Leinöl oder Holzöl getränkte Lappen können sich beim Trocknen von selbst entzünden. Lappen ausgebreitet im Freien trocknen lassen oder in einem verschlossenen Glas mit Wasser entsorgen. Öl nach Herstellerangabe trocknen lassen.',
      },
      {
        id: 'spielen', title: 'Auf geht’s, Wikinger!', ampel: 'gruen', tools: [], art: 'kubb-feld',
        text: 'Steckt mit den 6 Stäben ein Spielfeld ab: 5 Meter breit und 8 Meter lang, mit je einem Stab an den Ecken und in der Mitte der langen Seiten. Auf jede kurze Seite stellt ihr 5 Klötze, der König steht in der Mitte. Ihr werft abwechselnd die Stäbe auf die Klötze der anderen. Geworfen wird von unten, der Stab dreht sich dabei von oben nach unten, nie quer wie ein Propeller. Wer zuerst alle Klötze der anderen und dann den König umwirft, gewinnt. Wichtig: Wenn geworfen wird, steht niemand im Spielfeld.',
        adult: 'Das sind vereinfachte Regeln. Nach den vollständigen Regeln werden umgeworfene Klötze ins gegnerische Feld zurückgeworfen und dort aufgestellt, und wer den König zu früh umwirft, hat verloren. Die Regeln finden sich leicht unter „Kubb Regeln“.',
      },
    ],
  },
  {
    id: 'trage',
    pro: true,
    yours: 'deine Werkzeugtrage',
    name: 'Werkzeugtrage',
    level: 2,
    levelText: 'mittel',
    time: 'ca. 3 Stunden, gut auf zwei Tage verteilt',
    art: 'trage',
    intro: 'Eine offene Kiste mit Griff für dein eigenes Werkzeug. Du sägst Bögen mit der Stichsäge, leimst und schraubst eine richtige Kiste zusammen.',
    material: [
      'Multiplex 15 mm, am besten im Baumarkt zuschneiden lassen:',
      '• 1 Boden 37 × 20 cm',
      '• 2 Seitenteile 40 × 10 cm',
      '• 2 Kopfteile 20 × 25 cm',
      '1 Rundstab aus Buche, 25 mm dick, mindestens 45 cm lang (der Griff)',
      '20 Holzschrauben 3,5 × 35 mm mit Senkkopf',
      'Holzleim',
      'Schleifpapier, Körnung 80 und 120',
      'Ein runder Deckel oder Teller, etwa 16 cm groß (zum Anzeichnen)',
    ],
    tools: ['zollstock', 'winkel', 'zwinge', 'kappsaege', 'stichsaege', 'bohrmaschine', 'schwingschleifer', 'kantenfraese', 'akkubohrer', 'leim', 'schleifpapier'],
    adult: 'Für das Griffloch ein Forstnerbohrer 25 mm. Für die Schrauben ein Holzbohrer 2,5 mm, einer mit 4 mm und ein Kegelsenker. Wer keine Kappsäge hat, lässt den Rundstab im Baumarkt kürzen.',
    steps: [
      {
        id: 'teile', title: 'Die Teile ordnen', ampel: 'gruen', tools: ['zollstock'], art: 'teile',
        text: 'Leg alle Platten vor dich und miss nach: Welche ist der Boden, welche sind die Seitenteile, welche die Kopfteile? Schreib mit Bleistift auf jedes Teil, was es wird. Auf die Innenseite, dann sieht man es später nicht.',
      },
      {
        id: 'stab', title: 'Den Griff absägen', ampel: 'rot', tools: ['kappsaege'], art: 'kappen',
        text: 'Miss am Rundstab 40 cm ab und mach einen Strich rundherum. Der Erwachsene sägt ihn mit der Kappsäge ab. Du hast Schutzbrille und Gehörschutz auf und stehst seitlich daneben.',
        adult: 'Rundstab gegen Wegrollen sichern.',
      },
      {
        id: 'bogen-zeichnen', title: 'Bögen und Griffloch anzeichnen', ampel: 'gruen', tools: ['zollstock', 'winkel'], art: 'teller',
        text: 'Nimm ein Kopfteil, die schmale Seite zeigt nach oben. Leg den runden Deckel in eine obere Ecke, so dass er beide Kanten berührt, und fahr den Bogen mit dem Bleistift nach. Genauso in der anderen oberen Ecke. Jetzt suchst du die Mitte: bei 10 cm. Miss von oben 4 cm nach unten und mach dort ein Kreuz. Da kommt der Griff hin. Dann das zweite Kopfteil genauso.',
      },
      {
        id: 'bogen-saegen', title: 'Die Bögen sägen', ampel: 'gelb', tools: ['zwinge', 'stichsaege'], art: 'stichsaegen',
        text: 'Schutzbrille und Gehörschutz auf! Spann das Kopfteil so fest, dass der Bogen über die Tischkante schaut. Setz die Stichsäge an, schalte sie ein und säg langsam am Bogen entlang. Säg lieber knapp neben dem Strich, den Rest schleifst du weg. Deine Finger sind nie unter dem Holz!',
        adult: 'Direkt neben dem Kind stehen. Bei Bedarf das Werkstück zwischendurch umspannen, damit die Säge nicht über die Zwinge fährt.',
      },
      {
        id: 'griffloch', title: 'Das Griffloch bohren', ampel: 'rot', tools: ['zwinge', 'bohrmaschine'], art: 'griffloch',
        text: 'Für das große Loch braucht man einen besonderen Bohrer, der stark zieht. Das macht der Erwachsene. Du setzt die Schutzbrille auf und schaust zu. Probiert danach, ob der Rundstab durch das Loch passt.',
        adult: 'Forstnerbohrer 25 mm, niedrige Drehzahl, am besten im Bohrständer. Restholz unterlegen, damit es auf der Rückseite nicht ausreißt. Vorher an einem Reststück prüfen, ob der Stab stramm passt.',
      },
      {
        id: 'schleifen', title: 'Alle Teile schleifen', ampel: 'gelb', tools: ['zwinge', 'schwingschleifer'], art: 'schwingschleifen',
        text: 'Staubmaske auf! Schleif mit dem Schwingschleifer alle Flächen glatt, bevor die Kiste zusammengebaut wird. Dann kommst du noch überall gut hin. Die Bögen schleifst du mit Schleifpapier in der Hand nach, bis sie schön rund sind.',
      },
      {
        id: 'kasten', title: 'Die Seiten anschrauben', ampel: 'gelb', tools: ['zwinge', 'leim', 'akkubohrer'], art: 'schrauben',
        text: 'Stell beide Kopfteile hochkant hin. Leg ein Seitenteil davor, unten und an den Enden bündig. Der Erwachsene hält alles fest. Bohr durch das Seitenteil in jedes Kopfteil zwei Löcher vor. Dann Leim zwischen die Teile und mit dem Akkubohrer die Schrauben langsam hineindrehen. Danach das zweite Seitenteil auf der anderen Seite.',
        adult: 'Im Seitenteil mit 4 mm durchbohren und ansenken, in der Kante des Kopfteils mit 2,5 mm vorbohren. Multiplex-Kanten spalten sonst. Schrauben mindestens 2 cm von Ecken entfernt. Kleines Drehmoment einstellen.',
      },
      {
        id: 'boden', title: 'Den Boden einsetzen', ampel: 'gelb', tools: ['leim', 'akkubohrer'], art: 'schrauben',
        text: 'Leg die Kiste auf den Kopf. Gib Leim an die Kanten vom Boden und schieb ihn hinein, so dass er unten bündig ist. Jetzt bohrst du wieder vor und schraubst ihn fest: drei Schrauben durch jedes Seitenteil, zwei durch jedes Kopfteil.',
        adult: 'Gleich vorbohren wie im Schritt davor. Herausquellenden Leim innen sofort mit einem feuchten Lappen abwischen.',
      },
      {
        id: 'fraesen', title: 'Die Kanten abrunden', ampel: 'rot', tools: ['kantenfraese'], art: 'fraesen',
        text: 'Zeig dem Erwachsenen, welche Kanten rund werden sollen: alle Außenkanten und der obere Rand. Er fräst sie mit der Kantenfräse. Du hast Schutzbrille und Gehörschutz auf und stehst seitlich mit Abstand daneben.',
        adult: 'Abrundfräser mit Anlaufring, Radius 3 bis 6 mm. Kiste sicher einspannen. Erst an einem Reststück probieren.',
      },
      {
        id: 'nachschleifen', title: 'Die runden Kanten glätten', ampel: 'gruen', tools: ['schleifpapier'], art: 'schleifen',
        text: 'Nach dem Fräsen sind die Kanten noch etwas rau. Schleif sie mit feinem Schleifpapier in der Hand glatt. Fühl mal: Ist alles schön weich?',
      },
      {
        id: 'griff', title: 'Den Griff einsetzen', ampel: 'gruen', tools: ['leim'], art: 'griff',
        text: 'Schieb den Rundstab durch beide Löcher, bis er an beiden Seiten bündig ist. Zieh ihn ein Stück zurück, gib etwas Leim auf den Stab und schieb ihn wieder hinein. Was herausquillt, wischst du gleich weg. Jetzt muss der Leim trocknen.',
      },
      {
        id: 'einraeumen', title: 'Einräumen!', ampel: 'gruen', tools: [], art: 'trage',
        text: 'Morgen ist der Leim fest. Dann räumst du dein Werkzeug ein: Zollstock, Bleistift, Winkel, Schleifklotz … Jetzt hast du deine eigene Werkzeugkiste, die du selbst gebaut hast!',
        adult: 'Nicht zu schwer beladen. Wer mag, ölt die Trage oder lässt sie natur.',
      },
    ],
  },
  {
    id: 'katapult',
    pro: true,
    yours: 'dein Katapult',
    name: 'Katapult',
    level: 3,
    levelText: 'anspruchsvoll',
    time: 'ca. 4 Stunden, gut auf zwei Tage verteilt',
    art: 'katapult',
    intro: 'Ein Katapult, das weiche Bälle durchs Zimmer schleudert. Mit Gewindebuchsen kannst du es zerlegen und wieder zusammenschrauben. Hier kommt alles zusammen, was du kannst.',
    material: [
      'Multiplex 15 mm, am besten im Baumarkt zuschneiden lassen:',
      '• 1 Grundplatte 40 × 20 cm',
      '• 2 Seitenwangen 20 × 25 cm',
      '• 1 Wurfarm 35 × 4 cm',
      'Kantholz 45 × 45 mm, 50 cm lang (zwei Leisten und ein Klotz)',
      'Rundstab aus Buche, 10 mm dick, 1 m lang (Achse und Anschlag)',
      '4 Gewindebuchsen M6 mit Innensechskant (Einschraubmuttern)',
      '4 Inbusschrauben M6 × 30 mm mit Unterlegscheiben',
      '4 Holzschrauben 4 × 50 mm',
      '1 kleine Ösenschraube',
      'Der Deckel von einem Schraubglas und eine kurze Schraube 3,5 × 12 mm',
      'Ein paar Einmach- oder Haushaltsgummis',
      'Holzleim, Schleifpapier 80 und 120',
      'Weiche Geschosse: Pompons, Papierkugeln oder Schaumstoffbälle',
    ],
    tools: ['zollstock', 'winkel', 'zwinge', 'kappsaege', 'stichsaege', 'bohrmaschine', 'kantenfraese', 'schwingschleifer', 'akkubohrer', 'gewindebuchse', 'leim', 'schleifpapier'],
    adult: 'Holzbohrer 10 mm, 12 mm, 7 mm, 6 mm, 3 mm und den Bohrer für die Gewindebuchsen (meist 8 mm, siehe Packung). Ein Inbusschlüssel passend zu Buchsen und Schrauben. Das Katapult ist ein Spielzeug für weiche Geschosse, nichts Hartes hineinlegen.',
    steps: [
      {
        id: 'teile', title: 'Die Teile ordnen', ampel: 'gruen', tools: ['zollstock'], art: 'teile',
        text: 'Leg alle Platten vor dich und miss nach: Grundplatte, zwei Seitenwangen und der lange, schmale Wurfarm. Schreib mit Bleistift auf jedes Teil, was es wird.',
      },
      {
        id: 'kappen', title: 'Kantholz und Stäbe absägen', ampel: 'rot', tools: ['kappsaege'], art: 'kappen',
        text: 'Du misst und zeichnest an: Vom Kantholz zwei Leisten mit je 20 cm und einen Klotz mit 5 cm. Vom Rundstab zwei Stäbe mit je 26 cm. Der Erwachsene sägt mit der Kappsäge. Du hast Schutzbrille und Gehörschutz auf und stehst seitlich daneben.',
        adult: 'Den 5-cm-Klotz nicht als kurzes Reststück von Hand halten: zuerst vom langen Stück absägen, solange man es sicher spannen kann. Dünnen Rundstab gegen Wegrollen sichern.',
      },
      {
        id: 'wangen-zeichnen', title: 'Die Seitenwangen anzeichnen', ampel: 'gruen', tools: ['zollstock', 'winkel'], art: 'wangen',
        text: 'Leg eine Seitenwange hochkant vor dich, die lange Seite ist 25 cm hoch. Schreib links unten „hinten“ drauf. Oben an beiden Ecken misst du 4 cm nach unten und 4 cm zur Seite und verbindest die Punkte: Diese Ecken werden abgesägt. Dann kommen vier Kreuze, immer von hinten und von unten gemessen. Achse: 5 cm von hinten, 10 cm von unten. Anschlag: 9 cm von hinten, 21 cm von unten. Zwei Schrauben: 4 cm von unten, einmal 5 cm und einmal 15 cm von hinten.',
        adult: 'Nur eine Wange anzeichnen. Beide Wangen werden deckungsgleich aufeinandergelegt und zusammen gesägt und gebohrt, dann passen sie sicher.',
      },
      {
        id: 'wangen-saegen', title: 'Die Ecken absägen', ampel: 'gelb', tools: ['zwinge', 'stichsaege'], art: 'stichsaegen',
        text: 'Schutzbrille und Gehörschutz auf! Leg beide Wangen genau aufeinander, die angezeichnete oben. Spann sie zusammen fest, so dass die Ecke über die Tischkante schaut. Säg mit der Stichsäge langsam am Strich entlang. Dann umspannen und die zweite Ecke.',
        adult: 'Die zwei Platten mit zwei Zwingen verbinden, damit nichts verrutscht. 30 mm Multiplex braucht ein ausreichend langes Sägeblatt.',
      },
      {
        id: 'wangen-bohren', title: 'Die Löcher in die Wangen bohren', ampel: 'gelb', tools: ['zwinge', 'bohrmaschine'], art: 'wangen-bohren',
        text: 'Die Wangen bleiben zusammengespannt, darunter liegt ein Restholz. Bohr an den Kreuzen von Achse und Anschlag mit dem 10-mm-Bohrer durch beide Wangen. An den beiden Schrauben-Kreuzen mit dem 7-mm-Bohrer. Halt die Bohrmaschine ganz gerade, sonst passen die Löcher nicht.',
        adult: 'Direkt daneben stehen und auf senkrechtes Bohren achten, ein Bohrständer hilft. Die Rundstäbe sollen in den 10-mm-Löchern stramm sitzen.',
      },
      {
        id: 'arm', title: 'Den Wurfarm bohren', ampel: 'gelb', tools: ['zwinge', 'bohrmaschine', 'schleifpapier'], art: 'arm',
        text: 'Spann den Wurfarm flach fest. Miss vom unteren Ende 3 cm ab, genau in der Mitte: Hier kommt ein 12-mm-Loch für die Achse. Bei 22 cm ein 6-mm-Loch für die Gummis. Danach schleifst du das obere Ende schön rund.',
        adult: 'Das Achsloch ist größer als der Rundstab, damit sich der Arm leicht dreht.',
      },
      {
        id: 'fraesen', title: 'Die Kanten abrunden', ampel: 'rot', tools: ['kantenfraese'], art: 'fraesen',
        text: 'Zeig dem Erwachsenen die Kanten, die rund werden sollen: die äußeren Kanten der Wangen und der Grundplatte. Er fräst sie mit der Kantenfräse. Du stehst mit Schutzbrille und Gehörschutz seitlich mit Abstand daneben.',
        adult: 'Den schmalen Wurfarm nicht fräsen, nur von Hand schleifen. Die Unterkanten der Wangen und die Kanten, an denen Leisten anliegen, bleiben gerade.',
      },
      {
        id: 'schleifen', title: 'Alle Teile schleifen', ampel: 'gelb', tools: ['zwinge', 'schwingschleifer', 'schleifpapier'], art: 'schwingschleifen',
        text: 'Staubmaske auf! Schleif die großen Flächen mit dem Schwingschleifer glatt. Die Kanten und den Wurfarm schleifst du mit Schleifpapier in der Hand.',
      },
      {
        id: 'leisten', title: 'Leisten und Klotz aufleimen', ampel: 'gelb', tools: ['zwinge', 'leim', 'akkubohrer'], art: 'leisten',
        text: 'Leg die beiden Leisten auf die Grundplatte, hinten und an den langen Kanten bündig. Den Klotz legst du vorne in die Mitte, 5 cm vom Rand. Zeichne rundherum an. Dann Leim drunter, mit Zwingen festhalten und von unten durch die Grundplatte schrauben: zwei Schrauben pro Leiste, eine für den Klotz.',
        adult: 'Von unten mit 4 mm durch die Platte bohren und ansenken, in die Leisten mit 3 mm vorbohren. Die Schrauben mittig in die Leisten setzen, dann liegen sie tiefer im Holz als die Gewindebuchsen und stören sie nicht.',
      },
      {
        id: 'buchsen', title: 'Die Gewindebuchsen eindrehen', ampel: 'gelb', tools: ['zwinge', 'bohrmaschine', 'gewindebuchse'], art: 'buchse',
        text: 'Halt eine Wange an ihre Leiste: unten und hinten bündig, „hinten“ zeigt nach hinten. Der Erwachsene spannt sie fest. Steck den 7-mm-Bohrer durch die Löcher und dreh ihn von Hand, bis er eine Markierung in der Leiste macht. Wange abnehmen, an den Markierungen für die Buchsen bohren und die Gewindebuchsen mit dem Inbusschlüssel gerade eindrehen. Dann die andere Seite.',
        adult: 'Bohrer und Tiefe laut Packung der Buchsen, meist 8 mm. Tiefe mit Klebeband am Bohrer markieren. Buchsen bündig oder knapp unter der Oberfläche eindrehen.',
      },
      {
        id: 'zusammenbauen', title: 'Das Katapult zusammenschrauben', ampel: 'gruen', tools: ['gewindebuchse'], art: 'katapult-bau',
        text: 'Schraub eine Wange mit zwei Inbusschrauben an. Steck den Achsstab durch die Wange, dann durch den Wurfarm und dann durch die zweite Wange, und schraub diese auch fest. Zum Schluss steckst du den Anschlag-Stab oben durch beide Wangen. Wackelt der Arm hin und her? Dann sitzt er richtig.',
        adult: 'Rutscht der Arm seitlich, je ein kurzes Stück Gartenschlauch links und rechts auf die Achse schieben. Ist ein Stab zu locker, etwas Klebeband herumwickeln.',
      },
      {
        id: 'gummis', title: 'Becher und Gummis', ampel: 'gelb', tools: ['akkubohrer'], art: 'katapult',
        text: 'Schraub den Glasdeckel oben auf die Rückseite vom Wurfarm, das ist dein Wurfbecher. Dreh die Ösenschraube von Hand oben in den Klotz. Dann fädelst du die Gummis durch das kleine Loch im Arm und hängst sie in die Öse ein. Der Arm soll vom Gummi leicht gegen den Anschlag gezogen werden.',
        adult: 'In den Deckel vorher mit einem Metallbohrer ein Loch bohren, Grat entfernen. Für die Ösenschraube mit 3 mm vorbohren. Lieber mit wenig Gummi anfangen und langsam steigern.',
      },
      {
        id: 'probeschuss', title: 'Feuer frei!', ampel: 'gruen', tools: [], art: 'probeschuss',
        text: 'Leg einen Pompon in den Becher. Zieh den Arm nach hinten und lass ihn los: Schwupp! Die Regeln für Katapult-Meister: Nur weiche Sachen verschießen. Nie auf Menschen oder Tiere zielen. Vor dem Katapult steht niemand, wenn du spannst. Finger weg vom Anschlag, wenn der Arm losschnellt. Baut euch Ziele aus Pappbechern!',
        adult: 'Schnellt der Arm zu heftig, Gummis wegnehmen. Zum Wegräumen Wangen abschrauben: So zeigt sich, wofür die Gewindebuchsen gut sind.',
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
  // Kappsäge und Kantenfräse fehlen absichtlich: Sie bedient nur der Erwachsene.
  bohrmaschine: 'Bohr-Boss',
  stichsaege: 'Kurven-Künstler',
  schwingschleifer: 'Glatt-Macher',
  gewindebuchse: 'Gewinde-Genie',
};

export const BADGES = [
  { id: 'sicher', name: 'Sicher ist sicher', how: 'Mach vor einem Projekt den Start-Check.', icon: 'check' },
  { id: 'maschinen', name: 'Maschinen-Profi', how: 'Mach in der Profi-Werkstatt den Maschinen-Check.', art: 'hugo-profi' },
  { id: 'p-boot', name: 'Kapitän', how: 'Bau das Holzboot fertig.', art: 'boot' },
  { id: 'p-hotel', name: 'Bienen-Freund', how: 'Bau das Insektenhotel fertig.', art: 'hotel' },
  { id: 'p-nest', name: 'Vogel-Freund', how: 'Bau den Nistkasten fertig.', art: 'nest' },
  { id: 'p-kubb', name: 'Wikinger', how: 'Bau das Wikingerschach fertig.', art: 'kubb' },
  { id: 'p-trage', name: 'Werkzeug-Meister', how: 'Bau die Werkzeugtrage fertig.', art: 'trage' },
  { id: 'p-katapult', name: 'Burg-Baumeister', how: 'Bau das Katapult fertig.', art: 'katapult' },
  ...TOOLS.filter(t => TOOL_BADGE_NAMES[t.id]).map(t => ({
    id: 't-' + t.id,
    name: TOOL_BADGE_NAMES[t.id],
    how: 'Arbeite in einem Projekt selbst mit: ' + t.name + '.',
    tool: t.id,
  })),
];

export const toolById = id => TOOLS.find(t => t.id === id);
export const projectById = id => PROJECTS.find(p => p.id === id);
export const badgeById = id => BADGES.find(b => b.id === id);
