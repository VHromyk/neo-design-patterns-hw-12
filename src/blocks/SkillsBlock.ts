/**
 * Блок відображення навичок резюме
 */

import { Skills } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class SkillsBlock implements IBlock {
  constructor(private d: Skills) {}

  render(): HTMLElement {
    const sec = document.createElement("section");
    sec.className = "section skills";
    sec.innerHTML = "<h2>Skills</h2>";

    for (const [category, list] of Object.entries(this.d)) {
      const group = document.createElement("div");
      group.innerHTML = `<strong>${category}</strong>`;

      const ul = document.createElement("ul");
      ul.className = "skills-list";

      for (const skill of list as string[]) {
        const li = document.createElement("li");
        li.textContent = skill;
        ul.appendChild(li);
      }

      group.appendChild(ul);
      sec.appendChild(group);
    }

    return sec;
  }
}
