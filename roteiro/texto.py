# ---------- 1 capa
page('''<img src="img/capa.jpg" style="position:absolute;inset:0;width:210mm;height:297mm">
<div style="position:absolute;inset:0;background:linear-gradient(#0c0a0a 0,#0c0a0acc 24%,#0c0a0a00 42%,#0c0a0a00 74%,#0c0a0ae6 94%)"></div>
<div style="position:absolute;left:19mm;right:19mm;top:22mm;color:#f3e7cf"><div style="font:400 45pt/1 Alfa;color:#fff4dc">HOLLOW CREEK</div><div style="font:500 27pt/1.1 Osw;color:#ff6f52;margin-top:3mm">24H</div><div style="font-size:15pt;line-height:1.35;margin-top:5mm;max-width:120mm">Roteiro do jogo: o que falta, as mecânicas, as regras e o terror por trás do turno</div></div>
<div style="position:absolute;left:19mm;right:19mm;bottom:19mm;color:#f3e7cf"><div style="font:400 15pt/1.35 Elite">Se o telefone da entrada tocar de madrugada, deixe tocar.<br>Não atenda.</div><div style="font-size:10.5pt;margin-top:4mm;color:#cdbfa6">CTK Studios. Dezembro de 2026</div></div>''',None,'dk',False)
# ---------- 2 sumario
page('''<h1>O jogo em uma página</h1>
<p class="l">Você aceita um emprego de madrugada que paga bem demais. O trabalho é simples: atender, limpar, repor e obedecer a sete regras. O terror é descobrir o que cada regra ensinou você a ignorar.</p>
<div class="two" style="grid-template-columns:86mm 1fr;gap:8mm"><div>@@TOC@@</div><div>
<h3>Ficha</h3><ul><li>Terror psicológico em primeira pessoa, para um jogador</li><li>5 noites de 20 minutos e um final de 15, cerca de 2 horas</li><li>Novembro de 1994, posto na Rota 9</li><li>Navegador agora. Outra plataforma só depois da noite 1 testada</li></ul>
<h3>De onde veio cada ideia</h3><p style="margin-bottom:1.5mm">'''+S+''' foi você que pediu.</p><p style="margin-bottom:1.5mm">'''+J+''' existe no cenário de hoje.</p><p>'''+O+''' é sugestão minha. Corte o que não gostar.</p>
<h3>Atenção</h3><p>As páginas 4, 5 e de 13 a 19 entregam o segredo e os finais. Não mostre a quem for testar o jogo.</p>
<p>Todos os números deste roteiro (minutos, dinheiro, limites) são valores iniciais para ajustar jogando.</p></div></div>''')
# ---------- 3 hoje
page('<h1>Onde o jogo está hoje</h1>'+img('z8',96,'O balcão visto pelo lado do funcionário, como está na versão atual.','50% 60%')+'''
<p class="l">O palco está pronto. Falta a peça: hoje dá para andar por tudo, mas ainda não dá para trabalhar.</p>'''+tb(['Área','Pronto','Falta'],[
['Cenário','Posto, loja, banheiro, corredor, câmara fria, estoque, quadro de luz, escritório e fundos','Banheiro feminino por dentro e relógio de ponto. Os bugs que você apontou já saíram: página 26'],
['Clientes','A caminhonete azul e o motorista, com o ciclo completo de abastecer','Entrar na loja, comprar, pagar. Mais pessoas e mais carros'],
['Jogador','Andar, correr, lanterna, portas e objetos com colisão no tamanho real','Pegar, usar, carregar, mãos visíveis'],
['Trabalho','Prateleiras com produtos, balde, esfregão, carrinho e caixa registradora, tudo parado','Limpar, repor, cobrar, fechar o turno'],
['Terror','Névoa, luz falhando, barulhos no teto, telefone que toca, folha de regras','Regras que o jogo percebe, ameaça, consequências'],
['Estrutura','Sua abertura e a trilha, menu, opções de qualidade','Noites, relógio, salário, salvar, finais'],
],w=['22mm','75mm','75mm']),'Onde o jogo está hoje')
# ---------- 4 terror
page('<h1>O terror por trás do turno '+O+'</h1>'+img('z2',46,'','50% 46%')+'''
<p class="l" style="margin-top:4mm">O posto nunca fechou. Enquanto o letreiro disser "aberto 24 horas", alguém precisa estar de serviço. Quem aceita a vaga fica no lugar de quem estava antes.</p>
<h2>As regras protegem a loja, e não você</h2>
<p>O jogador começa achando que a folha serve para mantê-lo vivo. Ela serve para manter o turno funcionando. Cada regra manda ignorar alguém que está pedindo ajuda, e o jogador só entende isso depois de ter obedecido por várias noites.</p>
'''+tb(['O que a folha manda ignorar','Quem está ali'],[
['A voz na câmara fria','Mary Ann Cole, a funcionária anterior. Ela pede para abrirem a porta.'],
['O rádio que liga sozinho','Daniel Holt, funcionário antes dela. Tenta avisar o que vai acontecer na próxima hora.'],
['Os olhos dos clientes estranhos','Pessoas que passaram pelo posto e não foram embora. Procuram alguém que as reconheça.'],
['O barulho depois das 3h','T. Walker, o primeiro. Trabalhou 31 noites e continua arrumando a loja.'],
['O telefone da entrada','A sua mãe. O número do orelhão é o único que você deixou com ela.'],
],w=['58mm','114mm'])+'''
<h2>Por que isso assusta</h2>
<ul><li><b>Culpa.</b> Quem segue tudo direitinho sobrevive, recebe e deixa todo mundo sem resposta.</li>
<li><b>Dúvida.</b> Todo acontecimento tem primeiro uma explicação comum. Lata cai, lâmpada queima, cliente é esquisito mesmo.</li>
<li><b>Rotina.</b> O jogador decora a loja trabalhando. Quando uma coisa sai do lugar, é ele quem percebe, sem música avisando.</li>
<li><b>Necessidade.</b> A mãe está doente e o dinheiro é real dentro do jogo. Ir embora sempre é possível, e sempre custa caro.</li></ul>
<div class="box"><h3>O que nunca é explicado</h3><p>Quem é o Patrão. Ele só existe em papel datilografado, envelopes de pagamento e descontos no salário. Nenhum personagem admite tê-lo visto.</p></div>''','O terror por trás do turno','dk')
# ---------- 5 pistas
page('<h1>O cenário já conta essa história</h1>'+'<p class="l">Estas pistas já estão modeladas no jogo. A proposta é dar um motivo a cada uma, então boa parte da história sai de graça.</p><div class="two" style="gap:4mm;margin-bottom:1mm"><div>'+img('y1',44,'Os três cartazes, entre os banheiros.','50% 45%')+'</div><div>'+img('y8',44,'A lista e a contagem, na mesa do Patrão.','60% 60%')+'</div></div>'+tb(['Já está no jogo','O que passa a significar'],[
['Três cartazes de desaparecidos','Daniel Holt, visto em 13 de outubro. Mary Ann Cole, em 2 de novembro. T. Walker, "visto por último: ainda aqui". Os três trabalhavam à noite.'],
['Papel com 31 risquinhos de noites','A contagem de Walker. Ele achava que faltava pouco para sair.'],
['Lista "Noite 5" na mesa','Está em caneta azul. Na quinta noite o jogador escreve essa mesma lista, com a mesma letra.'],
['Caixa marcando "Night: 05"','Mostra 05 já na primeira noite. Parece defeito.'],
['Campo "Clerk" vazio no caixa','Recebe o nome que o jogador digitar no começo.'],
['"Ele sabe o seu nome" na folha','O nome digitado aparece onde não devia: recibo, caixa eletrônico, painel da bomba.'],
['Calendário riscado até 13 de novembro','A primeira noite é 14, uma segunda-feira. A quinta noite cai na sexta.'],
['Regra 7 rabiscada','"Se você encontrar o antigo funcionário..." O resto só aparece na última noite.'],
['Marca de mão por dentro da geladeira','Mary Ann. Passar pano do lado de fora não tira.'],
['Placa do teto faltando','Por onde Walker desce.'],
['Quadro de luz com uma porta só','Ela dá para dentro da câmara fria. Cumprir a regra 5 de madrugada obriga a quebrar a regra 1.'],
['Carro coberto por uma lona','O carro de Daniel. O rádio dele está ligado.'],
['Banheiro feminino interditado','Onde Mary Ann se escondeu e deixou o caderno.'],
],w=['58mm','114mm']),'O cenário já conta essa história')
# ---------- 6 turno
def tl():
    W=172;x=lambda t:8+t*(W-10)/20
    s='<svg viewBox="0 0 172 62" style="width:100%;display:block">'
    s+='<rect x="%s" y="8" width="%s" height="40" fill="#e6dcc8"/>'%(x(9.63),x(13)-x(9.63))
    for h in range(7): s+='<line x1="%s" x2="%s" y1="8" y2="48" stroke="#c9bda8" stroke-width=".25"/><text x="%s" y="53" font-size="3.4" text-anchor="middle" fill="#4a423a">%dh</text>'%(x(h*20/6),x(h*20/6),x(h*20/6),h)
    for a,d,n in((1.5,2.83,'Completo'),(5.5,1.25,'Compra'),(7.8,1.83,'Abastece'),(13,1.25,'Compra'),(16,2.83,'Completo')): s+='<rect x="%s" y="13" width="%s" height="9" fill="#a3201a"/><text x="%s" y="18.7" font-size="%s" text-anchor="middle" fill="#fff">%s</text>'%(x(a),x(a+d)-x(a),x(a+d/2),3.1 if d>1.5 else 2.7,n)
    for a,b,n in((.2,1.4,'Ler folha'),(3.6,6.6,'Arrumar o balcão'),(7.0,9.5,'Limpar o salão'),(10,11.4,'Vidros'),(12,15.6,'Repor corredor 3'),(17.8,19.8,'Fechar turno')): s+='<rect x="%s" y="30" width="%s" height="9" fill="#2f5a4b"/><text x="%s" y="35.7" font-size="%s" text-anchor="middle" fill="#fff">%s</text>'%(x(a),x(b)-x(a),x((a+b)/2),2.9 if b-a>1.45 else 2.55,n)
    s+='<text x="8" y="11.4" font-size="3.2" fill="#a3201a" font-weight="600">Clientes no posto</text><text x="8" y="28.4" font-size="3.2" fill="#2f5a4b" font-weight="600">Tarefas</text><text x="%s" y="45.5" font-size="3.1" text-anchor="middle" fill="#4a423a">silêncio</text>'%x(11.3)
    s+='<text x="8" y="60" font-size="3.2" fill="#6d6459">20 minutos de jogo valem 6 horas de turno. Cada hora do relógio passa em 3 minutos e 20 segundos.</text></svg>'
    return s
page('<h1>Como funciona um turno</h1>'+'''<p class="l">Bater o ponto, cumprir a prancheta, atender quem aparece, chegar às 6h. O jogador escolhe a ordem das tarefas, e é a ordem errada que o coloca no lugar errado na hora errada.</p>
<h2>O ciclo de cada noite</h2>'''+tb(None,[
['Chegada','Digitar o nome (só na primeira vez), bater o ponto e pegar a prancheta com 4 a 6 tarefas.'],
['Meia-noite às 2h','Movimento normal. A partir da noite 2, é a hora de repor as geladeiras por dentro da câmara fria, antes de a regra 1 valer.'],
['2h às 3h','Os clientes ficam esquisitos. A luz pode cair.'],
['3h às 4h','Ninguém chega. Barulho atrai atenção. É a parte mais lenta e mais tensa da noite.'],
['4h às 6h','Volta algum movimento. Os últimos clientes trazem a história da noite.'],
['Saída','Bater o ponto, abrir o envelope com o pagamento e ler os descontos. Decidir se volta amanhã.'],
],w=['34mm','138mm'])+'<h2>Exemplo: a primeira noite</h2>'+tl()+'''
<h2>Como o jogo mede o jogador sem mostrar barra</h2>
<p>Dois valores escondidos comandam tudo. Nenhum aparece na tela. A loja é quem mostra.</p>
<div class="two"><div class="box" style="margin:0"><h3>Ordem da loja</h3><p>Cai com sujeira, prateleira vazia, lixo cheio e produto no chão. Quando cai demais, Walker desce para arrumar.</p></div>
<div class="box" style="margin:0"><h3>Atenção</h3><p>Sobe com barulho depois das 3h e com regra quebrada. Desce quando o jogador trabalha quieto. Sinais: as geladeiras mudam de tom e os ruídos do teto param.</p></div></div>''','Como funciona um turno')
# ---------- 7 mapa
def mapa():
    k=4.55;ox=13.6;X=lambda x:(x+ox)*k;Y=lambda y:(27.6-y)*k
    def R(a,b,c,d,f,st='#2a2420',w=.5): return '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s" stroke="%s" stroke-width="%s"/>'%(X(a),Y(d),(c-a)*k,(d-b)*k,f,st,w)
    def T(x,y,t,s=3.1,c='#3b342e',a='middle'): return '<text x="%.1f" y="%.1f" font-size="%s" fill="%s" text-anchor="%s">%s</text>'%(X(x),Y(y),s,c,a,t)
    s='<svg viewBox="0 0 124 143" style="width:124mm;height:143mm;display:block">'
    s+=R(-13,0,13,15.1,'#fffdf7')+R(-13,15.1,3.15,20.05,'#cfdfe6')+R(-8,20.05,3.15,23.2,'#eadfc9')+R(-13,20.05,-8,23.2,'#eadfc9')+R(3.15,15.1,5.3,23.2,'#e9e2d3')+R(5.3,15.1,9.2,19.1,'#dbe5d6')+R(9.2,15.1,13,19.1,'#d9d2c6')+R(5.3,19.1,13,23.2,'#e6d3cf')
    for x in(-10.1,-7.45,-4.8,-2.15): s+=R(x-.46,3.55,x+.46,11.4,'#cdbfa6','none')
    s+=R(4.94,9.15,5.86,13,'#cdbfa6','none')+R(6.6,1.6,7.3,7.4,'#b98d62','none')+R(6.6,6.8,11,7.4,'#b98d62','none')+R(-13,3.6,-12.26,11.6,'#b98d62','none')+R(2.08,11,4.02,11.8,'#9db8c4','none')
    # portas
    for a,b,c,d in((.5,-.15,3.5,.15),(3.7,14.95,4.7,15.2),(6.2,14.95,7.1,15.2),(3,17.5,3.3,18.6),(3,21.2,3.3,22.2),(5.15,20.3,5.45,21.2),(-11.4,19.9,-10.4,20.2),(3.75,23.05,4.65,23.35)): s+=R(a,b,c,d,'#f6f3ec','none')
    s+=T(-5,18.35,'Câmara fria')+T(-2.4,21.4,'Estoque')+T(-10.5,21.0,'Quadro',2.7)+T(7.25,18.2,'Banheiro',2.8)+T(11.1,18.2,'Interditado',2.7)+T(9.6,20.1,'Escritório')+T(0,13.3,'Salão de vendas')+T(9.6,3.0,'Balcão')+T(-5,-2.6,'Calçada e bombas',3.1,'#6d6459')+T(-1.5,26.4,'Fundos',3.1,'#6d6459')
    for i,(x,y) in enumerate(((5.75,4.7),(12.3,1.75),(-.1,-.9),(9.9,5.7),(-3.5,7.2),(-1.0,12.2),(-3,16.4),(-10.9,22.4),(9.7,22.2),(-8.3,12.5),(7.2,16.4),(4.2,16.6),(-6.5,25.3),(11.2,16.4))):
        s+='<circle cx="%.1f" cy="%.1f" r="2.75" fill="#a3201a"/><text x="%.1f" y="%.1f" font-size="3.2" font-weight="700" fill="#fff" text-anchor="middle">%d</text>'%(X(x),Y(y),X(x),Y(y)+1.12,i+1)
    return s+'</svg>'
page('<h1>Mapa do trabalho e do medo</h1><p style="margin-bottom:4mm">Cada tarefa leva o jogador a um lugar que uma regra proíbe ou que uma presença ocupa. A planta segue as medidas do cenário atual.</p><div style="display:grid;grid-template-columns:124mm 1fr;gap:5mm;font-size:9.4pt;line-height:1.33">'+mapa()+'''<ol style="margin:0;padding-left:5.5mm">'''+''.join('<li style="margin-bottom:1.55mm"><b>%s</b> %s</li>'%x for x in(
('Caixa.','Cobrar e decidir para onde olhar.'),('Folha.','Muda de uma noite para outra.'),('Orelhão.','Toca. Não atender.'),('Rádio.','Liga sozinho.'),('Corredor 3.','A prateleira mais vazia.'),('Balde e esfregão.','Chão molhado mostra pegadas.'),('Câmara fria.','Repor antes das 2h. A cadeira muda de lugar.'),('Quadro de luz.','O ponto mais distante do caixa.'),('Câmeras.','Contar pessoas.'),('Teto aberto.','Descida de Walker.'),('Espelho.','Mostra quem não tem reflexo.'),('Segunda folha.','Compare com a do balcão.'),('Caçamba.','Levar o lixo, no escuro.'),('Porta interditada.','O caderno de Mary Ann.')))+'''</ol></div>
<div class="box" style="margin-top:5mm"><h3>O caminho mais cruel já está construído</h3><p>A sala do quadro de luz tem uma única porta, e ela fica dentro da câmara fria. Se a luz cair depois das 2h, a regra 5 manda ir até lá e a regra 1 proíbe o caminho. O jogador precisa quebrar uma para cumprir a outra. O cenário já é assim hoje, e a proposta é fazer disso o centro da noite 3.</p></div>'''+img('z4',36,'A câmara fria, único caminho até o quadro de luz.','50% 60%').replace('<img','<img class="mt"'),'Mapa do trabalho e do medo')
# ---------- 8 clientes
page('<h1>Clientes que chegam no tempo certo '+S+'</h1>'+img('z12',56,'O primeiro cliente já abastece sozinho. O próximo passo é ele entrar na loja.','50% 35%')+'''
<p class="l">Nunca um atrás do outro. Metade da noite o jogador passa sozinho, e é a espera que faz o próximo farol na estrada incomodar.</p>
<h2>Três tipos de visita</h2>'''+tb(['Visita','O que acontece','Duração'],[
['Só abastece','O que já existe hoje. O jogador vê pela vitrine enquanto trabalha.','cerca de 1 min 50 s'],
['Só compra','Estaciona ou chega a pé, escolhe de 1 a 4 produtos, vai ao balcão e espera.','cerca de 1 min 15 s'],
['Completa','Abastece, entra, compra e paga o combustível junto.','cerca de 2 min 50 s'],
],w=['28mm','108mm','36mm'])+'<h2>Quantos por noite</h2>'+tb(['','Noite 1','Noite 2','Noite 3','Noite 4','Noite 5'],[
['Clientes','5','6','5','4','3'],['Destes, estranhos','0','1','2','2','2'],['Intervalo mínimo','45 s','45 s','60 s','90 s','120 s'],['Maior silêncio','3 min','3 min','4 min','5 min','6 min']],'num')+'''
<h2>Comportamento dentro da loja</h2>
<ul><li>Anda pelos corredores de verdade, pega o produto da prateleira e deixa o espaço vazio. É isso que cria a reposição.</li>
<li>Suja o que toca: barro no tapete, café derramado, embalagem no chão. É isso que cria a limpeza.</li>
<li>Se o jogador demora, o cliente reclama, chama e, por fim, vai embora. A venda perdida é descontada.</li>
<li>Se o balcão estiver vazio, ele procura o funcionário pela loja. Um estranho procurando você em silêncio já é uma cena.</li></ul>''','Clientes que chegam no tempo certo')
# ---------- 9 estranhos
page('<h1>Quem entra pela porta '+O+'</h1>'+'''<p class="l">A regra 3 só funciona se o jogador precisar decidir quem é estranho. Gente comum também se ofende quando você não olha para ela.</p>
<h2>Sinais para reconhecer um estranho</h2>
<div class="two"><ul><li>O sino da porta não toca</li><li>Não tem carro lá fora</li><li>Está molhado e não choveu</li><li>Não aparece no vidro da geladeira</li></ul><ul><li>Entra na câmera antes de entrar na loja</li><li>Paga com a mesma nota rasgada de ontem</li><li>Compra algo que a loja não vende</li><li>Pisa no chão molhado e não deixa marca</li></ul></div>
<p>Cada estranho mostra dois sinais, sorteados. Nas primeiras noites são evidentes. Na quinta, um deles é falso.</p>
<h2>Personagens que voltam</h2>'''+tb(['Pessoa','O que faz','Por que está ali'],[
['Ray, da caminhonete azul '+J,'Vem toda noite, pede café e encara o funcionário. Na noite 4 chega a pé.','Ray Cole é pai de Mary Ann. Você veste o uniforme que era dela.'],
['A mulher do leite','A partir da noite 2, sempre às 2h40 e sempre um litro. A cada noite o leite que ela traz para trocar está mais vencido.','Está na mesma noite há anos.'],
['O policial da Rota 9','Mostra uma foto e pede que você olhe bem para ele.','O telefone do cartaz é o do orelhão. Quem ligar para a polícia ouve tocar lá fora.'],
['A mulher que lê lábios','É surda e precisa que você a olhe de frente.','Pessoa comum. Obedecer a regra 3 aqui é ser cruel.'],
['O homem das compras de Walker','Coloca o dinheiro certo no balcão por itens que não pegou.','Os itens estão no estoque, separados com o seu nome.'],
['O candidato','Na noite 5 pergunta se a vaga ainda está aberta.','Tem o nome que o jogador digitou.'],
],w=['42mm','70mm','60mm'])+'''
<h2>Se você olhar nos olhos</h2>
<p>O som some primeiro. Dá para desviar em pouco mais de um segundo. Passando disso, a câmera troca de lugar por um instante: o jogador vê a si mesmo atrás do balcão, pelos olhos do cliente. Quando volta, falta dinheiro na gaveta, o cliente sumiu e a atenção da loja subiu.</p>
<p>Olhar para as mãos, para a gaveta ou para os produtos é sempre seguro. O motorista de hoje já vira o rosto e acompanha o jogador, então essa base existe.</p>''','Quem entra pela porta')
# ---------- 10 caixa
page('<h1>O caixa</h1>'+img('y7',56,'A gaveta, o visor e as mãos do cliente dão ao jogador para onde olhar.','50% 55%')+'''
<p class="l">Tem de ser gostoso de usar mesmo sem terror nenhum. Se cobrar for chato, ninguém chega à segunda noite.</p>
<h2>Passo a passo '''+O+'''</h2>
<ol style="padding-left:5mm;margin:0 0 3mm"><li><b>Passar os produtos.</b> Um por um, com a mão, e um bipe para cada.</li><li><b>Somar o combustível.</b> O valor vem do painel da bomba.</li><li><b>Receber.</b> O cliente põe notas e moedas no balcão.</li><li><b>Dar o troco.</b> O jogador escolhe as notas na gaveta. Errar para menos gera reclamação, errar para mais sai do salário.</li><li><b>Ensacar e entregar.</b> Colocar o saco no balcão encerra a venda.</li></ol>
<h2>Onde o terror entra</h2>
<ul><li><b>O recibo.</b> Imprime uma linha a mais. Primeiro um item que ninguém comprou. Depois um horário. Depois o seu nome.</li><li><b>O pedido impossível.</b> A regra manda entregar o que o estranho pede. Ele pede "a cadeira da câmara fria", e já passou das 2h.</li><li><b>A nota antiga.</b> Cédulas com data de impressão no futuro ou carimbo de outra loja Hollow Creek. O visor do caixa diz que esta é a número 9.</li><li><b>A gaveta.</b> Depois das 3h ela faz barulho ao abrir. Dá para segurá-la com a outra mão e abrir devagar.</li></ul>
<h2>Café e comida <span class="t o">Proposta, segunda etapa</span></h2>
<p>Alguns clientes pedem café, raspadinha ou cachorro-quente. As máquinas já estão modeladas. São tarefas de 10 a 15 segundos que obrigam o jogador a ficar de costas para o cliente, do outro lado do salão.</p>
<div class="box"><h3>Versão mínima para a primeira noite</h3><p>Passar produtos, receber e dar o troco. Café, recibo e pedidos especiais entram depois.</p></div>''','O caixa')
# ---------- 11 limpeza
page('<h1>Limpeza '+S+'</h1>'+img('y3',50,'O balde, o esfregão e a placa de piso molhado já estão no salão.','50% 60%')+'''
<p class="l">Limpar deixa a loja em ordem. Também é o jeito que o jogador tem de enxergar o que não se vê.</p>
<h2>Como funciona</h2>'''+tb(['Sujeira','Ferramenta','Detalhe'],[
['Barro, café, refrigerante','Esfregão e balde','A água escurece. Com água suja, a mancha só espalha. Trocar no banheiro.'],
['Vidro das geladeiras','Pano','Esfregar com o mouse até sumir.'],
['Banheiro','Pano e esfregão','O espelho fica atrás do jogador enquanto ele limpa a pia.'],
['Lixo','Saco e caçamba','Obriga a sair pelos fundos e deixar a porta aberta por um tempo.'],
['Produto caído','Mão','Volta para a prateleira certa.'],
],w=['42mm','36mm','94mm'])+'''
<h2>O que torna essa mecânica única '''+O+'''</h2>
<ul><li><b>Chão molhado denuncia.</b> Fica molhado por 40 segundos. Se algo passar ali, as pegadas aparecem mesmo sem ninguém à vista. O jogador passa a molhar a entrada de um corredor como quem arma um alarme.</li>
<li><b>Pegadas que começam no meio.</b> Marcas surgem no corredor e vão para os fundos. Limpar é seguro. Seguir mostra uma pista. Fazer os dois não dá: limpou, perdeu o rastro.</li>
<li><b>A mancha que volta.</b> Um ponto perto da câmara fria reaparece toda noite, um pouco maior. Na noite 4 tem forma de porta.</li>
<li><b>A mão no vidro.</b> Está do lado de dentro. Só sai se alguém limpar por trás, na câmara fria. Na noite seguinte há outra, menor de tanto se apagar, com três palavras embaçadas.</li>
<li><b>Correr no molhado derruba.</b> A queda faz barulho. Depois das 3h, a sua própria faxina vira armadilha.</li></ul>
<div class="box"><h3>Sensação que precisa ter</h3><p>Barulho bom de esfregão, sujeira sumindo sob a mão e o piso refletindo a luz depois de limpo. O jogador deve sentir orgulho da loja, para doer quando ela mudar.</p></div>''','Limpeza')
# ---------- 12 reposicao
page('<h1>Reposição de mercadorias '+S+'</h1><div class="two" style="gap:4mm"><div>'+img('z14',60,'O corredor 3 já nasce quase vazio.','70% 50%')+'</div><div>'+img('y2',60,'A loja vista de dentro da câmara fria.')+'</div></div>'+'''
<p class="l">Repor obriga a sair do balcão, ir ao estoque, encher as mãos e virar as costas para a loja.</p>
<h2>Como funciona</h2>
<ol style="padding-left:5mm;margin:0 0 3mm"><li>A prancheta diz o que falta e em qual corredor.</li><li>No estoque, o jogador acha a caixa certa pela etiqueta.</li><li>Leva na mão, uma por vez, ou no carrinho, várias de uma vez e com uma roda que range.</li><li>Abre a caixa e coloca os produtos nos espaços marcados pela etiqueta de preço.</li><li>Gira cada produto de frente. Prateleira alinhada vale um bônus pequeno no envelope.</li></ol>
<h2>As geladeiras se repõem por trás '''+O+'''</h2>
<p>É assim em loja de verdade: as bebidas entram pela câmara fria. O jogador trabalha lá dentro, no frio, olhando a loja entre as garrafas. Isso amarra a tarefa à regra 1: precisa terminar antes das 2h. E cria a cena mais forte do começo do jogo: por entre as garrafas, alguém parado no salão olhando de volta.</p>
<h2>Quando a prateleira responde '''+O+'''</h2>
<ul><li><b>Alguém já repôs.</b> O corredor 3 aparece cheio e alinhado. O jogador não fez aquilo. O jogo paga o bônus mesmo assim.</li>
<li><b>O produto que não existe.</b> Uma lata com marca desconhecida. No rótulo, o retrato de um dos cartazes. Deve ir para a prateleira ou para o lixo?</li>
<li><b>O vão.</b> Ao tirar o último produto, dá para ver o outro corredor. Na terceira vez há um rosto no vão, também repondo.</li>
<li><b>A caixa pesada.</b> Uma das caixas do estoque pesa demais e tem etiqueta com a data de amanhã.</li>
<li><b>Validade.</b> Produtos vencidos precisam sair. Alguns vencem em 1963. Um vence na sexta-feira da noite 5.</li></ul>''','Reposição de mercadorias')
# ---------- 13 Walker
page('<h1>Walker, o funcionário que ficou '+O+'</h1>'+'''
<p class="l">Sua primeira ideia era um monstro que segue o barulho e suja o mercado. Proponho virar a segunda metade ao contrário: ele arruma. É um funcionário melhor que você, e vem consertar o que você deixou malfeito.</p>
<h2>O que ele faz</h2>'''+tb(['Estado','O jogador percebe','Quando acontece'],[
['No teto','Batidas espaçadas nos dutos, sempre em movimento','Quase sempre. É o estado seguro'],
['Escutando','Os barulhos param','Atenção alta. É o aviso mais importante do jogo'],
['Arrumando','Latas sendo alinhadas em outro corredor, sem pressa','Ordem baixa. Ele vai até a bagunça mais próxima'],
['Procurando','Passos que imitam o ritmo dos seus','Barulho depois das 3h. Vai ao último som ouvido'],
['Atrás de você','Respiração perto, luz mais fraca, cheiro descrito na legenda','Chegou aonde você está'],
],w=['28mm','78mm','66mm'])+'''
<h2>Como sobreviver: continue trabalhando</h2>
<p>Não há armário para se esconder. Se ele chega, o jogador precisa parecer um bom funcionário: virar para a prateleira e seguir arrumando, sem se virar, por 6 a 10 segundos. As mãos tremem e os produtos ficam mais difíceis de encaixar. Quem se vira para olhar perde. Quem corre perde mais.</p>
<p>É a mecânica com maior chance de fazer o jogo ser lembrado, porque usa o próprio trabalho como defesa e pede ao jogador a coisa mais difícil: não olhar.</p>
<h2>O que faz barulho</h2>'''+tb(['Leve','Médio','Forte'],[
['Andar no piso, abrir geladeira, passar esfregão','Carrinho rangendo, gaveta do caixa, porta dos fundos','Correr, derrubar produto, cair no molhado, bater porta']],w=['57mm','58mm','57mm']).replace('<td>Andar','<td style="font-weight:400">Andar')+'''
<h2>Ser pego custa tempo e um pedaço do seu nome</h2>
<p>A tela escurece e o jogador acorda no balcão 40 minutos depois. Alguma tarefa foi feita por ele, bem demais. O crachá perde parte das letras do nome. Na quarta vez na mesma noite o crachá fica em branco e a noite recomeça. Assim a falha assusta sem jogar fora vinte minutos de partida.</p>
<div class="box"><h3>Quanto mostrar</h3><p>Só partes: uma mão alinhando latas, sapatos sob a gôndola, as costas do uniforme. O corpo inteiro aparece uma vez, na última noite, e parado.</p></div>''','Walker, o funcionário que ficou')
# ---------- 14 sistemas
page('<h1>Luz, câmeras, rádio e telefone</h1><div class="two" style="gap:4mm"><div>'+img('z5',43)+'</div><div>'+img('z6',43)+'</div></div>'+'''<p class="cap">O quadro de luz e o escritório com as câmeras, na versão atual.</p>
<div class="two"><div><h2 style="margin-top:1mm">Quadro de luz '''+S+'''</h2>
<p>A luz cai pelo menos uma vez por noite a partir da segunda. A regra 5 manda ir religar sem correr, com a lanterna. O caminho passa por dentro da câmara fria.</p>
<p><b>Para ir além:</b> cada disjuntor alimenta um setor. A partir da noite 4 a rede não aguenta tudo, e o jogador escolhe o que deixar apagado: câmeras, geladeiras, letreiro ou salão.</p>
<p>Desligar as geladeiras estraga produtos. Desligar o letreiro parece inofensivo. É a pista para o melhor final.</p></div>
<div><h2 style="margin-top:1mm">Câmeras '''+J+'''</h2>
<p>As quatro telas já funcionam ao vivo. Passam a servir para contar pessoas e conferir quem entrou.</p>
<p><b>Para ir além:</b> uma das telas mostra a loja com 20 segundos de atraso, ou de adiantamento. O jogador descobre qual quando se vê entrando na sala antes de entrar.</p>
<p>Olhar demais também custa: enquanto está no escritório, ninguém vigia o salão.</p></div></div>
<div class="two"><div><h2>Rádio '''+S+'''</h2>
<p>Liga sozinho no balcão. O jogador tem 10 segundos para se afastar.</p>
<p><b>A tentação:</b> quem escuta ganha informação verdadeira. Daniel diz a hora em que a luz vai cair ou qual cliente é estranho.</p>
<p><b>O preço:</b> a cada vez o rádio aprende algo. Na terceira, a voz usa o seu nome e pede para você ficar.</p></div>
<div><h2>Telefone '''+S+'''</h2>
<p>O orelhão toca até dez vezes. Dá para ouvir da loja inteira, e ele toca nos piores momentos.</p>
<p><b>A verdade:</b> na manhã da noite 3, o recado na secretária eletrônica de casa diz que ligaram do hospital para a loja a madrugada toda e ninguém atendeu.</p>
<p><b>Na noite 4</b> ele toca de novo. Agora o jogador sabe quem pode ser.</p></div></div>
<div class="box"><h3>Um princípio para os quatro</h3><p>Desobedecer sempre oferece algo útil. Se quebrar regra só desse castigo, o jogador obedeceria sem pensar e o jogo viraria uma lista de tarefas.</p></div>''','Luz, câmeras, rádio e telefone')
# ---------- 15 regras
page('<h1>As sete regras, por dentro '+S+'</h1>'+'''<p class="l">O texto é o que já está na folha do jogo. O que cada uma provoca é proposta minha.</p>'''+tb(['Regra na folha','Por que dá vontade de quebrar','Se quebrar','O que ela esconde'],[
['1. Não entre na câmara fria depois das 2h. Nem se alguém chamar lá de dentro.','A reposição atrasou, ou a voz disse o seu nome.','Atravessar passa. Parar é o erro: a porta fecha, somem 40 minutos e a cadeira está virada para você.','Mary Ann está viva para quem escuta.'],
['2. Se o rádio ligar sozinho, saia de perto.','Ele acerta tudo o que diz.','Informação certa agora, uma mentira na terceira vez.','Daniel tenta ajudar.'],
['3. Se notar algo estranho no cliente, entregue o que ele pede. Nunca olhe nos olhos dele.','Precisa confirmar se é estranho ou só mal-educado.','Você se vê pelos olhos dele. Some dinheiro da gaveta.','Eles só querem ser reconhecidos.'],
['4. Depois das 3h, não faça barulho.','Ainda faltam tarefas, e o carrinho range.','Walker procura o som.','Ele acha que ainda está no turno dele.'],
['5. Se a luz cair, vá religar o quadro lá nos fundos. Não corra.','O caminho é pela câmara fria, no escuro, com alguém chamando.','Os passos atrás de você também começam a correr.','Religar a luz é o que mantém o turno sem fim.'],
['6. Se o telefone da entrada tocar de madrugada, deixe tocar.','Depois da noite 3, pode ser a sua mãe.','Você ouve a ligação inteira. Do lado de fora, com a loja vazia às suas costas.','É ela mesmo.'],
['7. Se você encontrar o antigo funcionário... <i>(rabiscada)</i>','Quem riscou, e por quê?','Só dá para ler inteira na última noite.','"...não diga a ele que o turno acabou."'],
],w=['49mm','42mm','44mm','37mm'])+'''
<div class="box"><h3>Como o jogo ensina uma regra</h3><ul><li><b>Primeira vez:</b> a situação acontece de longe, sem risco. O jogador só entende que a regra é real.</li><li><b>Segunda vez:</b> ela atrapalha uma tarefa.</li><li><b>Terceira vez:</b> obedecer custa algo que o jogador quer.</li></ul></div>
<h2>Quando a regra é quebrada</h2><p>O jogo nunca escreve "você quebrou a regra 4". Ele muda uma coisa na loja, espera, e desconta no envelope de manhã com uma linha escrita à mão. Alguns descontos são bobos ("sorriu pouco") e dão um respiro. O pior deles não tem valor: <i>"Atendeu o telefone. Já foi cobrado."</i></p>''','As sete regras, por dentro')
# ---------- 16 regras novas
page('<h1>Regras novas e em quem confiar '+O+'</h1>'+'''<p class="l">A cada noite surgem bilhetes. Alguns ajudam, outros mentem. O jogador descobre pela letra.</p>
<h2>Três letras, três intenções</h2>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4mm;margin-bottom:3mm">
<div class="box" style="margin:0;background:#efe6cf"><p style="font:400 12.5pt/1.3 Elite">Mantenha a loja aberta.</p><p><b>Máquina de escrever.</b> O Patrão. Protege a loja. Nem sempre protege você.</p></div>
<div class="box" style="margin:0;background:#f5edb4"><p style="font:400 15pt/1.15 Goc;color:#182a72">Se a porta abrir, feche.</p><p><b>Caneta azul.</b> Mary Ann. É sempre verdade, mesmo quando contradiz a folha.</p></div>
<div class="box" style="margin:0;background:#e6dfd2"><p style="font:400 9.8pt/1.6 Rock;color:#96140f">ele sabe o seu nome</p><p><b>Vermelho.</b> A loja. Mistura verdade e mentira para você ficar mais uma noite.</p></div></div>
<p>As três letras já aparecem no cenário de hoje: a folha, a lista da mesa e a frase no rodapé. Ninguém explica isso ao jogador. Quem reparar passa a jogar melhor.</p>
<h2>Bilhetes que chegam com as noites</h2>'''+tb(['Noite','Bilhete','Letra','Efeito no jogo'],[
['2','Conte quem entra. Se sair um a menos, não procure.','Máquina','O jogador começa a contar clientes pelas câmeras. Uma hora a conta não fecha.'],
['3','Se a prateleira vazia aparecer cheia, agradeça.','Azul','Dizer obrigado em voz alta (uma tecla) faz Walker se afastar por um tempo.'],
['3','Se precisar atravessar, atravesse. Só não sente.','Azul','Diz como passar pela câmara fria depois das 2h: sem parar e longe da cadeira.'],
['3','Limpe as pegadas antes de ver aonde elas vão.','Máquina','Seguro, mas perde a pista.'],
['4','Não existe porta entre o banheiro e o escritório.','Azul','Naquela noite existe. Entrar repete o mesmo corredor.'],
['4','O Patrão nunca liga. Se ele ligar, desligue.','Azul','Um telefone surge no escritório e dita ordens com ritmo de máquina de escrever.'],
['4','Pode atender. É a sua mãe.','Vermelho','É verdade. Por isso funciona.'],
['5','Hoje as regras de 1 a 6 não valem.','Vermelho','Mentira. Todas valem, e a 4 é a que pega o jogador.'],
['5','Deixe a luz apagada.','Azul','Abre o caminho do melhor final.'],
],w=['14mm','62mm','20mm','76mm'])+'''
<h2>A segunda folha</h2><p>Existe outra cópia das regras no corredor dos fundos, já no cenário de hoje. A partir da noite 3 ela difere da folha do balcão em uma palavra. O jogador precisa decidir qual das duas está certa, e a resposta está na letra.</p>''','Regras novas e em quem confiar')
# ---------- 17 noites 1-3
def noite(t,sub,rows): return '<h2>%s</h2><p style="margin-bottom:1mm"><b>%s</b></p>'%(t,sub)+tb(None,rows,w=['30mm','142mm'])
page('<h1>As noites, uma a uma '+O+'</h1>'+'''<p class="l">Cada noite ensina uma mecânica, testa uma regra e termina com uma pergunta que faz a pessoa clicar em continuar.</p>'''
+noite('Noite 1. Segunda, 14 de novembro','Tudo normal. É só um emprego estranho que paga bem.',[
['Aprende','Bater o ponto, caixa, esfregão, repor o corredor 3.'],
['Regra em cena','O telefone toca uma vez, longe. O rádio chia e para.'],
['Clientes','Cinco, nenhum estranho. Ray diz: "Vocês trocam de funcionário rápido".'],
['Momento','Às 5h40 o corredor 3 está cheio. O jogador deixou pela metade.'],
['Termina com','O envelope: US$ 360, e um desconto pequeno por algo que ninguém poderia ter visto.']])
+noite('Noite 2. Terça, 15 de novembro','A câmara fria.',[
['Aprende','Repor geladeiras por dentro, câmeras, contar pessoas.'],
['Regra em cena','Às 2h10 alguém bate na porta da câmara fria e pede, com educação, para sair.'],
['Clientes','Seis, o primeiro estranho entre eles. O sino não toca para ele.'],
['Momento','Repondo garrafas, o jogador vê pelo vidro um homem parado no salão. As câmeras mostram o salão vazio.'],
['Termina com','Entraram seis. Saíram cinco.']])
+noite('Noite 3. Quarta, 16 de novembro','Três da manhã.',[
['Aprende','Quadro de luz, silêncio, continuar trabalhando com Walker por perto.'],
['Regra em cena','A luz cai às 2h55. Para cumprir a regra 5 é preciso atravessar a câmara fria e quebrar a regra 1. Na volta já passou das 3h, e nada pode fazer barulho.'],
['Clientes','Cinco, dois estranhos. A mulher que lê lábios aparece.'],
['Momento','Primeira vez que os ruídos do teto param. Depois, latas sendo alinhadas no corredor ao lado.'],
['Termina com','Em casa, a secretária eletrônica: o hospital ligou a noite toda para o número que você deixou.']]),'As noites, uma a uma')
# ---------- 18 noites 4-6
page('<h1>As noites 4, 5 e a última '+O+'</h1>'+noite('Noite 4. Quinta, 17 de novembro','O telefone.',[
['Aprende','Escolher quais disjuntores ligar. Distinguir as três letras.'],
['Regra em cena','O telefone toca às 3h20. Atender faz barulho, tira você da loja e quebra a regra 6.'],
['Se atender','É a sua mãe, lúcida, perguntando se você comeu. A ligação dura 50 segundos. Walker já está dentro da loja quando ela acaba.'],
['Se não atender','Toca dez vezes. Depois toca mais uma, bem curta.'],
['Clientes','Quatro, dois estranhos. Ray chega a pé e pergunta, sem rodeios, se você ouviu alguém lá dentro.'],
['Termina com','A chave do banheiro interditado dentro do envelope, com um bilhete em caneta azul.']]).replace('margin:6.5mm','')
+noite('Noite 5. Sexta, 18 de novembro','O caixa sempre disse que era a noite 5.',[
['Prepara','O caderno de Mary Ann conta como ela tentou fechar a loja e o que faltou fazer.'],
['Regra em cena','Todas. A folha do balcão está em branco, e o jogador precisa lembrar.'],
['Clientes','Três: a mulher do leite, Ray e o candidato, que tem o seu nome.'],
['Momento','A prancheta está vazia. O jogador escreve a própria lista de tarefas. É a mesma lista azul que estava na mesa do Patrão desde a primeira noite.'],
['Decisão','Mary Ann pede para sair, às 4h. Se abrir, ela sai andando e Ray a vê pela vitrine. Alguém precisa sentar na cadeira.'],
['Termina com','São 6h. O céu continua escuro. O relógio marca 6h01 e volta para 6h00.']])
+'''<h2>A última. Fechar a loja</h2>
<p>O contrato era de cinco noites. A sexta não estava combinada: o sol não nasce porque o posto nunca fechou. Pela primeira vez não há tarefas na prancheta, e o jogador entende que ainda resta uma coisa que nenhum funcionário fez.</p>
<div class="two"><div><h3>A lista do fechamento</h3><ul class="cks"><li>Passar pano no salão, dos fundos para a frente</li><li>Desligar café, raspadinha e salsichas</li><li>Desligar o letreiro no quadro de luz</li><li>Virar o cartão de Daniel e o de Mary Ann no relógio de ponto</li><li>Encontrar Walker e dizer que o turno acabou</li><li>Trancar a porta pelo lado de fora</li></ul></div>
<div><h3>Por que funciona</h3><p>São as mesmas tarefas de sempre, só que agora cada uma apaga um pedaço da loja. O jogador anda para trás no escuro, desfazendo o cenário que cuidou por cinco noites, com Walker arrumando tudo de novo atrás dele.</p><p>A frase que a regra 7 escondia é a chave. Dizer a Walker que o turno acabou é o que o Patrão mais temia.</p></div></div>''','As noites 4, 5 e a última')
# ---------- 19 finais
page('<h1>Finais, salário e crachá '+O+'</h1>'+tb(['Final','Como chega','O que acontece'],[
['Funcionário do mês','Obedeceu a tudo e recebeu o dinheiro','A mãe é operada. A cena seguinte é a loja, com um novo funcionário lendo a folha. A voz que bate na porta da câmara fria é a sua. Na próxima partida há um quarto cartaz, com o seu nome.'],
['Pela porta dos fundos','Fugiu na noite 5 ou na última','Você está vivo e sem o dinheiro. O telefone toca em casa. A tela escurece antes de alguém atender.'],
['Fim de turno','Descobriu a verdade e fechou a loja','Walker bate o ponto. O letreiro apaga. O dia nasce de verdade. Você para no orelhão, põe uma moeda e liga para a sua mãe.'],
['Pedido de demissão','Entrou no carro e foi embora na noite 1','Créditos em cinco minutos. Final bobo e legítimo, bom para quem está transmitindo.'],
],w=['36mm','46mm','90mm'])+'''
<h2>O dinheiro '''+S+'''</h2>
<p>O salário sobe a cada noite sobrevivida, como você pediu. O tratamento da mãe custa US$ 3.000 e vence na sexta. O turno tem 6 horas.</p>'''+tb(['','Noite 1','Noite 2','Noite 3','Noite 4','Noite 5','Total'],[
['Por hora','US$ 60','US$ 80','US$ 110','US$ 150','US$ 200',''],['Pela noite','US$ 360','US$ 480','US$ 660','US$ 900','US$ 1.200','<b>US$ 3.600</b>']],'num')+'''
<p>Sobram US$ 600 de folga para multas. Uma tarefa não feita custa US$ 40 e uma regra quebrada custa US$ 100. Quem ajuda todo mundo fica sem o dinheiro. O cartaz da vitrine já anuncia US$ 60 por hora, então o valor da primeira noite bate com o cenário.</p>
<h2>O crachá</h2>
<p>É o marcador de vida do jogo, sem número na tela. A cada captura o nome perde letras. Efeitos de um nome incompleto: os clientes chamam você de Walker, a assinatura no recibo muda e a mãe hesita ao telefone.</p>
<div class="two"><div class="box" style="margin:0"><h3>O que conta para o final</h3><ul><li>Caderno de Mary Ann lido</li><li>Rádio ouvido ao menos duas vezes</li><li>Ligação atendida</li><li>Verdade contada a Ray</li><li>Letreiro desligado</li></ul></div>
<div class="box" style="margin:0"><h3>Salvamento</h3><p>O jogo salva no começo de cada noite e às 3h. Depois do primeiro final, o menu deixa escolher a noite. Como a partida roda no navegador, o arquivo fica guardado no computador do jogador, com opção de exportar.</p></div></div>''','Finais, salário e crachá','dk')
# ---------- 20 eventos
ev=lambda L:'<ul style="font-size:10pt">'+''.join('<li>%s</li>'%x for x in L)+'</ul>'
page('<h1>Banco de sustos '+O+'</h1>'+img('y4',44,'','50% 40%')+'''<div style="height:4mm"></div><p class="l">Um diretor escondido sorteia os eventos conforme a noite, o lugar do jogador e o tempo desde o último. Duas partidas nunca saem iguais.</p>
<div class="two"><div><h3>Pequenos: até 8 por noite</h3>'''+ev(['Um produto cai em outro corredor','O sino da porta toca sem ninguém','Uma geladeira amanhece com a porta aberta','A cadeira do balcão está girando','O cartaz de desaparecido virou para a parede','O caixa eletrônico mostra "olá de novo" e o seu nome','O café está quente e ninguém fez','A placa de piso molhado mudou de lugar','A pelúcia da máquina agora olha para o balcão','O relógio da parede e o do caixa discordam','Um segundo par de passos, só no piso de cerâmica','Um recibo sai sozinho'])+'''</div><div><h3>Médios: até 3 por noite</h3>'''+ev(['Farol na estrada que para e não entra','Alguém bate no vidro pelo lado de fora, lá no fundo','A descarga do banheiro interditado','Na câmera, uma pessoa atrás de você','Todas as embalagens de um corredor viradas de costas','Pegadas que saem da câmara fria','O orelhão fora do gancho','A lanterna falha perto de uma porta'])+'''<h3>Grandes: 1 por noite</h3>'''+ev(['O homem no salão, visto da câmara fria','O rosto no vão da prateleira','A porta que não existia','A troca de olhar','As costas de Walker no fim do corredor'])+'''</div></div>
<h2>Regras para o susto não cansar</h2>
<ul><li>Depois de um evento grande, no mínimo três minutos de nada. O nada é a parte que o jogador mais sente.</li><li>Nenhum grito alto de surpresa até a noite 3. No jogo inteiro, no máximo dois.</li><li>O evento acontece onde o jogador esteve há pouco. Descobrir depois é pior do que ver.</li><li>Se o jogador não percebeu, o jogo não repete nem aponta. Ele vai contar isso para os amigos.</li><li>Um em cada quatro barulhos tem causa comum de verdade: rato, gelo, vento, cano.</li></ul>
<h2>O som faz metade do trabalho</h2>
<p>Geladeiras, lâmpadas e trilha já existem. O recurso principal é tirar som: quando o zumbido das geladeiras some, o jogador para de andar sem saber por quê. A trilha entra pouco, no envelope e no caminho de casa, para a loja continuar parecendo real.</p>''','Banco de sustos')
# ---------- 21 atrair
page('<h1>Por que alguém vai querer jogar '+O+'</h1>'+'''<p class="l">Jogo de emprego estranho com regras já existe. O que faz este se destacar é a regra que vira culpa e o trabalho que vira defesa.</p>
<h2>A frase que vende</h2>
<p style="font:400 14pt/1.4 Elite;margin:2mm 0 4mm">"Você tem sete regras para sobreviver ao turno. Na terceira noite você descobre quem elas mandaram ignorar."</p>
<h2>O que prende</h2>'''+tb(None,[
['Trabalho gostoso','Passar pano, alinhar lata e dar troco precisam satisfazer sozinhos. É o que segura quem gosta de jogos de simulação.'],
['Decisão pequena o tempo todo','Olho ou não olho? Atendo? Termino a tarefa ou saio agora? Sem parar para um menu de escolhas.'],
['Pistas na cara do jogador','Quem termina quer recomeçar para ver o que já estava lá: o "Night: 05", a lista azul, o nome no cartaz.'],
['O seu nome','O jogo usa o nome digitado em lugares inesperados. Custa pouco e cada pessoa grava uma reação diferente.'],
],w=['46mm','126mm'])+'''
<h2>Momentos feitos para vídeo e transmissão</h2>
<ul><li>Walker respirando atrás, e o jogador obrigado a continuar empilhando latas sem se virar</li><li>O telefone tocando com o chat inteiro discutindo se atende</li><li>O troco errado com um estranho esperando</li><li>O final de cinco minutos para quem pede demissão</li></ul>
<p>Como vocês também fazem lives, vale um modo para quem transmite: sem música protegida, com opção de esconder o nome digitado e com o chat votando nas decisões, mais para a frente.</p>
<h2>Depois do final: Turno Extra</h2>
<p>Uma noite avulsa com cinco regras sorteadas de um conjunto de trinta, clientes sorteados e placar de noites seguidas. Dá vida longa ao jogo com o mesmo cenário.</p>
<h2>Cooperativo '''+S+'''</h2>
<p>Você pensou em jogar com amigos, e tenho uma ideia forte para isso: cada jogador recebe uma folha com regras um pouco diferentes, e um não pode ver a do outro. Recomendo deixar para depois do jogo solo. Exige rede e servidor, muda quase todos os sistemas e enfraquece a solidão, que é o que sustenta esta história.</p>''','Por que alguém vai querer jogar')
# ---------- 22 falta
ck=lambda rows:tb(None,[['',a,b,c] for a,b,c in rows],'ck',w=['7mm','43mm','98mm','24mm'])
page('<h1>Tudo o que falta fazer</h1>'+'''<p>Tamanho do trabalho: <b>P</b> pequeno, <b>M</b> médio, <b>G</b> grande. Os itens marcados com <b class="n1">noite 1</b> entram na primeira noite jogável. O resto vem depois.</p>
<h2>Base do jogo</h2>'''+ck([
('Mirar e interagir','Destacar o objeto, pegar, usar, largar, com uma tecla só','M <b class="n1">noite 1</b>'),
('Mãos do jogador','Braços do uniforme, com animação para cada ferramenta','G <b class="n1">noite 1</b>'),
('Relógio e turno','Horário nos relógios da loja, começo e fim da noite','P <b class="n1">noite 1</b>'),
('Prancheta','Lista de tarefas da noite, na mão do jogador','P <b class="n1">noite 1</b>'),
('Relógio de ponto','Modelo novo, com cartões de Walker, Holt, Cole e o seu','P <b class="n1">noite 1</b>'),
('Salvar e continuar','No começo da noite e às 3h','M <b class="n1">noite 1</b>'),
('Diretor da noite','Decide clientes, eventos e silêncios','M <b class="n1">noite 1</b>')])
+'<h2>Trabalho na loja</h2>'+ck([
('Produtos que se movem','Hoje são cópias fixas. Cada um precisa sair e voltar ao lugar','M <b class="n1">noite 1</b>'),
('Reposição','Caixas, etiquetas, carrinho, espaços vazios, alinhar','M <b class="n1">noite 1</b>'),
('Geladeiras por trás','Repor de dentro da câmara fria','M'),
('Limpeza','Manchas, água suja, pano no vidro, chão molhado com pegadas','M <b class="n1">noite 1</b>'),
('Lixo','Sacos, caçamba, porta dos fundos','P'),
('Caixa','Passar produtos, receber, troco, sacola, recibo','G <b class="n1">noite 1</b>'),
('Café e comida','Pedidos nas máquinas que já existem','M')])
+'<h2>Clientes</h2>'+ck([
('Andar na loja','Desviar de gôndolas e do jogador, pegar produto, fazer fila','G <b class="n1">noite 1</b>'),
('Ray comprando','Usar o motorista atual, com novas animações de loja','M <b class="n1">noite 1</b>'),
('Mais pessoas','Pelo menos 6 modelos com o mesmo nível do Ray','G'),
('Mais carros','3 modelos além da caminhonete, e chegada a pé','G'),
('Conversa','Falas, legenda e respostas curtas do jogador','M <b class="n1">noite 1</b>'),
('Olhar nos olhos','Detectar, avisar pelo som, trocar a câmera','M')]),'Tudo o que falta fazer')
page('<h2 style="margin-top:0">Terror</h2>'+ck([
('Controle das regras','Saber quando cada uma está valendo e quando foi quebrada','M'),
('Barulho e atenção','Cada ação soma, o silêncio diminui','M'),
('Walker','Modelo, animação e os cinco estados','G'),
('Continuar trabalhando','A cena de não se virar','M'),
('Luz e disjuntores','Queda, setores, escolha do que ligar','M'),
('Telefone e rádio','Tocar, atender, escutar, conteúdo de cada noite','M'),
('Câmeras com atraso','Gravar e mostrar o passado','M'),
('Crachá e captura','Perder tempo e letras do nome','P'),
('Banco de sustos','Os 25 eventos da página 20. Cinco pequenos já entram na noite 1','G')])
+'<h2>História e arte</h2>'+ck([
('Bilhetes e folhas','Versões da folha por noite, nas três letras','P'),
('Caderno e banheiro feminino','Cômodo novo e texto de Mary Ann','M'),
('Casa e secretária eletrônica','Uma tela simples entre as noites, com envelope e recado','M'),
('Quatro finais','Cenas curtas dentro do próprio jogo','G'),
('Vozes','Mary Ann, Daniel, Ray, mãe, clientes. Com legenda','G')])
+'<h2>Acabamento</h2>'+ck([
('Bugs visuais da 1.5','Feito em 24 de dezembro. A lista do que mudou está na página 26','M <b class="n1">noite 1</b>'),
('Sons de cada tarefa','Esfregão, bipe, moedas, caixa, passos com carrinho','M <b class="n1">noite 1</b>'),
('Conforto','Reduzir luz piscando, tamanho da legenda, aviso visual de som, trocar teclas','M'),
('Desempenho','Medir de novo com clientes na loja e produtos soltos','M'),
('Inglês','O mercado de terror é grande lá fora, e as placas já são em inglês','M'),
('Teste com gente de fora','De 3 a 5 pessoas que nunca viram o jogo, a cada etapa','P <b class="n1">noite 1</b>')])
+'''<div class="box"><h3>O maior risco</h3><p>Clientes. Um personagem convincente andando, pegando e pagando dá mais trabalho que qualquer outra coisa da lista. Por isso Ray vem primeiro, sozinho, e só depois se fazem os outros.</p></div>''',None)
# ---------- 24 ordem
page('<h1>Em que ordem construir</h1>'+'''<p class="l">Primeiro uma noite pequena e completa. Se ela for boa, as outras são variações. Se não for, descobrimos cedo.</p>'''+tb(['Etapa','O que entra','Só passa para a próxima quando'],[
['1. Mãos','Interagir, pegar, largar, prancheta, relógio de ponto, horário','Dá para começar e terminar um turno, mesmo sem nada acontecer'],
['2. Faxina e prateleira','Limpeza, reposição do corredor 3, produtos que se movem','Dá vontade de limpar o corredor inteiro sem ninguém mandar'],
['3. Ray entra na loja','Andar, escolher, pagar. Caixa com troco','Uma venda completa funciona dez vezes seguidas sem travar'],
['4. Noite 1 completa','Diretor, cinco visitas, envelope, salvar, primeiros sustos pequenos','Três pessoas de fora jogam até o fim e pelo menos uma quer jogar a noite 2'],
['5. As regras acordam','Telefone, rádio, luz, câmara fria, barulho, olhar nos olhos','Quem testa consegue explicar cada regra sem ajuda'],
['6. Walker','Os cinco estados e a cena de continuar trabalhando','Quem testa evita se virar por medo, e não por instrução'],
['7. Noites 2 e 3','Novos clientes, geladeiras por trás, bilhetes','A história da noite 3 é entendida sem texto explicando'],
['8. Noites 4, 5 e a última','Disjuntores, caderno, decisões, quatro finais','Os quatro finais são alcançados em teste'],
['9. Acabamento','Vozes, inglês, conforto, desempenho, Turno Extra','Ninguém encontra um erro que obrigue a recomeçar'],
],w=['42mm','66mm','64mm'])+'''
<h2>Três regras para nós</h2>
<ul><li><b>Uma etapa de cada vez.</b> Ideia nova vai para uma lista, e não para dentro da etapa atual.</li><li><b>Toda etapa termina jogável.</b> Uma versão guardada na pasta, com cópia da anterior.</li><li><b>Trabalho antes do susto.</b> Se limpar e cobrar não forem bons sem terror, o terror não salva.</li></ul>
<h2>Navegador ou Unreal</h2>
<p>Você deixou a Unreal para depois, e eu manteria assim até a etapa 4. A noite 1 no navegador custa pouco e responde à pergunta que importa: o jogo é bom? Vale saber que, numa troca, os modelos do Blender são aproveitados e a programação é refeita. Por isso a decisão deve sair logo depois da etapa 4, antes de construir o resto.</p>''','Em que ordem construir')
# ---------- 25 primeiro dia
ln='<div style="border-bottom:.25mm solid #a99d8a;height:7.6mm"></div>'
page('<h1>Para o primeiro dia</h1>'+'''<div class="two"><div><h2 style="margin-top:0">Começar por aqui</h2><ul class="cks"><li>Ler este roteiro e riscar o que não gostar</li><li>Responder às seis decisões abaixo</li><li>Andar pela loja consertada e anotar o que ainda incomodar</li><li>Dizer o que achou do jeito do Ray andar e encarar</li><li>Construir a etapa 1: mirar, pegar, largar, prancheta e relógio de ponto</li></ul></div>
<div><h2 style="margin-top:0">No fim do dia dá para</h2><p>Bater o ponto, pegar a prancheta, carregar uma caixa do estoque até o corredor 3, ver o relógio andar e bater o ponto às 6h. Sem cliente e sem susto. Essa é a fundação de todo o resto.</p></div></div>
<h2>Seis decisões suas</h2>'''+tb(['Decisão','O que eu recomendo','O que você decidiu'],[
['Solo ou com amigos?','Solo primeiro. Cooperativo depois do jogo pronto.',''],
['Quantas noites?','Cinco e uma última. Combina com o "Night: 05" do caixa.',''],
['Walker arruma ou suja?','Arruma. É mais estranho e usa a limpeza e a reposição.',''],
['Mostrar o monstro?','Só partes, e o corpo inteiro uma vez.',''],
['O telefone é mesmo a mãe?','Sim. É o golpe mais forte da história.',''],
['Vozes gravadas em qual língua?','Português primeiro, inglês na etapa 9.',''],
],w=['50mm','72mm','50mm'])+'<h2>O que ainda incomoda depois do conserto</h2>'+ln*4+'<h2>Suas ideias novas</h2>'+ln*4,'Para o primeiro dia')

# ---------- 26 consertos
page('<h1>O que foi consertado em 24 de dezembro</h1>'+"""<p class="l">Você mandou 39 prints. Aqui está cada reclamação e o que mudou no jogo. As fotos de antes e depois estão nas páginas seguintes.</p>"""+tb(['Você apontou','O que mudou'],[
['Produto atravessando produto','Cada item é medido antes de ir para a prateleira. Uma checagem automática passou por todas as prateleiras, geladeiras, estantes e pilhas e não achou produto dentro de produto.'],
['Pouca variedade, refrigerante fraco','93 modelos novos de produto: salgadinhos, cereais, enlatados, doces, revistas, molhos, bebidas. As garrafas têm sete formatos, líquido colorido e versão de dois litros.'],
['Chão invisível na entrada e tapetes','A faixa vermelha da fachada passava na frente da porta. Foi cortada. Os dois tapetes saíram.'],
['Raspadinha, maquininha, caixa eletrônico','Refeitos. A maquininha agora está virada para o cliente.'],
['Máquina de ursinho','Refeita, com 21 ursos assentados por simulação de física dentro do vidro. O urso preto continua lá, só que sentado.'],
['Esfregão, lixeira, máquina de gelo','Balde com espremedor e rodinhas, lixeira com tampa, freezer com portas de vidro e sacos de gelo.'],
['Luminárias, saídas de ar e câmeras','Encaixadas nas placas do forro. As câmeras ficaram presas na parede por um braço.'],
['Portas abertas dos lados e sem física','As folhas ocupam o vão inteiro, com borracha na borda. Elas barram você, abrem para o lado oposto e não fecham em cima do jogador.'],
['Vaso, pia, mictório','Refeitos. A pia tem cuba funda, torneira e sifão. O box ganhou divisória, porta e papel.'],
['Coisa branca furando a parede do escritório','Era a metade de trás do mictório. O bastão ao lado da pia era a vassoura do corredor. Os dois saíram da parede.'],
['Cofre, caixas, estantes, carrinho','Refeitos. As caixas de papelão têm fita, etiqueta e abas, e ficam na altura certa de cada prateleira.'],
['Televisões das câmeras','Maiores, com a tela centralizada e reta. O jornal saiu do chão e foi para a mesa.'],
['Sacos de lixo e caçamba','Refeitos. A caçamba tem fundo de verdade e uma tampa aberta.'],
['Objeto com corpo invisível grande','A colisão de tudo agora vem do formato real, em quadradinhos de 2,5 cm.'],
['Floresta de papel','879 árvores com tronco e galhos em 3D, capim, samambaias, tocos, pedras e troncos caídos. Você entra na mata e esbarra nas árvores.'],
],w=['50mm','122mm']),'O que foi consertado')
def ad(t,a,b): return '<div style="margin-bottom:4.5mm"><h3 style="margin:0 0 1mm">'+t+'</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm"><img src="img/a_'+a+'.jpg" style="height:39.5mm"><img src="img/d_'+a+'.jpg" style="height:39.5mm;object-position:'+b+'"></div></div>'
cab='<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.5mm;font-size:9.4pt;color:#a59a8b;margin-bottom:2mm"><span>Antes, nos seus prints</span><span>Agora</span></div>'
page('<h1>Antes e depois: a loja</h1>'+cab+ad('Geladeiras','gela','50% 50%')+ad('Prateleiras','gond','50% 50%')+ad('Balcão','balc','50% 50%')+ad('Máquina de ursinho','grua','50% 50%')+ad('Balde e esfregão','bald','50% 50%'),'Antes e depois','dk')
page('<h1>Antes e depois: banheiro e fundos</h1>'+cab+ad('Pia','pia','50% 50%')+ad('Vaso','vaso','50% 50%')+ad('Sala das câmeras','tvs','50% 50%')+ad('Caixas do estoque','caix','50% 50%')+ad('Carrinho','carr','50% 50%'),None,'dk')
page('<h1>Antes e depois: do lado de fora</h1>'+cab+ad('Floresta','flor','50% 50%')+ad('Caçamba','caca','50% 50%')+ad('Sacos de lixo','saco','50% 50%')+ad('Letreiro da vitrine','open','50% 50%')+"""<div class="box"><h3>O que ficou de fora</h3><p>A abertura do jogo não foi tocada. O banheiro feminino continua trancado e sem interior. A versão anterior está guardada na pasta "backup antes dos consertos".</p></div>""",None,'dk')
