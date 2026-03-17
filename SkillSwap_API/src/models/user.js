import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "el nombre es obligatorio"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "el email es obligatorio"],
      unique: true,
      lowercase: true,
      macht: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "por favor ingresa un email valido",
      ],
    },
    password: {
      type: String,
      required: [true, "la contraseña es obligatoria"],
      minlength: [6, "la contraseña debe tener al menos 6 caracteres"],
      select: false,
    },

    bio: {
      type: String,
      maxlength: [500, "la biografía no puede exceder los 500 caracteres"],
    },
    location: {
      type: String,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
}

const User = mongoose.model("User", userSchema);

export default User;

