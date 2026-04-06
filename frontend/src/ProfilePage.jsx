import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./ProfilePage.css";
import { LINK } from "./Const";

export default function ProfilePage() {
  const { user, logout, refreshAccessToken } = useAuth(); // ✅ added refreshAccessToken
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inspirationIndex, setInspirationIndex] = useState(0);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [emailData, setEmailData] = useState({
    currentEmail: '',
    newEmail: ''
  });

  const [profileImage, setProfileImage] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const inspirations = [
    { quote: "Faith is taking the first step even when you don't see the whole staircase.", author: "Martin Luther King Jr." },
    { quote: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setInspirationIndex((prev) => (prev + 1) % inspirations.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    fetchProfileData();
  }, [user, navigate]);

  // ✅ ADD fetchWithAuth HERE, before fetchProfileData
  const fetchWithAuth = async (url, options = {}) => {
    let token = localStorage.getItem("access_token");
    
    // ✅ Skip Content-Type for FormData
    const headers = { 
      ...options.headers, 
      Authorization: `Bearer ${token}`
    };
    
    // Remove Content-Type if using FormData
    if (options.body instanceof FormData) {
      delete headers['Content-Type'];
    }
    
    let response = await fetch(url, {
      ...options,
      headers,
    });
    
    if (response.status === 401) {
      token = await refreshAccessToken();
      if (!token) return null;
      
      const refreshHeaders = { 
        ...options.headers, 
        Authorization: `Bearer ${token}`
      };
      if (options.body instanceof FormData) {
        delete refreshHeaders['Content-Type'];
      }
      
      response = await fetch(url, {
        ...options,
        headers: refreshHeaders,
      });
    }
    return response;
  };

  // ✅ fetchProfileData now uses fetchWithAuth, and orders/addresses are independent
  const fetchProfileData = async () => {
    try {
      setLoading(true);
      
      // ✅ ORDERS from localStorage (like OrdersPage)
      const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
      console.log('📦 LocalStorage Orders:', savedOrders);
      
      // ✅ ADDRESSES from backend API (your input forms)
      const addressesRes = await fetchWithAuth(LINK + "/api/accounts/addresses/");
      const addressesData = addressesRes?.ok ? await addressesRes.json() : { addresses: [] };
      const savedAddresses = addressesData.addresses || addressesData.results || addressesData || [];
      
      console.log('🏠 Backend Addresses:', savedAddresses);
      
      setOrders(savedOrders);
      setAddresses(Array.isArray(savedAddresses) ? savedAddresses : []);
      
    } catch (error) {
      console.error("❌ Fetch error:", error);
      // Keep localStorage orders even if addresses fail
      const savedOrders = JSON.parse(localStorage.getItem('orders')) || [];
      setOrders(savedOrders);
      setAddresses([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try { await logout(); navigate("/"); }
    catch (error) { console.error("Logout failed:", error); }
  };

  // ✅ Uses fetchWithAuth, no manual token
  const handleAddAddressAPI = async (newAddress) => {
    try {
      if (addresses.length >= 3) { alert("You can only save up to 3 addresses."); return; }
      const response = await fetchWithAuth(LINK + "/api/accounts/addresses/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAddress),
      });
      const data = await response.json();
      console.log("Add address response:", data);
      if (response.ok) {
        setAddresses((prev) => [...prev, data]);
      } else {
        alert(data.error || "Failed to add address.");
      }
    } catch (error) {
      console.error("Add address failed:", error);
      alert("Error adding address.");
    }
  };

  // ✅ Uses fetchWithAuth, no manual token
  const handleDeleteAddress = async (id) => {
    try {
      const response = await fetchWithAuth(LINK + `/api/accounts/addresses/${id}/`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (response.ok) {
        setAddresses((prev) => prev.filter((a) => a.id !== id && a._id !== id));
      } else {
        alert(data.error || "Failed to delete address");
      }
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Error deleting address.");
    }
  };

  const handleChangePassword = () => setShowPasswordForm(true);
  const handleUpdateEmail = () => setShowEmailForm(true);

  // ✅ Uses fetchWithAuth, no manual token
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) { alert("Passwords don't match!"); return; }
    try {
      const response = await fetchWithAuth(LINK + "/api/accounts/change-password/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      });
      if (response.ok) {
        alert("Password changed successfully!");
        setShowPasswordForm(false);
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        const error = await response.json();
        alert(error.message || "Failed to change password");
      }
    } catch (error) {
      alert("Failed to change password. Please try again.");
    }
  };

  // ✅ Uses fetchWithAuth, no manual token
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetchWithAuth(LINK + "/api/accounts/update-email/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newEmail: emailData.newEmail }),
      });
      const data = await response.json();
      if (response.ok) {
        alert("✅ Email updated successfully!");
        setShowEmailForm(false);
        setEmailData({ currentEmail: '', newEmail: '' });
      } else {
        alert(data.error || data.message || "Failed to update email");
      }
    } catch (error) {
      alert("Failed to update email. Please try again.");
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploadingImage(true);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64Image = e.target.result.split(',')[1];
      try {
        const token = localStorage.getItem("access_token");
        const response = await fetch(LINK + "/api/accounts/profile-pic/", {
          method: "POST",
          headers: { 
            "Authorization": `Bearer ${token}`, 
            "Content-Type": "application/json" 
          },
          body: JSON.stringify({ 
            image: base64Image, 
            filename: file.name 
          }),
        });
        
        const data = await response.json();
        
        if (response.ok) {
          console.log('✅ New image URL:', data.profile_pic);
          
          // ✅ Save to localStorage so it persists on reload
          const updatedUser = { ...user, photoURL: data.profile_pic, photo: data.profile_pic };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          user.photoURL = data.profile_pic;
          user.photo = data.profile_pic;
          setProfileImage(data.profile_pic);
          
          alert("✅ Profile picture updated!");
          // No reload needed - image shows instantly!
        } else {
          alert("❌ " + data.error);
        }
      } catch (error) {
        alert("❌ " + error.message);
      } finally {
        setUploadingImage(false);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!user || loading) {
    return (
      <>
        <Navbar />
        <div className="profile-main" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '2rem', marginBottom: '1rem'}}>Loading your profile...</div>
            <div className="loading-spinner"></div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="profile-main">
        <section className="profile-hero">
          <div className="container">
            <div className="profile-header">
              <div className="profile-avatar">
                <img 
                  src={profileImage || user.photoURL || user.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || user.email)}&size=160&background=d4a574&color=fff`} 
                  alt={user.displayName || user.email}
                />
                <label htmlFor="profile-image-upload" className={`avatar-edit ${uploadingImage ? 'uploading' : ''}`}>
                  {uploadingImage ? '⏳' : '✏️'}
                </label>
                <input
                  id="profile-image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                  disabled={uploadingImage}
                />
              </div>
              <div className="profile-info">
                <h1>{user.displayName || user.email.split('@')[0]}</h1>
                {/* ✅ REMOVED EMAIL DISPLAY */}
                <div className="profile-stats">
                  <div className="stat">
                    <span className="stat-number">{orders.length}</span>
                    <span>Total Orders</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">{addresses.length}</span>
                    <span>Addresses</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ✅ PASSWORD & EMAIL MODALS */}
        {showPasswordForm && (
          <div className="modal-overlay" onClick={() => setShowPasswordForm(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>Change Password</h3>
              <form onSubmit={handlePasswordSubmit}>
                <input
                  type="password"
                  placeholder="Current Password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                  required
                />
                <input
                  type="password"
                  placeholder="New Password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                  required
                />
                <div className="modal-buttons">
                  <button type="submit" className="btn-primary">Update Password</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowPasswordForm(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showEmailForm && (
          <div className="modal-overlay" onClick={() => setShowEmailForm(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>Update Email</h3>
              <form onSubmit={handleEmailSubmit}>
                <input
                  type="email"
                  placeholder="New Email Address"
                  value={emailData.newEmail}
                  onChange={(e) => setEmailData({...emailData, newEmail: e.target.value})}
                  required
                />
                <p className="modal-note">We'll send a verification link to your new email.</p>
                <div className="modal-buttons">
                  <button type="submit" className="btn-primary">Send Verification</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowEmailForm(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="container">
          <div className="profile-grid">
            <section className="profile-orders">
              <div className="section-header">
                <h2>Recent Orders ({orders.length})</h2>
                {orders.length > 4 && (
                  <button 
                    className="btn-secondary" 
                    onClick={() => navigate('/orders')}
                  >
                    View All →
                  </button>
                )}
              </div>
              
              {loading ? (
                <div className="loading-orders">
                  <div className="loading-spinner-sm"></div>
                  <p>Loading orders...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📦</div>
                  <p>No orders yet. <a href="/shop">Start shopping!</a></p>
                </div>
              ) : (
                <div className="orders-scroll-container">
                  <div className="orders-list">
                    {orders.slice(0, 8).map((order, index) => (  // Show up to 8 for scroll
                      <div 
                        key={order.id || order._id || index}
                        className="order-card"
                        onClick={() => navigate(`/order/${order.id || order._id}`)}
                      >
                        <div className="order-header">
                          <span className="order-id">#{order.id?.slice(-6) || 'N/A'}</span>
                          <span className={`order-status ${order.status?.toLowerCase() || 'processing'}`}>
                            {order.status || 'Processing'}
                          </span>
                        </div>
                        <div className="order-details">
                          <div className="order-items">
                            <span>{order.items?.length || 1} items</span>
                            {order.items?.[0]?.name && (
                              <small>{order.items[0].name.slice(0, 25)}...</small>
                            )}
                          </div>
                          <div className="order-meta">
                            <span className="order-date">
                              {order.date || order.createdAt ? new Date(order.date || order.createdAt).toLocaleDateString('short') : 'Recent'}
                            </span>
                            <strong className="order-total">
                              ${Number(order.total || 0).toFixed(2)}
                            </strong>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* ✅ REAL SIDEBAR */}
            <aside className="profile-sidebar">
              {/* Addresses */}
              <div className="profile-card">
                <h3>Saved Addresses ({addresses.length})</h3>
                {addresses.length === 0 ? (
                  <div className="empty-state">
                    <p>No addresses saved yet</p>
                    <button className="btn-secondary" onClick={() => {
                      const street = prompt("Street (e.g. 123 Main St)");
                      if (!street) return;
                      const city = prompt("City");
                      if (!city) return;
                      const country = prompt("Country");
                      if (!country) return;
                      const zipCode = prompt("ZIP / Postal Code");
                      if (!zipCode) return;
                      handleAddAddressAPI({ street, city, country, zipCode });
                    }}>
                      + Add First Address
                    </button>
                  </div>
                ) : (
                  <>
                    {addresses.map((addr) => (
                      <div 
                        key={addr.id || addr._id} 
                        className={`address ${addr.isDefault ? 'default' : ''}`}
                      >
                        <div>
                          <p>{addr.street || addr.address1}, {addr.city}</p>
                          <p>{addr.country}, {addr.zipCode || addr.postalCode}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            className="btn-danger"
                            style={{ 
                              background: "#fbc531", 
                              color: "#1e1e2f", 
                              width: "100%",
                              padding: "0.6rem",  
                              fontSize: "0.9rem",
                              marginTop: "0.5rem",
                            }}
                            onClick={() => handleDeleteAddress(addr.id || addr._id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    ))}
                    <button className="btn-secondary" onClick={() => {
                      if (addresses.length >= 3) { alert("You can only save up to 3 addresses."); return; }
                      const street = prompt("Street (e.g. 123 Main St)");
                      if (!street) return;
                      const city = prompt("City");
                      if (!city) return;
                      const country = prompt("Country");
                      if (!country) return;
                      const zipCode = prompt("ZIP / Postal Code");
                      if (!zipCode) return;
                      handleAddAddressAPI({ street, city, country, zipCode });
                    }}>
                      + Add New Address
                    </button>
                  </>
                )}
              </div>


              {/* ✅ DAILY INSPIRATION CAROUSEL */}
              <div className="profile-card faith-card">
                <h3>🌟 Daily Inspiration</h3>
                <div className="inspiration-carousel">
                  <blockquote className="inspiration-quote">
                    "{inspirations[inspirationIndex].quote}"
                  </blockquote>
                  <cite className="inspiration-author">
                    — {inspirations[inspirationIndex].author}
                  </cite>
                  <div className="carousel-dots">
                    {inspirations.map((_, idx) => (
                      <span
                        key={idx}
                        className={`dot ${idx === inspirationIndex ? 'active' : ''}`}
                        onClick={() => setInspirationIndex(idx)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* ✅ FIXED ACCOUNT SETTINGS */}
              <div className="profile-card">
                <h3>Account Settings</h3>
                <button className="btn-link" onClick={handleChangePassword}>
                  🔐 Change Password
                </button>
                <button className="btn-link" onClick={handleUpdateEmail}>
                  ✉️ Update Email
                </button>
                <button className="btn-danger" onClick={handleLogout}>
                  🚪 Log Out
                </button>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}