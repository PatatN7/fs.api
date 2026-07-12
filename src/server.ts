import express from "express";
import { createHandler } from "graphql-http/lib/use/express";
import { GraphQLList, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { ruruHTML } from "ruru/server";
import { FileSystemService } from "./modules/fileSystem/fileSystem.service.js";

// Base Objects
const CurrentDirectory = new GraphQLObjectType({
  name: 'CurrentDirectory',
  fields: () => ({
    currentFolder: { type: GraphQLString },
    folders: { type: new GraphQLList(GraphQLString) },
    files: { type: new GraphQLList(GraphQLString) }
  })
})

const fsSchema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: 'Query',
    fields: {
      getDirectory: {
        type: CurrentDirectory,
        args: {
          folder: {
            type: GraphQLString
          }
        },
        resolve: (_, {folder}) => FileSystemService.getAllFilesAndFolders(folder)
      }
    }
  })
})
 
const app = express();
 
// Create and use the GraphQL handler
app.all(
  "/graphql",
  createHandler({
    schema: fsSchema,
  })
);
 
// Start the server at port 4000
app.listen(4000, () => {
  console.log("Running a GraphQL API server at http://localhost:4000/graphql");
});

// Serve the GraphiQL IDE
app.get("/", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});