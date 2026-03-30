// класс ошибки приложения
class AppError extends Error { // создание класса AppError, который наследует свойства стандартного класса Error
  constructor(message, statusCode) { // определение конструктора, принимающего текст ошибки и код состояния
    super(message); // вызов конструктора родительского класса Error для передачи сообщения
    
    this.statusCode = statusCode; // сохранение переданного кода состояния
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error'; // установка статуса fail для ошибок 4xx и error для остальных
    this.isOperational = true; // пометка ошибки как операционной, чтобы отличить предсказуемые ошибки от багов

    Error.captureStackTrace(this, this.constructor); // создание стека вызовов, исключая из него сам конструктор класса AppError
  }
}

module.exports = AppError; // экспорт класса для возможности его использования в других файлах проекта