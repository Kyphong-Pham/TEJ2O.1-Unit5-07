/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Kyphong Pham
 * Created on: Oct 2025
 * This program makes a servo turn when button a and b are pressed.
*/

// variable
const servoNumber1 = robotbit.Servos.S1

// setup
basic.showIcon(IconNames.Happy)

// turns servo to 0 degrees when pressing A
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    basic.showString("0")
    robotbit.Servo(servoNumber1, 0)
})

// turns servo to 180 degrees when pressing B
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    basic.showString("180")
    robotbit.Servo(servoNumber1, 180)
})
