import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-8 py-12"
    >
      <FadeIn>

        <p className="text-zinc-500 uppercase tracking-[0.3em] mb-4">
          About Me
        </p>

        <h2 className="text-5xl md:text-6xl font-bold leading-[0.95] mb-16">
          Data & Operations Analyst
          <br />
          Technology Enthusiast
        </h2>

        <div className="grid lg:grid-cols-2 gap-10">

          <div className="border border-zinc-800 rounded-[40px] p-10 bg-zinc-900/10 backdrop-blur-sm">

            <h3 className="text-2xl font-bold mb-8">
              What I Do
            </h3>

            <p className="text-zinc-400 text-lg leading-9">
              Skilled in SQL, Python, Excel, Power BI, Ediscovery, FTP, ETL concepts Relativity, Ironclad, Ticket and Case Handling,  data 
cleaning, data transformation, Pre-Production, KPI tracking, and dashboard development. Experienced in translating 
operational data into actionable insights, improving reporting accuracy, and supporting data-driven 
business decisions.
            </p>

            <div className="flex flex-wrap gap-3 mt-10">

              <span className="px-5 py-2 border border-zinc-700 rounded-full">
                Data & Operations Analysis
              </span>

              <span className="px-5 py-2 border border-zinc-700 rounded-full">
                 WorkflowAutomation
              </span>

              <span className="px-5 py-2 border border-zinc-700 rounded-full">
                Python
              </span>

              <span className="px-5 py-2 border border-zinc-700 rounded-full">
                SQL
              </span>

              <span className="px-5 py-2 border border-zinc-700 rounded-full">
                IBM Sterling
              </span>

              <span className="px-5 py-2 border border-zinc-700 rounded-full">
                EDiscovery 
              </span>

            </div>

          </div>

          <div className="border border-zinc-800 rounded-[40px] p-10 bg-zinc-900/10 backdrop-blur-sm">

            <h3 className="text-2xl font-bold mb-8">
              Professional Focus
            </h3>

            <p className="text-zinc-400 text-lg leading-9">
              Worked as an Associate Analyst at
              Tech Mahindra for Parker Hannifin, experienced in Operational data analysis, including internships, in queue-based order processing,
ticket handling, tracker updates, data validation, quality checks and Boolean searching. Skilled at meeting turnaround
times under tight deadlines, sending clear daily updates and shift handovers, prioritising competing deadlines and
escalating issues early. Hands-on with Jira, Salesforce CLM, python,  IBM Sterling B2B Integrator, SQL and Advanced Excel.
Building a career in eDiscovery migrations and currently pursuing Relativity certifications..
            </p>

            <div className="grid grid-cols-3 gap-6 mt-12">

              <div>
                <h4 className="text-5xl font-bold">
                  1+
                </h4>
                <p className="text-zinc-500 mt-2">
                  Years
                </p>
              </div>

              <div>
                <h4 className="text-5xl font-bold">
                  3+
                </h4>
                <p className="text-zinc-500 mt-2">
                  Projects
                </p>
              </div>

              <div>
                <h4 className="text-5xl font-bold">
                  5+
                </h4>
                <p className="text-zinc-500 mt-2">
                  Certifications
                </p>
              </div>

            </div>

          </div>

        </div>

      </FadeIn>
    </section>
  );
}