class MainMenu extends Phaser.Scene {
    constructor() {
        super("mainmenuScene")
        console.log("MainMenu: Constructor")
    }
    init() {
        console.log("Mainmenu: init")
        this.hp = 100;
        this.exp = 0
        console.log(`HP: ${this.hp} EXP: ${this.exp}`)
        console.log(this)
    }

    create() {
        console.log("MainMenu: create")

        let playStats = {
            HP: this.hp,
            EXP: this.exp
        }
        console.log(playStats)

        this.scene.start('playScene', playStats)
    }
}