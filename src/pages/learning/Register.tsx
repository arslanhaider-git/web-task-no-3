import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff, Info } from 'lucide-react';

interface RegisterErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptedTerms?: string;
}

interface StrengthResult {
  score: number;
  label: 'Empty' | 'Weak' | 'Fair' | 'Good' | 'Strong';
  barColor: string;
  textColor: string;
}

function evaluatePasswordStrength(password: string): StrengthResult {
  if (!password) {
    return {
      score: 0,
      label: 'Empty',
      barColor: 'bg-slate-200',
      textColor: 'text-slate-500',
    };
  }

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) {
    return { score: 1, label: 'Weak', barColor: 'bg-red-600', textColor: 'text-red-700' };
  }
  if (score === 2) {
    return { score: 2, label: 'Fair', barColor: 'bg-amber-500', textColor: 'text-amber-700' };
  }
  if (score === 3) {
    return { score: 3, label: 'Good', barColor: 'bg-blue-600', textColor: 'text-blue-700' };
  }
  return { score: 4, label: 'Strong', barColor: 'bg-emerald-600', textColor: 'text-emerald-700' };
}

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState('Full-Stack TypeScript & React Architecture');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [registeredUser, setRegisteredUser] = useState<{
    fullName: string;
    email: string;
    track: string;
  } | null>(null);

  const strength = useMemo(() => evaluatePasswordStrength(password), [password]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: RegisterErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      nextErrors.acceptedTerms = 'Please confirm that you understand this is a frontend demo.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setRegisteredUser({
      fullName: fullName.trim(),
      email: email.trim(),
      track,
    });
  };

  return (
    <div className="bg-slate-50/70 flex-1 py-12 sm:py-16">
      <div className="max-w-lg mx-auto px-4 sm:px-6">
        <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Create your student account
            </h1>
            <p className="text-sm text-slate-600">
              Choose an initial learning track and set up your NovaLearn profile.
            </p>
          </div>

          <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-600 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <p>
              Frontend registration demonstration. Form validation and password strength checks run in the browser without creating a persistent backend account.
            </p>
          </div>

          {registeredUser ? (
            <div className="space-y-5 pt-2">
              <div
                role="status"
                className="p-4 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 text-sm flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">
                    Account preview created for {registeredUser.fullName}
                  </p>
                  <p className="text-xs text-emerald-800">
                    Email: {registeredUser.email} · Selected track: {registeredUser.track}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  to="/"
                  className="flex-1 text-center px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
                >
                  Explore Courses
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setRegisteredUser(null);
                    setPassword('');
                    setConfirmPassword('');
                  }}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  Reset Form
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="reg-name"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                  }}
                  placeholder="Arslan Haider"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="you@university.edu"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-track"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Primary learning track
                </label>
                <select
                  id="reg-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                >
                  <option value="Full-Stack TypeScript & React Architecture">
                    Full-Stack TypeScript & React Architecture
                  </option>
                  <option value="Systematic UI & Product Interface Design">
                    Systematic UI & Product Interface Design
                  </option>
                  <option value="Applied SQL, Python & Decision Analytics">
                    Applied SQL, Python & Decision Analytics
                  </option>
                  <option value="Node.js APIs, Auth & Cloud Deployment">
                    Node.js APIs, Auth & Cloud Deployment
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: undefined });
                    }}
                    placeholder="At least 8 characters"
                    className="w-full pl-3.5 pr-11 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-500 hover:text-slate-900"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Live Password Strength Indicator */}
                {password.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                      {[1, 2, 3, 4].map((step) => (
                        <div
                          key={step}
                          className={`h-1.5 rounded-full transition-colors ${
                            strength.score >= step ? strength.barColor : 'bg-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                    <p className={`text-xs font-medium ${strength.textColor}`}>
                      Password strength: {strength.label} (use 8+ chars, upper/lowercase, numbers, and symbols)
                    </p>
                  </div>
                )}

                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.password}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-confirm-password"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Confirm password
                </label>
                <input
                  id="reg-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) {
                      setErrors({ ...errors, confirmPassword: undefined });
                    }
                  }}
                  placeholder="Re-enter your password"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                />
                {errors.confirmPassword && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.confirmPassword}</p>
                )}
              </div>

              <div>
                <label className="inline-flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => {
                      setAcceptedTerms(e.target.checked);
                      if (errors.acceptedTerms) {
                        setErrors({ ...errors, acceptedTerms: undefined });
                      }
                    }}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                  />
                  <span>
                    I agree to the NovaLearn student honor code and understand this form runs as a frontend demonstration.
                  </span>
                </label>
                {errors.acceptedTerms && (
                  <p className="mt-1.5 text-xs text-red-700">{errors.acceptedTerms}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Create Account
              </button>
            </form>
          )}

          <p className="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-blue-700 hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
