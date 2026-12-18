package com.desafio_pessoas02.Pessoa02.web.dtos;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Objeto para receber um novo endereço.")
public record EnderecoRequest(

        @Schema(description = "Nome da rua ou avenida.", example = "Avenida rio sul")
        @NotBlank(message = "A rua do endereço é campo de preenchimento obrigatório.")
        String rua,

        @Schema(description = "Número.", example = "55")
        @NotBlank(message = "O número do endereço é campo de preenchimento obrigatório.")
        String numero,

        @Schema(description = "Nome do bairro", example = "Leblon")
        @NotBlank(message = "A bairro do endereço é campo de preenchimento obrigatório.")
        String bairro,

        @Schema(description = "Nome da cidade", example = "Niterói")
        @NotBlank(message = "A cidade do endereço é campo de preenchimento obrigatório.")
        String cidade,

        @Schema(description = "Nome do Estado", example = "Rio de Janeiro")
        @NotBlank(message = "A bairro do endereço é campo de preenchimento obrigatório.")
        String estado,

        @Schema(description = "CEP", example = "13091610")
        @NotBlank(message = "O CEP do endereço é campo de preenchimento obrigatório.")
        String cep,

        @Schema(description = "Esse endereço é o principal?", example = "true ou false")
        @NotNull(message = "Informe se o endereço é o principal.")
        Boolean enderecoPrincipal
) {
}
