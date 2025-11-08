import Experience from '../Experience.js'
import Floor from './Floor.js'
import ChristmasTree from './ChristmasTree.js'
import Environment from './Environment.js'

export default class World
{
    constructor()
    {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        // Wait for resources
        this.resources.on('ready', () =>
        {
            // Setup
            this.floor = new Floor()
            this.christmasTree = new ChristmasTree()
            this.environment = new Environment()
        })
    }

    update()
    {
        if(this.christmasTree)
            this.christmasTree.update()
    }
}

