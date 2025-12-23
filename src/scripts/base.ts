import data from "@content/database.json";
let storageData = []

document.addEventListener('DOMContentLoaded', ()=>{
  let rawData = localStorage.getItem('diccionario-es-gw');
  if (!rawData) {
    localStorage.setItem('diccionario-es-gw', JSON.stringify(data));
    rawData = localStorage.getItem('diccionario-es-gw');
  }
  storageData = JSON.parse(rawData);

  const btnSearch = document.getElementById('btn-search');
  btnSearch?.addEventListener('click', ()=>{
    const inpSearch = document.getElementById('inp-search');
    const resultados = buscar(inpSearch.value);
    mostrarResultados(resultados);
  })
});

const buscar = (palabra)=>{
  const resultados = [];
  const findPalabra = palabra.trim().toLowerCase();
  for (let index = 0; index < storageData.length; index++) {
    const element = storageData[index];
    if (element['es'].toLowerCase().startsWith(findPalabra)){
      resultados.push(element);
    }
  }
  return resultados;
}

const mostrarResultados = ($resultados) => {
  const outResultado = document.getElementById('out-search');
  outResultado.innerHTML = '';

  let htmlResultado = '';

  $resultados.forEach(element => {
    htmlResultado += `<h4 class="text-center" style="margin: 0px;">${element.es} = ${element.gw}</h4>`;
  });
  outResultado.innerHTML = htmlResultado;
}