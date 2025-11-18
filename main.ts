sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    pizza.setPosition(randint(0, scene.screenWidth()), randint(0, scene.screenHeight()))
    info.startCountdown(3)
})
let pizza: Sprite = null
scene.setBackgroundColor(13)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . f f f . . . 
    . f f f f f f f f f 4 4 9 f . . 
    f 1 1 1 1 1 1 1 1 1 1 1 4 4 f . 
    1 1 1 9 1 9 1 9 1 9 1 9 1 4 f . 
    1 1 1 1 1 1 1 1 1 1 1 1 1 1 . . 
    . f . f . f . f . f . f . f . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(mySprite)
pizza = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . e . . . . . . . 
    . . . . . . . . e . . . . . . . 
    . . . . . . . e e e . . . . . . 
    . . . . . . . e e e . . . . . . 
    . . . . . . . e . e . . . . . . 
    . . . . . . e e . e e . . . . . 
    . . . . . . e . . . e . . . . . 
    . . . . . . e . e . e . . . . . 
    . . . . . e e e . e e e . . . . 
    . . . . . e . . . . . e . . . . 
    . . . . . e . e e e . e . . . . 
    . . . . e e e . . . e e e . . . 
    . . . . e . . . . . . . e . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Food)
