(function(SS){
var S={n:10,bloc:"Bloc 3",title:"Comunicació",
lead:"Com es construeix identitat, relació i visibilitat?",
cats:{mar:"Marca i identitat",pla:"Pla i campanya",can:"Canals i visibilitat",gra:"Suports gràfics i exteriors",dig:"Audiovisuals i digitals",pre:"Premsa i aliances"},

taules:[
{id:"t-dues-parts",h:"Les dues parts de la sessió",cols:["Part","Contingut"],rows:[
["1. Conceptes clau","Marca i comunicació: identitat, posicionament, pla de comunicació, campanya, canals i cercadors."],
["2. Eines i suports","Eines de comunicació i difusió més habituals en projectes culturals i de comunicació."]]},
{id:"t-marca-dim",h:"Les tres dimensions de la identitat de marca",cols:["Dimensió","Què respon","Exemple"],rows:[
["Personalitat i valors","Què representa el projecte i quin caràcter té.","Sonar: experimentació, innovació, creativitat."],
["Diferenciació","Quins trets el fan singular respecte d’altres projectes.","Sonar: combinació de música, tecnologia i cultura digital."],
["Coherència","Que totes les expressions del projecte respirin marca.","Sonar: programació, comunicació i experiència."]]},
{id:"t-visual",h:"Els cinc elements de la identitat visual",cols:["Element","Què és"],rows:[
["Naming","Creació i elecció del nom que identifica el projecte."],
["Logotip i variants","Signe gràfic que identifica la marca i les seves adaptacions."],
["Paleta cromàtica","Colors que reforcen el caràcter i el reconeixement de la marca."],
["Tipografies","Lletres i jerarquies que aporten personalitat i llegibilitat."],
["Estil gràfic i fotogràfic","Criteris d’imatges, composició i recursos visuals que donen unitat a les peces."]]},
{id:"t-verbal",h:"Quatre registres de la identitat verbal",cols:["Registre","Com és"],rows:[
["Institucional","Formal, neutre, orientat a la credibilitat i l’autoritat."],
["Pròxim","Càlid, conversacional, proper als públics i a la comunitat."],
["Provocador","Atrevit, crític, que qüestiona i genera debat."],
["Lúdic","Juganer, creatiu, que convida a l’experiència i al joc."]]},
{id:"t-id-pos",h:"Identitat de marca i posicionament",cols:["","Identitat de marca","Posicionament"],rows:[
["Pregunta","Qui som i què ens defineix?","Com volem que el públic ens percebi i per què ens hauria de triar?"],
["Natura","Concepte estratègic.","Concepte estratègic."],
["Exemple: Sitges","El nom, el logotip, els colors, l’estil dels cartells, el llenguatge transgressor i l’experiència del festival expressen la seva identitat.","Ser percebut com un festival de referència del cinema fantàstic, diferenciat d’altres festivals per l’especialització en el gènere i la seva comunitat."]]},
{id:"t-corporativa",h:"Comunicació interna i externa",cols:["","Comunicació interna","Comunicació externa"],rows:[
["Què és","Informació i coordinació entre les persones de l’organització: l’equip, els voluntaris, els col·laboradors.","Relació amb públics, mitjans, institucions, col·laboradors i societat en general. És la cara visible del projecte cap a l’exterior."],
["Per què","Garanteix que tothom comparteixi tasques i informació actualitzada.","Transmet la identitat i relaciona l’organització amb el seu entorn."],
["Exemples","Reunions d’equip, documents compartits, canals interns de missatgeria.","Campanyes i difusió, relació amb els mitjans, presència digital i actes públics."]]},
{id:"t-on-off",h:"Comunicació online i offline",cols:["","Online","Offline"],rows:[
["Què és","Es desenvolupa a través d’internet i de canals digitals connectats; permet difondre continguts, interactuar amb els públics i mesurar resultats.","Utilitza canals i suports no dependents d’internet: mitjans tradicionals, espais físics i accions presencials."],
["Exemples","Web i blogs, cercadors (SEO i SEM), xarxes socials, newsletters i email màrqueting, publicitat digital.","Cartells i banderoles, OPI i mobiliari urbà, ràdio i premsa impresa, actes presencials, fullets i programes."]]},
{id:"t-pla",h:"Els cinc components d’un pla de comunicació",cols:["Component","Pregunta"],rows:[
["1. Objectius","Què vol aconseguir la comunicació?"],
["2. Destinataris","A qui ens adrecem i com els segmentem?"],
["3. Missatges","Quins continguts i relats volem transmetre?"],
["4. Canals, accions i calendari","Com, on i quan ho comuniquem?"],
["5. Avaluació","Com mesurem si hem assolit els objectius?"]]},
{id:"t-camp",h:"Exemples de campanyes",cols:["Campanya","Accions"],rows:[
["Llançament d’un festival","Revelar el cartell, presentar la programació i anunciar la venda d’entrades."],
["Estrena d’una pel·lícula","Tràiler, entrevistes amb l’equip i accions a xarxes per impulsar l’assistència al cinema."],
["Captació de nous públics","Promoció d’un cicle de cinema entre estudiants amb peces adaptades i col·laboracions amb centres educatius."]]},
{id:"t-canals",h:"Canals propis, pagats i guanyats",cols:["","Propis","Pagats","Guanyats"],rows:[
["Què són","Canals que el projecte gestiona directament per comunicar-se amb els seus públics.","Espais i accions de difusió pels quals el projecte paga per arribar a públics determinats.","Mencions i visibilitat que tercers generen sense que el projecte compri aquell espai."],
["Exemples","Web, newsletter i perfils socials.","Anuncis a xarxes, publicitat exterior.","Notícies, ressenyes i recomanacions."]]},
{id:"t-seo-sem",h:"SEO i SEM",cols:["","SEO","SEM"],rows:[
["Nom complet","Search Engine Optimization.","Search Engine Marketing."],
["Què és","Tècniques per millorar la visibilitat d’un web en els resultats orgànics dels cercadors: continguts, paraules clau i aspectes tècnics. Requereix treball continuat.","Publicitat als cercadors mitjançant anuncis de pagament que promocionen un projecte davant d’usuaris que fan cerques relacionades."],
["Visibilitat","Orgànica.","Mitjançant anuncis de pagament; depèn de la inversió, la competència i la rellevància dels anuncis."]]},
{id:"t-seo-millora",h:"Sis maneres de millorar el posicionament SEO",cols:["Estratègia","En què consisteix"],rows:[
["1. Paraules clau","Identificar les cerques del públic i incorporar-ne els termes de manera natural als títols i continguts del web."],
["2. Continguts útils","Informació original, rellevant, actualitzada i ben estructurada."],
["3. Títols i metadescripcions","Títols descriptius i metadescripcions que expliquin el contingut."],
["4. Estructura i enllaços","Navegació clara, URL comprensibles, enllaços interns i pàgines indexables."],
["5. Experiència tècnica","Usabilitat, adaptació a mòbil i accessibilitat."],
["6. Autoritat i presència","Enllaços legítims des de webs rellevants i informació coherent sobre el projecte."]]},
{id:"t-grafics",h:"Suports gràfics i exteriors",cols:["Suport","Què és","Què cal tenir en compte"],rows:[
["Cartell","Peça de comunicació visual, impresa o digital, que combina imatge, text i elements gràfics per anunciar, identificar o promocionar un projecte.","Comunica identitat, missatge i informació essencial amb gran impacte visual. Ha de funcionar tant en petit format com en gran format exterior."],
["OPI i MUPI","Suports de publicitat exterior integrats en l’espai urbà, habitualment verticals i situats en zones de pas. OPI: objectes publicitaris il·luminats. MUPI: mobiliari urbà per a informació.","Fortalesa: presència territorial contínua i alta freqüència d’impacte. Limitacions: cost de producció i contractació d’espai, temps d’exposició limitat, cal contractar amb antelació. Disseny de lectura ràpida i a distància."],
["Banderoles","Peces verticals instal·lades en suports urbans autoritzats: fanals, façanes, ponts o estructures específiques.","Marquen visualment el territori. Requereixen permisos municipals, format específic per a cada suport i servei d’instal·lació i retirada. Jerarquia visual clara: identitat i data han de llegir-se de lluny i en moviment."],
["Tanques i grans formats","Suports de gran format: lones, projeccions en façanes, vinils gegants.","Ofereixen el màxim impacte visual en espais públics."],
["Fullets i díptics","Materials breus, distribuïbles i de baix cost unitari: fullets, díptics, tríptics.","Permeten explicar una oferta, un programa o un servei de manera sintètica. Útils en punts de distribució estratègics."],
["Programa","Document de consulta amb horaris, activitats, espais i informació pràctica.","El públic el necessita per orientar-se durant l’esdeveniment. Ha de ser clar, llegible i fàcil de consultar ràpidament."],
["Catàleg","Documentació més completa sobre les obres, els artistes o els continguts.","Sovint té valor com a document de referència sectorial més enllà de l’esdeveniment. Pot incloure textos crítics i imatges."],
["Anunci en premsa","Espai publicitari contractat en diaris o revistes, en format imprès o digital.","Permet controlar el missatge, el format i el moment de la publicació."]]},
{id:"t-audiovisuals",h:"Peces audiovisuals",cols:["Peça","Què és","Per a què serveix"],rows:[
["Falca de ràdio","Anunci sonor breu, habitualment entre 20 i 30 segons, per a una emissora o plataforma d’àudio.","Difondre un missatge sonor."],
["Espot","Peça publicitària audiovisual de durada curta i missatge directe. Per a televisió, plataformes o xarxes socials.","Promoció."],
["Teaser","Peça que crea curiositat i anticipació amb informació deliberadament limitada.","Generar intriga i expectació prèvia a un anunci o estrena."],
["Tràiler","Mostra continguts, experiència i personalitat del projecte.","Transmetre la identitat i motivar el públic a participar. Funciona com a carta de presentació emocional."],
["Reels i clips","Formats breus, d’uns 15 a 60 segons com a referència, optimitzats per al consum mòbil i la distribució a Instagram, TikTok o YouTube Shorts.","Generar vincle emocional i interès previ a l’esdeveniment."],
["Making off","Mostra el procés creatiu darrere d’una obra o un festival. Format de major durada, perdurable en el temps.","Generar vincle emocional i interès previ a l’esdeveniment."]]},
{id:"t-xarxes",h:"Xarxes socials: quina fa què",cols:["Xarxa","Perfil"],rows:[
["Instagram","Visual i narratiu. Adequat per a festivals amb fort component estètic, públic jove-adult i continguts fotogràfics i de vídeo curt."],
["TikTok","Vídeo curt i viral. Públic jove. Alta capacitat de descoberta, però requereix continguts nadius i creatius."],
["YouTube i Vimeo","Vídeo llarg. Ideal per a tràilers, entrevistes, conferències i making off amb valor de permanència."],
["LinkedIn","Públic professional i institucional. Adequat per a comunicació sectorial, aliances i cobertura de premsa especialitzada."]]},
{id:"t-premsa",h:"Premsa i relacions públiques",cols:["Eina","Què és"],rows:[
["Nota de premsa","Comunicat informatiu adreçat als mitjans per donar a conèixer una notícia o novetat concreta d’un projecte."],
["Dossier de premsa","Document més extens i estructurat amb informació de context, presentació del projecte, programació, protagonistes i dades rellevants per facilitar la feina periodística."],
["Press kit","Conjunt de materials i recursos preparats per als mitjans: notes i dossiers de premsa, fotografies, logotips, vídeos, tràilers i dades de contacte. Habitualment es facilita en format digital."],
["Roda de premsa","Reunió convocada per presentar informació rellevant a un grup de periodistes simultàniament. Eficient per a anuncis de gran impacte. Requereix preparació, portaveu i dossier de premsa."],
["Entrevista","Conversa en profunditat amb un periodista sobre una persona o un contingut concret. Permet matissos, context i narrativa personal. Molt útil per a festivals amb figures artístiques d’interès mediàtic."]]},
{id:"t-aliances",h:"Aliances i col·laboracions",cols:["Soci","Què aporta"],rows:[
["Equipaments i institucions","Comparteixen la informació del projecte amb els seus públics: museus, biblioteques, teatres i centres poden difondre el projecte als seus públics fidelitzats i cedir espais de comunicació."],
["Mitjans col·laboradors","Acords promocionals amb capçaleres afins: visibilitat a canvi d’acreditació o difusió, de caràcter promocional. La cobertura editorial independent la decideix el mitjà i no es garanteix per cap acord."],
["Creadors de continguts","Generen i comparteixen continguts sobre el projecte amb les seves comunitats digitals."]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Identitat de marca","Qui som i què ens defineix?"],
["Posicionament","Com volem que el públic ens percebi i per què ens hauria de triar?"],
["Pla de comunicació","Com ens comunicarem amb els públics per assolir uns objectius?"],
["Campanya","Quina part de l’estratègia concretem en un període?"],
["Canals propis, pagats i guanyats","Qui controla el canal i qui paga la visibilitat?"],
["Eines i suports","Amb quines peces ho fem arribar als públics?"]]}
],

objectius:[
"Distingir identitat de marca, identitat visual, identitat verbal i posicionament, i explicar què és la coherència.",
"Explicar què és un pla de comunicació i com es relaciona amb una campanya.",
"Classificar els canals en propis, pagats i guanyats, i distingir SEO i SEM.",
"Reconèixer les eines i suports de comunicació i difusió més habituals i saber per a què serveixen."],

estudia:[
{id:"lloc",h:"Un gran projecte sense públic?",b:[
{p:"El Bloc 3 respon a com s’organitza el projecte i com es comunica. Després de l’estructura i els recursos (sessió 8) i de la planificació (sessió 9), aquesta sessió respon a com es construeix percepció, relació i visibilitat. Té dues parts."},
{t:"t-dues-parts"},
{cas:{h:"Una pregunta per començar",p:"Un festival té una programació excel·lent: obres premiades internacionalment, artistes de primer nivell i activitats innovadores. Però no aconsegueix que se’n parli, les entrades no es venen i el públic no hi apareix. Què ha fallat? La sessió parteix d’aquesta pregunta: un bon projecte no arriba als públics sense comunicació."}},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"marca",h:"La identitat de marca",b:[
{p:"La [[identitat-marca|identitat de marca]] és el conjunt de característiques, valors i elements que defineixen la personalitat d’un projecte, el diferencien d’altres i permeten que els seus públics el reconeguin. És un concepte estratègic."},
{t:"t-marca-dim"}]},

{id:"visual",h:"La identitat visual",b:[
{p:"La [[identitat-visual|identitat visual]] és el conjunt d’elements gràfics que identifiquen un projecte i permeten reconèixer-lo de manera coherent en tots els seus suports de comunicació."},
{t:"t-visual"}]},

{id:"verbal",h:"La identitat verbal",b:[
{p:"La [[identitat-verbal|identitat verbal]] és el conjunt de decisions lingüístiques que defineixen com parla una marca. Es concreta en el to, el vocabulari preferent i l’estil de redacció, i tria un registre."},
{t:"t-verbal"}]},

{id:"coherencia",h:"Identitat i coherència",b:[
{p:"Una marca ha de ser reconeixible en tots els seus punts de contacte: web, cartell, acreditació, vídeo, xarxes socials. La [[coherencia-marca|coherència]] no vol dir uniformitat: una marca coherent no repeteix sempre el mateix disseny, sinó que manté una identitat reconeixible adaptant-se a cada canal i format."}]},

{id:"posicionament",h:"El posicionament",b:[
{p:"El [[posicionament]] de marca és el lloc distintiu que un projecte vol ocupar en la ment dels seus públics, en comparació amb altres projectes o alternatives, a partir d’uns atributs i una proposta de valor que el fan diferent. És un concepte estratègic."},
{t:"t-id-pos"},
{impl:"El posicionament desitjat no sempre coincideix amb la percepció real del públic."}]},

{id:"corporativa",h:"La comunicació corporativa",b:[
{p:"La [[com-corporativa|comunicació corporativa]] és la gestió de la comunicació d’una organització per transmetre la seva identitat i relacionar-se amb els seus públics interns i externs. Es distingeix en [[com-interna|comunicació interna]] i [[com-externa|comunicació externa]]."},
{t:"t-corporativa"}]},

{id:"online-offline",h:"Comunicació online i offline",b:[
{p:"La [[com-online|comunicació online]] es desenvolupa a través d’internet i de canals digitals; la [[com-offline|comunicació offline]] utilitza canals i suports no dependents d’internet."},
{t:"t-on-off"},
{impl:"Una estratègia de comunicació pot combinar canals online i offline per arribar als públics en diferents espais i moments, reforçant la coherència i l’abast de les accions."}]},

{id:"pla",h:"El pla de comunicació",b:[
{p:"El [[pla-comunicacio|pla de comunicació]] és una eina de planificació estratègica global: el full de ruta que defineix com una organització es comunicarà amb els seus públics per assolir uns objectius, establint els missatges, els canals, les accions i els criteris d’avaluació. Respon a com es comunica el festival al llarg de l’any."},
{t:"t-pla"}]},

{id:"campanya",h:"La campanya",b:[
{p:"Una [[campanya]] de comunicació és una acció coordinada integrada en un pla de comunicació, que coordina diferents accions, missatges i canals durant un període determinat per assolir un objectiu concret davant d’uns públics definits. El pla de comunicació defineix l’estratègia general; la campanya concreta una part d’aquesta estratègia."},
{t:"t-camp"}]},

{id:"canals",h:"Canals propis, pagats i guanyats",b:[
{p:"Els canals es classifiquen segons qui els controla i qui paga la visibilitat: [[canals-propis|propis]], [[canals-pagats|pagats]] i [[canals-guanyats|guanyats]]."},
{t:"t-canals"},
{impl:"Els perfils socials es consideren canals propis, però depenen de plataformes externes."}]},

{id:"seo-sem",h:"SEO i SEM",b:[
{p:"El [[seo|SEO]] i el [[sem|SEM]] són dues vies de visibilitat als cercadors. SEO és visibilitat orgànica i SEM és visibilitat mitjançant anuncis de pagament."},
{t:"t-seo-sem"},
{p:"Hi ha sis maneres de millorar el posicionament SEO."},
{t:"t-seo-millora"}]},

{id:"eines",h:"Eines de comunicació",b:[
{p:"A partir d’aquí s’analitzen les eines i els suports de difusió més habituals en projectes culturals i de comunicació. El format de cada peça es decideix en funció de la informació que cal transmetre i del tipus de públic al qual s’adreça."}]},

{id:"grafics",h:"Suports gràfics i exteriors",b:[
{p:"Són els suports físics o impresos que fan visible el projecte: el [[cartell]], els [[opi-mupi|OPI i MUPI]], les [[banderoles]], les [[grans-formats|tanques i els grans formats]], els [[fullets|fullets i díptics]], el [[programa]], el [[cataleg|catàleg]] i l’[[anunci-premsa|anunci en premsa]]."},
{t:"t-grafics"},
{p:"El [[deposit-legal|dipòsit legal]] és el sistema de recollida i conservació de publicacions que permet preservar el patrimoni bibliogràfic, sonor, audiovisual i digital. És una obligació en la producció cultural: les publicacions porten un número de dipòsit legal, com DL L i un número seguit de l’any."},
{p:"La sessió inclou també el merchandising i altres elements identificatius com a eines de comunicació."}]},

{id:"audiovisuals",h:"Peces audiovisuals",b:[
{p:"Les peces audiovisuals i sonores són la [[falca]] de ràdio, l’[[espot]], el [[teaser]], el [[trailer|tràiler]], els [[reels-clips|reels i clips]] i el [[making-off]]."},
{t:"t-audiovisuals"}]},

{id:"digitals",h:"Newsletter i xarxes socials",b:[
{p:"La [[newsletter]] és un butlletí enviat per correu electrònic a una llista de subscripció construïda amb el consentiment explícit de les persones receptores, d’acord amb la normativa de protecció de dades (LOPDGDD, Llei orgànica 3/2018, de 5 de desembre). Arriba directament a la safata d’entrada del subscriptor, menys exposada als algorismes de les plataformes, però sotmesa a filtres de correu i lliurabilitat. Permet una relació directa, periòdica i personalitzada amb la comunitat més fidel."},
{p:"Les [[xarxes-socials|xarxes socials]] són plataformes digitals que permeten crear i compartir continguts, interactuar amb altres usuaris i construir comunitats al voltant d’interessos, persones, marques o projectes."},
{t:"t-xarxes"}]},

{id:"premsa",h:"Premsa i relacions públiques",b:[
{p:"Les relacions públiques són el conjunt d’estratègies que inclouen eines de comunicació directa amb els mitjans i els professionals del sector. Les eines són la [[nota-premsa|nota de premsa]], el [[dossier-premsa|dossier de premsa]], el [[press-kit]], la [[roda-premsa|roda de premsa]] i l’[[entrevista]]."},
{t:"t-premsa"}]},

{id:"aliances",h:"Aliances i col·laboracions",b:[
{p:"Les [[aliances]] amb altres organitzacions, equipaments o creadors permeten ampliar l’abast de la comunicació sense incrementar proporcionalment el pressupost. Cada soci aporta els seus canals i la seva comunitat."},
{t:"t-aliances"},
{impl:"Un acord amb un mitjà col·laborador és de caràcter promocional: no garanteix cobertura editorial, que decideix el mitjà."}]},

{id:"sintesi",h:"Síntesi: de la identitat a les eines",b:[
{p:"La comunicació comença amb qui som (identitat de marca) i com volem ser percebuts (posicionament). El pla de comunicació concreta objectius, destinataris, missatges, canals, accions i avaluació; les campanyes en concreten una part. Els canals es combinen entre propis, pagats i guanyats, i les eines i suports es trien segons la informació i el públic."},
{t:"t-resum"},
{p:"La sessió 11 respon a quant costa tot això i com es finança, amb el pressupost."}]}
],

concepts:[
{id:"identitat-marca",t:"Identitat de marca",cat:"mar",sec:"marca",d:"Conjunt de característiques, valors i elements que defineixen la personalitat d’un projecte, el diferencien d’altres i permeten que els seus públics el reconeguin. Té tres dimensions: personalitat i valors, diferenciació i coherència.",ex:"Sonar: experimentació, innovació i creativitat, amb una combinació de música, tecnologia i cultura digital.",no:"El posicionament, que és com el vol percebre el públic.",r:["posicionament","identitat-visual"]},
{id:"identitat-visual",t:"Identitat visual",cat:"mar",sec:"visual",d:"Conjunt d’elements gràfics que identifiquen un projecte i permeten reconèixer-lo de manera coherent en tots els seus suports: naming, logotip i variants, paleta cromàtica, tipografies i estil gràfic i fotogràfic.",ex:"Un projecte amb el mateix nom, logotip, colors i tipografies a cartells, web i acreditacions.",no:"La identitat verbal, que defineix com parla la marca.",r:["identitat-verbal","coherencia-marca"]},
{id:"identitat-verbal",t:"Identitat verbal",cat:"mar",sec:"verbal",d:"Conjunt de decisions lingüístiques que defineixen com parla una marca. Es concreta en el to, el vocabulari preferent i l’estil de redacció, i tria un registre: institucional, pròxim, provocador o lúdic.",ex:"Un festival que parla amb un to lúdic i juganer.",no:"La identitat visual.",r:["identitat-visual","identitat-marca"]},
{id:"coherencia-marca",t:"Coherència de marca",cat:"mar",sec:"coherencia",d:"Que la marca sigui reconeixible en tots els seus punts de contacte. No vol dir uniformitat: la identitat es manté però s’adapta a cada canal i format.",ex:"Mateixa identitat al web, al cartell, a l’acreditació, al vídeo i a les xarxes, amb dissenys adaptats a cada format.",no:"Repetir sempre el mateix disseny.",r:["identitat-marca"]},
{id:"posicionament",t:"Posicionament",cat:"mar",sec:"posicionament",d:"Lloc distintiu que un projecte vol ocupar en la ment dels seus públics, en comparació amb altres projectes o alternatives, a partir d’uns atributs i una proposta de valor que el fan diferent. El posicionament desitjat no sempre coincideix amb la percepció real.",ex:"Sitges: ser percebut com un festival de referència del cinema fantàstic.",no:"La identitat de marca, que respon qui som.",r:["identitat-marca"]},
{id:"com-corporativa",t:"Comunicació corporativa",cat:"mar",sec:"corporativa",d:"Gestió de la comunicació d’una organització per transmetre la seva identitat i relacionar-se amb els seus públics interns i externs.",ex:"Reunions d’equip (interna) i relació amb els mitjans (externa).",no:"Només la publicitat o la difusió d’una campanya.",r:["com-interna","com-externa"]},
{id:"com-interna",t:"Comunicació interna",cat:"mar",sec:"corporativa",d:"Informació i coordinació entre les persones de l’organització: equip, voluntaris i col·laboradors. Garanteix que tothom comparteixi tasques i informació actualitzada.",ex:"Reunions d’equip, documents compartits i canals interns de missatgeria.",no:"La comunicació amb els mitjans i els públics.",r:["com-externa","com-corporativa"]},
{id:"com-externa",t:"Comunicació externa",cat:"mar",sec:"corporativa",d:"Relació de l’organització amb públics, mitjans, institucions, col·laboradors i societat en general. És la cara visible del projecte cap a l’exterior.",ex:"Campanyes i difusió, relació amb els mitjans, presència digital i actes públics.",no:"La coordinació entre persones de l’equip.",r:["com-interna","com-corporativa"]},
{id:"com-online",t:"Comunicació online",cat:"can",sec:"online-offline",d:"Comunicació que es desenvolupa a través d’internet i de canals digitals connectats. Permet difondre continguts, interactuar amb els públics i mesurar resultats.",ex:"Web, cercadors, xarxes socials, newsletters i publicitat digital.",no:"Cartells, banderoles o ràdio.",r:["com-offline"]},
{id:"com-offline",t:"Comunicació offline",cat:"can",sec:"online-offline",d:"Comunicació que utilitza canals i suports no dependents d’internet: mitjans tradicionals, espais físics i accions presencials.",ex:"Cartells i banderoles, OPI, ràdio i premsa impresa, actes presencials, fullets.",no:"Web, xarxes i newsletter.",r:["com-online"]},
{id:"pla-comunicacio",t:"Pla de comunicació",cat:"pla",sec:"pla",d:"Eina de planificació estratègica global i full de ruta que defineix com una organització es comunicarà amb els seus públics per assolir uns objectius. Estableix objectius, destinataris, missatges, canals, accions i calendari, i avaluació.",ex:"Un pla que explica com es comunica el festival al llarg de l’any.",no:"Una campanya concreta.",r:["campanya"]},
{id:"campanya",t:"Campanya de comunicació",cat:"pla",sec:"campanya",d:"Conjunt d’accions, missatges i canals coordinats, integrat en un pla de comunicació, que es desenvolupa durant un període determinat per assolir un objectiu concret davant d’uns públics definits. Concreta una part de l’estratègia del pla.",ex:"El llançament d’un festival: revelar el cartell, presentar la programació i anunciar la venda d’entrades.",no:"El pla de comunicació, que defineix l’estratègia general.",r:["pla-comunicacio"]},
{id:"canals-propis",t:"Canals propis",cat:"can",sec:"canals",d:"Canals que el projecte gestiona directament per comunicar-se amb els seus públics. Els perfils socials hi pertanyen, però depenen de plataformes externes.",ex:"Web, newsletter i perfils socials.",no:"Canals pels quals el projecte paga o que els tercers generen.",r:["canals-pagats","canals-guanyats"]},
{id:"canals-pagats",t:"Canals pagats",cat:"can",sec:"canals",d:"Espais i accions de difusió pels quals el projecte paga per arribar a públics determinats.",ex:"Anuncis a xarxes i publicitat exterior.",no:"Mencions que generen els mitjans sense pagament.",r:["canals-propis","canals-guanyats"]},
{id:"canals-guanyats",t:"Canals guanyats",cat:"can",sec:"canals",d:"Mencions i visibilitat que tercers generen sense que el projecte compri aquell espai.",ex:"Notícies, ressenyes i recomanacions.",no:"Un anunci contractat.",r:["canals-propis","canals-pagats"]},
{id:"seo",t:"SEO",cat:"can",sec:"seo-sem",d:"Search Engine Optimization: conjunt de tècniques per millorar la visibilitat d’un web en els resultats orgànics dels cercadors, mitjançant continguts, paraules clau i aspectes tècnics. Requereix treball continuat.",ex:"Optimitzar títols, continguts i estructura del web perquè aparegui millor en cerques.",no:"Els anuncis de pagament als cercadors.",r:["sem"]},
{id:"sem",t:"SEM",cat:"can",sec:"seo-sem",d:"Search Engine Marketing: publicitat als cercadors mitjançant anuncis de pagament que promocionen un projecte davant d’usuaris que fan cerques relacionades. La visibilitat depèn de la inversió, la competència i la rellevància dels anuncis.",ex:"Un anunci patrocinat que apareix quan algú cerca el festival.",no:"La visibilitat orgànica.",r:["seo"]},
{id:"cartell",t:"Cartell",cat:"gra",sec:"grafics",d:"Peça de comunicació visual, impresa o digital, que combina imatge, text i elements gràfics per anunciar, identificar o promocionar un projecte. Comunica identitat, missatge i informació essencial i ha de funcionar en petit i en gran format.",ex:"El cartell d’un festival, en versió digital i en gran format exterior.",no:"Un programa de consulta amb horaris.",r:["opi-mupi","banderoles"]},
{id:"opi-mupi",t:"OPI i MUPI",cat:"gra",sec:"grafics",d:"Suports de publicitat exterior integrats en l’espai urbà, habitualment verticals i situats en zones de pas. Tenen presència territorial continuada i alta freqüència d’impacte, però impliquen cost de producció i d’espai, exposició limitada en el temps i contractació amb antelació.",ex:"Un MUPI amb el cartell del festival en una parada de bus concorreguda.",no:"Una banderola o una tanca de gran format.",r:["banderoles","grans-formats"]},
{id:"banderoles",t:"Banderoles",cat:"gra",sec:"grafics",d:"Peces verticals instal·lades en suports urbans autoritzats, com fanals, façanes o ponts. Fan visible l’esdeveniment al carrer. Requereixen permisos municipals, format específic i servei d’instal·lació i retirada.",ex:"Banderoles als fanals d’una ciutat durant el festival.",no:"Un OPI o MUPI, que són suports urbans integrats en el mobiliari.",r:["opi-mupi","grans-formats"]},
{id:"grans-formats",t:"Tanques i grans formats",cat:"gra",sec:"grafics",d:"Suports de gran format com lones, projeccions en façanes o vinils gegants, que ofereixen el màxim impacte visual en espais públics.",ex:"Una lona gegant a la façana d’un edifici.",no:"Un fullet o un díptic de baix cost.",r:["banderoles","opi-mupi"]},
{id:"fullets",t:"Fullets i díptics",cat:"gra",sec:"grafics",d:"Materials breus, distribuïbles i de baix cost unitari que permeten explicar una oferta, un programa o un servei de manera sintètica. Són útils en punts de distribució estratègics.",ex:"Un díptic amb la programació, repartit a biblioteques i centres educatius.",no:"Un catàleg amb textos crítics.",r:["programa","cataleg"]},
{id:"programa",t:"Programa (suport de difusió)",cat:"gra",sec:"grafics",d:"Document de consulta que recull horaris, activitats, espais i informació pràctica. El públic el necessita per orientar-se durant l’esdeveniment; ha de ser clar, llegible i fàcil de consultar.",ex:"El programa de mà d’un festival.",no:"Un catàleg amb textos crítics i valor de referència.",r:["cataleg","fullets"]},
{id:"cataleg",t:"Catàleg (suport de difusió)",cat:"gra",sec:"grafics",d:"Documentació més completa sobre les obres, els artistes o els continguts. Sovint té valor com a document de referència sectorial més enllà de l’esdeveniment i pot incloure textos crítics i imatges.",ex:"Un catàleg amb textos i imatges de les obres programades.",no:"Un programa de consulta ràpida durant l’esdeveniment.",r:["programa","deposit-legal"]},
{id:"deposit-legal",t:"Dipòsit legal",cat:"gra",sec:"grafics",d:"Sistema de recollida i conservació de publicacions que permet preservar el patrimoni bibliogràfic, sonor, audiovisual i digital. És una obligació en la producció cultural.",ex:"Un número de dipòsit legal imprès en una publicació, per exemple DL L seguit d’un número i de l’any.",no:"Un tràmit opcional per a les publicacions culturals.",r:["cataleg"]},
{id:"anunci-premsa",t:"Anunci en premsa",cat:"gra",sec:"grafics",d:"Espai publicitari contractat en diaris o revistes, en format imprès o digital. Permet controlar el missatge, el format i el moment de la publicació.",ex:"Un anunci contractat en un diari el cap de setmana de l’estrena.",no:"Una notícia publicada pel mitjà per decisió pròpia.",r:["canals-pagats","nota-premsa"]},
{id:"falca",t:"Falca de ràdio",cat:"dig",sec:"audiovisuals",d:"Anunci sonor breu, habitualment entre 20 i 30 segons, pensat per a una emissora o plataforma d’àudio.",ex:"Una falca de 30 segons anunciant el festival.",no:"Una entrevista en profunditat.",r:["espot"]},
{id:"espot",t:"Espot",cat:"dig",sec:"audiovisuals",d:"Peça publicitària audiovisual de durada curta i missatge directe. El seu objectiu principal és la promoció. Es pensa per a televisió, plataformes o xarxes socials.",ex:"Un espot de pocs segons que anuncia les dates d’un festival.",no:"Un teaser, que crea intriga amb informació limitada.",r:["teaser","trailer"]},
{id:"teaser",t:"Teaser",cat:"dig",sec:"audiovisuals",d:"Peça que crea curiositat i anticipació amb informació deliberadament limitada. No revela tot el contingut: genera intriga i expectació prèvia a un anunci o estrena.",ex:"Un avançament sense revelar el cartell abans del llançament.",no:"Un tràiler, que mostra contingut i personalitat.",r:["trailer","espot"]},
{id:"trailer",t:"Tràiler",cat:"dig",sec:"audiovisuals",d:"Peça que mostra continguts, experiència i personalitat del projecte. Ha de transmetre la identitat i motivar el públic a participar; funciona com a carta de presentació emocional.",ex:"Un tràiler que mostra l’experiència d’un festival per motivar el públic a assistir-hi.",no:"Un teaser que oculta la majoria del contingut.",r:["teaser","espot"]},
{id:"newsletter",t:"Newsletter",cat:"dig",sec:"digitals",d:"Butlletí enviat per correu electrònic a una llista de subscripció construïda amb el consentiment explícit de les persones receptores, d’acord amb la normativa de protecció de dades. Permet una relació directa, periòdica i personalitzada amb la comunitat més fidel.",ex:"Un butlletí mensual per a persones que s’hi han subscrit.",no:"Un enviament massiu a adreces sense consentiment.",r:["canals-propis","xarxes-socials"]},
{id:"xarxes-socials",t:"Xarxes socials",cat:"dig",sec:"digitals",d:"Plataformes digitals que permeten crear i compartir continguts, interactuar amb altres usuaris i construir comunitats al voltant d’interessos, persones, marques o projectes. Cada xarxa té un perfil: Instagram, TikTok, YouTube i Vimeo, LinkedIn.",ex:"Instagram per a continguts visuals i LinkedIn per a comunicació sectorial.",no:"Un canal sota control total del projecte, perquè depenen de plataformes externes.",r:["canals-propis","reels-clips"]},
{id:"reels-clips",t:"Reels i clips",cat:"dig",sec:"audiovisuals",d:"Formats audiovisuals breus, d’uns 15 a 60 segons com a referència, optimitzats per al consum mòbil i la distribució a Instagram, TikTok o YouTube Shorts. Generen vincle emocional i interès previ a l’esdeveniment.",ex:"Un clip de 30 segons per a Instagram amb un avançament de la programació.",no:"Un making off de major durada.",r:["making-off","xarxes-socials"]},
{id:"making-off",t:"Making off",cat:"dig",sec:"audiovisuals",d:"Format que mostra el procés creatiu darrere d’una obra o un festival. És de major durada i perdurable en el temps. Genera vincle emocional i interès previ.",ex:"Un vídeo que mostra com es munta un festival.",no:"Un reel o clip breu.",r:["reels-clips"]},
{id:"nota-premsa",t:"Nota de premsa",cat:"pre",sec:"premsa",d:"Comunicat informatiu adreçat als mitjans per donar a conèixer una notícia o novetat concreta d’un projecte.",ex:"Una nota que anuncia la programació d’un festival.",no:"Un dossier extens amb informació de context.",r:["dossier-premsa","press-kit"]},
{id:"dossier-premsa",t:"Dossier de premsa",cat:"pre",sec:"premsa",d:"Document més extens i estructurat amb informació de context, presentació del projecte, programació, protagonistes i dades rellevants per facilitar la feina periodística.",ex:"Un document amb la presentació completa del festival per a periodistes.",no:"Una nota de premsa breu sobre una novetat.",r:["nota-premsa","press-kit"]},
{id:"press-kit",t:"Press kit",cat:"pre",sec:"premsa",d:"Conjunt de materials i recursos preparats per als mitjans: notes i dossiers de premsa, fotografies, logotips, vídeos, tràilers i dades de contacte. Habitualment es facilita en format digital.",ex:"Una carpeta digital amb fotos, logotips, tràiler i contacte.",no:"Una única nota de premsa.",r:["nota-premsa","dossier-premsa"]},
{id:"roda-premsa",t:"Roda de premsa",cat:"pre",sec:"premsa",d:"Reunió convocada per presentar informació rellevant a un grup de periodistes simultàniament. És eficient per a anuncis de gran impacte i requereix preparació, portaveu i dossier de premsa.",ex:"La presentació de la programació d’un festival davant dels mitjans.",no:"Una entrevista individual en profunditat.",r:["entrevista","dossier-premsa"]},
{id:"entrevista",t:"Entrevista als mitjans",cat:"pre",sec:"premsa",d:"Conversa en profunditat amb un periodista sobre una persona o un contingut concret. Permet matissos, context i narrativa personal. És molt útil per a festivals amb figures artístiques d’interès mediàtic.",ex:"Una entrevista a una artista convidada a un festival.",no:"Una roda de premsa amb diversos periodistes alhora.",r:["roda-premsa"]},
{id:"aliances",t:"Aliances i col·laboracions",cat:"pre",sec:"aliances",d:"Acords amb altres organitzacions, equipaments, mitjans o creadors que permeten ampliar l’abast de la comunicació sense incrementar proporcionalment el pressupost. Cada soci aporta els seus canals i la seva comunitat.",ex:"Una biblioteca que difon el projecte entre els seus públics fidelitzats.",no:"Una garantia de cobertura editorial: la decideix el mitjà.",r:["canals-guanyats"]}
],

test:[
{id:"s10q01",c:"identitat-marca",niv:1,q:"Què és la identitat de marca?",o:["Els valors i elements que defineixen la personalitat d’un projecte i el diferencien", "El lloc que el projecte vol ocupar en la ment dels seus públics", "La gestió de la comunicació amb els públics interns i externs", "El conjunt d’accions coordinades en un període determinat"],k:0,e:"Defineix la personalitat del projecte i el diferencia d’altres."},
{id:"s10q02",c:"identitat-marca",niv:2,q:"Quines són les tres dimensions de la identitat de marca?",o:["Personalitat i valors, diferenciació i coherència", "Naming, logotip, paleta cromàtica, tipografies i estil gràfic", "Canals propis, pagats i guanyats segons qui els controla", "Objectius, destinataris, missatges, canals i avaluació del pla"],k:0,e:"Són les tres dimensions de la sessió."},
{id:"s10q03",c:"identitat-visual",niv:2,q:"Quin dels elements següents forma part de la identitat visual?",o:["La paleta cromàtica","El to i el registre","El vocabulari preferent","L’estil de redacció"],k:0,e:"El to, el vocabulari i l’estil de redacció són identitat verbal."},
{id:"s10q04",c:"identitat-visual",niv:3,q:"Quin és el conjunt d’elements de la identitat visual?",o:["Naming, logotip, paleta, tipografies i estil gràfic i fotogràfic", "Naming, to, vocabulari, registre i estil de redacció del projecte", "Web, cartell, acreditació, vídeo i xarxes socials del projecte", "Canals propis, pagats i guanyats, SEO i SEM del projecte"],k:0,e:"Són els cinc elements de la identitat visual."},
{id:"s10q05",c:"identitat-verbal",niv:2,q:"Què defineix la identitat verbal?",o:["Com parla la marca: to, vocabulari i estil de redacció","Com es veu la marca: colors, logotip i tipografies","On vol ser la marca en la ment dels públics","Quins canals utilitza la marca per difondre’s"],k:0,e:"Són decisions lingüístiques que tria un registre."},
{id:"s10q06",c:"identitat-verbal",niv:3,q:"Un festival parla amb un to atrevit, crític, que qüestiona i genera debat. Quin registre és?",o:["Provocador","Institucional","Pròxim","Lúdic"],k:0,e:"El registre provocador és atrevit i crític."},
{id:"s10q07",c:"coherencia-marca",niv:3,q:"Què vol dir que una marca és coherent?",o:["Que és reconeixible en tots els punts de contacte, adaptant-se a cada canal", "Que repeteix el mateix disseny exacte en tots els suports del projecte", "Que utilitza el mateix to de veu en qualsevol situació comunicativa", "Que només comunica a través d’un únic canal molt cuidat i controlat"],k:0,e:"Coherència no vol dir uniformitat."},
{id:"s10q08",c:"posicionament",niv:1,q:"Què és el posicionament?",o:["El lloc distintiu que el projecte vol ocupar en la ment dels públics", "El conjunt d’elements gràfics que identifiquen el projecte en els suports", "El full de ruta de la comunicació del projecte al llarg de l’any", "La llista de canals propis que el projecte gestiona directament"],k:0,e:"És un concepte estratègic i respon a com volem que ens percebin."},
{id:"s10q09",c:"posicionament",niv:4,q:"Quina afirmació sobre posicionament i percepció real és correcta?",o:["El posicionament desitjat no sempre coincideix amb la percepció real", "El posicionament coincideix amb la percepció real del públic", "La percepció real del públic és irrellevant per al posicionament", "El posicionament es decideix només a partir dels canals pagats"],k:0,e:"Cal contrastar el posicionament desitjat amb la percepció del públic."},
{id:"s10q10",c:"posicionament",niv:3,q:"Quina pregunta respon el posicionament?",o:["Com volem que el públic ens percebi i per què ens hauria de triar", "Qui som i quins valors i elements ens defineixen com a projecte", "Quins canals i eines utilitzarem per comunicar-nos amb els públics", "Quant costa executar la campanya i com es finança el projecte"],k:0,e:"La identitat respon qui som; el posicionament, com volem ser percebuts."},
{id:"s10q11",c:"com-corporativa",niv:2,q:"Què és la comunicació corporativa?",o:["La gestió de la comunicació d’una organització amb els públics interns i externs", "La publicitat que una organització contracta en els mitjans de comunicació", "La comunicació que una organització fa només a través d’internet", "La relació d’una organització exclusivament amb els mitjans de comunicació"],k:0,e:"Inclou comunicació interna i externa."},
{id:"s10q12",c:"com-interna",niv:2,q:"Quin és un exemple de comunicació interna?",o:["Reunions d’equip i documents compartits","Una nota de premsa a mitjans","Una campanya d’anuncis a xarxes","Una roda de premsa amb periodistes"],k:0,e:"La comunicació interna coordina les persones de l’organització."},
{id:"s10q13",c:"com-externa",niv:2,q:"Quin és un exemple de comunicació externa?",o:["La relació amb els mitjans i els actes públics", "Els canals interns de missatgeria de l’equip", "Els documents compartits entre les persones de l’equip", "Les reunions d’equip i amb els voluntaris"],k:0,e:"La comunicació externa és la cara visible del projecte."},
{id:"s10q14",c:"com-online",niv:2,q:"Quin canal és online?",o:["La newsletter","El cartell","Les banderoles","El programa imprès"],k:0,e:"Les altres opcions són suports offline."},
{id:"s10q15",c:"com-offline",niv:2,q:"Quin suport és offline?",o:["Les banderoles","El web","Les xarxes socials","La publicitat digital"],k:0,e:"Les banderoles són un suport físic no dependent d’internet."},
{id:"s10q16",c:"pla-comunicacio",niv:1,q:"Què és el pla de comunicació?",o:["Un full de ruta global que defineix com es comunica una organització per assolir objectius", "Una acció coordinada que concreta una part de l’estratègia durant un període", "Un document de consulta que recull horaris, activitats i informació pràctica", "Un conjunt de materials i recursos preparats especialment per als mitjans"],k:0,e:"Defineix missatges, canals, accions i criteris d’avaluació."},
{id:"s10q17",c:"pla-comunicacio",niv:3,q:"Quin és l’ordre dels components d’un pla de comunicació?",o:["Objectius, destinataris, missatges, canals i calendari, avaluació", "Canals, missatges, objectius, avaluació i destinataris del projecte", "Avaluació, objectius, canals, missatges i destinataris del projecte", "Destinataris, avaluació, missatges, objectius i canals del projecte"],k:0,e:"El pla té cinc components."},
{id:"s10q18",c:"campanya",niv:2,q:"Quina relació hi ha entre pla de comunicació i campanya?",o:["La campanya concreta una part de l’estratègia del pla", "La campanya defineix l’estratègia general i el pla la concreta", "El pla i la campanya són el mateix document de planificació", "La campanya es pot fer sense relació amb cap pla de comunicació"],k:0,e:"El pla defineix l’estratègia general; la campanya en concreta una part."},
{id:"s10q19",c:"campanya",niv:3,q:"Quin exemple és una campanya de comunicació?",o:["Revelar el cartell, presentar la programació i anunciar la venda d’entrades", "Un document que recull les cinc parts d’un pla de comunicació", "Un canal que el projecte gestiona directament amb els seus públics", "Una llista de paraules clau per millorar la visibilitat en cercadors"],k:0,e:"Coordina accions, missatges i canals en un període."},
{id:"s10q20",c:"canals-propis",niv:2,q:"Quin és un canal propi?",o:["La newsletter del projecte","Un anunci a xarxes socials","Una ressenya en un diari","Una publicitat exterior contractada"],k:0,e:"Els canals propis són els que el projecte gestiona directament."},
{id:"s10q21",c:"canals-pagats",niv:2,q:"Quin és un canal pagat?",o:["Els anuncis a xarxes socials","El web del projecte","Una notícia publicada al diari","Una recomanació d’una persona del públic"],k:0,e:"Hi ha una inversió per arribar a públics determinats."},
{id:"s10q22",c:"canals-guanyats",niv:2,q:"Quin és un canal guanyat?",o:["Una ressenya en un mitjà que el projecte no ha comprat", "Un perfil de xarxes socials gestionat directament pel projecte", "Un anunci en una revista contractat pel projecte per a l’estrena", "Una banderola instal·lada als fanals autoritzats de la ciutat"],k:0,e:"Són mencions que generen tercers sense compra d’espai."},
{id:"s10q23",c:"canals-propis",niv:4,q:"Per què els perfils socials, tot i ser canals propis, tenen una limitació?",o:["Perquè depenen de plataformes externes", "Perquè no permeten publicar continguts del projecte", "Perquè només els pot utilitzar el públic del projecte", "Perquè exigeixen una inversió publicitària per funcionar"],k:0,e:"El projecte els gestiona, però no controla la plataforma."},
{id:"s10q24",c:"seo",niv:2,q:"Què és el SEO?",o:["Tècniques per millorar la visibilitat orgànica d’un web als cercadors", "Publicitat de pagament als cercadors per promocionar un projecte", "Una xarxa social de vídeo curt per arribar a públics joves", "Un butlletí enviat per correu electrònic a una llista de subscripció"],k:0,e:"SEO és visibilitat orgànica i requereix treball continuat."},
{id:"s10q25",c:"sem",niv:2,q:"Què és el SEM?",o:["Publicitat als cercadors mitjançant anuncis de pagament","Tècniques per millorar el web sense pagar anuncis","Un tipus de cartell exterior","Un sistema per construir llistes de subscripció"],k:0,e:"La visibilitat del SEM depèn de la inversió, la competència i la rellevància."},
{id:"s10q26",c:"seo",niv:3,q:"Quina acció millora el posicionament SEO?",o:["Incorporar de manera natural les paraules clau que cerca el públic","Pagar anuncis per aparèixer primer als cercadors","Repetir la mateixa paraula tantes vegades com sigui possible","Evitar l’adaptació del web a mòbil"],k:0,e:"Les paraules clau s’incorporen de manera natural als títols i continguts."},
{id:"s10q27",c:"cartell",niv:2,q:"Quina característica ha de tenir un cartell?",o:["Funcionar tant en petit format com en gran format exterior", "Mantenir un disseny idèntic en qualsevol canal sense adaptacions", "Incloure tota la programació detallada dels dies de l’esdeveniment", "Substituir el programa de consulta que s’utilitza durant l’esdeveniment"],k:0,e:"Comunica identitat, missatge i informació essencial."},
{id:"s10q28",c:"opi-mupi",niv:3,q:"Quina és una limitació dels OPI i MUPI?",o:["Cost de producció i contractació d’espai, i temps d’exposició limitat", "Que no aconsegueixen presència territorial en zones de pas", "Que només els pot veure el públic que utilitza canals digitals", "Que es poden contractar a última hora sense planificar-los"],k:0,e:"Cal planificar i contractar els espais amb antelació."},
{id:"s10q29",c:"banderoles",niv:3,q:"Què requereixen les banderoles?",o:["Permisos municipals, format específic i servei d’instal·lació i retirada", "Només un disseny atractiu i una jerarquia visual clara", "Un consentiment explícit de les persones que les veuran", "Una llista de subscripció construïda amb consentiment previ"],k:0,e:"S’instal·len en suports urbans autoritzats."},
{id:"s10q30",c:"grans-formats",niv:2,q:"Quin suport ofereix el màxim impacte visual en espais públics?",o:["Les tanques i altres grans formats", "Els fullets de baix cost unitari", "Les newsletters enviades per correu", "Els díptics repartits en punts estratègics"],k:0,e:"Inclouen lones, projeccions en façanes i vinils gegants."},
{id:"s10q31",c:"fullets",niv:2,q:"Quin és el valor d’un fullet o díptic?",o:["Són breus, distribuïbles i de baix cost unitari","Tenen un cost de producció molt elevat","Només es poden fer servir en format digital","Substitueixen el catàleg amb textos crítics"],k:0,e:"Són útils en punts de distribució estratègics."},
{id:"s10q32",c:"programa",niv:2,q:"Quina funció té el programa?",o:["Orientar el públic durant l’esdeveniment amb horaris, activitats i espais", "Servir com a document de referència sectorial amb textos crítics", "Mostrar el procés creatiu darrere d’una obra o d’un festival", "Generar intriga i expectació abans d’un anunci o d’una estrena"],k:0,e:"Ha de ser clar, llegible i fàcil de consultar."},
{id:"s10q33",c:"cataleg",niv:3,q:"Quina diferència hi ha entre programa i catàleg?",o:["El catàleg és més complet i pot tenir valor de referència sectorial", "El programa és més complet i inclou textos crítics i imatges", "Tenen la mateixa funció i només canvia el nom segons el projecte", "El catàleg només recull horaris, espais i informació pràctica"],k:0,e:"El programa orienta durant l’esdeveniment; el catàleg documenta obres i artistes."},
{id:"s10q34",c:"deposit-legal",niv:2,q:"Què és el dipòsit legal?",o:["Un sistema de recollida i conservació de publicacions, obligatori en la producció cultural", "Un servei de pagament que permet publicar anuncis en mitjans de comunicació", "Una xarxa social on es difonen continguts audiovisuals del projecte", "Una tècnica que millora la visibilitat orgànica d’un web als cercadors"],k:0,e:"Permet preservar el patrimoni bibliogràfic, sonor, audiovisual i digital."},
{id:"s10q35",c:"anunci-premsa",niv:2,q:"Què permet un anunci en premsa?",o:["Controlar el missatge, el format i el moment de la publicació", "Garantir una cobertura editorial independent del mitjà", "Generar mencions de tercers sense haver de pagar cap espai", "Substituir la nota de premsa i el dossier de premsa"],k:0,e:"És un espai publicitari contractat."},
{id:"s10q36",c:"falca",niv:2,q:"Què és una falca de ràdio?",o:["Un anunci sonor breu, habitualment de 20 a 30 segons","Un espot publicitari audiovisual de televisió","Una entrevista en profunditat amb un periodista","Un vídeo del procés creatiu d’una obra"],k:0,e:"Es pensa per a una emissora o plataforma d’àudio."},
{id:"s10q37",c:"espot",niv:3,q:"Quin és l’objectiu principal d’un espot?",o:["La promoció, amb un missatge directe","Generar intriga amb informació limitada","Mostrar el procés creatiu d’una obra","Informar els mitjans d’una novetat"],k:0,e:"L’espot és curt i de missatge directe."},
{id:"s10q38",c:"teaser",niv:3,q:"Quina característica defineix un teaser?",o:["Crea curiositat amb informació deliberadament limitada", "Mostra tots els continguts del projecte per motivar el públic", "Dura habitualment entre 20 i 30 segons i és només sonor", "Es redacta per als periodistes amb dades de context"],k:0,e:"Genera intriga i expectació prèvia a un anunci o estrena."},
{id:"s10q39",c:"trailer",niv:3,q:"Què diferencia un tràiler d’un teaser?",o:["El tràiler mostra continguts i personalitat; el teaser limita la informació", "El tràiler limita la informació; el teaser mostra els continguts", "Els dos revelen el contingut sencer de l’estrena o de l’anunci", "El tràiler és només sonor i el teaser és només escrit"],k:0,e:"El tràiler és la carta de presentació emocional del projecte."},
{id:"s10q40",c:"newsletter",niv:3,q:"Què cal per construir la llista d’una newsletter?",o:["El consentiment explícit de les persones receptores", "Adreces de correu comprades a tercers per ampliar la llista", "L’autorització d’una plataforma externa de xarxes socials", "Un perfil de xarxes socials amb molts seguidors"],k:0,e:"Cal complir la normativa de protecció de dades."},
{id:"s10q41",c:"newsletter",niv:4,q:"Quin avantatge té la newsletter respecte de les xarxes socials?",o:["Arriba directament a la safata d’entrada, menys exposada als algorismes", "Escapa dels filtres de correu i de la lliurabilitat dels missatges", "Arriba a la totalitat dels subscriptors en qualsevol circumstància", "Es pot enviar sense consentiment previ si el contingut és útil"],k:0,e:"Però està sotmesa a filtres de correu i lliurabilitat."},
{id:"s10q42",c:"xarxes-socials",niv:3,q:"Quina xarxa és adequada per a comunicació sectorial i premsa especialitzada?",o:["LinkedIn","TikTok","Instagram","Vimeo"],k:0,e:"LinkedIn té públic professional i institucional."},
{id:"s10q43",c:"xarxes-socials",niv:3,q:"Quina xarxa és ideal per a vídeo llarg, tràilers i making off amb valor de permanència?",o:["YouTube o Vimeo","TikTok","Instagram","LinkedIn"],k:0,e:"Són xarxes de vídeo llarg."},
{id:"s10q44",c:"reels-clips",niv:3,q:"Quina durada de referència tenen els reels i clips?",o:["D’uns 15 a 60 segons","De 20 a 30 segons com una falca","De més de 10 minuts","D’uns 5 segons"],k:0,e:"Són formats breus, optimitzats per al consum mòbil."},
{id:"s10q45",c:"making-off",niv:2,q:"Què mostra un making off?",o:["El procés creatiu darrere d’una obra o un festival", "Un anunci breu de promoció amb missatge directe", "El resum de les notícies de premsa publicades al mitjà", "Els horaris i les activitats d’un programa de mà"],k:0,e:"És un format de major durada i perdurable."},
{id:"s10q46",c:"nota-premsa",niv:2,q:"Què és una nota de premsa?",o:["Un comunicat adreçat als mitjans per donar a conèixer una novetat concreta", "Un document extens i estructurat amb dades de context i programació", "Una reunió convocada per presentar informació a diversos periodistes", "Un conjunt de fotografies, logotips i vídeos preparats per als mitjans"],k:0,e:"Comunica una notícia o novetat concreta."},
{id:"s10q47",c:"dossier-premsa",niv:3,q:"Què diferencia un dossier de premsa d’una nota?",o:["És un document més extens amb context, programació i dades rellevants", "És un comunicat breu que anuncia una única notícia concreta", "És una conversa en profunditat amb un periodista concret", "És un espai publicitari contractat en un diari o revista"],k:0,e:"Facilita la feina periodística."},
{id:"s10q48",c:"press-kit",niv:3,q:"Què inclou un press kit?",o:["Notes i dossiers, fotografies, logotips, vídeos, tràilers i contacte", "Una única nota de premsa amb la novetat del projecte", "El cartell del projecte i el programa d’un esdeveniment", "La llista d’invitats i els acreditats a una roda de premsa"],k:0,e:"Habitualment es facilita en format digital."},
{id:"s10q49",c:"roda-premsa",niv:3,q:"Què requereix una roda de premsa?",o:["Preparació, portaveu i dossier de premsa","Un consentiment explícit dels periodistes","Una llista de subscripció","Un acord de cessió d’espais"],k:0,e:"És eficient per a anuncis de gran impacte."},
{id:"s10q50",c:"entrevista",niv:3,q:"Quan és especialment útil una entrevista?",o:["En festivals amb figures artístiques d’interès mediàtic","Quan cal anunciar una novetat a molts periodistes alhora","Quan es vol controlar el moment d’una publicació pagada","Quan cal informar sobre horaris i espais"],k:0,e:"Permet matisos, context i narrativa personal."},
{id:"s10q51",c:"aliances",niv:3,q:"Què garanteix un acord de col·laboració amb un mitjà?",o:["Visibilitat de caràcter promocional, però no cobertura editorial", "Una cobertura editorial independent garantida pel mitjà", "Una notícia favorable al projecte en qualsevol circumstància", "Un control del contingut que publica el mitjà col·laborador"],k:0,e:"La cobertura editorial la decideix el mitjà."},
{id:"s10q52",c:"aliances",niv:4,q:"Quin avantatge principal tenen les aliances?",o:["Amplien l’abast de la comunicació sense incrementar proporcionalment el pressupost", "Eliminen la necessitat de tenir un pla de comunicació definit", "Garanteixen cobertura editorial favorable en tots els mitjans", "Substitueixen els canals propis que gestiona el projecte"],k:0,e:"Cada soci aporta els seus canals i la seva comunitat."}
]};
SS[10]=S;
})(window.SESS);
