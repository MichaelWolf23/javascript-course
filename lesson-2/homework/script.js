function add(a, b) {
  return a + b
}

function subtract(a, b) {
  return a - b
}

function multiply(a, b) {
  return a * b
}

function divide(a, b) {
  return a / b
}

const inputA = prompt('Введите первое число:')
const inputB = prompt('Введите второе число:')
const operation = prompt('Выберите операцию: +, -, *, /')

const a = Number(inputA)
const b = Number(inputB)

let result

if (!inputA?.trim() || !inputB?.trim() || !Number.isFinite(a) || !Number.isFinite(b)) {
  result = 'Введите корректные числа'
} else {
  switch (operation) {
    case '+':
      result = add(a, b)
      break
    case '-':
      result = subtract(a, b)
      break
    case '*':
      result = multiply(a, b)
      break
    case '/':
      result = b === 0 ? 'На ноль делить нельзя' : divide(a, b)
      break
    default:
      result = 'Неизвестная операция'
  }
}

alert(result)
