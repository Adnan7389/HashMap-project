import { HashMap } from './hashMap.js';

// Create a new instance of HashMap with default capacity (16) and load factor 0.75
const test = new HashMap();

// Populate the hash map
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log("Length after inserting 12 items:", test.length());
console.log("Capacity after inserting 12 items:", test.capacity);

// Overwrite some values
test.set('apple', 'dark red');
test.set('banana', 'bright yellow');
test.set('dog', 'dark brown');

console.log("Length after overwriting (should stay same):", test.length());
console.log("Capacity after overwriting (should stay same):", test.capacity);

// Insert one more to trigger resize
test.set('moon', 'silver');

console.log("Length after adding 'moon':", test.length());
console.log("Capacity after resize (should double):", test.capacity);

// Test other methods
console.log("Get 'apple':", test.get('apple'));
console.log("Has 'lion':", test.has('lion'));
console.log("Remove 'frog':", test.remove('frog'));
console.log("Length after removing 'frog':", test.length());

console.log("All keys:", test.Keys());
console.log("All values:", test.values());
console.log("All entries:", test.entries());

// Clear and check
test.clear();
console.log("Length after clear:", test.length());
console.log("Keys after clear:", test.Keys());
console.log("Values after clear:", test.values());