/* Fonte única dos modelos: usada pelo site (script.js) e pela rota de Open Graph (api/index.js).
   Para cada item:
   - url: link do site de demonstração (vazio = abre o WhatsApp)
   - kind: 'site' ou 'media' (media abre sistema.html?m=slug). Se omitido, 'sistema' vira 'media'.*/
const PRODUCTS = [
 {t:'landing',n:'Landing page de licitação',d:'Apresenta o serviço da empresa e leva o visitante a um formulário que chega ao e-mail.',s:['Serviços'],url:'https://licitmaisassessoria.com.br/'},
 /*{t:'landing',n:'Landing page para clínica',d:'Captação de pacientes com serviços, diferenciais e botão de WhatsApp.',s:['Saúde'],url:''},*/
 /*{t:'landing',n:'Landing page de curso',d:'Página de lançamento com benefícios, conteúdo e chamada para inscrição.',s:['Educação'],url:''},*/
 {t:'cardapio',n:'Cardápio para hamburgueria',d:'Categorias, adicionais e pedido pronto no WhatsApp.',s:['Alimentação'],url:''},
 /*{t:'cardapio',n:'Cardápio para açaí e sorvetes',d:'Monte seu pedido com tamanhos e acompanhamentos.',s:['Alimentação'],url:''},*/
 /*{t:'cardapio',n:'Catálogo para loja',d:'Produtos com fotos e preços, com pedido enviado pelo WhatsApp.',s:['Comércio'],url:''},*/
 {t:'agendamento',n:'Agendamento para nail designer',d:'Serviços, agendamento pelo WhatsApp e painel da profissional.',s:['Beleza'],url:'https://www.thaismendesnails.com.br/'},
 /*{t:'agendamento',n:'Agendamento para barbearia',d:'Cortes e barba com escolha de horário e painel de controle.',s:['Barbearia'],url:''},*/
 /*{t:'agendamento',n:'Agendamento para consultório',d:'Agenda online de consultas com confirmação pelo WhatsApp.',s:['Saúde'],url:''},*/
 {t:'institucional',n:'Site para escritório',d:'Apresentação, serviços e contato em até 5 páginas.',s:['Serviços'],url:''},
 {t:'institucional',n:'Site para loja ou restaurante',d:'Quem somos, produtos, localização e redes sociais.',s:['Comércio','Alimentação'],url:''},
 {t:'sistema',n:'Sistema de caixa',d:'Registe entrada, saída, cadastre produtos e muito mais com a Balcão.',s:['Assistência','Comércio'],url:''},
 {t:'sistema',n:'Sistema de cadastro',d:'Cadastro de civís que adentraram a OM, relação diária e impressão rápida.',s:['Militar','Cadastro'],url:''},
 {t:'sistema',n:'Sistema financeiro',d:'Tenha todo o seu rendimento, despesas, investimentos na palma da sua mão',s:['Financeiro'],url:''}
];

PRODUCTS.forEach(p => {
  p.slug = p.slug || p.n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  p.kind = p.kind || (p.t === 'sistema' ? 'media' : 'site');
});

if (typeof module !== 'undefined') module.exports = PRODUCTS;
