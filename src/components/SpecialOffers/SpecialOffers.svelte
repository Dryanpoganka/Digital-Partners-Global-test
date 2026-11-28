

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
        @media (max-width:860px) {
        font-size: 18px;
      }
      @media (max-width:660px) {
        font-size: 14px;
      }
      @media (max-width:540px) {
        font-size: 12px;
      }
      @media (max-width:500px) {
        font-size: 18px;
        padding:5.3333em 0.8889em;
      }
    }

    .wrapper-special-offers {
        display: flex;
        justify-content: space-between;
        margin-bottom: 3.5556em;
        @media (max-width:768px) {
          flex-direction: column;
          gap: 0.8889em;
          margin-bottom: 2.6667em;
        }

    }

    .header-special-offers {
      font-size: 3.3556em;
      line-height: 95%;
      color: var(--field-1-in);
      font-weight: 400;

      @media (max-width:500px) {
        font-size: 1.8889em;
      }
    }

    .description-special-offers {
      font-size: 1.33em;
      line-height: 135%;
      color: var(--field-1-in);
      font-weight: 400;
      max-width: 420px;
      padding-right:1.8333em;

      @media (max-width:500px) {
        font-size: 1.1111em;
        padding-right: 0;
      }
     
    }

    .cards-special-offers {
      display: flex;
      justify-content: space-between;
      gap: 1.333em;
       @media (max-width: 860px) {
      flex-wrap: wrap;
        gap:  2.6667em 1.3333em ;
    }


  @media (max-width: 500px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    margin-inline: -1.7778em;
    padding-inline: 1.7778em;
    scroll-padding-inline: 1.7778em;

    &::-webkit-scrollbar { display: none; }
  }

    > :global(*) {
      flex: 1 1 0;
      min-width: 0;

      @media (max-width: 860px) {
        flex: 0 0 calc((100% - 1.3333em) / 2);
      }

         @media (max-width: 500px) {
    flex: 0 0 15.5556em; /* 280px при 18px */
    max-width: none;
    scroll-snap-align: start;
    }
    }

  

  
    }

    

  </style>