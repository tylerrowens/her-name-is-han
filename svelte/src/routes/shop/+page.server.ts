import { client } from '$lib/sanity/client';
import { shopifyFetch } from '$lib/server/shopify';
import { NEWSLETTER_CARD_QUERY } from '$lib/sanity/queries';
import type { CollectionProductsResponse } from '$lib/types/shopify';

export async function load() {
	const query = `
    query CollectionProducts {
	collection(id: "gid://shopify/Collection/488830959873") {
		id
		title
		handle
		products(first: 10) {
			edges {
				node {
					id
          availableForSale
					title
					handle
          description
          featuredImage {
          url
          }
          images(first: 2) {
            nodes {
              url
              altText
            }
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                availableForSale

                price {
                amount
                currencyCode
                }

               image{
               url
               }

                  
                selectedOptions{
                  name
                  value
                }
                
              }
            }
          }
				}
			}
		}
	}
}
    `;

	const data = (await shopifyFetch(query)) as CollectionProductsResponse;
  const homepage = await client.fetch(NEWSLETTER_CARD_QUERY);

	return {
		collection: data.collection,
		products: data.collection.products.edges.map((edge) => edge.node),
    heroPlaybackId: homepage?.heroVideo?.asset?.playbackId ?? null
	};
}
