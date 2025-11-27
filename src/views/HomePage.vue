<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Crypto App</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-toolbar>
      <ion-searchbar 
        :value="searchQuery" 
        @ionInput="e => updateSearchQuery(e.target.value as string)"
        placeholder="Cari Symbol, Rank, atau Nama..."
      />
    </ion-toolbar>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Crypto App</ion-title>
        </ion-toolbar>
      </ion-header>

      <div v-if="coinData.state.fetchResult === 'Loading'">
        <p class="ion-padding">Memuat data...</p>
      </div>

      <div v-else-if="coinData.state.fetchResult === 'Failed'">
        <p class="ion-padding">Gagal memuat: {{ coinData.state.errorMesg }}</p>
      </div>

      <div v-else class="crypto-list">  
          
        <CryptoCard 
          v-for="item in filteredCryptos" 
          :key="item.rank"   
          :this-rank="item.rank"
          :this-name="item.symbol"
          :this-price="item.priceUSD"
        />
        
        <!--  
        <div v-if="filteredCryptos.length === 0 && searchQuery.length > 0">
          <p class="ion-padding">Data "{{ searchQuery }}" tidak ditemukan.</p>
        </div>
        -->

      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonSearchbar, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/vue';
// import { useCoinData } from "@/composable/fetchCoinData";
import CryptoCard from "@/views/modal/thisobject.vue";
import { useCryptoSearch } from "@/composable/useCryptoSearch";
import { onMounted } from 'vue';

/*
const {
  coinData,
  fetchCoinData
} = useCoinData();
*/ 

const { 
    searchQuery, 
    updateSearchQuery, 
    filteredCryptos, 
    fetchCoinData, 
    coinData
} = useCryptoSearch();

onMounted(() => {
  fetchCoinData();
});
</script>

<style scoped>
</style>
