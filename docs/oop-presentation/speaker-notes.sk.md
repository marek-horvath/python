# Poznámky pre prednášajúceho — OOP v Pythone

Poznámky sú určené ako podpora výkladu, nie ako text na doslovné čítanie. Príklady a názvy tried zodpovedajú stránkam `/oop/` a `/oop-project/`.

## 1. Objektovo orientované programovanie v Pythone

Na úvod vysvetlite, že cieľom nie je prejsť iba syntax tried. Ukážeme si, ako objektový návrh pomáha spojiť údaje a operácie do zrozumiteľnej malej aplikácie. Ako spoločný príklad budeme používať knižničný systém z webovej OOP stránky. Počas prezentácie sa budeme vracať k tým istým názvom tried a metód, ktoré študenti nájdu aj v materiáli na webe.

## 2. OOP dáva spoločné miesto údajom aj pravidlám

Predstavte si aplikáciu, ktorá eviduje knihy, čitateľov a výpožičky. Bez jasného modelu sa údaje môžu rozptýliť medzi zoznamy a pravidlá medzi viaceré funkcie alebo menu. Pri každej novej operácii potom musíme pamätať na rovnaké kontroly. OOP ponúka spôsob, ako súvisiace údaje a správanie zoskupiť podľa zodpovednosti. Opýtajte sa: kam by malo patriť pravidlo, že jednu knihu nemožno požičať dvom čitateľom súčasne?

## 3. Trieda opisuje typ; objekt nesie konkrétne hodnoty

Trieda je definícia spoločnej štruktúry a správania. Objekt, presnejšie inštancia, je konkrétna vytvorená hodnota tejto triedy. Dve inštancie môžu mať rovnaký typ, ale odlišné vlastné údaje. Na diagrame je Student trieda a student_a či student_b sú samostatné objekty. Zdôraznite, že premenné odkazujú na objekty; nejde o dve kópie definície triedy.

## 4. Atribúty predstavujú stav objektu

Atribúty uchovávajú údaje objektu. V príklade má Anna vlastné meno a Peter má vlastné meno, preto ide o atribúty inštancie uložené cez self. Hodnota school je definovaná priamo v triede a je spoločná, pokiaľ ju inštancia neprekryje. Upozornite, že meniteľné hodnoty, napríklad zoznamy, sa nemajú bez rozmyslu zdieľať ako atribúty triedy.

## 5. Metóda sprístupňuje správanie konkrétneho objektu

Metóda je funkcia definovaná v triede. Bežná inštančná metóda prijíma self, takže pracuje s konkrétnou inštanciou a jej stavom. Pri counter.increment() Python odovzdá objekt counter automaticky ako self. Prejdite dva kroky increment(): hodnota sa zmení zo 4 na 6. Metóda current_value() stav iba sprístupní; reset() ho zmení späť na nulu.

## 6. __init__ nastaví objekt do počiatočného stavu

Pri vytváraní objektu Python najprv vytvorí inštanciu a potom zavolá __init__, aby nastavil jej počiatočný stav. self odkazuje na práve inicializovaný objekt. Pri volaní User("sofia") parameter self ručne nepíšeme. Pre presnosť doplňte, že __init__ sa v úvode často označuje ako konštruktor, ale technicky je to inicializačná metóda; samotnú inštanciu vytvára __new__.

## 7. Objekty spolupracujú cez malé verejné rozhrania

Väčšina reálnych programov pozostáva z objektov, ktoré si odovzdávajú údaje cez metódy. V príklade Course nepristupuje k interným detailom triedy Student. Dostane hotový objekt a uloží ho do svojej kolekcie. Takto sa zodpovednosti rozdeľujú a triedy nemusia poznať vnútornú implementáciu ostatných. Uveďte, že toto je základ spolupráce objektov aj v knižničnom projekte.

## 8. Kompozícia vyjadruje vzťah „má“ (has-a)

Library má kolekcie kníh, čitateľov a aktívnych výpožičiek. Ide o vzťah has-a: knižnica používa a spravuje objekty, ktoré majú vlastné zodpovednosti. Loan prepája knihu a čitateľa pomocou identifikátorov book_id a member_id. Dôležité je, že kompozícia nie je dedičnosť. Library nie je Book ani Member; koordinuje ich spoluprácu.

## 9. Dedičnosť vyjadruje vzťah „je typom“ (is-a)

Member je špecializovaný typ Person, preto tu dedičnosť dáva zmysel. Member preberá inicializáciu mena a metódu display_name(), pridáva member_id a metódu môže prepísať. super() umožní nadviazať na ďalšiu implementáciu podľa poradia vyhľadávania metód. Zdôraznite, že dedičnosť je vhodná pri skutočnom vzťahu is-a, nie iba preto, aby sme zdieľali pár riadkov kódu.

## 10. V knižničnom projekte má každá trieda jasnú zodpovednosť

Teraz spojte základné pojmy do jednej architektúry. Person a Member predstavujú dedičnosť. Book a Loan sú dátové objekty. Library vytvára a spravuje objekty domény a drží pravidlá výpožičiek. JsonLibraryStorage je oddelená od doménovej logiky a rieši len čítanie a zápis JSON. Vďaka tomu nemusí používateľské menu poznať vnútornú štruktúru slovníkov v Library.

## 11. Výpožička sa overí v Library a uloží do JSON

Prejdite celý tok. Používateľ zadá ID knihy a čitateľa. Menu odovzdá hodnoty metóde Library.borrow_book(). Tá overí existenciu knihy, existenciu čitateľa a to, či kniha už nie je požičaná. Až potom vytvorí Loan. JsonLibraryStorage následne uloží stav do UTF-8 JSON súboru. Po ďalšom spustení sa údaje načítajú späť. Pravidlá teda patria do Library, nie do menu ani do úložiska.

## 12. Dobrý OOP návrh rozdeľuje zodpovednosti

Zhrňte tri rozhodnutia. Trieda definuje typ a objekt je konkrétna inštancia. Kompozíciu volíme, keď objekt obsahuje alebo používa ďalšie objekty. Dedičnosť volíme, keď podtrieda naozaj je špecializovaným typom rodičovskej triedy. Vyzvite študentov, aby otvorili stránku Ukážkový OOP projekt, stiahli oop-library-project.py a sledovali, kde sa tieto princípy prejavujú v spustiteľnej aplikácii.

