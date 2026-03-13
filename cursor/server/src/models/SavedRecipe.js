import mongoose from 'mongoose';

const substitutionSchema = new mongoose.Schema(
  {
    originalIngredient: String,
    replacedWith: String,
    role: String,
    compoundOverlapPercentage: Number,
    similarityScore: Number,
    sharedCompounds: [String],
    explanation: String,
  },
  { _id: false }
);

const savedRecipeSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    translatedDishName: String,
    originalCuisine: String,
    targetCuisine: String,
    originalStructure: [
      {
        ingredient: String,
        role: String,
      },
    ],
    translatedStructure: [
      {
        ingredient: String,
        role: String,
      },
    ],
    substitutions: [substitutionSchema],
    cuisineFingerprint: mongoose.Schema.Types.Mixed,
    structuralSimilarityScore: Number,
    overallConfidenceScore: Number,
    instructions: [String],
  },
  { timestamps: true }
);

const SavedRecipe =
  mongoose.models.SavedRecipe || mongoose.model('SavedRecipe', savedRecipeSchema);

export default SavedRecipe;

