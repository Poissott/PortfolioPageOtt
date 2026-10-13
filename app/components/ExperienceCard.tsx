interface ExperienceCardProps {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  technologies: string[];
}

export default function ExperienceCard({
  company,
  role,
  period,
  highlights,
  technologies,
}: ExperienceCardProps) {
  return (
    <div className="grid grid-cols-12 gap-8 w-full">
      {/* Role, company and period */}
      <div className="col-span-12 md:col-span-4 left-content">
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          {company}
        </h3>
        <p className="text-lg text-zinc-700 dark:text-zinc-300 mt-1">{role}</p>
        <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-2">{period}</p>
      </div>

      {/* Highlights and technologies */}
      <div className="col-span-12 md:col-span-8 right-content">
        <ul className="list-disc pl-5 space-y-3 text-base text-zinc-600 dark:text-zinc-400">
          {highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 mt-6">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-sm bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
