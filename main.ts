let resultado = 0
/**
 * Código corregido para micro:bit (MakeCode)
 */
function ejecutarAnimacion () {
    // Simula el bucle de animación mostrando iconos en la pantalla LED
    for (let index = 0; index < 4; index++) {
        basic.showLeds(`
            # . # . #
            . # # # .
            . . # . .
            . # . # .
            # . . . #
            `)
        basic.pause(100)
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . # . # .
            . # . # .
            `)
        basic.pause(100)
    }
    basic.clearScreen()
}
function lanzarMoneda () {
    // CORRECCIÓN: Usamos randint(0, 1) para obtener 0 o 1
    resultado = randint(0, 1)
    if (resultado == 0) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Target)
    }
}
// Evento: Al presionar el botón A se lanza el juego
input.onButtonPressed(Button.A, function () {
    lanzarJuego()
})
function lanzarJuego () {
    ejecutarAnimacion()
    lanzarMoneda()
}
