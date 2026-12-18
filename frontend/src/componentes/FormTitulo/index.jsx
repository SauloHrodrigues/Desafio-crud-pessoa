import './formTitulo.estilos.css'

export function FormTitulo({children}) {
   return (
      <h1 className="titulo-formulario">
         {children}
      </h1>
   )
}