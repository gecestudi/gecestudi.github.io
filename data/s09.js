(function(SS){
var S={n:9,bloc:"Bloc 3",title:"Planificació i cronograma",
lead:"Quan i en quin ordre es farà el projecte?",
cats:{pla:"Planificar i cronograma",ele:"Tasques, durades i ordre",ter:"Fites, deadlines i retrotiming",gan:"Gantt i seguiment",ris:"Imprevistos i decisions"},

taules:[
{id:"t-planificar",h:"Què fa la planificació",cols:["Acció","Què implica"],rows:[
["Determina","Què s’ha de fer, en quin ordre i amb quins recursos disponibles."],
["Estima","El temps real de cada tasca, incloent-hi revisions i aprovacions."],
["Identifica","Les dependències entre tasques i les fites crítiques del projecte."],
["Assigna i revisa","Responsabilitats i terminis, i reacciona als canvis amb criteri."]]},
{id:"t-inamovibles",h:"Dates que no es poden moure",cols:["Projecte","Per què la data és inamovible"],rows:[
["Festival","Obre portes un dia concret: les entrades estan venudes i els ponents, confirmats."],
["Curtmetratge","El termini de lliurament a la convocatòria no admet pròrrogues."],
["Campanya","S’estrena el dia anunciat públicament. Canviar-lo seria una crisi de comunicació."]]},
{id:"t-sis",h:"Els sis elements del cronograma",cols:["Element","Què és"],rows:[
["Fases","Grans etapes de la producció que estructuren el calendari."],
["Tasques","Accions concretes i executables dins de cada fase."],
["Durades","Temps necessari i realista per completar cada tasca."],
["Dependències","Quines tasques han d’anar abans i quines poden coincidir."],
["Fites","Resultats o decisions clau verificables, sense durada."],
["Responsables","Persones encarregades d’executar i fer el seguiment de cada tasca."]]},
{id:"t-fases",h:"Fases segons el tipus de projecte",cols:["Projecte","Fases"],rows:[
["Curtmetratge","Preproducció, rodatge, postproducció."],
["Festival","Preparació, programació, producció, celebració, tancament."],
["Pòdcast","Desenvolupament, gravació, edició, distribució."]]},
{id:"t-tasques-curt",h:"Tasques de la fase de preproducció d’un curtmetratge",cols:["Tasca","Acció executable"],rows:[
["1","Escriure i validar el guió."],
["2","Elaborar el pressupost."],
["3","Seleccionar l’equip tècnic i artístic."],
["4","Buscar les localitzacions."],
["5","Preparar el pla de rodatge."],
["6","Gestionar els permisos."]]},
{id:"t-temps",h:"Temps de treball i temps de calendari",cols:["","Durada","Què compta"],rows:[
["Disseny d’un cartell: temps de treball","3 dies","Disseny efectiu."],
["Disseny d’un cartell: temps de calendari","2 setmanes","Aprovació de direcció, revisió d’identitat i validació final del client."]]},
{id:"t-relacions",h:"Tres relacions entre tasques",cols:["Relació","Què és","Exemple"],rows:[
["Seqüencials","Tasques que es fan una després de l’altra, seguint un ordre establert.","Primer es roda i després es munten les imatges."],
["Simultànies","Tasques que es poden executar al mateix temps.","La recerca de localitzacions i el càsting poden avançar en paral·lel."],
["Dependents","Tasques que necessiten que una altra tasca o decisió assoleixi un punt determinat abans de poder començar o acabar.","La impressió necessita que el disseny i els continguts estiguin aprovats."]]},
{id:"t-fita-deadline",h:"Fita i deadline",cols:["","Fita","Deadline"],rows:[
["Què és","Un resultat assolit o una decisió.","El límit màxim per complir una tasca o un lliurament."],
["Durada","No en té.","És una data."],
["Pregunta que respon","Què s’ha assolit?","Fins quan es pot lliurar?"],
["Exemple","Programa validat per direcció, prevista per al 30 de gener.","Últim dia per lliurar els arxius a la impremta: el 2 de febrer."]]},
{id:"t-retro",h:"Els tres passos del retrotiming",cols:["Pas","Què es fa"],rows:[
["1. Fixar la data","Establir el calendari del projecte."],
["2. Definir lliurables","Especificar els resultats esperats."],
["3. Traçar tasca a tasca","Planificar les activitats individuals."]]},
{id:"t-retro-ex",h:"Exemple: el programa imprès d’un festival",cols:["Data","Què passa"],rows:[
["9 de febrer","Recepció d’exemplars i roda de premsa."],
["2 de febrer","Deadline: últim dia per lliurar els arts finals a la impremta. La impremta necessita 7 dies des de la recepció dels arxius fins al lliurament."],
["30 de gener","Fita: programa validat (data prevista)."],
["28 de gener","Maquetació finalitzada."],
["25 de gener","Continguts tancats."]]},
{id:"t-gantt-lectura",h:"Com es llegeix un Gantt",cols:["Element","Què mostra"],rows:[
["Eix vertical","Llista de tasques i, si escau, el responsable de cadascuna."],
["Eix horitzontal","Escala temporal: dies, setmanes o mesos, segons la durada del projecte."],
["Barra","Marca l’inici i el final de cada tasca; la longitud indica la durada."],
["Fita","Data clau sense durada: una decisió, un lliurament o un punt de control."]]},
{id:"t-festival",h:"Qui és responsable de què en un festival",cols:["Àrea","Responsabilitat"],rows:[
["Producció tècnica","Gestiona espais, proveïdors, logística i pressupost operatiu."],
["Programació","Tanca els continguts, gestiona els drets i confirma els ponents o artistes."],
["Comunicació","Difon el festival, gestiona la premsa i les xarxes socials."],
["Coordinació","Valida el conjunt, pren decisions transversals i gestiona les aprovacions."]]},
{id:"t-estrena-revela",h:"Què revela el Gantt de l’estrena",cols:["Lectura","Què s’observa"],rows:[
["Tasques simultànies","La comunicació, les invitacions i la coordinació tècnica avancen en paral·lel."],
["Dependències","No es pot tancar l’escaleta sense confirmar els participants i les necessitats tècniques."],
["Responsabilitats","Cada tasca té una persona encarregada del seu compliment."],
["Riscos","Un retard en la confirmació de la sala o en la preparació tècnica pot comprometre l’estrena."]]},
{id:"t-cataleg-ordre",h:"El catàleg: com es condicionen les tasques",cols:["Tasques","Ordre i setmanes"],rows:[
["Pressupostos i estructura","Es resolen a S1 perquè bloquegen la resta."],
["Recopilació i maquetació","La recopilació de textos i imatges (S1 a S2) permet iniciar la maquetació a S3, mentre l’edició dels textos es completa a S3."],
["Galerades, correccions i validació","Cada revisió depèn de l’anterior: les galerades es revisen a S4 i S5 i la validació final es fa a S5."],
["Arts finals i impressió","A S5 l’ordre és validació final, arts finals i inici de la impressió, encara que ocupin la mateixa columna. La impressió dura S5 i S6."],
["Distribució","S6, una fita ajustada, sense marge: qualsevol retard la desplaça."]]},
{id:"t-seguiment",h:"Del Gantt al seguiment",cols:["Pas","Què es fa"],rows:[
["1. Planificar","Calendari, tasques i responsables."],
["2. Executar","Posar en marxa les tasques."],
["3. Fer seguiment","Contrastar la previsió amb l’estat real."],
["4. Corregir","Redistribuir recursos o ajustar terminis davant desviacions."]]},
{id:"t-fitxa",h:"La fitxa de seguiment",cols:["Tasca","Responsable","Inici","Final","Deadline","Estat","Observacions"],rows:[
["Exemple de tasca","Nom o àrea","dd/mm","dd/mm","dd/mm","En curs","Decisions rellevants"]]},
{id:"t-imprevistos",h:"Què pot descarrilar el calendari",cols:["Imprevist","Conseqüència"],rows:[
["Aprovació tardana","Una validació que no arriba a temps bloqueja tota la cadena dependent."],
["Convidat que cancel·la","Un ponent o artista que no confirma a última hora pot afectar la programació."],
["Proveïdor que no lliura","Materials, equipament o serveis que no arriben en el termini pactat."],
["Problema tècnic","Errors en arxius, equipament defectuós o incompatibilitats de programari."]]},
{id:"t-marges",h:"Marges de temps i contingències",cols:["Marge","Per què cal"],rows:[
["Revisió i exportació","Tota tasca creativa requereix temps per revisar, corregir i exportar en el format correcte."],
["Comprovacions tècniques","Les proves de so, llum, compatibilitat de formats o configuració de plataformes no surten bé a primer intent."],
["Incidències de darrera hora","Reserves de temps per absències, canvis de criteri o sol·licituds de modificació no previstes."]]},
{id:"t-protocol",h:"Quan una tasca s’endarrereix",cols:["Pas","Què es fa"],rows:[
["1. Identificar","La causa del retard i la seva magnitud real: quants dies o setmanes representa."],
["2. Detectar","Quines tasques dependents es veuen afectades i fins a quin punt."],
["3. Valorar","Les alternatives possibles i els seus costos en temps, recursos o qualitat."],
["4. Decidir i comunicar","Establir prioritats, actualitzar el cronograma i informar tot l’equip implicat."]]},
{id:"t-programa-sol",h:"El programa imprès: solucions i decisions",cols:["Accions immediates","Plans B realistes","Responsabilitats"],rows:[
["Fixar hora límit de validació amb direcció. Confirmar disponibilitat i hora de tall amb la impremta. Preparar comprovacions tècniques mentre s’espera. Comunicar risc i decisió a l’equip.","Negociar impressió urgent, si la impremta ho confirma, amb una despesa afegida. Distribució parcial o escalonada. Publicar el programa digital complet al web del festival i a les xarxes. Reduir tiratge o acabats només si no exigeix crear o remaquetar continguts.","Direcció valida els continguts. Coordinació gestiona calendari i riscos. La impremta confirma terminis. Producció no imprimeix sense l’ok."]]},
{id:"t-podcast-sol",h:"El primer episodi: possibles solucions",cols:["Opció","Quan té sentit"],rows:[
["A. Reordenar episodis","Només si el segon episodi té el guió aprovat i hi ha equip i convidats disponibles."],
["B. Substituir convidat","Només si conserva la coherència editorial i es pot preparar a temps."],
["C. Adaptar el format","Gravar sense convidat extern, només si el guió es pot reformular amb qualitat dins del termini."],
["D. Ajornar l’estrena","Només si les altres opcions són inviables, i comunicant-ho amb transparència."]]},
{id:"t-errors",h:"Errors habituals de planificació",cols:["Error","Per què és un problema"],rows:[
["Tasques massa generals","«Fer la difusió» no és planificable: cal desglossar fins a l’acció concreta i executable."],
["Durades optimistes sense justificació","Subestimar el temps de cada tasca és la causa número 1 de retards en cadena."],
["Dependències ignorades","No identificar quines tasques bloquegen les altres genera conflictes imprevisibles."],
["Sobrecàrrega d’una sola persona","Concentrar responsabilitats en un únic membre de l’equip és un risc operatiu greu."],
["Absència de marges i de seguiment","Sense temps de contingència ni revisió periòdica, qualsevol desviació pot ser fatal."]]},
{id:"t-prioritats",h:"Davant un deadline inamovible, què prioritzem",cols:["Variable","Opció"],rows:[
["Temps","Lliurar a temps, sigui com sigui."],
["Qualitat","Lliurar bé, encara que s’endarrereixi."],
["Abast","Mantenir tot el que s’havia previst."],
["Cost","No superar el pressupost disponible."]]},
{id:"t-metode",h:"Els cinc passos per construir un Gantt",cols:["Pas","Què es fa"],rows:[
["1. Definir el projecte","Concretar quin projecte es planifica."],
["2. Agrupar fases","Dividir la producció en grans etapes."],
["3. Estimar durades","Calcular el temps realista de cada tasca."],
["4. Assignar responsables","Una persona per tasca, d’acord amb l’estructura organitzativa."],
["5. Ordenar dependències","Establir quines tasques van abans i quines coincideixen."]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Planificació","Què s’ha de fer, en quin ordre i amb quins recursos?"],
["Cronograma i Gantt","Quan es fa cada tasca, qui n’és responsable i quan s’assoleixen les fites?"],
["Fita i deadline","Què s’ha assolit i fins quan es pot lliurar?"],
["Retrotiming","Quan s’ha de començar si la data final no es pot moure?"],
["Seguiment i marges","Què s’ha fet realment i com es respon als imprevistos?"]]}
],

gantts:[
{id:"g-estrena",h:"Gantt 1: estrena d’una pel·lícula (8 setmanes)",setm:8,rows:[
["1. Preproducció"],
["Confirmar sala i data","Persona A",1,2],
["Definir pressupost i proveïdors","Persona B",1,3],
["Preparar materials de comunicació","Persona C",2,4],
["2. Preparació i coordinació"],
["Gestionar invitacions i convidats","Persona D",3,6],
["Activar campanya i premsa","Persona E",4,7],
["Coordinar projecció i necessitats tècniques","Persona F",5,7],
["Tancar escaleta i acreditacions","Persona G",6,7],
["3. Execució"],
["Executar estrena i recepció de públic","Persona A",8,8]]},
{id:"g-cataleg",h:"Gantt 2: edició d’un catàleg (6 setmanes)",setm:6,rows:[
["1. Preproducció"],
["Pressupost de continguts","Persona C",1,1],
["Pressupost de disseny i impressió","Persona E",1,1],
["Pressupost d’edició","Persona B",1,1],
["Definir estructura i continguts","Persona A",1,1],
["Recopilar textos i imatges","Persona D",1,2],
["Redactar i editar textos","Persona C",2,3],
["2. Producció"],
["Disseny i maquetació","Persona E",3,4],
["Revisió de galerades","Persona A",4,5],
["Aplicar correccions","Persona D",5,5],
["Validació final","Persona A",5,5],
["3. Impressió i distribució"],
["Preparar arts finals","Persona E",5,5],
["Impressió","Persona B",5,6],
["Distribució","Persona H",6,6]]}
],

objectius:[
"Explicar què significa planificar i per què una llista de tasques no és un cronograma.",
"Identificar els sis elements d’un cronograma i distingir fita i deadline.",
"Aplicar el retrotiming a partir d’una data inamovible i llegir un diagrama de Gantt.",
"Planificar el seguiment, els marges i la resposta a retards i imprevistos."],

estudia:[
{id:"lloc",h:"Planificar: de la idea dissenyada a un calendari viable",b:[
{p:"El Bloc 3 respon a com es fa possible el projecte. La sessió 8 ha definit amb qui i amb què. Aquesta sessió respon a la pregunta següent: quan i en quin ordre. Convertir una proposta en una producció viable és el primer acte de producció real."},
{p:"El cronograma ha de ser coherent amb els recursos i l’estructura que s’han definit a la sessió 8."},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"planificar",h:"Què significa planificar",b:[
{p:"[[planificar|Planificar]] no és fer una llista de coses per fer. És un acte de raonament estratègic sobre la producció."},
{t:"t-planificar"}]},

{id:"dates",h:"Dates que no es poden moure",b:[
{p:"En la gestió de projectes culturals i audiovisuals, les dates finals rarament són negociables. Cada tipologia de projecte té una [[data-inamovible|data inamovible]]."},
{t:"t-inamovibles"},
{impl:"La data inamovible és el punt de partida de la planificació: s’hi arriba des d’ella, no des de l’inici."}]},

{id:"cronograma",h:"El cronograma i els seus sis elements",b:[
{p:"Un [[cronograma]] és la representació temporal del projecte: mostra quan es realitzen les tasques, qui n’és responsable i quan s’han d’assolir les fites. Una llista de tasques no és suficient: cal visualitzar com s’articulen en el temps, quines coincideixen i quines en bloquegen d’altres."},
{t:"t-sis"}]},

{id:"fases",h:"Les fases: no hi ha un únic model",b:[
{p:"Les [[fase|fases]] s’adapten al tipus de projecte. Cada producció té la seva pròpia lògica temporal."},
{t:"t-fases"}]},

{id:"tasques",h:"Identificar les tasques",b:[
{p:"Una fase agrupa diverses [[tasca|tasques]] i cada tasca és una acció executable. Per exemple, en la preproducció d’un curtmetratge:"},
{t:"t-tasques-curt"},
{impl:"«Fer la difusió» no és una tasca planificable. Una tasca ha de ser una acció concreta i executable."}]},

{id:"durades",h:"Estimar durades realistes",b:[
{p:"Estimar el temps d’una tasca no és intuïtiu: cal considerar la complexitat real, els recursos disponibles, els terminis dels proveïdors i els processos d’aprovació interns."},
{p:"La clau pràctica és distingir entre [[temps-treball-calendari|temps de treball i temps de calendari]]. Les aprovacions i les esperes d’altres persones allarguen el calendari sense afegir hores de feina."},
{t:"t-temps"}]},

{id:"ordre",h:"Ordenar les tasques",b:[
{p:"Comprendre la relació entre tasques és essencial per construir un cronograma realista. Hi ha tres tipus de relació: [[relacio-sequencial|seqüencials]], [[relacio-simultania|simultànies]] i [[relacio-dependent|dependents]]."},
{t:"t-relacions"},
{p:"Identificar aquestes relacions permet establir les [[dependencia-tasques|dependències]] del cronograma: quines tasques han d’anar abans i quines poden coincidir."}]},

{id:"fites",h:"Les fites del projecte",b:[
{p:"Una [[fita]] (milestone) és el que s’ha assolit: un resultat verificable o una decisió. No és una data límit i no té durada. Per exemple, una fita és «programa validat per direcció», prevista per al 30 de gener. Validar no és el final: després encara cal preparar els arts finals i lliurar-los."}]},

{id:"responsable",h:"Incorporar el responsable",b:[
{p:"Cada tasca ha de tenir un [[responsable-tasca|responsable]] del seu seguiment i del compliment del termini. Sense un nom concret assignat, la tasca no s’executarà de manera fiable. El responsable coordina, pren decisions i respon del resultat davant l’equip."},
{p:"En un festival, la distribució de responsabilitats ha de ser clara i sense solapaments. Cada àrea té el seu àmbit d’acció."},
{t:"t-festival"},
{impl:"Els responsables s’assignen d’acord amb l’estructura organitzativa definida a la sessió 8."}]},

{id:"deadline",h:"El deadline",b:[
{p:"Un [[deadline]] és el límit màxim per complir una tasca o un lliurament: una data. Per exemple, si la roda de premsa del programa és el 9 de febrer i la impremta necessita els arxius 7 dies abans, el 2 de febrer és el deadline de lliurament dels arxius. Si l’equip no els envia aquell dia, posa en risc la distribució del programa."},
{t:"t-fita-deadline"}]},

{id:"retrotiming",h:"La planificació retrospectiva",b:[
{p:"El [[retrotiming]] és una tècnica de planificació que parteix de la data final d’un projecte i organitza les tasques cap enrere, establint els terminis necessaris per arribar-hi a temps. Es parteix sempre de la data inamovible i es planifica cap enrere, tasca a tasca, fins a determinar quan cal començar."},
{t:"t-retro"},
{p:"Exemple: el programa imprès d’un festival. Es parteix de la roda de premsa del 9 de febrer i es planifica cap enrere. La impremta necessita 7 dies des de la recepció dels arxius fins al lliurament dels exemplars."},
{t:"t-retro-ex"},
{p:"Entre el 30 de gener i el 2 de febrer es preparen i comproven els arts finals."}]},

{id:"gantt",h:"El diagrama de Gantt",b:[
{p:"El [[gantt|diagrama de Gantt]] és un cronograma visual: les tasques apareixen en files (eix vertical) i el temps en columnes (eix horitzontal). Les barres horitzontals mostren la durada de cada tasca i les coincidències entre elles. És l’eina estàndard en producció cultural i audiovisual per comunicar el calendari a l’equip, detectar dependències i fer el seguiment de l’execució."},
{t:"t-gantt-lectura"}]},

{id:"gantt-estrena",h:"Gantt 1: l’estrena d’una pel·lícula",b:[
{p:"En aquest Gantt, les caselles marcades indiquen les setmanes en què cada tasca està activa. Els responsables s’han substituït per lletres perquè es vegi que cada tasca en té un."},
{g:"g-estrena"},
{t:"t-estrena-revela"}]},

{id:"gantt-cataleg",h:"Gantt 2: l’edició d’un catàleg",b:[
{p:"El catàleg ha d’estar distribuït abans de la inauguració, a la setmana 6. Per això la data d’impressió condiciona tot el calendari."},
{g:"g-cataleg"},
{t:"t-cataleg-ordre"},
{cas:{h:"Un cas: les galerades arriben dos dies tard",p:"Les galerades arriben dos dies més tard del previst. Quines tasques es veuen afectades i quin marge de maniobra hi ha? Una decisió possible és prioritzar la revisió de galerades per recuperar els dos dies, a S4 i S5. Una altra és negociar terminis amb la impremta per guardar una franja d’impressió dins S5 i S6. La distribució a S6 és una fita ajustada, sense marge: qualsevol retard la desplaça."}}]},

{id:"validacio",h:"Una dependència crítica: la validació del client",b:[
{p:"En una campanya audiovisual amb client extern, la [[validacio-critica|validació]] és una dependència crítica que sovint s’infravalora en la planificació. Si la validació arriba tard, es bloqueja l’edició definitiva, les adaptacions per a xarxes socials i la publicació coordinada, i el llançament pot quedar compromès."},
{impl:"La solució preventiva és pactar els terminis d’aprovació per escrit abans de començar el projecte i incloure’ls explícitament en el cronograma com a deadlines interns del client."}]},

{id:"seguiment",h:"Del Gantt al seguiment",b:[
{p:"El Gantt permet planificar quan s’ha de fer cada tasca i qui n’és responsable. Però en començar la producció cal comprovar què s’ha fet realment, detectar retards i prendre decisions."},
{t:"t-seguiment"},
{p:"La [[fitxa-seguiment|fitxa de seguiment]] és el document viu que permet a l’equip saber en tot moment l’estat real de cada tasca."},
{t:"t-fitxa"},
{p:"La planificació inicial és una hipòtesi de treball: la millor estimació possible en el moment de dissenyar el calendari. No és una previsió immutable. El seguiment és el que transforma el Gantt en una eina útil: compara el calendari previst amb el real, identifica desviacions de manera primerenca i obliga a actualitzar responsables i terminis. Un Gantt que no s’actualitza és un [[document-viu|document mort]]."}]},

{id:"imprevistos",h:"Imprevistos i marges de temps",b:[
{p:"La pregunta no és si hi haurà [[imprevist|imprevistos]], sinó com es respondrà quan arribin."},
{t:"t-imprevistos"},
{p:"El [[marge-temps|marge de temps]] és una decisió de producció conscient: protegeix el projecte dels imprevistos inevitables."},
{t:"t-marges"},
{impl:"No es col·loquen totes les tasques al límit del deadline extern. Un cronograma sense marge és un cronograma que fallarà."}]},

{id:"retard",h:"Quan una tasca s’endarrereix",b:[
{p:"El [[protocol-retard|protocol de resposta]] davant un retard és tan important com la planificació prèvia. Seguir uns passos clars evita decisions precipitades."},
{t:"t-protocol"}]},

{id:"cas-programa",h:"Cas: el programa imprès",b:[
{p:"Falten 5 dies per a la roda de premsa. El programa està maquetat, però la direcció encara no ha donat l’ok final. La impressió triga 3 dies i la distribució 1 dia. Els arts finals s’han de preparar i lliurar a la impremta després de la validació i abans d’iniciar la impressió."},
{p:"Càlcul: impressió (3 dies) més distribució (1 dia) són 4 dies. Si en falten 5, el marge màxim conjunt per a la validació i la preparació dels arts finals és d’1 dia, i en realitat menys per a la validació. Si la preparació requereix temps, el marge efectiu de decisió és inferior a un dia."},
{t:"t-programa-sol"},
{impl:"La validació és una fita crítica: cal fixar-ne el termini abans que bloquegi la producció."}]},

{id:"cas-podcast",h:"Cas: el primer episodi d’un pòdcast",b:[
{p:"Una productora ha anunciat públicament l’estrena d’una temporada de pòdcast en tres setmanes. El guió del primer episodi ja està aprovat, però el convidat principal cancel·la dos dies abans de la gravació. El calendari de gravació i postproducció és ajustat i la data d’estrena és pública. El segon episodi té el guió preparat, però no està confirmat que pugui gravar-se."},
{p:"Quatre vies de resposta, amb condicions:"},
{t:"t-podcast-sol"},
{impl:"Abans de decidir cal verificar la disponibilitat de persones, estudi, enregistrament, muntatge, revisió i publicació, i l’impacte en qualitat, cost i terminis."}]},

{id:"errors",h:"Errors habituals de planificació",b:[
{p:"Aprendre a identificar i evitar els errors més comuns és tan important com aprendre a construir un cronograma correctament. Cinc són [[errors-planificacio|errors habituals]]."},
{t:"t-errors"}]},

{id:"prioritats",h:"Davant un deadline inamovible, què prioritzem",b:[
{p:"Davant un deadline inamovible, es posen en joc quatre variables: temps, qualitat, abast i cost. Les [[prioritats-deadline|prioritats]] no són úniques."},
{t:"t-prioritats"},
{p:"Quines decisions són negociables? Quines podrien comprometre el sentit del projecte? No hi ha una resposta única: depèn del context, del projecte i dels compromisos adquirits."}]},

{id:"metode",h:"Com es construeix un Gantt",b:[
{p:"Construir un Gantt sòlid i realista segueix cinc passos."},
{t:"t-metode"},
{impl:"Per ordenar el temps, es fa retrotiming: es comença per la data inamovible i es planifica cap enrere."}]},

{id:"sintesi",h:"Síntesi: planificar és produir",b:[
{p:"Planificar és convertir una proposta en una producció viable. Els deadlines condicionen tot el calendari: la data final inamovible és el punt de partida. El Gantt visualitza el que els llistats no mostren: tasques, responsables, durades, simultaneïtats i dependències en un sol document. I el seguiment és el que fa útil la planificació: un cronograma que no s’actualitza ni guia decisions no serveix."},
{t:"t-resum"},
{p:"La sessió 10 respon a com es construeix percepció, relació i visibilitat, amb el pla de comunicació."}]}
],

concepts:[
{id:"planificar",t:"Planificació",cat:"pla",sec:"planificar",d:"Acte de raonament estratègic sobre la producció: determina què s’ha de fer, en quin ordre i amb quins recursos, estima el temps real de cada tasca, identifica dependències i fites, i assigna i revisa responsabilitats i terminis.",ex:"Convertir una proposta en una producció viable abans de començar a produir.",no:"Fer una llista de coses per fer.",r:["cronograma","retrotiming"]},
{id:"data-inamovible",t:"Data inamovible",cat:"pla",sec:"dates",d:"Data final que rarament és negociable i que condiciona tot el calendari. És el punt de partida de la planificació.",ex:"L’obertura de portes d’un festival amb entrades venudes, o el termini d’una convocatòria sense pròrrogues.",no:"Una data orientativa que es pot ajustar.",r:["retrotiming","deadline"]},
{id:"cronograma",t:"Cronograma",cat:"pla",sec:"cronograma",d:"Representació temporal del projecte: mostra quan es realitzen les tasques, qui n’és responsable i quan s’han d’assolir les fites. Té sis elements: fases, tasques, durades, dependències, fites i responsables.",ex:"Un calendari amb fases, tasques, durades, dependències, fites i responsables.",no:"Una llista de tasques sense relació en el temps.",r:["gantt","fase"]},
{id:"fase",t:"Fase",cat:"ele",sec:"fases",d:"Gran etapa de la producció que estructura el calendari. S’adapta al tipus de projecte i agrupa diverses tasques.",ex:"Preproducció, rodatge i postproducció en un curtmetratge.",no:"Una tasca concreta o un model únic vàlid per a tots els projectes.",r:["tasca","cronograma"]},
{id:"tasca",t:"Tasca",cat:"ele",sec:"tasques",ref:8,d:"Acció concreta i executable dins d’una fase. Cada tasca ha de tenir un responsable i una durada realista.",ex:"Gestionar els permisos, en la preproducció d’un curtmetratge.",no:"Una fase ni una formulació massa general com «fer la difusió».",r:["fase","responsable-tasca"]},
{id:"temps-treball-calendari",t:"Temps de treball i temps de calendari",cat:"ele",sec:"durades",d:"El temps de treball és el que requereix la feina efectiva; el temps de calendari és el que passa de fet, incloent aprovacions i esperes d’altres persones, que allarguen el calendari sense afegir hores de feina.",ex:"Un cartell té 3 dies de disseny efectiu, però 2 setmanes de calendari si ha de passar per diverses aprovacions.",no:"La durada d’una tasca comptant només les hores de feina.",r:["cronograma"]},
{id:"relacio-sequencial",t:"Tasques seqüencials",cat:"ele",sec:"ordre",d:"Tasques que es fan una després de l’altra, seguint un ordre establert.",ex:"Primer es roda i després es munten les imatges.",no:"Tasques que es poden fer alhora.",r:["relacio-simultania","relacio-dependent"]},
{id:"relacio-simultania",t:"Tasques simultànies",cat:"ele",sec:"ordre",d:"Tasques que es poden executar al mateix temps, avançant en paral·lel sense que l’una depengui de l’altra.",ex:"La recerca de localitzacions i el càsting.",no:"Tasques que es fan una després de l’altra.",r:["relacio-sequencial","relacio-dependent"]},
{id:"relacio-dependent",t:"Tasques dependents",cat:"ele",sec:"ordre",d:"Tasques que necessiten que una altra tasca o decisió assoleixi un punt determinat abans de poder començar o acabar.",ex:"La impressió necessita que el disseny i els continguts estiguin aprovats.",no:"Tasques independents que avancen alhora.",r:["dependencia-tasques","relacio-sequencial"]},
{id:"dependencia-tasques",t:"Dependència entre tasques",cat:"ele",sec:"ordre",d:"Relació que indica quines tasques han d’anar abans i quines poden coincidir. No identificar-la genera conflictes imprevisibles.",ex:"No es pot tancar l’escaleta sense confirmar els participants i les necessitats tècniques.",no:"Una llista de tasques sense ordre.",r:["relacio-dependent","errors-planificacio"]},
{id:"fita",t:"Fita",cat:"ter",sec:"fites",d:"Resultat o decisió clau verificable que s’ha assolit. No té durada i no és una data límit, encara que tingui una data prevista.",ex:"Programa validat per direcció, amb data prevista el 30 de gener.",no:"Un deadline, que és el límit per lliurar.",r:["deadline","cronograma"]},
{id:"deadline",t:"Deadline",cat:"ter",sec:"deadline",d:"Límit màxim per complir una tasca o un lliurament: una data. Marca fins quan es pot lliurar.",ex:"El 2 de febrer, últim dia per lliurar els arxius a la impremta si la roda de premsa és el 9 de febrer.",no:"Una fita, que és un resultat assolit.",r:["fita","retrotiming"]},
{id:"retrotiming",t:"Retrotiming",cat:"ter",sec:"retrotiming",d:"Tècnica de planificació retrospectiva que parteix de la data final inamovible i organitza les tasques cap enrere, tasca a tasca, per determinar quan cal començar. Té tres passos: fixar la data, definir lliurables i traçar tasca a tasca.",ex:"Partir de la roda de premsa del 9 de febrer i planificar cap enrere fins a la maquetació i el tancament de continguts.",no:"Planificar des del primer dia cap endavant.",r:["data-inamovible","deadline"]},
{id:"responsable-tasca",t:"Responsable d’una tasca",cat:"ele",sec:"responsable",d:"Persona encarregada del seguiment de la tasca i del compliment del termini. Coordina, pren decisions i respon del resultat davant l’equip. Sense un nom concret assignat, la tasca no s’executarà de manera fiable.",ex:"En un festival, la coordinació valida el conjunt i la programació confirma els ponents.",no:"Una àrea o un equip sense una persona concreta.",r:["cronograma"]},
{id:"gantt",t:"Diagrama de Gantt",cat:"gan",sec:"gantt",d:"Cronograma visual en què les tasques apareixen en files (eix vertical) i el temps en columnes (eix horitzontal). Les barres mostren la durada de cada tasca i les coincidències entre elles. Serveix per comunicar el calendari, detectar dependències i fer seguiment.",ex:"Un Gantt de l’estrena d’una pel·lícula amb tasques, responsables i setmanes.",no:"Una llista de tasques sense escala temporal.",r:["cronograma","document-viu"]},
{id:"validacio-critica",t:"Validació com a dependència crítica",cat:"gan",sec:"validacio",d:"En projectes amb client extern, la validació és una dependència que sovint s’infravalora: si arriba tard, bloqueja l’edició, les adaptacions i el llançament. Es previne pactant terminis d’aprovació per escrit i incloent-los al cronograma com a deadlines interns del client.",ex:"En una campanya, pactar abans de començar quan ha de validar el client.",no:"Un tràmit sense conseqüències sobre el calendari.",r:["dependencia-tasques","deadline"]},
{id:"fitxa-seguiment",t:"Fitxa de seguiment",cat:"gan",sec:"seguiment",d:"Document viu que permet a l’equip saber l’estat real de cada tasca. Recull tasca, responsable, inici, final, deadline, estat i observacions.",ex:"Una taula amb l’estat «en curs» i les decisions rellevants de cada tasca.",no:"El Gantt inicial.",r:["document-viu","gantt"]},
{id:"document-viu",t:"Gantt com a document viu",cat:"gan",sec:"seguiment",d:"La planificació inicial és una hipòtesi de treball, no una previsió immutable. El seguiment compara el previst amb el real, identifica desviacions i obliga a actualitzar responsables i terminis. Un Gantt que no s’actualitza és un document mort.",ex:"Actualitzar el calendari cada vegada que una tasca s’endarrereix.",no:"Un document que es redacta una sola vegada.",r:["fitxa-seguiment","protocol-retard"]},
{id:"imprevist",t:"Imprevistos del calendari",cat:"ris",sec:"imprevistos",d:"Fets que poden descarrilar el calendari: aprovació tardana, convidat que cancel·la, proveïdor que no lliura i problema tècnic. La pregunta no és si n’hi haurà, sinó com es respondrà.",ex:"Un ponent que no confirma a última hora.",no:"Fets excepcionals que només passen en projectes mal planificats.",r:["marge-temps","protocol-retard"]},
{id:"marge-temps",t:"Marge de temps",cat:"ris",sec:"imprevistos",d:"Reserva de temps decidida de manera conscient que protegeix el projecte dels imprevistos inevitables: revisió i exportació, comprovacions tècniques i incidències de darrera hora.",ex:"No col·locar totes les tasques al límit del deadline extern.",no:"Temps perdut que cal eliminar del cronograma.",r:["imprevist","deadline"]},
{id:"protocol-retard",t:"Protocol davant d’un retard",cat:"ris",sec:"retard",d:"Procediment en quatre passos davant d’un retard: identificar la causa i la magnitud, detectar les tasques dependents afectades, valorar les alternatives i els seus costos, i decidir i comunicar.",ex:"Calcular que un retard de dos dies afecta la impressió i decidir una alternativa.",no:"Reaccionar de manera precipitada sense valorar alternatives.",r:["imprevist","document-viu"]},
{id:"errors-planificacio",t:"Errors habituals de planificació",cat:"ris",sec:"errors",d:"Errors freqüents en planificar: tasques massa generals, durades optimistes sense justificació, dependències ignorades, sobrecàrrega d’una sola persona i absència de marges i de seguiment.",ex:"Escriure «fer la difusió» com si fos una tasca.",no:"Imprevistos externs impossibles d’evitar.",r:["dependencia-tasques","marge-temps"]},
{id:"prioritats-deadline",t:"Prioritats davant d’un deadline",cat:"ris",sec:"prioritats",d:"Davant d’un deadline inamovible es posen en joc temps, qualitat, abast i cost. No hi ha una resposta única: depèn del context, del projecte i dels compromisos adquirits.",ex:"Decidir si es manté tot l’abast o es redueix per lliurar bé i a temps.",no:"Una regla que prescriu sempre lliurar a temps.",r:["data-inamovible","deadline"]}
],

test:[
{id:"s9q01",c:"planificar",niv:1,q:"Quina descripció de planificar és més completa?",o:["Raonar estratègicament què cal fer, en quin ordre i amb quins recursos","Fer una llista de les coses que cal fer abans de l’estrena","Escollir la data final i deixar que l’equip s’organitzi","Assignar un responsable a cada àrea de l’organització"],k:0,e:"Planificar és un acte de raonament estratègic, no una simple llista."},
{id:"s9q02",c:"planificar",niv:2,q:"Què fa part de planificar, a més d’ordenar les tasques?",o:["Estimar el temps real de cada tasca, amb revisions i aprovacions","Fixar el pressupost total de la producció","Escollir el públic destinatari del projecte","Decidir la forma jurídica de l’organització"],k:0,e:"Planificar estima el temps real, identifica dependències i assigna responsabilitats."},
{id:"s9q03",c:"data-inamovible",niv:2,q:"Quina situació correspon a una data inamovible?",o:["Un festival amb entrades venudes i ponents confirmats","Una tasca interna que es pot fer qualsevol dia","Una reunió d’equip que es pot ajornar sense efecte","Una revisió de textos sense lliurament extern"],k:0,e:"Les dates finals dels projectes culturals rarament són negociables."},
{id:"s9q04",c:"data-inamovible",niv:4,q:"Un curtmetratge s’ha de lliurar a una convocatòria sense pròrrogues. Com condiciona la planificació?",o:["La data final és el punt de partida i es planifica cap enrere","Es planifica des de l’inici i s’ajusta la data final al final","S’allarga el termini si les tasques triguen més del previst","Es redueix el nombre de fases perquè quedi menys feina"],k:0,e:"La data inamovible és el punt de partida del planning."},
{id:"s9q05",c:"cronograma",niv:1,q:"Què és un cronograma?",o:["La representació temporal del projecte: tasques, responsables i fites","Una llista de tasques ordenades segons la seva importància","El document que recull el cost de cada tasca del projecte","L’organigrama amb els responsables de cada àrea"],k:0,e:"Mostra quan es fan les tasques, qui n’és responsable i quan s’assoleixen les fites."},
{id:"s9q06",c:"cronograma",niv:3,q:"Per què una llista de tasques no és suficient?",o:["Cal veure com s’articulen en el temps i quines en bloquegen d’altres","Perquè una llista no pot incloure els responsables de cada tasca","Perquè les llistes només serveixen en projectes molt petits","Perquè una llista no permet descriure l’acció de cada tasca"],k:0,e:"El cronograma visualitza coincidències i bloquejos."},
{id:"s9q07",c:"fase",niv:1,q:"Quines fases corresponen a un curtmetratge?",o:["Preproducció, rodatge i postproducció","Preparació, programació, producció, celebració i tancament","Desenvolupament, gravació, edició i distribució","Concepte, pressupost, disseny i impressió"],k:0,e:"Les altres opcions corresponen a un festival i a un pòdcast."},
{id:"s9q08",c:"fase",niv:3,q:"Per què les fases varien segons el projecte?",o:["S’adapten al tipus de projecte i a la seva lògica temporal","Cada empresa utilitza un model propi aprovat per la direcció","Depenen del nombre de persones que formen l’equip","Només els projectes audiovisuals tenen fases definides"],k:0,e:"No hi ha un únic model de fases."},
{id:"s9q09",c:"tasca",niv:2,q:"Quina és una tasca de la preproducció d’un curtmetratge?",o:["Gestionar els permisos","Muntar les imatges rodades","Rodar les escenes del guió","Distribuir el curtmetratge"],k:0,e:"Les altres opcions són de rodatge, postproducció o distribució."},
{id:"s9q10",c:"tasca",niv:3,q:"Quina formulació és una tasca planificable?",o:["Preparar el pla de rodatge","Fer la difusió","Gestionar el projecte","Millorar la comunicació"],k:0,e:"Una tasca és una acció concreta i executable; «fer la difusió» és massa general."},
{id:"s9q11",c:"temps-treball-calendari",niv:2,q:"Un cartell té 3 dies de disseny, però cal aprovació. Què s’ha de distingir?",o:["El temps de treball efectiu i el temps de calendari","El cost del disseny i el cost de la impressió","El responsable del disseny i el de comunicació","La fita i el deadline del lliurament del cartell"],k:0,e:"Les aprovacions allarguen el calendari sense afegir hores de feina."},
{id:"s9q12",c:"temps-treball-calendari",niv:3,q:"Per què un cartell de 3 dies de feina pot necessitar 2 setmanes?",o:["Perquè les aprovacions i esperes allarguen el calendari sense afegir feina","Perquè el disseny sol trigar més del que s’havia previst","Perquè cal afegir tres dies per cada persona implicada","Perquè el calendari compta només els dies laborables del client"],k:0,e:"És la diferència entre temps de treball i temps de calendari."},
{id:"s9q13",c:"relacio-sequencial",niv:2,q:"Quin exemple és una relació seqüencial?",o:["Primer es roda i després es munten les imatges","La recerca de localitzacions i el càsting avancen en paral·lel","Dues tasques que poden començar el mateix dia","Una tasca independent de totes les altres"],k:0,e:"Les tasques seqüencials es fan una després de l’altra."},
{id:"s9q14",c:"relacio-simultania",niv:2,q:"Quines tasques poden ser simultànies?",o:["La recerca de localitzacions i el càsting","El rodatge i el muntatge de les imatges rodades","El disseny del cartell i la impressió del cartell","La validació del programa i l’enviament a impremta"],k:0,e:"Poden avançar en paral·lel; les altres parelles tenen un ordre."},
{id:"s9q15",c:"relacio-dependent",niv:3,q:"Quin és un exemple de tasca dependent?",o:["La impressió, que necessita disseny i continguts aprovats","La recerca de localitzacions, que avança amb el càsting","La redacció de dues notes de premsa independents","Dues revisions que es poden fer en qualsevol ordre"],k:0,e:"Una tasca dependent no pot començar o acabar fins que una altra assoleixi un punt."},
{id:"s9q16",c:"dependencia-tasques",niv:3,q:"Quina pregunta ajuda a identificar les dependències?",o:["Quines tasques han d’anar abans i quines poden coincidir","Quantes persones necessita cada tasca per executar-se","Quin cost té cada tasca incloses al cronograma","Quina tasca és la més creativa del projecte"],k:0,e:"Les dependències indiquen l’ordre i les coincidències."},
{id:"s9q17",c:"fita",niv:1,q:"Què és una fita?",o:["Un resultat verificable o una decisió clau, sense durada","La data límit per lliurar una tasca","El temps estimat que necessita una tasca","La persona que fa el seguiment d’una tasca"],k:0,e:"La fita és allò que s’ha assolit; no té durada."},
{id:"s9q18",c:"fita",niv:3,q:"«Programa validat per direcció», prevista el 30 de gener, és...",o:["Una fita: un resultat verificable sense durada","Un deadline: l’últim dia per lliurar els arxius","Una tasca amb una durada de tres dies","Una fase de producció del programa"],k:0,e:"Validar és una decisió assolida; encara cal preparar els arts finals."},
{id:"s9q19",c:"deadline",niv:1,q:"Què és un deadline?",o:["El límit màxim per complir una tasca o un lliurament, una data","Un resultat verificable assolit pel projecte","El temps de treball efectiu d’una tasca","La primera tasca d’una fase de producció"],k:0,e:"El deadline marca fins quan es pot lliurar."},
{id:"s9q20",c:"deadline",niv:3,q:"La roda de premsa és el 9 de febrer i la impremta necessita 7 dies. Quin és el deadline d’arxius?",o:["El 2 de febrer","El 9 de febrer","El 30 de gener","El 16 de febrer"],k:0,e:"Nou de febrer menys set dies és el 2 de febrer."},
{id:"s9q21",c:"deadline",niv:4,q:"Quina afirmació distingeix correctament fita i deadline?",o:["La fita és un resultat assolit i el deadline és una data límit","La fita és una data límit i el deadline és un resultat assolit","Les dues són sinònims i s’utilitzen indistintament al cronograma","Cap relació amb el lliurament ni amb els resultats assolits"],k:0,e:"Fita igual a resultat assolit; deadline igual a data límit."},
{id:"s9q22",c:"retrotiming",niv:2,q:"Des d’on parteix el retrotiming?",o:["De la data final inamovible, planificant cap enrere","De la primera tasca, planificant cap endavant","Del pressupost disponible, repartit entre fases","De les tasques més llargues, ordenades per durada"],k:0,e:"Planifica tasca a tasca cap enrere fins a saber quan cal començar."},
{id:"s9q23",c:"retrotiming",niv:3,q:"Quin és l’ordre dels tres passos del retrotiming?",o:["Fixar la data, definir lliurables i traçar tasca a tasca","Definir lliurables, traçar tasca a tasca i fixar la data","Traçar tasca a tasca, fixar la data i definir lliurables","Fixar el pressupost, definir lliurables i traçar tasques"],k:0,e:"Primer la data, després els lliurables i després les tasques."},
{id:"s9q24",c:"retrotiming",niv:4,q:"Quina seqüència cap enrere és coherent per al programa imprès?",o:["Roda de premsa, arxius a impremta, validació, maquetació, continguts","Continguts, maquetació, validació, arxius a impremta, roda de premsa","Maquetació, roda de premsa, validació, continguts, arxius","Validació, continguts, roda de premsa, maquetació, arxius"],k:0,e:"Es parteix del 9 de febrer i s’ordena cap enrere."},
{id:"s9q25",c:"responsable-tasca",niv:2,q:"Per què cada tasca necessita un responsable amb nom?",o:["Sense una persona concreta, la tasca no s’executarà de manera fiable","Perquè la feina es repartirà de manera igual entre l’equip","Perquè el responsable ha de fer la tasca sense col·laboració","Perquè el responsable decideix el pressupost de la tasca"],k:0,e:"El responsable fa el seguiment i respon del termini."},
{id:"s9q26",c:"responsable-tasca",niv:3,q:"En un festival, qui valida el conjunt i pren decisions transversals?",o:["La coordinació","La producció tècnica","La programació","La comunicació"],k:0,e:"La coordinació també gestiona les aprovacions."},
{id:"s9q27",c:"responsable-tasca",niv:3,q:"Quina àrea tanca els continguts, gestiona els drets i confirma els ponents?",o:["La programació","La producció tècnica","La comunicació","La coordinació"],k:0,e:"Producció tècnica gestiona espais i proveïdors; comunicació difon."},
{id:"s9q28",c:"gantt",niv:1,q:"Què és un diagrama de Gantt?",o:["Un cronograma visual amb tasques en files i temps en columnes","Un document que recull el cost de cada tasca","Un organigrama amb les tasques de cada rol","Una llista de fites sense durada ni responsables"],k:0,e:"Les barres mostren la durada i les coincidències."},
{id:"s9q29",c:"gantt",niv:2,q:"Què indica la longitud d’una barra en un Gantt?",o:["La durada de la tasca","La importància de la tasca","El cost de la tasca","Les persones implicades"],k:0,e:"La barra marca inici i final; la longitud és la durada."},
{id:"s9q30",c:"gantt",niv:3,q:"Què mostra un Gantt que un llistat no mostra?",o:["Durades, simultaneïtats i dependències en un sol document","El pressupost i el finançament de cada tasca","Les opinions de l’equip sobre cada tasca","Els destinataris i els objectius del projecte"],k:0,e:"El Gantt visualitza el que els llistats no mostren."},
{id:"s9q31",c:"gantt",niv:4,q:"Al Gantt de l’estrena, quines tasques avancen en paral·lel?",o:["La comunicació, les invitacions i la coordinació tècnica","Confirmar sala i tancar escaleta","Executar l’estrena i activar la campanya","Definir pressupost i executar l’estrena"],k:0,e:"Les tres tasques coincideixen entre les setmanes 5 i 6."},
{id:"s9q32",c:"dependencia-tasques",niv:5,q:"Al Gantt de l’estrena, què condiciona tancar l’escaleta?",o:["Confirmar els participants i les necessitats tècniques","Executar l’estrena pública","Definir el pressupost i els proveïdors","Activar la campanya i la premsa"],k:0,e:"No es pot tancar l’escaleta sense aquestes confirmacions."},
{id:"s9q33",c:"gantt",niv:5,q:"Al Gantt del catàleg, quines tasques es resolen a S1 perquè bloquegen la resta?",o:["Els pressupostos i l’estructura","La impressió i la distribució","La validació final i els arts finals","La revisió de galerades"],k:0,e:"Els pressupostos i l’estructura es resolen a S1."},
{id:"s9q34",c:"dependencia-tasques",niv:5,q:"A S5 del catàleg, en quin ordre es fan validació, arts finals i impressió?",o:["Validació final, arts finals i inici de la impressió","Arts finals, validació final i inici de la impressió","Inici de la impressió, arts finals i validació final","Validació final, inici de la impressió i arts finals"],k:0,e:"Ocupen la mateixa columna, però tenen un ordre."},
{id:"s9q35",c:"validacio-critica",niv:3,q:"En una campanya amb client extern, quina és la solució preventiva per a la validació?",o:["Pactar els terminis d’aprovació per escrit i incloure’ls al cronograma","Esperar que el client validi quan pugui i ajustar el calendari després","Ajornar les validacions del client fins a l’entrega final","Reduir la durada de totes les tasques posteriors a la validació"],k:0,e:"S’inclouen com a deadlines interns del client."},
{id:"s9q36",c:"fitxa-seguiment",niv:2,q:"Quina informació recull una fitxa de seguiment?",o:["Tasca, responsable, inici, final, deadline, estat i observacions","Objectius, destinataris, continguts i línies estratègiques","Pressupost, ingressos, despeses i finançament del projecte","Àrees, rols, funcions i organigrama de l’equip"],k:0,e:"És el document viu amb l’estat real de cada tasca."},
{id:"s9q37",c:"document-viu",niv:3,q:"Per què el Gantt és un document viu?",o:["Perquè és una hipòtesi que s’actualitza comparant el previst amb el real","Perquè es modifica quan algú proposa una idea nova al projecte","Perquè es redacta un cop acabat el projecte per valorar-lo","Perquè només serveix per comunicar el calendari al client"],k:0,e:"El seguiment compara el previst amb el real i actualitza el calendari."},
{id:"s9q38",c:"document-viu",niv:4,q:"Quin és l’efecte d’un Gantt que no s’actualitza?",o:["Es converteix en un document mort","Guanya precisió amb el temps","Esdevé una fita del projecte","Es transforma en un pla B"],k:0,e:"El seguiment és el que fa útil el Gantt."},
{id:"s9q39",c:"imprevist",niv:2,q:"Quin és un imprevist típic que pot descarrilar un calendari?",o:["Una aprovació tardana que bloqueja la cadena dependent","Una tasca ben estimada amb marge suficient","Un responsable assignat a cada tasca","Un cronograma actualitzat periòdicament"],k:0,e:"Les altres opcions descriuen bones pràctiques."},
{id:"s9q40",c:"marge-temps",niv:3,q:"Per què el marge de temps és una decisió de producció?",o:["Perquè protegeix el projecte dels imprevistos inevitables","Perquè permet ajornar la data final del projecte","Perquè redueix el nombre de tasques del cronograma","Perquè evita haver de fer seguiment de l’execució"],k:0,e:"Un cronograma sense marge fallarà."},
{id:"s9q41",c:"marge-temps",niv:4,q:"Què passa amb un cronograma amb totes les tasques al límit del deadline?",o:["Fallarà, perquè no té marge davant dels imprevistos","És més eficient, perquè aprofita tot el temps disponible","Només falla si hi ha més de cinc tasques","Resisteix si cada tasca té un responsable"],k:0,e:"No es col·loquen totes les tasques al límit del deadline extern."},
{id:"s9q42",c:"protocol-retard",niv:3,q:"Quin és l’ordre del protocol davant d’un retard?",o:["Identificar causa, detectar afectades, valorar alternatives, decidir i comunicar","Decidir i comunicar, identificar causa, valorar alternatives i detectar afectades","Valorar alternatives, decidir, detectar afectades i identificar causa","Comunicar, identificar causa, decidir i detectar afectades"],k:0,e:"Primer cal entendre el retard abans de decidir."},
{id:"s9q43",c:"protocol-retard",niv:5,q:"Falten 5 dies per a la roda de premsa; impressió 3 dies i distribució 1. Quin és el marge màxim per validar i preparar arts finals?",o:["1 dia, i en realitat menys per a la validació","2 dies, perquè la distribució es pot fer abans","4 dies, perquè només compta la impressió","5 dies, perquè la roda de premsa és la data final"],k:0,e:"Cinc dies menys quatre són un dia."},
{id:"s9q44",c:"errors-planificacio",niv:2,q:"Quin és un error habitual de planificació?",o:["Tasques massa generals, com «fer la difusió»","Assignar un responsable a cada tasca","Incloure marges de contingència","Revisar periòdicament el cronograma"],k:0,e:"Cal desglossar fins a l’acció concreta i executable."},
{id:"s9q45",c:"errors-planificacio",niv:4,q:"Segons la sessió, quina és la causa número 1 de retards en cadena?",o:["Subestimar el temps de cada tasca","Tenir massa responsables per tasca","Fer massa seguiment del cronograma","Distribuir les tasques entre moltes àrees"],k:0,e:"Les durades optimistes sense justificació causen retards en cadena."},
{id:"s9q46",c:"prioritats-deadline",niv:3,q:"Quines quatre variables entren en joc davant un deadline inamovible?",o:["Temps, qualitat, abast i cost","Fites, fases, tasques i responsables","Recursos, equip, pressupost i comunicació","Eix vertical, eix horitzontal, barra i fita"],k:0,e:"Són les variables que cal prioritzar."},
{id:"s9q47",c:"prioritats-deadline",niv:4,q:"Davant un deadline inamovible, quina afirmació és coherent amb la sessió?",o:["Depèn del context, del projecte i dels compromisos adquirits","Cal lliurar a temps encara que baixi la qualitat","Cal mantenir tot l’abast previst costi el que costi","Cal superar el pressupost si això evita un retard"],k:0,e:"No hi ha una resposta única."}
]};
SS[9]=S;
})(window.SESS);
