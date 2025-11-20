# Controle de itinerário de viagem

Este repositório contém um modelo simples de planilha (formato CSV) para organizar informações de viagem em Excel ou Google Sheets. O arquivo `itinerario_viagem.csv` já está estruturado em seções comuns, bastando abrir e preencher os campos.

## Estrutura da planilha
- **Informações gerais**: nome da viagem, destino, datas e observações.
- **Dados de voo**: data, horário, origem, destino e número/localizador.
- **Hospedagem**: cidade, hotel/hostel, check-in, check-out e confirmação/contato.
- **Transporte interno**: detalhes de trens/ônibus/traslados, com origem, destino e reserva/assento.
- **Atividades**: agenda diária com horário, atividade, local e notas/reservas.
- **Checklist/Itens essenciais**: itens para levar, quantidade, situação (pendente/conferido) e comentários.

## Como usar no Excel ou Google Sheets
1. Abra o Excel ou Google Sheets e escolha **Importar** / **Abrir**.
2. Selecione o arquivo `itinerario_viagem.csv` e confirme a separação por vírgulas.
3. Ajuste a largura das colunas ou aplique filtros conforme desejar.
4. Preencha os campos vazios com as informações da sua viagem. As linhas repetidas em cada seção permitem adicionar vários voos, hotéis ou atividades.

## Observação sobre dependências
A criação de um arquivo `.xlsx` diretamente exigiria bibliotecas externas (como `openpyxl`), que não puderam ser instaladas neste ambiente offline. O formato CSV é compatível com Excel e Google Sheets e mantém todos os campos necessários para o controle do itinerário.
