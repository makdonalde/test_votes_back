export class ResponseDto<T> {
  success;
  data!: T;
  constructor(data: T) {
    this.success = true;
    this.data = data;
  }
}
