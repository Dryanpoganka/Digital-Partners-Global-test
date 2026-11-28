


<script lang="ts">
    import type {ICardData} from './types';
    interface Props extends ICardData { 

}

    const {img,imgAlt,floor,info,link,name,size,price, priceSale,rooms}:Props = $props();

</script>


<div class="special-offers-card-wrapper">

    <img class="special-offers-card-image" src={img.desktop} srcset="{img.mobile} 375w, {img.tablet} 768w" alt={imgAlt} />

    <div class="special-offers-card-info">
        <div>
            <span class="special-offers-card-small-text">{`${name}, floor ${floor}`}</span>
        </div>
        <div  >
            <span class="special-offers-card-lead-text">{`${rooms} bedrooms, ${size}`}</span>
        </div>
        <div >
            <span class="special-offers-card-small-text">
                {info}
            </span>
            </div>

        <div class="special-offers-price-wrapper">
            <span class="special-offers-card-lead-text">{`${price}`}</span>
            <span class="special-offers-card-small-text">{`${priceSale}`}</span>
        </div>
        <div class="special-offert-card-link-wrapper">
        <a class="special-offers-card-link" href={link}>Book a viewing</a>
        </div>
    </div>
</div>



<style>

    .special-offers-card-wrapper {
        /* max-height: 603px; */
        @media (max-width:860px) {
            max-width: 50%;
        }
         @media (max-width: 500px) {
    flex: 0 0 calc((100% - 1.3333em) * 0.75);
    max-width: none;
    scroll-snap-align: start;
  }
    }

    .special-offers-card-image {
        aspect-ratio: 326/408;

        @media (max-width:860px) {
            aspect-ratio: 340/408;
        }

        @media (max-width:500px) {
            aspect-ratio: 280/408;
        }
    }

    .special-offers-card-info {
        padding: 1.111em 0 0 0;
        display: flex;
        flex-direction: column;
        gap: 0.333em;
    }

    .special-offers-card-small-text {
        font-size: 0.7778em;
        font-weight: 400;
        line-height: 145%;
        color: var(--muted);
    }

    .special-offers-card-lead-text{
        font-size: 1.333em;
        font-weight: 400;
        line-height: 135%;
        color: var(--ink);

    }

    .special-offers-price-wrapper {
        display: flex;
        align-items: baseline;
        gap: 0.6667em;
    }

    .special-offert-card-link-wrapper {
        height: 2em;
        display: flex;
        align-items: end;
    }

    .special-offers-card-link {
        position: relative;
        font-size: 0.9444em;
        line-height: 120%;
        font-weight: 500;
        color: var(--ink);
        &::after {
            content: "";
            position: absolute;
            display: block;
            width: 91%;
            height: 1px;
            background: var(--ink);
            bottom: 0.2222em;
            left: 0;
        }
    }

</style>