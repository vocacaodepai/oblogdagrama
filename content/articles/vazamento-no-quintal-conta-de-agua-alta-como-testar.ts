import type { Article } from "@/lib/types";

export const article: Article = {
  slug: "vazamento-no-quintal-conta-de-agua-alta-como-testar",
  title: "Vazamento no quintal: conta de água alta, como testar",
  seoTitle: "Vazamento no quintal e conta de água alta: o teste",
  excerpt:
    "Vazamento no quintal pesa na conta sem aparecer. Aprenda o teste do hidrômetro e da caixa d'água e confira torneira, mangueira e irrigação do gramado.",
  metaDescription:
    "Vazamento no quintal pesa na conta sem aparecer. Aprenda o teste do hidrômetro e da caixa d'água e confira torneira, mangueira e irrigação do gramado.",
  category: "guias-e-dicas",
  guideSubcategory: "economia",
  date: "2026-12-10",
  readTime: 6,
  imageQuery: "dripping outdoor water tap",
  seed: 4283,
  coverImage: {
    url: "/images/covers/vazamento-no-quintal-conta-de-agua-alta-como-testar.jpg",
    width: 1080,
    height: 720,
    fit: "cover",
    credit: "Luis Tosta luis_tosta / Wikimedia Commons (CC0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Water_on_tap_(Unsplash).jpg",
  },
  kind: "guia",
  author: "Equipe do Blog da Grama",
  keyPoints: [
    "O teste noturno do SAAE de Sorocaba compara o número do hidrômetro depois do último uso e antes do primeiro da manhã: se mudou, há vazamento ou consumo.",
    "Fechando o registro e marcando o nível da caixa d'água por pelo menos 2 horas, dá para separar o problema da rede da caixa do que vem da rua.",
    "Torneira pingando pode somar até 20 m³ por mês, segundo o mesmo folheto, e o conserto dentro do imóvel costuma ser do proprietário.",
  ],
  sources: [
    {
      label: "SAAE Sorocaba: consumo alto e teste de vazamento",
      url: "https://www.saaesorocaba.com.br/arquivos/panfletos/consumo-alto-teste-de-vazamento.pdf",
    },
    {
      label: "Portal MG: solicitar aferição do medidor de consumo de água",
      url: "https://www.mg.gov.br/node/18643",
    },
  ],
  content: `
<p>Um <strong>vazamento no quintal</strong> pode elevar a conta de água sem deixar poça visível. Para descobrir, anote o número do hidrômetro à noite, depois do último uso, e confira de manhã antes de abrir qualquer torneira. Se o número mudou e ninguém usou água, há vazamento em algum ponto.</p>
<p>No verão, a rega do gramado aumenta o consumo e confunde o diagnóstico. O teste separa o que é rega do que é perda. Os passos abaixo seguem o <a href="https://www.saaesorocaba.com.br/arquivos/panfletos/consumo-alto-teste-de-vazamento.pdf" rel="noopener noreferrer" target="_blank">folheto de teste de vazamento do SAAE de Sorocaba</a>.</p>

<h2>Como saber se há vazamento no quintal ou na casa?</h2>
<ol>
<li>No fim da noite, faça o último uso de água e espere mais 30 minutos para a caixa encher.</li>
<li>Vá ao hidrômetro e anote todos os números do mostrador. Não feche o registro.</li>
<li>De manhã, antes que alguém use água, anote os números de novo.</li>
<li>Compare as duas leituras. Diferença indica vazamento ou uso durante a noite.</li>
</ol>
<p>Antes de começar, desligue o temporizador de rega, a boia de piscina ou de fonte e avise quem mora com você. Um <a href="/artigos/comparativo-temporizadores-de-torneira-digitais">temporizador de torneira</a> programado para as 5 da manhã estraga o teste e faz você procurar um cano furado que não existe.</p>

<h2>O problema está na caixa ou na água da rua?</h2>
<p>O folheto propõe um segundo teste. Feche o registro do cavalete, perto do hidrômetro, marque a lápis o nível da caixa d'água e volte depois de pelo menos 2 horas sem uso.</p>
<p>Se o nível baixou, o vazamento está em cano, torneira ou válvula alimentados pela caixa. Se não baixou, a suspeita vai para a tubulação e as torneiras ligadas direto na água da rua, o que pode incluir a torneira do jardim.</p>
<p>Caixa em lugar alto ou de acesso difícil é motivo para pular essa etapa e chamar um encanador, como o próprio folheto recomenda.</p>
<p>Depois do teste, lembre de reabrir o registro. Anote o resultado, com data e horário das duas leituras, porque essa informação ajuda o encanador e serve de apoio se você precisar falar com a concessionária.</p>

<h2>Onde procurar no quintal</h2>
<p>O folheto lista como pontos mais comuns o vaso sanitário, o cano entre o hidrômetro e a caixa, o ladrão da caixa e as torneiras. No quintal, junte a isso tudo que fica conectado e esquecido ao ar livre.</p>
<table>
<thead><tr><th>Ponto</th><th>Sinal para observar</th></tr></thead>
<tbody>
<tr><td>Torneira do jardim</td><td>Pingo, haste úmida, chão sempre molhado embaixo</td></tr>
<tr><td>Engate e adaptador</td><td>Jato fino na conexão com a mangueira aberta</td></tr>
<tr><td>Mangueira e esguicho</td><td>Furo, dobra rachada, água escapando no cabo</td></tr>
<tr><td>Irrigação enterrada</td><td>Faixa de grama encharcada ou verde demais</td></tr>
<tr><td>Cano sob o piso</td><td>Terra afundando, umidade sem chuva</td></tr>
<tr><td>Ladrão da caixa</td><td>Água escorrendo pelo cano de aviso</td></tr>
</tbody>
</table>
<p>Faça essa ronda com a água aberta e a ponta fechada, para a mangueira ficar sob pressão. Depois feche a torneira e veja se ela para de pingar por completo. Uma faixa do gramado que fica molhada em semana seca merece atenção. Pode ser vazamento, mas também drenagem ruim, como explica o guia de <a href="/artigos/gramado-encharcado-causas-e-como-melhorar-a-drenagem">gramado encharcado</a>.</p>

<h2>Quanto um pingo pesa na conta</h2>
<p>Segundo o SAAE de Sorocaba, as torneiras são responsáveis pelos pequenos vazamentos, e de gota em gota o consumo mensal pode aumentar até 20 m³, ou 20 mil litros. O folheto ainda estima que um excesso de 10 a 30 m³ por mês corresponde a um pouco mais de meio litro por minuto, como um fio fino de água.</p>
<p>A rega também entra na conta. O mesmo material calcula que 10 minutos de torneira aberta gastam cerca de 100 litros quando a água vem da caixa e 200 litros quando vem da rua, por causa da pressão. Regando 30 minutos direto da rua, isso daria perto de 600 litros por vez.</p>
<p>Esses valores são referências de um serviço municipal. A vazão da sua torneira muda com a pressão e o bico. Para medir quanto o gramado recebe de fato, use o <a href="/artigos/teste-das-latas-como-medir-a-rega-do-gramado">teste das latas</a>.</p>

<div class="callout-box callout-tip"><span class="callout-label">Dica</span><p>Anote a leitura do hidrômetro uma vez por semana, no mesmo dia e horário. Quando o consumo dá um salto sem motivo, você percebe antes de a conta chegar.</p></div>

<h2>O número não mudou: de onde vem a conta alta?</h2>
<p>Se o hidrômetro amanheceu igual, o mais provável é que o aumento venha do uso. O folheto cita piscina, inclusive a de montar, torneira ligada direto na rua e mangueira usada como vassoura. Calor e visitas em casa também mudam o consumo do mês.</p>
<p>O SAAE sugere uma conta rápida para ter referência: multiplicar o número de moradores por 7,2 m³, que é a média mensal por pessoa em Sorocaba. Numa casa com quatro pessoas, dá 28,8 m³. Se a conta marca 45 m³, sobram cerca de 16 m³ para explicar. A média varia de cidade para cidade, então compare principalmente com as suas próprias contas anteriores.</p>
<p>Agora olhe a agenda do quintal naquele mês. Um gramado recém-plantado, que pede água com mais frequência, ou uma <a href="/artigos/piscina-inflavel-no-gramado-peso-agua-e-recuperacao-da-grama">piscina inflável no gramado</a> enchida duas ou três vezes podem responder pela diferença. Confira também a data das leituras na conta, porque um período com mais dias consome mais.</p>

<h2>Como consertar o que é simples e gastar menos na rega</h2>
<p>Comece pelo que está à vista. Vedação ressecada, engate frouxo e esguicho que não fecha são trocas baratas. Veja os <a href="/artigos/comparativo-engates-rapidos-para-mangueira">engates rápidos para mangueira</a>, as <a href="/artigos/torneira-para-jardim-shopee-esfera-cruzeta-ou-duas-saidas">torneiras para jardim</a> e os <a href="/artigos/comparativo-esguichos-e-pistolas-de-irrigacao">esguichos e pistolas de irrigação</a>, que fecham a água enquanto você muda de lugar.</p>
<p>Mangueira rachada em vários pontos já passou da hora, e o <a href="/artigos/mangueira-de-jardim-comparativo-modelos-flexiveis">comparativo de mangueiras</a> ajuda na reposição. Em sistema fixo, ligue um setor de cada vez e caminhe olhando cada bico. O guia de <a href="/artigos/irrigacao-automatica-no-jardim-setores-e-cobertura-do-gramado">irrigação automática por setores</a> mostra como organizar.</p>
<p>Depois do conserto, ajuste a rega à necessidade do gramado, como descrito em <a href="/artigos/como-regar-a-grama-frequencia-horario-e-quantidade">como regar a grama</a>. Para entender o peso da água no orçamento, há o texto sobre <a href="/artigos/quanto-custa-manter-gramado-por-mes-agua-adubo-corte">custo mensal do gramado</a>.</p>

<h2>Erros comuns na hora de procurar vazamento</h2>
<p>Fazer o teste com temporizador ligado ou com alguém usando o banheiro de madrugada invalida o resultado. Olhar só para dentro de casa e esquecer a torneira dos fundos é outro erro frequente.</p>
<p>Usar a mangueira como vassoura também engorda a conta, e o folheto do SAAE cita justamente isso. Por fim, não abra o cavalete nem mexa no lacre do hidrômetro: o registro é o único ponto que você manuseia.</p>

<h2>Quando chamar um profissional</h2>
<p>Chame um encanador se o teste acusou perda e você não achou a origem, se o cano é enterrado ou se há terra cedendo. Vazamento embaixo do piso pode abrir buracos no terreno, e quanto antes for achado, menor o estrago.</p>
<p>O <a href="https://www.mg.gov.br/node/18643" rel="noopener noreferrer" target="_blank">serviço de aferição de hidrômetro publicado pelo governo de Minas</a>, ligado à Copasa, pede que o morador faça os testes de vazamento antes de solicitar a verificação do medidor, e informa que o conserto de vazamento interno é responsabilidade do proprietário. Pergunte à sua concessionária se existe revisão de conta e guarde fotos e recibos do reparo.</p>
<p>Hoje à noite, faça a primeira leitura e deixe papel e caneta perto da porta para repetir de manhã. Se a região estiver com restrição de uso, veja também o que fazer com o <a href="/artigos/gramado-em-epoca-de-racionamento-de-agua-o-que-fazer">gramado em época de racionamento</a>.</p>
  `,
  faq: [
    {
      question: "Como fazer o teste de vazamento pelo hidrômetro?",
      answer:
        "À noite, depois do último uso, espere 30 minutos para a caixa encher e anote todos os números do hidrômetro sem fechar o registro. De manhã, antes de alguém usar água, anote de novo. Se mudou, há vazamento ou houve consumo durante a noite.",
    },
    {
      question: "Torneira pingando aumenta muito a conta de água?",
      answer:
        "Pode aumentar. O folheto do SAAE de Sorocaba afirma que, de gota em gota, as torneiras podem elevar o consumo mensal em até 20 m³, o equivalente a 20 mil litros. O valor real depende do tamanho do pingo e da pressão da água no ponto.",
    },
    {
      question: "O que fazer se o teste acusar vazamento e eu não achar?",
      answer:
        "Repita o teste com tudo desligado, inclusive temporizador de rega e boia de piscina. Se a diferença continuar, chame um encanador, principalmente quando há cano enterrado. Guarde fotos e recibos e pergunte à concessionária se existe pedido de revisão da conta.",
    },
    {
      question: "Grama molhada em um só lugar é sinal de cano furado?",
      answer:
        "Pode ser, mas não é certeza. Drenagem ruim, bico de irrigação desregulado ou um ponto baixo do terreno também deixam o solo encharcado. Faça o teste do hidrômetro com a irrigação desligada e, se acusar perda, peça a um encanador para localizar a origem.",
    },
  ],
};
