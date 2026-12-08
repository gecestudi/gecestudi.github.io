(function(SS){
var S={n:3,bloc:"Bloc 1",title:"Contextualització, anàlisi i diagnosi",
lead:"Quina realitat sustenta el projecte? Què en podem concloure?",
cats:{ctx:"Context i entorn",ter:"Territori i sector",agt:"Antecedents i agents",mer:"Mercat i competència",dia:"DAFO i diagnosi"},

taules:[
{id:"t-entorn",h:"Entorn general i entorn específic",cols:["","Entorn general","Entorn específic"],rows:[
["Què és","Factors amplis que afecten el conjunt de la realitat social, econòmica i cultural.","Factors que incideixen directament sobre el projecte concret i els seus agents."],
["Relació amb el projecte","Afecten qualsevol projecte, per extensió de la societat.","Relació més directa i immediata; és on el projecte negocia recursos, construeix relacions i es posiciona."],
["Exemples a Animac","Polítiques culturals públiques, digitalització dels formats, accessibilitat, sostenibilitat i competència creixent per l’atenció dels públics.","Festivals d’animació, escoles i universitats, estudis de creació, creadors independents, equipaments de Lleida, proveïdors, mitjans i administracions locals i autonòmiques."]]},
{id:"t-territori",h:"Les quatre dimensions de la dinàmica territorial",cols:["Dimensió","Què s’hi analitza"],rows:[
["Població","Estructura social, mobilitat i demografia dels públics potencials."],
["Equipaments","Oferta cultural existent i patrons de consum al territori."],
["Creadors","Associacions, xarxes professionals i agents culturals actius."],
["Identitat","Patrimoni, recursos específics, mancances i oportunitats locals."]]},
{id:"t-lleida",h:"Lleida: possible fortalesa o possible debilitat",cols:["Possible fortalesa","Possible debilitat"],rows:[
["Escala humana i gestionable.","Menor massa crítica industrial."],
["Proximitat entre professionals i públic.","Connectivitat i accessibilitat limitades."],
["Identitat diferenciada respecte dels grans centres.","Mercat potencial més reduït."],
["Menys soroll competitiu.","Distància respecte de grans centres audiovisuals com Barcelona o Madrid."]]},
{id:"t-cadena",h:"La cadena de valor audiovisual",cols:["Fase","Què fa"],rows:[
["Creació","Fase inicial d’ideació i desenvolupament del concepte."],
["Producció","Procés de filmació i muntatge del contingut."],
["Distribució","Venda de drets per a l’exhibició."],
["Exhibició","Presentació del contingut al públic final."]]},
{id:"t-dinsect",h:"Les quatre preguntes de la dinàmica sectorial",cols:["Pregunta","Què cal identificar"],rows:[
["Qui hi actua?","Els agents principals: empreses, creadors, institucions, plataformes i intermediaris."],
["Com circulen les obres?","Els models de distribució i exhibició dominants i emergents."],
["Quines tecnologies transformen el sector?","IA, streaming, noves plataformes i formats interactius, que reconfiguren la cadena de valor."],
["Quines tendències ens afecten?","Internacionalització, concentració industrial, sostenibilitat i nous models de finançament."]]},
{id:"t-agents",h:"Tres preguntes per analitzar un ecosistema d’agents",cols:["Pregunta","Què es pretén detectar"],rows:[
["Qui depèn de qui?","Relacions de dependència mútua o asimètrica entre agents."],
["Qui aporta què?","Recursos econòmics, legitimitat, talent, espais, visibilitat o xarxes."],
["On hi ha una dependència crítica?","Els nodes on una ruptura podria comprometre el projecte sencer."]]},
{id:"t-animac-agents",h:"Els agents d’Animac",cols:["Agents","Funció"],rows:[
["Ajuntament de Lleida i institucions","Organització, responsabilitat pública i suport institucional principal."],
["Escoles i universitats","Educació, mediació cultural, formació de talent emergent i noves audiències."],
["Professionals i creadors","Contingut, coneixement sectorial i connexió amb la indústria de l’animació."],
["Proveïdors, empreses i mitjans","Serveis de producció, logística, visibilitat i comunicació del festival."]]},
{id:"t-mercat",h:"Oferta, demanda i tendència",cols:["Concepte","Definició"],rows:[
["Oferta","Conjunt de productes, serveis, continguts o experiències disponibles en un mercat donat en un moment concret."],
["Demanda","Necessitats, interessos o disposició real dels públics per accedir-hi, participar-hi o adquirir-los."],
["Tendència","Patró de canvi sostingut que pot modificar comportaments, necessitats, tecnologies o models. Una moda puntual no és necessàriament una tendència."]]},
{id:"t-comp",h:"Tipologies de competència i exemples per a un festival d’animació",cols:["Tipologia","Definició","Exemple"],rows:[
["Competència directa","Projectes amb oferta i necessitat coberta molt similars; comparteixen públic objectiu i recursos de manera equivalent.","Altres festivals especialitzats en animació com Annecy, Sitges o Fantoche, que disputen les mateixes estrenes i talent."],
["Competència indirecta","Propostes diferents que competeixen per alguns dels mateixos públics o recursos, però no de forma central.","Altres festivals audiovisuals o culturals de Catalunya, que competeixen per finançament institucional i públic."]]},
{id:"t-bench",h:"Els tres passos del benchmarking",cols:["Pas","Què es fa"],rows:[
["1. Descripció","Descriure la pràctica o model que s’analitza en el referent."],
["2. Per què funciona?","Comprendre les condicions que expliquen l’èxit o l’eficàcia d’aquella pràctica."],
["3. Què podem adaptar?","Identificar el principi transferible al nostre context i descartar allò que no s’aplica."]]},
{id:"t-annecy",h:"Benchmark d’Annecy aplicat a Lleida",cols:["Transferible","No transferible"],rows:[
["Articulació entre programa cultural, formació i sector professional en un mateix espai i temps.","Recursos, ecosistema industrial, escala internacional, calendari i infraestructura acumulada durant dècades."]]},
{id:"t-dafo",h:"Estructura del DAFO",cols:["","Positiu","Negatiu"],rows:[
["Intern al projecte","Fortaleses","Debilitats"],
["Extern al projecte","Oportunitats","Amenaces"]]},
{id:"t-dafo-animac",h:"DAFO d’Animac",cols:["Fortaleses","Debilitats","Oportunitats","Amenaces"],rows:[
["30 edicions de trajectòria acumulada","Recursos limitats i dependència institucional","Internacionalització creixent del sector","Nous festivals especialitzats emergents"],
["Identitat especialitzada i reconeguda","Complexitat de gestió creixent","Talent emergent i nous creadors","Competència per l’atenció dels públics"],
["Projecció internacional consolidada","Menor escala industrial a Lleida","Aliances professionals i xarxes","Augment de costos de producció"],
["Articulació d’exhibició, educació i sector","Fragilitat davant de canvis polítics","Nous formats i tecnologies (IA, VR)","Concentració creixent de la indústria"]]},
{id:"t-diag",h:"Les tres preguntes de la diagnosi",cols:["Pregunta","Què es respon"],rows:[
["Quina situació hem detectat?","Descripció precisa de la realitat identificada a través de l’anàlisi."],
["Per què és rellevant?","Argumentació de per què aquest fet o situació importa per al projecte concret."],
["Quin repte se’n deriva?","Identificació del problema, necessitat, oportunitat o repte que requereix una resposta en el disseny."]]},
{id:"t-qualitats",h:"Què fa una bona diagnosi",cols:["Qualitat","Què implica"],rows:[
["Selecciona","No tot el que s’ha analitzat és igual d’important: tria allò que realment condiciona el projecte."],
["Interpreta","Explica què significa la realitat detectada per al projecte concret, en el seu context específic."],
["Relaciona","Connecta factors interns i externs per revelar tensions i oportunitats que no serien visibles per separat."],
["Prioritza i orienta","Identifica els reptes que requereixen una resposta i prepara les decisions que es prendran al Bloc 2."]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Context","En quina realitat haurà d’actuar el projecte?"],
["Entorn","Quins factors externs el condicionen?"],
["Territori","On actua i quines característiques tenen l’espai social i els seus agents?"],
["Sector","Quin sistema professional, creatiu i productiu l’envolta?"],
["Antecedents","D’on ve el projecte i què explica avui?"],
["Ecosistema d’agents","Qui hi influeix i de qui depèn?"],
["Mercat i competència","On pot aportar valor i com es posiciona?"],
["Benchmarking","Què podem aprendre dels referents i transferir?"],
["DAFO","Quins factors, interns i externs, són positius o negatius?"],
["Diagnosi","Quina situació hi ha, per què importa i quin repte se’n deriva?"]]}
],

objectius:[
"Contextualitzar: seleccionar informació contextual rellevant i pertinent per al projecte.",
"Diferenciar entorns: distingir entre l’entorn general i l’entorn específic del projecte.",
"Analitzar: examinar el territori, el sector, els antecedents, l’organització i l’ecosistema d’agents.",
"Entendre el mercat cultural i el benchmarking, i construir una diagnosi argumentada."],

estudia:[
{id:"lloc",h:"De la finalitat a la diagnosi",b:[
{p:"Aquesta sessió és la segona i darrera etapa del Bloc 1. A la sessió 2 es van formular l’organització promotora, la missió, la visió, els valors, la finalitat i la funció social del projecte. Ara cal verificar què passa realment en la realitat sobre la qual es vol intervenir: comprendre el context en què es treballa i construir la diagnosi que orientarà les decisions següents."},
{cad:{h:"El camí del Bloc 1",passos:[["Finalitats","Sessió 2: es formula el sentit del projecte."],["Context i anàlisi","Sessió 3: es contrasta aquest sentit amb la realitat."],["Diagnosi","Sessió 3: es conclou què és rellevant i quins reptes en deriven."]]}},
{p:"La relació entre els tres moments es resumeix així: finalitat, més context, més anàlisi, donen la [[diagnosi]]. La finalitat marca cap on es vol anar; el context i l’anàlisi mostren des d’on es parteix; la diagnosi n’extreu les conclusions que alimentaran el Bloc 2."},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"contextualitzar",h:"Contextualitzar",b:[
{p:"[[contextualitzar|Contextualitzar]] és situar el projecte dins la realitat territorial, social, cultural, econòmica, institucional i sectorial en què haurà d’actuar. És comprendre els condicionants, els recursos, les mancances i les relacions que defineixen el terreny de joc. La idea central és que cal entendre la realitat abans de proposar-hi res."},
{p:"No es tracta d’acumular dades. El primer objectiu de la sessió és seleccionar informació contextual rellevant i pertinent per al projecte: no tot el que es pot saber del context és útil per prendre decisions."},
{ex:{h:"Animac en el seu context",p:"Un festival d’animació com Animac existeix en un context territorial, sectorial i institucional específic, que determina les seves possibilitats reals d’actuació."}}]},

{id:"entorn",h:"L’entorn: general i específic",b:[
{p:"L’[[entorn]] és el conjunt de factors externs que envolten una organització o un projecte i que en poden condicionar el desenvolupament. Se’n distingeixen dos nivells, que no s’han de confondre: l’[[entorn-general|entorn general]] i l’[[entorn-especific|entorn específic]]."},
{t:"t-entorn"},
{p:""},
{cas:{h:"Cas Animac",p:"Animac es veu condicionat per factors amplis (polítiques culturals públiques, digitalització dels formats, accessibilitat, sostenibilitat i competència creixent per l’atenció dels públics) i per agents directes del seu ecosistema (festivals d’animació, escoles i universitats, estudis de creació, creadors independents, equipaments de Lleida, proveïdors, mitjans i administracions locals i autonòmiques). Identificar-los permet entendre des d’on opera el festival i quines oportunitats i restriccions reals té."}},
{impl:"Per classificar un factor, convé preguntar-se si afecta tota la societat i, per extensió, qualsevol projecte (entorn general), o si afecta directament el projecte i els seus agents (entorn específic)."}]},

{id:"territori",h:"El territori i la dinàmica territorial",b:[
{p:"El [[territori]] és l’espai social on interactuen persones, identitats, recursos, equipaments, institucions i pràctiques culturals. Pot ser un barri, una ciutat, una comarca, un país o una xarxa transnacional. El territori condiciona públics, aliances, recursos, llenguatges i escala. Comprendre’l és indispensable per dissenyar intervencions realistes i pertinents, i no simples còpies d’experiències alienes."},
{p:"La [[dinamica-territorial|dinàmica territorial]] és l’anàlisi de les característiques i relacions pròpies del territori que poden condicionar el projecte. El criteri per seleccionar és identificar allò que pot canviar una decisió del projecte. La presentació l’organitza en quatre dimensions."},
{t:"t-territori"},
{p:"Un mateix projecte no funciona igual a tot arreu. Lleida, Barcelona, Estocolm o Ciutat de Mèxic impliquen escales radicalment diferents: canvien la mobilitat, l’oferta cultural, la competència, les xarxes professionals, els recursos disponibles, els costos operatius i les identitats culturals dominants. Una mateixa finalitat pot exigir dissenys completament diferents segons el territori on s’aplica. El territori condiciona el disseny: no és un factor decoratiu, sinó estructural."},
{p:"La ubicació a Lleida mostra bé que les condicions territorials són ambivalents. La presentació planteja el debat «fortalesa o debilitat?» i insisteix a analitzar-les amb precisió, en lloc d’assumir-les com a positives o negatives a priori."},
{t:"t-lleida"}]},

{id:"sector",h:"El sector i la indústria",b:[
{p:"Un [[sector]] és un conjunt d’activitats, organitzacions i professionals que comparteixen un àmbit de producció, distribució, exhibició o servei. La delimitació ha de ser prou precisa per permetre una anàlisi útil i comparativa. La presentació en cita sis exemples: audiovisual, editorial, publicitat, videojocs, música i arts escèniques."},
{p:"Es parla d’[[industria-audiovisual|indústria]] quan s’observa el sistema econòmic i productiu que permet crear, produir, distribuir i explotar béns o serveis de manera sostinguda i escalable. En l’àmbit audiovisual, la [[cadena-valor|cadena de valor]] inclou organitzacions de creació, desenvolupament, producció, distribució i exhibició, cadascuna amb lògiques i interessos propis."},
{t:"t-cadena"},
{p:"La [[dinamica-sectorial|dinàmica sectorial]] consisteix a entendre com evoluciona el sector en temps real. S’hi arriba responent quatre preguntes."},
{t:"t-dinsect"}]},

{id:"antecedents",h:"Origen i antecedents",b:[
{p:"Els [[antecedents]] són els fets, projectes, experiències o processos anteriors que ajuden a explicar l’origen o l’evolució de la situació actual. Conèixer-los permet identificar aprenentatges i trajectòries, mostra decisions acumulades, legitimitats i conflictes, i també pot revelar inèrcies o dependències que condicionen el present."},
{cas:{h:"Cas Animac",p:"Animac neix el 1996, en el context del centenari del cinema, amb el nom Cinemàgic 96, i posteriorment consolida una trajectòria pròpia fins a convertir-se en la Mostra Internacional de Cinema d’Animació de Catalunya. Aquesta trajectòria aporta marca, experiència, xarxa professional, memòria col·lectiva i legitimitat sectorial acumulada. Però també pot generar inèrcies organitzatives, dependències institucionals o resistència interna al canvi."}},
{impl:"Els antecedents tenen una doble lectura: expliquen allò que el projecte ja té (marca, xarxa, legitimitat) i allò que pot frenar-lo (inèrcies, dependències). Una bona anàlisi n’identifica les dues cares."}]},

{id:"agents",h:"L’ecosistema d’agents",b:[
{p:"Un [[agent]] és una persona, organització o institució que pot influir en el projecte o veure’s afectada per aquest. L’[[ecosistema-agents|ecosistema d’agents]] és la xarxa d’agents, recursos i relacions que fan possible o dificulten el funcionament d’un projecte: ecosistema és igual a agents, més relacions, més dependències."},
{t:"t-agents"},
{p:"La tercera pregunta introdueix la [[dependencia-critica|dependència crítica]]: un node de la xarxa on una ruptura podria comprometre el projecte sencer. Detectar-la permet anticipar riscos que una simple llista d’agents no mostra."},
{cas:{h:"Cas Animac",p:"El festival opera gràcies a una xarxa complexa d’agents amb funcions i graus d’influència molt diversos. Conèixer-los és imprescindible per gestionar el projecte amb eficàcia."}},
{t:"t-animac-agents"}]},

{id:"mercat",h:"El mercat cultural",b:[
{p:"En cultura i comunicació, el [[mercat]] és l’espai on coincideixen oferta, demanda, agents, recursos i condicions d’accés. Analitzar-lo serveix per saber on pot aportar valor el projecte i com es posiciona respecte d’altres iniciatives. Els projectes culturals competeixen alhora per diversos recursos: diners, temps, atenció del públic, talent, visibilitat, finançament, estrenes, espais i legitimitat sectorial."},
{p:"Tres conceptes fonamentals permeten analitzar qualsevol mercat cultural: l’[[oferta]], la [[demanda]] i la [[tendencia|tendència]]."},
{t:"t-mercat"},
{impl:"Per no confondre moda i tendència, cal buscar evidències que el canvi és sostingut. Una moda puntual no és necessàriament una tendència."}]},

{id:"competencia",h:"La competència",b:[
{p:"Hi ha [[competencia|competència]] quan dos o més agents aspiren a obtenir algun recurs, públic, oportunitat o posició que no és il·limitat. En cultura es pot competir per públic, temps, atenció, talent, finançament, estrenes, patrocinadors o visibilitat. La relació competitiva sempre s’ha d’argumentar amb evidències concretes."},
{p:"Cal distingir dues tipologies: la [[comp-directa|competència directa]] i la [[comp-indirecta|competència indirecta]]."},
{t:"t-comp"},
{impl:"Per distingir directa i indirecta, cal preguntar-se si el projecte comparteix amb l’altre una oferta i una necessitat molt similars, o només alguns públics o recursos. Cada classificació s’ha d’argumentar amb evidències."}]},

{id:"benchmarking",h:"El benchmarking",b:[
{p:"El [[benchmarking]] és un procés sistemàtic de comparació amb projectes o organitzacions de referència per identificar pràctiques, criteris o processos dels quals es pot aprendre i, si escau, adaptar-los al context propi. No es tracta de copiar, sinó d’entendre per transferir."},
{t:"t-bench"},
{cas:{h:"Cas pràctic: Annecy",p:"El Festival d’Animació d’Annecy (França) permet observar la connexió entre festival, mercat professional, talent, formació i ciutat. L’objectiu és comprendre quins principis organitzatius podrien ser transferibles al context de Lleida."}},
{t:"t-annecy"},
{impl:"El criteri decisiu és la transferibilitat: es pot transferir el principi, no les condicions acumulades que el fan possible en el referent."}]},

{id:"dafo",h:"El DAFO",b:[
{p:"El [[dafo|DAFO]] és una eina de síntesi que classifica factors rellevants segons si són interns o externs al projecte, i positius o negatius per al seu desenvolupament. El seu valor rau en la síntesi argumentada, no en la llista exhaustiva."},
{t:"t-dafo"},
{p:"La distinció entre intern i extern és la que més errors provoca. Les fortaleses i les debilitats són característiques del propi projecte; les oportunitats i les amenaces vénen de l’entorn."},
{t:"t-dafo-animac"}]},

{id:"diagnosi",h:"La diagnosi",b:[
{p:"La [[diagnosi]] és la conclusió argumentada de l’anàlisi i el resultat final del Bloc 1. No torna a descriure el context ni repeteix el DAFO: selecciona i interpreta allò que és realment rellevant per al projecte i en deriva els reptes prioritaris que hauran d’orientar les decisions del Bloc 2."},
{t:"t-diag"},
{p:"La presentació ho resumeix amb una fórmula: analitzar és entendre, diagnosticar és concloure. Una bona diagnosi té quatre qualitats."},
{t:"t-qualitats"},
{p:"La presentació en dona tres exemples de formulació. El primer parteix de la trajectòria d’Animac: la de 30 edicions aporta reconeixement, experiència i legitimitat, però exigeix revisar periòdicament formats i línies de treball per evitar que la continuïtat es converteixi en inèrcia. El segon contrasta dos fets: l’elevat consum audiovisual juvenil contrasta amb la seva baixa participació en l’oferta cultural analitzada, fet que evidencia una oportunitat per desenvolupar formes de participació més adequades a aquest col·lectiu. El tercer és sobre els agents: la presència de diversos agents que treballen sobre una mateixa necessitat genera possibilitats de cooperació, però també risc de solapament si no se’n defineixen adequadament els rols."},
{impl:"En els tres exemples es repeteix la mateixa estructura: es parteix d’una situació detectada, s’explica per què és rellevant i se’n deriva un repte o una oportunitat. Aquest és el criteri per comprovar si una frase és una diagnosi o només una descripció."}]},

{id:"sintesi",h:"Síntesi i connexions amb altres sessions",b:[
{p:"El Bloc 1 es tanca amb la diagnosi. La sessió 2 va formular el sentit del projecte; la sessió 3 l’ha contrastat amb la realitat i n’ha extret els reptes. Només ara el projecte té arguments per prendre decisions, que és el que fa el Bloc 2."},
{t:"t-resum"},
{p:"Dues connexions s’han de tenir presents. El DAFO i la diagnosi alimenten la definició dels destinataris i dels objectius del Bloc 2. I l’anàlisi de l’ecosistema d’agents i de la competència anticipa decisions posteriors sobre organització, recursos i comunicació."}]}
],

concepts:[
{id:"contextualitzar",t:"Contextualitzar",cat:"ctx",sec:"contextualitzar",d:"Situar el projecte dins la realitat territorial, social, cultural, econòmica, institucional i sectorial en què haurà d’actuar. És entendre la realitat abans de proposar-hi res.",ex:"Un festival d’animació existeix en un context territorial, sectorial i institucional que en determina les possibilitats reals.",no:"Acumular dades sense seleccionar-ne les rellevants.",r:["entorn","territori"]},
{id:"entorn",t:"Entorn",cat:"ctx",sec:"entorn",d:"Conjunt de factors externs que envolten una organització o un projecte i que en poden condicionar el desenvolupament.",ex:"Les polítiques culturals públiques i els festivals similars són factors d’entorn.",no:"El propi projecte o la seva organització interna.",r:["entorn-general","entorn-especific"]},
{id:"entorn-general",t:"Entorn general",cat:"ctx",sec:"entorn",d:"Factors amplis que afecten el conjunt de la societat i, per extensió, qualsevol projecte.",ex:"Polítiques culturals públiques o digitalització dels formats.",no:"Entorn específic.",r:["entorn","entorn-especific"]},
{id:"entorn-especific",t:"Entorn específic",cat:"ctx",sec:"entorn",d:"Factors i actors que incideixen directament sobre el projecte concret i els seus agents.",ex:"Festivals d’animació, escoles i universitats o creadors independents.",no:"Entorn general.",r:["entorn","entorn-general"]},
{id:"territori",t:"Territori",cat:"ter",sec:"territori",d:"Espai social on interactuen persones, identitats, recursos, equipaments, institucions i pràctiques culturals. Pot ser un barri, una ciutat, una comarca, un país o una xarxa transnacional.",ex:"Lleida, Barcelona, Estocolm o Ciutat de Mèxic impliquen escales molt diferents.",no:"Un factor decoratiu: és estructural.",r:["dinamica-territorial"]},
{id:"dinamica-territorial",t:"Dinàmica territorial",cat:"ter",sec:"territori",d:"Anàlisi de les característiques i relacions pròpies del territori que poden condicionar el projecte. Inclou població, equipaments, creadors i identitat.",ex:"Mobilitat dels públics potencials, oferta cultural existent i xarxes professionals actives.",no:"Una llista de dades demogràfiques sense efecte en les decisions.",r:["territori"]},
{id:"sector",t:"Sector",cat:"ter",sec:"sector",d:"Conjunt d’activitats, organitzacions i professionals que comparteixen un àmbit de producció, distribució, exhibició o servei. Ha d’estar delimitat amb precisió.",ex:"Audiovisual, editorial, publicitat, videojocs, música o arts escèniques.",no:"Indústria, que es refereix al sistema productiu sostingut i escalable.",r:["industria-audiovisual","dinamica-sectorial"]},
{id:"industria-audiovisual",t:"Indústria audiovisual",cat:"ter",sec:"sector",d:"Sistema econòmic i productiu que permet crear, produir, distribuir i explotar béns o serveis de manera sostinguda i escalable.",ex:"Organitzacions de creació, producció, distribució i exhibició.",no:"Qualsevol activitat audiovisual, també l’aïllada o puntual.",r:["cadena-valor","sector"]},
{id:"cadena-valor",t:"Cadena de valor audiovisual",cat:"ter",sec:"sector",d:"Seqüència d’organitzacions de creació, desenvolupament, producció, distribució i exhibició, cadascuna amb lògiques i interessos propis.",ex:"Del concepte inicial a la presentació del contingut al públic final.",no:"Una única fase del procés.",r:["industria-audiovisual"]},
{id:"dinamica-sectorial",t:"Dinàmica sectorial",cat:"ter",sec:"sector",d:"Anàlisi de com evoluciona el sector en temps real: qui hi actua, com circulen les obres, quines tecnologies el transformen i quines tendències l’afecten.",ex:"IA, streaming, concentració industrial i nous models de finançament.",no:"Una descripció estàtica del sector.",r:["sector","tendencia"]},
{id:"antecedents",t:"Antecedents",cat:"agt",sec:"antecedents",d:"Fets, projectes, experiències o processos anteriors que ajuden a explicar l’origen o l’evolució de la situació actual. Poden aportar legitimitat o revelar inèrcies i dependències.",ex:"Animac neix el 1996 amb el nom Cinemàgic 96.",no:"Una cronologia sense interpretació.",r:["ecosistema-agents"]},
{id:"agent",t:"Agent",cat:"agt",sec:"agents",d:"Persona, organització o institució que pot influir en el projecte o veure’s afectada per aquest.",ex:"Escoles i universitats, proveïdors, mitjans o administracions.",no:"Només els qui participen directament en l’organització.",r:["ecosistema-agents"]},
{id:"ecosistema-agents",t:"Ecosistema d’agents",cat:"agt",sec:"agents",d:"Xarxa d’agents, recursos i relacions que fan possible o dificulten el funcionament d’un projecte. Ecosistema és igual a agents, més relacions, més dependències.",ex:"Animac opera gràcies a una xarxa d’agents amb funcions i graus d’influència diversos.",no:"Una simple llista d’agents.",r:["agent","dependencia-critica"]},
{id:"dependencia-critica",t:"Dependència crítica",cat:"agt",sec:"agents",d:"Node de la xarxa on una ruptura podria comprometre el projecte sencer.",ex:"Un agent del qual depèn el suport principal del projecte.",no:"Qualsevol relació entre agents.",r:["ecosistema-agents"]},
{id:"mercat",t:"Mercat",cat:"mer",sec:"mercat",d:"En cultura i comunicació, espai on coincideixen oferta, demanda, agents, recursos i condicions d’accés. Serveix per saber on pot aportar valor el projecte.",ex:"Els projectes culturals competeixen alhora per diners, temps, atenció, talent i visibilitat.",no:"Un espai només de transaccions econòmiques.",r:["oferta","demanda"]},
{id:"oferta",t:"Oferta",cat:"mer",sec:"mercat",d:"Conjunt de productes, serveis, continguts o experiències disponibles en un mercat donat en un moment concret.",ex:"La programació cultural existent en un territori.",no:"Demanda.",r:["demanda","mercat"]},
{id:"demanda",t:"Demanda",cat:"mer",sec:"mercat",d:"Necessitats, interessos o disposició real dels públics per accedir als productes o serveis, participar-hi o adquirir-los.",ex:"Disposició real d’un col·lectiu a participar en una activitat.",no:"Oferta.",r:["oferta","mercat"]},
{id:"tendencia",t:"Tendència",cat:"mer",sec:"mercat",d:"Patró de canvi sostingut que pot modificar comportaments, necessitats, tecnologies o models.",ex:"Internacionalització o concentració industrial del sector.",no:"Una moda puntual, que no és necessàriament una tendència.",r:["mercat","dinamica-sectorial"]},
{id:"competencia",t:"Competència",cat:"mer",sec:"competencia",d:"Situació en què dos o més agents aspiren a obtenir un recurs, públic, oportunitat o posició que no és il·limitat. S’ha d’argumentar amb evidències concretes.",ex:"Competir per públic, temps, atenció, talent o finançament.",no:"Un judici automàtic sense evidències.",r:["comp-directa","comp-indirecta"]},
{id:"comp-directa",t:"Competència directa",cat:"mer",sec:"competencia",d:"Projectes amb oferta i necessitat coberta molt similars, que comparteixen públic objectiu i recursos de manera equivalent.",ex:"Altres festivals especialitzats en animació, com Annecy, Sitges o Fantoche.",no:"Competència indirecta.",r:["comp-indirecta","competencia"]},
{id:"comp-indirecta",t:"Competència indirecta",cat:"mer",sec:"competencia",d:"Propostes diferents que competeixen per alguns dels mateixos públics o recursos, però no de forma central.",ex:"Altres festivals audiovisuals o culturals de Catalunya que competeixen per finançament institucional.",no:"Competència directa.",r:["comp-directa","competencia"]},
{id:"benchmarking",t:"Benchmarking",cat:"mer",sec:"benchmarking",d:"Procés sistemàtic de comparació amb projectes o organitzacions de referència per identificar pràctiques de les quals aprendre i adaptar-les. No és copiar, sinó entendre per transferir.",ex:"Annecy: es pot transferir l’articulació entre programa, formació i sector, però no l’escala ni la infraestructura.",no:"Copiar un referent.",r:["competencia"]},
{id:"dafo",t:"DAFO",cat:"dia",sec:"dafo",d:"Eina de síntesi que classifica factors rellevants segons si són interns o externs, i positius o negatius. El valor és la síntesi argumentada, no la llista exhaustiva.",ex:"Fortaleses i debilitats (internes); oportunitats i amenaces (externes).",no:"La diagnosi.",r:["diagnosi"]},
{id:"diagnosi",t:"Diagnosi",cat:"dia",sec:"diagnosi",d:"Conclusió argumentada de l’anàlisi. Selecciona i interpreta allò rellevant i en deriva els reptes prioritaris per orientar les decisions del Bloc 2.",ex:"Situació detectada, per què és rellevant i quin repte se’n deriva.",no:"Una nova descripció del context o una repetició del DAFO.",r:["dafo","contextualitzar"]}
],

act:[
{id:"a1",k:"class",h:"Entorn general o entorn específic?",t:"Classifica cada factor d’Animac. Pensa si afecta qualsevol projecte o directament aquest.",o:["Entorn general","Entorn específic"],r:[
["Polítiques culturals públiques.",0,"Factor ampli que afecta qualsevol projecte.","entorn-general"],
["Festivals d’animació.",1,"Projectes similars que incideixen directament en el projecte.","entorn-especific"],
["Digitalització dels formats.",0,"Factor ampli que afecta el conjunt de la realitat.","entorn-general"],
["Escoles i universitats.",1,"Actors amb relació directa amb el projecte.","entorn-especific"],
["Sostenibilitat.",0,"Factor ampli que afecta qualsevol projecte.","entorn-general"],
["Creadors independents.",1,"Actors directes de l’ecosistema del projecte.","entorn-especific"]]},
{id:"a2",k:"class",h:"Quin tipus de relació competitiva és?",t:"Assigna cada situació a la tipologia que li correspon.",o:["Competència directa","Competència indirecta"],r:[
["Un altre festival especialitzat en animació que disputa les mateixes estrenes i el mateix talent.",0,"Oferta i necessitat molt similars, amb públic i recursos equivalents.","comp-directa"],
["Un festival cultural de Catalunya que competeix pel mateix finançament institucional, però amb una proposta diferent.",1,"Competeix per alguns dels mateixos recursos, però no de forma central.","comp-indirecta"],
["Un festival d’animació especialitzat amb la mateixa oferta i públic que el projecte.",0,"Comparteix públic objectiu i recursos de manera equivalent.","comp-directa"],
["Una proposta cultural d’un altre àmbit que comparteix només una part dels públics del projecte.",1,"Competeix per alguns dels mateixos públics, però no de forma central.","comp-indirecta"]]},
{id:"a3",k:"class",h:"Classifica els factors del DAFO",t:"Decideix si cada factor és una fortalesa, una debilitat, una oportunitat o una amenaça. Recorda la lògica intern o extern, positiu o negatiu.",o:["Fortalesa","Debilitat","Oportunitat","Amenaça"],r:[
["30 edicions de trajectòria acumulada.",0,"Característica interna i positiva.","dafo"],
["Recursos limitats i dependència institucional.",1,"Característica interna i negativa.","dafo"],
["Internacionalització creixent del sector.",2,"Factor extern i positiu.","dafo"],
["Nous festivals especialitzats emergents.",3,"Factor extern i negatiu.","dafo"],
["Fragilitat davant de canvis polítics.",1,"Característica interna i negativa del projecte.","dafo"],
["Nous formats i tecnologies, com la IA o la realitat virtual.",2,"Factor extern i positiu.","dafo"],
["Augment dels costos de producció.",3,"Factor extern i negatiu.","dafo"],
["Projecció internacional consolidada.",0,"Característica interna i positiva.","dafo"]]},
{id:"a4",k:"class",h:"Relaciona cada definició amb el concepte",t:"Tria el concepte que correspon a cada definició.",o:["Contextualitzar","Territori","Sector","Antecedents","Agent","Benchmarking","Diagnosi"],r:[
["Situar el projecte dins la realitat en què haurà d’actuar.",0,"És entendre la realitat abans de proposar-hi res.","contextualitzar"],
["Espai social on interactuen persones, identitats, recursos, equipaments i institucions.",1,"Pot ser un barri, una ciutat, un país o una xarxa transnacional.","territori"],
["Conjunt d’activitats, organitzacions i professionals d’un mateix àmbit.",2,"Cal delimitar-lo amb precisió per fer-ne una anàlisi útil.","sector"],
["Fets i experiències anteriors que expliquen l’origen o l’evolució de la situació actual.",3,"Poden aportar legitimitat o inèrcies.","antecedents"],
["Persona, organització o institució que pot influir en el projecte o veure’s afectada per aquest.",4,"Els agents formen l’ecosistema del projecte.","agent"],
["Comparació sistemàtica amb referents per identificar pràctiques transferibles.",5,"No és copiar, sinó entendre per transferir.","benchmarking"],
["Conclusió argumentada de l’anàlisi que deriva reptes prioritaris.",6,"Analitzar és entendre; diagnosticar és concloure.","diagnosi"]]},
{id:"a5",k:"class",h:"Detecta l’error conceptual",t:"Indica si cada afirmació és correcta o conté un error.",o:["Correcta","Conté un error"],r:[
["Una moda puntual és, per definició, una tendència.",1,"Una tendència és un patró de canvi sostingut; una moda puntual no ho és necessàriament.","tendencia"],
["La relació competitiva s’ha d’argumentar amb evidències concretes.",0,"És un criteri explícit de l’anàlisi de la competència.","competencia"],
["El valor del DAFO rau en la llista exhaustiva de factors.",1,"El valor rau en la síntesi argumentada, no en la llista exhaustiva.","dafo"],
["La diagnosi repeteix el DAFO per tancar el Bloc 1.",1,"No repeteix el context ni el DAFO: selecciona, interpreta i en deriva reptes.","diagnosi"],
["El benchmarking consisteix a copiar un referent d’èxit.",1,"No es tracta de copiar, sinó d’entendre per transferir.","benchmarking"],
["Les condicions territorials de Lleida s’han d’assumir com a positives o negatives a priori.",1,"Són ambivalents i cal analitzar-les amb precisió.","territori"],
["Un agent és només qui forma part de l’organització que impulsa el projecte.",1,"Un agent és qualsevol persona, organització o institució que pot influir en el projecte o veure’s afectada.","agent"],
["El territori condiciona el disseny: és un factor estructural.",0,"No és un factor decoratiu, sinó estructural.","territori"]]},
{id:"a6",k:"cas",h:"Cas: quina frase és una diagnosi?",t:"Un equip ha analitzat la participació cultural dels joves. Quina d’aquestes frases és una diagnosi?",c:"diagnosi",o:[
["L’elevat consum audiovisual juvenil contrasta amb la baixa participació en l’oferta cultural analitzada, cosa que evidencia l’oportunitat de desenvolupar formes de participació més adequades.","Parteix d’una situació detectada, n’explica la rellevància i en deriva una oportunitat: és una diagnosi."],
["Els joves consumeixen contingut audiovisual i hi ha una oferta cultural a la ciutat.","Descriu el context sense interpretar-lo ni derivar-ne cap repte."],
["Hem identificat fortaleses, debilitats, oportunitats i amenaces del projecte.","Resumeix l’eina utilitzada, però no n’extreu cap conclusió ni cap repte."]],k0:0},
{id:"a7",k:"cas",h:"Cas: què es pot transferir d’Annecy?",t:"Un equip fa el benchmark del Festival d’Animació d’Annecy per al seu projecte a Lleida. Quin plantejament és més coherent?",c:"benchmarking",o:[
["Aprofitar el principi d’articular programa cultural, formació i sector professional, i descartar allò que depèn de condicions que Lleida no té.","Identifica el principi transferible i descarta allò que no s’aplica."],
["Replicar l’escala internacional i la infraestructura d’Annecy des de la primera edició.","Recursos, escala i infraestructura acumulada durant dècades no són transferibles."],
["Copiar el calendari i el programa d’Annecy per assegurar-se el mateix resultat.","El benchmarking no és copiar, sinó entendre per transferir."]],k0:0},
{id:"a8",k:"cas",h:"Cas: com analitzar Lleida?",t:"Quin enfocament és més sòlid per analitzar l’efecte de la ubicació a Lleida en un projecte audiovisual?",c:"territori",o:[
["Analitzar-la com a ambivalent: l’escala humana pot ser una fortalesa i la menor massa crítica una debilitat, amb evidències.","Evita assumir condicions positives o negatives a priori i les analitza amb precisió."],
["Assumir que és una debilitat perquè és lluny de Barcelona o Madrid.","Assumeix a priori una condició negativa, quan també hi ha possibles fortaleses."],
["Assumir que és una fortalesa perquè hi ha menys competència i la gent es coneix.","Assumeix a priori una condició positiva i ignora les possibles debilitats."]],k0:0},
{id:"a9",k:"obert",h:"Del DAFO a la diagnosi",ctx:"A partir del DAFO d’Animac, un equip escriu com a diagnosi: «Animac té 30 edicions, identitat especialitzada i projecció internacional, però recursos limitats i dependència institucional».",pre:["Aquesta frase és una diagnosi o una llista del DAFO resumida?","Quina situació detecta? Per què és rellevant? Quin repte se’n deriva?","Quins factors interns i externs es podrien relacionar per revelar una tensió?"],mod:"Orientació: la frase repeteix el DAFO i no concreta cap repte. Una diagnosi relacionaria factors, per exemple: la trajectòria de 30 edicions aporta reconeixement, experiència i legitimitat, però exigeix revisar periòdicament formats i línies de treball per evitar que la continuïtat es converteixi en inèrcia. Aquesta formulació és la de la presentació, no l’única possible.",cri:["Parteix d’una situació detectada.","Explica per què és rellevant per al projecte.","Deriva un repte o una oportunitat.","Relaciona factors, no els enumera."],c:"diagnosi"},
{id:"a10",k:"obert",h:"Dependències crítiques a l’ecosistema d’Animac",ctx:"Animac compta amb l’Ajuntament de Lleida i institucions, escoles i universitats, professionals i creadors, i proveïdors, empreses i mitjans.",pre:["Qui depèn de qui? Qui aporta què?","Quin d’aquests agents aporta el suport institucional principal?","Quin risc apareix si es produïs una ruptura en una dependència crítica?","Quina debilitat del DAFO d’Animac s’hi relaciona?"],mod:"Orientació: l’Ajuntament de Lleida aporta organització, responsabilitat pública i suport institucional principal. El DAFO d’Animac assenyala la dependència institucional i la fragilitat davant de canvis polítics com a debilitats, així que una dependència crítica pot ser aquí un risc de continuïtat. Aquest raonament és una proposta d’anàlisi, no una afirmació de la presentació.",cri:["Identifica qui aporta què.","Localitza almenys una dependència crítica.","Explica què es compromet si es trenca.","Relaciona l’anàlisi amb el DAFO."],c:"dependencia-critica"},
{id:"a11",k:"obert",h:"La mateixa finalitat en quatre ciutats",ctx:"Un projecte audiovisual té la mateixa finalitat a Lleida, Barcelona, Estocolm i Ciutat de Mèxic.",pre:["Què canvia d’una ciutat a una altra?","Per què una mateixa finalitat pot exigir dissenys diferents?","Quines dimensions de la dinàmica territorial et serveixen per comparar-les?"],mod:"Orientació: canvien la mobilitat, l’oferta cultural, la competència, les xarxes professionals, els recursos, els costos operatius i les identitats culturals dominants. Per això el territori condiciona el disseny i no és un factor decoratiu. La comparació s’organitza amb les quatre dimensions: població, equipaments, creadors i identitat.",cri:["Distingeix finalitat i disseny.","Utilitza dimensions de la dinàmica territorial.","Conclou que el territori és estructural."],c:"territori"},
{id:"a12",k:"obert",h:"Moda o tendència?",ctx:"Un col·lectiu professional comenta que una determinada pràctica audiovisual ha tingut molta presència recent. Un equip proposa tractar-la com una tendència del sector.",pre:["Quines evidències caldria buscar abans de dir que és una tendència?","Què distingeix una moda puntual d’un patró de canvi sostingut?","Quin ús li donaries a la diagnosi?"],mod:"Orientació: una tendència és un patró de canvi sostingut que pot modificar comportaments, necessitats, tecnologies o models; una moda puntual no ho és necessàriament. Cal evidències que el canvi persisteix i que afecta el sector, i només llavors s’integra en la diagnosi.",cri:["Defineix tendència amb el criteri de sostenibilitat.","Demana evidències concretes.","Conclou què es faria en la diagnosi."],c:"tendencia"}
],

test:[
{id:"s3q01",c:"contextualitzar",niv:1,q:"Què vol dir contextualitzar un projecte?",o:["Situar-lo dins la realitat territorial, social, cultural, econòmica i sectorial on actuarà","Descriure l’organització promotora i explicar amb detall la trajectòria històrica que ha seguit fins avui","Definir els objectius i les activitats que s’executaran en cada edició","Recollir el màxim de dades disponibles sobre el sector i el territori"],k:0,e:"Contextualitzar és entendre la realitat abans de proposar-hi res, seleccionant la informació rellevant."},
{id:"s3q02",c:"entorn",niv:1,q:"Què és l’entorn d’un projecte?",o:["El conjunt de factors externs que en poden condicionar el desenvolupament","El conjunt de recursos interns i d’equips humans de què disposa l’organització promotora","El col·lectiu de persones destinatàries a qui s’adreça el projecte","L’espai físic concret on es porten a terme les activitats previstes"],k:0,e:"L’entorn és el conjunt de factors externs que envolten el projecte i en poden condicionar el desenvolupament."},
{id:"s3q03",c:"entorn-general",niv:1,q:"Quin dels factors següents pertany a l’entorn general?",o:["La digitalització de les plataformes i dels formats","Els festivals especialitzats amb una oferta similar","Els proveïdors habituals del projecte","Els públics ja existents del projecte"],k:0,e:"La digitalització és un factor tecnològic ampli; els altres són actors de l’entorn específic."},
{id:"s3q04",c:"territori",niv:1,q:"Quina definició correspon al territori?",o:["L’espai social on interactuen persones, identitats, recursos i institucions culturals","L’àmbit administratiu on l’organització promotora té competències reconegudes per la normativa","El mercat geogràfic on es compra i es ven una determinada oferta cultural","El conjunt d’equipaments i d’espais físics on es fan les activitats"],k:0,e:"El territori és un espai social i pot ser un barri, una ciutat, un país o una xarxa transnacional."},
{id:"s3q05",c:"diagnosi",niv:1,q:"Quin és el resultat final del Bloc 1?",o:["La diagnosi","El DAFO","La finalitat","L’anàlisi del mercat"],k:0,e:"El Bloc 1 acaba amb la diagnosi: la conclusió argumentada de l’anàlisi."},
{id:"s3q06",c:"entorn-especific",niv:2,q:"Què caracteritza l’entorn específic respecte de l’entorn general?",o:["Incideix de manera directa i immediata sobre el projecte i els seus agents","Afecta el conjunt de la societat i, per extensió, qualsevol altre projecte","Inclou factors econòmics i legals que afecten els projectes del mateix sector","Només inclou els competidors directes que comparteixen públic objectiu"],k:0,e:"L’entorn específic és on el projecte negocia recursos, construeix relacions i es posiciona."},
{id:"s3q07",c:"dinamica-territorial",niv:2,q:"Quin és el criteri per seleccionar què analitzar en la dinàmica territorial?",o:["Allò que pot canviar una decisió del projecte concret","Tot allò que és mesurable i quantificable en el territori","Allò que ja ha aparegut en projectes anteriors similars","Les dades demogràfiques que són disponibles en fonts oficials"],k:0,e:"Es tracta d’identificar allò que pot canviar una decisió del projecte."},
{id:"s3q08",c:"sector",niv:2,q:"Quina característica ha de tenir la delimitació d’un sector?",o:["Prou precisió per permetre una anàlisi útil i comparativa","Prou amplitud per incloure els agents que són possibles en cada cas","La màxima coincidència amb el territori on actua el projecte","La màxima semblança amb altres sectors culturals i comunicatius"],k:0,e:"Un sector s’ha de delimitar amb prou precisió per fer una anàlisi útil i comparativa."},
{id:"s3q09",c:"cadena-valor",niv:2,q:"Quina seqüència recull la cadena de valor audiovisual de la presentació?",o:["Creació, producció, distribució i exhibició","Producció, creació, exhibició i distribució","Creació, distribució, producció i exhibició","Exhibició, distribució, producció i creació"],k:0,e:"La cadena va de la ideació a la presentació al públic final."},
{id:"s3q10",c:"antecedents",niv:2,q:"Quin és l’interès principal dels antecedents d’un projecte?",o:["Expliquen l’origen i l’evolució de la situació actual, amb aprenentatges i inèrcies","Serveixen per justificar davant dels finançadors el pressupost que necessita el projecte actual","Permeten copiar la programació que ja es va fer en edicions anteriors","Només mostren la legitimitat que el projecte ha acumulat amb els anys"],k:0,e:"Els antecedents poden aportar marca i legitimitat, però també inèrcies o dependències."},
{id:"s3q11",c:"agent",niv:2,q:"Qui es considera un agent d’un projecte?",o:["Qualsevol persona, organització o institució que pot influir en el projecte o veure’s afectada","L’organització que l’impulsa i les persones que hi treballen directament en el projecte","Només els proveïdors que presten serveis de producció i de logística","Només les institucions públiques que financen i donen suport al projecte"],k:0,e:"El concepte d’agent inclou tant qui influeix en el projecte com qui es veu afectat."},
{id:"s3q12",c:"oferta",niv:2,q:"Quina afirmació descriu correctament l’oferta?",o:["Els productes, serveis, continguts o experiències disponibles en un mercat concret","La disposició real que tenen els públics per accedir als productes, participar-hi o adquirir-los","Un patró de canvi sostingut que modifica comportaments i necessitats","El conjunt de recursos econòmics amb què compta cada projecte cultural"],k:0,e:"L’oferta és allò disponible; la disposició dels públics és la demanda."},
{id:"s3q13",c:"demanda",niv:2,q:"Quina afirmació descriu correctament la demanda?",o:["Les necessitats, els interessos o la disposició real dels públics per participar-hi","Els continguts que programa cada agent present en un mercat determinat","Les estrenes que es disputen els festivals especialitzats en un mateix sector","La capacitat productiva i el volum de recursos que té una organització"],k:0,e:"La demanda és la disposició real dels públics per accedir a l’oferta o participar-hi."},
{id:"s3q14",c:"competencia",niv:2,q:"Què cal fer perquè una relació competitiva sigui vàlida a l’anàlisi?",o:["Argumentar-la amb evidències concretes","Decidir-la segons la intuïció de l’equip","Comparar-la amb la d’altres projectes","Limitar-la al mateix sector"],k:0,e:"La relació competitiva sempre s’ha d’argumentar amb evidències concretes."},
{id:"s3q15",c:"dafo",niv:2,q:"Què classifica el DAFO?",o:["Factors segons si són interns o externs, i positius o negatius","Els agents segons la seva influència i el seu nivell de dependència","Els competidors segons la seva dimensió i el seu àmbit d’actuació","Els objectius del projecte segons la prioritat que se’ls assigna"],k:0,e:"El DAFO és una eina de síntesi amb dues dimensions: intern o extern, positiu o negatiu."},
{id:"s3q17",c:"industria-audiovisual",niv:3,q:"Quin matís distingeix indústria i sector?",o:["La indústria observa el sistema productiu sostingut i escalable que permet crear i explotar béns","El sector només inclou l’exhibició, i la indústria només inclou la producció","La indústria és el sector que té ànim de lucre i busca la rendibilitat econòmica en cada projecte","El sector té abast global, mentre que la indústria només té abast local"],k:0,e:"Parlem d’indústria quan observem el sistema productiu sostingut i escalable."},
{id:"s3q18",c:"dinamica-sectorial",niv:3,q:"Quina pregunta pertany a la dinàmica sectorial?",o:["Com circulen les obres i quins models de distribució dominen o emergeixen?","Quin és l’origen històric de l’organització que impulsa el projecte?","Quin pressupost necessitarà cadascuna de les activitats del projecte?","Quins valors orienten les decisions que pren l’equip del projecte?"],k:0,e:"La dinàmica sectorial analitza qui hi actua, com circulen les obres, tecnologies i tendències."},
{id:"s3q19",c:"tendencia",niv:3,q:"Per què una moda puntual no és necessàriament una tendència?",o:["Perquè una tendència és un canvi sostingut i la moda pot ser passatgera","Perquè les modes només afecten l’entorn específic dels projectes culturals","Perquè les tendències només es poden identificar un cop han acabat","Perquè les tendències només tenen a veure amb canvis tecnològics"],k:0,e:"Una tendència és un patró de canvi sostingut que pot modificar comportaments, necessitats, tecnologies o models."},
{id:"s3q20",c:"comp-directa",niv:3,q:"Quin dels casos és competència directa d’un festival d’animació?",o:["Un altre festival especialitzat en animació amb les mateixes estrenes i talent","Un festival audiovisual generalista que té lloc al mateix territori","Una plataforma d’streaming amb un gran catàleg de continguts d’animació","Una xarxa social on circulen contínuament continguts audiovisuals curts"],k:0,e:"La competència directa comparteix oferta, públic objectiu i recursos de manera equivalent."},
{id:"s3q22",c:"benchmarking",niv:3,q:"Quin és l’objectiu del benchmarking?",o:["Entendre una pràctica de referència per transferir-ne el principi al context propi","Copiar íntegrament la pràctica del referent que sigui més reconegut","Mesurar quin dels projectes comparats disposa de més recursos","Demostrar que el projecte propi supera els seus competidors directes"],k:0,e:"No es tracta de copiar, sinó d’entendre per transferir."},
{id:"s3q23",c:"dafo",niv:3,q:"«Fragilitat davant de canvis polítics» al DAFO d’Animac és…",o:["Una debilitat, perquè és una característica interna i negativa","Una amenaça, perquè els canvis polítics es produeixen fora del projecte","Una oportunitat, perquè qualsevol canvi pot obrir noves possibilitats","Una fortalesa, perquè mostra la capacitat d’adaptació del projecte"],k:0,e:"A la presentació apareix a les debilitats d’Animac."},
{id:"s3q24",c:"diagnosi",niv:3,q:"Quina de les tres preguntes de la diagnosi justifica la rellevància d’un fet?",o:["Per què és rellevant?","Quina situació hem detectat?","Quin repte se’n deriva?","Qui depèn de qui?"],k:0,e:"Les tres preguntes són situació detectada, rellevància i repte derivat."},
{id:"s3q25",c:"ecosistema-agents",niv:3,q:"Quin és l’interès d’analitzar un ecosistema d’agents?",o:["Entendre relacions, aportacions i dependències que fan possible o dificulten el projecte","Establir una jerarquia formal d’autoritat i de responsabilitat entre els agents que hi participen","Enumerar els competidors directes que hi ha en el territori","Mesurar l’audiència potencial que podria assolir cada activitat prevista"],k:0,e:"Ecosistema és igual a agents, més relacions, més dependències."},
{id:"s3q26",c:"dependencia-critica",niv:4,q:"Què és una dependència crítica?",o:["Un node on una ruptura podria comprometre el projecte sencer","Qualsevol agent que aporta una part del finançament del projecte","L’agent que ocupa la posició més central dins de la xarxa","La relació que es manté amb el proveïdor de major volum"],k:0,e:"La dependència crítica detecta nodes on una ruptura compromet el projecte sencer."},
{id:"s3q27",c:"territori",niv:4,q:"Per què una mateixa finalitat pot exigir dissenys diferents a Lleida i a Estocolm?",o:["Perquè el territori condiciona públics, recursos, competència, xarxes i costos","Perquè una finalitat només és vàlida al territori concret on s’ha definit i formulat","Perquè les finalitats canvien automàticament segons l’escala de la ciutat","Perquè el territori determina directament la missió de l’organització"],k:0,e:"El territori condiciona el disseny: és un factor estructural."},
{id:"s3q28",c:"antecedents",niv:4,q:"Animac neix el 1996 amb el nom Cinemàgic 96. Què pot generar la seva trajectòria, a banda de legitimitat?",o:["Inèrcies organitzatives, dependències institucionals o resistència interna al canvi","Una competència directa i immediata amb els festivals que són nous dins del mateix sector","Una reducció automàtica de l’audiència que assisteix a cada edició","Una menor visibilitat internacional respecte dels festivals més recents"],k:0,e:"Els antecedents aporten marca i legitimitat, però poden generar inèrcies i dependències."},
{id:"s3q30",c:"comp-indirecta",niv:4,q:"Quin dels casos és un exemple de competència indirecta d’un festival d’animació?",o:["Altres festivals audiovisuals o culturals de Catalunya que competeixen pel finançament","Annecy, Sitges o Fantoche, que disputen les mateixes estrenes i el mateix talent professional","El streaming i els videojocs, que cobreixen una mateixa funció d’oci","Un centre educatiu que programa activitats culturals amb les escoles"],k:0,e:"La competència indirecta competeix per alguns dels mateixos públics o recursos, però no de forma central."},
{id:"s3q31",c:"dafo",niv:4,q:"Quin error és més freqüent en classificar factors al DAFO?",o:["Confondre fortaleses i debilitats, internes, amb oportunitats i amenaces, externes","Incloure més de quatre factors dins de cadascun dels quadrants","Redactar els factors en forma de frase completa i no amb paraules","Presentar el DAFO en una taula en lloc de fer-ho en un text"],k:0,e:"Fortaleses i debilitats són internes; oportunitats i amenaces provenen de l’entorn."},
{id:"s3q32",c:"diagnosi",niv:4,q:"Per què la diagnosi no ha de repetir el DAFO?",o:["Perquè ha de seleccionar i interpretar allò rellevant i derivar-ne reptes","Perquè el DAFO no és una eina necessària per construir una diagnosi","Perquè el DAFO és només una eina que serveix per descriure el context","Perquè la diagnosi s’elabora abans que es faci el DAFO"],k:0,e:"La diagnosi és la conclusió argumentada de l’anàlisi i en deriva els reptes prioritaris."},
{id:"s3q33",c:"benchmarking",niv:5,q:"En el benchmark d’Annecy, què es considera transferible a Lleida?",o:["L’articulació entre programa cultural, formació i sector professional","L’ecosistema industrial i l’escala internacional que té el festival","La infraestructura que s’ha acumulat durant dècades a la ciutat","El calendari i el pressupost anual que gestiona l’organització"],k:0,e:"Es transfereix el principi organitzatiu; no les condicions que depenen de recursos i infraestructura acumulats."},
{id:"s3q34",c:"diagnosi",niv:5,q:"Quina frase compleix millor els criteris d’una diagnosi?",o:["L’elevat consum audiovisual juvenil contrasta amb la baixa participació cultural, cosa que evidencia una oportunitat","Els joves consumeixen molt contingut audiovisual a través de les plataformes digitals","Hi ha poca participació dels joves a l’oferta cultural que existeix actualment a la ciutat analitzada","Cal programar més activitats per als joves perquè participin en la vida cultural"],k:0,e:"Parteix d’una situació detectada, n’explica la rellevància i en deriva una oportunitat."},
{id:"s3q35",c:"mercat",niv:5,q:"Per què el mercat cultural no es limita a la compravenda?",o:["Perquè els projectes competeixen per diners, temps, atenció, talent, visibilitat i legitimitat","Perquè la cultura no té un valor econòmic que es pugui mesurar dins del mercat actual","Perquè el mercat cultural és de titularitat pública en la pràctica","Perquè només els públics i els creadors són agents dins del mercat"],k:0,e:"Els projectes competeixen alhora per múltiples recursos, no només econòmics."},
{id:"s3q36",c:"contextualitzar",niv:5,q:"Un equip dedica tota la sessió a recollir informació sobre el territori, sense decidir què és rellevant. Quin problema té?",o:["No selecciona informació rellevant i pertinent per al projecte","No ha definit els objectius abans de començar a contextualitzar","No ha analitzat el seu propi pressupost abans de recollir dades","No ha comparat el projecte amb un referent abans d’analitzar"],k:0,e:"El primer objectiu de la sessió és seleccionar informació contextual rellevant i pertinent."},
{id:"s3q37",c:"dinamica-territorial",niv:5,q:"Quina dimensió de la dinàmica territorial analitza associacions, xarxes professionals i agents culturals actius?",o:["Creadors","Població","Equipaments","Identitat"],k:0,e:"Les quatre dimensions són població, equipaments, creadors i identitat."},
{id:"s3q38",c:"entorn-especific",niv:5,q:"Quin factor d’Animac pertany clarament a l’entorn específic?",o:["Escoles i universitats que formen talent emergent","La competència creixent per l’atenció dels públics","Les polítiques culturals públiques","La sostenibilitat com a prioritat social"],k:0,e:"Escoles i universitats són actors amb relació directa; els altres són factors de l’entorn general."},
{id:"s3q39",c:"cadena-valor",niv:6,q:"Quina fase de la cadena de valor correspon a la venda de drets per a l’exhibició?",o:["Distribució","Creació","Producció","Exhibició"],k:0,e:"La distribució és la venda de drets per a l’exhibició."},
{id:"s3q40",c:"oferta",niv:6,q:"Un equip afirma que hi ha demanda perquè hi ha molta oferta cultural. Quin és el problema?",o:["Confon oferta i demanda: l’oferta és allò disponible i la demanda és la disposició real","Confon mercat i territori, dos conceptes que serien equivalents a l’hora de fer l’anàlisi","Confon competència directa i indirecta, que descriuen una mateixa relació","Confon tendència i moda, que es poden utilitzar de manera indistinta"],k:0,e:"Oferta i demanda són conceptes diferents."}
]};
SS[3]=S;
})(window.SESS);
