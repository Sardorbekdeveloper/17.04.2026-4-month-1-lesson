//2-task Animal degan class yarating va undan abstract qilib 3 ta yangi obyektda foydalaning.
/*
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  speak() {
    return "bark"
  }
  

  run() {
    return "with 4 legs";
  }

  jump() {
    return "can jump";
  }
}

class Dog extends Animal {
  speak() {
    return `${this.name} vov-vov qiladi`;
  }
}

class Cat extends Animal {
  speak() {
    return `${this.name} miyov qiladi`;
  }
}

class Rabbit extends Animal {
  speak() {
    return `${this.name} tovush chiqarmaydi`;
  }
}

const dog1 = new Dog("Maylo", 2);
const cat1 = new Cat("Little", 3)
const rabbit1 = new Rabbit("Rob", 5)
console.log(dog1.speak());
console.log(cat1.speak());
console.log(rabbit1.speak());
*/

//task4 class ichida encapsulationdan foydalaning va encapsulation qiymat beradigan bo'lsin.
/*
class Animal {
    #name;
    #age;
  constructor(name, age) {
    this.#name = name;
    this.#age = age;
  }
getName() {
    return this.#name;
  }

  setName(newName) {
    this.#name = newName;
  }

}
const dog = new Animal("Maylo", 2);
dog.setName("Tuzik");

console.log(dog.getName());
*/

  //3-task 3 ta static method yarating uni vazifasini o'zingiz belgilang.
  /*
class Math {
  static add(a, b) {
    return a + b;
  }
  static sub(a, b) {
    return a - b;
  }
  static multiply(a, b) {
    return a * b
}
static divide(a, b) {
    return a / b;
  }
}
console.log(Math.multiply(5, 3));
*/