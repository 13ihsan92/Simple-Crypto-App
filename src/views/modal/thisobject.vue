<script setup lang="ts">
import { ThisObjectData } from "@/type/interface";
import { IonCard, IonCardContent } from "@ionic/vue";

const thisobject = defineProps<ThisObjectData>(); 
</script>

<template>
  <ion-card class="crypto-card">
    <ion-card-content class="crypto-content-layout">
        
      <div class="symbol-col">
        <strong class="symbol-value">{{ thisobject.thisName || 'N/A' }}</strong>
        <span class="name-value">Crypto</span> 
      </div>

      <div class="rank-col">
        <span class="rank-label">RANK</span>
        <strong class="rank-value">{{ thisobject.thisRank || 'N/A' }}</strong>
      </div>

      <div class="price-col">
        <span class="currency-label">$ USD</span>
        <strong class="price-value">{{ thisobject.thisPrice || 'N/A' }}</strong>
      </div>
        
    </ion-card-content>
  </ion-card>
</template>

<style scoped>
/* Tambahkan CSS Styling Anda di sini untuk tampilan 3 kolom (Flexbox) */

.crypto-card {
    margin: 0; 
    box-shadow: none; 
    border-radius: 0;
    border-bottom: 1px solid #ddd;
}

.crypto-content-layout {
    display: flex; 
    justify-content: space-between; 
    align-items: center; 
    padding: 10px 16px; 
}

.symbol-col {
    display: flex;
    flex-direction: column;
    flex-grow: 1; 
}
.symbol-value {
    font-size: 20px;
    font-weight: bold;
    color:# #333;
}
.name-value {
    font-size: 12px;
    color: #666;
}

.rank-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 15%; 
}
.rank-label {
    font-size: 10px;
    color: #888;
}
.rank-value {
    font-size: 18px;
    font-weight: 600;
}

.price-col {
    display: flex;
    flex-direction: column;
    align-items: flex-end; 
    width: 35%;
}
.price-value {
    font-size: 16px;
    font-weight: 700;
    color: #12b54d
}

.currency-label {
    font-size: 10px; /* Ukuran sangat kecil */
    font-weight: 500;
    margin-top: 2px; /* Sedikit jarak dari harga di atasnya */
    color: var(--ion-color-medium-shade, #b3b3b3); /* Warna abu-abu yang lebih lembut */
    text-transform: uppercase;
}
</style>
