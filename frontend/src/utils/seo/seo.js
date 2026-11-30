
const SITE_URL = "https://karunaiillam.speedtrust.org";

export const updateSEO = ({
  title,
  description,
  path = "/",
}) => {
  // Update page title
  document.title = title;

  // Update or create meta description
  let metaDescription = document.querySelector(
    'meta[name="description"]'
  );

  if (!metaDescription) {
    metaDescription = document.createElement("meta");
    metaDescription.name = "description";
    document.head.appendChild(metaDescription);
  }

  metaDescription.content = description;

  // Update canonical URL
  let canonical = document.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }

  canonical.href = `${SITE_URL}${path}`;
};
