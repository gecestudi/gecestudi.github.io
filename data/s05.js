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
{id:"activitat",t:"Activitat",cat:"fin",sec:"finalitat-objectiu",d:"Allò que es fa. Descriu l’acció, no el canvi que es vol aconseguir gràcies a ella.",ex:"Organitzar 10 tallers d’animació.",no:"Un objectiu.",r:["objectiu"]},
{id:"objectiu-general",t:"Objectiu general",cat:"obj",sec:"general-especifics",d:"El principal canvi o assoliment global del projecte. Normalment n’hi ha un de sol, deriva de la finalitat i la diagnosi i es refereix al destinatari principal.",ex:"Ampliar l’accés a l’oferta cultural de la població d’un territori amb poca oferta.",no:"Un conjunt d’assoliments concrets.",r:["objectiu-especific","formula-objectiu"]},
{id:"objectiu-especific",t:"Objectiu específic",cat:"obj",sec:"general-especifics",d:"Assoliment concret que desglossa l’objectiu general. Desenvolupa una dimensió del canvi global i és observable i avaluable. Se’n formulen entre 2 i 5 per a cada objectiu general.",ex:"Incrementar la participació de residents que habitualment no accedeixen a l’oferta.",no:"Una activitat.",r:["objectiu-general","resultat-esperat"]},
{id:"formula-objectiu",t:"Fórmula de redacció",cat:"obj",sec:"formula",d:"Estructura per redactar objectius: infinitiu, canvi o assoliment, destinatari i context o àmbit concret.",ex:"Ampliar (verb) l’accés a l’oferta cultural (canvi) de la població rural (destinatari) en municipis amb poca oferta (context).",no:"Una descripció d’accions.",r:["objectiu-general","objectiu-especific"]},
{id:"jerarquia",t:"Jerarquia de formulació",cat:"obj",sec:"jerarquia",d:"Cadena de coherència: finalitat, objectiu general, objectius específics, resultats i indicadors. Quan una peça no encaixa amb les anteriors, l’avaluació resulta impossible o poc significativa.",ex:"Finalitat, objectiu general, objectius específics, resultats i indicadors encadenats.",no:"Una llista d’elements independents.",r:["finalitat","objectiu-general"]},
{id:"errors-objectius",t:"Errors habituals en objectius",cat:"obj",sec:"errors",d:"Formular activitats com a objectius, objectius massa amplis, sense destinatari, massa nombrosos, incompatibles amb recursos o limitats a l’assistència.",ex:"«Organitzar 10 tallers» presentat com a objectiu.",no:"Detalls formals menors.",r:["activitat","objectiu"]},
{id:"resultat-esperat",t:"Resultat esperat",cat:"res",sec:"resultats",d:"Situació observable que s’hauria de trobar si l’objectiu s’assoleix. Pont entre la formulació i l’avaluació. Pot ser quantitatiu, qualitatiu o mixt.",ex:"Major presència de públic jove.",no:"L’objectiu, que expressa el canvi.",r:["objectiu","evidencia"]},
{id:"evidencia",t:"Evidència",cat:"res",sec:"resultats",d:"Dada o observació concreta que permet comprovar si el resultat esperat s’ha produït.",ex:"Contactes generats o col·laboracions sorgides durant el projecte.",no:"Una opinió sense contrast.",r:["resultat-esperat","indicador"]},
{id:"indicador",t:"Indicador",cat:"ind",sec:"indicadors",d:"Variable o evidència que permet observar o mesurar l’evolució d’un objectiu o d’un resultat.",ex:"Percentatge de públic jove assistent.",no:"La meta.",r:["meta","ind-quantitatiu"]},
{id:"ind-quantitatiu",t:"Indicador quantitatiu",cat:"ind",sec:"indicadors",d:"Indicador que s’expressa amb números. Explica què passa.",ex:"Nombre d’assistents o inscripcions, taxa de repetició.",no:"Indicador qualitatiu.",r:["ind-qualitatiu"]},
{id:"ind-qualitatiu",t:"Indicador qualitatiu",cat:"ind",sec:"indicadors",d:"Indicador que recull qualitats, percepcions o processos. Ajuda a entendre com i per què.",ex:"Valoració i satisfacció, aprenentatge percebut, relats dels destinataris.",no:"Un indicador sense valor.",r:["ind-quantitatiu"]},
{id:"meta",t:"Meta",cat:"ind",sec:"indicadors",d:"Valor concret que s’espera assolir en un indicador. No sempre hi ha base per fixar-la, però quan n’hi ha cal expressar-la clarament i de forma defensable.",ex:"Arribar a 20 centres participants.",no:"L’indicador.",r:["indicador"]},
{id:"ind-proces",t:"Indicador de procés",cat:"ind",sec:"indicadors",d:"Indica com s’ha desenvolupat el projecte: si s’han executat les accions previstes, en quin termini, amb quin abast i amb quina qualitat de gestió.",ex:"Accions executades respecte de les previstes.",no:"Indicador de resultat.",r:["ind-resultat"]},
{id:"ind-resultat",t:"Indicador de resultat",cat:"ind",sec:"indicadors",d:"Indica si s’ha produït el canvi o la situació esperada: si el destinatari ha canviat, après, participat, millorat o assolit alguna cosa gràcies al projecte.",ex:"Percentatge de participants que declaren haver après.",no:"Indicador de procés.",r:["ind-proces"]},
{id:"previsio-avaluacio",t:"Previsió d’avaluació",cat:"ava",sec:"previsio",d:"Plantejament, des de la formulació, de com es podrà saber si s’ha assolit l’objectiu: objectiu, resultat esperat, indicador i font o instrument.",ex:"Objectiu: augmentar la participació de públic jove; indicador: percentatge de públic jove assistent.",no:"L’avaluació final.",r:["resultat-esperat","font-instrument"]},
{id:"font-instrument",t:"Font o instrument",cat:"ava",sec:"previsio",d:"Lloc o mitjà d’on s’obté la informació per comprovar un indicador.",ex:"Dades d’inscripció o venda d’entrades.",no:"L’indicador mateix.",r:["indicador","previsio-avaluacio"]}
],

act:[
{id:"a1",k:"class",h:"Finalitat, objectiu o activitat?",t:"Classifica cada formulació.",o:["Finalitat","Objectiu","Activitat"],r:[
["Afavorir l’accés a la cultura audiovisual contemporània.",0,"És àmplia i expressa el per a què del projecte.","finalitat"],
["Ampliar la participació de centres educatius en les sessions escolars.",1,"Concreta un canvi en un termini determinat.","objectiu"],
["Organitzar 10 tallers d’animació.",2,"Descriu allò que es fa.","activitat"],
["Publicar vídeos a Instagram.",2,"És una acció, no un canvi que es vol aconseguir.","activitat"],
["Millorar el reconeixement del projecte entre un segment destinatari.",1,"Expressa el que es vol aconseguir gràcies a les accions.","objectiu"],
["Organitzar una masterclass amb una creadora internacional.",2,"Descriu una acció concreta.","activitat"],
["Crear un dossier pedagògic.",2,"És un producte o una acció, no un canvi.","activitat"],
["Augmentar la participació d’estudiants d’animació en activitats professionals.",1,"Expressa un canvi observable en un destinatari.","objectiu"]]},
{id:"a3",k:"class",h:"Quina peça de la previsió d’avaluació és?",t:"Classifica cada element.",o:["Objectiu","Resultat esperat","Indicador","Meta","Font o instrument"],r:[
["Augmentar la participació de públic jove.",0,"Expressa el que es vol aconseguir.","objectiu"],
["Major presència de públic jove.",1,"Descriu una situació observable.","resultat-esperat"],
["Percentatge de públic jove assistent.",2,"És la variable que s’observa.","indicador"],
["Dades d’inscripció o venda d’entrades.",4,"És d’on s’obté la informació.","font-instrument"],
["Arribar a 20 centres participants.",3,"És el valor concret que s’espera assolir.","meta"],
["Valoració mitjana del dossier.",2,"És la variable que s’observa, sense valor fixat.","indicador"],
["Obtenir una valoració igual o superior a 8/10.",3,"Fixa el valor esperat en un indicador.","meta"]]},
{id:"a4",k:"class",h:"Quantitatiu o qualitatiu?",t:"Classifica cada indicador.",o:["Quantitatiu","Qualitatiu"],r:[
["Nombre d’assistents o inscripcions.",0,"S’expressa amb números.","ind-quantitatiu"],
["Aprenentatge percebut.",1,"Recull una percepció.","ind-qualitatiu"],
["Taxa de repetició o d’abandonament.",0,"S’expressa amb una proporció.","ind-quantitatiu"],
["Relats dels destinataris.",1,"Recull experiències explicades.","ind-qualitatiu"],
["Percentatge de nous públics.",0,"S’expressa amb un percentatge.","ind-quantitatiu"],
["Observació de processos o dinàmiques.",1,"Descriu qualitats d’un procés.","ind-qualitatiu"],
["Visites al web o perfils digitals.",0,"S’expressa amb números.","ind-quantitatiu"],
["Qualitat de la participació.",1,"Recull una qualitat, no una xifra.","ind-qualitatiu"]]},
{id:"a5",k:"class",h:"Detecta l’error conceptual",t:"Indica si cada afirmació és correcta o conté un error.",o:["Correcta","Conté un error"],r:[
["«Organitzar 10 tallers» és un bon objectiu general.",1,"És una activitat; l’objectiu és el que es vol aconseguir gràcies a ella.","errors-objectius"],
["L’avaluació comença quan el projecte s’acaba.",1,"Comença quan es formulen els objectius.","previsio-avaluacio"],
["La finalitat és àmplia i estable.",0,"No canvia a cada edició o fase.","finalitat"],
["Un objectiu sense destinatari és una declaració de principis.",0,"Cal identificar destinatari i context.","errors-objectius"],
["Cada objectiu específic desenvolupa una dimensió de l’objectiu general.",0,"Cada OE apunta a un aspecte diferent del canvi global.","objectiu-especific"],
["Sempre cal fixar una meta per a cada indicador.",1,"No sempre hi ha base per fixar una meta.","meta"],
["Comptar assistents és suficient per mesurar l’impacte.",1,"Comptar caps no mesura l’impacte real.","errors-objectius"]]},
{id:"a6",k:"cas",h:"Cas: quin és un bon objectiu general?",t:"Un equip vol impulsar un projecte cultural itinerant. Quina formulació és un objectiu general ben formulat?",c:"objectiu-general",o:[
["Ampliar l’accés a l’oferta cultural de les poblacions rurals en municipis amb poca oferta estable.","Té infinitiu, canvi, destinatari i context."],
["Organitzar activitats en deu municipis durant l’any.","Descriu una activitat, no el canvi que es vol produir."],
["Promoure la cultura.","És massa ampli: no té destinatari ni context i no es pot observar."]],k0:0},
{id:"a8",k:"cas",h:"Cas: el resultat esperat",t:"L’objectiu és «augmentar la participació de públic jove». Quin és el resultat esperat adequat?",c:"resultat-esperat",o:[
["Major presència de públic jove.","Descriu la situació observable si l’objectiu s’assoleix."],
["Fer una campanya a xarxes socials.","És una activitat."],
["Percentatge de públic jove assistent.","És un indicador, no la situació esperada."]],k0:0},
{id:"a9",k:"obert",h:"Formular un objectiu general i dos específics",ctx:"Una associació vol impulsar un projecte cultural adreçat a joves d’una comarca amb poca oferta cultural.",pre:["Quin objectiu general formularies amb la fórmula de la sessió?","Quins dos objectius específics en derivarien i quina dimensió desenvolupa cadascun?","Comproves que cap dels tres és una activitat?"],mod:"Orientació: l’OG ha de tenir infinitiu, canvi global, destinatari i context, per exemple ampliar l’accés dels joves de la comarca a continguts culturals mitjançant un projecte cultural. Els OE concreten dimensions diferents, per exemple incrementar la participació recurrent dels joves i ampliar la diversitat de propostes. Cap no ha de descriure accions com «organitzar vint activitats».",cri:["Utilitza infinitiu, canvi, destinatari i context.","Els OE desenvolupen dimensions diferents de l’OG.","No confon objectius amb activitats."],c:"objectiu-general"},
{id:"a10",k:"obert",h:"Corregir una llista d’objectius",ctx:"Un equip presenta aquests objectius: «Organitzar 10 tallers», «Millorar la cultura» i «Fer 5.000 visites al web».",pre:["Quin error comet cada formulació?","Com es podria reformular cadascuna?","Quin d’aquests objectius és potser un indicador o una meta?"],mod:"Orientació: el primer és una activitat; el segon és massa ampli i no té destinatari ni context; el tercer és més una meta o un indicador que un objectiu. Una resposta ben argumentada identifica l’error amb el criteri de la sessió i reformula en forma d’objectiu amb destinatari.",cri:["Identifica l’error de cada formulació.","Reformula almenys una com a objectiu.","Distingeix objectiu, indicador i meta."],c:"errors-objectius"},
{id:"a11",k:"obert",h:"De l’objectiu a l’evidència",ctx:"Un objectiu específic d’un projecte diu: «Augmentar la participació de públic jove en les activitats del projecte».",pre:["Quin resultat esperat descriuries?","Quins indicadors quantitatius i qualitatius proposes?","D’on obtindries la informació?"],mod:"Orientació: un resultat esperat pot ser una major presència de públic jove. Indicadors possibles: percentatge de públic jove assistent i valoració de l’experiència. Les fonts poden ser dades d’inscripció o venda d’entrades i enquestes.",cri:["El resultat és una situació observable.","Combina indicadors quantitatius i qualitatius.","Indica fonts o instruments per a cada indicador."],c:"previsio-avaluacio"},
{id:"a12",k:"obert",h:"Només comptar assistents?",ctx:"Un equip proposa avaluar el projecte només amb el nombre d’assistents.",pre:["Què mesura aquest indicador i què deixa fora?","Quin resultat esperat de canvi caldria observar?","Quins indicadors afegiries?"],mod:"Orientació: el nombre d’assistents és un indicador quantitatiu útil, però comptar caps no mesura l’impacte real. Caldria traduir l’objectiu en un resultat observable i afegir indicadors de resultat i qualitatius, com la valoració dels participants o l’aprenentatge percebut.",cri:["Reconeix la limitació de l’assistència.","Relaciona l’indicador amb el resultat esperat.","Proposa indicadors complementaris."],c:"ind-quantitatiu"}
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
{id:"s5q16",c:"objectiu",niv:3,q:"Per què «Organitzar 10 tallers» no és un objectiu?",o:["Descriu una activitat, no allò que es vol aconseguir gràcies a ella","No inclou una xifra que permeti comprovar si s’ha assolit","És massa ampli per poder-se observar en un termini","No indica quin és el destinatari principal del projecte"],k:0,e:"L’objectiu és el que es vol aconseguir gràcies a les accions."},
{id:"s5q17",c:"objectiu-especific",niv:3,q:"Quina funció tenen els objectius específics respecte de l’objectiu general?",o:["Desenvolupar dimensions concretes del canvi global","Substituir-lo quan aquest no es pot mesurar","Repetir-lo amb termes diferents per reforçar-lo","Fixar el valor esperat per a cada indicador"],k:0,e:"Cada OE desenvolupa una dimensió del canvi global."},
{id:"s5q18",c:"errors-objectius",niv:3,q:"Quin problema té l’objectiu «Millorar la cultura»?",o:["És massa ampli i no té destinatari ni context","Descriu una activitat concreta i no un canvi","Només es pot formular com a objectiu específic","Té massa indicadors associats per ser avaluable"],k:0,e:"Un objectiu sense destinatari és una declaració de principis i no es pot observar."},
{id:"s5q19",c:"errors-objectius",niv:3,q:"Què implica formular massa objectius?",o:["Es perd la prioritat: quan tot és prioritari, res ho és","Es garanteix cobertura de totes les dimensions possibles","Es facilita l’avaluació perquè hi ha més evidències","Es millora la coherència amb la finalitat del projecte"],k:0,e:"Cal prioritzar."},
{id:"s5q20",c:"errors-objectius",niv:3,q:"Per què l’assistència no basta com a evidència d’èxit?",o:["Comptar caps no mesura l’impacte real del projecte","Només es pot calcular quan hi ha venda d’entrades","És menys fiable que una enquesta de satisfacció","No es pot relacionar amb un objectiu específic"],k:0,e:"Cal observar el canvi produït, no només quanta gent hi ha anat."},
{id:"s5q21",c:"resultat-esperat",niv:3,q:"Quina diferència hi ha entre objectiu i resultat esperat?",o:["L’objectiu expressa el canvi; el resultat descriu la situació observable","L’objectiu és quantitatiu; el resultat és qualitatiu","L’objectiu descriu l’activitat; el resultat el termini","No hi ha diferència: són dues maneres d’expressar el mateix"],k:0,e:"El resultat concreta què hauria de passar si el canvi s’ha produït."},
{id:"s5q22",c:"resultat-esperat",niv:3,q:"Un resultat esperat pot ser…",o:["Quantitatiu, qualitatiu o mixt","Exclusivament quantitatiu","Només qualitatiu en projectes culturals","Només una activitat ben executada"],k:0,e:"No tots els resultats es mesuren amb números."},
{id:"s5q23",c:"indicador",niv:3,q:"Per què cal combinar indicadors quantitatius i qualitatius?",o:["Perquè els números expliquen què passa i la qualitat com i per què","Perquè els qualitatius substitueixen els quantitatius quan falten dades","Perquè així es poden fixar metes més ambicioses","Perquè els quantitatius només serveixen per a l’avaluació final"],k:0,e:"Tots dos aporten informació complementària."},
{id:"s5q24",c:"meta",niv:3,q:"Quina afirmació sobre les metes és correcta?",o:["No sempre hi ha base per fixar-ne, però si n’hi ha cal expressar-la clarament","Han de fixar-se per a cada indicador en qualsevol projecte","Han de substituir els indicadors quan són difícils de mesurar","Només es poden fixar en indicadors qualitatius"],k:0,e:"Quan es fixa, ha de ser clara i defensable."},
{id:"s5q25",c:"ind-proces",niv:3,q:"Què mesuren els indicadors de procés?",o:["Com s’ha desenvolupat el projecte i si s’han executat les accions previstes","Si el destinatari ha après o millorat gràcies al projecte","Quin és el valor que s’espera assolir en l’avaluació","Quina és la satisfacció dels participants al final"],k:0,e:"Indiquen execució, termini, abast i qualitat de gestió."},
{id:"s5q26",c:"ind-resultat",niv:3,q:"Què mesuren els indicadors de resultat?",o:["Si s’ha produït el canvi o la situació esperada en el destinatari","Si les accions s’han executat dins del termini previst","Quin és el cost de cada acció dins del pressupost","Quin és el nombre d’activitats programades per edició"],k:0,e:"Indiquen si el destinatari ha canviat, après o participat gràcies al projecte."},
{id:"s5q29",c:"previsio-avaluacio",niv:4,q:"Per què es parla d’avaluació quan es formulen els objectius?",o:["Perquè l’avaluació comença quan es decideix què es vol aconseguir","Perquè l’avaluació final es pot fer abans d’executar el projecte","Perquè així es pot evitar fixar indicadors més endavant","Perquè només s’avalua el que s’ha dissenyat al principi"],k:0,e:"Objectius i avaluació es dissenyen conjuntament."},
{id:"s5q30",c:"previsio-avaluacio",niv:4,q:"Quins quatre elements recull la previsió d’avaluació?",o:["Objectiu, resultat esperat, indicador i font o instrument","Finalitat, activitat, pressupost i calendari d’execució","Objectiu, activitat, responsable i data de lliurament","Resultat, indicador, meta i valoració final obtinguda"],k:0,e:"Així es respon què, què s’espera, com es comprovarà i d’on s’obtindrà."},
{id:"s5q31",c:"jerarquia",niv:4,q:"Què passa quan una peça no encaixa amb les anteriors de la jerarquia?",o:["El projecte perd solidesa i l’avaluació és impossible o poc significativa","El projecte guanya flexibilitat per adaptar-se a cada edició","L’objectiu general es pot substituir per una activitat","Només cal revisar la meta dels indicadors"],k:0,e:"Cal revisar la formulació."},
{id:"s5q32",c:"jerarquia",niv:4,q:"Quin és l’ordre de la jerarquia de formulació?",o:["Finalitat, objectiu general, objectius específics, resultats i indicadors","Objectiu general, finalitat, activitats, indicadors i resultats","Finalitat, activitats, objectius, resultats i metes finals","Objectius específics, objectiu general, finalitat i indicadors"],k:0,e:"Cada peça deriva de l’anterior."},
{id:"s5q34",c:"resultat-esperat",niv:4,q:"Per a l’objectiu «augmentar la participació de públic jove», quin és un resultat esperat?",o:["Major presència de públic jove","Percentatge de públic jove assistent","Dades d’inscripció o venda d’entrades","Fer una campanya a xarxes socials"],k:0,e:"Descriu la situació observable. El percentatge és l’indicador i les dades d’inscripció són la font."},
{id:"s5q35",c:"font-instrument",niv:4,q:"Per a l’indicador «percentatge de públic jove assistent», quina font és coherent?",o:["Dades d’inscripció o venda d’entrades","Valoració mitjana del dossier pedagògic","Relats dels destinataris sobre l’aprenentatge","Nombre d’accions executades en el termini"],k:0,e:"La font ha de permetre obtenir la informació de l’indicador."},
{id:"s5q37",c:"ind-qualitatiu",niv:5,q:"Un equip només compta assistents i vol saber si els joves han après. Quin indicador afegiria?",o:["Aprenentatge percebut pels participants","Nombre de places disponibles per sessió","Nombre de vídeos publicats a les xarxes","Visites al web del projecte"],k:0,e:"Cal un indicador qualitatiu de resultat."},
{id:"s5q38",c:"errors-objectius",niv:5,q:"Un objectiu només es pot assolir amb el triple dels recursos disponibles. Quin error comet?",o:["Formular objectius incompatibles amb recursos i calendari","Formular activitats com si fossin objectius","No identificar el destinatari principal del projecte","Utilitzar només l’assistència com a evidència"],k:0,e:"Han de ser assolibles en el termini real."},
{id:"s5q39",c:"finalitat",niv:5,q:"Un projecte canvia d’objectiu a cada edició. Què es manté estable?",o:["La finalitat, que no canvia a cada edició","L’objectiu general, que és igual","Els indicadors, que no s’adapten","Les activitats, que són les mateixes"],k:0,e:"La finalitat és estable i guia les decisions estratègiques."},
{id:"s5q40",c:"ind-resultat",niv:5,q:"Quin dels indicadors següents és de resultat?",o:["Percentatge de participants que declaren haver après","Nombre d’accions executades respecte de les previstes","Nombre de dies de retard en el calendari","Hores dedicades a la gestió del projecte"],k:0,e:"Mesura si s’ha produït el canvi en el destinatari."},
{id:"s5q41",c:"evidencia",niv:3,q:"Quina funció té una evidència en la cadena objectiu, resultat i evidència?",o:["Permet comprovar si el resultat esperat s’ha produït realment","Substitueix l’objectiu quan no es pot observar el canvi","Descriu les activitats que s’executaran durant el projecte","Fixa el valor que s’espera assolir en cada indicador"],k:0,e:"Sense evidències concretes no se sap si el projecte ha funcionat o ha tingut sort."}
]};
SS[5]=S;
})(window.SESS);