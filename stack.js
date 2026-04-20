class Stack {
  constructor() {
    this.items = [];
  }

  // Push an element onto the stack
  push(element) {
    this.items.push(element);
  }

  // Remove and return the top element
  pop() {
    if (this.isEmpty()) {
      throw new Error("Stack is empty");
    }
    return this.items.pop();
  }

  // Return the top element without removing it
  peek() {
    if (this.isEmpty()) {
      throw new Error("Stack is empty");
    }
    return this.items[this.items.length - 1];
  }

  // Check if the stack is empty
  isEmpty() {
    return this.items.length === 0;
  }

  // Return the number of elements in the stack
  size() {
    return this.items.length;
  }

  // Remove all elements from the stack
  clear() {
    this.items = [];
  }

  // Return a copy of the stack's elements
  toArray() {
    return [...this.items];
  }

  // Print the stack (for debugging)
  print() {
    console.log(this.items.toString());
  }
}

// Example usage
const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log("Top element:", stack.peek()); // 30
console.log("Stack size:", stack.size());  // 3

console.log("Popped:", stack.pop());       // 30
console.log("Popped:", stack.pop());       // 20

console.log("Is empty:", stack.isEmpty()); // false
console.log("Top element:", stack.peek()); // 10

stack.clear();
console.log("Is empty after clear:", stack.isEmpty()); // true
