document.getElementById('btnCalcular').addEventListener('click', () => {
 
    const n1 = Number(document.getElementById('num1').value);
    const n2 = Number(document.getElementById('num2').value);

    const resultado = n1 + n2;

    const novoElemento = document.createElement('p');
    novoElemento.id = "resultado-final";
    
    novoElemento.innerText = `O resultado é: ${resultado}`;
    document.getElementById('container').appendChild(novoElemento);

  
    novoElemento.classList.add('sucesso'); // Adiciona
   
    setTimeout(() => {
        novoElemento.classList.remove('sucesso'); // Apaga
    }, 2000);
});