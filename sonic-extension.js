(function(Scratch) {
    'use strict';

    if (!Scratch.extensions.unsandboxed) {
        throw new Error("This extension must run unsandboxed");
    }

    class SonicPhysics {
        constructor() {
            this.speed = 0;
            this.gravity = -0.5;
            this.jumpPower = 12;
        }

        getInfo() {
            return {
                id: 'sonicphysics',
                name: 'Sonic Blocks',
                blocks: [

                    {
                        opcode: 'setSpeed',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'set sonic speed to [SPEED]',
                        arguments: {
                            SPEED: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 5
                            }
                        }
                    },

                    {
                        opcode: 'boostPad',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'boost player by [POWER]',
                        arguments: {
                            POWER: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 10
                            }
                        }
                    },

                    {
                        opcode: 'springJump',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'spring jump with power [POWER]',
                        arguments: {
                            POWER: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: 15
                            }
                        }
                    },

                    {
                        opcode: 'applyGravity',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'apply sonic gravity'
                    },

                    {
                        opcode: 'getSpeed',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'sonic speed'
                    }

                ]
            };
        }

        setSpeed(args) {
            this.speed = args.SPEED;
        }

        boostPad(args, util) {
            this.speed += args.POWER;
            util.target.setXY(
                util.target.x + this.speed,
                util.target.y
            );
        }

        springJump(args, util) {
            util.target.setXY(
                util.target.x,
                util.target.y + args.POWER
            );
        }

        applyGravity(args, util) {
            util.target.setXY(
                util.target.x,
                util.target.y + this.gravity
            );
        }

        getSpeed() {
            return this.speed;
        }
    }

    Scratch.extensions.register(new SonicPhysics());

})(Scratch);