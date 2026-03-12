import { algoliasearch } from "algoliasearch";

const client = algoliasearch("LQSC5Y6I4I", "7c114da0749e50d1b16150f4c8734e73");

export interface KauflandProduct {
  objectID: string;
  product_id: string;
  product_name: string;
  brand: string;
  producer: string;
  image_url: string;
  weight: string;
  unit: string;
  collection: string;
  section: string;
}

export async function searchKauflandProducts(query: string) {
  const { hits } = await client.searchSingleIndex<KauflandProduct>({
    indexName: "kaufland_products",
    searchParams: {
      query,
      attributesToRetrieve: [
        "product_id",
        "product_name",
        "brand",
        "producer",
        "image_url",
        "weight",
        "unit",
        "collection",
        "section",
      ],
      hitsPerPage: 20,
    },
  });
  return hits;
}
