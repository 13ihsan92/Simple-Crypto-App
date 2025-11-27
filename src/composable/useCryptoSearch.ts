import { ref, computed, Ref } from 'vue';
import { CoinData } from '@/type/interface'; 
import { useCoinData } from '@/composable/fetchCoinData'; // Sesuaikan path jika berbeda
import { ObjectRawData } from '@/type/interface'; // Diperlukan untuk typing

const DEBOUNCE_TIME = 300; // Waktu tunda (ms) sebelum memulai filter

export function useCryptoSearch() {
    const { coinData, fetchCoinData } = useCoinData();
    
    const searchQuery = ref('');
    const debouncedQuery = ref('');
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const updateSearchQuery = (query: string) => {
        searchQuery.value = query;

        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }

        debounceTimer = setTimeout(() => {
            debouncedQuery.value = query;
        }, DEBOUNCE_TIME);
    };

    const filteredCryptos = computed(() => {
        const query = debouncedQuery.value.trim().toLowerCase();
        const dataArray = coinData.value.data || []; // Amankan agar selalu array

        if (!query) {
            return dataArray;
        }

        return dataArray.filter((item: CoinData) => {
            const symbol = item.symbol ?? '';
            const name = item.name ?? '';
            const rankString = item.rank ? item.rank.toString() : ''; // Rank harus number

            return (
                symbol.toLowerCase().includes(query) ||
                name.toLowerCase().includes(query) || 
                rankString.includes(query)
            );
        });
    });

    return {
        fetchCoinData,
        searchQuery,              
        updateSearchQuery,        
        filteredCryptos,
        coinData, // Dikembalikan untuk cek status loading/error
    };
}
