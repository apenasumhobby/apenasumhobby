-- Piloto: Vision Board (09/01/2027). 7 e 12 vagas já reservadas antes do sistema.
with o as (
  insert into public.oficinas (slug, titulo, descricao, data, local, inclui, preco_novo, preco_volta, link_cartao_novo, link_cartao_volta, publicada)
  values ('vision-board', 'Vision Board 2027', 'Recortar, colar e colocar no papel o que você quer para o ano, sem pressa e sem precisar saber fazer.',
    '2027-01-09', 'Luzeiros Cultura e Arte: Av. Eduardo Ribeiro, 654, 6º andar, Manaus',
    array['Kits individuais e de uso coletivo','Momento com psicóloga','Voucher de R$ 30 para alimentação'], 13000, 11000,
    'https://link.infinitepay.io/souza-acsa-q59/VC1D-4sa78S3SEl-130,00',
    'https://link.infinitepay.io/souza-acsa-q59/VC1D-6bQEWSfeHf-110,00', true)
  returning id)
insert into public.turnos (oficina_id, inicio, fim, vagas, vagas_fora)
select o.id, v.i::time, v.f::time, 15, v.fora from o, (values ('09:00','12:00',7), ('14:00','17:00',12)) v(i,f,fora);
