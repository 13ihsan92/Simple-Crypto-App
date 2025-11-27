import { readonly, ref, Ref } from "vue";
import { loadingController } from "@ionic/vue";
import { ObjectRawData, ObjectState, ThisObjectData, 
  CoinData, rescode, res, ResData 
} from "@/type/interface";

const url = new URL('https://api.coinlore.net/api/tickers/');
const objectRawData:Ref<ObjectRawData> = ref({
  state: {
    fetchResult: "Loading"    
  },
  data: []
});

/**
 * fetch data function
 */

async function fetchCoinData() {
  objectRawData.value.state.errorMesg = undefined; //bersih bersih
  objectRawData.value.state.fetchResult = "Loading"; //bersih bersih
  let loading: HTMLIonLoadingElement | null = null;

  try {
    loading = await loadingController.create({
      message: 'Memuat data cryptocurrency...', 
      spinner: 'crescent'
    });

    await loading.present();
    const res = await fetch(url);
    const rescode = res.status;

    if (res.ok) {    
      objectRawData.value.state.fetchResult = "Success";
      const resData:ResData = await res.json();

      if (Array.isArray(resData.data)) {
        const mappedCoin:CoinData[] = resData.data.map((item:any) => {
          return {
            rank: item.rank,
            symbol: item.symbol,
            name: item.name,
            priceUSD: parseFloat(item.price_usd)
          };
        });

        objectRawData.value.data = mappedCoin;

      } else {
        objectRawData.value.state.fetchResult = "Failed";
        objectRawData.value.state.errorMesg = 'API Error: Data Is Not Array';
        throw new Error(objectRawData.value.state.errorMesg);
      };
            
      // show table

    } else {
      objectRawData.value.state.fetchResult = "Failed";
      objectRawData.value.state.errorMesg = `API Error: Server responded with status (${rescode})`;
      objectRawData.value.data = []
      throw new Error(objectRawData.value.state.errorMesg);
      // popup error  
    };
  } catch (error:any) {
    objectRawData.value.state.fetchResult = "Failed";
    objectRawData.value.state.errorMesg = error.message || 'Application Unknown Error';
    console.error('Fetch Error:', error);
  
  } finally {
    if (loading) {
      await loading.dismiss();
    };
  }
}

export function useCoinData() {
  return {
    coinData:readonly(objectRawData),
    fetchCoinData
  }
}
