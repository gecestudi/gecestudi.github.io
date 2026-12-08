(function(SS){
var S={n:2,bloc:"Bloc 1",title:"Finalitats",
lead:"Qui impulsa el projecte? Per què existeix? Per a què actua?",
cats:{org:"Organització promotora",sentit:"Formulació del sentit",marc:"Marc estratègic",soc:"Funció social",pol:"Política cultural"},

taules:[
{id:"t-naturaleses",h:"Les cinc naturaleses d’organització",cols:["Naturalesa","Com es defineix","Pista per reconèixer-la"],rows:[
["Administració pública","Sector públic, amb competències i interessos col·lectius.","Competències públiques i rendició de comptes ciutadana."],
["Empresa privada","Titularitat privada i activitat econòmica; pot tenir ànim de lucre.","Titularitat privada i activitat econòmica."],
["Associació","Agrupació voluntària amb una finalitat comuna, habitualment sense ànim de lucre.","Voluntat d’agrupar-se al voltant d’una finalitat comuna."],
["Fundació","Patrimoni destinat de manera estable a finalitats d’interès general.","Un patrimoni afectat de manera estable."],
["Cooperativa","Empresa de propietat i govern compartits pels socis.","Propietat i govern compartits."]]},
{id:"t-promotors",h:"La mateixa idea, quatre promotors",cols:["Promotor","Lògica que el defineix","Què en queda condicionat"],rows:[
["Ajuntament","Interès col·lectiu, pressupost públic i rendició de comptes ciutadana.","Responsabilitat pública i origen públic dels recursos."],
["Netflix","Lògica de mercat, audiències massives, model de subscripció i rendibilitat.","Criteris de valoració lligats a l’audiència i a la rendibilitat."],
["Associació ecologista","Missió activista i militant, amb recursos limitats però alta coherència de valors.","Prioritats guiades per la missió i pels valors."],
["Cooperativa de creadors","Govern compartit, autonomia creativa i propietat col·lectiva.","Presa de decisions compartida i autonomia creativa."]]},
{id:"t-gestio",h:"Naturalesa i model de gestió",cols:["","Naturalesa","Model de gestió"],rows:[
["Pregunta que respon","Quin tipus d’organització impulsa el projecte?","Qui impulsa, governa i assumeix la responsabilitat? Com s’articula institucionalment?"],
["Opcions","Administració pública, empresa privada, associació, fundació o cooperativa.","Públic, privat, tercer sector o mixt o col·laboratiu."],
["Sessió on es treballa","Sessió 2.","Sessió 7."]]},
{id:"t-nivells",h:"Finalitat, objectiu i activitat",cols:["","Finalitat","Objectiu","Activitat"],rows:[
["Nivell","Sentit","Resultat","Acció"],
["Què fa","Marca el sentit general del projecte.","Concreta un resultat mesurable que es vol assolir.","És allò que es fa."],
["Quan es treballa","Sessió 2.","Sessió 5.","Al llarg del projecte."],
["Exemple","Afavorir l’accés a la cultura audiovisual contemporània.","Es concretarà a la sessió 5.","Projeccions, tallers, conferències o accions digitals."]]},
{id:"t-justificacio",h:"Justificació i finalitat",cols:["","Justificació","Finalitat"],rows:[
["Pregunta","Per quin motiu?","Per a què?"],
["Direcció","Mira el punt de partida.","Marca el rumb."],
["Què explica","Quina necessitat, problema o oportunitat es detecta i per què cal actuar.","Quin canvi es vol afavorir i quin valor general dona sentit al projecte."],
["A la sessió 2","Hipòtesi provisional que la sessió 3 ha de sostenir amb evidències.","Marc estable d’orientació."]]},
{id:"t-marc",h:"Missió, visió i valors",cols:["","Missió","Visió","Valors"],rows:[
["Pregunta","Per què existim?","On volem arribar?","Com decidim i actuem?"],
["Temps","Funció estable i present.","Horitzó de futur desitjat.","Criteri que orienta les decisions."],
["Característiques","Delimita l’àmbit d’actuació i genera coherència.","Aspiració real que orienta l’evolució a mitjà i llarg termini.","Impliquen renúncies i han de modificar decisions reals."],
["Error freqüent","Convertir-la en la finalitat de cada projecte.","Reduir-la a un eslògan o a una activitat.","Reduir-los a una llista decorativa."]]},
{id:"t-dimensions",h:"Les cinc dimensions de la funció social d’Animac",cols:["Dimensió","Decisions que la fan real"],rows:[
["Educació","Sessions escolars i materials pedagògics adaptats per etapes."],
["Accés","Formats i propostes per a públics diversos i col·lectius vulnerables."],
["Creació","Visibilitat per al talent emergent i suport a la producció independent."],
["Desenvolupament professional","Campus, Incubator i contacte amb figures referents del sector."],
["Pensament crític","Programació que aborda qüestions socials, polítiques i humanes."]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon","Es treballa"],rows:[
["Organització promotora","Qui impulsa el projecte?","Sessió 2"],
["Naturalesa","Quin tipus d’organització és?","Sessió 2"],
["Model de gestió","Com s’articula institucionalment el projecte i qui en governa i assumeix la responsabilitat?","Sessió 7"],
["Justificació","Per quin motiu cal actuar?","Sessions 2 i 3"],
["Finalitat","Per a què existeix el projecte?","Sessió 2"],
["Objectiu","Quin resultat mesurable es vol assolir?","Sessió 5"],
["Activitat","Què es farà?","Al llarg del projecte"],
["Missió","Per què existeix l’organització?","Sessió 2"],
["Visió","On vol arribar l’organització?","Sessió 2"],
["Valors","Com decideix i actua l’organització?","Sessió 2"],
["Funció social","Quina contribució genera a la comunitat?","Sessió 2"],
["Política cultural","Quin marc públic orienta la intervenció?","Sessió 2"]]}
],

objectius:[
"Reconèixer qui impulsa un projecte i distingir entre organització i projecte.",
"Formular una finalitat sense confondre-la amb objectius o activitats.",
"Distingir missió, visió i valors, i entendre’n les diferències i la relació.",
"Explicar la contribució pública d’un projecte cultural o comunicatiu, és a dir, la seva funció social.",
"Vincular el projecte amb la política o l’orientació de l’organització promotora."],

estudia:[
{id:"sentit",h:"El Bloc 1 i els objectius de la sessió",b:[
{p:"Aquesta és la primera sessió del Bloc 1, dedicat a les bases contextuals. Abans de decidir què es farà, cal entendre per què. El bloc respon quatre preguntes: per a què (finalitat i sentit), des d’on (context), què hi passa (agents, sector, mercat, competència i referents) i què en concloem (necessitat, problema o oportunitat)."},
{p:"La sessió 2 construeix el sentit del projecte i només pot formular una [[hipotesi|hipòtesi de sentit]]. La sessió 3 la contrasta amb el context i la diagnosi. La finalitat indica cap on es vol anar; l’anàlisi del context, des d’on es parteix."},
{cad:{h:"El camí del Bloc 1",passos:[["Finalitats","Es formula el sentit del projecte (sessió 2)."],["Contextualització","Es contrasta el sentit amb el context (sessió 3)."],["Diagnosi","Se’n conclou la necessitat, el problema o l’oportunitat (sessió 3)."],["Definició","Comença el Bloc 2, amb el projecte ja justificat."]]}},
{p:"Per això el [[bloc1|Bloc 1]] no dissenya, sinó que argumenta: construeix els arguments que permetran decidir al Bloc 2."},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"promotora",h:"Qui impulsa el projecte: l’organització promotora",b:[
{p:"Una [[promotora|organització promotora]] és l’agent que impulsa, empara o assumeix la responsabilitat principal d’un projecte. Aporta legitimitat i recursos, però també en pot condicionar les prioritats, les responsabilitats i els criteris de decisió."},
{p:"[[organitzacio-projecte|Organització i projecte]] són entitats diferenciades: una organització pot impulsar molts projectes i cada projecte només en representa una part."},
{impl:"Descriure un projecte sense descriure qui el promou deixa en blanc la seva responsabilitat i els seus límits d’actuació."}]},

{id:"naturalesa",h:"La naturalesa de l’organització",b:[
{p:"La [[naturalesa]] jurídica de l’organització que impulsa un projecte en condiciona el funcionament, el finançament i les responsabilitats. La sessió en distingeix cinc: l’[[adm-publica|administració pública]], l’[[empresa-privada|empresa privada]], l’[[associacio|associació]], la [[fundacio|fundació]] i la [[cooperativa]]."},
{t:"t-naturaleses"},
{cad:{h:"Com condiciona la naturalesa",passos:[["Qui impulsa","L’organització promotora i la seva naturalesa."],["Què pot fer","Els recursos disponibles i els límits legals d’actuació."],["Davant de qui respon","La responsabilitat i els criteris amb què se’l valorarà."]]}},
{impl:"La naturalesa no determina la qualitat cultural o comunicativa del projecte: diu qui respon i amb quins límits actua, no si el projecte és bo."}]},

{id:"promotors",h:"La mateixa idea, quatre promotors",b:[
{p:"Un festival de documental sobre canvi climàtic canvia segons qui el promogui. No és el mateix projecte: canvia qui respon, amb quins recursos actua i amb quins criteris es valora. La naturalesa de l’impulsor forma part del projecte."},
{t:"t-promotors"}]},

{id:"animac-natura",h:"Cas Animac: qui l’impulsa",b:[
{cas:{h:"Cas Animac",p:"Animac és un projecte cultural públic organitzat per l’Ajuntament de Lleida. La seva naturalesa és pública des de l’origen, i això en condiciona la missió, els recursos i la responsabilitat. Pot treballar amb altres administracions, empreses, escoles i professionals sense perdre-la."}}]},

{id:"gestio",h:"Naturalesa i model de gestió",b:[
{p:"No s’ha de confondre la naturalesa de l’organització amb el [[model-gestio|model de gestió]]. La naturalesa indica de quin tipus és l’organització promotora; el model de gestió defineix com s’articula institucionalment el projecte: qui l’impulsa, qui governa i qui assumeix la responsabilitat. El model de gestió es treballa a la sessió 7."},
{t:"t-gestio"},
{ex:{h:"Exemple",p:"Un ajuntament que contracta una empresa de producció tècnica per al seu festival continua sent un promotor públic. Només ha recorregut a la contractació externa d’una prestació concreta."}}]},

{id:"finalitat",h:"Per a què existeix el projecte: la finalitat",b:[
{p:"La [[finalitat]] és la raó última per la qual es duu a terme un projecte. És un marc estable d’orientació, expressa el canvi o el valor general que es vol generar, i dona sentit sense concretar encara resultats ni activitats."},
{ex:{h:"«Organitzar un festival» és una finalitat?",p:"No. «Organitzar un festival d’animació» descriu l’activitat, no el sentit. Una formulació més útil és «Afavorir el coneixement, la creació i la circulació del cinema d’animació d’autor»."}},
{p:"No s’han de confondre la finalitat, l’[[objectiu]] i l’[[activitat]]: operen en nivells diferents."},
{t:"t-nivells"},
{impl:"Si una frase només diu què es farà (organitzar, crear, programar), és una activitat. Si fixa un resultat que es pot comprovar, és un objectiu. Si expressa el valor o canvi general que dona sentit al projecte, és una finalitat."}]},

{id:"justificacio",h:"Per què cal actuar: la justificació",b:[
{p:"La [[justificacio|justificació]] explica per quin motiu una intervenció és pertinent o necessària. Parteix d’un diagnòstic real (una necessitat, un problema, una oportunitat), argumenta per què cal actuar ara i aquí, i no pot basar-se només en la intuïció de l’equip promotor."},
{p:"La justificació mira enrere, cap al punt de partida; la finalitat mira endavant, cap al rumb."},
{t:"t-justificacio"},
{p:"A la sessió 2 la justificació és provisional: és una hipòtesi que, amb l’anàlisi del context de la sessió 3, ha de convertir-se en una justificació sostinguda per evidències."}]},

{id:"missio-visio",h:"Marc estratègic: missió i visió",b:[
{p:"La [[missio|missió]] expressa la raó de ser estable d’una organització. Respon «per què existim?», delimita l’àmbit d’actuació i genera coherència: tots els projectes que impulsa l’organització han de ser coherents amb la missió."},
{p:"La finalitat d’un projecte ha de ser coherent amb la missió, però no necessita reproduir-la literalment: cada projecte té la seva contribució específica."},
{cad:{h:"De l’organització al projecte",passos:[["Organització","L’agent que impulsa i té una missió estable."],["Missió","La raó de ser de l’organització."],["Projecte","Una part concreta de la seva activitat."],["Finalitat","La contribució específica del projecte, coherent amb la missió."]]}},
{p:"La [[visio|visió]] descriu l’horitzó de futur que l’organització vol assolir. Respon «on volem arribar?». És una aspiració real, no un eslògan ni una activitat."},
{t:"t-marc"}]},

{id:"valors",h:"Marc estratègic: valors",b:[
{p:"Els [[valors]] són principis que orienten com una organització o un projecte pren decisions i actua. No són una llista decorativa: han de servir per triar entre opcions i impliquen renúncies."},
{cad:{h:"Del valor a la decisió",passos:[["Valor","El principi declarat."],["Criteri","La regla que se’n deriva per triar."],["Decisió","L’acció concreta que en resulta."]]}},
{p:"Aquesta cadena distingeix un [[valor-operatiu|valor operatiu]] d’un valor decoratiu. Si un projecte declara l’accessibilitat com a valor, la coherència exigeix decisions concretes: revisar barreres físiques i digitals, subtitular o audiodescriure, i fer coherents preus, horaris i reserves."},
{impl:"Un valor és creïble quan modifica decisions."}]},

{id:"funcio",h:"La funció social",b:[
{p:"La [[funcio-social|funció social]] és la contribució que un projecte genera o pretén generar en la comunitat més enllà de les activitats. No és automàtica: s’ha de construir amb decisions concretes, i depèn de com es gestiona el projecte, no només del contingut. Els [[drets-culturals|drets culturals]] en són un marc: accés universal, diversitat i representació, participació creativa, i cultura i educació."},
{cas:{h:"Cas Animac: la mediació educativa",p:"La [[mediacio-educativa|mediació educativa]] és un dels pilars estructurals d’Animac. El programa educatiu implica 12.257 alumnes i més de 80 centres educatius, amb zones escolars rurals, educació especial i entorns amb risc d’exclusió social."}},
{p:"La funció social d’Animac es concreta en cinc dimensions, cadascuna amb decisions que la fan real i verificable."},
{t:"t-dimensions"}]},

{id:"politica",h:"Política cultural: del marc públic al projecte",b:[
{p:"La [[politica-cultural|política cultural]] és el conjunt d’orientacions, prioritats, decisions i recursos amb què una administració o organització intervé en la vida cultural d’una comunitat. Decideix prioritats, reconeix agents i dona marc i justificació als projectes públics. Es concreta en projectes, dins d’una [[cadena-responsabilitats|cadena de responsabilitats]]."},
{cad:{h:"De l’administració a l’activitat",passos:[["Administració","Subjecte amb competències i responsabilitats culturals."],["Política cultural","Prioritats i criteris generals d’intervenció."],["Programes o línies","Orientacions organitzades per àmbits o sectors."],["Projectes","Intervencions concretes i delimitades."],["Activitats","Accions que materialitzen el projecte."]]}}]},

{id:"animac",h:"Animac com a síntesi",b:[
{p:"Animac és un festival, un projecte cultural públic i una intervenció cultural que actua sobre l’exhibició, l’educació, el talent, la indústria i la projecció territorial. Per això avaluar-lo només pel nombre d’entrades venudes no n’abastaria la dimensió real."},
{p:"La presentació institucional el sintetitza en les [[tres-e|tres E]]: exhibició (mostrar cinema d’animació d’autor), educació (formar i mediar amb nous públics, especialment escolars) i emprenedoria i indústria (connectar talent emergent i professionals). No són meres activitats, sinó àmbits estratègics amb finalitats pròpies, dins d’una finalitat més àmplia."}]},

{id:"sintesi",h:"Síntesi i connexions amb altres sessions",b:[
{p:"La sessió 2 respon qui impulsa el projecte i quin sentit té: organització promotora, missió, visió, valors, finalitat i funció social. A la sessió 3 es contrastarà aquest sentit amb l’entorn. Un projecte no només ha de tenir sentit: ha de tenir sentit en una realitat concreta."},
{t:"t-resum"},
{p:"Els objectius es treballen a la sessió 5 i el model de gestió, a la sessió 7."}]}
],

concepts:[
{id:"bloc1",t:"Bloc 1, bases contextuals",cat:"sentit",sec:"sentit",d:"Primer bloc del curs, de dues sessions, que fonamenta el sentit del projecte i en construeix els arguments abans de definir-lo. No dissenya: argumenta.",ex:"La sessió 2 formula el sentit i la sessió 3 el contrasta amb la realitat.",no:"Bloc 2, que ja defineix el projecte.",r:["hipotesi","finalitat"]},
{id:"hipotesi",t:"Hipòtesi de sentit",cat:"sentit",sec:"sentit",d:"Formulació inicial del sentit i de la justificació d’un projecte, pendent de ser contrastada amb el context a la sessió 3.",ex:"Dir que una ciutat necessita més cinema d’autor és una hipòtesi fins que el diagnòstic ho sostingui.",no:"Justificació definitiva, que ha d’estar sostinguda per evidències.",r:["justificacio","bloc1"]},
{id:"promotora",t:"Organització promotora",cat:"org",sec:"promotora",d:"Agent que impulsa, empara o assumeix la responsabilitat principal d’un projecte. Aporta legitimitat i recursos, però també en pot condicionar prioritats, responsabilitats i criteris de decisió.",ex:"L’Ajuntament de Lleida respecte d’Animac.",no:"El projecte mateix: són entitats diferenciades.",r:["organitzacio-projecte","naturalesa"]},
{id:"organitzacio-projecte",t:"Organització i projecte",cat:"org",sec:"promotora",d:"Dues entitats diferenciades amb rols i funcions distints. Una organització pot impulsar molts projectes, i cada projecte només representa una part de la seva activitat i responsabilitat.",ex:"Un ajuntament impulsa festivals, biblioteques i museus.",no:"Tractar-los com a sinònims.",r:["promotora","missio"]},
{id:"naturalesa",t:"Naturalesa de l’organització",cat:"org",sec:"naturalesa",d:"Caràcter jurídic de qui impulsa el projecte: administració pública, empresa privada, associació, fundació o cooperativa. Condiciona la responsabilitat, els recursos, el marc jurídic i els criteris de valoració, però no determina la qualitat cultural.",ex:"L’Ajuntament de Lleida, que impulsa Animac, és una administració pública.",no:"Model de gestió, que defineix com s’articula institucionalment el projecte.",r:["model-gestio","promotora"]},
{id:"adm-publica",t:"Administració pública",cat:"org",sec:"naturalesa",d:"Organització del sector públic que impulsa projectes amb competències pròpies. Actua en nom de l’interès col·lectiu, es finança amb pressupost públic i rendeix comptes a la ciutadania.",ex:"Un ajuntament que organitza una mostra amb pressupost municipal.",no:"Empresa privada.",r:["naturalesa"]},
{id:"empresa-privada",t:"Empresa privada",cat:"org",sec:"naturalesa",d:"Organització de titularitat privada que desenvolupa una activitat econòmica i pot tenir ànim de lucre. Actua amb una lògica de mercat, orientada a la rendibilitat.",ex:"Una productora que treballa per encàrrec.",no:"Cooperativa, de propietat i govern compartits.",r:["naturalesa","cooperativa"]},
{id:"associacio",t:"Associació",cat:"org",sec:"naturalesa",ref:7,d:"Agrupació voluntària amb una finalitat comuna, habitualment sense ànim de lucre.",ex:"Un grup de veïns que organitza un cicle de cinema de barri.",no:"Fundació, que es defineix per un patrimoni.",r:["naturalesa","fundacio"]},
{id:"fundacio",t:"Fundació",cat:"org",sec:"naturalesa",ref:7,d:"Organització definida per un patrimoni destinat de manera estable a finalitats d’interès general.",ex:"Una entitat amb un patrimoni dedicat a difondre l’art audiovisual.",no:"Associació, que es defineix per les persones que s’agrupen.",r:["naturalesa","associacio"]},
{id:"cooperativa",t:"Cooperativa",cat:"org",sec:"naturalesa",ref:7,d:"Empresa de propietat i govern compartits pels socis.",ex:"Una cooperativa de creadors que produeix documentals.",no:"Empresa privada convencional.",r:["naturalesa","empresa-privada"]},
{id:"model-gestio",t:"Model de gestió",cat:"org",sec:"gestio",ref:7,d:"Defineix com s’articula institucionalment un projecte: qui l’impulsa, qui governa i assumeix la responsabilitat. Pot ser públic, privat, tercer sector o mixt o col·laboratiu. Es desenvolupa a la sessió 7.",ex:"Un ajuntament que gestiona un festival i contracta una empresa per a una prestació concreta continua amb un model públic.",no:"Naturalesa de l’organització.",r:["naturalesa"]},
{id:"finalitat",t:"Finalitat",cat:"sentit",sec:"finalitat",d:"Raó última per la qual es duu a terme un projecte. És un marc estable d’orientació que expressa el canvi o el valor general que es vol generar, sense concretar encara resultats ni activitats.",ex:"Afavorir el coneixement, la creació i la circulació del cinema d’animació d’autor.",no:"Objectiu i activitat.",r:["objectiu","activitat","justificacio"]},
{id:"objectiu",t:"Objectiu",cat:"sentit",sec:"finalitat",ref:5,d:"Resultat mesurable que es vol assolir. Concreta el que la finalitat només orienta. Es treballa a la sessió 5.",ex:"Incrementar la participació d’un determinat col·lectiu.",no:"Finalitat, que marca el sentit.",r:["finalitat","activitat"]},
{id:"activitat",t:"Activitat",cat:"sentit",sec:"finalitat",ref:5,d:"Allò que es fa per materialitzar el projecte: projeccions, tallers, conferències o accions digitals.",ex:"Organitzar quatre tallers d’animació.",no:"Finalitat: descriu la forma i no el sentit.",r:["finalitat","objectiu"]},
{id:"justificacio",t:"Justificació",cat:"sentit",sec:"justificacio",d:"Argumentació sobre per quin motiu una intervenció és pertinent o necessària, a partir d’un diagnòstic real. Mira el punt de partida.",ex:"Hi ha oferta comercial abundant, però poca exhibició de cinema d’autor.",no:"Finalitat, que marca el rumb.",r:["finalitat","hipotesi"]},
{id:"missio",t:"Missió",cat:"marc",sec:"missio-visio",d:"Raó de ser estable d’una organització: per què existeix. Delimita l’àmbit d’actuació i genera coherència entre els projectes.",ex:"Conservar, investigar, interpretar i difondre patrimoni.",no:"Finalitat, que és pròpia d’un projecte i no de tota l’organització.",r:["visio","finalitat"]},
{id:"visio",t:"Visió",cat:"marc",sec:"missio-visio",d:"Horitzó de futur que una organització vol assolir: on vol arribar. És una aspiració real, no un eslògan, i és diferent de la missió, que descriu què fa l’organització avui.",ex:"Esdevenir un node audiovisual reconegut per la qualitat artística.",no:"Missió, que descriu una funció present.",r:["missio","valors"]},
{id:"valors",t:"Valors",cat:"marc",sec:"valors",d:"Principis que orienten com una organització o un projecte pren decisions i actua. Impliquen renúncies i han de servir per triar entre opcions.",ex:"L’accessibilitat, si comporta decisions sobre espais, preus i mediació.",no:"Llista decorativa d’adjectius.",r:["valor-operatiu","missio"]},
{id:"valor-operatiu",t:"Valor operatiu",cat:"marc",sec:"valors",d:"Valor que modifica decisions reals de l’organització. Funciona com una cadena: valor, criteri i decisió. Si no canvia cap decisió, és només un valor declarat.",ex:"Subtitular i fer coherents preus i horaris amb l’accés universal.",no:"Valor declarat que no afecta cap decisió.",r:["valors"]},
{id:"funcio-social",t:"Funció social",cat:"soc",sec:"funcio",d:"Contribució que un projecte genera o pretén generar en la comunitat més enllà de les activitats. No és automàtica: depèn de les decisions i de la gestió.",ex:"Les cinc dimensions d’actuació d’Animac: educació, accés, creació, desenvolupament professional i pensament crític.",no:"«Fer cultura» sense decisions que la construeixin.",r:["drets-culturals","mediacio-educativa"]},
{id:"drets-culturals",t:"Drets culturals",cat:"soc",sec:"funcio",d:"Marc que situa l’accés universal, la diversitat i la representació, la participació creativa i la cultura i l’educació al centre de la funció social dels projectes culturals.",ex:"Les Trobades Culturals de Lleida 2025 en van fer un dels eixos del debat.",no:"Una llista de bones intencions.",r:["funcio-social"]},
{id:"mediacio-educativa",t:"Mediació educativa",cat:"soc",sec:"funcio",d:"Acció de formar, mediar i acostar un projecte a nous públics, especialment escolars. A Animac és un pilar estructural i garantia dels drets culturals.",ex:"12.257 alumnes i més de 80 centres educatius.",no:"Un complement optatiu.",r:["funcio-social","tres-e"]},
{id:"politica-cultural",t:"Política cultural",cat:"pol",sec:"politica",d:"Conjunt d’orientacions, prioritats, decisions i recursos amb què una administració o organització intervé en la vida cultural d’una comunitat. Es concreta en projectes.",ex:"Prioritzar l’accés dels joves a la creació.",no:"Projecte concret.",r:["cadena-responsabilitats"]},
{id:"cadena-responsabilitats",t:"Cadena de responsabilitats",cat:"pol",sec:"politica",d:"Seqüència que va de l’administració a l’activitat: administració, política cultural, programes o línies, projectes i activitats.",ex:"Una prioritat política, una línia de suport, un festival i les seves projeccions.",no:"Una llista sense ordre.",r:["politica-cultural"]},
{id:"tres-e",t:"Les tres E d’Animac",cat:"soc",sec:"animac",d:"Exhibició, educació i emprenedoria i indústria: àmbits estratègics amb finalitats pròpies que s’integren en una finalitat global.",ex:"Mostrar cinema d’autor, mediar amb escolars i connectar talent emergent amb professionals.",no:"Tres activitats sense finalitat pròpia.",r:["finalitat","mediacio-educativa"]}
],

test:[
{id:"s2q01",c:"promotora",niv:1,q:"Què és una organització promotora?",o:["L’agent que impulsa, empara o assumeix la responsabilitat principal del projecte","L’entitat que executa totes les activitats del projecte amb els seus propis recursos i personal","El col·lectiu de persones destinatàries a qui s’adreça el projecte i que en rep els beneficis","L’organisme independent que avalua els resultats un cop acabat el projecte"],k:0,e:"L’organització promotora és qui impulsa i assumeix la responsabilitat principal; no cal que executi les activitats ni que avaluï."},
{id:"s2q02",c:"finalitat",niv:1,q:"Quina definició correspon a la finalitat d’un projecte?",o:["La raó última per la qual es duu a terme","El resultat mesurable que vol assolir","El conjunt d’accions que el materialitzen","La raó de ser estable de l’organització"],k:0,e:"La finalitat és la raó última. El resultat mesurable és l’objectiu, les accions són activitats i la raó de ser estable és la missió."},
{id:"s2q03",c:"missio",niv:1,q:"Quina pregunta respon la missió d’una organització?",o:["Per què existim?","On volem arribar?","Quin canvi volem afavorir amb aquest projecte?","Com decidim entre diverses opcions?"],k:0,e:"La missió respon «per què existim?». «On volem arribar?» és la visió, i la pregunta sobre el canvi és la de la finalitat."},
{id:"s2q04",c:"cadena-responsabilitats",niv:1,q:"Segons la cadena de responsabilitats, què ve immediatament després de la política cultural?",o:["Els programes o línies de suport", "Les activitats concretes del projecte", "L’administració que la defineix", "L’avaluació final dels resultats"],k:0,e:"La cadena va d’administració a política cultural, programes o línies, projectes i activitats."},
{id:"s2q05",c:"naturalesa",niv:2,q:"Què vol dir que la naturalesa de l’organització «condiciona» el projecte?",o:["Afecta responsabilitat, recursos, marc jurídic i valoració, sense determinar la qualitat","Determina automàticament la qualitat cultural i comunicativa que tindrà el projecte","Afecta només l’origen dels recursos i deixa intactes la responsabilitat i la valoració","Imposa el model de gestió concret que l’organització haurà d’adoptar en cada projecte"],k:0,e:"La naturalesa condiciona, però no determina automàticament la qualitat cultural o comunicativa."},
{id:"s2q06",c:"finalitat",niv:2,q:"Què marca la finalitat d’un projecte?",o:["El sentit general i el valor que vol generar", "El resultat mesurable que s’ha d’assolir", "L’acció concreta que es durà a terme", "El pressupost que s’hi destinarà"],k:0,e:"L’objectiu concreta el resultat i l’activitat és l’acció."},
{id:"s2q07",c:"justificacio",niv:2,q:"A què mira la justificació d’un projecte?",o:["Al punt de partida: per quin motiu cal intervenir", "A l’horitzó: cap a on vol arribar el projecte", "Als resultats obtinguts un cop acabat", "Als recursos disponibles per executar-lo"],k:0,e:"La finalitat, en canvi, marca el rumb."},
{id:"s2q08",c:"valor-operatiu",niv:2,q:"Per què un valor com la «proximitat» seria només decoratiu en un projecte?",o:["Perquè no ha modificat cap decisió ni ha comportat cap renúncia","Perquè els valors s’han de mesurar amb indicadors numèrics","Perquè els valors només s’han de formular dins de la visió","Perquè un valor només es pot aplicar a organitzacions, no a projectes"],k:0,e:"Un valor és creïble quan modifica decisions i implica renúncies."},
{id:"s2q09",c:"funcio-social",niv:2,q:"Com es construeix la funció social d’un projecte?",o:["Amb decisions concretes: depèn de com es gestiona", "De manera automàtica en programar activitats culturals", "Pel nombre de participants que hi assisteixen", "Només si l’impulsa una administració pública"],k:0,e:"No és automàtica: depèn de les decisions i de la gestió."},
{id:"s2q31",c:"organitzacio-projecte",niv:2,q:"Quina afirmació descriu correctament la relació entre organització i projecte?",o:["Són entitats diferenciades: una organització pot impulsar molts projectes", "Són equivalents quan l’organització és petita i té un sol projecte", "El projecte és un departament permanent de l’organització", "L’organització només existeix mentre dura el projecte"],k:0,e:"Cada projecte és només una part de l’activitat de l’organització."},
{id:"s2q34",c:"associacio",niv:2,q:"Quin tret distingeix una associació d’una empresa privada?",o:["L’associació és una agrupació voluntària amb finalitat comuna, habitualment sense ànim de lucre","L’associació té sempre titularitat privada i una activitat econòmica pròpia","L’associació és la que té un patrimoni destinat de manera estable a finalitats generals","L’associació és la que té propietat i govern compartits entre les persones sòcies"],k:0,e:"L’empresa privada es defineix per la titularitat privada i l’activitat econòmica; l’associació, per l’agrupació voluntària al voltant d’una finalitat."},
{id:"s2h01",c:"drets-culturals",niv:1,q:"Quin és un dels eixos dels drets culturals?",o:["L’accés universal","El benefici empresarial","La rendibilitat de la taquilla","La mida de l’equip tècnic"],k:0,e:"Els drets culturals situen l’accés universal, la diversitat, la participació creativa i la cultura i l’educació al centre."},
{id:"s2n01",c:"bloc1",niv:1,q:"Què fa el Bloc 1 del curs?",o:["Fonamenta el sentit del projecte i en construeix els arguments", "Defineix els destinataris, els objectius i els continguts", "Planifica la producció, el calendari i el pressupost", "Avalua els resultats obtinguts un cop acabat el projecte"],k:0,e:"El Bloc 1 argumenta; encara no dissenya el projecte."},
{id:"s2n02",c:"hipotesi",niv:1,q:"Què és una hipòtesi de sentit?",o:["Una formulació inicial del sentit del projecte, pendent de contrastar", "Una justificació ja sostinguda per evidències recollides del context", "Un objectiu mesurable que es vol assolir en un període determinat", "Una activitat concreta que el projecte durà a terme cada edició"],k:0,e:"Es contrasta amb el context a la sessió 3."},
{id:"s2n03",c:"adm-publica",niv:1,q:"Què caracteritza una administració pública com a organització promotora?",o:["Actua en nom de l’interès col·lectiu i rendeix comptes a la ciutadania", "Actua amb lògica de mercat i s’orienta sobretot a la rendibilitat", "És propietat compartida dels socis que hi treballen cada dia", "Neix d’un patrimoni destinat de manera estable a una finalitat"],k:0,e:"Es finança amb pressupost públic."},
{id:"s2n04",c:"empresa-privada",niv:1,q:"Amb quina lògica actua una empresa privada?",o:["Amb una lògica de mercat, orientada a la rendibilitat", "Amb una lògica d’interès col·lectiu i pressupost públic", "Amb un govern democràtic compartit entre els socis", "Sense desenvolupar cap activitat econòmica"],k:0,e:"És una organització de titularitat privada que pot tenir ànim de lucre."},
{id:"s2n05",c:"visio",niv:1,q:"Què expressa la visió d’una organització?",o:["On vol arribar: l’horitzó de futur que vol assolir", "Què fa avui i per què existeix", "Els principis que orienten les seves decisions", "Els resultats mesurables d’un projecte concret"],k:0,e:"La missió descriu la funció present; la visió, l’horitzó de futur."},
{id:"s2n06",c:"valors",niv:1,q:"Què són els valors d’una organització?",o:["Principis que orienten com pren decisions i actua", "Els resultats que vol assolir en un període determinat", "Les activitats que organitza cada any", "La forma jurídica que ha adoptat"],k:0,e:"Impliquen renúncies i serveixen per triar entre opcions."},
{id:"s2n07",c:"mediacio-educativa",niv:1,q:"Què és la mediació educativa?",o:["Formar, mediar i acostar un projecte a nous públics", "Difondre el projecte entre els mitjans de comunicació", "Negociar el finançament amb les administracions", "Mesurar la satisfacció del públic assistent"],k:0,e:"S’adreça especialment als públics escolars."},
{id:"s2n08",c:"politica-cultural",niv:1,q:"Què és una política cultural?",o:["Les orientacions, prioritats i recursos per intervenir en la vida cultural", "Un projecte cultural concret, amb les seves activitats i el seu calendari", "El pressupost anual que té assignat un equipament cultural públic", "La normativa que regula les formes jurídiques de les organitzacions"],k:0,e:"Es concreta en projectes."},
{id:"s2n09",c:"tres-e",niv:1,q:"Quines són les tres E d’Animac?",o:["Exhibició, educació i emprenedoria i indústria", "Exhibició, economia i entreteniment cultural", "Educació, equitat i eficiència en la gestió", "Exhibició, edició i expansió internacional"],k:0,e:"Són àmbits estratègics amb finalitats pròpies."}
]};
SS[2]=S;
})(window.SESS);
