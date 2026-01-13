class Play extends Phaser.Scene {
constructor() {
    super("playScene");
    console.log("Play: constructor");
    }

    init(stats)
    {
        console.log("Play: Init")
        this.hp = stats.hp
        this.exp = stats.exp
    }

    create()
    {
        console.log("Play:Create")
        console.log(`HP: ${this.hp} EXP: ${this.exp}`)

        this.scene.add("statsoverlayScene", StatsOverlay, false)
        this.scene.launch('statsoverlayScene') //launch instead of start to overlay
    }

    update()
    {
       // console.log("Play: Update")
    }


}