namespace BridgePattern {
  // Implementación
  interface Ability {
    use(): void;
  }

  // Implementación concretas
  class SwordAttack implements Ability {
    use(): void {
      console.log("Ataca con una espada afilada.");
    }
  }

  class MagicSpell implements Ability {
    use(): void {
      console.log("Lanza hechizo magico.");
    }
  }

  // Abstracción
  abstract class Character {
    protected ability: Ability;

    constructor(ability: Ability) {
      this.ability = ability;
    }

    setAbility(ability: Ability): void {
      this.ability = ability;
    }

    // Metodo para utlizar la habilidad
    abstract perfomAbility(): void;
  }

  // Abstracciones refinadas
  class Warrior extends Character {
    override perfomAbility(): void {
      console.log("Guerrero: ");
      this.ability.use();
    }
  }

  class Wizard extends Character {
    override perfomAbility(): void {
      console.log("Mago: ");
      this.ability.use();
    }
  }

  function main() {
    const swordAttack = new SwordAttack();
    const magicspell = new MagicSpell();

    const warrior = new Warrior(swordAttack);
    const wizard = new Wizard(magicspell);

    warrior.perfomAbility();
    wizard.perfomAbility();

    warrior.setAbility(magicspell);
    warrior.perfomAbility();

    wizard.setAbility(swordAttack);
    wizard.perfomAbility();
  }

  main();
}
