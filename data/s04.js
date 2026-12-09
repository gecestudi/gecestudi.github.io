(function(SS){
var S={n:4,bloc:"Bloc 2",title:"Destinataris",
lead:"Per a qui dissenyem? Qui en participa, qui no, i per què?",
cats:{rol:"Rols al voltant del projecte",tip:"Tipus de destinatari",seg:"Segmentació",bar:"Barreres",dis:"Disseny i informació"},

taules:[
{id:"t-rols",h:"Els rols al voltant del projecte",cols:["Rol","Pregunta que respon","Definició"],rows:[
["Destinatari","Per a qui dissenyem?","Persona o col·lectiu per al qual es dissenya prioritàriament la proposta."],
["Públic o usuari","Qui hi accedeix o ho consumeix?","Persona que accedeix, consumeix o utilitza la proposta."],
["Participant","Qui hi pren part activament?","Persona que intervé activament en una activitat o procés del projecte."],
["Beneficiari","Qui n’obté un benefici?","Persona o col·lectiu que rep un benefici o efecte positiu del projecte, hi participi directament o no."],
["Client o comprador","Qui paga, compra o contracta?","Persona o organització que compra, contracta o paga pel producte o servei."]]},
{id:"t-condiciona",h:"Què condiciona el destinatari",cols:["Decisió de disseny","Com l’afecta el destinatari"],rows:[
["Contingut","Condiciona el contingut i la seva profunditat."],
["Format i llenguatge","Condiciona el format i el llenguatge de la proposta."],
["Espai, horari i preu","Condiciona l’espai, l’horari i el preu."],
["Mediació, accessibilitat i comunicació","Condiciona la mediació, l’accessibilitat i la comunicació."]]},
{id:"t-tipus",h:"Tipus de destinataris",cols:["Tipus","Definició"],rows:[
["Destinatari principal","Aquell per a qui el projecte ha de funcionar especialment bé; les decisions de disseny s’hi orienten prioritàriament."],
["Destinataris secundaris","Altres grups vinculats que poden requerir decisions específiques de contingut, format o mediació."]]},
{id:"t-vars",h:"Variables de segmentació",cols:["Variable","Què recull","Exemple aplicat"],rows:[
["Sociodemogràfiques","Edat, etapa vital, estudis, situació familiar, ocupació, gènere.","Estudiants universitaris de 18 a 25 anys; famílies amb infants de 6 a 12 anys; persones jubilades majors de 65 anys."],
["Geogràfiques","Territori, procedència, mobilitat, proximitat al projecte.","Estudiants que viuen al nucli urbà; públic d’altres municipis que s’ha de desplaçar i té condicionants de transport."],
["Psicogràfiques","Interessos, valors, sensibilitats, estil de vida, motivacions.","Joves interessats en el cinema independent; famílies que valoren activitats culturals i educatives per als fills."],
["Comportamentals","Hàbits de consum, freqüència, fidelitat, canals, participació.","Consumeix audiovisual diàriament en plataformes, però gairebé no va al cinema; descobreix activitats culturals a Instagram."]]},
{id:"t-seg-util",h:"De «joves» a un segment útil",cols:["Punt de partida","Segment útil"],rows:[
["Joves interessats en audiovisual.","Joves de 18 a 25 anys d’un territori concret, estudiants o creadors emergents, amb interès en l’audiovisual, consum intensiu de continguts digitals i baixa participació en activitats culturals presencials."]]},
{id:"t-barreres",h:"Tipus de barreres",cols:["Barrera","Què impedeix","Exemple"],rows:[
["Econòmiques","El preu d’accés exclou determinats perfils socioeconòmics.","«M’interessa la proposta, però l’entrada és massa cara per al meu pressupost mensual.»"],
["Territorials","La distància, la manca de transport o la mobilitat reduïda dificulten l’accés.","«Visc en un poble i no tinc transport públic per arribar-hi a temps.»"],
["Temporals","Els horaris són incompatibles amb la feina, els estudis o la conciliació familiar.","«La proposta és a les 18 h i tinc feina o classe fins a les 20 h.»"],
["Físiques o sensorials","Manca d’accessibilitat física, subtitulació, audiodescripció o adaptació sensorial.","La pel·lícula no té subtitulació o la sala no és accessible per a cadira de rodes."],
["Cognitives o informatives","La proposta és desconeguda, difícil de comprendre o poc llegible per al destinatari.","«M’he assabentat que existeix, però no entenc de què va ni com funciona.»"],
["Simbòliques o perceptives","La persona coneix la proposta, però percep que no és per a gent com ella.","«Conec l’activitat i tinc temps per anar-hi, però penso que no és per a gent com jo.»"]]},
{id:"t-vinculacio",h:"Públic fidel, potencial i no-públic",cols:["Tipus","Què el defineix","Exemple en un cicle de curtmetratges"],rows:[
["Públic fidel","Participa i manté una relació continuada i estable amb el projecte.","Una estudiant que hi va cada mes i segueix habitualment la programació."],
["Públic potencial","Podria valorar la proposta, però no hi accedeix. Potser no la coneix, els horaris no li van bé o ningú del seu entorn hi va.","Un estudiant de comunicació audiovisual interessat en cinema que no hi ha anat mai, tot i que la proposta encaixa amb els seus interessos."],
["No-públic","No hi participa. La proposta no li resulta accessible, rellevant o atractiva: cal analitzar si hi ha barreres o manca estructural de rellevància.","Una persona que no hi assisteix i per a qui, actualment, la proposta no és accessible ni rellevant."]]},
{id:"t-cas-rols",h:"Un documental: rols diferenciats",cols:["Rol","Qui és","Per què"],rows:[
["Destinatari","Joves de 18 a 25 anys","Per a qui s’ha concebut i produït el documental."],
["Públic","Les persones que el veuen","Poden coincidir o no amb el destinatari previst."],
["Client","Una plataforma audiovisual","Adquireix els drets i paga per la distribució del contingut."]]},
{id:"t-cas-festivals",h:"Quatre festivals, quatre decisions de destinatari",cols:["Festival","Destinatari","Com el condiciona"],rows:[
["El Meu Primer Festival","Infància i famílies","El destinatari defineix el tipus de contingut, el format participatiu i els espais d’acollida."],
["La Gran Pantalla","Persones grans i públic intergeneracional","La representació i la participació activa se situen al centre."],
["Reteena","Públic jove i creació audiovisual","El destinatari no és espectador, sinó creador i protagonista."],
["Inclús","Discapacitat, accessibilitat i públic general","El destinatari redefineix totes les condicions d’accés i de mediació."]]},
{id:"t-paper",h:"El paper que s’assigna al destinatari",cols:["Paper","Relació amb el projecte"],rows:[
["Receptor o espectador","Accedeix a una proposta programada per altres. Rol passiu i unidireccional."],
["Usuari","Utilitza un servei o una proposta dissenyada per satisfer una necessitat."],
["Participant","Intervé activament en una activitat o procés del projecte."],
["Cocreador","Intervé en la definició o la producció de la proposta. És el màxim grau d’agència i participació."]]},
{id:"t-fonts",h:"Com s’obté informació dels destinataris",cols:["Font","Què aporta"],rows:[
["Dades pròpies","Registres d’assistència, inscripció, venda o ús del projecte o de propostes anteriors comparables."],
["Enquestes i entrevistes","Recollida directa d’informació dels destinataris potencials o actuals sobre necessitats i hàbits."],
["Observació i experiència prèvia","Coneixement acumulat de l’equip a partir de projectes o contextos similars."],
["Estudis de públics i fonts estadístiques","Informes sectorials, estudis d’hàbits culturals, dades d’organismes públics o plataformes."],
["Entitats i professionals experts","Perspectiva qualificada d’actors que coneixen el col·lectiu destinatari."],
["Benchmarking","Anàlisi de projectes comparables: com han definit els seus destinataris i amb quins resultats."]]},
{id:"t-persona",h:"Què recull una persona",cols:["Apartat","Què descriu"],rows:[
["Context i etapa vital","On viu, en quin moment de la vida es troba i quins condicionants té."],
["Interessos i motivacions","Què li importa, per què es mobilitzaria i quins valors orienten les seves decisions."],
["Hàbits i canals","Com consumeix continguts, quin ús fa de la cultura i a través de quins canals."],
["Necessitats i expectatives","Què necessita que el projecte li ofereixi perquè hi trobi valor real."],
["Barreres","Quins factors poden impedir que accedeixi, participi o es vinculi amb el projecte."],
["Relació esperada","Quin rol té en el projecte: espectadora, participant, creadora, ambaixadora…"]]},
{id:"t-resum",h:"Mapa de conceptes de la sessió",cols:["Concepte","Pregunta que respon"],rows:[
["Destinatari","Per a qui es dissenya prioritàriament?"],
["Rols","Quina relació té cada persona o organització amb el projecte?"],
["Tipus de destinatari","Principal o secundari?"],
["Segmentació","Quines diferències entre persones canvien decisions de disseny?"],
["Barreres","Per què algú no accedeix o no participa?"],
["Paper del destinatari","Quin grau d’agència se li reconeix?"],
["Informació i persona","Amb quines evidències es coneixen i es representen els destinataris?"]]}
],

objectius:[
"Distingir el públic fidel, el públic potencial i el no-públic, i analitzar les causes de la no-participació.",
"Definir i justificar els destinataris: saber qui és el grup prioritari i per què, connectant-lo amb la diagnosi prèvia.",
"Distingir els rols clau: públic, destinatari, participant, beneficiari i client.",
"Segmentar amb criteri: identificar variables sociodemogràfiques, geogràfiques, psicogràfiques i comportamentals útils per prendre decisions.",
"Distingir el destinatari principal dels secundaris i fonamentar les decisions amb dades i observació."],

estudia:[
{id:"lloc",h:"De la diagnosi als destinataris",b:[
{p:"Amb aquesta sessió comença el Bloc 2, dedicat a la definició del projecte. Es passa de comprendre la realitat a dissenyar-hi una resposta concreta i justificada. El Bloc 1 va respondre tres preguntes: per a què (finalitats), què està passant (context i anàlisi) i què en concloem (diagnosi). El Bloc 2 converteix aquests arguments en decisions de disseny."},
{cad:{h:"El recorregut del Bloc 2",passos:[["Destinataris","Per a qui dissenyem? (sessió 4)"],["Objectius","Què volem aconseguir? (sessió 5)"],["Continguts","Què oferirem i com ho articularem? (sessió 6)"],["Model de negoci","Com generem valor i sobre quina estructura? (sessió 7)"]]}},
{p:"Cada element es construeix sobre l’anterior: no es comença pensant què es farà, sinó per a qui i per què. Per això la primera decisió del Bloc 2 és la dels destinataris. No és una decisió arbitrària: la diagnosi orienta qui són els col·lectius prioritaris davant de la necessitat, el problema, l’oportunitat o el repte identificats."},
{llista:{h:"Objectius d’aprenentatge de la sessió",ref:"objectius"}}]},

{id:"rols",h:"Els rols al voltant del projecte",b:[
{p:"Al voltant d’un projecte hi ha moltes persones i organitzacions, i no totes hi tenen la mateixa relació. La sessió distingeix cinc rols, que no són intercanviables. Una mateixa persona en pot tenir més d’un, i descriuen relacions molt diferents amb el projecte: el [[destinatari]], el [[public-usuari|públic o usuari]], el [[participant]] el [[beneficiari]] i el [[client|client o comprador]]."},
{t:"t-rols"},
{impl:"Per identificar un rol, convé fer la pregunta que li correspon: per a qui dissenyem, qui hi accedeix, qui hi participa, qui en treu un benefici i qui paga."},
{p:"Un exemple de la sessió és un programa de cinema escolar. Hi intervenen alumnat, professorat, famílies, centres educatius, ajuntament i sales de cinema, i la pregunta és quin d’ells és el destinatari principal. No tots els qui hi intervenen són destinataris, i això obliga a decidir."}]},

{id:"condiciona",h:"El destinatari condiciona el disseny",b:[
{p:"El destinatari és aquell per a qui es prenen decisions de disseny: horari, preu, format, llenguatge. Per això es diu que el projecte ha de funcionar per a ell. En condiciona quatre àmbits."},
{t:"t-condiciona"},
{p:"El destinatari pot venir donat a l’encàrrec. Això vol dir que, en alguns projectes, qui l’encarrega ja ha definit per a qui s’ha de fer la proposta. Fins i tot en aquests casos cal justificar la decisió i concretar-ne les conseqüències de disseny."}]},

{id:"tipus",h:"Destinatari principal i destinataris secundaris",b:[
{p:"No es pot dissenyar per a tothom: cal prioritzar. La sessió distingeix dues posicions. El [[dest-principal|destinatari principal]] és aquell per a qui el projecte ha de funcionar especialment bé. Els [[dest-secundari|destinataris secundaris]] són altres grups vinculats que poden requerir decisions específiques de contingut, format o mediació."},
{t:"t-tipus"},
{impl:"Definir el destinatari principal és una decisió estratègica, no un tràmit. Prioritzar no significa excloure, sinó dissenyar amb focus i coherència."}]},

{id:"segmentar",h:"Segmentar els destinataris",b:[
{p:"La [[segmentacio|segmentació]] consisteix a dividir un conjunt ampli de persones en grups amb característiques rellevants per al projecte. No es tracta de classificar per classificar, sinó d’identificar diferències que expliquen comportaments, necessitats i relacions amb la proposta. Una segmentació és útil quan explica diferències que poden modificar decisions de disseny."},
{p:"Segmentar serveix per prioritzar a qui s’adreça el projecte primer, per adaptar continguts, formats i canals, per identificar barreres específiques de cada grup i per prendre decisions de programació i comunicació."},
{p:"La sessió proposa quatre tipus de variables: les [[var-sociodemografica|sociodemogràfiques]], les [[var-geografica|geogràfiques]], les [[var-psicografica|psicogràfiques]] i les [[var-comportamental|comportamentals]]."},
{t:"t-vars"},
{p:"Una definició com «joves interessats en audiovisual» no permet prendre decisions concretes de disseny: no se sap quines barreres tenen, com es comporten ni on es poden trobar. Afegint variables, es passa a un segment útil, que sí que permet decidir sobre format, horari, canal i contingut."},
{t:"t-seg-util"},
{p:"Un [[segment-hipotesi|segment és una hipòtesi de treball]]: es basa en variables rellevants, no en certeses absolutes, i s’ha de contrastar. No totes les persones d’un segment es comporten igual, i les categories demogràfiques no ho expliquen tot, perquè les motivacions i les pràctiques reals requereixen informació qualitativa i observació. Segmentar és simplificar amb criteri."}]},

{id:"barreres",h:"Les barreres",b:[
{p:"Les [[barrera|barreres]] són els factors que dificulten o impedeixen que un destinatari accedeixi, participi o es vinculi amb el projecte. Comprendre-les és fonamental per dissenyar propostes accessibles i inclusives. La no-participació rarament s’explica per manca d’interès: sovint respon a condicionants estructurals, econòmics, territorials o simbòlics que el disseny del projecte pot abordar."},
{p:"La sessió descriu sis [[tipus-barreres|tipus de barreres]]."},
{t:"t-barreres"},
{cas:{h:"Un exemple de barrera simbòlica",p:"Un estudiant de 21 anys de comunicació audiovisual viu a cinc minuts d’un equipament cultural, l’activitat és gratuïta i té temps per anar-hi, però no hi va perquè percep aquell espai com una cosa que no és per a gent com ell. És una [[barrera-simbolica|barrera simbòlica]]: no hi ha cap obstacle material, però una percepció de no-pertinença impedeix la participació. La distància no és física, sinó identitària. S’aborda dissenyant la comunicació, els espais i les activitats de manera que el destinatari es vegi representat i percebi que el projecte és per a ell."}},
{impl:"No tota absència és desinterès. Abans de concloure que algú no hi està interessat, cal identificar si hi ha barreres. Les barreres es poden abordar amb decisions de disseny si s’identifiquen bé."}]},

{id:"vinculacio",h:"Públic fidel, potencial i no-públic",b:[
{p:"Segons el grau de vinculació amb el projecte es distingeixen tres tipus: el [[public-fidel|públic fidel]], el [[public-potencial|públic potencial]] i el [[no-public|no-públic]]."},
{t:"t-vinculacio"},
{impl:"No tota absència és desinterès. La no-participació no s’explica només per manca d’interès: cal identificar si hi ha barreres i valorar si hi ha potencial de vinculació. Entendre el no-públic és tan important com conèixer el públic fidel."}]},
{id:"accessibilitat",h:"L’accessibilitat com a decisió de disseny",b:[
{p:"Quan es dissenya pensant en destinataris amb necessitats específiques d’accessibilitat, el projecte es transforma en la seva totalitat: continguts, formats, espais, comunicació i mediació. L’[[accessibilitat-disseny|accessibilitat]] no és un afegit, sinó una decisió de disseny central."},
]},

{id:"paper",h:"El paper del destinatari",b:[
{p:"Com es defineix el rol del destinatari és, en si mateix, una decisió de disseny. El [[paper-destinatari|paper que se li assigna]] no és neutral: determina el tipus de relació que el projecte estableix amb ell i el grau d’agència que se li reconeix."},
{t:"t-paper"}]},

{id:"informacio",h:"Com es coneixen els destinataris",b:[
{p:"La definició dels destinataris s’ha de fonamentar en evidències, no en suposicions no verificades. La sessió proposa sis [[fonts-informacio|fonts d’informació]]."},
{t:"t-fonts"},
{p:"Per fer operatiu un segment, es pot sintetitzar en una [[persona]]: un perfil representatiu que facilita decisions de disseny. No és una persona real, sinó una síntesi de les característiques més rellevants d’un grup."},
{t:"t-persona"},
{impl:"Una persona ajuda a pensar què necessita el destinatari perquè el projecte li ofereixi un valor real, i quines barreres o quin paper hi tindria."}]},

{id:"casos",h:"Casos: el destinatari decideix",b:[
{p:"Una productora desenvolupa un documental sobre salut mental entre els joves. Els rols no coincideixen: qui el rep, qui el veu i qui el paga són figures diferents."},
{t:"t-cas-rols"},
{p:"Quatre festivals mostren fins a quin punt la decisió sobre el destinatari condiciona el projecte sencer."},
{t:"t-cas-festivals"},
{impl:"Definir destinataris és decidir per a qui es dissenyen continguts, formats, experiències, mediacions, condicions d’accés i formes de participació."}]},
{id:"sintesi",h:"Síntesi i connexions amb altres sessions",b:[
{p:"Els destinataris són la primera gran decisió de disseny del projecte. Definir-los és decidir per a qui es dissenyen continguts, formats, experiències, mediacions, condicions d’accés i formes de participació. Cinc idees resumeixen la sessió: no es pot dissenyar per a tothom i cal prioritzar; els rols no són intercanviables; segmentar és descriure diferències que canvien decisions; necessitats, motivacions i barreres expliquen la relació; i els destinataris s’han de justificar amb evidències que els connectin amb la diagnosi."},
{t:"t-resum"},
{p:"La connexió amb altres sessions és directa. La diagnosi de la sessió 3 orienta qui són els destinataris. I els destinataris condicionen els objectius, que es treballen a la sessió 5: quin canvi es vol aconseguir en aquests públics."}]}
],

concepts:[
{id:"destinatari",t:"Destinatari",cat:"rol",sec:"rols",d:"Persona o col·lectiu per al qual es dissenya prioritàriament la proposta. És aquell per a qui es prenen decisions de disseny: horari, preu, format i llenguatge.",ex:"Estudiants de 18 a 25 anys en un projecte cultural per a joves.",no:"Públic o client: poden ser persones diferents.",r:["public-usuari","client","dest-principal"]},
{id:"public-usuari",t:"Públic o usuari",cat:"rol",sec:"rols",d:"Persona que accedeix, consumeix o utilitza la proposta, sense intervenir-hi activament. És un dels cinc rols que pot tenir un destinatari.",ex:"Una estudiant que assisteix a una projecció.",no:"Participant, que intervé activament.",r:["participant","destinatari"]},
{id:"participant",t:"Participant",cat:"rol",sec:"rols",d:"Persona que intervé activament en una activitat o procés del projecte: no es limita a assistir-hi. És un dels cinc rols que pot tenir un destinatari.",ex:"Una estudiant en un taller, un cinefòrum o un jurat jove.",no:"Públic que només assisteix.",r:["public-usuari","paper-destinatari"]},
{id:"beneficiari",t:"Beneficiari",cat:"rol",sec:"rols",d:"Persona o col·lectiu que rep un benefici o efecte positiu del projecte, hi participi directament o no.",ex:"L’estudiant que adquireix experiència o visibilitat per a la seva obra.",no:"Client, que paga.",r:["destinatari","client"]},
{id:"client",t:"Client o comprador",cat:"rol",sec:"rols",d:"Persona o organització que compra, contracta o paga pel producte o servei. No sempre coincideix amb qui l’utilitza: pot pagar una persona i utilitzar-ho una altra.",ex:"Una empresa que contracta el servei.",no:"Destinatari: pot no ser qui compra.",r:["destinatari"]},
{id:"dest-principal",t:"Destinatari principal",cat:"tip",sec:"tipus",d:"Aquell per a qui el projecte ha de funcionar especialment bé. Les decisions de disseny s’orienten prioritàriament cap a ell.",ex:"Estudiants de 18 a 25 anys vinculats a estudis audiovisuals.",no:"Tothom a qui pugui interessar el projecte.",r:["dest-secundari","destinatari"]},
{id:"dest-secundari",t:"Destinataris secundaris",cat:"tip",sec:"tipus",d:"Altres grups vinculats que poden requerir decisions específiques de contingut, format o mediació.",ex:"Professorat i altres estudiants universitaris.",no:"Destinatari principal.",r:["dest-principal"]},
{id:"segmentacio",t:"Segmentació",cat:"seg",sec:"segmentar",d:"Dividir un conjunt ampli de persones en grups amb característiques rellevants per al projecte. És útil quan explica diferències que poden modificar decisions de disseny.",ex:"Passar de «joves interessats en audiovisual» a joves de 18 a 25 anys d’un territori concret amb determinats hàbits.",no:"Classificar per classificar.",r:["segment-hipotesi","var-sociodemografica"]},
{id:"var-sociodemografica",t:"Variables sociodemogràfiques",cat:"seg",sec:"segmentar",d:"Variables de segmentació que descriuen característiques de les persones: edat, etapa vital, estudis, situació familiar, ocupació i gènere.",ex:"Persones jubilades majors de 65 anys.",no:"Variables psicogràfiques.",r:["segmentacio"]},
{id:"var-geografica",t:"Variables geogràfiques",cat:"seg",sec:"segmentar",d:"Variables de segmentació que descriuen on són les persones i com es vinculen al territori del projecte: territori, procedència, mobilitat i proximitat.",ex:"Públic de comarques que s’ha de desplaçar.",no:"Variables comportamentals.",r:["segmentacio"]},
{id:"var-psicografica",t:"Variables psicogràfiques",cat:"seg",sec:"segmentar",d:"Variables de segmentació que descriuen com són les persones per dins: interessos, valors, sensibilitats, estil de vida i motivacions.",ex:"Joves interessats en el cinema independent.",no:"Variables sociodemogràfiques.",r:["segmentacio"]},
{id:"var-comportamental",t:"Variables comportamentals",cat:"seg",sec:"segmentar",d:"Variables de segmentació que descriuen què fan les persones respecte a l’oferta: hàbits de consum, freqüència, fidelitat, canals i participació.",ex:"Consumeix audiovisual a plataformes però gairebé no va al cinema.",no:"Variables psicogràfiques.",r:["segmentacio"]},
{id:"segment-hipotesi",t:"Segment com a hipòtesi de treball",cat:"seg",sec:"segmentar",d:"Un segment es basa en variables rellevants, no en certeses absolutes, i s’ha de contrastar amb dades i observació. Segmentar és simplificar amb criteri.",ex:"No totes les persones d’un segment es comporten igual.",no:"Una etiqueta rígida o definitiva.",r:["segmentacio","fonts-informacio"]},
{id:"barrera",t:"Barrera",cat:"bar",sec:"barreres",d:"Factor que dificulta o impedeix que un destinatari accedeixi, participi o es vinculi amb el projecte.",ex:"El preu, la distància, l’horari o la percepció de no-pertinença.",no:"Manca d’interès, que poques vegades explica per si sola l’absència.",r:["tipus-barreres"]},
{id:"tipus-barreres",t:"Tipus de barreres",cat:"bar",sec:"barreres",d:"Classificació de les barreres que dificulten l’accés: econòmiques, territorials, temporals, físiques o sensorials, cognitives o informatives, i simbòliques o perceptives.",ex:"Una pel·lícula sense subtitulació és una barrera física o sensorial.",no:"Barreres només econòmiques.",r:["barrera","barrera-simbolica"]},
{id:"barrera-simbolica",t:"Barrera simbòlica",cat:"bar",sec:"barreres",d:"Percepció de no-pertinença: la persona coneix la proposta, però percep que no és per a gent com ella. No hi ha obstacle material.",ex:"Un espai gratuït i proper que algú no visita perquè no sent que sigui per a ell.",no:"Barrera econòmica o de distància.",r:["barrera","tipus-barreres"]},
{id:"public-fidel",t:"Públic fidel",cat:"tip",sec:"vinculacio",d:"Públic que participa en el projecte i hi manté una relació continuada i estable.",ex:"Una estudiant que va cada mes a un cicle de curtmetratges i en segueix la programació.",no:"Públic potencial, que encara no hi accedeix.",r:["public-potencial","no-public"]},
{id:"public-potencial",t:"Públic potencial",cat:"tip",sec:"vinculacio",d:"Públic que podria valorar la proposta, però que no hi accedeix. Pot ser que no la conegui, que els horaris no li vagin bé o que ningú del seu entorn hi vagi.",ex:"Un estudiant interessat en cinema que no ha anat mai al cicle, tot i que la proposta encaixa amb els seus interessos.",no:"Públic fidel, que ja hi manté una relació estable.",r:["public-fidel","no-public"]},
{id:"no-public",t:"No-públic",cat:"tip",sec:"vinculacio",d:"Públic que no participa en el projecte perquè la proposta no li resulta accessible, rellevant o atractiva. Cal analitzar si hi ha barreres o manca estructural de rellevància, perquè no tota absència és desinterès.",ex:"Una persona que no assisteix al cicle i per a qui la proposta, actualment, no és accessible ni rellevant.",no:"Manca d’interès, que no explica per si sola la no-participació.",r:["public-potencial","barrera"]},
{id:"accessibilitat-disseny",t:"Accessibilitat com a decisió de disseny",cat:"dis",sec:"accessibilitat",d:"Plantejar des de l’inici que el projecte ha de ser accessible per als destinataris amb necessitats específiques. No és un afegit final, sinó una decisió que afecta els continguts, els formats, els espais, la comunicació i la mediació.",ex:"Decidir des del principi la subtitulació, l’audiodescripció i una sala accessible, en lloc d’afegir-les quan l’activitat ja està programada.",no:"Una adaptació posterior o una mesura aïllada.",r:["barrera","destinatari"]},
{id:"paper-destinatari",t:"Paper del destinatari",cat:"dis",sec:"paper",d:"Rol que el projecte assigna al destinatari: receptor, usuari, participant o cocreador. No és neutral i determina el grau d’agència que se li reconeix.",ex:"Adolescents que participen en el guió, el rodatge i la presentació d’un projecte.",no:"Un detall secundari.",r:["participant","destinatari"]},
{id:"fonts-informacio",t:"Fonts d’informació dels destinataris",cat:"dis",sec:"informacio",d:"Procedències de la informació sobre els destinataris: dades pròpies, enquestes i entrevistes, observació i experiència prèvia, estudis de públics, entitats i experts, i benchmarking.",ex:"Registres d’assistència d’una edició anterior.",no:"Suposicions no verificades.",r:["segment-hipotesi","persona"]},
{id:"persona",t:"Persona",cat:"dis",sec:"informacio",d:"Perfil representatiu que sintetitza un segment per facilitar decisions de disseny. No és una persona real.",ex:"Un perfil fictici d’una estudiant de 21 anys de Comunicació Audiovisual, que representa el segment jove universitari.",no:"Una persona concreta.",r:["segmentacio","fonts-informacio"]}
],

test:[
{id:"s4q01",c:"destinatari",niv:1,q:"Què és el destinatari d’un projecte?",o:["La persona o col·lectiu per al qual es dissenya prioritàriament la proposta","Qualsevol persona que accedeix a la proposta durant una edició","La persona o organització que compra, contracta o paga pel producte","El conjunt d’agents amb interessos en el projecte"],k:0,e:"El destinatari és el grup per al qual es prenen decisions de disseny: horari, preu, format i llenguatge."},
{id:"s4q02",c:"client",niv:1,q:"Qui és el client o comprador en un projecte audiovisual?",o:["La persona o organització que compra, contracta o paga pel producte o servei", "La persona que consumeix el producte final del projecte i en gaudeix", "La persona que rep un benefici o un efecte positiu del projecte", "La persona que intervé activament en una activitat del projecte"],k:0,e:"El client és qui compra, contracta o paga; pot no coincidir amb el destinatari."},
{id:"s4q04",c:"segmentacio",niv:1,q:"Quan és útil una segmentació?",o:["Quan explica diferències que poden modificar decisions de disseny", "Quan classifica el màxim nombre possible de persones del territori", "Quan descriu només les característiques demogràfiques del públic", "Quan ofereix una etiqueta definitiva per a cada grup de persones"],k:0,e:"Segmentar no és classificar per classificar, sinó identificar diferències que canvien decisions."},
{id:"s4q05",c:"barrera",niv:1,q:"Què és una barrera?",o:["Un factor que dificulta o impedeix accedir al projecte, participar-hi o vincular-s’hi","Una característica sociodemogràfica que defineix un segment de destinataris","Un criteri que permet triar entre diversos formats possibles de proposta","Una decisió d’horari o de preu que pren l’equip abans de cada edició"],k:0,e:"Les barreres expliquen sovint la no-participació."},
{id:"s4q06",c:"public-usuari",niv:2,q:"Quin rol té una estudiant que assisteix a una projecció sense intervenir-hi?",o:["Públic o usuari, perquè hi accedeix o ho consumeix","Participant, perquè intervé activament en el procés","Beneficiària, perquè en treu un benefici directe","Client, perquè paga una entrada per assistir-hi"],k:0,e:"Assistir a una activitat és accedir a la proposta; participar implica intervenir-hi activament."},
{id:"s4q07",c:"participant",niv:2,q:"Quin rol té una estudiant que forma part d’un jurat jove?",o:["Participant, perquè intervé activament en un procés del projecte", "Públic, perquè només accedeix a la programació del festival", "Client, perquè paga una entrada per poder assistir-hi", "Beneficiària, perquè no hi intervé directament però en treu profit"],k:0,e:"Un jurat jove implica participació activa."},
{id:"s4q08",c:"beneficiari",niv:2,q:"Què distingeix un beneficiari d’un destinatari?",o:["El beneficiari rep un benefici, participi o no; el destinatari és per a qui es dissenya","El beneficiari és qui paga, i el destinatari és qui només consumeix la proposta","El beneficiari és l’organització promotora que impulsa i finança tot el projecte","El beneficiari és qui crea el contingut, i el destinatari qui hi participa activament"],k:0,e:"Són rols diferents: un projecte pot beneficiar persones que no són el destinatari prioritari."},
{id:"s4q09",c:"dest-principal",niv:2,q:"Quin és el criteri per definir el destinatari principal?",o:["El grup per al qual el projecte ha de funcionar especialment bé", "El grup més nombrós de la població que viu al territori", "El grup que té més capacitat econòmica per pagar l’entrada", "El grup que ja assisteix habitualment a projectes similars"],k:0,e:"Les decisions de disseny s’orienten prioritàriament cap al destinatari principal."},
{id:"s4q10",c:"dest-secundari",niv:2,q:"Què són els destinataris secundaris?",o:["Altres grups vinculats que poden requerir decisions específiques de contingut o mediació","Persones que no participaran en el projecte i que es poden descartar de l’anàlisi","Grups que només interessen a l’equip com a possibles clients del projecte","Qualsevol grup que no hagi estat prioritzat per l’equip en la seva definició"],k:0,e:"Són grups vinculats amb necessitats específiques, no grups descartats."},
{id:"s4q12",c:"var-geografica",niv:2,q:"Quina variable correspon a «públic de comarques que s’ha de desplaçar»?",o:["Geogràfica","Sociodemogràfica","Psicogràfica","Comportamental"],k:0,e:"Territori, procedència i mobilitat són variables geogràfiques."},
{id:"s4q13",c:"var-psicografica",niv:2,q:"Quin exemple és una variable psicogràfica?",o:["Interès pel cinema independent","Edat entre 18 i 25 anys","Residència al nucli urbà","Freqüència d’assistència al cinema"],k:0,e:"Interessos, valors i motivacions són psicogràfics."},
{id:"s4q14",c:"tipus-barreres",niv:2,q:"«Conec l’activitat i tinc temps, però penso que no és per a gent com jo». Quina barrera és?",o:["Simbòlica o perceptiva","Econòmica","Cognitiva o informativa","Territorial"],k:0,e:"No hi ha obstacle material; hi ha una percepció de no-pertinença."},
{id:"s4h01",c:"fonts-informacio",niv:1,q:"Quina és una font d’informació sobre els destinataris?",o:["Les enquestes i les entrevistes","Les suposicions no verificades","Els costos de producció","El nombre de despeses fixes"],k:0,e:"Les enquestes i entrevistes són una font directa d’informació."},
{id:"s4n01",c:"var-sociodemografica",niv:1,q:"Quin exemple correspon a una variable sociodemogràfica?",o:["Persones jubilades majors de 65 anys", "Joves interessats en el cinema independent", "Públic de comarques que s’ha de desplaçar", "Consumeix a plataformes però gairebé no va al cinema"],k:0,e:"Les sociodemogràfiques descriuen característiques de les persones, com l’edat."},
{id:"s4n02",c:"var-comportamental",niv:1,q:"Quin exemple correspon a una variable comportamental?",o:["Consumeix a plataformes però gairebé no va al cinema", "Persones jubilades majors de seixanta-cinc anys", "Joves interessats en el cinema independent i d’autor", "Públic de comarques que s’ha de desplaçar al centre"],k:0,e:"Les comportamentals descriuen què fan les persones respecte a l’oferta."},
{id:"s4n03",c:"segment-hipotesi",niv:1,q:"Per què un segment és una hipòtesi de treball?",o:["Perquè es basa en variables rellevants i s’ha de contrastar amb dades", "Perquè és una etiqueta definitiva que ja no cal tornar a revisar", "Perquè inclou totes les persones que viuen en un territori", "Perquè el defineix el públic mateix i no pas el projecte"],k:0,e:"Segmentar és simplificar amb criteri, no establir certeses."},
{id:"s4n04",c:"barrera-simbolica",niv:1,q:"Què caracteritza una barrera simbòlica?",o:["La persona coneix la proposta, però percep que no és per a ella", "La persona no pot pagar el preu de l’entrada de l’activitat", "La persona viu lluny i no es pot desplaçar fins a la sala", "La persona desconeix que la proposta existeix al territori"],k:0,e:"No hi ha cap obstacle material: és una percepció de no-pertinença."},
{id:"s4n05",c:"accessibilitat-disseny",niv:1,q:"Què vol dir plantejar l’accessibilitat com a decisió de disseny?",o:["Preveure-la des de l’inici, afectant continguts, espais i mediació", "Afegir-la al final, quan l’activitat ja està programada i tancada", "Limitar-la a l’accés físic a la sala on es fa l’activitat", "Deixar-la en mans dels serveis externs que es contracten"],k:0,e:"No és un afegit final, sinó una decisió central."},
{id:"s4n06",c:"paper-destinatari",niv:1,q:"Què determina el paper que el projecte assigna al destinatari?",o:["El grau d’agència que se li reconeix", "El preu que haurà de pagar", "El nombre de persones que hi assistiran", "El canal de comunicació que s’utilitzarà"],k:0,e:"Pot ser receptor, usuari, participant o cocreador, i la tria no és neutral."},
{id:"s4n07",c:"persona",niv:1,q:"Què és una «persona» en el disseny d’un projecte?",o:["Un perfil representatiu que sintetitza un segment", "Una persona real entrevistada pel projecte", "El destinatari principal ja identificat", "El responsable de les decisions de disseny"],k:0,e:"Serveix per facilitar decisions de disseny; no és una persona real."},
{id:"s4v01",c:"public-fidel",niv:1,q:"Què caracteritza el públic fidel?",o:["Participa i manté una relació continuada amb el projecte", "Coneix la proposta però encara no hi ha accedit mai", "No hi participa perquè no li resulta accessible", "Paga per accedir-hi però no hi assisteix"],k:0,e:"És el públic que ja té una relació estable amb el projecte."},
{id:"s4v02",c:"public-potencial",niv:1,q:"Què caracteritza el públic potencial?",o:["Podria valorar la proposta, però encara no hi accedeix", "Hi participa cada edició i en segueix la programació", "No hi participa i la proposta no li resulta rellevant", "És qui paga pel producte sense ser-ne l’usuari"],k:0,e:"Potser no la coneix, els horaris no li van bé o ningú del seu entorn hi va."},
{id:"s4v03",c:"no-public",niv:1,q:"Com s’ha d’analitzar el no-públic?",o:["Comprovant si hi ha barreres o manca de rellevància", "Donant per fet que simplement no hi té interès", "Considerant-lo part del públic fidel del projecte", "Excloent-lo de qualsevol decisió de disseny"],k:0,e:"No tota absència és desinterès."},
{id:"s4v04",c:"no-public",niv:2,q:"Per què entendre el no-públic és rellevant?",o:["Perquè la no-participació pot revelar barreres de disseny", "Perquè garanteix que el públic fidel creixi cada any", "Perquè permet reduir el pressupost de comunicació", "Perquè substitueix la segmentació del projecte"],k:0,e:"Les barreres identificades es poden abordar amb decisions de disseny."}
]};
SS[4]=S;
})(window.SESS);
