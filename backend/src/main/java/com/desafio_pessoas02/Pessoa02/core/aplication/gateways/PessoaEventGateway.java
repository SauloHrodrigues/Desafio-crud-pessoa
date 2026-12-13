package com.desafio_pessoas02.Pessoa02.core.aplication.gateways;

import com.desafio_pessoas02.Pessoa02.core.domain.evento.PessoaEvent;

public interface PessoaEventGateway {

    void publicar(PessoaEvent evento);
}
