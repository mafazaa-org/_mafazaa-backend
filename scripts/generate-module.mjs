#!/usr/bin/env node

import fs from "fs";
import path from "path";

const name = process.argv[2];
if (!name) {
  console.error("❌ Please provide a module name.\nUsage: node scripts/generate-module.js <module-name>");
  process.exit(1);
}

const moduleName = name.toLowerCase();
const className = moduleName.charAt(0).toUpperCase() + moduleName.slice(1);

// ✅ Adjusted base path
const baseDir = path.join(process.cwd(), "src", "modules", moduleName);

// --- Helper ---
const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

// --- Folder structure ---
const folders = [
  "dtos",
  "entities",
  "exceptions",
  "interfaces",
  "repositories",
  "services",
];
folders.forEach((f) => ensureDir(path.join(baseDir, f)));

// --- File contents ---

// DTOs
const dtos = {
  create: `export class ${className}CreateDto {
  
}`,
  update: `export class ${className}UpdateDto {

}`,
  response: `export class ${className}ResponseDto {
  
}`,
};

// Entity (Mongoose schema)
const entity = `import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class ${className} extends Document {
  @Prop({ required: true })
  name: string;
}

export const ${className}Schema = SchemaFactory.createForClass(${className});
`;

// Exception
const exception = `import { NotFoundException, BadRequestException } from '@nestjs/common';

export class ${className}NotFoundException extends NotFoundException {
  constructor(id: string) {
    super(\`${className} with ID "\${id}" not found.\`);
  }
}

export class ${className}BadRequestException extends BadRequestException {
  constructor(message: string) {
    super(message);
  }
}
`;

// Interface
const interfaceFile = `export interface I${className} {

}
`;

// Repository
const repository = `import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FlattenMaps, Model } from 'mongoose';
import { ${className} } from '../entities/${moduleName}.entity';
import { I${className} } from '../interfaces/${moduleName}.interface';

@Injectable()
export class ${className}Repository {
  constructor(@InjectModel(${className}.name) private model: Model<${className}>) {}

  async create(data: I${className}): Promise<${className}> {
    const created = new this.model(data);
    return created.save();
  }

  async findAll(): Promise<FlattenMaps<${className}>[]> {
    return this.model.find().lean().exec();
  }

  async findById(id: string): Promise<FlattenMaps<${className}> | null> {
    return this.model.findById(id).lean().exec();
  }

  async update(id: string, data: Partial<I${className}>) : Promise<FlattenMaps<${className}> | null>{
    return this.model.findByIdAndUpdate(id, data).lean().exec();
  }

  async delete(id: string) : Promise<FlattenMaps<${className}> | null>{
    return this.model.findByIdAndDelete(id).lean().exec();
  }
}
`;

// Service
const service = `import { Injectable } from '@nestjs/common';
import { ${className}Repository } from '../repositories/${moduleName}.repository';
import { ${className}NotFoundException } from '../exceptions/${moduleName}.exceptions';
import { I${className} } from '../interfaces/${moduleName}.interface';

@Injectable()
export class ${className}Service {
  constructor(private readonly repo: ${className}Repository) {}

  async create(data: I${className}) {
    return this.repo.create(data);
  }

  async findAll() {
    return this.repo.findAll();
  }

  async findOne(id: string) {
    const entity = await this.repo.findById(id);
    if (!entity) throw new ${className}NotFoundException(id);
    return entity;
  }

  async update(id: string, data: Partial<I${className}>) {
    const entity = await this.repo.update(id, data);
    if (!entity) throw new ${className}NotFoundException(id);
    return entity;
  }

  async delete(id: string) {
    const entity = await this.repo.delete(id);
    if (!entity) throw new ${className}NotFoundException(id);
    return entity;
  }
}
`;

// Controller
const controller = `import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ${className}Service } from './services/${moduleName}.service';
import { ${className}CreateDto } from './dtos/${moduleName}.create.dto';
import { ${className}UpdateDto } from './dtos/${moduleName}.update.dto';

@Controller('${moduleName}s')
export class ${className}Controller {
  constructor(private readonly service: ${className}Service) {}

  @Post()
  create(@Body() dto: ${className}CreateDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: ${className}UpdateDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.service.delete(id);
  }
}
`;

// Module
const moduleFile = `import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ${className}Controller } from './${moduleName}.controller';
import { ${className}Service } from './services/${moduleName}.service';
import { ${className}Repository } from './repositories/${moduleName}.repository';
import { ${className}, ${className}Schema } from './entities/${moduleName}.entity';

@Module({
  imports: [MongooseModule.forFeature([{ name: ${className}.name, schema: ${className}Schema }])],
  controllers: [${className}Controller],
  providers: [${className}Service, ${className}Repository],
  exports: [${className}Service],
})
export class ${className}Module {}
`;

// README
const readme = `# ${className} Module

This module provides CRUD operations for ${moduleName} using NestJS + Mongoose.
`;

// --- Write files ---
fs.writeFileSync(path.join(baseDir, "README.md"), readme);
Object.entries(dtos).forEach(([type, content]) => {
  fs.writeFileSync(path.join(baseDir, "dtos", `${moduleName}.${type}.dto.ts`), content);
});
fs.writeFileSync(path.join(baseDir, "entities", `${moduleName}.entity.ts`), entity);
fs.writeFileSync(path.join(baseDir, "exceptions", `${moduleName}.exceptions.ts`), exception);
fs.writeFileSync(path.join(baseDir, "interfaces", `${moduleName}.interface.ts`), interfaceFile);
fs.writeFileSync(path.join(baseDir, "repositories", `${moduleName}.repository.ts`), repository);
fs.writeFileSync(path.join(baseDir, "services", `${moduleName}.service.ts`), service);
fs.writeFileSync(path.join(baseDir, `${moduleName}.controller.ts`), controller);
fs.writeFileSync(path.join(baseDir, `${moduleName}.module.ts`), moduleFile);

console.log(`✅ ${className} module generated successfully at src/modules/${moduleName}`);