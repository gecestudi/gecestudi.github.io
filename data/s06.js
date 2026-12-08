(function(SS){
var S={n:6,bloc:"Bloc 2",title:"Continguts i línies estratègiques",
lead:"Què oferim, com ho oferim i com ordenem el projecte?",
cats:{con:"Contingut i format",lin:"Línies estratègiques",coh:"Coherència"},

taules:[
{id:"t-quatre",h:"Les quatre preguntes de la sessió",cols:["Peça","Pregunta"],rows:[
["Contingut","Què oferim?"],
["Format","Com ho oferim?"],
["Línies estratègiques","Com ordenem el projecte?"],
["Coherència","Per què ho fem així?"]]},
{id:"t-que-com",h:"No confondre el què amb el com",cols:["","Contingut (el què)","Format (el com)"],rows:[
["Què és","La matèria substantiva de la proposta.","La forma concreta que adopta el contingut."],
["Què respon","Què volem posar en circulació o què produïm.","Com ho convertim en una proposta accessible i experimentable."],
["Pregunta de control","Què rep, descobreix, aprèn, veu, escolta o experimenta el destinatari?","Quina forma adopta això perquè el destinatari ho pugui experimentar?"]]},
{id:"t-formats",h:"Formes que poden adoptar els continguts",cols:["Format possible"],rows:[
["Producte"],["Servei"],["Peça audiovisual"],["Activitat"],["Experiència"],["Plataforma"]]},
{id:"t-linies",h:"Contingut, format i línia estratègica",cols:["Concepte","Funció","Nivell"],rows:[
["Contingut","Defineix el que s’ofereix.","Allò que el projecte selecciona, produeix, articula o posa en circulació."],
["Format","Defineix la forma de l’oferta.","La manera concreta en què el destinatari accedeix al contingut."],
["Línia estratègica","Ordena el projecte.","Un gran eix d’actuació que agrupa continguts i accions coherents orientats cap als objectius."]]},
{id:"t-coher",h:"Amb què han d’encaixar continguts, formats i línies",cols:["Peça","Ha de respondre a"],rows:[
["Continguts","Objectius, destinataris i diagnosi."],
["Formats","Objectius, destinataris i diagnosi."],
["Línies estratègiques","Objectius, destinataris i diagnosi."]]},
{id:"t-casos",h:"Exemples de festivals i de la seva oferta",cols:["Festival","Què mostra","Peça de la sessió"],rows:[
["Kaboom Animation Festival","Cinema, experimentació, nous formats i públics diversos.","Contingut"],
["DocsBarcelona (2025)","Un festival documental pot oferir molt més que projeccions.","Contingut"],
["Llum BCN","La llum, l’espai urbà, l’arquitectura i l’audiovisual es converteixen en experiència pública.","Format"],
["Cannes Immersive Competition (2025)","Realitat virtual, videojoc, instal·lació d’IA, vídeo instal·lació i experiències multisensorials.","Format"],
["DocsBarcelona Pro","Pitch, desenvolupament, mercat, reunions professionals, formació i connexió amb la indústria.","Línia estratègica"]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Contingut","Què oferim?"],
["Format","Com ho oferim?"],
["Línia estratègica","Com ordenem el projecte?"],
["Coherència","Per què aquestes decisions són coherents amb objectius i destinataris?"]]}
],

objectius:[
"Definir el contingut del projecte: allò que es selecciona, es produeix, s’articula o es posa en circulació.",
"Distingir contingut (el què) i format (el com).",
"Organitzar la proposta en 2 a 4 línies estratègiques.",
"Justificar que continguts, formats i línies responen als objectius, als destinataris i a la diagnosi."],

estudia:[
{id:"lloc",h:"Dels objectius als continguts",b:[
{p:"Amb els objectius s’ha definit què es vol aconseguir amb els destinataris. La sessió 6 passa a definir què s’ofereix per aconseguir-ho. Els continguts, els formats i les línies estratègiques són la resposta concreta del projecte als objectius, als destinataris i a la diagnosi."},
{t:"t-quatre"},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"contingut",h:"Què oferim? El contingut",b:[
{p:"El [[contingut]] és la matèria substantiva de la proposta: allò que el projecte selecciona, produeix, articula o posa en circulació. Per identificar-lo, es pot fer la pregunta des del destinatari: què rep, descobreix, aprèn, veu, escolta o experimenta?"},
{p:"Dos festivals mostren com d’ampli pot ser el contingut. El Kaboom Animation Festival combina cinema, experimentació, nous formats i públics diversos. DocsBarcelona (2025) mostra que un festival documental pot oferir molt més que projeccions."},
{impl:"La definició de contingut és àmplia: inclou tot allò que el projecte posa a disposició dels destinataris."}]},

{id:"format",h:"Com ho oferim? El format",b:[
{p:"El [[format]] és la forma concreta que adopta el contingut. Els continguts poden prendre formes diverses: producte, servei, peça audiovisual, activitat, experiència o plataforma. Aquestes són les formes que cita la guia del treball."},
{t:"t-formats"},
{p:"Dos casos il·lustren com el mateix tipus de contingut es pot convertir en formes molt diferents. A Llum BCN, la llum, l’espai urbà, l’arquitectura i l’audiovisual es converteixen en experiència pública. La competició Cannes Immersive (2025) reuneix realitat virtual, videojoc, instal·lació d’IA, vídeo instal·lació i experiències multisensorials."},
{p:"Escollir un format és decidir com es converteix el contingut en una proposta accessible i experimentable per al destinatari."}]},

{id:"que-com",h:"No confondre el què amb el com",b:[
{p:"Una errada habitual és barrejar el [[que-com|contingut i el format]]. El contingut és el què: allò que es vol posar en circulació o produir. El format és el com: la manera de convertir-ho en una proposta accessible i experimentable."},
{t:"t-que-com"},
{impl:"Definir el contingut abans de fer la llista de formats evita confondre el què amb el com."}]},

{id:"linies",h:"Com ordenem el projecte? Les línies estratègiques",b:[
{p:"Una [[linia-estrategica|línia estratègica]] és un gran eix d’actuació que agrupa continguts i accions coherents orientats cap als objectius. Serveix per ordenar el projecte: en lloc de presentar una llista llarga d’actuacions soltes, s’agrupen en grans eixos."},
{p:"La guia del treball demana organitzar la proposta en [[nombre-linies|2 a 4 grans eixos]] coherents."},
{t:"t-linies"},
{ex:{h:"DocsBarcelona Pro: una línia que reuneix diversos elements",p:"DocsBarcelona Pro agrupa pitch, desenvolupament, mercat, reunions professionals, formació i connexió amb la indústria. Tots aquests elements formen un únic eix d’actuació perquè orienten el projecte cap al mateix tipus d’objectiu."}},
{t:"t-casos"}]},

{id:"coherencia",h:"Per què ho fem així? La coherència",b:[
{p:"La [[coherencia]] és la justificació de les decisions. No n’hi ha prou amb dir què s’ofereix, en quin format i amb quines línies: cal justificar per què aquestes decisions responen als objectius, als destinataris i a la diagnosi."},
{t:"t-coher"},
{impl:"Quatre preguntes resumeixen la sessió: què s’ofereix, en quin o quins formats, quines 2 a 4 línies estructuren el projecte i per què aquestes decisions són coherents amb els objectius i els destinataris."}]},

{id:"sintesi",h:"Síntesi i connexions amb altres sessions",b:[
{p:"Continguts, formats i línies estratègiques concreten el projecte. La diagnosi (sessió 3), els destinataris (sessió 4) i els objectius (sessió 5) donen el criteri per decidir què s’ofereix i com. A la sessió 7 s’afegeix el marc de gestió i el model de negoci que sostenen aquesta oferta."},
{t:"t-resum"}]}
],

concepts:[
{id:"contingut",t:"Contingut",cat:"con",sec:"contingut",d:"La matèria substantiva de la proposta: allò que el projecte selecciona, produeix, articula o posa en circulació.",ex:"Cinema, experimentació, nous formats i públics diversos al Kaboom Animation Festival.",no:"El format, que és la forma que adopta.",r:["format","que-com"]},
{id:"format",t:"Format",cat:"con",sec:"format",d:"La forma concreta que adopta el contingut. Converteix el contingut en una proposta accessible i experimentable.",ex:"Producte, servei, peça audiovisual, activitat, experiència o plataforma; per exemple, les experiències multisensorials de Cannes Immersive.",no:"El contingut, que és el què.",r:["contingut","que-com"]},
{id:"que-com",t:"Contingut i format: el què i el com",cat:"con",sec:"que-com",d:"El contingut és el què (allò que es posa en circulació); el format és el com (la manera de fer-ho accessible i experimentable). No s’han de confondre.",ex:"Què s’ofereix i com s’ofereix són dues decisions diferents.",no:"Dos termes intercanviables.",r:["contingut","format"]},
{id:"linia-estrategica",t:"Línia estratègica",cat:"lin",sec:"linies",d:"Un gran eix d’actuació que agrupa continguts i accions coherents orientats cap als objectius.",ex:"DocsBarcelona Pro agrupa pitch, mercat, formació i connexió amb la indústria.",no:"Una activitat o una llista d’actuacions soltes.",r:["nombre-linies","coherencia"]},
{id:"nombre-linies",t:"Nombre de línies",cat:"lin",sec:"linies",d:"La guia del treball demana organitzar la proposta en 2 a 4 grans eixos coherents.",ex:"Tres línies que agrupen tot l’abast del projecte.",no:"Una línia per cada acció.",r:["linia-estrategica"]},
{id:"coherencia",t:"Coherència",cat:"coh",sec:"coherencia",d:"Justificació que els continguts, els formats i les línies escollits responen als objectius, als destinataris i a la diagnosi.",ex:"Explicar per què un contingut i un format encaixen amb un destinatari i un objectiu.",no:"Una llista de decisions sense justificació.",r:["contingut","linia-estrategica"]}
],

act:[
{id:"a1",k:"class",h:"Contingut o format?",t:"Classifica cada element com a contingut (el què) o format (el com).",o:["Contingut","Format"],r:[
["Allò que el destinatari rep, descobreix, aprèn o experimenta.",0,"El contingut és la matèria substantiva de la proposta.","contingut"],
["La forma concreta que adopta la proposta perquè el destinatari la pugui experimentar.",1,"Descriu el com.","format"],
["Allò que el projecte selecciona, produeix o posa en circulació.",0,"És la definició de contingut.","contingut"],
["Una activitat, un servei o una plataforma.",1,"Són formes possibles que adopta el contingut.","format"],
["Una peça audiovisual o una experiència.",1,"Són formes possibles que adopta el contingut.","format"]]},
{id:"a2",k:"class",h:"Quina pregunta respon cada peça?",t:"Relaciona cada peça amb la pregunta que respon.",o:["Contingut","Format","Línia estratègica","Coherència"],r:[
["Què oferim?",0,"Pregunta pel que s’ofereix.","contingut"],
["Com ho oferim?",1,"Pregunta per la forma.","format"],
["Com ordenem el projecte?",2,"Pregunta per l’organització en grans eixos.","linia-estrategica"],
["Per què ho fem així?",3,"Pregunta per la justificació de les decisions.","coherencia"]]},
{id:"a3",k:"class",h:"Detecta l’error conceptual",t:"Indica si cada afirmació és correcta o conté un error.",o:["Correcta","Conté un error"],r:[
["El contingut i el format són el mateix.",1,"El contingut és el què; el format, el com.","que-com"],
["Una línia estratègica és un gran eix d’actuació que agrupa continguts i accions.",0,"Aquesta és la definició.","linia-estrategica"],
["Una línia estratègica és una activitat aïllada.",1,"Agrupa continguts i accions coherents orientats cap als objectius.","linia-estrategica"],
["La guia del treball demana organitzar la proposta en 2 a 4 línies.",0,"Són 2 a 4 grans eixos coherents.","nombre-linies"],
["La coherència consisteix només a descriure què s’ofereix.",1,"Cal justificar per què respon als objectius, destinataris i diagnosi.","coherencia"],
["El format és la forma concreta que adopta el contingut.",0,"Aquesta és la definició.","format"]]},
{id:"a3b",k:"class",h:"Quina peça il·lustra cada festival?",t:"Classifica cada descripció com a contingut, format o línia estratègica.",o:["Contingut","Format","Línia estratègica"],r:[
["Kaboom Animation Festival: cinema, experimentació, nous formats i públics diversos.",0,"Descriu allò que s’ofereix.","contingut"],
["Llum BCN: la llum, l’espai urbà, l’arquitectura i l’audiovisual es converteixen en experiència pública.",1,"Descriu la forma d’experiència que adopta l’oferta.","format"],
["Cannes Immersive Competition: realitat virtual, videojoc, instal·lació d’IA i experiències multisensorials.",1,"Són formes que adopta el contingut.","format"],
["DocsBarcelona Pro: pitch, desenvolupament, mercat, reunions professionals, formació i connexió amb la indústria.",2,"Agrupa actuacions en un eix orientat a la indústria.","linia-estrategica"],
["DocsBarcelona: un festival documental que ofereix molt més que projeccions.",0,"Mostra l’amplitud del contingut.","contingut"]]},
{id:"a4",k:"cas",h:"Cas: contingut o format?",t:"Un equip escriu: «El nostre contingut és una plataforma digital». Quina valoració és correcta?",c:"que-com",o:[
["Confon el contingut amb el format: una plataforma és una forma; cal definir quin contingut s’hi ofereix.","Distingeix el què del com."],
["És correcte: una plataforma és el contingut del projecte.","Una plataforma és una forma que adopta el contingut."],
["Només cal escollir una plataforma i el contingut ja queda definit.","El contingut és una decisió diferent del format."]],k0:0},
{id:"a5",k:"cas",h:"Cas: quantes línies?",t:"Un equip presenta set actuacions soltes, sense ordenar. Quina és la resposta més coherent amb la sessió?",c:"linia-estrategica",o:[
["Agrupar-les en 2 a 4 grans eixos que orientin cap als objectius.","Una línia estratègica agrupa continguts i accions coherents."],
["Mantenir les set actuacions com a set línies independents.","Una línia no és una actuació aïllada."],
["Eliminar totes les actuacions fins que quedi una de sola.","No es demana reduir a una sola actuació, sinó ordenar en eixos."]],k0:0},
{id:"a6",k:"obert",h:"Què hi ha darrere de «fer un festival»?",ctx:"Un equip diu que el seu contingut és «un festival».",pre:["Aquesta resposta defineix el contingut o el format?","Què podria oferir el projecte dins del festival?","Quines formes podrien adoptar aquests continguts?"],mod:"Orientació: «festival» descriu sobretot una forma. El contingut és allò que es posa en circulació: què rep, veu, aprèn o experimenta el destinatari. Una resposta ben argumentada separa el què del com i recorda que un projecte pot oferir molt més que projeccions.",cri:["Distingeix contingut i format.","Defineix què s’ofereix.","Proposa almenys dues formes possibles."],c:"que-com"},
{id:"a7",k:"obert",h:"Agrupar en línies estratègiques",ctx:"Un projecte té aquestes actuacions: formació, mercat, pitch, projeccions, col·loquis i un servei d’informació.",pre:["Com les agruparies en 2 a 4 línies?","Quin nom donaries a cada eix?","Cada línia, a quin objectiu respon?"],mod:"Orientació: una línia estratègica agrupa actuacions coherents cap als objectius. Per exemple, es pot reunir formació, mercat i pitch en un eix professional, i projeccions i col·loquis en un altre eix. La resposta ha de lligar cada línia amb un objectiu.",cri:["Agrupa en 2 a 4 eixos.","Posa nom o criteri a cada eix.","Relaciona cada línia amb un objectiu."],c:"linia-estrategica"},
{id:"a8",k:"obert",h:"Justificar la coherència",ctx:"Un equip ha definit continguts, formats i tres línies per a un destinatari principal concret.",pre:["Amb què ha de ser coherent cada decisió?","Quina pregunta faries per comprovar-ho?","Quin dels tres elements justificaries primer i per què?"],mod:"Orientació: continguts, formats i línies han de respondre als objectius, als destinataris i a la diagnosi. Una resposta ben argumentada explica per a cada decisió quin objectiu i quin destinatari la justifiquen.",cri:["Esmenta objectius, destinataris i diagnosi.","Justifica almenys una decisió concreta.","No es limita a descriure."],c:"coherencia"}
],

test:[
{id:"s6q01",c:"contingut",niv:1,q:"Què és el contingut d’un projecte?",o:["La matèria substantiva de la proposta: allò que es posa en circulació","La forma concreta que adopta la proposta per arribar al destinatari","Un gran eix d’actuació que agrupa accions coherents amb els objectius","La justificació que les decisions responen als objectius i destinataris"],k:0,e:"El contingut respon a la pregunta què oferim?"},
{id:"s6q02",c:"format",niv:1,q:"Què és el format d’un projecte?",o:["La forma concreta que adopta el contingut","La matèria substantiva que es posa en circulació","Un gran eix que agrupa continguts i actuacions","El conjunt de recursos necessaris per executar l’oferta"],k:0,e:"El format respon a la pregunta com ho oferim?"},
{id:"s6q03",c:"linia-estrategica",niv:1,q:"Què és una línia estratègica?",o:["Un gran eix d’actuació que agrupa continguts i accions coherents","Una activitat concreta que s’executa en una edició determinada del projecte","La forma que adopta el contingut perquè sigui experimentable","La justificació de les decisions davant de la diagnosi del projecte"],k:0,e:"Serveix per ordenar el projecte."},
{id:"s6q04",c:"coherencia",niv:1,q:"Què cal justificar en l’apartat de coherència?",o:["Que continguts, formats i línies responen a objectius, destinataris i diagnosi","Que les activitats es poden executar amb el pressupost del projecte","Que el nombre de línies és superior al d’objectius","Que els formats escollits són els més habituals del sector"],k:0,e:"La coherència explica per què es fa així."},
{id:"s6q05",c:"nombre-linies",niv:1,q:"Quantes línies estratègiques demana la guia del treball?",o:["Entre 2 i 4 grans eixos coherents","Una única línia que englobi tot el projecte","Una línia per cada activitat prevista al projecte","Entre 5 i 8 línies amb activitats associades"],k:0,e:"Es demana 2 a 4 grans eixos."},
{id:"s6q06",c:"que-com",niv:2,q:"Quina parella és correcta?",o:["Contingut: què oferim; format: com ho oferim","Contingut: com ho oferim; format: què oferim","Contingut: per què ho fem; format: com ho ordenem","Contingut: com ho ordenem; format: per què ho fem"],k:0,e:"No s’ha de confondre el què amb el com."},
{id:"s6q07",c:"format",niv:2,q:"Quin dels següents és un format segons la guia del treball?",o:["Una plataforma","Una diagnosi","Un objectiu general","Una línia de finançament"],k:0,e:"La guia cita producte, servei, peça audiovisual, activitat, experiència i plataforma."},
{id:"s6q08",c:"format",niv:2,q:"Quin dels següents NO és un format citat a la guia?",o:["Una finalitat","Una experiència","Un servei","Una activitat"],k:0,e:"La finalitat és una peça de la formulació, no un format."},
{id:"s6q09",c:"contingut",niv:2,q:"Quina pregunta ajuda a identificar el contingut des del destinatari?",o:["Què rep, descobreix, aprèn, veu, escolta o experimenta?","Quant paga i en quin moment de l’any ho fa?","Quin és el termini d’execució de cada actuació?","Quin equip s’encarrega de cada fase del projecte?"],k:0,e:"El contingut és el que el destinatari rep o experimenta."},
{id:"s6q10",c:"linia-estrategica",niv:2,q:"Per a què serveixen les línies estratègiques?",o:["Per ordenar el projecte en grans eixos orientats cap als objectius","Per descriure la forma de cada peça audiovisual del projecte","Per fixar el valor esperat dels indicadors de cada objectiu","Per justificar la diagnosi davant dels agents implicats"],k:0,e:"Responen a com ordenem el projecte."},
{id:"s6q11",c:"coherencia",niv:2,q:"Quina pregunta resumeix l’apartat de coherència?",o:["Per què ho fem així?","Què oferim?","Com ho oferim?","Quants recursos necessitem?"],k:0,e:"La coherència justifica les decisions."},
{id:"s6q12",c:"que-com",niv:3,q:"Un equip diu «el nostre contingut és una activitat presencial». Quin és el problema?",o:["Confon contingut i format: una activitat és una forma","No indica el nombre de persones que participaran a l’activitat","No explicita quin és el pressupost de l’activitat presencial","Utilitza un format massa habitual en els projectes culturals"],k:0,e:"El contingut és el què; l’activitat és el com."},
{id:"s6q13",c:"linia-estrategica",niv:3,q:"Un equip té vuit actuacions soltes. Què caldria fer segons la sessió?",o:["Agrupar-les en 2 a 4 grans eixos coherents amb els objectius","Mantenir-les com a vuit línies independents i prioritzar-ne dues","Eliminar les que no encaixin amb el format principal","Convertir cada actuació en un objectiu específic nou"],k:0,e:"Una línia agrupa continguts i accions coherents."},
{id:"s6q14",c:"coherencia",niv:3,q:"Quin és el requisit de la coherència en continguts i formats?",o:["Respondre als objectius, als destinataris i a la diagnosi","Respondre només a la disponibilitat de recursos tècnics","Adaptar-se a allò que ja ofereixen altres projectes similars","Incloure el màxim nombre de formats possibles per diversificar"],k:0,e:"La guia ho demana explícitament."},
{id:"s6q15",c:"contingut",niv:3,q:"Quina afirmació sobre el contingut és correcta?",o:["Inclou allò que el projecte selecciona, produeix, articula o posa en circulació","Se circumscriu a les peces audiovisuals que el projecte exhibeix","Coincideix amb la plataforma que escull el projecte per difondre","És l’eix que agrupa les actuacions més rellevants del projecte"],k:0,e:"La definició és àmplia."},
{id:"s6q16",c:"format",niv:3,q:"Per què el format ha de ser «experimentable» per al destinatari?",o:["Perquè converteix el contingut en una proposta accessible i experimentable","Perquè el format determina la finalitat del projecte en cada edició","Perquè el format fixa el nombre de línies estratègiques del projecte","Perquè el format substitueix el contingut quan és poc atractiu"],k:0,e:"El format fa accessible el contingut."},
{id:"s6q17",c:"linia-estrategica",niv:3,q:"Quina afirmació sobre les línies és correcta?",o:["Agrupen continguts i accions coherents orientats cap als objectius","Són activitats que es repeteixen cada edició del projecte","Defineixen la forma concreta que adopta cada contingut","Substitueixen els objectius específics quan són massa nombrosos"],k:0,e:"Una línia no és una actuació aïllada."},
{id:"s6q18",c:"nombre-linies",niv:3,q:"Un equip proposa una sola línia que ho englobi tot. Quina és la valoració?",o:["No segueix la guia: s’han d’organitzar 2 a 4 grans eixos","Segueix la guia: una línia és suficient per al projecte","Segueix la guia si l’objectiu general és únic","No segueix la guia perquè falten almenys deu línies"],k:0,e:"La guia demana 2 a 4 grans eixos."},
{id:"s6q19",c:"coherencia",niv:4,q:"Un projecte defineix continguts atractius, però no explica per què responen als destinataris. Què falta?",o:["La justificació de coherència amb els destinataris i els objectius","El detall del pressupost de cada contingut","Una línia estratègica addicional per cada contingut","Una activitat nova que complementi els continguts"],k:0,e:"La coherència és justificar."},
{id:"s6q20",c:"que-com",niv:4,q:"Quin exemple separa correctament contingut i format?",o:["Contingut: uns temes que interessen al destinatari; format: una activitat participativa","Contingut: un servei presencial; format: una plataforma digital","Contingut: una experiència; format: una peça audiovisual","Contingut: una activitat; format: un producte editorial"],k:0,e:"Només la primera parella distingeix el què del com."},
{id:"s6q21",c:"contingut",niv:4,q:"Per què un projecte pot oferir «molt més que una sola cosa»?",o:["Perquè el contingut inclou tot allò que es posa a disposició dels destinataris","Perquè el format admet un contingut sense justificació posterior","Perquè el nombre de línies depèn de cada projecte","Perquè la coherència permet evitar la selecció de continguts"],k:0,e:"La definició de contingut és àmplia."},
{id:"s6q22",c:"linia-estrategica",niv:4,q:"Quin conjunt podria constituir una línia estratègica professional?",o:["Formació, mercat i pitch orientats a un mateix objectiu","Una projecció, un col·loqui i un servei d’informació sense relació","Una plataforma, un producte i un pressupost previst","Un objectiu general, tres específics i una finalitat"],k:0,e:"Una línia agrupa elements coherents cap als objectius."},
{id:"s6q23",c:"coherencia",niv:4,q:"Amb quines tres peces han de ser coherents continguts, formats i línies?",o:["Objectius, destinataris i diagnosi","Pressupost, calendari i recursos humans","Competència, entorn i oportunitats","Missió, visió i valors del projecte"],k:0,e:"Així ho indica la guia del treball."},
{id:"s6q25",c:"linia-estrategica",niv:3,q:"Quina peça il·lustra DocsBarcelona Pro, amb pitch, mercat, formació i connexió amb la indústria?",o:["Una línia estratègica professional","Un format immersiu","Una finalitat del projecte","Un indicador de resultat"],k:0,e:"Agrupa actuacions coherents en un únic eix."},
{id:"s6q26",c:"format",niv:3,q:"Cannes Immersive reuneix realitat virtual, videojoc i instal·lacions. Què il·lustra?",o:["Formes diverses que pot adoptar el contingut","Un eix d’actuació de caràcter professional","La justificació de coherència de la diagnosi","El nombre de línies que demana la guia"],k:0,e:"Són formats, és a dir, el com."},
{id:"s6q27",c:"contingut",niv:2,q:"Què mostra l’exemple de DocsBarcelona sobre el contingut d’un festival documental?",o:["Que pot oferir molt més que projeccions","Que s’ha de limitar a les projeccions","Que és sinònim de plataforma digital","Que depèn només del pressupost disponible"],k:0,e:"El contingut inclou tot allò que es posa a disposició dels destinataris."},
{id:"s6q24",c:"nombre-linies",niv:5,q:"Un equip té quatre objectius específics i vol una línia per a cadascun. Quina condició ha de comprovar?",o:["Que quedin 2 a 4 grans eixos coherents amb els objectius","Que cada línia tingui exactament una activitat associada","Que cada línia tingui el mateix format que les altres","Que el nombre de línies superi el d’objectius"],k:0,e:"El criteri és organitzar en 2 a 4 grans eixos coherents."}
]};
SS[6]=S;
})(window.SESS);
