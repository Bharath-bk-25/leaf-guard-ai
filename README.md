# Leaf Guard AI

Leaf Guard AI uses a React/Vite frontend and a Gradio app for coconut leaf
detection.

## Deploy the frontend to Vercel

1. Import this GitHub repository into Vercel.
2. Set the project root directory to `leafguard-ai`.
3. Add the build-time environment variable
   `VITE_API_URL=https://bharath066-leaf-analyzer.hf.space`.
4. Deploy the project.

The existing Hugging Face Gradio Space must have
`coconut_leaf_model_balanced.keras` in its repository root. Set
`VITE_API_URL` to the Space's app URL if it differs from the default. The
frontend calls the Space's `predict` API endpoint.

For local development, run `npm ci` and `npm run dev` from `leafguard-ai`. The
frontend uses the existing Gradio Space by default.
