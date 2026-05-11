import mongoose, { Document, Model } from 'mongoose';

// 1. Define the TypeScript Interface
// This tells TypeScript exactly what properties exist on a Term object
export interface ITerm extends Document {
  term: string;
  category: string;
  definition: string;
  codeSnippet: string | null;
  relatedTerms: string[];
}

// 2. Pass the interface into the Schema definition
const termSchema = new mongoose.Schema<ITerm>({
  term: { type: String, required: true, unique: true },
  category: { type: String, required: true, index: true },
  definition: { type: String, required: true },
  codeSnippet: { type: String, default: null },
  relatedTerms: [{ type: String }]
});

// 3. Keep your powerful text index
termSchema.index({ term: 'text', definition: 'text' });

// 4. The Next.js Safety Catch
// In Next.js, the server restarts constantly during development. 
// This line checks if the model is already compiled before trying to build it again.
const Term: Model<ITerm> = mongoose.models.Term || mongoose.model<ITerm>('Term', termSchema, 'dictionary_terms');

export default Term;