import SocialLayout from "../components/dashboard/SocialLayout";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ImageUploader from "../components/ImageUploader";
import {
  ArrowLeft,
  MapPin,
  Pencil,
  Globe,
  Compass,
  Brain,
  Smile,
  Users,
  Palette,
  Award,
  Sparkles,
  X,
  Save,
} from "lucide-react";

import toast from "react-hot-toast";

import Avatar from "../components/Avatar";
import PostCard from "../components/dashboard/PostCard";

import { useAuth } from "../context/AuthContext";
import { getUserPosts } from "../api/postApi";

import {
  getMyProfile,
  getUserProfile,
  updateMyProfile,
} from "../api/profileApi";

// Experience worlds

const worlds = {
  EXPLORE: {
    name: "Explore",
    icon: Globe,
    color: "#38BDF8",
  },
  ADVENTURE: {
    name: "Adventure",
    icon: Compass,
    color: "#4ADE80",
  },
  CURIOSITY: {
    name: "Curiosity",
    icon: Brain,
    color: "#A78BFA",
  },
  JOY: {
    name: "Joy",
    icon: Smile,
    color: "#FBBF24",
  },
  CONNECT: {
    name: "Connect",
    icon: Users,
    color: "#2DD4BF",
  },
  CREATIVE: {
    name: "Creative",
    icon: Palette,
    color: "#F472B6",
  },
};

export default function Profile() {

  const { username } = useParams();

  const { user, refreshUser } = useAuth();

  const isOwnProfile =
    !username || username === user?.username;

  // Profile states

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Edit profile states

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [imagePending, setImagePending] = useState(false);
  // Experience timeline states

  const [userPosts, setUserPosts] = useState([]);

  const [timelineError, setTimelineError] =
    useState("");

  const [timelineLoading, setTimelineLoading] =
    useState(false);

  const [timelineReload, setTimelineReload] =
    useState(0);

  // Edit profile form

  const [form, setForm] = useState({
    fullName: "",
    bio: "",
    country: "",
    profileImageUrl: "",
  });

  // Load user profile

  useEffect(() => {

    let active = true;

    const loadProfile = async () => {

      setLoading(true);
      setError("");
      setEditing(false);
      setProfile(null);
      setUserPosts([]);

      try {

        const data = isOwnProfile
          ? await getMyProfile()
          : await getUserProfile(username);

        if (active) {
          setProfile(data);
        }

      } catch (error) {

        if (active) {

          setError(
            error.response?.data?.message ||
            "Unable to load this profile."
          );

        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    };

    loadProfile();

    return () => {
      active = false;
    };

  }, [username, isOwnProfile]);

  // Load experience posts

  useEffect(() => {

    if (!profile?.username) return;

    let active = true;

    const loadUserPosts = async () => {

      setTimelineLoading(true);
      setTimelineError("");
      setUserPosts([]);

      try {

        const data = await getUserPosts(
          profile.username
        );

        if (active) {
          setUserPosts(data.content || []);
        }

      } catch (error) {

        if (active) {

          setTimelineError(
            error.response?.data?.message ||
            "Unable to load experience posts."
          );

        }

      } finally {

        if (active) {
          setTimelineLoading(false);
        }

      }
    };

    loadUserPosts();

    return () => {
      active = false;
    };

  }, [profile?.username, timelineReload]);

  // Open edit profile modal

  const openEditor = () => {

    setForm({
      fullName: profile.fullName || "",
      bio: profile.bio || "",
      country: profile.country || "",
      profileImageUrl:
        profile.profileImageUrl || "",
    });

    setEditing(true);
  };

  // Handle form changes

  const handleChange = (event) => {

    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save updated profile

  const handleSave = async (event) => {

  event.preventDefault();

  if (imagePending) {
    toast.error("Please upload your selected image first.");
    return;
  }

  setSaving(true);

    try {

      const updated = await updateMyProfile({
        fullName: form.fullName.trim(),
        bio: form.bio.trim(),
        country: form.country.trim(),
        profileImageUrl:
          form.profileImageUrl.trim(),
      });

      setProfile(updated);
      setEditing(false);

      // Refresh timeline author information

      setTimelineReload(
        (previous) => previous + 1
      );

      toast.success(
        "Profile updated successfully!"
      );

      try {

        await refreshUser();

      } catch {

        toast.error(
          "Profile saved. Refresh the page to update your account display."
        );

      }

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Unable to update profile."
      );

    } finally {

      setSaving(false);

    }
  };

  // Update a post in the timeline

  const handlePostUpdated = (updatedPost) => {

    setUserPosts((previous) =>
      previous.map((post) =>
        post.id === updatedPost.id
          ? updatedPost
          : post
      )
    );
  };

  // Remove deleted post from timeline

  const handlePostDeleted = (postId) => {

    setUserPosts((previous) =>
      previous.filter(
        (post) => post.id !== postId
      )
    );
  };

  // Reload experience timeline

  const refreshTimeline = () => {

    setTimelineReload(
      (previous) => previous + 1
    );
  };

  // Loading screen

  if (loading) {

    return (

      <div className="profile-page">

        <p>Loading your universe...</p>

      </div>

    );
  }

  // Error screen

  if (error || !profile) {

    return (

      <div className="profile-page">

        <p>
          {error || "Profile not found."}
        </p>

        <Link to="/home">
          Return to home
        </Link>

      </div>

    );
  }

  return (

    <SocialLayout>
    <motion.main
      className="profile-page social-profile"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >

      {/* Back to dashboard */}

      <Link
        to="/home"
        className="profile-back"
      >

        <ArrowLeft size={18} />

        Back to universe

      </Link>

      {/* Profile header */}

      <section className="profile-card">

        <div className="profile-cover">

          <span>
            {isOwnProfile
              ? "MY PERSONAL UNIVERSE"
              : "EXPLORER'S UNIVERSE"}
          </span>

          <Sparkles size={45} />

        </div>

        <div className="profile-content">

          <div className="profile-identity">

            <Avatar
              name={profile.fullName}
              image={profile.profileImageUrl}
              size={100}
            />

            {isOwnProfile && (

              <button
                className="profile-edit-button"
                onClick={openEditor}
              >

                <Pencil size={16} />

                Edit profile

              </button>

            )}

          </div>

          <h1>{profile.fullName}</h1>

          <p className="profile-username">

            @{profile.username}

          </p>

          <div className="profile-location">

            <MapPin size={16} />

            {profile.country || "Earth"}

          </div>

          <p className="profile-bio">

            {profile.bio ||
              "Every explorer has a story waiting to be told."}

          </p>

          {/* Profile statistics */}

          <div className="profile-stats">

            <div>

              <strong>
                {profile.xp ?? 0}
              </strong>

              <span>Total XP</span>

            </div>

            <div>

              <strong>
                {profile.level ?? 1}
              </strong>

              <span>Level</span>

            </div>

            <div>

              <strong>
                {profile.interests?.length || 0}
              </strong>

              <span>Interests</span>

            </div>

          </div>

        </div>

      </section>

      {/* User interests */}

      <section className="profile-section">

        <h2>
          {isOwnProfile
            ? "My interests"
            : "Interests"}
        </h2>

        <div className="profile-interests">

          {profile.interests?.map(
            (interest) => (

              <span key={interest.id}>

                {interest.name}

              </span>

            )
          )}

          {!profile.interests?.length && (

            <p>
              No interests selected yet.
            </p>

          )}

        </div>

      </section>

      {/* Favourite experience worlds */}

      <section className="profile-section">

        <h2>Favourite experience worlds</h2>

        <div className="profile-world-grid">

          {profile.preferredWorlds?.map(
            (value) => {

              const world = worlds[value];

              if (!world) return null;

              const Icon = world.icon;

              return (

                <motion.div
                  key={value}
                  whileHover={{ y: -4 }}
                  className="profile-world"
                  style={{
                    "--world-color": world.color,
                  }}
                >

                  <Icon size={30} />

                  <strong>
                    {world.name}
                  </strong>

                </motion.div>

              );
            }
          )}

          {!profile.preferredWorlds?.length && (

            <p>
              No favourite worlds selected yet.
            </p>

          )}

        </div>

      </section>

      {/* Life Passport summary */}

      <section className="profile-section">

        <div className="passport-summary">

          <Award
            size={42}
            color="#FBBF24"
          />

          <div>

            <h2>Life Passport</h2>

            <p>

              Level {profile.level ?? 1}

              {" · "}

              {profile.xp ?? 0} XP earned

            </p>

            <small>

              Your experiences will become
              part of your life journey.

            </small>

          </div>

        </div>

      </section>

      {isOwnProfile && <nav className="social-tabs"><a href="#profile-posts">Posts</a><Link to="/creative">Creative</Link><Link to="/adventure">Adventures</Link><Link to="/passport">Achievements</Link><Link to="/connect?tab=FRIENDS">Connections</Link></nav>}
      {/* Experience Timeline */}

      <section className="profile-section" id="profile-posts">

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            marginBottom: "20px",
          }}
        >

          <h2>Experience timeline</h2>

          <button
            type="button"
            className="profile-edit-button"
            onClick={refreshTimeline}
            disabled={timelineLoading}
          >

            {timelineLoading
              ? "Loading..."
              : "Refresh"}

          </button>

        </div>

        {/* Timeline loading */}

        {timelineLoading && (

          <div className="profile-empty">

            <Sparkles size={30} />

            <p>Loading experiences...</p>

          </div>

        )}

        {/* Timeline error */}

        {timelineError && (

          <div className="profile-empty">

            <p>{timelineError}</p>

            <button
              className="profile-edit-button"
              onClick={refreshTimeline}
            >

              Try again

            </button>

          </div>

        )}

        {/* No posts available */}

        {!timelineLoading &&
          !timelineError &&
          userPosts.length === 0 && (

            <div className="profile-empty">

              <Sparkles size={35} />

              <h3>
                No experiences shared yet
              </h3>

              <p>

                {isOwnProfile
                  ? "Share your first experience and begin your WonderVerse journey."
                  : "This explorer has not shared any experiences yet."}

              </p>

              {isOwnProfile && (

                <Link
                  to="/home"
                  className="profile-edit-button"
                >

                  Share an experience

                </Link>

              )}

            </div>

          )}

        {/* Display actual experience posts */}

        {!timelineLoading &&
          !timelineError &&
          userPosts.length > 0 && (

            <div
              className="wv-dashboard"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                minHeight: "auto",
                background: "transparent",
              }}
            >

              {userPosts.map((post) => (

                <PostCard
                  key={post.id}
                  post={post}
                  onUpdated={handlePostUpdated}
                  onDeleted={handlePostDeleted}
                />

              ))}

            </div>

          )}

      </section>

      {/* Edit profile modal */}

      {editing && isOwnProfile && (

        <div className="profile-modal-overlay">

          <motion.div
            className="profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-title"
            initial={{
              scale: 0.95,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
          >

            <div className="profile-modal-header">

              <h2 id="edit-profile-title">

                Edit profile

              </h2>

              <button
                type="button"
                className="profile-close"
                aria-label="Close edit profile"
                disabled={saving}
                onClick={() => setEditing(false)}
              >

                <X size={22} />

              </button>

            </div>

            {/* Profile image preview */}

            <div className="profile-avatar-preview">

              <Avatar
                name={form.fullName}
                image={form.profileImageUrl}
                size={85}
              />

            </div>

            {/* Edit profile form */}

            <form onSubmit={handleSave}>

              <label htmlFor="profile-full-name">
                Full name
              </label>

              <input
                id="profile-full-name"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                minLength={2}
                maxLength={100}
                required
              />

              <label htmlFor="profile-bio">
                Biography
              </label>

              <textarea
                id="profile-bio"
                name="bio"
                value={form.bio}
                onChange={handleChange}
                maxLength={250}
                rows={4}
              />

              <small>

                {form.bio.length}/250 characters

              </small>

              <label htmlFor="profile-country">
                Country
              </label>

              <input
                id="profile-country"
                name="country"
                value={form.country}
                onChange={handleChange}
                maxLength={100}
                required
              />

              <ImageUploader
  value={form.profileImageUrl}
  label="Upload profile photograph"
  disabled={saving}
  onPendingChange={setImagePending}
  onChange={imageUrl =>
    setForm(previous => ({
      ...previous,
      profileImageUrl: imageUrl,
    }))
  }
/>

              <button
  className="profile-save-button"
  disabled={saving || imagePending}
  type="submit"
>
  <Save size={18} />

  {saving
    ? "Saving..."
    : imagePending
    ? "Complete image upload first"
    : "Save changes"}
</button>
            </form>

          </motion.div>

        </div>

      )}

    </motion.main>
    </SocialLayout>

  );
}