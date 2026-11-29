import { model, Schema } from 'mongoose';
import { TAGS, TAG_DEFAULT } from '../constants/tags.js';

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: TAGS,
      default: TAG_DEFAULT,
    },
    description: {
      type: String,
      required: false,
      trim: true,
    },
      userId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
},
  { timestamp: true, versionKey: false },
);

productSchema.index({ userId: 1, tag: 1 });

export const Product = model('Product', productSchema, 'products');
