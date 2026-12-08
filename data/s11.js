(function(SS){
var S={n:11,bloc:"Bloc 3",title:"Pressupost i finançament",
lead:"Quant costa el projecte i amb quins recursos es pagarà?",
cats:{pre:"Pressupost i partides",des:"Despeses i càlcul",fin:"Finançament i ingressos",via:"Viabilitat i control"},

taules:[
{id:"t-parts",h:"Les quatre parts de la sessió",cols:["Part","Contingut"],rows:[
["1. El pressupost","Concepte, partides pressupostàries, despeses i càlcul de costos."],
["2. Els ingressos i el finançament","Fonts de finançament i previsió d’ingressos."],
["3. Viabilitat i control econòmic","Equilibri pressupostari, tresoreria i desviacions."],
["4. Aplicació professional","Anàlisi del pressupost."]]},
{id:"t-desp-ing",h:"Despeses i ingressos",cols:["","Despeses","Ingressos"],rows:[
["Què són","Valor econòmic dels recursos, béns i serveis necessaris per desenvolupar i executar el projecte.","Recursos econòmics que es preveu obtenir per finançar el projecte, procedents de diferents fonts pròpies o externes."],
["Exemples","Personal, serveis professionals, equipament tècnic, lloguer d’espais, drets d’exhibició.","Venda d’entrades, venda de merchandising, aportacions pròpies, subvencions, patrocinis."]]},
{id:"t-eina",h:"El pressupost com a eina de gestió",cols:["Funció","Què permet"],rows:[
["Planificació","Anticipar les necessitats econòmiques i assignar recursos a les activitats previstes."],
["Viabilitat","Valorar si el projecte es pot executar amb els recursos econòmics disponibles o previstos."],
["Presa de decisions","Prioritzar activitats, assignar recursos i adaptar el projecte a les limitacions econòmiques."],
["Seguiment i control","Comparar les previsions amb l’execució real, detectar desviacions i adoptar mesures correctores."]]},
{id:"t-partida-concepte",h:"Partida i concepte",cols:["Partida","Concepte"],rows:[
["Agrupació econòmica de diferents conceptes.","Despesa específica."]]},
{id:"t-ex-partides",h:"Despeses organitzades per partides",cols:["Partida","Concepte","Import"],rows:[
["Personal i serveis professionals","Coordinació","1.500 €"],
["","Disseny gràfic","800 €"],
["","Edició audiovisual","700 €"],
["","Subtotal partida","3.000 €"],
["Producció i equipament","Lloguer de material tècnic","500 €"],
["","Lloguer d’espais","400 €"],
["","Subtotal partida","900 €"],
["Total despeses de l’exemple","","3.900 €"]]},
{id:"t-calcul",h:"Taula de despeses amb quantitat per preu unitari",cols:["Partida","Concepte","Quantitat × preu unitari","Import"],rows:[
["Personal","Edició de vídeo","10 h × 40 €","400 €"],
["","Adjunta de direcció","4 h × 25 €","100 €"],
["","Subtotal Personal","","500 €"],
["Producció tècnica","Lloguer d’equipament","1 dia × 150 €","150 €"],
["","Transport","2 desplaçaments × 25 €","50 €"],
["","Subtotal Producció tècnica","","200 €"],
["Comunicació","Impressió de cartells","50 u × 1,20 €","60 €"],
["","Publicitat digital","1 campanya × 50 €","50 €"],
["","Subtotal Comunicació","","110 €"],
["Total despeses","","","810 €"]]},
{id:"t-fix-var",h:"Despeses fixes i variables",cols:["","Despeses fixes","Despeses variables"],rows:[
["Què són","Es mantenen constants durant un període determinat i dins d’un interval d’activitat, independentment de les variacions del volum d’activitat.","Augmenten o disminueixen en funció del volum d’activitat del projecte."],
["Exemples","Retribució fixa de la coordinació, lloguer de les oficines de producció, assegurança amb prima fixa.","Impressió de programes per unitat, contractació de viatges, dietes segons el nombre de convidats."]]},
{id:"t-dir-ind",h:"Despeses directes i indirectes",cols:["","Despeses directes","Despeses indirectes"],rows:[
["Què són","Es poden identificar i atribuir directament a un projecte o activitat concreta, sense criteris de repartiment.","Són necessàries per al funcionament de l’organització i no es poden atribuir exclusivament a un únic projecte. La imputació requereix criteris de repartiment."],
["Exemples","Disseny del cartell d’un festival, personal tècnic d’un rodatge, drets d’exhibició de pel·lícules.","Serveis generals d’administració i gestoria, lloguer d’oficines compartides entre projectes, subministraments generals de l’empresa."]]},
{id:"t-estimar",h:"Com estimar els imports",cols:["Estimació de les despeses","Estimació dels ingressos"],rows:[
["Pressupostos de proveïdors","Previsions de demanda i vendes"],
["Tarifes professionals","Preus de comercialització"],
["Preus de mercat","Imports de finançament confirmats"],
["Despeses de projectes anteriors","Referències econòmiques de projectes similars"],
["Quantificació dels recursos necessaris","Estimacions prudents dels ingressos pendents"]]},
{id:"t-especie",h:"Exemples d’aportacions en espècie",cols:["Exemple"],rows:[
["Cessió gratuïta d’un espai per a una projecció."],
["Préstec d’equipament audiovisual."],
["Prestació gratuïta de serveis professionals."],
["Cessió d’espais publicitaris."],
["Col·laboració de personal voluntari."]]},
{id:"t-incr-zero",h:"Pressupost incremental i de base zero",cols:["","Pressupost incremental","Pressupost de base zero"],rows:[
["Punt de partida","El pressupost anterior.","Les necessitats actuals del projecte."],
["Mètode","Ajusta els imports existents.","Revisa i justifica cada despesa."],
["Avantatge","Facilita la continuïtat.","Facilita l’optimització dels recursos."],
["Limitació","Pot perpetuar despeses innecessàries.","Requereix més temps d’anàlisi i planificació."]]},
{id:"t-fonts",h:"Les quatre fonts de finançament",cols:["Font","Què és","Exemple"],rows:[
["Aportacions pròpies","Recursos econòmics aportats per l’empresa, l’entitat promotora o l’equip impulsor del projecte.","Aportació econòmica de l’entitat organitzadora d’un festival."],
["Finançament públic","Recursos econòmics procedents de les administracions públiques.","Subvencions de l’ICEC o de l’ICAA."],
["Finançament privat","Aportacions econòmiques d’empreses, fundacions o particulars.","Patrocinis, mecenatge i donacions."],
["Ingressos generats per l’activitat","Recursos econòmics obtinguts mitjançant la comercialització de productes o serveis del projecte.","Venda d’entrades, inscripcions o drets de distribució audiovisual."]]},
{id:"t-ing-ex",h:"Exemple de pressupost d’ingressos",cols:["Font d’ingrés","Import previst"],rows:[
["Aportació pròpia","400 €"],
["Patrocini d’una empresa local","300 €"],
["Subvenció pública","110 €"],
["Total ingressos","810 €"]]},
{id:"t-riscos",h:"Riscos del finançament i mesures preventives",cols:["Risc","Mesura preventiva"],rows:[
["Denegació del finançament: no obtenir una subvenció o un patrocini previst.","Identificar fonts de finançament alternatives."],
["Reducció de l’import: obtenir menys recursos dels previstos.","Prioritzar les despeses i definir escenaris pressupostaris alternatius."],
["Retard en el cobrament: haver d’afrontar pagaments abans de rebre els ingressos.","Elaborar un pla de tresoreria."],
["Incompliment de les condicions: perdre totalment o parcialment el finançament concedit.","Conèixer les obligacions i els terminis de justificació."]]},
{id:"t-equilibri",h:"Equilibri, superàvit i dèficit",cols:["Situació","Què vol dir"],rows:[
["Equilibri","Els ingressos igualen les despeses."],
["Superàvit","Saldo positiu: els ingressos superen les despeses."],
["Dèficit","Saldo negatiu: les despeses superen els ingressos."]]},
{id:"t-tresoreria",h:"Pla de tresoreria i cash flow",cols:["","Pla de tresoreria","Cash flow (flux de caixa)"],rows:[
["Què és","Eina de planificació financera que permet preveure cobraments i pagaments al llarg d’un període, anticipar les necessitats de liquiditat i planificar-ne la cobertura.","Flux de diners que entren i surten d’una empresa o projecte durant un període determinat."],
["Fórmula","","Cash flow net = cobraments − pagaments."]]},
{id:"t-cash-ex",h:"Exemple hipotètic de cash flow (saldo inicial 0 €)",cols:["Mes","Cobraments","Pagaments","Cash flow net","Saldo acumulat"],rows:[
["Gener","0 €","300 €","−300 €","−300 €"],
["Febrer","0 €","150 €","−150 €","−450 €"],
["Març","450 €","0 €","+450 €","0 €"],
["Total","450 €","450 €","0 €","0 €"]]},
{id:"t-prev-exec",h:"Previst, executat i desviació",cols:["Pressupost previst","Pressupost executat","Desviació pressupostària"],rows:[
["Previsió quantificada dels ingressos i les despeses necessaris durant un període. S’elabora abans de l’execució.","Registre dels ingressos i les despeses efectivament realitzats. Permet conèixer el resultat econòmic real.","Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost."]]},
{id:"t-desv",h:"Exemple de desviacions",cols:["Concepte","Previst","Executat","Desviació"],rows:[
["Disseny gràfic","800 €","950 €","+150 €"],
["Lloguer d’equipament","500 €","400 €","−100 €"],
["Patrocini","1.000 €","800 €","−200 €"]]},
{id:"t-reajust",h:"Pressupost inicial d’un festival audiovisual",cols:["Partida de despesa","Pressupost inicial"],rows:[
["Personal i serveis professionals","7.000 €"],
["Equipament tècnic","4.500 €"],
["Programació i drets d’exhibició","3.500 €"],
["Comunicació i difusió","3.000 €"],
["Viatges i allotjaments","2.000 €"],
["Total","20.000 €"]]},
{id:"t-errors",h:"Errors habituals",cols:["Error","Per què és un error"],rows:[
["Oblidar el cost del treball propi","Si un membre de l’equip edita vídeo o dissenya, aquell temps té un valor econòmic real que cal reflectir."],
["Imports sense justificació","Cada xifra ha de tenir un origen clar: una tarifa, un pressupost de proveïdor o una referència contrastable."],
["Subvencions com si fossin confirmades","Un ajut sol·licitat és un ingrés incert. Cal indicar-ne l’estat: pendent o confirmat."],
["Pressupost desconnectat de les activitats","Si el pla d’activitats inclou un acte públic i el pressupost no preveu cap despesa d’espai o comunicació, no és coherent."]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Pressupost","Quant costa el projecte i amb què es pagarà?"],
["Partides i conceptes","Com s’organitzen i es calculen les despeses?"],
["Finançament","D’on vindran els recursos?"],
["Equilibri pressupostari","Els ingressos igualen les despeses?"],
["Pla de tresoreria","Hi haurà diners disponibles quan s’hagi de pagar?"],
["Desviacions","Què s’ha previst i què ha passat de veritat?"]]}
],

objectius:[
"Explicar què és un pressupost i distingir despeses i ingressos.",
"Organitzar les despeses per partides i conceptes, i calcular-ne l’import.",
"Classificar les despeses en fixes i variables, i en directes i indirectes.",
"Identificar les fonts de finançament i els riscos associats.",
"Distingir equilibri pressupostari, superàvit i dèficit, i explicar què són el pla de tresoreria i el cash flow.",
"Calcular i interpretar una desviació pressupostària."],

estudia:[
{id:"lloc",h:"De la planificació als diners",b:[
{p:"El Bloc 3 s’acaba de construir amb una pregunta econòmica. La sessió 8 va identificar els recursos necessaris i la sessió 9 va ordenar el projecte en el temps. Aquesta sessió transforma el projecte en una proposta econòmicament viable: quant costa i amb quins recursos es pagarà. Té quatre parts."},
{t:"t-parts"},
{p:"A la sessió 8 només s’identificaven els recursos; ara se’ls dona un cost. Una llista de recursos sense preus és encara una identificació, no un pressupost."},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"pressupost",h:"Què és un pressupost?",b:[
{p:"El [[pressupost]] és la previsió ordenada dels diners que caldrà gastar i dels recursos econòmics amb què es comptarà per dur a terme el projecte. Té dues cares: les [[despeses]] i els [[ingressos]]."},
{t:"t-desp-ing"}]},

{id:"eina",h:"El pressupost com a eina de gestió",b:[
{p:"El pressupost és la traducció econòmica del projecte. No només anota xifres: serveix per a quatre funcions de gestió. Vegeu [[eina-gestio|el pressupost com a eina de gestió]]."},
{t:"t-eina"},
{impl:"El pressupost ha de ser coherent amb els objectius, les activitats i els recursos definits en les fases anteriors del projecte."}]},

{id:"partides",h:"Partides i conceptes",b:[
{p:"Una [[partida]] pressupostària és una unitat de classificació del pressupost que agrupa un o diversos conceptes de despesa segons la seva naturalesa o finalitat. Permet estructurar, quantificar i controlar els recursos econòmics del projecte. Dins d’una partida hi ha els [[concepte-despesa|conceptes de despesa]]."},
{t:"t-partida-concepte"},
{p:"Així s’organitzen les despeses per partides en un exemple:"},
{t:"t-ex-partides"}]},

{id:"calcul",h:"Com es calcula una despesa",b:[
{p:"El [[calcul-despesa|càlcul d’una despesa]] segueix quatre passos: s’identifica el concepte, es determinen les unitats, es fixa el preu unitari i s’obté l’import. L’import és la quantitat multiplicada pel preu unitari."},
{t:"t-calcul"}]},

{id:"fixes-variables",h:"Despeses fixes i variables",b:[
{p:"Les despeses es poden classificar segons el seu comportament davant les variacions del volum d’activitat. Una [[despesa-fixa|despesa fixa]] no canvia amb l’activitat; una [[despesa-variable|despesa variable]] sí."},
{t:"t-fix-var"}]},

{id:"directes-indirectes",h:"Despeses directes i indirectes",b:[
{p:"Les despeses també es classifiquen segons si es poden atribuir a un projecte concret. Una [[despesa-directa|despesa directa]] s’hi atribueix sense repartiment; una [[despesa-indirecta|despesa indirecta]] requereix criteris de repartiment."},
{t:"t-dir-ind"}]},

{id:"realista",h:"Com elaborar un pressupost realista",b:[
{p:"Els imports d’un [[pressupost-realista|pressupost realista]] s’han de basar en estimacions justificades i ajustades a la realitat del projecte."},
{t:"t-estimar"}]},

{id:"especie",h:"Aportacions en espècie",b:[
{p:"Una [[aportacio-especie|aportació en espècie]] és una contribució no monetària que una persona, empresa o entitat posa a disposició del projecte en forma de béns, serveis, equipaments, espais o recursos humans, sense aportació directa de diners. Té valor econòmic i permet reduir les necessitats de finançament monetari."},
{t:"t-especie"},
{impl:"Es poden quantificar a partir del seu valor de mercat per reflectir el valor global dels recursos del projecte. Tanmateix, no són ingressos monetaris ni generen liquiditat."}]},

{id:"base-zero",h:"Pressupost incremental i de base zero",b:[
{p:"Hi ha dues maneres d’elaborar un pressupost. El [[pressupost-incremental|pressupost incremental]] parteix de l’anterior. El [[base-zero|pressupost de base zero]] parteix de zero i exigeix analitzar i justificar cadascuna de les despeses previstes."},
{t:"t-incr-zero"}]},

{id:"fonts",h:"Fonts de finançament",b:[
{p:"El [[financament|finançament]] és el conjunt de recursos econòmics que permeten desenvolupar i executar un projecte. En els projectes culturals i de comunicació procedeix de quatre fonts: [[aportacions-propies|aportacions pròpies]], [[financament-public|finançament públic]], [[financament-privat|finançament privat]] i [[ingressos-mercat|ingressos generats per l’activitat]]."},
{t:"t-fonts"},
{p:"Aquestes fonts són les que es van treballar a la sessió 7, quan es va parlar del model de negoci i del finançament. Ara s’utilitzen per construir la part d’ingressos del pressupost."}]},

{id:"ingressos",h:"El pressupost d’ingressos",b:[
{p:"El [[pressupost-ingressos|pressupost d’ingressos]] és la previsió dels recursos econòmics que s’espera obtenir per finançar un projecte. S’organitza per font d’ingrés i import previst."},
{t:"t-ing-ex"},
{impl:"En aquest exemple els ingressos totals (810 €) coincideixen amb les despeses totals de la taula de càlcul de despeses (810 €)."}]},

{id:"riscos",h:"Riscos associats al finançament",b:[
{p:"La viabilitat econòmica d’un projecte no depèn només dels ingressos previstos, sinó també del grau de certesa, dels terminis de cobrament i de les condicions de cada font. Vegeu [[riscos-financament|els riscos associats al finançament]]."},
{t:"t-riscos"},
{cas:{h:"Una subvenció que baixa",p:"Un festival audiovisual preveu obtenir una subvenció de 20.000 €, però finalment només se li concedeixen 12.000 €. L’organització ha de decidir si busca finançament alternatiu, redueix despeses o redimensiona el projecte."}}]},

{id:"equilibri",h:"L’equilibri pressupostari",b:[
{p:"L’[[equilibri]] pressupostari és la situació en què el total dels ingressos previstos és igual al total de les despeses previstes. Quan els ingressos superen les despeses hi ha [[superavit|superàvit]]; quan les despeses superen els ingressos, [[deficit|dèficit]]."},
{t:"t-equilibri"},
{impl:"L’equilibri pressupostari és un indicador de viabilitat econòmica, però no garanteix la disponibilitat de liquiditat per afrontar els pagaments."}]},

{id:"tresoreria",h:"Pla de tresoreria i cash flow",b:[
{p:"El [[tresoreria|pla de tresoreria]] preveu quan es cobrarà i quan es pagarà. El [[cash-flow|cash flow]] és el flux de diners que entren i surten durant un període. Un cash flow és positiu quan els cobraments superen els pagaments i és negatiu quan els pagaments superen els cobraments."},
{t:"t-tresoreria"},
{t:"t-cash-ex"}]},

{id:"desviacions",h:"Previsió, execució i desviacions",b:[
{p:"El [[previst|pressupost previst]] s’elabora abans de l’execució. El [[executat|pressupost executat]] recull el que realment s’ha ingressat i gastat. La [[desviacio|desviació pressupostària]] és la diferència entre tots dos."},
{t:"t-prev-exec"},
{t:"t-desv"},
{impl:"La desviació es calcula restant el previst a l’executat. En una despesa, un valor positiu vol dir que s’ha gastat més del previst; en un ingrés, un valor negatiu vol dir que s’ha obtingut menys del previst."}]},

{id:"cas-reajust",h:"Cas: reajustar un pressupost",b:[
{p:"Un equip organitza un festival audiovisual amb un pressupost inicial de 20.000 €. Una de les subvencions previstes es redueix i finalment només hi ha 17.000 € disponibles."},
{t:"t-reajust"},
{cas:{h:"Què cal decidir?",p:"La diferència entre els 20.000 € de despeses i els 17.000 € disponibles és un dèficit de 3.000 €. Cal reajustar el pressupost sense comprometre els objectius principals del projecte: decidir quines despeses es mantenen i quines es redueixen, valorar fonts de finançament alternatives i presentar un pressupost equilibrat justificant les decisions."}}]},

{id:"errors",h:"Errors habituals",b:[
{p:"Hi ha quatre [[errors-pressupost|errors habituals en el pressupost]]."},
{t:"t-errors"}]},

{id:"sintesi",h:"Síntesi: del cost al control",b:[
{p:"El pressupost converteix el projecte en xifres: despeses organitzades per partides i ingressos organitzats per fonts. Si els ingressos igualen les despeses, hi ha equilibri; però cal un pla de tresoreria perquè hi hagi diners quan s’ha de pagar. Un cop en marxa, es compara el previst amb l’executat per detectar desviacions i actuar."},
{t:"t-resum"},
{p:"La sessió 12 tanca el curs amb l’avaluació del projecte."}]}
],

concepts:[
{id:"pressupost",t:"Pressupost",cat:"pre",sec:"pressupost",d:"Previsió ordenada dels diners que caldrà gastar i dels recursos econòmics amb què es comptarà per dur a terme el projecte. És la traducció econòmica del projecte.",ex:"Una taula amb les despeses i els ingressos previstos d’un cicle de cinema.",no:"Els diners realment gastats un cop executat el projecte.",r:["despeses","ingressos","executat"]},
{id:"despeses",t:"Despeses",cat:"pre",sec:"pressupost",d:"Valor econòmic dels recursos, béns i serveis necessaris per desenvolupar i executar el projecte.",ex:"Personal, serveis professionals, equipament tècnic, lloguer d’espais i drets d’exhibició.",no:"Ingressos, que són els recursos que es preveu obtenir.",r:["ingressos","partida"]},
{id:"ingressos",t:"Ingressos",cat:"pre",sec:"pressupost",d:"Recursos econòmics que es preveu obtenir per finançar el projecte, procedents de diferents fonts pròpies o externes.",ex:"Venda d’entrades, venda de merchandising, aportacions pròpies, subvencions i patrocinis.",no:"Despeses, que són el valor dels recursos necessaris.",r:["despeses","pressupost-ingressos"]},
{id:"eina-gestio",t:"El pressupost com a eina de gestió",cat:"pre",sec:"eina",d:"El pressupost serveix per planificar, valorar la viabilitat, prendre decisions i fer el seguiment i control del projecte. Ha de ser coherent amb els objectius, les activitats i els recursos definits abans.",ex:"Comparar el que s’havia previst amb el que s’ha executat per detectar desviacions.",no:"Un simple llistat de preus.",r:["pressupost","desviacio"]},
{id:"partida",t:"Partida pressupostària",cat:"pre",sec:"partides",d:"Unitat de classificació del pressupost que agrupa un o diversos conceptes de despesa segons la seva naturalesa o finalitat. Permet estructurar, quantificar i controlar els recursos econòmics del projecte.",ex:"Personal i serveis professionals, que agrupa coordinació, disseny gràfic i edició audiovisual.",no:"Un concepte, que és una despesa específica.",r:["concepte-despesa","despeses"]},
{id:"concepte-despesa",t:"Concepte de despesa",cat:"pre",sec:"partides",d:"Despesa específica que s’inclou dins d’una partida pressupostària.",ex:"La coordinació, el disseny gràfic o el lloguer de material tècnic.",no:"Una partida, que agrupa diferents conceptes.",r:["partida","calcul-despesa"]},
{id:"pressupost-realista",t:"Pressupost realista",cat:"pre",sec:"realista",d:"Pressupost amb imports basats en estimacions justificades i ajustades a la realitat del projecte. Les despeses s’estimen amb pressupostos de proveïdors, tarifes, preus de mercat i projectes anteriors; els ingressos, amb previsions de demanda, preus, imports confirmats i estimacions prudents dels pendents.",ex:"Fixar el cost d’un cartell a partir del pressupost d’un proveïdor.",no:"Un pressupost amb xifres sense origen contrastable.",r:["errors-pressupost"]},
{id:"errors-pressupost",t:"Errors habituals en el pressupost",cat:"pre",sec:"errors",d:"Errors freqüents en elaborar un pressupost: oblidar el cost del treball propi, incloure imports sense justificació, presentar com a confirmades subvencions que només són sol·licitades i fer un pressupost desconnectat de les activitats.",ex:"Un pla amb un acte públic però sense cap despesa d’espai ni de comunicació.",no:"Detalls menors de presentació.",r:["pressupost-realista"]},
{id:"calcul-despesa",t:"Càlcul d’una despesa",cat:"des",sec:"calcul",d:"Procés per obtenir l’import d’un concepte: s’identifica el concepte, es determinen les unitats, es fixa el preu unitari i l’import resulta de multiplicar la quantitat pel preu unitari.",ex:"Edició de vídeo: 10 hores × 40 € = 400 €.",no:"Una xifra sense unitats ni preu unitari.",r:["concepte-despesa"]},
{id:"despesa-fixa",t:"Despesa fixa",cat:"des",sec:"fixes-variables",d:"Despesa que es manté constant durant un període determinat i dins d’un interval d’activitat, independentment de les variacions del volum d’activitat.",ex:"Retribució fixa de la coordinació, lloguer de les oficines de producció o assegurança amb prima fixa.",no:"Despesa variable, que canvia amb el volum d’activitat.",r:["despesa-variable"]},
{id:"despesa-variable",t:"Despesa variable",cat:"des",sec:"fixes-variables",d:"Despesa que augmenta o disminueix en funció del volum d’activitat del projecte.",ex:"Impressió de programes per unitat, contractació de viatges o dietes segons el nombre de convidats.",no:"Despesa fixa, que es manté constant.",r:["despesa-fixa"]},
{id:"despesa-directa",t:"Despesa directa",cat:"des",sec:"directes-indirectes",d:"Despesa que es pot identificar i atribuir directament a un projecte o activitat concreta, sense aplicar criteris de repartiment.",ex:"Disseny del cartell d’un festival, personal tècnic d’un rodatge o drets d’exhibició de pel·lícules.",no:"Despesa indirecta, que requereix criteris de repartiment.",r:["despesa-indirecta"]},
{id:"despesa-indirecta",t:"Despesa indirecta",cat:"des",sec:"directes-indirectes",d:"Despesa necessària per al funcionament de l’organització que no es pot atribuir exclusivament a un únic projecte. La seva imputació requereix establir criteris de repartiment.",ex:"Serveis generals d’administració i gestoria, lloguer d’oficines compartides o subministraments generals de l’empresa.",no:"Despesa directa, que s’atribueix a un projecte concret.",r:["despesa-directa"]},
{id:"aportacio-especie",t:"Aportació en espècie",cat:"des",sec:"especie",d:"Contribució no monetària que una persona, empresa o entitat posa a disposició del projecte en forma de béns, serveis, equipaments, espais o recursos humans, sense aportació directa de diners. Té valor econòmic i es pot quantificar pel valor de mercat, però no és un ingrés monetari ni genera liquiditat.",ex:"Cessió gratuïta d’un espai per a una projecció, préstec d’equipament audiovisual o col·laboració de personal voluntari.",no:"Una subvenció o una donació en diners.",r:["ingressos","financament"]},
{id:"pressupost-incremental",t:"Pressupost incremental",cat:"des",sec:"base-zero",d:"Mètode d’elaboració que parteix del pressupost anterior i n’ajusta els imports. Facilita la continuïtat, però pot perpetuar despeses innecessàries.",ex:"Repetir el pressupost de l’edició anterior amb un petit ajust.",no:"Pressupost de base zero, que parteix de les necessitats actuals.",r:["base-zero"]},
{id:"base-zero",t:"Pressupost de base zero",cat:"des",sec:"base-zero",d:"Mètode d’elaboració que parteix de zero i exigeix analitzar i justificar cadascuna de les despeses previstes, independentment dels imports assignats abans. Facilita l’optimització dels recursos, però requereix més temps d’anàlisi i planificació.",ex:"Justificar cada despesa a partir de les necessitats actuals del projecte.",no:"Pressupost incremental, que parteix de l’anterior.",r:["pressupost-incremental"]},
{id:"financament",t:"Finançament",cat:"fin",sec:"fonts",d:"Conjunt de recursos econòmics que permeten desenvolupar i executar un projecte. En projectes culturals i de comunicació pot procedir d’aportacions pròpies, finançament públic, finançament privat i ingressos generats per l’activitat.",ex:"Una subvenció, un patrocini i la venda d’entrades en un mateix festival.",no:"La despesa del projecte.",r:["aportacions-propies","pressupost-ingressos"]},
{id:"aportacions-propies",t:"Aportacions pròpies",cat:"fin",sec:"fonts",d:"Recursos econòmics aportats per l’empresa, l’entitat promotora o l’equip impulsor del projecte.",ex:"L’aportació econòmica de l’entitat organitzadora d’un festival.",no:"Finançament de tercers, com subvencions o patrocinis.",r:["financament"]},
{id:"financament-public",t:"Finançament públic",cat:"fin",sec:"fonts",ref:7,d:"Recursos econòmics procedents de les administracions públiques.",ex:"Subvencions de l’ICEC o de l’ICAA.",no:"Finançament privat.",r:["financament"]},
{id:"financament-privat",t:"Finançament privat",cat:"fin",sec:"fonts",ref:7,d:"Aportacions econòmiques d’empreses, fundacions o particulars.",ex:"Patrocinis, mecenatge i donacions.",no:"Finançament públic.",r:["financament"]},
{id:"ingressos-mercat",t:"Ingressos generats per l’activitat",cat:"fin",sec:"fonts",ref:7,d:"Recursos econòmics obtinguts mitjançant la comercialització de productes o serveis del projecte.",ex:"Venda d’entrades, inscripcions o drets de distribució audiovisual.",no:"Subvencions i patrocinis.",r:["financament"]},
{id:"pressupost-ingressos",t:"Pressupost d’ingressos",cat:"fin",sec:"ingressos",d:"Previsió dels recursos econòmics que s’espera obtenir per finançar un projecte, organitzada per font d’ingrés i import previst.",ex:"Aportació pròpia de 400 €, patrocini local de 300 € i subvenció pública de 110 €, amb un total de 810 €.",no:"Un llistat de despeses.",r:["ingressos","equilibri"]},
{id:"riscos-financament",t:"Riscos associats al finançament",cat:"fin",sec:"riscos",d:"La viabilitat econòmica no depèn només dels ingressos previstos, sinó també del grau de certesa, dels terminis de cobrament i de les condicions de cada font. Els riscos són la denegació, la reducció de l’import, el retard en el cobrament i l’incompliment de les condicions.",ex:"Un festival preveu una subvenció de 20.000 € i només en rep 12.000 €.",no:"Un problema que només afecta les despeses.",r:["tresoreria","equilibri"]},
{id:"equilibri",t:"Equilibri pressupostari",cat:"via",sec:"equilibri",d:"Situació en què el total dels ingressos previstos és igual al total de les despeses previstes. És un indicador de viabilitat econòmica, però no garanteix la disponibilitat de liquiditat per afrontar els pagaments.",ex:"Ingressos de 810 € i despeses de 810 €.",no:"Tenir diners disponibles per pagar a temps.",r:["superavit","deficit","tresoreria"]},
{id:"superavit",t:"Superàvit",cat:"via",sec:"equilibri",d:"Saldo positiu: els ingressos previstos superen les despeses previstes.",ex:"Uns ingressos previstos superiors a les despeses previstes del projecte.",no:"Dèficit, en què les despeses superen els ingressos.",r:["equilibri","deficit"]},
{id:"deficit",t:"Dèficit",cat:"via",sec:"equilibri",d:"Saldo negatiu: les despeses previstes superen els ingressos previstos.",ex:"Un festival amb despeses de 20.000 € que només disposa de 17.000 € té un dèficit de 3.000 €.",no:"Superàvit, en què els ingressos superen les despeses.",r:["equilibri","superavit"]},
{id:"tresoreria",t:"Pla de tresoreria",cat:"via",sec:"tresoreria",d:"Eina de planificació financera que permet preveure els cobraments i els pagaments d’un projecte al llarg d’un període, anticipar les necessitats de liquiditat i planificar-ne la cobertura.",ex:"Preveure mes a mes quan es cobrarà i quan es pagarà cada partida.",no:"El pressupost, que compara els ingressos i les despeses totals.",r:["cash-flow","equilibri"]},
{id:"cash-flow",t:"Cash flow",cat:"via",sec:"tresoreria",d:"Flux de diners que entren i surten d’una empresa o projecte durant un període determinat. Cash flow net = cobraments − pagaments: és positiu quan els cobraments superen els pagaments i negatiu quan els pagaments superen els cobraments.",ex:"Gener: cobraments de 0 € i pagaments de 300 €, amb un cash flow net de −300 €.",no:"El superàvit o el dèficit, que comparen ingressos i despeses previstos.",r:["tresoreria"]},
{id:"previst",t:"Pressupost previst",cat:"via",sec:"desviacions",d:"Previsió quantificada dels ingressos i les despeses necessaris per desenvolupar un projecte durant un període. S’elabora abans de l’execució i es basa en estimacions i referències econòmiques.",ex:"Disseny gràfic: 800 € previstos.",no:"El pressupost executat.",r:["executat","desviacio"]},
{id:"executat",t:"Pressupost executat",cat:"via",sec:"desviacions",d:"Registre dels ingressos i les despeses efectivament realitzats durant el desenvolupament del projecte. Permet conèixer el resultat econòmic real i comparar-lo amb les previsions inicials.",ex:"Disseny gràfic: 950 € executats.",no:"El pressupost previst.",r:["previst","desviacio"]},
{id:"desviacio",t:"Desviació pressupostària",cat:"via",sec:"desviacions",d:"Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost. Permet detectar diferències i adoptar mesures correctores.",ex:"Disseny gràfic: previst 800 €, executat 950 € i desviació de +150 €.",no:"El pressupost previst o l’executat per separat.",r:["previst","executat"]}
],

test:[
{id:"s11q01",c:"pressupost",niv:1,q:"Què és el pressupost?",o:["La previsió ordenada de les despeses i dels ingressos del projecte","El registre de les despeses realment efectuades un cop acabat","La llista de subvencions sol·licitades a les administracions","El pla d’activitats i de calendari que s’ha de seguir"],k:0,e:"El pressupost és la traducció econòmica del projecte."},
{id:"s11q02",c:"despeses",niv:1,q:"Quin és un exemple de despesa d’un projecte?",o:["El lloguer d’un espai per fer una projecció","La venda d’entrades d’un festival","Una subvenció concedida per l’ICEC","El patrocini d’una empresa local"],k:0,e:"Les altres opcions són ingressos."},
{id:"s11q03",c:"ingressos",niv:1,q:"Quin és un exemple d’ingrés d’un projecte?",o:["La venda d’entrades","El lloguer d’equipament tècnic","El pagament dels drets d’exhibició","Els honoraris de l’edició de vídeo"],k:0,e:"Les altres opcions són despeses."},
{id:"s11q04",c:"partida",niv:1,q:"Què és una partida pressupostària?",o:["Una agrupació de conceptes de despesa segons la seva naturalesa","Una despesa específica, amb la seva quantitat i el seu preu","La diferència entre l’import previst i l’import executat","La previsió de cobraments i pagaments d’un període"],k:0,e:"Un concepte és una despesa específica dins d’una partida."},
{id:"s11q05",c:"calcul-despesa",niv:1,q:"Quant val una despesa de 10 hores d’edició a 40 € l’hora?",o:["400 €","50 €","4 €","410 €"],k:0,e:"Import = quantitat × preu unitari: 10 × 40 = 400 €."},
{id:"s11q06",c:"despesa-fixa",niv:2,q:"Quina d’aquestes despeses és fixa?",o:["El lloguer de les oficines de producció","La impressió de programes, segons les unitats","Les dietes, segons els convidats","La contractació de viatges"],k:0,e:"Les altres canvien amb el volum d’activitat."},
{id:"s11q07",c:"despesa-variable",niv:1,q:"Quina característica té una despesa variable?",o:["Augmenta o disminueix segons el volum d’activitat","Es manté constant sigui quin sigui el volum d’activitat","Depèn només de l’import total dels ingressos","Es reparteix entre diversos projectes de l’empresa"],k:0,e:"Una despesa fixa es manté constant."},
{id:"s11q08",c:"despesa-directa",niv:2,q:"Quina és una despesa directa d’un festival?",o:["El disseny del cartell del festival","Els serveis generals de gestoria","Els subministraments generals de l’empresa","El lloguer d’oficines compartides amb altres projectes"],k:0,e:"Les altres són despeses indirectes."},
{id:"s11q09",c:"despesa-indirecta",niv:2,q:"Què cal fer per imputar una despesa indirecta a un projecte?",o:["Establir criteris de repartiment","Assignar-la només al primer projecte","Ignorar-la en el pressupost","Convertir-la en un ingrés"],k:0,e:"No s’atribueix a un únic projecte, per això cal repartir-la."},
{id:"s11q10",c:"aportacio-especie",niv:1,q:"Quin és un exemple d’aportació en espècie?",o:["Un espai cedit gratuïtament per a una projecció","Una subvenció de l’ICAA per a un festival","La venda d’entrades d’un cicle de cinema","Una donació de 500 € en diners en efectiu"],k:0,e:"No implica una aportació directa de diners."},
{id:"s11q11",c:"aportacio-especie",niv:2,q:"Una aportació en espècie és un ingrés monetari?",o:["No: té valor econòmic però no genera liquiditat","Sí: ingressa diners al compte del projecte","Sí: es cobra al final de l’execució","No: no es pot expressar en euros"],k:0,e:"Es pot quantificar pel valor de mercat, però no genera liquiditat."},
{id:"s11q12",c:"base-zero",niv:1,q:"Què fa el pressupost de base zero?",o:["Revisa i justifica cada despesa des de les necessitats actuals","Ajusta els imports del pressupost de l’any anterior","Elimina les despeses de personal del projecte","Només inclou despeses amb ingressos confirmats"],k:0,e:"El pressupost incremental és el que parteix de l’anterior."},
{id:"s11q13",c:"deficit",niv:1,q:"Si els ingressos són 1.000 € i les despeses 1.200 €, quina és la situació?",o:["Dèficit","Superàvit","Equilibri","Cash flow positiu"],k:0,e:"Les despeses superen els ingressos."},
{id:"s11q14",c:"superavit",niv:1,q:"Què indica un superàvit?",o:["Que els ingressos superen les despeses","Que les despeses superen els ingressos","Que ingressos i despeses coincideixen","Que el projecte no té partides"],k:0,e:"El superàvit és un saldo positiu."},
{id:"s11q15",c:"cash-flow",niv:2,q:"Com es calcula el cash flow net?",o:["Cobraments menys pagaments","Despeses menys ingressos","Ingressos més despeses","Pagaments dividits pels cobraments"],k:0,e:"Cash flow net = cobraments − pagaments."},
{id:"s11q16",c:"riscos-financament",niv:2,q:"Quina mesura serveix davant d’un retard en el cobrament?",o:["Elaborar un pla de tresoreria","Reduir l’import de les partides de personal","Esperar que el finançament arribi sol","Eliminar el pressupost d’ingressos"],k:0,e:"El pla de tresoreria anticipa les necessitats de liquiditat."},
{id:"s11q17",c:"desviacio",niv:2,q:"Si es preveien 800 € de disseny i se’n gasten 950, quina és la desviació?",o:["+150 €","−150 €","+800 €","+950 €"],k:0,e:"Desviació = executat − previst: 950 − 800 = +150 €."},
{id:"s11q18",c:"errors-pressupost",niv:2,q:"Com s’ha de tractar una subvenció només sol·licitada?",o:["Com un ingrés incert, marcat com a pendent","Com un ingrés ja confirmat i cobrat","Com una despesa fixa del projecte","Com una aportació en espècie del promotor"],k:0,e:"Cal indicar-ne l’estat: pendent o confirmat."},
{id:"s11q19",c:"equilibri",niv:2,q:"L’equilibri pressupostari garanteix tenir diners per pagar a temps?",o:["No: indica viabilitat, però no garanteix liquiditat","Sí: assegura que els pagaments es faran a temps","Sí: el superàvit cobreix els retards de cobrament","No: només depèn dels ingressos confirmats"],k:0,e:"Per això cal un pla de tresoreria."},
{id:"s11q20",c:"pressupost-realista",niv:2,q:"Quina és una font per estimar les despeses?",o:["Els pressupostos de proveïdors","Les previsions de demanda i vendes","Els preus de comercialització","Els imports de finançament confirmats"],k:0,e:"Les altres tres serveixen per estimar els ingressos."},
{id:"s11g01",c:"pressupost",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Pressupost»?",o:["Previsió ordenada dels diners que caldrà gastar i dels recursos econòmics amb què es comptarà per dur a terme el projecte","Despesa que es pot identificar i atribuir directament a un projecte o activitat concreta, sense aplicar criteris de repartiment","Situació en què el total dels ingressos previstos és igual al total de les despeses previstes","Previsió dels recursos econòmics que s’espera obtenir per finançar un projecte, organitzada per font d’ingrés i import previst"],k:0,e:"«Pressupost»: Previsió ordenada dels diners que caldrà gastar i dels recursos econòmics amb què es comptarà per dur a terme el projecte. És la traducció econòmica del projecte."},
{id:"s11g02",c:"despeses",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Despeses»?",o:["Valor econòmic dels recursos, béns i serveis necessaris per desenvolupar i executar el projecte","Despesa que augmenta o disminueix en funció del volum d’activitat del projecte","Flux de diners que entren i surten d’una empresa o projecte durant un període determinat","Recursos econòmics aportats per l’empresa, l’entitat promotora o l’equip impulsor del projecte"],k:0,e:"«Despeses»: Valor econòmic dels recursos, béns i serveis necessaris per desenvolupar i executar el projecte."},
{id:"s11g03",c:"ingressos",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Ingressos»?",o:["Recursos econòmics que es preveu obtenir per finançar el projecte, procedents de diferents fonts pròpies o externes","Flux de diners que entren i surten d’una empresa o projecte durant un període determinat","Despesa que es manté constant durant un període determinat i dins d’un interval d’activitat, independentment de les variacions del volum d’activitat","Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost"],k:0,e:"«Ingressos»: Recursos econòmics que es preveu obtenir per finançar el projecte, procedents de diferents fonts pròpies o externes."},
{id:"s11g04",c:"eina-gestio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «El pressupost com a eina de gestió»?",o:["El pressupost serveix per planificar, valorar la viabilitat, prendre decisions i fer el seguiment i control del projecte","Despesa que es manté constant durant un període determinat i dins d’un interval d’activitat, independentment de les variacions del volum d’activitat","Previsió dels recursos econòmics que s’espera obtenir per finançar un projecte, organitzada per font d’ingrés i import previst","Previsió quantificada dels ingressos i les despeses necessaris per desenvolupar un projecte durant un període"],k:0,e:"«El pressupost com a eina de gestió»: El pressupost serveix per planificar, valorar la viabilitat, prendre decisions i fer el seguiment i control del projecte. Ha de ser coherent amb els objectius, les activitats i els recursos definits abans."},
{id:"s11g05",c:"partida",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Partida pressupostària»?",o:["Unitat de classificació del pressupost que agrupa un o diversos conceptes de despesa segons la seva naturalesa o finalitat","Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost","Registre dels ingressos i les despeses efectivament realitzats durant el desenvolupament del projecte","Despesa que es pot identificar i atribuir directament a un projecte o activitat concreta, sense aplicar criteris de repartiment"],k:0,e:"«Partida pressupostària»: Unitat de classificació del pressupost que agrupa un o diversos conceptes de despesa segons la seva naturalesa o finalitat. Permet estructurar, quantificar i controlar els recursos econòmics del projecte."},
{id:"s11g06",c:"concepte-despesa",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Concepte de despesa»?",o:["Despesa específica que s’inclou dins d’una partida pressupostària","Despesa que augmenta o disminueix en funció del volum d’activitat del projecte","Mètode d’elaboració que parteix del pressupost anterior i n’ajusta els imports","Conjunt de recursos econòmics que permeten desenvolupar i executar un projecte"],k:0,e:"«Concepte de despesa»: Despesa específica que s’inclou dins d’una partida pressupostària."},
{id:"s11g07",c:"pressupost-realista",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Pressupost realista»?",o:["Pressupost amb imports basats en estimacions justificades i ajustades a la realitat del projecte","Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost","Conjunt de recursos econòmics que permeten desenvolupar i executar un projecte","Despesa que augmenta o disminueix en funció del volum d’activitat del projecte"],k:0,e:"«Pressupost realista»: Pressupost amb imports basats en estimacions justificades i ajustades a la realitat del projecte. Les despeses s’estimen amb pressupostos de proveïdors, tarifes, preus de mercat i projectes anteriors; els ingressos, amb previsions de demanda, preus, imports confirmats i estimacions prudents dels pendents."},
{id:"s11g08",c:"despesa-fixa",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Despesa fixa»?",o:["Despesa que es manté constant durant un període determinat i dins d’un interval d’activitat, independentment de les variacions del volum d’activitat","Previsió ordenada dels diners que caldrà gastar i dels recursos econòmics amb què es comptarà per dur a terme el projecte","El pressupost serveix per planificar, valorar la viabilitat, prendre decisions i fer el seguiment i control del projecte","Unitat de classificació del pressupost que agrupa un o diversos conceptes de despesa segons la seva naturalesa o finalitat"],k:0,e:"«Despesa fixa»: Despesa que es manté constant durant un període determinat i dins d’un interval d’activitat, independentment de les variacions del volum d’activitat."},
{id:"s11g09",c:"despesa-variable",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Despesa variable»?",o:["Despesa que augmenta o disminueix en funció del volum d’activitat del projecte","Registre dels ingressos i les despeses efectivament realitzats durant el desenvolupament del projecte","Pressupost amb imports basats en estimacions justificades i ajustades a la realitat del projecte","Despesa específica que s’inclou dins d’una partida pressupostària"],k:0,e:"«Despesa variable»: Despesa que augmenta o disminueix en funció del volum d’activitat del projecte."},
{id:"s11g10",c:"despesa-directa",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Despesa directa»?",o:["Despesa que es pot identificar i atribuir directament a un projecte o activitat concreta, sense aplicar criteris de repartiment","Previsió ordenada dels diners que caldrà gastar i dels recursos econòmics amb què es comptarà per dur a terme el projecte","El pressupost serveix per planificar, valorar la viabilitat, prendre decisions i fer el seguiment i control del projecte","Previsió quantificada dels ingressos i les despeses necessaris per desenvolupar un projecte durant un període"],k:0,e:"«Despesa directa»: Despesa que es pot identificar i atribuir directament a un projecte o activitat concreta, sense aplicar criteris de repartiment."},
{id:"s11g11",c:"despesa-indirecta",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Despesa indirecta»?",o:["Despesa necessària per al funcionament de l’organització que no es pot atribuir exclusivament a un únic projecte","Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost","Previsió dels recursos econòmics que s’espera obtenir per finançar un projecte, organitzada per font d’ingrés i import previst","Flux de diners que entren i surten d’una empresa o projecte durant un període determinat"],k:0,e:"«Despesa indirecta»: Despesa necessària per al funcionament de l’organització que no es pot atribuir exclusivament a un únic projecte. La seva imputació requereix establir criteris de repartiment."},
{id:"s11g12",c:"pressupost-incremental",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Pressupost incremental»?",o:["Mètode d’elaboració que parteix del pressupost anterior i n’ajusta els imports","Flux de diners que entren i surten d’una empresa o projecte durant un període determinat","Despesa específica que s’inclou dins d’una partida pressupostària","Saldo positiu: els ingressos previstos superen les despeses previstes"],k:0,e:"«Pressupost incremental»: Mètode d’elaboració que parteix del pressupost anterior i n’ajusta els imports. Facilita la continuïtat, però pot perpetuar despeses innecessàries."},
{id:"s11g13",c:"financament",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Finançament»?",o:["Conjunt de recursos econòmics que permeten desenvolupar i executar un projecte","Situació en què el total dels ingressos previstos és igual al total de les despeses previstes","Despesa específica que s’inclou dins d’una partida pressupostària","Saldo positiu: els ingressos previstos superen les despeses previstes"],k:0,e:"«Finançament»: Conjunt de recursos econòmics que permeten desenvolupar i executar un projecte. En projectes culturals i de comunicació pot procedir d’aportacions pròpies, finançament públic, finançament privat i ingressos generats per l’activitat."},
{id:"s11g14",c:"aportacions-propies",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Aportacions pròpies»?",o:["Recursos econòmics aportats per l’empresa, l’entitat promotora o l’equip impulsor del projecte","Unitat de classificació del pressupost que agrupa un o diversos conceptes de despesa segons la seva naturalesa o finalitat","Pressupost amb imports basats en estimacions justificades i ajustades a la realitat del projecte","Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost"],k:0,e:"«Aportacions pròpies»: Recursos econòmics aportats per l’empresa, l’entitat promotora o l’equip impulsor del projecte."},
{id:"s11g15",c:"pressupost-ingressos",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Pressupost d’ingressos»?",o:["Previsió dels recursos econòmics que s’espera obtenir per finançar un projecte, organitzada per font d’ingrés i import previst","Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost","El pressupost serveix per planificar, valorar la viabilitat, prendre decisions i fer el seguiment i control del projecte","Unitat de classificació del pressupost que agrupa un o diversos conceptes de despesa segons la seva naturalesa o finalitat"],k:0,e:"«Pressupost d’ingressos»: Previsió dels recursos econòmics que s’espera obtenir per finançar un projecte, organitzada per font d’ingrés i import previst."},
{id:"s11g16",c:"equilibri",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Equilibri pressupostari»?",o:["Situació en què el total dels ingressos previstos és igual al total de les despeses previstes","Recursos econòmics que es preveu obtenir per finançar el projecte, procedents de diferents fonts pròpies o externes","Despesa necessària per al funcionament de l’organització que no es pot atribuir exclusivament a un únic projecte","El pressupost serveix per planificar, valorar la viabilitat, prendre decisions i fer el seguiment i control del projecte"],k:0,e:"«Equilibri pressupostari»: Situació en què el total dels ingressos previstos és igual al total de les despeses previstes. És un indicador de viabilitat econòmica, però no garanteix la disponibilitat de liquiditat per afrontar els pagaments."},
{id:"s11g17",c:"superavit",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Superàvit»?",o:["Saldo positiu: els ingressos previstos superen les despeses previstes","Conjunt de recursos econòmics que permeten desenvolupar i executar un projecte","Mètode d’elaboració que parteix del pressupost anterior i n’ajusta els imports","Despesa específica que s’inclou dins d’una partida pressupostària"],k:0,e:"«Superàvit»: Saldo positiu: els ingressos previstos superen les despeses previstes."},
{id:"s11g18",c:"deficit",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Dèficit»?",o:["Saldo negatiu: les despeses previstes superen els ingressos previstos","Mètode d’elaboració que parteix del pressupost anterior i n’ajusta els imports","Conjunt de recursos econòmics que permeten desenvolupar i executar un projecte","Despesa específica que s’inclou dins d’una partida pressupostària"],k:0,e:"«Dèficit»: Saldo negatiu: les despeses previstes superen els ingressos previstos."},
{id:"s11g19",c:"cash-flow",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Cash flow»?",o:["Flux de diners que entren i surten d’una empresa o projecte durant un període determinat","Pressupost amb imports basats en estimacions justificades i ajustades a la realitat del projecte","Conjunt de recursos econòmics que permeten desenvolupar i executar un projecte","Recursos econòmics aportats per l’empresa, l’entitat promotora o l’equip impulsor del projecte"],k:0,e:"«Cash flow»: Flux de diners que entren i surten d’una empresa o projecte durant un període determinat. Cash flow net = cobraments − pagaments: és positiu quan els cobraments superen els pagaments i negatiu quan els pagaments superen els cobraments."},
{id:"s11g20",c:"previst",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Pressupost previst»?",o:["Previsió quantificada dels ingressos i les despeses necessaris per desenvolupar un projecte durant un període","El pressupost serveix per planificar, valorar la viabilitat, prendre decisions i fer el seguiment i control del projecte","Recursos econòmics aportats per l’empresa, l’entitat promotora o l’equip impulsor del projecte","Pressupost amb imports basats en estimacions justificades i ajustades a la realitat del projecte"],k:0,e:"«Pressupost previst»: Previsió quantificada dels ingressos i les despeses necessaris per desenvolupar un projecte durant un període. S’elabora abans de l’execució i es basa en estimacions i referències econòmiques."},
{id:"s11g21",c:"executat",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Pressupost executat»?",o:["Registre dels ingressos i les despeses efectivament realitzats durant el desenvolupament del projecte","Recursos econòmics que es preveu obtenir per finançar el projecte, procedents de diferents fonts pròpies o externes","Previsió dels recursos econòmics que s’espera obtenir per finançar un projecte, organitzada per font d’ingrés i import previst","Despesa que es pot identificar i atribuir directament a un projecte o activitat concreta, sense aplicar criteris de repartiment"],k:0,e:"«Pressupost executat»: Registre dels ingressos i les despeses efectivament realitzats durant el desenvolupament del projecte. Permet conèixer el resultat econòmic real i comparar-lo amb les previsions inicials."},
{id:"s11g22",c:"desviacio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Desviació pressupostària»?",o:["Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost","Despesa necessària per al funcionament de l’organització que no es pot atribuir exclusivament a un únic projecte","Unitat de classificació del pressupost que agrupa un o diversos conceptes de despesa segons la seva naturalesa o finalitat","Recursos econòmics aportats per l’empresa, l’entitat promotora o l’equip impulsor del projecte"],k:0,e:"«Desviació pressupostària»: Diferència entre l’import executat i l’import previst d’una partida, un concepte o el conjunt del pressupost. Permet detectar diferències i adoptar mesures correctores."},
{id:"s11h01",c:"tresoreria",niv:1,q:"Què permet preveure el pla de tresoreria?",o:["Els cobraments i els pagaments d’un període", "Només el total de les despeses previstes del projecte", "La desviació entre el previst i l’executat final", "El valor de mercat de les aportacions en espècie"],k:0,e:"Permet anticipar les necessitats de liquiditat."}
]};
SS[11]=S;
})(window.SESS);
