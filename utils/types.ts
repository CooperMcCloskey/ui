export type Result<T> = {
  status: "ok",
  data: T
} | {
  status: "error",
  error: string
}
