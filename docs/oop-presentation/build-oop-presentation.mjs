import pptxgen from 'pptxgenjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = __dirname;
const W = 13.333;
const H = 7.5;
const FONT = 'Arial';
const SHAPE = new pptxgen().ShapeType;
const MONO = 'Courier New';
const C = {
  white: 'FFFFFF',
  ink: '111827',
  muted: '556171',
  faint: '8792A2',
  line: 'D7E0EB',
  surface: 'F5F8FC',
  surfaceStrong: 'EDF4FB',
  accent: '1D4F91',
  accentStrong: '123E73',
  accentSoft: 'E7F0FB',
  codeBg: '0F172A',
  codeLine: '1E2D46',
  codeText: 'EEF4FB',
  codeMuted: '98A6B8',
  codeKeyword: '8FC7FF',
  codeString: '99E2BD',
};

const decks = {
  sk: {
    lang: 'sk-SK',
    file: 'OOP-v-Pythone.sk.pptx',
    title: 'Objektovo orientované programovanie v Pythone',
    slides: [
      {
        section: 'OOP · ÚVOD',
        title: 'Objektovo orientované\nprogramovanie v Pythone',
        subtitle: 'Od tried a objektov k spolupráci v malej knižničnej aplikácii',
        notes: 'Na úvod vysvetlite, že cieľom nie je prejsť iba syntax tried. Ukážeme si, ako objektový návrh pomáha spojiť údaje a operácie do zrozumiteľnej malej aplikácie. Ako spoločný príklad budeme používať knižničný systém z webovej OOP stránky. Počas prezentácie sa budeme vracať k tým istým názvom tried a metód, ktoré študenti nájdu aj v materiáli na webe.',
      },
      {
        section: 'PROBLÉM',
        title: 'OOP dáva spoločné miesto údajom aj pravidlám',
        notes: 'Predstavte si aplikáciu, ktorá eviduje knihy, čitateľov a výpožičky. Bez jasného modelu sa údaje môžu rozptýliť medzi zoznamy a pravidlá medzi viaceré funkcie alebo menu. Pri každej novej operácii potom musíme pamätať na rovnaké kontroly. OOP ponúka spôsob, ako súvisiace údaje a správanie zoskupiť podľa zodpovednosti. Opýtajte sa: kam by malo patriť pravidlo, že jednu knihu nemožno požičať dvom čitateľom súčasne?',
      },
      {
        section: 'ZÁKLADNÝ POJEM',
        title: 'Trieda opisuje typ; objekt nesie konkrétne hodnoty',
        notes: 'Trieda je definícia spoločnej štruktúry a správania. Objekt, presnejšie inštancia, je konkrétna vytvorená hodnota tejto triedy. Dve inštancie môžu mať rovnaký typ, ale odlišné vlastné údaje. Na diagrame je Student trieda a student_a či student_b sú samostatné objekty. Zdôraznite, že premenné odkazujú na objekty; nejde o dve kópie definície triedy.',
      },
      {
        section: 'ATRIBÚTY',
        title: 'Atribúty predstavujú stav objektu',
        notes: 'Atribúty uchovávajú údaje objektu. V príklade má Anna vlastné meno a Peter má vlastné meno, preto ide o atribúty inštancie uložené cez self. Hodnota school je definovaná priamo v triede a je spoločná, pokiaľ ju inštancia neprekryje. Upozornite, že meniteľné hodnoty, napríklad zoznamy, sa nemajú bez rozmyslu zdieľať ako atribúty triedy.',
      },
      {
        section: 'METÓDY',
        title: 'Metóda sprístupňuje správanie konkrétneho objektu',
        notes: 'Metóda je funkcia definovaná v triede. Bežná inštančná metóda prijíma self, takže pracuje s konkrétnou inštanciou a jej stavom. Pri counter.increment() Python odovzdá objekt counter automaticky ako self. Prejdite dva kroky increment(): hodnota sa zmení zo 4 na 6. Metóda current_value() stav iba sprístupní; reset() ho zmení späť na nulu.',
      },
      {
        section: 'INICIALIZÁCIA',
        title: '__init__ nastaví objekt do počiatočného stavu',
        notes: 'Pri vytváraní objektu Python najprv vytvorí inštanciu a potom zavolá __init__, aby nastavil jej počiatočný stav. self odkazuje na práve inicializovaný objekt. Pri volaní User("sofia") parameter self ručne nepíšeme. Pre presnosť doplňte, že __init__ sa v úvode často označuje ako konštruktor, ale technicky je to inicializačná metóda; samotnú inštanciu vytvára __new__.',
      },
      {
        section: 'SPOLUPRÁCA',
        title: 'Objekty spolupracujú cez malé verejné rozhrania',
        notes: 'Väčšina reálnych programov pozostáva z objektov, ktoré si odovzdávajú údaje cez metódy. V príklade Course nepristupuje k interným detailom triedy Student. Dostane hotový objekt a uloží ho do svojej kolekcie. Takto sa zodpovednosti rozdeľujú a triedy nemusia poznať vnútornú implementáciu ostatných. Uveďte, že toto je základ spolupráce objektov aj v knižničnom projekte.',
      },
      {
        section: 'KOMPOZÍCIA',
        title: 'Kompozícia vyjadruje vzťah „má“ (has-a)',
        notes: 'Library má kolekcie kníh, čitateľov a aktívnych výpožičiek. Ide o vzťah has-a: knižnica používa a spravuje objekty, ktoré majú vlastné zodpovednosti. Loan prepája knihu a čitateľa pomocou identifikátorov book_id a member_id. Dôležité je, že kompozícia nie je dedičnosť. Library nie je Book ani Member; koordinuje ich spoluprácu.',
      },
      {
        section: 'DEDIČNOSŤ',
        title: 'Dedičnosť vyjadruje vzťah „je typom“ (is-a)',
        notes: 'Member je špecializovaný typ Person, preto tu dedičnosť dáva zmysel. Member preberá inicializáciu mena a metódu display_name(), pridáva member_id a metódu môže prepísať. super() umožní nadviazať na ďalšiu implementáciu podľa poradia vyhľadávania metód. Zdôraznite, že dedičnosť je vhodná pri skutočnom vzťahu is-a, nie iba preto, aby sme zdieľali pár riadkov kódu.',
      },
      {
        section: 'PRAKTICKÝ PRÍKLAD',
        title: 'V knižničnom projekte má každá trieda jasnú zodpovednosť',
        notes: 'Teraz spojte základné pojmy do jednej architektúry. Person a Member predstavujú dedičnosť. Book a Loan sú dátové objekty. Library vytvára a spravuje objekty domény a drží pravidlá výpožičiek. JsonLibraryStorage je oddelená od doménovej logiky a rieši len čítanie a zápis JSON. Vďaka tomu nemusí používateľské menu poznať vnútornú štruktúru slovníkov v Library.',
      },
      {
        section: 'TOK PROGRAMU A DÁTA',
        title: 'Výpožička sa overí v Library a uloží do JSON',
        notes: 'Prejdite celý tok. Používateľ zadá ID knihy a čitateľa. Menu odovzdá hodnoty metóde Library.borrow_book(). Tá overí existenciu knihy, existenciu čitateľa a to, či kniha už nie je požičaná. Až potom vytvorí Loan. JsonLibraryStorage následne uloží stav do UTF-8 JSON súboru. Po ďalšom spustení sa údaje načítajú späť. Pravidlá teda patria do Library, nie do menu ani do úložiska.',
      },
      {
        section: 'ZHRNUTIE',
        title: 'Dobrý OOP návrh rozdeľuje zodpovednosti',
        notes: 'Zhrňte tri rozhodnutia. Trieda definuje typ a objekt je konkrétna inštancia. Kompozíciu volíme, keď objekt obsahuje alebo používa ďalšie objekty. Dedičnosť volíme, keď podtrieda naozaj je špecializovaným typom rodičovskej triedy. Vyzvite študentov, aby otvorili stránku Ukážkový OOP projekt, stiahli oop-library-project.py a sledovali, kde sa tieto princípy prejavujú v spustiteľnej aplikácii.',
      },
    ],
  },
  en: {
    lang: 'en-US',
    file: 'OOP-in-Python.en.pptx',
    title: 'Object-Oriented Programming in Python',
    slides: [
      {
        section: 'OOP · INTRODUCTION',
        title: 'Object-oriented\nprogramming in Python',
        subtitle: 'From classes and objects to collaboration in a small library application',
        notes: 'Start by explaining that the goal is not only to cover class syntax. We will see how an object-oriented design brings data and operations together into a small, understandable application. The library system from the OOP website will be our running example. We will use the same class and method names students can find in the online material.',
      },
      {
        section: 'THE PROBLEM',
        title: 'OOP gives data and rules a shared place',
        notes: 'Imagine an application that tracks books, members and loans. Without a clear model, data can be scattered across lists and rules can be spread across functions or menu handlers. Every new operation then has to remember the same checks. OOP offers a way to group related data and behavior by responsibility. Ask the audience: where should the rule live that prevents one book from being borrowed by two members at the same time?',
      },
      {
        section: 'CORE CONCEPT',
        title: 'A class describes a type; an object holds concrete values',
        notes: 'A class defines shared structure and behavior. An object, more precisely an instance, is a concrete value created from that class. Two instances can have the same type but different individual data. In the diagram, Student is the class and student_a and student_b are separate objects. Emphasize that variables refer to objects; they are not copies of the class definition.',
      },
      {
        section: 'ATTRIBUTES',
        title: 'Attributes represent an object’s state',
        notes: 'Attributes store an object’s data. Anna has her own name and Peter has his own name, so these are instance attributes assigned through self. The school value is defined in the class body and is shared unless an instance shadows it. Warn students not to share mutable values such as lists as class attributes unless that shared behavior is intentional.',
      },
      {
        section: 'METHODS',
        title: 'A method exposes the behavior of a specific object',
        notes: 'A method is a function defined in a class. A regular instance method receives self, so it can work with the particular instance and its state. In counter.increment(), Python passes the counter object as self automatically. Walk through two increment calls: the value changes from 4 to 6. current_value() exposes the value, while reset() changes it back to zero.',
      },
      {
        section: 'INITIALIZATION',
        title: '__init__ sets the object’s initial state',
        notes: 'When an object is created, Python first creates the instance and then calls __init__ to initialize its state. self refers to the instance being initialized. When calling User("sofia"), we do not pass self manually. For precision, mention that __init__ is often called a constructor in introductory material, but technically it is the initializer; __new__ is responsible for creating the instance.',
      },
      {
        section: 'COLLABORATION',
        title: 'Objects collaborate through small public interfaces',
        notes: 'Most real programs consist of objects that pass information through methods. In this example, Course does not need to know the internal details of Student. It receives a ready-made object and stores it in its collection. This divides responsibilities and reduces the need for classes to know each other’s implementation. This is the same idea used by the library project.',
      },
      {
        section: 'COMPOSITION',
        title: 'Composition expresses a “has-a” relationship',
        notes: 'A Library has collections of books, members and active loans. This is a has-a relationship: the library uses and manages objects that have their own responsibilities. Loan connects a book and a member through the book_id and member_id identifiers. Composition is not inheritance. A Library is neither a Book nor a Member; it coordinates their collaboration.',
      },
      {
        section: 'INHERITANCE',
        title: 'Inheritance expresses an “is-a” relationship',
        notes: 'Member is a specialized kind of Person, so inheritance makes sense here. Member reuses name initialization and display_name(), adds member_id and can override the method. super() lets the subclass continue with the next implementation according to the method resolution order. Emphasize that inheritance should model a genuine is-a relationship, not merely share a few lines of code.',
      },
      {
        section: 'PRACTICAL EXAMPLE',
        title: 'Each class has a clear responsibility in the library project',
        notes: 'Now connect the core concepts in one architecture. Person and Member demonstrate inheritance. Book and Loan are data objects. Library creates and manages domain objects and owns the loan rules. JsonLibraryStorage is kept separate from domain logic and handles only JSON reading and writing. This means the command-line menu does not need to know the internal dictionary structure inside Library.',
      },
      {
        section: 'PROGRAM FLOW AND DATA',
        title: 'Library validates a loan and the state is saved as JSON',
        notes: 'Walk through the complete flow. The user enters a book ID and a member ID. The menu passes those values to Library.borrow_book(). It checks that the book exists, the member exists and the book is not already borrowed. Only then does it create a Loan. JsonLibraryStorage then saves the state to a UTF-8 JSON file. On the next run, the data is loaded again. Business rules belong in Library, not in the menu or storage layer.',
      },
      {
        section: 'SUMMARY',
        title: 'A good OOP design separates responsibilities',
        notes: 'Summarize three design decisions. A class defines a type and an object is a concrete instance. Choose composition when an object contains or uses other objects. Choose inheritance when a subclass genuinely is a specialized form of its parent. Invite students to open the OOP Project Example page, download oop-library-project.py and identify where these principles appear in the runnable application.',
      },
    ],
  },
};

function rect(slide, x, y, w, h, fill = C.surface, line = C.line, width = 1) {
  slide.addShape(SHAPE.rect, {
    x, y, w, h,
    fill: { color: fill },
    line: { color: line, width },
  });
}
function rule(slide, x1, y1, x2, y2, color = C.line, width = 1) {
  slide.addShape(SHAPE.line, {
    x: x1, y: y1, w: x2 - x1, h: y2 - y1,
    line: { color, width, beginArrowType: 'none', endArrowType: 'none' },
  });
}
function txt(slide, value, x, y, w, h, opts = {}) {
  const defaults = {
    x, y, w, h,
    fontFace: opts.fontFace ?? FONT,
    fontSize: opts.fontSize ?? 16,
    color: opts.color ?? C.ink,
    bold: opts.bold ?? false,
    margin: opts.margin ?? 0,
    breakLine: false,
    valign: opts.valign ?? 'mid',
    align: opts.align ?? 'left',
    fit: opts.fit ?? 'shrink',
    paraSpaceAfterPt: opts.paraSpaceAfterPt ?? 0,
    charSpacing: opts.charSpacing ?? 0,
    italic: opts.italic ?? false,
    transparency: opts.transparency,
    isTextBox: true,
  };
  Object.keys(defaults).forEach((key) => defaults[key] === undefined && delete defaults[key]);
  slide.addText(value, defaults);
}
function node(slide, x, y, w, h, title, detail, opts = {}) {
  rect(slide, x, y, w, h, opts.fill ?? C.surface, opts.line ?? C.line, opts.lineWidth ?? 1);
  txt(slide, title, x + 0.16, y + 0.11, w - 0.32, 0.32, {
    fontSize: opts.titleSize ?? 15, bold: true, color: opts.titleColor ?? C.ink,
  });
  if (detail) txt(slide, detail, x + 0.16, y + 0.49, w - 0.32, h - 0.59, {
    fontSize: opts.detailSize ?? 12.5, color: opts.detailColor ?? C.muted, valign: 'top',
  });
}
function codePanel(slide, code, x, y, w, h, label, opts = {}) {
  rect(slide, x, y, w, h, C.codeBg, C.codeLine, 0.8);
  if (label) txt(slide, label.toUpperCase(), x + 0.18, y + 0.11, w - 0.36, 0.2, {
    fontSize: 8.5, color: C.codeMuted, bold: true, charSpacing: 0.6,
  });
  txt(slide, code, x + 0.2, y + (label ? 0.43 : 0.18), w - 0.4, h - (label ? 0.55 : 0.32), {
    fontFace: MONO, fontSize: opts.fontSize ?? 14.2, color: C.codeText, valign: 'top', fit: 'none',
  });
}
function label(slide, value, x, y, w, color = C.accent) {
  txt(slide, value.toUpperCase(), x, y, w, 0.23, { fontSize: 8.8, color, bold: true, charSpacing: 0.7 });
}
function callout(slide, x, y, w, h, title, body, opts = {}) {
  rect(slide, x, y, w, h, opts.fill ?? C.surface, C.line, 0.8);
  slide.addShape(SHAPE.rect, {
    x, y, w: 0.045, h, fill: { color: opts.accent ?? C.accent }, line: { color: opts.accent ?? C.accent, transparency: 100 },
  });
  if (h < 0.86) {
    txt(slide, `${title} — ${body}`, x + 0.18, y + 0.06, w - 0.34, h - 0.12, {
      fontSize: opts.fontSize ?? 11.2, color: C.muted, valign: 'mid',
    });
    return;
  }
  txt(slide, title, x + 0.18, y + 0.12, w - 0.34, 0.28, { fontSize: 13.2, bold: true, color: C.ink });
  txt(slide, body, x + 0.18, y + 0.48, w - 0.34, h - 0.6, { fontSize: opts.fontSize ?? 12.3, color: C.muted, valign: 'top' });
}
function bullet(slide, value, x, y, w, opts = {}) {
  slide.addShape(SHAPE.ellipse, {
    x, y: y + 0.12, w: 0.075, h: 0.075,
    fill: { color: opts.dotColor ?? C.accent }, line: { color: opts.dotColor ?? C.accent, transparency: 100 },
  });
  txt(slide, value, x + 0.2, y, w - 0.2, opts.h ?? 0.46, {
    fontSize: opts.fontSize ?? 14, color: opts.color ?? C.ink, valign: 'top',
  });
}
function base(slide, i, data, locale) {
  slide.background = { color: C.white };
  label(slide, data.section, 0.72, 0.28, 8.0);
  txt(slide, data.title, 0.72, 0.62, 11.9, 0.66, { fontSize: 25.5, bold: true, color: C.ink });
  if (data.subtitle) txt(slide, data.subtitle, 0.74, 1.34, 11.7, 0.34, { fontSize: 13.5, color: C.muted });
  rule(slide, 0.72, 1.82, 12.62, 1.82, C.line, 0.9);
  rule(slide, 0.72, 7.08, 12.62, 7.08, C.line, 0.75);
  txt(slide, locale === 'sk' ? 'PROGRAMOVANIE V PYTHONE  /  OOP' : 'PROGRAMMING IN PYTHON  /  OOP', 0.74, 7.17, 7.0, 0.15, { fontSize: 7.8, color: C.faint, charSpacing: 0.6 });
  txt(slide, `${String(i + 1).padStart(2, '0')} / 12`, 11.8, 7.15, 0.82, 0.18, { fontSize: 8.3, color: C.muted, align: 'right' });
}

function drawSlide(slide, i, locale) {
  const sk = locale === 'sk';
  const d = decks[locale].slides[i];
  if (i === 0) {
    slide.background = { color: C.white };
    slide.addShape(SHAPE.rect, { x: 0, y: 0, w: 0.13, h: H, fill: { color: C.accent }, line: { color: C.accent, transparency: 100 } });
    label(slide, sk ? 'PROGRAMOVANIE V PYTHONE · DOPLŇUJÚCA TÉMA' : 'PROGRAMMING IN PYTHON · SUPPLEMENTARY TOPIC', 0.85, 0.66, 10.8);
    txt(slide, d.title, 0.85, 1.62, 11.5, 1.48, { fontSize: 34, bold: true, color: C.ink });
    txt(slide, d.subtitle, 0.9, 3.35, 10.4, 0.55, { fontSize: 19, color: C.muted });
    rule(slide, 0.9, 4.32, 12.3, 4.32, C.line, 1.1);
    const words = sk ? ['TRIEDA', 'OBJEKT', 'SPOLUPRÁCA'] : ['CLASS', 'OBJECT', 'COLLABORATION'];
    const x0 = 0.9;
    words.forEach((word, j) => {
      const x = x0 + j * 3.45;
      rect(slide, x, 4.78, 2.85, 0.7, j === 2 ? C.accentSoft : C.surface, C.line, 0.8);
      txt(slide, word, x + 0.12, 4.96, 2.61, 0.26, { fontSize: 15, color: C.accentStrong, bold: true, align: 'center', charSpacing: 0.5 });
      if (j < 2) txt(slide, '→', x + 2.96, 4.93, 0.4, 0.3, { fontSize: 20, color: C.accent, bold: true, align: 'center' });
    });
    txt(slide, sk ? 'Doplnkový učebný materiál · 12 snímok' : 'Supplementary learning material · 12 slides', 0.9, 6.42, 8.0, 0.22, { fontSize: 10.5, color: C.faint });
    rule(slide, 0.9, 7.08, 12.3, 7.08, C.line, 0.75);
    txt(slide, 'PYTHON QUICK REFERENCE & BEST PRACTICES', 0.9, 7.17, 8.0, 0.15, { fontSize: 7.8, color: C.faint, charSpacing: 0.6 });
    txt(slide, '01 / 12', 11.5, 7.15, 0.8, 0.18, { fontSize: 8.3, color: C.muted, align: 'right' });
    return;
  }
  base(slide, i, d, locale);

  if (i === 1) {
    const leftTitle = sk ? 'Bez spoločného modelu' : 'Without a shared model';
    const rightTitle = sk ? 'S objektovým modelom' : 'With an object model';
    label(slide, leftTitle, 0.86, 2.05, 5.3, C.muted);
    rect(slide, 0.82, 2.38, 5.48, 3.82, C.surface, C.line, 0.9);
    const items = sk
      ? ['katalóg kníh', 'evidencia čitateľov', 'pravidlá výpožičiek', 'kontroly roztrúsené v menu']
      : ['book catalogue', 'member records', 'loan rules', 'checks scattered in menu handlers'];
    items.forEach((item, j) => bullet(slide, item, 1.12, 2.78 + j * 0.7, 4.8, { fontSize: 14.2, h: 0.42, dotColor: C.muted }));
    txt(slide, sk ? 'Rovnaké pravidlá sa ľahko opakujú.' : 'The same rules can be repeated.', 1.12, 5.65, 4.7, 0.3, { fontSize: 11.5, color: C.muted, italic: true });
    label(slide, rightTitle, 6.9, 2.05, 5.2);
    rect(slide, 6.82, 2.38, 5.7, 3.82, C.white, C.line, 0.9);
    node(slide, 7.15, 2.76, 2.25, 1.1, 'Book / Member', sk ? 'údaje objektov' : 'object data', { detailSize: 11.5 });
    node(slide, 9.95, 2.76, 2.2, 1.1, 'Loan', sk ? 'údaje o výpožičke' : 'loan data', { detailSize: 11.5 });
    txt(slide, '↓', 9.55, 3.2, 0.35, 0.32, { fontSize: 18, color: C.accent, bold: true, align: 'center' });
    node(slide, 8.35, 4.35, 3.0, 1.05, 'Library', sk ? 'pravidlá a spolupráca objektov' : 'rules and object collaboration', { fill: C.accentSoft, line: C.accent, titleColor: C.accentStrong, detailSize: 11.1 });
    txt(slide, sk ? 'Údaje a operácie majú jasné zodpovednosti.' : 'Data and operations have clear responsibilities.', 7.15, 5.7, 5.0, 0.32, { fontSize: 11.5, color: C.muted, align: 'center' });
    return;
  }

  if (i === 2) {
    node(slide, 0.92, 2.43, 3.4, 2.25, 'Student', sk ? 'name: str\nstudent_id: str\nintroduce()' : 'name: str\nstudent_id: str\nintroduce()', { fill: C.surfaceStrong, line: C.accent, titleSize: 18, detailSize: 14.5 });
    txt(slide, sk ? 'vytvorí' : 'creates', 4.52, 3.28, 1.2, 0.32, { fontSize: 12, color: C.accent, bold: true, align: 'center' });
    txt(slide, '→', 5.6, 3.25, 0.48, 0.36, { fontSize: 21, color: C.accent, bold: true, align: 'center' });
    node(slide, 6.35, 2.43, 2.55, 1.18, 'student_a', 'Anna · B123', { fill: C.white, detailSize: 12.8 });
    node(slide, 9.45, 2.43, 2.55, 1.18, 'student_b', 'Peter · B124', { fill: C.white, detailSize: 12.8 });
    callout(slide, 6.35, 4.02, 5.65, 1.14, sk ? 'Dve inštancie' : 'Two instances', sk ? 'Oba objekty vznikli z triedy Student, ale uchovávajú odlišné hodnoty.' : 'Both objects were created from Student, but they hold different values.', { fontSize: 12.5 });
    txt(slide, sk ? 'Trieda = spoločná definícia' : 'Class = shared definition', 0.95, 5.32, 3.4, 0.32, { fontSize: 13.5, bold: true, color: C.accentStrong });
    txt(slide, sk ? 'Objekt = konkrétna inštancia' : 'Object = concrete instance', 0.95, 5.73, 3.7, 0.32, { fontSize: 13.5, bold: true, color: C.ink });
    txt(slide, sk ? 'Rovnaký typ neznamená rovnaký objekt.' : 'Same type does not mean same object.', 6.35, 5.56, 5.65, 0.38, { fontSize: 12, color: C.muted, italic: true, align: 'center' });
    return;
  }

  if (i === 3) {
    codePanel(slide, `class Student:\n    school = "TUKE"  # class attribute\n\n    def __init__(self, name: str) -> None:\n        self.name = name  # instance attribute\n\nanna = Student("Anna")\npeter = Student("Peter")`, 0.82, 2.1, 6.15, 4.45, sk ? 'Príklad z OOP stránky' : 'Example from the OOP page', { fontSize: 13.2 });
    label(slide, sk ? 'Dva typy atribútov' : 'Two attribute types', 7.45, 2.13, 4.5);
    node(slide, 7.42, 2.48, 4.95, 1.42, sk ? 'Atribúty inštancie' : 'Instance attributes', sk ? 'anna.name = "Anna"\npeter.name = "Peter"\nKaždý objekt má vlastnú hodnotu.' : 'anna.name = "Anna"\npeter.name = "Peter"\nEach object has its own value.', { detailSize: 12.2 });
    node(slide, 7.42, 4.22, 4.95, 1.3, sk ? 'Atribút triedy' : 'Class attribute', sk ? 'Student.school = "TUKE"\nSpoločná hodnota triedy.' : 'Student.school = "TUKE"\nA value shared by the class.', { fill: C.surfaceStrong, line: C.accent, detailSize: 12.2 });
    callout(slide, 7.42, 5.74, 4.95, 0.76, sk ? 'Pozor na meniteľné hodnoty' : 'Beware of mutable values', sk ? 'Zoznam v tele triedy môžu zdieľať všetky inštancie.' : 'A list in the class body can be shared by all instances.', { fontSize: 10.8 });
    return;
  }

  if (i === 4) {
    codePanel(slide, `class Counter:\n    def __init__(self, start: int = 0) -> None:\n        self.value = start\n\n    def increment(self) -> None:\n        self.value += 1\n\n    def current_value(self) -> int:\n        return self.value\n\ncounter = Counter(4)\ncounter.increment()\ncounter.increment()\nprint(counter.current_value())`, 0.82, 2.08, 7.15, 4.55, sk ? 'Metóda pracuje so stavom objektu' : 'A method works with object state', { fontSize: 13 });
    node(slide, 8.45, 2.23, 3.85, 1.18, sk ? 'Stav pred volaním' : 'State before calls', 'counter.value = 4', { detailSize: 13.5 });
    txt(slide, '↓  increment()  ↓', 8.55, 3.62, 3.65, 0.3, { fontSize: 14, color: C.accent, bold: true, align: 'center' });
    node(slide, 8.45, 4.04, 3.85, 1.18, sk ? 'Stav po dvoch volaniach' : 'State after two calls', 'counter.value = 6', { fill: C.accentSoft, line: C.accent, detailSize: 13.5 });
    callout(slide, 8.45, 5.48, 3.85, 0.95, sk ? 'Volanie metódy' : 'Method call', sk ? 'counter.increment() odovzdá objekt automaticky ako self.' : 'counter.increment() automatically passes the object as self.', { fontSize: 11.2 });
    return;
  }

  if (i === 5) {
    codePanel(slide, `class User:\n    def __init__(\n        self, username: str, active: bool = True\n    ) -> None:\n        self.username = username\n        self.active = active\n\nuser = User("sofia")\nprint(user.username)\nprint(user.active)`, 0.82, 2.08, 6.35, 3.8, sk ? 'Inicializačná metóda' : 'Initializer method', { fontSize: 11.2 });
    label(slide, sk ? 'Čo sa deje pri User("sofia")?' : 'What happens in User("sofia")?', 7.65, 2.12, 4.6);
    const steps = sk
      ? ['Python vytvorí inštanciu User.', '__init__ nastaví username a active.', 'Objekt má pripravený počiatočný stav.']
      : ['Python creates a User instance.', '__init__ sets username and active.', 'The object now has its initial state.'];
    steps.forEach((v, j) => {
      node(slide, 7.65, 2.52 + j * 0.94, 4.7, 0.72, `${j + 1}.`, v, { fill: j === 2 ? C.accentSoft : C.surface, line: j === 2 ? C.accent : C.line, titleSize: 12.5, detailSize: 11.6 });
    });
    callout(slide, 0.82, 6.08, 11.53, 0.62, sk ? 'Presné pomenovanie' : 'Terminology note', sk ? '__init__ inicializuje; __new__ vytvára inštanciu.' : '__init__ initializes; __new__ creates the instance.', { fontSize: 11.2 });
    return;
  }

  if (i === 6) {
    node(slide, 0.92, 2.3, 2.7, 1.18, 'Student', sk ? 'name\núdaje konkrétneho študenta' : 'name\nstudent-specific data', { fill: C.surface, detailSize: 11.6 });
    txt(slide, 'enroll(student)', 3.72, 2.72, 1.4, 0.32, { fontSize: 11.5, color: C.accent, bold: true, align: 'center' });
    txt(slide, '→', 5.02, 2.69, 0.4, 0.38, { fontSize: 22, color: C.accent, bold: true, align: 'center' });
    node(slide, 5.55, 2.3, 2.65, 1.18, 'Course', 'title\nstudents: list[Student]', { fill: C.surfaceStrong, line: C.accent, detailSize: 11.6 });
    callout(slide, 8.62, 2.3, 3.72, 1.18, sk ? 'Verejné rozhranie' : 'Public interface', sk ? 'Course prijme objekt Student cez metódu enroll().' : 'Course accepts a Student object through enroll().', { fontSize: 10.8 });
    codePanel(slide, `class Student:
    def __init__(self, name):
        self.name = name
class Course:
    def __init__(self, title):
        self.title = title
        self.students = []
    def enroll(self, student):
        self.students.append(student)
course = Course("Python")
course.enroll(Student("Anna"))`, 0.92, 3.82, 11.42, 2.92, sk ? 'Dve triedy spolupracujú cez enroll()' : 'Two classes collaborate through enroll()', { fontSize: 11.4 });
    return;
  }

  if (i === 7) {
    node(slide, 0.88, 2.35, 3.35, 2.15, 'Library', sk ? 'books: dict[str, Book]\nmembers: dict[str, Member]\nloans: dict[str, Loan]' : 'books: dict[str, Book]\nmembers: dict[str, Member]\nloans: dict[str, Loan]', { fill: C.accentSoft, line: C.accent, titleSize: 17, detailSize: 12.8 });
    txt(slide, '◇  manages  ◇', 4.4, 3.15, 1.45, 0.35, { fontSize: 11.7, color: C.accent, bold: true, align: 'center' });
    const boxes = [
      { title: 'Book', detail: sk ? 'ID, názov, autor' : 'ID, title, author' },
      { title: 'Member', detail: sk ? 'meno, member_id' : 'name, member_id' },
      { title: 'Loan', detail: sk ? 'book_id, member_id, dátum' : 'book_id, member_id, date' },
    ];
    // Keep all three object cards fully above the explanatory callout.
    boxes.forEach((b, j) => node(slide, 6.18, 2.18 + j * 0.94, 5.18, 0.82, b.title, b.detail, { fill: C.surface, detailSize: 12.1 }));
    callout(slide, 0.88, 5.08, 10.48, 0.94, sk ? 'Dôležitý rozdiel' : 'Important distinction', sk ? 'Library má tieto objekty a koordinuje ich. Loan prepája knihu a čitateľa cez ich ID — nejde o vzťah is-a.' : 'Library has these objects and coordinates them. Loan connects a book and a member through their IDs — this is not an is-a relationship.', { fontSize: 12 });
    txt(slide, sk ? 'has-a = používa / spravuje' : 'has-a = uses / manages', 0.9, 6.28, 7.0, 0.25, { fontSize: 11.8, color: C.accentStrong, bold: true });
    return;
  }

  if (i === 8) {
    node(slide, 0.95, 2.35, 4.05, 1.34, 'Person', sk ? 'name\ndisplay_name()' : 'name\ndisplay_name()', { fill: C.surface, detailSize: 13 });
    txt(slide, sk ? 'dedičnosť / is-a' : 'inheritance / is-a', 1.0, 3.86, 3.95, 0.3, { fontSize: 11.7, color: C.accent, bold: true, align: 'center' });
    node(slide, 0.95, 4.28, 4.05, 1.34, 'Member(Person)', sk ? 'member_id\ndisplay_name() — override' : 'member_id\ndisplay_name() — override', { fill: C.accentSoft, line: C.accent, detailSize: 12.8 });
    codePanel(slide, `class Member(Person):\n    def __init__(self, name: str, member_id: str):\n        super().__init__(name)\n        self.member_id = member_id.upper()\n\n    def display_name(self) -> str:\n        return (\n            f"{super().display_name()} "\n            f"(ID: {self.member_id})"\n        )`, 5.55, 2.23, 6.78, 3.74, sk ? 'Dedičnosť a prepisovanie metódy' : 'Inheritance and method overriding', { fontSize: 12.1 });
    callout(slide, 5.55, 6.12, 6.78, 0.57, sk ? 'Kedy ju zvoliť?' : 'When to choose it?', sk ? 'Keď podtrieda môže zastúpiť rodičovskú triedu.' : 'When the subclass can stand in for the parent class.', { fontSize: 10.9 });
    return;
  }

  if (i === 9) {
    const rows = sk
      ? [
          ['Person', 'spoločné údaje osoby'],
          ['Member', 'čitateľ; rozširuje Person'],
          ['Book', 'kniha v katalógu'],
          ['Loan', 'aktívna výpožička'],
          ['Library', 'katalóg a pravidlá výpožičiek'],
          ['JsonLibraryStorage', 'načítanie a zápis JSON'],
        ]
      : [
          ['Person', 'shared person data'],
          ['Member', 'library member; extends Person'],
          ['Book', 'catalogue book'],
          ['Loan', 'active loan record'],
          ['Library', 'catalogue and loan rules'],
          ['JsonLibraryStorage', 'JSON reading and writing'],
        ];
    label(slide, sk ? 'Trieda' : 'Class', 0.96, 2.13, 2.0);
    label(slide, sk ? 'Zodpovednosť' : 'Responsibility', 3.55, 2.13, 6.0);
    rows.forEach((r, j) => {
      const y = 2.48 + j * 0.58;
      rect(slide, 0.9, y, 7.45, 0.5, j % 2 === 0 ? C.surface : C.white, C.line, 0.6);
      txt(slide, r[0], 1.08, y + 0.08, 2.25, 0.27, { fontSize: 12.4, bold: true, color: C.accentStrong });
      txt(slide, r[1], 3.55, y + 0.08, 4.55, 0.27, { fontSize: 11.8, color: C.ink });
    });
    node(slide, 8.8, 2.52, 3.45, 1.18, 'Person → Member', sk ? 'dedičnosť / is-a' : 'inheritance / is-a', { fill: C.accentSoft, line: C.accent, detailSize: 11.8 });
    node(slide, 8.8, 4.0, 3.45, 1.18, 'Library → Book, Member, Loan', sk ? 'kompozícia / has-a' : 'composition / has-a', { fill: C.surface, detailSize: 11.1 });
    callout(slide, 0.9, 6.15, 11.35, 0.55, sk ? 'Oddelenie zodpovedností' : 'Separation of responsibilities', sk ? 'Library rieši pravidlá aplikácie; JsonLibraryStorage rieši formát a súbor.' : 'Library handles application rules; JsonLibraryStorage handles the file and format.', { fontSize: 10.9 });
    return;
  }

  if (i === 10) {
    const steps = sk
      ? [
          ['1', 'CLI', 'zadá book_id\na member_id'],
          ['2', 'Library.borrow_book()', 'overí knihu, čitateľa\na dostupnosť'],
          ['3', 'Loan', 'vytvorí záznam\no výpožičke'],
          ['4', 'JsonLibraryStorage.save()', 'uloží stav do\nJSON súboru'],
        ]
      : [
          ['1', 'CLI', 'receives book_id\nand member_id'],
          ['2', 'Library.borrow_book()', 'checks the book, member\nand availability'],
          ['3', 'Loan', 'creates a loan\nrecord'],
          ['4', 'JsonLibraryStorage.save()', 'writes state to a\nJSON file'],
        ];
    steps.forEach((s, j) => {
      const x = 0.82 + j * 3.12;
      rect(slide, x, 2.28, 2.7, 1.58, j === 1 ? C.accentSoft : C.surface, j === 1 ? C.accent : C.line, 0.9);
      txt(slide, s[0], x + 0.14, 2.4, 0.35, 0.34, { fontSize: 17, bold: true, color: C.accent });
      txt(slide, s[1], x + 0.55, 2.4, 2.0, 0.34, { fontSize: 12.2, bold: true, color: C.ink });
      txt(slide, s[2], x + 0.18, 2.98, 2.34, 0.66, { fontSize: 11.2, color: C.muted, valign: 'top', align: 'center' });
      if (j < steps.length - 1) txt(slide, '→', x + 2.76, 2.88, 0.32, 0.35, { fontSize: 18, bold: true, color: C.accent, align: 'center' });
    });
    callout(slide, 0.88, 4.08, 6.0, 2.25, sk ? 'Pravidlá sa kontrolujú pred vytvorením Loan' : 'Rules are checked before creating a Loan', sk ? '1. Kniha existuje.\n2. Čitateľ existuje.\n3. Kniha nemá aktívnu výpožičku.' : '1. The book exists.\n2. The member exists.\n3. The book has no active loan.', { fontSize: 11.3 });
    codePanel(slide, `"loans": [\n  {"book_id": "B001",\n   "member_id": "M001",\n   "borrowed_on": "YYYY-MM-DD"}\n]`, 7.22, 4.08, 5.05, 2.25, 'JSON (simplified)', { fontSize: 10.8 });
    txt(slide, sk ? 'Pri ďalšom spustení storage.load() obnoví stav.' : 'On the next run, storage.load() restores the state.', 0.9, 6.58, 11.4, 0.22, { fontSize: 11.8, color: C.accentStrong, bold: true, align: 'center' });
    return;
  }

  if (i === 11) {
    const items = sk
      ? [
          ['Trieda', 'definuje spoločnú štruktúru a správanie'],
          ['Objekt', 'je konkrétna inštancia s vlastným stavom'],
          ['Kompozícia', 'spája spolupracujúce objekty (has-a)'],
          ['Dedičnosť', 'špecializuje existujúci typ (is-a)'],
        ]
      : [
          ['Class', 'defines shared structure and behavior'],
          ['Object', 'is a concrete instance with its own state'],
          ['Composition', 'connects collaborating objects (has-a)'],
          ['Inheritance', 'specializes an existing type (is-a)'],
        ];
    items.forEach((item, j) => {
      const y = 2.18 + j * 0.78;
      txt(slide, `${j + 1}.`, 0.94, y + 0.03, 0.42, 0.32, { fontSize: 15, bold: true, color: C.accent });
      txt(slide, item[0], 1.5, y, 2.45, 0.37, { fontSize: 16, bold: true, color: C.ink });
      txt(slide, item[1], 4.08, y, 7.9, 0.37, { fontSize: 14, color: C.muted });
      if (j < items.length - 1) rule(slide, 1.5, y + 0.55, 12.1, y + 0.55, C.line, 0.6);
    });
    callout(slide, 0.92, 5.55, 11.3, 1.0, sk ? 'Pokračuj prakticky' : 'Continue with the practical example', sk ? 'Otvoriť stránku „Ukážkový OOP projekt“ a spustiť súbor oop-library-project.py.' : 'Open the “OOP Project Example” page and run oop-library-project.py.', { fill: C.accentSoft, accent: C.accent, fontSize: 12.2 });
  }
}

function makeNotesMarkdown(locale) {
  const deck = decks[locale];
  const heading = locale === 'sk' ? '# Poznámky pre prednášajúceho — OOP v Pythone' : '# Speaker notes — OOP in Python';
  const intro = locale === 'sk'
    ? 'Poznámky sú určené ako podpora výkladu, nie ako text na doslovné čítanie. Príklady a názvy tried zodpovedajú stránkam `/oop/` a `/oop-project/`.'
    : 'These notes support the explanation; they are not intended to be read word for word. Examples and class names match the `/oop/` and `/oop-project/` pages.';
  let out = `${heading}\n\n${intro}\n\n`;
  deck.slides.forEach((s, i) => {
    out += `## ${i + 1}. ${s.title.replace(/\n/g, ' ')}\n\n${s.notes}\n\n`;
  });
  return out;
}

async function build(locale) {
  const deck = decks[locale];
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Python Quick Reference & Best Practices';
  pptx.company = 'Technická univerzita v Košiciach · FEI';
  pptx.subject = locale === 'sk' ? 'Doplnkový učebný materiál — OOP v Pythone' : 'Supplementary learning material — OOP in Python';
  pptx.title = deck.title;
  pptx.lang = deck.lang;
  pptx.theme = { headFontFace: FONT, bodyFontFace: FONT, lang: deck.lang };
  pptx.defineSlideMaster({
    title: 'MASTER',
    background: { color: C.white },
    objects: [],
  });
  deck.slides.forEach((slideData, index) => {
    const slide = pptx.addSlide('MASTER');
    drawSlide(slide, index, locale);
    slide.addNotes(slideData.notes);
  });
  const output = path.join(OUT, deck.file);
  await pptx.writeFile({ fileName: output });
  fs.writeFileSync(path.join(OUT, `speaker-notes.${locale}.md`), makeNotesMarkdown(locale), 'utf8');
  console.log(`Created ${output}`);
}

await build('sk');
await build('en');
