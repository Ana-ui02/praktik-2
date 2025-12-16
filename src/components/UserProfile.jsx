import React from "react";

const UserProfile = ({ user, isLoggedIn }) => {
  // Jika belum login, tampilkan pesan
  if (!user) {
    return (
      <div className="alert">
        <h3>Silakan login terlebih dahulu</h3>
      </div>
    );
  }

  // Jika login, tampilkan profil menggunakan Fragment
  return (
    <>
      <div className="profile-header">
        <h2>Profil Pengguna</h2>
        <img
          src={user.avatar || "/default-avatar.png"}
          alt="avatar"
          className="avatar"
        />
      </div>

      <div className="profile-details">
        <p><strong>Nama:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Bergabung sejak:</strong> 
{new Date(user.joinDate).toLocaleDateString()}</p>
      </div>
    </>
  );
};

export default UserProfile;
