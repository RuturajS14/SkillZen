// Get logged-in user's profile
const getProfile = async (req, res) => {
  try {
    const user = req.user;

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        college: user.college,
        degree: user.degree,
        graduationYear: user.graduationYear,
        bio: user.bio,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile.",
    });
  }
};

// Update logged-in user's profile
const updateProfile = async (req, res) => {
  try {
    const { fullName, college, degree, graduationYear, bio } = req.body;

    if (fullName !== undefined && !fullName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Full name cannot be empty.",
      });
    }

    const user = req.user;

    if (fullName !== undefined) user.fullName = fullName.trim();
    if (college !== undefined) user.college = college.trim();
    if (degree !== undefined) user.degree = degree.trim();
    if (graduationYear !== undefined) {
      user.graduationYear = graduationYear.trim();
    }
    if (bio !== undefined) user.bio = bio.trim();

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        college: user.college,
        degree: user.degree,
        graduationYear: user.graduationYear,
        bio: user.bio,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update profile.",
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
};