import { useState } from 'react';
import InputBox from '../components/input.component';

const EditProfilePage = () => {
  const [profile, setProfile] = useState({
    fullname: 'John Doe',
    email: 'john@example.com',
    bio: 'Passionate about web development',
    avatar: 'https://via.placeholder.com/150x150?text=Profile'
  });

  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/user/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(profile)
      });

      if (response.ok) {
        setMessage('Profile updated successfully!');
      } else {
        setMessage('Failed to update profile');
      }
    } catch (error) {
      setMessage('An error occurred');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="h-cover">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="font-gelasio text-4xl font-bold mb-8">Edit Profile</h1>

        {message && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar */}
          <div>
            <label className="block text-sm font-medium mb-4">Profile Picture</label>
            <div className="flex items-center gap-6">
              <img
                src={profile.avatar}
                alt="Profile"
                className="w-24 h-24 rounded-full"
              />
              <div className="flex-1">
                <div className="border-2 border-dashed border-dark-grey/30 rounded-lg p-6 text-center cursor-pointer hover:border-purple transition-colors">
                  <i className="fi fi-rr-file-image text-2xl text-dark-grey mb-2 block"></i>
                  <p className="text-sm text-dark-grey">Upload new image</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <InputBox
              name="fullname"
              value={profile.fullname}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <InputBox
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="Enter your email"
              disabled
            />
            <p className="text-xs text-dark-grey mt-2">Email cannot be changed</p>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium mb-2">Bio</label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              placeholder="Tell us about yourself"
              rows="4"
              className="w-full bg-grey px-4 py-3 rounded-lg border border-dark-grey/20 focus:border-purple outline-none"
            ></textarea>
            <p className="text-xs text-dark-grey mt-2">
              {profile.bio.length}/160 characters
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-6">
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 bg-black text-white py-3 rounded-lg font-medium hover:bg-opacity-80 disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              className="flex-1 border border-black text-black py-3 rounded-lg font-medium hover:bg-black hover:text-white"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EditProfilePage;
