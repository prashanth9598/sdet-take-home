export interface PositionResponse {
  symbol: string;
  quantity: number;
  costBasis: number;
  currentPrice: number;
  marketValue: number;
  pnl: number;
}

export interface PortfolioResponse {
  id: number;
  name: string;
  cashBalance: number;
  totalValue: number;
  totalPnl: number;
  positions: PositionResponse[];
}

export function stubPortfolios(
  portfolios: PortfolioResponse[],
  alias = "getPortfolios"
): string {
  cy.intercept("GET", "/api/portfolios", {
    statusCode: 200,
    body: portfolios,
  }).as(alias);

  return `@${alias}`;
}
