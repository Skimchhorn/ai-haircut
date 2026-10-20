# Hairstyle previews — optional, planned

M7 adds a provider adapter returning `HairstylePreview`; begin with curated
references and keep generation independent of the mirror.

Image output does not imply validated physical guidance. Return `templateId: null`
for inspiration without a supported reference. Keep API credentials server-side,
obtain explicit photo-upload consent, and document retention/deletion behavior.

No provider, API key, billable request, or cloud upload is configured.
