document.addEventListener("DOMContentLoaded", function() {
  const quizContainer = document.getElementById("quiz-container");
  const submitBtn = document.getElementById("submit-btn");
  let respondeu = false
  // Array de objetos de perguntas e respostas
  const perguntas = [
    {
      pergunta: "Qual é o maior animal do planeta terra?",
      opcoes: ["Girafa", "Baleia Azul", "Elefante", "Tubarão baleia"],
      respostaCorreta: "Baleia Azul"
    },
    // Adicione mais perguntas conforme necessário
    {
      pergunta: "Qual a organela presente na celula que recebe o nome 'pulmão celular'",
      opcoes: ['Centriolo', 'Cloroplasto', 'Mitocondria', 'Ribossomos'],
      respostaCorreta: 'Mitocondria'
    },
    {pergunta: "O que significa uma celular ser 'Eucarionte'? e qual exemplo possui um ser vivo que possui celulas eucariontes",
      opcoes:['uma celula com o nucleo delimitado por uma membrana, exemplo: A girafa','uma celula que não possui um nucleo, exemplo: bacterias', 'uma celula que não possui um nucleo, exemplo: fungos','uma celula com o nucleo delimitado por uma membrana, exemplo: bacterias'],
    respostaCorreta: 'uma celula com o nucleo delimitado por uma membrana, exemplo: A girafa'
    },
    {pergunta: "Os pterossauros constituem uma ordem extinta da classe Reptilia (ou Sauropsida), que corresponde aos répteis voadores do período Mesozóico. O grupo surgiu no Triássico Superior e desapareceu na Extinção do Cretáceo-Paleogeno, há aproximadamente 66 milhões de anos. Os primeiros pterossauros tinham mandíbulas cheias de dentes e uma cauda longa, enquanto que as espécies do Cretáceo quase não possuíam dentes numa mandíbula que parecia um bico e a cauda estava bastante reduzida. Alguns dos melhores fósseis de pteurossauros vêm do planalto de Araripe no Brasil. Considerando essas informações os pterossauros podem ou não serem considerados dinossauros?",
     opcoes:['Sim, pois são repteis preistoricos assim como outros dinossauros', 'Não, eles apresentam ancestrais distintos e anatomias diferentes',],
     respostaCorreta:  'Não, eles apresentam ancestrais distintos e anatomias diferentes'
    },
     {pergunta: "O que diz a teoria da seleção natural?",
     opcoes:['Os animais desenvolvem uma certa caracteristica de acordo com seu ambiente e passam essa caracteristica aos seus descendentes', 'Os animais mais aptos a sobreviverem tem mais chance de reprodução e suas caracteristicas se tornarão menos predominantes em uma população de uma determinada especie', 'A vida vem de substancias inanimadas', 'Os animais mais aptos a sobreviverem tem mais chance de reprodução e consequentemente suas caracteristicas serão passadas aos seus descendentes, e essas caracteristicas se tornaram mais comuns na populaçao da especie','a vida foi criada do nada por uma entidade omnipotente e é imutavel desde então'],
     respostaCorreta:  'Os animais mais aptos a sobreviverem tem mais chance de reprodução e consequentemente suas caracteristicas serão passadas aos seus descendentes, e essas caracteristicas se tornaram mais comuns na populaçao da especie'
    }
  ];

  // exibir as perguntas e opções na interface
  function mostrarPerguntas() {
    let html = "";
    perguntas.forEach(function(p, index) {
      html += `<div id="card-pergunta${index}" class="mb-3">
                        <p>${index + 1}. ${p.pergunta}</p>
                        <div id="opcoes${index}" class="opcoes"></div>
                    </div>`;
    });
    quizContainer.innerHTML = html;

    // opções de resposta para cada pergunta
    perguntas.forEach((p, index) => {
      const opcoesContainer = document.getElementById(`opcoes${index}`);
      p.opcoes.forEach((opcao) => {
        opcoesContainer.innerHTML += `<div class="form-check">
                                                <label class="form-check-label">
                                                  <input class="form-check-input" type="radio" name="pergunta${index}" value="${opcao}">${opcao}
                                                </label>
                                            </div>`;
      });
    });
  }
  function mostrarAlerta(index, tipo, mensagem) {
    if (index < 0) {
      const cardInfo = document.getElementById(`info`);
      cardInfo.style.display = "block"
      cardInfo.classList.add('alert', `alert-${tipo}`, 'mt-2');
      cardInfo.innerHTML = mensagem

    } else {
      const cardPergunta = document.getElementById(`card-pergunta${index}`);
      const alertElement = document.createElement('div');
      alertElement.classList.add('alert', `alert-${tipo}`, 'mt-2');
      alertElement.textContent = mensagem;
      cardPergunta.appendChild(alertElement);
    }
  }

  // verificar respostas e calcular pontuação
  function verificarRespostas() {
    let pontuacao = 0;
    if (!respondeu) {
      respondeu = true
      perguntas.forEach(function(p, index) {
        const opcaoSelecionada = document.querySelector(`input[name="pergunta${index}"]:checked`);

        if (opcaoSelecionada) {
          const respostaUsuario = opcaoSelecionada.value;
          if (respostaUsuario == p.respostaCorreta) {
            pontuacao++;
            // Adiciona alerta de sucesso ao card da pergunta correta
            mostrarAlerta(index, 'success', 'Resposta correta!');
          } else {
            // Adiciona alerta de erro ao card da pergunta incorreta
            mostrarAlerta(index, 'danger', 'Resposta incorreta!');
          }

        }
      });
      // Adiciona alerta final com a pontuação
      mostrarAlerta(-1, 'info', `Sua pontuação: ${pontuacao}/${perguntas.length}`);
    } else {
      mostrarAlerta(-1, 'info', `Sua pontuação: ${pontuacao}/${perguntas.length}<br>Usuário já respondeu.`);
    }

  }

  // Evento de clique no botão de envio
  submitBtn.addEventListener("click", verificarRespostas);

  // Inicializa a exibição das perguntas
  mostrarPerguntas();
});
