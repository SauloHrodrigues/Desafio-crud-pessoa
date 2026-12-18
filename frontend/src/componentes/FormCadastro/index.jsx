import { FormCampoEntrada } from '../FormCampoEntrada'
import { FormEndereco } from '../FormEndereco'
import { FormTitulo } from '../FormTitulo'
import { TabelaEnderecos } from '../TabelaEnderecos'
import './formCadastro.estilo.css'
import { useState, useEffect } from 'react'



export function FormCadastro() {
   const [enderecos, setEnderecos] = useState([])
   const [exibirEndereco, setExibirEndereco] = useState(false)
   const [exibirCampoCep, setExibirCampoCep] = useState(false)
   const [exibirBotaoAdicionarEndereco, setExibirBotaoAdicionarEndereco] = useState(true)

   const [pessoa, setPessoa] = useState({
      nome: '',
      dataDeNascimento: '',
      cpf: ''
   })

   const [mensagem, setMensagem] = useState('')
   const [tipoMensagem, setTipoMensagem] = useState('')

   useEffect(() => {

      if (mensagem && tipoMensagem === 'sucesso') {
         const temporizador = setTimeout(() => {
            setMensagem('')
            setTipoMensagem('')
         }, 5000)
         return () => clearTimeout(temporizador)
      }

   }, [mensagem, tipoMensagem])

   function fecharMensagem() {
      setMensagem('')
      setTipoMensagem('')
   }



   function alterarPessoa(campo, valor) {
      setPessoa((pessoaAnterior) => ({
         ...pessoaAnterior,
         [campo]: valor
      }))
   }


   function adicionarEndereco(novoEndereco) {
      setEnderecos((enderecosAnteriores) => [
         ...enderecosAnteriores,
         novoEndereco
      ])
   }

   async function cadastrarPessoa(evento) {
      evento.preventDefault()

      const pessoaCadastro = {
         ...pessoa,
         enderecos: enderecos
      }

      console.log('Pessoa para cadastro:', pessoaCadastro)
      console.log('URL do backend:', import.meta.env.VITE_API_URL)

      try {
         const resposta = await fetch(`${import.meta.env.VITE_API_URL}/api/pessoas`, {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json'
            },
            body: JSON.stringify(pessoaCadastro)
         })

         if (resposta.ok) {
            // const dados = await resposta.json()
            setMensagem('Pessoa cadastrada com sucesso!')
            setTipoMensagem('sucesso')

            limparFormulario()
         } else {
            const erro = await resposta.json()

            console.log('Erro retornado pelo backend:', erro)

            setMensagem('Não foi possível cadastrar a pessoa.')
            setTipoMensagem('erro')
         }
      } catch (erro) {
         console.error('Falha na comunicação ou no processamento da resposta:', erro)
         setMensagem('Falha na comunicação ou no processamento da resposta:')
         setTipoMensagem('erro')
      }
   }

   function limparFormulario() {
      setPessoa({
         nome: '',
         dataDeNascimento: '',
         cpf: ''
      })
      setEnderecos([])

      setExibirEndereco(false)
      setExibirCampoCep(false)
      setExibirBotaoAdicionarEndereco(true)
   }

   return (
      <form className="form-cadastro" onSubmit={cadastrarPessoa}>

         {mensagem && (
            <div className={`mensagem ${tipoMensagem} form-uma-coluna`}>
               <span>{mensagem}</span>

               <button
                  type="button"
                  className="botao-fechar-mensagem"
                  onClick={fecharMensagem}
                  aria-label="Fechar mensagem"
               >
                  ×
               </button>
            </div>
         )}

         <div className="form-uma-coluna">
            <FormTitulo>
               Formulário de Cadastro
            </FormTitulo>
         </div>

         <div className="form-uma-coluna">
            <FormCampoEntrada
               label="Nome"
               tipo="text"
               placeholder="Digite seu nome"
               valor={pessoa.nome}
               aoAlterado={(evento) =>
                  alterarPessoa('nome', evento.target.value)
               }
            />
         </div>

         <div>
            <FormCampoEntrada
               label="Data de Nascimento"
               tipo="date"
               placeholder="Digite sua data de nascimento"
               valor={pessoa.dataDeNascimento}
               aoAlterado={(evento) =>
                  alterarPessoa('dataDeNascimento', evento.target.value)
               }
            />
         </div>

         <div>
            <FormCampoEntrada
               label="CPF"
               tipo="text"
               placeholder="Digite seu CPF"
               valor={pessoa.cpf}
               aoAlterado={(evento) =>
                  alterarPessoa('cpf', evento.target.value)
               }
            />
         </div>

         <div className="form-uma-coluna tabela-enderecos">
            {enderecos.length > 0 && (
               <TabelaEnderecos enderecos={enderecos} />
            )}
         </div>

         {exibirBotaoAdicionarEndereco && enderecos.length < 4 && (

            <div>
               <button
                  type="button"
                  onClick={() => {
                     setExibirCampoCep(true)
                     setExibirBotaoAdicionarEndereco(false)
                  }}
               >
                  Novo Endereço

               </button>
            </div>
         )}

         <div className="form-uma-coluna">
            <FormEndereco
               aoAdicionarEndereco={adicionarEndereco}
               exibirEndereco={exibirEndereco}
               setExibirEndereco={setExibirEndereco}
               exibirCampoCep={exibirCampoCep}
               setExibirCampoCep={setExibirCampoCep}
               exibirBotaoAdicionarEndereco={exibirBotaoAdicionarEndereco}
               setExibirBotaoAdicionarEndereco={setExibirBotaoAdicionarEndereco}
            />
         </div>

         {enderecos.length > 0 && !exibirEndereco && !exibirCampoCep && (

            <div className="form-uma-coluna">
               <button className="botao-submit" type="submit">
                  Cadastrar pessoa
               </button>
            </div>
         )}
      </form>
   )
}