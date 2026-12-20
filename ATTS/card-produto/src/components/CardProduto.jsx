import styled from 'styled-components';

const Card = styled.article`
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.12);
  }
`;

const ImagemWrapper = styled.div`
  position: relative;
  height: 190px;
  overflow: hidden;
  background-color: #f1f5f9;
`;

const ImagemProduto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const CategoriaBadge = styled.span`
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: rgba(15, 23, 42, 0.8);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 999px;
`;

const Conteudo = styled.div`
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

const Avaliacao = styled.span`
  font-size: 0.82rem;
  color: #f59e0b;
  font-weight: 600;
`;

const NomeProduto = styled.h2`
  margin: 0;
  font-size: 1.12rem;
  font-weight: 700;
  color: #0f172a;
`;

const DescricaoProduto = styled.p`
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.45;
  color: #64748b;
  flex: 1;
`;

const AreaPreco = styled.div`
  margin-top: 8px;
`;

const PrecoProduto = styled.p`
  margin: 0;
  font-size: 1.3rem;
  font-weight: 800;
  color: #0f172a;
`;

const Parcelamento = styled.span`
  font-size: 0.78rem;
  color: #64748b;
`;

const BotaoCarrinho = styled.button`
  margin-top: 12px;
  width: 100%;
  padding: 11px 16px;
  border: none;
  border-radius: 10px;
  font-size: 0.92rem;
  font-weight: 600;
  color: #ffffff;
  cursor: pointer;
  background-color: ${({ $adicionado }) =>
    $adicionado ? '#198754' : '#6c757d'};
  transition: background-color 0.2s ease, transform 0.15s ease, opacity 0.2s ease;

  &:hover {
    opacity: 0.92;
  }

  &:active {
    transform: scale(0.98);
  }
`;

export function CardProduto({
  nome,
  categoria,
  descricao,
  preco,
  parcelas,
  avaliacao,
  imagem,
  adicionado = false,
  onToggle,
}) {
  return (
    <Card>
      <ImagemWrapper>
        <ImagemProduto src={imagem} alt={nome} />
        <CategoriaBadge>{categoria}</CategoriaBadge>
      </ImagemWrapper>

      <Conteudo>
        <Avaliacao>★ {avaliacao}</Avaliacao>
        <NomeProduto>{nome}</NomeProduto>
        <DescricaoProduto>{descricao}</DescricaoProduto>

        <AreaPreco>
          <PrecoProduto>{preco}</PrecoProduto>
          <Parcelamento>{parcelas}</Parcelamento>
        </AreaPreco>

        <BotaoCarrinho
          type="button"
          $adicionado={adicionado}
          onClick={onToggle}
        >
          {adicionado ? '✓ Adicionado ao carrinho' : 'Adicionar ao carrinho'}
        </BotaoCarrinho>
      </Conteudo>
    </Card>
  );
}
