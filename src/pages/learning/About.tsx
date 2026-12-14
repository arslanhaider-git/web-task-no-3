import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import aboutTeamImg from '../../assets/images/novalearn_about_team_1796798222006.jpg';
import { ABOUT_GOALS, HERO_STATS, TEAM_MEMBERS } from '../../data/learningData';

export default function About() {
  return (
    <div className="bg-white">
      {/* Story & Mission Hero */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-sm font-medium text-blue-700">About NovaLearn</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.14]">
                Built to close the gap between lectures and shipped work
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                NovaLearn started with a straightforward observation: most learners do not struggle from a lack of recorded videos—they stall when nobody reviews their code, challenges their design assumptions, or gives them realistic projects to finish.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Our mission is to make structured, mentor-reviewed technical education accessible to university students and career builders everywhere.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
                <img
                  src={aboutTeamImg}
                  alt="NovaLearn curriculum designers and educators reviewing wireframes together"
                  width={1200}
                  height={896}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Our teaching principles
            </h2>
            <p className="text-base text-slate-600">
              Four commitments guide every syllabus we publish and every weekly critique we run.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_GOALS.map((goal) => (
              <div
                key={goal.number}
                className="p-6 rounded-xl border border-slate-200 bg-white space-y-2"
              >
                <p className="text-xs font-semibold text-blue-700 tabular-nums">
                  {goal.number}.
                </p>
                <h3 className="text-lg font-semibold text-slate-900">{goal.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {goal.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Academic & curriculum leadership
            </h2>
            <p className="text-base text-slate-600">
              Instructors remain active practitioners in software engineering, product design, and data science.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="p-6 rounded-xl border border-slate-200 bg-white flex flex-col space-y-4"
              >
                <div className="w-11 h-11 rounded-lg bg-slate-900 text-white text-sm font-semibold flex items-center justify-center">
                  {member.initials}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-slate-900">{member.name}</h3>
                  <p className="text-xs font-medium text-blue-700">{member.role}</p>
                  <p className="text-xs text-slate-500">{member.specialty}</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics & CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-slate-200">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-slate-800">{stat.label}</p>
                <p className="text-xs text-slate-500">{stat.context}</p>
              </div>
            ))}
          </div>

          <div className="p-8 sm:p-10 rounded-xl border border-slate-200 bg-slate-50 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl font-bold text-slate-900">
                Ready to start your next learning track?
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Create a student profile to explore upcoming cohorts, or reach out to our team with curriculum questions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
              >
                Create Account
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Contact Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
