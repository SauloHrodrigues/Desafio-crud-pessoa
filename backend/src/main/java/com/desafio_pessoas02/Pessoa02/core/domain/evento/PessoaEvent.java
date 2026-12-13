package com.desafio_pessoas02.Pessoa02.core.domain.evento;

public record PessoaEvent(
        Long pessoaId,
        String operacao,
        String descricao
) {
}
