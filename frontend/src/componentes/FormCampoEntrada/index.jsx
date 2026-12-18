import { FormLabel } from '../FormLabel'
import './formCampoEntrada.estilos.css'

export function FormCampoEntrada({label, tipo, placeholder, valor, aoAlterado, referencia}) {
   return (
      <div className="campo-entrada">
         <FormLabel>{label}</FormLabel>
         <input
            type={tipo}
            placeholder={placeholder}
            value={valor}
            onChange={aoAlterado}
              ref={referencia}
         />
      </div>
   )
}