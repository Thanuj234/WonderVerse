import { useEffect, useState } from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import { motion } from "framer-motion";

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

import { useAuth } from "../context/AuthContext";

import {
  getMyProfile,
  getUserProfile,
  updateMyProfile,
} from "../api/profileApi";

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

  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [editing, setEditing] = useState(false);

  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    bio: "",
    country: "",
    profileImageUrl: "",
  });

  useEffect(() => {

    let active = true;

    const loadProfile = async () => {

      setLoading(true);
      setError("");
      setEditing(false);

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

  const handleChange = (event) => {

    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async (event) => {

    event.preventDefault();

    setSaving(true);

    try {

      const updated =
        await updateMyProfile(form);

      setProfile(updated);

      setEditing(false);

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

  if (loading) {

    return (
      <div className="profile-page">
        <p>Loading your universe...</p>
      </div>
    );
  }

  if (error || !profile) {

    return (
      <div className="profile-page">
        <p>{error || "Profile not found."}</p>

        <Link to="/home">
          Return to home
        </Link>
      </div>
    );
  }

  return (

    <motion.main
      className="profile-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >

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

          <span>MY PERSONAL UNIVERSE</span>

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

          <div className="profile-stats">

            <div>
              <strong>{profile.xp ?? 0}</strong>
              <span>Total XP</span>
            </div>

            <div>
              <strong>{profile.level ?? 1}</strong>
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

      {/* Interests */}

      <section className="profile-section">

        <h2>My interests</h2>

        <div className="profile-interests">

          {profile.interests?.map((interest) => (

            <span key={interest.id}>
              {interest.name}
            </span>

          ))}

          {!profile.interests?.length && (
            <p>No interests selected yet.</p>
          )}

        </div>

      </section>

      {/* Favourite worlds */}

      <section className="profile-section">

        <h2>Favourite experience worlds</h2>

        <div className="profile-world-grid">

          {profile.preferredWorlds?.map((value) => {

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

                <strong>{world.name}</strong>

              </motion.div>

            );
          })}

        </div>

      </section>

      {/* Life Passport summary */}

      <section className="profile-section">

        <div className="passport-summary">

          <Award size={42} color="#FBBF24" />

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

      {/* Posts placeholder */}

      <section className="profile-section">

        <h2>Experience timeline</h2>

        <div className="profile-empty">

          <Sparkles size={35} />

          <h3>Your journey starts here</h3>

          <p>
            Experience posts will appear here
            when the social feed is connected.
          </p>

        </div>

      </section>

      {/* Edit profile modal */}

      {editing && (

        <div className="profile-modal-overlay">

          <motion.div
            className="profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-profile-title"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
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

            <div className="profile-avatar-preview">

              <Avatar
                name={form.fullName}
                image={form.profileImageUrl}
                size={85}
              />

            </div>

            <form onSubmit={handleSave}>

              <label>Full name</label>

              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                minLength={2}
                maxLength={100}
                required
              />

              <label>Biography</label>

              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                maxLength={250}
                rows={4}
              />

              <small>
                {form.bio.length}/250 characters
              </small>

              <label>Country</label>

              <input
                name="country"
                value={form.country}
                onChange={handleChange}
                maxLength={100}
                required
              />

              <label>Profile image URL</label>

              <input
                name="profileImageUrl"
                type="url"
                value={form.profileImageUrl}
                onChange={handleChange}
                placeholder="https://..."
                maxLength={1000}
              />

              <button
                className="profile-save-button"
                disabled={saving}
                type="submit"
              >

                <Save size={18} />

                {saving
                  ? "Saving..."
                  : "Save changes"}

              </button>

            </form>

          </motion.div>

        </div>

      )}

    </motion.main>
  );
}