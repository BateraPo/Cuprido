// Serviço do chat com IA.
// Não existe nenhuma resposta pronta: toda mensagem do match vem da IA.
// Se a IA não responder, o erro é devolvido para a tela mostrar e o usuário tentar de novo.

const URL_GRATIS = "https://text.pollinations.ai/openai"
const URL_SIMPLES = "https://text.pollinations.ai/"
const URL_COM_CHAVE = import.meta.env.VITE_IA_URL || "https://gen.pollinations.ai/v1/chat/completions"

// Chave opcional (arquivo .env, veja o README). Sem chave, usa a API gratuita.
const CHAVE = import.meta.env.VITE_IA_CHAVE || ""
const MODELO = import.meta.env.VITE_IA_MODELO || (CHAVE ? "openai/gpt-5.4-nano" : "openai")

// A API gratuita aceita 1 pedido a cada 30 segundos por IP.
const INTERVALO_SEGUNDOS = CHAVE ? 0 : 30
const MAX_TENTATIVAS = 3
const TEMPO_LIMITE_MS = 45000
const CHAVE_ULTIMO_PEDIDO = "ia-ultimo-pedido"

export function agora() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
}

export function lerConversa(id) {
  const texto = localStorage.getItem("chat-" + id)
  if (texto === null) {
    return []
  }
  try {
    return JSON.parse(texto)
  } catch (e) {
    return []
  }
}

export function salvarConversa(id, mensagens) {
  localStorage.setItem("chat-" + id, JSON.stringify(mensagens))
}

export function usaChave() {
  return CHAVE !== ""
}

export function infoIA() {
  if (!CHAVE) {
    return "sem chave (versão gratuita)"
  }
  let servidor = URL_COM_CHAVE
  try {
    servidor = new URL(URL_COM_CHAVE).host
  } catch (e) {
    servidor = URL_COM_CHAVE
  }
  return servidor + " · modelo " + MODELO
}

export function intervaloGratis() {
  return INTERVALO_SEGUNDOS
}

function montarPrompt(match, meuPerfil) {
  let apresentacao = "Você é " + match.firstName + ", " + match.age + " anos"
  if (match.gender === "female") {
    apresentacao += ", uma mulher"
  }
  if (match.gender === "male") {
    apresentacao += ", um homem"
  }
  if (match.bairro && match.cidade) {
    apresentacao += ", mora no bairro " + match.bairro + " em " + match.cidade
  }
  if (match.cargo && match.empresa) {
    apresentacao += " e trabalha como " + match.cargo + " na empresa " + match.empresa
  }
  apresentacao += "."
  if (match.university) {
    apresentacao += " Estudou na " + match.university + "."
  }
  return apresentacao + " Você deu match com " + meuPerfil.firstName + " no app de namoro Cupido e agora vocês estão conversando. Responda sempre em português do Brasil, como numa conversa de celular, com no máximo 3 frases curtas. O tom é romântico, carinhoso e levemente flertante, com algum emoji de coração de vez em quando. Responda de verdade ao que a pessoa escreveu, sem repetir frases. Não use markdown nem listas. Mantenha o personagem, mas se a pessoa perguntar com sinceridade se você é uma IA, diga a verdade com carinho. Não escreva nada sexual ou explícito: se a conversa for por esse caminho, desvie com delicadeza e romantismo."
}

function limparTexto(texto) {
  let limpo = String(texto || "")
  limpo = limpo.replace(/<think>[\s\S]*?<\/think>/g, "")
  const marcas = ["Powered by Pollinations", "Support Pollinations", "**Sponsor**"]
  marcas.forEach((marca) => {
    const posicao = limpo.indexOf(marca)
    if (posicao !== -1) {
      limpo = limpo.slice(0, posicao)
    }
  })
  return limpo.replace(/[\s*\-_]*$/, "").trim()
}

function erroIA(mensagem) {
  const erro = new Error(mensagem)
  erro.amigavel = true
  return erro
}

function cancelado() {
  const erro = new Error("Cancelado")
  erro.name = "AbortError"
  return erro
}

// Espera N segundos avisando a tela a cada segundo (contagem regressiva).
function esperar(segundos, aoContar, sinal) {
  return new Promise((resolve, reject) => {
    let restante = Math.ceil(segundos)
    if (sinal && sinal.aborted) {
      reject(cancelado())
      return
    }
    aoContar(restante)
    const relogio = setInterval(() => {
      restante = restante - 1
      if (restante <= 0) {
        clearInterval(relogio)
        if (sinal) {
          sinal.removeEventListener("abort", aoCancelar)
        }
        resolve()
        return
      }
      aoContar(restante)
    }, 1000)
    function aoCancelar() {
      clearInterval(relogio)
      reject(cancelado())
    }
    if (sinal) {
      sinal.addEventListener("abort", aoCancelar, { once: true })
    }
  })
}

function segundosAteLiberar() {
  const ultimo = Number(localStorage.getItem(CHAVE_ULTIMO_PEDIDO) || 0)
  const passou = (Date.now() - ultimo) / 1000
  return Math.max(0, INTERVALO_SEGUNDOS - passou)
}

function marcarPedido() {
  localStorage.setItem(CHAVE_ULTIMO_PEDIDO, String(Date.now()))
}

function mensagemDoStatus(status) {
  if (status === 401 || status === 403) {
    if (CHAVE) {
      return "A chave da IA (VITE_IA_CHAVE) não foi aceita. Confira o arquivo .env e reinicie o npm run dev."
    }
    return "A API gratuita recusou o acesso (erro " + status + "). Crie uma chave em enter.pollinations.ai, coloque VITE_IA_CHAVE no arquivo .env e reinicie o npm run dev."
  }
  if (status === 402 || status === 429) {
    return "A IA está com o limite de mensagens esgotado. Espere um pouco e tente de novo."
  }
  if (status >= 500) {
    return "O serviço de IA está fora do ar agora (erro " + status + "). Tente de novo em instantes."
  }
  return "A IA recusou o pedido (erro " + status + ")."
}

async function enviarPedido(url, corpo, sinal) {
  const controle = new AbortController()
  const tempo = setTimeout(() => controle.abort(), TEMPO_LIMITE_MS)
  const aoCancelar = () => controle.abort()
  if (sinal) {
    sinal.addEventListener("abort", aoCancelar, { once: true })
  }
  const cabecalhos = { "Content-Type": "application/json" }
  if (CHAVE) {
    cabecalhos.Authorization = "Bearer " + CHAVE
  }
  try {
    return await fetch(url, {
      method: "POST",
      headers: cabecalhos,
      body: JSON.stringify(corpo),
      signal: controle.signal,
    })
  } catch (e) {
    if (sinal && sinal.aborted) {
      throw cancelado()
    }
    if (controle.signal.aborted) {
      throw erroIA("A IA demorou demais para responder. Tente de novo.")
    }
    throw erroIA("Não consegui falar com a IA. Verifique sua internet e tente de novo.")
  } finally {
    clearTimeout(tempo)
    if (sinal) {
      sinal.removeEventListener("abort", aoCancelar)
    }
  }
}

// Pede a resposta da IA.
// aoStatus recebe { fase: "esperando", segundos } durante a espera
// e { fase: "digitando" } enquanto a IA escreve.
// Devolve o texto. Se falhar, lança um Error com mensagem em português.
export async function responder(match, meuPerfil, historico, aoStatus, sinal) {
  const mensagens = [{ role: "system", content: montarPrompt(match, meuPerfil) }]
  historico.slice(-10).forEach((m) => {
    mensagens.push({ role: m.autor === "eu" ? "user" : "assistant", content: m.texto })
  })

  for (let tentativa = 1; tentativa <= MAX_TENTATIVAS; tentativa++) {
    const espera = segundosAteLiberar()
    if (espera > 0) {
      await esperar(espera, (segundos) => aoStatus({ fase: "esperando", segundos: segundos }), sinal)
    }

    aoStatus({ fase: "digitando" })
    marcarPedido()
    let resposta = await enviarPedido(
      CHAVE ? URL_COM_CHAVE : URL_GRATIS,
      { model: MODELO, messages: mensagens, temperature: 0.9 },
      sinal
    )
    let simples = false
    if (!CHAVE && [400, 401, 403, 404].includes(resposta.status)) {
      // Alternativa gratuita: endereço simples, que devolve texto puro.
      resposta = await enviarPedido(URL_SIMPLES, { messages: mensagens }, sinal)
      simples = true
    }

    if ((resposta.status === 402 || resposta.status === 429) && !CHAVE && tentativa < MAX_TENTATIVAS) {
      // Limite da API gratuita: espera o tempo indicado e tenta de novo sozinho.
      const indicado = Number(resposta.headers.get("Retry-After"))
      const segundos = indicado > 0 && indicado <= 120 ? indicado : INTERVALO_SEGUNDOS
      localStorage.setItem(CHAVE_ULTIMO_PEDIDO, String(Date.now() - (INTERVALO_SEGUNDOS - segundos) * 1000))
      continue
    }

    if (!resposta.ok) {
      let detalhe = ""
      try {
        const bruto = await resposta.text()
        try {
          const json = JSON.parse(bruto)
          const erro = Array.isArray(json) ? json[0] : json
          detalhe = (erro && erro.error && (erro.error.message || erro.error)) || erro.message || ""
        } catch (e) {
          detalhe = bruto
        }
      } catch (e) {
        detalhe = ""
      }
      detalhe = String(detalhe).replace(/\s+/g, " ").trim().slice(0, 200)
      throw erroIA(mensagemDoStatus(resposta.status) + (detalhe ? " Motivo do provedor: " + detalhe : ""))
    }

    let conteudo = ""
    try {
      if (simples) {
        const bruto = await resposta.text()
        conteudo = bruto
        if (bruto.trim().startsWith("{")) {
          const json = JSON.parse(bruto)
          conteudo = json.choices && json.choices[0] ? json.choices[0].message.content : ""
        }
      } else {
        const dados = await resposta.json()
        conteudo = dados && dados.choices && dados.choices[0] && dados.choices[0].message
          ? dados.choices[0].message.content
          : ""
      }
    } catch (e) {
      throw erroIA("A IA devolveu uma resposta que não consegui ler.")
    }
    const texto = limparTexto(conteudo)
    if (texto === "") {
      throw erroIA("A IA devolveu uma resposta vazia. Tente de novo.")
    }
    return texto
  }
  throw erroIA(mensagemDoStatus(402))
}
