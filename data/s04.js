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

{id:"sintesi",h:"Síntesi i connexions amb altres sessions",b:[
{p:"Els destinataris són la primera gran decisió de disseny del projecte. Definir-los és decidir per a qui es dissenyen continguts, formats, experiències, mediacions, condicions d’accés i formes de participació. Cinc idees resumeixen la sessió: no es pot dissenyar per a tothom i cal prioritzar; els rols no són intercanviables; segmentar és descriure diferències que canvien decisions; necessitats, motivacions i barreres expliquen la relació; i els destinataris s’han de justificar amb evidències que els connectin amb la diagnosi."},
{t:"t-resum"},
{p:"La connexió amb altres sessions és directa. La diagnosi de la sessió 3 orienta qui són els destinataris. I els destinataris condicionen els objectius, que es treballen a la sessió 5: quin canvi es vol aconseguir en aquests públics."}]}
],

concepts:[
{id:"destinatari",t:"Destinatari",cat:"rol",sec:"rols",d:"Persona o col·lectiu per al qual es dissenya prioritàriament la proposta. És aquell per a qui es prenen decisions de disseny: horari, preu, format i llenguatge.",ex:"Estudiants de 18 a 25 anys en un projecte cultural per a joves.",no:"Públic o client: poden ser persones diferents.",r:["public-usuari","client","dest-principal"]},
{id:"public-usuari",t:"Públic o usuari",cat:"rol",sec:"rols",d:"Persona que accedeix, consumeix o utilitza la proposta.",ex:"Una estudiant que assisteix a una projecció.",no:"Participant, que intervé activament.",r:["participant","destinatari"]},
{id:"participant",t:"Participant",cat:"rol",sec:"rols",d:"Persona que intervé activament en una activitat o procés del projecte.",ex:"Una estudiant en un taller, un cinefòrum o un jurat jove.",no:"Públic que només assisteix.",r:["public-usuari","paper-destinatari"]},
{id:"beneficiari",t:"Beneficiari",cat:"rol",sec:"rols",d:"Persona o col·lectiu que rep un benefici o efecte positiu del projecte, hi participi directament o no.",ex:"L’estudiant que adquireix experiència o visibilitat per a la seva obra.",no:"Client, que paga.",r:["destinatari","client"]},
{id:"client",t:"Client o comprador",cat:"rol",sec:"rols",d:"Persona o organització que compra, contracta o paga pel producte o servei.",ex:"Una empresa que contracta el servei.",no:"Destinatari: pot no ser qui compra.",r:["destinatari"]},
{id:"dest-principal",t:"Destinatari principal",cat:"tip",sec:"tipus",d:"Aquell per a qui el projecte ha de funcionar especialment bé. Les decisions de disseny s’orienten prioritàriament cap a ell.",ex:"Estudiants de 18 a 25 anys vinculats a estudis audiovisuals.",no:"Tothom a qui pugui interessar el projecte.",r:["dest-secundari","destinatari"]},
{id:"dest-secundari",t:"Destinataris secundaris",cat:"tip",sec:"tipus",d:"Altres grups vinculats que poden requerir decisions específiques de contingut, format o mediació.",ex:"Professorat i altres estudiants universitaris.",no:"Destinatari principal.",r:["dest-principal"]},
{id:"segmentacio",t:"Segmentació",cat:"seg",sec:"segmentar",d:"Dividir un conjunt ampli de persones en grups amb característiques rellevants per al projecte. És útil quan explica diferències que poden modificar decisions de disseny.",ex:"Passar de «joves interessats en audiovisual» a joves de 18 a 25 anys d’un territori concret amb determinats hàbits.",no:"Classificar per classificar.",r:["segment-hipotesi","var-sociodemografica"]},
{id:"var-sociodemografica",t:"Variables sociodemogràfiques",cat:"seg",sec:"segmentar",d:"Edat, etapa vital, estudis, situació familiar, ocupació, gènere.",ex:"Persones jubilades majors de 65 anys.",no:"Variables psicogràfiques.",r:["segmentacio"]},
{id:"var-geografica",t:"Variables geogràfiques",cat:"seg",sec:"segmentar",d:"Territori, procedència, mobilitat, proximitat al projecte.",ex:"Públic de comarques que s’ha de desplaçar.",no:"Variables comportamentals.",r:["segmentacio"]},
{id:"var-psicografica",t:"Variables psicogràfiques",cat:"seg",sec:"segmentar",d:"Interessos, valors, sensibilitats, estil de vida, motivacions.",ex:"Joves interessats en el cinema independent.",no:"Variables sociodemogràfiques.",r:["segmentacio"]},
{id:"var-comportamental",t:"Variables comportamentals",cat:"seg",sec:"segmentar",d:"Hàbits de consum, freqüència, fidelitat, canals, participació.",ex:"Consumeix audiovisual a plataformes però gairebé no va al cinema.",no:"Variables psicogràfiques.",r:["segmentacio"]},
{id:"segment-hipotesi",t:"Segment com a hipòtesi de treball",cat:"seg",sec:"segmentar",d:"Un segment es basa en variables rellevants, no en certeses absolutes, i s’ha de contrastar amb dades i observació. Segmentar és simplificar amb criteri.",ex:"No totes les persones d’un segment es comporten igual.",no:"Una etiqueta rígida o definitiva.",r:["segmentacio","fonts-informacio"]},
{id:"barrera",t:"Barrera",cat:"bar",sec:"barreres",d:"Factor que dificulta o impedeix que un destinatari accedeixi, participi o es vinculi amb el projecte.",ex:"El preu, la distància, l’horari o la percepció de no-pertinença.",no:"Manca d’interès, que és poc sovint l’explicació.",r:["tipus-barreres"]},
{id:"tipus-barreres",t:"Tipus de barreres",cat:"bar",sec:"barreres",d:"Econòmiques, territorials, temporals, físiques o sensorials, cognitives o informatives, i simbòliques o perceptives.",ex:"Una pel·lícula sense subtitulació és una barrera física o sensorial.",no:"Barreres només econòmiques.",r:["barrera","barrera-simbolica"]},
{id:"barrera-simbolica",t:"Barrera simbòlica",cat:"bar",sec:"barreres",d:"Percepció de no-pertinença: la persona coneix la proposta, però percep que no és per a gent com ella. No hi ha obstacle material.",ex:"Un espai gratuït i proper que algú no visita perquè no sent que sigui per a ell.",no:"Barrera econòmica o de distància.",r:["barrera","tipus-barreres"]},
{id:"accessibilitat-disseny",t:"Accessibilitat com a decisió de disseny",cat:"dis",sec:"accessibilitat",d:"L’accessibilitat no és un afegit: quan s’orienta a destinataris amb necessitats específiques, transforma continguts, formats, espais, comunicació i mediació.",ex:"Una proposta pensada des del principi per a persones amb discapacitat.",no:"Una adaptació posterior.",r:["barrera","destinatari"]},
{id:"paper-destinatari",t:"Paper del destinatari",cat:"dis",sec:"paper",d:"Rol que el projecte assigna al destinatari: receptor, usuari, participant o cocreador. No és neutral i determina el grau d’agència que se li reconeix.",ex:"Adolescents que participen en el guió, el rodatge i la presentació d’un projecte.",no:"Un detall secundari.",r:["participant","destinatari"]},
{id:"fonts-informacio",t:"Fonts d’informació dels destinataris",cat:"dis",sec:"informacio",d:"Dades pròpies, enquestes i entrevistes, observació i experiència prèvia, estudis de públics, entitats i experts, i benchmarking.",ex:"Registres d’assistència d’una edició anterior.",no:"Suposicions no verificades.",r:["segment-hipotesi","persona"]},
{id:"persona",t:"Persona",cat:"dis",sec:"informacio",d:"Perfil representatiu que sintetitza un segment per facilitar decisions de disseny. No és una persona real.",ex:"La Laia, 21 anys, estudiant de Comunicació Audiovisual.",no:"Una persona concreta.",r:["segmentacio","fonts-informacio"]}
],

act:[
{id:"a1",k:"class",h:"Quin rol té cada actor?",t:"Assigna cada situació al rol que li correspon.",o:["Destinatari","Públic o usuari","Participant","Beneficiari","Client o comprador"],r:[
["Un projecte dissenyat especialment per a estudiants de 18 a 25 anys.",0,"El destinatari és aquell per al qual es dissenya prioritàriament la proposta.","destinatari"],
["Una estudiant que assisteix a una activitat del projecte.",1,"Accedeix o consumeix la proposta.","public-usuari"],
["Una estudiant que participa en un taller, un cinefòrum o un jurat jove.",2,"Intervé activament en una activitat o procés.","participant"],
["L’estudiant que, gràcies al projecte, adquireix experiència o dona visibilitat a la seva obra.",3,"Rep un benefici o efecte positiu del projecte.","beneficiari"],
["Una empresa que contracta el servei i en paga el preu.",4,"Compra, contracta o paga pel producte o servei.","client"]]},
{id:"a3",k:"class",h:"Quina variable de segmentació és?",t:"Classifica cada exemple segons el tipus de variable.",o:["Sociodemogràfica","Geogràfica","Psicogràfica","Comportamental"],r:[
["Famílies amb infants de 6 a 12 anys.",0,"Situació familiar i edat: variables sociodemogràfiques.","var-sociodemografica"],
["Públic de comarques que s’ha de desplaçar i té condicionants de transport.",1,"Territori, procedència i mobilitat: geogràfiques.","var-geografica"],
["Joves interessats en el cinema independent.",2,"Interessos i motivacions: psicogràfiques.","var-psicografica"],
["Consumeix audiovisual diàriament a les plataformes, però gairebé no va al cinema.",3,"Hàbits de consum i participació: comportamentals.","var-comportamental"],
["Persones jubilades majors de 65 anys.",0,"Edat i etapa vital: sociodemogràfiques.","var-sociodemografica"],
["Estudiants que viuen al nucli urbà.",1,"Territori i proximitat: geogràfiques.","var-geografica"],
["Famílies que valoren activitats culturals i educatives per als seus fills.",2,"Valors i sensibilitats: psicogràfiques.","var-psicografica"],
["Descobreix activitats culturals a Instagram.",3,"Canals de descoberta: comportamentals.","var-comportamental"]]},
{id:"a4",k:"class",h:"Quina barrera hi ha?",t:"Identifica el tipus de barrera que descriu cada situació.",o:["Econòmica","Territorial","Temporal","Física o sensorial","Cognitiva o informativa","Simbòlica"],r:[
["«M’interessa la proposta, però l’entrada és massa cara per al meu pressupost mensual.»",0,"El preu exclou determinats perfils socioeconòmics.","tipus-barreres"],
["«Visc en un poble i no tinc transport públic per arribar-hi a temps.»",1,"La distància i la manca de transport dificulten l’accés.","tipus-barreres"],
["«La proposta és a les 18 h i tinc feina o classe fins a les 20 h.»",2,"L’horari és incompatible amb feina o estudis.","tipus-barreres"],
["La pel·lícula no té subtitulació i la sala no és accessible per a cadira de rodes.",3,"Manca d’accessibilitat física o sensorial.","tipus-barreres"],
["«M’he assabentat que existeix, però no entenc de què va ni com funciona.»",4,"La proposta és desconeguda o poc llegible.","tipus-barreres"],
["«Conec l’activitat i tinc temps per anar-hi, però penso que no és per a gent com jo.»",5,"Percepció de no-pertinença: barrera simbòlica.","barrera-simbolica"]]},
{id:"a5",k:"class",h:"Detecta l’error conceptual",t:"Indica si cada afirmació és correcta o conté un error.",o:["Correcta","Conté un error"],r:[
["Cal dissenyar el projecte per a tothom perquè prioritzar exclou persones.",1,"Cal prioritzar; prioritzar no significa excloure, sinó dissenyar amb focus.","dest-principal"],
["Destinatari, públic i client són rols intercanviables.",1,"Descriuen relacions molt diferents amb el projecte.","destinatari"],
["Una segmentació és útil quan explica diferències que poden modificar decisions de disseny.",0,"Aquest és el criteri d’utilitat de la segmentació.","segmentacio"],
["La no-participació s’explica gairebé sempre per manca d’interès.",1,"Rarament s’explica per manca d’interès; sovint respon a barreres.","barrera"],
["Un segment és una certesa que no cal contrastar.",1,"És una hipòtesi de treball i s’ha de contrastar.","segment-hipotesi"],
["Una persona és la descripció d’un individu real.",1,"És un perfil representatiu que sintetitza un segment.","persona"],
["L’accessibilitat és un afegit que es pot resoldre al final del disseny.",1,"És una decisió de disseny central.","accessibilitat-disseny"],
["La diagnosi orienta qui són els destinataris prioritaris.",0,"La decisió s’ha de fonamentar en la diagnosi.","destinatari"]]},
{id:"a6",k:"cas",h:"Cas: quina definició de segment és útil?",t:"Un equip vol definir el segment prioritari d’un projecte cultural adreçat a joves. Quina definició permet prendre més decisions de disseny?",c:"segmentacio",o:[
["Joves de 18 a 25 anys d’un territori concret, estudiants o creadors emergents, amb interès en l’audiovisual, consum digital intens i baixa participació presencial.","Combina variables que permeten decidir format, horari, canal i contingut."],
["Joves interessats en audiovisual.","No permet saber quines barreres tenen, com es comporten ni on trobar-los."],
["Tothom a qui li pugui interessar el cinema.","No es pot dissenyar per a tothom: cal prioritzar."]],k0:0},
{id:"a7",k:"cas",h:"Cas: la barrera simbòlica",t:"Una estudiant de 21 anys de Comunicació Audiovisual participa poc en activitats presencials perquè no les percep com a properes. Quina resposta de disseny és més coherent?",c:"barrera-simbolica",o:[
["Tallers, trobades i jurats joves, amb comunicació als seus canals i codis, perquè percebi que el projecte és per a ella.","Aborda l’experiència participativa i el sentit de pertinença."],
["Una programació genèrica per a tots els públics, amb una campanya de difusió massiva.","No aborda la barrera simbòlica ni els seus interessos concrets."],
["Limitar-la al rol d’espectadora amb projeccions i cap altra activitat.","El paper assignat determina el grau d’agència; limitar-la a espectadora no aborda la barrera."]],k0:0},
{id:"a9",k:"obert",h:"L’absència a una activitat",ctx:"Una persona no assisteix a una activitat cultural gratuïta. Un equip proposa concloure que «no hi està interessada».",pre:["Es pot afirmar que no hi està interessada? Què cal analitzar?","Quines barreres podrien explicar la seva absència?","Quines decisions de disseny podrien canviar la situació?"],mod:"Orientació: no tota absència és desinterès. Cal analitzar si hi ha barreres (econòmiques, territorials, temporals, físiques, cognitives o simbòliques) o una manca estructural de rellevància, i valorar si hi ha potencial de vinculació. Una resposta ben argumentada lliga la barrera amb una decisió de disseny, per exemple de comunicació, espais o activitats.",cri:["No atribueix l’absència només a manca d’interès.","Identifica almenys una barrera concreta.","Proposa una decisió de disseny coherent."],c:"barrera"},
{id:"a11",k:"obert",h:"Quin paper assignem al destinatari?",ctx:"Dos projectes audiovisuals s’adrecen a adolescents. En el primer, els adolescents assisteixen a projeccions. En el segon, participen en el guió, el rodatge i la presentació pública.",pre:["Quin paper té el destinatari en cada projecte?","Quin grau d’agència se li reconeix?","Què canvia en el disseny?"],mod:"Orientació: en el primer, el destinatari és sobretot receptor o espectador, un rol passiu i unidireccional. En el segon, és cocreador, amb el màxim grau d’agència i participació, com a  El paper assignat no és neutral i determina la relació del projecte amb el destinatari.",cri:["Distingeix receptor i cocreador.","Relaciona el paper amb l’agència.","Explica un canvi de disseny."],c:"paper-destinatari"},
{id:"a12",k:"obert",h:"Amb quines evidències definim el destinatari?",ctx:"Un equip vol definir el destinatari principal d’un projecte de cinema escolar, però no té dades.",pre:["Quines fonts d’informació podria utilitzar?","Quines són pròpies i quines externes?","Com connectaria la decisió amb la diagnosi?"],mod:"Orientació: pot utilitzar dades pròpies de propostes anteriors comparables, enquestes i entrevistes, observació i experiència prèvia, estudis de públics, entitats i experts i benchmarking. La decisió s’ha de justificar amb evidències i connectar amb la diagnosi, no basar-se en suposicions.",cri:["Esmenta almenys tres fonts diferents.","Diferencia fonts pròpies i externes.","Connecta amb la diagnosi."],c:"fonts-informacio"}
],

test:[
{id:"s4q01",c:"destinatari",niv:1,q:"Què és el destinatari d’un projecte?",o:["La persona o col·lectiu per al qual es dissenya prioritàriament la proposta","Qualsevol persona que accedeix a la proposta durant una edició","La persona o organització que compra, contracta o paga pel producte","El conjunt d’agents amb interessos en el projecte"],k:0,e:"El destinatari és el grup per al qual es prenen decisions de disseny: horari, preu, format i llenguatge."},
{id:"s4q02",c:"client",niv:1,q:"Qui és el client o comprador en un projecte audiovisual?",o:["La persona o organització que compra, contracta o paga pel producte o servei","La persona que consumeix el producte final i en gaudeix","La persona que rep un benefici o efecte positiu del projecte","La persona que intervé activament en una activitat del projecte"],k:0,e:"El client és qui compra, contracta o paga; pot no coincidir amb el destinatari."},
{id:"s4q04",c:"segmentacio",niv:1,q:"Quan és útil una segmentació?",o:["Quan explica diferències que poden modificar decisions de disseny","Quan classifica el màxim nombre possible de persones","Quan descriu només característiques demogràfiques","Quan ofereix una etiqueta definitiva per a cada grup"],k:0,e:"Segmentar no és classificar per classificar, sinó identificar diferències que canvien decisions."},
{id:"s4q05",c:"barrera",niv:1,q:"Què és una barrera?",o:["Un factor que dificulta o impedeix accedir al projecte, participar-hi o vincular-s’hi","Una característica sociodemogràfica que defineix un segment de destinataris","Un criteri que permet triar entre diversos formats possibles de proposta","Una decisió d’horari o de preu que pren l’equip abans de cada edició"],k:0,e:"Les barreres expliquen sovint la no-participació."},
{id:"s4q06",c:"public-usuari",niv:2,q:"Quin rol té una estudiant que assisteix a una activitat del projecte?",o:["Públic o usuari, perquè hi accedeix o ho consumeix","Participant, perquè intervé activament en el procés","Beneficiària, perquè en treu un benefici directe","Client, perquè paga una entrada per assistir-hi"],k:0,e:"Assistir a una activitat és accedir a la proposta; participar implica intervenir-hi activament."},
{id:"s4q07",c:"participant",niv:2,q:"Quin rol té una estudiant que forma part d’un jurat jove?",o:["Participant, perquè intervé activament en un procés del projecte","Públic, perquè només accedeix a la programació","Client, perquè paga una entrada per assistir","Beneficiària, perquè no hi intervé directament"],k:0,e:"Un jurat jove implica participació activa."},
{id:"s4q08",c:"beneficiari",niv:2,q:"Què distingeix un beneficiari d’un destinatari?",o:["El beneficiari rep un benefici, participi o no; el destinatari és per a qui es dissenya","El beneficiari és qui paga, i el destinatari és qui només consumeix la proposta","El beneficiari és l’organització promotora que impulsa i finança tot el projecte","El beneficiari és qui crea el contingut, i el destinatari qui hi participa activament"],k:0,e:"Són rols diferents: un projecte pot beneficiar persones que no són el destinatari prioritari."},
{id:"s4q09",c:"dest-principal",niv:2,q:"Quin és el criteri per definir el destinatari principal?",o:["El grup per al qual el projecte ha de funcionar especialment bé","El grup més nombrós de la població del territori","El grup que té més capacitat econòmica per pagar","El grup que ja assisteix a altres projectes similars"],k:0,e:"Les decisions de disseny s’orienten prioritàriament cap al destinatari principal."},
{id:"s4q10",c:"dest-secundari",niv:2,q:"Què són els destinataris secundaris?",o:["Altres grups vinculats que poden requerir decisions específiques de contingut o mediació","Persones que no participaran en el projecte i que es poden descartar de l’anàlisi","Grups que només interessen a l’equip com a possibles clients del projecte","Qualsevol grup que no hagi estat prioritzat per l’equip en la seva definició"],k:0,e:"Són grups vinculats amb necessitats específiques, no grups descartats."},
{id:"s4q12",c:"var-geografica",niv:2,q:"Quina variable correspon a «públic de comarques que s’ha de desplaçar»?",o:["Geogràfica","Sociodemogràfica","Psicogràfica","Comportamental"],k:0,e:"Territori, procedència i mobilitat són variables geogràfiques."},
{id:"s4q13",c:"var-psicografica",niv:2,q:"Quin exemple és una variable psicogràfica?",o:["Interès pel cinema independent","Edat entre 18 i 25 anys","Residència al nucli urbà","Freqüència d’assistència al cinema"],k:0,e:"Interessos, valors i motivacions són psicogràfics."},
{id:"s4q14",c:"tipus-barreres",niv:2,q:"«Conec l’activitat i tinc temps, però penso que no és per a gent com jo». Quina barrera és?",o:["Simbòlica o perceptiva","Econòmica","Cognitiva o informativa","Territorial"],k:0,e:"No hi ha obstacle material; hi ha una percepció de no-pertinença."},
{id:"s4q17",c:"segmentacio",niv:3,q:"Per què «joves interessats en audiovisual» és una definició feble?",o:["No permet saber quines barreres tenen, com es comporten ni on trobar-los","Perquè inclou massa variables demogràfiques que dificulten la decisió final","Perquè només descriu uns hàbits de consum que no són els de l’equip","Perquè exclou el col·lectiu de persones adultes de la proposta"],k:0,e:"Una segmentació és útil si permet prendre decisions concretes de disseny."},
{id:"s4q18",c:"var-comportamental",niv:3,q:"«Consumeix audiovisual a plataformes però gairebé no va al cinema» és una variable…",o:["Comportamental, perquè descriu hàbits de consum i participació","Sociodemogràfica, perquè descriu l’etapa vital de les persones","Geogràfica, perquè descriu la proximitat respecte del projecte","Psicogràfica, perquè descriu valors i motivacions personals"],k:0,e:"Els hàbits de consum i la participació són comportamentals."},
{id:"s4q19",c:"segment-hipotesi",niv:3,q:"Per què un segment és una hipòtesi de treball?",o:["Perquè es basa en variables rellevants i s’ha de contrastar amb dades","Perquè només es pot definir quan el projecte ja s’ha acabat de dissenyar","Perquè no depèn de cap variable sociodemogràfica ni de cap altra","Perquè és una certesa que no admet matisos ni contrast amb la realitat"],k:0,e:"Segmentar és simplificar amb criteri i cal contrastar-ho."},
{id:"s4q20",c:"barrera",niv:3,q:"Una persona no assisteix a un projecte. Què cal fer abans de concloure que no li interessa?",o:["Analitzar si hi ha barreres o manca estructural de rellevància","Reduir el preu de les entrades per a un públic general","Eliminar-la del col·lectiu de destinataris","Programar més activitats al mateix horari"],k:0,e:"La no-participació rarament s’explica només per manca d’interès."},
{id:"s4q21",c:"barrera",niv:3,q:"«La proposta és a les 18 h i tinc feina fins a les 20 h». Quina barrera és?",o:["Temporal","Econòmica","Territorial","Cognitiva"],k:0,e:"Els horaris incompatibles amb la feina o els estudis són barreres temporals."},
{id:"s4q22",c:"paper-destinatari",niv:3,q:"Quin paper té el destinatari com a «receptor o espectador»?",o:["Accedeix a una proposta programada per altres; és passiu i unidireccional","Intervé en la definició o producció de la proposta","Utilitza un servei dissenyat per satisfer una necessitat","Participa activament en una activitat del projecte"],k:0,e:"Cada paper implica un grau d’agència diferent."},
{id:"s4q23",c:"paper-destinatari",niv:3,q:"Quin és el paper amb màxim grau d’agència i participació?",o:["Cocreador","Receptor","Usuari","Públic"],k:0,e:"El cocreador intervé en la definició o producció de la proposta."},
{id:"s4q24",c:"persona",niv:3,q:"Què és una persona en el disseny d’un projecte?",o:["Un perfil representatiu que sintetitza un segment i facilita decisions de disseny","La descripció d’una persona real que ha participat en una edició anterior","Una llista de característiques demogràfiques del territori del projecte","Un tipus de destinatari secundari que s’afegeix al final de la definició"],k:0,e:"No és una persona real, sinó una síntesi de les característiques més rellevants d’un grup."},
{id:"s4q25",c:"fonts-informacio",niv:3,q:"Quina és una font pròpia d’informació dels destinataris?",o:["Registres d’assistència, inscripció o venda de propostes anteriors comparables","Informes sectorials i estudis d’hàbits culturals d’àmbit general","Dades estadístiques elaborades per organismes públics o plataformes","Entrevistes a entitats i professionals experts del col·lectiu destinatari"],k:0,e:"Les dades pròpies provenen del mateix projecte o de propostes comparables."},
{id:"s4q26",c:"accessibilitat-disseny",niv:3,q:"Què implica entendre l’accessibilitat com a decisió de disseny central?",o:["Que transforma continguts, formats, espais, comunicació i mediació","Que s’afegeix com a adaptació un cop acabat el projecte","Que només afecta el nombre de places disponibles","Que només importa per a un grup molt reduït"],k:0,e:"L’accessibilitat no és un afegit."},
{id:"s4q27",c:"dest-principal",niv:4,q:"Per què no es pot dissenyar «per a tothom»?",o:["Perquè cal prioritzar: el destinatari principal és una decisió estratègica","Perquè només es pot atendre una persona a la vegada en cada activitat","Perquè la diagnosi del bloc anterior no ho permet en aquest cas","Perquè els destinataris secundaris no existeixen dins del projecte"],k:0,e:"Prioritzar no vol dir excloure, sinó dissenyar amb focus i coherència."},
{id:"s4q28",c:"destinatari",niv:4,q:"Un programa de cinema escolar implica alumnat, professorat, famílies, centres educatius i ajuntament. Què cal fer per definir el destinatari principal?",o:["Decidir quin d’aquests grups determina prioritàriament les decisions de disseny","Considerar-los tots destinataris principals i repartir-hi l’atenció per igual","Escollir el grup que paga les activitats del programa cada any","Escollir el grup que té més persones dins del territori del projecte"],k:0,e:"No tots els qui hi intervenen són destinataris; cal decidir."},
{id:"s4q29",c:"barrera-simbolica",niv:4,q:"Un estudiant viu a cinc minuts d’un equipament, l’activitat és gratuïta i té temps, però no hi va. Quina és l’explicació més coherent amb la sessió?",o:["Una barrera simbòlica: percep que no és per a gent com ell","Una barrera econòmica: no pot assumir el cost de l’activitat","Una barrera territorial: l’espai és massa lluny del seu domicili","Una barrera temporal: no disposa de prou temps lliure per assistir-hi"],k:0,e:"No hi ha obstacle material; la distància és identitària."},
{id:"s4q30",c:"tipus-barreres",niv:4,q:"Una pel·lícula no té subtitulació ni audiodescripció. Quina barrera és?",o:["Física o sensorial","Cognitiva o informativa","Simbòlica o perceptiva","Econòmica"],k:0,e:"La manca de subtitulació o audiodescripció és una barrera física o sensorial."},
{id:"s4q33",c:"segment-hipotesi",niv:4,q:"Què implica que «les categories demogràfiques no ho expliquen tot»?",o:["Que les motivacions i pràctiques reals requereixen informació qualitativa i observació","Que cal eliminar totes les variables sociodemogràfiques de la segmentació","Que només importen les variables geogràfiques a l’hora de definir un segment","Que la segmentació ja no és necessària per prendre decisions de disseny"],k:0,e:"Cal contrastar amb dades i observació, no només amb categories."},
{id:"s4q34",c:"fonts-informacio",niv:4,q:"Un equip defineix els destinataris només amb les seves suposicions. Quin és el problema?",o:["No fonamenta la definició en evidències, dades o observació prèvia","No ha inclòs cap destinatari secundari en la definició inicial","No ha calculat el pressupost necessari per a cada activitat prevista","No ha comparat el projecte amb la competència directa i indirecta"],k:0,e:"Els destinataris s’han de justificar amb evidències."},
{id:"s4q37",c:"segmentacio",niv:5,q:"Quin canvi de disseny es deriva de prioritzar estudiants amb poca participació presencial?",o:["Horaris compatibles amb els calendaris lectius i preus reduïts o gratuïtat","Una programació igual per a totes les edats i totes les situacions","Eliminar totes les activitats presencials i passar-ho tot a plataformes","Cobrar més per mantenir una imatge exclusiva del projecte davant del públic"],k:0,e:"Les barreres detectades condueixen a decisions concretes de disseny."},
{id:"s4q40",c:"var-sociodemografica",niv:5,q:"Quin conjunt de dades és exclusivament sociodemogràfic?",o:["Edat, estudis, situació familiar i ocupació","Edat, interessos, mobilitat i hàbits","Valors, estil de vida i canals","Territori, procedència i freqüència d’assistència"],k:0,e:"Les variables sociodemogràfiques descriuen edat, etapa vital, estudis, situació familiar, ocupació o gènere."},
]};
SS[4]=S;
})(window.SESS);
