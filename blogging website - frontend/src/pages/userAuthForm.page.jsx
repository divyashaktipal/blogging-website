import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import InputBox from '../components/input.component';
import { useAuth } from '../common/auth-context';

const UserAuthForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup } = useAuth();
  
  const isLoginPage = location.pathname === '/login';
  
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (isLoginPage) {
        await login({
          email: formData.email,
          password: formData.password
        });
      } else {
        if (formData.password !== formData.confirmPassword) {
          setErrors({ confirmPassword: 'Passwords do not match' });
          setIsLoading(false);
          return;
        }
        await signup({
          fullname: formData.fullname,
          email: formData.email,
          password: formData.password
        });
      }
      navigate('/');
    } catch (error) {
      setErrors({ form: error.message || 'An error occurred. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="h-cover flex items-center justify-center px-4">
      <div className="w-full max-w-md animate-slideUp">
        <h1 className="font-gelasio text-4xl md:text-5xl mb-4 font-bold">
          {isLoginPage ? 'Welcome Back' : 'Join Us'}
        </h1>
        <p className="text-dark-grey text-lg mb-8">
          {isLoginPage ? 'Sign in to your account' : 'Create your account to start blogging'}
        </p>

        {errors.form && (
          <div className="bg-red/10 border border-red text-red px-4 py-3 rounded-lg mb-6">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginPage && (
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <InputBox
                name="fullname"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullname}
                onChange={handleChange}
              />
              {errors.fullname && (
                <p className="text-red text-xs mt-2">{errors.fullname}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <InputBox
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="text-red text-xs mt-2">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <InputBox
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <p className="text-red text-xs mt-2">{errors.password}</p>
            )}
          </div>

          {!isLoginPage && (
            <div>
              <label className="block text-sm font-medium mb-2">Confirm Password</label>
              <InputBox
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmPassword && (
                <p className="text-red text-xs mt-2">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-opacity-80 disabled:opacity-50 transition-all"
          >
            {isLoading ? 'Loading...' : (isLoginPage ? 'Sign In' : 'Sign Up')}
          </button>
        </form>

        <p className="text-center text-dark-grey mt-6">
          {isLoginPage ? "Don't have an account? " : 'Already have an account? '}
          <a
            href={isLoginPage ? '/signup' : '/login'}
            className="text-black font-medium hover:underline"
          >
            {isLoginPage ? 'Sign Up' : 'Sign In'}
          </a>
        </p>
      </div>
    </section>
  );
};

export default UserAuthForm;
