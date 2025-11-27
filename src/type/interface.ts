export interface ObjectRawData {
  state:ObjectState,
  data:CoinData[]
}

export interface CoinData {
  rank:number|null,
  priceUSD:number|null,
  symbol:string|null
}

export interface ThisObjectData {
  thisRank: number,
  thisName: string,
  thisPrice:number
}

export interface ObjectState {
  fetchResult:"Success"|"Failed"|"Loading",
  errorMesg?: string
}

export interface ResData {
  data: {
    rank: number,
    price_usd: number,
    symbol: string
  }
}

export type rescode = number;
export type res = Response;
