package com.desafio_pessoas02.Pessoa02.core.aplication.gateways;

import com.desafio_pessoas02.Pessoa02.core.aplication.paginacao.Pagina;
import com.desafio_pessoas02.Pessoa02.core.domain.entity.Pessoa;

public interface PessoaGateway {

    Pessoa criarPessoa(Pessoa pessoa);
    Pagina<Pessoa> listarPessoas(int pagina, int tamanho);
    Pessoa buscarPessoa(Long id);
    void apagarPessoa(Pessoa pessoa);
    Pessoa atualizarPessoa(Pessoa pessoa, Pessoa atualizacoes);
    Pessoa salvar(Pessoa pessoa);
}
