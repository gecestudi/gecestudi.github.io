(function(SS){
var S={n:12,bloc:"Bloc 3",title:"Avaluació",
lead:"Com sabem què hem aconseguit i què en fem?",
cats:{ava:"Avaluació i tipus",dim:"Dimensions i moments",ind:"Indicadors i instruments",pla:"Planificació de l’avaluació"},

taules:[
{id:"t-funcions",h:"Per a què serveix l’avaluació",cols:["Funció","Què fa"],rows:[
["Valorar","Comprovar si s’han assolit els objectius i com s’ha desenvolupat el projecte respecte de la previsió inicial."],
["Aprendre","Identificar què ha funcionat, què no i per quines raons."],
["Decidir","Introduir millores, reajustar accions o valorar la continuïtat del projecte amb base en les evidències recollides."]]},
{id:"t-dimensions",h:"Tres dimensions de l’avaluació",cols:["Dimensió","Què valora","Exemple"],rows:[
["Avaluació del procés","Com s’ha desenvolupat i gestionat el projecte.","Compliment del cronograma, execució del pressupost i coordinació de l’equip."],
["Avaluació dels resultats","El grau d’assoliment dels objectius previstos.","Augmentar el públic un 20 % respecte de l’any passat; produir cinc curtmetratges durant un any."],
["Avaluació de l’impacte","Els canvis que el projecte ha contribuït a generar en les persones, el sector o el territori, sovint a mitjà i llarg termini.","Canvi dels hàbits de consum cultural o transformació de la percepció social sobre una problemàtica."]]},
{id:"t-tipus",h:"Avaluació contínua i avaluació final",cols:["","Avaluació contínua","Avaluació final"],rows:[
["Quan es fa","Durant l’execució del projecte.","En acabar el projecte o el període d’activitat."],
["Què permet","Detectar desviacions i introduir millores a temps.","Valorar l’assoliment dels objectius i el funcionament global, i orientar decisions futures."]]},
{id:"t-continua",h:"L’avaluació contínua en acció",cols:["Pregunta","Resposta"],rows:[
["Què observem?","Inscripcions, terminis, despeses, nivell de participació o incidències operatives."],
["Com actuem?","Comparem les dades recollides amb la previsió inicial, identifiquem desviacions significatives i decidim ajustos concrets."],
["Què permet reorientar?","Un festival detecta poques inscripcions del públic jove i reforça la difusió a les xarxes socials i la col·laboració amb centres educatius per recuperar la meta prevista."]]},
{id:"t-final",h:"L’avaluació final en acció",cols:["Pregunta","Resposta"],rows:[
["Què hem aconseguit?","Comparem els resultats obtinguts amb els esperats i els objectius plantejats."],
["Com ha funcionat?","Valorem recursos, pressupost, terminis, organització interna i comunicació externa."],
["Què farem després?","Identifiquem aprenentatges, proposem millores concretes i decidim sobre la continuïtat del projecte."]]},
{id:"t-indicadors",h:"Indicadors quantitatius i qualitatius",cols:["Indicadors quantitatius","Indicadors qualitatius"],rows:[
["Mesuren numèricament els resultats.","Permeten valorar qualitat, percepcions i experiències."],
["Nombre d’assistents","Interessos i preferències expressats pel públic jove"],
["Percentatge de públic jove","Motius pels quals els clients escullen l’empresa"],
["Nombre de clients nous","Opinions dels espectadors sobre els continguts"],
["Nombre de visualitzacions","Dificultats de gestió identificades per l’equip"],
["Desviació pressupostària",""]]},
{id:"t-instr-quant",h:"Instruments per als indicadors quantitatius",cols:["Indicador","Instrument"],rows:[
["Nombre d’assistents","Registre d’entrades"],
["Percentatge de públic jove","Enquesta al públic"],
["Nombre de visualitzacions en línia","Eines d’analítica digital"],
["Desviació pressupostària","Full de control pressupostari"]]},
{id:"t-instr-qual",h:"Instruments per als indicadors qualitatius",cols:["Indicador","Instrument"],rows:[
["Adequació de les activitats als interessos del públic","Qüestionari amb preguntes obertes"],
["Motius pels quals els clients escullen l’empresa","Enquesta"],
["Actituds i comportaments del públic durant les activitats","Pauta d’observació"],
["Dificultats de coordinació identificades per l’equip","Reunió de valoració"]]},
{id:"t-qui-quan",h:"Qui avalua i quan",cols:["Aspecte","Què cal decidir"],rows:[
["1. Responsables","Qui recull i analitza les dades."],
["2. Moments de recollida","Els moments de recollida i revisió, durant l’execució i al tancament, fixats al cronograma."],
["3. Ús de la informació","Com s’utilitza la informació per ajustar el projecte i com es comuniquen els resultats."]]},
{id:"t-ex-quant",h:"Exemples d’avaluació amb indicadors quantitatius",cols:["Indicador","Instrument","Quan?","Qui?"],rows:[
["Nombre d’assistents","Registre d’entrades","Després de cada activitat","Regidoria d’espai"],
["Nombre de reproduccions d’un pòdcast","Analítica de la plataforma","Setmanalment","Responsable digital"],
["Nombre de clients nous","Registre de clients","Mensualment","Comercial"],
["Grau de satisfacció mitjà","Qüestionari amb escala d’1 a 5","Després de l’activitat","Producció"],
["Ingressos per venda d’entrades","Informe de vendes","Diàriament","Taquilla"],
["Desviació pressupostària","Full de control pressupostari","Diàriament","Coordinació"]]},
{id:"t-ex-qual",h:"Exemples d’avaluació amb indicadors qualitatius",cols:["Indicador","Instrument","Quan?","Qui?"],rows:[
["Adequació de la programació als interessos del públic","Qüestionari amb preguntes obertes","Després del festival","Producció"],
["Aprenentatges percebuts pels participants d’un taller","Qüestionari i observació","Al final del taller","Responsable d’activitats"],
["Formes d’implicació del públic","Pauta d’observació","Durant les activitats","Producció i regidoria"],
["Barreres d’accés identificades","Qüestionari","Després de l’activitat","Producció i regidoria"],
["Dificultats de coordinació identificades per l’equip","Reunions de valoració i converses","Al final de cada fase","Coordinació general"]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Avaluació","Què hem fet, què hem aconseguit i què en decidim?"],
["Procés, resultats i impacte","Què avaluem?"],
["Contínua i final","Quan avaluem?"],
["Indicadors","Què observem o mesurem?"],
["Instruments","Amb quina eina recollim la informació?"],
["Responsables i moments","Qui avalua i quan, segons el cronograma?"]]}
],

objectius:[
"Explicar què és l’avaluació i per a què serveix: valorar, aprendre i decidir.",
"Distingir l’avaluació del procés, dels resultats i de l’impacte.",
"Distingir l’avaluació contínua i l’avaluació final.",
"Relacionar indicadors quantitatius i qualitatius amb els instruments per recollir-ne la informació.",
"Explicar qui avalua, quan i com s’usa la informació."],

estudia:[
{id:"lloc",h:"Mirar enrere per decidir",b:[
{p:"L’avaluació és l’últim apartat del Bloc 3 i tanca el recorregut del curs. Després d’haver definit què es vol aconseguir (sessió 5), com es planifica (sessió 9) i quant costa (sessió 11), cal saber com es comprovarà si s’ha aconseguit."},
{p:"L’[[avaluacio|avaluació]] és un procés sistemàtic de recollida i anàlisi d’informació per valorar com s’ha desenvolupat el projecte, què s’ha aconseguit i poder prendre decisions de millora."},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"funcions",h:"Valorar, aprendre i decidir",b:[
{p:"L’avaluació té tres [[funcions-avaluacio|funcions complementàries]]."},
{t:"t-funcions"}]},

{id:"dimensions",h:"Què avaluem: procés, resultats i impacte",b:[
{p:"S’avaluen tres dimensions complementàries del projecte: l’[[eval-proces|avaluació del procés]], l’[[eval-resultats|avaluació dels resultats]] i l’[[eval-impacte|avaluació de l’impacte]]."},
{t:"t-dimensions"}]},

{id:"tipus",h:"Tipus d’avaluació: contínua i final",b:[
{p:"Segons el moment en què es fa, l’avaluació pot ser [[eval-continua|contínua]] o [[eval-final|final]]."},
{t:"t-tipus"}]},

{id:"continua",h:"L’avaluació contínua",b:[
{p:"L’[[eval-continua|avaluació contínua]] és una valoració periòdica del desenvolupament del projecte mentre s’executa. Permet actuar abans que les desviacions s’acumulin i comprometin el resultat final."},
{t:"t-continua"}]},

{id:"final",h:"L’avaluació final",b:[
{p:"L’[[eval-final|avaluació final]] és la valoració del procés i dels resultats un cop acabat el projecte o el període previst. És el moment de mirar enrere amb perspectiva i extreure aprenentatges sòlids per al futur."},
{t:"t-final"}]},

{id:"indicadors",h:"Els indicadors",b:[
{p:"Un [[indicador]] és una variable o evidència observable que permet valorar el grau d’assoliment d’un objectiu o el desenvolupament d’un projecte. Pot ser [[ind-quantitatiu|quantitatiu]] o [[ind-qualitatiu|qualitatiu]]. Aquests conceptes es van treballar a la sessió 5, quan es va preveure l’avaluació en formular els objectius."},
{t:"t-indicadors"}]},

{id:"instruments-quant",h:"Instruments per als indicadors quantitatius",b:[
{p:"Els indicadors quantitatius es mesuren a través d’[[instrument|instruments]], que són l’eina o tècnica necessària per recollir la informació."},
{t:"t-instr-quant"}]},

{id:"instruments-qual",h:"Instruments per als indicadors qualitatius",b:[
{p:"Per recollir informació sobre els indicadors qualitatius també calen instruments, adequats a la informació qualitativa."},
{t:"t-instr-qual"}]},

{id:"qui-quan",h:"Qui avalua i quan",b:[
{p:"L’avaluació s’ha d’integrar en l’organització del projecte i recollir-se al cronograma. Vegeu [[eval-integrada|l’avaluació integrada al cronograma]]."},
{t:"t-qui-quan"},
{p:"La informació recollida s’ha de convertir en decisions. És l’[[usos-informacio|ús de la informació]]."}]},

{id:"exemples-quant",h:"Exemples: indicadors quantitatius",b:[
{p:"Una bona avaluació combina cada indicador amb el seu instrument, el moment de recollida i la persona responsable."},
{t:"t-ex-quant"}]},

{id:"exemples-qual",h:"Exemples: indicadors qualitatius",b:[
{p:"Els indicadors qualitatius també s’associen a un instrument, a un moment i a un responsable."},
{t:"t-ex-qual"}]},

{id:"sintesi",h:"Síntesi: de l’objectiu a la decisió",b:[
{p:"Avaluar és tancar el cercle del projecte. Els objectius definits al principi es converteixen en indicadors; cada indicador té un instrument, un moment i un responsable, recollits al cronograma; i la informació que es recull serveix per valorar, aprendre i decidir. Es pot avaluar el procés, els resultats i l’impacte, de manera contínua mentre el projecte s’executa i de manera final quan acaba."},
{t:"t-resum"}]}
],

concepts:[
{id:"avaluacio",t:"Avaluació",cat:"ava",sec:"lloc",d:"Procés sistemàtic de recollida i anàlisi d’informació per valorar com s’ha desenvolupat el projecte, què s’ha aconseguit i poder prendre decisions de millora.",ex:"Comprovar si s’han assolit els objectius i com s’ha desenvolupat el projecte respecte de la previsió inicial.",no:"Una opinió general sense recollida sistemàtica d’informació.",r:["funcions-avaluacio","eval-proces"]},
{id:"funcions-avaluacio",t:"Valorar, aprendre i decidir",cat:"ava",sec:"funcions",d:"Les tres funcions de l’avaluació: valorar si s’han assolit els objectius, aprendre què ha funcionat i què no i per quines raons, i decidir millores, reajustos o la continuïtat del projecte amb base en les evidències.",ex:"Concloure, a partir de les dades, que cal reforçar la difusió entre el públic jove.",no:"Només comprovar que el projecte ha acabat.",r:["avaluacio"]},
{id:"eval-proces",t:"Avaluació del procés",cat:"dim",sec:"dimensions",d:"Avaluació que valora com s’ha desenvolupat i gestionat el projecte.",ex:"Compliment del cronograma, execució del pressupost i coordinació de l’equip.",no:"L’avaluació dels resultats, que valora els objectius assolits.",r:["eval-resultats","eval-impacte"]},
{id:"eval-resultats",t:"Avaluació dels resultats",cat:"dim",sec:"dimensions",d:"Avaluació que valora el grau d’assoliment dels objectius previstos.",ex:"Augmentar el públic un 20 % respecte de l’any passat o produir cinc curtmetratges durant un any.",no:"L’avaluació de l’impacte, que mira canvis a mitjà i llarg termini.",r:["eval-proces","eval-impacte"]},
{id:"eval-impacte",t:"Avaluació de l’impacte",cat:"dim",sec:"dimensions",d:"Avaluació que valora els canvis que el projecte ha contribuït a generar en les persones, el sector o el territori, sovint a mitjà i llarg termini.",ex:"Canvi dels hàbits de consum cultural o transformació de la percepció social sobre una problemàtica.",no:"L’avaluació dels resultats, que mira els objectius previstos.",r:["eval-resultats","eval-proces"]},
{id:"eval-continua",t:"Avaluació contínua",cat:"dim",sec:"continua",d:"Avaluació que es duu a terme durant l’execució del projecte. És una valoració periòdica que permet detectar desviacions i introduir millores a temps, abans que s’acumulin i comprometin el resultat final.",ex:"Un festival detecta poques inscripcions del públic jove i reforça la difusió a les xarxes socials i amb centres educatius.",no:"L’avaluació final, que es fa en acabar el projecte.",r:["eval-final"]},
{id:"eval-final",t:"Avaluació final",cat:"dim",sec:"final",d:"Avaluació que es duu a terme en acabar el projecte o el període d’activitat. Permet valorar l’assoliment dels objectius i el funcionament global, extreure aprenentatges i orientar decisions futures.",ex:"Comparar els resultats obtinguts amb els esperats, valorar recursos, pressupost i terminis, i decidir sobre la continuïtat del projecte.",no:"L’avaluació contínua, que es fa durant l’execució.",r:["eval-continua"]},
{id:"indicador",t:"Indicador",cat:"ind",sec:"indicadors",ref:5,d:"Variable o evidència observable que permet valorar el grau d’assoliment d’un objectiu o el desenvolupament d’un projecte.",ex:"Percentatge de públic jove assistent.",no:"La meta.",r:["ind-quantitatiu","ind-qualitatiu"]},
{id:"ind-quantitatiu",t:"Indicador quantitatiu",cat:"ind",sec:"indicadors",ref:5,d:"Indicador que es mesura numèricament.",ex:"Nombre d’assistents o inscripcions.",no:"Indicador qualitatiu.",r:["indicador"]},
{id:"ind-qualitatiu",t:"Indicador qualitatiu",cat:"ind",sec:"indicadors",ref:5,d:"Indicador que recull qualitats, percepcions i experiències.",ex:"Opinions dels espectadors sobre els continguts.",no:"Indicador quantitatiu.",r:["indicador"]},
{id:"instrument",t:"Instrument de mesura",cat:"ind",sec:"instruments-quant",d:"Eina o tècnica necessària per recollir la informació sobre un indicador, tant quantitatiu com qualitatiu.",ex:"Un registre d’entrades, un qüestionari, una pauta d’observació o una reunió de valoració.",no:"L’indicador mateix, que és allò que s’observa.",r:["instr-quant","instr-qual"]},
{id:"instr-quant",t:"Instruments per als indicadors quantitatius",cat:"ind",sec:"instruments-quant",d:"Eines per recollir informació numèrica: registre d’entrades, enquesta al públic, eines d’analítica digital i full de control pressupostari.",ex:"El nombre d’assistents es mesura amb el registre d’entrades; les visualitzacions en línia, amb eines d’analítica digital.",no:"Els instruments per recollir informació qualitativa.",r:["instrument","instr-qual"]},
{id:"instr-qual",t:"Instruments per als indicadors qualitatius",cat:"ind",sec:"instruments-qual",d:"Eines per recollir informació sobre qualitat, percepcions i experiències: qüestionari amb preguntes obertes, enquesta, pauta d’observació i reunió de valoració.",ex:"Les actituds del públic durant les activitats s’observen amb una pauta d’observació; les dificultats de coordinació, amb una reunió de valoració.",no:"Els instruments per recollir dades numèriques.",r:["instrument","instr-quant"]},
{id:"eval-integrada",t:"Avaluació integrada al cronograma",cat:"pla",sec:"qui-quan",d:"L’avaluació s’integra en l’organització del projecte i es recull al cronograma: s’especifica qui recull i analitza les dades, es fixen els moments de recollida i revisió, durant l’execució i al tancament, i es decideix com s’usa la informació.",ex:"Una taula que indica, per a cada indicador, l’instrument, el moment de recollida i la persona responsable.",no:"Una tasca que es fa només si sobra temps.",r:["usos-informacio","instrument"]},
{id:"usos-informacio",t:"Ús de la informació de l’avaluació",cat:"pla",sec:"qui-quan",d:"Decisió sobre com s’utilitza la informació recollida per ajustar el projecte i com es comuniquen els resultats.",ex:"Ajustar l’estratègia de difusió segons les inscripcions i comunicar les conclusions a l’equip.",no:"Guardar les dades sense fer-ne cap ús.",r:["eval-integrada","funcions-avaluacio"]}
],

test:[
{id:"s12q01",c:"avaluacio",niv:1,q:"Què és l’avaluació?",o:["Un procés sistemàtic de recollida i anàlisi d’informació per millorar","Una opinió general sobre si el projecte ha agradat","Una llista dels recursos necessaris per executar el projecte","El càlcul de l’import de cada despesa del projecte"],k:0,e:"Permet valorar què s’ha aconseguit i prendre decisions de millora."},
{id:"s12q02",c:"funcions-avaluacio",niv:1,q:"Quines són les tres funcions de l’avaluació?",o:["Valorar, aprendre i decidir","Planificar, executar i comunicar","Finançar, comprar i contractar","Segmentar, posicionar i difondre"],k:0,e:"Són les tres funcions complementàries de l’avaluació."},
{id:"s12q03",c:"eval-proces",niv:1,q:"Quin és un exemple d’avaluació del procés?",o:["El compliment del cronograma","El canvi de percepció social d’un territori","El nombre de curtmetratges produïts en un any","L’increment del públic respecte de l’any passat"],k:0,e:"El procés valora com s’ha desenvolupat i gestionat el projecte."},
{id:"s12q04",c:"eval-resultats",niv:1,q:"Augmentar el públic un 20 % respecte de l’any passat és un exemple d’avaluació de…",o:["Resultats","Procés","Impacte","Tresoreria"],k:0,e:"Els resultats valoren el grau d’assoliment dels objectius."},
{id:"s12q05",c:"eval-impacte",niv:1,q:"Quina avaluació valora canvis en les persones, el sector o el territori a mitjà i llarg termini?",o:["L’avaluació de l’impacte","L’avaluació del procés","L’avaluació dels resultats","L’avaluació contínua"],k:0,e:"L’impacte mira els canvis que el projecte ha contribuït a generar."},
{id:"s12q06",c:"eval-continua",niv:1,q:"Quan es duu a terme l’avaluació contínua?",o:["Durant l’execució del projecte","Només en acabar el projecte","Abans de definir els objectius","Un cop s’han tancat els comptes"],k:0,e:"Permet detectar desviacions i introduir millores a temps."},
{id:"s12q07",c:"eval-final",niv:1,q:"Per a què serveix l’avaluació final?",o:["Valorar els objectius assolits i orientar decisions futures","Detectar desviacions mentre el projecte s’està executant","Decidir quins recursos es compren i quins es lloguen","Escollir la identitat visual i el nom del projecte"],k:0,e:"Es fa en acabar el projecte o el període d’activitat."},
{id:"s12q08",c:"instr-quant",niv:1,q:"Quin instrument serveix per comptar el nombre d’assistents?",o:["El registre d’entrades","La pauta d’observació","La reunió de valoració","El qüestionari amb preguntes obertes"],k:0,e:"El nombre d’assistents és un indicador quantitatiu."},
{id:"s12q09",c:"instr-qual",niv:1,q:"Quin instrument serveix per observar les actituds del públic durant les activitats?",o:["Una pauta d’observació","Un registre d’entrades","Un full de control pressupostari","Una eina d’analítica digital"],k:0,e:"És un instrument per a informació qualitativa."},
{id:"s12q10",c:"instr-quant",niv:2,q:"Quin instrument mesura la desviació pressupostària?",o:["El full de control pressupostari","L’enquesta al públic","La reunió de valoració","La pauta d’observació"],k:0,e:"La desviació pressupostària és un indicador quantitatiu."},
{id:"s12q11",c:"instrument",niv:1,q:"Què és un instrument de mesura?",o:["L’eina o tècnica que recull la informació d’un indicador","El valor concret que s’espera assolir en l’indicador","La variable observable que mostra l’avaluació d’un objectiu","La persona que recull i analitza les dades del projecte"],k:0,e:"L’indicador és allò que s’observa; l’instrument és l’eina."},
{id:"s12q12",c:"eval-integrada",niv:1,q:"On s’han de fixar els moments de recollida i revisió de dades?",o:["Al cronograma del projecte","Al pressupost d’ingressos","A la identitat visual","Al dossier de premsa"],k:0,e:"L’avaluació s’integra a l’organització del projecte."},
{id:"s12q13",c:"eval-integrada",niv:1,q:"Què cal especificar sobre l’avaluació?",o:["Qui recull i analitza les dades","Quin preu tindrà cada entrada","Quin logotip s’utilitzarà","Quin mitjà farà l’entrevista"],k:0,e:"També cal fixar els moments de recollida i l’ús de la informació."},
{id:"s12q14",c:"eval-continua",niv:2,q:"Què permet l’avaluació contínua?",o:["Corregir a temps abans que s’acumulin les desviacions","Esperar el tancament per corregir els errors","Evitar comparar amb la previsió inicial","Substituir la planificació del cronograma"],k:0,e:"Actua abans que les desviacions comprometin el resultat final."},
{id:"s12q15",c:"eval-final",niv:2,q:"Quin és un exemple d’avaluació final?",o:["Comparar els resultats obtinguts amb els esperats en acabar","Detectar poques inscripcions i reforçar la difusió","Revisar cada setmana les visualitzacions en línia","Comprovar cada dia l’execució del full de control"],k:0,e:"Compara els resultats obtinguts amb els esperats i decideix sobre la continuïtat."},
{id:"s12q16",c:"instr-quant",niv:1,q:"Quin instrument s’usa per mesurar les visualitzacions en línia?",o:["Eines d’analítica digital", "Un registre d’entrades", "Una pauta d’observació", "Un full de control pressupostari"],k:0,e:"Les visualitzacions són un indicador quantitatiu."},
{id:"s12q17",c:"instr-qual",niv:1,q:"Quin instrument recull les dificultats de coordinació de l’equip?",o:["Una reunió de valoració", "Un registre d’entrades", "Una eina d’analítica digital", "Un informe de vendes"],k:0,e:"És informació qualitativa."},
{id:"s12q18",c:"eval-impacte",niv:1,q:"Quin és un exemple d’avaluació de l’impacte?",o:["El canvi dels hàbits de consum cultural", "El compliment del cronograma", "L’execució del pressupost", "La coordinació de l’equip"],k:0,e:"Les altres opcions són d’avaluació del procés."},
{id:"s12q19",c:"eval-resultats",niv:1,q:"Quina dimensió valora el grau d’assoliment dels objectius previstos?",o:["L’avaluació dels resultats", "L’avaluació del procés", "L’avaluació de l’impacte", "L’avaluació contínua"],k:0,e:"Compara el que s’ha aconseguit amb els objectius."},
{id:"s12q20",c:"eval-proces",niv:1,q:"Quina dimensió valora com s’ha desenvolupat i gestionat el projecte?",o:["L’avaluació del procés", "L’avaluació dels resultats", "L’avaluació de l’impacte", "L’avaluació final"],k:0,e:"Inclou el cronograma, el pressupost i l’equip."},
{id:"s12q21",c:"funcions-avaluacio",niv:2,q:"Què vol dir «decidir» com a funció de l’avaluació?",o:["Introduir millores o valorar la continuïtat del projecte", "Comprovar si s’han assolit els objectius previstos", "Identificar què ha funcionat i per quines raons", "Recollir les dades d’inscripcions i despeses"],k:0,e:"Les altres opcions són valorar i aprendre."},
{id:"s12q22",c:"usos-informacio",niv:2,q:"Què cal decidir sobre la informació recollida?",o:["Com s’usa per ajustar el projecte i comunicar resultats", "Quin preu tindran les entrades de la propera edició", "Quin disseny tindrà el cartell de la propera edició", "Quants voluntaris caldran per a la propera edició"],k:0,e:"També cal decidir com es comuniquen els resultats."},
{id:"s12q23",c:"eval-continua",niv:2,q:"Què observa l’avaluació contínua?",o:["Inscripcions, terminis, despeses o participació", "El canvi de percepció social a llarg termini", "Els resultats un cop acabat tot el projecte", "La decisió sobre la continuïtat del projecte"],k:0,e:"Observa dades de l’execució per ajustar a temps."},
{id:"s12q24",c:"instr-qual",niv:1,q:"Quin dels indicadors següents és qualitatiu?",o:["Les opinions dels espectadors sobre els continguts", "El nombre de visualitzacions en línia del tràiler", "El percentatge de públic jove entre els assistents", "La desviació pressupostària del pressupost total"],k:0,e:"Els altres són indicadors quantitatius."},
{id:"s12q25",c:"instr-quant",niv:1,q:"Quin dels indicadors següents és quantitatiu?",o:["El nombre de clients nous", "Els motius pels quals escullen l’empresa", "Les opinions sobre els continguts", "Les dificultats de gestió de l’equip"],k:0,e:"Es mesura numèricament."},
{id:"s12g01",c:"eval-proces",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Avaluació del procés»?",o:["Avaluació que valora com s’ha desenvolupat i gestionat el projecte","Eina o tècnica necessària per recollir la informació sobre un indicador, tant quantitatiu com qualitatiu","Avaluació que es duu a terme durant l’execució del projecte","Avaluació que es duu a terme en acabar el projecte o el període d’activitat"],k:0,e:"«Avaluació del procés»: Avaluació que valora com s’ha desenvolupat i gestionat el projecte."},
{id:"s12g02",c:"eval-resultats",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Avaluació dels resultats»?",o:["Avaluació que valora el grau d’assoliment dels objectius previstos","Avaluació que es duu a terme durant l’execució del projecte","Eina o tècnica necessària per recollir la informació sobre un indicador, tant quantitatiu com qualitatiu","Avaluació que es duu a terme en acabar el projecte o el període d’activitat"],k:0,e:"«Avaluació dels resultats»: Avaluació que valora el grau d’assoliment dels objectius previstos."},
{id:"s12g03",c:"eval-impacte",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Avaluació de l’impacte»?",o:["Avaluació que valora els canvis que el projecte ha contribuït a generar en les persones, el sector o el territori, sovint a mitjà i llarg termini","Eines per recollir informació sobre qualitat, percepcions i experiències: qüestionari amb preguntes obertes, enquesta, pauta d’observació i reunió de valoració","Eina o tècnica necessària per recollir la informació sobre un indicador, tant quantitatiu com qualitatiu","Eines per recollir informació numèrica: registre d’entrades, enquesta al públic, eines d’analítica digital i full de control pressupostari"],k:0,e:"«Avaluació de l’impacte»: Avaluació que valora els canvis que el projecte ha contribuït a generar en les persones, el sector o el territori, sovint a mitjà i llarg termini."},
{id:"s12g04",c:"eval-final",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Avaluació final»?",o:["Avaluació que es duu a terme en acabar el projecte o el període d’activitat","Avaluació que valora com s’ha desenvolupat i gestionat el projecte","Eina o tècnica necessària per recollir la informació sobre un indicador, tant quantitatiu com qualitatiu","Decisió sobre com s’utilitza la informació recollida per ajustar el projecte i com es comuniquen els resultats"],k:0,e:"«Avaluació final»: Avaluació que es duu a terme en acabar el projecte o el període d’activitat. Permet valorar l’assoliment dels objectius i el funcionament global, extreure aprenentatges i orientar decisions futures."},
{id:"s12g05",c:"instrument",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Instrument de mesura»?",o:["Eina o tècnica necessària per recollir la informació sobre un indicador, tant quantitatiu com qualitatiu","Decisió sobre com s’utilitza la informació recollida per ajustar el projecte i com es comuniquen els resultats","Avaluació que es duu a terme en acabar el projecte o el període d’activitat","Procés sistemàtic de recollida i anàlisi d’informació per valorar com s’ha desenvolupat el projecte, què s’ha aconseguit i poder prendre decisions de millora"],k:0,e:"«Instrument de mesura»: Eina o tècnica necessària per recollir la informació sobre un indicador, tant quantitatiu com qualitatiu."},
{id:"s12g06",c:"instr-quant",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Instruments per als indicadors quantitatius»?",o:["Eines per recollir informació numèrica: registre d’entrades, enquesta al públic, eines d’analítica digital i full de control pressupostari","Decisió sobre com s’utilitza la informació recollida per ajustar el projecte i com es comuniquen els resultats","Avaluació que valora els canvis que el projecte ha contribuït a generar en les persones, el sector o el territori, sovint a mitjà i llarg termini","Les tres funcions de l’avaluació: valorar si s’han assolit els objectius, aprendre què ha funcionat i què no i per quines raons, i decidir millores, reajustos o la continuïtat del projecte amb base en les evidències"],k:0,e:"«Instruments per als indicadors quantitatius»: Eines per recollir informació numèrica: registre d’entrades, enquesta al públic, eines d’analítica digital i full de control pressupostari."},
{id:"s12g07",c:"usos-informacio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Ús de la informació de l’avaluació»?",o:["Decisió sobre com s’utilitza la informació recollida per ajustar el projecte i com es comuniquen els resultats","Avaluació que valora com s’ha desenvolupat i gestionat el projecte","Procés sistemàtic de recollida i anàlisi d’informació per valorar com s’ha desenvolupat el projecte, què s’ha aconseguit i poder prendre decisions de millora","Avaluació que es duu a terme en acabar el projecte o el període d’activitat"],k:0,e:"«Ús de la informació de l’avaluació»: Decisió sobre com s’utilitza la informació recollida per ajustar el projecte i com es comuniquen els resultats."}
]};
SS[12]=S;
})(window.SESS);
