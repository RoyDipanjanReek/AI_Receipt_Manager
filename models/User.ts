import mongoose, { Model, Schema } from "mongoose";

export type UserDb = {
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
};

const userSchema = new Schema<UserDb>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true },
);

const User: Model<UserDb> = mongoose.models.User || mongoose.model<UserDb>("User", userSchema);

export default User;
