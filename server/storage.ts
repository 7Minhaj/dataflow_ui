import { type User, type InsertUser, type Pipeline, type InsertPipeline } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getPipelines(): Promise<Pipeline[]>;
  getPipeline(id: string): Promise<Pipeline | undefined>;
  getPipelineByName(name: string): Promise<Pipeline | undefined>;
  createPipeline(pipeline: InsertPipeline): Promise<Pipeline>;
  updatePipeline(id: string, config: any): Promise<Pipeline | undefined>;
  deletePipeline(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private pipelines: Map<string, Pipeline>;

  constructor() {
    this.users = new Map();
    this.pipelines = new Map();
    
    // Add sample pipelines
    const samplePipeline1: Pipeline = {
      id: "1",
      name: "pipeline_csv_to_csv.yaml",
      config: {
        globals: { env: "production", log_level: "INFO" },
        pipeline: { platform: "airflow", orchestration: "dag", engine: "spark" },
        mappings: [{
          from: {
            store: { type: "local", input_path: "/data/input.csv" },
            data_format: { type: "csv", delimiter: "," }
          },
          to: {
            store: { type: "local", output_path: "/data/output.csv" },
            data_format: { type: "csv", delimiter: "," }
          },
          transformations: [
            { type: "filter", column: "status", value: "active" },
            { type: "lower", column: "email" }
          ]
        }]
      },
      createdAt: new Date().toISOString()
    };
    
    this.pipelines.set("1", samplePipeline1);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getPipelines(): Promise<Pipeline[]> {
    return Array.from(this.pipelines.values());
  }

  async getPipeline(id: string): Promise<Pipeline | undefined> {
    return this.pipelines.get(id);
  }

  async getPipelineByName(name: string): Promise<Pipeline | undefined> {
    return Array.from(this.pipelines.values()).find(
      (pipeline) => pipeline.name === name
    );
  }

  async createPipeline(insertPipeline: InsertPipeline): Promise<Pipeline> {
    const id = randomUUID();
    const pipeline: Pipeline = { 
      ...insertPipeline, 
      id,
      createdAt: new Date().toISOString()
    };
    this.pipelines.set(id, pipeline);
    return pipeline;
  }

  async updatePipeline(id: string, config: any): Promise<Pipeline | undefined> {
    const pipeline = this.pipelines.get(id);
    if (!pipeline) return undefined;
    
    const updated: Pipeline = { ...pipeline, config };
    this.pipelines.set(id, updated);
    return updated;
  }

  async deletePipeline(id: string): Promise<boolean> {
    return this.pipelines.delete(id);
  }
}

export const storage = new MemStorage();
