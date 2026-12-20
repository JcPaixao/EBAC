import { useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import { CardProduto } from './components/CardProduto';

const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%);
    color: #0f172a;
    min-height: 100vh;
  }
`;

const Header = styled.header`
  background-color: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  padding: 20px;
`;

const HeaderInner = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const Marca = styled.div`
  display: flex;
  flex-direction: column;
`;

const Titulo = styled.h1`
  margin: 0;
  font-size: 1.55rem;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.02em;
`;

const Subtitulo = styled.p`
  margin: 4px 0 0;
  font-size: 0.9rem;
  color: #64748b;
`;

const ContadorBadge = styled.div`
  background-color: ${({ $temItens }) => ($temItens ? '#198754' : '#6c757d')};
  color: #ffffff;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 600;
  transition: background-color 0.2s ease;
`;

const Container = styled.main`
  max-width: 1120px;
  margin: 0 auto;
  padding: 36px 20px 60px;
`;

const GridProdutos = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
  gap: 24px;
`;

const Rodape = styled.footer`
  text-align: center;
  padding: 20px;
  color: #64748b;
  font-size: 0.85rem;
`;

const PRODUTOS = [
  {
    id: 1,
    nome: 'Teclado Mecânico RGB',
    categoria: 'Periféricos',
    descricao: 'Switches táteis silenciosos, estrutura em alumínio e cabo removível.',
    preco: 'R$ 249,90',
    parcelas: 'ou 3x de R$ 83,30 sem juros',
    avaliacao: '4.9',
    imagem: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 2,
    nome: 'Mouse Wireless Pro',
    categoria: 'Periféricos',
    descricao: 'Sensor óptico de alta precisão com bateria de até 60 horas de uso.',
    preco: 'R$ 129,90',
    parcelas: 'ou 2x de R$ 64,95 sem juros',
    avaliacao: '4.8',
    imagem: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 3,
    nome: 'Headset Studio Surround',
    categoria: 'Áudio',
    descricao: 'Áudio imersivo com almofadas macias e microfone com redução de ruído.',
    preco: 'R$ 199,90',
    parcelas: 'ou 3x de R$ 66,63 sem juros',
    avaliacao: '4.7',
    imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 4,
    nome: 'Monitor Ultrawide 29"',
    categoria: 'Monitores',
    descricao: 'Painel IPS Full HD com mais espaço lateral para produtividade e jogos.',
    preco: 'R$ 1.199,00',
    parcelas: 'ou 10x de R$ 119,90 sem juros',
    avaliacao: '4.9',
    imagem: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=80',
  },
];

export function App() {
  const [adicionados, setAdicionados] = useState({ 1: true });

  const totalAdicionados = Object.values(adicionados).filter(Boolean).length;

  const alternarAdicionado = (id) => {
    setAdicionados((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <GlobalStyle />
      <Header>
        <HeaderInner>
          <Marca>
            <Titulo>TechStore</Titulo>
            <Subtitulo>
              Vitrine de produtos estilizada com Styled Components
            </Subtitulo>
          </Marca>

          <ContadorBadge $temItens={totalAdicionados > 0}>
            {totalAdicionados}{' '}
            {totalAdicionados === 1 ? 'item adicionado' : 'itens adicionados'}
          </ContadorBadge>
        </HeaderInner>
      </Header>

      <Container>
        <GridProdutos>
          {PRODUTOS.map((produto) => (
            <CardProduto
              key={produto.id}
              nome={produto.nome}
              categoria={produto.categoria}
              descricao={produto.descricao}
              preco={produto.preco}
              parcelas={produto.parcelas}
              avaliacao={produto.avaliacao}
              imagem={produto.imagem}
              adicionado={Boolean(adicionados[produto.id])}
              onToggle={() => alternarAdicionado(produto.id)}
            />
          ))}
        </GridProdutos>
      </Container>

      <Rodape>
        Clique no botão de cada card para alternar a prop adicionado entre #6c757d e #198754.
      </Rodape>
    </>
  );
}

export default App;
