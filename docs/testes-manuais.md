 Sistema de cadastros do Hotel, objetivo do projeto é testar suas funcionalidades. Foco principal em testes de API (fluxo de dados dentro do sistema).  

Projeto dividido em duas fases, fase de testes manuais e testes de regressão.  

 

Os testes foram requisitados para garantir melhor experiência dos clientes e funcionários do hotel, garantir qualidade e funcionalidades do sistema.  

 

Autenticação: Após a criação de token poderá seguir com Alteração e Exclusão de reservas 

Testes com dados válidos  

Testes com dados incompletos  

Testes com dados inválidos  

Testes de autenticação  

 

Na primeira fase testes manuais para identificação de possíveis problemas. Após validação completa de todos os pontos encerra a primeira fase.  

Segunda fase inicia com automação de testes para testes regressivo, e finaliza com automação já pronta em pipeline.  

 

Postman → testes manuais  

Cypress → automação  

 

 

 

 

 

 

Casos de Teste de Sistema de Cadastro Hotel 

  

CT001 Autenticação de administrador com sucesso 

 

Pré-condições 

API disponível 

Endpoint /auth acessível  

URL: https://restful-booker.herokuapp.com/auth 

Passo a passo 

Enviar uma requisição POST para o endpoint 

Informar no Body credenciais válidas de administrador 

"username": "admin",    

"password": "password123" 

Resultado esperado 

Status code 200 

Retorno de um token de autenticação válido 

Resultado encontrado 

Status code 200 

Token retornado com sucesso 	 

    		"token": "5d370e16f4162ec" 

Suíte de Teste 

Validação de Administrador 

Ambiente de teste 

Postman 

Status 

Passou 

 

CT002 Autenticação com username vazio 

 

Pré-condições 

API disponível 

Endpoint /auth acessível  

URL: https://restful-booker.herokuapp.com/auth 

Passo a passo 

Enviar uma requisição POST para o endpoint 

Informar no Body credenciais  

"username": "",    

"password": "password123" 

Resultado esperado 

Status code indicando falha de autenticação 

Token não deve ser retornado 

Resultado encontrado 

Status code indicando falha de autenticação 

Token não retornado 

    		"reason": "Bad credentials" 

Suíte de Teste 

Validação de Administrador 

Ambiente de teste 

Postman 

Status 

Passou 

 

CT003 Autenticação com password vazio 

 

Pré-condições 

API disponível 

Endpoint /auth acessível  

URL: https://restful-booker.herokuapp.com/auth 

Passo a passo 

Enviar uma requisição POST para o endpoint 

Informar no Body credenciais  

"username": "admin",    

"password": "" 

Resultado esperado 

Status code indicando falha de autenticação 

Token não deve ser retornado 

Resultado encontrado 

Status code indicando falha de autenticação 

Token não retornado 

    		"reason": "Bad credentials" 

Suíte de Teste 

Validação de Administrador 

Ambiente de teste 

Postman 

Status 

Passou 

 

 

  

CT004 Autenticação com username e password vazios 

 

Pré-condições 

API disponível 

Endpoint /auth acessível  

URL: https://restful-booker.herokuapp.com/auth 

Passo a passo 

Enviar uma requisição POST para o endpoint 

Informar no Body credenciais  

"username": "",    

"password": "" 

Resultado esperado 

Status code indicando falha de autenticação 

Token não deve ser retornado 

Resultado encontrado 

Status code indicando falha de autenticação 

Token não retornado 

    		"reason": "Bad credentials" 

Suíte de Teste 

Validação de Administrador 

Ambiente de teste 

Postman 

Status 

Passou  

 

CT005 Buscar todas as reservas 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Não é necessária autenticação de Administrador  

URL : https://restful-booker.herokuapp.com/booking 

Passo a passo 

Enviar uma requisição GET para endpoint /booking 

Resultado esperado 

Status code 200 

Retorno de lista de reservas cadastradas 

Resultado encontrado 

Status code 200 

Lista de reservas retornada com sucesso	 

Suíte de Teste 

Busca de Reservas 

Ambiente de teste 

Postman 

Status 

Passou 

  

CT006 Buscar reserva por ID 

 

Pré-condições 

API disponível 

Endpoint /booking/id acessível  

URL: https://restful-booker.herokuapp.com/booking/4 

Passo a passo 

Enviar uma requisição GET para endpoint /booking/4 

Resultado esperado 

Status code 200 

Retorno dos dados da reserva correspondente ao ID informado 

Resultado encontrado 

Status code 200 

Dados da reserva retornados com sucesso 

"firstname": "Sally", 

    			"lastname": "Jackson", 

    			"totalprice": 206, 

    			"depositpaid": false, 

    			"bookingdates": { 

        			"checkin": "2018-01-24", 

        			"checkout": "2025-04-28" 

    			}, 

    			"additionalneeds": "Breakfast" 

 

Suíte de Teste 

Busca de Reservas 

Ambiente de teste 

Postman 

Status 

Passou 

 

CT007 Criação de reserva 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Não é necessária autenticação de Administrador  

URL: https://restful-booker.herokuapp.com/booking 

Passo a passo 

Enviar uma requisição POST para endpoint /booking 

Informar no Body um payload válido para criação da reserva 

Resultado esperado 

Status code 200 

Retorno de reserva cadastrada 

Retorno de bookingrid 

Resultado encontrado 

Status code 500 – Internal Server Error 

Suíte de Teste 

Criação de Reservas 

Ambiente de teste 

Postman 

Status 

Bloqueado 

 

CT008 Criação de reserva com campo obrigatório ausente 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Não é necessária autenticação de Administrador  

URL : https://restful-booker.herokuapp.com/booking 

Passo a passo 

Enviar uma requisição POST  para endpoint /booking 

Informar no Body um payload sem lastname 

Resultado esperado 

Status code 403 - Forbiden 

Resultado encontrado 

Status code 500 – Internal Server Error 

Suíte de Teste 

Criação de Reservas 

Ambiente de teste 

Postman 

Status 

Bloqueado 

 

CT009 Criação de reserva com tipo de dado incorreto 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Não é necessária autenticação de Administrador  

URL: https://restful-booker.herokuapp.com/booking 

Passo a passo 

Enviar uma requisição POST para endpoint /booking 

Informar no Body um payload com depositpaid como string 

Resultado esperado 

Status code 403 - Forbiden 

Resultado encontrado 

Status code 500 – Internal Server Error 

Suíte de Teste 

Criação de Reservas 

Ambiente de teste 

Postman 

Status 

Bloqueado 

 

CT010 Alteração de reserva 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Necessaria autenticação de Administrador  

URL: https://restful-booker.herokuapp.com/booking 

Passo a passo 

Enviar uma requisição POST para endpoint /booking  

Informar um token de administrador válido 

Informar no Body um payload com depositpaid como string 

Resultado esperado 

Status code 200 

Retorno de reserva cadastrada 

Retorno de bookingrid 

Resultado encontrado 

Retorno de bookingrid 

Suíte de Teste 

Alteração de Reservas 

Ambiente de teste 

Postman 

Status 

Passou 

 

CT011 Exclusão de reserva  

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Necessaria autenticação de Administrador  

URL: https://restful-booker.herokuapp.com/booking/id 

Passo a passo 

Enviar uma requisição DEL para endpoint /booking /4 

Informar um token de administrador válido 

Resultado esperado 

Status code 200 

Resultado encontrado 

201 Created 

Suíte de Teste 

Deletar Reserva 

Ambiente de teste 

Postman 

Status 

Passou 

 

CT012 Exclusão de reserva sem ID 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Necessaria autenticação de Administrador  

URL: https://restful-booker.herokuapp.com/booking/ 

Passo a passo 

Enviar uma requisição DEL sem ID para endpoint /booking / 

Informar um token de administrador válido 

Resultado esperado 

Status code 404 Not Found 

Resultado encontrado 

404 Not Found 

Suíte de Teste 

Deletar Reserva 

Ambiente de teste 

Postman 

Status 

Passou 

 

CT013 Exclusão de reserva com ID inválido 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Necessaria autenticação de Administrador  

URL: https://restful-booker.herokuapp.com/booking/id 

Passo a passo 

Enviar uma requisição DEL para endpoint /booking /999999 

Informar um token de administrador válido 

Resultado esperado 

Status code 404 Not Found 

Resultado encontrado 

404 Not Found 

Suíte de Teste 

Deletar Reserva 

Ambiente de teste 

Postman 

Status 

Passou 

 

CT014 Exclusão de reserva sem token 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Sem autenticação de Administrador  

URL: https://restful-booker.herokuapp.com/booking/id 

Passo a passo 

Enviar uma requisição DEL para endpoint /booking /5 

Resultado esperado 

Status code 404 Not Found 

Resultado encontrado 

404 Not Found 

Suíte de Teste 

Deletar Reserva 

Ambiente de teste 

Postman 

Status 

Passou 

 

CT015 Exclusão de reserva com token inválido 

 

Pré-condições 

API disponível 

Endpoint /booking acessível 

Necessaria autenticação de Administrador  

URL: https://restful-booker.herokuapp.com/booking/6 

Passo a passo 

Enviar uma requisição DEL sem ID para endpoint /booking / 

Informar um token de administrador inválido 

Resultado esperado 

Status code 404 Not Found 

Resultado encontrado 

404 Not Found 

Suíte de Teste 

Deletar Reserva 

Ambiente de teste 

Postman 

Status 

Passou 

 

 

 

 

 

Fase de testes manuais concluída permitindo validar os principais fluxos da API e identificar instabilidades no ambiente de testes. Parte dos cenários não pode ser executados por erros internos do servidor, sendo classificados como bloqueados. 

  

Aprovados: 

CT001 

CT002 

CT003 

CT004 

CT005 

CT006 

CT010 

CT011 

CT012 

CT013 

CT014 

CT015 

  

Bloqueados: 

CT007 

CT008 

CT009 

 

 

 