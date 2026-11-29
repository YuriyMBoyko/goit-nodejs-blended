import { model, Schema } from 'mongoose';

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
    },
    avatar: {
      type: String,
      default: 'https://ac.goit.global/fullstack/react/default-avatar.jpg',
    }
  },
  { timestamps: true, versionKey: false }
);

userSchema.pre('save', function() {
  if (!this.username) {
    this.username = this.email;
  }
  if (!this.avatar) {
    this.avatar = 'https://ac.goit.global/fullstack/react/default-avatar.jpg';
  }
});

userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;

  return user;
};

export const User = model('User', userSchema, 'users');
