

<script lang="ts">
  import Card from "./card.svelte";
  import type { ICardData } from "./types";
  interface IData {
    card:ICardData[]
  }
 

  const getData = async ():Promise<ICardData[]> => {
    const res = await fetch('/api/specialOffers.json');

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data:IData = await res.json();
    return data.card;
  }
  


</script>




 <section class="section-special-offers">
    <div class="wrapper-special-offers">
      <h2 class="header-special-offers">Special offers</h2>
      <p class="description-special-offers">Four homes at 7% off the list price until 31 December.</p>
    </div>
    {#await getData()}
      <p>Загрузка</p>
    {:then card} 
    <div class="cards-special-offers">
      {#each card as item }
        <Card {...item}/>
      {/each}
      
   
    </div>
    {:catch error}
    <p>Ошибка :{error.message}</p>

    {/await}
      
  

  </section>



  <style>

    .section-special-offers {
      font-size: 18px;  
      padding: 8.8889em 1.7778em;

      @media (max-width:1280px) {
        font-size: 14px;
      }
    }

    .wrapper-special-offers {
        display: flex;
        justify-content: space-between;
        margin-bottom: 3.5556em;
    }

    .header-special-offers {
      font-size: 3.3556em;
      line-height: 95%;
      color: var(--field-1-in);
      font-weight: 400;
    }

    .description-special-offers {
      font-size: 1.33em;
      line-height: 135%;
      color: var(--field-1-in);
      font-weight: 400;
      max-width: 420px;
      padding-right:1.8333em;
    }

    .cards-special-offers {
      display: flex;
      justify-content: space-between;
      gap: 1.333em;
    }

    

  </style>