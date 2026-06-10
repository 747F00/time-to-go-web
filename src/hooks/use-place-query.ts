import useSWR from "swr";

import { graphql } from "@/gql";
import { Place } from "@/gql/graphql";
import { client } from "@/utilities";

export function usePlaceQuery({ id }: { id: Place["id"] }) {
  const query = graphql(`
    query Place($id: String) {
      place(id: $id) {
        id
        name
        address
        longitude
        latitude
      }
    }
  `);
  return useSWR(["place", id] as const, ([, id]) =>
    client.request(query, { id })
  );
}
