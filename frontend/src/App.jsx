// import { useState } from 'react'
import './App.css'
import {FormCadastro} from './componentes/FormCadastro'


function App() {
   // const [count, setCount] = useState(0)

   return (
      <main className="container-principal">
         <header className="cabecalho">
            <h1>Cabeçalho</h1>
         </header>
         <FormCadastro/>
      </main>
   )
}

export default App
