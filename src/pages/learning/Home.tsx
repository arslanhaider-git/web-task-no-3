import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  Clock,
  BookOpen,
  X,
} from 'lucide-react';
import heroWorkspaceImg from '../../assets/images/novalearn_hero_workspace_1796798221875.jpg';
import courseStudioImg from '../../assets/images/novalearn_course_studio_1796798222332.jpg';
import {
  Course,
  CourseCategory,
  FAQ_ITEMS,
  FEATURED_COURSES,
  HERO_STATS,
  PLATFORM_BENEFITS,
  TESTIMONIALS,
} from '../../data/learningData';

const CATEGORIES: CourseCategory[] = ['All', 'Engineering', 'Design', 'Data'];
const SAVED_STORAGE_KEY = 'novalearn_saved_courses';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('All');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: 'idle' | 'error' | 'success';
    message: string;
  }>({ type: 'idle', message: '' });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage write issues in restricted frames
    }
  }, [savedIds]);

  const filteredCourses =
    selectedCategory === 'All'
      ? FEATURED_COURSES
      : FEATURED_COURSES.filter((course) => course.category === selectedCategory);

  const toggleSaveCourse = (courseId: string) => {
    setSavedIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setNewsletterStatus({
        type: 'error',
        message: 'Please enter a valid email address before subscribing.',
      });
      return;
    }

    setNewsletterStatus({
      type: 'success',
      message: `Subscribed ${trimmed} to the bi-weekly NovaLearn syllabus digest.`,
    });
    setNewsletterEmail('');
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-medium text-blue-700">
                Cohort-supported online learning · Engineering, Design & Data
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                Build practical skills that hold up in real work
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                NovaLearn pairs structured weekly projects with practitioner code and design reviews so students graduate with portfolio work they can explain and defend.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#featured-courses"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Courses
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/about"
                  className="inline-flex items-center px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                >
                  How NovaLearn Works
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
                <img
                  src={heroWorkspaceImg}
                  alt="Students collaborating on laptops in a sunlit modern learning studio"
                  width={1200}
                  height={670}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Statistics Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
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
        </div>
      </section>

      {/* Featured Courses */}
      <section id="featured-courses" className="py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Featured curriculum tracks
              </h2>
              <p className="text-base text-slate-600">
                Filter by discipline and inspect any syllabus to preview weekly deliverables and learning outcomes.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter courses by category"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
            >
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const isSaved = savedIds.includes(course.id);
              return (
                <article
                  key={course.id}
                  className="flex flex-col justify-between p-6 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-3">
                      <span className="font-medium text-blue-700">
                        {course.category} · {course.level}
                      </span>
                      <span className="tabular-nums">{course.rating} / 5</span>
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {course.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {course.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        {course.lessons} lessons
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveCourse(course)}
                        className="flex-1 px-4 py-2 text-sm font-semibold text-slate-900 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap"
                      >
                        View Syllabus
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaveCourse(course.id)}
                        aria-pressed={isSaved}
                        aria-label={isSaved ? `Remove ${course.title} from saved list` : `Save ${course.title}`}
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors shrink-0 ${
                          isSaved
                            ? 'bg-blue-50 border-blue-200 text-blue-700'
                            : 'bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits & Study Workflow */}
      <section className="py-16 lg:py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
                <img
                  src={courseStudioImg}
                  alt="Laptop showing code and wireframes alongside a handwritten study notebook"
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="space-y-2 mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Designed for retention, not passive watching
                </h2>
                <p className="text-base text-slate-600">
                  Every track follows a deliberate rhythm from concept breakdown to reviewed implementation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {PLATFORM_BENEFITS.map((benefit) => (
                  <div
                    key={benefit.number}
                    className="p-5 rounded-xl border border-slate-200 bg-white space-y-2"
                  >
                    <p className="text-xs font-semibold text-blue-700 tabular-nums">
                      {benefit.number}.
                    </p>
                    <h3 className="text-base font-semibold text-slate-900">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Student outcomes
            </h2>
            <p className="text-base text-slate-600">
              Graduates apply NovaLearn capstone projects directly to internships, portfolio reviews, and full-time roles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between p-6 rounded-xl border border-slate-200 bg-white space-y-6"
              >
                <blockquote className="text-sm text-slate-700 leading-relaxed">
                  “{item.quote}”
                </blockquote>
                <figcaption className="pt-4 border-t border-slate-100 space-y-1">
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-600">
                    {item.role} · {item.organization}
                  </p>
                  <p className="text-xs text-slate-500">{item.courseTaken}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion & Newsletter */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Frequently asked questions
                </h2>
                <p className="text-base text-slate-600">
                  Practical details on pacing, prerequisites, and mentor feedback.
                </p>
              </div>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left py-1 text-base font-semibold text-slate-900 hover:text-blue-700 transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50 space-y-5">
                <div className="space-y-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    Get the syllabus digest
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Receive upcoming cohort dates, sample project briefs, and free study guides every two weeks.
                  </p>
                </div>

                <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
                  <div>
                    <label
                      htmlFor="newsletter-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus.type !== 'idle') {
                          setNewsletterStatus({ type: 'idle', message: '' });
                        }
                      }}
                      placeholder="you@university.edu"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    Subscribe to Digest
                  </button>

                  {newsletterStatus.type !== 'idle' && (
                    <p
                      role="status"
                      className={`text-xs font-medium ${
                        newsletterStatus.type === 'error'
                          ? 'text-red-700'
                          : 'text-emerald-700'
                      }`}
                    >
                      {newsletterStatus.message}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Syllabus Modal */}
      {activeCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50"
          onClick={() => setActiveCourse(null)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-blue-700">
                  {activeCourse.category} · {activeCourse.level} · {activeCourse.duration}
                </p>
                <h3 id="course-modal-title" className="text-xl font-bold text-slate-900">
                  {activeCourse.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Led by {activeCourse.instructor} ({activeCourse.instructorRole}) · {activeCourse.enrolled}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCourse(null)}
                aria-label="Close syllabus preview"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{activeCourse.summary}</p>

            <div className="space-y-2.5">
              <h4 className="text-sm font-semibold text-slate-900">Key outcomes</h4>
              <ul className="space-y-2">
                {activeCourse.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-sm font-semibold text-slate-900">Weekly syllabus</h4>
              <ul className="space-y-1.5 text-sm text-slate-600">
                {activeCourse.syllabus.map((module) => (
                  <li key={module} className="py-1.5 border-b border-slate-100 last:border-b-0">
                    {module}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => toggleSaveCourse(activeCourse.id)}
                className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
              >
                {savedIds.includes(activeCourse.id) ? 'Saved to List' : 'Save Course'}
              </button>
              <Link
                to="/register"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Enroll in Track
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
