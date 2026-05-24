
const SUPABASE_URL = "https://igjjubpwjzqixxqzuvio.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imlnamp1YnB3anpxaXh4cXp1dmlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1OTgxNzgsImV4cCI6MjA5NTE3NDE3OH0.udplTvLWBnitWhI4WT-FtmyKZ3P1PigHunHiXb9Z2rI";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function adicionarDemanda(){
  const titulo = document.getElementById('titulo').value;
  const descricao = document.getElementById('descricao').value;
  const responsavel = document.getElementById('responsavel').value;
  const prazo = document.getElementById('prazo').value;
  const prioridade = document.getElementById('prioridade').value;

  const { error } = await client.from('demandas').insert([{
    titulo,
    descricao,
    responsavel,
    prazo,
    prioridade
  }]);

  if(error){
    alert('Erro ao salvar');
    console.error(error);
    return;
  }

  carregarDemandas();
}

async function carregarDemandas(){

  const busca = document.getElementById('busca').value.toLowerCase();

  const { data } = await client
  .from('demandas')
  .select('*')
  .order('id', { ascending:false });

  const lista = document.getElementById('listaDemandas');
  lista.innerHTML = '';

  let urgentes = 0;
  let atrasadas = 0;

  data.forEach(item => {

    if(busca && !item.titulo.toLowerCase().includes(busca)){
      return;
    }

    if(item.prioridade === 'urgente') urgentes++;

    const div = document.createElement('div');
    div.className = 'demanda';

    div.innerHTML = `
      <h3>${item.titulo}</h3>
      <p>${item.descricao || ''}</p>
      <p><strong>Responsável:</strong> ${item.responsavel || ''}</p>
      <p><strong>Prioridade:</strong> ${item.prioridade}</p>
      <button onclick="concluir(${item.id})">Concluir</button>
      <button onclick="excluirDemanda(${item.id})">Excluir</button>
    `;

    lista.appendChild(div);
  });

  document.getElementById('urgenteCount').innerText = urgentes;
  document.getElementById('atrasadaCount').innerText = atrasadas;
}

async function concluir(id){
  await client.from('demandas').update({ status:'concluido' }).eq('id', id);
  carregarDemandas();
}

async function excluirDemanda(id){
  await client.from('demandas').delete().eq('id', id);
  carregarDemandas();
}

carregarDemandas();
