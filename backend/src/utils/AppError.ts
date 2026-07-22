// Erro de aplicação com status HTTP associado. Lançar AppError em qualquer
// service/controller garante que o errorMiddleware devolva a resposta certa
// ao cliente, em vez de vazar stack traces ou retornar 500 para tudo.
export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";
  }
}
