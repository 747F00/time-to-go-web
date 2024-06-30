import { GraphQLClient } from "graphql-request";

import { env } from "@/entities";

export const client = new GraphQLClient(env.GRAPHQL_ENDPOINT);
