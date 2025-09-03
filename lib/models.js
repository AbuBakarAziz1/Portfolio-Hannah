import mongoose from 'mongoose';

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  isVisible: { type: Boolean, default: true }
});

const PortfolioItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  image: { type: String, required: true },
  description: { type: String, required: true },
  url: { type: String, required: true },
  isVisible: { type: Boolean, default: true }
});

export const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);
export const PortfolioItem = mongoose.models.PortfolioItem || mongoose.model('PortfolioItem', PortfolioItemSchema);
