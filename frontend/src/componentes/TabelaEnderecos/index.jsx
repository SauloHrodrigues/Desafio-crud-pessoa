import './tabelaEnderecos.estilos.css';

export function TabelaEnderecos({ enderecos }) {
   return (
      <div className="tabela-enderecos-container">
         <table className="tabela-enderecos">
            <caption>Endereços cadastrados</caption>
            <thead>
               <tr>
                  <th>CEP</th>
                  <th>Rua</th>
                  <th>Número</th>
                  <th>Bairro</th>
                  <th>Cidade</th>
                  <th>Estado</th>
                  <th>Principal</th>
               </tr>
            </thead>
            <tbody>
               {enderecos.map((endereco, index) => (
                  <tr key={index}>
                     <td>{endereco.cep}</td>
                     <td>{endereco.rua}</td>
                     <td>{endereco.numero}</td>
                     <td>{endereco.bairro}</td>
                     <td>{endereco.cidade}</td>
                     <td>{endereco.estado}</td>
                     <td>{endereco.enderecoPrincipal ? 'Sim' : ''}</td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
   );
}