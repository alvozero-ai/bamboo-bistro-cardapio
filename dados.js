/* Cardápio real do Bamboo Bistrô Pizzas — transcrito do cardápio impresso (Canva da equipe, 11 págs, lido em 13/12/2026).
   Preço único = número; pizzas = [35 cm, 45 cm GG]; bar = [dose, garrafa] ou [long neck, 600 ml]. */
const CARDAPIO=[
{id:'pizzas',nome:'Pizzas',k:'Forno · fermentação lenta 24 h',vinheta:'vinheta-pizzas',cols:['35 cm','45 cm GG'],nota:'Sabores combinados: cobra-se o de maior valor.',grupos:[
 {nome:'Tradicionais',itens:[
  ['Mozzarella','Molho de tomate, mozzarella, azeitonas, orégano.',[55,85],{img:'p22-tomate-manjericao'}],
  ['Presunto','Molho de tomate, mozzarella, presunto, azeitonas, orégano.',[65,95],{img:'p26-pizza-0749'}],
  ['Calabresa','Molho de tomate, mozzarella, calabresa defumada, cebola, azeitonas, orégano.',[79,110],{img:'calabresa',vid:['molho','mussarela','pizza-pronta'],sig:1}],
  ['Napolitana','Molho de tomate, mozzarella, tomate em rodelas, alho, manjericão.',[74,99],{img:'marguerita',vid:['molho','pizza-pronta']}],
  ['Caipira Especial','Molho de tomate, mozzarella, frango assado, bacon, ovo frito, azeitonas, orégano.',[105,155]],
  ['Frango com Requeijão','Molho de tomate, mozzarella, frango desfiado, requeijão, manjericão.',[89,135]],
  ['Quatro Queijos','Molho de tomate, mozzarella, parmesão, gorgonzola, requeijão.',[97,149]],
  ['Pepperoni','Molho de tomate, mozzarella, pepperoni, orégano.',[89,138]]]},
 {nome:'Especiais',itens:[
  ['Fugazzeta','Mozzarella, cebola branca, pimenta-preta moída, azeitonas.',[90,135],{img:'p06-branca'}],
  ['Boscaiola Diabla','Molho de tomate, mozzarella, pepperoni, bacon, champignon, tomate-cereja, cream cheese.',[112,175],{img:'p14-burrata-linguica'}],
  ['Capricciosa','Molho de tomate, mozzarella, presunto de Parma, rúcula, tomate-cereja, champignon, azeite.',[135,189],{img:'p07-bufala-folhas'}],
  ['Especial Bamboo','Molho de tomate, mozzarella, presunto, ovo cozido, pimentão assado, azeite, orégano.',[102,149]],
  ['Atlántica','Molho de tomate, mozzarella, atum ralado, cebola, parmesão, azeite, orégano.',[82,120]],
  ['Mediterrânea','Molho de tomate, mozzarella, camarão fresco, molho rosé, manjericão, azeite, orégano.',[110,155]],
  ['Vegetariana','Molho de tomate, mozzarella, ervilha, cenoura, brócolis, milho, cream cheese, manjericão, azeite, orégano.',[79,120]]]},
 {nome:'Sabores de países',itens:[
  ['Portuguesa','Molho de tomate, mozzarella, calabresa, cebola, ovo, pimentão.',[90,138],{img:'p20-calabresa-pimentao'}],
  ['Costela Barbecue','Molho de tomate, mozzarella, costela, requeijão, barbecue, cebola roxa, tomate-cereja, azeitonas, orégano.',[126,184],{img:'p23-meio-a-meio'}],
  ['Mexicana','Molho de tomate, mozzarella, carne moída, cheddar, cebola roxa, pimenta biquinho, tomate-cereja, alho frito, molho picante, azeitonas, orégano.',[126,184],{img:'p24-cereja-cebola'}],
  ['Margherita Italiana','Molho de tomate, mozzarella, tomate-cereja, presunto de Parma, burrata de búfala, rúcula, azeite, orégano.',[125,175],{img:'burrata',vid:['modelagem','bolinhas'],sig:1}],
  ['Havaiana','Molho de tomate, mozzarella, abacaxi grelhado ao rum, bacon, azeite, orégano.',[105,155]],
  ['Fiorentina','Molho de tomate, mozzarella, palmito, champignon, ervilhas, bacon assado, azeite, orégano.',[115,169]],
  ['Churrasquinho Gaúcho','Molho de tomate, mozzarella, maminha em tiras grelhada, chimichurri caseiro, azeite, orégano.',[130,180]]]},
 {nome:'Sabores regionais',itens:[
  ['Paulistana','Molho de tomate, maminha em tiras grelhada, quatro queijos, azeite, orégano.',[160,199],{img:'p11-presunto-carne'}],
  ['Costela à Mineira','Molho de tomate, mozzarella, costelinha desfiada, bacon crispy, barbecue, cebola roxa, requeijão, milho.',[185,210]],
  ['Carioca','Molho de tomate, mozzarella, camarão fresco, requeijão, manjericão, azeite, orégano.',[120,170]],
  ['Bahiana','Molho de tomate, mozzarella, carne de sol desfiada, milho, cream cheese, manjericão, azeite, orégano.',[126,185],{img:'p10-meia-meia'}],
  ['Nordestina','Molho de tomate, mozzarella, carne de sol, requeijão, milho, manjericão, azeite, orégano.',[105,155],{img:'p19-branca-carne-milho'}],
  ['Paraíba','Molho de tomate, mozzarella, tomate seco, milho, mozzarella de búfala, rúcula, azeite, orégano.',[126,185],{img:'p08-milho-bufala'}],
  ['Amazonas','Molho de tomate, mozzarella, abacaxi grelhado, bacon crocante, tomate seco, azeite, orégano.',[126,185]]]}]},
{id:'forneria',nome:'Fornería',k:'Calzones e pizza cone',grupos:[
 {nome:'Calzones',itens:[
  ['Calzone Especial Bamboo','Molho de tomate, mozzarella, presunto, ovo cozido, pimentão assado, azeite, orégano.',155,{img:'calzone',vid:['farinha','bolinhas'],sig:1}],
  ['Calzone Marguerita','Molho de tomate, mozzarella, tomate em rodelas, alho, manjericão.',135],
  ['Calzone Frango e Requeijão','Molho de tomate, mozzarella, frango desfiado, requeijão, manjericão.',145],
  ['Calzone Camarão aos 4 Queijos','Molho de tomate, mozzarella, camarão fresco, quatro queijos, azeite, orégano.',190],
  ['Calzone Havaiano','Molho de tomate, mozzarella, abacaxi grelhado ao rum, bacon, azeite, orégano.',170],
  ['Calzone Calabresa','Molho de tomate, mozzarella, calabresa defumada, cebola, azeitonas, orégano.',138],
  ['Calzone Fiorentina','Molho de tomate, mozzarella, palmito, champignon, ervilhas, bacon assado, azeite, orégano.',175]]},
 {nome:'Pizza cone',itens:[
  ['Mozzarella e Presunto','Molho de tomate, mozzarella, presunto, azeite, orégano.',55],
  ['Calabresa','Molho de tomate, mozzarella, calabresa, cebola, azeite, orégano.',59],
  ['Napolitana','Molho de tomate, mozzarella, tomate fresco, alho, manjericão, azeite, orégano.',59],
  ['Frango com Requeijão','Molho de tomate, mozzarella, frango, requeijão, manjericão, azeite, orégano.',69],
  ['Nordestino','Molho de tomate, mozzarella, milho, carne de sol, requeijão, manjericão, orégano.',69],
  ['Carioca','Molho de tomate, mozzarella, camarão, requeijão, manjericão, orégano.',79]]},
 {nome:'Pizza cone doce',itens:[
  ['Chocolate Kit Kat M&M’s','Chocolate ao leite e branco, M&M’s, Kit Kat, marshmallow.',55],
  ['Nutella e Morango','Chocolate, Nutella, morangos, chocolate branco e chantilly.',55],
  ['Abacaxi ao Rum','Abacaxi caramelizado salteado ao rum, sorvete de chocolate, canela, chantilly.',59],
  ['Calipso','Doce de leite, bananas flambadas, sorvete e chocolate.',59]]}]},
{id:'massas',nome:'Massas',k:'Servidas em tigela de massa de pizza napolitana',vinheta:'vinheta-massas',monte:1,grupos:[
 {nome:'Sugestões da casa · na tigela de pizza',itens:[
  ['Espaguete com Bacon','Espaguete 150 g, molho bechamel e bacon, na tigela de massa napolitana.',68,{img:'p16-espaguete-bacon'}],
  ['Pappardelle Pomodoro e Creme','Pappardelle 150 g ao pomodoro com creme, na tigela de massa napolitana.',57,{img:'p13-pappardelle'}],
  ['Ravioli aos Quatro Queijos','Ravioli 200 g ao molho quatro queijos, gratinado, na tigela de massa napolitana.',79,{img:'p15-ravioli'}],
  ['Sorrentino ao Pomodoro','Sorrentino 200 g ao molho pomodoro, na tigela de massa napolitana.',73,{img:'p18-bolonhesa'}],
  ['Rigatoni ao Molho Madeira','Rigatoni 150 g ao molho madeira com champignons e carne, na tigela de massa napolitana.',85,{img:'p03-massa-carne'}],
  ['Nhoque Gratinado','Nhoque 200 g ao molho quatro queijos, gratinado, na tigela de massa napolitana.',79,{img:'p04-massa-branca'}]]}]},
{id:'cozinha',nome:'Da Cozinha',k:'Cortes Angus e pratos da casa',grupos:[
 {nome:'Carnes Angus',itens:[
  ['Picanha Grelhada Acebolada','250 g. Corte premium assado na grelha com cebola refogada; arroz cremoso, batatas fritas, salada e molhos.',99],
  ['Maminha Especial Bamboo','250 g. Servida com pimentão assado, purê com alho frito, arroz cremoso, salada e molhos.',95,{img:'carne',sig:1}],
  ['Filé Mignon aos 4 Queijos','200 g. Em cremoso molho de quatro queijos; batatas fritas e arroz com brócolis.',125],
  ['Alcatra ao Molho Madeira','250 g. Molho demi-glace ao cabernet sauvignon; purê com alho frito, arroz com vegetais, salada e molhos.',99]]},
 {nome:'Parmegianas',cols:['1 pessoa','2 pessoas'],itens:[
  ['Parmegiana de Carne','Arroz, feijão preto da casa, macarrão e salada.',[79,135]],
  ['Parmegiana de Frango','Arroz, feijão preto da casa, macarrão e salada.',[70,115]]]},
 {nome:'Pratos',itens:[
  ['Filé de Frango Grelhado Acebolado','150 g. Arroz, feijão preto da casa, macarrão e salada.',49],
  ['Filé de Peixe Grelhado','200 g. Arroz, feijão preto da casa, macarrão e salada.',55],
  ['Bisteca Suína Grelhada Acebolada','200 g. Arroz, feijão preto da casa, purê e salada.',49],
  ['Strogonoff de Frango','200 g. Arroz, feijão preto da casa, batatas fritas e salada.',49]]},
 {nome:'Petiscos',itens:[
  ['Batatas Fritas','150 g. Crocantes, com salada e molhos.',35],
  ['Batatas Fritas a Cavalo','300 g. Com bacon crocante, cheddar e ovos fritos, molhos caseiros.',49]]},
 {nome:'Sobremesa',itens:[
  ['Petit Gâteau com Sorvete','Bolinho de chocolate de massa mole, servido quente com sorvete e calda.',null,{img:'p25-petit-gateau'}]]}]},
{id:'burgers',nome:'Hambúrgueres',k:'Pão brioche · blend bovino',grupos:[
 {nome:'Clássicos & gourmet',itens:[
  ['Simple com Queijo','Brioche amanteigado, burger bovino 120 g, mozzarella, alface, tomate, molhos da casa.',55,{img:'burger'}],
  ['Queijo e Presunto','Brioche, burger 120 g, mozzarella, presunto, ovo frito, alface, tomate, molho especial.',63,{img:'p12-burger-gergelim'}],
  ['Tentação Bacon & Cheese','Brioche, burger 120 g, cheddar na panela, bacon crispy, ovo frito, alface, tomate, molho especial.',79],
  ['Burger do Rancho','Brioche, duas carnes (240 g), dupla mozzarella, alface, tomate, cebola, bacon, picles, molhos.',89,{img:'duplo',sig:1}],
  ['Explosão de Queijo (Vulcão)','Brioche, burger 120 g, mozzarella, catupiry, cheddar, ovo frito, tomate, coberto por capa de mozzarella e batatas fritas.',92],
  ['Dos Reis','Brioche, burger 120 g, mozzarella, calabresa, anéis de cebola, ovo frito, alface, tomate, picles, molho de cheddar.',78],
  ['Supremo Burger','Brioche, duas carnes (240 g), cheddar, bacon, pepperoni, cebola, ovo frito, picles, salada, molho especial.',89]]},
 {nome:'Mega gigantes · 4 a 6 pessoas',itens:[
  ['Mega Gigante','Brioche com gergelim de 25 cm, blend de 400 g, mozzarella, presunto, ovo frito, alface, tomate, molho especial; fritas 300 g.',139,{img:'p01-burger-fritas'}],
  ['Mega King Burguer','Brioche de 25 cm, blend de 550 g, mozzarella, presunto, ovo frito, bacon, cebola caramelizada, cebola roxa, picles, cheddar, alface, tomate; fritas 400 g.',159]]}]},
{id:'drinks',nome:'Drinks',k:'Exclusivos do bar Bamboo',grupos:[
 {nome:'Drinks exclusivos',itens:[
  ['Nevada','Vodka Orloff, leite condensado, suco de limão, xarope.',39],
  ['Porto Tropical','Vodka, manga, maracujá, morangos, xarope.',53],
  ['Lagoa Azul','Licor de pêssego, limão, curaçau blue, xarope de laranja.',49],
  ['Bamboo Beach','Licor Malibu, abacaxi, leite de coco, condensado, limão, hortelã, xarope de coco.',49],
  ['Blue Sky','Vodka, limão, curaçau blue, Schweppes, xarope.',54],
  ['SunSet','Gin, nevada de morango e maracujá sobre frutas vermelhas maceradas.',54],
  ['Adão e Eva','Gin Sevilha, suco de limão, maçã verde, tônica.',52],
  ['Sahara Night','Whisky, café espresso, Amarula, raspas de cacau.',53],
  ['Mariachi','Tequila, licor de pêssego, xarope, tabasco, suco de manga.',55],
  ['Moscow Mule','Vodka, cerveja, limão, xarope de gengibre, espuma de limão e gengibre.',49],
  ['43/70','Licor 43, suco de laranja, Red Bull Tropical, laranjas frescas.',55],
  ['Taça da Felicidade','Licor 43 Crème Brûlée, Licor 43 Chocolate, morangos picados, sorvete.',65],
  ['Jack Frost','Tequila prata, blue curaçau, xarope de coco, suco de limão.',55],
  ['Kamikaze','Vodka, Cointreau, suco de limão, rodela de limão.',56],
  ['Rainbow (shot)','Suco de laranja, grenadine, vodka e licor blue curaçau.',36],
  ['Cê Tá Doido','Suco de limão, Licor 43, Schweppes, laranja fresca.',56],
  ['Gin Tônica','Gin, Schweppes tônica, limão fresco.',45],
  ['Aperol Spritz','Aperol, espumante, fatia de laranja.',55],
  ['Caipirinha','Cachaça (51 ou Pitú), limão, xarope.',20],
  ['Caipirinha Matuta','Cachaça Matuta Blend, limão, xarope.',26],
  ['Caipifruta','Cachaça, frutas da estação, xarope.',29],
  ['Caipiroska','Vodka, limão ou frutas da estação, xarope.',29],
  ['Daiquiri','Rum Bacardi, fruta da estação, leite condensado.',42],
  ['Mojito Cubano','Rum Bacardi, hortelã, xarope.',45],
  ['Piña Colada','Bacardi, leite de coco, condensado, abacaxi, coco.',52],
  ['Margarita','Tequila prata, Cointreau, limão.',56],
  ['Negroni Rosso','Campari, Martini, gin, defumado de canela.',53],
  ['Cuba Libre','Rum Bacardi, limão, Coca-Cola.',46],
  ['Dry Martini','Gin, Martini, azeitona verde.',46],
  ['Sex on the Porto Beach','Vodka, licor de pêssego, laranja, grenadine.',49],
  ['Miami Vice','Piña colada e daiquiri de morango, frozen.',56],
  ['Malibu Sunset','Licor de coco, suco de laranja, suco de abacaxi, grenadine.',49],
  ['Barraquito Café','Leite condensado, Licor 43, café espresso espumado, canela, casca de laranja.',55],
  ['Maracujack Tropical','Maracujá macerado, Jack Daniel’s N°7, Red Bull Tropical.',56],
  ['Meu Drink','Peça um drink especial ao barman e se surpreenda.',60]]},
 {nome:'Sem álcool',itens:[
  ['Robin Hood','Green apple, limão, tônica, Schweppes citrus.',39],
  ['Piña Colada Soft','Leite de coco, leite condensado, abacaxi.',42],
  ['Daiquiri Zero','Fruta da estação, leite condensado, água com gás e limão, espuma de fruta.',39],
  ['Fiore Rosso','Xarope de morango, fatias de morango, suco de laranja, água com gás.',45],
  ['Armonía','Xarope de pêssego, suco de limão, suco de laranja, suco de uva.',49]]},
 {nome:'Sucos 450 ml',itens:[['Laranja','',19],['Morango','',19],['Limão','',19],['Maracujá','',19],['Graviola','',19],['Abacaxi','',19],['Caju','',19]]},
 {nome:'Soft & energéticos',itens:[['Água sem gás 500 ml','',8],['Água com gás 500 ml','',10],['Refrigerante lata 350 ml','',10],['H2O Limonetto 500 ml','',15],['Schweppes lata citrus / tônica','',13],['Refrigerante 1 litro','',22],['Soda italiana 450 ml','Vários sabores.',20],['Red Bull 250 ml','Tradicional ou saborizado.',25]]}]},
{id:'bar',nome:'Bar',k:'Destilados, cervejas e aperitivos',grupos:[
 {nome:'Gin',cols:['dose','garrafa'],itens:[['Tanqueray','',[24,199]],['Tanqueray Flor de Sevilla ou Lime','',[26,210]],['Orloff','',[18,80]]]},
 {nome:'Vodka',cols:['dose','garrafa'],itens:[['Smirnoff','',[18,90]],['Skyy','',[22,110]],['Absolut','',[23,120]],['Orloff','',[18,90]]]},
 {nome:'Scotch & bourbon',cols:['dose','garrafa'],itens:[['Ballantine’s 8 anos','',[28,140]],['Ballantine’s 12 anos','',[35,180]],['Chivas Regal 12 anos','',[32,199]],['Johnnie Walker Red Label','',[25,140]],['Johnnie Walker Black Label','',[45,220]],['Old Parr 12 anos','',[49,240]],['Jack Daniel’s N°7 · Apple · Honey · Fire','',[45,220]],['Black & White','',[25,99]],['White Horse','',[25,99]]]},
 {nome:'Cachaças',cols:['dose','garrafa'],itens:[['Pitú / 51','',[10,35]],['Ypióca Ouro Palha','',[23,110]],['Matuta Cristal','',[20,99]],['Matuta Blend','',[24,110]],['Matuta Amburana','',[20,99]],['Cabaré','',[17,70]],['Ypióca 150 anos','',[null,150]],['Especial Premium de Barrica','',[25,null]]]},
 {nome:'Tequila',cols:['dose','garrafa'],itens:[['José Cuervo Prata','',[32,189]],['José Cuervo Ouro','',[35,199]]]},
 {nome:'Licores',cols:['dose','garrafa'],itens:[['Amarula','',[29,199]],['Licor 43','',[39,220]],['Cointreau','',[42,220]],['Baileys','',[39,195]],['Stock (vários sabores)','',[28,150]],['Malibu','',[28,160]],['Licor Ballena','',[42,220]]]},
 {nome:'Aperitivos',cols:['dose','garrafa'],itens:[['Martini','',[29,170]],['Aperol','',[29,160]],['Campari','',[32,160]],['Jägermeister','',[42,220]],['Fernet Branca','',[42,220]],['Conhaque de Alcatrão','',[18,80]]]},
 {nome:'Cervejas',cols:['long neck','600 ml'],itens:[['Heineken','',[19,26]],['Stella Artois','',[19,26]],['Budweiser','',[18,26]],['Brahma Chopp','',[18,24]],['Amstel','',[18,24]],['Original','',[18,24]],['Spaten','',[18,24]],['Eisenbahn Unfiltered','',[18,null]],['Eisenbahn Pilsen','',[18,null]],['Eisenbahn IPA','',[19,null]],['Corona','',[19,null]],['Heineken / Bud Zero','',[19,null]]]},
 {nome:'Ice',itens:[['Smirnoff Ice','',19],['Cabaré Ice','',18],['Beats Sense','',19],['Kovak (vários sabores)','',12]]}]}
];
const MONTE={
 massa:[['Espaguetes 150 g','Talharim ao ovo, talharim verde de espinafre, tagliatelle ou pappardelle',35],['Massas curtas 150 g','Penne ou rigatoni',39],['Ravioli 200 g','Ao ovo de carne · roxo (beterraba) de frango e requeijão · verde (espinafre) de ricota e nozes',49],['Sorrentino 200 g','Mozzarella e presunto · verde de ricota, espinafre e nozes · beterraba com carne de sol e queijo',55],['Canelone (3 un.)','Espinafre, ricota e presunto · carne, mozzarella e presunto',55],['Lasanha 300 g','Frango e requeijão · carne, mozzarella e presunto',59],['Nhoque 200 g','Batata ou espinafre',49]],
 molho:[['Manteiga, azeite e alho',15],['Pesto com nozes',25],['Pomodoro (ao sugo)',18],['Bolonhesa',25],['Funghi cremoso',28],['Quatro queijos',30],['Bechamel',18],['Pomodoro e creme',22],['Madeira com champignons',28],['Mediterrânea (atum, cebola, limão-siciliano)',35]],
 comp:[['Carne moída',18],['Frango desfiado',15],['Bacon',15],['Presunto cozido',15],['Tomate seco',13],['Champignons',15],['Camarão',20],['Creme de leite',10]]
};
const HIST=[['farinha','Farinha de alta pureza'],['fermentacao','Fermentação lenta de 24 horas'],['modelagem','Modelada à mão, no dia seguinte'],['bolinhas','Mais 24 horas de maturação'],['molho','Molho artesanal de tomates seletos'],['mussarela','Mozzarella premium importada'],['pizza-pronta','Receita tradicional italiana']];

/* Foto de TODOS os itens (27/12/2026). Prato com foto própria (fotos da casa) já vem no item;
   os demais recebem a foto mais parecida: fotos da casa por aproximação de sabor ou imagens do cardápio impresso (Canva do Bamboo). */
const FOTO_NOME={
 'Pizzas|Frango com Requeijão':'p06-branca','Pizzas|Quatro Queijos':'p19-branca-carne-milho','Pizzas|Pepperoni':'p17-calabresa','Pizzas|Caipira Especial':'p10-meia-meia',
 'Pizzas|Especial Bamboo':'p20-calabresa-pimentao','Pizzas|Atlántica':'p11-presunto-carne','Pizzas|Mediterrânea':'p07-bufala-folhas','Pizzas|Vegetariana':'p08-milho-bufala',
 'Pizzas|Havaiana':'p23-meio-a-meio','Pizzas|Fiorentina':'p14-burrata-linguica','Pizzas|Churrasquinho Gaúcho':'p11-presunto-carne','Pizzas|Costela à Mineira':'p24-cereja-cebola',
 'Pizzas|Carioca':'p02-burrata','Pizzas|Amazonas':'p23-meio-a-meio',
 'Da Cozinha|Picanha Grelhada Acebolada':'p05-carne-chapa','Da Cozinha|Filé Mignon aos 4 Queijos':'cv-grelhados','Da Cozinha|Alcatra ao Molho Madeira':'cv-tabua-carne',
 'Da Cozinha|Batatas Fritas':'cv-fritas','Da Cozinha|Batatas Fritas a Cavalo':'cv-fritas',
 'Hambúrgueres|Tentação Bacon & Cheese':'cv-burger','Hambúrgueres|Explosão de Queijo (Vulcão)':'cv-burger-onion','Hambúrgueres|Dos Reis':'p21-duplo-bacon','Hambúrgueres|Supremo Burger':'cv-burger-fritas','Hambúrgueres|Mega King Burguer':'p01-burger-fritas',
 'Drinks|Nevada':'cv-pina','Drinks|Porto Tropical':'cv-vermelho','Drinks|Lagoa Azul':'cv-azul','Drinks|Bamboo Beach':'cv-pina','Drinks|Blue Sky':'cv-gin-azul','Drinks|SunSet':'cv-sunset',
 'Drinks|Adão e Eva':'cv-margarita','Drinks|Sahara Night':'cv-whisky','Drinks|Mariachi':'cv-copo-laranja','Drinks|Moscow Mule':'cv-moscow','Drinks|43/70':'cv-copo-laranja',
 'Drinks|Taça da Felicidade':'cv-copo-vermelho','Drinks|Jack Frost':'cv-azul','Drinks|Kamikaze':'cv-margaritas','Drinks|Rainbow (shot)':'cv-shots','Drinks|Cê Tá Doido':'cv-copo-laranja',
 'Drinks|Gin Tônica':'cv-gin','Drinks|Aperol Spritz':'cv-copo-vermelho','Drinks|Daiquiri':'cv-margaritas','Drinks|Mojito Cubano':'cv-margarita','Drinks|Piña Colada':'cv-pina',
 'Drinks|Margarita':'cv-margarita','Drinks|Negroni Rosso':'cv-copo-vermelho','Drinks|Cuba Libre':'cv-whisky-ilustra','Drinks|Dry Martini':'cv-margaritas','Drinks|Sex on the Porto Beach':'cv-sunset',
 'Drinks|Miami Vice':'cv-vermelho','Drinks|Malibu Sunset':'cv-sunset','Drinks|Barraquito Café':'cv-whisky-ilustra','Drinks|Maracujack Tropical':'cv-copo-laranja','Drinks|Meu Drink':'cv-drinks-fila',
 'Drinks|Robin Hood':'cv-margaritas','Drinks|Piña Colada Soft':'cv-pina','Drinks|Daiquiri Zero':'cv-vermelho','Drinks|Fiore Rosso':'cv-sunset','Drinks|Armonía':'cv-lilas',
 'Drinks|Laranja':'cv-copo-laranja','Drinks|Morango':'cv-sunset','Drinks|Limão':'cv-margaritas','Drinks|Maracujá':'cv-pina','Drinks|Graviola':'cv-pina','Drinks|Abacaxi':'cv-pina','Drinks|Caju':'cv-vermelho',
 'Drinks|Soda italiana 450 ml':'cv-lilas','Drinks|Red Bull 250 ml':'cv-vermelho',
 'Bar|Tanqueray':'cv-gin','Bar|Tanqueray Flor de Sevilla ou Lime':'cv-gin-azul','Bar|Jack Daniel’s N°7 · Apple · Honey · Fire':'cv-jack','Bar|Ballantine’s 12 anos':'cv-bourbon','Bar|Chivas Regal 12 anos':'cv-bourbon','Bar|Old Parr 12 anos':'cv-bourbon','Bar|Johnnie Walker Black Label':'cv-bourbon'
};
const FOTO_GRUPO={'Calzones':'cv-calzone','Pizza cone':'cv-cone','Pizza cone doce':'cv-cone','Parmegianas':'cv-grelhados','Pratos':'cv-tabua-carne','Clássicos & gourmet':'cv-burger',
 'Drinks exclusivos':'cv-drinks-fila','Caipirinha':'cv-margarita','Sucos 450 ml':'cv-copo-laranja','Soft & energéticos':'cv-azul',
 'Gin':'cv-gin','Vodka':'cv-gin-azul','Scotch & bourbon':'cv-whisky','Cachaças':'cv-barril','Tequila':'cv-margaritas','Licores':'cv-bourbon','Aperitivos':'cv-copo-vermelho','Cervejas':'cv-drinks-fila','Ice':'cv-azul'};
for(const c of CARDAPIO)for(const g of c.grupos)for(const it of g.itens){
  if(it[3]&&it[3].img)continue;
  let f=FOTO_NOME[c.nome+'|'+it[0]]||(/^Caip/.test(it[0])&&'cv-margarita')||FOTO_GRUPO[g.nome];
  if(f){if(!it[3])it[3]={};it[3].img=f}
}
