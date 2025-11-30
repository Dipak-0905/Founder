import React, { useState } from "react";
import axios from "axios";
import { FaMapMarkerAlt } from "react-icons/fa";
import "./Github.css";

const Gituser = () => {
    const [username, setUsername] = useState("");
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username.trim()) return;

        setLoading(true);
        setError(null);

        try {
            const response = await axios.get(`https://api.github.com/users/${username}`);
            setProfile(response.data);
        } catch (error) {
            setProfile(null);
            console.error("Error fetching user:", error);
            setError("User Not Found");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container text-center mt-5">
            <h1 className="main-heading">Github Analyzer Detect</h1>

            <form className="search-form" onSubmit={handleSubmit}>
                <input
                    className="search-input"
                    type="text"
                    placeholder="Enter GitHub username..."
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                />
                <button type="submit" className="search-btn" disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </button>
            </form>

            {error && <p className="error-msg">{error}</p>}

            {profile && (
                <div className="profile-container">
                    {/* TOP SECTION */}
                    <div className="profile-content">
                        <img 
                            src={profile.avatar_url} 
                            className="profile-avatar" 
                            alt={`${profile.login}'s avatar`} 
                        />
                        
                        <div className="profile-info">
                            <div className="profile-header">
                                <div className="profile-name">{profile.name || profile.login}</div>
                                <div className="profile-created">
                                    Joined: {new Date(profile.created_at).toLocaleDateString()}
                                </div>
                            </div>

                            <a
                                href={profile.html_url}
                                className="profile-username"
                                target="_blank"
                                rel="noreferrer"
                            >
                                @{profile.login}
                            </a>

                            {profile.bio && <p className="user-bio">{profile.bio}</p>}
                        </div>
                    </div>

                    {/* STATS BOX */}
                    <div className="profile-stats">
                        <div className="stat-item">
                            <span className="stat-number">{profile.public_repos}</span>
                            <span className="stat-label">Repositories</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{profile.followers}</span>
                            <span className="stat-label">Followers</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{profile.following}</span>
                            <span className="stat-label">Following</span>
                        </div>
                    </div>

                    {/* LOCATION */}
                    {profile.location && (
                        <p className="profile-location">
                            <FaMapMarkerAlt /> {profile.location}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Gituser;