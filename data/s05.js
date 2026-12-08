(function(SS){
var S={n:5,bloc:"Bloc 2",title:"Objectius i previsió d’avaluació",
lead:"Què volem aconseguir i com preveiem comprovar-ho?",
cats:{fin:"De la finalitat a l’objectiu",obj:"Formular objectius",res:"Resultats esperats",ind:"Indicadors i metes",ava:"Previsió d’avaluació"},

taules:[
{id:"t-tres",h:"Finalitat, objectiu i activitat",cols:["Peça","Què expressa","Exemple"],rows:[
["Finalitat","El per a què existeix el projecte: el sentit general i la contribució última. És àmplia, estable i orientadora.","Afavorir l’accés a la cultura audiovisual contemporània."],
["Objectiu","El canvi o assoliment que el projecte vol aconseguir en un termini determinat.","Ampliar la participació de centres educatius en les sessions escolars."],
["Activitat","Allò que fem. No descriu el que volem aconseguir, sinó el que executem.","Organitzar 10 tallers d’animació."]]},
{id:"t-act-obj",h:"Activitat o objectiu",cols:["Activitat (què fem)","Objectiu (què volem aconseguir)"],rows:[
["Organitzar 10 tallers d’animació.","Incrementar les oportunitats de formació pràctica del talent emergent."],
["Publicar vídeos a Instagram.","Millorar el reconeixement del projecte entre un segment destinatari."]]},
{id:"t-og-oe",h:"Objectiu general i objectius específics",cols:["","Objectiu general (OG)","Objectius específics (OE)"],rows:[
["Què expressa","El principal canvi o assoliment global.","Assoliments concrets que desglossen l’OG."],
["Quants","Normalment un de sol.","Entre 2 i 5 per a cada objectiu general."],
["D’on deriva","De la finalitat i de la diagnosi.","De l’OG: cada OE desenvolupa una dimensió del canvi global."],
["A qui s’adreça","Al destinatari principal.","Al destinatari i a un àmbit concret."],
["Característica","Expressa un únic propòsit global, sense dividir-se en parts.","Observable i avaluable; tindrà resultats i indicadors associats."]]},
{id:"t-formula",h:"La fórmula de redacció",cols:["","Fórmula","Exemple"],rows:[
["Objectiu general","Infinitiu + canvi principal + destinatari + context.","Ampliar l’accés a l’oferta cultural de les poblacions rurals en municipis amb poca oferta estable."],
["Objectiu específic","Infinitiu + assoliment concret + destinatari + àmbit concret.","Incrementar la participació de residents que habitualment no accedeixen a l’oferta en les activitats del projecte."]]},
{id:"t-verbs-og",h:"Verbs per a l’objectiu general",cols:["Verb","Possibles canvis globals","Context"],rows:[
["Ampliar o afavorir","L’accés, la participació cultural.","Territoris amb poca oferta, nous públics."],
["Impulsar o reforçar","El talent, la vinculació, la comunitat.","Sector audiovisual, aficionats, comunitats."],
["Apropar o diversificar","La cultura, l’oferta, els públics.","Fora dels circuits habituals, territori."],
["Millorar o consolidar","L’accés, l’experiència, una oferta.","Usuaris, sector o mercat determinat."],
["Promoure o generar","Creació, sensibilització, oportunitats.","Ciutadania, creadors, professionals."]]},
{id:"t-verbs-oe",h:"Verbs per als objectius específics",cols:["Verb","Què concretem","Exemples aplicables"],rows:[
["Incrementar o augmentar","Participació, assistència, notorietat.","Participació de públic jove, abast d’un canal de difusió."],
["Captar o fidelitzar","Nous públics, clients, usuaris.","Nous clients per a l’empresa d’esdeveniments."],
["Facilitar o incorporar","Accés, participació, nous perfils.","Accés a l’oferta cultural en municipis petits."],
["Potenciar o connectar","Visibilitat, projecció, xarxa.","Cineastes emergents amb professionals."],
["Diversificar o afavorir","Oferta, continguts, vinculació.","Programació, comunitat local."],
["Sensibilitzar o mobilitzar","Sobre una causa, públic, recursos.","Una causa social."]]},
{id:"t-errors",h:"Errors habituals en formular objectius",cols:["Error","Per què és un problema"],rows:[
["Formular activitats com si fossin objectius","Es confon el mitjà amb el fi."],
["Objectius massa amplis o impossibles d’observar","Si no es pot comprovar, no és útil."],
["No identificar destinatari o context","Un objectiu sense destinatari és una declaració de principis."],
["Formular massa objectius i perdre prioritat","Quan tot és prioritari, res ho és."],
["Objectius incompatibles amb recursos i calendari","Han de ser assolibles en el termini real del projecte."],
["Utilitzar només l’assistència com a evidència d’èxit","Comptar caps no mesura l’impacte real del projecte."]]},
{id:"t-obj-res",h:"Objectiu i resultat esperat",cols:["","Objectiu","Resultat esperat"],rows:[
["Què és","El canvi que volem produir.","Una situació observable que hauríem de trobar si el canvi s’ha produït."],
["Exemple","Millorar la participació d’estudiants en espais professionals.","Els estudiants inscrits participen en activitats professionals i valoren que han conegut oportunitats de desenvolupament real."]]},
{id:"t-ind",h:"Indicadors quantitatius i qualitatius",cols:["Indicadors quantitatius","Indicadors qualitatius"],rows:[
["Nombre d’assistents o inscripcions","Valoració i satisfacció dels participants"],
["Nombre de centres participants","Aprenentatge percebut"],
["Visites al web o perfils digitals","Qualitat de la participació"],
["Taxa de repetició o d’abandonament","Relats dels destinataris"],
["Percentatge de nous públics","Observació de processos o dinàmiques"]]},
{id:"t-meta",h:"Indicador i meta",cols:["Indicador (què observem)","Meta (quin valor esperem assolir)"],rows:[
["Nombre de centres participants.","Arribar a 20 centres participants."],
["Valoració mitjana del dossier.","Obtenir una valoració igual o superior a 8/10."],
["Percentatge de participants que repeteixen.","Assolir un 30% de repetició."]]},
{id:"t-proc-res",h:"Indicadors de procés i de resultat",cols:["","Indicadors de procés","Indicadors de resultat"],rows:[
["Què indiquen","Com s’ha desenvolupat el projecte: si s’han executat les accions previstes, en quin termini, amb quin abast i amb quina qualitat de gestió.","Si s’ha produït el canvi o la situació esperada: si el destinatari ha canviat, après, participat, millorat o assolit alguna cosa gràcies al projecte."]]},
{id:"t-prev",h:"Els quatre elements de la previsió d’avaluació",cols:["Element","Pregunta","Exemple"],rows:[
["Objectiu","Què volem aconseguir?","Augmentar la participació de públic jove."],
["Resultat esperat","Què esperem que passi?","Major presència de públic jove."],
["Indicador","Com ho podrem comprovar?","Percentatge de públic jove assistent."],
["Font o instrument","D’on traurem la informació?","Dades d’inscripció o venda d’entrades."]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Finalitat","Per a què existeix el projecte?"],
["Objectiu general i específics","Quin canvi volem produir i en quines dimensions?"],
["Activitat","Què farem?"],
["Resultat esperat","Què esperem observar si l’objectiu s’assoleix?"],
["Indicador i meta","Què observarem i quin valor esperem assolir?"],
["Font o instrument","D’on obtindrem l’evidència?"]]}
],

objectius:[
"Diferenciar finalitat, objectiu, activitat, resultat i indicadors.",
"Formular objectius generals i específics amb la fórmula adequada.",
"Entendre resultats esperats, indicadors i metes per a cada objectiu.",
"Començar a treballar la previsió d’avaluació amb els objectius: planificar des d’ara com s’observarà si el projecte avança."],

estudia:[
{id:"lloc",h:"De la diagnosi i els destinataris als objectius",b:[
{p:"A la sessió 4 es va definir per a qui es dissenya el projecte. Ara s’estableix què es vol aconseguir amb aquests destinataris. Cada fase de la definició del projecte s’encadena amb la següent: es parteix de la realitat, s’identifica a qui s’adreça el projecte i, finalment, es concreta on es vol arribar."},
{cad:{h:"La seqüència fins ara",passos:[["Diagnosi","La realitat sobre la qual actuem"],["Destinataris","Per a qui dissenyem el projecte"],["Objectius","Què volem aconseguir"]]}},
{p:"La sessió construeix la columna vertebral d’un projecte ben formulat: saber on es vol arribar. Una idea ho resumeix: l’avaluació no comença al final. Amb la formulació dels objectius comença a treballar-se la previsió d’avaluació."},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"finalitat-objectiu",h:"Finalitat, objectiu i activitat",b:[
{p:"Abans de definir objectius cal tenir clara la [[finalitat]]. Marca el sentit general del projecte i expressa el valor o la contribució que vol generar. No és un objectiu ni una activitat: és el per a què existeix el projecte. És àmplia, no concreta resultats observables ni activitats, és estable (no canvia a cada edició o fase) i orienta les decisions estratègiques."},
{p:"Un [[objectiu]] expressa allò que el projecte vol aconseguir en un període determinat, en coherència amb la diagnosi, la finalitat i els destinataris. És la declaració del canvi que es vol produir. Orienta decisions, ajuda a triar entre opcions i a prioritzar recursos, i permet comprovar la direcció: indica si es va pel bon camí o cal corregir el rumb. No és una tasca, perquè no descriu allò que es fa sinó allò que es vol aconseguir."},
{t:"t-tres"},
{impl:"La confusió entre finalitat i objectiu és un dels errors més habituals. Totes dues peces són necessàries, però ocupen llocs diferents en la jerarquia del projecte."},
{p:"Una [[activitat]] descriu què es fa. Un objectiu descriu què es vol aconseguir gràcies al que es fa."},
{t:"t-act-obj"},
{p:"Aquest és un error recurrent: presentar les activitats com si fossin objectius. «Organitzar 10 tallers» o «publicar vídeos» són activitats planificades. La pregunta correcta és què es vol aconseguir gràcies a aquestes accions."}]},

{id:"general-especifics",h:"Objectiu general i objectius específics",b:[
{p:"L’[[objectiu-general|objectiu general]] expressa el principal canvi o assoliment global del projecte. Normalment n’hi ha un de sol. Ha de derivar de la finalitat i de la diagnosi, referir-se al destinatari principal i expressar un únic propòsit global: no es divideix en parts, sinó que orienta el conjunt del projecte."},
{p:"Els [[objectiu-especific|objectius específics]] desglossen l’objectiu general en assoliments concrets que el projecte ha de produir. Cada un desenvolupa una dimensió concreta del canvi global, comença amb un verb en infinitiu, expressa un sol assoliment de forma activa i directa, ha de ser observable i avaluable, i tindrà associats resultats i indicadors."},
{t:"t-og-oe"},
{impl:"Un únic objectiu general es desplega en diversos objectius específics que cobreixen dimensions complementàries del canvi buscat."}]},

{id:"formula",h:"Com es redacten: la fórmula i els verbs",b:[
{p:"Una bona formulació segueix una estructura clara. La [[formula-objectiu|fórmula]] ajuda a evitar ambigüitats, assegura que l’objectiu orienti decisions i permet l’avaluació posterior."},
{t:"t-formula"},
{p:"La tria del verb és fonamental: determina el tipus de canvi que el projecte vol produir. Els verbs de l’objectiu general apunten a un canvi global; els dels objectius específics han de concretar què ha de passar perquè es pugui assolir l’objectiu general, i determinen el tipus d’assoliment esperat i el nivell de concreció."},
{t:"t-verbs-og"},
{t:"t-verbs-oe"}]},

{id:"jerarquia",h:"La jerarquia de formulació",b:[
{p:"Totes les peces del projecte han d’encaixar en una [[jerarquia|cadena de coherència]]: finalitat, objectiu general, objectius específics, resultats i indicadors. Quan una peça no encaixa amb les anteriors, el projecte perd solidesa i la seva avaluació posterior resulta impossible o poc significativa. Els objectius específics han de poder-se vincular directament al destinatari i a la diagnosi; si no és possible, cal revisar la formulació."},
{p:"Cada objectiu obre després línies estratègiques, continguts i accions concretes, que es treballen a la sessió 6."}]},

{id:"errors",h:"Errors habituals en objectius",b:[
{p:"Conèixer els [[errors-objectius|errors més freqüents]] és tan important com conèixer les bones pràctiques."},
{t:"t-errors"}]},

{id:"resultats",h:"Resultats esperats",b:[
{p:"Un [[resultat-esperat|resultat esperat]] descriu una situació observable que s’hauria de trobar si l’objectiu s’assoleix. Tradueix el canvi abstracte de l’objectiu en evidència concreta i és el pont entre la formulació del projecte i la seva avaluació. No tots els resultats es mesuren amb números: pot ser quantitatiu, qualitatiu o mixt, i la qualitat de la participació també compta. Ha de ser coherent amb el termini i els recursos disponibles."},
{t:"t-obj-res"},
{p:"La cadena objectiu, resultat i [[evidencia|evidència]] és el nucli de qualsevol previsió d’avaluació. Sense evidències concretes no se sap si el projecte ha funcionat o ha tingut sort. No n’hi ha prou amb executar activitats: cal observar què passa amb els destinataris."}]},

{id:"indicadors",h:"Indicadors i metes",b:[
{p:"Un [[indicador]] és una variable o evidència que permet observar o mesurar l’evolució d’un objectiu o d’un resultat. Els projectes culturals necessiten combinar [[ind-quantitatiu|indicadors quantitatius]] i [[ind-qualitatiu|qualitatius]]: els números expliquen què passa; la qualitat ajuda a entendre com i per què. Tots dos aporten informació complementària i necessària."},
{t:"t-ind"},
{p:"La [[meta]] és el valor concret que s’espera assolir en un indicador. L’indicador és la variable que s’observa; la meta, el valor esperat. No sempre hi ha base per fixar una meta, però quan n’hi ha, cal expressar-la clarament i de forma defensable."},
{t:"t-meta"},
{p:"En avaluació també es distingeix entre [[ind-proces|indicadors de procés]], que mesuren com s’ha dut a terme el projecte, i [[ind-resultat|indicadors de resultat]], que mesuren si ha produït el canvi esperat."},
{t:"t-proc-res"}]},

{id:"previsio",h:"La previsió d’avaluació",b:[
{p:"L’avaluació no comença quan el projecte s’acaba: amb els objectius comença a treballar-se la previsió d’avaluació, perquè s’avalua des del moment en què es decideix què es vol aconseguir. Si es formula un objectiu, cal preguntar-se des del principi com se sabrà si s’ha assolit. Per això objectius i avaluació es dissenyen conjuntament."},
{cad:{h:"Del plantejament a l’avaluació final",passos:[["Objectiu","Què volem aconseguir?"],["Previsió d’avaluació","Com podrem saber si ho hem aconseguit?"],["Avaluació final","Què hem aconseguit realment?"]]}},
{p:"La [[previsio-avaluacio|previsió d’avaluació]] recull quatre elements per a cada objectiu: l’objectiu, el resultat esperat, l’indicador i la [[font-instrument|font o instrument]] d’on s’obtindrà la informació."},
{t:"t-prev"},
{impl:"La previsió es fa ara. Al final del projecte es comprovarà què ha passat realment."}]},

{id:"sintesi",h:"Síntesi i connexions amb altres sessions",b:[
{p:"Els objectius són la segona gran decisió del Bloc 2: concreten el canvi que es vol produir en els destinataris definits a la sessió 4. La finalitat dona el sentit, l’objectiu general el canvi global, els específics les dimensions, els resultats les situacions observables i els indicadors el que s’observarà."},
{t:"t-resum"},
{p:"La connexió amb altres sessions és directa. La diagnosi (sessió 3) i els destinataris (sessió 4) fonamenten els objectius. Els objectius condicionen els continguts i les línies estratègiques (sessió 6) i són la base de l’avaluació, que es tornarà a treballar a la sessió 12."}]}
],

concepts:[
{id:"finalitat",t:"Finalitat",cat:"fin",sec:"finalitat-objectiu",ref:2,d:"El per a què existeix el projecte. Marca el sentit general i la contribució que vol generar. És àmplia, estable i orientadora.",ex:"Afavorir l’accés a la cultura audiovisual contemporània.",no:"Un objectiu o una activitat.",r:["objectiu","jerarquia"]},
{id:"objectiu",t:"Objectiu",cat:"fin",sec:"finalitat-objectiu",d:"Allò que el projecte vol aconseguir en un període determinat, en coherència amb la diagnosi, la finalitat i els destinataris. Declaració del canvi que es vol produir.",ex:"Ampliar la participació de centres educatius en les sessions escolars.",no:"Una tasca o una activitat.",r:["finalitat","activitat"]},
{id:"activitat",t:"Activitat",cat:"fin",sec:"finalitat-objectiu",d:"Acció o intervenció planificada que el projecte duu a terme: descriu què fem. És el mitjà, no el resultat. Se’n valora l’execució amb indicadors de procés: si s’ha fet el previst, en quin termini, amb quin abast i amb quina qualitat de gestió.",ex:"Organitzar 10 tallers d’animació, publicar vídeos a Instagram, produir tres curtmetratges o assistir a cinc mercats.",no:"Un objectiu, que és el canvi que s’espera gràcies a les activitats.",r:["objectiu","ind-proces"]},
{id:"objectiu-general",t:"Objectiu general",cat:"obj",sec:"general-especifics",d:"El principal canvi o assoliment global del projecte. Normalment n’hi ha un de sol, deriva de la finalitat i la diagnosi i es refereix al destinatari principal.",ex:"Ampliar l’accés a l’oferta cultural de la població d’un territori amb poca oferta.",no:"Un conjunt d’assoliments concrets.",r:["objectiu-especific","formula-objectiu"]},
{id:"objectiu-especific",t:"Objectiu específic",cat:"obj",sec:"general-especifics",d:"Assoliment concret que desglossa l’objectiu general. Desenvolupa una dimensió del canvi global i és observable i avaluable. Se’n formulen entre 2 i 5 per a cada objectiu general.",ex:"Incrementar la participació de residents que habitualment no accedeixen a l’oferta.",no:"Una activitat, que descriu què es fa i no el canvi.",r:["objectiu-general","resultat-esperat"]},
{id:"formula-objectiu",t:"Fórmula de redacció",cat:"obj",sec:"formula",d:"Estructura per redactar objectius: infinitiu, canvi o assoliment, destinatari i context o àmbit concret.",ex:"Ampliar (verb) l’accés a l’oferta cultural (canvi) de la població rural (destinatari) en municipis amb poca oferta (context).",no:"Una descripció d’accions.",r:["objectiu-general","objectiu-especific"]},
{id:"jerarquia",t:"Jerarquia de formulació",cat:"obj",sec:"jerarquia",d:"Cadena de coherència: finalitat, objectiu general, objectius específics, resultats i indicadors. Quan una peça no encaixa amb les anteriors, l’avaluació resulta impossible o poc significativa.",ex:"Una finalitat d’accés a la cultura que es concreta en un objectiu general, objectius específics, resultats i indicadors coherents.",no:"Una llista d’elements independents.",r:["finalitat","objectiu-general"]},
{id:"errors-objectius",t:"Errors habituals en objectius",cat:"obj",sec:"errors",d:"Errors freqüents en formular objectius: presentar activitats com a objectius, fer-los massa amplis, no indicar el destinatari, formular-ne massa, fixar-ne d’incompatibles amb els recursos o limitar-los a l’assistència.",ex:"«Organitzar 10 tallers» presentat com a objectiu.",no:"Detalls formals menors.",r:["activitat","objectiu"]},
{id:"resultat-esperat",t:"Resultat esperat",cat:"res",sec:"resultats",d:"Situació observable que s’hauria de trobar si l’objectiu s’assoleix. Pont entre la formulació i l’avaluació. Pot ser quantitatiu, qualitatiu o mixt.",ex:"Major presència de públic jove.",no:"L’objectiu, que expressa el canvi.",r:["objectiu","evidencia"]},
{id:"evidencia",t:"Evidència",cat:"res",sec:"resultats",d:"Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït. Ha de poder-se observar o verificar.",ex:"Contactes generats o col·laboracions sorgides durant el projecte.",no:"Una opinió sense contrast.",r:["resultat-esperat","indicador"]},
{id:"indicador",t:"Indicador",cat:"ind",sec:"indicadors",d:"Variable o evidència que permet observar o mesurar l’evolució d’un objectiu o d’un resultat.",ex:"Percentatge de públic jove assistent.",no:"La meta, que és el valor que s’espera assolir en l’indicador.",r:["meta","ind-quantitatiu"]},
{id:"ind-quantitatiu",t:"Indicador quantitatiu",cat:"ind",sec:"indicadors",d:"Indicador que s’expressa amb números i explica què passa. Prové de dades que es poden comptar, com assistents, inscripcions o taxes.",ex:"Nombre d’assistents o inscripcions, taxa de repetició.",no:"Indicador qualitatiu.",r:["ind-qualitatiu"]},
{id:"ind-qualitatiu",t:"Indicador qualitatiu",cat:"ind",sec:"indicadors",d:"Indicador que recull qualitats, percepcions o processos. No compta quantes coses passen: ajuda a entendre com i per què.",ex:"Valoració i satisfacció, aprenentatge percebut, relats dels destinataris.",no:"Un indicador sense valor.",r:["ind-quantitatiu"]},
{id:"meta",t:"Meta",cat:"ind",sec:"indicadors",d:"Valor concret que s’espera assolir en un indicador. No sempre hi ha base per fixar-la, però quan n’hi ha cal expressar-la clarament i de forma defensable.",ex:"Arribar a 20 centres participants.",no:"L’indicador, que és la variable que s’observa.",r:["indicador"]},
{id:"ind-proces",t:"Indicador de procés",cat:"ind",sec:"indicadors",d:"Indica com s’ha desenvolupat el projecte: si s’han executat les accions previstes, en quin termini, amb quin abast i amb quina qualitat de gestió.",ex:"Accions executades respecte de les previstes.",no:"Indicador de resultat.",r:["ind-resultat"]},
{id:"ind-resultat",t:"Indicador de resultat",cat:"ind",sec:"indicadors",d:"Indica si s’ha produït el canvi o la situació esperada: si el destinatari ha canviat, après, participat, millorat o assolit alguna cosa gràcies al projecte.",ex:"Percentatge de participants que declaren haver après.",no:"Indicador de procés.",r:["ind-proces"]},
{id:"previsio-avaluacio",t:"Previsió d’avaluació",cat:"ava",sec:"previsio",d:"Plantejament, des de la formulació, de com es podrà saber si s’ha assolit l’objectiu: objectiu, resultat esperat, indicador i font o instrument.",ex:"Objectiu: augmentar la participació de públic jove; indicador: percentatge de públic jove assistent.",no:"L’avaluació final.",r:["resultat-esperat","font-instrument"]},
{id:"font-instrument",t:"Font o instrument",cat:"ava",sec:"previsio",d:"Lloc o mitjà d’on s’obté la informació per comprovar un indicador. Es defineix des de la formulació de l’objectiu, perquè sense font l’indicador no es pot verificar.",ex:"Dades d’inscripció o venda d’entrades.",no:"L’indicador mateix.",r:["indicador","previsio-avaluacio"]}
],

test:[
{id:"s5q01",c:"finalitat",niv:1,q:"Què expressa la finalitat d’un projecte?",o:["El per a què existeix el projecte, amb sentit general i estable","El canvi concret que s’espera assolir en un termini determinat","El conjunt d’accions que s’executaran durant cada edició","El valor que s’espera assolir en cada indicador definit"],k:0,e:"La finalitat és el per a què existeix el projecte; és àmplia, estable i orientadora."},
{id:"s5q02",c:"objectiu",niv:1,q:"Què és un objectiu?",o:["Allò que el projecte vol aconseguir en un període determinat","Allò que el projecte fa per arribar fins als destinataris","El motiu general pel qual existeix el projecte a llarg termini","El valor concret que s’espera obtenir en una variable"],k:0,e:"L’objectiu declara el canvi que es vol produir, coherent amb la diagnosi, la finalitat i els destinataris."},
{id:"s5q03",c:"activitat",niv:1,q:"Quina afirmació descriu millor una activitat?",o:["Descriu allò que es fa per aconseguir un objectiu","Descriu el canvi que es vol produir en els destinataris","Descriu el sentit general que té el projecte per al territori","Descriu la situació observable que hauria de trobar-se"],k:0,e:"Una activitat descriu què es fa; l’objectiu, què es vol aconseguir gràcies al que es fa."},
{id:"s5q04",c:"resultat-esperat",niv:1,q:"Què és un resultat esperat?",o:["Una situació observable que s’ha de trobar si l’objectiu s’assoleix","Una acció que s’ha de dur a terme per aconseguir l’objectiu","Una xifra fixada abans de començar l’execució del projecte","Una frase que resumeix el sentit general del projecte"],k:0,e:"El resultat esperat tradueix el canvi abstracte de l’objectiu en evidència concreta."},
{id:"s5q05",c:"indicador",niv:1,q:"Què és un indicador?",o:["Una variable o evidència que permet observar l’evolució d’un objectiu","El valor concret que s’espera assolir en una variable","El document on es recullen les activitats d’una edició","La situació final que s’espera trobar en els destinataris"],k:0,e:"L’indicador és la variable que s’observa; la meta és el valor esperat."},
{id:"s5q06",c:"finalitat",niv:2,q:"Quina formulació és una finalitat?",o:["Afavorir l’accés a la cultura audiovisual contemporània","Organitzar deu tallers d’animació per a joves del territori","Ampliar la participació de centres educatius en sessions","Arribar a vint centres participants en les sessions escolars"],k:0,e:"És àmplia i expressa el per a què del projecte."},
{id:"s5q07",c:"activitat",niv:2,q:"Quina formulació és una activitat?",o:["Publicar vídeos a Instagram","Millorar el reconeixement del projecte entre els destinataris","Afavorir l’accés a la cultura audiovisual contemporània","Obtenir una valoració mitjana igual o superior a 8"],k:0,e:"Descriu una acció, no el canvi que es vol aconseguir."},
{id:"s5q08",c:"objectiu-general",niv:2,q:"Quina característica té l’objectiu general?",o:["Expressa un únic propòsit global i es refereix al destinatari principal","Se subdivideix en parts perquè cada part tingui el seu indicador","Descriu les accions que se segueixen en cada fase del projecte","Pot prescindir de la diagnosi si la finalitat està ben definida"],k:0,e:"L’OG no es divideix en parts: orienta el conjunt del projecte i deriva de la finalitat i la diagnosi."},
{id:"s5q09",c:"objectiu-especific",niv:2,q:"Quants objectius específics es formulen per a cada objectiu general?",o:["Entre 2 i 5","Un de sol, per no perdre el focus","Un per cada activitat prevista","Tants com siguin necessaris, sense límit fixat"],k:0,e:"Es formulen entre 2 i 5, cada un amb una dimensió del canvi global."},
{id:"s5q10",c:"formula-objectiu",niv:2,q:"Quina estructura té la fórmula de l’objectiu general?",o:["Infinitiu, canvi principal, destinatari i context","Substantiu, activitat concreta, termini i pressupost","Infinitiu, acció, calendari i responsable d’execució","Verb conjugat, resultat esperat, indicador i meta"],k:0,e:"La fórmula és infinitiu + canvi + destinatari + context."},
{id:"s5q11",c:"formula-objectiu",niv:2,q:"Amb quina categoria gramatical comença un objectiu?",o:["Un verb en infinitiu","Un substantiu abstracte","Un verb en futur simple","Un adjectiu qualificatiu"],k:0,e:"Els objectius comencen amb verb en infinitiu."},
{id:"s5q12",c:"ind-quantitatiu",niv:2,q:"Quin és un indicador quantitatiu?",o:["Percentatge de nous públics","Aprenentatge percebut pels participants","Relats dels destinataris sobre l’experiència","Observació de processos o dinàmiques"],k:0,e:"S’expressa amb un percentatge."},
{id:"s5q13",c:"ind-qualitatiu",niv:2,q:"Quin és un indicador qualitatiu?",o:["Qualitat de la participació","Visites al web o perfils digitals","Nombre de centres participants","Taxa de repetició o d’abandonament"],k:0,e:"Recull una qualitat, no una xifra."},
{id:"s5q14",c:"meta",niv:2,q:"«Arribar a 20 centres participants» és…",o:["Una meta sobre l’indicador nombre de centres participants","Un objectiu general perquè expressa una voluntat","Una activitat perquè descriu una acció planificada","Una finalitat perquè fixa una direcció estable"],k:0,e:"La meta és el valor concret que s’espera assolir en un indicador."},
{id:"s5q15",c:"font-instrument",niv:2,q:"Què és una font o instrument en la previsió d’avaluació?",o:["El lloc o mitjà d’on s’obté la informació d’un indicador","El valor que es fixa com a meta en un indicador","La situació observable que es vol trobar al final","L’activitat que genera el canvi en els destinataris"],k:0,e:"Per exemple, dades d’inscripció, enquestes o analítica digital."},
{id:"s5g01",c:"objectiu",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Objectiu»?",o:["Allò que el projecte vol aconseguir en un període determinat, en coherència amb la diagnosi, la finalitat i els destinataris","Indica si s’ha produït el canvi o la situació esperada: si el destinatari ha canviat, après, participat, millorat o assolit alguna cosa gràcies al projecte","Indica com s’ha desenvolupat el projecte: si s’han executat les accions previstes, en quin termini, amb quin abast i amb quina qualitat de gestió","Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït"],k:0,e:"«Objectiu»: Allò que el projecte vol aconseguir en un període determinat, en coherència amb la diagnosi, la finalitat i els destinataris. Declaració del canvi que es vol produir."},
{id:"s5g02",c:"activitat",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Activitat»?",o:["Acció o intervenció planificada que el projecte duu a terme: descriu què fem","Cadena de coherència: finalitat, objectiu general, objectius específics, resultats i indicadors","Situació observable que s’hauria de trobar si l’objectiu s’assoleix","Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït"],k:0,e:"«Activitat»: Acció o intervenció planificada que el projecte duu a terme: descriu què fem. És el mitjà, no el resultat. Se’n valora l’execució amb indicadors de procés: si s’ha fet el previst, en quin termini, amb quin abast i amb quina qualitat de gestió."},
{id:"s5g03",c:"objectiu-general",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Objectiu general»?",o:["El principal canvi o assoliment global del projecte","Indicador que recull qualitats, percepcions o processos","Lloc o mitjà d’on s’obté la informació per comprovar un indicador","Indicador que s’expressa amb números i explica què passa"],k:0,e:"«Objectiu general»: El principal canvi o assoliment global del projecte. Normalment n’hi ha un de sol, deriva de la finalitat i la diagnosi i es refereix al destinatari principal."},
{id:"s5g04",c:"objectiu-especific",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Objectiu específic»?",o:["Assoliment concret que desglossa l’objectiu general","Lloc o mitjà d’on s’obté la informació per comprovar un indicador","Valor concret que s’espera assolir en un indicador","Indicador que s’expressa amb números i explica què passa"],k:0,e:"«Objectiu específic»: Assoliment concret que desglossa l’objectiu general. Desenvolupa una dimensió del canvi global i és observable i avaluable. Se’n formulen entre 2 i 5 per a cada objectiu general."},
{id:"s5g05",c:"formula-objectiu",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Fórmula de redacció»?",o:["Estructura per redactar objectius: infinitiu, canvi o assoliment, destinatari i context o àmbit concret","Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït","Allò que el projecte vol aconseguir en un període determinat, en coherència amb la diagnosi, la finalitat i els destinataris","Variable o evidència que permet observar o mesurar l’evolució d’un objectiu o d’un resultat"],k:0,e:"«Fórmula de redacció»: Estructura per redactar objectius: infinitiu, canvi o assoliment, destinatari i context o àmbit concret."},
{id:"s5g06",c:"jerarquia",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Jerarquia de formulació»?",o:["Cadena de coherència: finalitat, objectiu general, objectius específics, resultats i indicadors","Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït","Acció o intervenció planificada que el projecte duu a terme: descriu què fem","Variable o evidència que permet observar o mesurar l’evolució d’un objectiu o d’un resultat"],k:0,e:"«Jerarquia de formulació»: Cadena de coherència: finalitat, objectiu general, objectius específics, resultats i indicadors. Quan una peça no encaixa amb les anteriors, l’avaluació resulta impossible o poc significativa."},
{id:"s5g07",c:"resultat-esperat",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Resultat esperat»?",o:["Situació observable que s’hauria de trobar si l’objectiu s’assoleix","Indicador que recull qualitats, percepcions o processos","Indicador que s’expressa amb números i explica què passa","El principal canvi o assoliment global del projecte"],k:0,e:"«Resultat esperat»: Situació observable que s’hauria de trobar si l’objectiu s’assoleix. Pont entre la formulació i l’avaluació. Pot ser quantitatiu, qualitatiu o mixt."},
{id:"s5g08",c:"evidencia",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Evidència»?",o:["Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït","Cadena de coherència: finalitat, objectiu general, objectius específics, resultats i indicadors","Estructura per redactar objectius: infinitiu, canvi o assoliment, destinatari i context o àmbit concret","Lloc o mitjà d’on s’obté la informació per comprovar un indicador"],k:0,e:"«Evidència»: Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït. Ha de poder-se observar o verificar."},
{id:"s5g09",c:"indicador",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Indicador»?",o:["Variable o evidència que permet observar o mesurar l’evolució d’un objectiu o d’un resultat","Situació observable que s’hauria de trobar si l’objectiu s’assoleix","Acció o intervenció planificada que el projecte duu a terme: descriu què fem","El principal canvi o assoliment global del projecte"],k:0,e:"«Indicador»: Variable o evidència que permet observar o mesurar l’evolució d’un objectiu o d’un resultat."},
{id:"s5g10",c:"ind-quantitatiu",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Indicador quantitatiu»?",o:["Indicador que s’expressa amb números i explica què passa","Assoliment concret que desglossa l’objectiu general","Lloc o mitjà d’on s’obté la informació per comprovar un indicador","El principal canvi o assoliment global del projecte"],k:0,e:"«Indicador quantitatiu»: Indicador que s’expressa amb números i explica què passa. Prové de dades que es poden comptar, com assistents, inscripcions o taxes."},
{id:"s5g11",c:"ind-qualitatiu",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Indicador qualitatiu»?",o:["Indicador que recull qualitats, percepcions o processos","Situació observable que s’hauria de trobar si l’objectiu s’assoleix","El principal canvi o assoliment global del projecte","Assoliment concret que desglossa l’objectiu general"],k:0,e:"«Indicador qualitatiu»: Indicador que recull qualitats, percepcions o processos. No compta quantes coses passen: ajuda a entendre com i per què."},
{id:"s5g12",c:"meta",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Meta»?",o:["Valor concret que s’espera assolir en un indicador","Assoliment concret que desglossa l’objectiu general","Lloc o mitjà d’on s’obté la informació per comprovar un indicador","El principal canvi o assoliment global del projecte"],k:0,e:"«Meta»: Valor concret que s’espera assolir en un indicador. No sempre hi ha base per fixar-la, però quan n’hi ha cal expressar-la clarament i de forma defensable."},
{id:"s5g13",c:"ind-proces",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Indicador de procés»?",o:["Indica com s’ha desenvolupat el projecte: si s’han executat les accions previstes, en quin termini, amb quin abast i amb quina qualitat de gestió","Plantejament, des de la formulació, de com es podrà saber si s’ha assolit l’objectiu: objectiu, resultat esperat, indicador i font o instrument","Cadena de coherència: finalitat, objectiu general, objectius específics, resultats i indicadors","Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït"],k:0,e:"«Indicador de procés»: Indica com s’ha desenvolupat el projecte: si s’han executat les accions previstes, en quin termini, amb quin abast i amb quina qualitat de gestió."},
{id:"s5g14",c:"previsio-avaluacio",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Previsió d’avaluació»?",o:["Plantejament, des de la formulació, de com es podrà saber si s’ha assolit l’objectiu: objectiu, resultat esperat, indicador i font o instrument","Variable o evidència que permet observar o mesurar l’evolució d’un objectiu o d’un resultat","Allò que el projecte vol aconseguir en un període determinat, en coherència amb la diagnosi, la finalitat i els destinataris","Errors freqüents en formular objectius: presentar activitats com a objectius, fer-los massa amplis, no indicar el destinatari, formular-ne massa, fixar-ne d’incompatibles amb els recursos o limitar-los a l’assistència"],k:0,e:"«Previsió d’avaluació»: Plantejament, des de la formulació, de com es podrà saber si s’ha assolit l’objectiu: objectiu, resultat esperat, indicador i font o instrument."},
{id:"s5g15",c:"font-instrument",niv:1,q:"Quina d’aquestes descripcions correspon al concepte «Font o instrument»?",o:["Lloc o mitjà d’on s’obté la informació per comprovar un indicador","Indicador que s’expressa amb números i explica què passa","Valor concret que s’espera assolir en un indicador","Situació observable que s’hauria de trobar si l’objectiu s’assoleix"],k:0,e:"«Font o instrument»: Lloc o mitjà d’on s’obté la informació per comprovar un indicador. Es defineix des de la formulació de l’objectiu, perquè sense font l’indicador no es pot verificar."},
{id:"s5h01",c:"errors-objectius",niv:1,q:"Quin és un error habitual en formular objectius?",o:["Presentar una activitat com si fos un objectiu", "Indicar el destinatari de l’objectiu", "Fixar un objectiu compatible amb els recursos", "Redactar l’objectiu amb un infinitiu"],k:0,e:"Un objectiu expressa el canvi; una activitat descriu què es fa."},
{id:"s5h02",c:"ind-resultat",niv:1,q:"Què indica un indicador de resultat?",o:["Si s’ha produït el canvi que s’esperava", "Si s’han executat les accions previstes", "Quin és el termini de cada activitat", "Quanta gent treballa en el projecte"],k:0,e:"L’indicador de procés mira l’execució; el de resultat mira el canvi."}
]};
SS[5]=S;
})(window.SESS);