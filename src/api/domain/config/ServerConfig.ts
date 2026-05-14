export interface ServerConfig {
  port: number;
  host: string;
}

export const defaultConfig: ServerConfig = {
  port: Number(process.env.PORT) || 3000,
  host: process.env.HOST        || "localhost"
};
