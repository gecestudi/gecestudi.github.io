(function(SS){
var S={n:7,bloc:"Bloc 2",title:"Model de gestió, model de negoci i formes jurídiques",
lead:"Qui ho gestiona, com se sosté i quina forma jurídica adopta?",
cats:{ges:"Model de gestió",con:"Contractació pública",neg:"Model de negoci",fin:"Fonts de finançament",jur:"Formes jurídiques"},

taules:[
{id:"t-tres",h:"Tres conceptes diferents",cols:["Concepte","Pregunta","Models o tipus"],rows:[
["Model de gestió","Qui impulsa, governa i assumeix la responsabilitat?","Públic, privat, tercer sector, mixt o col·laboratiu."],
["Model de negoci","Com crea valor i obté els recursos per sostenir-se? Com funciona econòmicament?","Ingressos generats per l’activitat, finançament públic, finançament privat, model híbrid i diversificació."],
["Forma jurídica","Quina estructura legal adopta per operar?","Autònom, SL, SA, cooperativa, associació, fundació."]]},
{id:"t-ges-dim",h:"Tres dimensions del model de gestió",cols:["Dimensió","Pregunta"],rows:[
["Iniciativa i titularitat","Qui l’impulsa i a qui pertany?"],
["Decisió i risc","Qui decideix i assumeix responsabilitats i riscos?"],
["Finalitat i relacions","Què predomina i amb quins agents es vincula?"]]},
{id:"t-ges-tipus",h:"Els quatre models de gestió",cols:["Model","Qui impulsa i decideix","Finalitat i recursos"],rows:[
["Públic","L’Administració pública o una entitat del sector públic. Queda sotmesa a competències, procediments i control públic.","Interès general i prestació de serveis públics. Pressupost públic i ingressos propis."],
["Privat","Persones o organitzacions privades. Decideixen els titulars, socis o òrgans de l’organització, que assumeixen el risc de l’activitat.","Vendes, serveis, inversió, patrocini, finançament i eventuals ajuts públics."],
["Tercer sector","Organitzacions privades orientades a finalitats socials, culturals, educatives, comunitàries o d’interès general o col·lectiu.","Finalitat no lucrativa; poden fer activitat econòmica."],
["Mixt o col·laboratiu","Agents públics i privats comparteixen de manera estructural la governança, la responsabilitat, els recursos o l’execució.","Segons el que s’acorda entre les parts."]]},
{id:"t-publica",h:"Gestió pública: mitjans propis i contractació externa",cols:["","Mitjans propis","Contractació externa"],rows:[
["Què fa l’Administració","Assumeix directament l’organització i l’execució amb la seva estructura i els seus recursos.","Contracta una empresa o professional per executar una prestació concreta."],
["Marc","Recursos propis.","Regida per la contractació pública."]]},
{id:"t-licitacio",h:"Les cinc fases d’una licitació pública",cols:["Fase","Què passa","Element clau"],rows:[
["1. Necessitat","L’Administració necessita aquest servei.","Expedient de contractació."],
["2. Plecs","Es defineix què es necessita i en quines condicions.","Plecs administratius i tècnics."],
["3. Ofertes","Les empreses interessades presenten la proposta.","Licitadors i solvència."],
["4. Adjudicació","Es valoren les ofertes segons els criteris establerts.","Valoració segons criteris."],
["5. Execució","L’empresa adjudicatària presta el servei i el factura.","Contracte i adjudicatari."]]},
{id:"t-contractes",h:"Tipus de contractes públics",cols:["Tipus","Què és"],rows:[
["Contracte d’obres","Execució d’una obra o treball de construcció."],
["Concessió d’obres","L’empresa construeix i explota l’obra."],
["Concessió de serveis","L’empresa gestiona un servei públic assumint el risc d’explotació."],
["Subministrament","Compra o lloguer de productes o béns."],
["Serveis","Prestació d’una activitat o resultat, per exemple d’una empresa o professional."],
["Contractes mixts","Combinen prestacions de diversos tipus."]]},
{id:"t-limits",h:"Límits econòmics",cols:["Contracte","Valor estimat inferior a (IVA exclòs)"],rows:[
["Obres","40.000 €"],
["Subministraments i serveis","15.000 €"]]},
{id:"t-subm-serv",h:"Exemples de subministraments i de serveis",cols:["Subministrament","Serveis"],rows:[
["Lloguer d’escenaris","Premsa"],
["Lloguer d’equips de so i llum","Direcció artística"],
["Lloguer d’equips","Coordinació tècnica"],
["Lloguer de projectors","Producció"]]},
{id:"t-tercer",h:"Què pot i què no pot fer una associació cultural",cols:["Pregunta","Resposta"],rows:[
["Pot cobrar entrades?","Sí."],
["Pot facturar?","Sí."],
["Pot contractar una persona?","Sí."],
["Pot rebre una subvenció?","Sí."],
["Pot tenir ingressos superiors a les despeses?","Sí."],
["Pot repartir el resultat entre els associats com si fossin propietaris?","No."]]},
{id:"t-mixt",h:"Model mixt o col·laboratiu",cols:["Pregunta","Resposta"],rows:[
["Qui decideix?","L’administració i l’empresa privada."],
["Qui respon?","La responsabilitat i els riscos es reparteixen entre l’agent públic i el privat segons el que s’acordi per escrit."],
["Com col·laboren?","De manera organitzada i estable, amb normes pactades; no de forma puntual, com en un patrocini o una subvenció."]]},
{id:"t-mercat",h:"Ingressos generats per l’activitat",cols:["Font","Descripció"],rows:[
["Venda de productes","El mercat paga directament pel producte."],
["Serveis i encàrrecs","El mercat paga directament pel servei."],
["Entrades i inscripcions","Ingressos de l’accés a la proposta."],
["Quotes o subscripcions","Pagament periòdic."],
["Llicències, drets i explotació de continguts","Ingressos de l’ús dels continguts."],
["Publicitat","Ingressos de l’espai publicitari."],
["Lloguer o cessió d’ús","Ingressos de cedir o llogar recursos."],
["Comissions","Ingressos per intermediació."],
["Formació i tallers","Ingressos de l’activitat formativa."],
["Merchandising","Ingressos de la venda de productes derivats."]]},
{id:"t-fin-public",h:"Finançament públic",cols:["","Subvencions i ajuts","Contractes públics"],rows:[
["Què és","Aportacions subjectes a la seva normativa i a les condicions de concessió.","L’Administració contracta una prestació amb una contraprestació."],
["Lògica","L’Administració dona suport econòmic a un projecte o activitat que compleix requisits i finalitats.","L’Administració necessita una prestació i paga una empresa o professional perquè la realitzi."],
["Exemple","Una productora rep un ajut públic per produir una pel·lícula.","Un ajuntament necessita un vídeo promocional i contracta una productora."]]},
{id:"t-fin-privat",h:"Finançament privat",cols:["Font","Descripció","Exemple"],rows:[
["Patrocini","Aportació a canvi d’una contraprestació: retorn de comunicació, visibilitat o associació de marca.","Una marca posa 10.000 euros en un festival i a canvi té presència de marca i invitacions."],
["Mecenatge o donacions","Suport econòmic basat en la filantropia, sense contraprestació comparable.","Suport d’una fundació."],
["Inversió privada","Aportació de recursos amb expectativa de retorn econòmic o participació.","Un inversor aporta capital a una empresa."],
["Col·laboracions empresarials","Aportacions monetàries o en espècie vinculades al projecte.","Una empresa deixa gratuïtament dos vehicles per a la producció."],
["Aportacions de socis","Recursos aportats pels membres de la mateixa organització.","Quotes o aportacions dels socis."]]},
{id:"t-forma-det",h:"Què determina una forma jurídica",cols:["Criteri","Pregunta"],rows:[
["Personalitat","Qui és titular de drets i obligacions? Sóc jo personalment o existeix una organització jurídicament separada de mi?"],
["Responsabilitat","Qui respon dels deutes?"],
["Capital","Quines aportacions exigeix?"],
["Governança","Qui decideix i amb quines regles?"],
["Propietat","De qui és l’organització?"],
["Resultats","Com es distribueixen o reinverteixen els beneficis?"],
["Fiscalitat","Com tributa?"]]},
{id:"t-tipologia",h:"Tipologies de formes jurídiques",cols:["Tipologia","Formes"],rows:[
["Persona física","Autònom o empresari individual"],
["Societats de capital","SL, SA"],
["Cooperativa","Societat cooperativa"],
["Entitats sense ànim de lucre","Associació, fundació"]]},
{id:"t-sl-sa",h:"Societat limitada i societat anònima",cols:["","SL","SA"],rows:[
["Socis","1 o més socis.","1 o més accionistes."],
["Capital mínim","1 €.","60.000 €."],
["Capital dividit en","Participacions.","Accions."],
["Responsabilitat","Limitada, com a principi general, a les aportacions, sens perjudici dels supòsits legals.","Limitada, com a principi general, a l’aportació."],
["Governança","Socis i òrgan d’administració.","Junta general i òrgan d’administració."]]},
{id:"t-assoc-fund",h:"Associació i fundació",cols:["Criteri","Associació","Fundació"],rows:[
["Neix de","Persones","Patrimoni"],
["Membres","Associats","No té socis"],
["Finalitat","Finalitat comuna lícita","Interès general"],
["Govern","Assemblea i junta","Patronat"],
["Capital o dotació","Sense mínim","Dotació"]]},
{id:"t-comparativa",h:"Comparació de les formes jurídiques",cols:["Forma","Persones","Capital o dotació","Personalitat","Governança"],rows:[
["Autònom","1","Sense mínim","No separada","Titular"],
["SL","1 o més","1 €","Pròpia","Junta i administració"],
["SA","1 o més","60.000 €","Pròpia","Junta i administració"],
["Cooperativa","2 inicialment","3.000 €","Pròpia","Assemblea i Consell Rector"],
["Associació","3 o més","Sense mínim","Pròpia","Assemblea i junta"],
["Fundació","1 o més fundador","30.000 €","Pròpia","Patronat"]]},
{id:"t-normativa",h:"Normativa de referència",cols:["Àmbit","Normativa"],rows:[
["SL i SA","Text refós de la Llei de societats de capital, RDL 1/2010, i modificacions vigents."],
["Cooperatives","Llei 12/2015, de cooperatives de Catalunya."],
["Associacions i fundacions","Llibre tercer del Codi civil de Catalunya."],
["Contractació pública","Llei 9/2017, de contractes del sector públic."]]},
{id:"t-casos",h:"Quatre casos: quina forma té sentit?",cols:["Cas","Situació","Forma"],rows:[
["A","Una realitzadora audiovisual que treballa sola, fa vídeos corporatius, espots i contingut per xarxes per a diferents clients. Comença amb poc risc i poca estructura.","Autònom"],
["B","Quatre graduats creen una productora. Volen treballar conjuntament, contractar professionals, assumir produccions i reinvertir beneficis. Volen separar patrimoni personal i empresarial.","SL"],
["C","Sis professionals audiovisuals volen treballar en igualtat. Volen compartir propietat, treball i decisions de l’empresa.","Cooperativa"],
["D","Un grup de persones crea un festival comunitari sense finalitat lucrativa. Volen organitzar activitats, demanar subvencions, tenir socis i reinvertir els recursos en el projecte.","Associació"]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Model de gestió","Qui impulsa, governa i assumeix la responsabilitat?"],
["Model de negoci","Com crea valor i obté recursos per sostenir-se?"],
["Forma jurídica","Quina estructura legal adopta per operar?"],
["Contractació pública","Com contracta serveis l’Administració?"],
["Model híbrid i diversificació","Quines fonts es combinen i quina dependència hi ha?"]]}
],

objectius:[
"Distingir model de gestió, model de negoci i forma jurídica.",
"Identificar els quatre models de gestió (públic, privat, tercer sector i mixt o col·laboratiu) i comprendre la contractació pública.",
"Reconèixer les fonts d’ingressos i de finançament d’un projecte i el valor de combinar-les.",
"Comparar les formes jurídiques (autònom, SL, SA, cooperativa, associació i fundació) i triar-ne una amb criteri."],

estudia:[
{id:"lloc",h:"Tancament del Bloc 2: tres conceptes diferents",b:[
{p:"Aquesta sessió tanca el Bloc 2. Després dels destinataris, els objectius i els continguts i línies estratègiques, s’afegeix la pregunta de qui ho gestiona, com se sosté el projecte i quina forma jurídica adopta. Després comença el Bloc 3, de producció, implementació i viabilitat."},
{t:"t-tres"},
{impl:"Una cosa és dir que un projecte és de gestió privada. Una altra és dir que obté ingressos venent entrades i amb patrocinadors. I una altra és dir que jurídicament és una SL. Són tres conceptes diferents."},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"gestio",h:"El model de gestió",b:[
{p:"El [[model-gestio|model de gestió]] defineix com s’articula institucionalment un projecte o una organització. Respon a qui l’impulsa, qui el governa i qui assumeix la responsabilitat. Es pot analitzar des de tres dimensions."},
{t:"t-ges-dim"},
{p:"La sessió distingeix quatre models: públic, privat, tercer sector i mixt o col·laboratiu."},
{t:"t-ges-tipus"}]},

{id:"public",h:"La gestió pública",b:[
{p:"En la [[gestio-publica|gestió pública]], l’Administració pública o una entitat del sector públic impulsa el projecte i queda sotmesa a competències, procediments i control públic. La finalitat és l’interès general i la prestació de serveis públics, amb pressupost públic i ingressos propis."},
{p:"Dins de la gestió pública, l’Administració pot actuar amb [[mitjans-propis|mitjans propis]] o amb [[contractacio-externa|contractació externa]]."},
{t:"t-publica"},
{impl:"Una empresa audiovisual o d’esdeveniments pot tenir una administració pública com a client. Aquesta relació no converteix l’empresa en pública."}]},

{id:"licitacio",h:"La contractació pública",b:[
{p:"Una [[licitacio|licitació pública]] és un procediment competitiu en què l’òrgan de contractació defineix una necessitat, fixa condicions i criteris, rep ofertes i adjudica el contracte d’acord amb la normativa."},
{t:"t-licitacio"},
{p:"Els [[tipus-contractes|tipus de contractes públics]] es regeixen per la Llei 9/2017, de contractes del sector públic."},
{t:"t-contractes"},
{p:"Existeixen [[limits-contractes|límits econòmics]]: per sobre d’aquests imports cal un procediment de licitació. Les referències són a la Llei 9/2017, art. 118."},
{t:"t-limits"},
{p:"Com a exemples, són contractes de subministrament els lloguers d’escenaris, equips de so i llum, equips i projectors; i són contractes de serveis la premsa, la direcció artística, la coordinació tècnica i la producció."},
{t:"t-subm-serv"}]},

{id:"privat",h:"La gestió privada",b:[
{p:"En la [[gestio-privada|gestió privada]], la iniciativa correspon a persones o organitzacions privades. Decideixen els titulars, socis o òrgans de l’organització, que assumeixen el risc de l’activitat. Els recursos provenen de vendes, serveis, inversió, patrocini, finançament i eventuals ajuts públics."},
{impl:"Una productora que és una SL i rep una subvenció per produir una pel·lícula no passa a ser pública. La font de finançament no determina per si sola el model de gestió."}]},

{id:"tercer-sector",h:"El tercer sector",b:[
{p:"El [[tercer-sector|tercer sector]] són organitzacions privades orientades a finalitats socials, culturals, educatives, comunitàries o d’interès general o col·lectiu. Tenen finalitat no lucrativa: no distribueixen els resultats com ho faria una societat mercantil entre propietaris o accionistes. Però poden fer activitat econòmica: contractar personal, facturar, cobrar entrades, rebre subvencions."},
{t:"t-tercer"},
{impl:"Tenir finalitat no lucrativa no vol dir no tenir ingressos. El que no es pot fer és repartir el resultat entre els associats com si fossin propietaris de l’entitat."}]},

{id:"mixt",h:"El model mixt o col·laboratiu",b:[
{p:"En el [[mixt|model mixt o col·laboratiu]], agents públics i privats comparteixen de manera estructural la governança, la responsabilitat, els recursos o l’execució. Per exemple, un ajuntament i una entitat cultural privada creen un projecte audiovisual amb una comissió conjunta i es reparteixen decisions, riscos i recursos."},
{t:"t-mixt"},
{impl:"La col·laboració és organitzada i estable. Un patrocini o una subvenció són aportacions puntuals i no creen, per si mateixos, un model mixt."}]},

{id:"negoci",h:"El model de negoci",b:[
{p:"El [[model-negoci|model de negoci]] és la lògica amb què una organització crea, ofereix valor i obté els recursos necessaris per sostenir la seva activitat. Respon a què ofereix, a qui, qui paga i com es manté en funcionament."},
{ex:{h:"Un exemple: una plataforma de continguts",p:"Una plataforma audiovisual ofereix continguts audiovisuals a espectadors o subscriptors. Paguen principalment els subscriptors i, segons el pla, també hi ha models amb publicitat. Obté recursos de subscripcions i, en determinades modalitats, de publicitat."}},
{p:"Un festival cultural gratuït també té model de negoci: que el públic no pagui entrada no vol dir que no en tingui. Es pot sostenir amb subvencions, aportacions institucionals, patrocinis, bar o restauració, inscripcions professionals, merchandising i altres ingressos."}]},

{id:"fonts",h:"Ingressos i finançament",b:[
{p:"Els [[ingressos-mercat|ingressos generats per l’activitat]] són aquells en què el mercat paga directament pel producte o servei que s’ofereix."},
{t:"t-mercat"},
{p:"El [[financament-public|finançament públic]] adopta dues formes: subvencions i ajuts, i contractes públics."},
{t:"t-fin-public"},
{p:"El [[financament-privat|finançament privat]] inclou cinc fonts."},
{t:"t-fin-privat"},
{p:"Un projecte pot combinar diferents fonts: ingressos generats per l’activitat, finançament públic i finançament privat. Això és un [[model-hibrid|model híbrid o diversificat]]. Dependre d’una única font incrementa la vulnerabilitat del projecte."},
{cas:{h:"Una pregunta de la sessió",p:"Un festival costa 300.000 euros i 240.000 provenen d’una subvenció, és a dir, el 80% del cost depèn d’una sola font. La sessió planteja si és viable. La idea de referència és que dependre d’una única font incrementa la vulnerabilitat."}}]},

{id:"forma",h:"Les formes jurídiques",b:[
{p:"La [[forma-juridica|forma jurídica]] és l’estructura legal amb què el projecte opera. Es determina per set criteris."},
{t:"t-forma-det"},
{p:"La sessió distingeix quatre tipologies."},
{t:"t-tipologia"}]},

{id:"autonom-societats",h:"Autònom, SL i SA",b:[
{p:"L’[[autonom|autònom]] (empresari individual o freelance) és una persona física que exerceix una activitat econòmica o professional per compte propi. No hi ha mínim de capital legal ni societat separada: la decisió és individual i la tributació és personal pels rendiments de l’activitat."},
{p:"La [[sl|societat limitada (SL)]] és una societat mercantil amb personalitat pròpia. El capital es divideix en participacions iguals i cada soci en posseeix un nombre determinat. Per exemple, tres estudiants creen una productora amb participacions del 40%, 30% i 30%: aquestes participacions expressen la participació en el capital."},
{p:"La [[sa|societat anònima (SA)]] és una societat mercantil de capital amb personalitat pròpia, amb el capital dividit en accions i un mínim de 60.000 €. Per les exigències de capital, habitualment es troba en projectes empresarials de grans dimensions."},
{t:"t-sl-sa"},
{impl:"Per distingir-les: SL és participacions i 1 € de mínim legal; SA és accions i 60.000 € de mínim."}]},

{id:"cooperativa-entitats",h:"Cooperativa, associació i fundació",b:[
{p:"La [[cooperativa]] és una empresa formada per persones que s’associen voluntàriament per treballar conjuntament i gestionar democràticament l’activitat. Té personalitat pròpia, es constitueix amb 2 socis inicialment i un capital mínim de 3.000 €. La governança correspon a l’assemblea general i al consell rector. És una empresa cooperativa, no una associació."},
{p:"L’[[associacio|associació]] és una entitat privada de persones unides per una finalitat comuna lícita. Requereix un mínim de 3 persones i no té mínim de capital. És sense ànim de lucre: els resultats no es distribueixen entre els associats com a propietaris, però pot desenvolupar activitat econòmica vinculada o subordinada a les finalitats i destinar-hi els rendiments. La governança és associativa: assemblea i òrgan de govern."},
{p:"La [[fundacio|fundació]] té personalitat jurídica pròpia, una o més persones fundadores, una finalitat d’interès general i una dotació inicial mínima general de 30.000 €. El patrimoni queda afectat a aquesta finalitat i l’òrgan de govern és el patronat. Les fundacions són de durada indefinida."},
{t:"t-assoc-fund"},
{t:"t-comparativa"}]},

{id:"normativa",h:"Fonts jurídiques de referència",b:[
{p:"Cada forma té una normativa que preval en el seu àmbit."},
{t:"t-normativa"},
{impl:"Les dades de capital i de nombre de persones són les de la sessió. En un projecte real, cal verificar-les a la normativa vigent."}]},

{id:"casos",h:"Quina forma jurídica té sentit?",b:[
{p:"La forma s’escull segons el que necessita el projecte: risc i estructura, nombre de persones, separació de patrimoni, propietat compartida, finalitat lucrativa o no lucrativa. Quatre casos ho mostren."},
{t:"t-casos"}]},

{id:"sintesi",h:"Síntesi: el Bloc 2 complet",b:[
{p:"El Bloc 2 es tanca amb quatre decisions encadenades: per a qui (destinataris), què es vol aconseguir (objectius), què s’ofereix i com s’ordena (continguts i línies estratègiques) i qui ho gestiona, com se sosté i quina forma jurídica adopta (model de gestió, model de negoci i forma jurídica)."},
{t:"t-resum"},
{p:"El Bloc 3 comença amb l’estructura organitzativa i els recursos (sessió 8), seguida de la planificació i el cronograma (sessió 9), el pla de comunicació (sessió 10), el pressupost (sessió 11) i l’avaluació (sessió 12)."}]}
],

concepts:[
{id:"model-gestio",t:"Model de gestió",cat:"ges",sec:"gestio",d:"Defineix com s’articula institucionalment un projecte o una organització: qui l’impulsa, qui el governa i qui assumeix la responsabilitat.",ex:"Un festival gestionat per un ajuntament (públic) o per una associació cultural (tercer sector).",no:"Com s’obtenen els recursos o quina forma legal s’adopta.",r:["model-negoci","forma-juridica"]},
{id:"gestio-publica",t:"Gestió pública",cat:"ges",sec:"public",d:"L’Administració pública o una entitat del sector públic impulsa el projecte i queda sotmesa a competències, procediments i control públic. Finalitat d’interès general.",ex:"Un servei prestat per un ajuntament.",no:"Qualsevol projecte que rebi diners públics.",r:["mitjans-propis","contractacio-externa"]},
{id:"mitjans-propis",t:"Mitjans propis",cat:"ges",sec:"public",d:"L’Administració assumeix directament l’organització i l’execució amb la seva estructura i els seus recursos.",ex:"Una activitat organitzada i executada pel personal de l’ajuntament.",no:"Contractació externa.",r:["contractacio-externa"]},
{id:"contractacio-externa",t:"Contractació externa",cat:"ges",sec:"public",d:"L’Administració contracta una empresa o professional per executar una prestació concreta, regida per la contractació pública.",ex:"Un ajuntament contracta un servei de fotografia i vídeo.",no:"Mitjans propis.",r:["licitacio","mitjans-propis"]},
{id:"licitacio",t:"Licitació pública",cat:"con",sec:"licitacio",d:"Procediment competitiu en què l’òrgan de contractació defineix una necessitat, fixa condicions i criteris, rep ofertes i adjudica el contracte d’acord amb la normativa.",ex:"Necessitat, plecs, ofertes, adjudicació i execució.",no:"Una compra directa sense procediment.",r:["tipus-contractes","limits-contractes"]},
{id:"tipus-contractes",t:"Tipus de contractes públics",cat:"con",sec:"licitacio",d:"Obres, concessió d’obres, concessió de serveis, subministrament, serveis i contractes mixts. Es regeixen per la Llei 9/2017.",ex:"El lloguer de projectors és un subministrament; la producció és un servei.",no:"Un únic tipus de contracte.",r:["licitacio","limits-contractes"]},
{id:"limits-contractes",t:"Límits econòmics dels contractes",cat:"con",sec:"licitacio",d:"Per sobre de 40.000 € (obres) o 15.000 € (subministraments i serveis), valor estimat, IVA exclòs, cal un procediment de licitació (Llei 9/2017, art. 118).",ex:"Un servei de valor estimat superior a 15.000 € requereix licitació.",no:"Imports amb IVA inclòs.",r:["licitacio","tipus-contractes"]},
{id:"gestio-privada",t:"Gestió privada",cat:"ges",sec:"privat",d:"La iniciativa correspon a persones o organitzacions privades. Decideixen els titulars, socis o òrgans, que assumeixen el risc de l’activitat.",ex:"Una productora SL que rep una subvenció continua sent privada.",no:"Gestió pública pel fet de rebre una subvenció.",r:["tercer-sector","mixt"]},
{id:"tercer-sector",t:"Tercer sector",cat:"ges",sec:"tercer-sector",d:"Organitzacions privades orientades a finalitats socials, culturals, educatives, comunitàries o d’interès general. No distribueixen els resultats entre propietaris o accionistes, però poden fer activitat econòmica.",ex:"Una associació cultural que cobra entrades i contracta personal.",no:"Una entitat sense activitat econòmica.",r:["gestio-privada","associacio"]},
{id:"mixt",t:"Model mixt o col·laboratiu",cat:"ges",sec:"mixt",d:"Agents públics i privats comparteixen de manera estructural la governança, la responsabilitat, els recursos o l’execució, amb normes pactades per escrit.",ex:"Un ajuntament i una entitat cultural amb una comissió conjunta.",no:"Un patrocini o una subvenció puntuals.",r:["gestio-publica","gestio-privada"]},
{id:"model-negoci",t:"Model de negoci",cat:"neg",sec:"negoci",d:"La lògica amb què una organització crea, ofereix valor i obté els recursos per sostenir-se: què ofereix, a qui, qui paga i com es manté.",ex:"Una plataforma amb subscripcions i, en alguns plans, publicitat.",no:"Qui governa l’organització o quina forma jurídica té.",r:["model-gestio","model-hibrid"]},
{id:"ingressos-mercat",t:"Ingressos generats per l’activitat",cat:"fin",sec:"fonts",d:"El mercat paga directament pel producte o servei: venda de productes, serveis i encàrrecs, entrades, quotes, llicències, publicitat, lloguer, comissions, formació i merchandising.",ex:"Entrades, inscripcions i quotes d’un festival.",no:"Subvencions o patrocinis.",r:["financament-public","financament-privat"]},
{id:"financament-public",t:"Finançament públic",cat:"fin",sec:"fonts",d:"Recursos que el projecte obté de l’Administració: subvencions i ajuts (subjectes a normativa i condicions de concessió) i contractes públics (l’Administració paga una prestació).",ex:"Un ajut per produir una pel·lícula; un ajuntament que contracta un vídeo.",no:"Una font de gestió pública.",r:["ingressos-mercat","financament-privat"]},
{id:"financament-privat",t:"Finançament privat",cat:"fin",sec:"fonts",d:"Recursos que el projecte obté d’agents privats: patrocini, mecenatge o donacions, inversió privada, col·laboracions empresarials i aportacions de socis.",ex:"Una marca que aporta 10.000 euros i obté visibilitat.",no:"Ingressos generats per l’activitat.",r:["ingressos-mercat","financament-public"]},
{id:"model-hibrid",t:"Model híbrid o diversificat",cat:"fin",sec:"fonts",d:"Combina ingressos generats per l’activitat, finançament públic i finançament privat. Dependre d’una única font incrementa la vulnerabilitat.",ex:"Un festival que combina entrades, subvenció i patrocini.",no:"Una font única.",r:["ingressos-mercat","model-negoci"]},
{id:"forma-juridica",t:"Forma jurídica",cat:"jur",sec:"forma",d:"Estructura legal que adopta una organització per operar. Es determina per personalitat, responsabilitat, capital, governança, propietat, resultats i fiscalitat.",ex:"Autònom, SL, SA, cooperativa, associació o fundació.",no:"El model de gestió.",r:["model-gestio","autonom"]},
{id:"autonom",t:"Autònom",cat:"jur",sec:"autonom-societats",d:"Persona física que exerceix una activitat econòmica o professional per compte propi. Sense mínim de capital legal ni societat separada; tributació personal.",ex:"Una realitzadora que treballa sola per a diversos clients.",no:"Una societat amb personalitat pròpia.",r:["sl","forma-juridica"]},
{id:"sl",t:"Societat limitada (SL)",cat:"jur",sec:"autonom-societats",d:"Societat mercantil amb personalitat pròpia. Capital en participacions i 1 € de mínim legal. Responsabilitat limitada, com a principi general, a les aportacions.",ex:"Una productora creada per tres socis amb participacions del 40%, 30% i 30%.",no:"Una societat amb accions i 60.000 €.",r:["sa","autonom"]},
{id:"sa",t:"Societat anònima (SA)",cat:"jur",sec:"autonom-societats",d:"Societat mercantil de capital amb personalitat pròpia. Capital en accions i 60.000 € de mínim. Junta general i òrgan d’administració.",ex:"Projectes empresarials de grans dimensions.",no:"Una societat amb participacions i 1 €.",r:["sl"]},
{id:"cooperativa",t:"Cooperativa",cat:"jur",sec:"cooperativa-entitats",d:"Empresa formada per persones que s’associen voluntàriament per treballar conjuntament i gestionar democràticament l’activitat. 2 socis inicialment, 3.000 € de capital mínim. Assemblea general i consell rector.",ex:"Sis professionals que comparteixen propietat, treball i decisions.",no:"Una associació.",r:["associacio","sl"]},
{id:"associacio",t:"Associació",cat:"jur",sec:"cooperativa-entitats",d:"Entitat privada de persones unides per una finalitat comuna lícita. Mínim 3 persones, sense mínim de capital, sense ànim de lucre. Assemblea i òrgan de govern.",ex:"Un grup de persones que crea un festival comunitari.",no:"Una fundació, que neix d’un patrimoni.",r:["fundacio","tercer-sector"]},
{id:"fundacio",t:"Fundació",cat:"jur",sec:"cooperativa-entitats",d:"Entitat amb personalitat pròpia que neix d’un patrimoni afectat a una finalitat d’interès general. Dotació mínima general de 30.000 €. No té socis; òrgan de govern: patronat.",ex:"Una entitat creada amb un patrimoni inicial per difondre l’art audiovisual i governada per un patronat.",no:"Una associació, que neix de persones.",r:["associacio"]}
],

test:[
{id:"s7q01",c:"model-gestio",niv:1,q:"Quina pregunta respon el model de gestió?",o:["Qui impulsa, governa i assumeix la responsabilitat","Com crea valor i obté recursos per sostenir-se","Quina estructura legal adopta per operar","Quin pressupost necessita per executar el projecte"],k:0,e:"El model de gestió defineix com s’articula institucionalment un projecte."},
{id:"s7q02",c:"model-negoci",niv:1,q:"Quina pregunta respon el model de negoci?",o:["Com crea valor i obté els recursos per sostenir-se","Qui impulsa, governa i assumeix la responsabilitat","Quina estructura legal adopta per poder operar","Quin és l’equip que executarà el projecte"],k:0,e:"Respon què ofereix, a qui, qui paga i com es manté."},
{id:"s7q03",c:"forma-juridica",niv:1,q:"Què és la forma jurídica?",o:["L’estructura legal que adopta l’organització per operar","La lògica amb què s’obtenen els recursos per sostenir-se","El conjunt d’agents que governen l’organització","L’origen públic o privat de la iniciativa del projecte"],k:0,e:"És una decisió diferent de la gestió i del negoci."},
{id:"s7q04",c:"model-gestio",niv:1,q:"Quins són els quatre models de gestió?",o:["Públic, privat, tercer sector i mixt o col·laboratiu", "Públic, privat, cooperatiu i autònom individual", "Mercantil, associatiu, fundacional i cooperatiu", "Lucratiu, no lucratiu, mixt i comunitari"],k:0,e:"Són els quatre models de la sessió."},
{id:"s7q05",c:"mitjans-propis",niv:2,q:"Què són els mitjans propis en la gestió pública?",o:["L’Administració assumeix directament l’execució amb la seva estructura","L’Administració contracta una empresa per a una prestació","L’Administració cedeix la titularitat del projecte a una entitat","L’Administració comparteix la governança amb un agent privat"],k:0,e:"S’oposa a la contractació externa."},
{id:"s7q06",c:"contractacio-externa",niv:2,q:"Què implica la contractació externa?",o:["Contractar una empresa o professional per a una prestació concreta","Executar el projecte amb l’estructura de l’Administració","Crear un projecte amb una comissió conjunta pública i privada","Rebre una subvenció sense contraprestació específica"],k:0,e:"És la gestió pública amb contractació regida per la normativa."},
{id:"s7q07",c:"licitacio",niv:2,q:"Amb què comença un procediment de licitació pública?",o:["Amb la definició de la necessitat a cobrir", "Amb la presentació de les ofertes dels licitadors", "Amb l’adjudicació definitiva del contracte", "Amb l’execució del contracte adjudicat"],k:0,e:"Després venen els plecs, les ofertes, l’adjudicació i l’execució."},
{id:"s7q08",c:"tipus-contractes",niv:2,q:"El lloguer de projectors és un contracte de…",o:["Subministrament","Serveis","Obres","Concessió de serveis"],k:0,e:"El subministrament és compra o lloguer de productes o béns."},
{id:"s7q09",c:"tipus-contractes",niv:2,q:"La direcció artística és un contracte de…",o:["Serveis","Subministrament","Obres","Concessió d’obres"],k:0,e:"Els serveis són prestació d’una activitat o resultat."},
{id:"s7q12",c:"gestio-privada",niv:2,q:"Una productora SL rep una subvenció. Quin és el seu model de gestió?",o:["Privat: la font de finançament no determina el model","Públic, perquè rep diners de l’Administració","Mixt, perquè té finançament públic i privat","Tercer sector, perquè rep una aportació externa"],k:0,e:"La font de finançament no determina per si sola el model de gestió."},
{id:"s7q13",c:"tercer-sector",niv:2,q:"Què pot fer una entitat del tercer sector?",o:["Activitat econòmica: cobrar entrades i contractar personal", "Repartir els resultats entre propietaris o accionistes", "Actuar amb competències públiques pròpies", "Prescindir de qualsevol òrgan de govern"],k:0,e:"El que no fa és distribuir els resultats entre propietaris."},
{id:"s7q14",c:"mixt",niv:2,q:"Quin és el tret del model mixt o col·laboratiu?",o:["Governança, responsabilitat, recursos o execució compartits de manera estructural","Una aportació econòmica puntual d’un patrocinador a un projecte públic","Un contracte de serveis entre l’Administració i una empresa privada","La cessió temporal d’un espai públic a una entitat per fer una activitat"],k:0,e:"La col·laboració és organitzada i estable, amb normes pactades."},
{id:"s7q15",c:"financament-public",niv:2,q:"Quina és una font de finançament públic?",o:["Subvencions i ajuts, o contractes públics","Patrocini, mecenatge i donacions d’empreses","Entrades, inscripcions i venda de productes","Aportacions dels socis de l’organització"],k:0,e:"El finançament públic són subvencions i contractes."},
{id:"s7q16",c:"financament-privat",niv:2,q:"Què és un patrocini?",o:["Una aportació a canvi de retorn de comunicació o visibilitat","Un suport econòmic basat en la filantropia, sense retorn","Una aportació que espera una participació o un retorn econòmic","Una aportació dels membres de la mateixa organització"],k:0,e:"El mecenatge és el basat en la filantropia."},
{id:"s7q17",c:"financament-privat",niv:2,q:"Una empresa deixa gratuïtament dos vehicles per a una producció. Quina font és?",o:["Una col·laboració empresarial en espècie","Un ingrés de mercat per lloguer","Una subvenció d’una administració","Una aportació de socis de l’entitat"],k:0,e:"És finançament privat en espècie."},
{id:"s7q51",c:"ingressos-mercat",niv:2,q:"Quina és una font d’ingressos generats per l’activitat?",o:["Entrades i inscripcions","Una subvenció","Un patrocini","Una aportació de socis"],k:0,e:"El mercat paga directament pel producte o servei."},
{id:"s7h01",c:"limits-contractes",niv:2,q:"Què implica superar els límits de la contractació menor?",o:["Cal seguir un procediment de licitació pública", "El contracte es pot adjudicar directament", "El contracte deixa d’estar sotmès a la normativa", "L’Administració l’ha d’executar amb mitjans propis"],k:0,e:"Per sobre d’aquests límits no es pot contractar de manera directa."},
{id:"s7h02",c:"cooperativa",niv:1,q:"Quina forma jurídica gestiona democràticament l’activitat amb assemblea general i consell rector?",o:["La cooperativa","La fundació","La societat anònima","L’autònom"],k:0,e:"La cooperativa té propietat i govern compartits pels socis."},
{id:"s7n01",c:"gestio-publica",niv:1,q:"Què caracteritza la gestió pública d’un projecte?",o:["L’impulsa el sector públic i se sotmet a procediments i control públic", "L’impulsa una empresa privada que rep una subvenció", "La comparteixen de manera estructural agents públics i privats", "No persegueix cap finalitat d’interès general"],k:0,e:"Rebre diners públics no converteix un projecte en gestió pública."},
{id:"s7n02",c:"model-hibrid",niv:1,q:"Què combina un model híbrid o diversificat?",o:["Ingressos generats per l’activitat, finançament públic i finançament privat", "Només subvencions de diferents administracions públiques", "Només els ingressos que genera la venda d’entrades", "Només les aportacions dels socis fundadors de l’entitat"],k:0,e:"Dependre d’una única font incrementa la vulnerabilitat."},
{id:"s7n03",c:"autonom",niv:1,q:"Què és un autònom?",o:["Una persona física que exerceix una activitat per compte propi", "Una societat mercantil amb personalitat pròpia", "Una entitat sense ànim de lucre amb assemblea de socis", "Una entitat que neix d’un patrimoni"],k:0,e:"No hi ha societat separada ni mínim de capital legal."},
{id:"s7n04",c:"sl",niv:1,q:"Com es divideix el capital d’una societat limitada?",o:["En participacions", "En accions", "En quotes de socis", "En aportacions al patrimoni"],k:0,e:"La societat anònima, en canvi, divideix el capital en accions."},
{id:"s7n05",c:"sa",niv:1,q:"Quins són els òrgans d’una societat anònima?",o:["La junta general i l’òrgan d’administració", "L’assemblea i el consell rector", "El patronat", "L’assemblea i l’òrgan de govern"],k:0,e:"És una societat mercantil de capital, amb el capital dividit en accions."},
{id:"s7n06",c:"associacio",niv:1,q:"Què defineix una associació?",o:["Un grup de persones unides per una finalitat comuna lícita", "Un patrimoni destinat a una finalitat d’interès general", "Un capital social dividit entre diversos socis", "Una persona física que treballa per compte propi"],k:0,e:"No té ànim de lucre i es governa per assemblea."},
{id:"s7n07",c:"fundacio",niv:1,q:"Què defineix una fundació?",o:["Neix d’un patrimoni afectat a una finalitat d’interès general", "Neix d’un grup de persones amb una finalitat comuna lícita", "Reparteix els beneficis obtinguts entre els seus socis", "És una persona física que treballa per compte propi"],k:0,e:"No té socis i el seu òrgan de govern és el patronat."}
]};
SS[7]=S;
})(window.SESS);
