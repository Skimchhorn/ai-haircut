# Personalized hairstyle previews — planned

M3 adds a provider adapter returning `HairstylePreview` for the four supported
styles. Build it after the CV feasibility check. Keep generation separate
from the mirror and the validated style profiles used by guidance.

Image output does not imply validated physical guidance. A preview is for style
selection; it is not a target mask, a measured haircut, or proof that the user can
achieve the result. Keep API credentials server-side, obtain explicit photo-upload
consent, and document retention/deletion behavior.

No provider, API key, billable request, or cloud upload is configured.
