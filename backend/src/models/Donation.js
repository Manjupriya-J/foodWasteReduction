// src/models/Donation.js
const mongoose = require('mongoose');

const DonationSchema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  category: { type: String, enum: ['cooked','packaged','produce','bakery','other'], default: 'cooked' },
  servings: { type: Number, default: 1 },
  quantityUnit: { type: String, enum: ['servings','kg','liters'], default: 'servings' },
  imageUrl: String,
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], index: '2dsphere' } // [lng, lat]
  },
  pickupWindow: { start: Date, end: Date },
  expiryTime: Date,
  status: { type: String, enum: ['available','reserved','picked_up','expired','cancelled'], default: 'available' },
  priorityScore: { type: Number, default: 0 },
  matchedTo: {
    volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    ngoId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }
}, { timestamps: true });

DonationSchema.index({ priorityScore: -1 });
DonationSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Donation', DonationSchema);
