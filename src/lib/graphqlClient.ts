import { GraphQLClient } from "graphql-request";

const endpoint = process.env.NEXT_PUBLIC_WP_GRAPHQL_URL!;

export const client = new GraphQLClient(endpoint, {
  headers: {
    Authorization: `Bearer ${process.env.WP_GRAPHQL_JWT_TOKEN}`,
  },
});
