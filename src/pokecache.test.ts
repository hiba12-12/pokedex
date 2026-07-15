import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";


test("cache stores and expires data", async () => {

  const cache = new Cache(100);

  cache.add("test", "hello");


  expect(cache.get("test"))
    .toBe("hello");


  await new Promise(
    resolve => setTimeout(resolve, 200)
  );


  expect(cache.get("test"))
    .toBe(undefined);


  cache.stopReapLoop();
});
