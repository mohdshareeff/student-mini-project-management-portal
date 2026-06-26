const allowedStatuses = ["Pending", "In Progress", "Completed"];

export function validateTask(req, res, next) {
  const { title, description, status = "Pending" } = req.body;
  const errors = [];

  if (!title || title.trim().length < 3) {
    errors.push("Title must be at least 3 characters");
  }

  if (!description || description.trim().length < 5) {
    errors.push("Description must be at least 5 characters");
  }

  if (!allowedStatuses.includes(status)) {
    errors.push("Status must be Pending, In Progress, or Completed");
  }

  if (errors.length > 0) {
    return res.status(400).json({ message: "Validation failed", errors });
  }

  req.body = {
    title: title.trim(),
    description: description.trim(),
    status,
  };

  next();
}
