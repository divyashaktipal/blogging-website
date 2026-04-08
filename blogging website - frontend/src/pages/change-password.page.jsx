import { useState } from 'react';
import InputBox from '../components/input.component';

const ChangePasswordPage = () => {
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPasswords(prev => ({
      ...prev,
      [name]: value
    }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    // Validation
    if (passwords.newPassword !== passwords.confirmPassword) {
      setErrors({ confirmPassword: 'Passwords do not match' });
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/user/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword
        })
      });

      if (response.ok) {
        setMessage('Password changed successfully!');
        setPasswords({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      } else {
        const data = await response.json();
        setMessage(data.message || 'Failed to change password');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="h-cover">
      <div className="max-w-xl mx-auto px-4 py-8">
        <h1 className="font-gelasio text-4xl font-bold mb-2">Change Password</h1>
        <p className="text-dark-grey mb-8">Update your password to keep your account secure.</p>

        {message && (
          <div className={`px-4 py-3 rounded-lg mb-6 border ${
            message.includes('successfully')
              ? 'bg-green-50 border-green-200 text-green-700'
              : 'bg-red/10 border-red text-red'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Current Password</label>
            <InputBox
              name="currentPassword"
              type="password"
              placeholder="Enter your current password"
              value={passwords.currentPassword}
              onChange={handleChange}
            />
            {errors.currentPassword && (
              <p className="text-red text-xs mt-2">{errors.currentPassword}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">New Password</label>
            <InputBox
              name="newPassword"
              type="password"
              placeholder="Enter your new password"
              value={passwords.newPassword}
              onChange={handleChange}
            />
            {errors.newPassword && (
              <p className="text-red text-xs mt-2">{errors.newPassword}</p>
            )}
            <p className="text-xs text-dark-grey mt-2">
              Must be at least 8 characters
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Confirm New Password</label>
            <InputBox
              name="confirmPassword"
              type="password"
              placeholder="Confirm your new password"
              value={passwords.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <p className="text-red text-xs mt-2">{errors.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-opacity-80 disabled:opacity-50"
          >
            {isLoading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ChangePasswordPage;
