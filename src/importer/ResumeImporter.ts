/**
 * Конкретна реалізація імпортера резюме
 * Наслідується від AbstractImporter і реалізує абстрактні методи
 */

import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory, BlockType } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  protected validate(): void {
    const data = this.raw as Record<string, unknown>;
    const required: (keyof ResumeModel)[] = ['header', 'summary', 'experience', 'education', 'skills'];
    for (const field of required) {
      if (data[field] == null) throw new Error(`Missing required field: ${field}`);
    }
  }

  /**
   * Перетворює JSON-дані у внутрішню модель резюме
   *
   */
  protected map(): ResumeModel {
    return this.raw as ResumeModel;
  }

  protected render(model: ResumeModel): void {
    const root = document.getElementById("resume-content")!;
    const factory = new BlockFactory();
    const types: BlockType[] = ['header', 'summary', 'experience', 'education', 'skills'];
    for (const type of types) {
      root.appendChild(factory.createBlock(type, model).render());
    }
  }
}
