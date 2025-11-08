import * as THREE from 'three'
import Experience from '../Experience.js'

export default class ChristmasTree
{
    constructor()
    {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.debug = this.experience.debug

        // Debug
        if(this.debug.active)
        {
            this.debugFolder = this.debug.ui.addFolder('christmasTree')
        }

        // Setup
        this.setTree()
    }

    setTree()
    {
        // Create a group to hold all tree parts
        this.treeGroup = new THREE.Group()

        // Trunk
        const trunkGeometry = new THREE.CylinderGeometry(0.1, 0.15, 0.5, 8)
        const trunkMaterial = new THREE.MeshStandardMaterial({ color: '#8B4513' })
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
        trunk.position.y = 0.25
        trunk.castShadow = true
        this.treeGroup.add(trunk)

        // Tree layers (foliage) - multiple cones stacked
        const layerHeights = [0.8, 0.6, 0.4, 0.25]
        const layerRadii = [0.6, 0.5, 0.35, 0.2]
        let currentY = 0.5

        layerHeights.forEach((height, index) => {
            const layerGeometry = new THREE.ConeGeometry(layerRadii[index], height, 8)
            const layerMaterial = new THREE.MeshStandardMaterial({ 
                color: '#228B22',
                flatShading: true
            })
            const layer = new THREE.Mesh(layerGeometry, layerMaterial)
            layer.position.y = currentY + height * 0.5
            layer.castShadow = true
            layer.receiveShadow = true
            this.treeGroup.add(layer)
            currentY += height
        })

        // Star on top
        const starGeometry = new THREE.ConeGeometry(0.15, 0.3, 3)
        const starMaterial = new THREE.MeshStandardMaterial({ 
            color: '#FFD700',
            metalness: 0.8,
            roughness: 0.2
        })
        const star = new THREE.Mesh(starGeometry, starMaterial)
        star.position.y = currentY + 0.15
        star.rotation.y = Math.PI / 6
        star.castShadow = true
        this.treeGroup.add(star)

        // Ornaments (spheres)
        const ornamentColors = ['#FF0000', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF']
        const ornamentPositions = [
            { x: 0.3, y: 1.2, z: 0.2 },
            { x: -0.25, y: 1.5, z: 0.15 },
            { x: 0.2, y: 1.8, z: -0.2 },
            { x: -0.15, y: 2.1, z: 0.1 },
            { x: 0.15, y: 0.9, z: -0.25 }
        ]

        ornamentPositions.forEach((pos, index) => {
            const ornamentGeometry = new THREE.SphereGeometry(0.08, 8, 8)
            const ornamentMaterial = new THREE.MeshStandardMaterial({ 
                color: ornamentColors[index % ornamentColors.length],
                metalness: 0.7,
                roughness: 0.3
            })
            const ornament = new THREE.Mesh(ornamentGeometry, ornamentMaterial)
            ornament.position.set(pos.x, pos.y, pos.z)
            ornament.castShadow = true
            this.treeGroup.add(ornament)
        })

        // Position the entire tree
        this.treeGroup.position.set(0, 0, 0)
        this.scene.add(this.treeGroup)

        // Debug
        if(this.debug.active)
        {
            this.debugFolder
                .add(this.treeGroup.position, 'x')
                .name('positionX')
                .min(-5)
                .max(5)
                .step(0.1)
            
            this.debugFolder
                .add(this.treeGroup.position, 'y')
                .name('positionY')
                .min(-5)
                .max(5)
                .step(0.1)
            
            this.debugFolder
                .add(this.treeGroup.position, 'z')
                .name('positionZ')
                .min(-5)
                .max(5)
                .step(0.1)
            
            this.debugFolder
                .add(this.treeGroup.rotation, 'y')
                .name('rotationY')
                .min(0)
                .max(Math.PI * 2)
                .step(0.01)
        }
    }

    update()
    {
        // Gentle rotation
        this.treeGroup.rotation.y += 0.005
    }
}

