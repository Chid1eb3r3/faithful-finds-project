import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./Navbar";     
import Footer from "./Footer";  
import "./ProfileEdit.css";

export default function ProfileEdit() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(user?.photo);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith('image/')) {
      alert('Please select a valid image');
      return;
    }

    // Image preview
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);

    setLoading(true);
    
    try {
      const token = localStorage.getItem("access_token");  // ✅ Fixed token name
      const formData = new FormData();
      formData.append("profile_pic", file);  // ✅ Fixed field name
      formData.append("username", user.username);  // ✅ Added username

      const res = await fetch('http://127.0.0.1:8000/api/accounts/profile-pic/', {
        method: "POST",
        // ✅ Removed Authorization (backend allows public upload)
        body: formData
      });

      const data = await res.json();
      
      if (res.ok) {
        const fullPhotoUrl = `http://127.0.0.1:8000${data.profile_pic}`;  // ✅ Fixed response field
        const updatedUser = { 
          ...user, 
          photo: fullPhotoUrl  
        };
        login(updatedUser, token);
        alert('✅ Profile picture updated!');
        navigate("/profile");
      } else {
        alert(data.error || 'Upload failed');
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert('Upload failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="profile-edit-main">
        <div className="edit-container">
          <h2>📸 Update Profile Picture</h2>
          <p className="edit-subtitle">Choose a photo to personalize your profile</p>
          
          <div className="photo-preview">
            <img src={preview || '/default-avatar.jpg'} alt="Preview" />
            <label className="upload-btn">
              {loading ? 'Uploading...' : 'Choose New Photo'}
              <input 
                type="file" 
                accept="image/jpeg,image/png,image/gif"
                onChange={handleUpload}
                disabled={loading}
              />
            </label>
          </div>
          
          <div className="edit-actions">
            <button 
              onClick={() => navigate("/profile")}
              disabled={loading}
              className="btn-back"
            >
              ← Back to Profile
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}