import { InMemoryCache } from "./cache.js";

const cache = new InMemoryCache();

cache.set("name", "Arpit", 3000);

console.log(cache.size());