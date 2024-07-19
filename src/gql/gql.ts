/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 */
const documents = {
    "\n    query DepartureTime(\n      $departure: PlaceInput\n      $arrival: PlaceInput\n      $arrivalTime: String\n      $transportation: Transportation\n    ) {\n      departureTime(\n        departure: $departure\n        arrival: $arrival\n        arrivalTime: $arrivalTime\n        transportation: $transportation\n      ) {\n        departureTime\n        duration\n        routes {\n          type\n          duration\n          vehicles {\n            name\n            color\n            darkColor\n            departure\n            arrival\n          }\n        }\n      }\n    }\n  ": types.DepartureTimeDocument,
    "\n    query Place($id: String) {\n      place(id: $id) {\n        id\n        name\n        address\n        longitude\n        latitude\n      }\n    }\n  ": types.PlaceDocument,
    "\n    query Places($latitude: String, $longitude: String, $placename: String) {\n      places(long: $longitude, lat: $latitude, placeName: $placename) {\n        id\n        name\n        address\n        longitude\n        latitude\n      }\n    }\n  ": types.PlacesDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query DepartureTime(\n      $departure: PlaceInput\n      $arrival: PlaceInput\n      $arrivalTime: String\n      $transportation: Transportation\n    ) {\n      departureTime(\n        departure: $departure\n        arrival: $arrival\n        arrivalTime: $arrivalTime\n        transportation: $transportation\n      ) {\n        departureTime\n        duration\n        routes {\n          type\n          duration\n          vehicles {\n            name\n            color\n            darkColor\n            departure\n            arrival\n          }\n        }\n      }\n    }\n  "): (typeof documents)["\n    query DepartureTime(\n      $departure: PlaceInput\n      $arrival: PlaceInput\n      $arrivalTime: String\n      $transportation: Transportation\n    ) {\n      departureTime(\n        departure: $departure\n        arrival: $arrival\n        arrivalTime: $arrivalTime\n        transportation: $transportation\n      ) {\n        departureTime\n        duration\n        routes {\n          type\n          duration\n          vehicles {\n            name\n            color\n            darkColor\n            departure\n            arrival\n          }\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Place($id: String) {\n      place(id: $id) {\n        id\n        name\n        address\n        longitude\n        latitude\n      }\n    }\n  "): (typeof documents)["\n    query Place($id: String) {\n      place(id: $id) {\n        id\n        name\n        address\n        longitude\n        latitude\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query Places($latitude: String, $longitude: String, $placename: String) {\n      places(long: $longitude, lat: $latitude, placeName: $placename) {\n        id\n        name\n        address\n        longitude\n        latitude\n      }\n    }\n  "): (typeof documents)["\n    query Places($latitude: String, $longitude: String, $placename: String) {\n      places(long: $longitude, lat: $latitude, placeName: $placename) {\n        id\n        name\n        address\n        longitude\n        latitude\n      }\n    }\n  "];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;