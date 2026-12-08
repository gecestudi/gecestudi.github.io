(function(SS){
var S={n:8,bloc:"Bloc 3",title:"Estructura organitzativa i recursos",
lead:"Amb qui i amb què es farà el projecte?",
cats:{est:"Estructura organitzativa",eq:"Equip i recursos humans",rec:"Recursos"},

taules:[
{id:"t-bloc3",h:"El Bloc 3: de la idea a la viabilitat",cols:["Sessió","Tema","Pregunta que respon"],rows:[
["S8","Estructura organitzativa i recursos","Amb qui i amb què?"],
["S9","Planificació i cronograma","Quan i en quin ordre?"],
["S10","Comunicació","Com construïm percepció, relació i visibilitat?"],
["S11","Pressupost i finançament","Quant costa i com es finança?"],
["S12","Avaluació","Com ho valorem? És viable?"]]},
{id:"t-tres",h:"Els tres conceptes de la sessió",cols:["Concepte","Pregunta","Què inclou"],rows:[
["Estructura organitzativa","Com organitzem el projecte?","Àrees, funcions, responsabilitats i organigrama."],
["Equip i recursos humans","Qui necessitem?","Equip propi, professionals per projecte, freelances i serveis externs."],
["Recursos","Amb què ho fem?","Tècnics, materials, tecnològics, infraestructures i serveis externs."]]},
{id:"t-pfrt",h:"Persona, rol, funció i tasca",cols:["Concepte","Què és","Exemple"],rows:[
["Persona","Qui és.","Una persona concreta de l’equip."],
["Rol","El paper que assumeix al projecte.","Coordinació general."],
["Funció","Una responsabilitat que cal cobrir.","Garantir l’execució operativa del projecte, coordinar els recursos necessaris, assegurar el compliment de la planificació."],
["Tasca","L’acció concreta que es fa.","Contractar i coordinar proveïdors, preparar documents de producció, resoldre incidències, gestió pressupostària."]]},
{id:"t-org-gen",h:"Un organigrama general",cols:["Àrea","Funcions o serveis"],rows:[
["Direcció o gerència","Dirigeix i coordina les àrees."],
["Producció","Logística i tècnica."],
["Continguts","Programació i activitats."],
["Comunicació","Premsa i xarxes."],
["Administració","Contractació i gestió."]]},
{id:"t-org-festival",h:"L’organigrama d’un festival audiovisual",cols:["Àrea","Funcions o serveis"],rows:[
["Coordinació de producció","Coordina el conjunt de l’equip."],
["Direcció artística","Catàleg i programa de mà, subtítols i traduccions, interpretació."],
["Direcció tècnica","Cap tècnic de sala, equips i projeccions, regidors d’espais, projeccionistes."],
["Producció i direcció","Coordinació d’espais, coordinació de convidats, fotografia i vídeo."],
["Adjunció de producció","Coordinació jurídica, gestió comercial, taquilla, auxiliars de sala."],
["Imatge i direcció d’art","Capçalera, premsa, comunicació digital, maquetació d’elements gràfics, impressió."]]},
{id:"t-productora",h:"Àrees possibles d’una productora audiovisual",cols:["Àrea","Què hi trobem"],rows:[
["Direcció o gerència","Direcció de l’empresa."],
["Desenvolupament de projectes","Idees i guions, drets, projectes, finançament inicial."],
["Producció","Planificació, recursos, execució."],
["Administració i finances","Gestió, comptabilitat, contractació."],
["Comercial i clients","Captació, clients, negoci."],
["Distribució i comunicació","Vendes, festivals, màrqueting, comunicació."]]},
{id:"t-rols-area",h:"De les àrees als rols professionals",cols:["Àrea","Rols"],rows:[
["Direcció o gerència","Gerent, director/a general, productor/a executiu/va."],
["Desenvolupament","Productor/a de desenvolupament, responsable de desenvolupament, analista de guió."],
["Producció","Director/a de producció (viabilitat), cap de producció (operativa), coordinador/a de producció, ajudant o auxiliar de producció."],
["Administració i finances","Responsable d’administració, comptabilitat, gestió laboral."],
["Comercial i clients","Responsable comercial, desenvolupament de negoci, relació amb clients."],
["Distribució i comunicació","Distribució, vendes, festivals, comunicació, màrqueting."]]},
{id:"t-modalitats",h:"Quatre maneres de construir l’equip",cols:["Modalitat","Què és","Exemples"],rows:[
["Equip propi o estable","Persones que formen part de l’estructura habitual de l’organització.","Gerència, administració, coordinació."],
["Professionals per projecte","Persones que s’incorporen durant una producció concreta i específica. Cal indicar la durada de la vinculació.","Equip de rodatge."],
["Freelance","Professional independent especialitzat, contractat puntualment.","Dissenyador, fotògraf, videògraf."],
["Serveis i empreses externes","Col·laboracions específiques quan correspongui.","Postproducció, so, seguretat, càtering."]]},
{id:"t-estable-equip",h:"Estructura estable i equip del projecte",cols:["Organització","Nucli estable","Equip del projecte"],rows:[
["Productora","5 persones fixes.","Mobilitza 40 professionals per a una producció."],
["Agència","Nucli estable.","Contracta especialistes quan el projecte ho requereix."],
["Festival","Coordinació estable.","Multiplica l’equip durant la preparació i la celebració."]]},
{id:"t-intern-extern",h:"Què fem internament i què externalitzem",cols:["Gestió interna","Externalització"],rows:[
["Funcions recurrents.","Necessitats puntuals."],
["Activitats estratègiques.","Serveis especialitzats."],
["Coneixement propi.","Volum de feina variable."],
["Necessitat de continuïtat i control.","Funcions que no convé mantenir permanentment."]]},
{id:"t-contextos",h:"La mateixa decisió en tres contextos",cols:["Context","Intern","Extern"],rows:[
["Productora audiovisual","Producció executiva estable.","Equips de rodatge per projecte."],
["Empresa de comunicació","Comptes i creativitat estables.","Especialistes puntuals."],
["Festival","Coordinació estable.","Producció tècnica, premsa, convidats."]]},
{id:"t-pellicula",h:"L’equip d’una pel·lícula",cols:["Departament","Rols"],rows:[
["Producció","Productor/a executiu/va, productor/a, director/a de producció, cap de producció, ajudants o auxiliars."],
["Direcció","Director/a, 1r ajudant de direcció, 2n ajudant, script, càsting."],
["Fotografia i il·luminació","Director/a de fotografia, operador/a de càmera, foquista, auxiliar de càmera, grip o maquinista."],
["Art i interpretació","Director/a d’art, escenografia, attrezzo, vestuari, maquillatge i perruqueria, actors i actrius, coaches o especialistes."]]},
{id:"t-produccio-rols",h:"Producció: rols que sovint es confonen",cols:["Rol","Què fa"],rows:[
["Productor/a","Impulsa el projecte i n’assumeix la responsabilitat empresarial i global. Decideix produir la pel·lícula, n’adquireix els drets i assumeix el risc empresarial."],
["Productor/a executiu/va","Vetlla pel finançament, els acords, la viabilitat i les decisions executives. Negocia o introdueix estructures de finançament."],
["Director/a de producció","Tradueix el projecte creatiu en un pla de producció viable: recursos, calendari i costos. Distribueix el pressupost entre partides."],
["Cap de producció","Organitza l’operativa quotidiana i coordina les necessitats de rodatge: transport, allotjaments, permisos."],
["Ajudants o auxiliars","Suport a la logística, la documentació, els transports, els equips i les necessitats diàries."]]},
{id:"t-rodatge-post",h:"Rodatge i postproducció",cols:["Fase","Rols i funció"],rows:[
["Rodatge","Direcció de fotografia: defineix el tractament visual. Càmera i il·luminació: executen enquadraments, moviments i esquemes de llum. So directe: enregistra diàlegs i sons durant el rodatge. Direcció d’art: coordina l’ambientació i els elements visuals dels espais."],
["Postproducció","Muntador/a: selecciona i ordena els plans per construir la narració. Colorista: ajusta i unifica el color i l’aspecte visual. Dissenyador/a de so: construeix i treballa l’univers sonor. Especialista en VFX: crea o integra efectes visuals digitals."]]},
{id:"t-especifics",h:"Rols específics i noves necessitats de producció",cols:["Rol","Què fa"],rows:[
["Acting coach","Treballa la interpretació amb actors i actrius; especialment útil amb intèrprets naturals o no professionals o amb necessitats específiques."],
["Coordinador/a d’intimitat","Treballa protocols, consentiment, límits i coordinació d’escenes íntimes o de nuesa."],
["Green o sustainability manager","Planifica i supervisa mesures per reduir l’impacte ambiental de la producció."],
["Coordinació d’accessibilitat","Detecta necessitats d’accessibilitat de professionals, espais o continguts."],
["Cultural o specialist consultant","Assessora quan el relat requereix coneixement cultural, lingüístic, històric, mèdic o d’un àmbit específic."]]},
{id:"t-tipus-rec",h:"Tipus de recursos",cols:["Tipus","Què són","Exemples"],rows:[
["Humans","Equip, professionals i col·laboradors.","Equip estable, freelances."],
["Tècnics","Equipament especialitzat per a la producció.","Projectors, càmeres, equips de so, il·luminació."],
["Materials","Objectes físics necessaris per a l’activitat.","Taules, cadires, tanques, senyalització."],
["Tecnològics","Programari, plataformes i eines digitals.","Ordinadors, programari, plataformes digitals."],
["Infraestructures i espais","Llocs físics on es desenvolupa el projecte.","Sales, camerinos, lavabos, magatzems, espais exteriors."],
["Serveis externs","Empreses i proveïdors que assumeixen funcions.","Seguretat, neteja, càtering, transports."]]},
{id:"t-via",h:"Com accedim als recursos",cols:["Via","Què és"],rows:[
["Comprar","Adquisició permanent del recurs."],
["Llogar","Ús temporal sense propietat."],
["Contractar","Un servei extern cobreix la necessitat."],
["Compartir o cessió","Acords de col·laboració o cessió d’ús."],
["Utilitzar recursos propis","Aprofitar equipaments, materials o espais de què ja disposa l’organització."]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta","Què es defineix o decideix"],rows:[
["Estructura organitzativa","Com organitzem el projecte?","Àrees, funcions, responsabilitats; es representa en un organigrama."],
["Equip i recursos humans","Qui necessitem?","Perfils, rols i funcions; equip estable, per projecte, freelances o serveis externs."],
["Recursos","Amb què ho fem?","Tècnics, materials, tecnològics, infraestructures i serveis; com s’obtenen."]]}
],

objectius:[
"Distingir persona, rol, funció i tasca, i representar una estructura amb un organigrama.",
"Diferenciar l’estructura estable d’una organització de l’equip d’un projecte, i triar com construir l’equip.",
"Identificar els rols de producció que sovint es confonen i reconèixer els rols específics que apareixen per necessitats concretes.",
"Classificar els recursos d’un projecte i decidir com s’obtenen: recursos propis, compra, lloguer, cessió o contractació."],

estudia:[
{id:"lloc",h:"Inici del Bloc 3: demostrar que es pot fer",b:[
{p:"Fins ara, el projecte ha quedat definit: finalitats, context i diagnosi, destinataris, objectius, continguts i model de gestió. Ja se sap què és el projecte. El Bloc 3, de producció, implementació i viabilitat, demostra que es pot fer."},
{t:"t-bloc3"},
{p:"Aquesta sessió respon a la pregunta «amb qui i amb què?». Té tres conceptes."},
{t:"t-tres"},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"estructura",h:"L’estructura organitzativa",b:[
{p:"L’[[estructura-org|estructura organitzativa]] és la manera com es distribueixen les funcions, les responsabilitats, la presa de decisions i la coordinació dins d’un projecte o d’una organització. Respon a com s’organitza el projecte."},
{p:"Per entendre-la cal distingir quatre nivells que no s’han de confondre: la persona, el [[rol]], la [[funcio-org|funció]] i la [[tasca]]."},
{t:"t-pfrt"},
{impl:"Una mateixa persona pot assumir diversos rols. Cada rol comporta unes funcions i cada funció es concreta en múltiples tasques."},
{cad:{h:"Del rol a la tasca",passos:[["Persona","Qui és."],["Rol","El paper que assumeix al projecte."],["Funció","La responsabilitat que cal cobrir."],["Tasca","L’acció concreta que es fa."]]}}]},

{id:"organigrama",h:"L’organigrama",b:[
{p:"Un [[organigrama]] és la representació gràfica de l’estructura d’una organització o projecte. Mostra les àrees, els rols, les relacions de dependència i com es distribueixen les responsabilitats i la presa de decisions."},
{t:"t-org-gen"},
{impl:"Un organigrama no és una llista de persones: mostra com s’organitzen les funcions, les responsabilitats i les relacions de coordinació."}]},

{id:"festival",h:"Un organigrama real: un festival audiovisual",b:[
{p:"Un festival audiovisual pot tenir una coordinació de producció que coordina diverses direccions i àrees. Cada àrea agrupa funcions diferents."},
{t:"t-org-festival"},
{p:"Observa que moltes funcions d’aquest tipus d’organigrama (subtítols i traduccions, projecció, premsa, comunicació digital, maquetació, impressió) són serveis que presten empreses o professionals externs. L’organigrama d’un projecte mostra tant l’equip estable com els serveis externs que se’n responsabilitzen."}]},

{id:"productora",h:"Les àrees d’una productora audiovisual",b:[
{p:"Una productora audiovisual pot organitzar-se en sis àrees. Cada [[area|àrea]] agrupa funcions i serveix de base per definir els rols."},
{t:"t-productora"}]},

{id:"rols",h:"De les àrees als rols",b:[
{p:"Cada àrea pot contenir diversos rols professionals."},
{t:"t-rols-area"},
{impl:"Una àrea pot contenir diversos rols. En estructures petites, una mateixa persona pot assumir més d’un rol."}]},

{id:"estructura-equip",h:"L’estructura de l’empresa no és l’equip del projecte",b:[
{p:"L’[[estructura-equip|estructura estable d’una empresa i l’equip d’un projecte]] són dues coses diferents. Una productora té una estructura empresarial (gerència, desenvolupament, producció, administració, comercial). Quan activa un projecte, com una pel·lícula, una sèrie o un espot, es forma un equip específic de producció: direcció, fotografia, càmera, llum, so, art, vestuari, interpretació, muntatge."},
{cad:{h:"De l’empresa al projecte",passos:[["Productora","Estructura empresarial estable."],["Activa un projecte","Una pel·lícula, una sèrie o un espot."],["Equip del projecte","Equip específic de producció."]]}},
{p:"La fórmula és: estructura estable de l’empresa més serveis externs és igual a l’equip del projecte."},
{t:"t-estable-equip"},
{impl:"Una productora pot tenir 6 persones en plantilla i mobilitzar-ne 50 per a una producció."}]},

{id:"equip",h:"De l’estructura a l’equip",b:[
{p:"L’[[equip]] és el conjunt de persones que assumeixen els rols necessaris per executar el projecte. Concreta quines persones i perfils professionals faran possible l’estructura."},
{cad:{h:"De la funció a la persona",passos:[["Funcions","Quines responsabilitats hem de cobrir?"],["Rols o perfils professionals","Quines competències necessitem?"],["Equip","Quines persones assumiran els rols?"]]}}]},

{id:"modalitats",h:"Com podem construir l’equip",b:[
{p:"L’equip es pot construir de quatre maneres: [[equip-propi|equip propi o estable]], [[professionals-projecte|professionals per projecte]], [[freelance|freelances]] i [[serveis-externs|serveis i empreses externes]]."},
{t:"t-modalitats"},
{impl:"Una mateixa organització combina modalitats. Per això l’equip del projecte pot ser molt més gran que l’equip estable."}]},

{id:"intern-extern",h:"Què fem internament i què externalitzem",b:[
{p:"Per cada funció cal decidir si es fa amb [[gestio-interna|gestió interna]] o amb [[externalitzacio|externalització]]."},
{t:"t-intern-extern"},
{p:"La mateixa decisió pren formes diferents segons el context."},
{t:"t-contextos"}]},

{id:"pellicula",h:"L’equip d’una pel·lícula",b:[
{p:"L’equip d’una pel·lícula s’organitza en departaments. L’exemple mostra la diversitat de rols que pot arribar a mobilitzar una producció."},
{t:"t-pellicula"}]},

{id:"produccio",h:"Producció: rols que sovint es confonen",b:[
{p:"Dins de la producció hi ha cinc rols amb funcions diferents: el [[productor]], el [[productor-executiu]], el [[director-produccio]], el [[cap-produccio]] i els [[ajudants-produccio|ajudants o auxiliars]]."},
{t:"t-produccio-rols"},
{impl:"La direcció crea i dirigeix l’obra, i la producció fa possible que es pugui executar."}]},

{id:"rodatge",h:"Rodatge i postproducció",b:[
{p:"Després de la producció, les fases de rodatge i postproducció tenen rols propis."},
{t:"t-rodatge-post"}]},

{id:"especifics",h:"Rols específics i noves necessitats",b:[
{p:"Alguns [[rols-especifics|rols específics]] són cada cop més habituals."},
{t:"t-especifics"},
{impl:"No totes les produccions necessiten aquests perfils. Apareixen quan el projecte genera una necessitat específica."}]},

{id:"recursos",h:"Els recursos",b:[
{p:"Els [[recursos]] responen a la pregunta «amb què executarem el projecte?». Es classifiquen en sis tipus: humans, [[rec-tecnics|tècnics]], [[rec-materials|materials]], [[rec-tecnologics|tecnològics]], [[infraestructures]] i espais, i [[serveis-externs|serveis externs]]."},
{t:"t-tipus-rec"},
{impl:"Per a cada recurs cal preguntar-se: quins en necessitem, quins en tenim disponibles i quins haurem de contractar?"}]},

{id:"via",h:"Com accedim als recursos",b:[
{p:"Identificar un recurs no és el mateix que decidir com s’obté. Hi ha cinc vies."},
{t:"t-via"},
{p:"Les cinc vies són: [[recursos-propis|utilitzar recursos propis]], [[compra|comprar]], [[lloguer|llogar]], [[cessio|compartir o cessió]] i [[contractar-servei|contractar]]."},
{cas:{h:"Comprar o llogar?",p:"Un equip tècnic car que només es necessita puntualment: té sentit comprar-lo? La decisió no depèn només del preu de compra. Cal considerar la freqüència d’ús, el manteniment, l’actualització, l’emmagatzematge, la disponibilitat i el risc d’obsolescència."}},
{impl:"«Serveis externs» és un tipus de recurs (què es necessita) i «contractar» és una via per obtenir recursos (com s’obté). Un servei de seguretat és un recurs que s’obté contractant."}]},

{id:"pressupost",h:"Els recursos no són el pressupost",b:[
{p:"[[recursos-pressupost|Recursos i pressupost]] són dues etapes diferents. Aquesta sessió identifica què es necessita. La sessió 11 tradueix aquests recursos en el seu cost."},
{cad:{h:"De la necessitat al cost",passos:[["Identifiquem","Què necessitem? (sessió 8)"],["Decidim","Com ho obtindrem?"],["Traduïm","Quant costa i com es finança? (sessió 11)"]]}},
{impl:"Primer s’identifiquen els recursos necessaris. Després es determina com s’obtindran i quin cost tindran per al projecte."}]},

{id:"sintesi",h:"Síntesi: amb qui i amb què",b:[
{p:"L’estructura organitzativa defineix com s’organitza el projecte i es representa en un organigrama. L’equip concreta qui assumeix els rols i es construeix combinant equip estable, professionals per projecte, freelances i serveis externs. Els recursos defineixen amb què es farà i com s’obtindran."},
{t:"t-resum"},
{p:"La sessió 9, de planificació i cronograma, respon a la pregunta següent: quan i en quin ordre."}]}
],

concepts:[
{id:"estructura-org",t:"Estructura organitzativa",cat:"est",sec:"estructura",d:"La manera com es distribueixen les funcions, les responsabilitats, la presa de decisions i la coordinació dins d’un projecte o d’una organització.",ex:"Una productora organitzada en gerència, desenvolupament, producció, administració i comercial.",no:"Una llista de persones.",r:["organigrama","area"]},
{id:"area",t:"Àrea",cat:"est",sec:"productora",d:"Part de l’estructura que agrupa funcions afins i que pot contenir diversos rols.",ex:"Producció, administració i finances, comunicació.",no:"El nom d’una persona o un càrrec concret.",r:["rol","estructura-org"]},
{id:"rol",t:"Rol professional en un projecte",cat:"est",sec:"estructura",d:"El paper que una persona assumeix en un projecte. Una mateixa persona pot assumir diversos rols, i cada rol comporta unes funcions.",ex:"Coordinació general, cap de producció.",no:"La persona que l’exerceix.",r:["funcio-org","tasca"]},
{id:"funcio-org",t:"Funció organitzativa",cat:"est",sec:"estructura",d:"Una responsabilitat que cal cobrir en el projecte. Cada funció es concreta en múltiples tasques.",ex:"Garantir l’execució operativa del projecte, coordinar els recursos necessaris.",no:"Una acció puntual i concreta, que és una tasca.",r:["rol","tasca"]},
{id:"tasca",t:"Tasca",cat:"est",sec:"estructura",d:"L’acció concreta que es fa per complir una funció. Una funció és una responsabilitat i cada funció es concreta en múltiples tasques.",ex:"Contractar proveïdors, preparar documents de producció, resoldre incidències.",no:"Una responsabilitat general (funció) o un rol.",r:["funcio-org","rol"]},
{id:"organigrama",t:"Organigrama",cat:"est",sec:"organigrama",d:"Representació gràfica de l’estructura d’una organització o projecte: mostra les àrees, els rols, les relacions de dependència i com es distribueixen les responsabilitats i la presa de decisions.",ex:"Un organigrama amb direcció, producció, continguts, comunicació i administració.",no:"Una llista de persones.",r:["estructura-org","area"]},
{id:"estructura-equip",t:"Estructura estable i equip del projecte",cat:"est",sec:"estructura-equip",d:"L’estructura estable és la de l’empresa; l’equip del projecte és el que s’activa per a una producció concreta. Estructura estable més serveis externs és igual a l’equip del projecte.",ex:"Una productora amb 6 persones en plantilla mobilitza 50 professionals per a una producció.",no:"La plantilla fixa de l’empresa com a equip complet del projecte.",r:["equip","serveis-externs"]},
{id:"equip",t:"Equip del projecte",cat:"eq",sec:"equip",d:"El conjunt de persones que assumeixen els rols necessaris per executar el projecte.",ex:"Les 50 persones mobilitzades per a una producció concreta.",no:"L’estructura organitzativa o la llista de funcions.",r:["rol","estructura-equip"]},
{id:"equip-propi",t:"Equip propi o estable",cat:"eq",sec:"modalitats",d:"Persones que formen part de l’estructura habitual de l’organització i hi són de manera estable, com la gerència, l’administració o la coordinació.",ex:"Gerència, administració i coordinació.",no:"L’equip de rodatge d’una producció concreta.",r:["professionals-projecte","freelance"]},
{id:"professionals-projecte",t:"Professionals per projecte",cat:"eq",sec:"modalitats",d:"Persones que s’incorporen durant una producció concreta i específica. Cal indicar la durada de la vinculació.",ex:"El personal tècnic contractat només durant el rodatge.",no:"L’equip estable de l’organització.",r:["equip-propi","freelance"]},
{id:"freelance",t:"Freelance",cat:"eq",sec:"modalitats",d:"Professional independent especialitzat que l’organització contracta puntualment per a una feina concreta, sense formar part de l’equip estable.",ex:"Un dissenyador, un fotògraf o un videògraf.",no:"Una empresa externa que presta un servei.",r:["professionals-projecte","serveis-externs"]},
{id:"serveis-externs",t:"Serveis externs",cat:"eq",sec:"modalitats",d:"Empreses i proveïdors que assumeixen funcions mitjançant col·laboracions específiques. Són una modalitat d’equip i, alhora, un tipus de recurs.",ex:"Postproducció, so, seguretat, neteja, càtering, transports.",no:"Un professional independent contractat puntualment.",r:["freelance","contractar-servei"]},
{id:"gestio-interna",t:"Gestió interna",cat:"eq",sec:"intern-extern",d:"Fer una funció amb l’equip de l’organització. Convé per a funcions recurrents, activitats estratègiques, coneixement propi i quan cal continuïtat i control.",ex:"Una coordinació estable feta pel personal de l’organització.",no:"Externalització, que encarrega la funció a tercers.",r:["externalitzacio"]},
{id:"externalitzacio",t:"Externalització",cat:"eq",sec:"intern-extern",d:"Encarregar una funció a tercers. Convé per a necessitats puntuals, serveis especialitzats, volum de feina variable i funcions que no convé mantenir permanentment.",ex:"La premsa o la producció tècnica d’un festival.",no:"Gestió interna, que fa la funció amb l’equip de l’organització.",r:["gestio-interna","serveis-externs"]},
{id:"productor",t:"Productor/a",cat:"eq",sec:"produccio",d:"Impulsa el projecte i n’assumeix la responsabilitat empresarial i global. Decideix produir la pel·lícula, n’adquireix els drets i assumeix el risc empresarial.",ex:"Qui decideix produir una pel·lícula i n’assumeix el risc.",no:"Qui organitza el transport i els allotjaments del rodatge.",r:["productor-executiu","director-produccio"]},
{id:"productor-executiu",t:"Productor/a executiu/va",cat:"eq",sec:"produccio",d:"Vetlla pel finançament, els acords, la viabilitat i les decisions executives. Negocia o introdueix estructures de finançament.",ex:"Qui negocia l’estructura de finançament d’una pel·lícula.",no:"Qui distribueix el pressupost entre partides.",r:["productor","director-produccio"]},
{id:"director-produccio",t:"Director/a de producció",cat:"eq",sec:"produccio",d:"Tradueix el projecte creatiu en un pla de producció viable: recursos, calendari i costos. Distribueix el pressupost entre partides.",ex:"Qui elabora el pla de recursos, calendari i costos d’una pel·lícula.",no:"Qui organitza l’operativa quotidiana del rodatge.",r:["cap-produccio","productor-executiu"]},
{id:"cap-produccio",t:"Cap de producció",cat:"eq",sec:"produccio",d:"Organitza l’operativa quotidiana i coordina les necessitats de rodatge: transport, allotjaments, permisos.",ex:"Qui organitza els transports i els permisos d’un rodatge.",no:"Qui decideix produir o negocia el finançament.",r:["director-produccio","ajudants-produccio"]},
{id:"ajudants-produccio",t:"Ajudants i auxiliars de producció",cat:"eq",sec:"produccio",d:"Donen suport a la logística, la documentació, els transports, els equips i les necessitats diàries.",ex:"Suport en la documentació i el transport d’equips durant el rodatge.",no:"Qui assumeix la responsabilitat empresarial i global.",r:["cap-produccio"]},
{id:"rols-especifics",t:"Rols específics de producció",cat:"eq",sec:"especifics",d:"Perfils que apareixen quan un projecte genera una necessitat concreta: acting coach, coordinació d’intimitat, sostenibilitat, coordinació d’accessibilitat i consultoria especialitzada.",ex:"Un coordinador d’intimitat en una producció amb escenes íntimes.",no:"Perfils que necessita qualsevol producció.",r:["equip"]},
{id:"recursos",t:"Recursos",cat:"rec",sec:"recursos",d:"Allò amb què s’executa el projecte. Es classifiquen en humans, tècnics, materials, tecnològics, infraestructures i espais, i serveis externs.",ex:"Projectors, taules, programari, una sala, un servei de seguretat.",no:"El pressupost o el cost dels recursos.",r:["recursos-pressupost","rec-tecnics"]},
{id:"rec-tecnics",t:"Recursos tècnics",cat:"rec",sec:"recursos",d:"Equipament especialitzat necessari per a la producció o l’activitat, com projectors, càmeres, equips de so o il·luminació.",ex:"Projectors, càmeres, equips de so, il·luminació.",no:"Programari o plataformes digitals.",r:["rec-tecnologics","rec-materials"]},
{id:"rec-materials",t:"Recursos materials",cat:"rec",sec:"recursos",d:"Objectes físics necessaris per fer l’activitat, que no són equipament especialitzat: taules, cadires, tanques, senyalització.",ex:"Taules, cadires, tanques, senyalització.",no:"Equipament especialitzat de producció.",r:["rec-tecnics","infraestructures"]},
{id:"rec-tecnologics",t:"Recursos tecnològics",cat:"rec",sec:"recursos",d:"Programari, plataformes i eines digitals necessaris per executar el projecte.",ex:"Ordinadors, programari, plataformes digitals.",no:"Equips tècnics com un projector o un equip de so.",r:["rec-tecnics"]},
{id:"infraestructures",t:"Infraestructures i espais",cat:"rec",sec:"recursos",d:"Llocs físics on es desenvolupa el projecte: sales, camerinos, lavabos, magatzems i espais exteriors.",ex:"Sales, camerinos, lavabos, magatzems, espais exteriors.",no:"Objectes mòbils com les taules o les tanques.",r:["rec-materials"]},
{id:"recursos-propis",t:"Utilitzar recursos propis",cat:"rec",sec:"via",d:"Aprofitar equipaments, materials o espais de què ja disposa l’organització.",ex:"Fer servir una sala que l’organització ja té.",no:"Una cessió d’un tercer o un lloguer.",r:["compra","cessio"]},
{id:"compra",t:"Compra d’un recurs",cat:"rec",sec:"via",d:"Adquisició permanent del recurs. La decisió de comprar no depèn només del preu: cal considerar freqüència d’ús, manteniment, actualització, emmagatzematge, disponibilitat i risc d’obsolescència.",ex:"Comprar un equip que s’utilitzarà amb molta freqüència.",no:"Lloguer, que és un ús temporal sense propietat.",r:["lloguer"]},
{id:"lloguer",t:"Lloguer d’un recurs",cat:"rec",sec:"via",d:"Ús temporal d’un recurs sense propietat: es paga per usar-lo durant un període i després es retorna.",ex:"Llogar un equip tècnic car que només es necessita puntualment.",no:"L’adquisició permanent del recurs.",r:["compra"]},
{id:"cessio",t:"Compartir o cessió d’ús",cat:"rec",sec:"via",d:"Via d’accés a un recurs mitjançant un acord de col·laboració o de cessió d’ús pel qual un tercer en deixa l’ús.",ex:"Un acord de col·laboració per utilitzar un espai.",no:"Una compra o un lloguer.",r:["recursos-propis","lloguer"]},
{id:"contractar-servei",t:"Contractar un servei",cat:"rec",sec:"via",d:"Via d’accés a un recurs en què un servei extern cobreix la necessitat, sense que l’organització n’obtingui la propietat.",ex:"Contractar la seguretat o el càtering.",no:"Comprar l’equip o el material.",r:["serveis-externs","compra"]},
{id:"recursos-pressupost",t:"Recursos i pressupost",cat:"rec",sec:"pressupost",d:"Són dues etapes diferents: primer s’identifiquen els recursos necessaris (sessió 8) i després es determina quin cost tenen per al projecte (sessió 11).",ex:"Una llista de recursos sense preus és encara una identificació, no un pressupost.",no:"El mateix pas: primer s’identifiquen els recursos i després es calcula el cost.",r:["recursos"]}
],

test:[
{id:"s8q01",c:"estructura-org",niv:1,q:"Què és l’estructura organitzativa?",o:["La manera com es distribueixen funcions, responsabilitats, decisions i coordinació","La llista de persones i dels càrrecs que formen part d’un projecte","El conjunt de recursos tècnics i materials necessaris per executar-lo","El cost previst de cadascuna de les àrees que componen el projecte"],k:0,e:"Defineix com s’organitza el projecte o l’organització."},
{id:"s8q02",c:"rol",niv:2,q:"Quina afirmació sobre persona i rol és correcta?",o:["Una mateixa persona pot assumir diversos rols","Cada rol exigeix una persona diferent dins de l’equip del projecte","El rol i la persona són exactament el mateix concepte","El rol és l’acció concreta que es fa en una tasca"],k:0,e:"Sobretot en estructures petites, una persona pot assumir més d’un rol."},
{id:"s8q03",c:"funcio-org",niv:2,q:"Quin dels elements següents és una funció?",o:["Garantir l’execució operativa del projecte","Contractar i coordinar proveïdors externs","Preparar els documents de producció","Resoldre una incidència concreta de rodatge"],k:0,e:"Una funció és una responsabilitat que cal cobrir; les altres opcions són tasques."},
{id:"s8q04",c:"tasca",niv:2,q:"Quin dels elements següents és una tasca?",o:["Preparar documents de producció","Coordinació general","Assegurar el compliment de la planificació","Garantir l’execució operativa del projecte"],k:0,e:"Una tasca és una acció concreta; les altres opcions són un rol i funcions."},
{id:"s8q05",c:"organigrama",niv:1,q:"Què mostra un organigrama?",o:["Les àrees, els rols, les relacions de dependència i la distribució de responsabilitats","Només els noms i els càrrecs de les persones que formen l’equip de treball","El cost previst de cada àrea i de cada rol del projecte durant l’execució","El calendari de les tasques que ha de fer cada rol al llarg del projecte"],k:0,e:"No és una llista de persones: mostra l’organització de funcions i coordinació."},
{id:"s8q07",c:"area",niv:2,q:"Quina àrea d’una productora inclou idees i guions, drets i finançament inicial?",o:["Desenvolupament de projectes","Producció","Administració i finances","Distribució i comunicació"],k:0,e:"Són els elements del desenvolupament de projectes."},
{id:"s8q08",c:"area",niv:2,q:"Quina àrea d’una productora inclou vendes, festivals, màrqueting i comunicació?",o:["Distribució i comunicació","Comercial i clients","Direcció o gerència","Desenvolupament de projectes"],k:0,e:"Són les funcions de distribució i comunicació."},
{id:"s8q11",c:"equip",niv:1,q:"Què és l’equip?",o:["El conjunt de persones que assumeixen els rols necessaris per executar el projecte","El conjunt de funcions i responsabilitats que cal cobrir en el projecte","La representació gràfica de l’estructura organitzativa del projecte","El conjunt d’objectes, equips i espais necessaris per fer l’activitat"],k:0,e:"L’equip concreta quines persones assumeixen els rols."},
{id:"s8q13",c:"equip-propi",niv:2,q:"Quin és un exemple d’equip propi o estable?",o:["La gerència, l’administració i la coordinació","L’equip de rodatge d’una producció","Un fotògraf contractat puntualment","Una empresa de càtering especialitzada"],k:0,e:"L’equip estable forma part de l’estructura habitual de l’organització."},
{id:"s8q14",c:"professionals-projecte",niv:2,q:"Què caracteritza els professionals per projecte?",o:["S’incorporen durant una producció concreta i cal indicar la durada de la vinculació","Formen part de l’estructura habitual i estable de l’organització durant l’any","Són empreses que presten un servei tècnic especialitzat quan se’ls encarrega","Es contracten com a professionals independents per a una peça puntual"],k:0,e:"La vinculació és temporal i vinculada a una producció específica."},
{id:"s8q15",c:"freelance",niv:2,q:"Qui és un freelance?",o:["Un professional independent especialitzat, contractat puntualment","Una persona de l’equip estable amb un contracte indefinit","Una empresa externa que presta serveis de producció","Un ajudant de producció que s’incorpora al rodatge"],k:0,e:"Per exemple, un dissenyador, un fotògraf o un videògraf."},
{id:"s8q16",c:"serveis-externs",niv:2,q:"Quin és un exemple de servei extern?",o:["Una empresa de seguretat o de càtering","Un dissenyador independent contractat puntualment","La coordinació estable d’un festival","Un ajudant de producció de l’equip de rodatge"],k:0,e:"Els serveis externs són empreses i proveïdors que assumeixen funcions."},
{id:"s8q19",c:"externalitzacio",niv:2,q:"En un festival, quina combinació correspon a la sessió?",o:["Coordinació estable internament; producció tècnica, premsa i convidats externalitzats","Producció tècnica internament; coordinació i premsa externalitzades puntualment","Totes les funcions es mantenen dins de l’equip estable durant el festival","Totes les funcions s’externalitzen a empreses que s’encarreguen de cada àmbit"],k:0,e:"Així s’exemplifica la mateixa decisió en el context d’un festival."},
{id:"s8q20",c:"productor",niv:2,q:"Qui decideix produir la pel·lícula, n’adquireix els drets i assumeix el risc empresarial?",o:["El productor o productora","El productor o productora executiva","El director o directora de producció","El cap o la cap de producció"],k:0,e:"El productor impulsa el projecte i n’assumeix la responsabilitat empresarial i global."},
{id:"s8q21",c:"productor-executiu",niv:2,q:"Qui vetlla pel finançament, els acords i la viabilitat, i negocia estructures de finançament?",o:["El productor o productora executiva","El productor o productora","El director o directora de producció","El cap o la cap de producció"],k:0,e:"Aquestes són les funcions del productor executiu."},
{id:"s8q22",c:"director-produccio",niv:2,q:"Qui tradueix el projecte creatiu en un pla viable de recursos, calendari i costos?",o:["El director o directora de producció","El cap o la cap de producció","El productor o productora executiva","Els ajudants o auxiliars de producció"],k:0,e:"També distribueix el pressupost entre partides."},
{id:"s8q23",c:"cap-produccio",niv:2,q:"Qui organitza l’operativa quotidiana, els transports, els allotjaments i els permisos?",o:["El cap o la cap de producció","El director o directora de producció","El productor o productora","El productor o productora executiva"],k:0,e:"El cap de producció coordina les necessitats de rodatge."},
{id:"s8q24",c:"ajudants-produccio",niv:2,q:"Quina és la funció dels ajudants i auxiliars de producció?",o:["Donar suport a la logística, la documentació, els transports i els equips","Decidir quin finançament necessita la producció i com es negocia","Traduir el projecte creatiu en un pla de recursos, calendari i costos","Assumir el risc empresarial i l’adquisició dels drets de l’obra"],k:0,e:"Són un suport per a les necessitats diàries."},
{id:"s8q29",c:"recursos",niv:1,q:"Quina pregunta respon el concepte de recursos?",o:["Amb què executarem el projecte","Qui assumirà cada rol del projecte","Com s’organitzen les funcions del projecte","Quan s’executarà cada fase del projecte"],k:0,e:"Els recursos són allò amb què s’executa el projecte."},
{id:"s8q30",c:"rec-tecnics",niv:2,q:"Quin és un recurs tècnic?",o:["Un projector","Una taula","Un programari de gestió","Una sala de projecció"],k:0,e:"Els recursos tècnics són equipament especialitzat per a la producció."},
{id:"s8q31",c:"rec-materials",niv:2,q:"Quin és un recurs material?",o:["Les tanques i la senyalització","Una càmera de vídeo professional","Una plataforma digital de gestió","Un camerino per als intèrprets"],k:0,e:"Els recursos materials són objectes físics necessaris per a l’activitat."},
{id:"s8q32",c:"rec-tecnologics",niv:2,q:"Quin és un recurs tecnològic?",o:["Programari i plataformes digitals","Equips de so i d’il·luminació","Taules i cadires de la sala","Magatzems i espais exteriors"],k:0,e:"Els recursos tecnològics són programari, plataformes i eines digitals."},
{id:"s8q33",c:"infraestructures",niv:2,q:"Quin és un exemple d’infraestructura o espai?",o:["Un camerino o un magatzem","Un equip de projecció","Un ordinador portàtil","Una empresa de neteja"],k:0,e:"Són llocs físics on es desenvolupa el projecte."},
{id:"s8q34",c:"recursos-propis",niv:2,q:"Què vol dir utilitzar recursos propis?",o:["Aprofitar equipaments, materials o espais de què l’organització ja disposa","Adquirir de manera permanent un recurs nou que encara no es té","Fer servir temporalment un recurs sense ser-ne propietari","Encarregar la necessitat a una empresa externa especialitzada"],k:0,e:"És la via que no requereix obtenir res de nou."},
{id:"s8g01",c:"estructura-org",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Estructura organitzativa»?",o:["La manera com es distribueixen les funcions, les responsabilitats, la presa de decisions i la coordinació dins d’un projecte o d’una organització","Persones que formen part de l’estructura habitual de l’organització i hi són de manera estable, com la gerència, l’administració o la coordinació","Equipament especialitzat necessari per a la producció o l’activitat, com projectors, càmeres, equips de so o il·luminació","Via d’accés a un recurs mitjançant un acord de col·laboració o de cessió d’ús pel qual un tercer en deixa l’ús"],k:0,e:"«Estructura organitzativa»: La manera com es distribueixen les funcions, les responsabilitats, la presa de decisions i la coordinació dins d’un projecte o d’una organització."},
{id:"s8g02",c:"area",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Àrea»?",o:["Part de l’estructura que agrupa funcions afins i que pot contenir diversos rols","Aprofitar equipaments, materials o espais de què ja disposa l’organització","Tradueix el projecte creatiu en un pla de producció viable: recursos, calendari i costos","Empreses i proveïdors que assumeixen funcions mitjançant col·laboracions específiques"],k:0,e:"«Àrea»: Part de l’estructura que agrupa funcions afins i que pot contenir diversos rols."},
{id:"s8g03",c:"rol",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Rol professional en un projecte»?",o:["El paper que una persona assumeix en un projecte","Encarregar una funció a tercers","Vetlla pel finançament, els acords, la viabilitat i les decisions executives","Impulsa el projecte i n’assumeix la responsabilitat empresarial i global"],k:0,e:"«Rol professional en un projecte»: El paper que una persona assumeix en un projecte. Una mateixa persona pot assumir diversos rols, i cada rol comporta unes funcions."},
{id:"s8g04",c:"funcio-org",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Funció organitzativa»?",o:["Una responsabilitat que cal cobrir en el projecte","Programari, plataformes i eines digitals necessaris per executar el projecte","Persones que s’incorporen durant una producció concreta i específica","Vetlla pel finançament, els acords, la viabilitat i les decisions executives"],k:0,e:"«Funció organitzativa»: Una responsabilitat que cal cobrir en el projecte. Cada funció es concreta en múltiples tasques."},
{id:"s8g05",c:"tasca",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Tasca»?",o:["L’acció concreta que es fa per complir una funció","Aprofitar equipaments, materials o espais de què ja disposa l’organització","Impulsa el projecte i n’assumeix la responsabilitat empresarial i global","Vetlla pel finançament, els acords, la viabilitat i les decisions executives"],k:0,e:"«Tasca»: L’acció concreta que es fa per complir una funció. Una funció és una responsabilitat i cada funció es concreta en múltiples tasques."},
{id:"s8g06",c:"estructura-equip",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Estructura estable i equip del projecte»?",o:["L’estructura estable és la de l’empresa; l’equip del projecte és el que s’activa per a una producció concreta","Donen suport a la logística, la documentació, els transports, els equips i les necessitats diàries","Via d’accés a un recurs en què un servei extern cobreix la necessitat, sense que l’organització n’obtingui la propietat","Llocs físics on es desenvolupa el projecte: sales, camerinos, lavabos, magatzems i espais exteriors"],k:0,e:"«Estructura estable i equip del projecte»: L’estructura estable és la de l’empresa; l’equip del projecte és el que s’activa per a una producció concreta. Estructura estable més serveis externs és igual a l’equip del projecte."},
{id:"s8g07",c:"equip",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Equip del projecte»?",o:["El conjunt de persones que assumeixen els rols necessaris per executar el projecte","Llocs físics on es desenvolupa el projecte: sales, camerinos, lavabos, magatzems i espais exteriors","Aprofitar equipaments, materials o espais de què ja disposa l’organització","Ús temporal d’un recurs sense propietat: es paga per usar-lo durant un període i després es retorna"],k:0,e:"«Equip del projecte»: El conjunt de persones que assumeixen els rols necessaris per executar el projecte."},
{id:"s8g08",c:"equip-propi",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Equip propi o estable»?",o:["Persones que formen part de l’estructura habitual de l’organització i hi són de manera estable, com la gerència, l’administració o la coordinació","La manera com es distribueixen les funcions, les responsabilitats, la presa de decisions i la coordinació dins d’un projecte o d’una organització","Són dues etapes diferents: primer s’identifiquen els recursos necessaris (sessió 8) i després es determina quin cost tenen per al projecte (sessió 11)","Via d’accés a un recurs mitjançant un acord de col·laboració o de cessió d’ús pel qual un tercer en deixa l’ús"],k:0,e:"«Equip propi o estable»: Persones que formen part de l’estructura habitual de l’organització i hi són de manera estable, com la gerència, l’administració o la coordinació."},
{id:"s8g09",c:"professionals-projecte",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Professionals per projecte»?",o:["Persones que s’incorporen durant una producció concreta i específica","Part de l’estructura que agrupa funcions afins i que pot contenir diversos rols","Aprofitar equipaments, materials o espais de què ja disposa l’organització","Programari, plataformes i eines digitals necessaris per executar el projecte"],k:0,e:"«Professionals per projecte»: Persones que s’incorporen durant una producció concreta i específica. Cal indicar la durada de la vinculació."},
{id:"s8g10",c:"freelance",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Freelance»?",o:["Professional independent especialitzat que l’organització contracta puntualment per a una feina concreta, sense formar part de l’equip estable","Són dues etapes diferents: primer s’identifiquen els recursos necessaris (sessió 8) i després es determina quin cost tenen per al projecte (sessió 11)","L’estructura estable és la de l’empresa; l’equip del projecte és el que s’activa per a una producció concreta","La manera com es distribueixen les funcions, les responsabilitats, la presa de decisions i la coordinació dins d’un projecte o d’una organització"],k:0,e:"«Freelance»: Professional independent especialitzat que l’organització contracta puntualment per a una feina concreta, sense formar part de l’equip estable."},
{id:"s8g11",c:"serveis-externs",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Serveis externs»?",o:["Empreses i proveïdors que assumeixen funcions mitjançant col·laboracions específiques","Llocs físics on es desenvolupa el projecte: sales, camerinos, lavabos, magatzems i espais exteriors","Ús temporal d’un recurs sense propietat: es paga per usar-lo durant un període i després es retorna","Programari, plataformes i eines digitals necessaris per executar el projecte"],k:0,e:"«Serveis externs»: Empreses i proveïdors que assumeixen funcions mitjançant col·laboracions específiques. Són una modalitat d’equip i, alhora, un tipus de recurs."},
{id:"s8g12",c:"gestio-interna",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Gestió interna»?",o:["Fer una funció amb l’equip de l’organització","Allò amb què s’executa el projecte","El paper que una persona assumeix en un projecte","L’acció concreta que es fa per complir una funció"],k:0,e:"«Gestió interna»: Fer una funció amb l’equip de l’organització. Convé per a funcions recurrents, activitats estratègiques, coneixement propi i quan cal continuïtat i control."},
{id:"s8g13",c:"externalitzacio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Externalització»?",o:["Encarregar una funció a tercers","Adquisició permanent del recurs","Una responsabilitat que cal cobrir en el projecte","L’acció concreta que es fa per complir una funció"],k:0,e:"«Externalització»: Encarregar una funció a tercers. Convé per a necessitats puntuals, serveis especialitzats, volum de feina variable i funcions que no convé mantenir permanentment."},
{id:"s8g14",c:"productor",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Productor/a»?",o:["Impulsa el projecte i n’assumeix la responsabilitat empresarial i global","Programari, plataformes i eines digitals necessaris per executar el projecte","Aprofitar equipaments, materials o espais de què ja disposa l’organització","Part de l’estructura que agrupa funcions afins i que pot contenir diversos rols"],k:0,e:"«Productor/a»: Impulsa el projecte i n’assumeix la responsabilitat empresarial i global. Decideix produir la pel·lícula, n’adquireix els drets i assumeix el risc empresarial."},
{id:"s8g15",c:"productor-executiu",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Productor/a executiu/va»?",o:["Vetlla pel finançament, els acords, la viabilitat i les decisions executives","Aprofitar equipaments, materials o espais de què ja disposa l’organització","Programari, plataformes i eines digitals necessaris per executar el projecte","Part de l’estructura que agrupa funcions afins i que pot contenir diversos rols"],k:0,e:"«Productor/a executiu/va»: Vetlla pel finançament, els acords, la viabilitat i les decisions executives. Negocia o introdueix estructures de finançament."},
{id:"s8g16",c:"director-produccio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Director/a de producció»?",o:["Tradueix el projecte creatiu en un pla de producció viable: recursos, calendari i costos","Llocs físics on es desenvolupa el projecte: sales, camerinos, lavabos, magatzems i espais exteriors","Aprofitar equipaments, materials o espais de què ja disposa l’organització","Programari, plataformes i eines digitals necessaris per executar el projecte"],k:0,e:"«Director/a de producció»: Tradueix el projecte creatiu en un pla de producció viable: recursos, calendari i costos. Distribueix el pressupost entre partides."},
{id:"s8g17",c:"cap-produccio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Cap de producció»?",o:["Organitza l’operativa quotidiana i coordina les necessitats de rodatge: transport, allotjaments, permisos","Objectes físics necessaris per fer l’activitat, que no són equipament especialitzat: taules, cadires, tanques, senyalització","Ús temporal d’un recurs sense propietat: es paga per usar-lo durant un període i després es retorna","Via d’accés a un recurs en què un servei extern cobreix la necessitat, sense que l’organització n’obtingui la propietat"],k:0,e:"«Cap de producció»: Organitza l’operativa quotidiana i coordina les necessitats de rodatge: transport, allotjaments, permisos."},
{id:"s8g18",c:"ajudants-produccio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Ajudants i auxiliars de producció»?",o:["Donen suport a la logística, la documentació, els transports, els equips i les necessitats diàries","Objectes físics necessaris per fer l’activitat, que no són equipament especialitzat: taules, cadires, tanques, senyalització","Llocs físics on es desenvolupa el projecte: sales, camerinos, lavabos, magatzems i espais exteriors","Equipament especialitzat necessari per a la producció o l’activitat, com projectors, càmeres, equips de so o il·luminació"],k:0,e:"«Ajudants i auxiliars de producció»: Donen suport a la logística, la documentació, els transports, els equips i les necessitats diàries."},
{id:"s8g19",c:"recursos",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Recursos»?",o:["Allò amb què s’executa el projecte","Fer una funció amb l’equip de l’organització","Adquisició permanent del recurs","Encarregar una funció a tercers"],k:0,e:"«Recursos»: Allò amb què s’executa el projecte. Es classifiquen en humans, tècnics, materials, tecnològics, infraestructures i espais, i serveis externs."},
{id:"s8g20",c:"rec-tecnics",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Recursos tècnics»?",o:["Equipament especialitzat necessari per a la producció o l’activitat, com projectors, càmeres, equips de so o il·luminació","Persones que formen part de l’estructura habitual de l’organització i hi són de manera estable, com la gerència, l’administració o la coordinació","Professional independent especialitzat que l’organització contracta puntualment per a una feina concreta, sense formar part de l’equip estable","Donen suport a la logística, la documentació, els transports, els equips i les necessitats diàries"],k:0,e:"«Recursos tècnics»: Equipament especialitzat necessari per a la producció o l’activitat, com projectors, càmeres, equips de so o il·luminació."},
{id:"s8g21",c:"rec-materials",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Recursos materials»?",o:["Objectes físics necessaris per fer l’activitat, que no són equipament especialitzat: taules, cadires, tanques, senyalització","L’estructura estable és la de l’empresa; l’equip del projecte és el que s’activa per a una producció concreta","Donen suport a la logística, la documentació, els transports, els equips i les necessitats diàries","Organitza l’operativa quotidiana i coordina les necessitats de rodatge: transport, allotjaments, permisos"],k:0,e:"«Recursos materials»: Objectes físics necessaris per fer l’activitat, que no són equipament especialitzat: taules, cadires, tanques, senyalització."},
{id:"s8g22",c:"rec-tecnologics",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Recursos tecnològics»?",o:["Programari, plataformes i eines digitals necessaris per executar el projecte","Tradueix el projecte creatiu en un pla de producció viable: recursos, calendari i costos","Persones que s’incorporen durant una producció concreta i específica","El conjunt de persones que assumeixen els rols necessaris per executar el projecte"],k:0,e:"«Recursos tecnològics»: Programari, plataformes i eines digitals necessaris per executar el projecte."},
{id:"s8g23",c:"infraestructures",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Infraestructures i espais»?",o:["Llocs físics on es desenvolupa el projecte: sales, camerinos, lavabos, magatzems i espais exteriors","Organitza l’operativa quotidiana i coordina les necessitats de rodatge: transport, allotjaments, permisos","Vetlla pel finançament, els acords, la viabilitat i les decisions executives","Tradueix el projecte creatiu en un pla de producció viable: recursos, calendari i costos"],k:0,e:"«Infraestructures i espais»: Llocs físics on es desenvolupa el projecte: sales, camerinos, lavabos, magatzems i espais exteriors."},
{id:"s8g24",c:"recursos-propis",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Utilitzar recursos propis»?",o:["Aprofitar equipaments, materials o espais de què ja disposa l’organització","Impulsa el projecte i n’assumeix la responsabilitat empresarial i global","Empreses i proveïdors que assumeixen funcions mitjançant col·laboracions específiques","Vetlla pel finançament, els acords, la viabilitat i les decisions executives"],k:0,e:"«Utilitzar recursos propis»: Aprofitar equipaments, materials o espais de què ja disposa l’organització."},
{id:"s8g25",c:"compra",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Compra d’un recurs»?",o:["Adquisició permanent del recurs","L’acció concreta que es fa per complir una funció","Una responsabilitat que cal cobrir en el projecte","El paper que una persona assumeix en un projecte"],k:0,e:"«Compra d’un recurs»: Adquisició permanent del recurs. La decisió de comprar no depèn només del preu: cal considerar freqüència d’ús, manteniment, actualització, emmagatzematge, disponibilitat i risc d’obsolescència."},
{id:"s8g26",c:"lloguer",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Lloguer d’un recurs»?",o:["Ús temporal d’un recurs sense propietat: es paga per usar-lo durant un període i després es retorna","Tradueix el projecte creatiu en un pla de producció viable: recursos, calendari i costos","Organitza l’operativa quotidiana i coordina les necessitats de rodatge: transport, allotjaments, permisos","L’estructura estable és la de l’empresa; l’equip del projecte és el que s’activa per a una producció concreta"],k:0,e:"«Lloguer d’un recurs»: Ús temporal d’un recurs sense propietat: es paga per usar-lo durant un període i després es retorna."},
{id:"s8g27",c:"cessio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Compartir o cessió d’ús»?",o:["Via d’accés a un recurs mitjançant un acord de col·laboració o de cessió d’ús pel qual un tercer en deixa l’ús","Professional independent especialitzat que l’organització contracta puntualment per a una feina concreta, sense formar part de l’equip estable","Organitza l’operativa quotidiana i coordina les necessitats de rodatge: transport, allotjaments, permisos","L’estructura estable és la de l’empresa; l’equip del projecte és el que s’activa per a una producció concreta"],k:0,e:"«Compartir o cessió d’ús»: Via d’accés a un recurs mitjançant un acord de col·laboració o de cessió d’ús pel qual un tercer en deixa l’ús."},
{id:"s8g28",c:"contractar-servei",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Contractar un servei»?",o:["Via d’accés a un recurs en què un servei extern cobreix la necessitat, sense que l’organització n’obtingui la propietat","L’estructura estable és la de l’empresa; l’equip del projecte és el que s’activa per a una producció concreta","Donen suport a la logística, la documentació, els transports, els equips i les necessitats diàries","La manera com es distribueixen les funcions, les responsabilitats, la presa de decisions i la coordinació dins d’un projecte o d’una organització"],k:0,e:"«Contractar un servei»: Via d’accés a un recurs en què un servei extern cobreix la necessitat, sense que l’organització n’obtingui la propietat."},
{id:"s8g29",c:"recursos-pressupost",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Recursos i pressupost»?",o:["Són dues etapes diferents: primer s’identifiquen els recursos necessaris (sessió 8) i després es determina quin cost tenen per al projecte (sessió 11)","La manera com es distribueixen les funcions, les responsabilitats, la presa de decisions i la coordinació dins d’un projecte o d’una organització","Persones que formen part de l’estructura habitual de l’organització i hi són de manera estable, com la gerència, l’administració o la coordinació","Professional independent especialitzat que l’organització contracta puntualment per a una feina concreta, sense formar part de l’equip estable"],k:0,e:"«Recursos i pressupost»: Són dues etapes diferents: primer s’identifiquen els recursos necessaris (sessió 8) i després es determina quin cost tenen per al projecte (sessió 11)."},
{id:"s8h01",c:"rols-especifics",niv:1,q:"Quin és un rol específic de producció?",o:["La coordinació d’intimitat", "La gerència de l’empresa", "L’administració i les finances", "La coordinació general del projecte"],k:0,e:"Els rols específics apareixen quan el projecte genera una necessitat concreta."}
]};
SS[8]=S;
})(window.SESS);
