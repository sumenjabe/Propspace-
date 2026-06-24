import Property from '../models/Property.js';

// @desc    Create new property listing
// @route   POST /api/properties
// @access  Private
export const createProperty = async (req, res) => {
  const { title, description, price, city, country, propertyType, images } = req.body;

  // Payload validations
  if (!title || !description || !price || !city || !country || !propertyType) {
    return res.status(400).json({ message: 'Please provide all required fields' });
  }

  if (isNaN(price) || Number(price) < 0) {
    return res.status(400).json({ message: 'Price must be a positive number' });
  }

  const validTypes = ['Apartment', 'House', 'Studio'];
  if (!validTypes.includes(propertyType)) {
    return res.status(400).json({ message: 'Invalid property type' });
  }

  try {
    const property = await Property.create({
      title,
      description,
      price: Number(price),
      city,
      country,
      propertyType,
      images: Array.isArray(images) ? images : [],
      owner: req.user._id,
    });

    const populatedProperty = await Property.findById(property._id).populate('owner', 'username email avatar phone');
    return res.status(201).json(populatedProperty);
  } catch (error) {
    console.error('Create Property Error:', error.message);
    return res.status(400).json({ message: error.message });
  }
};

// @desc    Get all properties (Public Feed with Search and Filtering)
// @route   GET /api/properties
// @access  Public
export const getProperties = async (req, res) => {
  try {
    const { city, minPrice, maxPrice, propertyType } = req.query;
    const query = {};

    // Filter by city (case-insensitive partial match)
    if (city) {
      query.city = { $regex: city, $options: 'i' };
    }

    // Filter by property type
    if (propertyType && propertyType !== 'All') {
      query.propertyType = propertyType;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) {
        query.price.$gte = Number(minPrice);
      }
      if (maxPrice) {
        query.price.$lte = Number(maxPrice);
      }
    }

    const properties = await Property.find(query)
      .populate('owner', 'username email avatar phone')
      .sort({ createdAt: -1 });

    return res.status(200).json(properties);
  } catch (error) {
    console.error('Get Properties Error:', error.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get current user's properties (Private Feed)
// @route   GET /api/properties/my-listings
// @access  Private
export const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user._id })
      .populate('owner', 'username email avatar phone')
      .sort({ createdAt: -1 });

    return res.status(200).json(properties);
  } catch (error) {
    console.error('Get My Properties Error:', error.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single property by ID
// @route   GET /api/properties/:id
// @access  Public
export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('owner', 'username email avatar phone');
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    return res.status(200).json(property);
  } catch (error) {
    console.error('Get Property ID Error:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Property not found' });
    }
    return res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a property listing (Author only)
// @route   PUT /api/properties/:id
// @access  Private
export const updateProperty = async (req, res) => {
  const { title, description, price, city, country, propertyType, images } = req.body;

  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Secure Route Guard: Verify that logged-in user is the owner
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You are not authorized to update this listing' });
    }

    // Input Validations if provided
    if (price !== undefined && (isNaN(price) || Number(price) < 0)) {
      return res.status(400).json({ message: 'Price must be a positive number' });
    }

    if (propertyType) {
      const validTypes = ['Apartment', 'House', 'Studio'];
      if (!validTypes.includes(propertyType)) {
        return res.status(400).json({ message: 'Invalid property type' });
      }
      property.propertyType = propertyType;
    }

    if (title) property.title = title;
    if (description) property.description = description;
    if (price !== undefined) property.price = Number(price);
    if (city) property.city = city;
    if (country) property.country = country;
    if (images) property.images = Array.isArray(images) ? images : [];

    const updatedProperty = await property.save();
    const populatedProperty = await Property.findById(updatedProperty._id).populate('owner', 'username email avatar phone');

    return res.status(200).json(populatedProperty);
  } catch (error) {
    console.error('Update Property Error:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Property not found' });
    }
    return res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a property listing (Author only)
// @route   DELETE /api/properties/:id
// @access  Private
export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Secure Route Guard: Verify that logged-in user is the owner
    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden: You are not authorized to delete this listing' });
    }

    await property.deleteOne();
    return res.status(200).json({ message: 'Property removed successfully' });
  } catch (error) {
    console.error('Delete Property Error:', error.message);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Property not found' });
    }
    return res.status(500).json({ message: 'Server error' });
  }
};
