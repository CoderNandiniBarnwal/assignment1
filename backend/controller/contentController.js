export const publicContent = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "This is public content. Anyone can access it.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const userContent = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "This content is accessible by logged-in users.",
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const adminContent = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "This content is accessible only by admin.",
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
