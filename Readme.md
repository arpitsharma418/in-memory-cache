# In-Memory Cache with TTL

A lightweight in-memory caching system built with Node.js that supports TTL (Time-To-Live) expiration and automatic cleanup of expired entries.

---

## Features

- Store key-value pairs in memory
- TTL (Time-To-Live) support
- Automatic expiration handling
- Cache cleanup mechanism
- Fast data retrieval
- No external dependencies

---

## Project Structure

```text
project/
│
├── cache.js
├── test.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/arpitsharma418/in-memory-cache.git
```

Move into the project folder:

```bash
cd in-memory-cache
```

Run the project:

```bash
node test.js
```

---

## Usage

### Create Cache Instance

```js
const InMemoryCache = require("./cache");

const cache = new InMemoryCache();
```

### Store Data

```js
cache.set(
  "user",
  {
    name: "Arpit"
  },
  5000
);
```

### Retrieve Data

```js
const user = cache.get("user");

console.log(user);
```

Output:

```js
{
  name: "Arpit"
}
```

---

## Example

```js
const cache = new InMemoryCache();

cache.set("name", "Arpit", 3000);

console.log(cache.get("name"));

setTimeout(() => {
  console.log(cache.get("name"));
}, 4000);
```

Output:

```bash
Arpit
null
```

---

## Core Methods

### set(key, value, ttl)

Stores data in cache with an expiration time.

```js
cache.set("user", userData, 5000);
```

### get(key)

Returns cached data if it exists and has not expired.

```js
cache.get("user");
```

### delete(key)

Removes a cache entry.

```js
cache.delete("user");
```

### size()

Returns the number of cache entries.

```js
cache.size();
```

### cleanup()

Removes expired entries.

```js
cache.cleanup();
```

---

## How TTL Works

When storing data:

```js
cache.set("weather", weatherData, 60000);
```

The cache stores:

```js
{
  value: weatherData,
  expireAt: Date.now() + 60000
}
```

After 60 seconds:

```js
cache.get("weather");
```

Returns:

```js
null
```

because the cache entry has expired.

---

## Use Cases

- API response caching
- User profile caching
- Dashboard statistics caching
- Session data caching
- Reducing database queries
- Improving application performance

---

## Concepts Learned

- In-Memory Data Storage
- Time-To-Live (TTL)
- Cache Expiration
- Memory Management
- Cache Hit & Cache Miss
- Backend Performance Optimization

---

## Future Improvements

- LRU (Least Recently Used) Cache
- Maximum Cache Size Limit
- Cache Metrics (Hits/Misses)
- REST API Endpoints
- Unit Testing
- Redis Integration

---

## Author

**Arpit Sharma**