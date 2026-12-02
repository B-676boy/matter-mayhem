
const config = {
    type: Phaser.AUTO,
    parent: "game",
    width: 960,
    height: 540,
    backgroundColor: "#080e1c",

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    scene: {
        create: create
    }
};

function create() {
    const { width, height } = this.scale;

    this.add.text(width / 2, 65, "MATTER MAYHEM", {
        fontSize: "48px",
        color: "#42dfff",
        fontStyle: "bold"
    }).setOrigin(0.5);

    this.add.text(width / 2, 120, "THE BATTLE OF MATTER BEGINS", {
        fontSize: "18px",
        color: "#ffffff"
    }).setOrigin(0.5);

    const atom = this.add.circle(
        width / 2,
        height / 2,
        65,
        0x28a9ff
    );

    atom.setStrokeStyle(5, 0x8beaff);

    this.add.circle(width / 2, height / 2, 25, 0xffffff);

    this.add.text(width / 2, height / 2 + 110, "HYDROGEN", {
        fontSize: "25px",
        color: "#42dfff",
        fontStyle: "bold"
    }).setOrigin(0.5);

    this.tweens.add({
        targets: atom,
        scale: 1.12,
        duration: 900,
        yoyo: true,
        repeat: -1
    });
}

new Phaser.Game(config);
