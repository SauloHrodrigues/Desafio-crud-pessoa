import './formLabel.estilos.css'

export function FormLabel({ children }) {
   return (
      <label className="form-label">
         {children}
      </label>
   )
}