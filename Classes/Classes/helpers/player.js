//It takes a name, and can attack
//I made it so that all my player code would be in one place.

export class Player {
  name = "";
  health = 30;

  constructor(name) {
    this.name = name;
  }

  attack(target) {
    console.log(this.name + " attacks " + target.name + "!");
    target.health -= 10;
    console.log(target.name + "'s health is now " + target.health);
  }

  takeDamage(amount) {
    this.health -= amount;
    console.log(this.name + "now has" + this.health + " health.");
  }
}
