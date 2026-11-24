const URL_IA = "https://text.pollinations.ai/openai"

const SAUDACOES = [
  "Oi, {nome}! 💕 Quando vi que demos match meu coração disparou. Como você está?",
  "Olá, {nome}! ♥ Finalmente a gente se encontrou por aqui. Me conta, como foi o seu dia?",
  "Oi, {nome}! 🥰 Que bom que o destino deu uma forcinha pra gente dar match.",
]

const RESPOSTAS_PRONTAS = [
  "Seu sorriso me desmontou, {nome}. Fiquei sem palavras ♥",
  "Sabe quando a gente sente que o destino colocou alguém no nosso caminho? Acho que foi isso que aconteceu com a gente 🥰",
  "Você me faz querer escrever poesia, {nome}... e eu nem sou de poesia 😅♥",
  "Cada mensagem sua deixa o meu dia mais bonito ✨",
  "Já imaginou a gente tomando um café juntinho numa tarde de chuva? ☕♥",
  "Tô aqui sorrindo à toa olhando pra tela por sua causa 😊",
  "Quero te conhecer de verdade, {nome}. Seus gostos, seus sonhos, suas manias... tudo ♥",
  "Se eu pudesse, parava o tempo só pra ficar mais um pouquinho conversando com você 💕",
  "Você me deixa com borboletas no estômago 🦋",
  "Que tal um jantar à luz de velas qualquer dia desses? 🕯️💖",
  "Você é o tipo de pessoa que a gente quer ter por perto, sabia? ♥",
  "Boa noite, meu bem... sonha comigo? 🌙💕",
]

function escolher(lista, nome) {
  const item = lista[Math.floor(Math.random() * lista.length)]
  return item.replaceAll("{nome}", nome)
}

function esperar(milissegundos) {
  return new Promise((resolve) => setTimeout(resolve, milissegundos))
}

export function agora() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
}

export function saudacaoInicial(meuPerfil) {
  return escolher(SAUDACOES, meuPerfil.firstName)
}

export function lerConversa(id) {
  const texto = localStorage.getItem("chat-" + id)
  if (texto === null) {
    return []
  }
  return JSON.parse(texto)
}

export function salvarConversa(id, mensagens) {
  localStorage.setItem("chat-" + id, JSON.stringify(mensagens))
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
  return apresentacao + " Você deu match com " + meuPerfil.firstName + " no app de namoro Cupido e agora vocês estão conversando. Responda sempre em português do Brasil, como numa conversa de celular, com no máximo 3 frases curtas. O tom é romântico, carinhoso e levemente flertante, com algum emoji de coração de vez em quando. Não use markdown nem listas. Mantenha o personagem, mas se a pessoa perguntar com sinceridade se você é uma IA, diga a verdade com carinho. Não escreva nada sexual ou explícito: se a conversa for por esse caminho, desvie com delicadeza e romantismo."
}

function limparTexto(texto) {
  let limpo = texto
  const marcas = ["Powered by Pollinations", "Support Pollinations"]
  marcas.forEach((marca) => {
    const posicao = limpo.indexOf(marca)
    if (posicao !== -1) {
      limpo = limpo.slice(0, posicao)
    }
  })
  return limpo.replace(/[\s*-]*$/, "").trim()
}

export async function responder(match, meuPerfil, historico) {
  try {
    const mensagens = [{ role: "system", content: montarPrompt(match, meuPerfil) }]
    historico.slice(-10).forEach((m) => {
      mensagens.push({ role: m.autor === "eu" ? "user" : "assistant", content: m.texto })
    })
    const resposta = await fetch(URL_IA, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "openai", messages: mensagens }),
      signal: AbortSignal.timeout(20000),
    })
    if (!resposta.ok) {
      throw new Error("Erro na requisição (status " + resposta.status + ")")
    }
    const dados = await resposta.json()
    const texto = limparTexto(dados.choices[0].message.content)
    if (texto === "") {
      throw new Error("Resposta vazia")
    }
    return { texto: texto, ia: true }
  } catch (e) {
    await esperar(1200)
    return { texto: escolher(RESPOSTAS_PRONTAS, meuPerfil.firstName), ia: false }
  }
}
