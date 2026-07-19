/**
 * Патерн Composite (Компоновщик)
 *
 * Блок досвіду роботи, який містить дочірні блоки проєктів
 */

import { Experience, Project } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

// Composite pattern — container node; holds ProjectBlock leaf nodes as children
export class ExperienceBlock implements IBlock {
  constructor(private d: Experience[]) {}

  render(): HTMLElement {
    const container = document.createElement("section");
    container.className = "section experience";
    container.innerHTML = "<h2>Experience</h2>";

    for (const exp of this.d) {
      const item = document.createElement("div");
      item.className = "experience-item";
      item.innerHTML = `<strong>${exp.position}</strong> at ${exp.company} (${exp.start} – ${exp.end})`;

      // Composite: рекурсивно рендеримо дочірні ProjectBlock
      for (const project of exp.projects) {
        const leaf: IBlock = new ProjectBlock(project);
        const block: IBlock = project.isRecent ? new HighlightDecorator(leaf) : leaf;
        item.appendChild(block.render());
      }

      container.appendChild(item);
    }

    return container;
  }
}
