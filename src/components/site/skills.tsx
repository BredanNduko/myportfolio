import { skills } from "@/data/profile";

export function Skills() {
  return (
    <dl className="skills">
      {skills.map(({ group, items }) => (
        <div key={group}>
          <dt>{group}</dt>
          <dd>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
