// src/controllers/donationController.js
const Donation = require('../models/Donation');
const User = require('../models/User');
const { computePriority } = require('../services/priorityService');

// create donation
async function createDonation(req, res) {
  try {
    const { title, description, category, servings, quantityUnit, pickupWindow, expiryTime, location } = req.body;

    // Multer: file path OR fallback to imageUrl
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.imageUrl || null;

    const donation = await Donation.create({
      donorId: req.user._id,
      title,
      description,
      category,
      servings,
      quantityUnit,
      imageUrl,
      location: {
        type: 'Point',
        coordinates: [Number(location.lng), Number(location.lat)] // ensure numbers
      },
      pickupWindow,
      expiryTime
    });

    // compute priority relative to donor (for now userLocation = donation location)
    donation.priorityScore = computePriority({
      expiryTime: donation.expiryTime,
      donationLocation: { lat: donation.location.coordinates[1], lng: donation.location.coordinates[0] },
      userLocation: { lat: donation.location.coordinates[1], lng: donation.location.coordinates[0] },
      servings: donation.servings
    });

    await donation.save();

    // increment donor stats
    await User.findByIdAndUpdate(req.user._id, { $inc: { 'stats.totalDonations': 1 } });

    res.status(201).json(donation);
  } catch (err) {
    console.error('❌ Error creating donation:', err);
    res.status(500).json({ message: 'Server error while creating donation' });
  }
}

// nearby donations (for volunteers/ngos)
async function getNearby(req, res) {
  try {
    const { lat, lng, radiusKm = 10 } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ message: 'lat & lng required' });
    }

    const donations = await Donation.find({
      status: 'available',
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
          $maxDistance: Number(radiusKm) * 1000
        }
      }
    })
      .sort({ priorityScore: -1 })
      .limit(100);

    res.json(donations);
  } catch (err) {
    console.error('❌ Error fetching nearby donations:', err);
    res.status(500).json({ message: 'Server error while fetching donations' });
  }
}

// reserve donation (atomic)
async function reserveDonation(req, res) {
  try {
    const donationId = req.params.id;
    const ngoId = req.body.ngoId || null; // optional

    const donation = await Donation.findOneAndUpdate(
      { _id: donationId, status: 'available' },
      {
        $set: {
          status: 'reserved',
          'matchedTo.volunteerId': req.user._id,
          'matchedTo.ngoId': ngoId
        }
      },
      { new: true }
    );

    if (!donation) {
      return res.status(409).json({ message: 'Already reserved or not available' });
    }

    // send socket notification to donor + volunteer
    const io = req.app.get('io');
    if (io) {
      io.to(donation.donorId.toString()).emit('donation.reserved', {
        donationId: donation._id,
        by: req.user._id
      });
      io.to(req.user._id.toString()).emit('donation.reserved.confirm', {
        donationId: donation._id
      });
    }

    res.json(donation);
  } catch (err) {
    console.error('❌ Error reserving donation:', err);
    res.status(500).json({ message: 'Server error while reserving donation' });
  }
}

module.exports = { createDonation, getNearby, reserveDonation };
