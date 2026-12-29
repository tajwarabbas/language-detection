import { project } from "../data/project.js";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold">Zubaan</p>
          <p className="mt-2 text-paper/70">{project.course} project, submitted to {project.instructor}.</p>
        </div>
        <ul>
          {project.members.map((member, index) => (
            <li key={index} className="mb-1">{member.name}, {member.roll}</li>
          ))}
        </ul>
        <p className="text-paper/70">
          Data: Universal Dependencies English EWT and Urdu UDTB treebanks.
        </p>
      </div>
    </footer>
  );
}
