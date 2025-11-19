# Differences Between **Interface** and **Type** in TypeScript

| Feature                          | **Interface**                                                                          | **Type Alias**                                                                           |
| -------------------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| **Extending / Inheritance**      | Can be extended using `extends`. Supports multiple inheritance.                        | Can extend using intersection types (`&`).                                               |
| **Merging**                      | Supports **declaration merging** — multiple interface declarations combine into one.   | **Does not support declaration merging**. Redefining with the same name causes an error. |
| **Use Cases**                    | Best for describing **objects, classes, and contracts**.                               | Best for **union types, primitives, function types, tuples**, etc.                       |
| **Readability & Recommendation** | More natural for designing **APIs and object shapes**. Preferred for public libraries. | More flexible and powerful for **complex type compositions**.                            |
| **Performance**                  | Slightly more optimized internally by TypeScript.                                      | Slightly more overhead for very large type compositions.                                 |

### Summary

- Use **interface** when describing the shape of an object or class.
- Use **type** when building unions, utility types, or advanced type compositions.

---


# Use of **keyof** in TypeScript

`keyof` extracts the **keys of a type** as a union of string literal types.

### Example

```ts
type User = {
  id: number;
  name: string;
  email: string;
};

type UserKeys = keyof User;
```

### Practical usage example

```ts
function getProperty<T>(obj: T, key: keyof T) {
  return obj[key];
}

const user = { id: 1, name: "Alice", email: "alice@example.com" };

const value = getProperty(user, "name");
```

### Explanation

- `keyof T` ensures that only **valid keys** of the object can be passed.
- It makes functions safer, preventing invalid property access.
# typeScript-Assignment
