const db = require('../../models'); // models folder is outside src
const { Op } = require('sequelize');
const Contact = db.Contact;

// Validate phone number
const isValidPhone = (phone) => /^[0-9]{10}$/.test(phone);

const checkUnique = async (field, value, id = null) => {
  if (!value) return null;
  const whereClause = { [field]: value };
  if (id !== undefined && id !== null) {
    whereClause.id = { [Op.ne]: id }; // exclude current record if updating
  }
  return await Contact.findOne({ where: whereClause });
};

// CREATE contact
exports.create = async (req, res) => {
  try {
    const { firstName, lastName, email, phone } = req.body;

    // Required fields
    if (!firstName || !email) {
      return res.status(400).json({ error: "firstName and email are required" });
    }

    // Phone format validation
    if (phone && !isValidPhone(phone)) {
      return res.status(400).json({ error: "Phone number must be exactly 10 digits" });
    }

    // Check email uniqueness
    const existingEmail = await checkUnique('email', email);
    if (existingEmail) return res.status(400).json({ error: 'Email already exists' });

    // Check phone uniqueness
    if (phone) {
      const existingPhone = await checkUnique('phone', phone);
      if (existingPhone) return res.status(400).json({ error: 'Phone already exists' });
    }

    // Create contact
    const contact = await Contact.create({ firstName, lastName, email, phone });
    res.status(201).json(contact);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LIST contacts
exports.list = async (req, res) => {
  const limit = parseInt(req.query.limit) || 20;
  const offset = parseInt(req.query.offset) || 0;
  const contacts = await Contact.findAll({ limit, offset });
  res.json(contacts);
};

// GET contact by ID
exports.get = async (req, res) => {
  const contact = await Contact.findByPk(req.params.id);
  if (!contact) return res.status(404).json({ error: 'Contact not found' });
  res.json(contact);
};

// UPDATE contact (PUT) - no validation, safe update
exports.update = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });

    // Only update fields that exist in the model
    const { firstName, lastName, email, phone } = req.body;
    const updateData = {};
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (email !== undefined) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;

    await contact.update(updateData);
    res.json(contact);

  } catch (error) {
    console.error(error); // log the full error to see the cause
    res.status(500).json({ error: "Internal server error" });
  }
};

// PATCH contact (partial update) - same safe approach
exports.patch = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });

    const { firstName, lastName, email, phone } = req.body;
    const updateData = {};
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (email !== undefined) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;

    await contact.update(updateData);
    res.json(contact);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// DELETE contact
exports.remove = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });

    await contact.destroy();
    res.status(204).send();

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
