import { Injectable } from "@nestjs/common";

@Injectable()
export class ResponseService {
  ok<T>(data: T, message = "success") {
    return {
      code: 0,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
  }

  page<T>(data: T[], pagination: { page: number; limit: number; total: number; totalPages: number }) {
    return {
      code: 0,
      message: "success",
      data,
      pagination,
      timestamp: new Date().toISOString(),
    };
  }
}
