import { FormCampoEntrada } from '../FormCampoEntrada'
import { FormLabel } from '../FormLabel'
import './formEndereco.estilos.css'
import { useState, useRef, useEffect } from 'react'

export function FormEndereco({
   aoAdicionarEndereco,
   exibirEndereco,
   setExibirEndereco,
   exibirCampoCep,
   setExibirCampoCep,
   setExibirBotaoAdicionarEndereco
}) {

   const cepRef = useRef(null)
   const numRef = useRef(null)
   const ruaRef = useRef(null)

   const [endereco, setEndereco] = useState({
      cep: '',
      rua: '',
      numero: '',
      bairro: '',
      cidade: '',
      estado: '',
      enderecoPrincipal: false
   })

   function limparCampos() {
      setEndereco({
         cep: '',
         rua: '',
         numero: '',
         bairro: '',
         cidade: '',
         estado: '',
         enderecoPrincipal: false
      })
   }


   function receberCep(evento) {
      const cepDigitado = evento.target.value
      setEndereco({
         ...endereco,
         cep: cepDigitado
      })

      if (cepDigitado.length === 8) {
         fetch(`https://viacep.com.br/ws/${cepDigitado}/json/`)
            .then((res) => res.json())
            .then((data) => {
               console.log('logradouro:', data.logradouro)
               setEndereco((enderecoAnterior) => ({
                  ...enderecoAnterior,
                  rua: data.logradouro ?? '',
                  bairro: data.bairro ?? '',
                  cidade: data.localidade ?? '',
                  estado: data.uf ?? ''
               }))
               setExibirEndereco(true)
            })
      }
   }

   function alterarEndereco(campo, valor) {
      setEndereco((enderecoAnterior) => ({
         ...enderecoAnterior,
         [campo]: valor
      }))
   }

   useEffect(() => {
      if (exibirEndereco) {
         if (ruaRef.current?.value) {
            numRef.current?.focus()
         } else {
            ruaRef.current?.focus()
         }
      }
   }, [exibirEndereco])

   return (
      <section className="form-endereco">

         {exibirEndereco && (
            <>
               <div className="form-uma-coluna">
                  <FormCampoEntrada
                     label="Rua"
                     tipo="text"
                     placeholder="Digite o nome da rua"
                     valor={endereco.rua}
                     referencia={ruaRef}
                     aoAlterado={(evento) =>
                        alterarEndereco('rua', evento.target.value)}
                  />
               </div>

               <div>
                  <FormCampoEntrada
                     label="Número"
                     tipo="text"
                     placeholder="Digite o número da residência"
                     valor={endereco.numero}
                     referencia={numRef}
                     aoAlterado={(evento) =>
                        alterarEndereco('numero', evento.target.value)
                     }
                  />
               </div>
               <div>
                  <FormCampoEntrada
                     label="Bairro"
                     tipo="text"
                     placeholder="Digite o nome do bairro"
                     valor={endereco.bairro}
                     aoAlterado={(evento) =>
                        alterarEndereco('bairro', evento.target.value)}
                  />
               </div>

               <div>
                  <FormCampoEntrada
                     label="Cidade"
                     tipo="text"
                     placeholder="Digite o nome da cidade"
                     valor={endereco.cidade}
                     aoAlterado={(evento) =>
                        alterarEndereco('cidade', evento.target.value)}
                  />
               </div>
               <div>
                  <FormCampoEntrada
                     label="Estado"
                     tipo="text"
                     placeholder="Digite o nome do estado"
                     valor={endereco.estado}
                     aoAlterado={(evento) =>
                        alterarEndereco('estado', evento.target.value)}
                  />
               </div>

            </>
         )}

         {exibirCampoCep && (
            <div>
               <FormCampoEntrada
                  label="CEP"
                  tipo="text"
                  placeholder="Digite seu CEP"
                  valor={endereco.cep}
                  aoAlterado={receberCep}
                  referencia={cepRef}
               />
            </div>
         )}

         {exibirEndereco && (
            <>
               <div className="endereco-principal">
                  <FormLabel>
                     <input
                        type="checkbox"
                        checked={endereco.enderecoPrincipal}
                        onChange={(evento) =>
                           alterarEndereco(
                              'enderecoPrincipal',
                              evento.target.checked
                           )
                        }
                     />
                     Endereço principal
                  </FormLabel>
               </div>


               <button
                  type="button"
                  className="botao-adicionar-endereco form-uma-coluna"
                  onClick={() => {
                     aoAdicionarEndereco(endereco)
                     setExibirEndereco(false)
                     limparCampos()
                     cepRef.current?.focus()
                     setExibirCampoCep(false)
                     setExibirBotaoAdicionarEndereco(true)
                  }}
               >
                  Salvar endereço
               </button>

            </>

         )
         }

      </section>
   )

}